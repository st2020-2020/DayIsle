package app.dayisle.android

import android.content.Context
import android.graphics.*
import android.text.TextPaint
import android.text.TextUtils
import android.view.View
import android.widget.RemoteViews
import androidx.compose.ui.graphics.toArgb
import androidx.core.graphics.createBitmap
import androidx.core.graphics.get
import java.io.File
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

fun Canvas.drawFramedPhoto(image: Bitmap, frame: PhotoFrame, w: Float, h: Float, paint: Paint) {
    val pos = frame.placement(image.width, image.height, w, h)
    drawBitmap(image, null, RectF(pos.left, pos.top, pos.left + pos.w, pos.top + pos.h), paint)
}

private fun String.titleUnits() = sumOf { if (it.code < 128) .57 else 1.0 }.toFloat()

val Count.heading: String get() {
    if (delta <= 0 || day.title.length > 8) return day.title
    // Omit the optional prefix before taking any characters from the name.
    val units = day.title.titleUnits() + 2f + suffix.titleUnits()
    return if (units * 14.55f <= coverTitleWidth * COVER_WIDTH) "距离" + day.title else day.title
}

val Count.suffix: String get() = when {
    isToday -> ""
    ordinal -> " · 第"
    delta > 0 -> "还有"
    day.kind == Kind.ANNIVERSARY -> " · 已有"
    else -> "已过"
}

// Shared design units for the cover in Compose and the launcher caption.
const val COVER_ASPECT = 1.565f
const val COVER_WIDTH = 350f
const val COVER_INSET = .068f
private fun Count.coverWidth(right: Int): Float = when {
    day.photo != null -> .71f
    day.cover == Cover.VINYL -> .44f
    day.cover.group == CoverGroup.ISLE -> .54f
    day.cover.hasCaptionBounds -> min(.49f, right / COVER_WIDTH - COVER_INSET)
    else -> .49f
}
val Count.coverTitleWidth: Float get() = coverWidth(day.cover.titleRight)
internal val Count.coverNumberWidth: Float get() = coverWidth(day.cover.captionRight)
val Count.coverTitleSize: Float get() {
    val length = (heading + suffix).titleUnits().coerceAtLeast(1f)
    return ((COVER_WIDTH * coverTitleWidth / length) - .55f).coerceIn(14f, 18f)
}
val Count.coverNumberSize: Float get() = numberSizeFor(number)
internal fun Count.numberSizeFor(value: Int): Float {
    if (value == 0) return min(43f, coverNumberWidth * COVER_WIDTH / 4f)
    val preferred = when {
        value >= 10000 -> 48f
        value >= 1000 -> 59f
        else -> 74f
    }
    if (day.photo != null || !day.cover.hasCaptionBounds || value < 100) return preferred
    // Keep a stable type size across digit rolls. The widest nonzero leading
    // glyph of Outfit is 0.605 em and the widest following glyph is 0.661 em.
    val rest = when {
        value >= 10000 -> 4
        value >= 1000 -> 3
        else -> 2
    }
    val room = day.cover.captionRight - 49f + 1.8f * rest
    return min(preferred, room / (.61f + .665f * rest))
}

/**
 * Hosts may lay a 4 × 2 widget out at a different ratio from the one in its options.
 * Keep art and caption independent until ImageView measures the actual desktop cell.
 */
