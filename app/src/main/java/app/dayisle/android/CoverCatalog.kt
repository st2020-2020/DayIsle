package app.dayisle.android

import androidx.annotation.DrawableRes
import androidx.annotation.RawRes
import androidx.compose.ui.graphics.Color

// All references are static so resource shrinking can see the full resolution,
// thumbnail, and launcher selectors. One exhaustive table keeps them together.
private class Art(
    @param:DrawableRes val full: Int,
    @param:DrawableRes val thumb: Int,
    ink: Long,
    reflection: Long,
    @DrawableRes vector: Int,
    @DrawableRes home: Int,
    @DrawableRes tap: Int,
    @param:RawRes val subject: Int = 0
) {
    val ink = Color(ink)
    val reflection = Color(reflection)
    val drawing = WidgetDrawing(vector, home, tap)
}

private val library = Cover.entries.associateWith { cover ->
    when (cover) {
        Cover.SEA -> Art(R.drawable.cover_sea, R.drawable.thumb_sea, 0xFF103655, 0xFF64CDFF,
            R.drawable.breeze_sea, R.drawable.breeze_sea_home, R.drawable.breeze_sea_tap, R.raw.subject_sea)
        Cover.SPRING -> Art(R.drawable.cover_spring, R.drawable.thumb_spring, 0xFF672F46, 0xFFFF8CAF,
            R.drawable.breeze_spring, R.drawable.breeze_spring_home, R.drawable.breeze_spring_tap, R.raw.subject_spring)
        Cover.FIELD -> Art(R.drawable.cover_field, R.drawable.thumb_field, 0xFF184632, 0xFF6DD5A7,
            R.drawable.breeze_field, R.drawable.breeze_field_home, R.drawable.breeze_field_tap, R.raw.subject_field)
        Cover.DUSK -> Art(R.drawable.cover_dusk, R.drawable.thumb_dusk, 0xFF622D20, 0xFFFFAE70,
            R.drawable.breeze_dusk, R.drawable.breeze_dusk_home, R.drawable.breeze_dusk_tap, R.raw.subject_dusk)
        Cover.WINTER -> Art(R.drawable.cover_winter, R.drawable.thumb_winter, 0xFF103655, 0xFF85ACFF,
            R.drawable.breeze_winter, R.drawable.breeze_winter_home, R.drawable.breeze_winter_tap, R.raw.subject_winter)
        Cover.ALPINE -> Art(R.drawable.cover_alpine, R.drawable.thumb_alpine, 0xFFF9F7FF, 0xFF85ACFF,
            R.drawable.breeze_alpine, R.drawable.breeze_alpine_home, R.drawable.breeze_alpine_tap, R.raw.subject_alpine)
        Cover.TULIPS -> Art(R.drawable.cover_tulips, R.drawable.thumb_tulips, 0xFF482621, 0xFFFFAE70,
            R.drawable.breeze_tulips, R.drawable.breeze_tulips_home, R.drawable.breeze_tulips_tap, R.raw.subject_tulips)
        Cover.STREET -> Art(R.drawable.cover_street, R.drawable.thumb_street, 0xFFFFF3E6, 0xFFC5AF80,
            R.drawable.breeze_street, R.drawable.breeze_street_home, R.drawable.breeze_street_tap, R.raw.subject_street)
        Cover.COAST -> Art(R.drawable.cover_coast, R.drawable.thumb_coast, 0xFFF3FFFE, 0xFF64CDFF,
            R.drawable.breeze_coast, R.drawable.breeze_coast_home, R.drawable.breeze_coast_tap, R.raw.subject_coast)
        Cover.COSMOS -> Art(R.drawable.cover_cosmos, R.drawable.thumb_cosmos, 0xFFF7FAFF, 0xFFA192F9,
            R.drawable.breeze_cosmos, R.drawable.breeze_cosmos_home, R.drawable.breeze_cosmos_tap, R.raw.subject_cosmos)
        Cover.INK -> Art(R.drawable.cover_ink, R.drawable.thumb_ink, 0xFF1C3034, 0xFFC5AF80,
            R.drawable.breeze_ink, R.drawable.breeze_ink_home, R.drawable.breeze_ink_tap, R.raw.subject_ink)
        Cover.LANTERN -> Art(R.drawable.cover_lantern, R.drawable.thumb_lantern, 0xFFFFF1CA, 0xFFF77D77,
            R.drawable.breeze_lantern, R.drawable.breeze_lantern_home, R.drawable.breeze_lantern_tap, R.raw.subject_lantern)
        Cover.KOI -> Art(R.drawable.cover_koi, R.drawable.thumb_koi, 0xFF143941, 0xFF62BDD7,
            R.drawable.breeze_koi, R.drawable.breeze_koi_home, R.drawable.breeze_koi_tap, R.raw.subject_koi)
        Cover.OSMANTHUS -> Art(R.drawable.cover_osmanthus, R.drawable.thumb_osmanthus, 0xFFFFF2C9, 0xFFFAB759,
            R.drawable.breeze_osmanthus, R.drawable.breeze_osmanthus_home, R.drawable.breeze_osmanthus_tap, R.raw.subject_osmanthus)
        Cover.LOTUS -> Art(R.drawable.cover_lotus, R.drawable.thumb_lotus, 0xFF183F36, 0xFF6DD5A7,
            R.drawable.breeze_lotus, R.drawable.breeze_lotus_home, R.drawable.breeze_lotus_tap, R.raw.subject_lotus)
        Cover.CAKE -> Art(R.drawable.cover_cake, R.drawable.thumb_cake, 0xFF642B21, 0xFFFFAE70,
            R.drawable.breeze_cake, R.drawable.breeze_cake_home, R.drawable.breeze_cake_tap, R.raw.subject_cake)
        Cover.WHALE -> Art(R.drawable.cover_whale, R.drawable.thumb_whale, 0xFFEDFCFF, 0xFF62BDD7,
            R.drawable.breeze_whale, R.drawable.breeze_whale_home, R.drawable.breeze_whale_tap, R.raw.subject_whale)
        Cover.MAIL -> Art(R.drawable.cover_mail, R.drawable.thumb_mail, 0xFF651E33, 0xFFFF8CAF,
            R.drawable.breeze_mail, R.drawable.breeze_mail_home, R.drawable.breeze_mail_tap, R.raw.subject_mail)
        Cover.WOOL -> Art(R.drawable.cover_wool, R.drawable.thumb_wool, 0xFF17423C, 0xFF6DD5A7,
            R.drawable.breeze_wool, R.drawable.breeze_wool_home, R.drawable.breeze_wool_tap, R.raw.subject_wool)
        Cover.ORBIT -> Art(R.drawable.cover_orbit, R.drawable.thumb_orbit, 0xFFF7F4FF, 0xFFA192F9,
            R.drawable.breeze_orbit, R.drawable.breeze_orbit_home, R.drawable.breeze_orbit_tap, R.raw.subject_orbit)
        Cover.PIXEL -> Art(R.drawable.cover_pixel, R.drawable.thumb_pixel, 0xFFFFF4E0, 0xFFA192F9,
            R.drawable.breeze_pixel, R.drawable.breeze_pixel_home, R.drawable.breeze_pixel_tap, R.raw.subject_pixel)
        Cover.CANYON -> Art(R.drawable.cover_canyon, R.drawable.thumb_canyon, 0xFF5C2B20, 0xFFFAB759,
            R.drawable.breeze_canyon, R.drawable.breeze_canyon_home, R.drawable.breeze_canyon_tap, R.raw.subject_canyon)
        Cover.VINYL -> Art(R.drawable.cover_vinyl, R.drawable.thumb_vinyl, 0xFFFFF6ED, 0xFFF77D77,
            R.drawable.breeze_vinyl, R.drawable.breeze_vinyl_home, R.drawable.breeze_vinyl_tap, R.raw.subject_vinyl)
        Cover.CITRUS -> Art(R.drawable.cover_citrus, R.drawable.thumb_citrus, 0xFF123949, 0xFF64CDFF,
            R.drawable.breeze_citrus, R.drawable.breeze_citrus_home, R.drawable.breeze_citrus_tap, R.raw.subject_citrus)
        Cover.SPORT -> Art(R.drawable.cover_sport, R.drawable.thumb_sport, 0xFFFFFFFF, 0xFF85ACFF,
            R.drawable.breeze_sport, R.drawable.breeze_sport_home, R.drawable.breeze_sport_tap, R.raw.subject_sport)
        Cover.MAGPIES -> Art(R.drawable.cover_magpies, R.drawable.thumb_magpies, 0xFF571729, 0xFFE95648,
            R.drawable.breeze_magpies, R.drawable.breeze_magpies_home, R.drawable.breeze_magpies_tap, R.raw.subject_magpies)
        Cover.CRANE -> Art(R.drawable.cover_crane, R.drawable.thumb_crane, 0xFFFFFAE4, 0xFF5AD2C0,
            R.drawable.breeze_crane, R.drawable.breeze_crane_home, R.drawable.breeze_crane_tap)
        Cover.PUPPET -> Art(R.drawable.cover_puppet, R.drawable.thumb_puppet, 0xFF432013, 0xFFF68938,
            R.drawable.breeze_puppet, R.drawable.breeze_puppet_home, R.drawable.breeze_puppet_tap, R.raw.subject_puppet)
        Cover.EGRETS -> Art(R.drawable.cover_egrets, R.drawable.thumb_egrets, 0xFF173442, 0xFF69B6C5,
            R.drawable.breeze_egrets, R.drawable.breeze_egrets_home, R.drawable.breeze_egrets_tap, R.raw.subject_egrets)
        Cover.JADE -> Art(R.drawable.cover_jade, R.drawable.thumb_jade, 0xFFFFFADE, 0xFFE4BC71,
            R.drawable.breeze_jade, R.drawable.breeze_jade_home, R.drawable.breeze_jade_tap, R.raw.subject_jade)
        Cover.FAN -> Art(R.drawable.cover_fan, R.drawable.thumb_fan, 0xFF302439, 0xFFC682B4,
            R.drawable.breeze_fan, R.drawable.breeze_fan_home, R.drawable.breeze_fan_tap, R.raw.subject_fan)
        Cover.BOAT -> Art(R.drawable.cover_boat, R.drawable.thumb_boat, 0xFF10354A, 0xFFF16B3D,
            R.drawable.breeze_boat, R.drawable.breeze_boat_home, R.drawable.breeze_boat_tap, R.raw.subject_boat)
        Cover.BAMBOO -> Art(R.drawable.cover_bamboo, R.drawable.thumb_bamboo, 0xFFF4FFFF, 0xFF8CD5CF,
            R.drawable.breeze_bamboo, R.drawable.breeze_bamboo_home, R.drawable.breeze_bamboo_tap, R.raw.subject_bamboo)
        Cover.PHOENIX -> Art(R.drawable.cover_phoenix, R.drawable.thumb_phoenix, 0xFFFFF8DA, 0xFFF99248,
            R.drawable.breeze_phoenix, R.drawable.breeze_phoenix_home, R.drawable.breeze_phoenix_tap, R.raw.subject_phoenix)
        Cover.PORCELAIN -> Art(R.drawable.cover_porcelain, R.drawable.thumb_porcelain, 0xFF152D57, 0xFF659EEF,
            R.drawable.breeze_porcelain, R.drawable.breeze_porcelain_home, R.drawable.breeze_porcelain_tap, R.raw.subject_porcelain)
        Cover.REDPANDA -> Art(R.drawable.cover_redpanda, R.drawable.thumb_redpanda, 0xFF152D32, 0xFFED8140,
            R.drawable.breeze_redpanda, R.drawable.breeze_redpanda_home, R.drawable.breeze_redpanda_tap, R.raw.subject_redpanda)
        Cover.OTTERS -> Art(R.drawable.cover_otters, R.drawable.thumb_otters, 0xFFF1FFFB, 0xFF63D0CC,
            R.drawable.breeze_otters, R.drawable.breeze_otters_home, R.drawable.breeze_otters_tap, R.raw.subject_otters)
        Cover.FOXDEN -> Art(R.drawable.cover_foxden, R.drawable.thumb_foxden, 0xFF3D2132, 0xFFF38353,
            R.drawable.breeze_foxden, R.drawable.breeze_foxden_home, R.drawable.breeze_foxden_tap, R.raw.subject_foxden)
        Cover.KINGFISHER -> Art(R.drawable.cover_kingfisher, R.drawable.thumb_kingfisher, 0xFF112A42, 0xFF35AFC4,
            R.drawable.breeze_kingfisher, R.drawable.breeze_kingfisher_home, R.drawable.breeze_kingfisher_tap, R.raw.subject_kingfisher)
        Cover.MOTH -> Art(R.drawable.cover_moth, R.drawable.thumb_moth, 0xFFFFFAE9, 0xFF9AD28B,
            R.drawable.breeze_moth, R.drawable.breeze_moth_home, R.drawable.breeze_moth_tap, R.raw.subject_moth)
        Cover.PUG -> Art(R.drawable.cover_pug, R.drawable.thumb_pug, 0xFF362147, 0xFFEE917D,
            R.drawable.breeze_pug, R.drawable.breeze_pug_home, R.drawable.breeze_pug_tap, R.raw.subject_pug)
        Cover.PENGUINS -> Art(R.drawable.cover_penguins, R.drawable.thumb_penguins, 0xFF13394D, 0xFF69BEE7,
            R.drawable.breeze_penguins, R.drawable.breeze_penguins_home, R.drawable.breeze_penguins_tap, R.raw.subject_penguins)
        Cover.CAPYBARA -> Art(R.drawable.cover_capybara, R.drawable.thumb_capybara, 0xFF32341F, 0xFFE8A24E,
            R.drawable.breeze_capybara, R.drawable.breeze_capybara_home, R.drawable.breeze_capybara_tap, R.raw.subject_capybara)
        Cover.FIREFLY -> Art(R.drawable.cover_firefly, R.drawable.thumb_firefly, 0xFFFFFBDF, 0xFFBBC96A,
            R.drawable.breeze_firefly, R.drawable.breeze_firefly_home, R.drawable.breeze_firefly_tap, R.raw.subject_firefly)
        Cover.PARROT -> Art(R.drawable.cover_parrot, R.drawable.thumb_parrot, 0xFFF8FCFF, 0xFFD99072,
            R.drawable.breeze_parrot, R.drawable.breeze_parrot_home, R.drawable.breeze_parrot_tap, R.raw.subject_parrot)
        Cover.CYANOTYPE -> Art(R.drawable.cover_cyanotype, R.drawable.thumb_cyanotype, 0xFFF6FCFF, 0xFF64A5F8,
            R.drawable.breeze_cyanotype, R.drawable.breeze_cyanotype_home, R.drawable.breeze_cyanotype_tap, R.raw.subject_cyanotype)
        Cover.SUNFLOWER -> Art(R.drawable.cover_sunflower, R.drawable.thumb_sunflower, 0xFF20351E, 0xFFF2A635,
            R.drawable.breeze_sunflower, R.drawable.breeze_sunflower_home, R.drawable.breeze_sunflower_tap, R.raw.subject_sunflower)
        Cover.PEONY -> Art(R.drawable.cover_peony, R.drawable.thumb_peony, 0xFF4A1933, 0xFFB84163,
            R.drawable.breeze_peony, R.drawable.breeze_peony_home, R.drawable.breeze_peony_tap, R.raw.subject_peony)
        Cover.LILYBELL -> Art(R.drawable.cover_lilybell, R.drawable.thumb_lilybell, 0xFF143428, 0xFFA4C890,
            R.drawable.breeze_lilybell, R.drawable.breeze_lilybell_home, R.drawable.breeze_lilybell_tap, R.raw.subject_lilybell)
        Cover.LAVENDER -> Art(R.drawable.cover_lavender, R.drawable.thumb_lavender, 0xFF30204C, 0xFF9C78D8,
            R.drawable.breeze_lavender, R.drawable.breeze_lavender_home, R.drawable.breeze_lavender_tap, R.raw.subject_lavender)
        Cover.ORCHID -> Art(R.drawable.cover_orchid, R.drawable.thumb_orchid, 0xFFFFF6EF, 0xFFCC88AE,
            R.drawable.breeze_orchid, R.drawable.breeze_orchid_home, R.drawable.breeze_orchid_tap, R.raw.subject_orchid)
        Cover.DANDELION -> Art(R.drawable.cover_dandelion, R.drawable.thumb_dandelion, 0xFFF9FBF4, 0xFF6FBDC2,
            R.drawable.breeze_dandelion, R.drawable.breeze_dandelion_home, R.drawable.breeze_dandelion_tap, R.raw.subject_dandelion)
        Cover.MARIGOLD -> Art(R.drawable.cover_marigold, R.drawable.thumb_marigold, 0xFF3B2323, 0xFFE87636,
            R.drawable.breeze_marigold, R.drawable.breeze_marigold_home, R.drawable.breeze_marigold_tap, R.raw.subject_marigold)
        Cover.ANEMONE -> Art(R.drawable.cover_anemone, R.drawable.thumb_anemone, 0xFF18283F, 0xFF9898DE,
            R.drawable.breeze_anemone, R.drawable.breeze_anemone_home, R.drawable.breeze_anemone_tap, R.raw.subject_anemone)
        Cover.CACTUS -> Art(R.drawable.cover_cactus, R.drawable.thumb_cactus, 0xFFFCF5FF, 0xFFBA8FCE,
            R.drawable.breeze_cactus, R.drawable.breeze_cactus_home, R.drawable.breeze_cactus_tap, R.raw.subject_cactus)
        Cover.BALLOONS -> Art(R.drawable.cover_balloons, R.drawable.thumb_balloons, 0xFF352346, 0xFFED8263,
            R.drawable.breeze_balloons, R.drawable.breeze_balloons_home, R.drawable.breeze_balloons_tap, R.raw.subject_balloons)
        Cover.TERRACES -> Art(R.drawable.cover_terraces, R.drawable.thumb_terraces, 0xFF261A38, 0xFFBB7591,
            R.drawable.breeze_terraces, R.drawable.breeze_terraces_home, R.drawable.breeze_terraces_tap, R.raw.subject_terraces)
        Cover.TRAM -> Art(R.drawable.cover_tram, R.drawable.thumb_tram, 0xFFFFF4D6, 0xFFE6A43B,
            R.drawable.breeze_tram, R.drawable.breeze_tram_home, R.drawable.breeze_tram_tap, R.raw.subject_tram)
        Cover.FJORD -> Art(R.drawable.cover_fjord, R.drawable.thumb_fjord, 0xFFEDF9FF, 0xFF6BAFDD,
            R.drawable.breeze_fjord, R.drawable.breeze_fjord_home, R.drawable.breeze_fjord_tap, R.raw.subject_fjord)
        Cover.RIAD -> Art(R.drawable.cover_riad, R.drawable.thumb_riad, 0xFF102D4F, 0xFF357DD2,
            R.drawable.breeze_riad, R.drawable.breeze_riad_home, R.drawable.breeze_riad_tap, R.raw.subject_riad)
        Cover.SAHARA -> Art(R.drawable.cover_sahara, R.drawable.thumb_sahara, 0xFF4B2819, 0xFFE6823B,
            R.drawable.breeze_sahara, R.drawable.breeze_sahara_home, R.drawable.breeze_sahara_tap, R.raw.subject_sahara)
        Cover.TORII -> Art(R.drawable.cover_torii, R.drawable.thumb_torii, 0xFFFDF4EC, 0xFFDF633D,
            R.drawable.breeze_torii, R.drawable.breeze_torii_home, R.drawable.breeze_torii_tap, R.raw.subject_torii)
        Cover.WINDMILL -> Art(R.drawable.cover_windmill, R.drawable.thumb_windmill, 0xFF20354D, 0xFF709DBF,
            R.drawable.breeze_windmill, R.drawable.breeze_windmill_home, R.drawable.breeze_windmill_tap, R.raw.subject_windmill)
        Cover.SLEEPER -> Art(R.drawable.cover_sleeper, R.drawable.thumb_sleeper, 0xFFF4F1FF, 0xFF9A8DDE,
            R.drawable.breeze_sleeper, R.drawable.breeze_sleeper_home, R.drawable.breeze_sleeper_tap, R.raw.subject_sleeper)
        Cover.LAWN -> Art(R.drawable.cover_lawn, R.drawable.thumb_lawn, 0xFF213619, 0xFF7FB771,
            R.drawable.breeze_lawn, R.drawable.breeze_lawn_home, R.drawable.breeze_lawn_tap, R.raw.subject_lawn)
        Cover.AURORA -> Art(R.drawable.cover_aurora, R.drawable.thumb_aurora, 0xFFEFFBFF, 0xFF4DDBB8,
            R.drawable.breeze_aurora, R.drawable.breeze_aurora_home, R.drawable.breeze_aurora_tap, R.raw.subject_aurora)
        Cover.NEBULA -> Art(R.drawable.cover_nebula, R.drawable.thumb_nebula, 0xFFF8F4FF, 0xFFE88C57,
            R.drawable.breeze_nebula, R.drawable.breeze_nebula_home, R.drawable.breeze_nebula_tap, R.raw.subject_nebula)
        Cover.JELLY -> Art(R.drawable.cover_jelly, R.drawable.thumb_jelly, 0xFFE7FCFF, 0xFF70D1EC,
            R.drawable.breeze_jelly, R.drawable.breeze_jelly_home, R.drawable.breeze_jelly_tap, R.raw.subject_jelly)
        Cover.ASTRONAUT -> Art(R.drawable.cover_astronaut, R.drawable.thumb_astronaut, 0xFFF6F7FF, 0xFF82A9ED,
            R.drawable.breeze_astronaut, R.drawable.breeze_astronaut_home, R.drawable.breeze_astronaut_tap, R.raw.subject_astronaut)
        Cover.COMET -> Art(R.drawable.cover_comet, R.drawable.thumb_comet, 0xFFF8F8FF, 0xFF9293DB,
            R.drawable.breeze_comet, R.drawable.breeze_comet_home, R.drawable.breeze_comet_tap, R.raw.subject_comet)
        Cover.SUNSPOT -> Art(R.drawable.cover_sunspot, R.drawable.thumb_sunspot, 0xFFFFF4DA, 0xFFEFA34C,
            R.drawable.breeze_sunspot, R.drawable.breeze_sunspot_home, R.drawable.breeze_sunspot_tap, R.raw.subject_sunspot)
        Cover.MANTA -> Art(R.drawable.cover_manta, R.drawable.thumb_manta, 0xFFE9F9FF, 0xFF638DCE,
            R.drawable.breeze_manta, R.drawable.breeze_manta_home, R.drawable.breeze_manta_tap, R.raw.subject_manta)
        Cover.PLANETARIUM -> Art(R.drawable.cover_planetarium, R.drawable.thumb_planetarium, 0xFF312641, 0xFF846CBA,
            R.drawable.breeze_planetarium, R.drawable.breeze_planetarium_home, R.drawable.breeze_planetarium_tap, R.raw.subject_planetarium)
        Cover.ROCKET -> Art(R.drawable.cover_rocket, R.drawable.thumb_rocket, 0xFF142B4A, 0xFFE65939,
            R.drawable.breeze_rocket, R.drawable.breeze_rocket_home, R.drawable.breeze_rocket_tap, R.raw.subject_rocket)
        Cover.MOONDUST -> Art(R.drawable.cover_moondust, R.drawable.thumb_moondust, 0xFFFEF7DB, 0xFFE7B971,
            R.drawable.breeze_moondust, R.drawable.breeze_moondust_home, R.drawable.breeze_moondust_tap, R.raw.subject_moondust)
        Cover.SODA -> Art(R.drawable.cover_soda, R.drawable.thumb_soda, 0xFF123649, 0xFF27BCCA,
            R.drawable.breeze_soda, R.drawable.breeze_soda_home, R.drawable.breeze_soda_tap, R.raw.subject_soda)
        Cover.RAMEN -> Art(R.drawable.cover_ramen, R.drawable.thumb_ramen, 0xFFFFF1CB, 0xFFF17F45,
            R.drawable.breeze_ramen, R.drawable.breeze_ramen_home, R.drawable.breeze_ramen_tap, R.raw.subject_ramen)
        Cover.CROISSANT -> Art(R.drawable.cover_croissant, R.drawable.thumb_croissant, 0xFF48210F, 0xFFC78935,
            R.drawable.breeze_croissant, R.drawable.breeze_croissant_home, R.drawable.breeze_croissant_tap, R.raw.subject_croissant)
        Cover.PICNIC -> Art(R.drawable.cover_picnic, R.drawable.thumb_picnic, 0xFF4D192A, 0xFFF16769,
            R.drawable.breeze_picnic, R.drawable.breeze_picnic_home, R.drawable.breeze_picnic_tap, R.raw.subject_picnic)
        Cover.DUMPLINGS -> Art(R.drawable.cover_dumplings, R.drawable.thumb_dumplings, 0xFF54202C, 0xFFCA3C51,
            R.drawable.breeze_dumplings, R.drawable.breeze_dumplings_home, R.drawable.breeze_dumplings_tap, R.raw.subject_dumplings)
        Cover.MATCHA -> Art(R.drawable.cover_matcha, R.drawable.thumb_matcha, 0xFF21321B, 0xFF89B15D,
            R.drawable.breeze_matcha, R.drawable.breeze_matcha_home, R.drawable.breeze_matcha_tap, R.raw.subject_matcha)
        Cover.PEACHES -> Art(R.drawable.cover_peaches, R.drawable.thumb_peaches, 0xFF46232A, 0xFFF18475,
            R.drawable.breeze_peaches, R.drawable.breeze_peaches_home, R.drawable.breeze_peaches_tap, R.raw.subject_peaches)
        Cover.SUSHI -> Art(R.drawable.cover_sushi, R.drawable.thumb_sushi, 0xFFE8FAFF, 0xFFEF805F,
            R.drawable.breeze_sushi, R.drawable.breeze_sushi_home, R.drawable.breeze_sushi_tap, R.raw.subject_sushi)
        Cover.POPCORN -> Art(R.drawable.cover_popcorn, R.drawable.thumb_popcorn, 0xFFFFF5D6, 0xFFF66154,
            R.drawable.breeze_popcorn, R.drawable.breeze_popcorn_home, R.drawable.breeze_popcorn_tap, R.raw.subject_popcorn)
        Cover.FIGS -> Art(R.drawable.cover_figs, R.drawable.thumb_figs, 0xFFFFF3EF, 0xFFBC779B,
            R.drawable.breeze_figs, R.drawable.breeze_figs_home, R.drawable.breeze_figs_tap, R.raw.subject_figs)
        Cover.SWING -> Art(R.drawable.cover_swing, R.drawable.thumb_swing, 0xFF44223D, 0xFFDE769D,
            R.drawable.breeze_swing, R.drawable.breeze_swing_home, R.drawable.breeze_swing_tap, R.raw.subject_swing)
        Cover.RINGS -> Art(R.drawable.cover_rings, R.drawable.thumb_rings, 0xFF3A2928, 0xFFD4A462,
            R.drawable.breeze_rings, R.drawable.breeze_rings_home, R.drawable.breeze_rings_tap, R.raw.subject_rings)
        Cover.BIKES -> Art(R.drawable.cover_bikes, R.drawable.thumb_bikes, 0xFF193432, 0xFF69AF94,
            R.drawable.breeze_bikes, R.drawable.breeze_bikes_home, R.drawable.breeze_bikes_tap, R.raw.subject_bikes)
        Cover.UMBRELLAS -> Art(R.drawable.cover_umbrellas, R.drawable.thumb_umbrellas, 0xFFF6FAFF, 0xFFF47463,
            R.drawable.breeze_umbrellas, R.drawable.breeze_umbrellas_home, R.drawable.breeze_umbrellas_tap, R.raw.subject_umbrellas)
        Cover.HOMEKEY -> Art(R.drawable.cover_homekey, R.drawable.thumb_homekey, 0xFF493023, 0xFFDB8C4B,
            R.drawable.breeze_homekey, R.drawable.breeze_homekey_home, R.drawable.breeze_homekey_tap, R.raw.subject_homekey)
        Cover.CAP -> Art(R.drawable.cover_cap, R.drawable.thumb_cap, 0xFF152A46, 0xFF277FC5,
            R.drawable.breeze_cap, R.drawable.breeze_cap_home, R.drawable.breeze_cap_tap, R.raw.subject_cap)
        Cover.BOOTIES -> Art(R.drawable.cover_booties, R.drawable.thumb_booties, 0xFF2B3147, 0xFF9A98DC,
            R.drawable.breeze_booties, R.drawable.breeze_booties_home, R.drawable.breeze_booties_tap, R.raw.subject_booties)
        Cover.CANDLES -> Art(R.drawable.cover_candles, R.drawable.thumb_candles, 0xFFFFF0D9, 0xFFFF9971,
            R.drawable.breeze_candles, R.drawable.breeze_candles_home, R.drawable.breeze_candles_tap, R.raw.subject_candles)
        Cover.HEARTS -> Art(R.drawable.cover_hearts, R.drawable.thumb_hearts, 0xFF55192F, 0xFFDC3E74,
            R.drawable.breeze_hearts, R.drawable.breeze_hearts_home, R.drawable.breeze_hearts_tap, R.raw.subject_hearts)
        Cover.SUITCASES -> Art(R.drawable.cover_suitcases, R.drawable.thumb_suitcases, 0xFF183447, 0xFFECB15A,
            R.drawable.breeze_suitcases, R.drawable.breeze_suitcases_home, R.drawable.breeze_suitcases_tap, R.raw.subject_suitcases)
        Cover.LIBRARY -> Art(R.drawable.cover_library, R.drawable.thumb_library, 0xFF29234B, 0xFF8693DD,
            R.drawable.breeze_library, R.drawable.breeze_library_home, R.drawable.breeze_library_tap, R.raw.subject_library)
        Cover.MUSHROOMS -> Art(R.drawable.cover_mushrooms, R.drawable.thumb_mushrooms, 0xFFECFFDF, 0xFF7FBC8D,
            R.drawable.breeze_mushrooms, R.drawable.breeze_mushrooms_home, R.drawable.breeze_mushrooms_tap, R.raw.subject_mushrooms)
        Cover.FLYINGFISH -> Art(R.drawable.cover_flyingfish, R.drawable.thumb_flyingfish, 0xFF162F55, 0xFF3B9AE2,
            R.drawable.breeze_flyingfish, R.drawable.breeze_flyingfish_home, R.drawable.breeze_flyingfish_tap, R.raw.subject_flyingfish)
        Cover.CLOCKTOWER -> Art(R.drawable.cover_clocktower, R.drawable.thumb_clocktower, 0xFFFFF7C7, 0xFFD59744,
            R.drawable.breeze_clocktower, R.drawable.breeze_clocktower_home, R.drawable.breeze_clocktower_tap, R.raw.subject_clocktower)
        Cover.TREEHOUSE -> Art(R.drawable.cover_treehouse, R.drawable.thumb_treehouse, 0xFF22352B, 0xFF79B772,
            R.drawable.breeze_treehouse, R.drawable.breeze_treehouse_home, R.drawable.breeze_treehouse_tap, R.raw.subject_treehouse)
        Cover.SHIP -> Art(R.drawable.cover_ship, R.drawable.thumb_ship, 0xFFF8F1DE, 0xFF5DBFCF,
            R.drawable.breeze_ship, R.drawable.breeze_ship_home, R.drawable.breeze_ship_tap, R.raw.subject_ship)
        Cover.BEAR -> Art(R.drawable.cover_bear, R.drawable.thumb_bear, 0xFFFFF5D6, 0xFFDDA66F,
            R.drawable.breeze_bear, R.drawable.breeze_bear_home, R.drawable.breeze_bear_tap, R.raw.subject_bear)
        Cover.ELEPHANT -> Art(R.drawable.cover_elephant, R.drawable.thumb_elephant, 0xFF143348, 0xFF66BDE0,
            R.drawable.breeze_elephant, R.drawable.breeze_elephant_home, R.drawable.breeze_elephant_tap, R.raw.subject_elephant)
        Cover.DRAGON -> Art(R.drawable.cover_dragon, R.drawable.thumb_dragon, 0xFF331E43, 0xFFAE80D7,
            R.drawable.breeze_dragon, R.drawable.breeze_dragon_home, R.drawable.breeze_dragon_tap, R.raw.subject_dragon)
        Cover.CAROUSEL -> Art(R.drawable.cover_carousel, R.drawable.thumb_carousel, 0xFFFFF3EA, 0xFFEB90A9,
            R.drawable.breeze_carousel, R.drawable.breeze_carousel_home, R.drawable.breeze_carousel_tap, R.raw.subject_carousel)
        Cover.SKATE -> Art(R.drawable.cover_skate, R.drawable.thumb_skate, 0xFF332137, 0xFFF1644A,
            R.drawable.breeze_skate, R.drawable.breeze_skate_home, R.drawable.breeze_skate_tap, R.raw.subject_skate)
        Cover.ARCADE -> Art(R.drawable.cover_arcade, R.drawable.thumb_arcade, 0xFFF0F1FF, 0xFFA887FA,
            R.drawable.breeze_arcade, R.drawable.breeze_arcade_home, R.drawable.breeze_arcade_tap, R.raw.subject_arcade)
        Cover.SAX -> Art(R.drawable.cover_sax, R.drawable.thumb_sax, 0xFFFFF3D2, 0xFFF4AD4D,
            R.drawable.breeze_sax, R.drawable.breeze_sax_home, R.drawable.breeze_sax_tap, R.raw.subject_sax)
        Cover.CAMERA -> Art(R.drawable.cover_camera, R.drawable.thumb_camera, 0xFF382F26, 0xFFC88F56,
            R.drawable.breeze_camera, R.drawable.breeze_camera_home, R.drawable.breeze_camera_tap, R.raw.subject_camera)
        Cover.BIKEJUMP -> Art(R.drawable.cover_bikejump, R.drawable.thumb_bikejump, 0xFF0D2A43, 0xFF1D88B1,
            R.drawable.breeze_bikejump, R.drawable.breeze_bikejump_home, R.drawable.breeze_bikejump_tap, R.raw.subject_bikejump)
        Cover.TENBEAT -> Art(R.drawable.cover_tenbeat, R.drawable.thumb_tenbeat, 0xFF3F2345, 0xFFE95687,
            R.drawable.breeze_tenbeat, R.drawable.breeze_tenbeat_home, R.drawable.breeze_tenbeat_tap, R.raw.subject_tenbeat)
        Cover.KITE -> Art(R.drawable.cover_kite, R.drawable.thumb_kite, 0xFF143452, 0xFF27AEC0,
            R.drawable.breeze_kite, R.drawable.breeze_kite_home, R.drawable.breeze_kite_tap, R.raw.subject_kite)
        Cover.CLIMB -> Art(R.drawable.cover_climb, R.drawable.thumb_climb, 0xFF362039, 0xFFF87658,
            R.drawable.breeze_climb, R.drawable.breeze_climb_home, R.drawable.breeze_climb_tap, R.raw.subject_climb)
        Cover.POOL -> Art(R.drawable.cover_pool, R.drawable.thumb_pool, 0xFF053446, 0xFF27B2BA,
            R.drawable.breeze_pool, R.drawable.breeze_pool_home, R.drawable.breeze_pool_tap, R.raw.subject_pool)
        Cover.BALLERINA -> Art(R.drawable.cover_ballerina, R.drawable.thumb_ballerina, 0xFFFFEEFD, 0xFFBB8CB8,
            R.drawable.breeze_ballerina, R.drawable.breeze_ballerina_home, R.drawable.breeze_ballerina_tap, R.raw.subject_ballerina)
        Cover.PRISM -> Art(R.drawable.cover_prism, R.drawable.thumb_prism, 0xFFF0FAFF, 0xFF72C4E9,
            R.drawable.breeze_prism, R.drawable.breeze_prism_home, R.drawable.breeze_prism_tap, R.raw.subject_prism)
        Cover.GEODE -> Art(R.drawable.cover_geode, R.drawable.thumb_geode, 0xFFFCF2FF, 0xFFB38CDF,
            R.drawable.breeze_geode, R.drawable.breeze_geode_home, R.drawable.breeze_geode_tap, R.raw.subject_geode)
        Cover.RIBBON -> Art(R.drawable.cover_ribbon, R.drawable.thumb_ribbon, 0xFF381B34, 0xFFE84668,
            R.drawable.breeze_ribbon, R.drawable.breeze_ribbon_home, R.drawable.breeze_ribbon_tap, R.raw.subject_ribbon)
        Cover.INKDROP -> Art(R.drawable.cover_inkdrop, R.drawable.thumb_inkdrop, 0xFF141E43, 0xFF4B77CA,
            R.drawable.breeze_inkdrop, R.drawable.breeze_inkdrop_home, R.drawable.breeze_inkdrop_tap, R.raw.subject_inkdrop)
        Cover.PORCH -> Art(R.drawable.cover_porch, R.drawable.thumb_porch, 0xFF5D2E1F, 0xFFDB7853,
            R.drawable.breeze_porch, R.drawable.breeze_porch_home, R.drawable.breeze_porch_tap, R.raw.subject_porch)
        Cover.SUMI -> Art(R.drawable.cover_sumi, R.drawable.thumb_sumi, 0xFFFFF5D8, 0xFFD9AF50,
            R.drawable.breeze_sumi, R.drawable.breeze_sumi_home, R.drawable.breeze_sumi_tap, R.raw.subject_sumi)
        Cover.FOAM -> Art(R.drawable.cover_foam, R.drawable.thumb_foam, 0xFFF1FBFF, 0xFF3AB4C2,
            R.drawable.breeze_foam, R.drawable.breeze_foam_home, R.drawable.breeze_foam_tap, R.raw.subject_foam)
        Cover.ORIGAMI -> Art(R.drawable.cover_origami, R.drawable.thumb_origami, 0xFF213237, 0xFF75BCB7,
            R.drawable.breeze_origami, R.drawable.breeze_origami_home, R.drawable.breeze_origami_tap, R.raw.subject_origami)
        Cover.BUBBLEGUM -> Art(R.drawable.cover_bubblegum, R.drawable.thumb_bubblegum, 0xFFFFF6FE, 0xFF95ABE9,
            R.drawable.breeze_bubblegum, R.drawable.breeze_bubblegum_home, R.drawable.breeze_bubblegum_tap, R.raw.subject_bubblegum)
        Cover.ZEN -> Art(R.drawable.cover_zen, R.drawable.thumb_zen, 0xFF223639, 0xFF789E9E,
            R.drawable.breeze_zen, R.drawable.breeze_zen_home, R.drawable.breeze_zen_tap, R.raw.subject_zen)
    }
}

val Cover.art: Int get() = library.getValue(this).full
val Cover.thumb: Int get() = library.getValue(this).thumb
val Cover.ink: Color get() = library.getValue(this).ink
internal val Cover.reflection: Color get() = library.getValue(this).reflection
internal val Cover.widgetDrawing: WidgetDrawing get() = library.getValue(this).drawing

@get:RawRes internal val Cover.subjectResource: Int get() = library.getValue(this).subject
