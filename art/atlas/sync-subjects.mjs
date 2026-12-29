import {strict as assert} from 'node:assert'
import {fileURLToPath} from 'node:url'
import {dirname, resolve} from 'node:path'
import {readFileSync, writeFileSync} from 'node:fs'
import SubjectMotion from './subject.js'

const here = dirname(fileURLToPath(import.meta.url))
const fixed = (v, d=4) => {
    assert.ok(Number.isFinite(v),'Invalid number ' + v)
    return String(Number(v.toFixed(d)))
}
const fields = ['x','y','r','sx','sy','a']
const defaults = [0,0,0,1,1,1]
const valid = new Set([...fields,'axis','delay'])
const hex = c => {
    assert.match(c,/^#([a-fA-F0-9]{6}|[a-fA-F0-9]{8})$/)
    return c
}
function color(c) {
    if (c == null || c === '') return ''
    if (!Array.isArray(c)) return hex(c)
    assert.ok(c.length >= 6 && (c[0]!==c[2] || c[1]!==c[3]),'Invalid gradient ' + c)
    return [...c.slice(0,4).map(v=>fixed(v,3)),...c.slice(4).map(hex)].join(',')
}
function track(raw, fallback, delay) {
    if (raw==null) return ''
    if (typeof raw === 'function') raw = Array.from({length:49},(_,i)=>raw(i/48))
    if (typeof raw === 'number') return raw === fallback ? '' : fixed(raw)
    assert.ok(Array.isArray(raw) && raw.length, 'Invalid track ' + raw)
    if (raw.length===1) return fixed(Array.isArray(raw[0]) ? raw[0][1] : raw[0])
    const keys = raw.map((k,i) => Array.isArray(k) ? k : [i/(raw.length-1),k])
    if (keys.every(k=>k[1]===keys[0][1])) return fixed(keys[0][1])
    let last = -1
    return keys.map(([t,v]) => {
        const time = fixed(delay+(1-delay)*t,5)
        assert.ok(+time>last && t>=0 && t<=1,'Keys must advance in [0,1]: '+JSON.stringify(raw))
        last = +time
        return time+':'+fixed(v)
    }).join(' ')
}
function outline(text) {
    assert.ok(typeof text==='string' && text.trim().startsWith('M'),'Expected an SVG path: '+text)
    const s = text.replace(/[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g, n=>fixed(Number(n),3))
        .replace(/\s+/g,' ').trim()
    assert.match(s, /^[MLCQZ0-9., -]+$/)
    for (const [,k,list] of s.matchAll(/([MLCQZ])([^MLCQZ]*)/g)) {
        const n = (list.match(/-?\d+(?:\.\d+)?/g)||[]).length
        const length = {M:2,L:2,C:6,Q:4,Z:0}[k]
        assert.ok(length ? n>0 && n%length===0 : n===0,'Broken path segment '+k+list+' in '+s)
    }
    return s
}
function oval(x,y,rx,ry=rx) {
    const a=rx*.55228475, b=ry*.55228475
    return 'M'+[x+rx,y]+'C'+[x+rx,y+b,x+a,y+ry,x,y+ry]+'C'+[x-a,y+ry,x-rx,y+b,x-rx,y]+
        'C'+[x-rx,y-b,x-a,y-ry,x,y-ry]+'C'+[x+a,y-ry,x+rx,y-b,x+rx,y]+'Z'
}
export function author(id,recipe) {
    let header
    const rows = []
    const index = new Map([['root',0]])
    function group(g) {
        if (!g) return 0
        assert.ok(index.has(g), id+': unknown joint '+g)
        return index.get(g)
    }
    function describe(caption,one,two,three,times=[.2,.48,.76]) {
        assert.ok(!header && times.length===3 && times[0]>0 && times[0]<times[1] && times[1]<times[2] && times[2]<1,id+' poses')
        for (const field of [caption,one,two,three]) assert.ok(typeof field==='string' && field.length>0)
        header=['@'+id,caption,one,two,three,times.join(',')].join('|')
    }
    function part(name,x,y,motion={},parent='root') {
        assert.match(name,/^[a-zA-Z][a-zA-Z0-9_-]*$/)
        assert.ok(!index.has(name),id+' duplicate '+name)
        for (const k of Object.keys(motion)) assert.ok(valid.has(k),'Unknown property '+k)
        const up=group(parent), delay=motion.delay || 0
        assert.ok(delay>=0 && delay<1,'Invalid delay')
        const curves=fields.map((k,i)=>track(motion[k],defaults[i],delay))
        rows.push(['J',name,up,fixed(x),fixed(y),fixed(motion.axis||0),...curves].join('|'))
        index.set(name,index.size)
        return name
    }
    function draw(type,g,path,fill,stroke=null,width=0,dx=0,dy=0) {
        assert.ok(fill || (stroke && width>0),id+' must have fill or stroke: '+path)
        assert.ok(!stroke || width>0,id+' missing stroke width: '+path)
        rows.push([type,group(g),color(fill),color(stroke),fixed(width),fixed(dx),fixed(dy),outline(path)].join('|'))
    }
    recipe({describe,part,oval,paint:(...args)=>draw('P',...args),detail:(...args)=>draw('D',...args),
        skin:(...args)=>draw('S',...args),patch:(path,fill,dx,dy)=>draw('B',0,path,fill,null,0,dx,dy),
        line:(g,path,stroke,width=.5)=>draw('P',g,path,null,stroke,width)})
    assert.ok(header && index.size>1,id+' missing poses or motion')
    const text=[header,...rows].join('\n')
    assert.ok(!text.includes('$') && !text.includes('\x60') && !text.includes('\\'),id+' unsupported character')
    const scene=SubjectMotion.decode(text)
    const used = new Set()
    for(const shape of scene.shapes) for(const g of scene.groups[shape.group].chain) used.add(g)
    for(let j=1;j<scene.groups.length;j++) {
        const g=scene.groups[j]
        assert.ok(used.has(j),id+' unused joint '+g.name)
        for(let k=0;k<=48;k++) {
            const values=g.tracks.map(f=>f(k/48))
            assert.ok(values.every(Number.isFinite),id+' invalid motion '+g.name)
            assert.ok(values[5]>=-.0001 && values[5]<=1.0001,id+' alpha outside [0,1] '+g.name)
        }
    }
    return text
}

export async function loadCollection(name) {
    assert.match(name,/^[a-z]+$/)
    return (await import('./subjects/'+name+'.mjs')).default
}
export function covers() {
    const src = readFileSync(resolve(here,'../../app/src/main/java/app/dayisle/android/Covers.kt'),'utf8')
    return Array.from(src.matchAll(/^    (\w+)\("([^"]+)", CoverGroup\.(\w+), "([^"]+)"(.*)$/gm),
        ([,id,name,collection,tags,suffix])=>{
            const captionRight=Number(suffix.match(/captionRight = (\d+)/)?.[1]??196)
            const titleRight=Number(suffix.match(/titleRight = (\d+)/)?.[1]??captionRight)
            const actionBelowDate=suffix.includes('actionBelowDate = true')
            const style=suffix.match(/style = CoverStyle\.(\w+)/)?.[1]
            return {id:id.toLowerCase(),name,collection:collection.toLowerCase(),tags,
                captionRight,titleRight,actionBelowDate,style}
        })
}
async function generate() {
    const list=covers().filter(c=>c.id!=='crane')
    assert.equal(list.length,424)
    const modules=new Map()
    const data=[]
    let joints=0,shapes=0
    for(const {collection,id} of list) {
        if(!modules.has(collection)) modules.set(collection,await loadCollection(collection))
        const recipe=modules.get(collection)[id]
        assert.equal(typeof recipe,'function',id)
        let scene
        try { scene=author(id,recipe) } catch(err) { throw new Error('Cannot compile '+id,{cause:err}) }
        const rig=SubjectMotion.decode(scene)
        joints+=rig.groups.length-1
        shapes+=rig.shapes.length
        data.push(scene)
    }
    for(const [collection,recipes] of modules) {
        assert.deepEqual(Object.keys(recipes).sort(),list.filter(c=>c.collection===collection).map(c=>c.id).sort(),collection)
    }
    const content = '// Generated by node art/atlas/sync-subjects.mjs. One native rig per section.\n'+
        'const subjectBook = Object.create(null)\n'+data.map((v,i)=>
            'subjectBook.'+list[i].id+' = \x60\n'+v+'\n\x60\n').join('')
    const target=resolve(here,'subject-book.js')
    if(process.argv.includes('--check')) assert.ok(readFileSync(target,'utf8')===content,'Stale subject-book.js')
    else writeFileSync(target,content)
    console.log(data.length+' scenes, '+joints+' joints, '+shapes+' paths, '+Buffer.byteLength(content)+' bytes')
}
if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) await generate()
