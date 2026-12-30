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
const initial = linkedSelection(location.hash)
let current = initial.item || browse[0]
let section = initial.name
let results = browse
let frame = 0
let paint = null
let pending = null
const tiles = new Map()
let selectedTile = null

function stop() {
    cancelAnimationFrame(frame)
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    ctx.canvas.style.opacity = ''
    frame = 0
}

function play() {
    stop()
    if (document.hidden || $('topicDialog').open || !paint) return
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
    const suffix = delta > 0 ? '还有' : delta < 0 ? '已过' : ''
    const {heading,space,font,number} = captionMetrics(current,title,delta,suffix)
    $('eventText').textContent = heading
    $('direction').textContent = suffix
    $('number').textContent = delta ? Math.abs(delta) : '就是今天'
    const style = $('sample').style
    style.setProperty('--title-size', font / 3.5 + 'cqw')
    style.setProperty('--number-size', number / 3.5 + 'cqw')
    style.setProperty('--safe', space / 3.5 + 'cqw')
    $('unit').hidden = !delta
    $('dateText').textContent = iso.replaceAll('-', '.') + '  周' + '日一二三四五六'[new Date(then).getUTCDay()]
}

function updateLinks() {
    const hash = hashFor(current,sections.get(section).list)
    $('flight').href = 'flight.html' + hash
    if (location.hash !== hash) {
        // A few local file viewers block the history API.
        try { history.replaceState(null, '', hash) } catch {}
    }
}

function showPosition(item) {
    $('position').textContent = section === '节气'
        ? solarById.get(item.id) + '  ·  ' + item.collection + '  ·  ' + pad(seasons.indexOf(item)+1) + ' / ' + seasons.length
        : (item.style ? item.style+'  ·  ' : '') + item.collection + '  ·  ' + pad(position(item)+1) + ' / ' + pad(series.get(item.collection).length)
}

