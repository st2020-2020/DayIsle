package app.dayisle.android

import android.animation.ValueAnimator
import android.appwidget.AppWidgetManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.database.ContentObserver
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.provider.Settings
import android.view.View
import android.widget.RemoteViews
import androidx.annotation.DrawableRes
import androidx.annotation.RequiresApi
import androidx.core.content.ContextCompat
import kotlinx.coroutines.launch

/** The preference belongs to a single placed widget. Older scene widgets inherit HOME. */
enum class WidgetMotion(val title: String) {
    HOME("回到桌面"), TAP("轻点星光"), OFF("静止");

    companion object {
        fun read(value: String?) = entries.find { it.name == value } ?: HOME
    }
}

internal class WidgetDrawing(
    @param:DrawableRes val art: Int,
    @param:DrawableRes val home: Int,
    @param:DrawableRes val tap: Int
)

internal fun Context.allowWidgetMotion(): Boolean =
    ValueAnimator.areAnimatorsEnabled() && !getSystemService(PowerManager::class.java).isPowerSaveMode &&
        Settings.Global.getFloat(contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) > 0f

internal val WidgetSpec.showsCover: Boolean
    get() = style == WidgetStyle.SCENE || (style == WidgetStyle.MINI && scenic)

@DrawableRes internal fun WidgetSpec.selector(day: Day?): Int {
    if (!showsCover || day == null || day.photo != null || motion == WidgetMotion.OFF) return 0
    val drawing = day.cover.widgetDrawing
    return if (motion == WidgetMotion.TAP) drawing.tap else drawing.home
}

// A resource ID goes across Binder once. No frame bitmaps, clock, network,
// broadcast or app process are involved in the actual animation or replay.
internal fun RemoteViews.setWidgetMotion(@DrawableRes resource: Int) {
    setImageViewResource(R.id.widgetReplay, resource)
    setViewVisibility(R.id.widgetMotion, if (resource == 0) View.GONE else View.VISIBLE)
    setViewVisibility(R.id.widgetSpark, if (resource == 0) View.GONE else View.VISIBLE)
    setViewVisibility(R.id.widgetBadge, if (resource == 0) View.VISIBLE else View.GONE)
}

// Each placed widget retains just two IDs for power changes. In particular,
// never retain the full RemoteViews or a bitmap after a successful update.
internal class WidgetEffect(views: RemoteViews, @param:DrawableRes private val selector: Int) {
    private val layout = views.layoutId
    fun partial(packageName: String, enabled: Boolean) = RemoteViews(packageName, layout).apply {
        setWidgetMotion(if (enabled) selector else 0)
    }
}

/**
 * Only listen while this process exists and a scene needs the signal. A change
 * sends a small partial update, never another caption bitmap. When the process
 * was evicted the next normal widget update samples the current settings.
 */
internal class WidgetPower(private val app: IsleApp) {
    // A window session can deliver the scale change before a background content
    // observer. Keep the latter for API 26–32 and processes without a window.
    @RequiresApi(33)
    private class ScaleSignal(changed: () -> Unit) {
        private val listener = ValueAnimator.DurationScaleChangeListener { changed() }
        fun start() { ValueAnimator.registerDurationScaleChangeListener(listener) }
        fun stop() { ValueAnimator.unregisterDurationScaleChangeListener(listener) }
    }

    private val signal = if (Build.VERSION.SDK_INT >= 33) ScaleSignal(::changed) else null
    private var layers = emptyMap<Int, WidgetEffect>()
    private val active = mutableSetOf<Int>()
    private val power = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) = changed()
    }
    private val scale = object : ContentObserver(Handler(Looper.getMainLooper())) {
        override fun onChange(selfChange: Boolean) = changed()
    }

    // Serialize with full RemoteViews updates, including a concurrent change of cover.
    private fun changed() {
        app.scope.launch { synchronized(DayWidget) { sync() } }
    }

    private fun sync() {
        if (layers.isEmpty()) return
        val enabled = app.allowWidgetMotion()
        val expectedCount = if (enabled) layers.size else 0
        if (active.size == expectedCount) return
        val manager = AppWidgetManager.getInstance(app)
        for ((id, effect) in layers) {
            if ((id in active) == enabled) continue
            val partial = effect.partial(app.packageName, enabled)
            runCatching { manager.partiallyUpdateAppWidget(id, partial) }
                .onSuccess { if (enabled) active.add(id) else active.remove(id) }
        }
    }

    fun forget(ids: IntArray) {
        app.scope.launch {
            synchronized(DayWidget) {
                if (layers.isNotEmpty()) {
                    val removed = ids.toSet()
                    active.removeAll(removed)
                    observe(layers - removed)
                }
            }
        }
    }

    fun track(selectors: Map<Int, WidgetEffect>, enabled: Boolean) {
        active.clear()
        if (enabled) active.addAll(selectors.keys)
        observe(selectors)
    }

    private fun observe(selectors: Map<Int, WidgetEffect>) {
        if (layers.isEmpty() && selectors.isNotEmpty()) {
            ContextCompat.registerReceiver(app, power, IntentFilter(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED),
                ContextCompat.RECEIVER_NOT_EXPORTED)
            app.contentResolver.registerContentObserver(
                Settings.Global.getUriFor(Settings.Global.ANIMATOR_DURATION_SCALE), false, scale)
            if (Build.VERSION.SDK_INT >= 33) signal?.start()
        } else if (layers.isNotEmpty() && selectors.isEmpty()) {
            app.unregisterReceiver(power)
            app.contentResolver.unregisterContentObserver(scale)
            if (Build.VERSION.SDK_INT >= 33) signal?.stop()
        }
        layers = selectors
        sync()
    }
}
