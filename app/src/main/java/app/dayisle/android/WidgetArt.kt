package app.dayisle.android

import android.content.ComponentName
import android.content.Context
import android.content.res.Configuration
import android.graphics.*
import android.text.TextPaint
import android.text.TextUtils
import androidx.core.graphics.createBitmap
import java.io.File
import java.time.LocalDate
import kotlin.math.min
import kotlin.math.roundToInt

enum class WidgetStyle(val title: String, val grid: String, val width: Int, val height: Int) {
    SCENE("风景", "4 × 2", 344, 220),
    MINI("方卡", "2 × 2", 160, 166),
    STRIP("横条", "4 × 1", 344, 76),
    AGENDA("清单", "4 × 2", 344, 166);

    fun component(context: Context) = ComponentName(context, when (this) {
        SCENE -> DayWidget::class.java
        MINI -> MiniWidget::class.java
        STRIP -> StripWidget::class.java
        AGENDA -> AgendaWidget::class.java
    })
}

enum class WidgetTone(val label: String, val paper: Int, val ink: Int, val accent: Int, val muted: Int) {
    MILK("云白", 0xFFFEFEFF.toInt(), 0xFF14273C.toInt(), 0xFF236BE0.toInt(), 0xFF536982.toInt()),
    SKY("海盐", 0xFFDBEEFF.toInt(), 0xFF0D335E.toInt(), 0xFF1154B1.toInt(), 0xFF385D81.toInt()),
    NIGHT("深海", 0xFF142334.toInt(), 0xFFF2F8FF.toInt(), 0xFF8DC4FF.toInt(), 0xFFB5C6DB.toInt()),
    AUTO("跟随系统", 0xFFFEFEFF.toInt(), 0xFF14273C.toInt(), 0xFF236BE0.toInt(), 0xFF536982.toInt());

    fun resolved(ctx: Context): WidgetTone = if (this != AUTO) this else {
        val night = ctx.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK == Configuration.UI_MODE_NIGHT_YES
        if (night) NIGHT else MILK
    }
}

enum class AgendaScope(val label: String) {
    ALL("全部即将到来"),
    PERSONAL("仅个人日子"),
    COUNTDOWN("倒数日"),
    ANNIVERSARY("纪念日"),
    BIRTHDAY("生日");

    companion object {
        fun read(value: String?) = entries.find { it.name == value } ?: ALL
    }
}

data class WidgetSpec(
    val style: WidgetStyle,
    val tone: WidgetTone = WidgetTone.MILK,
    val dayId: String? = null,
    val cover: Cover? = null,
    val motion: WidgetMotion = WidgetMotion.HOME,
    val scenic: Boolean = false,
    val agendaScope: AgendaScope = AgendaScope.ALL,
) {
    fun counts(library: Library, today: LocalDate, limit: Int = 3): List<Count> {
        if (style == WidgetStyle.AGENDA) {
            val source = when (agendaScope) {
                AgendaScope.ALL -> library.visible
                AgendaScope.PERSONAL -> library.visible.filterNot { it.preset }
                AgendaScope.COUNTDOWN -> library.visible.filter { it.kind == Kind.COUNTDOWN }
                AgendaScope.ANNIVERSARY -> library.visible.filter { it.kind == Kind.ANNIVERSARY }
                AgendaScope.BIRTHDAY -> library.visible.filter { it.kind == Kind.BIRTHDAY }
            }
            return source.mapNotNull { day ->
                day.next(today)?.let { day.count(today, it) }
            }.sortedWith(compareBy<Count> { it.target }.thenBy { it.day.preset }).take(limit)
        }
        val count = (if (dayId == null) library.front(today) else library.visible.find { it.id == dayId }?.count(today))
            ?: return emptyList()
        val allowCover = style == WidgetStyle.SCENE || (style == WidgetStyle.MINI && scenic)
        if (!allowCover || cover == null) return listOf(count)
        return listOf(count.copy(day = count.day.copy(cover = cover, photo = null)))
    }
}

