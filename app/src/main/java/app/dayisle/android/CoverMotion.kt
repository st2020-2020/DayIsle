@file:OptIn(androidx.compose.animation.ExperimentalSharedTransitionApi::class)

package app.dayisle.android

import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
import dayisle.motion.Track
import kotlin.math.abs

internal class CoverTravel(
    val space: SharedTransitionScope,
    val screen: AnimatedVisibilityScope
)

internal val LocalCoverTravel = staticCompositionLocalOf<CoverTravel?> { null }
private data class ArtworkKey(val id: String)

@Composable internal fun Modifier.travelWithCover(id: String, enabled: Boolean): Modifier {
    val travel = LocalCoverTravel.current
    if (!enabled || !LocalMotion.current.scenes || travel == null) return this
    return with(travel.space) {
        this@travelWithCover.sharedElement(
            sharedContentState = rememberSharedContentState(ArtworkKey(id)),
            animatedVisibilityScope = travel.screen,
            boundsTransform = { _, _ -> tween(335, easing = Settle) }
        )
    }
}

internal fun Modifier.coverDepth(offset: (() -> Float)?): Modifier {
    if (offset == null) return this
    return graphicsLayer {
        val angle = offset().coerceIn(-1f, 1f)
        // Overscan grows with translation. At rest all four sides are uncropped.
        val shift = angle * .068f
        scaleX = 1f + abs(shift) * 2.05f
        scaleY = scaleX
        translationX = shift * size.width
    }
}

/** Finite animation. Only the transparent drawing layer is invalidated, never the text or image. */
@Composable internal fun BoxScope.SceneLayer(count: Count, replay: Int = 0, depth: (() -> Float)? = null) {
    if (count.day.photo != null || !LocalMotion.current.scenes) return
    val cover = count.day.cover
    val texture = rememberArtwork(count.day) ?: return
    val app = LocalContext.current.applicationContext
    val painter = key(cover, texture) {
        produceState<ScenePainter?>(null) { value = ScenePainter.create(app, cover, texture) }.value
    } ?: return
    val phase = remember(cover, count.day.id, count.isToday, replay) { Animatable(0f) }
    val life = LocalLifecycleOwner.current.lifecycle
    LaunchedEffect(phase, life) {
        life.repeatOnLifecycle(Lifecycle.State.RESUMED) {
            if (phase.value < 1f) {
                phase.animateTo(1f, tween(((1f - phase.value) * Track.SCENE_MS).toInt(), easing = LinearEasing))
            }
        }
    }
    val finished by remember(phase) { derivedStateOf { phase.value >= 1f } }
    if (finished) return
    // The subject and its backdrop travel together, including during swipes.
    Canvas(Modifier.matchParentSize().coverDepth(depth).motionFrames(active = true, isolate = true)) {
        val t = phase.value
        if (t > 0f && t < 1f) drawIntoCanvas {
            painter.draw(it.nativeCanvas, size.width, size.height, t, count.isToday)
        }
    }
}

internal fun AnimatedContentTransitionScope<List<String>>.screenMotion(style: MotionStyle): ContentTransform {
    val forward = targetState.size >= initialState.size
    fun stack(enter: EnterTransition, exit: ExitTransition): ContentTransform =
        (enter togetherWith exit).apply { targetContentZIndex = targetState.size.toFloat() }.using(null)

    if (!style.moves) return stack(EnterTransition.None, ExitTransition.None)
    // Both screens have an opaque surface. Only the upper one fades through
    // transparent, keeping the underlying screen legible throughout a pop.
    val appear = fadeIn(tween(style.duration(217, 154)))
    val disappear = fadeOut(tween(style.duration(190, 143)))
    val reveal = fadeIn(tween(style.duration(254, 145)), initialAlpha = .94f)
    val recede = fadeOut(tween(style.duration(310, 155)), targetAlpha = .94f)
    if (!style.scenes) return if (forward) stack(appear, recede) else stack(reveal, disappear)

    val enter = targetState.last().substringBefore('/')
    val exit = initialState.last().substringBefore('/')
    val top = if (forward) enter else exit
    if (top == "detail" && (exit == "main" || enter == "main")) {
        val lift = slideInVertically(tween(335, easing = Glide)) { if (forward) it / 37 else -it / 57 }
        val fall = slideOutVertically(tween(300, easing = Glide)) { if (forward) -it / 57 else it / 37 }
        return if (forward) stack(appear + lift, recede + fall)
        else stack(reveal + lift, disappear + fall)
    }
    if (top in listOf("add", "edit", "share")) {
        return if (forward) stack(
            appear + slideInVertically(tween(330, easing = Glide)) { it / 13 },
            recede + scaleOut(tween(282, easing = Glide), targetScale = .972f)
        ) else stack(
            reveal + scaleIn(tween(271, easing = Glide), initialScale = .972f),
            disappear + slideOutVertically(tween(227)) { it / 14 }
        )
    }
    val offsetIn = slideInHorizontally(tween(305, easing = Glide)) { if (forward) it / 11 else -it / 20 }
    val offsetOut = slideOutHorizontally(tween(250, easing = Glide)) { if (forward) -it / 20 else it / 11 }
    return if (forward) stack(appear + offsetIn, recede + offsetOut)
    else stack(reveal + offsetIn, disappear + offsetOut)
}
