package app.dayisle.android

import androidx.compose.animation.*
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.*
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.YearMonth

private fun YearMonth.index() = (year - MIN_YEAR) * 12 + monthValue - 1
private fun monthAt(page: Int): YearMonth = YearMonth.of(MIN_YEAR + page / 12, page % 12 + 1)
private fun entries(days: List<Day>, month: YearMonth, today: LocalDate) =
    days.flatMap { day -> day.inMonth(month).map { day.count(today, it) } }.sortedBy { it.target }

@Composable fun CalendarPage(selected: LocalDate?, initialMonth: YearMonth,
                             monthChanged: (YearMonth) -> Unit, select: (LocalDate?) -> Unit) {
    val nav = LocalNav.current
    val today = LocalToday.current
    val library = LocalLibrary.current
    val motion = LocalMotion.current
    val all = remember(library) { library.visible }
    var picker by rememberSaveable { mutableStateOf(false) }
    var shortcuts by rememberSaveable { mutableStateOf<String?>(null) }
    val scope = rememberCoroutineScope()
    val pager = rememberPagerState(initialPage = initialMonth.index()) {
        (MAX_YEAR - MIN_YEAR + 1) * 12
    }
    val month = monthAt(pager.currentPage)
    val active = selected?.takeIf { YearMonth.from(it) == month }
    val items = remember(month, all, today) { entries(all, month, today) }
    val matches = if (active == null) items else items.filter { it.target == active }
    val monday = library.prefs.monday
    val atToday = YearMonth.from(today) == month && (active == null || active == today)
    fun step(direction: Int) {
        val to = pager.currentPage + direction
        if (to in 0 until pager.pageCount) scope.launch {
            if (motion.scenes) pager.animateScrollToPage(to, animationSpec = tween(335, easing = Settle))
            else pager.scrollToPage(to)
        }
    }
    fun jump(date: LocalDate) {
        scope.launch {
            pager.scrollToPage(YearMonth.from(date).index())
            select(date)
        }
    }
    LaunchedEffect(pager.settledPage) {
        monthChanged(monthAt(pager.settledPage))
        if (selected != null && YearMonth.from(selected).index() != pager.settledPage) select(null)
    }

    val header: @Composable () -> Unit = {
        Row(Modifier.fillMaxWidth().heightIn(min = 72.dp), verticalAlignment = Alignment.CenterVertically) {
            Text("日历", Modifier.weight(1f), fontSize = 28.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = 1.sp)
            TextButton(onClick = { jump(today) }, contentPadding = PaddingValues(horizontal = 8.dp)) {
                Text(if (atToday) "今天" else "回到今天", fontSize = 15.sp,
                    color = if (atToday) colors.onSurfaceVariant else colors.primary,
                    fontWeight = FontWeight.SemiBold, maxLines = 1)
            }
            GlyphButton(R.drawable.ic_calculator, "日期计算", modifier = Modifier.size(44.dp), size = 22.dp) { nav.push("calc") }
            GlyphButton(R.drawable.ic_search, "搜索日子", modifier = Modifier.size(44.dp), size = 22.dp) { nav.push("search") }
        }
    }

    val calendarCard: @Composable () -> Unit = {
        Group {
            Column(Modifier.padding(start = 8.dp, end = 8.dp, top = 7.dp, bottom = 12.dp)) {
                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                    GlyphButton(R.drawable.ic_chevron_left, "上个月") { step(-1) }
                    Row(Modifier.weight(1f).clip(CircleShape).clickable { picker = true }.heightIn(min = 48.dp),
                        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically) {
                        MonthLabel(month, motion)
                        Spacer(Modifier.width(4.dp))
                        Glyph(R.drawable.ic_chevron_down, 16.dp, colors.onSurfaceVariant)
                    }
                    GlyphButton(R.drawable.ic_chevron_right, "下个月") { step(1) }
                }
                Row(Modifier.fillMaxWidth().height(34.dp), verticalAlignment = Alignment.CenterVertically) {
                    (if (monday) "一二三四五六日" else "日一二三四五六").forEach { letter ->
                        Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                            Text(letter.toString(), fontSize = 13.sp, color = if (letter in "六日") colors.primary else colors.onSurfaceVariant)
                        }
                    }
                }
                // Let a fourth, fifth or sixth week move the agenda without a sudden jump.
                val resize = if (motion.scenes) Modifier.animateContentSize(tween(245, easing = Glide)) else Modifier
                HorizontalPager(pager, Modifier.fillMaxWidth().then(resize)
                    .motionFrames(motion.scenes && pager.isScrollInProgress), verticalAlignment = Alignment.Top) { page ->
                    val m = monthAt(page)
                    val markers = remember(all, m, today) { entries(all, m, today).groupBy { it.target } }
                    val leading = (m.atDay(1).dayOfWeek.value - if (monday) 1 else 0) % 7
                    val rows = (m.lengthOfMonth() + leading + 6) / 7
                    Column {
                        repeat(rows) { row ->
                            Row(Modifier.fillMaxWidth()) {
                                repeat(7) { col ->
                                    val dayIndex = row * 7 + col - leading + 1
                                    if (dayIndex in 1..m.lengthOfMonth()) {
                                        val date = m.atDay(dayIndex)
                                        DayCell(date, date == today, active == date, markers[date].orEmpty(), Modifier.weight(1f)) {
                                            select(if (active == date) null else date)
                                        }
                                    } else Spacer(Modifier.weight(1f))
                                }
                            }
                        }
                    }
                }
                Row(Modifier.fillMaxWidth().padding(top = 10.dp),
                    horizontalArrangement = Arrangement.spacedBy(14.dp, Alignment.CenterHorizontally),
                    verticalAlignment = Alignment.CenterVertically) {
                    LegendDot("倒数日", colors.primary)
                    LegendDot("纪念日", colors.secondary)
                    LegendDot("生日", colors.tertiary)
                }
            }
        }
    }

    val agendaHeader: @Composable () -> Unit = {
        Row(Modifier.fillMaxWidth().heightIn(min = 60.dp).padding(horizontal = 3.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(active?.let { it.shortDate() + "  " + it.weekday() } ?: "${month.monthValue}月的日子",
                Modifier.weight(1f), fontWeight = FontWeight.Bold, fontSize = 18.sp,
                maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (active != null) TextButton({ select(null) }) { Text("查看全月") }
            else Caption("共 ${matches.size} 个")
        }
    }

    val emptyBlock: @Composable () -> Unit = {
        val date = active ?: if (month == YearMonth.from(today)) today else month.atDay(1)
        Group {
            ActionRow(R.drawable.ic_circle_plus, if (active == null) "为这个月添加日子" else "在这一天添加日子",
                tint = colors.primary) { nav.add(date) }
        }
    }

    BoxWithConstraints(Modifier.fillMaxSize().padding(horizontal = edge)) {
        if (maxWidth >= 740.dp) {
            Column(Modifier.fillMaxSize()) {
                header()
                Row(Modifier.weight(1f).fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(edge)) {
                    Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(bottom = 24.dp)) {
                        calendarCard()
                    }
                    LazyColumn(Modifier.weight(1f).fillMaxHeight(), contentPadding = PaddingValues(bottom = 32.dp)) {
                        item { agendaHeader() }
                        items(matches, key = { "${it.day.id}-${it.target}" }) {
                            DayRow(it, hold = { shortcuts = it.day.id }) { nav.detail(it.day.id) }
                            Spacer(Modifier.height(10.dp))
                        }
                        if (matches.isEmpty()) item { emptyBlock() }
                    }
                }
            }
        } else {
            LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 32.dp)) {
                item {
                    header()
                    calendarCard()
                    agendaHeader()
                }
                items(matches, key = { "${it.day.id}-${it.target}" }) {
                    DayRow(it, hold = { shortcuts = it.day.id }) { nav.detail(it.day.id) }
                    Spacer(Modifier.height(10.dp))
                }
                if (matches.isEmpty()) item { emptyBlock() }
            }
        }
    }
    if (picker) ChooseDate(active ?: month.atDay(1), false, { picker = false }) { date, _, _ -> jump(date) }
    library[shortcuts]?.let { day -> DayQuickSheet(day, { shortcuts = null }) }
}

