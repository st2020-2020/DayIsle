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
        // BEGIN ATLAS_2 ART
        Cover.LIONDANCE -> Art(R.drawable.cover_liondance, R.drawable.thumb_liondance, 0xFFFFF1CB, 0xFFFFB451,
            R.drawable.breeze_liondance, R.drawable.breeze_liondance_home, R.drawable.breeze_liondance_tap, R.raw.subject_liondance)
        Cover.LOTUSLIGHT -> Art(R.drawable.cover_lotuslight, R.drawable.thumb_lotuslight, 0xFFFEF5CD, 0xFFECB73C,
            R.drawable.breeze_lotuslight, R.drawable.breeze_lotuslight_home, R.drawable.breeze_lotuslight_tap, R.raw.subject_lotuslight)
        Cover.REEDWRAP -> Art(R.drawable.cover_reedwrap, R.drawable.thumb_reedwrap, 0xFF253C26, 0xFF85BB72,
            R.drawable.breeze_reedwrap, R.drawable.breeze_reedwrap_home, R.drawable.breeze_reedwrap_tap, R.raw.subject_reedwrap)
        Cover.SHUTTLE -> Art(R.drawable.cover_shuttle, R.drawable.thumb_shuttle, 0xFFFDF2E1, 0xFFF0A4DA,
            R.drawable.breeze_shuttle, R.drawable.breeze_shuttle_home, R.drawable.breeze_shuttle_tap, R.raw.subject_shuttle)
        Cover.MOONCAKE -> Art(R.drawable.cover_mooncake, R.drawable.thumb_mooncake, 0xFF6A361C, 0xFFE9A84B,
            R.drawable.breeze_mooncake, R.drawable.breeze_mooncake_home, R.drawable.breeze_mooncake_tap, R.raw.subject_mooncake)
        Cover.WINDBELL -> Art(R.drawable.cover_windbell, R.drawable.thumb_windbell, 0xFF153F52, 0xFF58AECE,
            R.drawable.breeze_windbell, R.drawable.breeze_windbell_home, R.drawable.breeze_windbell_tap, R.raw.subject_windbell)
        Cover.SKYWISH -> Art(R.drawable.cover_skywish, R.drawable.thumb_skywish, 0xFFFFEFCE, 0xFFFF9A44,
            R.drawable.breeze_skywish, R.drawable.breeze_skywish_home, R.drawable.breeze_skywish_tap, R.raw.subject_skywish)
        Cover.PUMPKIN -> Art(R.drawable.cover_pumpkin, R.drawable.thumb_pumpkin, 0xFFFFF4DA, 0xFFFF9751,
            R.drawable.breeze_pumpkin, R.drawable.breeze_pumpkin_home, R.drawable.breeze_pumpkin_tap, R.raw.subject_pumpkin)
        Cover.SNOWGLOBE -> Art(R.drawable.cover_snowglobe, R.drawable.thumb_snowglobe, 0xFF183953, 0xFF6CAAD7,
            R.drawable.breeze_snowglobe, R.drawable.breeze_snowglobe_home, R.drawable.breeze_snowglobe_tap, R.raw.subject_snowglobe)
        Cover.TOAST -> Art(R.drawable.cover_toast, R.drawable.thumb_toast, 0xFFFFEECA, 0xFFFFC257,
            R.drawable.breeze_toast, R.drawable.breeze_toast_home, R.drawable.breeze_toast_tap, R.raw.subject_toast)
        Cover.TURTLE -> Art(R.drawable.cover_turtle, R.drawable.thumb_turtle, 0xFFE8FFF7, 0xFF53D8BB,
            R.drawable.breeze_turtle, R.drawable.breeze_turtle_home, R.drawable.breeze_turtle_tap, R.raw.subject_turtle)
        Cover.NAUTILUS -> Art(R.drawable.cover_nautilus, R.drawable.thumb_nautilus, 0xFF4A2118, 0xFFDA7749,
            R.drawable.breeze_nautilus, R.drawable.breeze_nautilus_home, R.drawable.breeze_nautilus_tap, R.raw.subject_nautilus)
        Cover.SEAHORSE -> Art(R.drawable.cover_seahorse, R.drawable.thumb_seahorse, 0xFFFFF2D8, 0xFFFD8864,
            R.drawable.breeze_seahorse, R.drawable.breeze_seahorse_home, R.drawable.breeze_seahorse_tap, R.raw.subject_seahorse)
        Cover.OCTOPUS -> Art(R.drawable.cover_octopus, R.drawable.thumb_octopus, 0xFF573036, 0xFFF86453,
            R.drawable.breeze_octopus, R.drawable.breeze_octopus_home, R.drawable.breeze_octopus_tap, R.raw.subject_octopus)
        Cover.DOLPHIN -> Art(R.drawable.cover_dolphin, R.drawable.thumb_dolphin, 0xFF101A2A, 0xFFF75B47,
            R.drawable.breeze_dolphin, R.drawable.breeze_dolphin_home, R.drawable.breeze_dolphin_tap, R.raw.subject_dolphin)
        Cover.HERMIT -> Art(R.drawable.cover_hermit, R.drawable.thumb_hermit, 0xFF172F49, 0xFFEB563E,
            R.drawable.breeze_hermit, R.drawable.breeze_hermit_home, R.drawable.breeze_hermit_tap, R.raw.subject_hermit)
        Cover.SEALPUP -> Art(R.drawable.cover_sealpup, R.drawable.thumb_sealpup, 0xFF173051, 0xFF549ACC,
            R.drawable.breeze_sealpup, R.drawable.breeze_sealpup_home, R.drawable.breeze_sealpup_tap, R.raw.subject_sealpup)
        Cover.SQUID -> Art(R.drawable.cover_squid, R.drawable.thumb_squid, 0xFFECF6FF, 0xFF4DF3FD,
            R.drawable.breeze_squid, R.drawable.breeze_squid_home, R.drawable.breeze_squid_tap, R.raw.subject_squid)
        Cover.PEARLCLAM -> Art(R.drawable.cover_pearlclam, R.drawable.thumb_pearlclam, 0xFF5A2843, 0xFFD26086,
            R.drawable.breeze_pearlclam, R.drawable.breeze_pearlclam_home, R.drawable.breeze_pearlclam_tap, R.raw.subject_pearlclam)
        Cover.LIONFISH -> Art(R.drawable.cover_lionfish, R.drawable.thumb_lionfish, 0xFF0A3733, 0xFFDF574B,
            R.drawable.breeze_lionfish, R.drawable.breeze_lionfish_home, R.drawable.breeze_lionfish_tap, R.raw.subject_lionfish)
        Cover.SURPRISE -> Art(R.drawable.cover_surprise, R.drawable.thumb_surprise, 0xFF432057, 0xFFD43671,
            R.drawable.breeze_surprise, R.drawable.breeze_surprise_home, R.drawable.breeze_surprise_tap, R.raw.subject_surprise)
        Cover.VOWS -> Art(R.drawable.cover_vows, R.drawable.thumb_vows, 0xFFFFEDD7, 0xFFF3B763,
            R.drawable.breeze_vows, R.drawable.breeze_vows_home, R.drawable.breeze_vows_tap, R.raw.subject_vows)
        Cover.MOVINGDAY -> Art(R.drawable.cover_movingday, R.drawable.thumb_movingday, 0xFF16433E, 0xFFCB642F,
            R.drawable.breeze_movingday, R.drawable.breeze_movingday_home, R.drawable.breeze_movingday_tap, R.raw.subject_movingday)
        Cover.PENCIL -> Art(R.drawable.cover_pencil, R.drawable.thumb_pencil, 0xFF232C56, 0xFFD34439,
            R.drawable.breeze_pencil, R.drawable.breeze_pencil_home, R.drawable.breeze_pencil_tap, R.raw.subject_pencil)
        Cover.COMPASS -> Art(R.drawable.cover_compass, R.drawable.thumb_compass, 0xFFFFE6B0, 0xFFF0A259,
            R.drawable.breeze_compass, R.drawable.breeze_compass_home, R.drawable.breeze_compass_tap, R.raw.subject_compass)
        Cover.PANCAKES -> Art(R.drawable.cover_pancakes, R.drawable.thumb_pancakes, 0xFF532323, 0xFFC74619,
            R.drawable.breeze_pancakes, R.drawable.breeze_pancakes_home, R.drawable.breeze_pancakes_tap, R.raw.subject_pancakes)
        Cover.PIGGY -> Art(R.drawable.cover_piggy, R.drawable.thumb_piggy, 0xFF411936, 0xFFAE2A5E,
            R.drawable.breeze_piggy, R.drawable.breeze_piggy_home, R.drawable.breeze_piggy_tap, R.raw.subject_piggy)
        Cover.MUSICBOX -> Art(R.drawable.cover_musicbox, R.drawable.thumb_musicbox, 0xFFFFEDCC, 0xFFFFC770,
            R.drawable.breeze_musicbox, R.drawable.breeze_musicbox_home, R.drawable.breeze_musicbox_tap, R.raw.subject_musicbox)
        Cover.RECITAL -> Art(R.drawable.cover_recital, R.drawable.thumb_recital, 0xFFFFF2E6, 0xFFFE9474,
            R.drawable.breeze_recital, R.drawable.breeze_recital_home, R.drawable.breeze_recital_tap, R.raw.subject_recital)
        Cover.SWANS -> Art(R.drawable.cover_swans, R.drawable.thumb_swans, 0xFF592441, 0xFFC75C5B,
            R.drawable.breeze_swans, R.drawable.breeze_swans_home, R.drawable.breeze_swans_tap, R.raw.subject_swans)
        Cover.CUCKOO -> Art(R.drawable.cover_cuckoo, R.drawable.thumb_cuckoo, 0xFF482714, 0xFFDA7F3C,
            R.drawable.breeze_cuckoo, R.drawable.breeze_cuckoo_home, R.drawable.breeze_cuckoo_tap, R.raw.subject_cuckoo)
        Cover.TYPECASE -> Art(R.drawable.cover_typecase, R.drawable.thumb_typecase, 0xFF163937, 0xFF62B6A5,
            R.drawable.breeze_typecase, R.drawable.breeze_typecase_home, R.drawable.breeze_typecase_tap, R.raw.subject_typecase)
        Cover.SEWING -> Art(R.drawable.cover_sewing, R.drawable.thumb_sewing, 0xFFFEF1D2, 0xFFF6B454,
            R.drawable.breeze_sewing, R.drawable.breeze_sewing_home, R.drawable.breeze_sewing_tap, R.raw.subject_sewing)
        Cover.WHEEL -> Art(R.drawable.cover_wheel, R.drawable.thumb_wheel, 0xFFFFF4D8, 0xFFF5A778,
            R.drawable.breeze_wheel, R.drawable.breeze_wheel_home, R.drawable.breeze_wheel_tap, R.raw.subject_wheel)
        Cover.CINEMA -> Art(R.drawable.cover_cinema, R.drawable.thumb_cinema, 0xFFFAF4DF, 0xFFECA058,
            R.drawable.breeze_cinema, R.drawable.breeze_cinema_home, R.drawable.breeze_cinema_tap, R.raw.subject_cinema)
        Cover.SQUEEZEBOX -> Art(R.drawable.cover_squeezebox, R.drawable.thumb_squeezebox, 0xFF541F36, 0xFFDD6189,
            R.drawable.breeze_squeezebox, R.drawable.breeze_squeezebox_home, R.drawable.breeze_squeezebox_tap, R.raw.subject_squeezebox)
        Cover.TINBOT -> Art(R.drawable.cover_tinbot, R.drawable.thumb_tinbot, 0xFF15263A, 0xFF5698C6,
            R.drawable.breeze_tinbot, R.drawable.breeze_tinbot_home, R.drawable.breeze_tinbot_tap, R.raw.subject_tinbot)
        Cover.MOBILE -> Art(R.drawable.cover_mobile, R.drawable.thumb_mobile, 0xFF253137, 0xFFEB6A37,
            R.drawable.breeze_mobile, R.drawable.breeze_mobile_home, R.drawable.breeze_mobile_tap, R.raw.subject_mobile)
        Cover.GLASSROSE -> Art(R.drawable.cover_glassrose, R.drawable.thumb_glassrose, 0xFFFAEEE4, 0xFFF7A97C,
            R.drawable.breeze_glassrose, R.drawable.breeze_glassrose_home, R.drawable.breeze_glassrose_tap, R.raw.subject_glassrose)
        Cover.MARBLEPATH -> Art(R.drawable.cover_marblepath, R.drawable.thumb_marblepath, 0xFF173746, 0xFF58AC8D,
            R.drawable.breeze_marblepath, R.drawable.breeze_marblepath_home, R.drawable.breeze_marblepath_tap, R.raw.subject_marblepath)
        Cover.ISTANBUL -> Art(R.drawable.cover_istanbul, R.drawable.thumb_istanbul, 0xFF213B5F, 0xFF2ABAB8,
            R.drawable.breeze_istanbul, R.drawable.breeze_istanbul_home, R.drawable.breeze_istanbul_tap, R.raw.subject_istanbul)
        Cover.MONTMARTRE -> Art(R.drawable.cover_montmartre, R.drawable.thumb_montmartre, 0xFF552234, 0xFFDC6B51,
            R.drawable.breeze_montmartre, R.drawable.breeze_montmartre_home, R.drawable.breeze_montmartre_tap, R.raw.subject_montmartre)
        Cover.OSAKA -> Art(R.drawable.cover_osaka, R.drawable.thumb_osaka, 0xFFFFECD4, 0xFFFF765B,
            R.drawable.breeze_osaka, R.drawable.breeze_osaka_home, R.drawable.breeze_osaka_tap, R.raw.subject_osaka)
        Cover.MARRAKECH -> Art(R.drawable.cover_marrakech, R.drawable.thumb_marrakech, 0xFFF3E3AA, 0xFF42C8AC,
            R.drawable.breeze_marrakech, R.drawable.breeze_marrakech_home, R.drawable.breeze_marrakech_tap, R.raw.subject_marrakech)
        Cover.AMSTERDAM -> Art(R.drawable.cover_amsterdam, R.drawable.thumb_amsterdam, 0xFF263345, 0xFFD5663B,
            R.drawable.breeze_amsterdam, R.drawable.breeze_amsterdam_home, R.drawable.breeze_amsterdam_tap, R.raw.subject_amsterdam)
        Cover.LONDON -> Art(R.drawable.cover_london, R.drawable.thumb_london, 0xFFF4E6FB, 0xFFFFA3A2,
            R.drawable.breeze_london, R.drawable.breeze_london_home, R.drawable.breeze_london_tap, R.raw.subject_london)
        Cover.HIMEJI -> Art(R.drawable.cover_himeji, R.drawable.thumb_himeji, 0xFF132646, 0xFFE55730,
            R.drawable.breeze_himeji, R.drawable.breeze_himeji_home, R.drawable.breeze_himeji_tap, R.raw.subject_himeji)
        Cover.JAIPUR -> Art(R.drawable.cover_jaipur, R.drawable.thumb_jaipur, 0xFF5C203D, 0xFFDD3B57,
            R.drawable.breeze_jaipur, R.drawable.breeze_jaipur_home, R.drawable.breeze_jaipur_tap, R.raw.subject_jaipur)
        Cover.DUBAI -> Art(R.drawable.cover_dubai, R.drawable.thumb_dubai, 0xFF453125, 0xFFBA632B,
            R.drawable.breeze_dubai, R.drawable.breeze_dubai_home, R.drawable.breeze_dubai_tap, R.raw.subject_dubai)
        Cover.XIAN -> Art(R.drawable.cover_xian, R.drawable.thumb_xian, 0xFFF9E2BD, 0xFFF95731,
            R.drawable.breeze_xian, R.drawable.breeze_xian_home, R.drawable.breeze_xian_tap, R.raw.subject_xian)
        Cover.SNOWOWL -> Art(R.drawable.cover_snowowl, R.drawable.thumb_snowowl, 0xFFF6F9FF, 0xFF8ECAF8,
            R.drawable.breeze_snowowl, R.drawable.breeze_snowowl_home, R.drawable.breeze_snowowl_tap, R.raw.subject_snowowl)
        Cover.SQUIRREL -> Art(R.drawable.cover_squirrel, R.drawable.thumb_squirrel, 0xFF59321B, 0xFFC54A18,
            R.drawable.breeze_squirrel, R.drawable.breeze_squirrel_home, R.drawable.breeze_squirrel_tap, R.raw.subject_squirrel)
        Cover.KOALA -> Art(R.drawable.cover_koala, R.drawable.thumb_koala, 0xFF244040, 0xFF417E76,
            R.drawable.breeze_koala, R.drawable.breeze_koala_home, R.drawable.breeze_koala_tap, R.raw.subject_koala)
        Cover.GIRAFFE -> Art(R.drawable.cover_giraffe, R.drawable.thumb_giraffe, 0xFF442426, 0xFFA44C1E,
            R.drawable.breeze_giraffe, R.drawable.breeze_giraffe_home, R.drawable.breeze_giraffe_tap, R.raw.subject_giraffe)
        Cover.TIGER -> Art(R.drawable.cover_tiger, R.drawable.thumb_tiger, 0xFF1F393B, 0xFFB34B1C,
            R.drawable.breeze_tiger, R.drawable.breeze_tiger_home, R.drawable.breeze_tiger_tap, R.raw.subject_tiger)
        Cover.HEDGEHOG -> Art(R.drawable.cover_hedgehog, R.drawable.thumb_hedgehog, 0xFFFFF0D0, 0xFFF5AE72,
            R.drawable.breeze_hedgehog, R.drawable.breeze_hedgehog_home, R.drawable.breeze_hedgehog_tap, R.raw.subject_hedgehog)
        Cover.RACCOON -> Art(R.drawable.cover_raccoon, R.drawable.thumb_raccoon, 0xFF273A56, 0xFFC63C55,
            R.drawable.breeze_raccoon, R.drawable.breeze_raccoon_home, R.drawable.breeze_raccoon_tap, R.raw.subject_raccoon)
        Cover.HUMMINGBIRD -> Art(R.drawable.cover_hummingbird, R.drawable.thumb_hummingbird, 0xFFEFFFF2, 0xFFF5AA91,
            R.drawable.breeze_hummingbird, R.drawable.breeze_hummingbird_home, R.drawable.breeze_hummingbird_tap, R.raw.subject_hummingbird)
        Cover.TREEFROG -> Art(R.drawable.cover_treefrog, R.drawable.thumb_treefrog, 0xFF193255, 0xFF476B12,
            R.drawable.breeze_treefrog, R.drawable.breeze_treefrog_home, R.drawable.breeze_treefrog_tap, R.raw.subject_treefrog)
        Cover.SAIGA -> Art(R.drawable.cover_saiga, R.drawable.thumb_saiga, 0xFF542D2A, 0xFFB4581D,
            R.drawable.breeze_saiga, R.drawable.breeze_saiga_home, R.drawable.breeze_saiga_tap, R.raw.subject_saiga)
        Cover.DUNK -> Art(R.drawable.cover_dunk, R.drawable.thumb_dunk, 0xFFFCEFC9, 0xFFFF8044,
            R.drawable.breeze_dunk, R.drawable.breeze_dunk_home, R.drawable.breeze_dunk_tap, R.raw.subject_dunk)
        Cover.FENCING -> Art(R.drawable.cover_fencing, R.drawable.thumb_fencing, 0xFF162A3E, 0xFFA44429,
            R.drawable.breeze_fencing, R.drawable.breeze_fencing_home, R.drawable.breeze_fencing_tap, R.raw.subject_fencing)
        Cover.HOOP -> Art(R.drawable.cover_hoop, R.drawable.thumb_hoop, 0xFFF3F1C9, 0xFFF3BF61,
            R.drawable.breeze_hoop, R.drawable.breeze_hoop_home, R.drawable.breeze_hoop_tap, R.raw.subject_hoop)
        Cover.HARPIST -> Art(R.drawable.cover_harpist, R.drawable.thumb_harpist, 0xFF473038, 0xFFAA481B,
            R.drawable.breeze_harpist, R.drawable.breeze_harpist_home, R.drawable.breeze_harpist_tap, R.raw.subject_harpist)
        Cover.CONDUCTOR -> Art(R.drawable.cover_conductor, R.drawable.thumb_conductor, 0xFFF9F1CF, 0xFFF2BE74,
            R.drawable.breeze_conductor, R.drawable.breeze_conductor_home, R.drawable.breeze_conductor_tap, R.raw.subject_conductor)
        Cover.ARCHERY -> Art(R.drawable.cover_archery, R.drawable.thumb_archery, 0xFF302C4C, 0xFFA63E2A,
            R.drawable.breeze_archery, R.drawable.breeze_archery_home, R.drawable.breeze_archery_tap, R.raw.subject_archery)
        Cover.GOALIE -> Art(R.drawable.cover_goalie, R.drawable.thumb_goalie, 0xFFF5FFF5, 0xFFFFE14B,
            R.drawable.breeze_goalie, R.drawable.breeze_goalie_home, R.drawable.breeze_goalie_tap, R.raw.subject_goalie)
        Cover.HOCKEY -> Art(R.drawable.cover_hockey, R.drawable.thumb_hockey, 0xFF12293D, 0xFFAF391D,
            R.drawable.breeze_hockey, R.drawable.breeze_hockey_home, R.drawable.breeze_hockey_tap, R.raw.subject_hockey)
        Cover.BOXER -> Art(R.drawable.cover_boxer, R.drawable.thumb_boxer, 0xFF37213D, 0xFFBC281C,
            R.drawable.breeze_boxer, R.drawable.breeze_boxer_home, R.drawable.breeze_boxer_tap, R.raw.subject_boxer)
        Cover.MAGICIAN -> Art(R.drawable.cover_magician, R.drawable.thumb_magician, 0xFFFFF2DE, 0xFFFAAFD5,
            R.drawable.breeze_magician, R.drawable.breeze_magician_home, R.drawable.breeze_magician_tap, R.raw.subject_magician)
        Cover.QILIN -> Art(R.drawable.cover_qilin, R.drawable.thumb_qilin, 0xFFF1FCE5, 0xFFC5E5AD,
            R.drawable.breeze_qilin, R.drawable.breeze_qilin_home, R.drawable.breeze_qilin_tap, R.raw.subject_qilin)
        Cover.ROC -> Art(R.drawable.cover_roc, R.drawable.thumb_roc, 0xFF482B44, 0xFFA54F23,
            R.drawable.breeze_roc, R.drawable.breeze_roc_home, R.drawable.breeze_roc_tap, R.raw.subject_roc)
        Cover.MOONFOX -> Art(R.drawable.cover_moonfox, R.drawable.thumb_moonfox, 0xFFFFF1F3, 0xFFE2B6FB,
            R.drawable.breeze_moonfox, R.drawable.breeze_moonfox_home, R.drawable.breeze_moonfox_tap, R.raw.subject_moonfox)
        Cover.LAMASSU -> Art(R.drawable.cover_lamassu, R.drawable.thumb_lamassu, 0xFFFFEFCF, 0xFFF3BA6C,
            R.drawable.breeze_lamassu, R.drawable.breeze_lamassu_home, R.drawable.breeze_lamassu_tap, R.raw.subject_lamassu)
        Cover.CARPDRAGON -> Art(R.drawable.cover_carpdragon, R.drawable.thumb_carpdragon, 0xFF411914, 0xFFCB351C,
            R.drawable.breeze_carpdragon, R.drawable.breeze_carpdragon_home, R.drawable.breeze_carpdragon_tap, R.raw.subject_carpdragon)
        Cover.CLOUDRAM -> Art(R.drawable.cover_cloudram, R.drawable.thumb_cloudram, 0xFF213453, 0xFF975131,
            R.drawable.breeze_cloudram, R.drawable.breeze_cloudram_home, R.drawable.breeze_cloudram_tap, R.raw.subject_cloudram)
        Cover.MOONELK -> Art(R.drawable.cover_moonelk, R.drawable.thumb_moonelk, 0xFFFFF2D5, 0xFFFFA95A,
            R.drawable.breeze_moonelk, R.drawable.breeze_moonelk_home, R.drawable.breeze_moonelk_tap, R.raw.subject_moonelk)
        Cover.SANDWYRM -> Art(R.drawable.cover_sandwyrm, R.drawable.thumb_sandwyrm, 0xFF4D1D35, 0xFF9D4619,
            R.drawable.breeze_sandwyrm, R.drawable.breeze_sandwyrm_home, R.drawable.breeze_sandwyrm_tap, R.raw.subject_sandwyrm)
        Cover.ORACLE -> Art(R.drawable.cover_oracle, R.drawable.thumb_oracle, 0xFF2B3B36, 0xFF557042,
            R.drawable.breeze_oracle, R.drawable.breeze_oracle_home, R.drawable.breeze_oracle_tap, R.raw.subject_oracle)
        Cover.WICKLING -> Art(R.drawable.cover_wickling, R.drawable.thumb_wickling, 0xFFFFECDE, 0xFFFF9264,
            R.drawable.breeze_wickling, R.drawable.breeze_wickling_home, R.drawable.breeze_wickling_tap, R.raw.subject_wickling)
        Cover.THAW -> Art(R.drawable.cover_thaw, R.drawable.thumb_thaw, 0xFF17344D, 0xFFC87813,
            R.drawable.breeze_thaw, R.drawable.breeze_thaw_home, R.drawable.breeze_thaw_tap, R.raw.subject_thaw)
        Cover.LADYBUG -> Art(R.drawable.cover_ladybug, R.drawable.thumb_ladybug, 0xFF513428, 0xFFB62D1C,
            R.drawable.breeze_ladybug, R.drawable.breeze_ladybug_home, R.drawable.breeze_ladybug_tap, R.raw.subject_ladybug)
        Cover.SWALLOW -> Art(R.drawable.cover_swallow, R.drawable.thumb_swallow, 0xFF1A403F, 0xFFC44B38,
            R.drawable.breeze_swallow, R.drawable.breeze_swallow_home, R.drawable.breeze_swallow_tap, R.raw.subject_swallow)
        Cover.TEATIP -> Art(R.drawable.cover_teatip, R.drawable.thumb_teatip, 0xFF163C2D, 0xFF508025,
            R.drawable.breeze_teatip, R.drawable.breeze_teatip_home, R.drawable.breeze_teatip_tap, R.raw.subject_teatip)
        Cover.CRAB -> Art(R.drawable.cover_crab, R.drawable.thumb_crab, 0xFFFAF5D9, 0xFFFFA050,
            R.drawable.breeze_crab, R.drawable.breeze_crab_home, R.drawable.breeze_crab_tap, R.raw.subject_crab)
        Cover.CICADA -> Art(R.drawable.cover_cicada, R.drawable.thumb_cicada, 0xFFF8F0D4, 0xFFD8B167,
            R.drawable.breeze_cicada, R.drawable.breeze_cicada_home, R.drawable.breeze_cicada_tap, R.raw.subject_cicada)
        Cover.DEWWEB -> Art(R.drawable.cover_dewweb, R.drawable.thumb_dewweb, 0xFFFFF5DA, 0xFFA4E1E0,
            R.drawable.breeze_dewweb, R.drawable.breeze_dewweb_home, R.drawable.breeze_dewweb_tap, R.raw.subject_dewweb)
        Cover.HARVEST -> Art(R.drawable.cover_harvest, R.drawable.thumb_harvest, 0xFF573321, 0xFFB45916,
            R.drawable.breeze_harvest, R.drawable.breeze_harvest_home, R.drawable.breeze_harvest_tap, R.raw.subject_harvest)
        Cover.PERSIMMON -> Art(R.drawable.cover_persimmon, R.drawable.thumb_persimmon, 0xFF47352E, 0xFFBB4224,
            R.drawable.breeze_persimmon, R.drawable.breeze_persimmon_home, R.drawable.breeze_persimmon_tap, R.raw.subject_persimmon)
        Cover.STOAT -> Art(R.drawable.cover_stoat, R.drawable.thumb_stoat, 0xFF10364A, 0xFF1E6995,
            R.drawable.breeze_stoat, R.drawable.breeze_stoat_home, R.drawable.breeze_stoat_tap, R.raw.subject_stoat)
        Cover.BIPLANE -> Art(R.drawable.cover_biplane, R.drawable.thumb_biplane, 0xFF0E2B41, 0xFFF04836,
            R.drawable.breeze_biplane, R.drawable.breeze_biplane_home, R.drawable.breeze_biplane_tap, R.raw.subject_biplane)
        Cover.CABLECAR -> Art(R.drawable.cover_cablecar, R.drawable.thumb_cablecar, 0xFF283242, 0xFFF17B39,
            R.drawable.breeze_cablecar, R.drawable.breeze_cablecar_home, R.drawable.breeze_cablecar_tap, R.raw.subject_cablecar)
        Cover.OUTRIGGER -> Art(R.drawable.cover_outrigger, R.drawable.thumb_outrigger, 0xFF451D30, 0xFFE5593D,
            R.drawable.breeze_outrigger, R.drawable.breeze_outrigger_home, R.drawable.breeze_outrigger_tap, R.raw.subject_outrigger)
        Cover.SUBMARINE -> Art(R.drawable.cover_submarine, R.drawable.thumb_submarine, 0xFFD9F6F5, 0xFF19D3C4,
            R.drawable.breeze_submarine, R.drawable.breeze_submarine_home, R.drawable.breeze_submarine_tap, R.raw.subject_submarine)
        Cover.SCOOTER -> Art(R.drawable.cover_scooter, R.drawable.thumb_scooter, 0xFF233F42, 0xFFDF552E,
            R.drawable.breeze_scooter, R.drawable.breeze_scooter_home, R.drawable.breeze_scooter_tap, R.raw.subject_scooter)
        Cover.CAMPER -> Art(R.drawable.cover_camper, R.drawable.thumb_camper, 0xFFF2E6C9, 0xFFFDA23D,
            R.drawable.breeze_camper, R.drawable.breeze_camper_home, R.drawable.breeze_camper_tap, R.raw.subject_camper)
        Cover.MOONBUGGY -> Art(R.drawable.cover_moonbuggy, R.drawable.thumb_moonbuggy, 0xFFEDF5FE, 0xFF6AD8FF,
            R.drawable.breeze_moonbuggy, R.drawable.breeze_moonbuggy_home, R.drawable.breeze_moonbuggy_tap, R.raw.subject_moonbuggy)
        Cover.DOGSLED -> Art(R.drawable.cover_dogsled, R.drawable.thumb_dogsled, 0xFF273252, 0xFFD24834,
            R.drawable.breeze_dogsled, R.drawable.breeze_dogsled_home, R.drawable.breeze_dogsled_tap, R.raw.subject_dogsled)
        Cover.RIVERBOAT -> Art(R.drawable.cover_riverboat, R.drawable.thumb_riverboat, 0xFF3A2633, 0xFFC63F35,
            R.drawable.breeze_riverboat, R.drawable.breeze_riverboat_home, R.drawable.breeze_riverboat_tap, R.raw.subject_riverboat)
        Cover.HELICOPTER -> Art(R.drawable.cover_helicopter, R.drawable.thumb_helicopter, 0xFF173541, 0xFFEC6817,
            R.drawable.breeze_helicopter, R.drawable.breeze_helicopter_home, R.drawable.breeze_helicopter_tap, R.raw.subject_helicopter)
        // END ATLAS_2 ART
    }
}

val Cover.art: Int get() = library.getValue(this).full
val Cover.thumb: Int get() = library.getValue(this).thumb
val Cover.ink: Color get() = library.getValue(this).ink
internal val Cover.reflection: Color get() = library.getValue(this).reflection
internal val Cover.widgetDrawing: WidgetDrawing get() = library.getValue(this).drawing

@get:RawRes internal val Cover.subjectResource: Int get() = library.getValue(this).subject
