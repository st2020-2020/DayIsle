package app.dayisle.android

import android.graphics.Bitmap
import android.graphics.Canvas
import android.os.SystemClock
import android.provider.Settings
import android.view.View
import android.view.ViewGroup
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
import dayisle.motion.Track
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

    @Test fun replayMovesTheIllustrationThenReturnsToTheExactStill() = checkReplay(square = false)

    @Test fun illustratedSquareKeepsItsOwnCaptionDuringReplay() = checkReplay(square = true)

    private fun checkReplay(square: Boolean) {
        val ctx = InstrumentationRegistry.getInstrumentation().targetContext
        assumeTrue(ctx.allowWidgetMotion())
        assumeTrue(Settings.Global.getFloat(ctx.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) == 1f)
        // Narrow runs are useful on a physical launcher. Only the explicit
        // screenshot run writes frames to disk, even for the full catalogue.
        val gallery = InstrumentationRegistry.getArguments().getString("widgetGallery")?.lowercase()
        val covers = when (gallery) {
            "true", "all" -> Cover.entries
            "new" -> recentPaintings
            "third" -> thirdPaintings
            "chinese" -> galleryMatches(CHINESE_COVERS, "")
            "terms" -> galleryMatches(SEASONAL_COVERS, "")
            "previous" -> galleryMatches(PREVIOUS_COVERS, "")
            null, "false", "" -> if (square) {
                listOf(Cover.CANDLES, Cover.KOI, Cover.TINBOT, Cover.TURTLE,
                    Cover.MOSWORD, Cover.SFSNOWSENTINEL, Cover.STKINTSUGI, Cover.STSILKKITE,
                    Cover.VXROUNDABOUT, Cover.VAPHEASANT, Cover.VHHOTPOT, Cover.VTLIONKART)
            } else {
                listOf(Cover.SPRING, Cover.CRANE, Cover.KOI, Cover.LIONDANCE, Cover.LADYBUG,
                    Cover.WMSAILFISH, Cover.STPEGASUS, Cover.STACROBAT,
                    Cover.VXFISHLANTERN, Cover.VXCRABAPPLE, Cover.VHCATSTITCH, Cover.VTHARBORLION)
            }
            else -> {
                val styleFilter = CoverStyle.entries.firstOrNull { it.name.lowercase() == gallery }
                requireNotNull(styleFilter) { "Unknown widgetGallery option $gallery" }
                galleryMatches(styleFilter.label, "")
            }
        }
        assertTrue(covers.isNotEmpty())
        val today = LocalDate.of(2027, 3, 1)
        val style = if (square) WidgetStyle.MINI else WidgetStyle.SCENE
        val spec = WidgetSpec(style, scenic = square, motion = WidgetMotion.TAP)
        lateinit var frame: FrameLayout
        ui.setContent {
            Box(Modifier.fillMaxSize().background(Color(0xffedf2fa)), contentAlignment = Alignment.Center) {
                AndroidView(factory = { FrameLayout(it).also { host -> frame = host } },
                    modifier = Modifier.fillMaxWidth(if (square) .47f else .92f)
                        .aspectRatio(style.width.toFloat() / style.height).testTag("host"))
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
        val folder = File(ctx.cacheDir, if (square) "square-frames" else "widget-frames")
        for (cover in covers) {
            val day = Day(title = "约好去看海", date = today.plusDays(345), cover = cover)
            val views = DayWidget.render(ctx, spec, listOf(day.count(today)), style.width, style.height, 13257)
            ui.runOnIdle {
                frame.removeAllViews()
                frame.addView(views.apply(frame.context, frame))
            }
            val still = snapshot()
            val mask = ui.runOnIdle {
                val caption = frame.findViewById<View>(R.id.widgetBanner)
                val parent = caption.parent as ViewGroup
                assertTrue(parent.indexOfChild(caption) >
                    parent.indexOfChild(frame.findViewById(R.id.widgetMotion)))
                Bitmap.createBitmap(caption.width, caption.height, Bitmap.Config.ARGB_8888).also {
                    caption.draw(Canvas(it))
                }
            }
            replay()
            SystemClock.sleep(Track.SCENE_MS * 38L / 100)
            val live = snapshot()
            if (gallery == "true") {
                folder.mkdirs()
                for ((state, image) in listOf("still" to still, "live" to live)) {
                    File(folder, "${cover.name}-$state.png").outputStream().use {
                        assertTrue(image.compress(Bitmap.CompressFormat.PNG, 100, it))
                    }
                }
            }
            assertFalse(cover.name, still.sameAs(live))
            // A moving wing may enter whitespace between glyphs. Verify the
            // actual overprinted caption, including the translucent date.
            verifyCaption(cover, mask, still, live)
            mask.recycle()
            SystemClock.sleep(Track.SCENE_MS * 62L / 100 + 320)
            assertTrue(cover.name, still.sameAs(snapshot()))
            if (cover == Cover.SPRING) {
                replay()
                SystemClock.sleep(650)
                assertFalse(still.sameAs(snapshot()))
            }
        }
    }

    private fun verifyCaption(cover: Cover, mask: Bitmap, still: Bitmap, live: Bitmap) {
        var opaque = 0
        val w = minOf(mask.width, still.width, live.width)
        val h = minOf(mask.height, still.height, live.height)
        val row = IntArray(w)
        val first = IntArray(w)
        val second = IntArray(w)
        for (y in 1 until h - 1) {
            mask.getPixels(row, 0, w, 0, y, w, 1)
            still.getPixels(first, 0, w, 0, y, w, 1)
            live.getPixels(second, 0, w, 0, y, w, 1)
            for (x in 1 until w - 1) {
                val alpha = row[x] ushr 24
                if (alpha < 210) continue
                if (alpha == 255) opaque++
                if (first[x] == second[x]) continue
                for (shift in 0..16 step 8) {
                    val delta = ((first[x] ushr shift) and 255) - ((second[x] ushr shift) and 255)
                    if (kotlin.math.abs(delta) > 255 - alpha + 3)
                        fail("${cover.name} covered the caption at $x, $y")
                }
            }
        }
        assertTrue(cover.name, opaque > 80)
    }
}
