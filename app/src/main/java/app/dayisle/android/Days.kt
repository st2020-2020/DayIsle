package app.dayisle.android

import com.nlf.calendar.Lunar
import com.nlf.calendar.LunarYear
import java.time.*
import java.time.format.DateTimeFormatter
import java.time.temporal.ChronoUnit.DAYS
import java.util.Locale
import java.util.UUID
import kotlin.math.abs
import kotlin.math.roundToInt

enum class Kind(val label: String) { COUNTDOWN("倒数日"), ANNIVERSARY("纪念日"), BIRTHDAY("生日") }
enum class Cycle(val label: String) { ONCE("不重复"), WEEKLY("每周"), MONTHLY("每月"), YEARLY("每年") }
enum class CoverGroup(val label: String) {
    ISLE("日屿"), LENS("光影"), EAST("东方"), CRAFT("手作"), PRINT("画报")
}

enum class Cover(val label: String, val group: CoverGroup) {
    SEA("晴海", CoverGroup.ISLE),
    SPRING("樱花", CoverGroup.ISLE),
    FIELD("麦田", CoverGroup.ISLE),
    DUSK("落日", CoverGroup.ISLE),
    WINTER("初雪", CoverGroup.ISLE),
    ALPINE("日照金山", CoverGroup.LENS),
    TULIPS("花影", CoverGroup.LENS),
    STREET("雨巷", CoverGroup.LENS),
    COAST("逐浪", CoverGroup.LENS),
    COSMOS("月相", CoverGroup.LENS),
    INK("山水", CoverGroup.EAST),
    LANTERN("灯笼", CoverGroup.EAST),
    KOI("锦鲤", CoverGroup.EAST),
    OSMANTHUS("桂月", CoverGroup.EAST),
    LOTUS("荷风", CoverGroup.EAST),
    CAKE("许愿", CoverGroup.CRAFT),
    WHALE("鲸与月", CoverGroup.CRAFT),
    MAIL("情书", CoverGroup.CRAFT),
    WOOL("午睡", CoverGroup.CRAFT),
    ORBIT("星环", CoverGroup.CRAFT),
    PIXEL("像素海港", CoverGroup.PRINT),
    CANYON("峡谷公路", CoverGroup.PRINT),
    VINYL("黑胶", CoverGroup.PRINT),
    CITRUS("柠檬海岸", CoverGroup.PRINT),
    SPORT("蓝色球场", CoverGroup.PRINT)
}

val Kind.defaultCover: Cover get() = when (this) {
    Kind.COUNTDOWN -> Cover.SEA
    Kind.ANNIVERSARY -> Cover.MAIL
    Kind.BIRTHDAY -> Cover.CAKE
}

enum class Sticker(val label: String) {
    GULL("海鸥"), CAKE("蛋糕"), HEART("情书"), TRIP("旅行"), BOOK("书本"), LANTERN("灯笼"),
    FIREWORK("烟花"), TREE("圣诞树"), FLOWER("向日葵"), FLAG("山顶"), MOON("月亮"), GIFT("礼物"),
    BOAT("帆船"), CAMERA("相机"), CAT("小猫"), CLOVER("四叶草")
}
enum class Ordering(val label: String) { NEAREST("离今天最近"), NEWEST("最新创建"), EARLIEST("原始日期从早到晚"), TITLE("按名称排列") }
enum class Appearance(val label: String) { AUTO("跟随系统"), LIGHT("浅色"), DARK("深色") }

const val MIN_YEAR = 1901
const val MAX_YEAR = 2100
const val TITLE_LENGTH = 48
const val NOTE_LENGTH = 500
const val TAG_LENGTH = 12
val presetTags = listOf("家人", "伴侣", "旅行", "学习", "生活", "工作")
val offsets = listOf(-1, 0, 1, 2, 3, 7, 14, 30)

enum class HomeLayout(val label: String) { LIST("列表"), GALLERY("画廊") }
enum class TimeUnitMode(val label: String) { DAYS("天数"), YMD("年月日"), WEEKS("周数") }
data class StageProgress(val elapsed: Long, val total: Long, val fraction: Float, val percent: Int)

