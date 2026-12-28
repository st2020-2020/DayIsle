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

internal val Cover.widgetDrawing: WidgetDrawing get() = when (this) {
    Cover.SEA -> WidgetDrawing(R.drawable.breeze_sea, R.drawable.breeze_sea_home, R.drawable.breeze_sea_tap)
    Cover.SPRING -> WidgetDrawing(R.drawable.breeze_spring, R.drawable.breeze_spring_home, R.drawable.breeze_spring_tap)
    Cover.FIELD -> WidgetDrawing(R.drawable.breeze_field, R.drawable.breeze_field_home, R.drawable.breeze_field_tap)
    Cover.DUSK -> WidgetDrawing(R.drawable.breeze_dusk, R.drawable.breeze_dusk_home, R.drawable.breeze_dusk_tap)
    Cover.WINTER -> WidgetDrawing(R.drawable.breeze_winter, R.drawable.breeze_winter_home, R.drawable.breeze_winter_tap)
    Cover.ALPINE -> WidgetDrawing(R.drawable.breeze_alpine, R.drawable.breeze_alpine_home, R.drawable.breeze_alpine_tap)
    Cover.TULIPS -> WidgetDrawing(R.drawable.breeze_tulips, R.drawable.breeze_tulips_home, R.drawable.breeze_tulips_tap)
    Cover.STREET -> WidgetDrawing(R.drawable.breeze_street, R.drawable.breeze_street_home, R.drawable.breeze_street_tap)
    Cover.COAST -> WidgetDrawing(R.drawable.breeze_coast, R.drawable.breeze_coast_home, R.drawable.breeze_coast_tap)
    Cover.COSMOS -> WidgetDrawing(R.drawable.breeze_cosmos, R.drawable.breeze_cosmos_home, R.drawable.breeze_cosmos_tap)
    Cover.INK -> WidgetDrawing(R.drawable.breeze_ink, R.drawable.breeze_ink_home, R.drawable.breeze_ink_tap)
    Cover.LANTERN -> WidgetDrawing(R.drawable.breeze_lantern, R.drawable.breeze_lantern_home, R.drawable.breeze_lantern_tap)
    Cover.KOI -> WidgetDrawing(R.drawable.breeze_koi, R.drawable.breeze_koi_home, R.drawable.breeze_koi_tap)
    Cover.OSMANTHUS -> WidgetDrawing(R.drawable.breeze_osmanthus, R.drawable.breeze_osmanthus_home, R.drawable.breeze_osmanthus_tap)
    Cover.LOTUS -> WidgetDrawing(R.drawable.breeze_lotus, R.drawable.breeze_lotus_home, R.drawable.breeze_lotus_tap)
    Cover.CAKE -> WidgetDrawing(R.drawable.breeze_cake, R.drawable.breeze_cake_home, R.drawable.breeze_cake_tap)
    Cover.WHALE -> WidgetDrawing(R.drawable.breeze_whale, R.drawable.breeze_whale_home, R.drawable.breeze_whale_tap)
    Cover.MAIL -> WidgetDrawing(R.drawable.breeze_mail, R.drawable.breeze_mail_home, R.drawable.breeze_mail_tap)
    Cover.WOOL -> WidgetDrawing(R.drawable.breeze_wool, R.drawable.breeze_wool_home, R.drawable.breeze_wool_tap)
    Cover.ORBIT -> WidgetDrawing(R.drawable.breeze_orbit, R.drawable.breeze_orbit_home, R.drawable.breeze_orbit_tap)
    Cover.PIXEL -> WidgetDrawing(R.drawable.breeze_pixel, R.drawable.breeze_pixel_home, R.drawable.breeze_pixel_tap)
    Cover.CANYON -> WidgetDrawing(R.drawable.breeze_canyon, R.drawable.breeze_canyon_home, R.drawable.breeze_canyon_tap)
    Cover.VINYL -> WidgetDrawing(R.drawable.breeze_vinyl, R.drawable.breeze_vinyl_home, R.drawable.breeze_vinyl_tap)
    Cover.CITRUS -> WidgetDrawing(R.drawable.breeze_citrus, R.drawable.breeze_citrus_home, R.drawable.breeze_citrus_tap)
    Cover.SPORT -> WidgetDrawing(R.drawable.breeze_sport, R.drawable.breeze_sport_home, R.drawable.breeze_sport_tap)
}

internal fun Context.allowWidgetMotion(): Boolean =
    ValueAnimator.areAnimatorsEnabled() && !getSystemService(PowerManager::class.java).isPowerSaveMode &&
        Settings.Global.getFloat(contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) > 0f

@DrawableRes internal fun WidgetSpec.selector(day: Day?): Int {
    if (style != WidgetStyle.SCENE || day == null || day.photo != null || motion == WidgetMotion.OFF) return 0
    val drawing = day.cover.widgetDrawing
    return if (motion == WidgetMotion.TAP) drawing.tap else drawing.home
}

// A resource ID goes across Binder once. No frame bitmaps, clock, network,
// broadcast or app process are involved in the actual animation or replay.
internal fun RemoteViews.setWidgetMotion(@DrawableRes resource: Int) {
    setInt(R.id.widgetEffects, "setBackgroundResource", resource)
    setViewVisibility(R.id.widgetMotion, if (resource == 0) View.GONE else View.VISIBLE)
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
    private var layers = emptyMap<Int, Int>()
    private var active = false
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
        if (active == enabled) return
        active = enabled
        val manager = AppWidgetManager.getInstance(app)
        for ((id, resource) in layers) {
            val partial = RemoteViews(app.packageName, R.layout.widget_scene)
            partial.setWidgetMotion(if (enabled) resource else 0)
            runCatching { manager.partiallyUpdateAppWidget(id, partial) }
        }
    }

    fun forget(ids: IntArray) {
        app.scope.launch {
            synchronized(DayWidget) {
                if (layers.isNotEmpty()) track(layers - ids.toSet(), active)
            }
        }
    }

    fun track(selectors: Map<Int, Int>, enabled: Boolean) {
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
        active = enabled
        sync()
    }
}
