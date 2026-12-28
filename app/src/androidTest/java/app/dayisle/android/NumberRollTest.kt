package app.dayisle.android

import android.graphics.Bitmap
import android.graphics.Color
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.unit.dp
import androidx.core.graphics.get
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import kotlinx.coroutines.runBlocking
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.time.LocalDate

@RunWith(AndroidJUnit4::class)
class NumberRollTest {
    @get:Rule val ui = createComposeRule()
    private val day = Day(title = "下次旅行", date = LocalDate.of(2027, 3, 22), cover = Cover.SPRING)
    private val remaining = mutableIntStateOf(82)

    private fun frame() = ui.onNodeWithTag("readout").captureToImage().asAndroidBitmap()

    private fun show(style: MotionStyle) {
        val ctx = InstrumentationRegistry.getInstrumentation().targetContext
        runBlocking { ctx.artworkCache.load(day) }
        ui.setContent {
            IsleTheme(Appearance.LIGHT, style) {
                val result = day.count(day.date.minusDays(remaining.intValue.toLong()))
                CoverCard(result, Modifier.width(300.dp).testTag("readout"), linked = true)
            }
        }
        ui.waitForIdle()
        ui.mainClock.autoAdvance = false
    }

    // Compare the plum text in the number row without depending on the platform's
    // particular antialiasing. The first figure ends at about 17% of the cover.
    private fun ink(b: Bitmap, start: Float, end: Float): Set<Int> = buildSet {
        for (y in b.height * 24 / 100 until b.height * 58 / 100) {
            for (x in (b.width * start).toInt() until (b.width * end).toInt()) {
                val color = b[x, y]
                if (Color.red(color) < 145 && Color.green(color) < 85 && Color.blue(color) < 120)
                    add(y * b.width + x)
            }
        }
    }

    @Test fun narrowerDigitLeavesTheLeadingDigitInPlaceAndTheUnitVisible() {
        show(MotionStyle.LIVE)
        val start = frame()
        val eight = ink(start, .06f, .17f)
        val unit = ink(start, .292f, .38f)
        assertTrue(eight.isNotEmpty() && unit.isNotEmpty())
        ui.runOnIdle { remaining.intValue = 81 }
        ui.mainClock.advanceTimeBy(48)
        val early = frame()
        assertTrue("天 clipped by the narrower target", ink(early, .288f, .38f).size > unit.size * .8)
        ui.mainClock.advanceTimeBy(96)
        val mid = frame()
        ui.mainClock.advanceTimeBy(500)
        val end = frame()
        for (image in listOf(early, mid, end)) {
            val stable = ink(image, .06f, .17f)
            assertTrue("the unchanged 8 moved", eight.intersect(stable).size > eight.size * .98)
        }
        assertFalse(mid.sameAs(start))
        assertFalse(mid.sameAs(end))
        assertFalse(start.sameAs(end))
    }

    @Test fun stillModeHasNoIntermediateOrResidualFrames() {
        show(MotionStyle.STILL)
        val start = frame()
        for (target in listOf(81, 100, 99, 1, 0, -1)) {
            ui.runOnIdle { remaining.intValue = target }
            ui.mainClock.advanceTimeByFrame()
            val changed = frame()
            assertFalse(changed.sameAs(start))
            ui.mainClock.advanceTimeBy(480)
            assertTrue(changed.sameAs(frame()))
        }
    }
}
