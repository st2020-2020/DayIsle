package app.dayisle.android

import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.time.ZoneId
import java.time.ZonedDateTime
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicReference

@RunWith(AndroidJUnit4::class)
class DayClockJourneyTest {
    @Test fun delayedMidnightPublishesTheActualDayAndNotifiesWidgetsOnce() {
        val device = InstrumentationRegistry.getInstrumentation()
        val start = ZonedDateTime.of(2026, 12, 31, 23, 59, 59, 980_000_000, ZoneId.of("Asia/Shanghai"))
        val wall = AtomicReference(start)
        val refreshed = CountDownLatch(1)
        var updates = 0
        val clock = DayClock(wall::get) {
            updates++
            refreshed.countDown()
        }
        try {
            device.runOnMainSync {
                clock.sync()
                clock.sync()
                wall.set(start.plusHours(26))
            }
            assertTrue(refreshed.await(3, TimeUnit.SECONDS))
            device.runOnMainSync {
                assertEquals(start.toLocalDate().plusDays(2), clock.today.value)
                assertFalse(clock.sync())
                assertEquals(1, updates)
                wall.set(start.withZoneSameInstant(ZoneId.of("Pacific/Auckland")))
                assertTrue(clock.sync())
                assertEquals(start.toLocalDate().plusDays(1), clock.today.value)
                assertFalse(clock.sync())
            }
        } finally { device.runOnMainSync(clock::cancel) }
    }
}
