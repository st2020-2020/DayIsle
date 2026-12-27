package app.dayisle.android

import org.json.JSONObject
import org.junit.Assert.*
import org.junit.Test
import java.time.LocalDate
import java.time.YearMonth
import java.time.ZonedDateTime

class ReleaseTest {
    private val today = LocalDate.of(2026, 12, 27)
    private val now = ZonedDateTime.parse("2026-12-27T08:00:00+08:00[Asia/Shanghai]")
    private val trip = Day(title = "去看鲸", date = today.plusDays(7))
    private val birthday = Day(title = "小满", date = birthdayReference(false, 2, 29),
        kind = Kind.BIRTHDAY, cycle = Cycle.YEARLY, monthDayOnly = true)
    private val anniversary = Day(title = "在一起", date = LocalDate.of(2023, 6, 26),
        kind = Kind.ANNIVERSARY, cycle = Cycle.YEARLY)

    @Test fun eachReminderMovesOnWithoutLosingTheRest() {
        val d = trip.withReminders(listOf(7, 0, 1, 7), 540).validate()
        assertEquals(listOf(0, 1, 7), d.reminderOffsets)
        assertEquals(listOf(today, today.plusDays(6), trip.date), d.notices(now).map { it.at.toLocalDate() })
        val first = d.nextNotice(now)!!
        assertEquals(7, first.advance)
        assertEquals(trip.date, first.target)
        val second = d.nextNotice(first.at)!!
        assertEquals(1, second.advance)
        val last = d.nextNotice(second.at)!!
        assertEquals(0, last.advance)
        assertNull(d.nextNotice(last.at))
        assertTrue(d.withReminders(emptySet(), 3).notices(now).isEmpty())
        assertTrue(d.copy(archived = true).notices(now).isEmpty())
    }

    @Test fun weeklyCollisionsUseOneNoticeForTheNearestOccasion() {
        val d = trip.copy(date = today, cycle = Cycle.WEEKLY).withReminders(setOf(0, 1, 7, 14), 540)
        val queue = d.notices(now)
        assertEquals(listOf(0, 1), queue.map { it.advance })
        assertEquals(today, queue.first().target)
        assertEquals(today.plusDays(7), queue.last().target)
        assertEquals(today.plusDays(6), d.nextNotice(queue.first().at)!!.at.toLocalDate())
        assertEquals(0, d.nextNotice(queue.last().at)!!.advance)
    }

    @Test fun agendaKeepsPendingAndFinishedSeparate() {
        val future = trip.withReminders(setOf(7, 0), 540)
        val past = Day(title = "昨天", date = today.minusDays(1), advance = 0)
        val soon = Day(title = "明天", date = today.plusDays(1), advance = 1, minute = 510)
        val agenda = reminderAgenda(listOf(future, past, soon, birthday, anniversary.copy(archived = true, advance = 7)), now)
        assertEquals(listOf(soon, future), agenda.upcoming.map { it.day })
        assertEquals(listOf(past), agenda.ended)
        assertEquals(0, future.nextNotice(now.plusHours(1))!!.advance)
    }

    @Test fun sameWallTimeSurvivesTheSpringClockChange() {
        val from = ZonedDateTime.parse("2026-03-07T08:00:00-05:00[America/New_York]")
        val queue = trip.copy(date = from.toLocalDate().plusDays(1)).withReminders(listOf(0, 1), 540).notices(from)
        assertEquals(listOf(9, 9), queue.map { it.at.hour })
        assertEquals(23L, java.time.Duration.between(queue[0].at, queue[1].at).toHours())
    }

    @Test fun onlyMonthAndDayWorksBothBeforeAndAfterTheReferenceYear() {
        birthday.validate()
        assertEquals("2月29日", birthday.birthdayMonthDay)
        assertEquals(LocalDate.of(1996, 2, 29), birthday.next(LocalDate.of(1995, 3, 1)))
        assertEquals(LocalDate.of(2027, 2, 28), birthday.count(today).target)
        assertEquals(listOf(LocalDate.of(2028, 2, 29)), birthday.inMonth(YearMonth.of(2028, 2)))
        assertTrue(birthday.timeMarks(today).isEmpty())
        assertNull(birthday.dateForDays(100))
        assertEquals(LocalDate.of(2027, 2, 21), birthday.withReminders(setOf(0, 7), 540).nextAlarm(now)!!.toLocalDate())
    }

    @Test fun allRegularLunarMonthsCanBeRecordedWithoutAYear() {
        for (m in 1..12) {
            val d = birthday.copy(lunar = true, date = birthdayReference(true, m, 30)).validate()
            val moon = LunarDates.of(d.date)
            assertEquals(m, moon.month)
            assertEquals(30, moon.day)
            assertEquals(d.date, d.date.asBirthdayReference(true))
            val expected = LunarDates.year(2027).first { it.code == m }.at(30)
            assertEquals(expected, d.next(LunarDates.year(2027).first().first))
        }
    }