@Composable private fun LegendDot(label: String, color: Color) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(6.dp).background(color, CircleShape))
        Spacer(Modifier.width(5.dp))
        Text(label, fontSize = 11.sp, color = colors.onSurfaceVariant)
    }
}

@Composable private fun MonthLabel(month: YearMonth, motion: MotionStyle) {
    AnimatedContent(month, modifier = Modifier.clipToBounds(), contentAlignment = Alignment.Center,
        transitionSpec = {
            val direction = if (targetState > initialState) 1 else -1
            when (motion) {
                MotionStyle.LIVE -> (fadeIn(tween(154, 38)) +
                    slideInVertically(tween(243, easing = Glide)) { direction * it / 2 })
                    .togetherWith(fadeOut(tween(106)) + slideOutVertically(tween(154)) { -direction * it / 3 })
                MotionStyle.GENTLE -> fadeIn(tween(134)) togetherWith fadeOut(tween(104))
                MotionStyle.STILL -> EnterTransition.None togetherWith ExitTransition.None
            }.using(null)
        }, label = "翻月") { date ->
        Text("${date.year}年${date.monthValue}月", fontWeight = FontWeight.Bold, fontSize = 18.sp)
    }
}

@Composable private fun DayCell(date: LocalDate, today: Boolean, chosen: Boolean, events: List<Count>,
                                 modifier: Modifier, tap: () -> Unit) {
    val moon = remember(date) { LunarDates.of(date) }
    val term = remember(date) { LunarDates.solarTerm(date) }
    val holiday = remember(events) { events.firstOrNull { it.day.preset }?.day?.title?.take(3) }
    val subtitle = holiday ?: term ?: if (moon.day == 1) monthName(moon.month) else lunarDay(moon.day)
    val ink = when { chosen -> colors.onPrimary; today -> colors.primary; else -> colors.onSurface }
    val subInk = when {
        chosen || today -> ink
        holiday != null -> colors.secondary
        term != null -> colors.tertiary
        else -> colors.onSurfaceVariant
    }
    val background = when { chosen -> colors.primary; today -> colors.primaryContainer; else -> Color.Transparent }
    val emphasis = if (chosen && LocalMotion.current.scenes) {
        val stretch = remember(date) { Animatable(.84f) }
        LaunchedEffect(date) { stretch.animateTo(1f, tween(228, easing = Glide)) }
        Modifier.graphicsLayer { scaleX = stretch.value; scaleY = scaleX }
    } else Modifier
    Column(modifier.padding(1.dp).then(emphasis).clip(RoundedCornerShape(14.dp)).background(background)
        .semantics { contentDescription = "${date.longDate()}，农历${moon.text}，${events.size} 个日子" }
        .selectable(chosen, onClick = tap).height(53.dp), horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center) {
        Text(date.dayOfMonth.toString(), color = ink, fontSize = artworkSp(16f), lineHeight = artworkSp(19f),
            fontWeight = if (today || chosen || events.isNotEmpty()) FontWeight.Bold else FontWeight.Normal)
        Text(subtitle, color = subInk, fontSize = artworkSp(10f), lineHeight = artworkSp(14f),
            maxLines = 1, overflow = TextOverflow.Ellipsis)
        Row(Modifier.height(7.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(2.dp)) {
            events.take(3).forEach { entry ->
                val marker = when (entry.day.kind) {
                    Kind.COUNTDOWN -> colors.primary
                    Kind.ANNIVERSARY -> colors.secondary
                    Kind.BIRTHDAY -> colors.tertiary
                }
                Box(Modifier.size(4.dp).background(if (chosen) colors.onPrimary else marker, CircleShape))
            }
        }
    }
}
