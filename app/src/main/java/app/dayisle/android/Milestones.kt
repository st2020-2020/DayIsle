package app.dayisle.android

import java.time.LocalDate
import java.time.temporal.ChronoUnit.DAYS

val memorableNumbers = listOf(100, 365, 520, 1000, 1314, 2000, 3000, 5200, 10000)
private val lastDay = LocalDate.of(MAX_YEAR, 12, 31)

val Day.countsFromOne get() = kind == Kind.ANNIVERSARY && inclusive

fun Day.elapsedOn(on: LocalDate) = DAYS.between(date, on).toInt() + if (countsFromOne) 1 else 0

fun Day.dateForDays(number: Int): LocalDate? {
    if (monthDayOnly || number <= 0) return null
    val shift = number.toLong() - if (countsFromOne) 1 else 0
    if (shift > DAYS.between(date, lastDay)) return null
    return date.plusDays(shift)
}

fun Day.markLabel(number: Int): String = when {
    kind == Kind.BIRTHDAY -> "出生满 $number 天"
    countsFromOne -> "第 $number 天"
    else -> "满 $number 天"
}

fun Day.markTitle(target: LocalDate): String {
    val ending = " · " + markLabel(elapsedOn(target))
    val name = title.take(TITLE_LENGTH - ending.length).trimEnd { it.isHighSurrogate() || it.isWhitespace() }
    return name + ending
}

data class TimeMark(val date: LocalDate, val label: String, val number: Int? = null)

/** Annual anniversaries follow the chosen calendar. A number of days always means real calendar days. */
fun Day.timeMarks(today: LocalDate): List<TimeMark> {
    if (monthDayOnly || date > today || kind == Kind.COUNTDOWN) return emptyList()
    val total = elapsedOn(today)
    val step = if (total < 1000) 100 else 1000
    val nearestRound = ((total.coerceAtLeast(1) + step - 1) / step) * step
    val numbers = (memorableNumbers + listOf(nearestRound, nearestRound + step, nearestRound + 2 * step))
        .filter { it >= total }.distinct().sorted()
    val days = numbers.mapNotNull { n -> dateForDays(n)?.let { TimeMark(it, markLabel(n), n) } }
    if (kind == Kind.BIRTHDAY) return days.take(2)
    val anniversary = copy(cycle = Cycle.YEARLY).next(maxOf(today, date.plusDays(1)))
    val yearly = if (anniversary == null || anniversary > lastDay) emptyList() else {
        val years = if (lunar) LunarDates.of(anniversary).year - LunarDates.of(date).year
                    else anniversary.year - date.year
        listOf(TimeMark(anniversary, "$years 周年"))
    }
    return (days.filterNot { it.date == anniversary }.take(2) + yearly).sortedBy { it.date }
}
