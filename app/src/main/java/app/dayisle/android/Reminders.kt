package app.dayisle.android

import java.time.LocalDate
import java.time.ZonedDateTime

/** The occasion is kept separately from the delivery date, including across DST transitions. */
data class Notice(val at: ZonedDateTime, val target: LocalDate, val advance: Int)

fun noticeLabel(days: Int) = when (days) {
    -1 -> "不提醒"
    0 -> "当天"
    else -> "提前 $days 天"
}

private fun Day.nextNoticeFor(offset: Int, now: ZonedDateTime): Notice? {
    val days = offset.toLong()
    fun notice(d: LocalDate) = Notice(d.minusDays(days).atTime(time).atZone(now.zone), d, offset)
    val target = next(now.toLocalDate().plusDays(days)) ?: return null
    val first = notice(target)
    if (first.at.isAfter(now)) return first
    return next(target.plusDays(1))?.let(::notice)
}

// An event may repeat more often than its longest advance. If two alerts fall
// on the same instant, notify once for the nearest occasion.
fun Day.notices(now: ZonedDateTime): List<Notice> {
    if (archived || !hasReminder) return emptyList()
    return reminderOffsets.mapNotNull { nextNoticeFor(it, now) }
        .sortedWith(compareBy<Notice> { it.at }.thenBy { it.target })
        .distinctBy { it.at.toInstant() }
}

fun Day.nextNotice(now: ZonedDateTime): Notice? = notices(now).firstOrNull()

data class UpcomingNotice(val day: Day, val notice: Notice)
data class ReminderAgenda(val upcoming: List<UpcomingNotice>, val ended: List<Day>)

fun reminderAgenda(days: List<Day>, now: ZonedDateTime): ReminderAgenda {
    val ended = mutableListOf<Day>()
    val upcoming = days.filter { !it.archived && it.hasReminder }.mapNotNull { day ->
        val notice = day.nextNotice(now)
        if (notice == null) { ended.add(day); null } else UpcomingNotice(day, notice)
    }.sortedWith(compareBy<UpcomingNotice> { it.notice.at }.thenBy { it.notice.target }.thenBy { it.day.title })
    return ReminderAgenda(upcoming, ended.sortedByDescending { it.date })
}
