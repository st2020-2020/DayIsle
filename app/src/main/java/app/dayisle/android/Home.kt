package app.dayisle.android

import androidx.activity.compose.BackHandler
import androidx.compose.animation.Crossfade
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.*
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.*
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.*
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.YearMonth

@Composable fun Home() {
    val nav = LocalNav.current
    val today = LocalToday.current
    val db = LocalLibrary.current
    val prefs = db.prefs
    val counts = remember(db, today) { visibleCounts(db.days, today, prefs.order, prefs.holidays) }
    var calendar by rememberSaveable { mutableStateOf(false) }
    var calendarDate by rememberSaveable { mutableStateOf<String?>(null) }
    var calendarMonth by rememberSaveable { mutableStateOf(YearMonth.from(today).toString()) }
    var filter by rememberSaveable { mutableIntStateOf(0) }
    var sorting by rememberSaveable { mutableStateOf(false) }
    var shortcuts by rememberSaveable { mutableStateOf<String?>(null) }
    val scroll = rememberLazyListState()
    val scope = rememberCoroutineScope()
    val kind = Kind.entries.getOrNull(filter - 1)
    val group = remember(counts, kind) { if (kind == null) counts else counts.filter { it.day.kind == kind } }
    val covers = remember(group) { homeCovers(group) }
    val top = covers.firstOrNull()
    val rows = remember(group, top) { group.filterNot { it.day.pinned || it.day.id == top?.day?.id } }
    val create = {
        val month = YearMonth.parse(calendarMonth)
        val date = calendarDate?.let(LocalDate::parse) ?: if (month == YearMonth.from(today)) today else month.atDay(1)
        nav.add(if (calendar) date else null,
            if (calendar) Kind.COUNTDOWN else kind ?: Kind.COUNTDOWN)
    }
    BackHandler(calendar || filter > 0) { if (calendar) calendar = false else filter = 0 }
    Column(Modifier.fillMaxSize()) {
        BoxWithConstraints(Modifier.weight(1f).fillMaxWidth()) {
            val wide = maxWidth >= 740.dp
            Crossfade(calendar, animationSpec = tween(170), label = "日子与日历") { showCalendar ->
                if (showCalendar) {
                    CalendarPage(calendarDate?.let(LocalDate::parse), YearMonth.parse(calendarMonth),
                        { calendarMonth = it.toString() }) { calendarDate = it?.toString() }
                } else {
                    Column(Modifier.fillMaxSize()) {
                        Row(Modifier.fillMaxWidth().heightIn(min = 72.dp).padding(start = edge + 2.dp, end = edge - 9.dp),
                            verticalAlignment = Alignment.CenterVertically) {
                            Text("日屿", fontWeight = FontWeight.ExtraBold, fontSize = 28.sp, letterSpacing = 1.sp)
                            Spacer(Modifier.width(7.dp))
                            StickerImage(Sticker.GULL, 34.dp, Modifier.offset(y = 1.dp))
                            Spacer(Modifier.weight(1f))
                            GlyphButton(R.drawable.ic_bell, "提醒日程", size = 23.dp) { nav.push("reminders") }
                            GlyphButton(R.drawable.ic_search, "搜索日子", size = 24.dp) { nav.push("search") }
                            GlyphButton(R.drawable.ic_settings, "设置") { nav.push("settings") }
                        }
                        val hero: @Composable () -> Unit = {
                            Crossfade(covers to kind, animationSpec = tween(225), label = "切换封面") { (deck, category) ->
                                if (deck.isNotEmpty()) {
                                    HomeCoverPager(deck) { shortcuts = it }
                                } else {
                                    val art = category?.defaultCover ?: Cover.SEA
                                    Box(Modifier.fillMaxWidth().aspectRatio(COVER_ASPECT).clip(coverShape).pressable("添加日子", action = create)) {
                                        Image(painterResource(art.art), null, Modifier.fillMaxSize(),
                                            contentScale = androidx.compose.ui.layout.ContentScale.FillBounds)
                                        Column(Modifier.padding(start = 22.dp, top = 26.dp)) {
                                            Text("从今天开始", color = art.ink, fontWeight = FontWeight.Bold, fontSize = artworkSp(22f))
                                            Text(today.longDate(), color = art.ink, fontSize = artworkSp(14f))
                                        }
                                    }
                                }
                            }
                        }
                        Row(Modifier.fillMaxSize().padding(horizontal = edge), horizontalArrangement = Arrangement.spacedBy(edge)) {
                            if (wide) Column(Modifier.weight(1f).verticalScroll(rememberScrollState())) { hero() }
                            LazyColumn(Modifier.weight(1f).fillMaxHeight(), state = scroll, contentPadding = PaddingValues(bottom = 33.dp)) {
                                if (!wide) item("cover") { hero() }
                                stickyHeader("filters") {
                                    FilterRow(filter, { value ->
                                        filter = value
                                        scope.launch { scroll.scrollToItem(0) }
                                    }) { sorting = true }
                                }
                                items(rows, key = { it.day.id }) { count ->
                                    DayRow(count, Modifier.animateItem(), hold = { shortcuts = count.day.id }) { nav.detail(count.day.id) }
                                    Spacer(Modifier.height(11.dp))
                                }
                                if (rows.isEmpty()) item("empty") {
                                    when {
                                        covers.size > 1 -> Group {
                                            ActionRow(R.drawable.ic_house, "管理首页封面", "左右滑动可切换") { nav.push("covers") }
                                            Rule()
                                            ActionRow(R.drawable.ic_circle_plus, "再记一个${kind?.label ?: "日子"}",
                                                tint = colors.primary, action = create)
                                        }
                                        filter == 0 && top != null -> EmptyView("再记一个日子", "生日、旅行，或是第一次相遇", Sticker.BOAT,
                                            "添加日子", create)
                                        top != null && kind != null -> Group {
                                            ActionRow(R.drawable.ic_circle_plus, "再记一个${kind.label}", tint = colors.primary, action = create)
                                        }
                                        else -> EmptyView(when (kind) {
                                            Kind.BIRTHDAY -> "记下重要的人"
                                            Kind.ANNIVERSARY -> "还记得是哪一天吗？"
                                            Kind.COUNTDOWN -> "下一件期待的事"
                                            null -> "你的第一个日子"
                                        }, when (kind) {
                                            Kind.BIRTHDAY -> "每年生日，提前提醒你准备礼物"
                                            Kind.ANNIVERSARY -> "从相遇那天起，数数一起走过的日子"
                                            else -> "选个日期，让期待看得见"
                                        }, when (kind) {
                                            Kind.BIRTHDAY -> Sticker.CAKE
                                            Kind.ANNIVERSARY -> Sticker.HEART
                                            else -> Sticker.TRIP
                                        }, "添加${kind?.label ?: "日子"}", create)
                                    }
                                }
                                if (group.any { it.day.preset }) item("holidays") {
                                    Row(Modifier.fillMaxWidth().padding(top = 8.dp), verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.Center) {
                                        Caption("含内置节日")
                                        TextButton({ nav.savePrefs(prefs.copy(holidays = false)) }) { Text("隐藏节日", fontSize = 13.sp) }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        TabBar(calendar, { selected ->
            if (!selected && !calendar) scope.launch { scroll.animateScrollToItem(0) }
            calendar = selected
        }, create)
    }
    if (sorting) ChoiceSheet("排列方式", Ordering.entries, prefs.order, { it.label }, { sorting = false }) {
        nav.savePrefs(prefs.copy(order = it))
    }
    db[shortcuts]?.let { day ->
        fun open(path: String) { shortcuts = null; nav.push("$path/${day.id}") }
        Sheet(day.title, { shortcuts = null }) {
            ActionRow(R.drawable.ic_pencil_line, "编辑日子") { open("edit") }
            ActionRow(if (day.pinned) R.drawable.ic_pin_off else R.drawable.ic_pin,
                if (day.pinned) "取消固定" else "设为首页封面") {
                shortcuts = null
                nav.togglePin(day)
                scope.launch { scroll.animateScrollToItem(0) }
            }
            if (day.pinned) ActionRow(R.drawable.ic_house, "管理首页封面") { shortcuts = null; nav.push("covers") }
            ActionRow(R.drawable.ic_panels_top_left, "添加到桌面") { open("widgets") }
            ActionRow(R.drawable.ic_share_2, "分享日子") { open("share") }
        }
    }
}

@Composable private fun FilterRow(selected: Int, change: (Int) -> Unit, sort: () -> Unit) {
    val choices = listOf("全部") + Kind.entries.map { it.label }
    val compact = LocalSmall.current || LocalDensity.current.fontScale > 1.15f
    Row(Modifier.fillMaxWidth().background(colors.background).heightIn(min = 68.dp).padding(top = 4.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Row(Modifier.weight(1f).horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(if (compact) 9.dp else 17.dp)) {
            choices.forEachIndexed { index, label ->
                val active = selected == index
                val ink by animateColorAsState(if (active) colors.onSurface else colors.onSurfaceVariant, label = "筛选文字")
                val width by animateDpAsState(if (active) 21.dp else 0.dp, label = "选中标识")
                Column(Modifier.clip(RoundedCornerShape(14.dp))
                    .selectable(active, role = Role.Tab) { change(index) }
                    .widthIn(min = 44.dp).heightIn(min = 49.dp).padding(top = 10.dp, start = 1.dp, end = 1.dp),
                    horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
                    val max = if (LocalSmall.current) 16f else 19f
                    val natural = if (active) 17.sp else 15.sp
                    val size = with(LocalDensity.current) { natural.toDp().coerceAtMost(max.dp).toSp() }
                    Text(label, fontSize = size, color = ink, maxLines = 1,
                        fontWeight = if (active) FontWeight.Bold else FontWeight.Medium, lineHeight = artworkSp(23f))
                    Spacer(Modifier.height(6.dp))
                    Box(Modifier.width(width).height(3.dp).background(colors.primary, CircleShape))
                }
            }
        }
        GlyphButton(R.drawable.ic_arrow_up_down, "排列方式", Modifier.offset(x = 8.dp), size = 20.dp, action = sort)
    }
}

@Composable private fun TabBar(calendar: Boolean, select: (Boolean) -> Unit, add: () -> Unit) {
    val tap = LocalHapticFeedback.current
    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.TopCenter) {
        Row(Modifier.fillMaxWidth().shadow(12.dp, spotColor = Color(0x251C3555), ambientColor = Color(0x271C3555))
            .background(colors.surface).heightIn(min = 72.dp).padding(horizontal = edge, vertical = 5.dp),
            horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically) {
            listOf(false, true).forEach { isCal ->
                if (isCal) Spacer(Modifier.width(70.dp))
                val active = isCal == calendar
                val tint by animateColorAsState(if (active) colors.primary else colors.onSurfaceVariant, label = "导航")
                Column(Modifier.weight(1f).widthIn(max = 180.dp).clip(RoundedCornerShape(20.dp))
                    .selectable(active, role = Role.Tab) { select(isCal) }.padding(vertical = 5.dp),
                    horizontalAlignment = Alignment.CenterHorizontally) {
                    Glyph(if (isCal) R.drawable.ic_calendar_days else R.drawable.ic_house, 24.dp, tint)
                    Spacer(Modifier.height(3.dp))
                    Text(if (isCal) "日历" else "日子", fontSize = 12.sp, lineHeight = 17.sp,
                        fontWeight = if (active) FontWeight.Bold else FontWeight.Medium, color = tint)
                }
            }
        }
        Box(Modifier.offset(y = (-10).dp).size(60.dp)
            .shadow(12.dp, CircleShape, ambientColor = Color(0x664C8CED), spotColor = Color(0x9A2A77FF))
            .clip(CircleShape).background(Brush.verticalGradient(listOf(Color(0xFF4998FF), Blue)))
            .semantics { contentDescription = "添加日子" }.pressable {
                tap.performHapticFeedback(HapticFeedbackType.LongPress)
                add()
            }, contentAlignment = Alignment.Center) {
            Glyph(R.drawable.ic_plus, 32.dp, Color.White)
        }
    }
}

@Composable fun CoverCard(count: Count, modifier: Modifier = Modifier, onClick: (() -> Unit)? = null,
                          hold: (() -> Unit)? = null,
                          adjust: ((PhotoFrame) -> Unit)? = null,
                          share: (() -> Unit)? = null) {
    val day = count.day
    val ink = if (day.photo != null) Color.White else day.cover.ink
    val click = if (onClick != null) Modifier.pressable("查看详情", hold, onClick) else Modifier
    BoxWithConstraints(modifier.aspectRatio(COVER_ASPECT).clip(coverShape).then(click)) {
        val w = maxWidth.value
        val typeScale = (w / COVER_WIDTH).coerceAtMost(1.25f)
        val suffix = count.suffix
        PhotoOrArt(day, Modifier.fillMaxSize(), adjust = adjust)
        Column(Modifier.padding(start = (w * COVER_INSET).dp, top = (w * .063f).dp).clearAndSetSemantics {
            contentDescription = "${day.title}，${count.spoken}，${count.target.longDate()}，${count.target.weekday()}"
        }) {
            val titleSize = count.coverTitleSize
            Row(Modifier.width((w * count.coverTitleWidth).dp)) {
                Text(count.heading, Modifier.weight(1f, false),
                    color = ink, fontWeight = FontWeight.SemiBold, fontSize = artworkSp(typeScale * titleSize),
                    lineHeight = artworkSp(typeScale * 25f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                if (suffix.isNotEmpty()) Text(suffix, color = ink, fontWeight = FontWeight.SemiBold,
                    fontSize = artworkSp(typeScale * titleSize), lineHeight = artworkSp(typeScale * 25f), maxLines = 1)
            }
            val n = count.number.toString()
            val size = typeScale * count.coverNumberSize
            Row(Modifier.height((typeScale * 83).dp), verticalAlignment = Alignment.CenterVertically) {
                if (count.isToday) {
                    Text("就是今天", color = ink, fontSize = artworkSp(size), fontWeight = FontWeight.Bold)
                } else {
                    Text(n, Modifier.alignByBaseline().offset(x = (-2).dp), fontSize = artworkSp(size), color = ink,
                        fontWeight = FontWeight.SemiBold, fontFamily = digits, letterSpacing = (-1.8).sp, maxLines = 1)
                    Spacer(Modifier.width((typeScale * 5).dp))
                    Text("天", Modifier.alignByBaseline(), color = ink, fontSize = artworkSp(typeScale * 19f),
                        fontWeight = FontWeight.Medium)
                }
            }
            Text(count.dateLine, color = ink.copy(alpha = .88f), fontWeight = FontWeight.Medium,
                fontSize = artworkSp(13.5f * typeScale), maxLines = 1)
        }
        if (share != null) {
            Box(Modifier.align(Alignment.TopEnd).padding(7.dp).size(48.dp).clip(CircleShape)
                .semantics { contentDescription = "分享日子" }.clickable(role = Role.Button, onClick = share),
                contentAlignment = Alignment.Center) {
                val plate = if (ink.luminance() > .5f) Color(0x990B1727) else Color.White.copy(alpha = .78f)
                Box(Modifier.size(33.dp).background(plate, CircleShape), contentAlignment = Alignment.Center) {
                    Glyph(R.drawable.ic_share_2, 17.dp, ink)
                }
            }
        }
    }
}

@Composable fun DayRow(count: Count, modifier: Modifier = Modifier, hold: (() -> Unit)? = null, onClick: () -> Unit) {
    val day = count.day
    val tiny = LocalSmall.current || LocalDensity.current.fontScale > 1.2f
    val gap = if (tiny) 11.dp else 15.dp
    val tint = when {
        count.isToday -> colors.tertiary
        count.delta < 0 || count.ordinal -> colors.secondary
        else -> colors.primary
    }
    Row(modifier.fillMaxWidth().clip(cardShape).background(colors.surface).pressable("查看日子", hold, onClick)
        .heightIn(min = if (tiny) 79.dp else 85.dp).padding(horizontal = gap, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically) {
        StickerImage(day.sticker, if (tiny) 40.dp else 46.dp)
        Spacer(Modifier.width(gap))
        Column(Modifier.weight(1f)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(day.title, Modifier.weight(1f, false), fontWeight = FontWeight.SemiBold, fontSize = 16.sp,
                    lineHeight = 22.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                if (day.hasReminder || day.cycle != Cycle.ONCE) {
                    Spacer(Modifier.width(6.dp))
                    Glyph(if (day.hasReminder) R.drawable.ic_bell else R.drawable.ic_repeat_2, 14.dp, colors.outline)
                }
            }
            Spacer(Modifier.height(5.dp))
            Text(count.dateLine, color = colors.onSurfaceVariant, fontSize = if (tiny) 12.sp else 13.sp,
                lineHeight = 18.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Spacer(Modifier.width(6.dp))
        if (count.isToday) {
            Text("今天", fontWeight = FontWeight.Bold, fontSize = 20.sp, color = tint)
        } else {
            val number = count.number.toString()
            val compact = number.length >= 4 || tiny
            val numSize = if (number.length >= 5) 25f else if (compact) 30f else 34f
            Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.clearAndSetSemantics {
                contentDescription = count.spoken
            }) {
                Text(count.prefix, Modifier.alignByBaseline(), fontSize = artworkSp(12f), color = colors.onSurfaceVariant)
                Spacer(Modifier.width(if (compact) 3.dp else 5.dp))
                Text(number, Modifier.alignByBaseline(), fontFamily = digits, fontWeight = FontWeight.SemiBold,
                    fontSize = artworkSp(numSize), color = tint, letterSpacing = (-.7).sp)
                Spacer(Modifier.width(4.dp))
                Text("天", Modifier.alignByBaseline(), color = tint, fontWeight = FontWeight.Medium, fontSize = artworkSp(13f))
            }
        }
    }
}
