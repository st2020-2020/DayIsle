package app.dayisle.android

import androidx.core.graphics.withClip
import androidx.core.graphics.withRotation
import androidx.core.graphics.withTranslation

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RadialGradient
import android.graphics.Shader
import kotlin.math.*

/**
 * A short, deterministic performance for each illustrated cover. The original
 * painting stays still. The same paths and timing are used in the MP4 renderer.
 * One painter belongs to one drawing thread. Paths, paint and noise are reused.
 */
internal class ScenePainter(private val craneTexture: Bitmap? = null) {
    private var crane: CranePainter? = null
    private val atlas = AtlasPainter()
    private val ink = Paint(Paint.ANTI_ALIAS_FLAG).apply { strokeCap = Paint.Cap.ROUND }
    private val petal = Path().apply {
        moveTo(0f, 5f)
        cubicTo(-4.2f, 2.1f, -4.5f, -6.4f, -.1f, -3.4f)
        cubicTo(3.4f, -6.2f, 4.4f, 1.5f, 0f, 5f)
    }
    private val heart = Path().apply {
        moveTo(0f, 3.3f)
        cubicTo(-6f, -.6f, -2.7f, -4.7f, 0f, -1.8f)
        cubicTo(2.7f, -4.7f, 6f, -.6f, 0f, 3.3f)
    }
    private val star = Path().apply {
        moveTo(0f, -1.2f)
        quadTo(.1f, -.06f, .89f, 0f)
        quadTo(.1f, .06f, 0f, 1.2f)
        quadTo(-.1f, .06f, -.89f, 0f)
        quadTo(-.1f, -.06f, 0f, -1.2f)
    }
    private val wing = Path()
    private val warm = RadialGradient(0f, 0f, 1f, 0xFFFFCF79.toInt(), 0x00FFD379, Shader.TileMode.CLAMP)
    private val cool = RadialGradient(0f, 0f, 1f, 0xFFF0FCFF.toInt(), 0x00B5F7FF, Shader.TileMode.CLAMP)
    private val pinks = intArrayOf(0xFFF6EA, 0xF86994, 0xFFE2E4, 0xFFB3C9)
    private val foil = intArrayOf(0xFA7F77, 0xFFD159, 0x57BFCD, 0xF5FBFF, 0xF682A8)
    private val noise = FloatArray(272) { i ->
        val x = sin((i + 23) * 132.717) * 15157.292
        (x - floor(x)).toFloat()
    }
    private fun r(i: Int, axis: Int = 0) = noise[(i * 5 + axis) % noise.size]
    private fun wave(x: Float) = sin(x * 6.2831855f)
    private fun window(x: Float) = (min(x, 1f - x) * 5f).coerceIn(0f, 1f)
    private fun ease(x: Float) = x * x * (3 - 2 * x)
    private fun color(rgb: Int, strength: Float) {
        ink.color = (rgb and 0xffffff) or ((strength.coerceIn(0f, 1f) * 255f).roundToInt() shl 24)
    }