internal object Banner {
    fun views(ctx: Context, count: Count, widthDp: Int, heightDp: Int, compact: Boolean,
              square: Boolean = false): RemoteViews {
        val metrics = ctx.resources.displayMetrics
        val screen = min(metrics.widthPixels, metrics.heightPixels)
        val width = if (compact) min(640, screen) else screen.coerceIn(480, 1600)
        val ratio = widthDp.toFloat() / heightDp
        val illustrated = count.day.photo == null
        val art = if (illustrated) null else backdrop(ctx, count.day, ratio, width, compact)
        return RemoteViews(ctx.packageName, if (illustrated) R.layout.widget_subject else R.layout.widget_scene).apply {
            if (illustrated) {
                // Set both states on every full update. A launcher may reuse the
                // previous view, and power changes only toggle the parent layers.
                val below = !square && count.day.cover.actionBelowDate
                val upper = if (below) View.GONE else View.VISIBLE
                val lower = if (below) View.VISIBLE else View.GONE
                setViewVisibility(R.id.sparkUpper, upper)
                setViewVisibility(R.id.subjectOpen, upper)
                setViewVisibility(R.id.subjectBelow, upper)
                setViewVisibility(R.id.sparkLower, lower)
                setViewVisibility(R.id.subjectAfter, lower)
                setViewVisibility(R.id.subjectAbove, lower)
            }
            if (illustrated && square) {
                val bounds = WidgetArt.miniBounds(widthDp * metrics.density, heightDp * metrics.density)
                val left = bounds.left.roundToInt()
                val bottom = bounds.top.roundToInt()
                // Identical insets and FIT_END on both layers. The replay
                // icon and 50dp touch target stay in the top corner.
                setViewPadding(R.id.widgetCover, left, 0, 0, bottom)
                setViewPadding(R.id.widgetReplay, left, 0, 0, bottom)
                // Scale only the ink, never the 50 dp hit area. Inset the
                // same 40 dp box for both states so saver mode cannot shift it.
                val k = min(widthDp / 160f, heightDp / 148f).coerceIn(2f / 3f, 1f)
                fun px(dp: Float) = (dp * metrics.density).roundToInt()
                val room = px(40f) - px(WidgetArt.MINI_ICON * k)
                val end = px(WidgetArt.MINI_ICON_END * k)
                val top = px(WidgetArt.MINI_ICON_TOP * k)
                setViewPadding(R.id.sparkUpper, room - end, top, end, room - top)
                setViewPadding(R.id.widgetBadge, room - end, top, end, room - top)
                val paper = WidgetArt.miniPaper(ctx, count.day.cover)
                setInt(R.id.widgetBleed, "setBackgroundColor", paper)
                setImageViewResource(R.id.widgetCover, count.day.cover.art)
                setImageViewResource(R.id.widgetBadge, count.day.sticker.art)
                val scale = min(metrics.density, (if (compact) 640f else 1280f) / max(widthDp, heightDp))
                setImageViewBitmap(R.id.widgetBanner, WidgetArt.miniCaption(ctx, count,
                    (widthDp * scale).roundToInt(), (heightDp * scale).roundToInt(), paper, 44f * k * scale))
                return@apply
            }
            if (illustrated) {
                if (count.day.cover == Cover.CRANE) setImageViewResource(R.id.widgetBleed, R.drawable.crane_sky)
                else setImageViewBitmap(R.id.widgetBleed, edgeColors(ctx, count.day.cover, compact))
            }
            // The original resource stays sharp on dense screens and costs no bitmap IPC.
            if (art == null) setImageViewResource(R.id.widgetCover, count.day.cover.art)
            else setImageViewBitmap(R.id.widgetCover, art)
            val ink = count.day.coverInkArgb()
            setImageViewBitmap(R.id.widgetBanner, caption(ctx, count, ink, width))
        }
    }

    // Blend the left and top border colors across the top-left diagonal so FIT_END
    // matches seamlessly whether the launcher measures the slot wider or taller than 3:2.
    internal fun blendEdgePixel(left: Int, top: Int, u: Float, v: Float): Int {
        val sum = u + v
        val s = if (sum > 0f) u / sum else .5f
        val t = ((s - .35f) / .30f).coerceIn(0f, 1f)
        val k = t * t * (3f - 2f * t)
        val lr = (left ushr 16) and 0xFF
        val lg = (left ushr 8) and 0xFF
        val lb = left and 0xFF
        val tr = (top ushr 16) and 0xFF
        val tg = (top ushr 8) and 0xFF
        val tb = top and 0xFF
        val r = (lr + ((tr - lr) * k).roundToInt()).coerceIn(0, 255)
        val g = (lg + ((tg - lg) * k).roundToInt()).coerceIn(0, 255)
        val b = (lb + ((tb - lb) * k).roundToInt()).coerceIn(0, 255)
        return (0xFF shl 24) or (r shl 16) or (g shl 8) or b
    }

