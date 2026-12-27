package app.dayisle.android

import android.content.ClipData
import android.content.Context
import android.content.Intent
import android.graphics.*
import android.text.Layout
import android.text.StaticLayout
import android.text.TextPaint
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.unit.dp
import androidx.core.content.FileProvider
import androidx.core.graphics.createBitmap
import androidx.core.graphics.withClip
import androidx.core.graphics.withTranslation
import kotlinx.coroutines.*
import java.io.File
import java.time.LocalDate

object Postcard {
    // The preview, exported file and system share target all use the same bitmap.
    fun render(ctx: Context, count: Count, today: LocalDate): Bitmap {
        val d = count.day
        val photo = d.photo?.let { BitmapFactory.decodeFile(ctx.photoFile(it).path) }
        val scene = photo ?: BitmapFactory.decodeResource(ctx.resources, d.cover.art)
        val amount = if (count.isToday) "今天" else count.number.toString()
        val dark = 0xFF172D49.toInt()
        val subtle = 0xFF586F85.toInt()
        val ink = if (photo != null) Color.WHITE else d.cover.ink.toArgb()
        val w = 1080f
        val h = 720f
        val sans = Typeface.create("sans-serif-medium", Typeface.NORMAL)
        val bold = Typeface.create("sans-serif", Typeface.BOLD)
        val number = ctx.resources.getFont(R.font.outfit_semibold)
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val titlePaint = TextPaint(paint).apply { color = dark; typeface = bold; textSize = 62f }
        val layout = StaticLayout.Builder.obtain(d.title, 0, d.title.length, titlePaint, 928)
            .setAlignment(Layout.Alignment.ALIGN_NORMAL).setIncludePad(false).setLineSpacing(5f, 1f).build()
        val footerY = maxOf(1140f, 970f + layout.height)
        val result = createBitmap(w.toInt(), (footerY + 186).toInt())
        val canvas = Canvas(result)
        fun text(s: String, x: Float, y: Float, size: Float, color: Int, face: Typeface = sans): Float {
            paint.color = color
            paint.typeface = face
            paint.textSize = size
            canvas.drawText(s, x, y, paint)
            return paint.measureText(s)
        }
        fun paintIcon(sticker: Sticker, x: Float, y: Float, size: Float) {
            val icon = BitmapFactory.decodeResource(ctx.resources, sticker.art)
            canvas.drawBitmap(icon, null, RectF(x, y, x + size, y + size), paint)
            icon.recycle()
        }
        canvas.drawColor(Color.WHITE)
        canvas.withClip(0f, 0f, w, h) {
            drawFramedPhoto(scene, if (photo != null) d.frame else PhotoFrame(), w, h, paint)
        }
        scene.recycle()
        if (photo != null) {
            paint.shader = LinearGradient(0f, 0f, w, 0f, 0xC0091829.toInt(), 0x11000D20, Shader.TileMode.CLAMP)
            canvas.drawRect(0f, 0f, w, h, paint)
            paint.shader = null
        }
        val label = if (count.isToday) "就是" else count.prefix
        text(label, 76f, 165f, 50f, ink)
        val size = when {
            count.isToday -> 160f
            amount.length >= 5 -> 144f
            amount.length >= 4 -> 182f
            else -> 225f
        }
        val end = text(amount, 69f, 395f, size, ink, if (count.isToday) bold else number)
        if (!count.isToday) text("天", 88f + end, 392f, 62f, ink, bold)
        paint.color = Color.WHITE
        canvas.drawCircle(145f, 725f, 86f, paint)
        paintIcon(d.sticker, 82f, 659f, 126f)
        canvas.withTranslation(76f, 831f) { layout.draw(this) }
        text("${count.target.longDate()}  ${count.target.weekday()}", 78f, 902f + layout.height, 42f, subtle)
        paint.color = 0xFFE0E8F0.toInt()
        paint.strokeWidth = 3f
        paint.pathEffect = DashPathEffect(floatArrayOf(14f, 12f), 0f)
        canvas.drawLine(76f, footerY, 1004f, footerY, paint)
        paint.pathEffect = null
        paintIcon(Sticker.GULL, 74f, footerY + 43, 95f)
        text("日屿", 190f, footerY + 107, 44f, dark, bold)
        val mark = "记录于  ${today.dotted()}"
        paint.typeface = sans
        paint.textSize = 33f
        text(mark, 1002f - paint.measureText(mark), footerY + 103, 33f, subtle)
        return result
    }
}