    fun draw(c: Canvas, width: Float, height: Float, cover: Cover?, t: Float, today: Boolean = false) {
        if (t <= 0f || t >= 1f || width <= 0 || height <= 0) return
        c.withClip(0f, 0f, width, height) {
            c.scale(width / 350f, height / 224f)
            val alpha = min(t * 11f, (1f - t) * 5.8f).coerceAtMost(1f)
            when (cover) {
                Cover.SPRING -> {
                    water(c, t, alpha, 166f, 0xFFF7E6)
                    petals(c, t, alpha, 17, 60f)
                }
                Cover.SEA -> {
                    birds(c, t, alpha, 205f, 50f, 0x174466)
                    water(c, t, alpha, 162f, 0xFFFFFF)
                    glint(c, 277f, 71f, 7f, alpha * (.46f + .43f * wave(t * 1.5f)))
                }
                Cover.WINTER -> {
                    snow(c, t, alpha, 42)
                    water(c, t, alpha * .76f, 173f, 0xFBE5AB)
                }
                Cover.FIELD -> {
                    butterfly(c, 239f + t * 68f, 158f - t * 75f + 10f * wave(t * 1.33f), t, alpha, 0xFFFCDE)
                    butterfly(c, 300f - t * 92f, 173f - t * 50f + 7f * wave(t * 1.6f), t + .27f, alpha, 0xFAAC26)
                    motes(c, t, alpha * .67f, 0xFFEC9D, 142f)
                }
                Cover.DUSK -> {
                    glow(c, 191f, 156f, 28f + 8f * wave(t), alpha * .42f)
                    water(c, t, alpha, 155f, 0xFFFFD2)
                    birds(c, t, alpha * .8f, 182f, 87f, 0x87483B)
                }
                Cover.ALPINE -> {
                    lights(c, t, alpha, 0xFFFAF0, .54f)
                    glow(c, 291f, 90f, 36f, alpha * .38f)
                    water(c, t, alpha, 184f, 0xFFD2A9, 224f)
                }
                Cover.TULIPS -> {
                    motes(c, t, alpha, 0xFFFCDF, 40f)
                    glint(c, 277f, 148f, 6f, alpha * window((t - .24f) * 2f))
                }
                Cover.STREET -> rain(c, t, alpha)
                Cover.COAST -> {
                    water(c, t, alpha, 107f, 0xBCFEFC, 186f)
                    ripples(c, t, alpha, 0xE3FFFB, 273f, 101f)
                }
                Cover.COSMOS -> {
                    lights(c, t, alpha, 0xE3F9FF, .9f)
                    meteor(c, t, alpha, 308f, 13f)
                }
                Cover.INK -> {
                    birds(c, t, alpha, 186f, 80f, 0x393027)
                    ripples(c, t, alpha, 0x5E5346, 214f, 199f)
                }
                Cover.LANTERN -> {
                    motes(c, t, alpha, 0xFFDD7B, 54f)
                    glow(c, 268f, 86f, 46f, alpha * (.31f + .12f * wave(1.3f * t)))
                }
                Cover.KOI -> {
                    ripples(c, t, alpha, 0xFFFFFF, 258f, 99f)
                    ripples(c, (t + .38f) % 1f, alpha * .78f, 0xFFFFFF, 301f, 151f)
                    water(c, t, alpha * .65f, 165f, 0xF1FFFF)
                }
                Cover.OSMANTHUS -> {
                    petals(c, t, alpha, 13, 15f, gold = true)
                    motes(c, t, alpha, 0xFFE39C, 105f)
                }
                Cover.LOTUS -> {
                    butterfly(c, 190f + t * 98f, 103f - 55f * t + wave(t * 1.34f) * 9f, t, alpha, 0xEA82A0)
                    ripples(c, t, alpha, 0x48967C, 254f, 192f)
                }
                Cover.CAKE -> {
                    for (i in 0..2) {
                        val x = 251f + 11f * i
                        val y = if (i == 1) 41f else 50f
                        glow(c, x, y, 11f + wave(t * 6f + i * .18f) * 2.1f, alpha * .68f)
                    }
                    if (!today) celebratory(c, t, alpha * .9f)
                }
                Cover.WHALE -> {
                    lights(c, t, alpha, 0xABE6FA, .75f)
                    meteor(c, t, alpha, 256f, 18f)
                    foam(c, t, alpha)
                }
                Cover.MAIL -> {
                    valentines(c, t, alpha)
                    petals(c, t, alpha * .84f, 7, 20f)
                }
                Cover.WOOL -> dreams(c, t, alpha)
                Cover.ORBIT -> {
                    lights(c, t, alpha, 0xE2AEFF, .92f)
                    val a = (t + .15f) * 6.283185f
                    val x = 264f + 73f * cos(a)
                    val y = 108f + 26f * sin(a) - 23f * cos(a)
                    if (sin(a) > 0f || abs(cos(a)) > .69f) glint(c, x, y, 5f, alpha)
                }
                Cover.PIXEL -> pixels(c, t, alpha)
                Cover.CANYON -> {
                    birds(c, t, alpha, 190f, 52f, 0x913F21)
                    dust(c, t, alpha)
                }
                Cover.VINYL -> vinyl(c, t, alpha)
                Cover.CITRUS -> {
                    water(c, t, alpha, 192f, 0xFFFFFF)
                    birds(c, t, alpha * .8f, 157f, 97f, 0x125871)
                }
                Cover.SPORT -> serve(c, t, alpha)
                null -> Unit // Personal photos have no automatic decoration.
                else -> {
                    if (cover == Cover.CRANE) {
                        val bird = crane ?: CranePainter(craneTexture).also { crane = it }
                        bird.draw(c, t)
                    }
                    atlas.draw(c, checkNotNull(cover.scene), t)
                }
            }
            if (today && cover != null) celebratory(c, t, alpha)
        }
    }

