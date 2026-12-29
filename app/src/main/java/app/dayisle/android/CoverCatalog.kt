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
        // BEGIN ATLAS_3 ART
        Cover.WMPEGASUS -> Art(R.drawable.cover_wmpegasus, R.drawable.thumb_wmpegasus, 0xFF372953, 0xFFA84B72,
            R.drawable.breeze_wmpegasus, R.drawable.breeze_wmpegasus_home, R.drawable.breeze_wmpegasus_tap, R.raw.subject_wmpegasus)
        Cover.WMDREAMNET -> Art(R.drawable.cover_wmdreamnet, R.drawable.thumb_wmdreamnet, 0xFFFFF1CA, 0xFFFCB895,
            R.drawable.breeze_wmdreamnet, R.drawable.breeze_wmdreamnet_home, R.drawable.breeze_wmdreamnet_tap, R.raw.subject_wmdreamnet)
        Cover.WMDEWCAP -> Art(R.drawable.cover_wmdewcap, R.drawable.thumb_wmdewcap, 0xFFF0FDE6, 0xFFFFBD67,
            R.drawable.breeze_wmdewcap, R.drawable.breeze_wmdewcap_home, R.drawable.breeze_wmdewcap_tap, R.raw.subject_wmdewcap)
        Cover.WMQUILL -> Art(R.drawable.cover_wmquill, R.drawable.thumb_wmquill, 0xFFFFEDBD, 0xFFF2B750,
            R.drawable.breeze_wmquill, R.drawable.breeze_wmquill_home, R.drawable.breeze_wmquill_tap, R.raw.subject_wmquill)
        Cover.WMGATEWAY -> Art(R.drawable.cover_wmgateway, R.drawable.thumb_wmgateway, 0xFF3A2949, 0xFFAE5074,
            R.drawable.breeze_wmgateway, R.drawable.breeze_wmgateway_home, R.drawable.breeze_wmgateway_tap, R.raw.subject_wmgateway)
        Cover.WMAIRSHIP -> Art(R.drawable.cover_wmairship, R.drawable.thumb_wmairship, 0xFF153945, 0xFFBD5027,
            R.drawable.breeze_wmairship, R.drawable.breeze_wmairship_home, R.drawable.breeze_wmairship_tap, R.raw.subject_wmairship)
        Cover.WMNYMPH -> Art(R.drawable.cover_wmnymph, R.drawable.thumb_wmnymph, 0xFFF9F8C9, 0xFFFBA3BE,
            R.drawable.breeze_wmnymph, R.drawable.breeze_wmnymph_home, R.drawable.breeze_wmnymph_tap, R.raw.subject_wmnymph)
        Cover.WMHOURGLASS -> Art(R.drawable.cover_wmhourglass, R.drawable.thumb_wmhourglass, 0xFFFFF6DA, 0xFFFBB063,
            R.drawable.breeze_wmhourglass, R.drawable.breeze_wmhourglass_home, R.drawable.breeze_wmhourglass_tap, R.raw.subject_wmhourglass)
        Cover.WMVELVET -> Art(R.drawable.cover_wmvelvet, R.drawable.thumb_wmvelvet, 0xFF431F42, 0xFFBF4F5A,
            R.drawable.breeze_wmvelvet, R.drawable.breeze_wmvelvet_home, R.drawable.breeze_wmvelvet_tap, R.raw.subject_wmvelvet)
        Cover.WMBAT -> Art(R.drawable.cover_wmbat, R.drawable.thumb_wmbat, 0xFFFFE3E5, 0xFFD799B5,
            R.drawable.breeze_wmbat, R.drawable.breeze_wmbat_home, R.drawable.breeze_wmbat_tap, R.raw.subject_wmbat)
        Cover.MOJUNK -> Art(R.drawable.cover_mojunk, R.drawable.thumb_mojunk, 0xFF162F37, 0xFFC64024,
            R.drawable.breeze_mojunk, R.drawable.breeze_mojunk_home, R.drawable.breeze_mojunk_tap, R.raw.subject_mojunk)
        Cover.MOFALLS -> Art(R.drawable.cover_mofalls, R.drawable.thumb_mofalls, 0xFF1A3342, 0xFF137D81,
            R.drawable.breeze_mofalls, R.drawable.breeze_mofalls_home, R.drawable.breeze_mofalls_tap, R.raw.subject_mofalls)
        Cover.MOMILL -> Art(R.drawable.cover_momill, R.drawable.thumb_momill, 0xFF22392E, 0xFFB85D29,
            R.drawable.breeze_momill, R.drawable.breeze_momill_home, R.drawable.breeze_momill_tap, R.raw.subject_momill)
        Cover.MOTALONS -> Art(R.drawable.cover_motalons, R.drawable.thumb_motalons, 0xFF273040, 0xFF784738,
            R.drawable.breeze_motalons, R.drawable.breeze_motalons_home, R.drawable.breeze_motalons_tap, R.raw.subject_motalons)
        Cover.MOBEACON -> Art(R.drawable.cover_mobeacon, R.drawable.thumb_mobeacon, 0xFFFFF2D4, 0xFFFFD992,
            R.drawable.breeze_mobeacon, R.drawable.breeze_mobeacon_home, R.drawable.breeze_mobeacon_tap, R.raw.subject_mobeacon)
        Cover.MOCLIFFPINE -> Art(R.drawable.cover_mocliffpine, R.drawable.thumb_mocliffpine, 0xFF2F2A28, 0xFF855E35,
            R.drawable.breeze_mocliffpine, R.drawable.breeze_mocliffpine_home, R.drawable.breeze_mocliffpine_tap, R.raw.subject_mocliffpine)
        Cover.MOBORE -> Art(R.drawable.cover_mobore, R.drawable.thumb_mobore, 0xFF142F42, 0xFF087178,
            R.drawable.breeze_mobore, R.drawable.breeze_mobore_home, R.drawable.breeze_mobore_tap, R.raw.subject_mobore)
        Cover.MOGIBBON -> Art(R.drawable.cover_mogibbon, R.drawable.thumb_mogibbon, 0xFF303429, 0xFF96713E,
            R.drawable.breeze_mogibbon, R.drawable.breeze_mogibbon_home, R.drawable.breeze_mogibbon_tap, R.raw.subject_mogibbon)
        Cover.MOWILLOWMIST -> Art(R.drawable.cover_mowillowmist, R.drawable.thumb_mowillowmist, 0xFF193939, 0xFF408853,
            R.drawable.breeze_mowillowmist, R.drawable.breeze_mowillowmist_home, R.drawable.breeze_mowillowmist_tap, R.raw.subject_mowillowmist)
        Cover.MOMANDARINS -> Art(R.drawable.cover_momandarins, R.drawable.thumb_momandarins, 0xFF3C2430, 0xFFAE4327,
            R.drawable.breeze_momandarins, R.drawable.breeze_momandarins_home, R.drawable.breeze_momandarins_tap, R.raw.subject_momandarins)
        Cover.SFLOTUSARCH -> Art(R.drawable.cover_sflotusarch, R.drawable.thumb_sflotusarch, 0xFF203A54, 0xFF008DB0,
            R.drawable.breeze_sflotusarch, R.drawable.breeze_sflotusarch_home, R.drawable.breeze_sflotusarch_tap, R.raw.subject_sflotusarch)
        Cover.SFNIGHTSTALL -> Art(R.drawable.cover_sfnightstall, R.drawable.thumb_sfnightstall, 0xFFFFEFD1, 0xFFFF9161,
            R.drawable.breeze_sfnightstall, R.drawable.breeze_sfnightstall_home, R.drawable.breeze_sfnightstall_tap, R.raw.subject_sfnightstall)
        Cover.SFCOSMOLIFT -> Art(R.drawable.cover_sfcosmolift, R.drawable.thumb_sfcosmolift, 0xFFFFF3DE, 0xFFFFC664,
            R.drawable.breeze_sfcosmolift, R.drawable.breeze_sfcosmolift_home, R.drawable.breeze_sfcosmolift_tap, R.raw.subject_sfcosmolift)
        Cover.SFCHANNEL -> Art(R.drawable.cover_sfchannel, R.drawable.thumb_sfchannel, 0xFF24335E, 0xFFDB5B21,
            R.drawable.breeze_sfchannel, R.drawable.breeze_sfchannel_home, R.drawable.breeze_sfchannel_tap, R.raw.subject_sfchannel)
        Cover.SFROOFTOP -> Art(R.drawable.cover_sfrooftop, R.drawable.thumb_sfrooftop, 0xFFFFE9F8, 0xFFC972FC,
            R.drawable.breeze_sfrooftop, R.drawable.breeze_sfrooftop_home, R.drawable.breeze_sfrooftop_tap, R.raw.subject_sfrooftop)
        Cover.SFSKYWEAVE -> Art(R.drawable.cover_sfskyweave, R.drawable.thumb_sfskyweave, 0xFF4B2E36, 0xFF116B70,
            R.drawable.breeze_sfskyweave, R.drawable.breeze_sfskyweave_home, R.drawable.breeze_sfskyweave_tap, R.raw.subject_sfskyweave)
        Cover.SFGLASSWAY -> Art(R.drawable.cover_sfglassway, R.drawable.thumb_sfglassway, 0xFFF0F8EE, 0xFF48F4E1,
            R.drawable.breeze_sfglassway, R.drawable.breeze_sfglassway_home, R.drawable.breeze_sfglassway_tap, R.raw.subject_sfglassway)
        Cover.SFPLAZA -> Art(R.drawable.cover_sfplaza, R.drawable.thumb_sfplaza, 0xFF243331, 0xFFAE402D,
            R.drawable.breeze_sfplaza, R.drawable.breeze_sfplaza_home, R.drawable.breeze_sfplaza_tap, R.raw.subject_sfplaza)
        Cover.SFHOUSE -> Art(R.drawable.cover_sfhouse, R.drawable.thumb_sfhouse, 0xFF1B3848, 0xFFBF6B23,
            R.drawable.breeze_sfhouse, R.drawable.breeze_sfhouse_home, R.drawable.breeze_sfhouse_tap, R.raw.subject_sfhouse)
        Cover.SFMEMORY -> Art(R.drawable.cover_sfmemory, R.drawable.thumb_sfmemory, 0xFFF0F0F7, 0xFFFFA76F,
            R.drawable.breeze_sfmemory, R.drawable.breeze_sfmemory_home, R.drawable.breeze_sfmemory_tap, R.raw.subject_sfmemory)
        Cover.STSCOPE -> Art(R.drawable.cover_stscope, R.drawable.thumb_stscope, 0xFFF7F4E7, 0xFF6BD8E0,
            R.drawable.breeze_stscope, R.drawable.breeze_stscope_home, R.drawable.breeze_stscope_tap, R.raw.subject_stscope)
        Cover.STBEACON -> Art(R.drawable.cover_stbeacon, R.drawable.thumb_stbeacon, 0xFFFFF3D4, 0xFFF0AB6D,
            R.drawable.breeze_stbeacon, R.drawable.breeze_stbeacon_home, R.drawable.breeze_stbeacon_tap, R.raw.subject_stbeacon)
        Cover.STKAYAK -> Art(R.drawable.cover_stkayak, R.drawable.thumb_stkayak, 0xFFFFF6DD, 0xFF9F9DF6,
            R.drawable.breeze_stkayak, R.drawable.breeze_stkayak_home, R.drawable.breeze_stkayak_tap, R.raw.subject_stkayak)
        Cover.STGLIDER -> Art(R.drawable.cover_stglider, R.drawable.thumb_stglider, 0xFFF4F5FD, 0xFFF1A97E,
            R.drawable.breeze_stglider, R.drawable.breeze_stglider_home, R.drawable.breeze_stglider_tap, R.raw.subject_stglider)
        Cover.STSWING -> Art(R.drawable.cover_stswing, R.drawable.thumb_stswing, 0xFFFBF0DB, 0xFFECB491,
            R.drawable.breeze_stswing, R.drawable.breeze_stswing_home, R.drawable.breeze_stswing_tap, R.raw.subject_stswing)
        Cover.STERUPTION -> Art(R.drawable.cover_steruption, R.drawable.thumb_steruption, 0xFFFDF1D9, 0xFFFF8658,
            R.drawable.breeze_steruption, R.drawable.breeze_steruption_home, R.drawable.breeze_steruption_tap, R.raw.subject_steruption)
        Cover.STIBEX -> Art(R.drawable.cover_stibex, R.drawable.thumb_stibex, 0xFFF8F3DF, 0xFFA1D8E8,
            R.drawable.breeze_stibex, R.drawable.breeze_stibex_home, R.drawable.breeze_stibex_tap, R.raw.subject_stibex)
        Cover.STEMBERS -> Art(R.drawable.cover_stembers, R.drawable.thumb_stembers, 0xFFFFF1DC, 0xFFF69960,
            R.drawable.breeze_stembers, R.drawable.breeze_stembers_home, R.drawable.breeze_stembers_tap, R.raw.subject_stembers)
        Cover.STVIADUCT -> Art(R.drawable.cover_stviaduct, R.drawable.thumb_stviaduct, 0xFFFFF1CE, 0xFFFF9B74,
            R.drawable.breeze_stviaduct, R.drawable.breeze_stviaduct_home, R.drawable.breeze_stviaduct_tap, R.raw.subject_stviaduct)
        Cover.STDISH -> Art(R.drawable.cover_stdish, R.drawable.thumb_stdish, 0xFFF1F7FF, 0xFFB4B2F3,
            R.drawable.breeze_stdish, R.drawable.breeze_stdish_home, R.drawable.breeze_stdish_tap, R.raw.subject_stdish)
        Cover.WMMAGNOLIA -> Art(R.drawable.cover_wmmagnolia, R.drawable.thumb_wmmagnolia, 0xFF57263D, 0xFFB55560,
            R.drawable.breeze_wmmagnolia, R.drawable.breeze_wmmagnolia_home, R.drawable.breeze_wmmagnolia_tap, R.raw.subject_wmmagnolia)
        Cover.WMPOPPY -> Art(R.drawable.cover_wmpoppy, R.drawable.thumb_wmpoppy, 0xFF143453, 0xFF226F99,
            R.drawable.breeze_wmpoppy, R.drawable.breeze_wmpoppy_home, R.drawable.breeze_wmpoppy_tap, R.raw.subject_wmpoppy)
        Cover.WMWISTERIA -> Art(R.drawable.cover_wmwisteria, R.drawable.thumb_wmwisteria, 0xFF37264B, 0xFF815695,
            R.drawable.breeze_wmwisteria, R.drawable.breeze_wmwisteria_home, R.drawable.breeze_wmwisteria_tap, R.raw.subject_wmwisteria)
        Cover.WMHEARTDROPS -> Art(R.drawable.cover_wmheartdrops, R.drawable.thumb_wmheartdrops, 0xFFFBF4D7, 0xFFFFD3AB,
            R.drawable.breeze_wmheartdrops, R.drawable.breeze_wmheartdrops_home, R.drawable.breeze_wmheartdrops_tap, R.raw.subject_wmheartdrops)
        Cover.WMCOTTON -> Art(R.drawable.cover_wmcotton, R.drawable.thumb_wmcotton, 0xFF573824, 0xFFA0592B,
            R.drawable.breeze_wmcotton, R.drawable.breeze_wmcotton_home, R.drawable.breeze_wmcotton_tap, R.raw.subject_wmcotton)
        Cover.WMFLYTRAP -> Art(R.drawable.cover_wmflytrap, R.drawable.thumb_wmflytrap, 0xFF2B4458, 0xFF4A837A,
            R.drawable.breeze_wmflytrap, R.drawable.breeze_wmflytrap_home, R.drawable.breeze_wmflytrap_tap, R.raw.subject_wmflytrap)
        Cover.WMHYDRANGEA -> Art(R.drawable.cover_wmhydrangea, R.drawable.thumb_wmhydrangea, 0xFF202453, 0xFF555DB3,
            R.drawable.breeze_wmhydrangea, R.drawable.breeze_wmhydrangea_home, R.drawable.breeze_wmhydrangea_tap, R.raw.subject_wmhydrangea)
        Cover.WMFLORIST -> Art(R.drawable.cover_wmflorist, R.drawable.thumb_wmflorist, 0xFF4A2443, 0xFFA34059,
            R.drawable.breeze_wmflorist, R.drawable.breeze_wmflorist_home, R.drawable.breeze_wmflorist_tap, R.raw.subject_wmflorist)
        Cover.WMNASTURTIUM -> Art(R.drawable.cover_wmnasturtium, R.drawable.thumb_wmnasturtium, 0xFFFBF9E8, 0xFFFFDD7B,
            R.drawable.breeze_wmnasturtium, R.drawable.breeze_wmnasturtium_home, R.drawable.breeze_wmnasturtium_tap, R.raw.subject_wmnasturtium)
        Cover.WMSWEETPEA -> Art(R.drawable.cover_wmsweetpea, R.drawable.thumb_wmsweetpea, 0xFF322E59, 0xFF77539E,
            R.drawable.breeze_wmsweetpea, R.drawable.breeze_wmsweetpea_home, R.drawable.breeze_wmsweetpea_tap, R.raw.subject_wmsweetpea)
        Cover.MOTUFT -> Art(R.drawable.cover_motuft, R.drawable.thumb_motuft, 0xFF1F2C30, 0xFFCA382C,
            R.drawable.breeze_motuft, R.drawable.breeze_motuft_home, R.drawable.breeze_motuft_tap, R.raw.subject_motuft)
        Cover.MOROOSTER -> Art(R.drawable.cover_morooster, R.drawable.thumb_morooster, 0xFF3B2622, 0xFFBB2927,
            R.drawable.breeze_morooster, R.drawable.breeze_morooster_home, R.drawable.breeze_morooster_tap, R.raw.subject_morooster)
        Cover.MOSHRIMP -> Art(R.drawable.cover_moshrimp, R.drawable.thumb_moshrimp, 0xFF24343B, 0xFF447680,
            R.drawable.breeze_moshrimp, R.drawable.breeze_moshrimp_home, R.drawable.breeze_moshrimp_tap, R.raw.subject_moshrimp)
        Cover.MOINKHORSE -> Art(R.drawable.cover_moinkhorse, R.drawable.thumb_moinkhorse, 0xFF2E2722, 0xFFA13E20,
            R.drawable.breeze_moinkhorse, R.drawable.breeze_moinkhorse_home, R.drawable.breeze_moinkhorse_tap, R.raw.subject_moinkhorse)
        Cover.MOTELESCOPE -> Art(R.drawable.cover_motelescope, R.drawable.thumb_motelescope, 0xFF422029, 0xFFC52220,
            R.drawable.breeze_motelescope, R.drawable.breeze_motelescope_home, R.drawable.breeze_motelescope_tap, R.raw.subject_motelescope)
        Cover.MOCALICO -> Art(R.drawable.cover_mocalico, R.drawable.thumb_mocalico, 0xFF232A33, 0xFFAC5E28,
            R.drawable.breeze_mocalico, R.drawable.breeze_mocalico_home, R.drawable.breeze_mocalico_tap, R.raw.subject_mocalico)
        Cover.MOSPARROWS -> Art(R.drawable.cover_mosparrows, R.drawable.thumb_mosparrows, 0xFF2C2D32, 0xFFBB4C25,
            R.drawable.breeze_mosparrows, R.drawable.breeze_mosparrows_home, R.drawable.breeze_mosparrows_tap, R.raw.subject_mosparrows)
        Cover.MOMANTIS -> Art(R.drawable.cover_momantis, R.drawable.thumb_momantis, 0xFF203D32, 0xFF54934D,
            R.drawable.breeze_momantis, R.drawable.breeze_momantis_home, R.drawable.breeze_momantis_tap, R.raw.subject_momantis)
        Cover.MOBUFFALO -> Art(R.drawable.cover_mobuffalo, R.drawable.thumb_mobuffalo, 0xFFE2F1E4, 0xFFB4DCC6,
            R.drawable.breeze_mobuffalo, R.drawable.breeze_mobuffalo_home, R.drawable.breeze_mobuffalo_tap, R.raw.subject_mobuffalo)
        Cover.MOSNAIL -> Art(R.drawable.cover_mosnail, R.drawable.thumb_mosnail, 0xFF173939, 0xFF507C39,
            R.drawable.breeze_mosnail, R.drawable.breeze_mosnail_home, R.drawable.breeze_mosnail_tap, R.raw.subject_mosnail)
        Cover.SFSNOWSENTINEL -> Art(R.drawable.cover_sfsnowsentinel, R.drawable.thumb_sfsnowsentinel, 0xFFE2F8FF, 0xFF72E5EE,
            R.drawable.breeze_sfsnowsentinel, R.drawable.breeze_sfsnowsentinel_home, R.drawable.breeze_sfsnowsentinel_tap, R.raw.subject_sfsnowsentinel)
        Cover.SFAMBERWING -> Art(R.drawable.cover_sfamberwing, R.drawable.thumb_sfamberwing, 0xFF432520, 0xFFB35119,
            R.drawable.breeze_sfamberwing, R.drawable.breeze_sfamberwing_home, R.drawable.breeze_sfamberwing_tap, R.raw.subject_sfamberwing)
        Cover.SFEVERHEART -> Art(R.drawable.cover_sfeverheart, R.drawable.thumb_sfeverheart, 0xFFFCEBED, 0xFFFFA79F,
            R.drawable.breeze_sfeverheart, R.drawable.breeze_sfeverheart_home, R.drawable.breeze_sfeverheart_tap, R.raw.subject_sfeverheart)
        Cover.SFDOCKWORKER -> Art(R.drawable.cover_sfdockworker, R.drawable.thumb_sfdockworker, 0xFF203956, 0xFFD05623,
            R.drawable.breeze_sfdockworker, R.drawable.breeze_sfdockworker_home, R.drawable.breeze_sfdockworker_tap, R.raw.subject_sfdockworker)
        Cover.SFHANDPAN -> Art(R.drawable.cover_sfhandpan, R.drawable.thumb_sfhandpan, 0xFF1D364A, 0xFFE66547,
            R.drawable.breeze_sfhandpan, R.drawable.breeze_sfhandpan_home, R.drawable.breeze_sfhandpan_tap, R.raw.subject_sfhandpan)
        Cover.SFORCHARD -> Art(R.drawable.cover_sforchard, R.drawable.thumb_sforchard, 0xFF223825, 0xFFB34E1B,
            R.drawable.breeze_sforchard, R.drawable.breeze_sforchard_home, R.drawable.breeze_sforchard_tap, R.raw.subject_sforchard)
        Cover.SFECHOEYE -> Art(R.drawable.cover_sfechoeye, R.drawable.thumb_sfechoeye, 0xFFE5F7FF, 0xFF62FEE8,
            R.drawable.breeze_sfechoeye, R.drawable.breeze_sfechoeye_home, R.drawable.breeze_sfechoeye_tap, R.raw.subject_sfechoeye)
        Cover.SFAIRMEDIC -> Art(R.drawable.cover_sfairmedic, R.drawable.thumb_sfairmedic, 0xFF343353, 0xFFD52A3C,
            R.drawable.breeze_sfairmedic, R.drawable.breeze_sfairmedic_home, R.drawable.breeze_sfairmedic_tap, R.raw.subject_sfairmedic)
        Cover.SFSWEEPER -> Art(R.drawable.cover_sfsweeper, R.drawable.thumb_sfsweeper, 0xFF34162B, 0xFFC53425,
            R.drawable.breeze_sfsweeper, R.drawable.breeze_sfsweeper_home, R.drawable.breeze_sfsweeper_tap, R.raw.subject_sfsweeper)
        Cover.SFFANBIRD -> Art(R.drawable.cover_sffanbird, R.drawable.thumb_sffanbird, 0xFFFFF0D4, 0xFFFBD47C,
            R.drawable.breeze_sffanbird, R.drawable.breeze_sffanbird_home, R.drawable.breeze_sffanbird_tap, R.raw.subject_sffanbird)
        Cover.STRINGS -> Art(R.drawable.cover_strings, R.drawable.thumb_strings, 0xFFECF9FE, 0xFF6DD8EC,
            R.drawable.breeze_strings, R.drawable.breeze_strings_home, R.drawable.breeze_strings_tap, R.raw.subject_strings)
        Cover.STFLARE -> Art(R.drawable.cover_stflare, R.drawable.thumb_stflare, 0xFFFFF0D8, 0xFFFF925F,
            R.drawable.breeze_stflare, R.drawable.breeze_stflare_home, R.drawable.breeze_stflare_tap, R.raw.subject_stflare)
        Cover.STSINGULARITY -> Art(R.drawable.cover_stsingularity, R.drawable.thumb_stsingularity, 0xFFF8EAD9, 0xFFF9A267,
            R.drawable.breeze_stsingularity, R.drawable.breeze_stsingularity_home, R.drawable.breeze_stsingularity_tap, R.raw.subject_stsingularity)
        Cover.STBINARY -> Art(R.drawable.cover_stbinary, R.drawable.thumb_stbinary, 0xFFFEF0FF, 0xFFC79FF9,
            R.drawable.breeze_stbinary, R.drawable.breeze_stbinary_home, R.drawable.breeze_stbinary_tap, R.raw.subject_stbinary)
        Cover.STARMS -> Art(R.drawable.cover_starms, R.drawable.thumb_starms, 0xFFFDF2EA, 0xFFABAEF2,
            R.drawable.breeze_starms, R.drawable.breeze_starms_home, R.drawable.breeze_starms_tap, R.raw.subject_starms)
        Cover.STWINGS -> Art(R.drawable.cover_stwings, R.drawable.thumb_stwings, 0xFFECF8FC, 0xFFCA96A2,
            R.drawable.breeze_stwings, R.drawable.breeze_stwings_home, R.drawable.breeze_stwings_tap, R.raw.subject_stwings)
        Cover.STBASALT -> Art(R.drawable.cover_stbasalt, R.drawable.thumb_stbasalt, 0xFFFCF1DD, 0xFFCF926A,
            R.drawable.breeze_stbasalt, R.drawable.breeze_stbasalt_home, R.drawable.breeze_stbasalt_tap, R.raw.subject_stbasalt)
        Cover.STPULSAR -> Art(R.drawable.cover_stpulsar, R.drawable.thumb_stpulsar, 0xFFEFFBFF, 0xFF699EFA,
            R.drawable.breeze_stpulsar, R.drawable.breeze_stpulsar_home, R.drawable.breeze_stpulsar_tap, R.raw.subject_stpulsar)
        Cover.STCYCLONE -> Art(R.drawable.cover_stcyclone, R.drawable.thumb_stcyclone, 0xFFFFF0DF, 0xFFF18D63,
            R.drawable.breeze_stcyclone, R.drawable.breeze_stcyclone_home, R.drawable.breeze_stcyclone_tap, R.raw.subject_stcyclone)
        Cover.STTIDE -> Art(R.drawable.cover_sttide, R.drawable.thumb_sttide, 0xFFFFF6ED, 0xFF7EC0EC,
            R.drawable.breeze_sttide, R.drawable.breeze_sttide_home, R.drawable.breeze_sttide_tap, R.raw.subject_sttide)
        Cover.WMTWILIGHT -> Art(R.drawable.cover_wmtwilight, R.drawable.thumb_wmtwilight, 0xFF5A2648, 0xFFBA4A67,
            R.drawable.breeze_wmtwilight, R.drawable.breeze_wmtwilight_home, R.drawable.breeze_wmtwilight_tap, R.raw.subject_wmtwilight)
        Cover.WMFLAMINGOS -> Art(R.drawable.cover_wmflamingos, R.drawable.thumb_wmflamingos, 0xFF4B1C42, 0xFFC44252,
            R.drawable.breeze_wmflamingos, R.drawable.breeze_wmflamingos_home, R.drawable.breeze_wmflamingos_tap, R.raw.subject_wmflamingos)
        Cover.WMLOCKET -> Art(R.drawable.cover_wmlocket, R.drawable.thumb_wmlocket, 0xFFF9EEDA, 0xFFF8CD82,
            R.drawable.breeze_wmlocket, R.drawable.breeze_wmlocket_home, R.drawable.breeze_wmlocket_tap, R.raw.subject_wmlocket)
        Cover.WMREDTHREAD -> Art(R.drawable.cover_wmredthread, R.drawable.thumb_wmredthread, 0xFF4C2250, 0xFFB0385B,
            R.drawable.breeze_wmredthread, R.drawable.breeze_wmredthread_home, R.drawable.breeze_wmredthread_tap, R.raw.subject_wmredthread)
        Cover.WMSERENADE -> Art(R.drawable.cover_wmserenade, R.drawable.thumb_wmserenade, 0xFFF5EFFD, 0xFFF4D391,
            R.drawable.breeze_wmserenade, R.drawable.breeze_wmserenade_home, R.drawable.breeze_wmserenade_tap, R.raw.subject_wmserenade)
        Cover.WMPERFUME -> Art(R.drawable.cover_wmperfume, R.drawable.thumb_wmperfume, 0xFF492F5D, 0xFFA94567,
            R.drawable.breeze_wmperfume, R.drawable.breeze_wmperfume_home, R.drawable.breeze_wmperfume_tap, R.raw.subject_wmperfume)
        Cover.WMROOFCATS -> Art(R.drawable.cover_wmroofcats, R.drawable.thumb_wmroofcats, 0xFFFFF7D8, 0xFFF6BF7B,
            R.drawable.breeze_wmroofcats, R.drawable.breeze_wmroofcats_home, R.drawable.breeze_wmroofcats_tap, R.raw.subject_wmroofcats)
        Cover.WMAIRLETTERS -> Art(R.drawable.cover_wmairletters, R.drawable.thumb_wmairletters, 0xFF173C6A, 0xFF456DAA,
            R.drawable.breeze_wmairletters, R.drawable.breeze_wmairletters_home, R.drawable.breeze_wmairletters_tap, R.raw.subject_wmairletters)
        Cover.WMPRESSED -> Art(R.drawable.cover_wmpressed, R.drawable.thumb_wmpressed, 0xFF493E20, 0xFF85633A,
            R.drawable.breeze_wmpressed, R.drawable.breeze_wmpressed_home, R.drawable.breeze_wmpressed_tap, R.raw.subject_wmpressed)
        Cover.WMDUET -> Art(R.drawable.cover_wmduet, R.drawable.thumb_wmduet, 0xFFFAE8D7, 0xFFFFC4A0,
            R.drawable.breeze_wmduet, R.drawable.breeze_wmduet_home, R.drawable.breeze_wmduet_tap, R.raw.subject_wmduet)
        Cover.MOMAGNOLIA -> Art(R.drawable.cover_momagnolia, R.drawable.thumb_momagnolia, 0xFFF8F5DD, 0xFFF9D2A1,
            R.drawable.breeze_momagnolia, R.drawable.breeze_momagnolia_home, R.drawable.breeze_momagnolia_tap, R.raw.subject_momagnolia)
        Cover.MOCENSER -> Art(R.drawable.cover_mocenser, R.drawable.thumb_mocenser, 0xFF363732, 0xFF96652B,
            R.drawable.breeze_mocenser, R.drawable.breeze_mocenser_home, R.drawable.breeze_mocenser_tap, R.raw.subject_mocenser)
        Cover.MOSEEDS -> Art(R.drawable.cover_moseeds, R.drawable.thumb_moseeds, 0xFF422820, 0xFFC93328,
            R.drawable.breeze_moseeds, R.drawable.breeze_moseeds_home, R.drawable.breeze_moseeds_tap, R.raw.subject_moseeds)
        Cover.MOPOEM -> Art(R.drawable.cover_mopoem, R.drawable.thumb_mopoem, 0xFFF9EBD8, 0xFFA2E3C8,
            R.drawable.breeze_mopoem, R.drawable.breeze_mopoem_home, R.drawable.breeze_mopoem_tap, R.raw.subject_mopoem)
        Cover.MOSCOOP -> Art(R.drawable.cover_moscoop, R.drawable.thumb_moscoop, 0xFF25382B, 0xFF517D47,
            R.drawable.breeze_moscoop, R.drawable.breeze_moscoop_home, R.drawable.breeze_moscoop_tap, R.raw.subject_moscoop)
        Cover.MOINKBRUSH -> Art(R.drawable.cover_moinkbrush, R.drawable.thumb_moinkbrush, 0xFF26282B, 0xFF7E3323,
            R.drawable.breeze_moinkbrush, R.drawable.breeze_moinkbrush_home, R.drawable.breeze_moinkbrush_tap, R.raw.subject_moinkbrush)
        Cover.MOGAIWAN -> Art(R.drawable.cover_mogaiwan, R.drawable.thumb_mogaiwan, 0xFFF7E7D5, 0xFFDBAC7D,
            R.drawable.breeze_mogaiwan, R.drawable.breeze_mogaiwan_home, R.drawable.breeze_mogaiwan_tap, R.raw.subject_mogaiwan)
        Cover.MOLAMP -> Art(R.drawable.cover_molamp, R.drawable.thumb_molamp, 0xFFFFE8BB, 0xFFFFBE48,
            R.drawable.breeze_molamp, R.drawable.breeze_molamp_home, R.drawable.breeze_molamp_tap, R.raw.subject_molamp)
        Cover.MOBADUK -> Art(R.drawable.cover_mobaduk, R.drawable.thumb_mobaduk, 0xFF283329, 0xFF88623B,
            R.drawable.breeze_mobaduk, R.drawable.breeze_mobaduk_home, R.drawable.breeze_mobaduk_tap, R.raw.subject_mobaduk)
        Cover.MORUYI -> Art(R.drawable.cover_moruyi, R.drawable.thumb_moruyi, 0xFFF4EFD4, 0xFFFBD8A1,
            R.drawable.breeze_moruyi, R.drawable.breeze_moruyi_home, R.drawable.breeze_moruyi_tap, R.raw.subject_moruyi)
        Cover.SFSILKGILL -> Art(R.drawable.cover_sfsilkgill, R.drawable.thumb_sfsilkgill, 0xFFFFF3E2, 0xFFFF977C,
            R.drawable.breeze_sfsilkgill, R.drawable.breeze_sfsilkgill_home, R.drawable.breeze_sfsilkgill_tap, R.raw.subject_sfsilkgill)
        Cover.SFDUNEFIN -> Art(R.drawable.cover_sfdunefin, R.drawable.thumb_sfdunefin, 0xFF452628, 0xFFAC392E,
            R.drawable.breeze_sfdunefin, R.drawable.breeze_sfdunefin_home, R.drawable.breeze_sfdunefin_tap, R.raw.subject_sfdunefin)
        Cover.SFVIOLETFLEET -> Art(R.drawable.cover_sfvioletfleet, R.drawable.thumb_sfvioletfleet, 0xFFF3E9FF, 0xFFDBA9FF,
            R.drawable.breeze_sfvioletfleet, R.drawable.breeze_sfvioletfleet_home, R.drawable.breeze_sfvioletfleet_tap, R.raw.subject_sfvioletfleet)
        Cover.SFWINDSEED -> Art(R.drawable.cover_sfwindseed, R.drawable.thumb_sfwindseed, 0xFF26392D, 0xFF8B4A26,
            R.drawable.breeze_sfwindseed, R.drawable.breeze_sfwindseed_home, R.drawable.breeze_sfwindseed_tap, R.raw.subject_sfwindseed)
        Cover.SFRAINSTRIDE -> Art(R.drawable.cover_sfrainstride, R.drawable.thumb_sfrainstride, 0xFF193954, 0xFFB64240,
            R.drawable.breeze_sfrainstride, R.drawable.breeze_sfrainstride_home, R.drawable.breeze_sfrainstride_tap, R.raw.subject_sfrainstride)
        Cover.SFBURROWSUN -> Art(R.drawable.cover_sfburrowsun, R.drawable.thumb_sfburrowsun, 0xFFFBEAD6, 0xFFFBA75B,
            R.drawable.breeze_sfburrowsun, R.drawable.breeze_sfburrowsun_home, R.drawable.breeze_sfburrowsun_tap, R.raw.subject_sfburrowsun)
        Cover.SFTHERMALBELL -> Art(R.drawable.cover_sfthermalbell, R.drawable.thumb_sfthermalbell, 0xFFF1E6FF, 0xFFFFA676,
            R.drawable.breeze_sfthermalbell, R.drawable.breeze_sfthermalbell_home, R.drawable.breeze_sfthermalbell_tap, R.raw.subject_sfthermalbell)
        Cover.SFGLACIERMOSS -> Art(R.drawable.cover_sfglaciermoss, R.drawable.thumb_sfglaciermoss, 0xFF263950, 0xFF187E84,
            R.drawable.breeze_sfglaciermoss, R.drawable.breeze_sfglaciermoss_home, R.drawable.breeze_sfglaciermoss_tap, R.raw.subject_sfglaciermoss)
        Cover.SFLANTERNBAT -> Art(R.drawable.cover_sflanternbat, R.drawable.thumb_sflanternbat, 0xFFF6EDDA, 0xFFF585E1,
            R.drawable.breeze_sflanternbat, R.drawable.breeze_sflanternbat_home, R.drawable.breeze_sflanternbat_tap, R.raw.subject_sflanternbat)
        Cover.SFPOOLSONG -> Art(R.drawable.cover_sfpoolsong, R.drawable.thumb_sfpoolsong, 0xFF1B3752, 0xFF00778B,
            R.drawable.breeze_sfpoolsong, R.drawable.breeze_sfpoolsong_home, R.drawable.breeze_sfpoolsong_tap, R.raw.subject_sfpoolsong)
        Cover.STPEGASUS -> Art(R.drawable.cover_stpegasus, R.drawable.thumb_stpegasus, 0xFFFFF4DF, 0xFF84CFEA,
            R.drawable.breeze_stpegasus, R.drawable.breeze_stpegasus_home, R.drawable.breeze_stpegasus_tap, R.raw.subject_stpegasus)
        Cover.STSCORPIO -> Art(R.drawable.cover_stscorpio, R.drawable.thumb_stscorpio, 0xFFFFF0DA, 0xFFEC8657,
            R.drawable.breeze_stscorpio, R.drawable.breeze_stscorpio_home, R.drawable.breeze_stscorpio_tap, R.raw.subject_stscorpio)
        Cover.STURSA -> Art(R.drawable.cover_stursa, R.drawable.thumb_stursa, 0xFFF0FCFF, 0xFF76B5D5,
            R.drawable.breeze_stursa, R.drawable.breeze_stursa_home, R.drawable.breeze_stursa_tap, R.raw.subject_stursa)
        Cover.STCYGNUS -> Art(R.drawable.cover_stcygnus, R.drawable.thumb_stcygnus, 0xFFF8F2FF, 0xFFC4AAF8,
            R.drawable.breeze_stcygnus, R.drawable.breeze_stcygnus_home, R.drawable.breeze_stcygnus_tap, R.raw.subject_stcygnus)
        Cover.STLEO -> Art(R.drawable.cover_stleo, R.drawable.thumb_stleo, 0xFFFFEDC1, 0xFFFB9F51,
            R.drawable.breeze_stleo, R.drawable.breeze_stleo_home, R.drawable.breeze_stleo_tap, R.raw.subject_stleo)
        Cover.STPISCES -> Art(R.drawable.cover_stpisces, R.drawable.thumb_stpisces, 0xFFFFFAEA, 0xFF65DAC4,
            R.drawable.breeze_stpisces, R.drawable.breeze_stpisces_home, R.drawable.breeze_stpisces_tap, R.raw.subject_stpisces)
        Cover.STCORVUS -> Art(R.drawable.cover_stcorvus, R.drawable.thumb_stcorvus, 0xFFFFF4E1, 0xFF78AEE8,
            R.drawable.breeze_stcorvus, R.drawable.breeze_stcorvus_home, R.drawable.breeze_stcorvus_tap, R.raw.subject_stcorvus)
        Cover.STLYNX -> Art(R.drawable.cover_stlynx, R.drawable.thumb_stlynx, 0xFFF7F1DE, 0xFFF5B481,
            R.drawable.breeze_stlynx, R.drawable.breeze_stlynx_home, R.drawable.breeze_stlynx_tap, R.raw.subject_stlynx)
        Cover.STLYRA -> Art(R.drawable.cover_stlyra, R.drawable.thumb_stlyra, 0xFFFFEFD1, 0xFFFEBF6A,
            R.drawable.breeze_stlyra, R.drawable.breeze_stlyra_home, R.drawable.breeze_stlyra_tap, R.raw.subject_stlyra)
        Cover.STCETUS -> Art(R.drawable.cover_stcetus, R.drawable.thumb_stcetus, 0xFFF3FDFF, 0xFF59CEDE,
            R.drawable.breeze_stcetus, R.drawable.breeze_stcetus_home, R.drawable.breeze_stcetus_tap, R.raw.subject_stcetus)
        Cover.WMCLIONE -> Art(R.drawable.cover_wmclione, R.drawable.thumb_wmclione, 0xFFE2F9FE, 0xFF61E9FF,
            R.drawable.breeze_wmclione, R.drawable.breeze_wmclione_home, R.drawable.breeze_wmclione_tap, R.raw.subject_wmclione)
        Cover.WMPUFFIN -> Art(R.drawable.cover_wmpuffin, R.drawable.thumb_wmpuffin, 0xFF263754, 0xFFDE6348,
            R.drawable.breeze_wmpuffin, R.drawable.breeze_wmpuffin_home, R.drawable.breeze_wmpuffin_tap, R.raw.subject_wmpuffin)
        Cover.WMCABANA -> Art(R.drawable.cover_wmcabana, R.drawable.thumb_wmcabana, 0xFF153651, 0xFFE85533,
            R.drawable.breeze_wmcabana, R.drawable.breeze_wmcabana_home, R.drawable.breeze_wmcabana_tap, R.raw.subject_wmcabana)
        Cover.WMSEASTAR -> Art(R.drawable.cover_wmseastar, R.drawable.thumb_wmseastar, 0xFF5D3328, 0xFFCC5B3C,
            R.drawable.breeze_wmseastar, R.drawable.breeze_wmseastar_home, R.drawable.breeze_wmseastar_tap, R.raw.subject_wmseastar)
        Cover.WMSAILFISH -> Art(R.drawable.cover_wmsailfish, R.drawable.thumb_wmsailfish, 0xFF122E55, 0xFF1684A1,
            R.drawable.breeze_wmsailfish, R.drawable.breeze_wmsailfish_home, R.drawable.breeze_wmsailfish_tap, R.raw.subject_wmsailfish)
        Cover.WMSHUTTERS -> Art(R.drawable.cover_wmshutters, R.drawable.thumb_wmshutters, 0xFF223857, 0xFF227BB3,
            R.drawable.breeze_wmshutters, R.drawable.breeze_wmshutters_home, R.drawable.breeze_wmshutters_tap, R.raw.subject_wmshutters)
        Cover.WMCLOWNFISH -> Art(R.drawable.cover_wmclownfish, R.drawable.thumb_wmclownfish, 0xFFFFECCC, 0xFFFFB24A,
            R.drawable.breeze_wmclownfish, R.drawable.breeze_wmclownfish_home, R.drawable.breeze_wmclownfish_tap, R.raw.subject_wmclownfish)
        Cover.WMWINDSURF -> Art(R.drawable.cover_wmwindsurf, R.drawable.thumb_wmwindsurf, 0xFF173951, 0xFFDF593D,
            R.drawable.breeze_wmwindsurf, R.drawable.breeze_wmwindsurf_home, R.drawable.breeze_wmwindsurf_tap, R.raw.subject_wmwindsurf)
        Cover.WMFREEDIVE -> Art(R.drawable.cover_wmfreedive, R.drawable.thumb_wmfreedive, 0xFFE0FAF8, 0xFF5ED3E8,
            R.drawable.breeze_wmfreedive, R.drawable.breeze_wmfreedive_home, R.drawable.breeze_wmfreedive_tap, R.raw.subject_wmfreedive)
        Cover.WMTIDEMAIL -> Art(R.drawable.cover_wmtidemail, R.drawable.thumb_wmtidemail, 0xFF263452, 0xFFB34158,
            R.drawable.breeze_wmtidemail, R.drawable.breeze_wmtidemail_home, R.drawable.breeze_wmtidemail_tap, R.raw.subject_wmtidemail)
        Cover.MOSWORD -> Art(R.drawable.cover_mosword, R.drawable.thumb_mosword, 0xFF321B26, 0xFFB82A20,
            R.drawable.breeze_mosword, R.drawable.breeze_mosword_home, R.drawable.breeze_mosword_tap, R.raw.subject_mosword)
        Cover.MOPLUMPATH -> Art(R.drawable.cover_moplumpath, R.drawable.thumb_moplumpath, 0xFF233248, 0xFF6F527C,
            R.drawable.breeze_moplumpath, R.drawable.breeze_moplumpath_home, R.drawable.breeze_moplumpath_tap, R.raw.subject_moplumpath)
        Cover.MOSEINE -> Art(R.drawable.cover_moseine, R.drawable.thumb_moseine, 0xFFFFF0CC, 0xFFFBC77E,
            R.drawable.breeze_moseine, R.drawable.breeze_moseine_home, R.drawable.breeze_moseine_tap, R.raw.subject_moseine)
        Cover.MOLUTIST -> Art(R.drawable.cover_molutist, R.drawable.thumb_molutist, 0xFF42283D, 0xFFAB4859,
            R.drawable.breeze_molutist, R.drawable.breeze_molutist_home, R.drawable.breeze_molutist_tap, R.raw.subject_molutist)
        Cover.MODIABOLO -> Art(R.drawable.cover_modiabolo, R.drawable.thumb_modiabolo, 0xFF25362D, 0xFF387359,
            R.drawable.breeze_modiabolo, R.drawable.breeze_modiabolo_home, R.drawable.breeze_modiabolo_tap, R.raw.subject_modiabolo)
        Cover.MOFACES -> Art(R.drawable.cover_mofaces, R.drawable.thumb_mofaces, 0xFFFFEABB, 0xFFFCB67C,
            R.drawable.breeze_mofaces, R.drawable.breeze_mofaces_home, R.drawable.breeze_mofaces_tap, R.raw.subject_mofaces)
        Cover.MOPORTER -> Art(R.drawable.cover_moporter, R.drawable.thumb_moporter, 0xFF263938, 0xFF376B60,
            R.drawable.breeze_moporter, R.drawable.breeze_moporter_home, R.drawable.breeze_moporter_tap, R.raw.subject_moporter)
        Cover.MOKICK -> Art(R.drawable.cover_mokick, R.drawable.thumb_mokick, 0xFF26342F, 0xFFAC4530,
            R.drawable.breeze_mokick, R.drawable.breeze_mokick_home, R.drawable.breeze_mokick_tap, R.raw.subject_mokick)
        Cover.MODISTAFF -> Art(R.drawable.cover_modistaff, R.drawable.thumb_modistaff, 0xFF412D24, 0xFF875128,
            R.drawable.breeze_modistaff, R.drawable.breeze_modistaff_home, R.drawable.breeze_modistaff_tap, R.raw.subject_modistaff)
        Cover.MOFLUTIST -> Art(R.drawable.cover_moflutist, R.drawable.thumb_moflutist, 0xFFEAF8EE, 0xFFA4DFC5,
            R.drawable.breeze_moflutist, R.drawable.breeze_moflutist_home, R.drawable.breeze_moflutist_tap, R.raw.subject_moflutist)
        Cover.SFHELIOKITE -> Art(R.drawable.cover_sfheliokite, R.drawable.thumb_sfheliokite, 0xFFF6F6E6, 0xFFF9C459,
            R.drawable.breeze_sfheliokite, R.drawable.breeze_sfheliokite_home, R.drawable.breeze_sfheliokite_tap, R.raw.subject_sfheliokite)
        Cover.SFFROSTLANDER -> Art(R.drawable.cover_sffrostlander, R.drawable.thumb_sffrostlander, 0xFF153350, 0xFFCA4929,
            R.drawable.breeze_sffrostlander, R.drawable.breeze_sffrostlander_home, R.drawable.breeze_sffrostlander_tap, R.raw.subject_sffrostlander)
        Cover.SFSPINDOCK -> Art(R.drawable.cover_sfspindock, R.drawable.thumb_sfspindock, 0xFFFCEEE3, 0xFF48F3D3,
            R.drawable.breeze_sfspindock, R.drawable.breeze_sfspindock_home, R.drawable.breeze_sfspindock_tap, R.raw.subject_sfspindock)
        Cover.SFCRYSTALWALK -> Art(R.drawable.cover_sfcrystalwalk, R.drawable.thumb_sfcrystalwalk, 0xFFEEF1FF, 0xFFFF9F5F,
            R.drawable.breeze_sfcrystalwalk, R.drawable.breeze_sfcrystalwalk_home, R.drawable.breeze_sfcrystalwalk_tap, R.raw.subject_sfcrystalwalk)
        Cover.SFPOSTPOD -> Art(R.drawable.cover_sfpostpod, R.drawable.thumb_sfpostpod, 0xFF283445, 0xFFBF503A,
            R.drawable.breeze_sfpostpod, R.drawable.breeze_sfpostpod_home, R.drawable.breeze_sfpostpod_tap, R.raw.subject_sfpostpod)
        Cover.SFICECUTTER -> Art(R.drawable.cover_sficecutter, R.drawable.thumb_sficecutter, 0xFFD6FEF7, 0xFF58DAD7,
            R.drawable.breeze_sficecutter, R.drawable.breeze_sficecutter_home, R.drawable.breeze_sficecutter_tap, R.raw.subject_sficecutter)
        Cover.SFDEEPMIRROR -> Art(R.drawable.cover_sfdeepmirror, R.drawable.thumb_sfdeepmirror, 0xFFE9F6FF, 0xFFFFBB63,
            R.drawable.breeze_sfdeepmirror, R.drawable.breeze_sfdeepmirror_home, R.drawable.breeze_sfdeepmirror_tap, R.raw.subject_sfdeepmirror)
        Cover.SFGASWEAVER -> Art(R.drawable.cover_sfgasweaver, R.drawable.thumb_sfgasweaver, 0xFF3A2331, 0xFFAE5331,
            R.drawable.breeze_sfgasweaver, R.drawable.breeze_sfgasweaver_home, R.drawable.breeze_sfgasweaver_tap, R.raw.subject_sfgasweaver)
        Cover.SFPULSESLED -> Art(R.drawable.cover_sfpulsesled, R.drawable.thumb_sfpulsesled, 0xFFF3F2FF, 0xFFFF6A76,
            R.drawable.breeze_sfpulsesled, R.drawable.breeze_sfpulsesled_home, R.drawable.breeze_sfpulsesled_tap, R.raw.subject_sfpulsesled)
        Cover.SFSTREAMARK -> Art(R.drawable.cover_sfstreamark, R.drawable.thumb_sfstreamark, 0xFFFFF0D9, 0xFFDBC18D,
            R.drawable.breeze_sfstreamark, R.drawable.breeze_sfstreamark_home, R.drawable.breeze_sfstreamark_tap, R.raw.subject_sfstreamark)
        Cover.STFISHER -> Art(R.drawable.cover_stfisher, R.drawable.thumb_stfisher, 0xFFF8F4E4, 0xFFF1BB7C,
            R.drawable.breeze_stfisher, R.drawable.breeze_stfisher_home, R.drawable.breeze_stfisher_tap, R.raw.subject_stfisher)
        Cover.STFLUTE -> Art(R.drawable.cover_stflute, R.drawable.thumb_stflute, 0xFFFFF1DC, 0xFFFFB38C,
            R.drawable.breeze_stflute, R.drawable.breeze_stflute_home, R.drawable.breeze_stflute_tap, R.raw.subject_stflute)
        Cover.STBONSAI -> Art(R.drawable.cover_stbonsai, R.drawable.thumb_stbonsai, 0xFFFBF5CD, 0xFF79E5BC,
            R.drawable.breeze_stbonsai, R.drawable.breeze_stbonsai_home, R.drawable.breeze_stbonsai_tap, R.raw.subject_stbonsai)
        Cover.STCATNAP -> Art(R.drawable.cover_stcatnap, R.drawable.thumb_stcatnap, 0xFFFFF1E2, 0xFFB4A0E7,
            R.drawable.breeze_stcatnap, R.drawable.breeze_stcatnap_home, R.drawable.breeze_stcatnap_tap, R.raw.subject_stcatnap)
        Cover.STTEAPOT -> Art(R.drawable.cover_stteapot, R.drawable.thumb_stteapot, 0xFFFFF3DA, 0xFFDFB474,
            R.drawable.breeze_stteapot, R.drawable.breeze_stteapot_home, R.drawable.breeze_stteapot_tap, R.raw.subject_stteapot)
        Cover.STPOPUP -> Art(R.drawable.cover_stpopup, R.drawable.thumb_stpopup, 0xFFFFF6DB, 0xFF85BBDE,
            R.drawable.breeze_stpopup, R.drawable.breeze_stpopup_home, R.drawable.breeze_stpopup_tap, R.raw.subject_stpopup)
        Cover.STGALLEON -> Art(R.drawable.cover_stgalleon, R.drawable.thumb_stgalleon, 0xFFFFF2D6, 0xFF74CEC9,
            R.drawable.breeze_stgalleon, R.drawable.breeze_stgalleon_home, R.drawable.breeze_stgalleon_tap, R.raw.subject_stgalleon)
        Cover.STGATEWAY -> Art(R.drawable.cover_stgateway, R.drawable.thumb_stgateway, 0xFFF9EEFD, 0xFFD19ADF,
            R.drawable.breeze_stgateway, R.drawable.breeze_stgateway_home, R.drawable.breeze_stgateway_tap, R.raw.subject_stgateway)
        Cover.STMIDNIGHT -> Art(R.drawable.cover_stmidnight, R.drawable.thumb_stmidnight, 0xFFF3FAF1, 0xFFA2DAD0,
            R.drawable.breeze_stmidnight, R.drawable.breeze_stmidnight_home, R.drawable.breeze_stmidnight_tap, R.raw.subject_stmidnight)
        Cover.STACROBAT -> Art(R.drawable.cover_stacrobat, R.drawable.thumb_stacrobat, 0xFFFEF2DB, 0xFFE59084,
            R.drawable.breeze_stacrobat, R.drawable.breeze_stacrobat_home, R.drawable.breeze_stacrobat_tap, R.raw.subject_stacrobat)
        Cover.WMHAIRPIN -> Art(R.drawable.cover_wmhairpin, R.drawable.thumb_wmhairpin, 0xFFFFF5E9, 0xFFF5C074,
            R.drawable.breeze_wmhairpin, R.drawable.breeze_wmhairpin_home, R.drawable.breeze_wmhairpin_tap, R.raw.subject_wmhairpin)
        Cover.WMKALEIDOSCOPE -> Art(R.drawable.cover_wmkaleidoscope, R.drawable.thumb_wmkaleidoscope, 0xFF2C365D, 0xFF8F5696,
            R.drawable.breeze_wmkaleidoscope, R.drawable.breeze_wmkaleidoscope_home, R.drawable.breeze_wmkaleidoscope_tap, R.raw.subject_wmkaleidoscope)
        Cover.WMOPALIZARD -> Art(R.drawable.cover_wmopalizard, R.drawable.thumb_wmopalizard, 0xFF22472F, 0xFF358967,
            R.drawable.breeze_wmopalizard, R.drawable.breeze_wmopalizard_home, R.drawable.breeze_wmopalizard_tap, R.raw.subject_wmopalizard)
        Cover.WMROTARY -> Art(R.drawable.cover_wmrotary, R.drawable.thumb_wmrotary, 0xFF173E49, 0xFFC45142,
            R.drawable.breeze_wmrotary, R.drawable.breeze_wmrotary_home, R.drawable.breeze_wmrotary_tap, R.raw.subject_wmrotary)
        Cover.WMGLOCKENSPIEL -> Art(R.drawable.cover_wmglockenspiel, R.drawable.thumb_wmglockenspiel, 0xFF503651, 0xFFC74850,
            R.drawable.breeze_wmglockenspiel, R.drawable.breeze_wmglockenspiel_home, R.drawable.breeze_wmglockenspiel_tap, R.raw.subject_wmglockenspiel)
        Cover.WMINKWING -> Art(R.drawable.cover_wminkwing, R.drawable.thumb_wminkwing, 0xFF233548, 0xFF128986,
            R.drawable.breeze_wminkwing, R.drawable.breeze_wminkwing_home, R.drawable.breeze_wminkwing_tap, R.raw.subject_wminkwing)
        Cover.WMPHASEBLADE -> Art(R.drawable.cover_wmphaseblade, R.drawable.thumb_wmphaseblade, 0xFFEFF4FF, 0xFF81DEFF,
            R.drawable.breeze_wmphaseblade, R.drawable.breeze_wmphaseblade_home, R.drawable.breeze_wmphaseblade_tap, R.raw.subject_wmphaseblade)
        Cover.WMSTAREGG -> Art(R.drawable.cover_wmstaregg, R.drawable.thumb_wmstaregg, 0xFFFCEFFE, 0xFFFFC575,
            R.drawable.breeze_wmstaregg, R.drawable.breeze_wmstaregg_home, R.drawable.breeze_wmstaregg_tap, R.raw.subject_wmstaregg)
        Cover.WMABACUS -> Art(R.drawable.cover_wmabacus, R.drawable.thumb_wmabacus, 0xFF39323E, 0xFFA24544,
            R.drawable.breeze_wmabacus, R.drawable.breeze_wmabacus_home, R.drawable.breeze_wmabacus_tap, R.raw.subject_wmabacus)
        Cover.WMSTARCASSETTE -> Art(R.drawable.cover_wmstarcassette, R.drawable.thumb_wmstarcassette, 0xFFFBE9FF, 0xFFE38DFF,
            R.drawable.breeze_wmstarcassette, R.drawable.breeze_wmstarcassette_home, R.drawable.breeze_wmstarcassette_tap, R.raw.subject_wmstarcassette)
        Cover.MOWINGTIGER -> Art(R.drawable.cover_mowingtiger, R.drawable.thumb_mowingtiger, 0xFFFFF2CD, 0xFFFBC074,
            R.drawable.breeze_mowingtiger, R.drawable.breeze_mowingtiger_home, R.drawable.breeze_mowingtiger_tap, R.raw.subject_mowingtiger)
        Cover.MOROAMINGPEAK -> Art(R.drawable.cover_moroamingpeak, R.drawable.thumb_moroamingpeak, 0xFF282E2A, 0xFF916137,
            R.drawable.breeze_moroamingpeak, R.drawable.breeze_moroamingpeak_home, R.drawable.breeze_moroamingpeak_tap, R.raw.subject_moroamingpeak)
        Cover.MOSEASILK -> Art(R.drawable.cover_moseasilk, R.drawable.thumb_moseasilk, 0xFFF6F3D8, 0xFFF8C2A3,
            R.drawable.breeze_moseasilk, R.drawable.breeze_moseasilk_home, R.drawable.breeze_moseasilk_tap, R.raw.subject_moseasilk)
        Cover.MOSTORMDRUM -> Art(R.drawable.cover_mostormdrum, R.drawable.thumb_mostormdrum, 0xFF2D2837, 0xFF97292A,
            R.drawable.breeze_mostormdrum, R.drawable.breeze_mostormdrum_home, R.drawable.breeze_mostormdrum_tap, R.raw.subject_mostormdrum)
        Cover.MODEWSERPENT -> Art(R.drawable.cover_modewserpent, R.drawable.thumb_modewserpent, 0xFF233937, 0xFF3B7252,
            R.drawable.breeze_modewserpent, R.drawable.breeze_modewserpent_home, R.drawable.breeze_modewserpent_tap, R.raw.subject_modewserpent)
        Cover.MOGLASSFIN -> Art(R.drawable.cover_moglassfin, R.drawable.thumb_moglassfin, 0xFFF7EBD8, 0xFFFFBC78,
            R.drawable.breeze_moglassfin, R.drawable.breeze_moglassfin_home, R.drawable.breeze_moglassfin_tap, R.raw.subject_moglassfin)
        Cover.MOHIDEPLAY -> Art(R.drawable.cover_mohideplay, R.drawable.thumb_mohideplay, 0xFF4D281C, 0xFFAB3125,
            R.drawable.breeze_mohideplay, R.drawable.breeze_mohideplay_home, R.drawable.breeze_mohideplay_tap, R.raw.subject_mohideplay)
        Cover.MOINKRACER -> Art(R.drawable.cover_moinkracer, R.drawable.thumb_moinkracer, 0xFFF1F5FC, 0xFF5AF9E0,
            R.drawable.breeze_moinkracer, R.drawable.breeze_moinkracer_home, R.drawable.breeze_moinkracer_tap, R.raw.subject_moinkracer)
        Cover.MOSPINTOP -> Art(R.drawable.cover_mospintop, R.drawable.thumb_mospintop, 0xFF202D39, 0xFF876021,
            R.drawable.breeze_mospintop, R.drawable.breeze_mospintop_home, R.drawable.breeze_mospintop_tap, R.raw.subject_mospintop)
        Cover.MOCLAYFROG -> Art(R.drawable.cover_moclayfrog, R.drawable.thumb_moclayfrog, 0xFF203427, 0xFF3F714A,
            R.drawable.breeze_moclayfrog, R.drawable.breeze_moclayfrog_home, R.drawable.breeze_moclayfrog_tap, R.raw.subject_moclayfrog)
        Cover.SFPRISMFIRE -> Art(R.drawable.cover_sfprismfire, R.drawable.thumb_sfprismfire, 0xFFF1F4FF, 0xFFF9B76F,
            R.drawable.breeze_sfprismfire, R.drawable.breeze_sfprismfire_home, R.drawable.breeze_sfprismfire_tap, R.raw.subject_sfprismfire)
        Cover.SFFOLDSPACE -> Art(R.drawable.cover_sffoldspace, R.drawable.thumb_sffoldspace, 0xFF192B3D, 0xFFBD5328,
            R.drawable.breeze_sffoldspace, R.drawable.breeze_sffoldspace_home, R.drawable.breeze_sffoldspace_tap, R.raw.subject_sffoldspace)
        Cover.SFORBITCLAW -> Art(R.drawable.cover_sforbitclaw, R.drawable.thumb_sforbitclaw, 0xFF36294A, 0xFFB35184,
            R.drawable.breeze_sforbitclaw, R.drawable.breeze_sforbitclaw_home, R.drawable.breeze_sforbitclaw_tap, R.raw.subject_sforbitclaw)
        Cover.SFTAPEOCEAN -> Art(R.drawable.cover_sftapeocean, R.drawable.thumb_sftapeocean, 0xFFF9ECE0, 0xFFFF946B,
            R.drawable.breeze_sftapeocean, R.drawable.breeze_sftapeocean_home, R.drawable.breeze_sftapeocean_tap, R.raw.subject_sftapeocean)
        Cover.SFUPSTREAM -> Art(R.drawable.cover_sfupstream, R.drawable.thumb_sfupstream, 0xFF2B3427, 0xFF337562,
            R.drawable.breeze_sfupstream, R.drawable.breeze_sfupstream_home, R.drawable.breeze_sfupstream_tap, R.raw.subject_sfupstream)
        Cover.SFCIRCUITCARP -> Art(R.drawable.cover_sfcircuitcarp, R.drawable.thumb_sfcircuitcarp, 0xFF17334C, 0xFFC63929,
            R.drawable.breeze_sfcircuitcarp, R.drawable.breeze_sfcircuitcarp_home, R.drawable.breeze_sfcircuitcarp_tap, R.raw.subject_sfcircuitcarp)
        Cover.SFSILKRELAY -> Art(R.drawable.cover_sfsilkrelay, R.drawable.thumb_sfsilkrelay, 0xFFFBEDC9, 0xFFFFAA66,
            R.drawable.breeze_sfsilkrelay, R.drawable.breeze_sfsilkrelay_home, R.drawable.breeze_sfsilkrelay_tap, R.raw.subject_sfsilkrelay)
        Cover.SFBRASSBLUE -> Art(R.drawable.cover_sfbrassblue, R.drawable.thumb_sfbrassblue, 0xFFF9E8C9, 0xFFFFBE62,
            R.drawable.breeze_sfbrassblue, R.drawable.breeze_sfbrassblue_home, R.drawable.breeze_sfbrassblue_tap, R.raw.subject_sfbrassblue)
        Cover.SFORBITTEA -> Art(R.drawable.cover_sforbittea, R.drawable.thumb_sforbittea, 0xFF3B2949, 0xFFBB5278,
            R.drawable.breeze_sforbittea, R.drawable.breeze_sforbittea_home, R.drawable.breeze_sforbittea_tap, R.raw.subject_sforbittea)
        Cover.SFSUNSIGNET -> Art(R.drawable.cover_sfsunsignet, R.drawable.thumb_sfsunsignet, 0xFFFEF1D5, 0xFFFDC665,
            R.drawable.breeze_sfsunsignet, R.drawable.breeze_sfsunsignet_home, R.drawable.breeze_sfsunsignet_tap, R.raw.subject_sfsunsignet)
        Cover.STARMILLA -> Art(R.drawable.cover_starmilla, R.drawable.thumb_starmilla, 0xFFFFF2D5, 0xFF6FC9B7,
            R.drawable.breeze_starmilla, R.drawable.breeze_starmilla_home, R.drawable.breeze_starmilla_tap, R.raw.subject_starmilla)
        Cover.STCLOCK -> Art(R.drawable.cover_stclock, R.drawable.thumb_stclock, 0xFFFFF2D6, 0xFFEFB36F,
            R.drawable.breeze_stclock, R.drawable.breeze_stclock_home, R.drawable.breeze_stclock_tap, R.raw.subject_stclock)
        Cover.STPENDULUM -> Art(R.drawable.cover_stpendulum, R.drawable.thumb_stpendulum, 0xFFF8F6FF, 0xFFC5A4FA,
            R.drawable.breeze_stpendulum, R.drawable.breeze_stpendulum_home, R.drawable.breeze_stpendulum_tap, R.raw.subject_stpendulum)
        Cover.STSEXTANT -> Art(R.drawable.cover_stsextant, R.drawable.thumb_stsextant, 0xFFFFF8E8, 0xFFCFA26D,
            R.drawable.breeze_stsextant, R.drawable.breeze_stsextant_home, R.drawable.breeze_stsextant_tap, R.raw.subject_stsextant)
        Cover.STDOME -> Art(R.drawable.cover_stdome, R.drawable.thumb_stdome, 0xFFF5F5FF, 0xFF86A6DC,
            R.drawable.breeze_stdome, R.drawable.breeze_stdome_home, R.drawable.breeze_stdome_tap, R.raw.subject_stdome)
        Cover.STBRUSHRIVER -> Art(R.drawable.cover_stbrushriver, R.drawable.thumb_stbrushriver, 0xFFFFF5D9, 0xFFDEB872,
            R.drawable.breeze_stbrushriver, R.drawable.breeze_stbrushriver_home, R.drawable.breeze_stbrushriver_tap, R.raw.subject_stbrushriver)
        Cover.STCATHEDRAL -> Art(R.drawable.cover_stcathedral, R.drawable.thumb_stcathedral, 0xFFFFF3F5, 0xFF9BB1F6,
            R.drawable.breeze_stcathedral, R.drawable.breeze_stcathedral_home, R.drawable.breeze_stcathedral_tap, R.raw.subject_stcathedral)
        Cover.STDANDELION -> Art(R.drawable.cover_stdandelion, R.drawable.thumb_stdandelion, 0xFFF8F9E6, 0xFF8EE2C5,
            R.drawable.breeze_stdandelion, R.drawable.breeze_stdandelion_home, R.drawable.breeze_stdandelion_tap, R.raw.subject_stdandelion)
        Cover.STSILKKITE -> Art(R.drawable.cover_stsilkkite, R.drawable.thumb_stsilkkite, 0xFFFFEFCE, 0xFFEE8D81,
            R.drawable.breeze_stsilkkite, R.drawable.breeze_stsilkkite_home, R.drawable.breeze_stsilkkite_tap, R.raw.subject_stsilkkite)
        Cover.STKINTSUGI -> Art(R.drawable.cover_stkintsugi, R.drawable.thumb_stkintsugi, 0xFFFFF0CF, 0xFFDFA978,
            R.drawable.breeze_stkintsugi, R.drawable.breeze_stkintsugi_home, R.drawable.breeze_stkintsugi_tap, R.raw.subject_stkintsugi)
        // END ATLAS_3 ART
    }
}

val Cover.art: Int get() = library.getValue(this).full
val Cover.thumb: Int get() = library.getValue(this).thumb
val Cover.ink: Color get() = library.getValue(this).ink
internal val Cover.reflection: Color get() = library.getValue(this).reflection
internal val Cover.widgetDrawing: WidgetDrawing get() = library.getValue(this).drawing

@get:RawRes internal val Cover.subjectResource: Int get() = library.getValue(this).subject
