// Encode one existing original for the Android catalogue. No Android tools.
// NODE_PATH may point to an existing sharp installation.
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {dirname,resolve} from 'node:path'
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const sharp = createRequire(import.meta.url)('sharp')
sharp.cache(false)
sharp.concurrency(1)
const root=dirname(fileURLToPath(import.meta.url))
const readIndex = group => JSON.parse(readFileSync(resolve(root,group,'index.json'),'utf8')).items
const rgb=s=>s.match(/../g).map(x=>parseInt(x,16))
const hex=arr=>Buffer.from(arr).toString('hex')
const lum=arr=>arr.map(v=>v/255).map(x=>x<.04045?x/12.92:((x+.055)/1.055)**2.4)
    .reduce((v,x,i)=>v+[.2126,.7152,.0722][i]*x,0)
function passes(text,paper,alpha) {
    const a=lum(text.map((x,i)=>Math.floor(x*alpha+paper[i]*(1-alpha))))+.05
    const b=lum(paper)+.05
    return Math.max(a,b)/Math.min(a,b)>=4.5
}

// A resource can have the right filename, dimensions and contrast but belong
// to a different painting. Compare the subject half, where most of the detail
// is. This intentionally allows for the two lossy WebP encodings.
async function preview(input) {
    return input.resize(60,40,{fit:'fill'}).removeAlpha().toColourspace('srgb').raw().toBuffer()
}
function checkSubject(png,encoded,label) {
    assert.equal(png.length,60*40*3)
    assert.equal(encoded.length,png.length)
    let error=0
    for(let y=0;y<40;y++) {
        for(let i=(y*60+30)*3;i<(y+1)*60*3;i++) error+=Math.abs(png[i]-encoded[i])
    }
    const average=error/(30*40*3)
    assert.ok(average<12,label+' differs from original | mean subject error '+average.toFixed(2))
}
async function processImage(group,id,ink,check,quiet=false) {
    assert.match(group,/^[a-z]+$/)
    assert.match(id,/^[a-z][a-z0-9_]*$/)
    const original=resolve(root, group, id+'.png')
    const assets=resolve(root,'../../app/src/main/res/drawable-nodpi')
    const cover=resolve(assets,'cover_'+id+'.webp')
    const thumb=resolve(assets,'thumb_'+id+'.webp')
    const metadata=await sharp(original).metadata()
    assert.equal(metadata.format,'png')
    assert.equal(metadata.width,1536,'Use a full resolution landscape original')
    assert.equal(metadata.height,1024,'Use a full resolution landscape original')
    if (!check) {
        assert.ok(!existsSync(cover) && !existsSync(thumb),id+' already has assets')
        const scene=await sharp(original).webp({quality:90,effort:4}).toBuffer()
        const tile=await sharp(original).resize(384,256).webp({quality:84,effort:4}).toBuffer()
        writeFileSync(cover,scene,{flag:'wx'})
        writeFileSync(thumb,tile,{flag:'wx'})
    }
    const {data,info}=await sharp(cover).removeAlpha().raw().toBuffer({resolveWithObject:true})
    const small=await sharp(thumb).metadata()
    assert.equal(small.format,'webp',id+' thumbnail')
    assert.equal((await sharp(cover).metadata()).format,'webp',id+' full size')
    assert.ok(small.width===384 && small.height===256 && info.width===1536 && info.height===1024)
    const get=(x,y)=>{
        const p=(Math.floor(y*info.height)*info.width + Math.floor(x*info.width))*info.channels
        return Array.from(data.subarray(p,p+3))
    }
    function contrast(ink) {
        const text=rgb(ink)
        let valid=0,total=0
        for(let y=12;y<=68;y+=2) for(let x=7;x<=(y<58?50:38);x+=2) {
            if(passes(text,get(x/100,y/100),y<58?1:224/255)) valid++
            total++
        }
        return [Number((valid/total).toFixed(4)),passes(text,get(.2,1/3),1)]
    }
    if(check) {
        const art=await preview(sharp(original))
        checkSubject(art,await preview(sharp(cover)),id+' full WebP')
        checkSubject(art,await preview(sharp(thumb)),id+' thumbnail')
        assert.match(ink,/^[0-9a-fA-F]{6}$/)
        const [ratio,center]=contrast(ink)
        assert.ok(ratio>=.97 && center,id+' text contrast '+ratio)
        if(quiet)return ratio
    }
    const swatches=[...new Set([ink,'101A2A','FCF9F2','000000','FFFFFF'].filter(Boolean))]
    const colors=swatches.map(s=>{
        const [n,ok]=contrast(s)
        return s+'='+n+(ok?'':'!')
    })
    console.log(id,'paper',hex(get(.2,1/3)),colors.join(' '))
}

const args=process.argv.slice(2)
if(args[0]==='--check-all') {
    const groups=args.length>1?args.slice(1):readdirSync(root)
        .filter(f=>/^[a-z]+$/.test(f) && existsSync(resolve(root,f,'index.json')))
    let total=0
    for(const group of groups) {
        assert.match(group,/^[a-z]+$/)
        const items=readIndex(group)
        const pngs=readdirSync(resolve(root,group)).filter(f=>f.endsWith('.png')).sort()
        assert.deepEqual(pngs,items.map(item=>item.id+'.png').sort(),group)
        let floor=1
        for(const item of items) {
            floor=Math.min(floor,await processImage(group,item.id,item.ink,true,true))
            global.gc?.()
            total++
        }
        console.log(group,items.length,'covers, minimum text pass rate',floor)
    }
    if(args.length===1)assert.equal(total,500)
    console.log(total+' covers, originals, thumbnails and contrast verified')
} else {
    const [group,id,option]=args
    assert.ok(args.length===2 || (args.length===3 && option==='--check'),
        'Use <theme> <id> [--check] or --check-all [themes...]')
    assert.match(group,/^[a-z]+$/)
    const index=resolve(root,group,'index.json')
    const ink=existsSync(index)?readIndex(group).find(r=>r.id===id)?.ink:null
    await processImage(group,id,ink,option==='--check')
}
