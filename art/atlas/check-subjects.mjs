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
const {paintings,subjectBook,motionInfo,browse,sceneMs,newCollections,latest,thirdCollections,thirdPaintings,previousCollections,previous,chinesePick,styleRoutes,sections,routes,linkedSelection,hashFor,captionMetrics} = runInNewContext(
    ['paintings.js','subject-book.js','player.js'].map(read).join('\n') +
    '\n;({paintings,subjectBook,motionInfo,browse,sceneMs,newCollections,latest,thirdCollections,thirdPaintings,previousCollections,previous,chinesePick,styleRoutes,sections,routes,linkedSelection,hashFor,captionMetrics})', {SubjectMotion}
)
assert.equal(list.length,625)
assert.equal(browse.length, list.length)
assert.equal(new Set(paintings.map(item=>item.id)).size,list.length)
assert.equal(new Set(paintings.map(item=>item.name)).size,list.length)
assert.equal(Object.keys(subjectBook).length,list.length-1)
const entries = Array.from(read(kotlin+'Covers.kt').matchAll(/^    (\w+)\("([^"]+)", CoverEdition\.(\w+)\),/gm),
    ([,key,label,edition])=>[key.toLowerCase(),{label,edition}])
const themes = new Map(entries)
assert.equal(themes.size,65)
assert.equal(new Set(entries.map(([,t])=>t.label)).size,themes.size)
const groups = Array.from(read(kotlin+'GalleryIndex.kt').matchAll(/CoverGroup\.(\w+)/g), m => m[1].toLowerCase())
assert.deepEqual(groups.slice().sort(),[...themes.keys()].sort(),'theme order')
const second = groups.map(k=>themes.get(k)).filter(t=>t.edition==='ATLAS_2')
assert.equal(second.length,10)
const third = groups.map(k=>themes.get(k)).filter(t=>t.edition==='ATLAS_3')
assert.equal(third.length,20)
const fourth = groups.map(k=>themes.get(k)).filter(t=>t.edition==='ATLAS_4')
assert.equal(fourth.length,20)
assert.deepEqual(Array.from(previousCollections),second.map(t=>t.label),'volume two')
assert.deepEqual(Array.from(thirdCollections),third.map(t=>t.label),'volume three')
assert.deepEqual(Array.from(newCollections),fourth.map(t=>t.label),'new filter')
assert.equal(thirdPaintings.length,200)
assert.deepEqual(thirdPaintings,browse.filter(p=>thirdCollections.includes(p.collection)))
assert.equal(list[424].id,'stkintsugi')
assert.equal(list[425].id,'vxcrabapple')
assert.deepEqual(new Set(list.slice(425).map(c=>c.id)),new Set(latest.map(p=>p.id)))
assert.equal(previous.length,100)
assert.equal(latest.length,200)
assert.deepEqual(latest,browse.filter(p=>newCollections.includes(p.collection)))
assert.equal(linkedSelection('#new').item,latest[0])
assert.equal(linkedSelection('#new/crane').item,latest[0])
const definitions = read(kotlin+'Covers.kt')
const styles = new Map(Array.from(definitions.matchAll(/\b([A-Z]+)\("([^"]+)"\)/g),m=>[m[1],m[2]]))
assert.deepEqual([...styles.values()],['唯美','水墨','科幻','星空','跨界','清雅','锦绣','烟火','绮境','漫游'])
const indexedStyles = new Map(Array.from(definitions.matchAll(/^    (\w+)\("[^\n]*style = CoverStyle\.(\w+)/gm),
    m=>[m[1].toLowerCase(),styles.get(m[2])]))
assert.equal(indexedStyles.size,400)
for(const item of paintings) assert.equal(indexedStyles.get(item.id),item.style,item.id+' style')
assert.deepEqual(new Set(styleRoutes.keys()),new Set(styles.values()))
const picks=linkedSelection('#chinese').list
assert.deepEqual(picks,latest.filter(chinesePick))
assert.deepEqual(picks,latest.filter(p=>p.style!=='漫游'))
assert.ok(picks.length>latest.length/2 && picks.length<latest.length)
assert.equal(linkedSelection('#chinese/vxroundabout').item.name,'灯里跑马')
for(const [style,code] of styleRoutes){
    const items = linkedSelection('#'+code).list
    assert.deepEqual(items,browse.filter(p=>p.style===style),style)
    if (thirdPaintings.includes(items[0])) {
        assert.equal(items.length,style==='跨界'?20:45,style)
        assert.ok(items.every(p=>thirdPaintings.includes(p)),style)
    } else assert.ok(items.every(p=>latest.includes(p)),style)
}
const terms=linkedSelection('#terms')
assert.equal(terms.name,'节气')
assert.equal(terms.list.length,24)
assert.equal(new Set(terms.list).size,24)
assert.ok(terms.list.every(p=>picks.includes(p)))
assert.equal(terms.item.id,'vhscissorlace')
assert.equal(terms.list.at(-1).id,'vticeauger')
assert.equal(terms.list[7].id,'vasilkworm')
const termsForAndroid=Array.from(read(kotlin+'GalleryIndex.kt').matchAll(/^    Cover\.(\w+) to "([^"]+)",$/gm),
    m=>[m[1].toLowerCase(),m[2]])
const termsForGallery=Array.from(read('player.js').matchAll(/^    \['(\w+)','([^']+)'\],$/gm),m=>[m[1],m[2]])
assert.deepEqual(termsForGallery,termsForAndroid)
assert.deepEqual(termsForAndroid.map(([key])=>key),Array.from(terms.list,p=>p.id))
assert.equal(new Set(termsForAndroid.map(([,term])=>term)).size,24)
assert.equal(routes.size,themes.size+styleRoutes.size+8,'unique hashes')
assert.equal(sections.size,routes.size,'unique sections')
for (const {name,list:sequence} of sections.values()) {
    assert.ok(sequence.length,name+' empty section')
    for (const item of sequence) {
        const selection=linkedSelection(hashFor(item,sequence))
        assert.equal(selection.item,item,item.id+' direct link')
        assert.equal(selection.list,sequence,item.id+' return link')
        assert.equal(selection.name,name,item.id+' section')
    }
}
for (const volume of [previous,thirdPaintings]) for (const item of volume) {
    const legacy=linkedSelection('#new/'+item.id)
    assert.equal(legacy.item,item,item.id+' old link')
    assert.equal(legacy.list,volume)
}
const expected = groups.map(k=>list.filter(c=>c.collection===k))
for (const [i,group] of groups.entries())
    assert.equal(expected[i].length,themes.get(group).edition==='ORIGINAL'?5:10,group)
const order = Array.from({length:Math.max(...expected.map(a=>a.length))},
    (_,i)=>expected.flatMap(items=>items[i]?.id ?? []))
assert.deepEqual(Array.from(browse,item=>item.id),order.flat())
assert.equal(sceneMs,Number(read('../../motion/src/main/java/dayisle/motion/Track.java')
    .match(/SCENE_MS = (\d+)/)[1]))
const names = new Set(), actions = new Set(), designs = new Set()
const raw = Array.from(catalog.matchAll(/\bR\.raw\.subject_([a-z0-9_]+)\b/g), m=>m[1])
assert.deepEqual(raw.sort(),Object.keys(subjectBook).sort(),'widget generator inputs')
let longest=0, joints=0, paths=0
for (const cover of list) {
    const {id,name,tags}=cover
    const item=paintings.find(p=>p.id===id)
    assert.ok(item && item.name===name && item.tags===tags, id+' gallery entry')
    assert.equal(item.collection,themes.get(cover.collection).label,id+' theme')
    // Every built-in example should read in full at 345 days in all three
    // previews. User-entered longer titles keep their separate truncation rules.
    const {heading,space,font}=captionMetrics(item,item.example,345,'还有')
    assert.ok(Array.from(item.example).length<=7,id+' example too long for 2×2')
    assert.ok(Array.from(heading).length<=Math.floor(space/(font*1.022))-2,id+' example too long for 4×2')
    assert.equal(item.actionBelowDate??false,cover.actionBelowDate,id+' action position')
    if (item.group.startsWith('..')) {
        assert.equal(item.captionRight,item.collection==='日屿'?213:id==='vinyl'?178:196,id+' original layout')
    } else {
        assert.equal(item.captionRight,cover.captionRight,id+' caption width')
        assert.equal(item.titleRight??item.captionRight,cover.titleRight,id+' headline width')
    }
    if (!item.group.startsWith('..') || item.id==='vinyl') {
        for (const days of [345,8888,40000,73000]) {
            const {number}=captionMetrics(item,item.example,days,'还有')
            const extra=String(days).length-1
            const advance=number*(.61+.665*extra)-1.8*extra
            assert.ok(.068*350+advance+5+19<=item.captionRight,id+' day unit overlaps the painting')
        }
    }
    const itemText=catalog.split('Cover.'+id.toUpperCase()+' -> Art(')[1]?.split(')')[0]
    for(const ref of ['cover_'+id,'thumb_'+id,'breeze_'+id,'breeze_'+id+'_home','breeze_'+id+'_tap']) {
        assert.ok(itemText?.split(/[\s,]+/).includes('R.drawable.'+ref),id+' missing '+ref)
        assert.ok(!names.has(ref),ref)
        names.add(ref)
    }
    assert.deepEqual(itemText.toUpperCase().match(/0XFF[A-F0-9]{6}/g),
        [item.ink,item.accent].map(c=>'0XFF'+c.toUpperCase()),id+' ink and reflection')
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
console.log(latest.length+' latest · '+picks.length+' Chinese selections · '+
    [...styleRoutes.keys()].map(k=>k+' '+sections.get(k).list.length).join(' · '))
console.log(list.length+' covers, '+actions.size+' distinct scenes, '+designs.size+
    ' joint programs + crane, '+joints+' joints, '+paths+' paths, longest path '+longest+' bytes')
