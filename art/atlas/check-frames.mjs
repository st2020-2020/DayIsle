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
import {covers} from './sync-subjects.mjs'

const self = fileURLToPath(import.meta.url)
const dir = dirname(self)
const args = process.argv.slice(2)
const W = 252, H = 168
const pixels = ctx => ctx.getImageData(0,0,W,H).data

async function render(ids) {
    const {Path2D,DOMMatrix,createCanvas,loadImage} = createRequire(import.meta.url)('@napi-rs/canvas')
    const scripts = ['motions','paintings','crane-rig','crane','subject','subject-book','player']
    const player = scripts.map(s => readFileSync(resolve(dir,s+'.js'),'utf8')).join('\n')
    const {paintings,motionLayer,motionInfo,sceneMs} = runInNewContext(
        player+'\n;({paintings,motionLayer,motionInfo,sceneMs})',{Path2D,DOMMatrix})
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
            // Compose stretches its canvas. FIT_END on the default 344×220
            // launcher cell puts a 14 dp strip of sky on the left.
            {
                const below=item.actionBelowDate
                const cx=src ? (below ? .068*350+16.5 : 319) : (below ? 20 : 304)
                const cy=src ? (below ? 193 : 31) : (below ? 196 : 26)
                const r=src ? 16.5 : 14
                const sx=(src ? 350 : 330)/W, sy=(src ? 224 : 220)/H
                let contact=0, area=0
                for (let y=0;y<H;y++) for (let x=0;x<W;x++) {
                    if (((x+.5)*sx-cx)**2+((y+.5)*sy-cy)**2>r*r) continue
                    contact+=changed[y*W+x]
                    area++
                }
                // Leave incidental movement at the edge, e.g. small petals.
                assert.ok(contact/area < (below ? .08 : 1/3),
                    label+' action covers movement ('+Math.round(100*contact/area)+'%)')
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
    const library = covers().map(c=>c.id)
    const ids = args.length ? args : library
    for (const id of ids) assert.ok(library.includes(id),'Unknown painting '+id)
    // Native canvas memory is released between batches even on a small host.
    const opts = {stdio:'inherit',env:{...process.env,UV_THREADPOOL_SIZE:'1',RAYON_NUM_THREADS:'1'}}
    for (let i=0;i<ids.length;i+=6) {
        const status = spawnSync(process.execPath,['--max-old-space-size=96','--expose-gc',
            self,'--batch',...ids.slice(i,i+6)],opts)
        if (status.error) throw status.error
        if (status.status!==0) process.exit(1)
    }
    console.log(ids.length+' paintings in both modes · motion, seeking, caption & button clearance, return to rest')
}
