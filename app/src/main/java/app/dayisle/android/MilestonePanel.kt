package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.LocalDate
import java.time.temporal.ChronoUnit.DAYS

private fun distance(today: LocalDate, target: LocalDate): String {
    val diff = DAYS.between(today, target)
    return when {
        diff == 0L -> "就是今天"
        diff < 0 -> "已过 ${-diff} 天"
        else -> "还有 $diff 天"
    }
}

@Composable fun MilestonePanel(day: Day) {
    val today = LocalToday.current
    val marks = remember(day, today) { day.timeMarks(today) }
    if (marks.isEmpty() || day.archived) {
        Spacer(Modifier.height(16.dp))
        return
    }
    var annualReminder by rememberSaveable(day.id) { mutableStateOf(false) }
    var number by rememberSaveable(day.id) { mutableIntStateOf(0) }
    Row(Modifier.fillMaxWidth().padding(start = 4.dp, top = 10.dp), verticalAlignment = Alignment.CenterVertically) {
        Text("里程碑", Modifier.weight(1f), fontSize = 17.sp, fontWeight = FontWeight.Bold)
        TextButton({ number = marks.firstNotNullOfOrNull { it.number } ?: 100 }) {
            Text("自定义天数", fontSize = 14.sp)
            Glyph(R.drawable.ic_chevron_right, 16.dp, colors.primary)
        }
    }
    Group {
        marks.forEachIndexed { index, mark ->
            val anniversary = mark.number == null
            val ink = when { anniversary -> colors.secondary; index == 0 -> colors.primary; else -> colors.tertiary }
            val rule = colors.outlineVariant
            val tap = Modifier.clickable(onClickLabel = if (anniversary) "设置周年提醒" else "查看里程碑") {
                if (mark.number == null) annualReminder = true else number = mark.number
            }
            Row(Modifier.fillMaxWidth().then(tap).height(IntrinsicSize.Min).padding(horizontal = 14.dp),
                verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.width(34.dp).fillMaxHeight().drawBehind {
                    val x = size.width * .5f
                    drawLine(rule, Offset(x, if (index == 0) size.height * .5f else 0f),
                        Offset(x, if (index == marks.lastIndex) size.height * .5f else size.height), 1.5.dp.toPx())
                }, contentAlignment = Alignment.Center) {
                    Box(Modifier.size(29.dp).clip(CircleShape).background(colors.surface)
                        .background(ink.copy(alpha = .11f)), contentAlignment = Alignment.Center) {
                        Glyph(if (anniversary) R.drawable.ic_heart else R.drawable.ic_flag, 16.dp, ink)
                    }
                }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f).padding(vertical = 12.dp)) {
                    Text(mark.label, fontWeight = FontWeight.SemiBold, fontSize = 15.sp, lineHeight = 21.sp)
                    Caption("${mark.date.dotted()}  ${mark.date.weekday()}", Modifier.padding(top = 2.dp))
                }
                Text(distance(today, mark.date), fontSize = 14.sp, color = ink, fontWeight = FontWeight.Medium)
                Box(Modifier.width(19.dp), contentAlignment = Alignment.CenterEnd) {
                    Glyph(R.drawable.ic_chevron_right, 16.dp, colors.outline)
                }
            }
        }
    }
    Spacer(Modifier.height(15.dp))
    if (annualReminder) marks.firstOrNull { it.number == null }?.let { mark ->
        QuickReminder(day, annual = mark) { annualReminder = false }
    }
    if (number > 0) MilestoneSheet(day, number) { number = 0 }
}

@Composable private fun MilestoneSheet(day: Day, initial: Int, close: () -> Unit) {
    val nav = LocalNav.current
    val today = LocalToday.current
    val library = LocalLibrary.current
    val focus = LocalFocusManager.current
    var raw by rememberSaveable { mutableStateOf(initial.toString()) }
    val count = raw.toIntOrNull() ?: 0
    val date = day.dateForDays(count)
    val existing = remember(date, day, library) {
        date?.let { d -> library.days.firstOrNull {
            it.kind == Kind.COUNTDOWN && it.date == d && it.title == day.markTitle(d)
        } }
    }
    val presets = remember { listOf(100, 365, 520, 1000, 1314, 10000) }
    Sheet("自定义天数", close, footer = {
        Primary(when {
            existing != null -> "查看已有倒数"
            date != null && date < today -> "这一天已过去"
            else -> "为这一天添加倒数"
        }, Modifier.fillMaxWidth(), enabled = date != null && (date >= today || existing != null)) {
            close()
            if (existing != null) nav.detail(existing.id) else if (date != null) nav.milestone(day, date)
        }
    }) {
        Caption("从 ${day.date.longDate()} 起算，" + if (day.countsFromOne) "当天算第 1 天" else "次日满 1 天")
        Spacer(Modifier.height(15.dp))
        Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(17.dp)).background(colors.background)
            .padding(horizontal = 20.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(if (day.countsFromOne) "第" else "满", fontSize = 17.sp, fontWeight = FontWeight.Medium)
            BasicTextField(raw, { v ->
                if (v.length <= 5 && v.all { it in '0'..'9' }) raw = v
            }, Modifier.weight(1f).heightIn(min = 58.dp).semantics { contentDescription = "里程碑天数" },
                textStyle = TextStyle(fontFamily = digits, fontSize = artworkSp(36f), fontWeight = FontWeight.SemiBold,
                    color = colors.primary, textAlign = TextAlign.Center),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Done),
                keyboardActions = KeyboardActions(onDone = { focus.clearFocus() }), singleLine = true,
                cursorBrush = SolidColor(colors.primary),
                decorationBox = { field -> Box(contentAlignment = Alignment.Center) {
                    if (raw.isEmpty()) Text("输入天数", color = colors.outline, fontSize = 16.sp)
                    field()
                } })
            Text("天", fontSize = 17.sp, fontWeight = FontWeight.Medium)
        }
        BoxWithConstraints(Modifier.fillMaxWidth().padding(vertical = 12.dp)) {
            val columns = if (maxWidth.value / LocalDensity.current.fontScale >= 360f) 6 else 3
            Column(verticalArrangement = Arrangement.spacedBy(7.dp)) {
                presets.chunked(columns).forEach { row ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        row.forEach { n ->
                            val active = count == n
                            Box(Modifier.weight(1f).clip(RoundedCornerShape(13.dp))
                                .background(if (active) colors.primaryContainer else colors.surfaceVariant)
                                .selectable(active) { raw = n.toString(); focus.clearFocus() }
                                .heightIn(min = 46.dp), contentAlignment = Alignment.Center) {
                                Text(n.toString(), color = if (active) colors.onPrimaryContainer else colors.onSurfaceVariant,
                                    fontWeight = FontWeight.SemiBold, fontSize = 14.sp, maxLines = 1)
                            }
                        }
                    }
                }
            }
        }
        if (date != null) {
            Row(Modifier.fillMaxWidth().padding(horizontal = 4.dp, vertical = 9.dp),
                verticalAlignment = Alignment.CenterVertically) {
                StickerImage(if (day.kind == Kind.BIRTHDAY) Sticker.CAKE else Sticker.FLAG, 48.dp)
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text("${date.longDate()}  ${date.weekday()}", fontSize = 18.sp, fontWeight = FontWeight.Bold)
                    Caption("农历${LunarDates.of(date).text}   ·   ${distance(today, date)}", Modifier.padding(top = 5.dp))
                }
            }
        } else Caption(if (count == 0) "请输入大于 0 的天数" else "日期超出 2100 年，请减少天数。", color = colors.error)
    }
}
