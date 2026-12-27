package app.dayisle.android

import java.time.LocalDate
import org.junit.Assert.*
import org.junit.Test

class QuickDateTest {
    private val today = LocalDate.of(2026, 12, 26)
    private fun parse(text: String, kind: Kind = Kind.COUNTDOWN) = QuickDate.suggest(text, today, kind)
    @Test fun recognizesDatesAtEitherEnd() {
        val result = QuickDate("去看海", LocalDate.of(2027, 1, 3))
        listOf("1月3日去看海", "2027年1月3号 去看海", "去看海 2027-01-03", "2027.1.3去看海", "2027/01/03 去看海").forEach {
            assertEquals(result, parse(it))
        }
    }
    @Test fun intentChangesMissingYear() {
        assertEquals(2027, parse("5月1日出发")?.date?.year)
        assertEquals(2026, parse("5月1日相识", Kind.ANNIVERSARY)?.date?.year)
        assertEquals(2028, parse("2月29日出发")?.date?.year)
        val birthday = parse("2月7日生日", Kind.BIRTHDAY)!!
        assertTrue(birthday.monthDayOnly)
        assertEquals("2月7日", birthday.date.shortDate())
        assertNull(parse("2月30日生日", Kind.BIRTHDAY))
        assertFalse(parse("1998年2月7日妈妈生日", Kind.BIRTHDAY)!!.monthDayOnly)
        assertEquals(1998, parse("1998年2月7日妈妈生日", Kind.BIRTHDAY)?.date?.year)
    }
    @Test fun relativeDatesFollowLocalWeeks() {
        assertEquals(today.plusDays(1), parse("明天露营")?.date)
        assertEquals(today.plusDays(7), parse("7天后期末考")?.date)
        assertEquals(LocalDate.of(2027, 1, 3), parse("下周日聚餐")?.date)
        assertEquals(LocalDate.of(2026, 12, 28), parse("下周一交卷")?.date)
    }
    @Test fun rejectsIncompleteOrAmbiguousNames() {
        listOf("2025-02-29 登机", "2月31日启程", "2027年1月3日", "今天", "参加2027年1月1日的运动会", "相遇第100天", "2102年12月3日 返回").forEach {
            assertNull(it, parse(it))
        }
    }
}
