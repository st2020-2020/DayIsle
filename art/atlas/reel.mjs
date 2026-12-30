// Local release preview. Paint four cropped Android backgrounds through the
// same motion renderer as the gallery. Keep one composited frame in memory.
// node --expose-gc art/atlas/reel.mjs --volume 4 --write
// node art/atlas/reel.mjs --still .43 prints one JPEG as Base64
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {dirname, resolve} from 'node:path'
import {writeFileSync} from 'node:fs'
import {setTimeout as pause} from 'node:timers/promises'
import assert from 'node:assert/strict'
import {author,loadCollection} from './sync-subjects.mjs'
import SubjectMotion from './subject.js'

const args=process.argv.slice(2)
const volume=args[0]==='--volume'?args.splice(0,2)[1]:'4'
assert.ok(volume==='3'||volume==='4','Use --volume 3 or --volume 4')
const [action,phase]=args
assert.ok(action==='--write'||action==='--still','Use --write or --still [0..1]')
const {createCanvas,loadImage,Path2D,DOMMatrix}=createRequire(import.meta.url)('@napi-rs/canvas')
Object.assign(globalThis,{Path2D,DOMMatrix})
const dir=dirname(fileURLToPath(import.meta.url))
const size=280, gap=6, side=size*2+gap, width=size*1.5
const grid=createCanvas(side,side)
const out=grid.getContext('2d')
const overlay=createCanvas(width,size)
const layer=overlay.getContext('2d')
const scenes=[]
const samples=volume==='3' ? [
    ['wandering','mosword'],['mecha','sfsnowsentinel'],
    ['starfolk','stpegasus'],['coastlight','wmsailfish']
] : [
    ['plumes','vaparadise'],['coastline','vtxunpu'],
    ['parables','vxteacircus'],['pantry','vhhotpot']
]
for (const [group,id] of samples) {
    const source=await loadImage(resolve(dir,'../../app/src/main/res/drawable-nodpi/cover_'+id+'.webp'))
    const scene=SubjectMotion.decode(author(id,(await loadCollection(group))[id]))
    const draw=SubjectMotion.renderer(layer,scene,source)
    const still=createCanvas(size,size)
    const base=still.getContext('2d')
    base.imageSmoothingQuality='high'
    base.drawImage(source,size-width,0,width,size)
    scenes.push({draw,still})
}
function paint(t) {
    out.fillStyle='#f5f6fa'
    out.fillRect(0,0,side,side)
    scenes.forEach(({draw,still},i)=>{
        const x=(size+gap)*(i%2),y=(size+gap)*Math.floor(i/2)
        layer.clearRect(0,0,width,size)
        out.drawImage(still,x,y)
        out.globalAlpha=draw(t,width,size)
        out.drawImage(overlay,width-size,0,size,size,x,y,size,size)
        out.globalAlpha=1
    })
}

// Mux opaque WebP chunks so there is no raster stack, intermediate frame
// directory or extra encoder installation. Each frame fully replaces the last.
function chunk(name,data){
    const b=Buffer.alloc(8+data.length+(data.length&1))
    b.write(name,0,4,'ascii')
    b.writeUInt32LE(data.length,4)
    data.copy(b,8)
    return b
}
function u24(n){
    const b=Buffer.alloc(3)
    b.writeUIntLE(n,0,3)
    return b
}
function frame(delay) {
    const image=grid.toBuffer('image/webp',83)
    for(let p=12;p+8<=image.length;){
        const len=image.readUInt32LE(p+4)
        const end=p+8+len+(len&1)
        if(image.toString('ascii',p,p+4)==='VP8 '){
            return chunk('ANMF',Buffer.concat([Buffer.alloc(6),u24(side-1),u24(side-1),u24(delay),
                Buffer.from([2]),image.subarray(p,end)]))
        }
        p=end
    }
    throw new Error('Expected an opaque lossy frame')
}
if(action==='--still'){
    const t=Number(phase??.5)
    assert.ok(t>=0 && t<=1,'Expected a time between 0 and 1')
    paint(t)
    process.stdout.write(grid.toBuffer('image/jpeg',94).toString('base64'))
}else{
    assert.equal(args.length,1)
    const data=[
        Buffer.from('WEBP'),
        chunk('VP8X',Buffer.concat([Buffer.from([2,0,0,0]),u24(side-1),u24(side-1)])),
        chunk('ANIM',Buffer.alloc(6))
    ]
    const frames=108
    const ms=i=>Math.round(3600*i/frames)
    for(let i=0;i<=frames;i++){
        paint(i/frames)
        data.push(frame(i===frames?850:ms(i+1)-ms(i)))
        if(i%6===0)global.gc?.()
        await pause(12)
    }
    const content=chunk('RIFF',Buffer.concat(data))
    writeFileSync(resolve(dir,volume==='3'?'volume-three.webp':'volume-four.webp'),content)
    console.log(side+' × '+side,frames+1,'frames,',content.length,'bytes')
}
