package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.LocalDate
import java.time.ZonedDateTime

fun Navigator.togglePin(day: Day) {
    update({ store.save(day.copy(pinned = !day.pinned)) }) {
        message(if (day.pinned) "已取消固定" else "已固定到首页")
    }
}

@Composable fun Detail(day: Day) {
    val nav = LocalNav.current
    val today = LocalToday.current
    val count = day.count(today)
    val front = LocalLibrary.current.front(today)?.day?.id == day.id
    val canAlert = LocalNotifications.current
    val now = currentMinute()
    var menu by rememberSaveable { mutableStateOf("") }
    var unitMode by rememberSaveable(day.id) { mutableStateOf(TimeUnitMode.DAYS) }
    val close = { menu = "" }
    fun edit() = nav.push("edit/${day.id}")
    fun pin() = nav.togglePin(day)
    val style = LocalMotion.current
    var replay by remember { mutableIntStateOf(0) }
    val tone = androidx.compose.animation.animateColorAsState(
        (if (day.photo == null) day.cover else Cover.WINTER).reflection,
        androidx.compose.animation.core.tween(style.duration(390)), label = "详情映色")
    val date = count.target
    val lunar = LunarDates.of(date)
    val baseHint = when {
        day.archived -> "已归档 · 提醒已暂停"
        day.preset -> "内置节日"
        day.monthDayOnly -> "生日 · 只记月日"
        day.kind == Kind.BIRTHDAY && date.year > day.date.year -> {
            val n = if (day.lunar) lunar.year - LunarDates.of(day.date).year else date.year - day.date.year
            if (n > 0) "${n} 周岁生日" else "生日"
        }
        else -> day.kind.label
    }
    val hint = if (day.tag.isNotBlank()) "$baseHint · ${day.tag}" else baseHint
    val canCycleUnit = !count.isToday && count.number >= 7
    val cycleUnit: (() -> Unit)? = if (canCycleUnit) ({
        val next = TimeUnitMode.entries[(unitMode.ordinal + 1) % TimeUnitMode.entries.size]
        unitMode = next
    }) else null
    val celebration = remember(day, today) { day.todayCelebration(today) }
    val progress = remember(count, today) { count.progress(today) }
    val breakdown = remember(count, today) { count.breakdownSummary(today) }
    val nextNotice = remember(day, now) { if (day.hasReminder && !day.archived) day.nextNotice(now) else null }

    val heroBlock: @Composable () -> Unit = {
        CoverCard(count, Modifier.fillMaxWidth(), onClick = cycleUnit, linked = true, scene = true,
            replay = replay, onReplay = if (style.scenes && day.photo == null) ({ replay++ }) else null,
            unitMode = unitMode, today = today)
        if (canCycleUnit) {
            Caption("轻点封面切换单位 · 当前${unitMode.label}",
                Modifier.padding(top = 6.dp, start = 4.dp))
        }
        if (celebration != null) {
            Spacer(Modifier.height(12.dp))
            Row(Modifier.fillMaxWidth().clip(cardShape).background(colors.primaryContainer)
                .padding(start = 16.dp, end = 6.dp, top = 6.dp, bottom = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                Glyph(R.drawable.ic_sparkles, 20.dp, colors.onPrimaryContainer)
                Spacer(Modifier.width(10.dp))
                Text(celebration, Modifier.weight(1f), color = colors.onPrimaryContainer,
                    fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                TextButton({ nav.push("share/${day.id}") }, contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp)) {
                    Text("制作今日日签", fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }

    val actionsRow: @Composable (Dp) -> Unit = { horizontal ->
        Row(Modifier.fillMaxWidth().padding(horizontal = horizontal, vertical = 12.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            if (!day.archived) OutlinedButton(
                onClick = { nav.push("widgets/${day.id}") }, modifier = Modifier.weight(1f).heightIn(min = 52.dp),
                shape = RoundedCornerShape(18.dp), contentPadding = PaddingValues(8.dp)
            ) {
                Glyph(R.drawable.ic_panels_top_left, 18.dp, colors.primary)
                Spacer(Modifier.width(6.dp))
                Text("添加到桌面", fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
            }
            Primary("分享日子", Modifier.weight(1f), icon = R.drawable.ic_share_2) { nav.push("share/${day.id}") }
        }
    }

    val detailsBody: @Composable ColumnScope.() -> Unit = {
        if (day.kind == Kind.ANNIVERSARY && !day.archived && day.date <= today) MilestonePanel(day)
        else Spacer(Modifier.height(16.dp))
        if (progress != null) {
            Group(contentPadding = PaddingValues(16.dp)) {
                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                    Text("阶段进度", Modifier.weight(1f), fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                    Text("${progress.percent}%", fontFamily = digits, color = colors.primary,
                        fontWeight = FontWeight.SemiBold, fontSize = 18.sp)
                }
                Spacer(Modifier.height(10.dp))
                Box(Modifier.fillMaxWidth().height(8.dp).clip(CircleShape).background(colors.primaryContainer)) {
                    Box(Modifier.fillMaxWidth(progress.fraction).fillMaxHeight().clip(CircleShape).background(colors.primary))
                }
                Spacer(Modifier.height(8.dp))
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    Caption(day.startDate?.shortDate().orEmpty(), Modifier.weight(1f), maxLines = 1)
                    Caption("第 ${progress.elapsed} / ${progress.total} 天", maxLines = 1)
                    Caption(date.shortDate(), Modifier.weight(1f), color = colors.onSurfaceVariant,
                        textAlign = TextAlign.End, maxLines = 1)
                }
            }
            Spacer(Modifier.height(14.dp))
        }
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
            if (breakdown != null) {
                Rule()
                ActionRow(R.drawable.ic_calculator, "时间换算", breakdown)
            }
            if (!day.preset && !day.monthDayOnly && day.date != date) {
                Rule()
                ActionRow(R.drawable.ic_calendar_check, if (day.kind == Kind.BIRTHDAY) "出生日期" else "起始日期",
                    if (day.lunar) "农历 ${LunarDates.of(day.date).let { "${it.year}年${it.text}" }}" else day.date.longDate())
            }
            Rule()
            ActionRow(R.drawable.ic_repeat_2, "重复", if (day.monthDayOnly) "每年" + day.birthdayMonthDay else day.repeatText)
            Rule()
            val reminderValue = when {
                day.archived && day.hasReminder -> "已暂停"
                day.hasReminder && nextNotice == null -> "时间已过"
                nextNotice != null -> "${day.reminderText} · 下次 ${nextNotice.at.toLocalDate().shortDate()}"
                else -> day.reminderText
            }
            ActionRow(R.drawable.ic_bell, "提醒", reminderValue) { menu = "reminder" }
        }
        if (day.hasReminder && !day.archived && !canAlert) {
            Spacer(Modifier.height(12.dp))
            Group { ActionRow(R.drawable.ic_bell_off, "系统通知未开启", "去设置", tint = colors.secondary) { nav.notificationSettings() } }
        }
        if (day.kind == Kind.BIRTHDAY && !day.monthDayOnly && !day.archived) MilestonePanel(day)
        if (day.note.isNotBlank()) {
            BlockTitle("备注")
            Group {
                SelectionNote(day.note)
            }
        }
        if ((front || day.pinned) && !day.archived) Caption(when {
            day.pinned && front -> "首页首张封面"
            day.pinned -> "已加入首页封面"
            else -> "当前由首页自动展示"
        },
            Modifier.align(Alignment.CenterHorizontally).padding(top = 15.dp))
    }

    CoverLight(tone)
    Column(Modifier.fillMaxSize()) {
        Bar("日子详情", nav::pop) {
            TextButton(onClick = { edit() }, contentPadding = PaddingValues(horizontal = 8.dp), modifier = Modifier.widthIn(min = 48.dp)) {
                Text("编辑", fontWeight = FontWeight.SemiBold, fontSize = 15.sp, maxLines = 1)
            }
            GlyphButton(R.drawable.ic_ellipsis, "更多操作") { menu = "more" }
        }
        BoxWithConstraints(Modifier.weight(1f).fillMaxWidth()) {
            if (maxWidth >= 740.dp) {
                Row(Modifier.fillMaxSize().padding(horizontal = edge), horizontalArrangement = Arrangement.spacedBy(edge)) {
                    Column(Modifier.weight(1f).fillMaxHeight()) {
                        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(bottom = 8.dp), content = { heroBlock() })
                        actionsRow(0.dp)
                    }
                    Column(Modifier.weight(1f).fillMaxHeight().verticalScroll(rememberScrollState()).padding(bottom = 26.dp),
                        content = detailsBody)
                }
            } else {
                Column(Modifier.fillMaxSize()) {
                    Column(Modifier.verticalScroll(rememberScrollState()).weight(1f).padding(horizontal = edge).padding(bottom = 26.dp)) {
                        heroBlock()
                        detailsBody()
                    }
                    actionsRow(edge)
                }
            }
        }
    }
    when (menu) {
        "reminder" -> QuickReminder(day, close = close)
        "more" -> Sheet("更多操作", close) {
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
        "delete" -> Confirm("删除这个日子？", "「${day.title}」会移至「最近删除」，提醒将暂停。30 天内可恢复，之后会永久删除。", "删除", close, true) {
            close()
            nav.update({ nav.store.moveToTrash(day.id) }) { nav.pop(); nav.removedMessage(day.id) }
        }
    }
}

@Composable private fun SelectionNote(note: String) {
    androidx.compose.foundation.text.selection.SelectionContainer {
        Text(note, Modifier.padding(18.dp), fontSize = 15.sp, lineHeight = 24.sp)
    }
}
