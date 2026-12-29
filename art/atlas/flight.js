'use strict'

const el = id => document.getElementById(id)
const canvas = el('flight')
const ctx = canvas.getContext('2d')
const photo = el('still')
let current = null, loaded = null, pending = null
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let paint, vector = false, ms = 0, frame = 0, last = 0, speed = 1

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
function show(desktop) {
    if (!loaded) return
    try { paint = motionLayer(ctx, current, desktop ? null : loaded) }
    catch {
        pause()
        paint = null
        render(0)
        el('error').textContent = unavailable
        return
    }
    vector = desktop
    el('error').textContent = ''
    el('app').setAttribute('aria-pressed', String(!vector))
    el('widget').setAttribute('aria-pressed', String(vector))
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

function enable(ready) {
    for (const id of ['stage','play','track','app','widget','speed','zoom']) el(id).disabled = !ready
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
    const item = paintings.find(p => '#' + p.id === location.hash) || paintings.find(p => p.id === 'crane')
    current = item
    pause()
    if (pending) pending.onload = pending.onerror = null
    loaded = paint = null
    enable(false)
    render(0)
    controls()
    photo.hidden = true
    el('error').textContent = ''
    const info = motionInfo(item)
    document.title = item.name + ' · 日屿'
    el('heading').textContent = item.name
    el('caption').textContent = info?.caption ?? unavailable
    el('back').href = 'index.html#' + item.id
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
        show(vector)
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
    const n = browse.length
    location.hash = browse[(browse.indexOf(current)+n+delta)%n].id
}
el('prev').addEventListener('click', () => step(-1))
el('next').addEventListener('click', () => step(1))
window.addEventListener('hashchange', choose)
choose()
