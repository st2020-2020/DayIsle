package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.Period
import java.time.temporal.ChronoUnit.DAYS

data class DateSpan(
    val days: Long,
    val breakdown: String,
    val weeks: String,
    val workdays: Long,
    val weekendDays: Long
)

fun calcDateSpan(start: LocalDate, end: LocalDate): DateSpan {
    val a = minOf(start, end)
    val b = maxOf(start, end)
    val days = DAYS.between(a, b)
    val fullWeeks = days / 7
    val rem = (days % 7).toInt()
    var workdays = fullWeeks * 5
    var weekend = fullWeeks * 2
    for (i in 0 until rem) {
        val dow = a.plusDays(i.toLong()).dayOfWeek
        if (dow == DayOfWeek.SATURDAY || dow == DayOfWeek.SUNDAY) weekend++ else workdays++
    }
    val p = Period.between(a, b)
    val breakdown = buildList {
        if (p.years > 0) add("${p.years} 年")
        if (p.months > 0) add("${p.months} 个月")
        if (p.days > 0) add("${p.days} 天")
    }.joinToString(" ").ifEmpty { "0 天" }
    val weeks = when {
        days == 0L -> "0 天"
        days < 7L -> "$days 天"
        rem == 0 -> "$fullWeeks 周"
        else -> "$fullWeeks 周 $rem 天"
    }
    return DateSpan(days, breakdown, weeks, workdays, weekend)
}

fun shiftDate(base: LocalDate, days: Int, forward: Boolean): LocalDate? {
    if (days <= 0 || days > 100_000) return null
    val target = if (forward) base.plusDays(days.toLong()) else base.minusDays(days.toLong())
    return target.takeIf { it.year in MIN_YEAR..MAX_YEAR }
}

