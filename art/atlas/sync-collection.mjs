// Volume two is authored in the ten index.json files. Keep Android's
// exhaustive, shrinker-visible resource references and the file:// gallery
// synchronized, without parsing a catalogue or using reflection on the phone.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const kotlin = '../../app/src/main/java/app/dayisle/android/'
const read = name => readFileSync(resolve(here,name),'utf8')
const check = process.argv.includes('--check')
const series = [
    'festival','lagoon','keepsake','studio','cityscape',
    'forest','arena','legend','seasons','transit'
]
const volumes = series.map(group => {
    const record = JSON.parse(read(group+'/index.json'))
    assert.equal(record.items.length,10,group+' images')
    assert.match(record.template,/\{scene\}/)
    assert.equal(record.label.length,2,group+' label')
    return {...record,group}
})
const art = []
const codes = new Set()
const titles = new Set()
for (const {group,label,items} of volumes) {
    for (const {id,name,tags,example,captionRight,titleRight=captionRight,actionBelowDate=false,ink,accent,prompt} of items) {
        assert.match(id,/^[a-z][a-z0-9_]*$/)
        assert.ok(!codes.has(id) && !titles.has(name),id+' duplicate illustration')
        codes.add(id)
        titles.add(name)
        assert.ok([name,tags,example,prompt].every(v=>typeof v==='string' && v.trim()),id+' missing metadata')
        assert.doesNotMatch(name+tags,/["$\\\r\n]/)
        assert.ok(Number.isInteger(captionRight) && captionRight>=155 && captionRight<=196,id+' caption')
        assert.ok(Number.isInteger(titleRight) && titleRight>=132 && titleRight<=196,id+' title')
        assert.equal(typeof actionBelowDate,'boolean',id+' action position')
        assert.match(ink,/^[0-9a-fA-F]{6}$/)
        assert.match(accent,/^[0-9a-fA-F]{6}$/)
        art.push({id,name,group,collection:label,tags,example,captionRight,titleRight,
            ...(actionBelowDate ? {actionBelowDate} : {}),ink,accent})
    }
}
function update(file,sections) {
    const original = read(file)
    let source = original
    for (const [name,rows] of Object.entries(sections)) {
        const start = '// BEGIN ATLAS_2 '+name
        const end = '// END ATLAS_2 '+name
        const after = source.indexOf('\n',source.indexOf(start))+1
        const stop = source.lastIndexOf('\n',source.indexOf(end))+1
        assert.ok(source.includes(start) && stop>=after,file+' missing markers for '+name)
        source = source.slice(0,after)+rows.join('\n')+'\n'+source.slice(stop)
    }
    if (check) assert.ok(original===source,'Stale '+file+'. Run node art/atlas/sync-collection.mjs')
    else if(original!==source) writeFileSync(resolve(here,file),source)
}
const upper = s=>s.toUpperCase()
update(kotlin+'Covers.kt',{
    GROUPS:volumes.map(({group,label})=>'    '+upper(group)+'("'+label+'", CoverEdition.ATLAS_2),'),
    COVERS:art.map(({id,name,group,tags,captionRight,titleRight,actionBelowDate},i)=>(i && i%10===0?'\n':'')+
        '    '+upper(id)+'("'+name+'", CoverGroup.'+upper(group)+', "'+tags+'", captionRight = '+captionRight+
        (titleRight===captionRight?'':', titleRight = '+titleRight)+
        (actionBelowDate?', actionBelowDate = true':'')+'),')
})
update(kotlin+'CoverCatalog.kt',{
    ART:art.map(({id,ink,accent})=>'        Cover.'+upper(id)+' -> Art(R.drawable.cover_'+id+
        ', R.drawable.thumb_'+id+', 0xFF'+upper(ink)+', 0xFF'+upper(accent)+',\n'+
        '            R.drawable.breeze_'+id+', R.drawable.breeze_'+id+'_home, R.drawable.breeze_'+id+
        '_tap, R.raw.subject_'+id+')')
})
update(kotlin+'GalleryIndex.kt',{
    ORDER:series.map(g=>'    CoverGroup.'+upper(g)+',')
})
update('paintings.js',{PAINTINGS:art.map(item=>'    '+JSON.stringify(item)+',')})
update('player.js',{COLLECTIONS:['const newCollections = '+JSON.stringify(volumes.map(v=>v.label))]})
// Include the actual three stops in the source gallery so the tabular index
// stays in sync even for readers who open the repository without JavaScript.
async function writeGuide() {
    const {author,loadCollection}=await import('./sync-subjects.mjs')
    const lines=[
        '# 日屿百景 · 第二辑',
        '',
        '[打开新作画册](index.html#new)　·　[四幅局部回放](volume-two.webp)　·　[全部 225 幅](README.md)',
        '',
        '点缩略图可看 1536 × 1024 原画。把仓库保留在同一目录，用浏览器打开本地画册或表中的画名，可以拖动时间轴、半速播放，或在同一姿态切换原画、桌面矢量、4×2 风景和 2×2 方卡。',
        '',
        '每幅画都用内置图像生成工具单独绘制。下方「创作指令」里的 `template` 是本组画幅要求，用每张图的 `prompt` 替换其中的 `{scene}`，即可读到完整的创作指令。动作由各组源码单独编排。'
    ]
    for (const {label,group,items} of volumes) {
        const scenes=await loadCollection(group)
        lines.push('','## '+label,'',
            '[创作指令]('+group+'/index.json)　·　[动作源码](subjects/'+group+'.mjs)','',
            '| 原画 | 回放与记录示例 | 画面动作 |',
            '| --- | --- | --- |')
        for (const {id,name,example} of items) {
            const [_,caption,one,two,three]=author(id,scenes[id]).split('\n',1)[0].split('|')
            const thumb='../../app/src/main/res/drawable-nodpi/thumb_'+id+'.webp'
            const png=group+'/'+id+'.png'
            const image='[<img width="138" alt="'+name+'" src="'+thumb+'">]('+png+')'
            const link='['+name+'](flight.html#new/'+id+')'
            lines.push('| '+image+' | '+link+'<br>'+example+' | '+[one,two,three].join(' · ')+'<br>'+caption+' |')
        }
    }
    const page=lines.join('\n')+'\n'
    if (check) assert.ok(read('volume-two.md')===page,'Stale volume-two.md. Run node art/atlas/sync-collection.mjs')
    else writeFileSync(resolve(here,'volume-two.md'),page)
}
await writeGuide()

console.log('Volume two · '+art.length+' paintings · '+volumes.map(v=>v.label).join(' · '))
