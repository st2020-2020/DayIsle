'use strict'

// The canvas is a transparent layer over the original painting. Each player
// owns its own parsed paths, but never retains another cover's image.
const sceneMs = 3600
// Stable ASCII routes let a reader step through one style or one theme
// in either player, including when file:// cannot update browser history.
// BEGIN ATLAS_2 COLLECTIONS
const previousCollections = ["岁时","潮汐","心愿","造物","城记","森语","跃动","灵境","物候","乘风"]
// END ATLAS_2 COLLECTIONS
// BEGIN ATLAS_3 COLLECTIONS
const thirdCollections = ["浮梦","江山","明城","观星","花笺","墨趣","机巧","星轨","恋诗","清供","异生","星灵","汐光","行吟","远航","夜谣","琉彩","墨境","幻构","天仪"]
// END ATLAS_3 COLLECTIONS
// BEGIN ATLAS_4 COLLECTIONS
const newCollections = ["花事","炉香","绮想","极旅","羽境","匠造","瑞意","驰行","珊海","小家","珍器","海图","微境","欢聚","萌邻","拾趣","舞光","旷野","糖心","巷陌"]
const solarById = new Map([
    ['vhscissorlace','立春'],
    ['vxcrabapple','雨水'],
    ['vahoneybee','惊蛰'],
    ['vxwisteria','春分'],
    ['vxteahill','清明'],
    ['vahoopoe','谷雨'],
    ['vawhiteeye','立夏'],
    ['vasilkworm','小满'],
    ['vawaterstrider','芒种'],
    ['vxsilktree','夏至'],
    ['vaglowworm','小暑'],
    ['vhjadefan','大暑'],
    ['vttractor','立秋'],
    ['vacricket','处暑'],
    ['vhpearstew','白露'],
    ['vtricepilot','秋分'],
    ['vxlotusroot','寒露'],
    ['vxwish','霜降'],
    ['vhyarnloop','立冬'],
    ['vxplumfrost','小雪'],
    ['vtsnowyak','大雪'],
    ['vticesail','冬至'],
    ['vhhawstick','小寒'],
    ['vticeauger','大寒'],
])
// END ATLAS_4 COLLECTIONS
const styleRoutes = new Map([
    ['清雅','style-grace'],['锦绣','style-splendor'],['烟火','style-everyday'],
    ['绮境','style-fantasy'],['漫游','style-world'],
    ['唯美','style-romantic'],['水墨','style-ink'],['科幻','style-scifi'],
    ['星空','style-stars'],['跨界','style-fusion']
])
const originals = ['日屿','光影','东方','手作','画报']
const firstCollections = ['国韵','生灵','星海','相伴','远行','花间','奇境','食光','趣玩','万象']
const collectionOrder = ['日屿',...newCollections,...thirdCollections,...previousCollections,...firstCollections,...originals.slice(1)]
const series = new Map(collectionOrder.map(key => [key,[]]))
for (const item of paintings) {
    if (!series.has(item.collection)) series.set(item.collection, [])
    series.get(item.collection).push(item)
}
const position = item => series.get(item.collection).indexOf(item)
const groupsByTheme = [...series.values()]
const browse = Array.from({length:Math.max(...groupsByTheme.map(g=>g.length))},
    (_,i) => groupsByTheme.flatMap(g=>g[i] || [])).flat()
const isNew = item => newCollections.includes(item.collection)
const latest = browse.filter(isNew)
const chineseStyles = new Set(['清雅','锦绣','烟火','绮境'])
const chineseTerms = new Set(['国风','中国','中国风','中式','新中式','东方'])
const chinesePick = item => isNew(item) && chineseStyles.has(item.style)
const thirdPaintings = browse.filter(item=>thirdCollections.includes(item.collection))
const previous = browse.filter(item=>previousCollections.includes(item.collection))
const sections = new Map(), routes = new Map(), names = new Map()
function registerSection(name,code,list) {
    const section = {name,code,list}
    sections.set(name,section)
    routes.set(code,section)
    names.set(list,section)
}
registerSection('全部','',browse)
registerSection('新作','new',latest)
registerSection('国风','chinese',latest.filter(chinesePick))
const seasons = Array.from(solarById.keys(),id => latest.find(p=>p.id===id)).filter(Boolean)
registerSection('节气','terms',seasons)
for(const [style,code] of styleRoutes) registerSection(style,code,browse.filter(p=>p.style===style))
registerSection('第三辑','v3',thirdPaintings)
registerSection('第二辑','v2',previous)
registerSection('第一辑','v1',browse.filter(p=>firstCollections.includes(p.collection)))
registerSection('初始画集','originals',browse.filter(p=>originals.includes(p.collection)))
for(const [theme,list] of series) {
    if (!list.length) continue
    const group = list[0].group
    const slug = group.startsWith('..') ? 'classic-'+originals.indexOf(theme) : group
    registerSection(theme,'theme-'+slug,list)
}

function linkedSelection(hash) {
    const [tab,id] = hash.slice(1).split('/')
    // Keep #new/<id> links from both earlier editions scoped to the right list.
    let view = routes.get(tab)
    if (tab==='new' && id) {
        if (previous.some(p=>p.id===id)) view=routes.get('v2')
        else if (thirdPaintings.some(p=>p.id===id)) view=routes.get('v3')
    }
    if (!view || !tab) return {item:browse.find(p=>p.id===tab),list:browse,name:'全部'}
    return {item:view.list.find(p=>p.id===id) ?? view.list[0],list:view.list,name:view.name}
}
function hashFor(item,sequence=browse) {
    const scope = names.get(sequence)
    return '#' + (scope?.code && scope.list.includes(item) ? scope.code+'/' : '') + item.id
}
// Banner.kt works in 350 design units. The desktop preview and the
// editable day in the gallery must reserve the same width for every title.
function captionMetrics(item, name, days, suffix) {
    const classic = item.group.startsWith('..') && item.id !== 'vinyl'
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
// Match WidgetArt.miniBounds, miniNumberRight and miniWashStart in the
// launcher. The still and the moving overlay share one inset rectangle.
function miniGeometry(item,width=160,height=166) {
    const bounded=!item.group.startsWith('..')
    const art=Math.min(width,height)*.94, left=width-art, top=(height-art/1.5)/2
    const edge=item.captionRight/350
    const right=bounded?Math.min(.61*width,left+art*edge):.61*width
    const wash=bounded?Math.max(Math.min(.43,edge-.105),(right-left)/art-.02):.43
    const clear=bounded?Math.min(.74,edge+.14):.74
    return {bounded,art,left,top,right,wash,clear}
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
