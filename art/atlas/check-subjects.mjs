// Dependency-free catalogue check. Run from any directory, without an Android SDK.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {runInNewContext} from 'node:vm'
import {covers} from './sync-subjects.mjs'
import SubjectMotion from './subject.js'

const dir = dirname(fileURLToPath(import.meta.url))
const read = f => readFileSync(resolve(dir,f),'utf8')
const android = '../../app/src/main/'
const kotlin = android+'java/app/dayisle/android/'
const catalog = read(kotlin+'CoverCatalog.kt')
const assets = android+'res/drawable-nodpi/'
const list = covers()
const {paintings,subjectBook,motionInfo,browse,sceneMs} = runInNewContext(
    ['paintings.js','subject-book.js','player.js'].map(read).join('\n') +
    '\n;({paintings,subjectBook,motionInfo,browse,sceneMs})', {SubjectMotion}
)
assert.equal(browse.length, list.length)
assert.equal(new Set(paintings.map(item=>item.id)).size,list.length)
assert.equal(Object.keys(subjectBook).length,list.length-1)
const groups = Array.from(read(kotlin+'GalleryIndex.kt').matchAll(/CoverGroup\.(\w+)/g), m => m[1].toLowerCase())
const expected = groups.map(k=>list.filter(c=>c.collection===k))
const order = Array.from({length:Math.max(...expected.map(a=>a.length))},
    (_,i)=>expected.flatMap(items=>items[i]?.id ?? []))
assert.deepEqual(Array.from(browse,item=>item.id),order.flat())
assert.equal(sceneMs,Number(read('../../motion/src/main/java/dayisle/motion/Track.java')
    .match(/SCENE_MS = (\d+)/)[1]))
const names = new Set(), actions = new Set(), designs = new Set()
let longest=0, joints=0, paths=0
for (const cover of list) {
    const {id,name,tags}=cover
    const item=paintings.find(p=>p.id===id)
    assert.ok(item && item.name===name && item.tags===tags, id+' gallery entry')
    if (!item.group.startsWith('..')) assert.equal(item.captionRight,cover.captionRight,id+' caption width')
    const itemText=catalog.split('Cover.'+id.toUpperCase()+' -> Art(')[1]?.split(')')[0]
    for(const ref of ['cover_'+id,'thumb_'+id,'breeze_'+id,'breeze_'+id+'_home','breeze_'+id+'_tap']) {
        assert.ok(itemText?.split(/[\s,]+/).includes('R.drawable.'+ref),id+' missing '+ref)
        assert.ok(!names.has(ref),ref)
        names.add(ref)
    }
    assert.ok(itemText.toUpperCase().includes('0XFF'+item.ink.toUpperCase()),id+' ink')
    for(const path of [item.group+'/'+id+'.png',assets+'cover_'+id+'.webp',assets+'thumb_'+id+'.webp'])
        assert.ok(existsSync(resolve(dir,path)),path)
    const info=motionInfo(item)
    assert.equal(new Set(info.poses).size,3,id+' poses')
    assert.ok(info.times.every((v,i)=>v>0 && v<sceneMs && (!i || v>info.times[i-1])),id+' times')
    assert.ok(!actions.has(info.caption),id+' repeated caption')
    actions.add(info.caption)
    if (id==='crane') continue
    assert.ok(itemText.split(/[\s,]+/).includes('R.raw.subject_'+id),id+' raw')
    const rig=SubjectMotion.decode(subjectBook[id])
    assert.equal(rig.id,id)
    const signature=[],active=new Set()
    const seen = new Set()
    for (const q of rig.shapes) {
        assert.ok('PSDB'.includes(q.type))
        assert.ok(q.fill || q.stroke && q.width>0)
        const length=Buffer.byteLength(q.path)
        assert.ok(length<32767,id+' long Android string')
        longest=Math.max(longest,length)
        for (const i of rig.groups[q.group].chain) if(q.type!=='D') seen.add(i)
    }
    for (let step=0;step<=120;step++) {
        rig.move(step/120)
        for (const i of seen) {
            const g=rig.groups[i]
            const v=[g.x,g.y,g.r,g.sx,g.sy]
            assert.ok(v.every(Number.isFinite) && g.a>=-.0001 && g.a<=1.0001,id+' '+g.name)
            if (g.a>.05 && v.some((n,k)=>Math.abs(n-g.tracks[k](0))>.001)) active.add(i)
            if(step%10===0) for(const n of v)signature.push(Math.round(n*1000))
        }
    }
    assert.ok(active.size>=2,id+' needs articulated movement')
    const key=signature.join(',')
    assert.ok(!designs.has(key),id+' duplicate joint motion')
    designs.add(key)
    joints+=rig.groups.length-1
    paths+=rig.shapes.length
}
for(const t of [0,1]) assert.equal(SubjectMotion.opacity(t),0)
console.log(list.length+' covers, '+actions.size+' distinct scenes, '+designs.size+
    ' joint programs + crane, '+joints+' joints, '+paths+' paths, longest path '+longest+' bytes')
