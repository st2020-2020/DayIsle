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
        assertEquals(625, gallery.size)
        assertEquals(65, gallery.map { it.group }.distinct().size)
        assertEquals(Cover.entries.toSet(), gallery.toSet())
        assertEquals(CoverEdition.ATLAS_4, fresh.map { it.group.edition }.distinct().single())
        assertEquals(20, fresh.map { it.group }.distinct().size)
        assertEquals(20, fresh.take(20).map { it.group }.distinct().size)
        val third = galleryMatches(THIRD_COVERS, "")
        assertEquals(200, third.size)
        assertEquals(thirdPaintings, third)
        assertTrue(third.all { it.group.edition == CoverEdition.ATLAS_3 })
        assertTrue(third.none { it in fresh })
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
        assertEquals(listOf("清雅", "锦绣", "烟火", "绮境", "漫游"), galleryStyleRows.first())
        assertEquals(listOf("唯美", "水墨", "科幻", "星空", "跨界"), galleryStyleRows.last())
        assertEquals(CoverStyle.entries.map { it.label }.toSet(), galleryStyles.toSet())
        val seen = mutableSetOf<Cover>()
        for (style in CoverStyle.entries) {
            val covers = galleryMatches(style.label, "")
            val newest = style.label in galleryStyleRows.first()
            val scope = if (newest) NEW_COVERS else THIRD_COVERS
            if (!newest) assertEquals(if (style == CoverStyle.FUSION) 20 else 45, covers.size)
            assertEquals(galleryMatches(scope, "").filter { it.style == style }, covers)
            for (item in covers) {
                assertTrue(seen.add(item))
                assertTrue(item in galleryMatches(item.group.label, style.label))
                assertTrue(item in galleryMatches(scope, style.label + " " + item.label))
            }
        }
        assertEquals((recentPaintings + thirdPaintings).toSet(), seen)
        assertEquals(listOf(20, 20, 10, 10, 5), topicSections.map { it.second.size })
        val indexed = topicSections.flatMap { it.second }.flatten()
        assertEquals(gallery.size, indexed.size)
        assertEquals(gallery.toSet(), indexed.toSet())
        assertEquals(CoverStyle.entries.take(4), thirdPaintings.take(4).map { it.style })
        assertTrue(galleryTabs.all { galleryMatches(it, "").isNotEmpty() })
        assertTrue(Cover.entries.take(225).all { it.style == null })
        assertEquals(Cover.HELICOPTER, Cover.entries[224])
        assertEquals(Cover.STKINTSUGI, Cover.entries[424])
        assertEquals(Cover.VXCRABAPPLE, Cover.entries[425])
        assertEquals(recentPaintings.toSet(), Cover.entries.drop(425).toSet())
        assertEquals(listOf(Cover.STSCOPE), galleryMatches("星空", "观星 STSCOPE"))
        assertTrue(galleryMatches("水墨", "STSCOPE").isEmpty())
        assertTrue(Cover.STKINTSUGI in galleryMatches("跨界", "天仪 金缮"))
        assertTrue(Cover.STKINTSUGI !in galleryMatches("星空", "金缮"))
    }

    @Test fun chineseSelectionIsAvailableFromThemesAndAcrossSearchTerms() {
        val picks = galleryMatches(CHINESE_COVERS, "")
        assertEquals(recentPaintings.filter { it.style != CoverStyle.WORLD }, picks)
        assertTrue(picks.size > recentPaintings.size / 2)
        assertTrue(Cover.VXCRABAPPLE in picks)
        assertTrue(Cover.VXCARMINE !in picks)
        assertEquals(listOf(Cover.VXGUARD), galleryMatches("锦绣", "年画 开门见喜"))
        assertEquals(listOf(Cover.VXFISHLANTERN), galleryMatches("烟火", "徽州 鱼灯"))
        assertEquals(listOf(Cover.VXGATE), galleryMatches("绮境", "春闱"))
        assertEquals(listOf(Cover.VXTWINLOTUS), galleryMatches("清雅", "并蒂长相守"))
        for (name in listOf("国风", "中国", "中国风", "新中式", "中式", "东方")) {
            assertTrue(galleryMatches(ALL_COVERS, name).containsAll(picks))
            assertTrue(Cover.VXROUNDABOUT in galleryMatches(ALL_COVERS, "$name 珍器 灯里跑马"))
        }
        assertTrue(Cover.STBRUSHRIVER in galleryMatches(ALL_COVERS, "国风"))
    }

    @Test fun seasonalShortcutUsesExistingIdsAndPreservesCalendarOrder() {
        val seasons = galleryMatches(SEASONAL_COVERS, "")
        assertEquals(24, seasons.distinct().size)
        assertEquals(Cover.VHSCISSORLACE, seasons.first())
        assertEquals(Cover.VTICEAUGER, seasons.last())
        assertTrue(galleryMatches(CHINESE_COVERS, "").containsAll(seasons))
        for (query in listOf("二十四节气", "24节气")) {
            assertEquals(seasons, galleryMatches(ALL_COVERS, query))
            assertTrue(showingSolarTerms(ALL_COVERS, query, true))
        }
        val allTerms = galleryMatches(ALL_COVERS, "节气")
        assertEquals(seasons, allTerms.take(24))
        assertTrue(Cover.PERSIMMON in allTerms)
        assertEquals(listOf(Cover.VXWISH, Cover.PERSIMMON), galleryMatches(ALL_COVERS, "霜降 柿子"))
        assertEquals(listOf(Cover.VASILKWORM), galleryMatches(ALL_COVERS, "小满 节气"))
        assertEquals(listOf(Cover.VXWISH), galleryMatches(CHINESE_COVERS, "霜降 柿子"))
        assertEquals(listOf(Cover.VXCRABAPPLE), galleryMatches("清雅", "节气 雨水"))
        assertTrue(galleryMatches(THIRD_COVERS, "节气").isEmpty())
        assertTrue(showingSolarTerms(SEASONAL_COVERS, "", false))
        assertFalse(showingSolarTerms(SEASONAL_COVERS, "生日", true))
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

    @Test fun vinylReservesRoomForTheUnitOnBothSidesOfADigitRoll() {
        val date = LocalDate.of(2026, 12, 27)
        val day = Day(title = "演唱会", cover = Cover.VINYL, date = date)
        val count = day.count(date)
        val edge = requireNotNull(Cover.VINYL.numberEdge)
        assertEquals(178f, edge, .01f)
        assertEquals(74f, count.numberSizeFor(99), .001f)
        assertEquals(count.numberSizeFor(40000), count.numberSizeFor(73000), .001f)
        for (n in listOf(100, 345, 999, 1000, 8888, 9999, 10000, 40000, 73000)) {
            val rest = n.toString().length - 1
            val width = count.numberSizeFor(n) * (.61f + .665f * rest) - 1.8f * rest
            assertTrue("黑胶 · $n", COVER_INSET * COVER_WIDTH + width + 5 + 19 <= edge)
        }
        val custom = day.copy(photo = "1ed367fc-28da-469a-9204-88f27a3aac3d").count(date)
        assertEquals(48f, custom.numberSizeFor(40000), .001f)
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
