'use strict'

// The original enamel provides surface detail. Each wing has a shoulder,
// a wrist, and three independently banked fans of primary feathers.
// No readback from the picture is required, including on a local file URL.
function craneRenderer(ctx, source = null) {
    const rad = Math.PI / 180
    const rig = craneRig
    const pattern = source && ctx.createPattern(source, 'no-repeat')
    const groups = rig.model.map(part => part.layers.flatMap(layer => {
        if (pattern ? layer.vectorOnly : layer.texture) return []
        const path = new Path2D(layer.path)
        if (layer.texture) return [{path, paint:pattern, rim:0}]
        const {colors, x1, y1, x2, y2, rim} = layer
        let paint = colors[0]
        if (colors.length > 1) {
            paint = ctx.createLinearGradient(x1, y1, x2, y2)
            colors.forEach((c, i) => paint.addColorStop(i / (colors.length - 1), c))
        }
        return [{path, paint, rim}]
    }))
    return (phase, width, height) => {
        rig.move(phase)
        ctx.save()
        ctx.setTransform(width / 1536, 0, 0, height / 1024, 0, 0)
        ctx.globalAlpha = 1
        ctx.lineJoin = 'round'
        ctx.lineCap = 'round'
        ctx.strokeStyle = '#D69841'
        for (let i = 0; i < groups.length; i++) {
            const {axis, x, y} = rig.model[i]
            const p = rig.parts[i]
            ctx.save()
            ctx.translate(p.x, p.y)
            ctx.rotate((p.angle + axis) * rad)
            ctx.scale(p.span, p.chord)
            ctx.rotate(-axis * rad)
            ctx.translate(-x, -y)
            for (const {path, paint, rim} of groups[i]) {
                ctx.fillStyle = paint
                ctx.fill(path)
                if (rim) {
                    ctx.lineWidth = rim
                    ctx.stroke(path)
                }
            }
            ctx.restore()
        }
        ctx.restore()
        return rig.opacity(phase)
    }
}
