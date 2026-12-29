package app.dayisle.android

import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.media.MediaExtractor
import android.media.MediaFormat
import android.media.MediaMetadataRetriever
import android.provider.OpenableColumns
import androidx.core.graphics.createBitmap
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.filters.LargeTest
import androidx.test.platform.app.InstrumentationRegistry
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.runBlocking
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File
import java.time.LocalDate
import kotlin.math.abs

@RunWith(AndroidJUnit4::class)
class MotionArtTest {
    private val app get() = InstrumentationRegistry.getInstrumentation().targetContext
    private val date = LocalDate.of(2026, 12, 27)
    private val example = Day(title = "去看鲸", date = date.plusDays(12), cover = Cover.WHALE, sticker = Sticker.BOAT)

    @Test fun eachSceneComesToRestAndItsMotionIsRepeatable() = runBlocking {
        val frame = createBitmap(700, 448)
        val first = createBitmap(700, 448)
        val clear = createBitmap(700, 448)
        fun draw(bitmap: Bitmap, painter: ScenePainter, time: Float) {
            bitmap.eraseColor(Color.TRANSPARENT)
            val canvas = Canvas(bitmap)
            painter.draw(canvas, 700f, 448f, time)
            assertEquals(1, canvas.saveCount)
        }
        for (cover in Cover.entries) {
            val source = BitmapFactory.decodeResource(app.resources, cover.thumb)
            try {
                val painter = ScenePainter.create(app, cover, source)
                draw(frame, painter, 0f)
                assertTrue(frame.sameAs(clear))
                draw(first, painter, .34f)
                assertFalse(cover.name, first.sameAs(clear))
                draw(frame, painter, .67f)
                assertFalse(cover.name, frame.sameAs(first))
                draw(frame, painter, .34f)
                assertTrue(cover.name, frame.sameAs(first))
                draw(frame, painter, 1f)
                assertTrue(frame.sameAs(clear))
                assertFalse(source.isRecycled)
            } finally { source.recycle() }
        }
        first.recycle()
        frame.recycle()
        clear.recycle()
    }

    @Test fun craneMovesBothWingsWithoutLeavingASecondBirdOrMovingTheWaves() = runBlocking {
        val original = checkNotNull(app.artworkCache.load(example.copy(cover = Cover.CRANE)))
        val frame = createBitmap(original.width, original.height)
        val canvas = Canvas(frame)
        val painter = ScenePainter.create(app, Cover.CRANE, original)
        fun at(phase: Float) {
            canvas.drawBitmap(original, 0f, 0f, null)
            painter.draw(canvas, frame.width.toFloat(), frame.height.toFloat(), phase)
            assertEquals(1, canvas.saveCount)
            assertEquals(original.getPixel(379, 445), frame.getPixel(379, 445))
            assertEquals(original.getPixel(1090, 830), frame.getPixel(1090, 830))
        }
        fun white(x: Int, y: Int) = Color.red(frame.getPixel(x, y)) > 130
        try {
            at(0f)
            assertTrue(frame.sameAs(original))
            assertTrue(white(835, 543) && white(1374, 130))
            at(.18f)
            assertFalse(white(835, 543))
            assertTrue(white(822, 412))
            at(.308f)
            assertFalse(white(822, 412) || white(1374, 130))
            assertTrue(white(895, 623) && white(1410, 337))
            at(1f)
            assertTrue(frame.sameAs(original))
        } finally {
            frame.recycle()
        }
        assertFalse(original.isRecycled)
    }

    @Test fun movingPostcardExcludesNotesAndRendersLongNames() = runBlocking {
        val frame = createBitmap(540, 720)
        val other = createBitmap(540, 720)
        suspend fun render(target: Bitmap, d: Day, time: Float) {
            MotionCard.create(app, d.count(date), date).draw(Canvas(target), 540f, 720f, time)
        }
        render(frame, example, 0f)
        render(other, example, 1f)
        assertTrue("The thumbnail must be the complete final card", frame.sameAs(other))
        render(frame, example, .51f)
        render(other, example.copy(note = "这段备注不能分享"), .51f)
        assertTrue(frame.sameAs(other))
        render(other, example.copy(title = "纪念".repeat(TITLE_LENGTH / 2)), .51f)
        assertFalse(frame.sameAs(other))
        render(other, example.copy(date = date), .51f)
        assertFalse(frame.sameAs(other))
        frame.recycle()
        other.recycle()
    }

    @Test fun galleryTilesNeverReplaceFullSizeArtworkForSharing() = runBlocking {
        val day = example.copy(cover = Cover.CANDLES)
        val cache = app.artworkCache
        cache.clear()
        try {
            val tile = checkNotNull(cache.load(day, tile = true))
            assertEquals(768, tile.width)
            assertEquals(512, tile.height)
            assertNull(cache.peek(day))
            val original = checkNotNull(cache.load(day))
            assertEquals(1536, original.width)
            assertEquals(1024, original.height)
            assertNotSame(tile, original)
            assertSame(original, cache.peek(day))
            assertSame(tile, cache.peek(day, tile = true))
        } finally {
            cache.clear()
        }
    }