data class Day(
    val id: String = UUID.randomUUID().toString(),
    val title: String = "",
    val date: LocalDate,
    val kind: Kind = Kind.COUNTDOWN,
    val cycle: Cycle = Cycle.ONCE,
    val lunar: Boolean = false,
    val inclusive: Boolean = false,
    val sticker: Sticker = Sticker.GULL,
    val cover: Cover = Cover.SEA,
    val photo: String? = null,
    val note: String = "",
    val advance: Int = -1,
    val minute: Int = 540,
    val pinned: Boolean = false,
    val archived: Boolean = false,
    val preset: Boolean = false,
    val created: Long = System.currentTimeMillis(),
    val frame: PhotoFrame = PhotoFrame(),
    val otherAdvances: Set<Int> = emptySet(),
    val coverOrder: Int = 0,
    val monthDayOnly: Boolean = false,
    val tag: String = "",
    val startDate: LocalDate? = null,
) {
    val hasReminder get() = advance >= 0
    val reminderOffsets: List<Int> get() = if (!hasReminder) emptyList() else listOf(advance) + otherAdvances.sorted()
    val time: LocalTime get() = LocalTime.of(minute / 60, minute % 60)
    val repeatText get() = if (lunar && cycle == Cycle.YEARLY) "每年农历" else cycle.label
    val reminderText get() = when {
        !hasReminder -> "不提醒"
        otherAdvances.isNotEmpty() -> "${otherAdvances.size + 1} 次提醒  $time"
        advance == 0 -> "当天  ${time}"
        else -> "提前 ${advance} 天  ${time}"
    }

    fun withReminders(days: Collection<Int>, minuteOfDay: Int): Day {
        require(days.all { it >= 0 && it in offsets })
        val sorted = days.toSortedSet()
        return copy(advance = sorted.firstOrNull() ?: -1, otherAdvances = sorted.drop(1).toSet(), minute = minuteOfDay)
    }

    fun validate(): Day {
        require(UUID.fromString(id).toString() == id)
        require(title.isNotBlank() && title.length <= TITLE_LENGTH && !title.contains('\n') && !title.contains('\r'))
        require(note.length <= NOTE_LENGTH && minute in 0..1439 && advance in offsets)
        require(tag.length <= TAG_LENGTH && !tag.contains('\n') && !tag.contains('\r'))
        require(date.year in MIN_YEAR..MAX_YEAR)
        require(startDate == null || (kind == Kind.COUNTDOWN && startDate.year in MIN_YEAR..MAX_YEAR && startDate < date))
        require(kind != Kind.BIRTHDAY || cycle == Cycle.YEARLY)
        require(!monthDayOnly || kind == Kind.BIRTHDAY && date == date.asBirthdayReference(lunar))
        require(otherAdvances.isEmpty() || (hasReminder && otherAdvances.all { it in offsets && it > advance }))
        require(coverOrder >= 0)
        require(kind != Kind.ANNIVERSARY || cycle == Cycle.YEARLY || cycle == Cycle.ONCE)
        require(!lunar || cycle == Cycle.YEARLY || cycle == Cycle.ONCE)
        require(photo == null || UUID.fromString(photo).toString() == photo)
        return this
    }

    // Anchor every recurrence to the original day so a short month never causes drift.
    fun next(from: LocalDate): LocalDate? {
        if (!monthDayOnly && !date.isBefore(from)) return date
        return when (cycle) {
            Cycle.ONCE -> null
            Cycle.WEEKLY -> date.plusWeeks((DAYS.between(date, from) + 6) / 7)
            Cycle.MONTHLY -> {
                val m = YearMonth.from(from)
                fun at(month: YearMonth) = month.atDay(date.dayOfMonth.coerceAtMost(month.lengthOfMonth()))
                at(m).takeUnless { it < from } ?: at(m.plusMonths(1))
            }
            Cycle.YEARLY -> if (lunar) {
                val original = LunarDates.of(date)
                val year = LunarDates.of(from).year
                original.at(year).takeUnless { it < from } ?: original.at(year + 1)
            } else {
                date.withYear(from.year).takeUnless { it < from } ?: date.withYear(from.year + 1)
            }
        }
    }

    fun inMonth(month: YearMonth): List<LocalDate> = buildList {
        val end = month.atEndOfMonth()
        var current = next(month.atDay(1))
        while (current != null && current <= end) {
            add(current)
            current = next(current.plusDays(1))
        }
    }

    fun count(today: LocalDate, occurrence: LocalDate? = null): Count {
        // Anniversaries keep counting the days together even if a yearly alarm is set.
        val target = occurrence ?: if (kind == Kind.ANNIVERSARY) date else next(today) ?: date
        val delta = DAYS.between(today, target).toInt()
        val plusOne = inclusive && delta <= 0 && target == date && kind == Kind.ANNIVERSARY
        return Count(this, target, delta, abs(delta) + (if (plusOne) 1 else 0), plusOne)
    }

    fun nextAlarm(now: ZonedDateTime): ZonedDateTime? = nextNotice(now)?.at
}

