'use strict'

// The book is native animation data. No expressions are evaluated during playback.
// Positions are in physical painting coordinates (360 × 240) on all three players.
const SubjectMotion = (() => {
    const props = ['x','y','r','sx','sy','a']
    const rest = [0,0,0,1,1,1]
    const clamp = x => Math.min(1, Math.max(0, x))
    const fade = .045
    const phase = t => clamp((t - fade) / (1 - 2 * fade))
    const opacity = t => clamp(Math.min(t, 1-t) / fade)
    const angle = Math.PI / 180

    // Shape-preserving cubic interpolation. Zero tangents at reversals and
    // both ends, so the hand-off to the stationary painting doesn't jerk.
    function curve(text, defaultValue) {
        if (!text) return () => defaultValue
        if (!text.includes(':')) {
            const value = Number(text)
            return () => value
        }
        const keys = text.split(' ').map(k => k.split(':').map(Number))
        const n = keys.length
        const m = new Float64Array(n)
        const slope = i => (keys[i+1][1]-keys[i][1]) / (keys[i+1][0]-keys[i][0])
        for (let i=1;i<n-1;i++) {
            const a = slope(i-1), b = slope(i)
            if (a*b > 0) m[i] = 2*a*b/(a+b)
        }
        return t => {
            if (t <= keys[0][0]) return keys[0][1]
            if (t >= keys[n-1][0]) return keys[n-1][1]
            let lo = 0, hi = n-1
            while (hi-lo>1) {
                const mid = (lo+hi) >> 1
                if (t >= keys[mid][0]) lo = mid
                else hi = mid
            }
            const dt = keys[hi][0] - keys[lo][0]
            const w = (t-keys[lo][0])/dt, v = 1-w
            return keys[lo][1]*v*v*(1+2*w) + keys[hi][1]*w*w*(1+2*v)
                + dt*w*v*(v*m[lo]-w*m[hi])
        }
    }

    function decode(text) {
        const lines = text.trim().split('\n')
        const [id,caption,...marks] = lines.shift().replace(/^@/,'').split('|')
        const times = marks.pop().split(',').map(Number)
        const groups = [{name:'root',parent:-1,chain:[],alpha:1}]
        const shapes = []
        for (const line of lines) {
            const fields = line.split('|')
            if (fields[0] === 'J') {
                const [,name,up,x,y,axis,...tracks] = fields
                const parent = Number(up)
                groups.push({name,parent,px:+x,py:+y,axis:+axis,
                    chain:[...groups[parent].chain,groups.length],
                    tracks:tracks.map((v,i) => curve(v,rest[i]))})
            } else {
                const [type,g,fill,stroke,width,dx,dy,path] = fields
                shapes.push({type,group:+g,fill,stroke,width:+width,dx:+dx,dy:+dy,path})
            }
        }
        function move(time) {
            for (let i=1;i<groups.length;i++) {
                const g = groups[i]
                for (let j=0;j<props.length;j++) g[props[j]] = g.tracks[j](time)
                g.alpha = clamp(g.a) * groups[g.parent].alpha
            }
        }
        return {id,caption,marks,times,groups,shapes,move}
    }

    function css(s) {
        return s.length === 9 ? '#' + s.slice(3) + s.slice(1,3) : s
    }
    function pigment(ctx, style) {
        if (!style) return null
        if (style.startsWith('#')) return css(style)
        const fields = style.split(',')
        const p = ctx.createLinearGradient(...fields.slice(0,4).map(Number))
        fields.slice(4).forEach((v,i) => p.addColorStop(i/(fields.length-5),css(v)))
        return p
    }

    function renderer(ctx, scene, image) {
        const patterns = new Map()
        function texture(dx,dy) {
            const key = dx + ',' + dy
            if (!patterns.has(key)) {
                const p = ctx.createPattern(image,'no-repeat')
                const w = image.naturalWidth || image.width, h = image.naturalHeight || image.height
                p.setTransform(new DOMMatrix([360/w,0,0,240/h,-dx,-dy]))
                patterns.set(key,p)
            }
            return patterns.get(key)
        }
        const pieces = scene.shapes.filter(q => !image || q.type !== 'D').map(q => {
            const textured = image && (q.type === 'S' || q.type === 'B' && (q.dx || q.dy))
            return {group:q.group, path:new Path2D(q.path),width:q.width,
                paint:textured ? texture(q.dx,q.dy) : pigment(ctx,q.fill),
                stroke:textured ? null : pigment(ctx,q.stroke)}
        })
        const groups = scene.groups
        return (t,width,height) => {
            const blend = opacity(t)
            if (blend <= 0) return 0
            scene.move(phase(t))
            let active = -1
            ctx.save()
            ctx.lineJoin = 'round'
            ctx.lineCap = 'round'
            for (const p of pieces) {
                const g = groups[p.group]
                if (g.alpha <= 0) continue
                if (active !== p.group) {
                    active = p.group
                    ctx.setTransform(width/360,0,0,height/240,0,0)
                    for (const i of g.chain) {
                        const j = groups[i]
                        ctx.translate(j.px+j.x,j.py+j.y)
                        ctx.rotate((j.r+j.axis)*angle)
                        ctx.scale(j.sx,j.sy)
                        if (j.axis) ctx.rotate(-j.axis*angle)
                        ctx.translate(-j.px,-j.py)
                    }
                    ctx.globalAlpha = g.alpha
                }
                if (p.paint) {
                    ctx.fillStyle = p.paint
                    ctx.fill(p.path)
                }
                if (p.stroke && p.width) {
                    ctx.strokeStyle = p.stroke
                    ctx.lineWidth = p.width
                    ctx.stroke(p.path)
                }
            }
            ctx.restore()
            return blend
        }
    }
    return {decode,renderer,curve,phase,fade,opacity}
})()
if (typeof module !== 'undefined') module.exports = SubjectMotion
