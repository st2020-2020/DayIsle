package app.dayisle.android

import java.time.LocalDate
import java.time.YearMonth
import kotlin.math.abs

// The stored date is only a carrier for month and day when the birth year is
// unknown. Pick the same reference for identical input and never show its year.
fun birthdayReference(lunar: Boolean, month: Int, day: Int): LocalDate {
    if (!lunar) return LocalDate.of(2000, month, day)
    require(month in 1..12 && day in 1..30)
    for (y in 2000..2030) {
        val m = LunarDates.year(y).first { it.code == month }
        if (m.days >= day) return m.at(day)
    }
    error("没有匹配的农历日期")
}

fun LocalDate.asBirthdayReference(lunar: Boolean): LocalDate = if (lunar) {
    val moon = LunarDates.of(this)
    birthdayReference(true, abs(moon.month), moon.day)
} else birthdayReference(false, monthValue, dayOfMonth)

fun LocalDate.inBirthdayYear(lunar: Boolean, year: Int): LocalDate {
    if (lunar) return LunarDates.of(this).at(year)
    val ym = YearMonth.of(year, monthValue)
    return ym.atDay(minOf(dayOfMonth, ym.lengthOfMonth()))
}

val Day.birthdayMonthDay get() = if (lunar) "农历" + LunarDates.of(date).text else date.shortDate()
