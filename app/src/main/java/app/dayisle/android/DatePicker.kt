package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.snapping.rememberSnapFlingBehavior
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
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
import androidx.compose.ui.unit.*
import kotlinx.coroutines.flow.drop
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.LocalTime
import java.time.YearMonth
import java.time.ZonedDateTime
import kotlin.math.abs

@Composable fun Segments(values: List<String>, selected: Int, modifier: Modifier = Modifier, onSelect: (Int) -> Unit) {
    Row(modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(colors.surfaceVariant).padding(4.dp)) {
        values.forEachIndexed { i, text ->
            val active = i == selected
            Box(Modifier.weight(1f).heightIn(min = 42.dp).clip(RoundedCornerShape(13.dp))
                .background(if (active) colors.surface else androidx.compose.ui.graphics.Color.Transparent)
                .selectable(active, role = Role.Tab) { onSelect(i) }, contentAlignment = Alignment.Center) {
                Text(text, color = if (active) colors.primary else colors.onSurfaceVariant,
                    fontWeight = if (active) FontWeight.Bold else FontWeight.Medium, fontSize = 15.sp)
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
    LazyColumn(Modifier.weight(1f).height(rowHeight * 5).semantics {
        contentDescription = label
        stateDescription = format(selection)
    }, state, contentPadding = PaddingValues(vertical = rowHeight * 2),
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

@Composable fun ChooseDate(initial: LocalDate, initialLunar: Boolean, close: () -> Unit, accept: (LocalDate, Boolean) -> Unit) {
    var epoch by rememberSaveable { mutableLongStateOf(initial.toEpochDay()) }
    var lunar by rememberSaveable { mutableStateOf(initialLunar) }
    val date = LocalDate.ofEpochDay(epoch)
    val moon = LunarDates.of(date)
    val y = if (lunar) moon.year else date.year
    val m = if (lunar) moon.month else date.monthValue
    val d = if (lunar) moon.day else date.dayOfMonth
    val years = remember(lunar) { ((if (lunar) MIN_YEAR - 1 else MIN_YEAR)..MAX_YEAR).toList() }
    val months = remember(y, lunar) { if (lunar) LunarDates.year(y).map { it.code } else (1..12).toList() }
    val max = if (lunar) LunarDates.year(y).first { it.code == m }.days else YearMonth.of(y, m).lengthOfMonth()
    val days = remember(max) { (1..max).toList() }
    fun change(year: Int = y, month: Int = m, day: Int = d) {
        val next = if (lunar) MoonDate(year, month, day).at() else {
            val ym = YearMonth.of(year, month)
            ym.atDay(day.coerceAtMost(ym.lengthOfMonth()))
        }
        epoch = next.toEpochDay()
    }

    Sheet("选择日期", close) {
        Segments(listOf("公历", "农历"), if (lunar) 1 else 0) {
            lunar = it == 1
            epoch = date.coerceIn(LocalDate.of(MIN_YEAR, 1, 1), LocalDate.of(MAX_YEAR, 12, 31)).toEpochDay()
        }
        key(lunar) {
            Wheels {
                Wheel(years, y, "年", { "${it}年" }) { change(year = it) }
                Wheel(months, m, "月", { if (lunar) monthName(it) else "${it}月" }) { change(month = it) }
                Wheel(days, d, "日", { if (lunar) lunarDay(it) else "${it}日" }) { change(day = it) }
            }
        }
        Row(Modifier.fillMaxWidth().heightIn(min = 50.dp), verticalAlignment = Alignment.CenterVertically) {
            val valid = date.year in MIN_YEAR..MAX_YEAR
            Caption(if (!valid) "请选择 1901 至 2100 年的日期"
                    else if (lunar) "公历 ${date.longDate()}  ${date.weekday()}"
                    else "农历${moon.text}  ${date.weekday()}", Modifier.weight(1f))
            androidx.compose.material3.TextButton(onClick = { epoch = LocalDate.now().toEpochDay() }) { Text("今天") }
        }
        Primary("确定", Modifier.fillMaxWidth(), date.year in MIN_YEAR..MAX_YEAR) { accept(date, lunar); close() }
    }
}

@Composable fun ChooseReminder(day: Day, close: () -> Unit, accept: (Int, Int) -> Unit) {
    var advance by rememberSaveable { mutableIntStateOf(day.advance) }
    var hour by rememberSaveable { mutableIntStateOf(day.time.hour) }
    var minute by rememberSaveable { mutableIntStateOf(day.time.minute) }
    Sheet("提醒时间", close) {
        val time = LocalTime.of(hour, minute)
        val next = day.copy(minute = hour * 60 + minute, advance = advance, archived = false)
            .nextAlarm(ZonedDateTime.now())
        (listOf(offsets.take(2)) + offsets.drop(2).chunked(3)).forEach { row ->
            Row(Modifier.padding(vertical = 4.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                row.forEach { value ->
                    val label = when (value) { -1 -> "不提醒"; 0 -> "当天"; else -> "提前 ${value} 天" }
                    val active = value == advance
                    Box(Modifier.weight(1f).clip(RoundedCornerShape(14.dp))
                        .background(if (active) colors.primaryContainer else colors.surfaceVariant)
                        .selectable(active) { advance = value }.heightIn(min = 46.dp), contentAlignment = Alignment.Center) {
                        Text(label, color = if (active) colors.onPrimaryContainer else colors.onSurfaceVariant, fontSize = 14.sp)
                    }
                }
            }
        }
        if (advance >= 0) {
            Wheels {
                Wheel((0..23).toList(), hour, "小时", { it.toString().padStart(2, '0') }) { hour = it }
                Text("∶", fontSize = 22.sp, color = colors.onPrimaryContainer, fontWeight = FontWeight.Bold)
                Wheel((0..59).toList(), minute, "分钟", { it.toString().padStart(2, '0') }) { minute = it }
            }
            if (next == null) {
                Caption("这个提醒时间已过，请调整提醒时间或日期。", color = colors.error)
            } else {
                Text("下次提醒  ${next.toLocalDate().longDate()}  ${next.toLocalTime()}",
                    color = colors.onSurface, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                Spacer(Modifier.height(5.dp))
                Caption(if (day.archived) "移出归档后恢复提醒。" else "按手机本地时间提醒，系统省电策略可能使通知延后。")
            }
        }
        Spacer(Modifier.height(16.dp))
        Primary(if (advance < 0) "确定" else "确定  $time", Modifier.fillMaxWidth(), enabled = advance < 0 || next != null) {
            accept(advance, hour * 60 + minute); close()
        }
    }
}
