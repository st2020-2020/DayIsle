// Optional, developer-only headless contact sheet. Writes no files.
// Provide @napi-rs/canvas on NODE_PATH, or use "check" without dependencies.
// node art/atlas/proof.mjs wild redpanda .2,.53,.74 both 1.5 135,0,225,240
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {author,loadCollection} from './sync-subjects.mjs'
import SubjectMotion from './subject.js'
const [collection,id,times='poses',mode='both',scale='1.5',crop='135,0,225,240']=process.argv.slice(2)
const recipes = await loadCollection(collection)
if (!id || id==='check') {
    for (const [key,fn] of Object.entries(recipes)) {
        try {
            const s=SubjectMotion.decode(author(key,fn))
            console.log(key,s.groups.length-1,'joints',s.shapes.length,'paths',s.caption)
        } catch(e) {console.error(key,e.message);process.exitCode=1}
    }
} else {
    const scene=SubjectMotion.decode(author(id,recipes[id]))
    const {Path2D,DOMMatrix,loadImage,createCanvas}=createRequire(import.meta.url)('@napi-rs/canvas')
    Object.assign(globalThis,{Path2D,DOMMatrix})
    const img=await loadImage(fileURLToPath(new URL('../../app/src/main/res/drawable-nodpi/cover_'+id+'.webp',import.meta.url)))
    const poses=times==='poses' ? scene.times : times.split(',').map(Number)
    const [x,y,w,h]=crop.split(',').map(Number)
    const z=Number(scale),W=Math.round(360*z),H=Math.round(240*z)
    const tw=Math.round(w*z),th=Math.round(h*z)
    const modes=mode==='both'?[img,null]:mode==='app'?[img]:[null]
    if(tw*th*modes.length*poses.length>3200000||z>4) throw new Error('Use a smaller sheet')
    const sheet=createCanvas(tw*poses.length,th*modes.length), out=sheet.getContext('2d')
    const overlay=createCanvas(W,H), ctx=overlay.getContext('2d')
    const still=createCanvas(W,H), base=still.getContext('2d')
    for (const [j,source] of modes.entries()) {
        const draw=SubjectMotion.renderer(ctx,scene,source)
        for(const [i,p] of poses.entries()) {
            base.globalAlpha=1
            base.drawImage(img,0,0,W,H)
            ctx.setTransform(1,0,0,1,0,0)
            ctx.clearRect(0,0,W,H)
            if (p>=0) {
                base.globalAlpha=draw(SubjectMotion.fade+p*(1-2*SubjectMotion.fade),W,H)
                base.drawImage(overlay,0,0)
            }
            out.drawImage(still,x*z,y*z,w*z,h*z,i*tw,j*th,tw,th)
        }
    }
    process.stdout.write(sheet.toBuffer('image/jpeg',94).toString('base64'))
}
