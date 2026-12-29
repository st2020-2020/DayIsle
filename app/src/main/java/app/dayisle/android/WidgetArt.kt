package app.dayisle.android

import android.content.ComponentName
import android.content.Context
import android.content.res.Configuration
import android.graphics.*
import android.text.TextPaint
import android.text.TextUtils
import androidx.core.graphics.createBitmap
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
        if (!showsCover || cover == null) return listOf(count)
        return listOf(count.copy(day = count.day.copy(cover = cover, photo = null)))
    }
}

object WidgetArt {
    // The mini sticker and live replay control share a 24 dp disc at the
    // standard size. Its lower edge sits just above the 150.4 dp painting.
    internal const val MINI_ICON = 24f
    internal const val MINI_ICON_TOP = 9f
    internal const val MINI_ICON_END = 14f

    fun draw(ctx: Context, spec: WidgetSpec, items: List<Count>, widthDp: Int = spec.style.width,
             heightDp: Int = spec.style.height, preview: Boolean = false, compact: Boolean = false,
             separateCaption: Boolean = false): Bitmap {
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
            return Banner.render(ctx, items.first(), width, height, radius, includeCaption = !separateCaption)
        }
        if (items.isNotEmpty() && spec.style == WidgetStyle.MINI && spec.scenic) {
            return miniScenic(ctx, items.first(), width, height, radius, separateCaption)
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

    // The square keeps the entire subject, including wingtips and tall stems.
    // Use exactly the same FIT_END insets for the still, animation and preview.
    internal fun miniBounds(w: Float, h: Float): RectF {
        // Some launchers make the 2 × 2 slot wider than tall. Keep the
        // replay disc and date in the soft upper and lower margins.
        val width = min(w, h) * .94f
        val top = (h - width / 1.5f) * .5f
        return RectF(w - width, top, w, h - top)
    }

    // Map the same motion-safe edge as the wide card into the inset painting.
    // The caption and the unit share this limit in the preview and on the launcher.
    internal fun miniNumberRight(cover: Cover, width: Float, art: RectF): Float {
        val limit = width * .61f
        if (!cover.hasCaptionBounds) return limit
        return min(limit, art.left + art.width() * cover.captionRight / COVER_WIDTH)
    }

    // The lower edge of a long streamer can cross the unit on a square
    // even when it clears the landscape digits. Hold the paper to within
    // 2% of the last glyph, then soften it into the original artwork.
    internal fun miniWashStart(cover: Cover, right: Float, art: RectF): Float {
        if (!cover.hasCaptionBounds) return .43f
        val edge = cover.captionRight / COVER_WIDTH
        val textEnd = (right - art.left) / art.width()
        return maxOf(min(.43f, edge - .105f), textEnd - .02f)
    }

    internal fun miniPaper(ctx: Context, cover: Cover): Int {
        val tile = BitmapFactory.decodeResource(ctx.resources, cover.thumb,
            BitmapFactory.Options().apply { inSampleSize = 4 })
        val paper = tile.getPixel(tile.width / 5, tile.height / 3)
        tile.recycle()
        return paper
    }

    internal fun miniCaption(ctx: Context, count: Count, width: Int, height: Int,
                             paper: Int = miniPaper(ctx, count.day.cover),
                             corner: Float = 44f * width / 160f): Bitmap {
        val out = createBitmap(width, height)
        miniInk(ctx, count, Canvas(out), paper, badge = false, corner = corner)
        return out
    }

    private fun miniScenic(ctx: Context, c: Count, width: Int, height: Int, radius: Float,
                           separateCaption: Boolean): Bitmap {
        val out = createBitmap(width, height)
        val w = width.toFloat()
        val h = height.toFloat()
        val canvas = Canvas(out)
        canvas.clipPath(Path().apply { addRoundRect(0f, 0f, w, h, radius, radius, Path.Direction.CW) })
        val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val day = c.day
        if (day.photo == null) {
            val paper = miniPaper(ctx, day.cover)
            canvas.drawColor(paper)
            val options = if (width <= 768) BitmapFactory.Options().apply { inSampleSize = 2 } else null
            val art = BitmapFactory.decodeResource(ctx.resources, day.cover.art, options)
            canvas.drawBitmap(art, null, miniBounds(w, h), paint)
            art.recycle()
            if (!separateCaption) miniInk(ctx, c, canvas, paper, badge = true)
        } else {
            val file = ctx.photoFile(day.photo)
            val photo = if (file.isFile) BitmapFactory.decodeFile(file.path) else null
            val art = photo ?: BitmapFactory.decodeResource(ctx.resources, day.cover.art)
            canvas.drawFramedPhoto(art, if (photo != null) day.frame else PhotoFrame(), w, h, paint)
            art.recycle()
            val scrim = if (day.frame.light) intArrayOf(0xD8F7FAFF.toInt(), 0xA0F7FAFF.toInt(), 0x38F7FAFF)
                else intArrayOf(0xC9061224.toInt(), 0x7A061224, 0x26061224)
            paint.shader = LinearGradient(0f, 0f, 0f, h, scrim, null, Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, w, h, paint)
            miniInk(ctx, c, canvas, null, badge = true)
        }
        return out
    }

    private fun miniInk(ctx: Context, c: Count, canvas: Canvas, paper: Int?, badge: Boolean,
                        corner: Float = 0f) {
        val w = canvas.width.toFloat()
        val h = canvas.height.toFloat()
        val k = min(w / 160f, h / 148f)
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val day = c.day
        val pad = 14f * k
        val atlas = paper != null
        val bounded = atlas && day.cover.hasCaptionBounds
        var right = w - pad
        if (paper != null) {
            val clear = paper and 0x00FFFFFF
            val art = miniBounds(w, h)
            right = miniNumberRight(day.cover, w, art)
            paint.shader = LinearGradient(0f, art.top, 0f, art.bottom,
                intArrayOf(paper, clear, clear, paper), floatArrayOf(0f, .14f, .86f, 1f), Shader.TileMode.CLAMP)
            canvas.drawRect(0f, art.top - 1f, w, art.bottom + 1f, paint)
            // Finish the paper wash earlier on a tight composition so that
            // a hand, a fin or an instrument does not disappear beneath it.
            val edge = day.cover.captionRight / COVER_WIDTH
            val start = miniWashStart(day.cover, right, art)
            val stop = if (bounded) min(.74f, edge + .14f) else .74f
            paint.shader = LinearGradient(art.left, 0f, w, 0f,
                intArrayOf(paper, paper, clear), floatArrayOf(0f, start, stop), Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, w, h, paint)
            paint.shader = null
        }
        val ink = day.coverInkArgb()
        if (badge) {
            val icon = BitmapFactory.decodeResource(ctx.resources, day.sticker.art)
            val ir = (if (atlas) MINI_ICON / 2 else 11.5f) * k
            val bx = if (atlas) w - MINI_ICON_END * k - ir else w - pad - 14f * k
            val by = if (atlas) MINI_ICON_TOP * k + ir else pad + 14f * k
            if (!atlas) {
                paint.color = if (Color.luminance(ink) > .5f) 0x70091829 else 0xC8FFFFFF.toInt()
                canvas.drawCircle(bx, by, 14f * k, paint)
                paint.alpha = 255
            }
            canvas.drawBitmap(icon, null, RectF(bx - ir, by - ir, bx + ir, by + ir), paint)
            icon.recycle()
        }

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
        drawText(day.title, pad, pad + 14f * k, 14f * k, bold, ink, w - pad - maxOf(46f * k, corner))
        val middle = h * .55f
        val room = right - pad
        if (c.isToday) {
            drawText("就是今天", pad, middle, min(26f * k, room / 4.1f), bold, ink, room)
        } else {
            val num = c.number.toString()
            val preferred = (when (num.length) { 5 -> 28; 4 -> 34; 3 -> 41; else -> 49 }) * k
            paint.typeface = numbers
            paint.textSize = preferred
            val gap = (if (bounded) 2f else 4f) * k
            val unit = (if (bounded) 12f else 13f) * k
            val sz = min(preferred, preferred * (room - unit - gap - k) / paint.measureText(num))
            val adv = drawText(num, pad, middle, sz, numbers, ink, w - pad * 2 - 22f * k)
            drawText("天", pad + adv + gap, middle + sz * .20f, unit, bold, ink, 22f * k)
            drawText(c.prefix, pad, middle - sz * .46f - 6f * k, 11f * k, face, ink, w - pad * 2)
        }
        paint.alpha = 224
        drawText(c.dateLine, pad, h - pad - 7f * k, 11.2f * k, face, ink, w - pad * 2)
        paint.alpha = 255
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
