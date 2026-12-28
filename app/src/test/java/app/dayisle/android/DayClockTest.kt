package app.dayisle.android

import org.junit.Assert.assertEquals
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
}
