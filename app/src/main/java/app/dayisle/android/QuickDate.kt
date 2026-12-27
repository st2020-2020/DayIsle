package app.dayisle.android

import java.time.DateTimeException
import java.time.LocalDate
import java.time.temporal.TemporalAdjusters

/** A local, opt-in shortcut. A suggestion never changes a date until explicitly tapped. */
data class QuickDate(val title: String, val date: LocalDate, val monthDayOnly: Boolean = false) {
    companion object {
        private val absolute = Regex("""(?:(\d{4})[年./-])?(\d{1,2})月(\d{1,2})[日号]""")
        private val numeric = Regex("""(\d{4})[./-](\d{1,2})[./-](\d{1,2})(?!\d)""")
        private val relation = Regex("""今天|明天|后天|下周[一二三四五六日天]|\d{1,4}天后""")

        fun suggest(text: String, today: LocalDate, kind: Kind): QuickDate? {
            val input = text.trim()
            if (input.isEmpty()) return null
            val token = sequenceOf(absolute, numeric, relation).mapNotNull { it.find(input) }
                .firstOrNull { it.range.first == 0 || it.range.last == input.lastIndex && it.range.first > 0 && input[it.range.first - 1].isWhitespace() }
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
