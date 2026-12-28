package app.dayisle.android

import androidx.activity.compose.BackHandler
import androidx.compose.animation.*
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
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.*
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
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
    val motion = LocalMotion.current
    var accent by rememberSaveable { mutableStateOf(top?.day?.cover ?: Cover.SEA) }
    val tone = animateColorAsState((if (top == null) kind?.defaultCover ?: Cover.SEA else accent).reflection,
        tween(motion.duration(430), easing = Glide), label = "封面映色")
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
            HomeTabs(calendar) { showCalendar ->
                if (showCalendar) {
                    CalendarPage(calendarDate?.let(LocalDate::parse), YearMonth.parse(calendarMonth),
                        { calendarMonth = it.toString() }) { calendarDate = it?.toString() }
                } else {
                    CoverLight(tone)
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
                            AnimatedContent(covers to kind, contentKey = { (deck, category) ->
                                category to deck.firstOrNull()?.day?.id
                            }, transitionSpec = {
                                val ms = motion.duration(260)
                                (fadeIn(tween(ms, easing = Glide)) togetherWith
                                    fadeOut(tween(ms, easing = Settle))).using(null)
                            }, label = "切换封面") { (deck, category) ->
                                if (deck.isNotEmpty()) {
                                    HomeCoverPager(deck, category == kind && deck.first().day.id == top?.day?.id,
                                        focus = { accent = if (it.photo == null) it.cover else Cover.WINTER }) { shortcuts = it }
                                } else {
                                    val art = category?.defaultCover ?: Cover.SEA
                                    Box(Modifier.fillMaxWidth().aspectRatio(COVER_ASPECT).clip(coverShape).pressable("添加日子", action = create)) {
                                        val empty = remember(art, today) { Day(date = today.plusDays(1), cover = art) }
                                        PhotoOrArt(empty, Modifier.fillMaxSize())
                                        SceneLayer(empty.count(today))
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
                                    DayRow(count, if (motion.moves) Modifier.animateItem() else Modifier, hold = { shortcuts = count.day.id }) { nav.detail(count.day.id) }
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
            if (!selected && !calendar) scope.launch {
                if (motion.moves) scroll.animateScrollToItem(0) else scroll.scrollToItem(0)
            }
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
                scope.launch { if (motion.moves) scroll.animateScrollToItem(0) else scroll.scrollToItem(0) }
            }
            if (day.pinned) ActionRow(R.drawable.ic_house, "管理首页封面") { shortcuts = null; nav.push("covers") }
            ActionRow(R.drawable.ic_panels_top_left, "添加到桌面") { open("widgets") }
            ActionRow(R.drawable.ic_share_2, "分享日子") { open("share") }
        }
    }
}

// Both sides of a tab switch own a scroll position, including the horizontal cover pager.
@Composable private fun HomeTabs(calendar: Boolean, content: @Composable (Boolean) -> Unit) {
    val tabs = rememberSaveableStateHolder()
    val motion = LocalMotion.current
    AnimatedContent(calendar, transitionSpec = {
        val duration = motion.duration(206)
        (fadeIn(tween(duration)) togetherWith fadeOut(tween(duration), targetAlpha = .94f)).using(null)
    }, label = "日子与日历") { tab ->
        Box(Modifier.fillMaxSize().background(colors.background)) {
            tabs.SaveableStateProvider(tab) { content(tab) }
        }
    }
}

@Composable private fun FilterRow(selected: Int, change: (Int) -> Unit, sort: () -> Unit) {
    val choices = remember { listOf("全部") + Kind.entries.map { it.label } }
    val motion = LocalMotion.current
    val compact = LocalSmall.current || LocalDensity.current.fontScale > 1.15f
    val small = LocalSmall.current
    val size = with(LocalDensity.current) { 16.sp.toDp().coerceAtMost(if (small) 16.dp else 19.dp) }
    val gap = if (compact) 8.dp else 12.dp
    val widths = remember(size) { choices.map { maxOf(44.dp, size * it.length + 4.dp) } }
    val center = widths.take(selected).fold(0.dp) { sum, width -> sum + width + gap } + widths[selected] / 2
    val beam = animateDpAsState(center, tween(motion.duration(302, 140), easing = Settle), label = "筛选位置")
    val accent = colors.primary
    Row(Modifier.fillMaxWidth().background(colors.background).heightIn(min = 68.dp).padding(top = 4.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Row(Modifier.weight(1f).horizontalScroll(rememberScrollState()).drawBehind {
            val x = beam.value.toPx()
            val stretch = if (motion.scenes) (kotlin.math.abs(center.toPx() - x) * .15f).coerceAtMost(9.dp.toPx()) else 0f
            val radius = 1.6.dp.toPx()
            val half = 10.2.dp.toPx() + stretch
            drawRoundRect(accent, Offset(x - half, this.size.height - 8.dp.toPx()),
                Size(half * 2, 2f * radius), CornerRadius(radius))
        }, horizontalArrangement = Arrangement.spacedBy(gap)) {
            choices.forEachIndexed { index, label ->
                val active = selected == index
                val ink by animateColorAsState(if (active) colors.onSurface else colors.onSurfaceVariant,
                    tween(motion.duration(170)), label = "筛选文字")
                val scale = animateFloatAsState(if (active || !motion.scenes) 1f else .948f,
                    tween(motion.duration(235), easing = Glide), label = "分类强调")
                Box(Modifier.width(widths[index]).height(53.dp).clip(RoundedCornerShape(14.dp))
                    .selectable(active, role = Role.Tab) { change(index) }, contentAlignment = Alignment.Center) {
                    Text(label, Modifier.offset(y = (-2).dp).graphicsLayer { scaleX = scale.value; scaleY = scale.value },
                        fontSize = artworkSp(size.value), color = ink, maxLines = 1,
                        fontWeight = if (active) FontWeight.Bold else FontWeight.Medium, lineHeight = artworkSp(23f))
                }
            }
        }
        GlyphButton(R.drawable.ic_arrow_up_down, "排列方式", Modifier.offset(x = 8.dp), size = 20.dp, action = sort)
    }
}

@Composable private fun TabBar(calendar: Boolean, select: (Boolean) -> Unit, add: () -> Unit) {
    val tap = LocalHapticFeedback.current
    val motion = LocalMotion.current
    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.TopCenter) {
        Row(Modifier.fillMaxWidth().shadow(12.dp, spotColor = Color(0x251C3555), ambientColor = Color(0x271C3555))
            .background(colors.surface).heightIn(min = 72.dp).padding(horizontal = edge, vertical = 5.dp),
            horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically) {
            listOf(false, true).forEach { isCal ->
                if (isCal) Spacer(Modifier.width(70.dp))
                val active = isCal == calendar
                val tint by animateColorAsState(if (active) colors.primary else colors.onSurfaceVariant,
                    tween(motion.duration(190)), label = "导航")
                val uplift = animateFloatAsState(if (active && motion.scenes) 1f else 0f,
                    tween(motion.duration(236), easing = Glide), label = "导航图标")
                Column(Modifier.weight(1f).widthIn(max = 180.dp).clip(RoundedCornerShape(20.dp))
                    .selectable(active, role = Role.Tab) { select(isCal) }.padding(vertical = 5.dp),
                    horizontalAlignment = Alignment.CenterHorizontally) {
                    Box(Modifier.graphicsLayer {
                        scaleX = 1f + .06f * uplift.value
                        scaleY = scaleX
                        translationY = -1.5.dp.toPx() * uplift.value
                    }) { Glyph(if (isCal) R.drawable.ic_calendar_days else R.drawable.ic_house, 24.dp, tint) }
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
                          share: (() -> Unit)? = null,
                          scene: Boolean = false,
                          offset: (() -> Float)? = null,
                          linked: Boolean = false,
                          replay: Int = 0,
                          onReplay: (() -> Unit)? = null) {
    val day = count.day
    val ink = if (day.photo != null) Color.White else day.cover.ink
    val click = if (onClick != null) Modifier.pressable("查看详情", hold, onClick) else Modifier
    val motion = LocalMotion.current
    BoxWithConstraints(modifier.aspectRatio(COVER_ASPECT).travelWithCover(day.id, linked).clip(coverShape).then(click)) {
        val w = maxWidth.value
        val typeScale = (w / COVER_WIDTH).coerceAtMost(1.25f)
        val suffix = count.suffix
        val depth = if (motion.scenes && day.photo == null) offset else null
        PhotoOrArt(day, Modifier.fillMaxSize().coverDepth(depth), adjust = adjust)
        if (scene) SceneLayer(count, replay)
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
            val number = if (count.isToday) 0 else count.number
            if ((scene || linked) && motion.moves) {
                AnimatedContent(number, modifier = Modifier.fillMaxWidth().clipToBounds(),
                    // Only change the entire line for “就是今天” or a change
                    // in digit count. Other live changes keep the unit still.
                    contentKey = { if (motion.scenes && it > 0) -it.toString().length else it },
                    transitionSpec = {
                        val direction = if (targetState < initialState) -1 else 1
                        when (motion) {
                            MotionStyle.LIVE -> (slideInVertically(tween(355, easing = Glide)) { direction * it } + fadeIn(tween(220)))
                                .togetherWith(slideOutVertically(tween(292, easing = Settle)) { -direction * it } + fadeOut(tween(208)))
                            MotionStyle.GENTLE -> fadeIn(tween(135)) togetherWith fadeOut(tween(115))
                            MotionStyle.STILL -> EnterTransition.None togetherWith ExitTransition.None
                        }.using(null)
                    }, label = "天数变化") { value ->
                    key(day.id) { CoverNumber(value, typeScale, count.numberSizeFor(value), ink, motion.scenes) }
                }
            } else CoverNumber(number, typeScale, count.coverNumberSize, ink)
            Text(count.dateLine, color = ink.copy(alpha = .88f), fontWeight = FontWeight.Medium,
                fontSize = artworkSp(13.5f * typeScale), maxLines = 1)
        }
        val tap = share ?: onReplay
        if (tap != null) {
            val label = if (share != null) "分享日子" else "重播封面动效"
            Box(Modifier.align(Alignment.TopEnd).padding(7.dp).size(48.dp).clip(CircleShape)
                .semantics { contentDescription = label }.clickable(role = Role.Button, onClick = tap),
                contentAlignment = Alignment.Center) {
                val plate = if (ink.luminance() > .5f) Color(0x990B1727) else Color.White.copy(alpha = .78f)
                Box(Modifier.size(33.dp).background(plate, CircleShape), contentAlignment = Alignment.Center) {
                    Glyph(if (share != null) R.drawable.ic_share_2 else R.drawable.ic_sparkles, 17.dp, ink)
                }
            }
        }
    }
}

@Composable private fun CoverNumber(value: Int, typeScale: Float, numberSize: Float, ink: Color, roll: Boolean = false) {
    val size = typeScale * numberSize
    Row(Modifier.height((typeScale * 83).dp), verticalAlignment = Alignment.CenterVertically) {
        if (value == 0) {
            Text("就是今天", color = ink, fontSize = artworkSp(size), fontWeight = FontWeight.Bold)
        } else {
            val layout = if (roll) remember(size, ink, LocalDensity.current) { NumberLayout() } else null
            val turn = layout?.turnTo(value)
            Text(value.toString(), Modifier.alignByBaseline().offset(x = (-2).dp).rollDigits(turn),
                fontSize = artworkSp(size), color = ink, fontWeight = FontWeight.SemiBold,
                fontFamily = digits, letterSpacing = artworkSp(-1.8f), maxLines = 1,
                onTextLayout = if (layout != null) layout::record else null)
            Spacer(Modifier.width((typeScale * 5).dp))
            Text("天", Modifier.alignByBaseline().followDigits(turn), color = ink, fontSize = artworkSp(typeScale * 19f),
                fontWeight = FontWeight.Medium)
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
