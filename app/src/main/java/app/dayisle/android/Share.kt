package app.dayisle.android

import android.content.ClipData
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.graphics.*
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.text.Layout
import android.text.StaticLayout
import android.text.TextPaint
import android.text.TextUtils
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.FileProvider
import androidx.core.graphics.ColorUtils
import androidx.core.graphics.createBitmap
import androidx.core.graphics.withClip
import androidx.core.graphics.withTranslation
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
import kotlinx.coroutines.*
import java.io.File
import java.time.LocalDate

private fun drawPostmark(canvas: Canvas, cx: Float, cy: Float, target: LocalDate,
                         paper: Int, stampInk: Int, face: Typeface, paint: TextPaint) {
    val stampDate = target.dotted().substringAfter('.')
    val stampYear = target.year.toString()
    val waves = Path().apply {
        moveTo(-296f, 0f)
        repeat(4) { i ->
            val x = -296f + 62f * i
            cubicTo(x + 20f, -14f, x + 42f, 14f, x + 62f, 0f)
        }
    }
    canvas.withTranslation(cx, cy) {
        save()
        clipRect(-296f, -64f, -92f, 64f)
        paint.color = stampInk
        paint.alpha = 128
        paint.style = Paint.Style.STROKE
        paint.strokeWidth = 3f
        translate(0f, -20f)
        repeat(3) {
            drawPath(waves, paint)
            translate(0f, 20f)
        }
        restore()
        rotate(-11.5f)
        paint.style = Paint.Style.FILL
        paint.color = paper
        paint.alpha = 255
        drawCircle(0f, 0f, 88f, paint)
        paint.style = Paint.Style.STROKE
        paint.color = stampInk
        paint.alpha = 216
        paint.strokeWidth = 3.5f
        drawCircle(0f, 0f, 86f, paint)
        paint.strokeWidth = 2f
        drawCircle(0f, 0f, 76f, paint)
        drawLine(-44f, -27f, 44f, -27f, paint)
        drawLine(-44f, 29f, 44f, 29f, paint)
        paint.style = Paint.Style.FILL
        paint.textAlign = Paint.Align.CENTER
        paint.typeface = face
        paint.letterSpacing = .12f
        paint.textSize = 18f
        drawText("DAYISLE", 0f, -38f, paint)
        paint.textSize = 22f
        drawText(stampYear, 0f, 56f, paint)
        paint.letterSpacing = 0f
        paint.textSize = 44f
        drawText(stampDate, 0f, 16f, paint)
        paint.textAlign = Paint.Align.LEFT
        paint.alpha = 255
    }
}

private fun photoScrim(light: Boolean, w: Float) = LinearGradient(
    0f, 0f, w, 0f,
    if (light) intArrayOf(0xD8F7FAFF.toInt(), 0x8AF7FAFF.toInt(), 0x1CF7FAFF)
    else intArrayOf(0xC0091829.toInt(), 0x66091829, 0x11000D20),
    null, Shader.TileMode.CLAMP
)

