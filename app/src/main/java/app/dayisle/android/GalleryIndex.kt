package app.dayisle.android

// The cover ID is persisted by name in day backups and launcher preferences.
// The order below affects only the gallery, not the saved choice.
private val displayOrder = listOf(
    CoverGroup.ISLE,
    // BEGIN ATLAS_4 ORDER
    CoverGroup.BOTANICA,
    CoverGroup.PANTRY,
    CoverGroup.PARABLES,
    CoverGroup.EXPEDITIONS,
    CoverGroup.PLUMES,
    CoverGroup.MAKER,
    CoverGroup.LUCKY,
    CoverGroup.RACERS,
    CoverGroup.REEF,
    CoverGroup.HOMEBODY,
    CoverGroup.MATTER,
    CoverGroup.COASTLINE,
    CoverGroup.MINUSCULE,
    CoverGroup.FIESTA,
    CoverGroup.COMPANIONS,
    CoverGroup.PLAYGROUND,
    CoverGroup.FOOTLIGHTS,
    CoverGroup.FAUNA,
    CoverGroup.SWEETS,
    CoverGroup.DISTRICT,
    // END ATLAS_4 ORDER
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
internal const val CHINESE_COVERS = "国风"
internal const val SEASONAL_COVERS = "节气"
internal const val THIRD_COVERS = "三辑"
internal const val PREVIOUS_COVERS = "二辑"

// Editions are stable. A highlighted collection is a selection of paintings,
// independent of their subjects, keywords and saved IDs.
private val chineseStyles = setOf(CoverStyle.GRACE, CoverStyle.SPLENDOR, CoverStyle.EVERYDAY, CoverStyle.FANTASY)
private val latestStyles = chineseStyles + CoverStyle.WORLD
internal val galleryStyleRows = listOf(
    latestStyles.map { it.label },
    CoverStyle.entries.filterNot { it in latestStyles }.map { it.label },
)
internal val galleryStyles = galleryStyleRows.flatten()
internal val galleryShortcuts = listOf(ALL_COVERS, NEW_COVERS, CHINESE_COVERS, SEASONAL_COVERS)
internal val galleryTabs = galleryShortcuts + galleryStyles +
    listOf(THIRD_COVERS, PREVIOUS_COVERS) + displayOrder.map { it.label }

internal val galleryTopics = gallery.groupBy { it.group }.values.toList()
internal val topicSections = listOf(
    "第四辑" to CoverEdition.ATLAS_4, "第三辑" to CoverEdition.ATLAS_3, "第二辑" to CoverEdition.ATLAS_2,
    "第一辑" to CoverEdition.ATLAS_1, "初始画集" to CoverEdition.ORIGINAL,
).map { (title, edition) -> title to galleryTopics.filter { it.first().group.edition == edition } }

internal val recentPaintings = gallery.filter { it.group.edition == CoverEdition.ATLAS_4 }
internal val thirdPaintings = gallery.filter { it.group.edition == CoverEdition.ATLAS_3 }
private val Cover.chinesePick get() = group.edition == CoverEdition.ATLAS_4 && style != null && style in chineseStyles
private val chineseTerms = setOf("国风", "中国", "中国风", "中式", "新中式", "东方")
internal val solarTermsByCover: Map<Cover, String> = linkedMapOf(
    // BEGIN ATLAS_4 TERMS
    Cover.VHSCISSORLACE to "立春",
    Cover.VXCRABAPPLE to "雨水",
    Cover.VAHONEYBEE to "惊蛰",
    Cover.VXWISTERIA to "春分",
    Cover.VXTEAHILL to "清明",
    Cover.VAHOOPOE to "谷雨",
    Cover.VAWHITEEYE to "立夏",
    Cover.VASILKWORM to "小满",
    Cover.VAWATERSTRIDER to "芒种",
    Cover.VXSILKTREE to "夏至",
    Cover.VAGLOWWORM to "小暑",
    Cover.VHJADEFAN to "大暑",
    Cover.VTTRACTOR to "立秋",
    Cover.VACRICKET to "处暑",
    Cover.VHPEARSTEW to "白露",
    Cover.VTRICEPILOT to "秋分",
    Cover.VXLOTUSROOT to "寒露",
    Cover.VXWISH to "霜降",
    Cover.VHYARNLOOP to "立冬",
    Cover.VXPLUMFROST to "小雪",
    Cover.VTSNOWYAK to "大雪",
    Cover.VTICESAIL to "冬至",
    Cover.VHHAWSTICK to "小寒",
    Cover.VTICEAUGER to "大寒",
    // END ATLAS_4 TERMS
)
// Search the curated sequence first, then keep earlier works such as 霜降柿红
// reachable by their original keywords. The tab itself always has 24 entries.
private val seasonalSearch = solarTermsByCover.keys + gallery
private val seasonalQueries = setOf(SEASONAL_COVERS, "二十四节气", "24节气")
internal fun showingSolarTerms(section: String, query: String, searching: Boolean): Boolean {
    if (!searching) return section == SEASONAL_COVERS
    return query.split(' ', '　').any { it in seasonalQueries || it in solarTermsByCover.values }
}
private val sections = buildMap {
    put(ALL_COVERS, gallery)
    put(NEW_COVERS, recentPaintings)
    put(CHINESE_COVERS, recentPaintings.filter { it.chinesePick })
    put(SEASONAL_COVERS, solarTermsByCover.keys.toList())
    put(THIRD_COVERS, thirdPaintings)
    put(PREVIOUS_COVERS, gallery.filter { it.group.edition == CoverEdition.ATLAS_2 })
    for (style in CoverStyle.entries) put(style.label, gallery.filter { it.style == style })
    for (topic in galleryTopics) put(topic.first().group.label, topic)
}

internal val gallerySuggestions = listOf(
    "国风", "节气", "生日", "纪念日", "旅行", "清雅", "锦绣", "烟火", "绮境",
    "唯美", "水墨", "科幻", "星空",
    "毕业", "婚礼", "领证", "亲子", "春节", "入职", "水彩", "纸雕", "羊毛毡", "刺绣", "油画", "木刻"
)

internal fun galleryMatches(section: String, query: String): List<Cover> {
    val source = sections[section].orEmpty()
    if (query.isBlank()) return source
    val terms = query.trim().split(' ', '　').filter(String::isNotEmpty)
    if (terms.isEmpty()) return source
    val seasonal = terms.any { it in seasonalQueries || it in solarTermsByCover.values }
    val candidates = if (section == ALL_COVERS && seasonal) seasonalSearch else source
    return candidates.filter { cover ->
        terms.all { word ->
            (word in seasonalQueries && cover in solarTermsByCover) || solarTermsByCover[cover] == word ||
                (cover.chinesePick && word in chineseTerms) ||
                word in cover.label || word in cover.group.label || word in cover.keywords ||
                word in cover.style?.label.orEmpty() || cover.name.contains(word, ignoreCase = true)
        }
    }
}
