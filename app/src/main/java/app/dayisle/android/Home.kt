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

@Composable fun Home(openCalendarTick: Int = 0) {
    val nav = LocalNav.current
    val today = LocalToday.current
    val db = LocalLibrary.current
    val prefs = db.prefs
    val counts = remember(db, today) { visibleCounts(db.days, today, prefs.order, prefs.holidays) }
    var calendar by rememberSaveable { mutableStateOf(false) }
    var calendarDate by rememberSaveable { mutableStateOf<String?>(null) }
    var calendarMonth by rememberSaveable { mutableStateOf(YearMonth.from(today).toString()) }
    var filter by rememberSaveable { mutableIntStateOf(0) }
    var activeTag by rememberSaveable { mutableStateOf("") }
    var sorting by rememberSaveable { mutableStateOf(false) }
    var shortcuts by rememberSaveable { mutableStateOf<String?>(null) }
    val scroll = rememberLazyListState()
    val scope = rememberCoroutineScope()
    LaunchedEffect(openCalendarTick) { if (openCalendarTick > 0) calendar = true }
    val kind = Kind.entries.getOrNull(filter - 1)
    val group = remember(counts, kind) { if (kind == null) counts else counts.filter { it.day.kind == kind } }
    val covers = remember(group) { homeCovers(group) }
    val top = covers.firstOrNull()
    val motion = LocalMotion.current
    var accent by rememberSaveable { mutableStateOf(top?.day?.cover ?: Cover.SEA) }
    val tone = animateColorAsState((if (top == null) kind?.defaultCover ?: Cover.SEA else accent).reflection,
        tween(motion.duration(430), easing = Glide), label = "封面映色")
    val baseRows = remember(group, top) { group.filterNot { it.day.pinned || it.day.id == top?.day?.id } }
    val tags = remember(baseRows) { baseRows.map { it.day.tag }.filter { it.isNotBlank() }.distinct().sorted() }
    LaunchedEffect(tags) { if (activeTag.isNotEmpty() && activeTag !in tags) activeTag = "" }
    val rows = remember(baseRows, activeTag) {
        if (activeTag.isEmpty()) baseRows else baseRows.filter { it.day.tag == activeTag }
    }
    val hasAlertWarning = !LocalNotifications.current && db.visible.any { it.hasReminder }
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
            val headerPinned by remember(wide) {
                derivedStateOf {
                    val idx = if (wide) 0 else 1
                    scroll.firstVisibleItemIndex > idx || (scroll.firstVisibleItemIndex == idx && scroll.firstVisibleItemScrollOffset > 4)
                }
            }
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
                            Box(contentAlignment = Alignment.Center) {
                                GlyphButton(R.drawable.ic_bell, "提醒日程", size = 23.dp) { nav.push("reminders") }
                                if (hasAlertWarning) {
                                    Box(Modifier.align(Alignment.TopEnd).padding(top = 10.dp, end = 10.dp)
                                        .size(9.dp).background(colors.background, CircleShape).padding(1.5.dp)
                                        .background(colors.secondary, CircleShape))
                                }
                            }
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
                            if (wide) Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(bottom = 24.dp)) { hero() }
                            LazyColumn(Modifier.weight(1f).fillMaxHeight(), state = scroll, contentPadding = PaddingValues(bottom = 33.dp)) {
                                if (!wide) item("cover") { hero() }
                                stickyHeader("filters") {
                                    FilterRow(filter, prefs.homeLayout, prefs.order != Ordering.NEAREST, headerPinned,
                                        change = { value ->
                                            filter = value
                                            activeTag = ""
                                            scope.launch { scroll.scrollToItem(0) }
                                        },
                                        toggleLayout = {
                                            val next = if (prefs.homeLayout == HomeLayout.LIST) HomeLayout.GALLERY else HomeLayout.LIST
                                            nav.savePrefs(prefs.copy(homeLayout = next))
                                        }) { sorting = true }
                                }
                                if (tags.isNotEmpty()) item("tags") {
                                    TagFilterRow(tags, activeTag) { activeTag = it }
                                }
                                if (prefs.homeLayout == HomeLayout.GALLERY && rows.isNotEmpty()) {
                                    items(rows.chunked(2), key = { pair -> "g-" + pair.joinToString("-") { it.day.id } }) { pair ->
                                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(11.dp)) {
                                            pair.forEach { count ->
                                                DayGalleryCard(count, Modifier.weight(1f), hold = { shortcuts = count.day.id }) {
                                                    nav.detail(count.day.id)
                                                }
                                            }
                                            if (pair.size == 1) Spacer(Modifier.weight(1f))
                                        }
                                        Spacer(Modifier.height(11.dp))
                                    }
                                } else {
                                    items(rows, key = { it.day.id }) { count ->
                                        DayRow(count, if (motion.moves) Modifier.animateItem() else Modifier, hold = { shortcuts = count.day.id }) { nav.detail(count.day.id) }
                                        Spacer(Modifier.height(11.dp))
                                    }
                                }
                                if (rows.isEmpty()) item("empty") {
                                    when {
                                        activeTag.isNotEmpty() -> Group {
                                            ActionRow(R.drawable.ic_x, "查看全部标签", "已筛选「$activeTag」") { activeTag = "" }
                                        }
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
        DayQuickSheet(day, { shortcuts = null }) {
            scope.launch { if (motion.moves) scroll.animateScrollToItem(0) else scroll.scrollToItem(0) }
        }
    }
}