object Postcard {
    // The preview, exported file and system share target all use the same bitmap.
    fun render(ctx: Context, count: Count, today: LocalDate, showNote: Boolean = false): Bitmap {
        val d = count.day
        val borrowed = ctx.artworkCache.peek(d)
        val photo = d.photo?.let { borrowed ?: BitmapFactory.decodeFile(ctx.photoFile(it).path) }
        val scene = photo ?: borrowed ?: BitmapFactory.decodeResource(ctx.resources, d.cover.art)
        val amount = if (count.isToday) "今天" else count.number.toString()
        val dark = 0xFF172D49.toInt()
        val subtle = 0xFF586F85.toInt()
        val ink = d.coverInkArgb()
        val pigment = if (photo != null) 0xFF4D7196.toInt() else d.cover.reflection.toArgb()
        val stampInk = ColorUtils.blendARGB(pigment, if (photo == null && d.cover.ink.luminance() < .5f) ink else dark, .57f)
        val paper = ColorUtils.blendARGB(Color.WHITE, pigment, .056f)
        val w = 1080f
        val h = 720f
        val sans = Typeface.create("sans-serif-medium", Typeface.NORMAL)
        val bold = Typeface.create("sans-serif", Typeface.BOLD)
        val number = ctx.resources.getFont(R.font.outfit_semibold)
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        val titlePaint = TextPaint(paint).apply { color = dark; typeface = bold; textSize = 62f }
        val layout = StaticLayout.Builder.obtain(d.title, 0, d.title.length, titlePaint, 928)
            .setAlignment(Layout.Alignment.ALIGN_NORMAL).setIncludePad(false).setLineSpacing(5f, 1f).build()
        val noteText = if (showNote) d.note.trim() else ""
        val noteLayout = if (noteText.isNotEmpty()) {
            val np = TextPaint(paint).apply { color = subtle; typeface = sans; textSize = 36f }
            StaticLayout.Builder.obtain(noteText, 0, noteText.length, np, 864)
                .setAlignment(Layout.Alignment.ALIGN_NORMAL).setIncludePad(false)
                .setLineSpacing(10f, 1f).setMaxLines(6).setEllipsize(TextUtils.TruncateAt.END).build()
        } else null
        val noteTop = 1006f + layout.height
        val footerY = if (noteLayout != null) noteTop + noteLayout.height + 112f else maxOf(1168f, 1020f + layout.height)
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
        canvas.drawColor(paper)
        canvas.withClip(0f, 0f, w, h) {
            drawFramedPhoto(scene, if (photo != null) d.frame else PhotoFrame(), w, h, paint)
        }
        if (borrowed == null) scene.recycle()
        if (photo != null) {
            paint.shader = photoScrim(d.frame.light, w)
            canvas.drawRect(0f, 0f, w, h, paint)
            paint.shader = null
        }
        val label = if (count.isToday) "就是" else count.prefix
        text(label, 76f, 165f, 50f, ink)
        val preferred = when {
            count.isToday -> 160f
            amount.length >= 5 -> 144f
            amount.length >= 4 -> 182f
            else -> 225f
        }
        val numberEdge = d.cover.numberEdge
        val size = if (photo == null && !count.isToday && numberEdge != null) {
            paint.typeface = number
            paint.textSize = preferred
            val available = numberEdge * w / COVER_WIDTH - 152f
            preferred * (available / paint.measureText(amount)).coerceAtMost(1f)
        } else preferred
        val end = text(amount, 69f, 395f, size, ink, if (count.isToday) bold else number)
        if (!count.isToday) text("天", 88f + end, 392f, 62f, ink, bold)
        paint.color = paper
        canvas.drawCircle(145f, 725f, 86f, paint)
        paintIcon(d.sticker, 82f, 659f, 126f)
        drawPostmark(canvas, 892f, 738f, count.target, paper, stampInk, number, paint)
        canvas.withTranslation(76f, 845f) { layout.draw(this) }
        text("${count.target.longDate()}  ${count.target.weekday()}", 78f, 916f + layout.height, 42f, dark)
        text("农历${LunarDates.of(count.target).text}", 78f, 974f + layout.height, 34f, subtle)
        if (noteLayout != null) {
            paint.color = ColorUtils.blendARGB(paper, stampInk, .07f)
            canvas.drawRoundRect(76f, noteTop, 1004f, noteTop + noteLayout.height + 56f, 24f, 24f, paint)
            canvas.withTranslation(108f, noteTop + 28f) { noteLayout.draw(this) }
        }
        paint.color = ColorUtils.blendARGB(paper, stampInk, .28f)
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
        result.prepareToDraw()
        return result
    }
}