    private fun glow(c: Canvas, x: Float, y: Float, radius: Float, strength: Float, ice: Boolean = false) {
        c.withTranslation(x, y) {
            c.scale(radius, radius)
            color(0xFFFFFF, strength)
            ink.shader = if (ice) cool else warm
            c.drawCircle(0f, 0f, 1f, ink)
            ink.shader = null
        }
    }

    private fun glint(c: Canvas, x: Float, y: Float, size: Float, a: Float, rgb: Int = 0xFFF2B9) {
        if (a <= .01f) return
        glow(c, x, y, size * 2.1f, .44f * a, (rgb and 255) > 210)
        c.withTranslation(x, y) {
            c.scale(size, size)
            color(rgb, a)
            c.drawPath(star, ink)
        }
    }

    private fun petals(c: Canvas, t: Float, alpha: Float, count: Int, wind: Float, gold: Boolean = false) {
        repeat(count) { i ->
            val v = r(i)
            val depth = .42f + r(i, 1) * .78f
            val p = (r(i, 2) + t * (.48f + .37f * depth)) % 1f
            val x = 213f + v * 146f - wind * p + 13f * wave(p * 1.43f + v)
            val y = 236f * p - 8f + 5f * wave(1.3f * t + v)
            val a = alpha * window(p) * (.56f + depth * .36f) * if (x < 182f && y < 155f) .18f else 1f
            c.withTranslation(x, y) {
                c.rotate(270f * v + p * (if (i % 2 == 0) 285f else -245f))
                val size = depth * if (gold) .74f else 1.25f
                c.scale(size * (.18f + abs(wave(p * 1.67f + v)) * .85f), size)
                color(if (gold) 0xFFCC5D else pinks[i % pinks.size], a)
                c.drawPath(petal, ink)
                color(if (gold) 0xFFFCBA else 0xFFFFFF, a * .68f)
                ink.strokeWidth = .63f
                c.drawLine(0f, 4.2f, -.55f, -.1f, ink)
            }
        }
    }

    private fun birds(c: Canvas, t: Float, a: Float, left: Float, top: Float, rgb: Int) {
        ink.style = Paint.Style.STROKE
        repeat(4) { i ->
            val u = t * (3.3f + i * .22f) + i * .29f
            val x = left + 102f * t + 16f * i
            val y = top - 35f * t + wave(u) * .8f + 8f * i - 10f * r(i)
            val w = 3.3f + 2.8f * r(i)
            val tip = (wave(u) * .32f - .12f) * w
            ink.strokeWidth = if (i == 0) 1.1f else .76f
            wing.rewind()
            wing.moveTo(x - w, y + tip + .7f)
            wing.quadTo(x - w * .4f, y - 1.9f, x, y + .55f)
            wing.quadTo(x + w * .4f, y - 2.5f, x + w, y + tip - 1f)
            color(rgb, a * .67f)
            c.drawPath(wing, ink)
        }
        ink.style = Paint.Style.FILL
    }

    private fun butterfly(c: Canvas, x: Float, y: Float, t: Float, a: Float, rgb: Int) {
        c.withTranslation(x, y) {
            c.rotate(-17f + 20f * wave(t))
            val spread = .22f + abs(wave(t * 6f)) * .85f
            c.scale(spread, 1f)
            repeat(2) {
                color(rgb, a * .97f)
                c.drawOval(.2f, -4f, 5.2f, 1.4f, ink)
                color(rgb, a * .8f)
                c.drawOval(0f, -.25f, 3.9f, 3.2f, ink)
                c.scale(-1f, 1f)
            }
            color(0x724222, a * .8f)
            c.drawOval(-.5f, -2f, .5f, 2f, ink)
        }
    }