@Composable fun DayQuickSheet(day: Day, close: () -> Unit, onPinned: () -> Unit = {}) {
    val nav = LocalNav.current
    fun open(path: String) { close(); nav.push("$path/${day.id}") }
    Sheet(day.title, close) {
        ActionRow(R.drawable.ic_pencil_line, "编辑日子") { open("edit") }
        ActionRow(if (day.pinned) R.drawable.ic_pin_off else R.drawable.ic_pin,
            if (day.pinned) "取消固定" else "设为首页封面") {
            close()
            nav.togglePin(day)
            onPinned()
        }
        if (day.pinned) ActionRow(R.drawable.ic_house, "管理首页封面") { close(); nav.push("covers") }
        ActionRow(R.drawable.ic_panels_top_left, "添加到桌面") { open("widgets") }
        ActionRow(R.drawable.ic_share_2, "分享日子") { open("share") }
        if (!day.archived) ActionRow(R.drawable.ic_archive, "归档") {
            close()
            nav.update({ nav.store.save(day.copy(archived = true, pinned = false)) }) {
                nav.message("已归档，提醒已暂停")
            }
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

@Composable private fun TagFilterRow(tags: List<String>, selected: String, choose: (String) -> Unit) {
    Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(top = 2.dp, bottom = 12.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        (listOf("") + tags).forEach { item ->
            val active = selected == item
            val label = item.ifEmpty { "全部标签" }
            Box(Modifier.clip(CircleShape)
                .background(if (active) colors.primaryContainer else colors.surface)
                .selectable(active, role = Role.Tab) { choose(item) }
                .padding(horizontal = 13.dp, vertical = 6.dp)) {
                Text(label, Modifier.widthIn(max = 128.dp), fontSize = 13.sp,
                    fontWeight = if (active) FontWeight.SemiBold else FontWeight.Medium,
                    color = if (active) colors.onPrimaryContainer else colors.onSurfaceVariant,
                    maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
        }
    }
}

@Composable private fun FilterRow(selected: Int, layout: HomeLayout, customOrder: Boolean, scrolled: Boolean,
                                  change: (Int) -> Unit, toggleLayout: () -> Unit, sort: () -> Unit) {
    val choices = remember { listOf("全部") + Kind.entries.map { it.label } }
    val motion = LocalMotion.current
    val compact = LocalSmall.current || LocalDensity.current.fontScale > 1.15f
    val small = LocalSmall.current
    val size = with(LocalDensity.current) { 16.sp.toDp().coerceAtMost(if (small) 15.5.dp else 18.dp) }
    val gap = if (compact) 4.dp else 9.dp
    val widths = remember(size) { choices.map { maxOf(40.dp, size * it.length + 4.dp) } }
    val center = widths.take(selected).fold(0.dp) { sum, width -> sum + width + gap } + widths[selected] / 2
    val beam = animateDpAsState(center, tween(motion.duration(302, 140), easing = Settle), label = "筛选位置")
    val lineAlpha by animateFloatAsState(if (scrolled) 1f else 0f, tween(motion.duration(180)), label = "吸顶分割")
    val accent = colors.primary
    Column(Modifier.fillMaxWidth().background(colors.background.copy(alpha = lineAlpha))) {
        Row(Modifier.fillMaxWidth().heightIn(min = 56.dp),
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
                    Box(Modifier.width(widths[index]).height(48.dp).clip(RoundedCornerShape(14.dp))
                        .selectable(active, role = Role.Tab) { change(index) }, contentAlignment = Alignment.Center) {
                        Text(label, Modifier.offset(y = (-2).dp).graphicsLayer { scaleX = scale.value; scaleY = scale.value },
                            fontSize = artworkSp(size.value), color = ink, maxLines = 1,
                            fontWeight = if (active) FontWeight.Bold else FontWeight.Medium, lineHeight = artworkSp(23f))
                    }
                }
            }
            Spacer(Modifier.width(4.dp))
            GlyphButton(if (layout == HomeLayout.LIST) R.drawable.ic_layout_grid else R.drawable.ic_layout_list,
                if (layout == HomeLayout.LIST) "切换为画廊视图" else "切换为列表视图",
                Modifier.size(40.dp), tint = colors.onSurfaceVariant, size = 19.dp, action = toggleLayout)
            Box(contentAlignment = Alignment.Center) {
                GlyphButton(R.drawable.ic_arrow_up_down, "排列方式", Modifier.size(40.dp),
                    tint = if (customOrder) colors.primary else colors.onSurface, size = 19.dp, action = sort)
                if (customOrder) Box(Modifier.align(Alignment.TopEnd).padding(top = 8.dp, end = 8.dp)
                    .size(5.dp).background(colors.primary, CircleShape))
            }
        }
        if (lineAlpha > 0f) {
            HorizontalDivider(Modifier.graphicsLayer { alpha = lineAlpha }, 0.75.dp, colors.outlineVariant)
        }
    }
}

@Composable private fun TabBar(calendar: Boolean, select: (Boolean) -> Unit, add: () -> Unit) {
    val tap = LocalHapticFeedback.current
    val motion = LocalMotion.current
    val dark = colors.background.luminance() < .5f
    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.TopCenter) {
        Column(Modifier.fillMaxWidth().shadow(if (dark) 6.dp else 12.dp, spotColor = Color(0x251C3555), ambientColor = Color(0x271C3555))
            .background(colors.surface)) {
            HorizontalDivider(thickness = 0.5.dp, color = colors.outlineVariant.copy(alpha = .7f))
            Row(Modifier.fillMaxWidth().heightIn(min = 72.dp).padding(horizontal = edge, vertical = 5.dp),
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
        }
        val fabGradient = if (dark) listOf(Color(0xFF9AC4FF), colors.primary) else listOf(Color(0xFF4998FF), colors.primary)
        Box(Modifier.offset(y = (-10).dp).size(64.dp)
            .shadow(if (dark) 6.dp else 10.dp, CircleShape, ambientColor = Color(0x444C8CED), spotColor = Color(0x662A77FF))
            .clip(CircleShape).background(colors.surface).padding(2.5.dp)
            .clip(CircleShape).background(Brush.verticalGradient(fabGradient))
            .semantics { contentDescription = "添加日子" }.pressable {
                tap.performHapticFeedback(HapticFeedbackType.LongPress)
                add()
            }, contentAlignment = Alignment.Center) {
            Glyph(R.drawable.ic_plus, 30.dp, colors.onPrimary)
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
                          onReplay: (() -> Unit)? = null,
                          unitMode: TimeUnitMode = TimeUnitMode.DAYS,
                          today: LocalDate = LocalToday.current) {
    val day = count.day
    val ink = day.coverInk()
    val dark = colors.background.luminance() < .5f
    val click = if (onClick != null) Modifier.pressable("查看详情", hold, onClick) else Modifier
    val frameBorder = if (dark) Modifier.border(.75.dp, Color.White.copy(alpha = .08f), coverShape) else Modifier
    val motion = LocalMotion.current
    BoxWithConstraints(modifier.aspectRatio(COVER_ASPECT).travelWithCover(day.id, linked)
        .clip(coverShape).then(frameBorder).then(click)) {
        val w = maxWidth.value
        val typeScale = (w / COVER_WIDTH).coerceAtMost(1.25f)
        val suffix = count.suffix
        val depth = if (motion.scenes && day.photo == null) offset else null
        PhotoOrArt(day, Modifier.fillMaxSize().coverDepth(depth), adjust = adjust)
        if (scene) SceneLayer(count, replay, depth)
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
            if (unitMode != TimeUnitMode.DAYS && !count.isToday) {
                val formatted = count.breakdown(today, unitMode)
                val fontSp = when {
                    formatted.length > 12 -> 22f
                    formatted.length > 9 -> 25f
                    formatted.length > 6 -> 29f
                    else -> 36f
                }
                val space = count.coverNumberWidth * if (day.photo == null && day.cover.numberEdge != null) 1f else 1.15f
                Box(Modifier.width((w * space).dp).height((typeScale * 83).dp),
                    contentAlignment = Alignment.CenterStart) {
                    AnimatedContent(formatted, transitionSpec = {
                        fadeIn(tween(motion.duration(180))) togetherWith fadeOut(tween(motion.duration(130)))
                    }, label = "单位切换") { value ->
                        Text(value, color = ink, fontWeight = FontWeight.Bold,
                            fontSize = artworkSp(typeScale * fontSp), lineHeight = artworkSp(typeScale * (fontSp + 7f)),
                            maxLines = 2, overflow = TextOverflow.Ellipsis)
                    }
                }
            } else if ((scene || linked) && motion.moves) {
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
            val below = day.photo == null && day.cover.actionBelowDate
            val anchor = if (below) Modifier.align(Alignment.BottomStart)
                .padding(start = (w * COVER_INSET - 7.5f).coerceAtLeast(0f).dp, bottom = 7.dp)
            else Modifier.align(Alignment.TopEnd).padding(7.dp)
            Box(anchor.size(48.dp).clip(CircleShape)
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

@Composable fun DayGalleryCard(count: Count, modifier: Modifier = Modifier, hold: (() -> Unit)? = null, onClick: () -> Unit) {
    val day = count.day
    val today = LocalToday.current
    val ink = day.coverInk()
    val dark = colors.background.luminance() < .5f
    val frameBorder = if (dark) Modifier.border(.75.dp, Color.White.copy(alpha = .08f), cardShape) else Modifier
    val progress = count.progress(today)
    val plate = if (ink.luminance() > .5f) Color(0x70091829) else Color.White.copy(alpha = .76f)
    BoxWithConstraints(modifier.heightIn(min = 124.dp).aspectRatio(1.18f).clip(cardShape).then(frameBorder)
        .pressable("查看日子", hold, onClick)) {
        val pad = if (maxWidth < 150.dp) 10.dp else 13.dp
        val room = maxWidth.value * .59f - pad.value
        PhotoOrArt(day, Modifier.fillMaxSize(), stretch = false, tile = true)
        Column(Modifier.fillMaxSize().padding(start = pad, end = pad, top = pad, bottom = if (progress != null) pad + 4.dp else pad)) {
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(28.dp).clip(CircleShape).background(plate), contentAlignment = Alignment.Center) {
                    StickerImage(day.sticker, 21.dp)
                }
                if (count.prefix.isNotEmpty()) {
                    Text(count.prefix, Modifier.padding(start = 5.dp), color = ink, fontSize = artworkSp(11f))
                }
                Spacer(Modifier.weight(1f))
                if (day.hasReminder || day.cycle != Cycle.ONCE) {
                    Row(Modifier.background(plate, CircleShape).padding(5.dp), horizontalArrangement = Arrangement.spacedBy(3.dp)) {
                        if (day.hasReminder) Glyph(R.drawable.ic_bell, 13.dp, ink)
                        if (day.cycle != Cycle.ONCE) Glyph(R.drawable.ic_repeat_2, 13.dp, ink)
                    }
                }
            }
            Spacer(Modifier.weight(.68f))
            if (count.isToday) {
                Text("今天", color = ink, fontSize = artworkSp(minOf(28f, room / 2)), fontWeight = FontWeight.Bold)
            } else {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    val num = count.number.toString()
                    val sp = minOf(32f, (room - 15f) / (.66f * num.length)).coerceAtLeast(12f)
                    Text(num, Modifier.alignByBaseline(), fontFamily = digits, fontWeight = FontWeight.SemiBold,
                        fontSize = artworkSp(sp), lineHeight = artworkSp(sp * 1.08f), color = ink,
                        letterSpacing = artworkSp(-.6f), maxLines = 1)
                    Spacer(Modifier.width(3.dp))
                    Text("天", Modifier.alignByBaseline(), color = ink.copy(alpha = .92f), fontSize = artworkSp(12f), fontWeight = FontWeight.Medium)
                }
            }
            Spacer(Modifier.weight(1f))
            Text(day.title, color = ink, fontSize = artworkSp(14f), lineHeight = artworkSp(18f), fontWeight = FontWeight.Bold,
                maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(count.subDateLine, color = ink.copy(alpha = .94f), fontSize = artworkSp(10.5f), lineHeight = artworkSp(15f),
                maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        if (progress != null) {
            Box(Modifier.align(Alignment.BottomCenter).fillMaxWidth().height(3.5.dp).background(ink.copy(alpha = .18f))) {
                Box(Modifier.fillMaxWidth(progress.fraction).fillMaxHeight().background(ink.copy(alpha = .85f)))
            }
        }
    }
}

@Composable fun DayRow(count: Count, modifier: Modifier = Modifier, hold: (() -> Unit)? = null, onClick: () -> Unit) {
    val day = count.day
    val today = LocalToday.current
    val tiny = LocalSmall.current || LocalDensity.current.fontScale > 1.2f
    val gap = if (tiny) 11.dp else 15.dp
    val tint = when {
        count.isToday -> colors.tertiary
        count.isPastOneOff -> colors.onSurfaceVariant
        count.delta < 0 || count.ordinal -> colors.secondary
        else -> colors.primary
    }
    val progress = count.progress(today)
    val celebration = if (!count.isToday) day.todayCelebration(today) else null
    Column(modifier.fillMaxWidth().clip(cardShape).background(colors.surface).pressable("查看日子", hold, onClick)) {
        Row(Modifier.fillMaxWidth().heightIn(min = if (tiny) 79.dp else 85.dp)
            .padding(horizontal = gap, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
            StickerImage(day.sticker, if (tiny) 40.dp else 46.dp)
            Spacer(Modifier.width(gap))
            Column(Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(day.title, Modifier.weight(1f, false), fontWeight = FontWeight.SemiBold, fontSize = 16.sp,
                        lineHeight = 22.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    if (day.hasReminder) {
                        Spacer(Modifier.width(5.dp))
                        Glyph(R.drawable.ic_bell, 13.dp, colors.outline)
                    }
                    if (day.cycle != Cycle.ONCE) {
                        Spacer(Modifier.width(4.dp))
                        Glyph(R.drawable.ic_repeat_2, 13.dp, colors.outline)
                    }
                }
                Spacer(Modifier.height(5.dp))
                Text(count.subDateLine, color = colors.onSurfaceVariant, fontSize = if (tiny) 12.sp else 13.sp,
                    lineHeight = 18.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                if (celebration != null) {
                    Spacer(Modifier.height(5.dp))
                    Text(celebration, Modifier.clip(CircleShape).background(colors.secondary.copy(alpha = .12f))
                        .padding(horizontal = 8.dp, vertical = 2.dp), color = colors.secondary,
                        fontSize = 11.sp, fontWeight = FontWeight.SemiBold,
                        maxLines = 1, overflow = TextOverflow.Ellipsis)
                }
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
        if (progress != null) {
            Box(Modifier.fillMaxWidth().height(3.dp).background(colors.primaryContainer)) {
                Box(Modifier.fillMaxWidth(progress.fraction).fillMaxHeight().background(colors.primary))
            }
        }
    }
}
