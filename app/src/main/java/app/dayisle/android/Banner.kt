package app.dayisle.android

import android.content.Context
import android.graphics.*
import android.text.TextPaint
import android.text.TextUtils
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

val Count.heading: String get() =
    if (delta > 0 && day.title.length <= 8) "距离" + day.title else day.title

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
val Count.coverTitleWidth: Float get() = when {
    day.photo != null -> .71f
    day.cover == Cover.VINYL -> .44f
    day.cover.group == CoverGroup.ISLE -> .54f
    day.cover.scene != null -> min(.49f, day.cover.captionRight / COVER_WIDTH - COVER_INSET)
    else -> .49f
}
val Count.coverTitleSize: Float get() {
    val length = (heading + suffix).sumOf { if (it.code < 128) 0.57 else 1.0 }.toFloat().coerceAtLeast(1f)
    return ((COVER_WIDTH * coverTitleWidth / length) - .55f).coerceIn(14f, 18f)
}
val Count.coverNumberSize: Float get() = numberSizeFor(number)
internal fun Count.numberSizeFor(value: Int): Float {
    if (value == 0) return min(43f, coverTitleWidth * COVER_WIDTH / 4f)
    val preferred = when {
        value >= 10000 -> 48f
        value >= 1000 -> 59f
        else -> 74f
    }
    if (day.photo != null || day.cover.scene == null || value < 100) return preferred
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
    fun views(ctx: Context, count: Count, widthDp: Int, heightDp: Int, compact: Boolean): RemoteViews {
        val metrics = ctx.resources.displayMetrics
        val screen = min(metrics.widthPixels, metrics.heightPixels)
        val width = if (compact) min(640, screen) else screen.coerceIn(480, 1600)
        val ratio = widthDp.toFloat() / heightDp
        val flight = count.day.hasCraneFlight
        val art = if (flight) null else backdrop(ctx, count.day, ratio, width, compact)
        return RemoteViews(ctx.packageName, if (flight) R.layout.widget_flight else R.layout.widget_scene).apply {
            // The original resource stays sharp on dense screens and costs no bitmap IPC.
            if (art == null) setImageViewResource(R.id.widgetCover, count.day.cover.art)
            else setImageViewBitmap(R.id.widgetCover, art)
            val ink = count.day.coverInkArgb()
            setImageViewBitmap(R.id.widgetBanner, caption(ctx, count, ink, width))
        }
    }

    fun render(ctx: Context, count: Count, width: Int, height: Int, radius: Float = 0f): Bitmap {
        val day = count.day
        val rendered = if (day.hasCraneFlight) null else backdrop(ctx, day, width.toFloat() / height, max(width, height), false)
        val art = rendered ?: BitmapFactory.decodeResource(ctx.resources, day.cover.art)
        val ink = day.coverInkArgb()
        val out = createBitmap(width, height)
        val w = width.toFloat()
        val h = height.toFloat()
        val canvas = Canvas(out)
        canvas.clipPath(Path().apply { addRoundRect(0f, 0f, w, h, radius, radius, Path.Direction.CW) })
        val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        if (day.hasCraneFlight) {
            ctx.getDrawable(R.drawable.crane_sky)?.apply {
                setBounds(0, 0, width, height)
                draw(canvas)
            }
            // ImageView.ScaleType.FIT_END, as in widget_flight.xml.
            val scale = min(w / art.width, h / art.height)
            canvas.drawBitmap(art, null, RectF(w - art.width * scale, h - art.height * scale, w, h), paint)
        } else canvas.drawFramedPhoto(art, PhotoFrame(), w, h, paint)
        art.recycle()
        drawCaption(ctx, canvas, count, ink, min(w, h * COVER_ASPECT))
        return out
    }

    private fun caption(ctx: Context, count: Count, ink: Int, width: Int): Bitmap {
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
