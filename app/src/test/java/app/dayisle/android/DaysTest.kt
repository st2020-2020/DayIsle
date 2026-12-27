package app.dayisle.android

import org.junit.Assert.*
import org.junit.Test
import java.time.*
import java.util.UUID

class DaysTest {
    private fun date(s: String) = LocalDate.parse(s)
    private val today = date("2026-12-26")
    private val base = Day(title = "看海", date = today)
    private fun next(day: Day, from: String) = day.next(date(from))

    @Test fun calendarCountsAreSigned() {
        assertTrue(base.count(today).isToday)
        assertEquals(1, base.count(today.minusDays(1)).delta)
        assertEquals(-1, base.count(today.plusDays(1)).delta)
        assertEquals("还有 6 天", base.copy(date = date("2027-01-01")).count(today).spoken)
        assertEquals("已过 6 天", base.copy(date = date("2026-12-20")).count(today).spoken)
    }

    @Test fun oneOffAndStartBounds() {
        assertNull(base.next(today.plusDays(1)))
        assertEquals(today, base.next(today))
        Cycle.entries.forEach { assertEquals(today, base.copy(cycle = it).next(today.minusYears(10))) }
        assertEquals(today, base.copy(cycle = Cycle.WEEKLY).next(today))
    }

    @Test fun repeatStaysAnchoredAfterFebruary() {
        val day = base.copy(date = date("2020-01-31"), cycle = Cycle.MONTHLY)
        assertEquals(date("2020-02-29"), next(day, "2020-02-01"))
        assertEquals(date("2021-02-28"), next(day, "2021-02-27"))
        assertEquals(date("2021-03-31"), next(day, "2021-03-01"))
        assertEquals(date("2021-04-30"), next(day, "2021-04-01"))
        assertEquals(date("2022-01-31"), next(day, "2022-01-01"))
    }

    @Test fun leapBirthdayResolvesOnShortYearsAndAfter() {
        val b = base.copy(date = date("2000-02-29"), cycle = Cycle.YEARLY, kind = Kind.BIRTHDAY)
        assertEquals(date("2025-02-28"), next(b, "2025-02-28"))
        assertEquals(date("2028-02-29"), next(b, "2027-03-01"))
        assertEquals(date("2100-02-28"), next(b, "2100-01-01"))
    }

    @Test fun weeklyCalendarCanContainFiveEvents() {
        val list = base.copy(cycle = Cycle.WEEKLY).inMonth(YearMonth.of(2027, 1))
        assertEquals(listOf(2,9,16,23,30), list.map { it.dayOfMonth })
        assertTrue(base.copy(cycle = Cycle.WEEKLY).inMonth(YearMonth.of(2025, 1)).isEmpty())
    }

    @Test fun anniversaryDoesNotResetCountAtNewYear() {
        val d = base.copy(date = date("2024-12-26"), kind = Kind.ANNIVERSARY, cycle = Cycle.YEARLY)
        assertEquals("已过 730 天", d.count(today).spoken)
        assertEquals("第 731 天", d.copy(inclusive = true).count(today).spoken)
        assertEquals("第 1 天", d.copy(inclusive = true).count(d.date).spoken)
        assertEquals("还有 1 天", d.copy(inclusive = true).count(d.date.minusDays(1)).spoken)
        assertEquals(today, d.next(today))
    }

    @Test fun lunarNewYearAndMidAutumn() {
        val spring = firstDays().single { it.title == "春节" }
        assertEquals(date("2024-02-10"), next(spring, "2024-01-01"))
        assertEquals(date("2025-01-29"), next(spring, "2025-01-01"))
        assertEquals(date("2026-02-17"), next(spring, "2026-01-01"))
        assertEquals(date("2027-02-06"), next(spring, "2026-12-26"))
        assertEquals("正月初一", LunarDates.of(date("2027-02-06")).text)
        assertEquals(date("2026-09-25"), MoonDate(2026, 8, 15).at())
        assertEquals("八月十五", LunarDates.of(date("2026-09-25")).text)
    }

    @Test fun everySupportedDateRoundTripsThroughLunar() {
        var current = date("1901-01-01")
        val end = date("2100-12-31")
        while (current <= end) {
            val lunar = LunarDates.of(current)
            assertEquals(current, lunar.at())
            assertTrue(lunar.day in 1..30)
            current = current.plusDays(1)
        }
    }

    @Test fun lunarLeapFallsBackToSameNamedMonth() {
        val leap = MoonDate(2023, -2, 1).at()
        assertEquals("闰二月初一", LunarDates.of(leap).text)
        assertEquals(date("2023-03-22"), leap)
        val d = base.copy(date = leap, lunar = true, cycle = Cycle.YEARLY)
        assertEquals(MoonDate(2024, 2, 1).at(), next(d, "2024-01-01"))
    }