    private fun water(c: Canvas, t: Float, a: Float, line: Float, rgb: Int, left: Float = 8f) {
        repeat(27) { i ->
            val p = (r(i) + t * (1.26f + r(i, 2) * 2.2f)) % 1f
            val shine = (1 - abs(2 * p - 1)).let { it * it }
            val x = left + r(i, 1) * (if (left < 50) 211f else 110f) + p * 10f
            val y = line + r(i, 3) * min(51f, 218f - line) + 1.2f * wave(t * 1.2f + r(i))
            ink.strokeWidth = .52f + r(i, 4) * .94f
            color(rgb, a * shine)
            val w = 1f + 7.6f * shine
            c.drawLine(x - w, y, x + w, y, ink)
            if (i % 5 == 0) glint(c, x, y, shine * 4.8f + .2f, a * shine, rgb)
        }
    }

    private fun ripples(c: Canvas, t: Float, a: Float, rgb: Int, x: Float, y: Float) {
        ink.style = Paint.Style.STROKE
        repeat(5) { i ->
            val p = (t * 1.23f + i * .23f) % 1f
            val radius = 3f + 36f * ease(p)
            val cx = x + (r(i, 4) - .5f) * 112f
            val cy = y + (r(i, 1) - .5f) * 35f
            ink.strokeWidth = .4f + .65f * (1f - p)
            color(rgb, a * window(p) * (1 - p) * .75f)
            c.drawOval(cx - radius, cy - radius * .24f, cx + radius, cy + radius * .24f, ink)
        }
        ink.style = Paint.Style.FILL
    }

    private fun snow(c: Canvas, t: Float, a: Float, count: Int) {
        repeat(count) { i ->
            val depth = .4f + 1.77f * r(i)
            val x = 350f * r(i, 2) - t * depth * 31f + 9f * wave(t * 1.33f + r(i))
            val p = (r(i, 1) + t * .5f * depth) % 1f
            val opacity = if (x < 180 && p < .68f) .34f else .88f
            color(0xFFFFFF, a * opacity * window(p))
            c.drawCircle(x, p * 223f, depth, ink)
        }
    }

    private fun motes(c: Canvas, t: Float, a: Float, rgb: Int, top: Float) {
        repeat(19) { i ->
            val p = (r(i, 1) + t * (.47f + .55f * r(i))) % 1f
            val x = 185f + 173f * r(i, 3) + wave(p * 1.2f + r(i, 4)) * 9f
            val y = 230f - p * (230f - top)
            val strength = a * window(p) * (.57f + .4f * wave(t * 2.2f + r(i)))
            val radius = .75f + 1.1f * r(i, 2)
            glow(c, x, y, radius * 3.75f, strength * .55f)
            color(rgb, strength)
            c.drawCircle(x, y, radius, ink)
        }
    }

    private fun lights(c: Canvas, t: Float, a: Float, rgb: Int, height: Float) {
        repeat(18) { i ->
            val p = (t * (1.42f + r(i)) + r(i, 1)) % 1f
            val v = (1f - abs(2f * p - 1f)).let { it * it }
            val x = 169f + r(i, 3) * 174f
            val y = 8f + r(i, 4) * 155f * height
            glint(c, x, y, .52f + v * (if (i % 4 == 0) 5.4f else 2.8f), a * v, if (i % 3 == 0) 0xFFF0A9 else rgb)
        }
    }

    private fun meteor(c: Canvas, t: Float, a: Float, start: Float, y: Float) {
        repeat(2) { i ->
            val u = (t - .09f - .48f * i) * 2.85f
            if (u > 0f && u < 1f) {
                val x = start + i * 44f - u * 88f
                val h = y + u * 68f
                val b = a * window(u)
                repeat(17) { step ->
                    color(0xCAEFFF, b * (1 - step / 17f) * .82f)
                    ink.strokeWidth = 1.1f - step * .055f
                    val l = x + step * 1.72f
                    val top = h - step * 1.32f
                    c.drawLine(l, top, l + 1.74f, top - 1.34f, ink)
                }
                glint(c, x, h, 3.9f, b, 0xF8FFFF)
            }
        }
    }

    private fun rain(c: Canvas, t: Float, a: Float) {
        repeat(43) { i ->
            val speed = 3.8f + r(i) * 3.4f
            val p = (t * speed + r(i, 1)) % 1f
            val x = 144f + r(i, 2) * 242f - 29f * p
            val y = 229f * p
            color(if (x > 253f) 0xFFDBA7 else 0xC4EEFF, window(p) * a * (.10f + .24f * r(i, 3)))
            ink.strokeWidth = .51f + r(i) * .32f
            c.drawLine(x, y, x + speed * .2f, y - speed * 1.7f, ink)
        }
        ripples(c, t * 2f, a * .77f, 0xFFCEAB, 261f, 197f)
    }

