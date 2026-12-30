package app.dayisle.android

import android.graphics.Bitmap
import android.graphics.Color
import android.content.Intent
import android.net.Uri
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.test.ext.junit.runners.AndroidJUnit4
import java.io.File
import java.time.LocalDate
import java.util.UUID
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
import org.junit.After
import org.junit.Assert.*
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class JourneyTest {
    @get:Rule val ui = createAndroidComposeRule<MainActivity>()
    private val repo get() = ui.activity.repository
    private val testTitle = "测试 · 青岛的海"
    private fun desc(name: String) = ui.onNodeWithContentDescription(name)
    private fun text(name: String) = ui.onNodeWithText(name)
    private fun awaitText(value: String) {
        ui.waitUntil(6000) { ui.onAllNodesWithText(value).fetchSemanticsNodes().isNotEmpty() }
        ui.waitForIdle()
    }
    private fun awaitDesc(value: String) {
        ui.waitUntil(6000) { ui.onAllNodesWithContentDescription(value).fetchSemanticsNodes().isNotEmpty() }
        ui.waitForIdle()
    }

    @After fun cleanup() {
        repo.load().days.filter { it.title.startsWith(testTitle) }.forEach { repo.delete(it.id) }
        repo.load().removed.filter { it.day.title.startsWith(testTitle) }.forEach { repo.delete(it.day.id) }
        repo.preferences(Preferences())
    }

    @Test fun createReopenEditArchiveRestoreDelete() {
        awaitDesc("添加日子")
        desc("添加日子").performClick()
        awaitText("新建日子")
        text("保存").assertIsNotEnabled()
        desc("日子名称").performTextInput(testTitle)
        desc("日子名称").performImeAction()
        desc("更换图标，当前旅行").performClick()
        awaitText("选择图标")
        desc("相机").performScrollTo().assertIsDisplayed().performClick()
        awaitDesc("更换图标，当前相机")
        text("保存").performClick()
        awaitText("日子详情")
        text(testTitle).performScrollTo().assertIsDisplayed()
        val day = repo.load().days.single { it.title == testTitle }
        assertEquals(Sticker.CAMERA, day.sticker)
        assertEquals(LocalDate.now().plusDays(1), day.date)
        ui.activityRule.scenario.recreate()
        awaitText("日子详情")
        text("编辑").performClick()
        awaitText("编辑日子")
        desc("日子名称").performTextReplacement(testTitle + "边")
        desc("备注").performScrollTo().performTextInput("留给自己的笔记")
        text("保存").performClick()
        awaitText("日子详情")
        assertEquals("留给自己的笔记", repo.load()[day.id]?.note)
        text("分享日子").performClick()
        awaitText("保存图片")
        ui.waitUntil(5000) { ui.onAllNodes(hasText("保存图片") and isEnabled()).fetchSemanticsNodes().isNotEmpty() }
        desc("返回").performClick()
        awaitText("日子详情")
        desc("更多操作").performClick()
        awaitText("归档")
        text("归档").performClick()
        awaitDesc("设置")
        assertTrue(repo.load()[day.id]!!.archived)
        desc("设置").performClick()
        awaitText("已归档")
        text("已归档").performScrollTo().performClick()
        awaitText(testTitle + "边")
        text(testTitle + "边").performClick()
        awaitText("日子详情")
        desc("更多操作").performClick()
        awaitText("移出归档")
        text("移出归档").performClick()
        awaitText("归档里还是空的")
        assertFalse(repo.load()[day.id]!!.archived)
        desc("返回").performClick()
        awaitText("外观")
        desc("返回").performClick()
        awaitDesc("搜索日子")
        desc("搜索日子").performClick()
        awaitDesc("搜索名称、日期或备注")
        desc("搜索名称、日期或备注").performTextInput("留给自己")
        text(testTitle + "边").assertIsDisplayed().performClick()
        awaitText("日子详情")
        desc("更多操作").performClick()
        awaitText("删除日子")
        text("删除日子").performClick()
        awaitText("删除这个日子？")
        text("删除").performClick()
        awaitText("没有找到日子")
        assertNull(repo.load()[day.id])
    }

    @Test fun calendarDayPreselectionSurvivesRecreation() {
        awaitText("日历")
        text("日历").performClick()
        awaitDesc("下个月")
        desc("下个月").performClick()
        val next = LocalDate.now().withDayOfMonth(14).plusMonths(1)
        awaitText("${next.year}年${next.monthValue}月")
        ui.onNodeWithContentDescription(next.longDate(), substring = true).performClick()
        awaitText("查看全月")
        desc("添加日子").performClick()
        awaitText("新建日子")
        text(next.longDate()).assertIsDisplayed()
        desc("日子名称").performTextInput(testTitle)
        ui.activityRule.scenario.recreate()
        awaitText("新建日子")
        text(next.longDate()).assertIsDisplayed()
        text(testTitle).assertIsDisplayed()
        text("保存").performClick()
        awaitText("日子详情")
        assertEquals(next, repo.load().days.single { it.title == testTitle }.date)
    }

    @Test fun annualLunarBirthdayAndCancelConfirmation() {
        awaitDesc("添加日子")
        desc("添加日子").performClick()
        awaitText("新建日子")
        text("生日").performClick()
        desc("日子名称").performTextReplacement(testTitle)
        text("出生日期").performClick()
        awaitText("选择日期")
        text("农历").performClick()
        text("确定").performClick()
        awaitText("每年农历")
        desc("返回").performClick()
        awaitText("放弃这次编辑？")
        text("取消").performClick()
        text("保存").performClick()
        awaitText("日子详情")
        val birthday = repo.load().days.single { it.title == testTitle }
        assertTrue(birthday.lunar)
        assertEquals(Kind.BIRTHDAY, birthday.kind)
        assertEquals(Cycle.YEARLY, birthday.cycle)
        assertEquals(Sticker.CAKE, birthday.sticker)
    }

    @Test fun preferencesAndEmptyState() {
        awaitDesc("设置")
        desc("设置").performClick()
        awaitText("外观")
        text("外观").performClick()
        awaitText("深色")
        text("深色").performClick()
        ui.waitUntil(3000) { repo.load().prefs.appearance == Appearance.DARK }
        text("显示内置节日").performClick()
        ui.waitUntil(3000) { !repo.load().prefs.holidays }
        desc("返回").performClick()
        awaitText("你的第一个日子")
        assertTrue(repo.load().visible.isEmpty())
        assertTrue(repo.load().days.any { it.preset })
    }

    @Test fun photosAndZipRoundTrip() {
        val ctx = ui.activity
        val baseFile = File(ctx.cacheDir, "dayisle-test-original.jpg")
        val zip = File(ctx.cacheDir, "dayisle-test.zip")
        val original = Bitmap.createBitmap(1300, 750, Bitmap.Config.ARGB_8888)
        original.eraseColor(Color.MAGENTA)
        baseFile.outputStream().use { original.compress(Bitmap.CompressFormat.JPEG, 94, it) }
        original.recycle()
        val key = ctx.copyPhoto(Uri.fromFile(baseFile))
        val photoBytes = ctx.photoFile(key).readBytes()
        val d = Day(title = testTitle, note = "中文测试\n🍉", date = LocalDate.now(), photo = key,
            frame = PhotoFrame(1.8f, .4f, .6f))
        repo.save(d)
        repo.exportTo(Uri.fromFile(zip))
        assertEquals(0, repo.importFrom(Uri.fromFile(zip)))
        repo.delete(d.id)
        assertFalse(ctx.photoFile(key).exists())
        assertEquals(1, repo.importFrom(Uri.fromFile(zip)))
        val loaded = repo.load()[d.id]!!
        assertEquals(d, loaded.copy(photo = key))
        assertNotEquals(key, loaded.photo)
        assertTrue(ctx.photoFile(loaded.photo!!).exists())
        assertArrayEquals(photoBytes, ctx.photoFile(loaded.photo).readBytes())
        val render = Postcard.render(ctx, loaded.count(LocalDate.now()), LocalDate.now())
        assertEquals(1080, render.width)
        assertEquals(255, Color.alpha(render.getPixel(400, 200)))
        render.recycle()
        zip.delete()
        baseFile.delete()
    }

    @Test fun dateHintAppliesOnlyWhenTappedAndSetsTheRightDay() {
        awaitDesc("添加日子")
        desc("添加日子").performClick()
        awaitText("新建日子")
        val target = LocalDate.now().plusDays(32)
        val typed = target.longDate() + testTitle
        desc("日子名称").performTextInput(typed)
        text("使用 " + target.longDate()).assertIsDisplayed().performClick()
        text(testTitle).assertIsDisplayed()
        text(target.longDate()).assertIsDisplayed()
        text("保存").performClick()
        awaitText("日子详情")
        assertEquals(target, repo.load().days.single { it.title == testTitle }.date)
    }

    @Test fun corruptImportDoesNotPartiallyReplaceLocalData() {
        val ctx = ui.activity
        val local = Day(title = testTitle, date = LocalDate.now(), pinned = true)
        repo.save(local)
        val current = repo.load()
        val conflict = local.copy(title = "被不正确地覆盖")
        val incoming = Day(title = testTitle + " · 新日子", date = local.date)
        val missing = Day(title = testTitle + " · 缺失照片", date = local.date, photo = UUID.randomUUID().toString())
        val zip = File(ctx.cacheDir, "incomplete-test.zip")
        try {
            ZipOutputStream(zip.outputStream()).use {
                it.putNextEntry(ZipEntry("days.json"))
                it.write(Codec.backup(listOf(conflict, incoming, missing)).toByteArray())
                it.closeEntry()
            }
            val failure = runCatching { repo.importFrom(Uri.fromFile(zip)) }.exceptionOrNull()
            assertTrue(failure is IllegalArgumentException)
            assertEquals(current, repo.load())
            assertEquals(local, repo.load()[local.id])
            assertNull(repo.load()[incoming.id])
        } finally {
            zip.delete()
        }
    }

    @Test fun widgetGuideExplainsWhereVivoKeepsAppWidgets() {
        awaitDesc("设置")
        desc("设置").performClick()
        awaitText("桌面小组件")
        text("桌面小组件").performClick()
        awaitText("方卡")
        text("方卡").performClick()
        val guide = if (DayWidget.canPin(ui.activity)) "找不到日屿？查看手动添加方法" else "查看添加步骤"
        text(guide).performClick()
        awaitText("vivo / iQOO")
        text("vivo / iQOO").performClick()
        awaitText("滑到列表最底部")
        ui.onNodeWithText("应用挂件", substring = true).assertExists()
        text("拖动「方卡」到桌面").assertExists()
        text("去桌面手动添加").performScrollTo().assertIsEnabled()
        text("其他手机").performScrollTo().performClick()
        awaitText("在应用列表找到「日屿」")
    }

    @Test fun configureWidgetSizesAndCardThemes() {
        awaitDesc("设置")
        desc("设置").performClick()
        awaitText("桌面小组件")
        text("桌面小组件").performClick()
        awaitText("方卡")
        awaitDesc("风景小组件预览")
        text("方卡").performClick()
        awaitDesc("方卡小组件预览")
        text("深海").performScrollTo().performClick()
        text("深海").assertIsSelected()
        text("显示日子").performScrollTo().performClick()
        awaitText("元旦")
        text("元旦").performScrollTo().performClick()
        awaitText("横条")
        text("横条").performScrollTo().performClick()
        awaitDesc("横条小组件预览")
        text("清单").performClick()
        awaitDesc("清单小组件预览")
        text("即将到来").assertExists()
    }

    @Test fun reminderPreviewsNextOccurrenceAndCanBeDisabled() {
        awaitDesc("添加日子")
        desc("添加日子").performClick()
        awaitText("新建日子")
        val date = LocalDate.now().plusDays(15)
        desc("日子名称").performTextInput(date.longDate() + testTitle)
        desc("日子名称").performImeAction()
        text("使用 " + date.longDate()).performClick()
        text("提醒").performScrollTo().performClick()
        awaitText("提醒时间")
        text("提前 2 天").performClick()
        val preview = "下次提醒  ${date.minusDays(2).longDate()}  09:00"
        text(preview).performScrollTo().assertIsDisplayed()
        text("确定  09:00").assertIsDisplayed().performClick()
        awaitText("提前 2 天  09:00")
        text("提醒").performScrollTo().performClick()
        awaitText("提醒时间")
        text("不提醒").performScrollTo().performClick()
        text("确定").assertIsDisplayed().performClick()
        text("保存").performClick()
        awaitText("日子详情")
        assertFalse(repo.load().days.single { it.title == testTitle }.hasReminder)
        // Also exercise the TalkBack action on the last row of a scrollable detail view.
        text("提醒").performScrollTo().assertIsDisplayed().performSemanticsAction(SemanticsActions.OnClick)
        awaitText("提醒时间")
    }

    @Test fun longPressAndLiveCoverPreview() {
        awaitDesc("搜索日子")
        val front = repo.load().front(LocalDate.now())!!.day
        ui.onNodeWithContentDescription(front.title + "，", substring = true)
            .performTouchInput { longClick() }
        awaitText("编辑日子")
        text("编辑日子").performClick()
        awaitDesc("日子名称")
        text("全部 ${Cover.entries.size} 张").performScrollTo().performClick()
        awaitText("使用这张封面")
        text("日屿").performScrollTo().performClick()
        awaitText("麦田")
        text("麦田").performScrollTo().performClick()
        text("使用这张封面").assertIsDisplayed().performClick()
        awaitDesc("麦田")
        desc("麦田").assertIsSelected()
    }

    @Test fun searchAcrossCollectionsThenKeepTheNewCoverInTheDraft() {
        awaitDesc("添加日子")
        val original = repo.load().days
        desc("添加日子").performClick()
        awaitText("新建日子")
        text("全部 ${Cover.entries.size} 张").performScrollTo().performClick()
        awaitText("封面图库")
        text("新作").performClick().assertIsSelected()
        text("日屿").performScrollTo().performClick().assertIsSelected()
        desc("搜索封面").performClick()
        awaitDesc("搜索封面名称或主题")
        desc("搜索封面名称或主题").performTextInput("生日 蜡烛")
        awaitText("共 2 张")
        text("许下新愿").performScrollTo().performClick()
        ui.onNode(hasText("许下新愿") and isSelected()).assertExists()
        text("使用这张封面").performClick()
        awaitDesc("许下新愿")
        desc("许下新愿").assertIsSelected()
        assertEquals(original, repo.load().days)
    }

    @Test fun selectAChinesePaintingThenKeepItWhileExploringOtherStyles() {
        awaitDesc("添加日子")
        val original = repo.load().days
        desc("添加日子").performClick()
        awaitText("新建日子")
        text("全部 ${Cover.entries.size} 张").performScrollTo().performClick()
        awaitText("封面图库")
        text("国风").performScrollTo().performClick().assertIsSelected()
        awaitText("海棠春睡")
        text("海棠春睡").performScrollTo().performClick()
        ui.onNode(hasText("海棠春睡") and isSelected()).assertExists()
        desc("查看所有封面主题").performClick()
        awaitText("按主题挑选")
        text("烟火").performScrollTo().performClick()
        awaitText("封面图库")
        text("烟火").assertIsSelected()
        text("使用这张封面").performClick()
        awaitDesc("海棠春睡")
        desc("海棠春睡").assertIsSelected()
        assertEquals(original, repo.load().days)
    }

    @Test fun chooseAPaintingBySolarTermAndRetainTheOriginalName() {
        awaitDesc("添加日子")
        desc("添加日子").performClick()
        awaitText("新建日子")
        text("全部 ${Cover.entries.size} 张").performScrollTo().performClick()
        awaitText("封面图库")
        text("节气").performScrollTo().performClick().assertIsSelected()
        awaitText("立春")
        text("巧手裁春").performClick()
        ui.onNode(hasText("立春") and isSelected()).assertExists()
        text("使用这张封面").performClick()
        awaitDesc("巧手裁春")
        desc("巧手裁春").assertIsSelected()
    }

    @Test fun aStyleShowsItsNewPaintingsAndReplaysTheChoice() {
        awaitDesc("添加日子")
        val original = repo.load().days
        desc("添加日子").performClick()
        awaitText("新建日子")
        text("全部 ${Cover.entries.size} 张").performScrollTo().performClick()
        awaitText("封面图库")
        text("新作").performClick()
        text("星空").performScrollTo().performClick().assertIsSelected()
        awaitText("银河初见")
        text("银河初见").performScrollTo().performClick()
        ui.onNode(hasText("银河初见") and isSelected()).assertExists()
        desc("查看所有封面主题").performClick()
        awaitText("按主题挑选")
        text("水墨").performScrollTo().performClick()
        awaitText("封面图库")
        text("水墨").assertIsSelected()
        text("使用这张封面").performClick()
        awaitDesc("银河初见")
        desc("银河初见").assertIsSelected()
        assertEquals(original, repo.load().days)
    }

    @Test fun theVisualIndexJumpsToAThemeAndKeepsTheDraftPrivate() {
        awaitDesc("添加日子")
        val original = repo.load().days
        desc("添加日子").performClick()
        awaitText("新建日子")
        text("全部 ${Cover.entries.size} 张").performScrollTo().performClick()
        awaitDesc("查看所有封面主题")
        desc("查看所有封面主题").performClick()
        awaitText("按主题挑选")
        desc("封面主题网格").performScrollToNode(hasText("造物"))
        text("造物").performClick()
        awaitText("森林报时")
        text("森林报时").performClick()
        text("使用这张封面").performClick()
        awaitDesc("森林报时")
        desc("森林报时").assertIsSelected()
        assertEquals(original, repo.load().days)
    }

    @Test fun widgetsCanOverrideAndRejoinTheDayCover() {
        awaitDesc("设置")
        val original = repo.load()
        desc("设置").performClick()
        awaitText("桌面小组件")
        text("桌面小组件").performClick()
        awaitText("组件封面")
        text("组件封面").performScrollTo().performClick()
        awaitText("封面图库")
        text("画报").performScrollTo().performClick()
        awaitText("像素海港")
        text("像素海港").performScrollTo().performClick()
        text("使用这张封面").assertIsDisplayed().performClick()
        awaitText("像素海港")
        text("组件封面").performScrollTo().performClick()
        awaitText("封面图库")
        text("跟随日子").performClick()
        text("跟随日子封面").performClick()
        awaitText("跟随日子")
        assertEquals(original, repo.load())
    }

    @Test fun categoryShowsItsOwnCoverWithoutDuplicatingAPinnedDay() {
        awaitDesc("搜索日子")
        val today = LocalDate.now()
        val trip = Day(title = testTitle, date = today.plusDays(2), pinned = true)
        val birthday = Day(title = testTitle + "生日", date = today.minusYears(1),
            kind = Kind.BIRTHDAY, cycle = Cycle.YEARLY, cover = Cover.DUSK, sticker = Sticker.CAKE)
        repo.save(trip)
        repo.save(birthday)
        awaitText(birthday.title)
        text("生日").performClick()
        awaitText("再记一个生日")
        ui.onNodeWithContentDescription(birthday.title + "，", substring = true).assertIsDisplayed()
        text(birthday.title).assertDoesNotExist()
        ui.onNodeWithContentDescription(trip.title + "，", substring = true).assertDoesNotExist()
        text("纪念日").performClick()
        awaitText("还记得是哪一天吗？")
        text("全部").performClick()
        awaitText(birthday.title)
        ui.onNodeWithContentDescription(trip.title + "，", substring = true).assertIsDisplayed()
    }

    @Test fun externalDayLinkKeepsAnUnfinishedDraft() {
        awaitDesc("添加日子")
        val target = repo.load().days.first { it.preset }
        desc("添加日子").performClick()
        awaitText("新建日子")
        desc("日子名称").performTextInput(testTitle)
        ui.runOnUiThread {
            ui.activity.startActivity(Intent(ui.activity, MainActivity::class.java)
                .putExtra(DAY_ID, target.id).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP))
        }
        awaitText("完成当前编辑后，将打开你点选的日子")
        text(testTitle).assertExists()
        text("保存").performClick()
        awaitText("日子详情")
        awaitText(target.title)
        assertTrue(repo.load().days.any { it.title == testTitle })
    }
}
