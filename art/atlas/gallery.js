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
for (const p of paintings) p.action = motionInfo(p)?.caption ?? ''
const initial = paintings.find(p => '#' + p.id === location.hash)
let current = initial || browse[0]
let section = '全部'
let results = browse
let frame = 0
let paint = null
let pending = null
const tiles = new Map()

function stop() {
    cancelAnimationFrame(frame)
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    ctx.canvas.style.opacity = ''
    frame = 0
}

function play() {
    stop()
    if (document.hidden || !paint) return
    const start = performance.now()
    function step(now) {
        if (document.hidden || now - start >= sceneMs) return stop()
        ctx.canvas.style.opacity = String(paint(Math.max(0, now - start)))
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
    const classic = current.group.startsWith('..')
    const roomWidth = current.collection === '日屿' ? .54 : current.id === 'vinyl' ? .44 : .49
    const textSpace = Math.min(roomWidth * 350, current.captionRight - .068 * 350)
    const length = (heading + suffix).split('').reduce((n,c) => n + (c.charCodeAt(0) < 128 ? .57 : 1), 0)
    const titleSize = Math.min(18, Math.max(14, textSpace / Math.max(length, 1) - .55))
    const digits = String(Math.abs(delta)).length
    const preferred = digits > 4 ? 48 : digits > 3 ? 59 : 74
    const room = current.captionRight - 49 + 1.8 * (digits - 1)
    const limit = room / (.61 + .665 * (digits - 1))
    const em = delta ? classic || digits < 3 ? preferred : Math.min(preferred, limit) : Math.min(43, textSpace / 4)
    const style = $('sample').style
    style.setProperty('--title-size', titleSize / 3.5 + 'cqw')
    style.setProperty('--number-size', em / 3.5 + 'cqw')
    style.setProperty('--safe', textSpace / 3.5 + 'cqw')
    $('unit').hidden = !delta
    $('dateText').textContent = iso.replaceAll('-', '.') + '  周' + '日一二三四五六'[new Date(then).getUTCDay()]
}

function show(item, scroll = false) {
    stop()
    paint = null
    current = item
    if (location.hash !== '#' + item.id) {
        // A few local file viewers block the history API.
        try { history.replaceState(null, '', '#' + item.id) } catch {}
    }
    $('replay').disabled = $('cover').disabled = true
    $('flight').href = 'flight.html#' + item.id
    $('sceneCaption').textContent = item.action || unavailable
    $('source').href = item.group + '/' + item.id + '.png'
    $('title').textContent = item.name
    $('position').textContent = item.collection + '  ·  ' + pad(position(item)+1) + ' / ' + pad(series.get(item.collection).length)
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
    const next = pending = new Image()
    const finish = image => {
        if (pending !== next || current !== item) return
        pending = null
        if (image) $('picture').src = image.src
        if (!item.action) return
        try { paint = motionLayer(ctx, item, image) }
        catch {
            $('sceneCaption').textContent = unavailable
            return
        }
        $('replay').disabled = $('cover').disabled = false
        if (!reduced.matches) play()
    }
    next.onload = () => finish(next)
    // Even if a full-size file is unavailable, keep the tile and its motion.
    next.onerror = () => finish(null)
    next.src = assetRoot + 'cover_' + item.id + '.webp'
}

function filter() {
    const words = $('search').value.toLowerCase().trim().split(/\s+/).filter(Boolean)
    results = browse.filter(p => (section === '全部' || p.collection === section) &&
        words.every(w => [p.name, p.id, p.collection, p.tags, p.action].some(s => s.includes(w))))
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

for (const value of ['全部', ...series.keys()]) {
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
window.addEventListener('hashchange', () => {
    const item = paintings.find(p => '#' + p.id === location.hash)
    if (!item) return
    if (!results.includes(item)) {
        section = '全部'
        $('search').value = ''
        filter()
    }
    show(item, true)
})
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
