package app.dayisle.android

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import androidx.core.graphics.withClip
import androidx.core.graphics.withTranslation
import dayisle.motion.AtlasScene
import dayisle.motion.Subject
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlin.math.*

/** A single prepared performance, owned by one Canvas or one movie encoder. */
internal class ScenePainter private constructor(
    private val subject: SubjectPainter? = null,
    private val crane: CranePainter? = null,
    private val pearls: AtlasPainter? = null
) {
    companion object {
        // Only the selected scene and its original painting are needed. Personal
        // photos never create a scene. Decode all paths before the first frame.
        suspend fun create(context: Context, cover: Cover, image: Bitmap): ScenePainter =
            withContext(Dispatchers.IO) {
                if (cover == Cover.CRANE) {
                    ScenePainter(crane = CranePainter(image), pearls = AtlasPainter(AtlasScene.CRANE))
                } else {
                    val rig = context.resources.openRawResource(cover.subjectResource)
                        .bufferedReader().use { Subject.parse(it.readText()) }
                    ScenePainter(subject = SubjectPainter(cover, rig, image))
                }
            }

        // Seeded once so seeking and exporting an anniversary give identical confetti.
        private val foil = intArrayOf(0xFA7F77, 0xFFD159, 0x57BFCD, 0xF5FBFF, 0xF682A8)
        private val noise = FloatArray(23 * 5) { i ->
            val x = sin((i + 23) * 132.717) * 15157.292
            (x - floor(x)).toFloat()
        }
    }

    fun draw(c: Canvas, width: Float, height: Float, t: Float, today: Boolean = false) {
        if (t <= 0f || t >= 1f || width <= 0 || height <= 0) return
        c.withClip(0f, 0f, width, height) {
            c.scale(width / 350f, height / 224f)
            subject?.draw(c, t)
            crane?.draw(c, t)
            pearls?.draw(c, t)
            if (today) celebratory(c, t, min(t * 11f, (1f - t) * 5.8f).coerceAtMost(1f))
        }
    }

    private val ink = Paint(Paint.ANTI_ALIAS_FLAG)
    private fun r(i: Int, axis: Int = 0) = noise[i * 5 + axis]
    private fun wave(x: Float) = sin(x * 6.2831855f)
    private fun window(x: Float) = (min(x, 1f - x) * 5f).coerceIn(0f, 1f)
    private fun color(rgb: Int, strength: Float) {
        ink.color = (rgb and 0xffffff) or ((strength.coerceIn(0f, 1f) * 255f).roundToInt() shl 24)
    }

    private fun celebratory(c: Canvas, t: Float, a: Float) {
        repeat(23) { i ->
            val p = (t - r(i) * .35f) * 1.5f
            if (p < 0f || p >= 1f) return@repeat
            val x = 264f + (r(i, 1) - .5f) * (124f + p * 72f) + 10f * wave(p + r(i, 4))
            val y = -9f + 239f * p * (.47f + .53f * p)
            c.withTranslation(x, y) {
                c.rotate(r(i, 3) * 320f + p * 360f)
                c.scale(.12f + abs(wave(p * 1.8f + r(i, 2))), 1f)
                color(foil[i % foil.size], a * window(p) * .88f)
                c.drawRoundRect(-1.9f, -3.55f, 1.9f, 3.55f, .88f, .88f, ink)
            }
        }
    }
}