@Composable fun DateCalcPage() {
    val nav = LocalNav.current
    val today = LocalToday.current
    val focus = LocalFocusManager.current
    var mode by rememberSaveable { mutableIntStateOf(0) }
    var startEpoch by rememberSaveable { mutableLongStateOf(today.toEpochDay()) }
    var endEpoch by rememberSaveable { mutableLongStateOf(today.plusDays(100).toEpochDay()) }
    var baseEpoch by rememberSaveable { mutableLongStateOf(today.toEpochDay()) }
    var forward by rememberSaveable { mutableStateOf(true) }
    var offsetRaw by rememberSaveable { mutableStateOf("100") }
    var picking by rememberSaveable { mutableStateOf("") }

    val start = LocalDate.ofEpochDay(startEpoch)
    val end = LocalDate.ofEpochDay(endEpoch)
    val base = LocalDate.ofEpochDay(baseEpoch)
    val span = remember(start, end) { calcDateSpan(start, end) }
    val offset = offsetRaw.toIntOrNull() ?: 0
    val shifted = remember(base, offset, forward) { shiftDate(base, offset, forward) }
    val presets = remember { listOf(30, 100, 180, 365, 520, 1000) }

    Column(Modifier.fillMaxSize()) {
        Bar("日期计算", nav::pop)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = edge).padding(bottom = 28.dp)) {
            Segments(listOf("间隔天数", "推算日期"), mode) { focus.clearFocus(); mode = it }
            Spacer(Modifier.height(16.dp))
            if (mode == 0) {
                Group {
                    ActionRow(R.drawable.ic_calendar_days, "开始日期", "${start.longDate()}  ${start.weekday()}") { picking = "start" }
                    Rule()
                    ActionRow(R.drawable.ic_calendar_check, "结束日期", "${end.longDate()}  ${end.weekday()}") { picking = "end" }
                    Rule(16.dp)
                    Row(Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 2.dp), horizontalArrangement = Arrangement.End) {
                        TextButton({ val tmp = startEpoch; startEpoch = endEpoch; endEpoch = tmp }) {
                            Glyph(R.drawable.ic_arrow_up_down, 16.dp, colors.primary)
                            Spacer(Modifier.width(5.dp))
                            Text("互换日期", fontSize = 14.sp, fontWeight = FontWeight.Medium)
                        }
                    }
                }
                Spacer(Modifier.height(16.dp))
                Group(contentPadding = PaddingValues(20.dp)) {
                    Caption(when {
                        start == end -> "同一天"
                        start < end -> "两个日期相隔"
                        else -> "结束早于开始，相隔"
                    })
                    Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.padding(top = 6.dp)) {
                        Text(span.days.toString(), Modifier.alignByBaseline(), fontFamily = digits,
                            fontSize = artworkSp(52f), fontWeight = FontWeight.SemiBold, color = colors.primary,
                            letterSpacing = artworkSp(-1.5f))
                        Spacer(Modifier.width(6.dp))
                        Text("天", Modifier.alignByBaseline(), fontSize = 18.sp, fontWeight = FontWeight.Medium, color = colors.primary)
                    }
                    if (span.days > 0) {
                        Spacer(Modifier.height(12.dp))
                        HorizontalDivider(color = colors.outlineVariant)
                        Spacer(Modifier.height(12.dp))
                        Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                            StatTile("折合时长", span.breakdown, Modifier.weight(1f))
                            StatTile("按周计算", span.weeks, Modifier.weight(1f))
                        }
                        Spacer(Modifier.height(10.dp))
                        Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                            StatTile("工作日", "${span.workdays} 天", Modifier.weight(1f))
                            StatTile("周末", "${span.weekendDays} 天", Modifier.weight(1f))
                        }
                    }
                }
                Caption("工作日与周末按周一至周五 / 周六日估算，不含法定调休。", Modifier.padding(top = 10.dp, start = 4.dp))
            } else {
                Group {
                    ActionRow(R.drawable.ic_calendar_days, "基准日期", "${base.longDate()}  ${base.weekday()}") { picking = "base" }
                }
                Spacer(Modifier.height(14.dp))
                Segments(listOf("往后推算", "往前推算"), if (forward) 0 else 1) { forward = it == 0 }
                Spacer(Modifier.height(14.dp))
                Group(contentPadding = PaddingValues(16.dp)) {
                    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(colors.surfaceVariant)
                        .padding(horizontal = 18.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                        Text(if (forward) "向后" else "向前", Modifier.widthIn(min = 38.dp), fontSize = 16.sp, fontWeight = FontWeight.Medium)
                        BasicTextField(offsetRaw, { v ->
                            if (v.length <= 5 && v.all { it in '0'..'9' }) offsetRaw = v
                        }, Modifier.weight(1f).heightIn(min = 54.dp).semantics { contentDescription = "推算天数" },
                            textStyle = TextStyle(fontFamily = digits, fontSize = artworkSp(34f),
                                fontWeight = FontWeight.SemiBold, color = colors.primary, textAlign = TextAlign.Center),
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Done),
                            keyboardActions = KeyboardActions(onDone = { focus.clearFocus() }), singleLine = true,
                            cursorBrush = SolidColor(colors.primary),
                            decorationBox = { field ->
                                Box(contentAlignment = Alignment.Center) {
                                    if (offsetRaw.isEmpty()) Text("输入天数", color = colors.outline, fontSize = 16.sp)
                                    field()
                                }
                            })
                        Text("天", Modifier.widthIn(min = 38.dp), fontSize = 16.sp, fontWeight = FontWeight.Medium, textAlign = TextAlign.End)
                    }
                    Spacer(Modifier.height(12.dp))
                    BoxWithConstraints(Modifier.fillMaxWidth()) {
                        val columns = if (maxWidth.value / LocalDensity.current.fontScale >= 360f) 6 else 3
                        Column(verticalArrangement = Arrangement.spacedBy(7.dp)) {
                            presets.chunked(columns).forEach { row ->
                                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                    row.forEach { n ->
                                        val active = offset == n
                                        Box(Modifier.weight(1f).clip(RoundedCornerShape(12.dp))
                                            .background(if (active) colors.primaryContainer else colors.surfaceVariant)
                                            .selectable(active) { offsetRaw = n.toString(); focus.clearFocus() }
                                            .heightIn(min = 42.dp), contentAlignment = Alignment.Center) {
                                            Text(n.toString(), fontSize = 14.sp, fontWeight = FontWeight.SemiBold,
                                                color = if (active) colors.onPrimaryContainer else colors.onSurfaceVariant,
                                                maxLines = 1)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                Spacer(Modifier.height(16.dp))
                if (shifted != null) {
                    val moon = remember(shifted) { LunarDates.of(shifted) }
                    val term = remember(shifted) { LunarDates.solarTerm(shifted) }
                    Group(contentPadding = PaddingValues(20.dp)) {
                        Caption(if (forward) "${base.shortDate()} 之后的第 $offset 天" else "${base.shortDate()} 之前的第 $offset 天")
                        Spacer(Modifier.height(6.dp))
                        Text("${shifted.longDate()}  ${shifted.weekday()}", fontSize = 23.sp, lineHeight = 30.sp, fontWeight = FontWeight.Bold)
                        Spacer(Modifier.height(6.dp))
                        val lunarLine = if (term != null) "农历${moon.year}年${moon.text}  ·  $term" else "农历${moon.year}年${moon.text}"
                        Caption(lunarLine)
                        Spacer(Modifier.height(16.dp))
                        Primary("为这一天新建日子", Modifier.fillMaxWidth(), icon = R.drawable.ic_plus) {
                            nav.add(shifted)
                        }
                    }
                } else {
                    Caption(if (offset <= 0) "请输入大于 0 的天数。" else "推算结果超出 1901 至 2100 年范围，请减小天数。",
                        Modifier.padding(start = 4.dp), colors.error)
                }
            }
        }
    }
    when (picking) {
        "start" -> ChooseDate(start, false, { picking = "" }) { date, _, _ -> startEpoch = date.toEpochDay() }
        "end" -> ChooseDate(end, false, { picking = "" }) { date, _, _ -> endEpoch = date.toEpochDay() }
        "base" -> ChooseDate(base, false, { picking = "" }) { date, _, _ -> baseEpoch = date.toEpochDay() }
    }
}

@Composable private fun StatTile(label: String, value: String, modifier: Modifier) {
    Column(modifier.fillMaxHeight().clip(RoundedCornerShape(14.dp)).background(colors.surfaceVariant).padding(horizontal = 13.dp, vertical = 10.dp)) {
        Text(label, fontSize = 12.sp, color = colors.onSurfaceVariant)
        Spacer(Modifier.height(3.dp))
        Text(value, fontSize = 15.sp, fontWeight = FontWeight.SemiBold)
    }
}