    @Test fun scrollingThroughTheNewCollectionKeepsTheActiveCoverAndDeduplicatesThumbnails() = runBlocking {
        val cache = app.artworkCache
        val current = example.copy(cover = Cover.TINBOT)
        val paintings = galleryMatches(NEW_COVERS, "")
        cache.clear()
        try {
            val art = checkNotNull(cache.load(current))
            val requests = List(4) { async { checkNotNull(cache.thumbnail(current.cover)) } }.awaitAll()
            val thumbnail = requests.first()
            assertTrue(requests.all { it === thumbnail })
            assertNotSame(art, thumbnail)
            assertEquals(384, thumbnail.width)
            assertEquals(256, thumbnail.height)
            paintings.forEach { checkNotNull(cache.thumbnail(it)) }
            assertSame(art, cache.peek(current))
            assertNull(cache.peekThumbnail(current.cover))
            assertNotNull(cache.peekThumbnail(paintings.last()))
            assertFalse(thumbnail.isRecycled)
        } finally {
            cache.clear()
        }
        assertNull(cache.peekThumbnail(paintings.last()))
        assertNull(cache.peek(current))
    }

    @Test fun coverCacheUsesTheArtworkRatherThanTitleAndHandlesEviction() = runBlocking {
        val cache = app.artworkCache
        cache.clear()
        val art = checkNotNull(cache.load(example))
        assertTrue(art.width >= 1080)
        Postcard.render(app, example.count(date), date).recycle()
        assertFalse("A shared postcard must not recycle the visible cover", art.isRecycled)
        assertSame(art, cache.load(example.copy(title = "新标题")))
        cache.clear()
        assertNull(cache.peek(example))
        assertFalse(art.isRecycled)
    }

    @Test fun shareUsesTheSavedNameAndGrantsOnlyReadAccess() {
        val folder = File(app.cacheDir, "cards").apply { mkdirs() }
        val target = example.count(date).target
        for ((extension, mime) in mapOf("mp4" to "video/mp4", "png" to "image/png")) {
            val file = File.createTempFile("dayisle-", ".$extension", folder)
            try {
                file.writeText("fixture")
                val intent = app.cardShareIntent(file, target)
                val uri = checkNotNull(intent.clipData?.getItemAt(0)?.uri)
                assertEquals("content", uri.scheme)
                assertEquals(Intent.ACTION_SEND, intent.action)
                assertEquals(mime, intent.type)
                assertEquals(Intent.FLAG_GRANT_READ_URI_PERMISSION, intent.flags)
                val title = "日屿-2027-01-08.$extension"
                assertEquals(title, intent.getStringExtra(Intent.EXTRA_TITLE))
                app.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null).use {
                    assertTrue(checkNotNull(it).moveToFirst())
                    assertEquals(title, it.getString(0))
                }
                assertEquals("fixture", app.contentResolver.openInputStream(uri)?.bufferedReader()?.use { it.readText() })
            } finally { file.delete() }
        }
    }

    @LargeTest
    @Test fun movieHasVideoOnlyWithAnEvenTimelineAndTheSameColorsAsItsPreview() = runBlocking {
        val file = File.createTempFile("dayisle-film-test", ".mp4", app.cacheDir)
        try {
            var progress = 0f
            CardMovie.write(app, example, date, file) { progress = it }
            assertEquals(1f, progress, .0001f)
            val extractor = MediaExtractor()
            try {
                extractor.setDataSource(file.path)
                assertEquals(1, extractor.trackCount)
                val format = extractor.getTrackFormat(0)
                assertEquals("video/avc", format.getString(MediaFormat.KEY_MIME))
                val w = format.getInteger(MediaFormat.KEY_WIDTH)
                val h = format.getInteger(MediaFormat.KEY_HEIGHT)
                val expected = CardMovie.profiles.first { it.width == w && it.height == h &&
                    it.fps == format.getInteger(MediaFormat.KEY_FRAME_RATE) }
                extractor.selectTrack(0)
                var n = 0
                while (extractor.sampleTime >= 0) {
                    assertTrue("timestamp $n", abs(extractor.sampleTime - expected.ptsNs(n) / 1000) <= 100)
                    n++
                    if (!extractor.advance()) break
                }
                assertEquals(expected.frames, n)
            } finally { extractor.release() }
            val check = MediaMetadataRetriever()
            try {
                check.setDataSource(file.path)
                val ms = check.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)!!.toLong()
                assertTrue(ms in 4960L..5040L)
                val sample = checkNotNull(check.getFrameAtTime(2_000_000, MediaMetadataRetriever.OPTION_CLOSEST))
                val reference = createBitmap(270, 360)
                MotionCard.create(app, example.count(date), date).draw(Canvas(reference), 270f, 360f, .4f)
                val mini = Bitmap.createScaledBitmap(sample, 270, 360, true)
                var error = 0L
                for (y in 0 until 360) for (x in 0 until 270) {
                    val a = reference.getPixel(x, y)
                    val b = mini.getPixel(x, y)
                    error += abs(Color.red(a) - Color.red(b)) + abs(Color.green(a) - Color.green(b)) +
                        abs(Color.blue(a) - Color.blue(b))
                }
                val mean = error.toDouble() / (270 * 360 * 3)
                assertTrue("Mean preview deviation $mean", mean < 13.0)
                mini.recycle()
                reference.recycle()
                sample.recycle()
            } finally { check.release() }
        } finally { file.delete() }
    }

    @Test fun cancellingAnEncodeRemovesTheIncompleteMovie() = runBlocking {
        val target = File.createTempFile("dayisle-cancel", ".mp4", app.cacheDir)
        try {
            CardMovie.write(app, example, date, target) {
                if (it > 0) throw CancellationException("Stop")
            }
            fail("Encoder ignored cancellation")
        } catch (_: CancellationException) {
            assertFalse(target.exists())
        } finally { target.delete() }
    }
}
