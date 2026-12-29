package app.dayisle.android

import androidx.core.graphics.withClip
import androidx.core.graphics.withScale
import androidx.core.graphics.withTranslation

import android.content.Context
import android.graphics.*
import android.text.Layout
import android.text.StaticLayout
import android.text.TextPaint
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.toArgb
import androidx.core.graphics.ColorUtils
import java.time.LocalDate
import kotlin.math.*

/** A portrait moving postcard. Preview and encoder call the same time-based
 * renderer. No screenshots, database, notes or reference birth year enter the film. */
internal class MotionCard private constructor(
    context: Context, private val count: Count, today: LocalDate, private val picture: Bitmap,
    private val painter: ScenePainter?
) {
    companion object {
        const val DURATION_MS = 5000
        const val WIDTH = 1080
        const val HEIGHT = 1440
        suspend fun create(context: Context, count: Count, today: LocalDate): MotionCard {
            val app = context.applicationContext
            val picture = checkNotNull(app.artworkCache.load(count.day))
            val painter = if (count.day.photo == null) ScenePainter.create(app, count.day.cover, picture) else null
            return MotionCard(app, count, today, picture, painter)
        }
    }

    private val d = count.day
    private val photo = d.photo != null
    private val face = context.resources.getFont(R.font.outfit_semibold)
    private val medium = Typeface.create("sans-serif-medium", Typeface.NORMAL)
    private val bold = Typeface.create("sans-serif", Typeface.BOLD)
    private val artInk = d.coverInkArgb()
    private val navy = 0xFF162B43.toInt()
    private val muted = 0xFF586C82.toInt()
    private val pigment = if (photo) 0xFF4D7196.toInt() else d.cover.reflection.toArgb()
    private val stampInk = ColorUtils.blendARGB(pigment, if (!photo && d.cover.ink.luminance() < .5f) artInk else navy, .57f)
    private val paper = ColorUtils.blendARGB(Color.WHITE, pigment, .056f)
    private val icon = BitmapFactory.decodeResource(context.resources, d.sticker.art)
    private val logo = BitmapFactory.decodeResource(context.resources, Sticker.GULL.art)
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG or Paint.SUBPIXEL_TEXT_FLAG)
    private val frame = if (photo) d.frame else PhotoFrame()
    private val shade = LinearGradient(0f, 0f, 1030f, 0f,
        if (d.frame.light) intArrayOf(0xD8F7FAFF.toInt(), 0x8AF7FAFF.toInt(), 0x1CF7FAFF)
        else intArrayOf(0xCE061127.toInt(), 0x66061127, 0x20061127), null, Shader.TileMode.CLAMP)
    private val titleInk = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply {
        typeface = bold
        color = navy
    }
    private val title: StaticLayout
    private val label = when {
        count.isToday -> "就是"
        count.ordinal -> "第"
        count.delta < 0 && d.kind == Kind.ANNIVERSARY -> "已有"
        else -> count.prefix
    }
    private val amount = if (count.isToday) "今天" else count.number.toString()
    private val glyphs = List(amount.length) { amount.substring(it, it + 1) }
    private val widths: FloatArray
    private val size: Float
    private val dateLine = count.target.longDate() + "   " + count.target.weekday()
    private val lunar = "农历" + LunarDates.of(count.target).text
    private val printed = "记录于  " + today.dotted()
    private val stampDate = count.target.dotted().substringAfter('.')
    private val stampYear = count.target.year.toString()
    private val box = RectF()
    private val waves = Path().apply {
        moveTo(-346f, 0f)
        repeat(4) { i ->
            val x = -346f + 72f * i
            cubicTo(x + 23f, -17f, x + 47f, 17f, x + 72f, 0f)
        }
    }

    init {
        fun layout(sp: Float): StaticLayout {
            titleInk.textSize = sp
            return StaticLayout.Builder.obtain(d.title, 0, d.title.length, titleInk, 926)
                .setAlignment(Layout.Alignment.ALIGN_NORMAL).setIncludePad(false)
                .apply {
                    if (android.os.Build.VERSION.SDK_INT >= 29) {
                        setBreakStrategy(android.graphics.text.LineBreaker.BREAK_STRATEGY_BALANCED)
                    }
                }.build()
        }
        var sp = 73f
        var block = layout(sp)
        while ((block.lineCount > 2 || block.height > 150) && sp > 28f) {
            sp -= 3f
            block = layout(sp)
        }
        title = block
        paint.typeface = if (count.isToday) bold else face
        paint.textSize = 200f
        val available = when {
            photo -> 650f
            d.cover == Cover.VINYL -> 387f
            d.cover.hasCaptionBounds -> min(466f, d.cover.captionRight * WIDTH / COVER_WIDTH - 152f)
            else -> 466f
        }
        size = min(if (count.isToday) 148f else 236f, available * 200f / paint.measureText(amount))
        paint.textSize = size
        widths = FloatArray(glyphs.size) { paint.measureText(glyphs[it]) }
    }

    // Smooth rest at both ends. A shared movie must also make a complete
    // postcard if a messaging client uses the first frame for its thumbnail.
    private fun pulse(time: Float, start: Float, length: Float): Float {
        val u = ((time - start) / length).coerceIn(0f, 1f)
        return 16f * u * u * (1f - u) * (1f - u)
    }

    private fun text(canvas: Canvas, text: String, x: Float, y: Float, sp: Float, rgb: Int,
                     font: Typeface, opacity: Float = 1f, align: Paint.Align = Paint.Align.LEFT) {
        paint.typeface = font
        paint.textSize = sp
        paint.color = rgb
        paint.alpha = (opacity * 255).roundToInt().coerceIn(0, 255)
        paint.textAlign = align
        canvas.drawText(text, x, y, paint)
    }

    private fun stamp(c: Canvas, seconds: Float) {
        val lift = pulse(seconds, .73f, .84f)
        val press = pulse(seconds, 1.42f, .38f)
        val p = 1f - .11f * lift
        c.withTranslation(884f, 798f - 7f * lift) {
            c.rotate(-11.5f + 6.5f * lift)
            val k = 1f + .084f * lift - .024f * press
            c.scale(k, k)
            paint.color = paper
            paint.alpha = (255 * p).toInt()
            c.drawCircle(0f, 0f, 102f, paint)
            paint.style = Paint.Style.STROKE
            paint.color = stampInk
            paint.alpha = (219 * p).toInt()
            paint.strokeWidth = 4f
            c.drawCircle(0f, 0f, 100f, paint)
            paint.strokeWidth = 2.3f
            c.drawCircle(0f, 0f, 89f, paint)
            c.drawLine(-51f, -32f, 51f, -32f, paint)
            c.drawLine(-51f, 34f, 51f, 34f, paint)
            paint.style = Paint.Style.FILL
            paint.letterSpacing = .12f
            text(c, "DAYISLE", 0f, -44f, 21f, stampInk, face, p * .93f, Paint.Align.CENTER)
            text(c, stampYear, 0f, 65f, 26f, stampInk, face, p * .93f, Paint.Align.CENTER)
            paint.letterSpacing = 0f
            text(c, stampDate, 0f, 18f, 51f, stampInk, face, p, Paint.Align.CENTER)
        }
        c.withTranslation(884f, 800f) {
            c.clipRect(-346f, -75f, -106f, 75f)
            paint.color = stampInk
            paint.alpha = 132
            paint.style = Paint.Style.STROKE
            paint.strokeWidth = 3.4f
            c.translate(0f, -24f)
            repeat(3) { i ->
                val wave = pulse(seconds, 1.37f + i * .06f, .8f)
                paint.alpha = 132 + (wave * 77f).toInt()
                c.withTranslation(-wave * 12f, 0f) {
                    c.drawPath(waves, paint)
                }
                c.translate(0f, 24f)
            }
            paint.style = Paint.Style.FILL
        }
    }

    /** Phase is elapsed time / 5 seconds. Drawing is independent of preview frame rate. */
    fun draw(c: Canvas, width: Float, height: Float, phase: Float) {
        val t = phase.coerceIn(0f, 1f)
        val seconds = t * (DURATION_MS / 1000f)
        c.withScale(width / WIDTH, height / HEIGHT) {
            c.clipRect(0, 0, WIDTH, HEIGHT)
            paint.color = paper
            c.drawRect(0f, 720f, WIDTH.toFloat(), HEIGHT.toFloat(), paint)
            c.withClip(0f, 0f, WIDTH.toFloat(), 720f) {
                c.drawFramedPhoto(picture, frame, WIDTH.toFloat(), 720f, paint)
                if (photo) {
                    paint.shader = shade
                    c.drawRect(0f, 0f, WIDTH.toFloat(), 720f, paint)
                    paint.shader = null
                } else {
                    painter?.draw(c, WIDTH.toFloat(), 720f, t, count.isToday)
                }
                text(c, label, 74f, 179f, 53f, artInk, bold)
                var x = 67f
                val baseline = if (count.isToday) 366f else 394f
                for (i in glyphs.indices) {
                    val emphasis = pulse(seconds, .12f + .09f * i, .79f)
                    text(c, glyphs[i], x, baseline - emphasis * 16f, size, artInk, if (count.isToday) bold else face)
                    x += widths[i] - if (count.isToday) 1f else size * .027f
                }
                if (!count.isToday) {
                    val unit = pulse(seconds, .12f + .09f * glyphs.size, .79f)
                    text(c, "天", x + 21f, baseline - 5f - unit * 6f, 62f, artInk, medium)
                }
            }

            val sticker = pulse(seconds, 2.35f, 1.05f)
            paint.color = paper
            c.drawCircle(161f, 722f, 86f, paint)
            c.withTranslation(161f, 718f - 8f * sticker) {
                c.rotate(-6.5f * sticker + 3f * pulse(seconds, 3.08f, .63f))
                val k = 62f + sticker * 2.4f
                box.set(-k, -k, k, k)
                c.drawBitmap(icon, null, box, paint)
            }
            stamp(c, seconds)

            val base = 905f
            c.withTranslation(76f, base) {
                title.draw(c)
            }
            val dateY = max(1083f, base + title.height + 71f)
            text(c, dateLine, 78f, dateY, 45f, navy, medium)
            text(c, lunar, 78f, dateY + 68f, 37f, muted, medium)
            paint.color = ColorUtils.blendARGB(paper, stampInk, .28f)
            paint.strokeWidth = 3f
            repeat(43) { i -> c.drawLine(76f + 21.7f * i, 1225f, 87f + 21.7f * i, 1225f, paint) }

            box.set(72f, 1285f, 168f, 1381f)
            c.drawBitmap(logo, null, box, paint)
            text(c, "日屿", 191f, 1350f, 49f, navy, bold)
            text(c, printed, 1004f, 1344f, 35f, muted, medium, align = Paint.Align.RIGHT)
        }
    }
}
