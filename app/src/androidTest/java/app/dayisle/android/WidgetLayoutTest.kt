package app.dayisle.android

import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.Rect
import android.os.Build
import android.widget.FrameLayout
import androidx.compose.foundation.layout.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.asAndroidBitmap
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.graphics.get
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.io.File
import java.time.LocalDate
import kotlin.math.roundToInt
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class WidgetLayoutTest {
    @get:Rule val ui = createComposeRule()

    @Test fun incorrectHostOptionsStillPreserveTheHomeNumber() {
        val ctx = InstrumentationRegistry.getInstrumentation().targetContext
        val day = Day(title = "小满的生日", date = LocalDate.of(2027, 12, 7), kind = Kind.BIRTHDAY,
            cycle = Cycle.YEARLY, cover = Cover.SPRING, sticker = Sticker.CAKE)
        val count = day.count(day.date.minusDays(345))
        assertEquals(345, count.number)
        val width = minOf(1040, ctx.resources.displayMetrics.widthPixels - 64)
        val height = (width / 1.6f).roundToInt()
        // The host reports a nearly square slot but measures a 1.6:1 landscape card.
        val views = DayWidget.render(ctx, WidgetSpec(WidgetStyle.SCENE), listOf(count), 254, 218, 404)
        ui.setContent {
            IsleTheme(Appearance.AUTO) {
                val w = with(LocalDensity.current) { width.toDp() }
                val h = with(LocalDensity.current) { height.toDp() }
                Column {
                    CoverCard(count, Modifier.width(w).testTag("cover"))
                    Spacer(Modifier.height(12.dp))
                    AndroidView(factory = { views.apply(it, FrameLayout(it)) },
                        modifier = Modifier.size(w, h).testTag("widget"))
                }
            }
        }
        val cover = ui.onNodeWithTag("cover").captureToImage().asAndroidBitmap()
        val widget = ui.onNodeWithTag("widget").captureToImage().asAndroidBitmap()
        assertEquals(width, widget.width)
        assertEquals(height, widget.height)
        val folder = File(ctx.cacheDir, "previews").apply { mkdirs() }
        for ((name, image) in listOf("cover" to cover, "widget" to widget)) {
            File(folder, "spring-$name.png").outputStream().use {
                assertTrue(image.compress(Bitmap.CompressFormat.PNG, 100, it))
            }
        }
        if (Build.VERSION.SDK_INT >= 31) {
            val home = digits(cover)
            val placed = digits(widget)
            assertEquals(home.width().toFloat() / home.height(), placed.width().toFloat() / placed.height(), .065f)
            assertEquals(home.width() / width.toFloat(), placed.width() / width.toFloat(), .02f)
            assertEquals(home.top / cover.height.toFloat(), placed.top / height.toFloat(), .025f)
        }
    }

    private fun digits(image: Bitmap): Rect {
        // Isolate the plum ink of the three numerals, away from the title, unit and date.
        val out = Rect()
        for (y in image.height * 25 / 100 until image.height * 58 / 100) {
            for (x in 0 until image.width * 42 / 100) {
                val pixel = image[x, y]
                if (Color.red(pixel) < 145 && Color.green(pixel) < 85 && Color.blue(pixel) < 120)
                    out.union(x, y, x + 1, y + 1)
            }
        }
        assertTrue(out.width() > image.width * .28f)
        assertTrue(out.height() > image.height * .19f)
        return out
    }
}
