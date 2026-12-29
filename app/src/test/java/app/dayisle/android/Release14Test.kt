package app.dayisle.android

import org.junit.Assert.*
import org.junit.Test
import java.time.LocalDate
import java.util.UUID

class Release14Test {
    private val today = LocalDate.of(2026, 12, 28)

    @Test fun allTwentyFourSolarTermsResolveIn2026() {
        val terms = mutableMapOf<String, LocalDate>()
        var d = LocalDate.of(2026, 1, 1)
        val end = LocalDate.of(2026, 12, 31)
        while (d <= end) {
            LunarDates.solarTerm(d)?.let { name -> terms[name] = d }
            d = d.plusDays(1)
        }
        assertEquals(24, terms.size)
        assertEquals(LocalDate.of(2026, 1, 5), terms["小寒"])
        assertEquals(LocalDate.of(2026, 1, 20), terms["大寒"])
        assertEquals(LocalDate.of(2026, 2, 4), terms["立春"])
        assertEquals(LocalDate.of(2026, 12, 22), terms["冬至"])
        assertNull(LunarDates.solarTerm(LocalDate.of(2026, 12, 28)))
    }

    @Test fun countBreakdownSubDateLineAndPastOneOff() {
        val lunarBday = Day(title = "妈妈生日", date = LocalDate.of(1990, 9, 25), kind = Kind.BIRTHDAY, cycle = Cycle.YEARLY, lunar = true)
        assertTrue(lunarBday.count(today).subDateLine.contains("农历"))
        val solarPast = Day(title = "旧考试", date = today.minusDays(5), kind = Kind.COUNTDOWN)
        assertTrue(solarPast.count(today).isPastOneOff)
        val anniv = Day(title = "在一起", date = LocalDate.of(2023, 6, 26), kind = Kind.ANNIVERSARY, cycle = Cycle.YEARLY)
        assertFalse(anniv.count(today).isPastOneOff)
        val c = Day(title = "旅行", date = today.plusDays(400)).count(today)
        assertEquals("400 天", c.breakdown(today, TimeUnitMode.DAYS))
        assertEquals("57 周 1 天", c.breakdown(today, TimeUnitMode.WEEKS))
        assertTrue(c.breakdown(today, TimeUnitMode.YMD).contains("1 年"))
        assertNotNull(c.breakdownSummary(today))
        val soon = Day(title = "后天", date = today.plusDays(2)).count(today)
        assertNull(soon.breakdownSummary(today))
        val todayCount = Day(title = "今天", date = today).count(today)
        assertEquals("就是今天", todayCount.breakdown(today, TimeUnitMode.YMD))
        assertNull(todayCount.breakdownSummary(today))
    }

    @Test fun stageProgressBoundsAndKindCheck() {
        val plan = Day(title = "备考", date = today.plusDays(50), startDate = today.minusDays(50))
        val mid = plan.count(today).progress(today)!!
        assertEquals(50L, mid.elapsed)
        assertEquals(100L, mid.total)
        assertEquals(50, mid.percent)
        val before = plan.count(today).progress(today.minusDays(60))!!
        assertEquals(0L, before.elapsed)
        assertEquals(0, before.percent)
        val after = plan.count(today).progress(today.plusDays(80))!!
        assertEquals(100L, after.elapsed)
        assertEquals(100, after.percent)
        assertNull(Day(title = "无起始", date = today.plusDays(10)).count(today).progress(today))
        assertNull(plan.copy(archived = true).count(today).progress(today))
    }

    @Test fun todayCelebrationCoversBirthdayMilestonesAndCountdown() {
        val bdayWithYear = Day(title = "小满", date = today.minusYears(20), kind = Kind.BIRTHDAY, cycle = Cycle.YEARLY)
        assertEquals("今天 20 周岁生日", bdayWithYear.todayCelebration(today))
        val bdayNoYear = Day(title = "小满", date = today.asBirthdayReference(false), kind = Kind.BIRTHDAY, cycle = Cycle.YEARLY, monthDayOnly = true)
        assertEquals("今天生日快乐", bdayNoYear.todayCelebration(today))
        val anniv520 = Day(title = "相遇", date = today.minusDays(520), kind = Kind.ANNIVERSARY, cycle = Cycle.YEARLY)
        assertEquals("今天正好满 520 天", anniv520.todayCelebration(today))
        val countdown = Day(title = "出发", date = today, kind = Kind.COUNTDOWN)
        assertEquals("就是今天", countdown.todayCelebration(today))
        assertNull(countdown.copy(archived = true).todayCelebration(today))
        assertNull(Day(title = "以后", date = today.plusDays(3)).todayCelebration(today))
    }

    @Test fun lunarQuickDateSuggestionsRespectBoundariesAndValidity() {
        val bday = QuickDate.suggest("农历八月十五妈妈生日", today, Kind.BIRTHDAY)!!
        assertTrue(bday.lunar && bday.monthDayOnly)
        assertEquals("妈妈生日", bday.title)
        assertEquals(8, LunarDates.of(bday.date).month)
        assertEquals(15, LunarDates.of(bday.date).day)

        val spring = QuickDate.suggest("2027年农历正月初一春节", today, Kind.COUNTDOWN)!!
        assertTrue(spring.lunar && !spring.monthDayOnly)
        assertEquals("春节", spring.title)
        assertEquals(MoonDate(2027, 1, 1).at(), spring.date)

        val littleNewYear = QuickDate.suggest("腊月廿三小年", today, Kind.COUNTDOWN)!!
        assertTrue(littleNewYear.lunar)
        assertEquals("小年", littleNewYear.title)
        assertEquals(12, LunarDates.of(littleNewYear.date).month)
        assertEquals(23, LunarDates.of(littleNewYear.date).day)
        assertTrue(littleNewYear.date >= today)

        assertNull(QuickDate.suggest("2026年农历二月三十纪念", today, Kind.COUNTDOWN))
        assertNull(QuickDate.suggest("参加农历八月十五聚会", today, Kind.COUNTDOWN))
    }