function show(item, scroll = false) {
    stop()
    paint = null
    current = item
    updateLinks()
    $('replay').disabled = $('cover').disabled = true
    $('sceneCaption').textContent = item.action || unavailable
    $('source').href = item.group + '/' + item.id + '.png'
    $('title').textContent = item.name
    showPosition(item)
    $('cover').style.setProperty('--letter', '#' + item.ink)
    $('stage').style.setProperty('--accent', '#' + item.accent)
    $('event').placeholder = item.example
    $('picture').src = assetRoot + 'thumb_' + item.id + '.webp'
    $('picture').alt = item.name
    $('prev').disabled = $('next').disabled = results.length < 2
    if (selectedTile !== tiles.get(item.id)) {
        selectedTile?.setAttribute('aria-pressed','false')
        selectedTile = tiles.get(item.id)
        selectedTile.setAttribute('aria-pressed','true')
    }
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
    const bySeason = words.some(w=>seasonalQueries.has(w) || termNames.has(w))
    const source = section==='全部' && bySeason ? seasonalSearch : sections.get(section).list
    results = source.filter(p => words.every(w =>
        (seasonalQueries.has(w) && solarById.has(p.id)) || solarById.get(p.id)===w ||
        (chineseTerms.has(w) && chinesePick(p)) ||
        [p.name, p.id, p.collection, p.style || '', p.tags, p.action].some(s => s.includes(w))))
    const showTerms=section==='节气' || bySeason
    $('grid').classList.toggle('showTerms',showTerms)
    $('total').textContent = results.length + ' 幅'
    const topic = !quick.includes(section)
    $('topics').classList.toggle('selected',topic)
    $('topicName').textContent = topic ? section : '主题'
    $('topics').setAttribute('aria-label', topic ? '切换主题，当前'+section : '浏览全部主题')
    $('grid').replaceChildren(...results.map(p => tiles.get(p.id)))
    $('empty').hidden = results.length > 0
    $('prev').disabled = $('next').disabled = results.length < 2
    if (results.length && !results.includes(current)) show(results[0])
    else {
        showPosition(current)
        updateLinks()
    }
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

// The national selection and each style have direct links. All 65 themes remain
// reachable in a labelled native dialog with a real painting per theme.
const quick = ['全部','新作','国风','节气',...styleRoutes.keys()]
const seasonalQueries = new Set(['节气','二十四节气','24节气'])
const termNames = new Set(solarById.values())
const seasonalSearch = [...new Set([...seasons,...browse])]
function chooseSection(value) {
    section=value
    $('search').value=''
    filter()
    if (results.length && current !== results[0]) show(results[0])
    if (matchMedia('(min-width:861px)').matches && $('grid').getBoundingClientRect().top < 162) {
        $('grid').scrollIntoView({block:'start'})
    }
}
for (const value of quick) {
    const button = document.createElement('button')
    button.textContent = value
    if (!styleRoutes.has(value)) {
        const count=sections.get(value).list.length
        button.className='collectionTab'
        button.dataset.count=String(count)
        button.setAttribute('aria-label',value+'，'+count+' 幅')
    }
    button.addEventListener('click', () => chooseSection(value))
    $('filters').appendChild(button)
}
const dialog=$('topicDialog')
const topicTiles = new Map()
const byEdition = [
    ['第四辑','新作',newCollections], ['第三辑','第三辑',thirdCollections], ['第二辑','第二辑',previousCollections],
    ['第一辑','第一辑',firstCollections], ['初始画集','初始画集',originals]
]
function chooseTopic(value) {
    dialog.close()
    chooseSection(value)
}
function buildTopics() {
    const blocks=[]
    for(const [title,value,themes] of byEdition) {
        const block=document.createElement('section')
        const heading=document.createElement('h3')
        heading.textContent=title
        const edition=document.createElement('button')
        edition.textContent='全部 '+sections.get(value).list.length+' 幅'
        edition.setAttribute('aria-label', title+' · '+edition.textContent)
        edition.addEventListener('click',()=>chooseTopic(value))
        heading.appendChild(edition)
        block.appendChild(heading)
        const items=document.createElement('div')
        items.className='themes'
        for(const name of themes) {
            const list=sections.get(name)?.list
            if(!list?.length) continue
            const btn=document.createElement('button')
            btn.className='tile'
            topicTiles.set(name, btn)
            const label=document.createElement('span')
            label.textContent=name
            const image=new Image()
            image.alt=''
            image.loading='lazy'
            image.decoding='async'
            image.src=assetRoot+'thumb_'+list[0].id+'.webp'
            btn.append(image,label)
            btn.addEventListener('click',()=>chooseTopic(name))
            items.appendChild(btn)
        }
        block.appendChild(items)
        blocks.push(block)
    }
    $('editions').replaceChildren(...blocks)
}
$('topics').addEventListener('click',()=>{
    stop()
    if (!topicTiles.size) buildTopics()
    for (const [name,tile] of topicTiles) tile.setAttribute('aria-pressed',String(section===name))
    dialog.showModal()
    const active=topicTiles.get(section)
    if (active) active.scrollIntoView({block:'center'})
    else $('editions').scrollTop=0
})
$('closeTopics').addEventListener('click',()=>dialog.close())
dialog.addEventListener('click',e=>{
    if (e.target===dialog) dialog.close()
})
dialog.addEventListener('close',()=>$('topics').focus({preventScroll:true}))
for (const item of paintings) {
    const el = document.createElement('button')
    el.className = 'tile'
    el.setAttribute('aria-pressed','false')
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
    if (solarById.has(item.id)) {
        const tag=document.createElement('span')
        tag.className='solarTerm'
        tag.textContent=solarById.get(item.id)
        el.appendChild(tag)
    }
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
    const link = linkedSelection(location.hash)
    if (!link.item) return
    section = link.name
    $('search').value = ''
    current = link.item
    filter()
    show(current, true)
})
reduced.addEventListener('change', () => { if (reduced.matches) stop() })
document.addEventListener('visibilitychange', () => { if (document.hidden) stop() })
document.addEventListener('keydown', e => {
    if ($('topicDialog').open || e.target instanceof HTMLInputElement || e.altKey || e.metaKey || e.ctrlKey) return
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        stepBy(e.key === 'ArrowLeft' ? -1 : 1)
    }
})
filter()
show(current, Boolean(initial.item))
