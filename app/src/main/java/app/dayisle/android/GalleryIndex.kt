package app.dayisle.android

// The cover ID is persisted by name in day backups and launcher preferences.
// The order below affects only the gallery, not the saved choice.
private val displayOrder = listOf(
    CoverGroup.ISLE,
    // BEGIN ATLAS_3 ORDER
    CoverGroup.DAYDREAM,
    CoverGroup.RIVERS,
    CoverGroup.FUTURE,
    CoverGroup.STARGAZE,
    CoverGroup.PETALS,
    CoverGroup.BRUSH,
    CoverGroup.MECHA,
    CoverGroup.ORBITS,
    CoverGroup.REVERIE,
    CoverGroup.GROVES,
    CoverGroup.XENOLIFE,
    CoverGroup.STARFOLK,
    CoverGroup.COASTLIGHT,
    CoverGroup.WANDERING,
    CoverGroup.FARFLIGHT,
    CoverGroup.NIGHTTALES,
    CoverGroup.PRISMATIC,
    CoverGroup.INKDREAM,
    CoverGroup.SYNTHESIS,
    CoverGroup.SIDEREAL,
    // END ATLAS_3 ORDER
    // BEGIN ATLAS_2 ORDER
    CoverGroup.FESTIVAL,
    CoverGroup.LAGOON,
    CoverGroup.KEEPSAKE,
    CoverGroup.STUDIO,
    CoverGroup.CITYSCAPE,
    CoverGroup.FOREST,
    CoverGroup.ARENA,
    CoverGroup.LEGEND,
    CoverGroup.SEASONS,
    CoverGroup.TRANSIT,
    // END ATLAS_2 ORDER
    CoverGroup.HERITAGE, CoverGroup.WILD, CoverGroup.GALAXY,
    CoverGroup.HEART, CoverGroup.ROAM, CoverGroup.BLOOM, CoverGroup.FABLE,
    CoverGroup.FEAST, CoverGroup.PLAY, CoverGroup.ELEMENTS,
    CoverGroup.LENS, CoverGroup.EAST, CoverGroup.CRAFT, CoverGroup.PRINT,
)

val gallery: List<Cover> = buildList {
    val sets = Cover.entries.groupBy { it.group }
    repeat(sets.values.maxOf { it.size }) { index ->
        displayOrder.forEach { group -> sets.getValue(group).getOrNull(index)?.let { add(it) } }
    }
}

internal const val ALL_COVERS = "全部"
internal const val NEW_COVERS = "新作"
internal const val PREVIOUS_COVERS = "二辑"
internal val galleryStyles = CoverStyle.entries.map { it.label }
internal val galleryTabs = listOf(ALL_COVERS, NEW_COVERS) + galleryStyles +
    PREVIOUS_COVERS + displayOrder.map { it.label }

internal val galleryTopics = gallery.groupBy { it.group }.values.toList()
internal val topicSections = listOf(
    "第三辑" to CoverEdition.ATLAS_3, "第二辑" to CoverEdition.ATLAS_2,
    "第一辑" to CoverEdition.ATLAS_1, "初始画集" to CoverEdition.ORIGINAL,
).map { (title, edition) -> title to galleryTopics.filter { it.first().group.edition == edition } }

internal val recentPaintings = gallery.filter { it.group.edition == CoverEdition.ATLAS_3 }
private val sections = buildMap {
    put(ALL_COVERS, gallery)
    put(NEW_COVERS, recentPaintings)
    put(PREVIOUS_COVERS, gallery.filter { it.group.edition == CoverEdition.ATLAS_2 })
    for (style in CoverStyle.entries) put(style.label, recentPaintings.filter { it.style == style })
    for (topic in galleryTopics) put(topic.first().group.label, topic)
}

internal val gallerySuggestions = listOf(
    "唯美", "水墨", "科幻", "星空", "生日", "纪念日", "旅行", "国风",
    "毕业", "婚礼", "水彩", "纸雕", "羊毛毡", "刺绣", "油画", "木刻"
)

internal fun galleryMatches(section: String, query: String): List<Cover> {
    val source = sections[section].orEmpty()
    if (query.isBlank()) return source
    val terms = query.trim().split(' ', '　').filter(String::isNotEmpty)
    if (terms.isEmpty()) return source
    return source.filter { cover ->
        terms.all { word ->
            word in cover.label || word in cover.group.label || word in cover.keywords ||
                word in cover.style?.label.orEmpty() || cover.name.contains(word, ignoreCase = true)
        }
    }
}
