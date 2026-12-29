package app.dayisle.android

import android.Manifest
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import kotlinx.coroutines.delay
import java.time.LocalDate
import java.time.ZonedDateTime

@Composable internal fun currentMinute(): ZonedDateTime {
    var now by remember { mutableStateOf(ZonedDateTime.now()) }
    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) { now = ZonedDateTime.now() }
    LaunchedEffect(now) {
        delay((60_050L - now.second * 1000L - now.nano / 1_000_000L).coerceAtLeast(100))
        now = ZonedDateTime.now()
    }
    return now
}

/** Opened from the agenda, a day, or its next anniversary. */
@Composable internal fun QuickReminder(day: Day, annual: TimeMark? = null, close: () -> Unit) {
    val nav = LocalNav.current
    var pending by rememberSaveable { mutableStateOf<IntArray?>(null) }
    var time by rememberSaveable { mutableIntStateOf(day.minute) }
    fun finish(days: Set<Int>, minute: Int) {
        val hasRules = days.isNotEmpty()
        val allowed = nav.activity.notificationsEnabled()
        nav.update({
            nav.store.changeReminders(day.id, days, minute, annual != null)
        }) {
            nav.message(when {
                !hasRules -> "已关闭这个日子的提醒"
                day.archived -> "移出归档后恢复提醒"
                !allowed -> "提醒已保存，请在系统设置中允许通知"
                else -> "已设置 ${days.size} 次提醒"
            })
        }
        close()
    }
    val permission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) {
        pending?.let { selected -> finish(selected.toSet(), time) }
        pending = null
    }
    if (pending == null) ChooseReminder(day, { if (pending == null) close() }, annual) { selected, minute ->
        if (selected.isNotEmpty() && !day.archived && Build.VERSION.SDK_INT >= 33 && !nav.activity.notificationsEnabled()) {
            pending = selected.toIntArray()
            time = minute
            permission.launch(Manifest.permission.POST_NOTIFICATIONS)
        } else finish(selected, minute)
    }
}

private fun LocalDate.relativeLabel(now: LocalDate) = when (this) {
    now -> "今天"
    now.plusDays(1) -> "明天"
    now.plusDays(2) -> "后天"
    else -> if (year == now.year) shortDate() else longDate()
}

@Composable fun ReminderPage() {
    val nav = LocalNav.current
    val library = LocalLibrary.current
    val enabled = LocalNotifications.current
    val now = currentMinute()
    val today = now.toLocalDate()
    val agenda = remember(library, now) { reminderAgenda(library.visible, now) }
    val next = agenda.upcoming.firstOrNull()
    var editing by rememberSaveable { mutableStateOf<String?>(null) }
    var picking by rememberSaveable { mutableStateOf(false) }
    var showEnded by rememberSaveable { mutableStateOf(false) }
    val choose = { if (library.visible.isEmpty()) nav.add() else picking = true }
    Column(Modifier.fillMaxSize()) {
        Bar("提醒日程", nav::pop) { GlyphButton(R.drawable.ic_plus, "设置新提醒", action = choose) }
        LazyColumn(Modifier.fillMaxWidth().padding(horizontal = edge),
            contentPadding = PaddingValues(bottom = 30.dp)) {
            if (!enabled) item {
                Group { ActionRow(R.drawable.ic_bell_off, "系统通知未开启", "去设置", tint = colors.secondary) { nav.notificationSettings() } }
                Spacer(Modifier.height(13.dp))
            }
            if (next == null) item {
                EmptyView("还没有待发送的提醒", "可以提前一周准备礼物，到生日当天再提醒一次。", Sticker.GIFT,
                    if (library.visible.isEmpty()) "添加日子" else "选择日子", choose)
            } else {
                item {
                    NextReminderCard(next, today) { editing = next.day.id }
                    Row(Modifier.fillMaxWidth().padding(start = 4.dp, top = 22.dp, bottom = 11.dp),
                        verticalAlignment = Alignment.CenterVertically) {
                        Text("已设提醒", Modifier.weight(1f), fontSize = 18.sp, fontWeight = FontWeight.Bold)
                        Caption("${agenda.upcoming.size} 个日子")
                    }
                }
                items(agenda.upcoming, key = { it.day.id }) { item ->
                    ReminderRow(item, today) { editing = item.day.id }
                    Spacer(Modifier.height(10.dp))
                }
                item { Caption("按每个日子的下次提醒排序。点按可调整时间，系统省电可能使通知延后。",
                    Modifier.padding(horizontal = 4.dp, vertical = 5.dp)) }
            }
            if (agenda.ended.isNotEmpty()) {
                item {
                    Spacer(Modifier.height(12.dp))
                    Group { ActionRow(R.drawable.ic_bell_off, "已结束的提醒", "${agenda.ended.size} 个") { showEnded = !showEnded } }
                }
                if (showEnded) items(agenda.ended, key = { it.id }) { day ->
                    Spacer(Modifier.height(10.dp))
                    DayRow(day.count(today)) { editing = day.id }
                }
            }
        }
    }
    if (picking) PickDaySheet("为哪个日子设置提醒", library.visible, { picking = false }) { editing = it.id }
    library[editing]?.let { day -> QuickReminder(day) { editing = null } }
}

