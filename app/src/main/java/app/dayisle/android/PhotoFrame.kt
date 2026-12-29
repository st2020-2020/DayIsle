package app.dayisle.android

/** Preserve a normalized photographic focal point across different launcher and card shapes. */
data class PhotoFrame(val zoom: Float = 1f, val x: Float = .5f, val y: Float = .5f, val light: Boolean = false) {
    init { require(zoom in 1f..3f && x in 0f..1f && y in 0f..1f) }

    fun placement(sourceW: Int, sourceH: Int, width: Float, height: Float): Placement {
        val scale = maxOf(width / sourceW, height / sourceH) * zoom
        val w = (sourceW * scale).coerceAtLeast(width)
        val h = (sourceH * scale).coerceAtLeast(height)
        return Placement((width / 2 - x * w).coerceIn(width - w, 0f),
            (height / 2 - y * h).coerceIn(height - h, 0f), w, h)
    }

    fun transform(sourceW: Int, sourceH: Int, width: Float, height: Float,
                  cx: Float, cy: Float, dx: Float, dy: Float, magnification: Float): PhotoFrame {
        if (width <= 0 || height <= 0) return this
        val old = placement(sourceW, sourceH, width, height)
        val updated = copy(zoom = (zoom * magnification).coerceIn(1f, 3f))
        val next = updated.placement(sourceW, sourceH, width, height)
        val padX = (width / (2 * next.w)).coerceAtMost(.5f)
        val padY = (height / (2 * next.h)).coerceAtMost(.5f)
        val focusX = (cx - old.left) / old.w + (width / 2 - cx - dx) / next.w
        val focusY = (cy - old.top) / old.h + (height / 2 - cy - dy) / next.h
        return updated.copy(x = focusX.coerceIn(padX, 1 - padX), y = focusY.coerceIn(padY, 1 - padY))
    }
}

data class Placement(val left: Float, val top: Float, val w: Float, val h: Float)
