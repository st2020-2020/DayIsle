// Android sees direct resource IDs. The local gallery and native app share
// the same ordered indexes. No catalogue is evaluated on the phone.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const kotlin = '../../app/src/main/java/app/dayisle/android/'
const read = name => readFileSync(resolve(here,name),'utf8')
const check = process.argv.includes('--check')
const editions = [
    {key:'ATLAS_2', number:'二', filename:'volume-two', route:'v2', themes:[
        'festival','lagoon','keepsake','studio','cityscape',
        'forest','arena','legend','seasons','transit'
    ]},
    {key:'ATLAS_3', number:'三', filename:'volume-three', route:'v3', themes:[
        'daydream','rivers','future','stargaze',
        'petals','brush','mecha','orbits',
        'reverie','groves','xenolife','starfolk',
        'coastlight','wandering','farflight','nighttales',
        'prismatic','inkdream','synthesis','sidereal'
    ]},
    {key:'ATLAS_4', number:'四', filename:'volume-four', route:'new', themes:[
        'botanica','pantry','parables','expeditions',
        'plumes','maker','lucky','racers',
        'reef','homebody','matter','coastline',
        'minuscule','fiesta','companions','playground',
        'footlights','fauna','sweets','district'
    ]}
]
const styles = new Map([
    ['唯美','ROMANTIC'],['水墨','INK'],['科幻','SCIFI'],['星空','STARS'],['跨界','FUSION']
])
const aesthetics = new Map([
    ['清雅','GRACE'],['锦绣','SPLENDOR'],['烟火','EVERYDAY'],['绮境','FANTASY'],['漫游','WORLD']
])
// One illustration per solar term, sequenced for browsing from spring to winter.
// These are existing IDs. No other gallery entry, date rule or stored ID is changed.
const solarTerms = [
    ['立春','vhscissorlace'],['雨水','vxcrabapple'],['惊蛰','vahoneybee'],['春分','vxwisteria'],['清明','vxteahill'],['谷雨','vahoopoe'],
    ['立夏','vawhiteeye'],['小满','vasilkworm'],['芒种','vawaterstrider'],['夏至','vxsilktree'],['小暑','vaglowworm'],['大暑','vhjadefan'],
    ['立秋','vttractor'],['处暑','vacricket'],['白露','vhpearstew'],['秋分','vtricepilot'],['寒露','vxlotusroot'],['霜降','vxwish'],
    ['立冬','vhyarnloop'],['小雪','vxplumfrost'],['大雪','vtsnowyak'],['冬至','vticesail'],['小寒','vhhawstick'],['大寒','vticeauger']
]
const styleCodes = new Map([...styles,...aesthetics])
const codes = new Set(), titles = new Set(), labels = new Set()
function prepare(edition) {
    const {key,themes} = edition
    const styled=key==='ATLAS_3', curated=key==='ATLAS_4'
    const art=[]
    const volumes=themes.map(group=>{
        const record=JSON.parse(read(group+'/index.json'))
        assert.equal(record.items.length,10,group+' images')
        assert.match(record.template,/\{scene\}/)
        const {label}=record
        assert.equal(label.length,2,group+' label')
        assert.ok(!labels.has(label) && !styleCodes.has(label) && !['全部','新作','国风','节气','二辑','三辑'].includes(label),group+' duplicate label '+label)
        labels.add(label)
        if (styled) assert.ok(styles.has(record.style),group+' missing style')
        for (const item of record.items) {
            const {id,name,tags,example,captionRight,titleRight=captionRight,actionBelowDate=false,
                ink,accent,prompt}=item
            const style=curated ? item.aesthetic : item.style??record.style
            assert.match(id,/^[a-z][a-z0-9_]*$/)
            assert.ok(!codes.has(id) && !titles.has(name),id+' duplicate illustration '+name)
            codes.add(id)
            titles.add(name)
            assert.ok([name,tags,example,prompt].every(v=>typeof v==='string' && v.trim()),id+' missing metadata')
            assert.doesNotMatch(name+tags+label,/["$\\\r\n]/)
            assert.ok(Number.isInteger(captionRight) && captionRight>=155 && captionRight<=196,id+' caption')
            assert.ok(Number.isInteger(titleRight) && titleRight>=132 && titleRight<=196,id+' title')
            assert.equal(typeof actionBelowDate,'boolean',id+' action position')
            if (curated) {
                assert.ok(aesthetics.has(style),id+' missing aesthetic')
                assert.ok(item.style===undefined && record.style===undefined,id+' conflicting style')
            } else if (styled) assert.ok(styles.has(style),id+' unknown style')
            else assert.equal(style,undefined,id+' unexpected style')
            assert.match(ink,/^[0-9a-fA-F]{6}$/)
            assert.match(accent,/^[0-9a-fA-F]{6}$/)
            art.push({id,name,group,collection:label,style,tags,example,captionRight,titleRight,
                ...(actionBelowDate ? {actionBelowDate} : {}),ink,accent})
        }
        return {...record,group}
    })
    if (styled) {
        for (const style of styles.keys())
            assert.equal(art.filter(p=>p.style===style).length,style==='跨界'?20:45,style+' cover count')
    }
    if (curated) {
        for (const style of aesthetics.keys()) assert.ok(art.some(p=>p.style===style),'Empty style '+style)
        for (const column of [0,1]) assert.equal(new Set(solarTerms.map(pair=>pair[column])).size,24,'Seasonal index')
        for (const [term,id] of solarTerms) assert.ok(art.some(p=>p.id===id && p.style!=='漫游'),term+' missing '+id)
    }
    return {...edition,volumes,art}
}

// Finish compiling all guides before touching any files. Invalid or missing
// scenes should leave a working checkout, including the previous edition.
const outputs = new Map()
function update(file,key,sections) {
    let source=outputs.get(file)??read(file)
    for (const [name,rows] of Object.entries(sections)) {
        const start='// BEGIN '+key+' '+name
        const end='// END '+key+' '+name
        const after=source.indexOf('\n',source.indexOf(start))+1
        const stop=source.lastIndexOf('\n',source.indexOf(end))+1
        assert.ok(source.includes(start) && stop>=after,file+' missing markers for '+key+' '+name)
        source=source.slice(0,after)+rows.join('\n')+'\n'+source.slice(stop)
    }
    outputs.set(file,source)
}
const upper=s=>s.toUpperCase()
function catalogue({key,volumes,art,themes}) {
    update(kotlin+'Covers.kt',key,{
        GROUPS:volumes.map(({group,label})=>'    '+upper(group)+'("'+label+'", CoverEdition.'+key+'),'),
        COVERS:art.map(({id,name,group,tags,captionRight,titleRight,actionBelowDate,style},i)=>
            (i && i%10===0?'\n':'')+'    '+upper(id)+'("'+name+'", CoverGroup.'+upper(group)+', "'+
            tags+'", captionRight = '+captionRight+
            (titleRight===captionRight?'':', titleRight = '+titleRight)+
            (actionBelowDate?', actionBelowDate = true':'')+
            (style?', style = CoverStyle.'+styleCodes.get(style):'')+'),')
    })
    update(kotlin+'CoverCatalog.kt',key,{
        ART:art.map(({id,ink,accent})=>'        Cover.'+upper(id)+' -> Art(R.drawable.cover_'+id+
            ', R.drawable.thumb_'+id+', 0xFF'+upper(ink)+', 0xFF'+upper(accent)+',\n'+
            '            R.drawable.breeze_'+id+', R.drawable.breeze_'+id+'_home, R.drawable.breeze_'+id+
            '_tap, R.raw.subject_'+id+')')
    })
    update(kotlin+'GalleryIndex.kt',key,{ORDER:themes.map(g=>'    CoverGroup.'+upper(g)+',')})
    update('paintings.js',key,{PAINTINGS:art.map(item=>'    '+JSON.stringify(item)+',')})
    const variable={ATLAS_2:'previousCollections',ATLAS_3:'thirdCollections',ATLAS_4:'newCollections'}[key]
    const names=['const '+variable+' = '+JSON.stringify(volumes.map(v=>v.label))]
    if (key==='ATLAS_4') {
        update(kotlin+'GalleryIndex.kt',key,{TERMS:solarTerms.map(([term,id])=>
            '    Cover.'+upper(id)+' to "'+term+'",')})
        names.push('const solarById = new Map([',...solarTerms.map(([term,id])=>
            '    [\''+id+'\',\''+term+'\'],'),'])')
    }
    update('player.js',key,{COLLECTIONS:names})
}

async function guide({key,volumes,art,number,filename,route}) {
    const {author,loadCollection}=await import('./sync-subjects.mjs')
    const lines=[
        '# 日屿百景 · 第'+number+'辑',
        '',
        '[打开本辑画册](index.html#'+route+')　·　[四幅局部回放]('+filename+'.webp)　·　[全部 625 幅](README.md)',
        '',
        '点缩略图可看 1536 × 1024 原画。把仓库保留在同一目录，用浏览器打开本地画册或表中的画名，可以拖动时间轴、半速播放，或在同一姿态切换原画、桌面矢量、4×2 风景和 2×2 方卡。',
        '',
        '每幅画都用内置图像生成工具单独绘制。下方「创作指令」里的 \x60template\x60 是本组画幅要求，用每张图的 \x60prompt\x60 替换其中的 \x60{scene}\x60，即可读到完整的创作指令。动作由各组源码单独编排。'
    ]
    if (key==='ATLAS_3') {
        lines.push('','## 按画风浏览','',Array.from(styles,([style,code])=>
            '['+style+' '+(style==='跨界'?20:45)+' 幅](index.html#style-'+code.toLowerCase()+')').join('　·　'))
        for (const name of styles.keys()) {
            const groups=volumes.filter(v=>v.items.some(i=>(i.style||v.style)===name))
            lines.push('','**'+name+'**　'+groups.map(g=>'['+g.label+'](#'+g.label+')').join('　'))
        }
    }
    if (key==='ATLAS_4') {
        const local=art.filter(p=>p.style!=='漫游').length
        const links=Array.from(aesthetics,([name,code])=>
            '['+name+' '+art.filter(p=>p.style===name).length+' 幅](index.html#style-'+code.toLowerCase()+')')
        lines.push('','## 从国风开始','',
            '[国风 '+local+' 幅](index.html#chinese)　·　'+links.join('　·　'),'',
            '清雅里有宋画的花鸟与写意的瓜藤，锦绣里有红纸窗花和金银簪饰。烟火收录热腾腾的灶台与街巷，绮境把想象藏在砚台和灯里。漫游另收异域城市、舞台与旷野。','',
            volumes.map(v=>'['+v.label+'](#'+v.label+')').join('　'),
            '','## 二十四节气','',
            '[按四季翻阅](index.html#terms)。每个节气选用一幅本辑作品。节气顺序参考[中国非物质文化遗产网](https://www.ihchina.cn/art/detail/id/10348.html)，画面配对是本辑的创作选择。','',
            '| 春 | 夏 | 秋 | 冬 |','| --- | --- | --- | --- |')
        for(let i=0;i<6;i++) lines.push('| '+[0,6,12,18].map(offset=>{
            const [term,id]=solarTerms[offset+i]
            return term+' · ['+art.find(p=>p.id===id).name+'](flight.html#terms/'+id+')'
        }).join(' | ')+' |')
    }
    for (const {label,group,items,style} of volumes) {
        const scenes=await loadCollection(group)
        lines.push('','## '+label,'',
            '[创作指令]('+group+'/index.json)　·　[动作源码](subjects/'+group+'.mjs)','',
            '| 原画 | 回放与记录示例 | 画面动作 |',
            '| --- | --- | --- |')
        for (const item of items) {
            const {id,name,example}=item
            const [_,caption,one,two,three]=author(id,scenes[id]).split('\n',1)[0].split('|')
            const thumb='../../app/src/main/res/drawable-nodpi/thumb_'+id+'.webp'
            const image='[<img width="138" alt="'+name+'" src="'+thumb+'">]('+group+'/'+id+'.png)'
            const link='['+name+'](flight.html#'+route+'/'+id+')'
            const category=item.aesthetic??item.style??style
            const kind=category?category+' · ':''
            lines.push('| '+image+' | '+link+'<br>'+kind+example+' | '+[one,two,three].join(' · ')+'<br>'+caption+' |')
        }
    }
    outputs.set(filename+'.md',lines.join('\n')+'\n')
}
for (const edition of editions.map(prepare)) {
    catalogue(edition)
    await guide(edition)
    console.log('Volume '+edition.number+' · '+edition.art.length+' paintings · '+edition.volumes.map(v=>v.label).join(' · '))
}
for (const [file,content] of outputs) {
    const target=resolve(here,file)
    if (check) assert.ok(read(file)===content,'Stale '+file+'. Run node art/atlas/sync-collection.mjs')
    else if (!existsSync(target)||read(file)!==content) writeFileSync(target,content)
}
