package app.dayisle.android

import android.animation.ValueAnimator
import android.content.*
import android.database.ContentObserver
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.provider.Settings
import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.FrameRateCategory
import androidx.compose.ui.Modifier
import androidx.compose.ui.preferredFrameRate
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat

internal val LocalMotion = staticCompositionLocalOf { MotionStyle.GENTLE }
internal val LocalMotionLimits = staticCompositionLocalOf { MotionLimits(true, false) }
internal data class MotionLimits(val enabled: Boolean, val saving: Boolean)
internal val Glide = CubicBezierEasing(.21f, .74f, .19f, 1f)
internal val Settle = CubicBezierEasing(.28f, .02f, .12f, 1f)

// Vote only while a layer moves. No fixed FPS, window mode change or idle frame loop.
// preferredFrameRate creates a graphics layer. Earlier systems still isolate the artwork.
internal fun Modifier.motionFrames(active: Boolean, isolate: Boolean = false) = when {
    active && Build.VERSION.SDK_INT >= 35 -> preferredFrameRate(FrameRateCategory.High)
    isolate -> graphicsLayer()
    else -> this
}

@Composable internal fun MotionProvider(preference: MotionStyle, content: @Composable () -> Unit) {
    val context = LocalContext.current.applicationContext
    val power = remember(context) { context.getSystemService(PowerManager::class.java) }
    fun current() = MotionLimits(ValueAnimator.areAnimatorsEnabled(), power.isPowerSaveMode)
    var limits by remember(context) { mutableStateOf(current()) }
    DisposableEffect(context) {
        val observer = object : ContentObserver(Handler(Looper.getMainLooper())) {
            override fun onChange(selfChange: Boolean) {
                val active = Settings.Global.getFloat(context.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) > 0f
                limits = MotionLimits(active, power.isPowerSaveMode)
            }
        }
        val receiver = object : BroadcastReceiver() {
            override fun onReceive(c: Context, i: Intent) { limits = current() }
        }
        context.contentResolver.registerContentObserver(
            Settings.Global.getUriFor(Settings.Global.ANIMATOR_DURATION_SCALE), false, observer)
        ContextCompat.registerReceiver(context, receiver, IntentFilter(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED),
            ContextCompat.RECEIVER_NOT_EXPORTED)
        onDispose {
            context.contentResolver.unregisterContentObserver(observer)
            context.unregisterReceiver(receiver)
        }
    }
    CompositionLocalProvider(LocalMotionLimits provides limits,
        LocalMotion provides preference.effective(limits.enabled, limits.saving), content = content)
}

/** Equal-width selections share one moving surface. Its offset and small elastic
 * stretch are evaluated in the layer phase, so labels never change their layout. */
@Composable internal fun BoxScope.SlidingSelection(current: Int, count: Int) {
    val motion = LocalMotion.current
    val position = animateFloatAsState(current.toFloat(), tween(motion.duration(285, 150), easing = Settle),
        label = "选择位置")
    Box(Modifier.matchParentSize()) {
        Box(Modifier.fillMaxWidth(1f / count).fillMaxHeight().graphicsLayer {
            val x = position.value
            translationX = x * size.width
            if (motion.scenes) {
                val t = x % 1f
                scaleX = 1f + .12f * t * (1f - t)
            }
        }.clip(RoundedCornerShape(13.dp)).background(colors.surface))
    }
}

internal val Cover.reflection: Color get() = Color(when (this) {
    Cover.SEA, Cover.COAST, Cover.CITRUS -> 0xFF64CDFF
    Cover.SPRING, Cover.MAIL -> 0xFFFF8CAF
    Cover.FIELD, Cover.WOOL, Cover.LOTUS -> 0xFF6DD5A7
    Cover.DUSK, Cover.TULIPS, Cover.CAKE -> 0xFFFFAE70
    Cover.ALPINE, Cover.WINTER, Cover.SPORT -> 0xFF85ACFF
    Cover.STREET, Cover.INK -> 0xFFC5AF80
    Cover.KOI, Cover.WHALE -> 0xFF62BDD7
    Cover.ORBIT, Cover.PIXEL, Cover.COSMOS -> 0xFFA192F9
    Cover.VINYL, Cover.LANTERN -> 0xFFF77D77
    Cover.OSMANTHUS, Cover.CANYON -> 0xFFFAB759
})

/** Soft reflected light just behind the header. Keep all text on the normal surface. */
@Composable internal fun CoverLight(tone: State<Color>) {
    val dark = colors.background.luminance() < .5f
    Box(Modifier.fillMaxWidth().height(146.dp).drawWithCache {
        val color = tone.value
        val focus = Offset(size.width * .78f, size.height * .5f)
        val light = Brush.radialGradient(
            0f to color.copy(alpha = if (dark) .17f else .23f),
            .56f to color.copy(alpha = if (dark) .068f else .093f),
            1f to color.copy(alpha = 0f),
            center = focus, radius = size.height / 2
        )
        onDrawBehind { scale(3f, 1f, focus) { drawRect(light) } }
    })
}
