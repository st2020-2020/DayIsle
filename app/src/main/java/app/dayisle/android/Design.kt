package app.dayisle.android

import androidx.annotation.DrawableRes
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.*
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.*

val Sticker.art: Int get() = when (this) {
    Sticker.GULL -> R.drawable.sticker_gull
    Sticker.CAKE -> R.drawable.sticker_cake
    Sticker.HEART -> R.drawable.sticker_heart
    Sticker.TRIP -> R.drawable.sticker_trip
    Sticker.BOOK -> R.drawable.sticker_book
    Sticker.LANTERN -> R.drawable.sticker_lantern
    Sticker.FIREWORK -> R.drawable.sticker_firework
    Sticker.TREE -> R.drawable.sticker_tree
    Sticker.FLOWER -> R.drawable.sticker_flower
    Sticker.FLAG -> R.drawable.sticker_flag
    Sticker.MOON -> R.drawable.sticker_moon
    Sticker.GIFT -> R.drawable.sticker_gift
    Sticker.BOAT -> R.drawable.sticker_boat
    Sticker.CAMERA -> R.drawable.sticker_camera
    Sticker.CAT -> R.drawable.sticker_cat
    Sticker.CLOVER -> R.drawable.sticker_clover
}

val digits = FontFamily(Font(R.font.outfit_semibold, FontWeight.SemiBold))
val cardShape = RoundedCornerShape(21.dp)
val coverShape = RoundedCornerShape(26.dp)
val Blue = Color(0xFF216FF1)

private val light = lightColorScheme(
    primary = Blue, onPrimary = Color.White, primaryContainer = Color(0xFFE5EFFF),
    onPrimaryContainer = Color(0xFF104DAE),
    background = Color(0xFFF4F7FB), onBackground = Color(0xFF152339),
    surface = Color.White, onSurface = Color(0xFF152339),
    surfaceVariant = Color(0xFFF0F4F9), onSurfaceVariant = Color(0xFF64748A),
    outline = Color(0xFF8493A7), outlineVariant = Color(0xFFE7ECF3),
    secondary = Color(0xFFCB592C), tertiary = Color(0xFF087E6E),
    error = Color(0xFFC63746)
)
private val dark = darkColorScheme(
    primary = Color(0xFF89B7FF), onPrimary = Color(0xFF102B4C), primaryContainer = Color(0xFF213B60),
    onPrimaryContainer = Color(0xFFB5D3FF),
    background = Color(0xFF101823), onBackground = Color(0xFFF2F5FD),
    surface = Color(0xFF1B2636), onSurface = Color(0xFFF2F5FD),
    surfaceVariant = Color(0xFF253346), onSurfaceVariant = Color(0xFFABBAD0),
    outline = Color(0xFF91A5BE), outlineVariant = Color(0xFF2A3A50),
    secondary = Color(0xFFFFAB83), tertiary = Color(0xFF67DCC5),
    error = Color(0xFFFF8994)
)
val colors: ColorScheme @Composable get() = MaterialTheme.colorScheme
val edge: Dp @Composable get() = if (LocalSmall.current) 14.dp else 20.dp
val LocalSmall = staticCompositionLocalOf { false }
val LocalShort = staticCompositionLocalOf { false }

@Composable fun IsleTheme(appearance: Appearance, motion: MotionStyle = MotionStyle.LIVE, content: @Composable () -> Unit) {
    val night = when (appearance) {
        Appearance.DARK -> true
        Appearance.LIGHT -> false
        Appearance.AUTO -> isSystemInDarkTheme()
    }
    MaterialTheme(colorScheme = if (night) dark else light) {
        MotionProvider(motion) { CompositionLocalProvider(LocalContentColor provides colors.onSurface, content = content) }
    }
}

// Artwork is decorative. Keep its accompanying content readable but within the safe sky region.
@Composable fun artworkSp(value: Float) = with(LocalDensity.current) { value.dp.toSp() }

@Composable fun Glyph(@DrawableRes icon: Int, size: Dp = 22.dp, tint: Color = colors.onSurface) {
    Icon(painterResource(icon), null, Modifier.size(size), tint)
}

@Composable fun GlyphButton(@DrawableRes icon: Int, description: String, modifier: Modifier = Modifier,
                            tint: Color = colors.onSurface, size: Dp = 23.dp, action: () -> Unit) {
    IconButton(action, modifier.semantics { contentDescription = description }) { Glyph(icon, size, tint) }
}

