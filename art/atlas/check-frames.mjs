// Developer check for both renderers. Uses the gallery players and the
// packaged paintings, without starting an emulator, writing frames or a server.
// NODE_PATH can point to an existing installation of @napi-rs/canvas.
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {runInNewContext} from 'node:vm'
import {author,covers,loadCollection} from './sync-subjects.mjs'

const self = fileURLToPath(import.meta.url)
const dir = dirname(self)
const args = process.argv.slice(2)
// Check newly authored artwork before replacing the published book.
const local = args[0]==='--series' ? args.splice(0,2)[1] : null
if (local) assert.match(local,/^[a-z]+$/)
const seriesItems = local ? JSON.parse(readFileSync(resolve(dir,local,'index.json'),'utf8')).items : null
const W = 252, H = 168
const pixels = ctx => ctx.getImageData(0,0,W,H).data

async function render(ids) {
    const {Path2D,DOMMatrix,createCanvas,loadImage} = createRequire(import.meta.url)('@napi-rs/canvas')
    const scripts = local ? ['subject','player'] : ['motions','paintings','crane-rig','crane','subject','subject-book','player']
    const player = scripts.map(s => readFileSync(resolve(dir,s+'.js'),'utf8')).join('\n')
    const globals = {Path2D,DOMMatrix}
    if (local) {
        const recipes=await loadCollection(local)
        globals.paintings=seriesItems.map(p=>({...p,group:local}))
        globals.subjectBook=Object.fromEntries(ids.map(id=>[id,'\n'+author(id,recipes[id])+'\n']))
    }
    const {paintings,motionLayer,motionInfo,sceneMs,miniGeometry} = runInNewContext(
        player+'\n;({paintings,motionLayer,motionInfo,sceneMs,miniGeometry})',globals)
    const base = createCanvas(W,H).getContext('2d')
    const layer = createCanvas(W,H).getContext('2d')
    base.imageSmoothingQuality = 'high'
    async function check(id) {
        const item = paintings.find(p => p.id===id)
        const img = await loadImage(resolve(dir,'../../app/src/main/res/drawable-nodpi/cover_'+id+'.webp'))
        assert.ok(Math.abs(img.width/img.height-1.5)<.01,id+' image aspect')
        base.drawImage(img,0,0,W,H)
        const paper = pixels(base)
        for (const src of [img,null]) {
            const label = id+(src?' original':' vector')
            const paint = motionLayer(layer,item,src)
            const changed = new Uint8Array(W*H)
            const frame = ms => {
                const scale = paint(ms)
                assert.ok(scale>=0 && scale<=1,label+' opacity')
                const rgba = pixels(layer)
                for (let i=0;i<rgba.length;i+=4) {
                    const a = scale*rgba[i+3]/255
                    let diff=0
                    for (let c=i;c<i+3;c++) {
                        const d = (rgba[c]-paper[c])*a
                        rgba[c] = paper[c]+d
                        diff += Math.abs(d)
                    }
                    rgba[i+3] = paper[i+3]
                    if (diff>100) changed[i/4]=1
                }
                return rgba
            }
            const compare = (a,b) => Buffer.compare(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),
                new Uint8Array(b.buffer,b.byteOffset,b.byteLength))===0
            assert.ok(compare(frame(0),paper),label+' first frame')
            const first = frame(.34*sceneMs), second = frame(.67*sceneMs)
            assert.ok(compare(first,frame(.34*sceneMs)),label+' seek changed the image')
            let moving=0
            for(let i=0;i<first.length;i+=4) {
                const difference = Math.abs(first[i]-second[i])+Math.abs(first[i+1]-second[i+1])
                    +Math.abs(first[i+2]-second[i+2])
                if (difference>18) moving++
            }
            assert.ok(moving>30,label+' static mid-scene')
            for (const ms of motionInfo(item).times) assert.ok(!compare(frame(ms),paper),label+' pose '+ms)
            for (let i=1;i<19;i++) frame(i*sceneMs/19)
            assert.ok(compare(frame(sceneMs),paper),label+' last frame')

            // Estimate silhouette overlap at the two actual button sizes.
            // Compose stretches its canvas. A default 344 × 220 launcher
            // cell centre-crops the 3:2 painting and vector together.
            {
                const below=item.actionBelowDate
                const cx=src ? (below ? .068*350+16.5 : 319) : (below ? 34 : 318)
                const cy=src ? (below ? 193 : 31) : (below ? 196 : 26)
                const r=src ? 16.5 : 14
                const sx=(src ? 350 : 344)/W, sy=src ? 224/H : sx
                const top=src ? 0 : (220-H*sy)*.5
                let contact=0, area=0
                for (let y=0;y<H;y++) for (let x=0;x<W;x++) {
                    if (((x+.5)*sx-cx)**2+((y+.5)*sy+top-cy)**2>r*r) continue
                    contact+=changed[y*W+x]
                    area++
                }
                // Leave incidental movement at the edge, e.g. small petals.
                assert.ok(contact/area < (below ? .08 : 1/3),
                    label+' action covers movement ('+Math.round(100*contact/area)+'%)')
            }

            if (!src) {
                // Project vector pixels through the 2 × 2 paper gradients
                // for both a regular cell and a shorter launcher row.
                for (const [width,height] of [[160,166],[105,90],[220,148]]) {
                    const {bounded,art,left,top,right,wash,clear}=miniGeometry(item,width,height)
                    assert.ok(top>=height*.18 && wash>0 && clear>wash && clear<1,label+' mini bounds')
                    const scale=Math.min(width/160,height/148)
                    const badge=Math.min(1,Math.max(2/3,scale))
                    const mid=height*.55
                    let visible=0, behind=0
                    for(let i=0;i<changed.length;i++) {
                        if(!changed[i]) continue
                        const u=(i%W+.5)/W, v=(Math.floor(i/W)+.5)/H
                        const x=left+u*art, y=top+v*art/1.5
                        const alpha=Math.min(1,v/.14,(1-v)/.14)*Math.max(0,Math.min(1,(u-wash)/(clear-wash)))
                        if(bounded && x<=right && Math.abs(y-mid)<20*scale) behind=Math.max(behind,alpha)
                        if(alpha<.35 || (x-width+26*badge)**2+(y-21*badge)**2<(12*badge)**2) continue
                        const p=i*4
                        if(alpha*(Math.abs(first[p]-second[p])+Math.abs(first[p+1]-second[p+1])
                            +Math.abs(first[p+2]-second[p+2]))>18)visible++
                    }
                    assert.ok(behind<=.1251,label+' mini numeral area '+width+'px')
                    assert.ok(visible>4,label+' no visible motion on '+width+' × '+height+' square')
                }
            }

            // Atlas layouts specify a right edge for the title and number in
            // 350 design units. Ignore isolated antialiased edge pixels.
            if (!item.group.startsWith('..')) {
                let intrusion=0
                for (let y=14;y<=95;y++) {
                    const edge=y*224/H<51?(item.titleRight??item.captionRight):item.captionRight
                    for(let x=0;x*350/W<edge-2;x++) intrusion+=changed[y*W+x]
                }
                assert.ok(intrusion<9,label+' moved into text area ('+intrusion+' pixels)')
            }
        }
    }
    for (const id of ids) {
        await check(id)
        global.gc?.()
    }
}

if (args[0]==='--batch') {
    await render(args.slice(1))
} else {
    const library = (seriesItems??covers()).map(c=>c.id)
    const ids = args.length ? args : library
    for (const id of ids) assert.ok(library.includes(id),'Unknown painting '+id)
    // Native canvas memory is released between batches even on a small host.
    const opts = {stdio:'inherit',env:{...process.env,UV_THREADPOOL_SIZE:'1',RAYON_NUM_THREADS:'1'}}
    for (let i=0;i<ids.length;i+=6) {
        const status = spawnSync(process.execPath,['--max-old-space-size=96','--expose-gc',
            self,...(local?['--series',local]:[]),'--batch',...ids.slice(i,i+6)],opts)
        if (status.error) throw status.error
        if (status.status!==0) process.exit(1)
    }
    console.log(ids.length+' paintings in both modes · motion, seeking, caption & button clearance, square layouts, return to rest')
}
