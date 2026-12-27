package app.dayisle.android

import android.content.Context
import android.graphics.*
import android.text.TextPaint
import android.text.TextUtils
import androidx.compose.ui.graphics.toArgb
import androidx.core.graphics.createBitmap
import kotlin.math.min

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

/** Render the same cover at any launcher grid aspect ratio, keeping the subject undistorted. */
object Banner {
    fun render(ctx: Context, count: Count, width: Int, height: Int, radius: Float = 0f): Bitmap {
        val out = createBitmap(width, height)
        val w = width.toFloat()
        val h = height.toFloat()
        val canvas = Canvas(out)
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        if (radius > 0) {
            canvas.clipPath(Path().apply { addRoundRect(RectF(0f, 0f, w, h), radius, radius, Path.Direction.CW) })
        }
        val d = count.day
        val photo = d.photo?.let { BitmapFactory.decodeFile(ctx.photoFile(it).path) }
        val ink = if (photo == null) d.cover.ink.toArgb() else Color.WHITE
        val image = photo ?: BitmapFactory.decodeResource(ctx.resources, d.cover.art)
        val sw = image.width
        val sh = image.height
        if (photo != null) {
            canvas.drawFramedPhoto(image, d.frame, w, h, paint)
            paint.shader = LinearGradient(0f, 0f, w, 0f, 0xCC071424.toInt(), 0x30070A10, Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, w, h, paint)
            paint.shader = null
        } else {
            val scale = min(w / sw, h / sh)
            if (h > sh * scale + 1) {
                // Expand only the sky above the illustration for square and portrait widgets.
                val cut = sh / 7
                val join = h - (sh - cut) * scale
                canvas.drawBitmap(image, Rect(0, 0, sw, cut), RectF(0f, 0f, w, join + 1), paint)
                canvas.drawBitmap(image, Rect(0, cut, sw, sh), RectF(0f, join, w, h), paint)
            } else {
                val cut = sw / 4
                val join = w - (sw - cut) * scale
                canvas.drawBitmap(image, Rect(0, 0, cut, sh), RectF(0f, 0f, join + 1, h), paint)
                canvas.drawBitmap(image, Rect(cut, 0, sw, sh), RectF(join, 0f, w, h), paint)
            }
        }
        image.recycle()
        val unit = min(w / 350f, h / 214f)
        val start = min(w * .068f, h * .19f)
        val shift = (h - 214f * unit) * .43f
        val medium = Typeface.create("sans-serif-medium", Typeface.NORMAL)
        val heavy = Typeface.create("sans-serif", Typeface.BOLD)
        val number = ctx.resources.getFont(R.font.outfit_semibold)
        paint.color = ink
        val font = 19f * unit
        paint.textSize = font
        paint.typeface = heavy
        val space = w - min(w * .32f, h * .55f) - start
        val name = TextUtils.ellipsize(count.heading, paint, space - paint.measureText(count.suffix), TextUtils.TruncateAt.END)
        canvas.drawText(name.toString() + count.suffix, start, shift + 49 * unit, paint)
        val digits = count.number.toString()
        val base = shift + 119 * unit
        if (count.isToday) {
            paint.textSize = 44 * unit
            canvas.drawText("就是今天", start, base, paint)
        } else {
            paint.typeface = number
            paint.textSize = (when (digits.length) { 5 -> 47; 4 -> 58; else -> 73 }) * unit
            val extent = paint.measureText(digits)
            canvas.drawText(digits, start - 2 * unit, base, paint)
            paint.typeface = medium
            paint.textSize = 20 * unit
            canvas.drawText("天", start + extent + 5 * unit, base, paint)
        }
        paint.typeface = medium
        paint.textSize = 14f * unit
        paint.alpha = 226
        canvas.drawText(count.dateLine, start, shift + 146 * unit, paint)
        return out
    }
}