    private fun edgeColors(ctx: Context, cover: Cover, compact: Boolean): Bitmap {
        val opts = if (compact) BitmapFactory.Options().apply { inSampleSize = 2 } else null
        val thumbnail = BitmapFactory.decodeResource(ctx.resources, cover.thumb, opts)
        val tw = thumbnail.width
        val th = thumbnail.height
        val w = if (compact) 48 else 64
        val h = th
        val left = IntArray(h) { y -> thumbnail[0, y] }
        val top = IntArray(w) { x -> thumbnail[x * (tw - 1) / (w - 1).coerceAtLeast(1), 0] }
        thumbnail.recycle()
        val pixels = IntArray(w * h)
        val maxU = (w - 1).coerceAtLeast(1).toFloat()
        val maxV = (h - 1).coerceAtLeast(1).toFloat()
        for (y in 0 until h) {
            val v = y / maxV
            val ly = left[y]
            val row = y * w
            for (x in 0 until w) {
                pixels[row + x] = blendEdgePixel(ly, top[x], x / maxU, v)
            }
        }
        return createBitmap(w, h).apply { setPixels(pixels, 0, w, 0, 0, w, h) }
    }

    fun render(ctx: Context, count: Count, width: Int, height: Int, radius: Float = 0f,
               includeCaption: Boolean = true): Bitmap {
        val day = count.day
        val rendered = if (day.photo == null) null else backdrop(ctx, day, width.toFloat() / height, max(width, height), false)
        val art = rendered ?: BitmapFactory.decodeResource(ctx.resources, day.cover.art)
        val ink = day.coverInkArgb()
        val out = createBitmap(width, height)
        val w = width.toFloat()
        val h = height.toFloat()
        val canvas = Canvas(out)
        canvas.clipPath(Path().apply { addRoundRect(0f, 0f, w, h, radius, radius, Path.Direction.CW) })
        val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        if (day.photo == null) {
            if (day.cover == Cover.CRANE) ctx.getDrawable(R.drawable.crane_sky)?.apply {
                setBounds(0, 0, width, height)
                draw(canvas)
            } else {
                val source = if (w / h >= art.width.toFloat() / art.height) Rect(0, 0, 1, art.height) else Rect(0, 0, art.width, 1)
                canvas.drawBitmap(art, source, RectF(0f, 0f, w, h), paint)
            }
            // ImageView.ScaleType.FIT_END, as in widget_subject.xml.
            val scale = min(w / art.width, h / art.height)
            canvas.drawBitmap(art, null, RectF(w - art.width * scale, h - art.height * scale, w, h), paint)
        } else canvas.drawFramedPhoto(art, PhotoFrame(), w, h, paint)
        art.recycle()
        if (includeCaption) drawCaption(ctx, canvas, count, ink, min(w, h * COVER_ASPECT))
        return out
    }

    fun caption(ctx: Context, count: Count, ink: Int, width: Int): Bitmap {
        val image = createBitmap(width, (width / COVER_ASPECT).roundToInt())
        drawCaption(ctx, Canvas(image), count, ink, width.toFloat())
        return image
    }

