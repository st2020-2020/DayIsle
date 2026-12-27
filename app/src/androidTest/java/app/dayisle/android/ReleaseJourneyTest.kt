package app.dayisle.android

import android.graphics.Bitmap
import android.net.Uri
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.test.ext.junit.runners.AndroidJUnit4
import java.io.File
import java.time.LocalDate
import java.util.zip.ZipFile
import org.junit.After
import org.junit.Assert.*
import org.junit.Before
import org.junit.Assume.assumeTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class ReleaseJourneyTest {
    @get:Rule val ui = createAndroidComposeRule<MainActivity>()
    private val repo get() = ui.activity.repository
    private val today get() = LocalDate.now()
    private val prefix = "测试新功能 · "
    private lateinit var original: Preferences
    private fun text(label: String) = ui.onNodeWithText(label)
    private fun desc(label: String) = ui.onNodeWithContentDescription(label)
    private fun ready(matcher: SemanticsMatcher): SemanticsNodeInteraction {
        ui.waitUntil(10_000) { ui.onAllNodes(matcher).fetchSemanticsNodes().isNotEmpty() }
        ui.waitForIdle()
        return ui.onNode(matcher)
    }
    private fun label(s: String) = ready(hasText(s))
    private fun click(s: String) = ready(hasContentDescription(s)).performClick()
    private fun cover(d: Day) = ready(hasContentDescription(d.title + "，", substring = true))
    private fun day(name: String, delta: Long = 20) = Day(title = prefix + name, date = today.plusDays(delta))

    @Before fun setUp() {
        ready(hasContentDescription("设置"))
        original = repo.load().prefs
        repo.preferences(original.copy(holidays = false))
        ui.waitForIdle()
    }

    @After fun cleanup() {
        val data = repo.load()
        (data.days + data.removed.map { it.day }).filter { it.title.startsWith(prefix) }.forEach { repo.delete(it.id) }
        if (::original.isInitialized) repo.preferences(original)
    }

    @Test fun swipingDoesNotChangeLinkedWidgetsUntilAPageIsPromoted() {
        val a = day("第一张").copy(cover = Cover.WHALE, pinned = true)
        val b = day("另一张").copy(cover = Cover.ALPINE, pinned = true)
        repo.save(b)
        repo.save(a)
        cover(a).assertIsDisplayed()
        desc("首页封面，左右滑动切换").performTouchInput { swipeLeft() }
        ui.waitForIdle()
        cover(b).assertIsDisplayed()
        val widget = WidgetSpec(WidgetStyle.SCENE)
        assertEquals(a.id, widget.counts(repo.load(), today).single().day.id)
        click("管理首页封面")
        label("设为首张").performScrollTo().performClick()
        ui.waitUntil(8000) { repo.load().front(today)?.day?.id == b.id }
        click("返回")
        cover(b).assertIsDisplayed()
        ui.activityRule.scenario.recreate()
        cover(b).assertIsDisplayed()
        assertEquals(b.id, widget.counts(repo.load(), today).single().day.id)
        assertEquals(a.id, widget.copy(dayId = a.id).counts(repo.load(), today).single().day.id)
    }

    @Test fun draggingACoverChangesItsPositionAndKeepsTheOtherCardsInOrder() {
        val c = day("丙").copy(pinned = true)
        val b = day("乙").copy(pinned = true)
        val a = day("甲").copy(pinned = true)
        listOf(c, b, a).forEach { repo.save(it) }
        click("管理首页封面")
        label("长按拖动排序")
        val second = label(b.title).performScrollTo()
        val dy = text(a.title).fetchSemanticsNode().boundsInRoot.center.y -
            second.fetchSemanticsNode().boundsInRoot.center.y
        second.performTouchInput {
            down(center)
            advanceEventTime(viewConfiguration.longPressTimeoutMillis + 150)
            moveTo(center)
            repeat(10) { moveBy(Offset(0f, dy * .11f), delayMillis = 20) }
            up()
        }
        ui.waitUntil(6000) { repo.load().front(today)?.day?.id == b.id }
        val ids = repo.load().visible.filter { it.pinned }.sortedBy { it.coverOrder }.map { it.id }
        assertEquals(listOf(b.id, a.id, c.id), ids)
        repo.reorderCovers(listOf(a.id, b.id))
        assertEquals(b.id, repo.load().front(today)?.day?.id)
        click("返回")
        cover(b).assertIsDisplayed()
    }

    @Test fun quickBirthdaySavesWithoutAnAgeOrAReferenceYear() {
        click("添加日子")
        label("新建日子")
        text("生日").performClick()
        val title = prefix + "闰日"
        desc("日子名称").performTextInput("2月29日" + title)
        label("使用 每年2月29日").performClick()
        label("生日日期").performClick()
        label("只记月日").assertIsDisplayed()
        label("确定").assertIsDisplayed().performClick()
        ui.activityRule.scenario.recreate()
        label("每年2月29日").assertIsDisplayed()
        text("保存").performClick()
        label("生日 · 只记月日").performScrollTo().assertIsDisplayed()
        text("出生日期").assertDoesNotExist()
        text("里程碑").assertDoesNotExist()
        ui.onNodeWithText("2000年", substring = true).assertDoesNotExist()
        val entry = repo.load().days.single { it.title == title }
        assertTrue(entry.monthDayOnly)
        assertEquals("2月29日", entry.birthdayMonthDay)
        assertTrue(entry.count(today).target >= today)
    }

    @Test fun choosingALunarBirthdaySurvivesSwitchingBetweenFullAndShortDates() {
        click("添加日子")
        label("新建日子")
        text("生日").performClick()
        desc("日子名称").performTextInput(prefix + "农历")
        text("出生日期").performClick()
        label("农历").performClick()
        label("只记月日").performScrollTo().performClick()
        label("只记月日").performScrollTo().performClick()
        label("只记月日").performScrollTo().performClick()
        text("确定").assertIsDisplayed().performClick()
        label("生日日期")
        text("保存").performClick()
        label("生日 · 只记月日")
        val entry = repo.load().days.single { it.title == prefix + "农历" }
        assertTrue(entry.lunar && entry.monthDayOnly)
        assertEquals(today.asBirthdayReference(true), entry.date)
    }

    @Test fun setThreeRemindersAndDisableThemDirectlyFromTheAgenda() {
        assumeTrue("Grant notification permission on the disposable test build", ui.activity.notificationsEnabled())
        val d = day("旅行")
        repo.save(d)
        click("提醒日程")
        label("选择日子").performClick()
        label(d.title).performClick()
        label("提前 7 天").performScrollTo().performClick()
        text("当天").performScrollTo().performClick()
        text("提前 1 天").performScrollTo().performClick()
        label("确定 · 3 次提醒").assertIsDisplayed().performClick()
        label("已设提醒")
        assertEquals(listOf(0, 1, 7), repo.load()[d.id]!!.reminderOffsets)
        label(d.title).performClick()
        label("不提醒").performScrollTo().performClick()
        label("确定").assertIsDisplayed().performClick()
        label("还没有待发送的提醒")
        assertFalse(repo.load()[d.id]!!.hasReminder)
    }

    @Test fun customMilestoneCreatesOneCountdownWithTheCorrectInclusiveDate() {
        val d = day("相识", -500).copy(kind = Kind.ANNIVERSARY, cycle = Cycle.YEARLY, inclusive = true)
        repo.save(d)
        cover(d).performClick()
        label("自定义天数").performScrollTo().performClick()
        ready(hasContentDescription("里程碑天数")).performTextReplacement("1314")
        val target = d.date.plusDays(1313)
        ready(hasText(target.longDate(), substring = true)).performScrollTo().assertIsDisplayed()
        text("为这一天添加倒数").assertIsDisplayed().performClick()
        label("新建日子")
        val name = d.title + " · 第 1314 天"
        text(name).assertIsDisplayed()
        text("保存").performClick()
        label("日子详情")
        assertEquals(target, repo.load().days.single { it.title == name }.date)
        click("返回")
        label("自定义天数").performScrollTo().performClick()
        ready(hasContentDescription("里程碑天数")).performTextReplacement("1314")
        label("查看已有倒数").assertIsDisplayed().performClick()
        label("日子详情")
        assertEquals(1, repo.load().days.count { it.title == name })
    }

    @Test fun deletingCanBeUndoneAndLaterRestoredFromSettings() {
        val d = day("等你回来").copy(pinned = true)
        repo.save(d)
        fun remove() {
            cover(d).performClick()
            click("更多操作")
            label("删除日子").performClick()
            label("删除").performClick()
            label("撤销")
            assertNull(repo.load()[d.id])
        }
        remove()
        text("撤销").performClick()
        cover(d).assertIsDisplayed()
        remove()
        click("设置")
        label("最近删除").performScrollTo().performClick()
        label("恢复").performClick()
        label("没有最近删除的日子")
        assertEquals(d, repo.load()[d.id])
    }

    @Test fun anniversaryReminderRequiresExplicitConsentToStartRepeating() {
        assumeTrue("Grant notification permission on the disposable test build", ui.activity.notificationsEnabled())
        val d = day("相遇", -200).copy(kind = Kind.ANNIVERSARY, cycle = Cycle.ONCE)
        repo.save(d)
        cover(d).performClick()
        label("1 周年").performScrollTo().performClick()
        label("开启每年纪念并提醒").assertIsNotEnabled()
        assertEquals(Cycle.ONCE, repo.load()[d.id]!!.cycle)
        text("提前 7 天").performScrollTo().performClick()
        text("当天").performScrollTo().performClick()
        label("开启每年纪念并提醒").assertIsDisplayed().performClick()
        ui.waitUntil(6000) { repo.load()[d.id]?.cycle == Cycle.YEARLY }
        val after = repo.load()[d.id]!!
        assertEquals(listOf(0, 7), after.reminderOffsets)
        assertEquals(200, after.count(today).number)
    }

    @Test fun backupMergesAPresetReminderButNeverOverwritesLocalChoices() {
        val preset = repo.load().days.first { it.preset && !it.hasReminder && !it.pinned && !it.archived }
        val saved = preset.copy(pinned = true).withReminders(setOf(0, 7), 510)
        val archive = File(ui.activity.cacheDir, "holiday-reminders.zip")
        try {
            repo.save(saved)
            repo.exportTo(Uri.fromFile(archive))
            repo.save(preset)
            assertEquals(1, repo.importFrom(Uri.fromFile(archive)))
            assertEquals(saved, repo.load()[preset.id])
            repo.changeReminders(preset.id, setOf(1), 450)
            assertEquals(0, repo.importFrom(Uri.fromFile(archive)))
            assertEquals(saved.withReminders(setOf(1), 450), repo.load()[preset.id])
            repo.moveToTrash(preset.id)
            assertEquals(0, repo.importFrom(Uri.fromFile(archive)))
            assertTrue(repo.restoreDay(preset.id))
            assertFalse(repo.purgeRemoved(preset.id))
            assertNotNull(repo.load()[preset.id])
        } finally {
            repo.restoreDay(preset.id)
            repo.save(preset)
            archive.delete()
        }
    }

    @Test fun deletedPhotosAreRetainedPrivatelyThenPurgedAtExpiry() {
        val ctx = ui.activity
        val image = File(ctx.cacheDir, "trash-source.jpg")
        val zip = File(ctx.cacheDir, "trash-new.zip")
        val snapshot = File(ctx.cacheDir, "trash-old.zip")
        try {
            val bitmap = Bitmap.createBitmap(250, 200, Bitmap.Config.ARGB_8888)
            image.outputStream().use { bitmap.compress(Bitmap.CompressFormat.JPEG, 85, it) }
            bitmap.recycle()
            val key = ctx.copyPhoto(Uri.fromFile(image))
            val d = day("照片").copy(photo = key, advance = 0, otherAdvances = setOf(1, 7), pinned = true)
            repo.save(d)
            repo.exportTo(Uri.fromFile(snapshot))
            repo.moveToTrash(d.id)
            assertTrue(ctx.photoFile(key).exists())
            assertTrue(WidgetSpec(WidgetStyle.SCENE, dayId = d.id).counts(repo.load(), today).isEmpty())
            assertEquals(0, repo.importFrom(Uri.fromFile(snapshot)))
            repo.exportTo(Uri.fromFile(zip))
            ZipFile(zip).use { z ->
                assertNull(z.getEntry("$key.jpg"))
                val json = z.getInputStream(z.getEntry("days.json")).bufferedReader().use { it.readText() }
                assertFalse(json.contains(d.id))
            }
            val active = day("新封面").copy(pinned = true)
            repo.save(active)
            assertTrue(repo.restoreDay(d.id))
            assertEquals(active.id, repo.load().front(today)!!.day.id)
            assertEquals(d.copy(coverOrder = 1), repo.load()[d.id])
            repo.moveToTrash(d.id, System.currentTimeMillis() - 31L * 86_400_000)
            assertFalse(ctx.photoFile(key).exists())
            assertFalse(repo.restoreDay(d.id))
            assertNull(repo.load()[d.id])
        } finally {
            listOf(image, zip, snapshot).forEach { it.delete() }
        }
    }
}
