package app.dayisle.android

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.tween
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.drawText
import androidx.compose.ui.util.lerp

/** Keep the font's real advances. A 1 should still be narrower than an 8.
 * No additional text measurement or per-digit composables during a swipe. */
internal class NumberLayout {
    var latest: TextLayoutResult? = null
        private set

    fun record(result: TextLayoutResult) { latest = result }

    @Composable fun turnTo(value: Int): NumberRoll? {
        var turn by remember(this, value) {
            val before = latest
            val old = before?.layoutInput?.text?.text
            val next = value.toString()
            mutableStateOf(if (before != null && old != null && old != next && old.length == next.length)
                NumberRoll(this, before, old, next) else null)
        }
        val active = turn ?: return null
        LaunchedEffect(active) {
            active.time.animateTo(1f, tween(384, easing = LinearEasing))
            turn = null
        }
        return active
    }
}

internal class NumberRoll(
    private val layout: NumberLayout,
    private val before: TextLayoutResult,
    private val old: String,
    private val next: String
) {
    val time = Animatable(0f)
    private val direction = if (old < next) 1f else -1f
    private val first = old.commonPrefixWith(next).length
    private val stagger = if (first == next.lastIndex) 0f else .14f

    fun unitShift(): Float {
        val after = layout.latest ?: return 0f
        return (before.size.width - after.size.width) * (1f - Settle.transform(time.value))
    }

    fun draw(scope: DrawScope) = with(scope) {
        val after = layout.latest ?: return@with
        val t = time.value
        val shift = Settle.transform(t)
        // Roll towards zero from above, towards larger values from below.
        // A carry starts at the units and reaches the leading column last.
        for (i in next.indices) {
            val a = before.getBoundingBox(i)
            val b = after.getBoundingBox(i)
            val x = lerp(a.left, b.left, shift)
            if (old[i] == next[i]) {
                clipRect(x, 0f, x + b.width, size.height) {
                    drawText(after, topLeft = Offset(x - b.left, 0f))
                }
                continue
            }
            val delay = stagger * (next.lastIndex - i) / (next.lastIndex - first).coerceAtLeast(1)
            val progress = ((t - delay) / (1f - stagger)).coerceIn(0f, 1f)
            val into = Settle.transform(progress)
            drawFigure(before, a.left, x, a.width, 1f - into, -direction)
            drawFigure(after, b.left, x, b.width, into, direction)
        }
    }

    // Bend the moving digit out of sight at the top and bottom. This
    // needs no bitmap capture, offscreen layer or per-frame text layout.
    private fun DrawScope.drawFigure(line: TextLayoutResult, start: Float, x: Float, width: Float,
                                     visible: Float, side: Float) {
        if (visible <= 0f) return
        val distance = size.height * .49f * side * (1f - visible)
        clipRect(x, 0f, x + width, size.height) {
            translate(top = distance) {
                scale(1f, .16f + .84f * visible, pivot = center) {
                    drawText(line, topLeft = Offset(x - start, 0f), alpha = visible)
                }
            }
        }
    }
}

internal fun Modifier.rollDigits(turn: NumberRoll?) =
    if (turn == null) this else drawWithContent { turn.draw(this) }

internal fun Modifier.followDigits(turn: NumberRoll?) =
    if (turn == null) this else graphicsLayer { translationX = turn.unitShift() }
