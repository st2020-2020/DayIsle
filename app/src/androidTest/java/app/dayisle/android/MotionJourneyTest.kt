package app.dayisle.android

import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.After
import org.junit.Assert.*
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.time.LocalDate

@RunWith(AndroidJUnit4::class)
class MotionJourneyTest {
    @get:Rule val ui = createAndroidComposeRule<MainActivity>()
    private val repo get() = ui.activity.repository
    private val today = LocalDate.now()
    private val first = Day(title = "动效测试 · 樱花", date = today.plusDays(12), cover = Cover.SPRING, pinned = true)
    private val second = first.copy(id = java.util.UUID.randomUUID().toString(), title = "动效测试 · 鲸鱼", cover = Cover.WHALE)
    private lateinit var original: Preferences

    private fun waitFor(matcher: SemanticsMatcher): SemanticsNodeInteraction {
        ui.waitUntil(10000) { ui.onAllNodes(matcher).fetchSemanticsNodes().isNotEmpty() }
        ui.waitForIdle()
        return ui.onNode(matcher)
    }
    private fun tap(desc: String) = waitFor(hasContentDescription(desc)).performClick()
    private fun text(s: String) = waitFor(hasText(s))
    private fun cover(d: Day) = waitFor(hasContentDescription(d.title + "，", substring = true))

    @Before fun prepare() {
        waitFor(hasContentDescription("设置"))
        original = repo.load().prefs
        repo.preferences(original.copy(motion = MotionStyle.LIVE, holidays = false))
        repo.save(second)
        repo.save(first)
        cover(first).assertIsDisplayed()
    }

    @After fun cleanup() {
        repo.delete(first.id)
        repo.delete(second.id)
        if (::original.isInitialized) repo.preferences(original)
    }

    @Test fun theSelectedCardIsKeptAcrossDetailReplayAndReturn() {
        waitFor(hasContentDescription("首页封面，左右滑动切换")).performTouchInput { swipeLeft() }
        cover(second).assertIsDisplayed().performClick()
        text("日子详情").assertIsDisplayed()
        tap("重播封面动效")
        tap("返回")
        cover(second).assertIsDisplayed()
        assertEquals(first.id, WidgetSpec(WidgetStyle.SCENE).counts(repo.load(), today).single().day.id)
    }

    @Test fun switchingTabsPreservesBothTheCoverAndSelectedCalendarDay() {
        waitFor(hasContentDescription("首页封面，左右滑动切换")).performTouchInput { swipeLeft() }
        cover(second).assertIsDisplayed()
        text("日历").performClick()
        tap("下个月")
        val next = today.plusMonths(1).withDayOfMonth(8)
        text("${next.year}年${next.monthValue}月").assertIsDisplayed()
        waitFor(hasContentDescription(next.longDate(), substring = true)).performClick()
        text("查看全月").assertIsDisplayed()
        text("日子").performClick()
        cover(second).assertIsDisplayed()
        text("日历").performClick()
        waitFor(hasContentDescription(next.longDate(), substring = true)).assertIsSelected()
        text("日子").performClick()
        cover(second).assertIsDisplayed()
    }

    @Test fun choosingAMotionStylePersistsButPreviewingOtherScenesDoesNotEditDays() {
        val old = repo.load().days
        tap("设置")
        text("动效").performClick()
        waitFor(hasContentDescription("动效预览")).performTouchInput { swipeLeft() }
        text("2 / ${Cover.entries.size}").assertIsDisplayed()
        text("静止").performScrollTo().performClick()
        ui.waitUntil(5000) { repo.load().prefs.motion == MotionStyle.STILL }
        ui.activityRule.scenario.recreate()
        text("静止").assertIsSelected()
        ui.onNodeWithContentDescription("重播封面动效").assertDoesNotExist()
        text("轻柔").performScrollTo().performClick()
        ui.waitUntil(5000) { repo.load().prefs.motion == MotionStyle.GENTLE }
        text("灵动").performScrollTo().performClick()
        ui.waitUntil(5000) { repo.load().prefs.motion == MotionStyle.LIVE }
        text("灵动").assertIsSelected()
        assertEquals(old, repo.load().days)
    }

    @Test fun widgetPlaybackIsLocalAndDoesNotModifyTheDayOrTheGlobalSetting() {
        val before = repo.load()
        tap("设置")
        text("桌面小组件").performScrollTo().performClick()
        text("回到桌面").assertIsSelected()
        text("轻点星光").performScrollTo().performClick()
        text("轻点星光").assertIsSelected()
        waitFor(hasContentDescription("重播插画动效")).performScrollTo().performClick()
        text("静止").performScrollTo().performClick()
        text("静止").assertIsSelected()
        ui.onNodeWithContentDescription("重播插画动效").assertDoesNotExist()
        text("方卡").performScrollTo().performClick()
        ui.onNodeWithText("桌面动效").assertDoesNotExist()
        text("风景").performScrollTo().performClick()
        text("静止").assertIsSelected()
        text("回到桌面").performScrollTo().performClick()
        waitFor(hasContentDescription("重播插画动效")).assertExists()
        assertEquals(before, repo.load())
    }

    @Test fun filmCanBeScrubbedAndDoesNotReplaceTheTwoStillFormats() {
        tap("分享日子")
        text("动态日签").performClick()
        waitFor(hasText("保存视频") and isEnabled()).assertIsDisplayed()
        val timeline = waitFor(hasContentDescription("日签播放进度"))
        timeline.performSemanticsAction(SemanticsActions.SetProgress) { it(.45f) }
        text("0:02").assertIsDisplayed()
        waitFor(hasContentDescription("继续动态日签")).assertIsDisplayed()
        timeline.performTouchInput { click(center.copy(x = center.x * .5f)) }
        text("0:01").assertIsDisplayed()
        text("横版卡片").performClick()
        waitFor(hasText("保存图片") and isEnabled()).assertIsDisplayed()
        text("明信片").performClick()
        waitFor(hasText("保存图片") and isEnabled()).assertIsDisplayed()
        tap("返回")
        cover(first).assertIsDisplayed()
    }
}
