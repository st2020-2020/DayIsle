package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.snapping.rememberSnapFlingBehavior
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.*
import kotlinx.coroutines.flow.drop
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.LocalTime
import java.time.YearMonth
import kotlin.math.abs

@Composable fun Segments(values: List<String>, selected: Int, modifier: Modifier = Modifier, onSelect: (Int) -> Unit) {
    val labelSize = when {
        values.size >= 4 && (LocalSmall.current || LocalDensity.current.fontScale > 1.15f) -> 12.sp
        values.size >= 4 -> 13.5.sp
        else -> 15.sp
    }
    Box(modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(colors.surfaceVariant).padding(4.dp)) {
        SlidingSelection(selected, values.size)
        Row(Modifier.fillMaxWidth()) {
            values.forEachIndexed { i, text ->
                val active = i == selected
                val tint by androidx.compose.animation.animateColorAsState(
                    if (active) colors.primary else colors.onSurfaceVariant,
                    androidx.compose.animation.core.tween(LocalMotion.current.duration(175)), label = "选项颜色")
                Box(Modifier.weight(1f).heightIn(min = 42.dp).clip(RoundedCornerShape(13.dp))
                    .selectable(active, role = Role.Tab) { onSelect(i) }, contentAlignment = Alignment.Center) {
                    Text(text, Modifier.padding(horizontal = 3.dp), color = tint,
                        fontWeight = if (active) FontWeight.Bold else FontWeight.Medium,
                        fontSize = labelSize, maxLines = 1, overflow = TextOverflow.Ellipsis)
                }
            }
        }
    }
}

@Composable private fun Wheels(content: @Composable RowScope.() -> Unit) {
    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
        Box(Modifier.fillMaxWidth().height(46.dp).clip(RoundedCornerShape(15.dp)).background(colors.primaryContainer))
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, content = content)
    }
}

@Composable private fun RowScope.Wheel(
    values: List<Int>, selection: Int, label: String, format: (Int) -> String, choose: (Int) -> Unit
) {
    val rowHeight = 46.dp
    val neighbors = if (LocalShort.current) 1 else 2
    val px = with(LocalDensity.current) { rowHeight.roundToPx() }
    val tap = LocalHapticFeedback.current
    val scope = rememberCoroutineScope()
    val currentChoose by rememberUpdatedState(choose)
    val currentValues by rememberUpdatedState(values)
    val idx = values.indexOf(selection).coerceAtLeast(0)
    val state = rememberLazyListState(initialFirstVisibleItemIndex = idx)
    val pivot by remember(state, px) {
        derivedStateOf { state.firstVisibleItemIndex + (if (state.firstVisibleItemScrollOffset * 2 >= px) 1 else 0) }
    }
    LaunchedEffect(idx, values) {
        if (pivot != idx && !state.isScrollInProgress) state.scrollToItem(idx)
    }
    // Commit on snap. Rolling past a short month should never change the chosen day in a longer month.
    LaunchedEffect(state, px) {
        snapshotFlow { state.isScrollInProgress }.drop(1).collect { moving ->
            if (!moving) currentValues.getOrNull(pivot)?.let { currentChoose(it) }
        }
    }
    LazyColumn(Modifier.weight(1f).height(rowHeight * (2 * neighbors + 1)).semantics {
        contentDescription = label
        stateDescription = format(selection)
    }, state, contentPadding = PaddingValues(vertical = rowHeight * neighbors),
        flingBehavior = rememberSnapFlingBehavior(state), horizontalAlignment = Alignment.CenterHorizontally) {
        itemsIndexed(values) { index, value ->
            val diff = abs(index - pivot)
            val active = diff == 0
            Box(Modifier.fillMaxWidth().height(rowHeight).clickable {
                tap.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                scope.launch { state.animateScrollToItem(index); currentChoose(value) }
            }, contentAlignment = Alignment.Center) {
                Text(format(value), fontSize = artworkSp(if (active) 19f else 16f),
                    fontWeight = if (active) FontWeight.Bold else FontWeight.Normal,
                    color = when (diff) { 0 -> colors.onPrimaryContainer; 1 -> colors.onSurfaceVariant; else -> colors.outline },
                    maxLines = 1)
            }
        }
    }
}

