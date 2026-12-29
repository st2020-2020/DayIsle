package app.dayisle.android

import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import androidx.core.graphics.PathParser
import dayisle.motion.AtlasScene
import dayisle.motion.Track
import kotlin.math.roundToInt

/** Owned by one ScenePainter. No decoder, random generator or path parser runs per frame. */
internal class AtlasPainter {
    private class Layer(val path: Path, val track: Track)

    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val paths = mutableMapOf<String, Path>()
    private var scene: AtlasScene? = null
    private var layers = emptyList<Layer>()

    fun draw(canvas: Canvas, next: AtlasScene, phase: Float) {
        if (next != scene) {
            layers = next.tracks().map { track ->
                Layer(paths.getOrPut(track.path) { requireNotNull(PathParser.createPathFromPathData(track.path)) }, track)
            }
            scene = next
        }
        val ms = phase.toDouble() * Track.SCENE_MS
        for (i in layers.indices) {
            val layer = layers[i]
            val part = layer.track
            val t = (ms - part.startMs) / part.durationMs
            if (t <= 0.0 || t >= 1.0) continue
            val x = part.x.applyAsDouble(t)
            val y = part.y.applyAsDouble(t)
            val alpha = (255 * part.opacity.applyAsDouble(t) * Track.clearance(x, y)).roundToInt()
            if (alpha <= 0) continue
            val save = canvas.save()
            canvas.translate(x.toFloat(), y.toFloat())
            canvas.rotate(part.rotation.applyAsDouble(t).toFloat())
            canvas.scale(part.width.applyAsDouble(t).toFloat(), part.height.applyAsDouble(t).toFloat())
            paint.color = (alpha.coerceAtMost(255) shl 24) or part.rgb
            canvas.drawPath(layer.path, paint)
            canvas.restoreToCount(save)
        }
    }
}
