package app.dayisle.android

import android.graphics.Rect
import android.graphics.RectF
import android.graphics.drawable.AnimatedStateListDrawable
import android.graphics.drawable.AnimatedVectorDrawable
import android.os.SystemClock
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.ImageView
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.time.LocalDate
import java.util.concurrent.FutureTask
import kotlin.math.roundToInt
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class WidgetMotionTest {
    private val device = InstrumentationRegistry.getInstrumentation()
    private val ctx get() = device.targetContext
    private val scene = WidgetSpec(WidgetStyle.SCENE)
    private val today = LocalDate.of(2027, 3, 1)
    private val day = Day(title = "等花开", date = today.plusDays(5), cover = Cover.SPRING)
    private val focused = intArrayOf(android.R.attr.state_window_focused)
    private val pressed = focused + android.R.attr.state_pressed

    private fun onMain(block: () -> Unit) {
        val task = FutureTask(block, Unit)
        device.runOnMainSync(task)
        task.get()
    }

    @Test fun everyBuiltInCoverHasItsOwnHomeAndTapTransitions() {
        val ids = mutableSetOf<Int>()
        for (cover in Cover.entries) onMain {
            val art = cover.widgetDrawing
            val item = day.copy(cover = cover)
            assertEquals(0, scene.copy(motion = WidgetMotion.OFF).selector(item))
            assertEquals(0, scene.selector(item.copy(photo = "test-photo")))
            assertTrue(cover.name, ids.add(art.art))
            assertTrue(ctx.getDrawable(art.art) is AnimatedVectorDrawable)
            for (mode in listOf(WidgetMotion.HOME, WidgetMotion.TAP)) {
                val selector = scene.copy(motion = mode).selector(item)
                val mini = WidgetSpec(WidgetStyle.MINI, scenic = true, motion = mode)
                assertEquals(selector, mini.selector(item))
                assertTrue(cover.name, ids.add(selector))
                val layer = ctx.getDrawable(selector)!!.mutate() as AnimatedStateListDrawable
                layer.state = intArrayOf()
                layer.jumpToCurrentState()
                layer.state = focused
                assertEquals("$cover $mode", mode == WidgetMotion.HOME,
                    layer.current is AnimatedVectorDrawable)
                repeat(2) {
                    layer.state = pressed
                    assertFalse(layer.current is AnimatedVectorDrawable)
                    layer.state = focused
                    assertTrue("$cover $mode", layer.current is AnimatedVectorDrawable)
                    layer.jumpToCurrentState()
                }
            }
        }
    }

    @Test fun reusingAHostViewClearsMotionAndLeavesItsBannerAction() = onMain {
        val counts = listOf(day.count(today))
        for (base in listOf(scene, WidgetSpec(WidgetStyle.MINI, scenic = true))) {
            val tap = base.copy(motion = WidgetMotion.TAP)
            fun widget(spec: WidgetSpec, compact: Boolean = false) =
                DayWidget.render(ctx, spec, counts, spec.style.width, spec.style.height, 9740, compact)
            val full = widget(tap)
            val host = full.apply(ctx, FrameLayout(ctx))
            val effect = WidgetEffect(full, day.cover.widgetDrawing.tap)
            assertEquals(if (base.style == WidgetStyle.MINI) R.layout.widget_subject else R.layout.widget_subject_scene,
                full.layoutId)
            val button = host.findViewById<ImageView>(R.id.widgetReplay)
            val still = host.findViewById<ImageView>(R.id.widgetCover)
            val caption = host.findViewById<View>(R.id.widgetBanner)
            val area = host.findViewById<View>(R.id.widgetMotion)
            val badge = host.findViewById<ImageView>(R.id.widgetBadge)
            val spark = host.findViewById<View>(R.id.widgetSpark)
            assertTrue(button.isClickable)
            assertTrue(still.hasOnClickListeners())
            assertFalse(caption.isClickable)
            assertEquals(View.VISIBLE, area.visibility)
            assertTrue(button.drawable is AnimatedStateListDrawable)
            assertEquals(View.VISIBLE, spark.visibility)
            assertFalse(spark.isClickable)
            val pause = effect.partial(ctx.packageName, false)
            assertEquals(full.layoutId, pause.layoutId)
            for (update in listOf(pause, widget(base.copy(motion = WidgetMotion.OFF)), widget(tap, true))) {
                update.reapply(ctx, host)
                assertNull(button.drawable)
                assertEquals(View.GONE, spark.visibility)
                assertEquals(View.GONE, area.visibility)
                if (base.style == WidgetStyle.MINI) {
                    assertNotNull(badge.drawable)
                    assertEquals(View.VISIBLE, badge.visibility)
                }
                assertTrue(still.hasOnClickListeners())
                widget(tap).reapply(ctx, host)
                assertTrue(button.drawable is AnimatedStateListDrawable)
                assertEquals(View.VISIBLE, area.visibility)
                assertEquals(View.GONE, badge.visibility)
            }
            val request = DayWidget.render(ctx, base, counts, base.style.width, base.style.height, null)
                .apply(ctx, FrameLayout(ctx))
            assertNull(request.findViewById<View>(R.id.widgetReplay))
            val photo = day.copy(photo = "test-missing")
            val personal = DayWidget.render(ctx, tap, listOf(photo.count(today)), base.style.width,
                base.style.height, 9740).apply(ctx, FrameLayout(ctx))
            assertNull(personal.findViewById<View>(R.id.widgetReplay))
        }
    }

    @Test fun replayTracksTheArtAndKeepsItsTargetAfterPowerAndCoverChanges() = onMain {
        val density = ctx.resources.displayMetrics.density
        for (square in listOf(false, true)) {
            val style = if (square) WidgetStyle.MINI else WidgetStyle.SCENE
            val spec = WidgetSpec(style, scenic = square, motion = WidgetMotion.TAP)
            fun widget(cover: Cover, width: Int = style.width, height: Int = style.height) =
                DayWidget.render(ctx, spec, listOf(day.copy(cover = cover).count(today)), width, height, 9742)
            val host = widget(Cover.TINBOT).apply(ctx, FrameLayout(ctx)) as ViewGroup
            val spark = host.findViewById<View>(R.id.widgetSpark)

            // Send a down and cancel, never a click that could open the app.
            val targets = listOf(R.id.widgetReplay, R.id.widgetCover, R.id.subjectOpen, R.id.subjectBelow,
                R.id.subjectAbove, R.id.subjectAfter)
            var touched = View.NO_ID
            for (id in targets) {
                val view = host.findViewById<View>(id)
                assertTrue(view.isClickable)
                view.setOnTouchListener { v, event ->
                    if (event.action == MotionEvent.ACTION_DOWN) touched = v.id
                    true
                }
            }
            fun touch(x: Float, y: Float): Int {
                touched = View.NO_ID
                val t = SystemClock.uptimeMillis()
                val event = MotionEvent.obtain(t, t, MotionEvent.ACTION_DOWN, x, y, 0)
                try {
                    host.dispatchTouchEvent(event)
                    event.action = MotionEvent.ACTION_CANCEL
                    host.dispatchTouchEvent(event)
                } finally {
                    event.recycle()
                }
                return touched
            }
            for (cover in listOf(Cover.DUNK, Cover.TINBOT, Cover.CRANE, Cover.SFSNOWSENTINEL, Cover.STPEGASUS,
                Cover.VAPHEASANT, Cover.VXROUNDABOUT)) {
                val full = widget(cover)
                val effect = WidgetEffect(full, cover.widgetDrawing.tap)
                full.reapply(ctx, host)
                val below = !square && cover.actionBelowDate
                val icon = host.findViewById<ImageView>(if (below) R.id.sparkBelowDate else R.id.sparkUpper)
                val hidden = host.findViewById<View>(if (below) R.id.sparkUpper else R.id.sparkLower)
                assertEquals(View.GONE, hidden.visibility)
                assertEquals(View.VISIBLE, icon.visibility)
                val sizes = if (square) listOf(160 to 166, 105 to 90, 128 to 132)
                    else listOf(344 to 220, 170 to 96, 318 to 140, 440 to 360)
                for ((width, height) in sizes) {
                    if (square) widget(cover, width, height).reapply(ctx, host)
                    val w = (width * density).roundToInt()
                    val h = (height * density).roundToInt()
                    host.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                        View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY))
                    host.layout(0, 0, w, h)
                    val origin = Rect()
                    host.offsetDescendantRectToMyCoords(icon, origin)
                    val image = RectF(icon.drawable.bounds)
                    icon.imageMatrix.mapRect(image)
                    image.offset((origin.left + icon.paddingLeft).toFloat(), (origin.top + icon.paddingTop).toFloat())
                    assertTrue(image.width() >= 16 * density - 1)
                    if (below) assertTrue(image.top >= .70f * h - 1f)
                    else if (square) {
                        val k = minOf(width / 160f, height / 148f).coerceIn(2f / 3f, 1f)
                        assertEquals(24 * k * density, image.width(), 1f)
                        assertEquals(33 * k * density, image.bottom, 1.5f)
                    }
                    else assertTrue(image.bottom <= 41 * density)
                    assertEquals(R.id.widgetReplay, touch(image.centerX(), image.centerY()))
                    assertEquals(if (below) R.id.subjectAfter else R.id.subjectOpen, touch(w / 2f, h / 2f))
                    assertEquals(if (below) R.id.subjectAbove else R.id.subjectBelow,
                        touch(image.centerX(), h - image.centerY()))
                    effect.partial(ctx.packageName, false).reapply(ctx, host)
                    assertEquals(View.GONE, spark.visibility)
                    if (square) {
                        val badge = host.findViewById<ImageView>(R.id.widgetBadge)
                        assertEquals(icon.paddingTop, badge.paddingTop)
                        assertEquals(icon.paddingBottom, badge.paddingBottom)
                        assertEquals(icon.paddingLeft, badge.paddingLeft)
                        assertEquals(icon.paddingRight, badge.paddingRight)
                    }
                    assertEquals(R.id.widgetCover, touch(image.centerX(), image.centerY()))
                    effect.partial(ctx.packageName, true).reapply(ctx, host)
                    assertEquals(View.VISIBLE, spark.visibility)
                    assertEquals(R.id.widgetReplay, touch(image.centerX(), image.centerY()))
                }
            }
        }
    }

    @Test fun eachSubjectFitsItsStillAtEveryAspectAndReleasesTheReplayAreaWhenPaused() {
        for (cover in listOf(Cover.CRANE, Cover.WHALE, Cover.SPRING, Cover.MAGPIES, Cover.CANDLES,
            Cover.TINBOT, Cover.LIONDANCE, Cover.SQUEEZEBOX, Cover.TURTLE,
            Cover.WMSAILFISH, Cover.MOSWORD, Cover.SFSNOWSENTINEL, Cover.STPEGASUS, Cover.STKINTSUGI,
            Cover.VXGUARD, Cover.VAPHEASANT, Cover.VHHOTPOT, Cover.VTLIONKART)) {
            for (base in listOf(scene, WidgetSpec(WidgetStyle.MINI, scenic = true))) {
                onMain { checkPlacement(cover, base.copy(motion = WidgetMotion.TAP)) }
            }
        }
        val mini = WidgetSpec(WidgetStyle.MINI, motion = WidgetMotion.TAP, scenic = true)
        for ((w, h) in listOf(105 to 90, 128 to 132)) onMain { checkPlacement(Cover.KOI, mini, w, h) }
    }

    private fun checkPlacement(cover: Cover, spec: WidgetSpec, width: Int = spec.style.width,
                               height: Int = spec.style.height) {
        val counts = listOf(day.copy(cover = cover, title = "第一次一起去看海的纪念日").count(today))
        val widget = DayWidget.render(ctx, spec, counts, width, height, 9741)
        val host = widget.apply(ctx, FrameLayout(ctx))
        val still = host.findViewById<ImageView>(R.id.widgetCover)
        val replay = host.findViewById<ImageView>(R.id.widgetReplay)
        val layer = host.findViewById<View>(R.id.widgetMotion)
        val banner = host.findViewById<View>(R.id.widgetBanner)
        assertTrue(replay.isClickable && still.hasOnClickListeners())
        assertFalse(banner.isClickable)
        assertTrue(host.findViewById<View>(R.id.subjectOpen).hasOnClickListeners())
        assertTrue(host.findViewById<View>(R.id.subjectBelow).hasOnClickListeners())
        fun bounds(image: ImageView): RectF {
            val rect = RectF(image.drawable.bounds)
            image.imageMatrix.mapRect(rect)
            rect.offset(image.paddingLeft.toFloat(), image.paddingTop.toFloat())
            return rect
        }
        for ((w, h) in listOf(1040 to 650, 540 to 690, 1120 to 276, 528 to 528)) {
            host.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY))
            host.layout(0, 0, w, h)
            val a = bounds(still)
            val b = bounds(replay)
            assertTrue(a.width() > 0f && a.height() > 0f)
            if (spec.style == WidgetStyle.SCENE) {
                assertEquals(ImageView.ScaleType.CENTER_CROP, still.scaleType)
                assertTrue(a.left <= 1f && a.top <= 1f && a.right >= w - 1f && a.bottom >= h - 1f)
                assertEquals(w / 2f, a.centerX(), 1f)
                assertEquals(h / 2f, a.centerY(), 1f)
            } else {
                assertEquals(ImageView.ScaleType.FIT_END, still.scaleType)
                assertTrue(a.left >= -1f && a.top >= -1f && a.right <= w + 1f && a.bottom <= h + 1f)
            }
            assertEquals(still.scaleType, replay.scaleType)
            assertEquals(a.left, b.left, 2f)
            assertEquals(a.top, b.top, 2f)
            assertEquals(a.right, b.right, 2f)
            assertEquals(a.bottom, b.bottom, 2f)
            assertEquals(1.5f, b.width() / b.height(), .005f)
        }
        val pause = WidgetEffect(widget, cover.widgetDrawing.tap).partial(ctx.packageName, false)
        pause.reapply(ctx, host)
        assertEquals(View.GONE, layer.visibility)
        assertNull(replay.drawable)
        assertTrue(still.hasOnClickListeners())
        widget.reapply(ctx, host)
        assertEquals(View.VISIBLE, layer.visibility)
        assertTrue(replay.drawable is AnimatedStateListDrawable)
    }

    @Test fun modeAndCoverBelongToOneWidgetThroughRestoreAndDeletion() {
        val receiver = DayWidget()
        val old = intArrayOf(-48101, -48102)
        val new = intArrayOf(-48103, -48104)
        val manual = scene.copy(dayId = day.id, cover = Cover.WINTER, motion = WidgetMotion.TAP)
        val still = scene.copy(dayId = day.id, motion = WidgetMotion.OFF)
        fun read(id: Int) = DayWidget.read(ctx, id, WidgetStyle.SCENE)
        try {
            DayWidget.remember(ctx, old.first(), manual)
            DayWidget.remember(ctx, old.last(), still)
            receiver.onRestored(ctx, old, new)
            assertEquals(manual, read(new.first()))
            assertEquals(still, read(new.last()))
            old.forEach { assertEquals(scene, read(it)) }
            receiver.onDeleted(ctx, intArrayOf(new.first()))
            assertEquals(scene, read(new.first()))
            assertEquals(still, read(new.last()))
        } finally {
            receiver.onDeleted(ctx, old + new)
        }
    }
}
