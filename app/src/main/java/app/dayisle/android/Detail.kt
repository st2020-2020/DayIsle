package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.LocalDate
import java.time.ZonedDateTime
import java.time.temporal.ChronoUnit.DAYS

fun Navigator.togglePin(day: Day) {
    update({ store.save(day.copy(pinned = !day.pinned)) }) {
        message(if (day.pinned) "已改为自动选择封面" else "已固定到首页")
    }
}

@Composable fun Detail(day: Day) {
    val nav = LocalNav.current
    val today = LocalToday.current
    val count = day.count(today)
    val front = LocalLibrary.current.front(today)?.day?.id == day.id
    val canAlert = LocalNotifications.current
    var menu by rememberSaveable { mutableStateOf("") }
    val close = { menu = "" }
    fun edit() = nav.push("edit/${day.id}")
    fun pin() = nav.togglePin(day)
    val date = count.target
    val lunar = LunarDates.of(date)
    val hint = when {
        day.archived -> "已归档 · 提醒已暂停"
        day.preset -> "内置节日"
        day.kind == Kind.BIRTHDAY && date.year > day.date.year -> {
            val n = if (day.lunar) lunar.year - LunarDates.of(day.date).year else date.year - day.date.year
            if (n > 0) "${n} 周岁生日" else "生日"
        }
        else -> day.kind.label
    }
    Column(Modifier.fillMaxSize()) {
        Bar("日子详情", nav::pop) {
            TextButton(onClick = { edit() }, contentPadding = PaddingValues(0.dp), modifier = Modifier.width(50.dp)) {
                Text("编辑", fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
            }
            GlyphButton(R.drawable.ic_ellipsis, "更多操作") { menu = "more" }
        }
        Column(Modifier.verticalScroll(rememberScrollState()).weight(1f).padding(horizontal = edge).padding(bottom = 26.dp)) {
            CoverCard(count, Modifier.fillMaxWidth())
            Spacer(Modifier.height(16.dp))
            Group {
                Row(Modifier.fillMaxWidth().padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                    StickerImage(day.sticker, 44.dp)
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(day.title, fontSize = 18.sp, fontWeight = FontWeight.Bold, lineHeight = 25.sp)
                        Caption(hint)
                    }
                    if (!day.archived) GlyphButton(if (day.pinned) R.drawable.ic_pin_off else R.drawable.ic_pin,
                        if (day.pinned) "取消固定" else "设为首页封面", tint = if (day.pinned) colors.primary else colors.onSurfaceVariant) { pin() }
                }
                Rule(16.dp)
                ActionRow(R.drawable.ic_calendar_days, if (day.kind == Kind.ANNIVERSARY) "起始日期" else "日期",
                    "${date.longDate()}  ${date.weekday()}")
                Rule()
                ActionRow(R.drawable.ic_moon, "农历", "${lunar.year}年${lunar.text}")
                if (!day.preset && day.date != date) {
                    Rule()
                    ActionRow(R.drawable.ic_calendar_check, if (day.kind == Kind.BIRTHDAY) "出生日期" else "起始日期",
                        if (day.lunar) "农历 ${LunarDates.of(day.date).let { "${it.year}年${it.text}" }}" else day.date.longDate())
                }
                Rule()
                ActionRow(R.drawable.ic_repeat_2, "重复", day.repeatText)
                Rule()
                val expired = day.hasReminder && !day.archived && day.nextAlarm(ZonedDateTime.now()) == null
                ActionRow(R.drawable.ic_bell, "提醒", when {
                    day.archived && day.hasReminder -> "已暂停"
                    expired -> "时间已过"
                    else -> day.reminderText
                }) { nav.push("edit/${day.id}/reminder") }
            }
            if (day.hasReminder && !day.archived && !canAlert) {
                Spacer(Modifier.height(12.dp))
                Group { ActionRow(R.drawable.ic_bell_off, "系统通知未开启", "去设置", tint = colors.secondary) { nav.notificationSettings() } }
            }
            if (day.kind == Kind.ANNIVERSARY && day.date <= today) {
                val anniversary = day.copy(cycle = Cycle.YEARLY).next(maxOf(day.date.plusDays(1), today))!!
                val years = if (day.lunar) LunarDates.of(anniversary).year - LunarDates.of(day.date).year else anniversary.year - day.date.year
                val left = DAYS.between(today, anniversary)
                val total = count.number.toLong()
                val step = if (total < 1000) 100 else 1000
                val next = (total / step + 1) * step
                val milestone = today.plusDays(next - total)
                BlockTitle("接下来的纪念日")
                Group {
                    ActionRow(R.drawable.ic_heart, "${years} 周年", if (left == 0L) "就是今天" else "${anniversary.dotted()} · 还有 ${left} 天")
                    Rule()
                    ActionRow(R.drawable.ic_flag, if (day.inclusive) "第 ${next} 天" else "满 ${next} 天",
                        "${milestone.dotted()} · 还有 ${next - total} 天")
                    if (milestone.year <= MAX_YEAR && !day.archived) {
                        Rule()
                        ActionRow(R.drawable.ic_circle_plus, "为这一天添加倒数", tint = colors.primary) {
                            nav.milestone(day, milestone)
                        }
                    }
                }
            }
            if (day.note.isNotBlank()) {
                BlockTitle("备注")
                Group {
                    SelectionNote(day.note)
                }
            }
            if (front && !day.archived) Caption(if (day.pinned) "已固定为首页封面" else "当前由首页自动展示",
                Modifier.align(Alignment.CenterHorizontally).padding(top = 15.dp))
        }
        Row(Modifier.fillMaxWidth().padding(horizontal = edge, vertical = 12.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            if (!day.archived) OutlinedButton(
                onClick = { nav.push("widgets/${day.id}") }, modifier = Modifier.weight(1f).heightIn(min = 52.dp),
                shape = androidx.compose.foundation.shape.RoundedCornerShape(18.dp), contentPadding = PaddingValues(8.dp)
            ) {
                Glyph(R.drawable.ic_panels_top_left, 18.dp, colors.primary)
                Spacer(Modifier.width(6.dp))
                Text("添加到桌面", fontSize = 15.sp)
            }
            Primary("分享日子", Modifier.weight(1f), icon = R.drawable.ic_share_2) { nav.push("share/${day.id}") }
        }
    }
    when (menu) {
        "more" -> Sheet("更多操作", close) {
            if (!day.archived) ActionRow(if (day.pinned) R.drawable.ic_pin_off else R.drawable.ic_pin,
                if (day.pinned) "取消固定" else "设为首页封面") { close(); pin() }
            ActionRow(if (day.archived) R.drawable.ic_archive_restore else R.drawable.ic_archive,
                if (day.archived) "移出归档" else "归档") {
                close()
                nav.update({ nav.store.save(day.copy(archived = !day.archived, pinned = false)) }) {
                    nav.pop()
                    nav.message(if (day.archived) "已移出归档" else "已归档，提醒已暂停")
                }
            }
            ActionRow(R.drawable.ic_trash_2, "删除日子", tint = colors.error) { menu = "delete" }
        }
        "delete" -> Confirm("删除这个日子？", "「${day.title}」和它的备注、提醒将被永久删除。", "删除", close, true) {
            close()
            nav.update({ nav.store.delete(day.id) }) { nav.pop(); nav.message("已删除") }
        }
    }
}

@Composable private fun SelectionNote(note: String) {
    androidx.compose.foundation.text.selection.SelectionContainer {
        Text(note, Modifier.padding(18.dp), fontSize = 15.sp, lineHeight = 24.sp)
    }
}