data class Count(val day: Day, val target: LocalDate, val delta: Int, val number: Int, val ordinal: Boolean) {
    val isToday get() = delta == 0 && !ordinal
    val prefix get() = when {
        isToday -> ""
        ordinal -> "第"
        delta < 0 -> "已过"
        else -> "还有"
    }
    val spoken get() = if (isToday) "就是今天" else "$prefix ${number} 天"
    val dateLine get() = target.dotted() + "  " + target.weekday()
    val subDateLine: String get() = if (day.lunar) "$dateLine · 农历${LunarDates.of(target).text}" else dateLine
    val isPastOneOff: Boolean get() = day.kind != Kind.ANNIVERSARY && delta < 0

    fun progress(today: LocalDate): StageProgress? {
        val start = day.startDate ?: return null
        if (day.kind != Kind.COUNTDOWN || day.archived || start >= target) return null
        val total = DAYS.between(start, target).coerceAtLeast(1)
        val elapsed = DAYS.between(start, today).coerceIn(0, total)
        val fraction = elapsed.toFloat() / total.toFloat()
        return StageProgress(elapsed, total, fraction, (fraction * 100f).roundToInt().coerceIn(0, 100))
    }

    fun breakdown(today: LocalDate, mode: TimeUnitMode): String {
        if (isToday) return "就是今天"
        return when (mode) {
            TimeUnitMode.DAYS -> "$number 天"
            TimeUnitMode.WEEKS -> if (number < 7) "$number 天" else {
                val w = number / 7
                val r = number % 7
                if (r == 0) "$w 周" else "$w 周 $r 天"
            }
            TimeUnitMode.YMD -> {
                val s = minOf(today, target)
                val e = maxOf(today, target)
                val p = Period.between(s, if (ordinal) e.plusDays(1) else e)
                buildList {
                    if (p.years > 0) add("${p.years} 年")
                    if (p.months > 0) add("${p.months} 个月")
                    if (p.days > 0) add("${p.days} 天")
                }.joinToString(" ").ifEmpty { "0 天" }
            }
        }
    }

    fun breakdownSummary(today: LocalDate): String? {
        if (isToday || number < 7) return null
        if (number < 30) return breakdown(today, TimeUnitMode.WEEKS)
        return "${breakdown(today, TimeUnitMode.YMD)}  ·  ${breakdown(today, TimeUnitMode.WEEKS)}"
    }
}

fun Day.todayCelebration(today: LocalDate): String? {
    if (archived) return null
    val c = count(today)
    return when {
        kind == Kind.BIRTHDAY && c.isToday -> if (!monthDayOnly) {
            val n = if (lunar) LunarDates.of(c.target).year - LunarDates.of(date).year else c.target.year - date.year
            if (n > 0) "今天 ${n} 周岁生日" else "今天生日快乐"
        } else "今天生日快乐"
        kind == Kind.ANNIVERSARY && date <= today ->
            timeMarks(today).firstOrNull { it.date == today }?.let { "今天正好${it.label}" }
        kind == Kind.COUNTDOWN && c.isToday -> "就是今天"
        else -> null
    }
}

private val dottedFormat = DateTimeFormatter.ofPattern("yyyy.MM.dd", Locale.CHINA)
fun LocalDate.dotted(): String = format(dottedFormat)
fun LocalDate.weekday() = "周" + "一二三四五六日"[dayOfWeek.value - 1]
fun LocalDate.longDate() = "${year}年${monthValue}月${dayOfMonth}日"
fun LocalDate.shortDate() = "${monthValue}月${dayOfMonth}日"

data class MoonMonth(val code: Int, val first: LocalDate, val days: Int) {
    val name get() = monthName(code)
    fun at(day: Int): LocalDate = first.plusDays(day.coerceIn(1, days) - 1L)
}
data class MoonDate(val year: Int, val month: Int, val day: Int) {
    val text get() = monthName(month) + lunarDay(day)
    fun at(y: Int = year): LocalDate {
        val months = LunarDates.year(y)
        // In a year without the original leap month, use its regular counterpart.
        return (months.find { it.code == month } ?: months.first { it.code == abs(month) }).at(day)
    }
}