object WidgetArt {
    fun draw(ctx: Context, spec: WidgetSpec, items: List<Count>, widthDp: Int = spec.style.width,
             heightDp: Int = spec.style.height, preview: Boolean = false, compact: Boolean = false): Bitmap {
        val maxEdge = when {
            compact -> 640f
            preview -> 1280f
            else -> 1440f
        }
        val scale = min(ctx.resources.displayMetrics.density, maxEdge / maxOf(widthDp, heightDp))
        val width = (widthDp * scale).roundToInt()
        val height = (heightDp * scale).roundToInt()
        val radius = 22f * scale
        if (items.isNotEmpty() && spec.style == WidgetStyle.SCENE) {
            return Banner.render(ctx, items.first(), width, height, radius)
        }
        if (items.isNotEmpty() && spec.style == WidgetStyle.MINI && spec.scenic) {
            return miniScenic(ctx, items.first(), width, height, radius)
        }
        return Paper(ctx, spec.tone.resolved(ctx), width, height, radius).apply {
            when {
                items.isEmpty() -> empty(when {
                    spec.style == WidgetStyle.AGENDA -> "暂无即将到来的日子"
                    spec.dayId != null -> "重新选择日子"
                    else -> "打开日屿"
                })
                spec.style == WidgetStyle.MINI -> mini(items.first())
                spec.style == WidgetStyle.STRIP -> strip(items.first())
                else -> agenda(items)
            }
        }.bitmap
    }

    // A square centre crop would take the right wing off a bird or cut
    // through the candles. Extend the sampled paper above and below the art.
    private fun drawMiniAtlas(canvas: Canvas, art: Bitmap, w: Float, h: Float, paint: Paint) {
        val paper = art.getPixel(art.width / 5, art.height / 3)
        val clear = paper and 0x00FFFFFF
        val width = min(w * .92f, h * 1.24f)
        val height = width * art.height / art.width
        val left = w - width
        val top = (h - height) / 2
        canvas.drawColor(paper)
        canvas.drawBitmap(art, null, RectF(left, top, w, top + height), paint)
        paint.shader = LinearGradient(0f, top, 0f, top + height,
            intArrayOf(paper, clear, clear, paper), floatArrayOf(0f, .16f, .84f, 1f), Shader.TileMode.CLAMP)
        canvas.drawRect(0f, 0f, w, h, paint)
        paint.shader = LinearGradient(left, 0f, w, 0f,
            intArrayOf(paper, paper, clear), floatArrayOf(0f, .46f, .74f), Shader.TileMode.CLAMP)
        canvas.drawRect(0f, 0f, w, h, paint)
        paint.shader = null
    }

    private fun miniScenic(ctx: Context, c: Count, width: Int, height: Int, radius: Float): Bitmap {
        val out = createBitmap(width, height)
        val w = width.toFloat()
        val h = height.toFloat()
        val k = min(w / 160f, h / 148f)
        val canvas = Canvas(out)
        canvas.clipPath(Path().apply { addRoundRect(0f, 0f, w, h, radius, radius, Path.Direction.CW) })
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val day = c.day
        val photoFile = day.photo?.let { ctx.photoFile(it) }?.takeIf(File::isFile)
        val atlas = day.photo == null && day.cover.scene != null
        val art = if (photoFile != null) BitmapFactory.decodeFile(photoFile.path)
            else BitmapFactory.decodeResource(ctx.resources, day.cover.art,
                if (atlas && width <= 768) BitmapFactory.Options().apply { inSampleSize = 2 } else null)
        if (art != null) {
            if (atlas) drawMiniAtlas(canvas, art, w, h, paint)
            else canvas.drawFramedPhoto(art, if (photoFile != null) day.frame else PhotoFrame(), w, h, paint)
            art.recycle()
        } else {
            canvas.drawColor(0xFF293B56.toInt())
        }
        val ink = day.coverInkArgb()
        val lightInk = Color.luminance(ink) > .5f
        val scrim = if (atlas) null else if (photoFile != null) {
            if (day.frame.light) intArrayOf(0xD8F7FAFF.toInt(), 0xA0F7FAFF.toInt(), 0x38F7FAFF)
            else intArrayOf(0xC9061224.toInt(), 0x7A061224, 0x26061224)
        } else {
            if (lightInk) intArrayOf(0x99061224.toInt(), 0x45061224, 0x10061224)
            else intArrayOf(0xB8FFFFFF.toInt(), 0x55FFFFFF, 0x10FFFFFF)
        }
        if (scrim != null) {
            paint.shader = LinearGradient(0f, 0f, 0f, h, scrim, null, Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, w, h, paint)
            paint.shader = null
        }
        val pad = 14f * k
        val icon = BitmapFactory.decodeResource(ctx.resources, day.sticker.art)
        paint.color = if (lightInk) 0x70091829 else 0xC8FFFFFF.toInt()
        val badgeR = 14f * k
        val bx = w - pad - badgeR
        val by = pad + badgeR
        canvas.drawCircle(bx, by, badgeR, paint)
        val ir = 10.5f * k
        canvas.drawBitmap(icon, null, RectF(bx - ir, by - ir, bx + ir, by + ir), paint)
        icon.recycle()

        val face = Typeface.create("sans-serif", Typeface.NORMAL)
        val bold = Typeface.create("sans-serif", Typeface.BOLD)
        val numbers = ctx.resources.getFont(R.font.outfit_semibold)
        fun drawText(value: String, x: Float, y: Float, size: Float, type: Typeface, color: Int, max: Float): Float {
            paint.textSize = size
            paint.typeface = type
            paint.color = color
            paint.textAlign = Paint.Align.LEFT
            val shown = TextUtils.ellipsize(value, paint, max.coerceAtLeast(1f), TextUtils.TruncateAt.END).toString()
            val baseline = y - (paint.ascent() + paint.descent()) * .5f
            canvas.drawText(shown, x, baseline, paint)
            return paint.measureText(shown)
        }
        drawText(day.title, pad, pad + 14f * k, 14f * k, bold, ink, w - pad * 2 - 32f * k)
        val middle = h * .55f
        val room = if (atlas) w * .61f - pad else w - pad * 2
        if (c.isToday) {
            drawText("就是今天", pad, middle, min(26f * k, room / 4.1f), bold, ink, room)
        } else {
            val num = c.number.toString()
            val preferred = (when (num.length) { 5 -> 28; 4 -> 34; 3 -> 41; else -> 49 }) * k
            paint.typeface = numbers
            paint.textSize = preferred
            val sz = min(preferred, preferred * (room - 18f * k) / paint.measureText(num))
            val adv = drawText(num, pad, middle, sz, numbers, ink, w - pad * 2 - 22f * k)
            drawText("天", pad + adv + 4f * k, middle + sz * .20f, 13f * k, bold, ink, 22f * k)
            drawText(c.prefix, pad, middle - sz * .46f - 6f * k, 11f * k, face, ink, w - pad * 2)
        }
        paint.alpha = 224
        drawText(c.dateLine, pad, h - pad - 7f * k, 11.2f * k, face, ink, w - pad * 2)
        paint.alpha = 255
        return out
    }

