package app.dayisle.android

import dayisle.motion.AtlasScene
import dayisle.motion.Track
import org.junit.Assert.*
import org.junit.Test
import java.time.LocalDate
import kotlin.math.abs

class AtlasTest {
    @Test fun allEditionsHaveDistinctNamesAndSearchTerms() {
        val fresh = galleryMatches(NEW_COVERS, "")
        assertEquals(200, fresh.size)
        assertEquals(425, gallery.size)
        assertEquals(45, gallery.map { it.group }.distinct().size)
        assertEquals(Cover.entries.toSet(), gallery.toSet())
        assertEquals(CoverEdition.ATLAS_3, fresh.map { it.group.edition }.distinct().single())
        assertEquals(20, fresh.map { it.group }.distinct().size)
        assertEquals(20, fresh.take(20).map { it.group }.distinct().size)
        val previous = galleryMatches(PREVIOUS_COVERS, "")
        assertEquals(100, previous.size)
        assertTrue(previous.all { it.group.edition == CoverEdition.ATLAS_2 })
        assertTrue(previous.none { it in fresh })
        assertEquals(25, gallery.count { it.group.edition == CoverEdition.ORIGINAL })
        val firstVolume = gallery.filter { it.group.edition == CoverEdition.ATLAS_1 }
        assertEquals(AtlasScene.values().map { it.name }.toSet(), firstVolume.map { it.name }.toSet())
        assertEquals(gallery.size, gallery.distinctBy { it.label }.size)
        for (item in gallery) {
            assertTrue(item.keywords.isNotBlank())
            assertTrue(item in galleryMatches(ALL_COVERS, item.label))
            assertTrue(item in galleryMatches(item.group.label, ""))
            assertEquals(item.group.edition != CoverEdition.ORIGINAL, item.hasCaptionBounds)
        }
        assertTrue(Cover.MAGPIES in galleryMatches(ALL_COVERS, "剪纸 喜鹊"))
        assertTrue(Cover.AURORA in galleryMatches(ALL_COVERS, "AuRoRa"))
        assertTrue(Cover.AURORA !in fresh)
        assertTrue(Cover.LIONDANCE in galleryMatches(PREVIOUS_COVERS, "醒狮 春节"))
        assertTrue(Cover.TINBOT in galleryMatches(PREVIOUS_COVERS, "造物 tInBoT"))
        assertTrue(Cover.TURTLE in galleryMatches(CoverGroup.LAGOON.label, "海龟"))
        assertTrue(Cover.CAKE !in galleryMatches(NEW_COVERS, "生日"))
        assertTrue(Cover.CAKE in galleryMatches(ALL_COVERS, "生日"))
        assertTrue(galleryMatches(CoverGroup.WILD.label, "生日蜡烛").isEmpty())
        assertEquals(setOf(Cover.CANDLES, Cover.WICKLING),
            galleryMatches(ALL_COVERS, "  生日　 蜡烛 ").toSet())
        assertEquals(listOf(Cover.WICKLING), galleryMatches(PREVIOUS_COVERS, "生日 蜡烛"))
        assertEquals(CoverGroup.entries.size, galleryTopics.size)
        assertEquals(gallery.take(CoverGroup.entries.size), galleryTopics.map { it.first() })
        assertEquals(gallery.toSet(), galleryTopics.flatten().toSet())
        assertEquals(gallery, galleryMatches(ALL_COVERS, " "))
        assertTrue(galleryTabs.distinct().size == galleryTabs.size)
        for (term in gallerySuggestions) {
            assertTrue(term, galleryMatches(ALL_COVERS, term).size >= 2)
        }
        assertTrue(Cover.LADYBUG in galleryMatches(ALL_COVERS, "羊毛毡 春天"))
        assertTrue(Cover.MOONFOX in galleryMatches(PREVIOUS_COVERS, "刺绣 狐狸"))
    }

    @Test fun newStylesPartitionAllNewCoversWithoutRenamingSavedOnes() {
        assertEquals(listOf("唯美", "水墨", "科幻", "星空", "跨界"), galleryStyles)
        val seen = mutableSetOf<Cover>()
        for (style in CoverStyle.entries) {
            val covers = galleryMatches(style.label, "")
            assertEquals(if (style == CoverStyle.FUSION) 20 else 45, covers.size)
            assertEquals(recentPaintings.filter { it.style == style }, covers)
            for (item in covers) {
                assertTrue(seen.add(item))
                assertTrue(item in galleryMatches(item.group.label, style.label))
                assertTrue(item in galleryMatches(NEW_COVERS, style.label + " " + item.label))
            }
        }
        assertEquals(recentPaintings.toSet(), seen)
        assertEquals(listOf(20, 10, 10, 5), topicSections.map { it.second.size })
        val indexed = topicSections.flatMap { it.second }.flatten()
        assertEquals(gallery.size, indexed.size)
        assertEquals(gallery.toSet(), indexed.toSet())
        assertEquals(CoverStyle.entries.take(4), recentPaintings.take(4).map { it.style })
        assertTrue(galleryTabs.all { galleryMatches(it, "").isNotEmpty() })
        assertTrue(Cover.entries.take(225).all { it.style == null })
        assertEquals(Cover.HELICOPTER, Cover.entries[224])
        assertEquals(listOf(Cover.STSCOPE), galleryMatches("星空", "观星 STSCOPE"))
        assertTrue(galleryMatches("水墨", "STSCOPE").isEmpty())
        assertTrue(Cover.STKINTSUGI in galleryMatches("跨界", "天仪 金缮"))
        assertTrue(Cover.STKINTSUGI !in galleryMatches("星空", "金缮"))
    }

    @Test fun titlesAndNumbersHaveSeparateMarginsAsTheSubjectMoves() {
        val today = LocalDate.of(2026, 12, 27)
        val match = Day(title = "击剑首战", date = today.plusDays(345), cover = Cover.FENCING)
        val foil = match.count(today)
        assertEquals("击剑首战", foil.heading)
        assertEquals("还有", foil.suffix)
        assertTrue(foil.coverTitleWidth < foil.coverNumberWidth)
        val keys = match.copy(title = "第一份工作", cover = Cover.TYPECASE).count(today)
        assertEquals("距离第一份工作", keys.heading)
        assertTrue(keys.coverTitleWidth > keys.coverNumberWidth)
        assertEquals(keys.coverNumberSize, foil.coverNumberSize, .001f)
    }

    @Test fun textStaysInTheSpaceReservedByEachNewPainting() {
        val date = LocalDate.of(2026, 12, 27)
        for (cover in gallery.filter { it.hasCaptionBounds }) {
            val item = Day(title = "一起看海".repeat(6), cover = cover, date = date).count(date)
            val edge = cover.captionRight + .01f
            if (cover == Cover.CRANE) assertEquals(158, cover.captionRight)
            else assertTrue(cover.name, cover.captionRight in 155..196)
            assertTrue(cover.name, cover.titleRight in 132..196)
            assertTrue(cover.name, (COVER_INSET + item.coverTitleWidth) * COVER_WIDTH <= cover.titleRight + .01f)
            assertTrue(cover.name, (COVER_INSET + item.coverNumberWidth) * COVER_WIDTH <= edge)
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
