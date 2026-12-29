package app.dayisle.android

import android.graphics.drawable.AnimatedStateListDrawable
import android.graphics.drawable.AnimatedVectorDrawable
import android.graphics.RectF
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.RemoteViews
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.time.LocalDate
import java.util.concurrent.FutureTask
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

    @Test fun everyBuiltInCoverHasItsOwnHomeAndTapTransitions() = onMain {
        val ids = mutableSetOf<Int>()
        for (cover in Cover.entries) {
            val art = cover.widgetDrawing
            val item = day.copy(cover = cover)
            assertTrue(cover.name, ids.add(art.art))
            assertTrue(ctx.getDrawable(art.art) is AnimatedVectorDrawable)
            for (mode in listOf(WidgetMotion.HOME, WidgetMotion.TAP)) {
                val selector = scene.copy(motion = mode).selector(item)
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
        val tap = scene.copy(motion = WidgetMotion.TAP)
        fun widget(spec: WidgetSpec, compact: Boolean = false) =
            DayWidget.render(ctx, spec, counts, 344, 220, 9740, compact)
        val host = widget(tap).apply(ctx, FrameLayout(ctx))
        val button = host.findViewById<View>(R.id.widgetReplay)
        val banner = host.findViewById<View>(R.id.widgetBanner)
        val layer = host.findViewById<View>(R.id.widgetEffects)
        val area = host.findViewById<View>(R.id.widgetMotion)
        assertTrue(button.isClickable)
        assertTrue(banner.hasOnClickListeners())
        assertEquals(View.VISIBLE, area.visibility)
        assertTrue(layer.background is AnimatedStateListDrawable)
        val pause = RemoteViews(ctx.packageName, R.layout.widget_scene).apply { setWidgetMotion(0) }
        for (update in listOf(pause, widget(scene.copy(motion = WidgetMotion.OFF)), widget(tap, true))) {
            update.reapply(ctx, host)
            assertNull(layer.background)
            assertEquals(View.GONE, area.visibility)
            assertTrue(banner.hasOnClickListeners())
            widget(tap).reapply(ctx, host)
            assertTrue(layer.background is AnimatedStateListDrawable)
            assertEquals(View.VISIBLE, area.visibility)
        }
        val request = DayWidget.render(ctx, scene, counts, 344, 220, null).apply(ctx, FrameLayout(ctx))
        assertNull(request.findViewById<View>(R.id.widgetReplay))
    }

    @Test fun craneFitsItsStillAtEveryAspectAndReleasesTheReplayAreaWhenPaused() = onMain {
        val event = day.copy(cover = Cover.CRANE)
        val spec = scene.copy(motion = WidgetMotion.TAP)
        val widget = DayWidget.render(ctx, spec, listOf(event.count(today)), 344, 220, 9741)
        val host = widget.apply(ctx, FrameLayout(ctx))
        val still = host.findViewById<ImageView>(R.id.widgetCover)
        val replay = host.findViewById<ImageView>(R.id.widgetReplay)
        val layer = host.findViewById<View>(R.id.widgetMotion)
        val banner = host.findViewById<View>(R.id.widgetBanner)
        assertTrue(replay.isClickable && banner.hasOnClickListeners())
        assertTrue(host.findViewById<View>(R.id.flightOpen).hasOnClickListeners())
        assertTrue(host.findViewById<View>(R.id.flightBelow).hasOnClickListeners())
        fun bounds(image: ImageView): RectF {
            val rect = RectF(image.drawable.bounds)
            image.imageMatrix.mapRect(rect)
            return rect
        }
        for ((w, h) in listOf(1040 to 650, 540 to 690, 1120 to 276)) {
            host.measure(View.MeasureSpec.makeMeasureSpec(w, View.MeasureSpec.EXACTLY),
                View.MeasureSpec.makeMeasureSpec(h, View.MeasureSpec.EXACTLY))
            host.layout(0, 0, w, h)
            val a = bounds(still)
            val b = bounds(replay)
            assertEquals(a.left, b.left, 2f)
            assertEquals(a.top, b.top, 2f)
            assertEquals(a.right, b.right, 2f)
            assertEquals(a.bottom, b.bottom, 2f)
            assertEquals(1.5f, b.width() / b.height(), .005f)
        }
        val pause = RemoteViews(ctx.packageName, R.layout.widget_flight).apply {
            setWidgetMotion(0, flight = true)
        }
        pause.reapply(ctx, host)
        assertEquals(View.GONE, layer.visibility)
        assertNull(replay.drawable)
        assertTrue(banner.hasOnClickListeners())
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