    private class Paper(val ctx: Context, val tone: WidgetTone, width: Int, height: Int, radius: Float) {
        val bitmap = createBitmap(width, height)
        val w = width.toFloat()
        val h = height.toFloat()
        val canvas = Canvas(bitmap)
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val face: Typeface = Typeface.create("sans-serif", Typeface.NORMAL)
        val bold: Typeface = Typeface.create("sans-serif", Typeface.BOLD)
        val numbers: Typeface = ctx.resources.getFont(R.font.outfit_semibold)
        init {
            paint.color = tone.paper
            canvas.drawRoundRect(0f, 0f, w, h, radius, radius, paint)
        }

        private fun picture(s: Sticker, cx: Float, cy: Float, size: Float) {
            val art = BitmapFactory.decodeResource(ctx.resources, s.art)
            val r = size / 2
            canvas.drawBitmap(art, null, RectF(cx-r, cy-r, cx+r, cy+r), paint)
            art.recycle()
        }

        private fun text(value: String, x: Float, y: Float, size: Float, color: Int, type: Typeface = face,
                         max: Float = w, align: Paint.Align = Paint.Align.LEFT): Float {
            paint.textSize = size
            paint.typeface = type
            paint.color = color
            paint.textAlign = align
            val shown = TextUtils.ellipsize(value, paint, max.coerceAtLeast(1f), TextUtils.TruncateAt.END).toString()
            val baseline = y - (paint.ascent() + paint.descent()) * .5f
            canvas.drawText(shown, x, baseline, paint)
            return paint.measureText(shown)
        }

        fun empty(msg: String) {
            val k = min(w / 170f, h / 110f)
            picture(Sticker.GULL, w * .5f, h * .5f - 14f * k, 43f * k)
            text(msg, w * .5f, h * .5f + 23f * k, 14f * k, tone.ink, bold, w * .88f, Paint.Align.CENTER)
        }