object StoryCard {
    fun render(ctx: Context, count: Count, today: LocalDate, showNote: Boolean = false): Bitmap {
        val d = count.day
        val w = 1080
        val h = 1920
        val result = createBitmap(w, h)
        val canvas = Canvas(result)
        val dark = 0xFF172D49.toInt()
        val subtle = 0xFF586F85.toInt()
        val pigment = if (d.photo != null) 0xFF4D7196.toInt() else d.cover.reflection.toArgb()
        val paper = ColorUtils.blendARGB(Color.WHITE, pigment, .04f)
        val bgTop = ColorUtils.blendARGB(Color.WHITE, pigment, .22f)
        val bgBottom = ColorUtils.blendARGB(0xFFF3F6FB.toInt(), pigment, .10f)
        val paint = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
        paint.shader = LinearGradient(0f, 0f, 0f, h.toFloat(), bgTop, bgBottom, Shader.TileMode.CLAMP)
        canvas.drawRect(0f, 0f, w.toFloat(), h.toFloat(), paint)
        paint.shader = null

        val card = Postcard.render(ctx, count, today, showNote)
        val cardW = 948f
        val scale = (cardW / card.width).coerceAtMost(1560f / card.height)
        val dw = card.width * scale
        val dh = card.height * scale
        val left = (w - dw) / 2f
        val top = (h - dh) / 2f - 28f
        val rect = RectF(left, top, left + dw, top + dh)
        paint.color = ColorUtils.blendARGB(0x22102238, pigment, .2f)
        canvas.drawRoundRect(RectF(left, top + 18f, left + dw, top + dh + 18f), 46f, 46f, paint)
        canvas.withClip(Path().apply { addRoundRect(rect, 44f, 44f, Path.Direction.CW) }) {
            drawBitmap(card, null, rect, paint)
        }
        card.recycle()
        val sans = Typeface.create("sans-serif-medium", Typeface.NORMAL)
        paint.color = ColorUtils.blendARGB(subtle, paper, .08f)
        paint.typeface = sans
        paint.textSize = 30f
        paint.textAlign = Paint.Align.CENTER
        canvas.drawText("DAYISLE  ·  那些值得一数再数的日子", w / 2f, h - 92f, paint)
        result.prepareToDraw()
        return result
    }
}

private fun Context.cardFolder(): File {
    val folder = File(cacheDir, "cards").apply { mkdirs() }
    val expiry = System.currentTimeMillis() - 86_400_000
    folder.listFiles()?.filter { it.lastModified() < expiry }?.forEach { it.delete() }
    return folder
}

private fun Context.saveToGallery(name: String, mime: String, isVideo: Boolean, write: (java.io.OutputStream) -> Unit): Boolean {
    if (Build.VERSION.SDK_INT < 29) return false
    val collection = if (isVideo) MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY)
        else MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY)
    val folder = if (isVideo) Environment.DIRECTORY_MOVIES else Environment.DIRECTORY_PICTURES
    val values = ContentValues().apply {
        put(MediaStore.MediaColumns.DISPLAY_NAME, name)
        put(MediaStore.MediaColumns.MIME_TYPE, mime)
        put(MediaStore.MediaColumns.RELATIVE_PATH, "$folder/DayIsle")
        put(MediaStore.MediaColumns.IS_PENDING, 1)
    }
    val uri = contentResolver.insert(collection, values) ?: return false
    return runCatching {
        checkNotNull(contentResolver.openOutputStream(uri, "wt")).use(write)
        contentResolver.update(uri, ContentValues().apply { put(MediaStore.MediaColumns.IS_PENDING, 0) }, null, null)
        true
    }.getOrElse {
        runCatching { contentResolver.delete(uri, null, null) }
        false
    }
}

internal fun Context.cardShareIntent(file: File, target: LocalDate): Intent {
    val mime = when (file.extension) {
        "mp4" -> "video/mp4"
        "png" -> "image/png"
        else -> error("不支持的分享格式")
    }
    // Keep a unique internal URI for each share but show the same name as a saved copy.
    val name = "日屿-$target.${file.extension}"
    val content = FileProvider.getUriForFile(this, "$packageName.cards", file, name)
    return Intent(Intent.ACTION_SEND).apply {
        type = mime
        putExtra(Intent.EXTRA_STREAM, content)
        putExtra(Intent.EXTRA_TITLE, name)
        clipData = ClipData.newUri(contentResolver, name, content)
        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    }
}

