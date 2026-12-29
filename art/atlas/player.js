'use strict'

// The canvas is a transparent layer over the original painting. Each player
// owns its own parsed paths, but never retains another cover's image.
const sceneMs = 3600
// Keep both viewers in the same interleaved order as GalleryIndex.kt.
// BEGIN ATLAS_2 COLLECTIONS
const newCollections = ["岁时","潮汐","心愿","造物","城记","森语","跃动","灵境","物候","乘风"]
// END ATLAS_2 COLLECTIONS
const collectionOrder = ['日屿',...newCollections,'国韵','生灵','星海','相伴','远行','花间','奇境','食光','趣玩','万象','光影','东方','手作','画报']
const series = new Map(collectionOrder.map(key => [key,[]]))
for (const item of paintings) {
    if (!series.has(item.collection)) series.set(item.collection, [])
    series.get(item.collection).push(item)
}
const position = item => series.get(item.collection).indexOf(item)
const browse = [...series.values()].flat().sort((a,b) => position(a)-position(b))
const isNew = item => newCollections.includes(item.collection)
const latest = browse.filter(isNew)
// Keep the new collection selected when going into close-up and back.
// Plain links like #crane still open in the full library.
function linkedSelection(hash) {
    const [tab, id] = hash.slice(1).split('/')
    if (tab === 'new') {
        return {item:latest.find(p=>p.id===id) || latest[0], list:latest}
    }
    return {item:browse.find(p=>p.id===tab), list:browse}
}
const hashFor = (item, fresh) => (fresh ? '#new/' : '#') + item.id
// Banner.kt works in 350 design units. The desktop preview and the
// editable day in the gallery must reserve the same width for every title.
function captionMetrics(item, name, days, suffix) {
    const classic = item.group.startsWith('..')
    const maxWidth = item.collection === '日屿' ? .54 : item.id === 'vinyl' ? .44 : .49
    const roomFor = edge => Math.min(maxWidth * 350, edge - .068 * 350)
    const space = roomFor(item.titleRight ?? item.captionRight)
    const units = s => Array.from(s).reduce((n,c) => n + (c.charCodeAt(0) < 128 ? .57 : 1), 0)
    const prefix = days > 0 && name.length <= 8 && (2 + units(name+suffix))*14.55 <= space
    const heading = (prefix?'距离':'') + name
    const length = units(heading + suffix)
    const font = Math.min(18, Math.max(14, space / Math.max(length, 1) - .55))
    const digits = String(Math.abs(days)).length
    const preferred = digits > 4 ? 48 : digits > 3 ? 59 : 74
    const room = item.captionRight - 49 + 1.8 * (digits - 1)
    const limit = room / (.61 + .665 * (digits - 1))
    const number = days ? classic || digits < 3 ? preferred : Math.min(preferred, limit) : Math.min(43, roomFor(item.captionRight)/4)
    return {heading,space,font,number}
}
const unavailable = '这幅画的动作数据暂不可用，仍可查看原画。'
function motionInfo(item) {
    if (item.id === 'crane') return {
        caption:'白鹤两度振翅，翼尖稍晚转向，乘风掠过云海。',
        poses:['展翅','下拍','滑翔'], times:[655,1098,2772]
    }
    const data = typeof subjectBook !== 'undefined' && subjectBook[item.id]
    if (!data || typeof SubjectMotion === 'undefined') return null
    const [id,caption,...poses] = data.slice(1,data.indexOf('\n',1)).split('|')
    if (id !== '@'+item.id || !caption || poses.length !== 4) return null
    const times = poses.pop().split(',').map(v => Math.round(sceneMs*(SubjectMotion.fade + Number(v)*(1-2*SubjectMotion.fade))))
    if (times.length !== 3 || times.some(t => !(t > 0 && t < sceneMs))) return null
    return {caption,poses,times}
}

function motionLayer(ctx, item, image) {
    const crane = item.id === 'crane'
    const draw = crane ? craneRenderer(ctx, image)
        : SubjectMotion.renderer(ctx, SubjectMotion.decode(subjectBook[item.id]), image)
    const layers = (crane ? choreography(item) : []).map(q => ({...q, outline:new Path2D(q.shape),
        color:'#' + q.rgb.toString(16).padStart(6,'0')}))
    const {width, height} = ctx.canvas
    const sx = width / 350, sy = height / 224
    return ms => {
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.globalAlpha = 1
        ctx.clearRect(0, 0, width, height)
        const opacity = ms > 0 && ms < sceneMs ? draw(ms / sceneMs, width, height) : 0
        for (const q of layers) {
            const t = (ms - q.start) / q.duration
            if (t <= 0 || t >= 1) continue
            const x = q.sx(t), y = q.sy(t)
            const alpha = q.alpha(t) * clearance(x, y)
            if (alpha <= 0.001) continue
            ctx.setTransform(sx, 0, 0, sy, x * sx, y * sy)
            ctx.rotate(q.angle(t) * Math.PI / 180)
            ctx.scale(q.w(t), q.h(t))
            ctx.fillStyle = q.color
            ctx.globalAlpha = Math.min(1, alpha)
            ctx.fill(q.outline)
        }
        return opacity
    }
}
