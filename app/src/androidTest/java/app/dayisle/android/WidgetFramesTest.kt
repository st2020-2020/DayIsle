package app.dayisle.android

import android.graphics.Bitmap
import android.os.SystemClock
import android.provider.Settings
import android.view.View
import android.widget.FrameLayout
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.viewinterop.AndroidView
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.io.File
import java.time.LocalDate
import org.junit.Assert.*
import org.junit.Assume.assumeTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

/** PixelCopy samples a real, attached RemoteViews hierarchy, including its RenderThread animation. */
@RunWith(AndroidJUnit4::class)
class WidgetFramesTest {
    @get:Rule val ui = createComposeRule()

    @Test fun replayMovesTheIllustrationThenReturnsToTheExactStill() {
        val ctx = InstrumentationRegistry.getInstrumentation().targetContext
        assumeTrue(ctx.allowWidgetMotion())
        assumeTrue(Settings.Global.getFloat(ctx.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) == 1f)
        val gallery = InstrumentationRegistry.getArguments().getString("widgetGallery") == "true"
        val covers = if (gallery) Cover.entries else listOf(Cover.SPRING)
        val today = LocalDate.of(2027, 3, 1)
        val spec = WidgetSpec(WidgetStyle.SCENE, motion = WidgetMotion.TAP)
        lateinit var frame: FrameLayout
        ui.setContent {
            Box(Modifier.fillMaxSize().background(Color(0xffedf2fa)), contentAlignment = Alignment.Center) {
                AndroidView(factory = { FrameLayout(it).also { host -> frame = host } },
                    modifier = Modifier.fillMaxWidth(.92f).aspectRatio(350f/224f).testTag("host"))
            }
        }
        fun snapshot() = ui.onNodeWithTag("host").captureToImage().asAndroidBitmap()
        fun replay() {
            ui.runOnIdle {
                val star = frame.findViewById<View>(R.id.widgetReplay)
                star.isPressed = true
                star.isPressed = false
            }
        }
        fun text(image: Bitmap, right: Int, top: Int, bottom: Int) = Bitmap.createBitmap(
            image, 0, top*image.height/224, right*image.width/350, (bottom-top)*image.height/224)
        val folder = File(ctx.cacheDir, "widget-frames")
        for (cover in covers) {
            val day = Day(title = "约好去看海", date = today.plusDays(345), cover = cover)
            val views = DayWidget.render(ctx, spec, listOf(day.count(today)), 350, 224, 13257)
            ui.runOnIdle {
                frame.removeAllViews()
                frame.addView(views.apply(frame.context, frame))
            }
            val still = snapshot()
            replay()
            SystemClock.sleep(1380)
            val live = snapshot()
            if (gallery) {
                folder.mkdirs()
                for ((state, image) in listOf("still" to still, "live" to live)) {
                    File(folder, "${cover.name}-$state.png").outputStream().use {
                        assertTrue(image.compress(Bitmap.CompressFormat.PNG, 100, it))
                    }
                }
            }
            assertFalse(cover.name, still.sameAs(live))
            // Reserve the widest possible title, five-digit number with unit, and date.
            for ((right, top, bottom) in listOf(Triple(213, 20, 48), Triple(196, 58, 125), Triple(143, 132, 154))) {
                assertTrue("${cover.name} / $top",
                    text(still, right, top, bottom).sameAs(text(live, right, top, bottom)))
            }
            SystemClock.sleep(2540)
            assertTrue(cover.name, still.sameAs(snapshot()))
            if (cover == Cover.SPRING) {
                replay()
                SystemClock.sleep(650)
                assertFalse(still.sameAs(snapshot()))
            }
        }
    }
}
