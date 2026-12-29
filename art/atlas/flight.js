'use strict'

const el = id => document.getElementById(id)
const canvas = el('flight')
const ctx = canvas.getContext('2d')
const photo = el('still')
let current = null, loaded = null, pending = null
let sequence = browse
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const modes = ['app','widget','wide','square']
let paint, view = 'app', ms = 0, frame = 0, last = 0, speed = 1

el('track').max = String(sceneMs)
el('duration').textContent = (sceneMs / 1000).toFixed(2)

function render(time) {
    ms = Math.min(sceneMs, Math.max(0, time))
    canvas.style.opacity = paint ? String(paint(ms)) : '0'
    el('track').value = Math.round(ms)
    el('track').style.setProperty('--filled', ms / sceneMs * 100 + '%')
    el('track').setAttribute('aria-valuetext', (ms / 1000).toFixed(2) + ' 秒')
    el('elapsed').textContent = (ms / 1000).toFixed(2)
}
function controls() {
    const end = ms === sceneMs
    const action = frame ? '暂停' : end ? '重播' : '播放'
    el('play').setAttribute('aria-label', action)
    el('stage').setAttribute('aria-label', action + '动画')
    el('start').toggleAttribute('hidden', !!frame || end)
    el('pause').toggleAttribute('hidden', !frame)
    el('repeat').toggleAttribute('hidden', !!frame || !end)
}
function pause() {
    cancelAnimationFrame(frame)
    frame = 0
    controls()
}
function advance(now) {
    if (document.hidden) return pause()
    render(ms + Math.max(0, now - last) * speed)
    last = now
    if (ms >= sceneMs) return pause()
    frame = requestAnimationFrame(advance)
}
function toggle() {
    if (!paint || document.hidden) return
    if (frame) return pause()
    if (ms >= sceneMs) render(0)
    last = performance.now()
    frame = requestAnimationFrame(advance)
    controls()
}
function seek(target) {
    if (!paint) return
    pause()
    render(target)
    controls()
}
// The same paused frame can be inspected with and without the launcher
// caption. Only the SVG labels change between desktop layouts.
const sampleDay = new Date()
sampleDay.setDate(sampleDay.getDate()+345)
const two = n => String(n).padStart(2,'0')
el('sampleDate').textContent = [sampleDay.getFullYear(),two(sampleDay.getMonth()+1),two(sampleDay.getDate())].join('.')
    + '  周' + '日一二三四五六'[sampleDay.getDay()]

function place(id,x,y,px,spacing=0) {
    const label = el(id)
    label.setAttribute('x',x)
    label.setAttribute('y',y)
    label.setAttribute('font-size',px)
    label.setAttribute('letter-spacing',spacing)
}
function fitTitle(title,limit) {
    const letters = Array.from(title)
    return letters.length <= limit ? title : letters.slice(0,limit-1).join('')+'…'
}
function layout() {
    const square = view==='square', framed = square || view==='wide'
    const stage = el('stage')
    stage.dataset.view = view
    el('sampleCard').toggleAttribute('hidden',!framed)
    el('zoom').disabled = framed || !loaded
    if (!framed) return
    el('art').classList.remove('near')
    el('zoom').setAttribute('aria-pressed','false')
    stage.style.setProperty('--tile','url("../../app/src/main/res/drawable-nodpi/thumb_'+current.id+'.webp")')
    stage.style.setProperty('--ink','#'+current.ink)
    el('sampleCard').setAttribute('viewBox',square?'0 0 160 166':'0 0 350 224')
    const spark = square ? 'translate(122 9) scale(.857143)' :
        current.actionBelowDate ? 'translate(21 185)' : 'translate(309 12)'
    el('sampleSpark').setAttribute('transform',spark)
    el('samplePrefix').setAttribute('visibility',square?'visible':'hidden')
    // Advance of "345" in the semibold Outfit font, in em.
    const advance=1.699
    if (square) {
        const bounded=!current.group.startsWith('..'), edge=current.captionRight/350
        const right=bounded?Math.min(.61*160,9.6+150.4*edge):.61*160
        const gap=bounded?2:4, unit=bounded?12:13
        const size=Math.min(41,(right-14-gap-unit-1)/advance)
        stage.style.setProperty('--wash',100*(bounded?Math.min(.43,edge-.105):.43)+'%')
        stage.style.setProperty('--clear',100*(bounded?Math.min(.74,edge+.14):.74)+'%')
        el('sampleName').textContent = fitTitle(current.example,7)
        place('sampleName',14,33,14)
        place('samplePrefix',14,89-size*.46,11)
        place('sampleNumber',14,91.3+size*.37,size)
        place('sampleUnit',14+size*advance+gap,91.3+size*.20+unit*.35,unit)
        place('sampleDate',14,149,11.2)
    } else {
        const {heading,space,font,number} = captionMetrics(current,current.example,345,'还有')
        el('sampleName').textContent = fitTitle(heading,Math.floor(space/(font*1.022))-2)+'还有'
        place('sampleName',23.8,42.6,font,font*.022)
        place('sampleNumber',21.8,121.7,number,-1.8)
        place('sampleUnit',23.8+advance*number-3.6+5,121.7,19)
        place('sampleDate',23.8,150.6,13.5,.66)
    }
}

