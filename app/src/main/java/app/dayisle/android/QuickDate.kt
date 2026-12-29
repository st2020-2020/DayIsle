package app.dayisle.android

import java.time.DateTimeException
import java.time.LocalDate
import java.time.temporal.TemporalAdjusters

/** A local, opt-in shortcut. A suggestion never changes a date until explicitly tapped. */
data class QuickDate(val title: String, val date: LocalDate, val monthDayOnly: Boolean = false, val lunar: Boolean = false) {
    companion object {
        private val absolute = Regex("""(?:(\d{4})[年./-])?(\d{1,2})月(\d{1,2})[日号]""")
        private val numeric = Regex("""(\d{4})[./-](\d{1,2})[./-](\d{1,2})(?!\d)""")
        private val relation = Regex("""今天|明天|后天|下周[一二三四五六日天]|\d{1,4}天后""")
        private const val LUNAR_DAY = """(?:初[一二三四五六七八九十]|十[一二三四五六七八九]|廿[一二三四五六七八九]|二十|三十)"""
        private val lunarExplicit = Regex("""(?:(\d{4})年)?农历(闰?[正二三四五六七八九十冬腊]月$LUNAR_DAY)""")
        private val lunarClassic = Regex("""(?:(\d{4})年)?((?:正|冬|腊)月$LUNAR_DAY)""")
        private val lunarParts = Regex("""(闰?)([正二三四五六七八九十冬腊])月($LUNAR_DAY)""")
        private const val MONTHS = "正二三四五六七八九十冬腊"
        private const val NUMERALS = "一二三四五六七八九十"

        private fun parseLunarDay(text: String): Int? = when {
            text == "初十" -> 10
            text == "二十" -> 20
            text == "三十" -> 30
            text.startsWith("初") -> NUMERALS.indexOf(text.last()).takeIf { it in 0..8 }?.plus(1)
            text.startsWith("十") -> NUMERALS.indexOf(text.last()).takeIf { it in 0..8 }?.plus(11)
            text.startsWith("廿") -> NUMERALS.indexOf(text.last()).takeIf { it in 0..8 }?.plus(21)
            else -> null
        }

        private fun isBoundary(input: String, range: IntRange) =
            range.first == 0 || (range.last == input.lastIndex && range.first > 0 && input[range.first - 1].isWhitespace())

        private fun suggestLunar(input: String, today: LocalDate, kind: Kind): QuickDate? {
            val token = sequenceOf(lunarExplicit, lunarClassic).mapNotNull { it.find(input) }
                .firstOrNull { isBoundary(input, it.range) } ?: return null
            val title = input.removeRange(token.range).trim(' ', '，', ',', '：', ':', '·', '　')
            if (title.isEmpty()) return null
            val yearText = token.groupValues[1]
            val parts = lunarParts.matchEntire(token.groupValues[2]) ?: return null
            val leap = parts.groupValues[1].isNotEmpty()
            val monthIndex = MONTHS.indexOf(parts.groupValues[2]).takeIf { it >= 0 }?.plus(1) ?: return null
            val monthCode = if (leap) -monthIndex else monthIndex
            val day = parseLunarDay(parts.groupValues[3]) ?: return null
            if (yearText.isEmpty() && kind == Kind.BIRTHDAY && monthCode > 0) {
                return QuickDate(title, birthdayReference(true, monthCode, day), monthDayOnly = true, lunar = true)
            }
            val date = try {
                if (yearText.isNotEmpty()) {
                    val y = yearText.toInt()
                    if (y !in (MIN_YEAR - 1)..MAX_YEAR) return null
                    val month = LunarDates.year(y).firstOrNull { it.code == monthCode && day <= it.days } ?: return null
                    month.at(day)
                } else {
                    val step = if (kind == Kind.ANNIVERSARY) -1 else 1
                    val baseYear = LunarDates.of(today).year
                    (0..19).firstNotNullOfOrNull { n ->
                        val y = baseYear + step * n
                        if (y !in (MIN_YEAR - 1)..MAX_YEAR) return@firstNotNullOfOrNull null
                        LunarDates.year(y).firstOrNull { it.code == monthCode && day <= it.days }?.at(day)
                            ?.takeIf { if (step < 0) it <= today else it >= today }
                    } ?: return null
                }
            } catch (_: Exception) { return null }
            if (date.year !in MIN_YEAR..MAX_YEAR) return null
            return QuickDate(title, date, lunar = true)
        }

        fun suggest(text: String, today: LocalDate, kind: Kind): QuickDate? {
            val input = text.trim()
            if (input.isEmpty()) return null
            suggestLunar(input, today, kind)?.let { return it }
            val token = sequenceOf(absolute, numeric, relation).mapNotNull { it.find(input) }
                .firstOrNull { isBoundary(input, it.range) }
                ?: return null
            val title = input.removeRange(token.range).trim(' ', '，', ',', '：', ':', '·', '　')
            if (title.isEmpty()) return null
            val date = try {
                if (token.groupValues.size == 4) {
                    val (y, m, d) = token.destructured
                    val month = m.toInt()
                    val day = d.toInt()
                    if (y.isNotEmpty()) LocalDate.of(y.toInt(), month, day)
                    else {
                        if (kind == Kind.BIRTHDAY) return QuickDate(title, birthdayReference(false, month, day), true)
                        val step = if (kind == Kind.ANNIVERSARY) -1 else 1
                        (0..8).firstNotNullOfOrNull { n ->
                            try { LocalDate.of(today.year + step * n, month, day) }
                            catch (_: DateTimeException) { null }
                                ?.takeIf { if (step < 0) it <= today else it >= today }
                        } ?: return null
                    }
                } else {
                    if (kind != Kind.COUNTDOWN) return null
                    when (val value = token.value) {
                        "今天" -> today
                        "明天" -> today.plusDays(1)
                        "后天" -> today.plusDays(2)
                        else -> if (value.startsWith("下周")) {
                            val start = today.with(TemporalAdjusters.previousOrSame(java.time.DayOfWeek.MONDAY)).plusWeeks(1)
                            start.plusDays("一二三四五六日天".indexOf(value.last()).coerceAtMost(6).toLong())
                        } else today.plusDays(value.dropLast(2).toLong())
                    }
                }
            } catch (_: DateTimeException) { return null }
            if (date.year !in MIN_YEAR..MAX_YEAR) return null
            return QuickDate(title, date)
        }
    }
}
