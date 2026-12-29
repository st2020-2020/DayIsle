package app.dayisle.android

import dayisle.motion.AtlasScene
import dayisle.motion.Track
import org.junit.Assert.*
import org.junit.Test
import java.time.LocalDate
import kotlin.math.abs

class AtlasTest {
    @Test fun allNewPaintingsHaveOneUniqueSceneAndSearchTerms() {
        val fresh = galleryMatches(NEW_COVERS, "")
        assertEquals(100, fresh.size)
        assertEquals(125, gallery.size)
        assertEquals(15, gallery.map { it.group }.distinct().size)
        assertEquals(AtlasScene.values().toSet(), fresh.mapNotNull { it.scene }.toSet())
        assertEquals(gallery.size, gallery.distinctBy { it.label }.size)
        for (item in gallery) {
            assertTrue(item.keywords.isNotBlank())
            assertTrue(item in galleryMatches(ALL_COVERS, item.label))
            assertTrue(item in galleryMatches(item.group.label, ""))
            item.scene?.let { assertEquals(item.name, it.name) }
        }
        assertTrue(Cover.MAGPIES in galleryMatches(ALL_COVERS, "剪纸 喜鹊"))
        assertTrue(Cover.AURORA in galleryMatches(NEW_COVERS, "AuRoRa"))
        assertTrue(Cover.CAKE !in galleryMatches(NEW_COVERS, "生日"))
        assertTrue(Cover.CAKE in galleryMatches(ALL_COVERS, "生日"))
        assertTrue(galleryMatches(CoverGroup.WILD.label, "生日蜡烛").isEmpty())
        assertEquals(listOf(Cover.CANDLES), galleryMatches(ALL_COVERS, "  生日　 蜡烛 "))
        assertEquals(gallery, galleryMatches(ALL_COVERS, " "))
        assertTrue(galleryTabs.distinct().size == galleryTabs.size)
    }

    @Test fun textStaysInTheSpaceReservedByEachNewPainting() {
        val date = LocalDate.of(2026, 12, 27)
        for (cover in galleryMatches(NEW_COVERS, "")) {
            val item = Day(title = "一起看海".repeat(6), cover = cover, date = date).count(date)
            val edge = cover.captionRight + .01f
            if (cover == Cover.CRANE) assertEquals(158, cover.captionRight)
            else assertTrue(cover.name, cover.captionRight in 155..196)
            assertTrue(cover.name, (COVER_INSET + item.coverTitleWidth) * COVER_WIDTH <= edge)
            assertTrue(cover.name, COVER_INSET * COVER_WIDTH + item.numberSizeFor(0) * 4 <= edge)
            for (n in listOf(7, 28, 365, 8888, 40000, 73000)) {
                val rest = n.toString().length - 1
                val width = item.numberSizeFor(n) * (.61f + .665f * rest) - 1.8f * rest
                assertTrue("${cover.name} · $n", COVER_INSET * COVER_WIDTH + width + 5 + 19 <= edge)
            }
        }
    }

    @Test fun trackCurvesAreFiniteAndVisibleAtTheSameSamplesUsedToGenerateWidgets() {
        val designs = mutableSetOf<List<Int>>()
        for (scene in AtlasScene.values()) {
            val tracks = scene.tracks()
            assertTrue(scene.name, tracks.size in 2..16)
            val design = mutableListOf<Int>()
            for (layer in tracks) {
                assertTrue(scene.name, layer.path.isNotBlank() && layer.rgb in 0..0xffffff)
                assertTrue(layer.startMs >= 0 && layer.durationMs > 0)
                assertTrue(layer.startMs + layer.durationMs <= Track.SCENE_MS)
                var peak = 0.0
                design.add(layer.rgb)
                design.add(layer.startMs)
                for (key in 0..24) {
                    val t = key / 24.0
                    val x = layer.x.applyAsDouble(t)
                    val y = layer.y.applyAsDouble(t)
                    val alpha = layer.opacity.applyAsDouble(t) * Track.clearance(x, y)
                    assertTrue(scene.name, x.isFinite() && y.isFinite() && alpha.isFinite())
                    assertTrue(scene.name, layer.width.applyAsDouble(t).isFinite())
                    assertTrue(scene.name, layer.height.applyAsDouble(t).isFinite())
                    assertTrue(scene.name, layer.rotation.applyAsDouble(t).isFinite())
                    assertTrue(scene.name, alpha in -1e-6..1.000001)
                    if (key == 0 || key == 24) assertTrue(scene.name, abs(alpha) < 1e-6)
                    if (x in 140.0..350.0 && y in 0.0..224.0) peak = maxOf(peak, alpha)
                    design.add((x * 100).toInt())
                    design.add((y * 100).toInt())
                }
                assertTrue("${scene.name} has an invisible layer", peak > .001)
            }
            assertTrue("${scene.name} duplicates another animation", designs.add(design))
        }
    }
}