    private fun foam(c: Canvas, t: Float, a: Float) {
        repeat(24) { i ->
            val p = (t * 1.67f + r(i)) % 1f
            val x = 210f + r(i, 1) * 120f + (16f + r(i, 3) * 8f) * p
            val y = 202f - (x - 210f) * .36f - 4f * p * (1f - p) * (17f + r(i, 4) * 26f)
            color(0xE9FDFF, a * window(p) * (.48f + r(i, 2) * .42f))
            c.drawCircle(x, y, .46f + r(i, 2) * 1.2f, ink)
        }
    }

    private fun valentines(c: Canvas, t: Float, a: Float) {
        repeat(6) { i ->
            val p = (t * 1.09f + i / 6f) % 1f
            c.withTranslation(267f + (r(i, 1) - .5f) * 97f * p + 8f * wave(p + r(i)), 133f - p * 109f) {
                c.rotate(14f * wave(p * 1.2f + r(i, 3)))
                val size = .54f + r(i) * .98f
                c.scale(size, size)
                color(if (i % 2 == 0) 0xFFF9ED else 0xC34262, a * window(p) * .83f)
                c.drawPath(heart, ink)
            }
        }
    }

    private fun dreams(c: Canvas, t: Float, a: Float) {
        repeat(3) { i ->
            val p = (t + i / 3f) % 1f
            c.withTranslation(229f - p * 26f + 4.3f * wave(p), 95f - p * 66f) {
                c.rotate(-13f + 9f * wave(p))
                val size = 3f + p * 3f
                color(0x31664A, a * window(p) * .84f)
                ink.strokeWidth = 1.5f
                c.drawLine(-size, -size, size, -size, ink)
                c.drawLine(size, -size, -size, size, ink)
                c.drawLine(-size, size, size, size, ink)
            }
        }
        motes(c, t, a * .58f, 0xFFFDF1, 90f)
    }

    private fun pixels(c: Canvas, t: Float, a: Float) {
        repeat(12) { i ->
            val p = (t * 1.62f + r(i)) % 1f
            val x = (90 + r(i, 2) * 57).toInt() * 2f
            val y = (9 + r(i, 3) * 50).toInt() * 2f
            color(0xFFF1BC, a * window(p) * .9f)
            c.drawRect(x, y, x + 2, y + 2, ink)
            if (p in 0.27f..0.68f) {
                c.drawRect(x - 2f, y, x + 4f, y + 2f, ink)
                c.drawRect(x, y - 2f, x + 2, y + 4, ink)
            }
        }
        water(c, t, a * .8f, 164f, 0xFFA0FD)
    }

    private fun dust(c: Canvas, t: Float, a: Float) {
        repeat(19) { i ->
            val p = (t * 2.4f + r(i)) % 1f
            val y = 178f + 6f * r(i, 1) - p * r(i, 3) * 13f
            color(0xFFF6C1, a * window(p) * (1f - p) * .56f)
            c.drawCircle(239f - p * (42f + 75f * r(i, 2)), y, 1f + 6f * p, ink)
        }
        glint(c, 283f, 163f, 5f, a * window(t * 1.8f))
    }

    private fun vinyl(c: Canvas, t: Float, a: Float) {
        c.withRotation(360f * t, 283f, 98f) {
            ink.style = Paint.Style.STROKE
            repeat(8) { i ->
                val radius = 50f + 3f * i
                ink.strokeWidth = .8f
                color(0xFFB6EE, a * (.14f + .38f * r(i)))
                c.drawArc(283f - radius, 98f - radius, 283f + radius, 98f + radius,
                    -19f + i * 1.3f, 23f, false, ink)
            }
            ink.style = Paint.Style.FILL
        }
    }

    private fun serve(c: Canvas, t: Float, a: Float) {
        repeat(3) { i ->
            val u = (t * 1.2f + .12f * i) % 1f
            val x = 193f + u * 118f
            val y = 198f - u * (93f + i * 8f)
            ink.strokeWidth = .95f + i * .21f
            color(0xFFF9C3, window(u) * a * (.72f - i * .17f))
            c.drawLine(x, y, x - 21f, y + 17f, ink)
        }
        glint(c, 245f, 51f, 7f, a * window(t))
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
