package app.dayisle.android

import com.nlf.calendar.LunarYear
import java.time.*
import java.time.format.DateTimeFormatter
import java.time.temporal.ChronoUnit.DAYS
import java.util.Locale
import java.util.UUID
import kotlin.math.abs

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
val offsets = listOf(-1, 0, 1, 2, 3, 7, 14, 30)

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
        require(date.year in MIN_YEAR..MAX_YEAR)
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