        fun mini(c: Count) {
            val k = min(w / 160f, h / 148f)
            val cx = w * .5f
            val pad = 15f * k
            val number = c.number.toString()
            val label = if (c.isToday) "" else c.prefix
            val tint = if (c.delta < 0 && tone != WidgetTone.NIGHT) 0xFFC2512B.toInt() else tone.accent
            val tall = h > w * 1.37f
            if (tall) {
                picture(c.day.sticker, cx, h * .21f, 61f * k)
                text(c.day.title, cx, h * .39f, 17f * k, tone.ink, bold, w - 2 * pad, Paint.Align.CENTER)
            } else {
                val top = h * .25f - 12f * k
                picture(c.day.sticker, w - pad - 15f * k, top, 34f * k)
                text(c.day.title, pad, top, 15f * k, tone.ink, bold, w - 2 * pad - 37f * k)
            }
            val middle = h * if (tall) .59f else .53f
            if (c.isToday) text("就是今天", cx, middle, 24f * k, tint, bold, w, Paint.Align.CENTER)
            else {
                val sz = (when (number.length) { 5 -> 28; 4 -> 34; 3 -> 41; else -> 50 }) * k
                paint.typeface = numbers
                paint.textSize = sz
                val numWidth = paint.measureText(number)
                val prefixWidth = label.length * 11 * k
                val start = cx - (prefixWidth + numWidth + 21f * k) / 2f
                val y = middle + sz * .20f
                text(label, start, y, 11f * k, tone.muted)
                text(number, start + prefixWidth + 4 * k, middle, sz, tint, numbers)
                text("天", start + prefixWidth + numWidth + 8 * k, y, 13f * k, tint, bold)
            }
            text(c.dateLine, cx, h * .76f + 8f * k, 12.2f * k, tone.muted, face, w - 2 * pad, Paint.Align.CENTER)
        }

        private fun quantity(c: Count, right: Float, center: Float, k: Float, size: Float): Float {
            if (c.isToday) return text("今天", right, center, 18f*k, tone.accent, bold, w, Paint.Align.RIGHT)
            val num = c.number.toString()
            val color = if (c.delta < 0 && tone != WidgetTone.NIGHT) 0xFFC2512B.toInt() else tone.accent
            val y = center + size * k * .16f
            var x = right
            x -= text("天", x, y, 12f*k, color, bold, w, Paint.Align.RIGHT) + 4f*k
            x -= text(num, x, center, size*k, color, numbers, w, Paint.Align.RIGHT) + 4f*k
            x -= text(c.prefix, x, y, 11.5f*k, tone.muted, face, w, Paint.Align.RIGHT)
            return right - x
        }

        fun strip(c: Count) {
            val k = min(w / 316f, h / 75f)
            val today = c.target.minusDays(c.delta.toLong())
            val progress = c.progress(today)
            val center = h * (if (progress != null) .46f else .5f)
            val space = quantity(c, w - 17*k, center, k, if (c.number > 999) 26f else 32f)
            picture(c.day.sticker, 37*k, center, 43*k)
            val max = w - 96*k - space
            text(c.day.title, 70*k, center - 10*k, 16*k, tone.ink, bold, max)
            text(c.dateLine, 70*k, center + 12*k, 12*k, tone.muted, face, max)
            if (progress != null) {
                val trackY = h - 9f * k
                val trackH = 3.5f * k
                val left = 18f * k
                val right = w - 18f * k
                paint.color = tone.muted
                paint.alpha = 46
                canvas.drawRoundRect(left, trackY, right, trackY + trackH, trackH / 2f, trackH / 2f, paint)
                paint.color = tone.accent
                paint.alpha = 255
                val fillW = (right - left) * progress.fraction
                if (fillW > 0f) canvas.drawRoundRect(left, trackY, left + fillW, trackY + trackH, trackH / 2f, trackH / 2f, paint)
            }
        }

        fun agenda(items: List<Count>) {
            val k = min(w / 320f, h / 156f) * if (items.size > 3) (3f / items.size).coerceIn(.72f, 1f) else 1f
            val row = h / items.size
            items.forEachIndexed { i, c ->
                val y = row * (i + .5f)
                if (i > 0) {
                    paint.color = tone.muted
                    paint.alpha = 38
                    paint.strokeWidth = maxOf(1f, k)
                    canvas.drawLine(56*k, row * i, w - 16*k, row*i, paint)
                    paint.alpha = 255
                }
                picture(c.day.sticker, 31*k, y, 31*k)
                val space = quantity(c, w - 16*k, y, k, 25f)
                val max = w - 80*k - space
                text(c.day.title, 56*k, y - 8*k, 14*k, tone.ink, bold, max)
                text(c.target.shortDate() + "  " + c.target.weekday(), 56*k, y + 10*k, 11*k, tone.muted, face, max)
            }
        }
    }
}