function show(target) {
    if (!loaded) return
    try {
        if (!paint || (view==='app') !== (target==='app')) {
            paint = motionLayer(ctx, current, target==='app' ? loaded : null)
        }
    } catch {
        pause()
        paint = null
        render(0)
        el('error').textContent = unavailable
        return
    }
    view=target
    layout()
    el('error').textContent = ''
    for (const id of modes) el(id).setAttribute('aria-pressed',String(view===id))
    render(ms)
    if (!frame && (ms === 0 || ms === sceneMs) && !reduce.matches) toggle()
}

el('stage').addEventListener('click', toggle)
el('play').addEventListener('click', toggle)
for (const id of modes) el(id).addEventListener('click', () => show(id))
el('speed').addEventListener('click', () => {
    speed = speed === 1 ? .5 : 1
    el('speed').setAttribute('aria-pressed', String(speed === .5))
    if (!frame && ms === sceneMs && !reduce.matches) toggle()
})
el('zoom').addEventListener('click', () => {
    const near = el('art').classList.toggle('near')
    el('zoom').setAttribute('aria-pressed', String(near))
})
el('track').addEventListener('input', e => seek(Number(e.target.value)))
el('poses').addEventListener('click', e => {
    if (e.target.dataset.ms) seek(Number(e.target.dataset.ms))
})
document.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.target === el('track')) return
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault()
        toggle()
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        seek(ms + (e.key === 'ArrowLeft' ? -1 : 1) * (e.shiftKey ? 250 : 1000 / 60))
    }
})
window.addEventListener('pagehide', pause)
document.addEventListener('visibilitychange', () => { if (document.hidden) pause() })
reduce.addEventListener('change', () => { if (reduce.matches) pause() })

function enable(ready) {
    for (const id of ['stage','play','track',...modes,'speed','zoom']) el(id).disabled = !ready
    for (const button of el('poses').children) button.disabled = !ready
}

// Aim close-ups at the acting joints, including low subjects such as trains.
function focus(item) {
    if (item.id === 'crane') return '0%'
    const ys = Array.from(subjectBook[item.id].matchAll(/^J\|[^|]+\|\d+\|[^|]+\|([^|]+)/gm), m => Number(m[1]))
    const center = (Math.min(...ys) + Math.max(...ys)) / 2
    return Math.max(0,Math.min(100,50 + (center - 120) * 1.28)) + '%'
}

function choose() {
    const link = linkedSelection(location.hash)
    sequence = link.list
    const item = link.item || paintings.find(p => p.id === 'crane')
    current = item
    pause()
    if (pending) pending.onload = pending.onerror = null
    loaded = paint = null
    enable(false)
    layout()
    render(0)
    controls()
    photo.hidden = true
    el('error').textContent = ''
    const info = motionInfo(item)
    document.title = item.name + ' · 日屿'
    el('heading').textContent = item.name
    el('caption').textContent = info?.caption ?? unavailable
    el('back').href = 'index.html' + hashFor(item,sequence === latest)
    el('original').href = item.group + '/' + item.id + '.png'
    if (info) el('art').style.setProperty('--focus', focus(item))
    const poses = el('poses').children
    el('poses').hidden = !info
    info?.poses.forEach((name,i) => {
        poses[i].textContent = name
        poses[i].dataset.ms = String(info.times[i])
    })
    const next = pending = new Image()
    next.onload = () => {
        if (pending !== next) return
        pending = null
        photo.alt = info?.caption ?? item.name
        photo.src = next.src
        photo.hidden = false
        if (!info) return
        loaded = next
        enable(true)
        show(view)
        controls()
    }
    next.onerror = () => {
        if (pending !== next) return
        pending = null
        el('error').textContent = '没有找到封面。请从项目的 art/atlas 目录打开本页。'
    }
    next.src = '../../app/src/main/res/drawable-nodpi/cover_' + item.id + '.webp'
}
function step(delta) {
    const n = sequence.length
    const next = sequence[(sequence.indexOf(current)+n+delta)%n]
    location.hash = hashFor(next,sequence === latest)
}
el('prev').addEventListener('click', () => step(-1))
el('next').addEventListener('click', () => step(1))
window.addEventListener('hashchange', choose)
choose()
