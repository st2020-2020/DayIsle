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
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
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
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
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
        // A visible cover is already decoded. The cache owns it even after eviction.
        val borrowed = ctx.artworkCache.peek(d)
        val photo = d.photo?.let { borrowed ?: BitmapFactory.decodeFile(ctx.photoFile(it).path) }
        val scene = photo ?: borrowed ?: BitmapFactory.decodeResource(ctx.resources, d.cover.art)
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
        if (borrowed == null) scene.recycle()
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
    data class Movie(val card: MotionCard) : CardPreview { override val style = 2 }
}

@Composable fun Share(day: Day) {
    val nav = LocalNav.current
    val ctx = nav.activity
    val today = LocalToday.current
    val targetDate = remember(day, today) { day.count(today).target }
    val scope = rememberCoroutineScope()
    var failed by remember { mutableStateOf(false) }
    var style by rememberSaveable { mutableIntStateOf(0) }
    val isMovie = style == 2
    var movieJob by remember { mutableStateOf<Job?>(null) }
    var progress by remember { mutableFloatStateOf(0f) }
    var cachedName by remember(day, today) { mutableStateOf<String?>(null) }
    var pendingSave by rememberSaveable { mutableStateOf<String?>(null) }
    val busy = movieJob != null
    var controlsHeight by remember { mutableIntStateOf(0) }
    var preview by remember(day, today) { mutableStateOf<CardPreview?>(null) }
    val motion = LocalMotion.current
    // Keep the previous picture on screen until its replacement is decoded.
    LaunchedEffect(style, day, today) {
        failed = false
        val render = style
        try {
            preview = withContext(Dispatchers.Default) {
                val count = day.count(today)
                when (render) {
                    0 -> CardPreview.Photo(render, Postcard.render(ctx, count, today))
                    1 -> CardPreview.Photo(render, Banner.render(ctx, count, 1440, 920))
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
                    pendingSave = result.name
                    saveMovie.launch("日屿-$targetDate.mp4")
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
                Segments(listOf("明信片", "横版卡片", "动态日签"), style,
                    Modifier.padding(horizontal = edge).widthIn(max = 364.dp).padding(bottom = 10.dp)) { style = it }
                Caption(if (isMovie) "5 秒无声视频 · 不包含备注" else "分享卡片不包含备注")
                Row(Modifier.fillMaxWidth().padding(horizontal = edge, vertical = if (LocalShort.current) 12.dp else 20.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    OutlinedButton({
                        if (isMovie) movieAction(true) else export.launch("日屿-$targetDate.png")
                    }, Modifier.weight(1f).heightIn(min = 52.dp), shape = RoundedCornerShape(18.dp),
                        contentPadding = PaddingValues(horizontal = 6.dp), enabled = ready) {
                        Glyph(R.drawable.ic_download, 18.dp, colors.primary)
                        Spacer(Modifier.width(6.dp))
                        Text(if (isMovie) "保存视频" else "保存图片")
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
