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
import dayisle.motion.Subject
import kotlin.math.roundToInt

/**
 * One drawing-thread owner. The artwork is borrowed from ArtworkCache; no
 * per-frame bitmap, cropped sprite, path, matrix or animation clock is made.
 */
internal class SubjectPainter(cover: Cover, private val rig: Subject, image: Bitmap) {
    private class Layer(val part: Int, val outline: Path, val ink: Paint) {
        val strength = ink.alpha
    }

    private val matrices = Array(rig.joints.size) { Matrix() }
    private val opacity = FloatArray(rig.joints.size).apply { this[0] = 1f }
    private val layers: Array<Layer>

    init {
        require(cover.name.equals(rig.id, ignoreCase = true))
        val pieces = ArrayList<Layer>()
        val textures = mutableMapOf<Pair<Float, Float>, Paint>()
        for (s in rig.surfaces) {
            if (s.vectorOnly) continue
            val outline = requireNotNull(PathParser.createPathFromPathData(s.path))
            if (s.texture) {
                val surface = textures.getOrPut(s.dx to s.dy) {
                    Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG).apply {
                        shader = BitmapShader(image, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP).apply {
                            setLocalMatrix(Matrix().apply {
                                setScale(360f / image.width, 240f / image.height)
                                postTranslate(-s.dx, -s.dy)
                            })
                        }
                    }
                }
                pieces.add(Layer(s.joint, outline, surface))
            } else {
                s.fill?.let { pieces.add(Layer(s.joint, outline, paint(it))) }
                s.stroke?.let { pieces.add(Layer(s.joint, outline, paint(it, s.width))) }
            }
        }
        layers = pieces.toTypedArray()
    }

    private fun paint(pigment: Subject.Pigment, width: Float = 0f) = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        if (pigment.colors.size == 1) color = pigment.colors[0]
        else shader = LinearGradient(pigment.x1, pigment.y1, pigment.x2, pigment.y2,
            pigment.colors, null, Shader.TileMode.CLAMP)
        if (width > 0) {
            style = Paint.Style.STROKE
            strokeWidth = width
            strokeJoin = Paint.Join.ROUND
            strokeCap = Paint.Cap.ROUND
        }
    }

    private fun pose(t: Double) {
        for (i in 1 until rig.joints.size) {
            val j = rig.joints[i]
            val m = matrices[i]
            m.set(matrices[j.parent])
            m.preTranslate(j.px + j.value(Subject.X, t), j.py + j.value(Subject.Y, t))
            m.preRotate(j.axis + j.value(Subject.TURN, t))
            m.preScale(j.value(Subject.SPAN, t), j.value(Subject.CHORD, t))
            if (j.axis != 0f) m.preRotate(-j.axis)
            m.preTranslate(-j.px, -j.py)
            opacity[i] = opacity[j.parent] * j.value(Subject.OPACITY, t).coerceIn(0f, 1f)
        }
    }

    fun draw(canvas: Canvas, time: Float) {
        val alpha = (Subject.opacity(time.toDouble()) * 255).roundToInt()
        if (alpha <= 0) return
        pose(Subject.phase(time.toDouble()))
        val save = canvas.save()
        canvas.scale(350f / 360f, 224f / 240f)
        // Crossfade the assembled subject at rest. During the performance
        // everything goes directly to the destination, including highlights.
        if (alpha < 255) canvas.saveLayerAlpha(0f, 0f, 360f, 240f, alpha)
        var previous = -1
        for (layer in layers) {
            val part = layer.part
            if (opacity[part] <= 0f) continue
            if (previous != part) {
                if (previous >= 0) canvas.restore()
                canvas.save()
                if (part != 0) canvas.concat(matrices[part])
                previous = part
            }
            layer.ink.alpha = (layer.strength * opacity[part]).roundToInt()
            canvas.drawPath(layer.outline, layer.ink)
        }
        canvas.restoreToCount(save)
    }
}
