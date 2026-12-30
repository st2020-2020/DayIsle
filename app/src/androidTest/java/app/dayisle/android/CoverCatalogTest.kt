package app.dayisle.android

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import androidx.core.graphics.get
import androidx.compose.ui.graphics.toArgb
import androidx.core.graphics.ColorUtils
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.io.File
import java.time.LocalDate
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class CoverCatalogTest {
    private val ctx get() = InstrumentationRegistry.getInstrumentation().targetContext

    @Test fun everyCoverHasAReadableFullSizeAndThumbnailResource() {
        assertEquals(Cover.entries.toSet(), gallery.toSet())
        assertEquals(Cover.entries.size, gallery.size)
        assertEquals(CoverGroup.entries.size, gallery.take(CoverGroup.entries.size).distinctBy { it.group }.size)
        assertEquals(gallery.size, gallery.distinctBy { it.art }.size)
        assertEquals(gallery.size, gallery.distinctBy { it.thumb }.size)
        for (cover in gallery) {
            val art = BitmapFactory.decodeResource(ctx.resources, cover.art)
            val thumb = BitmapFactory.decodeResource(ctx.resources, cover.thumb)
            try {
                assertTrue(art.width >= 1280)
                assertEquals(1.5f, art.width.toFloat() / art.height, .01f)
                assertEquals(384, thumb.width)
                assertEquals(256, thumb.height)
                if (cover.hasCaptionBounds) {
                    assertEquals(1536, art.width)
                    assertEquals(1024, art.height)
                    // This paper colour extends the art behind text in compact layouts.
                    val paper = art[art.width / 5, art.height / 3]
                    assertTrue(cover.label, ColorUtils.calculateContrast(cover.ink.toArgb(), paper) >= 4.5)
                }
                // Sample inside the text columns, accounting for the softer date color.
                val contrast = buildList {
                    for (y in 12..68 step 2) {
                        val last = if (y < 58) 50 else 38
                        for (x in 7..last step 2) {
                            val pixel = art[art.width * x / 100, art.height * y / 100]
                            val ink = cover.ink.copy(alpha = if (y < 58) 1f else .88f).toArgb()
                            add(ColorUtils.calculateContrast(ink, pixel))
                        }
                    }
                }
                assertTrue(cover.label, contrast.count { it >= 4.5 } >= contrast.size * .97)
            } finally {
                art.recycle()
                thumb.recycle()
            }
        }
    }

    @Test fun vinylDayUnitStaysOffTheRecordInTheWideWidget() {
        val today = LocalDate.of(2026, 12, 27)
        for (days in listOf(345L, 8888L, -40000L)) {
            val count = Day(title = "经典唱片发行", date = today.plusDays(days), cover = Cover.VINYL).count(today)
            val layer = Banner.caption(ctx, count, Color.WHITE, 700)
            try {
                // Read only the number row. The date and title use independent widths.
                val row = IntArray(layer.width * 150)
                layer.getPixels(row, 0, layer.width, 0, 114, layer.width, 150)
                var right = -1
                for (index in row.indices) {
                    if (Color.alpha(row[index]) > 24) right = maxOf(right, index % layer.width)
                }
                assertTrue("$days days, rightmost x=$right", right in 180..356)
            } finally {
                layer.recycle()
            }
        }
    }

    @Test fun squareWidgetKeepsTheCountInsideEachPaintingsInsetCaptionArea() {
        for (cover in gallery.filter { it.hasCaptionBounds }) {
            for ((w, h) in listOf(160f to 166f, 132f to 174f, 220f to 148f, 105f to 90f, 148f to 148f)) {
                val art = WidgetArt.miniBounds(w, h)
                val right = WidgetArt.miniNumberRight(cover, w, art)
                assertTrue(cover.name, right <= w * .61f)
                assertTrue(cover.name, (right - art.left) * COVER_WIDTH / art.width() <= cover.captionRight + .01f)
                assertTrue(cover.name, right >= w * .47f)
                assertTrue(cover.name, art.top >= h * .18f)
                assertEquals(art.top, h - art.bottom, .001f)
                val wash = WidgetArt.miniWashStart(cover, right, art)
                val end = minOf(.74f, cover.captionRight / COVER_WIDTH + .14f)
                val lastGlyph = (right - art.left) / art.width()
                assertTrue(cover.name, wash in 0f..end && end <= 1f)
                // At most 1/8 of the moving background shows at the
                // extreme end of the unit. The digits sit on opaque paper.
                assertTrue(cover.name, lastGlyph - wash <= .1251f * (end - wash))
            }
        }
    }

    @Test fun newIllustrationsExtendThePaperToBothEdgesOfTheSquareWidget() {
        val today = LocalDate.of(2026, 12, 27)
        val spec = WidgetSpec(WidgetStyle.MINI, scenic = true)
        for (cover in listOf(Cover.CAMERA, Cover.CANDLES, Cover.MAGPIES, Cover.PORCH,
            Cover.TINBOT, Cover.LIONDANCE, Cover.TURTLE, Cover.SQUEEZEBOX,
            Cover.WMSAILFISH, Cover.MOSWORD, Cover.SFSNOWSENTINEL, Cover.STPEGASUS,
            Cover.STKINTSUGI, Cover.STMIDNIGHT, Cover.STSILKKITE, Cover.STACROBAT,
            Cover.VXROUNDABOUT, Cover.VAPHEASANT, Cover.VHHOTPOT, Cover.VTLIONKART, Cover.VXFISHLANTERN)) {
            for (days in listOf(0L, 12L, 345L, -40000L)) {
                val day = Day(title = "我们一起看过的海", date = today.plusDays(days), cover = cover)
                val frame = WidgetArt.draw(ctx, spec, listOf(day.count(today)))
                try {
                    val x = frame.width / 2
                    val paper = frame[x, frame.height / 32]
                    assertEquals(255, Color.alpha(paper))
                    assertEquals(paper, frame[x, frame.height * 31 / 32])
                    assertTrue(cover.label, ColorUtils.calculateContrast(cover.ink.toArgb(), paper) >= 4.5)
                    assertEquals(0, Color.alpha(frame[0, 0]))
                } finally { frame.recycle() }
            }
        }
    }

    @Test fun renderAllCoversWithRealDatesAndCounts() {
        val today = LocalDate.of(2026, 12, 27)
        // Render and verify the whole library on every run. Only save the
        // 625 PNGs when someone explicitly asks for a visual review.
        val export = InstrumentationRegistry.getArguments().getString("coverGallery") == "true"
        val directory = File(ctx.cacheDir, "previews/covers")
        if (export) directory.mkdirs()
        val examples = mapOf(
            Cover.SEA to ("去看海" to 12L), Cover.SPRING to ("小满的生日" to 345L),
            Cover.FIELD to ("回家" to 7L), Cover.DUSK to ("相遇" to -520L), Cover.WINTER to ("滑雪" to 18L),
            Cover.ALPINE to ("追日出" to 26L), Cover.TULIPS to ("妈妈的生日" to 28L),
            Cover.STREET to ("重逢" to 11L), Cover.COAST to ("海岛假期" to 56L), Cover.COSMOS to ("看月亮" to 5L),
            Cover.INK to ("去江南" to 19L), Cover.LANTERN to ("春节" to 41L),
            Cover.KOI to ("高考" to 162L), Cover.OSMANTHUS to ("团圆" to 263L), Cover.LOTUS to ("毕业" to 183L),
            Cover.CAKE to ("我的生日" to 33L), Cover.WHALE to ("去水族馆" to 7L), Cover.MAIL to ("在一起" to -1314L),
            Cover.WOOL to ("小猫到家" to -365L), Cover.ORBIT to ("流星雨" to 17L),
            Cover.PIXEL to ("见面" to 3L), Cover.CANYON to ("自驾游" to 21L), Cover.VINYL to ("经典唱片发行" to -40000L),
            Cover.CITRUS to ("暑假" to 188L), Cover.SPORT to ("决赛" to 16L),
            Cover.WMSAILFISH to ("去海边" to 16L), Cover.MOSWORD to ("舞台初演" to 0L),
            Cover.SFSNOWSENTINEL to ("第一次遇见你" to -1314L),
            Cover.VXFISHLANTERN to ("一起逛灯会" to 345L), Cover.VXROUNDABOUT to ("除夕" to 12L),
            Cover.VXCRABAPPLE to ("外婆生日" to 0L), Cover.VXGATE to ("考试" to 111L),
            Cover.VHHOTPOT to ("团聚" to 12345L), Cover.VAPHEASANT to ("去看花" to -1314L),
            Cover.VTLIONKART to ("百公里" to 2L),
            Cover.STPEGASUS to ("逐梦之旅" to 345L), Cover.STKINTSUGI to ("再见面的日子" to 728L),
        )
        for (cover in gallery) {
            val (title, delta) = examples[cover] ?: (cover.label to 345L)
            val day = Day(title = title, date = today.plusDays(delta), cover = cover,
                kind = if (delta < 0) Kind.ANNIVERSARY else Kind.COUNTDOWN)
            val spec = WidgetSpec(WidgetStyle.SCENE, dayId = day.id)
            val counts = spec.counts(Library(listOf(day), Preferences()), today)
            val b = WidgetArt.draw(ctx, spec, counts, 298, 186, preview = true)
            try {
                assertEquals(0, Color.alpha(b[0, 0]))
                assertEquals(255, Color.alpha(b[b.width / 2, b.height / 2]))
                if (export) File(directory, cover.name.lowercase() + ".png").outputStream().use {
                    assertTrue(b.compress(Bitmap.CompressFormat.PNG, 100, it))
                }
            } finally { b.recycle() }
        }
    }
}
