#!/usr/bin/env node
// Rank compositions for human review. Input is one folder of existing images.
// No writes, services, external models or temp files. Sharp is optional until run.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {parseArgs} from 'node:util'

const usage='node scripts/compare-covers.mjs --dir IMAGES [--prefix thumb_] [--side left|right|all] [--top 12]'
const {values} = parseArgs({options:{
    dir:{type:'string'},prefix:{type:'string',default:''},side:{type:'string',default:'right'},
    top:{type:'string',default:'12'},help:{type:'boolean'}
}})
if(values.help){console.log(usage);process.exit(0)}
const n=Number(values.top),side=values.side
if(!values.dir || !['left','right','all'].includes(side) || !Number.isInteger(n) || n<1 || n>100){
    console.error(usage)
    process.exit(1)
}
const files=readdirSync(values.dir,{withFileTypes:true}).filter(f=>f.isFile()&&f.name.startsWith(values.prefix)
    &&/\.(webp|png|jpe?g)$/i.test(f.name)).map(f=>f.name).sort()
assert.ok(files.length>=2 && files.length<=1250,'Choose 2–1250 still images with --dir and --prefix')
const sharp=createRequire(import.meta.url)('sharp')
sharp.cache(false)
sharp.concurrency(1)

// Remove the average paper colour. Normalize contrast, then compare both the
// pattern of light/dark masses and their edges. Scores are for sorting only.
const width=24,height=16
const start=side==='right'?11:0,end=side==='left'?13:width
function normalize(a,center){
    const mean=center?a.reduce((s,v)=>s+v,0)/a.length:0
    const norm=Math.sqrt(a.reduce((s,v)=>s+(v-mean)**2,0))
    return Float32Array.from(a,v=>norm>1e-4?(v-mean)/norm:0)
}
async function sample(file){
    const pixels=await sharp(resolve(values.dir,file),{limitInputPixels:33554432})
        .flatten({background:'#ffffff'}).resize(width,height,{fit:'fill'}).greyscale().raw().toBuffer()
    const tone=[],edges=[]
    for(let y=0;y<height;y++) for(let x=start;x<end;x++){
        const i=y*width+x,v=pixels[i]
        tone.push(v)
        if(x>start && y>0)edges.push(Math.hypot(v-pixels[i-1],v-pixels[i-width]))
    }
    return {file,tone:normalize(tone,true),edges:normalize(edges,true)}
}
function dot(a,b){
    let value=0
    for(let i=0;i<a.length;i++)value+=a[i]*b[i]
    return value
}
const prior=[],best=[]
for(const name of files){
    const image=await sample(name)
    for(const other of prior){
        const score=.6*Math.abs(dot(image.tone,other.tone))+.4*dot(image.edges,other.edges)
        if(best.length===n && score<=best.at(-1).score)continue
        best.push({score,first:other.file,second:image.file})
        best.sort((a,b)=>b.score-a.score)
        if(best.length>n)best.pop()
    }
    prior.push(image)
}
console.log(JSON.stringify({count:files.length,side,candidates:best.map(r=>({...r,score:+r.score.toFixed(4)}))}))
