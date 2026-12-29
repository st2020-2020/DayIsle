'use strict'

// The canvas is a transparent layer over the original painting. Each player
// owns its own parsed paths, but never retains another cover's image.
const sceneMs = 3600
function motionLayer(ctx, item, image) {
    const flight = item.id === 'crane' ? craneRenderer(ctx, image) : null
    const layers = choreography(item).map(q => ({...q, outline:new Path2D(q.shape),
        color:'#' + q.rgb.toString(16).padStart(6,'0')}))
    const {width, height} = ctx.canvas
    const sx = width / 350, sy = height / 224
    return ms => {
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, width, height)
        let opacity = 1
        if (flight) opacity = ms > 0 && ms < sceneMs ? flight(ms / sceneMs, width, height) : 0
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
