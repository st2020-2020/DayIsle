package app.dayisle.android

// The cover ID is persisted by name in day backups and launcher preferences.
// The order below affects only the gallery, not the saved choice.
private val displayOrder = listOf(
    CoverGroup.ISLE, CoverGroup.HERITAGE, CoverGroup.WILD, CoverGroup.GALAXY,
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
internal val galleryTabs = listOf(ALL_COVERS, NEW_COVERS) + displayOrder.map { it.label }

internal fun galleryMatches(section: String, query: String): List<Cover> {
    val terms = query.trim().split(' ', '　').filter(String::isNotEmpty)
    if (terms.isEmpty() && section == ALL_COVERS) return gallery
    return gallery.filter { cover ->
        val inSection = when (section) {
            ALL_COVERS -> true
            NEW_COVERS -> cover.scene != null
            else -> cover.group.label == section
        }
        inSection && terms.all { word ->
            word in cover.label || word in cover.group.label || word in cover.keywords ||
                cover.name.contains(word, ignoreCase = true)
        }
    }
}