@Composable fun ChooseDate(initial: LocalDate, initialLunar: Boolean, close: () -> Unit,
                            birthday: Boolean? = null, clearLabel: String? = null,
                            onClear: (() -> Unit)? = null, accept: (LocalDate, Boolean, Boolean) -> Unit) {
    var only by rememberSaveable { mutableStateOf(birthday == true) }
    val today = LocalToday.current
    var full by rememberSaveable { mutableLongStateOf(
        if (birthday == true) today.toEpochDay() else initial.toEpochDay()
    ) }
    var epoch by rememberSaveable { mutableLongStateOf(initial.toEpochDay()) }
    var lunar by rememberSaveable { mutableStateOf(initialLunar) }
    val date = LocalDate.ofEpochDay(epoch)
    val moon = LunarDates.of(date)
    val y = if (lunar) moon.year else date.year
    val m = if (lunar) moon.month else date.monthValue
    val d = if (lunar) moon.day else date.dayOfMonth
    val years = remember(lunar) { ((if (lunar) MIN_YEAR - 1 else MIN_YEAR)..MAX_YEAR).toList() }
    val months = remember(y, lunar, only) { if (lunar && !only) LunarDates.year(y).map { it.code } else (1..12).toList() }
    val max = if (lunar && only) 30 else if (lunar) LunarDates.year(y).first { it.code == m }.days else YearMonth.of(y, m).lengthOfMonth()
    val days = remember(max) { (1..max).toList() }
    fun change(year: Int = y, month: Int = m, day: Int = d) {
        val next = if (only) {
            val limit = if (lunar) 30 else YearMonth.of(2000, month).lengthOfMonth()
            birthdayReference(lunar, month, day.coerceAtMost(limit))
        } else if (lunar) MoonDate(year, month, day).at() else {
            val ym = YearMonth.of(year, month)
            ym.atDay(day.coerceAtMost(ym.lengthOfMonth()))
        }
        epoch = next.toEpochDay()
    }

    Sheet("选择日期", close, footer = {
        if (clearLabel != null && onClear != null) {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                OutlinedButton({ onClear(); close() }, Modifier.weight(1f).heightIn(min = 52.dp),
                    shape = RoundedCornerShape(18.dp)) {
                    Text(clearLabel, color = colors.error, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
                }
                Primary("确定", Modifier.weight(1f), date.year in MIN_YEAR..MAX_YEAR) { accept(date, lunar, only); close() }
            }
        } else {
            Primary("确定", Modifier.fillMaxWidth(), date.year in MIN_YEAR..MAX_YEAR) { accept(date, lunar, only); close() }
        }
    }) {
        Segments(listOf("公历", "农历"), if (lunar) 1 else 0) {
            if ((it == 1) != lunar) {
                val current = if (only) Day(date = date, lunar = lunar, kind = Kind.BIRTHDAY, monthDayOnly = true,
                    cycle = Cycle.YEARLY).next(today) ?: today else date
                lunar = it == 1
                epoch = (if (only) current.asBirthdayReference(lunar)
                    else current.coerceIn(LocalDate.of(MIN_YEAR, 1, 1), LocalDate.of(MAX_YEAR, 12, 31))).toEpochDay()
            }
        }
        if (birthday == null) Spacer(Modifier.height(10.dp))
        if (birthday != null) {
            ActionRow(R.drawable.ic_gift, "只记月日", checked = only) {
                if (!only) {
                    full = epoch
                    epoch = date.asBirthdayReference(lunar).toEpochDay()
                } else {
                    val previous = LocalDate.ofEpochDay(full)
                    val sourceYear = if (lunar) LunarDates.of(previous).year else previous.year
                    epoch = if (previous.asBirthdayReference(lunar) == date) full
                        else date.inBirthdayYear(lunar, sourceYear).toEpochDay()
                }
                only = !only
            }
        }
        if (only && lunar) Caption("只记月日时按普通月份计算，闰月生日请保留年份。")
        key(lunar, only) {
            Wheels {
                if (!only) Wheel(years, y, "年", { "${it}年" }) { change(year = it) }
                Wheel(months, m, "月", { if (lunar) monthName(it) else "${it}月" }) { change(month = it) }
                Wheel(days, d, "日", { if (lunar) lunarDay(it) else "${it}日" }) { change(day = it) }
            }
        }
        Row(Modifier.fillMaxWidth().heightIn(min = 50.dp), verticalAlignment = Alignment.CenterVertically) {
            val valid = date.year in MIN_YEAR..MAX_YEAR
            Caption(if (only) "每年" + (if (lunar) "农历" + moon.text else date.shortDate()) + "，不显示年龄"
                    else if (!valid) "请选择 1901 至 2100 年的日期"
                    else if (lunar) "公历 ${date.longDate()}  ${date.weekday()}"
                    else "农历${moon.text}  ${date.weekday()}", Modifier.weight(1f))
            androidx.compose.material3.TextButton(onClick = { epoch = (if (only) today.asBirthdayReference(lunar) else today).toEpochDay() }) { Text("今天") }
        }
    }
}