private fun Context.sendCard(file: File, target: LocalDate) {
    startActivity(Intent.createChooser(cardShareIntent(file, target), "分享日子"))
}

private sealed interface CardPreview {
    val style: Int
    data class Photo(override val style: Int, val image: Bitmap) : CardPreview
    data class Movie(val card: MotionCard) : CardPreview { override val style = 3 }
}

@Composable fun Share(day: Day) {
    val nav = LocalNav.current
    val ctx = nav.activity
    val today = LocalToday.current
    val targetDate = remember(day, today) { day.count(today).target }
    val scope = rememberCoroutineScope()
    var failed by remember { mutableStateOf(false) }
    var style by rememberSaveable { mutableIntStateOf(0) }
    var includeNote by rememberSaveable { mutableStateOf(false) }
    val isMovie = style == 3
    val noteSupported = day.note.isNotBlank() && (style == 0 || style == 2)
    val showNote = noteSupported && includeNote
    var movieJob by remember { mutableStateOf<Job?>(null) }
    var progress by remember { mutableFloatStateOf(0f) }
    var cachedName by remember(day, today) { mutableStateOf<String?>(null) }
    var pendingSave by rememberSaveable { mutableStateOf<String?>(null) }
    val busy = movieJob != null
    var controlsHeight by remember { mutableIntStateOf(0) }
    var preview by remember(day, today) { mutableStateOf<CardPreview?>(null) }
    val motion = LocalMotion.current
    // Keep the previous picture on screen until its replacement is decoded.
    LaunchedEffect(style, showNote, day, today) {
        failed = false
        val render = style
        val withNote = showNote
        try {
            preview = withContext(Dispatchers.Default) {
                val count = day.count(today)
                when (render) {
                    0 -> CardPreview.Photo(render, Postcard.render(ctx, count, today, withNote))
                    1 -> CardPreview.Photo(render, Banner.render(ctx, count, 1440, 920))
                    2 -> CardPreview.Photo(render, StoryCard.render(ctx, count, today, withNote))
                    else -> CardPreview.Movie(MotionCard.create(ctx, count, today))
                }
            }
        } catch (e: CancellationException) { throw e }
        catch (_: Exception) { failed = true }
    }
    val image = (preview as? CardPreview.Photo)?.image
    val export = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("image/png")) { target ->
        if (target != null) scope.launch {
            val success = withContext(Dispatchers.IO) {
                runCatching {
                    checkNotNull(ctx.contentResolver.openOutputStream(target, "wt")).use {
                        checkNotNull(image).compress(Bitmap.CompressFormat.PNG, 100, it)
                    }
                }.getOrDefault(false)
            }
            nav.message(if (success) "图片已保存" else "无法保存，请换一个位置")
        }
    }
    val saveMovie = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("video/mp4")) { target ->
        val name = pendingSave
        pendingSave = null
        if (target != null && name != null) scope.launch {
            val success = withContext(Dispatchers.IO) {
                runCatching {
                    val source = File(ctx.cacheDir, "cards/$name")
                    source.inputStream().use { input ->
                        checkNotNull(ctx.contentResolver.openOutputStream(target, "wt")).use { output ->
                            check(input.copyTo(output) == source.length())
                        }
                    }
                }.isSuccess
            }
            nav.message(if (success) "动态日签已保存" else "无法保存，请换一个位置")
        }
    }

    fun saveImage() {
        val bitmap = image ?: return
        val fileName = "日屿-$targetDate-${System.currentTimeMillis() % 10000}.png"
        if (Build.VERSION.SDK_INT >= 29) {
            scope.launch {
                val ok = withContext(Dispatchers.IO) {
                    ctx.saveToGallery(fileName, "image/png", isVideo = false) { out ->
                        check(bitmap.compress(Bitmap.CompressFormat.PNG, 100, out))
                    }
                }
                if (ok) nav.message("已保存到相册") else export.launch("日屿-$targetDate.png")
            }
        } else export.launch("日屿-$targetDate.png")
    }

    fun movieAction(save: Boolean) {
        if (movieJob != null) return
        progress = 0f
        movieJob = scope.launch {
            var temp: File? = null
            try {
                val existing = withContext(Dispatchers.IO) {
                    val folder = ctx.cardFolder()
                    cachedName?.let { File(folder, it) }?.takeIf { it.isFile && it.length() > 0 }
                }
                val result = existing ?: withContext(Dispatchers.IO) {
                    File.createTempFile("dayisle-", ".mp4", ctx.cardFolder()).also { temp = it }
                }.also { file ->
                    CardMovie.write(ctx, day, today, file) { progress = it }
                    cachedName = file.name
                    temp = null
                }
                if (save) {
                    if (Build.VERSION.SDK_INT >= 29) {
                        val fileName = "日屿-$targetDate-${System.currentTimeMillis() % 10000}.mp4"
                        val ok = withContext(Dispatchers.IO) {
                            ctx.saveToGallery(fileName, "video/mp4", isVideo = true) { out ->
                                result.inputStream().use { input -> check(input.copyTo(out) == result.length()) }
                            }
                        }
                        if (ok) nav.message("动态日签已保存到相册")
                        else {
                            pendingSave = result.name
                            saveMovie.launch("日屿-$targetDate.mp4")
                        }
                    } else {
                        pendingSave = result.name
                        saveMovie.launch("日屿-$targetDate.mp4")
                    }
                } else ctx.sendCard(result, targetDate)
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { nav.message("暂时无法生成视频，可先保存明信片") }
            finally {
                temp?.delete()
                movieJob = null
            }
        }
    }
    fun shareImage() {
        val bitmap = image ?: return
        scope.launch {
            try {
                val file = withContext(Dispatchers.IO) {
                    val path = File.createTempFile("dayisle-", ".png", ctx.cardFolder())
                    path.outputStream().use { check(bitmap.compress(Bitmap.CompressFormat.PNG, 100, it)) }
                    path
                }
                ctx.sendCard(file, targetDate)
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { nav.message("暂时无法分享，可以先保存到本机") }
        }
    }

    val ready = preview?.style == style && !failed
    Column(Modifier.fillMaxSize(), horizontalAlignment = Alignment.CenterHorizontally) {
        Bar("分享日子", nav::pop)
        Box(Modifier.weight(1f).padding(horizontal = if (LocalSmall.current) 22.dp else 28.dp,
            vertical = if (LocalShort.current) 5.dp else 14.dp), contentAlignment = Alignment.Center) {
            val current = preview
            when {
                failed -> Text("卡片生成失败，请返回重试")
                current == null -> {
                    // The screen itself is entering. Do not fade a cached card in twice.
                    val slow by produceState(false) { delay(220); value = true }
                    if (slow) CircularProgressIndicator()
                }
                else -> Crossfade(current, animationSpec = tween(motion.duration(208)), label = "日签样式") { item ->
                    val shape = RoundedCornerShape(21.dp)
                    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        when (item) {
                            is CardPreview.Movie -> MotionPreview(item.card, busy)
                            is CardPreview.Photo -> Image(item.image.asImageBitmap(), day.title + "分享卡片", Modifier
                                .aspectRatio(item.image.width.toFloat() / item.image.height).shadow(9.dp, shape).clip(shape))
                        }
                    }
                }
            }
        }
        if (busy) {
            val height = with(LocalDensity.current) { controlsHeight.toDp() }
            Column(Modifier.fillMaxWidth().heightIn(min = height).padding(horizontal = edge),
                verticalArrangement = Arrangement.Center) {
                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                    Text("正在生成动态日签  ${(progress * 100).toInt()}%", Modifier.weight(1f), fontSize = 15.sp)
                    TextButton({ movieJob?.cancel() }) { Text("取消") }
                }
                LinearProgressIndicator(progress = { progress }, modifier = Modifier.fillMaxWidth())
                Caption("视频仅在本机制作，请保持页面打开", Modifier.padding(top = 10.dp, bottom = 22.dp))
            }
        } else {
            Column(Modifier.fillMaxWidth().onSizeChanged { controlsHeight = it.height },
                horizontalAlignment = Alignment.CenterHorizontally) {
                if (noteSupported) {
                    Row(Modifier.padding(bottom = 10.dp).clip(CircleShape)
                        .background(if (includeNote) colors.primaryContainer else colors.surfaceVariant)
                        .toggleable(includeNote, role = Role.Checkbox) { includeNote = it }
                        .padding(horizontal = 14.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically) {
                        Glyph(if (includeNote) R.drawable.ic_check else R.drawable.ic_pencil_line, 14.dp,
                            if (includeNote) colors.onPrimaryContainer else colors.onSurfaceVariant)
                        Spacer(Modifier.width(6.dp))
                        Text("附带备注", fontSize = 13.sp, fontWeight = FontWeight.Medium,
                            color = if (includeNote) colors.onPrimaryContainer else colors.onSurfaceVariant)
                    }
                }
                Segments(listOf("明信片", "横版卡片", "竖版壁纸", "动态日签"), style,
                    Modifier.padding(horizontal = edge).widthIn(max = 396.dp).padding(bottom = 10.dp)) { style = it }
                Caption(when {
                    isMovie -> "5 秒无声视频 · 不包含备注"
                    showNote -> "分享卡片包含备注"
                    else -> "分享卡片不包含备注"
                })
                Row(Modifier.fillMaxWidth().padding(horizontal = edge, vertical = if (LocalShort.current) 12.dp else 20.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    OutlinedButton({
                        if (isMovie) movieAction(true) else saveImage()
                    }, Modifier.weight(1f).heightIn(min = 52.dp), shape = RoundedCornerShape(18.dp),
                        contentPadding = PaddingValues(horizontal = 6.dp), enabled = ready) {
                        Glyph(R.drawable.ic_download, 18.dp, colors.primary)
                        Spacer(Modifier.width(6.dp))
                        Text(if (isMovie) "保存视频" else "保存图片", fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
                    }
                    Primary("分享", Modifier.weight(1f), ready, icon = R.drawable.ic_share_2) {
                        if (isMovie) movieAction(false) else shareImage()
                    }
                }
            }
        }
    }
}

@Composable private fun MotionPreview(card: MotionCard, busy: Boolean) {
    val lifecycle = LocalLifecycleOwner.current.lifecycle
    val autoplay = LocalMotion.current.scenes
    val phase = remember(card) { mutableFloatStateOf(if (autoplay) 0f else 1f) }
    var playing by remember(card) { mutableStateOf(autoplay) }
    fun play() {
        if (phase.floatValue >= 1f) phase.floatValue = 0f
        playing = !playing
    }
    LaunchedEffect(autoplay, busy) {
        if (!autoplay || busy) playing = false
    }
    LaunchedEffect(playing, lifecycle, card) {
        if (playing) lifecycle.repeatOnLifecycle(Lifecycle.State.RESUMED) {
            val from = phase.floatValue
            val start = withFrameNanos { it }
            while (isActive && phase.floatValue < 1f) {
                val elapsed = withFrameNanos { it - start }
                phase.floatValue = (from + elapsed.toFloat() / (MotionCard.DURATION_MS * 1_000_000f)).coerceAtMost(1f)
            }
            playing = false
        }
    }
    val shape = RoundedCornerShape(21.dp)
    val ended by remember(phase) { derivedStateOf { phase.floatValue >= 1f } }
    val label = if (playing) "暂停" else if (ended) "重播" else "继续"
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Box(Modifier.weight(1f, fill = false).aspectRatio(3f / 4f).shadow(9.dp, shape).clip(shape)
            .clickable(!busy, onClickLabel = label + "动态日签", role = Role.Button) { play() }) {
            Canvas(Modifier.fillMaxSize().motionFrames(autoplay && playing, isolate = true)) {
                drawIntoCanvas { card.draw(it.nativeCanvas, size.width, size.height, phase.floatValue) }
            }
        }
        if (busy) Spacer(Modifier.height(48.dp))
        else MovieControls(phase, playing, label, ::play) { value ->
            playing = false
            phase.floatValue = value
        }
    }
}
