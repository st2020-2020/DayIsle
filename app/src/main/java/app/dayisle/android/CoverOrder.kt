package app.dayisle.android

import androidx.compose.foundation.gestures.detectDragGesturesAfterLongPress
import androidx.compose.foundation.gestures.scrollBy
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.CustomAccessibilityAction
import androidx.compose.ui.semantics.customActions
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.compose.ui.zIndex
import kotlinx.coroutines.isActive

/** A drag updates a local preview. Persist one complete order on release, never intermediate swaps. */
@Stable
internal class CoverOrder(
    private val state: LazyListState,
    private val initial: List<Day>,
    private val commit: (List<String>) -> Unit
) {
    val cards = initial.toMutableStateList()
    var dragging by mutableStateOf<String?>(null)
        private set
    private var top by mutableFloatStateOf(0f)
    private var height = 0
    private var direction = 0f

    private fun item(y: Float) = state.layoutInfo.visibleItemsInfo.firstOrNull {
        it.key is String && y >= it.offset && y < it.offset + it.size
    }

    fun begin(y: Float): Boolean {
        val row = item(y) ?: return false
        direction = 0f
        top = row.offset.toFloat()
        height = row.size
        dragging = row.key as String
        return true
    }

    fun move(dy: Float) {
        val id = dragging ?: return
        if (dy != 0f) direction = dy
        val view = state.layoutInfo
        top = (top + dy).coerceIn(view.viewportStartOffset - height * .3f,
            maxOf(view.viewportStartOffset.toFloat(), view.viewportEndOffset - height * .7f))
        val center = top + height * .5f

        val to = item(center) ?: return
        if (to.key == id) return
        val fromIndex = cards.indexOfFirst { it.id == id }
        val toIndex = cards.indexOfFirst { it.id == to.key }
        if (fromIndex < 0 || toIndex < 0) return
        // Allow a small overlap without switching back when a finger hovers at the boundary.
        val threshold = to.offset + to.size * (if (toIndex > fromIndex) .20f else .80f)
        if ((toIndex - fromIndex) * (center - threshold) < 0) return
        // Keep the viewport fixed when exchanging the first visible row.
        if (to.index == state.firstVisibleItemIndex ||
            state.layoutInfo.visibleItemsInfo.firstOrNull()?.key == id) {
            state.requestScrollToItem(state.firstVisibleItemIndex, state.firstVisibleItemScrollOffset)
        }

        cards.add(toIndex, cards.removeAt(fromIndex))
    }

    suspend fun scrollEdge(margin: Float, step: Float) {
        if (direction == 0f) return
        val layout = state.layoutInfo
        val end = top + height - layout.viewportEndOffset + margin
        val start = top - layout.viewportStartOffset - margin
        val amount = when {
            direction > 0 && end > 0 && state.canScrollForward -> end
            direction < 0 && start < 0 && state.canScrollBackward -> start
            else -> return
        }
        state.scrollBy((amount / margin).coerceIn(-1f, 1f) * step)
        move(0f)
    }

    fun end(cancel: Boolean) {
        if (dragging == null) return
        dragging = null
        if (cards.toList() == initial) return
        if (cancel) {
            cards.clear()
            cards.addAll(initial)
        } else commit(cards.map { it.id })
    }

    private fun shift(index: Int, to: Int): Boolean {
        if (dragging != null || index !in cards.indices || to !in cards.indices) return false
        cards.add(to, cards.removeAt(index))
        commit(cards.map { it.id })
        return true
    }

    fun Modifier.coverRow(index: Int, id: String): Modifier {
        if (dragging == id) return zIndex(2f).graphicsLayer {
            translationY = top - (state.layoutInfo.visibleItemsInfo.firstOrNull { it.key == id }?.offset ?: 0)
            shadowElevation = 9.dp.toPx()
            shape = cardShape
            scaleX = .985f
            scaleY = .985f
        }
        return semantics {
            customActions = buildList {
                if (index > 0) add(CustomAccessibilityAction("上移一张") { shift(index, index - 1) })
                if (index < cards.lastIndex) add(CustomAccessibilityAction("下移一张") { shift(index, index + 1) })
            }
        }
    }
}

@Composable
internal fun Modifier.reorderCovers(order: CoverOrder): Modifier {
    if (order.cards.size < 2) return this
    val haptics = LocalHapticFeedback.current
    val density = LocalDensity.current
    LaunchedEffect(order, order.dragging, density) {
        if (order.dragging == null) return@LaunchedEffect
        val margin = with(density) { 34.dp.toPx() }
        val step = with(density) { 7.dp.toPx() }
        while (isActive) {
            withFrameNanos { }
            order.scrollEdge(margin, step)
        }
    }
    return pointerInput(order) {
        detectDragGesturesAfterLongPress(
            onDragStart = { if (order.begin(it.y)) haptics.performHapticFeedback(HapticFeedbackType.LongPress) },
            onDragCancel = { order.end(cancel = true) },
            onDragEnd = { order.end(cancel = false) },
            onDrag = { change, amount ->
                if (order.dragging != null) {
                    change.consume()
                    order.move(amount.y)
                }
            }
        )
    }
}
