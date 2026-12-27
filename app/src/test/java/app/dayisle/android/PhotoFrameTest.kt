package app.dayisle.android

import java.time.LocalDate
import java.util.UUID
import org.junit.Assert.*
import org.junit.Test

class PhotoFrameTest {
    @Test fun noMarginForAnyAspectRatio() {
        for ((w, h) in listOf(800 to 1280, 1024 to 622, 1500 to 190, 149 to 1300)) {
            for ((dw, dh) in listOf(340f to 76f, 1080f to 720f, 377f to 520f, 1099f to 212f)) {
                for (pos in listOf(0f, .4f, 1f)) for (zoom in listOf(1f, 1.25f, 3f)) {
                    val b = PhotoFrame(zoom, pos, 1f - pos).placement(w, h, dw, dh)
                    assertTrue(b.left <= 0 && b.top <= 0)
                    assertTrue(b.left + b.w >= dw - .02f)
                    assertTrue(b.top + b.h >= dh - .02f)
                    assertEquals(w.toFloat() / h, b.w / b.h, .001f)
                }
            }
        }
    }

    @Test fun zoomStaysUnderTheFingersAndPanStopsAtTheEdge() {
        val initial = PhotoFrame()
        val zoom = initial.transform(600, 600, 300f, 300f, 60f, 120f, 0f, 0f, 2f)
        val pos = zoom.placement(600, 600, 300f, 300f)
        assertEquals(60f, pos.left + pos.w * .2f, .001f)
        assertEquals(120f, pos.top + pos.h * .4f, .001f)
        val pan = zoom.transform(600, 600, 300f, 300f, 150f, 150f, 2500f, -2300f, 1f)
        val moved = pan.placement(600, 600, 300f, 300f)
        assertEquals(0f, moved.left, .01f)
        assertEquals(-300f, moved.top, .01f)
    }

    @Test fun cropRestoresAcrossBackups() {
        val d = Day(title = "海边", date = LocalDate.now(), photo = UUID.randomUUID().toString(),
            frame = PhotoFrame(1.56f, .42f, .61f))
        assertEquals(d, Codec.restore(Codec.backup(listOf(d))).single())
        val original = Codec.encode(d).apply { remove("zoom"); remove("focusX"); remove("focusY") }
        assertEquals(PhotoFrame(), Codec.decode(original).frame)
        original.put("zoom", 6.5)
        assertThrows(IllegalArgumentException::class.java) { Codec.decode(original) }
    }
}
