package app.dayisle.android

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import androidx.core.graphics.createBitmap
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.io.File
import java.time.LocalDate
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class WidgetArtTest {
    private val ctx get() = InstrumentationRegistry.getInstrumentation().targetContext

    @Test fun everySizeAndToneRendersAndProvidersAreDeclared() {
        val today = LocalDate.of(2026, 6, 1)
        val sample = listOf(
            Day(title = "去海边", date = today.plusDays(12), sticker = Sticker.TRIP, pinned = true),
            Day(title = "妈妈的生日", date = today.plusDays(19), sticker = Sticker.CAKE),
            Day(title = "相遇纪念日", date = today.plusDays(28), sticker = Sticker.HEART)
        )
        val data = Library(sample, Preferences())
        val folder = File(ctx.cacheDir, "previews").apply { mkdirs() }
        val providers = android.appwidget.AppWidgetManager.getInstance(ctx).installedProviders.map { it.provider }
        for (style in WidgetStyle.entries) {
            assertTrue(style.component(ctx) in providers)
            for (tone in WidgetTone.entries) {
                val spec = WidgetSpec(style, tone)
                val items = spec.counts(data, today)
                assertEquals(if (style == WidgetStyle.AGENDA) 3 else 1, items.size)
                val bitmap = WidgetArt.draw(ctx, spec, items, preview = true)
                assertEquals(0, Color.alpha(bitmap.getPixel(0,0)))
                assertEquals(255, Color.alpha(bitmap.getPixel(bitmap.width / 2, bitmap.height / 2)))
                if (tone == WidgetTone.MILK) {
                    File(folder, style.name.lowercase() + ".png").outputStream().use {
                        assertTrue(bitmap.compress(Bitmap.CompressFormat.PNG, 100, it))
                    }
                }
                if (tone != WidgetTone.MILK && style != WidgetStyle.SCENE) {
                    File(folder, style.name.lowercase() + "-" + tone.name.lowercase() + ".png").outputStream().use {
                        assertTrue(bitmap.compress(Bitmap.CompressFormat.PNG, 100, it))
                    }
                }
                bitmap.recycle()
            }
        }
    }

    @Test fun launcherArtworkExportsWithoutAMask() {
        val bmp = createBitmap(512, 512)
        val canvas = Canvas(bmp)
        canvas.drawColor(ctx.getColor(R.color.sky))
        val gull = checkNotNull(ctx.getDrawable(R.drawable.launcher_gull))
        gull.setBounds(-18, -18, 530, 530)
        gull.draw(canvas)
        assertEquals(255, Color.alpha(bmp.getPixel(0, 0)))
        val folder = File(ctx.cacheDir, "previews").apply { mkdirs() }
        File(folder, "icon.png").outputStream().use {
            assertTrue(bmp.compress(Bitmap.CompressFormat.PNG, 100, it))
        }
        bmp.recycle()
    }

    @Test fun compactTallAndEmptyLaunchers() {
        val today = LocalDate.now()
        val test = Day(title = "很长的一行名称也应该在右边保留时间方向", date = LocalDate.of(1910, 1, 1))
        val counts = listOf(test.count(today))
        for (style in WidgetStyle.entries) {
            for ((w, h) in listOf(144 to 320, 240 to 48, 360 to 172, 620 to 620)) {
                val b = WidgetArt.draw(ctx, WidgetSpec(style), counts, w, h)
                assertTrue(b.width <= 1000 && b.height <= 1000)
                b.recycle()
            }
            WidgetArt.draw(ctx, WidgetSpec(style), emptyList()).recycle()
        }
    }
}