    private fun drawCaption(ctx: Context, canvas: Canvas, count: Count, ink: Int, width: Float) {
        val u = width / COVER_WIDTH
        val start = width * COVER_INSET
        val medium = Typeface.create("sans-serif-medium", Typeface.NORMAL)
        val bold = Typeface.create("sans-serif", Typeface.BOLD)
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply {
            color = ink
            typeface = bold
            textSize = count.coverTitleSize * u
            letterSpacing = .022f
        }
        // Preserve the time direction even when a long name has to be truncated.
        val suffix = count.suffix
        val available = width * count.coverTitleWidth - paint.measureText(suffix)
        val name = TextUtils.ellipsize(count.heading, paint, available, TextUtils.TruncateAt.END)
        canvas.drawText(name.toString() + suffix, start, 42.6f * u, paint)

        val baseline = 121.7f * u
        paint.letterSpacing = 0f
        paint.textSize = count.coverNumberSize * u
        if (count.isToday) {
            canvas.drawText("就是今天", start, 105f * u, paint)
        } else {
            paint.typeface = ctx.resources.getFont(R.font.outfit_semibold)
            paint.letterSpacing = -1.8f / count.coverNumberSize
            val number = count.number.toString()
            canvas.drawText(number, start - 2 * u, baseline, paint)
            val advance = paint.measureText(number)
            paint.letterSpacing = 0f
            paint.typeface = medium
            paint.textSize = 19f * u
            canvas.drawText("天", start + advance + 5 * u, baseline, paint)
        }
        paint.typeface = medium
        paint.textSize = 13.5f * u
        paint.letterSpacing = .049f
        paint.alpha = 224
        canvas.drawText(count.dateLine, start, 150.6f * u, paint)
    }

    /** Ordinary cards use the original illustration. Render a custom crop only when needed. */
    private fun backdrop(ctx: Context, day: Day, ratio: Float, edge: Int, compact: Boolean): Bitmap? {
        val photo = day.photo?.let { ctx.photoFile(it) }?.takeIf(File::isFile)
        if (photo == null && (ratio in 1f..1.78f || compact)) return null
        val aspect = ratio.coerceIn(.4f, 5f)
        val longEdge = min(edge, if (compact) 640 else 1440)
        val w = longEdge * min(1f, aspect)
        val h = longEdge / max(1f, aspect)
        val image = if (photo != null) BitmapFactory.decodeFile(photo.path) ?: return null
            else BitmapFactory.decodeResource(ctx.resources, day.cover.art)
        val bitmap = createBitmap(w.roundToInt(), h.roundToInt())
        val canvas = Canvas(bitmap)
        val paint = Paint(Paint.FILTER_BITMAP_FLAG or Paint.ANTI_ALIAS_FLAG)
        if (photo != null) {
            canvas.drawFramedPhoto(image, day.frame, w, h, paint)
            val stops = if (day.frame.light) {
                intArrayOf(0xD8F7FAFF.toInt(), 0x8AF7FAFF.toInt(), 0x1CF7FAFF)
            } else {
                intArrayOf(0xC9040D1A.toInt(), 0x64061326, 0x25030D20)
            }
            paint.shader = LinearGradient(0f, 0f, w, 0f, stops, null, Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, w, h, paint)
        } else {
            // Preserve the picture at its original aspect, extending the open sky around it.
            val scale = min(w / image.width, h / image.height)
            val left = w - image.width * scale
            val top = h - image.height * scale
            if (left > 0f) {
                val edgeSlice = Rect(0, 0, image.width / 20, image.height)
                canvas.drawBitmap(image, edgeSlice, RectF(0f, 0f, left + 1, h), paint)
            }
            canvas.drawBitmap(image, null, RectF(left, top, w, h), paint)
            if (top > 0f) {
                val sky = image[image.width / 5, image.height / 10]
                paint.shader = LinearGradient(0f, top, 0f, top + (h - top) * .23f,
                    sky, sky and 0xFFFFFF, Shader.TileMode.CLAMP)
                canvas.drawRect(0f, 0f, w, top + (h - top) * .23f, paint)
            }
        }
        image.recycle()
        return bitmap
    }
}