@Composable fun Share(day: Day) {
    val nav = LocalNav.current
    val ctx = nav.activity
    val today = LocalToday.current
    val scope = rememberCoroutineScope()
    var failed by remember { mutableStateOf(false) }
    var style by rememberSaveable { mutableIntStateOf(0) }
    val image by key(day, today, style) {
        produceState<Bitmap?>(null) {
            failed = false
            value = withContext(Dispatchers.Default) {
                runCatching {
                    val count = day.count(today)
                    if (style == 0) Postcard.render(ctx, count, today) else Banner.render(ctx, count, 1440, 920)
                }.getOrNull()
            }
            failed = value == null
        }
    }
    val export = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("image/png")) { target ->
        if (target != null) scope.launch {
            val success = withContext(Dispatchers.IO) {
                runCatching {
                    checkNotNull(ctx.contentResolver.openOutputStream(target, "wt")).use { checkNotNull(image).compress(Bitmap.CompressFormat.PNG, 100, it) }
                }.getOrDefault(false)
            }
            nav.message(if (success) "图片已保存" else "无法保存，请换一个位置")
        }
    }
    fun share() {
        val bitmap = image ?: return
        scope.launch {
            try {
                val content = withContext(Dispatchers.IO) {
                    val folder = File(ctx.cacheDir, "cards").apply { mkdirs() }
                    folder.listFiles()?.filter { it.lastModified() < System.currentTimeMillis() - 86400000 }?.forEach { it.delete() }
                    val path = File.createTempFile("dayisle-", ".png", folder)
                    path.outputStream().use { check(bitmap.compress(Bitmap.CompressFormat.PNG, 100, it)) }
                    FileProvider.getUriForFile(ctx, "${ctx.packageName}.cards", path)
                }
                val intent = Intent(Intent.ACTION_SEND).apply {
                    type = "image/png"
                    putExtra(Intent.EXTRA_STREAM, content)
                    clipData = ClipData.newUri(ctx.contentResolver, "日屿", content)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                ctx.startActivity(Intent.createChooser(intent, "分享日子"))
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { nav.message("暂时无法分享，可以先保存到本机") }
        }
    }
    Column(Modifier.fillMaxSize(), horizontalAlignment = Alignment.CenterHorizontally) {
        Bar("分享日子", nav::pop)
        Box(Modifier.weight(1f).padding(horizontal = 32.dp, vertical = 16.dp), contentAlignment = Alignment.Center) {
            val card = image
            if (card == null) {
                if (failed) Text("卡片生成失败，请返回重试") else CircularProgressIndicator()
            } else {
                val shape = RoundedCornerShape(21.dp)
                Image(card.asImageBitmap(), day.title + "分享卡片", Modifier
                    .aspectRatio(card.width.toFloat() / card.height).shadow(9.dp, shape).clip(shape))
            }
        }
        Segments(listOf("明信片", "横版卡片"), style, Modifier.widthIn(max = 290.dp).padding(bottom = 12.dp)) { style = it }
        Caption("分享卡片不包含备注")
        Row(Modifier.fillMaxWidth().padding(horizontal = edge, vertical = 20.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            OutlinedButton({ export.launch("日屿-${day.count(today).target}.png") }, Modifier.weight(1f).heightIn(min = 52.dp),
                shape = RoundedCornerShape(18.dp), enabled = image != null) {
                Glyph(R.drawable.ic_download, 18.dp, colors.primary)
                Spacer(Modifier.width(6.dp))
                Text("保存图片")
            }
            Primary("分享", Modifier.weight(1f), image != null, icon = R.drawable.ic_share_2) { share() }
        }
    }
}