    @Test fun lunarLastDayIsClamped() {
        val m = LunarDates.year(2024).first { it.days == 29 && it.code > 0 }
        assertEquals(m.first.plusDays(28), MoonDate(2024, m.code, 30).at())
    }

    @Test fun notificationCrossesYearBoundaries() {
        val now = ZonedDateTime.parse("2026-12-20T10:00:00+08:00")
        val holiday = base.copy(date = date("2019-01-01"), advance = 7, cycle = Cycle.YEARLY)
        val alarm = ZonedDateTime.parse("2026-12-25T09:00:00+08:00")
        assertEquals(alarm, holiday.nextAlarm(now))
        assertEquals(alarm.plusYears(1), holiday.nextAlarm(alarm))
        assertNull(holiday.copy(archived = true).nextAlarm(now))
        assertNull(holiday.copy(advance = -1).nextAlarm(now))
        assertNull(holiday.copy(cycle = Cycle.ONCE).nextAlarm(now))
    }

    @Test fun notificationDoesNotUseFixed24Hours() {
        val zone = ZoneId.of("America/New_York")
        val now = date("2026-03-07").atStartOfDay(zone)
        val day = base.copy(date = date("2026-03-09"), advance = 1)
        val alarm = day.nextAlarm(now)!!
        assertEquals(Duration.ofHours(32), Duration.between(now, alarm))
        assertEquals(9, alarm.hour)
        assertEquals(3, day.copy(minute = 150).nextAlarm(now)!!.hour)
    }

    @Test fun tomorrowOffsetBeyondWeeklyCycleIsValid() {
        val n = today.atTime(11, 0).atZone(ZoneId.of("Asia/Shanghai"))
        val d = base.copy(cycle = Cycle.WEEKLY, advance = 30)
        assertEquals(today.plusDays(5), d.nextAlarm(n)!!.toLocalDate())
    }

    @Test fun customDaysAreFeaturedAndArchiveIsHidden() {
        val presets = firstDays()
        assertEquals("元旦", Library(presets, Preferences()).front(today)?.day?.title)
        assertEquals(base.id, Library(presets + base, Preferences()).front(today)?.day?.id)
        val pinned = base.copy(id = UUID.randomUUID().toString(), date = today.plusYears(1), pinned = true)
        val data = Library(presets + base + pinned, Preferences(holidays = false))
        assertEquals(2, data.visible.size)
        assertEquals(pinned.id, data.front(today)?.day?.id)
        assertEquals(base.id, Library(presets + base + pinned.copy(archived = true), Preferences()).front(today)?.day?.id)
    }

    @Test fun codecPreservesAllFields() {
        val days = firstDays() + base.copy(note = "一起旅行\n🌊", photo = UUID.randomUUID().toString(),
            pinned = true, sticker = Sticker.CLOVER, cover = Cover.WINTER, minute = 1439, advance = 14)
        assertEquals(days, Codec.restore(Codec.backup(days)))
        assertEquals(emptyList<Day>(), Codec.restore(Codec.backup(emptyList())))
    }

    @Test fun allBuiltInCoversSurviveBackupAndUseTheirStableNames() {
        val days = Cover.entries.map { base.copy(id = UUID.randomUUID().toString(), cover = it) }
        assertEquals(days, Codec.restore(Codec.backup(days)))
        assertTrue(setOf("SEA", "SPRING", "FIELD", "DUSK", "WINTER").all { name ->
            Cover.valueOf(name).group == CoverGroup.ISLE
        })
    }

    @Test fun widgetArtDoesNotMutateTheDayOrAnotherInstance() {
        val personal = base.copy(cover = Cover.SPRING, photo = UUID.randomUUID().toString())
        val library = Library(listOf(personal), Preferences())
        val linked = WidgetSpec(WidgetStyle.SCENE, dayId = personal.id)
        val independent = linked.copy(cover = Cover.PIXEL)
        val rendered = independent.counts(library, today).single().day
        assertEquals(personal.copy(cover = Cover.PIXEL, photo = null), rendered)
        assertEquals(personal, linked.counts(library, today).single().day)
        assertEquals(personal, library[personal.id])
    }

    @Test fun invalidOrMalformedBackupIsRejected() {
        listOf(base.copy(title = " "), base.copy(advance = 4), base.copy(minute = 1440),
            base.copy(photo = "../a"), base.copy(date = date("2101-02-01")),
            base.copy(kind = Kind.BIRTHDAY), base.copy(id = "unknown")).forEach {
            assertThrows(IllegalArgumentException::class.java) { Codec.restore(Codec.backup(listOf(it))) }
        }
        assertThrows(IllegalArgumentException::class.java) { Codec.restore(Codec.backup(listOf(base, base))) }
        assertThrows(IllegalArgumentException::class.java) { Codec.restore("""{"dayisle":3,"days":[]}""") }
    }
}