    @Test fun milestonesRespectTheStartDayAndTheSelectedCalendar() {
        assertEquals(1280, anniversary.elapsedOn(today))
        assertEquals(listOf(1314, null, 2000), anniversary.timeMarks(today).map { it.number })
        val target = today.plusDays(34)
        assertEquals(target, anniversary.dateForDays(1314))
        assertEquals("在一起 · 满 1314 天", anniversary.markTitle(target))
        val inclusive = anniversary.copy(inclusive = true)
        assertEquals(anniversary.date, inclusive.dateForDays(1))
        assertEquals(target.minusDays(1), inclusive.dateForDays(1314))
        assertEquals("在一起 · 第 1314 天", inclusive.markTitle(target.minusDays(1)))
        val lunar = anniversary.copy(lunar = true)
        assertEquals(lunar.next(today), lunar.timeMarks(today).single { it.number == null }.date)
        assertEquals(target, lunar.dateForDays(1314))
    }

    @Test fun milestonesIncludeTodayAndRejectDatesOutsideTheSupportedRange() {
        val at520 = anniversary.copy(date = today.minusDays(520))
        assertEquals(today, at520.timeMarks(today).first().date)
        assertNull(anniversary.dateForDays(0))
        assertNull(anniversary.dateForDays(Int.MAX_VALUE))
        assertNull(anniversary.copy(date = LocalDate.of(2100, 12, 31)).dateForDays(1))
        val title = "🌷".repeat(TITLE_LENGTH / 2)
        val mark = anniversary.copy(title = title).markTitle(today)
        assertTrue(mark.length <= TITLE_LENGTH)
        assertEquals(mark, mark.toByteArray().toString(Charsets.UTF_8))
    }

    @Test fun allSortModesKeepTheSameFrontAndIndependentWidgetChoice() {
        val first = birthday.copy(pinned = true)
        val second = anniversary.copy(pinned = true, coverOrder = 1, cover = Cover.MAIL)
        val days = listOf(second, first, trip)
        for (order in Ordering.entries) {
            val lib = Library(days, Preferences(order = order))
            val cards = homeCovers(visibleCounts(days, today, order, true))
            assertEquals(listOf(first, second), cards.map { it.day })
            assertEquals(first, lib.front(today)!!.day)
            assertEquals(first, WidgetSpec(WidgetStyle.SCENE).counts(lib, today).single().day)
            val individual = WidgetSpec(WidgetStyle.SCENE, dayId = second.id, cover = Cover.WHALE)
            assertEquals(second.copy(cover = Cover.WHALE), individual.counts(lib, today).single().day)
        }
        assertEquals(trip, homeCovers(visibleCounts(listOf(trip, birthday), today, Ordering.TITLE, true)).single().day)
    }

    @Test fun readsLegacyRecordsAndPreservesTheNewFieldsInANewBackup() {
        val legacy = trip.copy(advance = 1, pinned = true)
        val json = JSONObject(Codec.backup(listOf(legacy))).put("dayisle", 1)
        val record = json.getJSONArray("days").getJSONObject(0)
        listOf("otherAdvances", "monthDayOnly", "coverOrder").forEach(record::remove)
        assertEquals(legacy, Codec.restore(json.toString()).single())
        val list = listOf(legacy, birthday.copy(pinned = true, coverOrder = 1).withReminders(offsets.drop(1), 510))
        assertEquals(list, Codec.restore(Codec.backup(list)))
    }

    @Test fun eachUpcomingMilestoneGetsOneCalendarDate() {
        val first = anniversary.copy(date = LocalDate.of(2025, 6, 1))
        val results = first.timeMarks(LocalDate.of(2026, 5, 30))
        assertEquals("1 周年", results.first().label)
        assertEquals(results.size, results.map { it.date }.distinct().size)
        assertEquals(listOf(null, 400, 500), results.map { it.number })
    }

    @Test fun rejectsInconsistentRecords() {
        listOf(trip.copy(monthDayOnly = true), birthday.copy(date = today),
            trip.copy(coverOrder = -1), trip.copy(advance = -1, otherAdvances = setOf(1)),
            trip.copy(advance = 7, otherAdvances = setOf(7)), trip.copy(advance = 0, otherAdvances = setOf(8)))
            .forEach { d -> assertThrows(IllegalArgumentException::class.java) { Codec.restore(Codec.backup(listOf(d))) } }
    }

    @Test fun thirtyDaysRetentionIsMeasuredFromDeletion() {
        val removed = RemovedDay(trip, 3000)
        assertEquals(30, removed.remaining(3000))
        assertEquals(29, removed.remaining(3000 + 86_400_000))
        assertEquals(1, removed.remaining(removed.expiresAt - 1))
        assertEquals(0, removed.remaining(removed.expiresAt))
        assertEquals(0, removed.remaining(removed.expiresAt + 1))
    }
}
