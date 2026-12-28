package app.dayisle.android

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProviderInfo
import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
import android.os.Build
import android.os.Bundle
import android.util.SizeF
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.RemoteViews
import androidx.core.content.edit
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

    @Test fun launcherCanInflatePreviewsAndSkipTheInitialConfiguration() {
        assertEquals(WidgetStyle.entries.toList(), registeredStyles(ctx))
        val manager = AppWidgetManager.getInstance(ctx)
        WidgetStyle.entries.forEach { style ->
            val info = manager.installedProviders.first { it.provider == style.component(ctx) }
            assertTrue(info.widgetCategory and AppWidgetProviderInfo.WIDGET_CATEGORY_HOME_SCREEN != 0)
            assertNotNull(info.loadPreviewImage(ctx, 0))
            assertNotNull(RemoteViews(ctx.packageName, info.initialLayout).apply(ctx, FrameLayout(ctx)))
            if (Build.VERSION.SDK_INT >= 31) {
                val both = AppWidgetProviderInfo.WIDGET_FEATURE_CONFIGURATION_OPTIONAL or
                    AppWidgetProviderInfo.WIDGET_FEATURE_RECONFIGURABLE
                assertEquals(both, info.widgetFeatures and both)
                assertEquals(0, info.widgetFeatures and AppWidgetProviderInfo.WIDGET_FEATURE_HIDE_FROM_PICKER)
                val preview = RemoteViews(ctx.packageName, info.previewLayout).apply(ctx, FrameLayout(ctx))
                assertNotNull((preview as ImageView).drawable)
            }
        }
    }

    @Test fun placedCardsUseUniformScalingOnEveryGrid() {
        val today = LocalDate.now()
        val count = Day(title = "启程", date = today.plusDays(345)).count(today)
        for (style in WidgetStyle.entries) {
            val view = DayWidget.render(ctx, WidgetSpec(style), listOf(count), 245, 218, 76)
                .apply(ctx, FrameLayout(ctx))
            val banner = view.findViewById<ImageView>(R.id.widgetBanner)
            for ((w, h) in listOf(1040 to 650, 540 to 690, 1120 to 276, 810 to 450)) {
                view.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                    View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY))
                view.layout(0, 0, w, h)
                val m = FloatArray(9)
                banner.imageMatrix.getValues(m)
                assertEquals(m[Matrix.MSCALE_X], m[Matrix.MSCALE_Y], .0001f)
                assertTrue(banner.drawable.intrinsicWidth * m[Matrix.MSCALE_X] <= w + 1)
                assertTrue(banner.drawable.intrinsicHeight * m[Matrix.MSCALE_Y] <= h + 1)
            }
        }
    }

    @Test fun sizePrefersExactPairsAndFallsBackOnOlderLaunchers() {
        val bounds = Bundle().apply {
            putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 259)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 242)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, 451)
            putInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 143)
        }
        val style = WidgetStyle.SCENE
        assertEquals(259 to 242, DayWidget.widgetSize(bounds, false, style))
        assertEquals(451 to 143, DayWidget.widgetSize(bounds, true, style))
        assertEquals(style.width to style.height, DayWidget.widgetSize(Bundle(), false, style))
        if (Build.VERSION.SDK_INT >= 31) {
            bounds.putParcelableArrayList(AppWidgetManager.OPTION_APPWIDGET_SIZES,
                arrayListOf(SizeF(450f, 144f), SizeF(298f, 186f)))
            assertEquals(298 to 186, DayWidget.widgetSize(bounds, false, style))
            assertEquals(450 to 144, DayWidget.widgetSize(bounds, true, style))
        }
    }

    @Test fun manualSelectionIsScopedExpiresAndNeverChangesAnExistingCard() {
        val prefs = ctx.getSharedPreferences("handoff-test", Context.MODE_PRIVATE)
        val handoff = WidgetPlacement(prefs)
        val style = WidgetStyle.MINI
        val spec = WidgetSpec(style, WidgetTone.NIGHT, "birthday")
        try {
            prefs.edit { clear(); putString("tone-67", "SKY") }
            handoff.prepare(spec, intArrayOf(7, 8), now = 100)
            assertNull(handoff.claim(7, style, 120))
            assertNull(handoff.claim(67, style, 120))
            assertNull(handoff.claim(9, WidgetStyle.STRIP, 130))
            assertEquals(spec, handoff.claim(9, style, 500))
            assertNull(handoff.claim(10, style, 600))
            handoff.prepare(spec, intArrayOf(7, 9), now = 1000)
            assertNull(handoff.claim(11, style, 601001))
            assertEquals("SKY", prefs.getString("tone-67", null))
            val scenic = WidgetSpec(WidgetStyle.SCENE, cover = Cover.ALPINE, motion = WidgetMotion.TAP)
            handoff.prepare(scenic, intArrayOf(20), now = 0, automatic = true)
            assertNull(handoff.claim(21, scenic.style, 30_001))
            handoff.prepare(scenic, intArrayOf(20), now = 10)
            handoff.cancel(scenic.style, automaticOnly = true)
            assertEquals(scenic, handoff.claim(21, scenic.style, 100_000))
        } finally { prefs.edit { clear() } }
    }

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
                assertTrue(b.width <= 1440 && b.height <= 1440)
                b.recycle()
            }
            WidgetArt.draw(ctx, WidgetSpec(style), emptyList()).recycle()
        }
    }
}
