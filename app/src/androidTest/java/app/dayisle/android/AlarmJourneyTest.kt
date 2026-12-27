package app.dayisle.android

import android.app.Notification
import android.app.NotificationManager
import android.os.SystemClock
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.filters.LargeTest
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.*
import org.junit.Assume.assumeTrue
import org.junit.Test
import org.junit.runner.RunWith
import java.time.ZonedDateTime

@RunWith(AndroidJUnit4::class)
class AlarmJourneyTest {
    @LargeTest
    @Test fun realLocalNotificationWhileAppIsNotInForeground() {
        val ctx = InstrumentationRegistry.getInstrumentation().targetContext
        assumeTrue("Enable notifications for the test build to run the delivery check", ctx.notificationsEnabled())
        val manager = ctx.getSystemService(NotificationManager::class.java)
        val target = ZonedDateTime.now().plusSeconds(70).withSecond(0).withNano(0)
        val item = Day(title = "自动测试 · 提醒", date = target.toLocalDate().plusDays(1),
            advance = 0, otherAdvances = setOf(1, 7), minute = target.hour * 60 + target.minute)
        val cutoff = SystemClock.elapsedRealtime() + 210000
        try {
            ctx.repository.save(item)
            Alerts.schedule(ctx)
            val alarm = ctx.getSharedPreferences("alerts", 0).getLong("next", 0)
            assertEquals(target.toInstant().toEpochMilli(), alarm)
            while (SystemClock.elapsedRealtime() < cutoff) {
                val result = manager.activeNotifications.find { it.tag == item.id }
                if (result != null) {
                    assertEquals("${item.title}还有 1 天", result.notification.extras.getString(Notification.EXTRA_TITLE))
                    assertTrue(result.postTime >= alarm)
                    assertNotNull(result.notification.contentIntent)
                    return
                }
                SystemClock.sleep(750)
            }
            fail("Alarm not received within 210s. Check test device idle and alarm policies.")
        } finally {
            manager.cancel(item.id, 1)
            ctx.repository.delete(item.id)
        }
    }
}