    @Test fun codecRoundTripsNewFieldsAndValidatesConstraints() {
        val photoKey = UUID.randomUUID().toString()
        val rich = Day(
            title = "毕业旅行",
            date = today.plusDays(90),
            photo = photoKey,
            frame = PhotoFrame(1.4f, .3f, .7f, light = true),
            tag = "旅行",
            startDate = today.minusDays(10)
        )
        assertEquals(rich, Codec.restore(Codec.backup(listOf(rich))).single())

        val legacyJson = Codec.encode(rich).apply {
            remove("photoLight"); remove("tag"); remove("startDate")
        }
        val decoded = Codec.decode(legacyJson)
        assertFalse(decoded.frame.light)
        assertEquals("", decoded.tag)
        assertNull(decoded.startDate)

        assertThrows(IllegalArgumentException::class.java) {
            rich.copy(startDate = rich.date).validate()
        }
        assertThrows(IllegalArgumentException::class.java) {
            rich.copy(kind = Kind.ANNIVERSARY, cycle = Cycle.YEARLY).validate()
        }
        assertThrows(IllegalArgumentException::class.java) {
            rich.copy(tag = "字".repeat(TAG_LENGTH + 1)).validate()
        }
    }

    @Test fun dateCalcSpanAndShiftAreExact() {
        val start = LocalDate.of(2026, 12, 28) // Monday
        val end = LocalDate.of(2027, 1, 7)    // Thursday (10 days later)
        val span = calcDateSpan(start, end)
        assertEquals(10L, span.days)
        assertEquals(span.days, span.workdays + span.weekendDays)
        assertEquals(8L, span.workdays)
        assertEquals(2L, span.weekendDays)
        assertEquals("1 周 3 天", span.weeks)
        assertEquals(span, calcDateSpan(end, start))
        assertEquals(LocalDate.of(2027, 4, 7), shiftDate(start, 100, true))
        assertEquals(LocalDate.of(2026, 9, 19), shiftDate(start, 100, false))
        assertNull(shiftDate(start, 0, true))
        assertNull(shiftDate(LocalDate.of(2100, 12, 1), 60, true))
    }

    @Test fun agendaScopesLimitAndMiniScenicOverride() {
        val presets = firstDays()
        val p1 = Day(title = "出发", date = today.plusDays(1), kind = Kind.COUNTDOWN)
        val p2 = Day(title = "生日", date = today.plusDays(2), kind = Kind.BIRTHDAY, cycle = Cycle.YEARLY)
        val p3 = Day(title = "纪念", date = today.plusDays(3), kind = Kind.ANNIVERSARY, cycle = Cycle.YEARLY)
        val p4 = Day(title = "考试", date = today.plusDays(4), kind = Kind.COUNTDOWN)
        val p5 = Day(title = "体检", date = today.plusDays(5), kind = Kind.COUNTDOWN)
        val p6 = Day(title = "露营", date = today.plusDays(6), kind = Kind.COUNTDOWN)
        val lib = Library(presets + listOf(p1, p2, p3, p4, p5, p6), Preferences())

        assertEquals(3, WidgetSpec(WidgetStyle.AGENDA).counts(lib, today).size)
        assertEquals(5, WidgetSpec(WidgetStyle.AGENDA).counts(lib, today, limit = 5).size)
        assertTrue(WidgetSpec(WidgetStyle.AGENDA, agendaScope = AgendaScope.PERSONAL).counts(lib, today, 10).none { it.day.preset })
        assertTrue(WidgetSpec(WidgetStyle.AGENDA, agendaScope = AgendaScope.BIRTHDAY).counts(lib, today, 10).all { it.day.kind == Kind.BIRTHDAY })
        assertTrue(WidgetSpec(WidgetStyle.AGENDA, agendaScope = AgendaScope.ANNIVERSARY).counts(lib, today, 10).all { it.day.kind == Kind.ANNIVERSARY })

        val mini = WidgetSpec(WidgetStyle.MINI, dayId = p1.id, cover = Cover.WHALE, scenic = true)
        assertEquals(Cover.WHALE, mini.counts(lib, today).single().day.cover)
        val miniPlain = mini.copy(scenic = false)
        assertEquals(p1.cover, miniPlain.counts(lib, today).single().day.cover)
    }

    @Test fun blendEdgePixelPreservesLeftAndTopBleedZones() {
        val lake = 0xFFA2BFCE.toInt()
        val sky = 0xFFFCBED3.toInt()
        // Wide widget left bleed below top-left corner stays pure left-edge color (lake)
        assertEquals(lake, Banner.blendEdgePixel(lake, sky, 0.0f, 0.8f))
        assertEquals(lake, Banner.blendEdgePixel(lake, sky, 0.10f, 0.80f))
        // Tall widget top bleed right of top-left corner stays pure top-edge color (sky)
        assertEquals(sky, Banner.blendEdgePixel(lake, sky, 0.8f, 0.0f))
        assertEquals(sky, Banner.blendEdgePixel(lake, sky, 0.80f, 0.10f))
        // Corner pixel with identical left & top stays identical
        assertEquals(sky, Banner.blendEdgePixel(sky, sky, 0.0f, 0.0f))
    }
}
