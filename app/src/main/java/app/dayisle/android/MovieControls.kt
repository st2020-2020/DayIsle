package app.dayisle.android

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.focusable
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.drag
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.input.key.*
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp

/** A preview is finite. Scrubbing keeps the selected frame still until play is pressed. */
@Composable internal fun MovieControls(
    phase: State<Float>, playing: Boolean, label: String,
    toggle: () -> Unit, seek: (Float) -> Unit
) {
    val second by remember(phase) { derivedStateOf { (phase.value * 5f).toInt() } }
    val accent = colors.primary
    val rail = colors.outlineVariant
    val handle by rememberUpdatedState(seek)
    Row(Modifier.widthIn(max = 386.dp).fillMaxWidth().height(48.dp), verticalAlignment = Alignment.CenterVertically) {
        GlyphButton(if (playing) R.drawable.ic_pause else if (second == 5) R.drawable.ic_replay else R.drawable.ic_play,
            label + "动态日签", size = 19.dp, tint = accent, action = toggle)
        Canvas(Modifier.weight(1f).fillMaxHeight().semantics {
            contentDescription = "日签播放进度"
            stateDescription = "第 $second 秒，共 5 秒"
            progressBarRangeInfo = ProgressBarRangeInfo(phase.value, 0f..1f)
            setProgress { value -> seek(value.coerceIn(0f, 1f)); true }
        }.onKeyEvent {
            if (it.type != KeyEventType.KeyDown) return@onKeyEvent false
            when (it.key) {
                Key.DirectionRight -> seek((phase.value + .1f).coerceAtMost(1f))
                Key.DirectionLeft -> seek((phase.value - .1f).coerceAtLeast(0f))
                else -> return@onKeyEvent false
            }
            true
        }.focusable().pointerInput(phase) {
            val inset = 7.dp.toPx()
            awaitEachGesture {
                val down = awaitFirstDown()
                val span = (size.width - inset * 2).coerceAtLeast(1f)
                down.consume()
                handle(((down.position.x - inset) / span).coerceIn(0f, 1f))
                drag(down.id) { change ->
                    change.consume()
                    handle(((change.position.x - inset) / span).coerceIn(0f, 1f))
                }
            }
        }) {
            val inset = 7.dp.toPx()
            val start = Offset(inset, center.y)
            val end = Offset(size.width - inset, center.y)
            val point = Offset(start.x + (end.x - start.x) * phase.value, center.y)
            val thickness = 3.2.dp.toPx()
            drawLine(rail, start, end, thickness, StrokeCap.Round)
            drawLine(accent, start, point, thickness, StrokeCap.Round)
            drawCircle(Color.White, 6.4.dp.toPx(), point)
            drawCircle(accent, 4.9.dp.toPx(), point)
        }
        Text("0:0$second", Modifier.padding(start = 12.dp, end = 6.dp), fontFamily = digits,
            fontWeight = FontWeight.SemiBold, fontSize = artworkSp(13f), color = colors.onSurfaceVariant)
    }
}
