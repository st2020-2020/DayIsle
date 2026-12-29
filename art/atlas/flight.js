'use strict'

const el = id => document.getElementById(id)
const canvas = el('flight')
const ctx = canvas.getContext('2d')
const photo = el('still')
const crane = paintings.find(p => p.id === 'crane')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let paint, vector = false, ms = 0, frame = 0, last = 0, speed = 1

function render(position) {
    ms = Math.min(sceneMs, Math.max(0, position))
    canvas.style.opacity = String(paint(ms))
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
function show(desktop) {
    if (!photo.naturalWidth) return
    vector = desktop
    el('app').setAttribute('aria-pressed', String(!vector))
    el('widget').setAttribute('aria-pressed', String(vector))
    paint = motionLayer(ctx, crane, vector ? null : photo)
    render(ms)
    if (!frame && (ms === 0 || ms === sceneMs) && !reduce.matches) toggle()
}

el('stage').addEventListener('click', toggle)
el('play').addEventListener('click', toggle)
el('app').addEventListener('click', () => show(false))
el('widget').addEventListener('click', () => show(true))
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

function ready() {
    if (!photo.naturalWidth) {
        el('error').textContent = '没有找到封面。请从项目的 art/atlas 目录打开本页。'
        return
    }
    for (const id of ['stage', 'play', 'track']) el(id).disabled = false
    show(false)
}
if (photo.complete) ready()
else photo.onload = photo.onerror = ready