@Composable fun ChooseReminder(day: Day, close: () -> Unit, annual: TimeMark? = null, accept: (Set<Int>, Int) -> Unit) {
    val enableYearly = annual != null && day.cycle != Cycle.YEARLY
    var chosen by rememberSaveable { mutableStateOf(if (enableYearly) intArrayOf() else day.reminderOffsets.toIntArray()) }
    var hour by rememberSaveable { mutableIntStateOf(day.time.hour) }
    var minute by rememberSaveable { mutableIntStateOf(day.time.minute) }
    val now = currentMinute()
    val time = LocalTime.of(hour, minute)
    val dates = chosen.toSet()
    val rules = day.withReminders(dates, hour * 60 + minute).copy(archived = false,
        cycle = if (enableYearly) Cycle.YEARLY else day.cycle)
    val notices = rules.notices(now)
    val next = notices.firstOrNull()
    Sheet(if (annual == null) "提醒时间" else "${annual.label}提醒", close, footer = {
        Primary(when {
            enableYearly -> "开启每年纪念并提醒"
            dates.isEmpty() -> "确定"
            dates.size == 1 -> "确定  $time"
            else -> "确定 · ${dates.size} 次提醒"
        }, Modifier.fillMaxWidth(), enabled = (dates.isEmpty() && !enableYearly) || next != null) {
            accept(dates, hour * 60 + minute)
            close()
        }
    }) {
        if (annual != null) {
            Text("${day.title} · ${annual.date.longDate()}", fontSize = 15.sp, fontWeight = FontWeight.Medium)
            Spacer(Modifier.height(4.dp))
        }
        Caption(when {
            enableYearly -> "确认后将开启每年纪念，累计天数不变。可多选提醒日期。"
            annual != null -> "每年按所选日期提醒，可多选，提醒时间相同。"
            else -> "${day.title.ifBlank { "新日子" }} · 可多选，按同一时间提醒"
        },
            Modifier.padding(bottom = 9.dp))
        val columns = if (LocalDensity.current.fontScale > 1.3f) 2 else 3
        (listOf(offsets.take(2)) + offsets.drop(2).chunked(columns)).forEach { row ->
            Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                row.forEach { value ->
                    val active = if (value < 0) dates.isEmpty() else value in dates
                    val shape = RoundedCornerShape(15.dp)
                    val outline = if (active) Modifier.border(1.5.dp, colors.primary, shape) else Modifier
                    Row(Modifier.weight(1f).clip(shape).then(outline)
                        .background(if (active) colors.primaryContainer else colors.surfaceVariant)
                        .toggleable(active, role = Role.Checkbox) { check ->
                            chosen = when {
                                value < 0 -> intArrayOf()
                                check -> (dates + value).toIntArray()
                                else -> (dates - value).toIntArray()
                            }
                        }.heightIn(min = 48.dp).padding(horizontal = 3.dp, vertical = 5.dp),
                        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center) {
                        if (active && LocalDensity.current.fontScale <= 1.1f && !LocalSmall.current) {
                            Glyph(R.drawable.ic_check, 15.dp, colors.primary)
                            Spacer(Modifier.width(4.dp))
                        }
                        Text(noticeLabel(value), color = if (active) colors.onPrimaryContainer else colors.onSurfaceVariant,
                            fontWeight = if (active) FontWeight.SemiBold else FontWeight.Medium, fontSize = 14.sp)
                    }
                }
            }
        }
        if (dates.isNotEmpty()) {
            Wheels {
                Wheel((0..23).toList(), hour, "小时", { it.toString().padStart(2, '0') }) { hour = it }
                Text("∶", fontSize = 22.sp, color = colors.onPrimaryContainer, fontWeight = FontWeight.Bold)
                Wheel((0..59).toList(), minute, "分钟", { it.toString().padStart(2, '0') }) { minute = it }
            }
            if (next == null) {
                Caption("这次提醒时间已过，请调整时间或日期。", color = colors.error)
            } else {
                Text("下次提醒  ${next.at.toLocalDate().longDate()}  ${next.at.toLocalTime()}",
                    color = colors.onSurface, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                Spacer(Modifier.height(5.dp))
                val preview = when {
                    day.archived -> "移出归档后恢复提醒。"
                    day.cycle == Cycle.ONCE && notices.size < dates.size ->
                        "有 ${dates.size - notices.size} 次提醒已过，届时只发送剩余的提醒。"
                    notices.size < dates.size -> "同一时刻的提醒会合并，只通知一次。"
                    notices.size > 1 -> "接着还有 " + notices.drop(1).joinToString("、") {
                        val d = it.at.toLocalDate()
                        if (d.year == next.at.year) d.shortDate() else d.longDate()
                    }
                    else -> "按手机本地时间提醒，系统省电策略可能使通知延后。"
                }
                Caption(preview)
            }
        }
    }
}
