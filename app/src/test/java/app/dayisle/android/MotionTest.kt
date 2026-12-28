package app.dayisle.android

import org.junit.Assert.*
import org.junit.Test

class MotionTest {
    @Test fun accessibilityAndPowerSettingsHavePriorityWithoutChangingYourChoice() {
        for (style in MotionStyle.entries) {
            assertEquals(MotionStyle.STILL, style.effective(false, false))
            assertEquals(MotionStyle.STILL, style.effective(false, true))
            assertEquals(style, style.effective(true, false))
        }
        assertEquals(MotionStyle.GENTLE, MotionStyle.LIVE.effective(true, true))
        assertEquals(MotionStyle.STILL, MotionStyle.STILL.effective(true, true))
        assertEquals(MotionStyle.LIVE, Preferences().motion)
        assertFalse(MotionStyle.GENTLE.scenes)
        assertFalse(MotionStyle.STILL.moves)
        assertEquals(0, MotionStyle.STILL.duration(290))
        assertTrue(MotionStyle.GENTLE.duration(300) < MotionStyle.LIVE.duration(300))
    }

    @Test fun everyMovieProfileUsesOneMonotonicFiveSecondTimeline() {
        assertTrue(CardMovie.profiles.first().fps >= 60)
        for (profile in CardMovie.profiles) {
            assertEquals(3 * profile.height, 4 * profile.width)
            assertEquals(0L, profile.ptsNs(0))
            assertEquals(5_000_000_000L, profile.ptsNs(profile.frames))
            val period = 1_000_000_000L / profile.fps
            for (i in 1..profile.frames) {
                val delta = profile.ptsNs(i) - profile.ptsNs(i - 1)
                assertTrue(delta in period..period + 1)
            }
        }
    }
}
