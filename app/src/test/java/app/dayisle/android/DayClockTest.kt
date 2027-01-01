package app.dayisle.android

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.time.Instant
import java.time.ZoneId
import java.time.ZonedDateTime

class DayClockTest {
    @Test fun midnightUsesTheLocalCalendarAcrossBothClockChanges() {
        fun hours(month: Int, day: Int): Long {
            val time = ZonedDateTime.of(2026, month, day, 0, 0, 0, 0, ZoneId.of("America/New_York"))
            return (time.nextDayMillis() - time.toInstant().toEpochMilli()) / 3_600_000
        }
        assertEquals(23L, hours(3, 8))
        assertEquals(25L, hours(11, 1))
        assertEquals(24L, hours(12, 31))
    }

    @Test fun nextDayCanSkipAMidnightOrAnEntireCalendarDate() {
        fun next(date: String, zone: String): String {
            val time = java.time.LocalDate.parse(date).atStartOfDay(ZoneId.of(zone))
            return Instant.ofEpochMilli(time.nextDayMillis()).atZone(time.zone).toLocalDateTime().toString()
        }
        assertEquals("2018-11-04T01:00", next("2018-11-03", "America/Sao_Paulo"))
        assertEquals("2011-12-31T00:00", next("2011-12-29", "Pacific/Apia"))
    }

    @Test fun midnightAlarmAddsPostMidnightBuffer() {
        val zone = ZoneId.of("Asia/Shanghai")
        val beforeMidnight = ZonedDateTime.of(2026, 12, 31, 23, 59, 58, 0, zone)
        val alarm = Instant.ofEpochMilli(beforeMidnight.nextMidnightAlarmMillis()).atZone(zone)
        assertEquals("2027-01-01T00:00:05", alarm.toLocalDateTime().toString())
    }

    @Test fun catchUpJobWindowTargetsNextMidnightWithoutPolling() {
        val zone = ZoneId.of("America/New_York")
        val springDst = ZonedDateTime.of(2026, 3, 8, 0, 0, 5, 0, zone)
        val (minLatency, deadline) = springDst.midnightCatchUpWindow()
        assertEquals(23L * 3_600_000L + MIDNIGHT_JOB_BUFFER_MS - 5_000L, minLatency)
        assertEquals(minLatency + MIDNIGHT_JOB_WINDOW_MS, deadline)
    }

    @Test fun widgetStalenessDetectsDateAndTimezoneChangesOnly() {
        val shanghai = ZonedDateTime.of(2027, 1, 1, 8, 30, 0, 0, ZoneId.of("Asia/Shanghai"))
        assertFalse(isWidgetDayStale("2027-01-01", "Asia/Shanghai", shanghai))
        assertTrue(isWidgetDayStale("2026-12-31", "Asia/Shanghai", shanghai))
        assertTrue(isWidgetDayStale("2027-01-01", "UTC", shanghai))
        assertTrue(isWidgetDayStale(null, "Asia/Shanghai", shanghai))
        assertTrue(isWidgetDayStale("2027-01-01", null, shanghai))
    }
}
