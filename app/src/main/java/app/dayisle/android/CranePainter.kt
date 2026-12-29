package app.dayisle.android

import android.graphics.Bitmap
import android.graphics.BitmapShader
import android.graphics.Canvas
import android.graphics.LinearGradient
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Shader
import androidx.core.graphics.PathParser
import dayisle.motion.CraneArt
import dayisle.motion.CraneFlight
import kotlin.math.roundToInt

/**
 * The original artwork is an immutable, borrowed texture. The gold rims,
 * underside of the wing, breast and shoulder remain visible as the feathers
 * turn. The launcher uses the same outlines with enamel fills instead.
 */
internal class CranePainter(source: Bitmap?) {
    private class Layer(val path: Path, val paint: Paint, val rim: Float)

    private val flight = CraneFlight()
    private val gold = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = 0xFFD69841.toInt()
        style = Paint.Style.STROKE
        strokeJoin = Paint.Join.ROUND
        strokeCap = Paint.Cap.ROUND
    }
    private val surface = source?.let { image ->
        Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG).apply {
            shader = BitmapShader(image, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP).apply {
                setLocalMatrix(Matrix().apply { setScale(1536f / image.width, 1024f / image.height) })
            }
        }
    }
    private val groups = CraneArt.PARTS.map { part ->
        part.layers.mapNotNull { layer ->
            if (layer.texture && surface == null) return@mapNotNull null
            if (layer.vectorOnly && surface != null) return@mapNotNull null
            val paint = if (layer.texture) requireNotNull(surface) else Paint(Paint.ANTI_ALIAS_FLAG).apply {
                val colors = layer.colors
                if (colors.size == 1) color = colors[0]
                else shader = LinearGradient(
                    layer.x1.toFloat(), layer.y1.toFloat(), layer.x2.toFloat(), layer.y2.toFloat(),
                    colors, null, Shader.TileMode.CLAMP
                )
            }
            Layer(requireNotNull(PathParser.createPathFromPathData(layer.path)), paint, layer.rim)
        }.toTypedArray()
    }.toTypedArray()

    // ScenePainter already mapped the canvas to 350 × 224 design units.
    fun draw(canvas: Canvas, phase: Float) {
        val t = phase.toDouble()
        val opacity = (CraneFlight.opacity(t) * 255).roundToInt()
        if (opacity == 0) return
        flight.move(t)
        val save = canvas.save()
        canvas.scale(350f / 1536f, 224f / 1024f)
        // During the short, stationary hand-off only, dissolve the whole
        // assembled bird as one surface so overlaps cannot show through.
        if (opacity < 255) canvas.saveLayerAlpha(660f, 0f, 1536f, 736f, opacity)
        for (i in groups.indices) {
            val part = CraneArt.PARTS[i]
            val pose = flight.parts[i]
            val group = canvas.save()
            canvas.translate(pose.x.toFloat(), pose.y.toFloat())
            canvas.rotate(pose.angle.toFloat() + part.axis)
            canvas.scale(pose.span.toFloat(), pose.chord.toFloat())
            canvas.rotate(-part.axis.toFloat())
            canvas.translate(-part.x.toFloat(), -part.y.toFloat())
            for (layer in groups[i]) {
                canvas.drawPath(layer.path, layer.paint)
                if (layer.rim > 0f) {
                    gold.strokeWidth = layer.rim
                    canvas.drawPath(layer.path, gold)
                }
            }
            canvas.restoreToCount(group)
        }
        canvas.restoreToCount(save)
    }
}