fun monthName(code: Int): String = (if (code < 0) "闰" else "") + "正二三四五六七八九十冬腊"[abs(code) - 1] + "月"
fun lunarDay(day: Int): String = when (day) {
    10 -> "初十"
    20 -> "二十"
    30 -> "三十"
    else -> "初十廿"[day / 10].toString() + "一二三四五六七八九"[day % 10 - 1]
}

// Cache month boundaries rather than invoking the complete almanac for each calendar cell.
// A Julian day at noon on 1970-01-01 is 2440588. All day arithmetic is zone independent.
object LunarDates {
    private val cache = mutableMapOf<Int, List<MoonMonth>>()
    private val termCache = mutableMapOf<Int, Map<LocalDate, String>>()
    @Synchronized fun year(y: Int): List<MoonMonth> = cache.getOrPut(y) {
        LunarYear.fromYear(y).monthsInYear.map {
            MoonMonth(it.month, LocalDate.ofEpochDay(it.firstJulianDay.toLong() - 2440588L), it.dayCount)
        }
    }
    fun of(date: LocalDate): MoonDate {
        val y = if (date < year(date.year).first().first) date.year - 1 else date.year
        val m = year(y).last { it.first <= date }
        return MoonDate(y, m.code, 1 + DAYS.between(m.first, date).toInt())
    }
    @Synchronized fun solarTerm(date: LocalDate): String? = termCache.getOrPut(date.year) {
        buildMap {
            for (y in (date.year - 1)..(date.year + 1)) {
                val table = runCatching { Lunar.fromYmd(y, 6, 1).jieQiTable }.getOrNull() ?: continue
                for ((name, solar) in table) {
                    if (solar.year == date.year && name.none { it in 'A'..'Z' || it == '_' }) {
                        put(LocalDate.of(solar.year, solar.month, solar.day), name)
                    }
                }
            }
        }
    }[date]
}

fun visibleCounts(days: List<Day>, today: LocalDate, order: Ordering, showPresets: Boolean): List<Count> {
    val counts = days.filter { !it.archived && (showPresets || !it.preset) }.map { it.count(today) }
    val sorter = when (order) {
        Ordering.NEAREST -> compareBy<Count> { abs(it.delta) }.thenBy { it.delta < 0 }
        Ordering.NEWEST -> compareByDescending { it.day.created }
        Ordering.EARLIEST -> compareBy { if (it.day.monthDayOnly) it.target else it.day.date }
        Ordering.TITLE -> {
            val collator = java.text.Collator.getInstance(Locale.CHINA)
            Comparator { a, b -> collator.compare(a.day.title, b.day.title) }
        }
    }
    return counts.sortedWith(sorter.thenByDescending { it.day.created })
}

fun featured(counts: List<Count>): Count? = counts.asSequence().filter { it.day.pinned }.minByOrNull { it.day.coverOrder }
    ?: counts.filterNot { it.day.preset }.minByOrNull { abs(it.delta) }
    ?: counts.minByOrNull { abs(it.delta) }

fun homeCovers(counts: List<Count>): List<Count> =
    counts.filter { it.day.pinned }.sortedBy { it.day.coverOrder }.ifEmpty { listOfNotNull(featured(counts)) }

fun firstDays(): List<Day> {
    fun holiday(title: String, date: LocalDate, sticker: Sticker, cover: Cover, lunar: Boolean = false) =
        Day(id = UUID.nameUUIDFromBytes(title.toByteArray()).toString(), title = title, date = date,
            sticker = sticker, cover = cover, lunar = lunar, cycle = Cycle.YEARLY, preset = true, created = 0L)
    return listOf(
        holiday("元旦", LocalDate.of(2000, 1, 1), Sticker.FIREWORK, Cover.SEA),
        holiday("春节", MoonDate(2000, 1, 1).at(), Sticker.LANTERN, Cover.LANTERN, true),
        holiday("情人节", LocalDate.of(2000, 2, 14), Sticker.HEART, Cover.MAIL),
        holiday("劳动节", LocalDate.of(2000, 5, 1), Sticker.FLOWER, Cover.FIELD),
        holiday("端午节", MoonDate(2000, 5, 5).at(), Sticker.BOAT, Cover.LOTUS, true),
        holiday("中秋节", MoonDate(2000, 8, 15).at(), Sticker.MOON, Cover.OSMANTHUS, true),
        holiday("国庆节", LocalDate.of(2000, 10, 1), Sticker.FLAG, Cover.ALPINE),
        holiday("圣诞节", LocalDate.of(2000, 12, 25), Sticker.TREE, Cover.WINTER)
    )
}
