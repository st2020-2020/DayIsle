'use strict'

// A local art viewer: only the active cover has a canvas. No network, video
// decoder or service worker is needed. Each thumbnail is the Android asset.
const $ = id => document.getElementById(id)
const assetRoot = '../../app/src/main/res/drawable-nodpi/'
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const ctx = $('layer').getContext('2d')
const pad = n => String(n).padStart(2, '0')
const dateValue = date => [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-')
const nextDate = new Date()
nextDate.setDate(nextDate.getDate() + 100)
$('date').value = dateValue(nextDate)
// Interleave collections so adjacent tiles show different media.
const browse = [...paintings].sort((a,b) => (paintings.indexOf(a) % 10) - (paintings.indexOf(b) % 10))
const initial = paintings.find(p => '#' + p.id === location.hash)
let current = initial || paintings[0]
let section = '全部'
let results = browse
let frame = 0
let ready = false
let layers = []
let pending = null
const tiles = new Map()

function clearFrame() {
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
}

function stop() {
    cancelAnimationFrame(frame)
    clearFrame()
    frame = 0
}

function paint(ms) {
    clearFrame()
    for (const q of layers) {
        const t = (ms - q.start) / q.duration
        if (t <= 0 || t >= 1) continue
        const x = q.sx(t), y = q.sy(t)
        const alpha = q.alpha(t) * clearance(x, y)
        if (alpha <= 0.001) continue
        ctx.setTransform(3, 0, 0, 3, x * 3, y * 3)
        ctx.rotate(q.angle(t) * Math.PI / 180)
        ctx.scale(q.w(t), q.h(t))
        ctx.fillStyle = q.color
        ctx.globalAlpha = Math.min(1, alpha)
        ctx.fill(q.outline)
    }
}

function play() {
    stop()
    if (document.hidden || !ready) return
    const start = performance.now()
    function step(now) {
        if (document.hidden || now - start >= 3600) return stop()
        paint(now - start)
        frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
}

function caption() {
    // Treat dates as calendar days. DST and local UTC offsets don't affect a day count.
    const iso = $('date').value || dateValue(nextDate)
    const then = Date.parse(iso)
    const delta = Math.round((then - Date.parse(dateValue(new Date()))) / 86400000)
    const custom = $('event').value.trim()
    const title = custom || current.example
    const heading = (delta > 0 && title.length <= 8 ? '距离' : '') + title
    const suffix = delta > 0 ? '还有' : delta < 0 ? '已过' : ''
    $('eventText').textContent = heading
    $('direction').textContent = suffix
    $('number').textContent = delta ? Math.abs(delta) : '就是今天'
    // Keep the same title, unit and number bounds as Banner.kt.
    const textSpace = Math.min(.49 * 350, current.captionRight - .068 * 350)
    const length = (heading + suffix).split('').reduce((n,c) => n + (c.charCodeAt(0) < 128 ? .57 : 1), 0)
    const titleSize = Math.min(18, Math.max(14, textSpace / Math.max(length, 1) - .55))
    const digits = String(Math.abs(delta)).length
    const preferred = digits > 4 ? 48 : digits > 3 ? 59 : 74
    const room = current.captionRight - 49 + 1.8 * (digits - 1)
    const limit = room / (.61 + .665 * (digits - 1))
    const em = delta ? Math.min(preferred, limit) : Math.min(43, textSpace / 4)
    const style = $('sample').style
    style.setProperty('--title-size', titleSize / 3.5 + 'cqw')
    style.setProperty('--number-size', em / 3.5 + 'cqw')
    style.setProperty('--safe', textSpace / 3.5 + 'cqw')
    $('unit').hidden = !delta
    $('dateText').textContent = iso.replaceAll('-', '.') + '  周' + '日一二三四五六'[new Date(then).getUTCDay()]
}

function show(item, scroll = false) {
    stop()
    ready = false
    current = item
    $('source').href = item.group + '/' + item.id + '.png'
    $('title').textContent = item.name
    $('position').textContent = item.collection + '  ·  ' + pad(paintings.indexOf(item) % 10 + 1) + ' / 10'
    $('cover').style.setProperty('--letter', '#' + item.ink)
    $('stage').style.setProperty('--accent', '#' + item.accent)
    $('event').placeholder = item.example
    $('picture').src = assetRoot + 'thumb_' + item.id + '.webp'
    $('picture').alt = item.name
    $('prev').disabled = $('next').disabled = results.length < 2
    for (const [id, tile] of tiles) tile.setAttribute('aria-pressed', String(id === item.id))
    caption()
    if (scroll) {
        const tile = tiles.get(item.id)
        if (tile && tile.isConnected && matchMedia('(min-width:861px)').matches) {
            tile.scrollIntoView({block:'nearest', behavior:reduced.matches ? 'instant' : 'smooth'})
        }
    }
    if (scroll && $('cover').getBoundingClientRect().bottom < 100) $('stage').scrollIntoView({block:'start'})
    if (pending) pending.onload = pending.onerror = null
    pending = new Image()
    const finish = () => {
        pending = null
        layers = choreography(item).map(q => ({...q, outline:new Path2D(q.shape),
            color:'#' + q.rgb.toString(16).padStart(6,'0')}))
        ready = true
        if (!reduced.matches) play()
    }
    pending.onload = () => {
        $('picture').src = pending.src
        finish()
    }
    // Even if a full-size file is unavailable, keep the tile and its motion.
    pending.onerror = finish
    pending.src = assetRoot + 'cover_' + item.id + '.webp'
}

function filter() {
    const words = $('search').value.toLowerCase().trim().split(/\s+/).filter(Boolean)
    results = browse.filter(p => (section === '全部' || p.collection === section) &&
        words.every(w => [p.name, p.id, p.collection, p.tags].some(s => s.includes(w))))
    $('total').textContent = results.length + ' 幅'
    $('grid').replaceChildren(...results.map(p => tiles.get(p.id)))
    $('empty').hidden = results.length > 0
    $('prev').disabled = $('next').disabled = results.length < 2
    if (results.length && !results.includes(current)) show(results[0])
    for (const btn of $('filters').children) btn.setAttribute('aria-pressed', String(btn.textContent === section))
}

function stepBy(d) {
    if (results.length > 1) show(results[(results.indexOf(current) + d + results.length) % results.length], true)
}

function toggleText(visible) {
    $('sample').hidden = !visible
    $('toggle').setAttribute('aria-pressed', String(visible))
    $('toggle').querySelector('span').textContent = visible ? '隐藏文字' : '显示文字'
}

for (const value of ['全部', ...new Set(paintings.map(p => p.collection))]) {
    const button = document.createElement('button')
    button.textContent = value
    button.addEventListener('click', () => {
        section = value
        $('search').value = ''
        filter()
        button.scrollIntoView({block:'nearest', inline:'nearest'})
        if (results.length && current !== results[0]) show(results[0])
    })
    $('filters').appendChild(button)
}
for (const item of paintings) {
    const el = document.createElement('button')
    el.className = 'tile'
    const img = new Image()
    img.alt = ''
    img.loading = 'lazy'
    img.decoding = 'async'
    img.width = 384
    img.height = 256
    img.src = assetRoot + 'thumb_' + item.id + '.webp'
    const label = document.createElement('span')
    label.textContent = item.name
    el.append(img, label)
    el.addEventListener('click', () => item === current ? play() : show(item, true))
    tiles.set(item.id, el)
}
$('search').addEventListener('input', () => { section = '全部'; filter() })
$('reset').addEventListener('click', () => { section = '全部'; $('search').value = ''; filter() })
$('prev').addEventListener('click', () => stepBy(-1))
$('next').addEventListener('click', () => stepBy(1))
$('toggle').addEventListener('click', () => toggleText($('sample').hidden))
$('event').addEventListener('input', () => { toggleText(true); caption() })
$('date').addEventListener('input', () => { toggleText(true); caption() })
$('replay').addEventListener('click', play)
$('cover').addEventListener('click', play)
window.addEventListener('pagehide', stop)
reduced.addEventListener('change', () => { if (reduced.matches) stop() })
document.addEventListener('visibilitychange', () => { if (document.hidden) stop() })
document.addEventListener('keydown', e => {
    if (e.target instanceof HTMLInputElement || e.altKey || e.metaKey || e.ctrlKey) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        stepBy(e.key === 'ArrowLeft' ? -1 : 1)
    }
})
filter()
show(current, Boolean(initial))