@Composable private fun NextReminderCard(item: UpcomingNotice, today: LocalDate, edit: () -> Unit) {
    val d = item.day
    val time = item.notice.at
    val date = time.toLocalDate()
    val label = date.relativeLabel(today).let { if (it.length > 9) date.dotted() else it }
    val ink = d.coverInk()
    val spoken = "下次提醒，${date.longDate()} ${time.toLocalTime()}，${d.title}"
    BoxWithConstraints(Modifier.fillMaxWidth().aspectRatio(COVER_ASPECT).clip(coverShape)
        .pressable("调整提醒", action = edit).clearAndSetSemantics {
            contentDescription = spoken
            onClick("调整提醒") { edit(); true }
        }) {
        val scale = (maxWidth.value / COVER_WIDTH).coerceAtMost(1.3f)
        val limit = if (d.photo == null && d.cover.hasCaptionBounds)
            minOf(d.cover.titleRight, d.cover.captionRight) - 24f else 172f
        PhotoOrArt(d, Modifier.fillMaxSize(), stretch = false)
        Column(Modifier.padding(start = (24 * scale).dp, top = (24 * scale).dp).width((limit * scale).dp)) {
            Text("下次提醒 · $label", color = ink, fontSize = artworkSp(15f * scale),
                lineHeight = artworkSp(23f * scale), fontWeight = FontWeight.SemiBold, maxLines = 1)
            Text(time.toLocalTime().toString(), color = ink, fontFamily = digits, letterSpacing = artworkSp(-2.2f * scale),
                fontSize = artworkSp(minOf(57f, limit / 2.88f) * scale), lineHeight = artworkSp(70f * scale),
                fontWeight = FontWeight.SemiBold, maxLines = 1)
            Text(d.title, color = ink, fontSize = artworkSp(17f * scale), fontWeight = FontWeight.Bold,
                lineHeight = artworkSp(24f * scale), maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text("${item.notice.target.shortDate()} · ${noticeLabel(item.notice.advance)}", color = ink.copy(alpha = .86f),
                fontSize = artworkSp(13f * scale), lineHeight = artworkSp(22f * scale), maxLines = 1)
        }
    }
}

@Composable private fun ReminderRow(item: UpcomingNotice, today: LocalDate, edit: () -> Unit) {
    val day = item.day
    val notice = item.notice
    val d = notice.at.toLocalDate()
    Row(Modifier.fillMaxWidth().clip(cardShape).background(colors.surface).pressable("调整提醒", action = edit)
        .heightIn(min = 86.dp).padding(horizontal = 15.dp, vertical = 13.dp),
        verticalAlignment = Alignment.CenterVertically) {
        StickerImage(day.sticker, 42.dp)
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(day.title, style = TextStyle(fontSize = 16.sp, fontWeight = FontWeight.SemiBold, lineHeight = 23.sp),
                maxLines = 1, overflow = TextOverflow.Ellipsis)
            val rules = if (day.otherAdvances.isEmpty()) noticeLabel(notice.advance) else "${day.reminderOffsets.size} 次提醒"
            Caption("${notice.target.shortDate()} · $rules", Modifier.padding(top = 4.dp))
        }
        Spacer(Modifier.width(5.dp))
        Column(horizontalAlignment = Alignment.End) {
            Text(notice.at.toLocalTime().toString(), color = colors.primary, fontFamily = digits,
                fontSize = artworkSp(23f), lineHeight = artworkSp(26f), fontWeight = FontWeight.SemiBold)
            Caption(d.relativeLabel(today))
        }
    }
}

@Composable internal fun PickDaySheet(title: String, days: List<Day>, dismiss: () -> Unit, choose: (Day) -> Unit) {
    val today = LocalToday.current
    var term by rememberSaveable { mutableStateOf("") }
    val ordered = remember(days, today) { visibleCounts(days, today, Ordering.NEAREST, true) }
    val filtered = remember(ordered, term) { ordered.filter { it.day.title.contains(term.trim(), true) } }
    Sheet(title, dismiss) {
        if (days.size > 5) {
            BasicTextField(term, { term = it.take(60) }, singleLine = true,
                textStyle = TextStyle(fontSize = 16.sp, color = colors.onSurface),
                cursorBrush = SolidColor(colors.primary),
                modifier = Modifier.fillMaxWidth().semantics { contentDescription = "查找日子" }
                    .clip(RoundedCornerShape(15.dp)).background(colors.background).padding(horizontal = 13.dp),
                decorationBox = { field ->
                    Row(Modifier.heightIn(min = 49.dp), verticalAlignment = Alignment.CenterVertically) {
                        Glyph(R.drawable.ic_search, 18.dp, colors.onSurfaceVariant)
                        Spacer(Modifier.width(9.dp))
                        Box(Modifier.weight(1f)) {
                            if (term.isEmpty()) Text("查找日子", color = colors.onSurfaceVariant, fontSize = 15.sp)
                            field()
                        }
                        if (term.isNotEmpty()) GlyphButton(R.drawable.ic_x, "清空", size = 17.dp) { term = "" }
                    }
                })
        }
        if (filtered.isEmpty()) Caption("没有符合条件的日子", Modifier.padding(vertical = 18.dp))
        key(term) {
            LazyColumn(Modifier.heightIn(max = 400.dp)) {
                items(filtered, key = { it.day.id }) { item ->
                    DayRow(item) { dismiss(); choose(item.day) }
                }
            }
        }
    }
}