@Composable fun StickerImage(sticker: Sticker, size: Dp, modifier: Modifier = Modifier) {
    Image(painterResource(sticker.art), null, modifier.size(size), contentScale = ContentScale.Fit)
}

@Composable fun Modifier.pressable(label: String? = null, hold: (() -> Unit)? = null, action: () -> Unit): Modifier {
    val source = remember { MutableInteractionSource() }
    val down by source.collectIsPressedAsState()
    val scale by animateFloatAsState(if (down && LocalMotion.current.scenes) .976f else 1f,
        spring(dampingRatio = .84f, stiffness = 905f), label = "轻按")
    return graphicsLayer { scaleX = scale; scaleY = scale }
        .combinedClickable(interactionSource = source, indication = ripple(), role = Role.Button, onClickLabel = label,
            onLongClick = hold, onLongClickLabel = if (hold != null) "快捷操作" else null, onClick = action)
}

fun Day.coverInk(): Color = if (photo != null) (if (frame.light) Color(0xFF14283F) else Color.White) else cover.ink
fun Day.coverInkArgb(): Int = if (photo != null) (if (frame.light) 0xFF14283F.toInt() else android.graphics.Color.WHITE) else cover.ink.toArgb()

@Composable fun Primary(text: String, modifier: Modifier = Modifier, enabled: Boolean = true,
                        icon: Int? = null, action: () -> Unit) {
    Button(onClick = action, modifier = modifier.heightIn(min = 52.dp), enabled = enabled,
        shape = RoundedCornerShape(18.dp), colors = ButtonDefaults.buttonColors(containerColor = colors.primary, contentColor = colors.onPrimary)) {
        if (icon != null) {
            Glyph(icon, 19.dp, colors.onPrimary)
            Spacer(Modifier.width(7.dp))
        }
        Text(text, fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
    }
}

@Composable fun Caption(
    text: String,
    modifier: Modifier = Modifier,
    color: Color = colors.onSurfaceVariant,
    textAlign: TextAlign? = null,
    maxLines: Int = Int.MAX_VALUE,
    overflow: TextOverflow = TextOverflow.Clip
) {
    Text(text, modifier, color, fontSize = 13.sp, lineHeight = 20.sp,
        textAlign = textAlign, maxLines = maxLines, overflow = overflow)
}

@Composable fun Bar(title: String, back: () -> Unit, trailing: (@Composable RowScope.() -> Unit)? = null) {
    Box(Modifier.fillMaxWidth().heightIn(min = 62.dp).padding(horizontal = 6.dp), contentAlignment = Alignment.Center) {
        GlyphButton(R.drawable.ic_chevron_left, "返回", Modifier.align(Alignment.CenterStart), size = 28.dp, action = back)
        Text(title, Modifier.padding(horizontal = if (trailing != null) 96.dp else 56.dp), fontSize = 18.sp, fontWeight = FontWeight.Bold,
            maxLines = 1, overflow = TextOverflow.Ellipsis)
        if (trailing != null) Row(Modifier.align(Alignment.CenterEnd), verticalAlignment = Alignment.CenterVertically, content = trailing)
    }
}

@Composable fun BlockTitle(text: String) {
    Text(text, Modifier.padding(start = 4.dp, top = 18.dp, bottom = 10.dp),
        color = colors.onSurfaceVariant, fontSize = 14.sp, fontWeight = FontWeight.Medium)
}

@Composable fun Group(
    modifier: Modifier = Modifier,
    contentPadding: PaddingValues = PaddingValues(0.dp),
    content: @Composable ColumnScope.() -> Unit
) {
    Column(
        modifier.fillMaxWidth().clip(cardShape).background(colors.surface).padding(contentPadding),
        content = content
    )
}

@Composable fun Rule(start: Dp = 50.dp) {
    HorizontalDivider(Modifier.padding(start = start, end = 17.dp), DividerDefaults.Thickness, colors.outlineVariant)
}

@Composable fun ActionRow(icon: Int, title: String, value: String? = null,
                          tint: Color = colors.onSurface, checked: Boolean? = null, action: (() -> Unit)? = null) {
    val extra = if (action == null) Modifier else if (checked == null) Modifier.clickable(onClick = action)
        else Modifier.toggleable(checked, role = Role.Switch) { action() }
    Row(Modifier.fillMaxWidth().then(extra).heightIn(min = 59.dp).padding(horizontal = 17.dp, vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically) {
        Glyph(icon, 20.dp, if (tint == colors.onSurface) colors.onSurfaceVariant else tint)
        Spacer(Modifier.width(12.dp))
        val stack = value != null && LocalDensity.current.fontScale > 1.25f &&
            (title.length + value.length > 12 || title.length >= 6)
        if (stack) {
            Column(Modifier.weight(1f).padding(vertical = 4.dp)) {
                Text(title, color = tint, fontSize = 15.sp, fontWeight = FontWeight.Medium)
                Text(value, color = colors.onSurfaceVariant, fontSize = 14.sp)
            }
        } else {
            Text(title, color = tint, fontSize = 15.sp, fontWeight = FontWeight.Medium,
                modifier = if (value == null) Modifier.weight(1f) else Modifier.widthIn(max = 136.dp))
            Spacer(Modifier.width(8.dp))
            if (value != null) {
                Text(value, Modifier.weight(1f), color = colors.onSurfaceVariant, fontSize = 14.sp,
                    maxLines = 3, overflow = TextOverflow.Ellipsis, textAlign = TextAlign.End)
            }
        }
        if (checked != null) Switch(checked, null)
        else if (action != null) {
            Spacer(Modifier.width(5.dp))
            Glyph(R.drawable.ic_chevron_right, 17.dp, colors.outline)
        }
    }
}

@Composable fun EmptyView(title: String, subtitle: String, sticker: Sticker = Sticker.GULL,
                          button: String? = null, action: () -> Unit = {}) {
    Column(Modifier.fillMaxWidth().padding(vertical = 28.dp, horizontal = 18.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        StickerImage(sticker, 72.dp)
        Spacer(Modifier.height(12.dp))
        Text(title, fontSize = 18.sp, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center)
        Spacer(Modifier.height(6.dp))
        Text(subtitle, fontSize = 14.sp, color = colors.onSurfaceVariant, textAlign = TextAlign.Center, lineHeight = 22.sp)
        if (button != null) {
            Spacer(Modifier.height(18.dp))
            Primary(button, icon = R.drawable.ic_plus, action = action)
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable fun Sheet(title: String, onClose: () -> Unit, footer: (@Composable () -> Unit)? = null,
                      content: @Composable ColumnScope.() -> Unit) {
    ModalBottomSheet(onDismissRequest = onClose, containerColor = colors.surface,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        dragHandle = { BottomSheetDefaults.DragHandle(color = colors.outlineVariant) },
        shape = RoundedCornerShape(topStart = 30.dp, topEnd = 30.dp)) {
        val body = if (footer == null) Modifier else Modifier.weight(1f, fill = false)
        Column(body.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp)
            .padding(bottom = if (footer == null) 24.dp else 0.dp)) {
            Text(title, fontSize = 19.sp, fontWeight = FontWeight.Bold, modifier = Modifier.padding(bottom = 12.dp))
            content()
        }
        if (footer != null) {
            Box(Modifier.fillMaxWidth().padding(start = 20.dp, end = 20.dp, top = 12.dp,
                bottom = if (LocalShort.current) 12.dp else 24.dp)) { footer() }
        }
    }
}

@Composable fun <T> ChoiceSheet(title: String, options: List<T>, selected: T, text: (T) -> String,
                           onClose: () -> Unit, choose: (T) -> Unit) {
    Sheet(title, onClose) {
        options.forEach { item ->
            val active = selected == item
            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp))
                .background(if (active) colors.primaryContainer else Color.Transparent)
                .clickable { choose(item); onClose() }.heightIn(min = 56.dp).padding(horizontal = 16.dp),
                verticalAlignment = Alignment.CenterVertically) {
                Text(text(item), Modifier.weight(1f), fontSize = 16.sp, color = if (active) colors.primary else colors.onSurface)
                if (active) Glyph(R.drawable.ic_check, tint = colors.primary)
            }
        }
    }
}

@Composable fun Confirm(title: String, detail: String, yes: String, dismiss: () -> Unit,
                        danger: Boolean = false, accept: () -> Unit) {
    AlertDialog(onDismissRequest = dismiss, containerColor = colors.surface,
        title = { Text(title, fontWeight = FontWeight.Bold, fontSize = 20.sp) },
        text = { Text(detail, fontSize = 15.sp, lineHeight = 23.sp, color = colors.onSurfaceVariant) },
        confirmButton = { TextButton(onClick = accept) { Text(yes, color = if (danger) colors.error else colors.primary) } },
        dismissButton = { TextButton(onClick = dismiss) { Text("取消", color = colors.onSurfaceVariant) } })
}

@Composable internal fun ThumbnailArt(
    cover: Cover,
    modifier: Modifier,
    alignment: Alignment = Alignment.Center,
    contentScale: ContentScale = ContentScale.Crop,
) {
    val image = rememberThumbnail(cover)
    if (image == null) {
        val paper = if (cover.ink.luminance() < .5f) Color.White else Color(0xFF152237)
        Box(modifier.background(lerp(paper, cover.reflection, .16f)))
    } else {
        Image(remember(image) { image.asImageBitmap() }, null, modifier,
            alignment = alignment, contentScale = contentScale)
    }
}

@Composable fun PhotoOrArt(day: Day, modifier: Modifier, stretch: Boolean = true,
                          tile: Boolean = false, adjust: ((PhotoFrame) -> Unit)? = null) {
    val image = rememberArtwork(day, tile)
    if (day.photo != null && image != null) {
        val paint = remember { android.graphics.Paint(android.graphics.Paint.FILTER_BITMAP_FLAG) }
        val current by rememberUpdatedState(day.frame)
        val action by rememberUpdatedState(adjust)
        val gestures = if (adjust == null) Modifier else Modifier.pointerInput(image) {
            var frame = current
            detectTransformGestures { center, pan, zoom, _ ->
                if (current != frame) frame = current
                frame = frame.transform(image.width, image.height, size.width.toFloat(), size.height.toFloat(),
                    center.x, center.y, pan.x, pan.y, zoom)
                action?.invoke(frame)
            }
        }
        val scrim = if (day.frame.light) {
            Brush.horizontalGradient(listOf(Color(0xD8F7FAFF), Color(0x8AF7FAFF), Color(0x1CF7FAFF)))
        } else {
            Brush.horizontalGradient(listOf(Color(0xC9040D1A), Color(0x64061326), Color(0x25030D20)))
        }
        Box(modifier.then(gestures).clip(androidx.compose.ui.graphics.RectangleShape)) {
            Canvas(Modifier.fillMaxSize()) {
                drawIntoCanvas { it.nativeCanvas.drawFramedPhoto(image, day.frame, size.width, size.height, paint) }
            }
            Box(Modifier.fillMaxSize().background(scrim))
        }
    } else {
        val fit = when {
            tile -> ContentScale.Fit
            stretch -> ContentScale.FillBounds
            else -> ContentScale.Crop
        }
        if (day.photo != null && image == null) {
            Box(modifier.background(Color(0xFF293B56)))
        } else {
            val focus = if (tile) Alignment.TopEnd else Alignment.Center
            val dim = colors.background.luminance() < .5f && day.cover.ink.luminance() < .5f
            val paper = if (!tile) Color.Transparent else remember(image, day.cover) {
                val light = day.cover.ink.luminance() < .5f
                val base = if (light) Color.White else Color.Black
                val sample = if (image != null) Color(image.getPixel(image.width / 5, image.height / 3)) else base
                lerp(sample, base, if (light) .12f else .09f)
            }
            Box(if (tile) modifier.background(paper) else modifier) {
                if (image != null) Image(remember(image) { image.asImageBitmap() }, null, Modifier.fillMaxSize(),
                    alignment = focus, contentScale = fit)
                else ThumbnailArt(day.cover, Modifier.fillMaxSize(), alignment = focus, contentScale = fit)
                if (tile) {
                    // The focal point stays clear in the upper right. Fade
                    // into the sampled paper only behind the count and date.
                    val backing = remember(paper) {
                        val clear = paper.copy(alpha = 0f)
                        Modifier.background(Brush.horizontalGradient(
                            0f to paper.copy(alpha = .10f), .40f to paper.copy(alpha = .24f),
                            .53f to paper.copy(alpha = .89f), .71f to clear,
                        )).background(Brush.verticalGradient(
                            .50f to clear, .65f to paper.copy(alpha = .89f), .77f to paper, 1f to paper,
                        ))
                    }
                    Box(Modifier.fillMaxSize().then(backing))
                }
                if (dim) Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha = .07f)))
            }
        }
    }
}
