package app.dayisle.android

import androidx.annotation.DrawableRes
import androidx.compose.ui.graphics.Color

private data class Art(@param:DrawableRes val full: Int, @param:DrawableRes val thumb: Int, val ink: Color)

// The selector decodes only small thumbnails. The home, widget and export paths
// all use the full-resolution resource and the same per-cover text color.
private val library = mapOf(
    Cover.SEA to Art(R.drawable.cover_sea, R.drawable.thumb_sea, Color(0xFF103655)),
    Cover.SPRING to Art(R.drawable.cover_spring, R.drawable.thumb_spring, Color(0xFF672F46)),
    Cover.FIELD to Art(R.drawable.cover_field, R.drawable.thumb_field, Color(0xFF184632)),
    Cover.DUSK to Art(R.drawable.cover_dusk, R.drawable.thumb_dusk, Color(0xFF622D20)),
    Cover.WINTER to Art(R.drawable.cover_winter, R.drawable.thumb_winter, Color(0xFF103655)),
    Cover.ALPINE to Art(R.drawable.cover_alpine, R.drawable.thumb_alpine, Color(0xFFF9F7FF)),
    Cover.TULIPS to Art(R.drawable.cover_tulips, R.drawable.thumb_tulips, Color(0xFF482621)),
    Cover.STREET to Art(R.drawable.cover_street, R.drawable.thumb_street, Color(0xFFFFF3E6)),
    Cover.COAST to Art(R.drawable.cover_coast, R.drawable.thumb_coast, Color(0xFFF3FFFE)),
    Cover.COSMOS to Art(R.drawable.cover_cosmos, R.drawable.thumb_cosmos, Color(0xFFF7FAFF)),
    Cover.INK to Art(R.drawable.cover_ink, R.drawable.thumb_ink, Color(0xFF1C3034)),
    Cover.LANTERN to Art(R.drawable.cover_lantern, R.drawable.thumb_lantern, Color(0xFFFFF1CA)),
    Cover.KOI to Art(R.drawable.cover_koi, R.drawable.thumb_koi, Color(0xFF143941)),
    Cover.OSMANTHUS to Art(R.drawable.cover_osmanthus, R.drawable.thumb_osmanthus, Color(0xFFFFF2C9)),
    Cover.LOTUS to Art(R.drawable.cover_lotus, R.drawable.thumb_lotus, Color(0xFF183F36)),
    Cover.CAKE to Art(R.drawable.cover_cake, R.drawable.thumb_cake, Color(0xFF642B21)),
    Cover.WHALE to Art(R.drawable.cover_whale, R.drawable.thumb_whale, Color(0xFFEDFCFF)),
    Cover.MAIL to Art(R.drawable.cover_mail, R.drawable.thumb_mail, Color(0xFF651E33)),
    Cover.WOOL to Art(R.drawable.cover_wool, R.drawable.thumb_wool, Color(0xFF17423C)),
    Cover.ORBIT to Art(R.drawable.cover_orbit, R.drawable.thumb_orbit, Color(0xFFF7F4FF)),
    Cover.PIXEL to Art(R.drawable.cover_pixel, R.drawable.thumb_pixel, Color(0xFFFFF4E0)),
    Cover.CANYON to Art(R.drawable.cover_canyon, R.drawable.thumb_canyon, Color(0xFF5C2B20)),
    Cover.VINYL to Art(R.drawable.cover_vinyl, R.drawable.thumb_vinyl, Color(0xFFFFF6ED)),
    Cover.CITRUS to Art(R.drawable.cover_citrus, R.drawable.thumb_citrus, Color(0xFF123949)),
    Cover.SPORT to Art(R.drawable.cover_sport, R.drawable.thumb_sport, Color(0xFFFFFFFF))
)
val Cover.art: Int get() = library.getValue(this).full
val Cover.thumb: Int get() = library.getValue(this).thumb
val Cover.ink: Color get() = library.getValue(this).ink

// Interleave the collections so that the first viewport shows different media.
val gallery: List<Cover> = buildList {
    val sets = Cover.entries.groupBy { it.group }.values
    repeat(sets.maxOf { it.size }) { index ->
        sets.forEach { set -> set.getOrNull(index)?.let { add(it) } }
    }
}
