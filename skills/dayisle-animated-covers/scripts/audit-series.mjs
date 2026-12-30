#!/usr/bin/env node
// Read-only. --manifest treats JSON as data. --root with motion or release
// imports the chosen DayIsle checkout's authoring modules. Use a trusted checkout.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync, readdirSync, realpathSync, openSync, readSync, closeSync} from 'node:fs'
import {basename, resolve, relative, isAbsolute, sep} from 'node:path'
import {pathToFileURL} from 'node:url'

const usage = [
    'node scripts/audit-series.mjs --manifest assets/series.example.json --stage plan',
    'node scripts/audit-series.mjs --root /path/to/DayIsle --series botanica,lucky --stage art',
    'Stages: plan | art | motion | release. Motion and release load trusted repository code.'
].join('\n')
const args=process.argv.slice(2)
if (args.length===1 && args[0]==='--help') { console.log(usage); process.exit(0) }
const levels=['plan','art','motion','release']
const editions = new Map([
    ['唯美','ROMANTIC'],['水墨','INK'],['科幻','SCIFI'],['星空','STARS'],['跨界','FUSION'],
    ['清雅','GRACE'],['锦绣','SPLENDOR'],['烟火','EVERYDAY'],['绮境','FANTASY'],['漫游','WORLD']
])
const digest = data => createHash('sha256').update(data).digest('hex')
const normalize = s => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ')
const failures=[]
const seen = new Map()
const metrics={artworks:0,assets:0,bytes:0,joints:0,paths:0}
const distribution=new Map()
function unique(type,value,id) {
    const key=type+'|'+value
    if (seen.has(key)) throw Error(id+' 重复的'+type+'，与 '+seen.get(key)+' 相同')
    seen.set(key,id)
}
function parseOptions(){
    const o={}
    while (args.length) {
        const option=args.shift(), v=args.shift()
        if (!['--manifest','--root','--series','--stage'].includes(option) || option in o ||
            !v || v.startsWith('--')) throw Error(usage)
        o[option]=v
    }
    const level=levels.indexOf(o['--stage']??'plan')
    if (level<0) throw Error(usage)
    if (o['--manifest']) {
        if (o['--root']||o['--series']||level!==0) throw Error(usage)
        return {single:resolve(o['--manifest']),level}
    }
    if (!o['--root']||!o['--series']) throw Error(usage)
    const groups=o['--series'].split(',')
    assert.ok(groups.every(g=>/^[a-z]+$/.test(g)) && new Set(groups).size===groups.length,'无效或重复的 --series')
    return {groups,level,root:realpathSync(resolve(o['--root']))}
}
function within(root,...parts) {
    const file=realpathSync(resolve(root,...parts))
    const p=relative(root,file)
    assert.ok(p!=='..' && !p.startsWith('..'+sep) && !isAbsolute(p),'文件不在目标仓库内 '+p)
    return file
}
const text=file=>readFileSync(file,'utf8')
const integer=(v,lo,hi)=> Number.isInteger(v) && v>=lo && v<=hi
function manifest(file) {
    const record=JSON.parse(text(file))
    assert.ok(record && typeof record.label==='string' && record.label===record.label.trim() && record.label.length===2,'主题名需为两个字')
    assert.ok(!editions.has(record.label) && !['全部','新作','国风','节气','二辑','三辑'].includes(record.label),'与画风或导航项重名 '+record.label)
    assert.ok(!/["$\\\r\n]/.test(record.label),'主题含有不安全的代码字符')
    assert.ok(typeof record.template==='string' && record.template.split('{scene}').length===2,'template 需包含一个 {scene}')
    assert.ok(Array.isArray(record.items) && record.items.length,'items 为空')
    unique('主题名',normalize(record.label),file)
    return record
}
function validate(it,rec) {
    assert.ok(it && typeof it==='object' && typeof it.id==='string' && /^[a-z][a-z0-9_]*$/.test(it.id),'无效的资源 id')
    for(const field of ['name','prompt','example','tags']) {
        assert.ok(typeof it[field]==='string' && it[field].trim(),it.id+' 缺少 '+field)
    }
    assert.doesNotMatch(it.name+it.tags,/["$\\\r\n]/,it.id+' 名称或标签含有不安全的代码字符')
    for(const field of ['accent','ink']) assert.match(it[field],/^[0-9a-fA-F]{6}$/,it.id+' '+field+' 要求六位 RGB')
    assert.ok(integer(it.captionRight,155,196),it.id+' captionRight 需在 155..196')
    assert.ok(it.titleRight===undefined||integer(it.titleRight,132,196),it.id+' titleRight 需在 132..196')
    // These limits apply only to the shipped example in the DayIsle previews.
    // Reserve the two-character suffix, not the optional prefix.
    const count=Array.from(it.example).length
    const room=Math.min(.49*350,(it.titleRight??it.captionRight)-.068*350)
    assert.ok(count<=7,it.id+' 2×2 示例过长，最多七个字')
    assert.ok((count+2)*14*1.022<=room,it.id+' 4×2 示例过长，需保留后缀')
    assert.ok(it.actionBelowDate===undefined||typeof it.actionBelowDate==='boolean',it.id+' actionBelowDate 应为布尔值')
    if ('style' in rec) assert.ok([...editions.keys()].slice(0,5).includes(rec.style),it.id+' 未定义的组画风 '+rec.style)
    if ('aesthetic' in it) assert.ok(!('style' in it) && !('style' in rec),it.id+' 画风字段冲突')
    const style='aesthetic' in it ? it.aesthetic : 'style' in it ? it.style : rec.style
    if ('aesthetic' in it || 'style' in it || 'style' in rec) {
        const keys=[...editions.keys()]
        const allowed='aesthetic' in it ? keys.slice(5) : keys.slice(0,5)
        assert.ok(allowed.includes(style),it.id+' 未定义的画风 '+style)
        distribution.set(style,(distribution.get(style)??0)+1)
    }
    unique('编号',it.id,it.name)
    unique('画名',normalize(it.name),it.id)
    unique('场景指令',normalize(it.prompt),it.id)
    return style
}
function dimensions(data,format) {
    if(format==='png') {
        assert.ok(data.length>32 && data.subarray(0,8).toString('hex')==='89504e470d0a1a0a' &&
            data.toString('ascii',12,16)==='IHDR','PNG 文件头异常')
        return [data.readUInt32BE(16),data.readUInt32BE(20)]
    }
    assert.ok(data.length>=30 && data.toString('ascii',0,4)==='RIFF' && data.toString('ascii',8,12)==='WEBP','WebP 文件头异常')
    switch (data.toString('ascii',12,16)) {
        case 'VP8 ': return [data.readUInt16LE(26)&16383,data.readUInt16LE(28)&16383]
        case 'VP8L': {
            const packed=data.readUInt32LE(21)
            return [1+(packed&16383),1+(packed>>>14&16383)]
        }
        case 'VP8X':
            assert.ok(!(data[20]&2),'封面应为静态 WebP')
            return [data.readUIntLE(24,3)+1,data.readUIntLE(27,3)+1]
        default: throw Error('WebP 编码头异常')
    }
}
function asset(file,format,w,h,kind,id) {
    const d=createHash('sha256'),fd=openSync(file,'r'),buf=Buffer.alloc(64*1024)
    let size=0,expected=0
    try {
        for(let n;(n=readSync(fd,buf,0,buf.length,null))>0;) {
            const bytes=buf.subarray(0,n)
            if (!size) {
                assert.deepEqual(dimensions(bytes,format),[w,h],basename(file)+' 画幅异常')
                if (format==='webp') expected=bytes.readUInt32LE(4)+8
            }
            d.update(bytes)
            size+=n
        }
    } finally { closeSync(fd) }
    assert.ok(size>32,file+' 为空')
    if (format==='webp') assert.equal(size,expected,file+' RIFF 长度异常')
    unique(kind,d.digest('hex'),id)
    metrics.assets++
    metrics.bytes+=size
}
function validateScene(id,recipe,tools) {
    assert.equal(typeof recipe,'function',id+' 缺少动作')
    const code=tools.author(id,recipe)
    const rig=tools.decode(code)
    assert.ok(rig.caption.trim() && rig.marks.length===3 && rig.marks.every(s=>s.trim()),id+' 缺少动作或姿态标题')
    assert.equal(new Set(rig.marks.map(normalize)).size,3,id+' 姿态标题应有三种')
    unique('动作叙述',normalize(rig.caption),id)
    const active=new Set(),used=new Set(),signature=[]
    for (const shape of rig.shapes) {
        assert.ok(Buffer.byteLength(shape.path)<32767,id+' 路径过长')
        if(shape.type!=='D')for (const index of rig.groups[shape.group].chain) used.add(index)
    }
    for(let i=0;i<=120;i++) {
        rig.move(i/120)
        for (const index of used) {
            const g=rig.groups[index],pose=[g.x,g.y,g.r,g.sx,g.sy]
            assert.ok(pose.every(Number.isFinite)&&g.a>=-.0001&&g.a<=1.0001,id+' 轨迹越界 '+g.name)
            if(g.alpha>.05 && pose.some((v,k)=>Math.abs(v-g.tracks[k](0))>.001))active.add(index)
            if(i%10===0)signature.push(pose.map(v=>Math.round(v*1000)).join('/'))
        }
    }
    assert.ok(active.size>=2,id+' 需要至少两个有效活动关节')
    unique('运动轨迹',digest(signature.join(' ')),id)
    metrics.joints+=rig.groups.length-1
    metrics.paths+=rig.shapes.length
    return code
}
async function run(){
    const {single,level,root,groups}=parseOptions()
    const atlas=(...args)=>within(root,'art/atlas',...args)
    const kt=(file)=>within(root,'app/src/main/java/app/dayisle/android',file)
    let tools,book,catalog,android,paintings
    if(level>=2){
        const authoring=await import(pathToFileURL(atlas('sync-subjects.mjs')).href)
        const motion=(await import(pathToFileURL(atlas('subject.js')).href)).default
        tools={author:authoring.author,decode:motion.decode}
    }
    if(level===3){
        book=text(atlas('subject-book.js'))
        catalog=text(kt('CoverCatalog.kt'))
        android=text(kt('Covers.kt'))
        paintings=new Map()
        for (const row of text(atlas('paintings.js')).split('\n')) {
            if (!row.trim().startsWith('{"id":"')) continue
            const item=JSON.parse(row.trim().replace(/,$/,''))
            assert.ok(!paintings.has(item.id),item.id+' 离线画册编号重复')
            paintings.set(item.id,item)
        }
    }
    for (const group of groups??['manifest']) {
        const rec=manifest(single??atlas(group,'index.json'))
        if (level>=1) {
            const png=readdirSync(atlas(group)).filter(f=>f.endsWith('.png')).sort()
            assert.deepEqual(png,rec.items.map(it=>it.id+'.png').sort(),group+' 原画和清单不一致')
        }
        let recipes
        if(level>=2){
            recipes=(await import(pathToFileURL(atlas('subjects',group+'.mjs')).href)).default
            assert.deepEqual(Object.keys(recipes).sort(),rec.items.map(it=>it.id).sort(),group+' 动作和清单不一致')
        }
        for(const [i,it] of rec.items.entries()){
            const label=group+'['+(it?.id??i)+']'
            try {
                const style=validate(it,rec)
                const id=it.id
                if (level>=1) {
                    const dir='app/src/main/res/drawable-nodpi'
                    asset(atlas(group,id+'.png'),'png',1536,1024,'原画',id)
                    asset(within(root,dir,'cover_'+id+'.webp'),'webp',1536,1024,'封面',id)
                    asset(within(root,dir,'thumb_'+id+'.webp'),'webp',384,256,'缩略图',id)
                }
                const code=level>=2?validateScene(id,recipes[id],tools):null
                if (level===3) {
                    const key=id.toUpperCase()
                    const line=android.split('\n    '+key+'("')[1]?.split('\n',1)[0]
                    assert.ok(line && line.startsWith(it.name+'", CoverGroup.'+group.toUpperCase()+', "'+it.tags+'"'),id+' Android 目录不匹配')
                    assert.equal(line.match(/style = CoverStyle\.(\w+)/)?.[1],editions.get(style),id+' Android 画风')
                    assert.equal(+(line.match(/captionRight = (\d+)/)?.[1]??196),it.captionRight,id+' Android 数字区')
                    assert.equal(+(line.match(/titleRight = (\d+)/)?.[1]??it.captionRight),it.titleRight??it.captionRight,id+' Android 标题区')
                    assert.equal(line.includes('actionBelowDate = true'),!!it.actionBelowDate,id+' Android 按钮位置')
                    const art=catalog.split('Cover.'+key+' -> Art(')[1]?.split(')',1)[0]
                    for(const value of ['cover_'+id,'thumb_'+id,'breeze_'+id,'breeze_'+id+'_home','breeze_'+id+'_tap']){
                        assert.ok(art?.split(/[\s,]+/).includes('R.drawable.'+value),id+' 缺少资源 '+value)
                    }
                    assert.ok(art.split(/[\s,]+/).includes('R.raw.subject_'+id),id+' 缺少原生动作引用')
                    assert.deepEqual(art.toUpperCase().match(/0XFF[A-F0-9]{6}/g),
                        [it.ink,it.accent].map(v=>'0XFF'+v.toUpperCase()),id+' Android 颜色未同步')
                    const tick=String.fromCharCode(96)
                    assert.ok(book.includes('subjectBook.'+id+' = '+tick+'\n'+code+'\n'+tick+'\n'),id+' 动作数据未同步')
                    const row=paintings.get(id)
                    assert.ok(row,id+' 离线画册未收录')
                    assert.deepEqual([row.group,row.name,row.collection,row.style,row.ink,row.accent,row.tags,row.example],
                        [group,it.name,rec.label,style,it.ink,it.accent,it.tags,it.example],id+' 离线画册不一致')
                    assert.deepEqual([row.captionRight,row.titleRight,!!row.actionBelowDate],
                        [it.captionRight,it.titleRight??it.captionRight,!!it.actionBelowDate],id+' 离线画册排版未同步')
                }
                metrics.artworks++
            } catch (err) { failures.push(label+' '+err.message) }
        }
    }
    if (failures.length) throw Error(failures.join('\n'))
    const result={stage:levels[level],series:groups?.length??1,artworks:metrics.artworks}
    if (level>=1)Object.assign(result,{assets:metrics.assets,bytes:metrics.bytes})
    if (level>=2)Object.assign(result,{joints:metrics.joints,paths:metrics.paths})
    if(distribution.size)result.styles=Object.fromEntries(distribution)
    console.log(JSON.stringify(result))
}
run().catch(err=>{console.error(err.message);process.exitCode=1})
