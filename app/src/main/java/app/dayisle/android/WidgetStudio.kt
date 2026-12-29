package app.dayisle.android

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.Intent
import android.graphics.drawable.AnimatedVectorDrawable
import android.widget.ImageView
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.Crossfade
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.*
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.*
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.compose.LifecycleResumeEffect
import kotlinx.coroutines.*

@Composable fun WidgetStudio(
    initial: WidgetSpec, back: () -> Unit, configure: ((WidgetSpec) -> Unit)? = null
) {
    val ctx = LocalContext.current
    val db = LocalLibrary.current
    val today = LocalToday.current
    var kind by rememberSaveable { mutableStateOf(initial.style) }
    var chosen by rememberSaveable { mutableStateOf(initial.dayId) }
    var tone by rememberSaveable { mutableStateOf(initial.tone) }
    var cover by rememberSaveable { mutableStateOf(initial.cover) }
    var motion by rememberSaveable { mutableStateOf(initial.motion) }
    var scenic by rememberSaveable { mutableStateOf(initial.scenic) }
    var agendaScope by rememberSaveable { mutableStateOf(initial.agendaScope) }
    var choosingScope by rememberSaveable { mutableStateOf(false) }
    var showCovers by rememberSaveable { mutableStateOf(false) }
    var selecting by rememberSaveable { mutableStateOf(false) }
    var managing by rememberSaveable { mutableStateOf(false) }
    var pinning by remember { mutableStateOf(false) }
    val id = if (kind == WidgetStyle.AGENDA) null else chosen
    val allowCover = kind == WidgetStyle.SCENE || (kind == WidgetStyle.MINI && scenic)
    // The still image is deliberately independent of playback preferences.
    val paper = WidgetSpec(kind, tone, id, if (allowCover) cover else null,
        scenic = kind == WidgetStyle.MINI && scenic, agendaScope = agendaScope)
    val spec = if (paper.showsCover) paper.copy(motion = motion) else paper
    val counts = remember(paper, db, today) { paper.counts(db, today) }
    val illustrated = counts.firstOrNull()?.day?.takeIf { paper.showsCover && it.photo == null }
    val style = LocalMotion.current
    val glow by animateColorAsState(illustrated?.cover?.reflection ?: Color(0xff82b7ff),
        tween(style.duration(340)), label = "桌面底色")
    val current = if (id == null) "跟随首页封面" else db[id]?.title ?: "重新选择"
    Column(Modifier.fillMaxSize()) {
        Bar(if (configure == null) "桌面小组件" else "编辑小组件", back) {
            if (configure == null) {
                TextButton(onClick = { managing = true }) { Text("管理", fontWeight = FontWeight.SemiBold, fontSize = 15.sp) }
            }
        }
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = edge).padding(bottom = 25.dp)) {
            Box(Modifier.fillMaxWidth().clip(coverShape).background(
                Brush.linearGradient(if (colors.background.luminance() < .5f)
                    listOf(lerp(Color(0xFF253346), glow, .24f), Color(0xFF23354F))
                else listOf(lerp(Color.White, glow, .28f), Color(0xFFDBE8FA)))), contentAlignment = Alignment.Center) {
                Canvas(Modifier.matchParentSize()) {
                    val gap = 19.dp.toPx()
                    for (x in 0..(size.width / gap).toInt()) for (y in 0..(size.height / gap).toInt()) {
                        drawCircle(Color.White.copy(alpha = .57f), 1.dp.toPx(), Offset(x * gap + gap / 2, y * gap + gap / 2))
                    }
                }
                BoxWithConstraints(Modifier.fillMaxWidth().padding(18.dp), contentAlignment = Alignment.Center) {
                    val scale = (maxWidth.value / 344f).coerceAtMost(1.28f)
                    Crossfade(paper to counts, Modifier.fillMaxWidth().height((224 * scale).dp),
                        animationSpec = tween(style.duration(220)), label = "桌面预览") { (option, events) ->
                        val format = option.style
                        val bitmap by produceState<Pair<ImageBitmap, ImageBitmap?>?>(null, option, events) {
                            value = withContext(Dispatchers.Default) {
                                val scene = events.firstOrNull()?.takeIf { option.showsCover && it.day.photo == null }
                                val art = WidgetArt.draw(ctx, option, events, preview = true,
                                    separateCaption = scene != null).asImageBitmap()
                                val text = scene?.let {
                                    if (format == WidgetStyle.MINI)
                                        WidgetArt.miniCaption(ctx, it, art.width, art.height).asImageBitmap()
                                    else Banner.caption(ctx, it, it.day.coverInkArgb(), art.width).asImageBitmap()
                                }
                                art to text
                            }
                        }
                        Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                            bitmap?.let { (art, caption) ->
                                Box(Modifier.size((format.width * scale).dp, (format.height * scale).dp)
                                    .shadow(7.dp, RoundedCornerShape((22 * scale).dp), clip = true,
                                        ambientColor = Color(0x40133159), spotColor = Color(0x45133159))) {
                                    Image(art, format.title + "小组件预览", Modifier.matchParentSize(),
                                        contentScale = ContentScale.Fit)
                                    val day = events.firstOrNull()?.day
                                    val square = format == WidgetStyle.MINI
                                    if (caption != null && day != null) {
                                        if (style.scenes && motion != WidgetMotion.OFF) {
                                            PreviewBreeze(day.cover, motion, square, caption, scale)
                                        } else {
                                            CaptionLayer(caption)
                                            if (square) Image(painterResource(day.sticker.art), null,
                                                Modifier.align(Alignment.TopEnd)
                                                    .padding(top = (WidgetArt.MINI_ICON_TOP * scale).dp,
                                                        end = (WidgetArt.MINI_ICON_END * scale).dp)
                                                    .size((WidgetArt.MINI_ICON * scale).dp))
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if (configure == null) {
                Spacer(Modifier.height(14.dp))
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    WidgetStyle.entries.forEach { item ->
                        val active = kind == item
                        val shape = RoundedCornerShape(17.dp)
                        val ink = if (active) colors.primary else colors.onSurface
                        Column(Modifier.weight(1f).clip(shape)
                            .background(if (active) colors.primaryContainer else colors.surface)
                            .then(if (active) Modifier.border(1.5.dp, colors.primary, shape) else Modifier)
                            .selectable(active, role = Role.Tab) { kind = item }.padding(vertical = 12.dp),
                            horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(item.title, fontSize = 15.sp, fontWeight = FontWeight.Bold, color = ink,
                                maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(item.grid, fontSize = 12.sp, color = if (active) ink else colors.onSurfaceVariant,
                                maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    }
                }
            } else {
                Spacer(Modifier.height(12.dp))
                Caption("${kind.title}  ·  ${kind.grid}", Modifier.align(Alignment.CenterHorizontally))
            }
            Spacer(Modifier.height(20.dp))
            if (kind != WidgetStyle.AGENDA) {
                Group {
                    ActionRow(R.drawable.ic_calendar_heart, "显示日子", current) { selecting = true }
                    if (kind == WidgetStyle.MINI) {
                        Rule()
                        ActionRow(R.drawable.ic_palette, "使用封面背景", checked = scenic) { scenic = !scenic }
                    }
                    if (allowCover && counts.isNotEmpty()) {
                        Rule()
                        ActionRow(R.drawable.ic_palette, "组件封面", cover?.label ?: "跟随日子") { showCovers = true }
                    }
                }
                if (illustrated != null) {
                    WidgetMotionOptions(motion) { motion = it }
                } else {
                    Caption(when {
                        !paper.showsCover -> "轻点小组件，打开这个日子的详情。"
                        counts.firstOrNull()?.day?.photo != null -> "照片保持静止。只为这张卡片换一幅插画，就能开启桌面动效。"
                        else -> "可为这张小组件单独换图，首页的封面会保留。"
                    }, Modifier.padding(top = 9.dp, start = 4.dp))
                }
            } else {
                Group { ActionRow(R.drawable.ic_calendar_days, "即将到来", agendaScope.label) { choosingScope = true } }
                Caption("拉高组件可显示最多 5 个日子，轻点任一行查看详情。", Modifier.padding(start = 4.dp, top = 9.dp))
            }
            if (kind != WidgetStyle.SCENE && !(kind == WidgetStyle.MINI && scenic)) {
                BlockTitle("卡片颜色")
                Column(verticalArrangement = Arrangement.spacedBy(9.dp)) {
                    WidgetTone.entries.chunked(2).forEach { row ->
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            row.forEach { option ->
                                val active = tone == option
                                val shape = RoundedCornerShape(15.dp)
                                val isAuto = option == WidgetTone.AUTO
                                val swatchPaper = if (isAuto) colors.surface else Color(option.paper)
                                val swatchInk = if (isAuto) colors.onSurface else Color(option.ink)
                                val swatchAccent = if (isAuto) colors.primary else Color(option.accent)
                                Row(Modifier.weight(1f).clip(shape).background(swatchPaper)
                                    .border(if (active) 2.dp else 1.dp, if (active) colors.primary else colors.outlineVariant, shape)
                                    .selectable(active, role = Role.RadioButton) { tone = option }
                                    .heightIn(min = 50.dp).padding(horizontal = 8.dp), verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.Center) {
                                    if (active) {
                                        Glyph(R.drawable.ic_check, 16.dp, swatchAccent)
                                        Spacer(Modifier.width(4.dp))
                                    }
                                    Text(option.label, fontSize = 14.sp, color = swatchInk, fontWeight = FontWeight.Medium,
                                        maxLines = 1, overflow = TextOverflow.Ellipsis)
                                }
                            }
                        }
                    }
                }
            }
        }
        val enabled = id == null || counts.isNotEmpty()
        if (configure == null) WidgetAdd(spec, enabled)
        else {
            Primary("保存小组件", Modifier.fillMaxWidth().padding(horizontal = edge, vertical = 12.dp),
                enabled = !pinning && enabled, icon = R.drawable.ic_check) {
                pinning = true
                configure(spec)
            }
        }
    }
    if (configure == null) {
        val nav = LocalNav.current
        val reconfigure = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) {
            if (it.resultCode == Activity.RESULT_OK) nav.message("桌面小组件已更新")
        }
        if (managing) PlacedWidgets({ managing = false }) { widget ->
            managing = false
            reconfigure.launch(Intent(ctx, WidgetSetup::class.java).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widget.id))
        }
    }
    if (choosingScope) ChoiceSheet("清单范围", AgendaScope.entries, agendaScope, { it.label }, { choosingScope = false }) {
        agendaScope = it
    }
    if (selecting) Sheet("显示日子", { selecting = false }) {
        val all = remember(db, today) { visibleCounts(db.days, today, db.prefs.order, db.prefs.holidays) }
        LazyColumn(Modifier.heightIn(max = 405.dp)) {
            item {
                ActionRow(R.drawable.ic_house, "跟随首页封面", tint = if (chosen == null) colors.primary else colors.onSurface) {
                    chosen = null; selecting = false
                }
                Rule(12.dp)
            }
            items(all, key = { it.day.id }) { count ->
                DayRow(count) { chosen = count.day.id; selecting = false }
            }
        }
    }
    if (showCovers && allowCover) {
        val original = spec.copy(cover = null).counts(db, today).firstOrNull()
        if (original != null) CoverGallery(original, cover, { showCovers = false }, allowFollow = true) {
            cover = it
            showCovers = false
        }
    }
}

@Composable private fun BoxScope.CaptionLayer(caption: ImageBitmap) {
    Image(caption, null, Modifier.matchParentSize(), contentScale = ContentScale.Fit, alignment = Alignment.TopStart)
}

/** The preview uses exactly the vector resource that the launcher will draw. */
@Composable private fun BoxScope.PreviewBreeze(cover: Cover, mode: WidgetMotion, square: Boolean,
                                              caption: ImageBitmap, scale: Float) {
    val ctx = LocalContext.current
    val drawing = cover.widgetDrawing
    val vector = key(ctx, drawing.art) {
        produceState<AnimatedVectorDrawable?>(null) {
            value = withContext(Dispatchers.Default) {
                ctx.resources.getDrawable(drawing.art, null)?.mutate() as? AnimatedVectorDrawable
            }
        }.value
    }
    if (vector == null) {
        CaptionLayer(caption)
        return
    }
    val bounds = if (square) Modifier.align(Alignment.CenterEnd).fillMaxWidth(.94f).aspectRatio(1.5f)
        else Modifier.matchParentSize()
    AndroidView(factory = { ImageView(it) }, update = {
        it.scaleType = if (square) ImageView.ScaleType.FIT_END else ImageView.ScaleType.CENTER_CROP
        it.setImageDrawable(vector)
    }, modifier = bounds)
    LifecycleResumeEffect(vector, mode) {
        if (mode == WidgetMotion.HOME) vector.start()
        onPauseOrDispose { vector.stop(); vector.reset() }
    }
    CaptionLayer(caption)
    val anchor = when {
        square -> Modifier.align(Alignment.TopEnd).size(50.dp)
        cover.actionBelowDate -> Modifier.align(Alignment.BottomStart).padding(start = 10.dp)
        else -> Modifier.align(Alignment.TopEnd).padding(top = 2.dp, end = 2.dp)
    }
    IconButton(onClick = { vector.reset(); vector.start() }, modifier = anchor) {
        val icon = if (square) {
            val side = WidgetArt.MINI_ICON * scale
            Modifier.offset(x = (25 - WidgetArt.MINI_ICON_END * scale - side / 2).dp,
                y = (WidgetArt.MINI_ICON_TOP * scale + side / 2 - 25).dp).size(side.dp)
        } else Modifier
        Image(painterResource(R.drawable.widget_spark), stringResource(R.string.widget_replay), icon)
    }
}

@Composable private fun WidgetMotionOptions(current: WidgetMotion, choose: (WidgetMotion) -> Unit) {
    val limits = LocalMotionLimits.current
    val modes = WidgetMotion.entries
    val hint = when {
        current == WidgetMotion.OFF -> "这张卡片保持静止，轻点卡片可打开日子。"
        limits.saving -> "省电模式下暂停播放，退出后随组件刷新恢复。"
        !limits.enabled -> "系统动画已关闭，组件暂时保持静止。"
        !LocalMotion.current.scenes -> "在「设置 → 动效」选择「灵动」后生效。"
        current == WidgetMotion.TAP -> "只在轻点星光时播放一次，平时保持静止。"
        else -> "回到桌面时播放一次，约 3.6 秒。轻点星光可以重播。"
    }
    Spacer(Modifier.height(14.dp))
    Group {
        Row(Modifier.padding(start = 17.dp, top = 14.dp, end = 17.dp), verticalAlignment = Alignment.CenterVertically) {
            Glyph(R.drawable.ic_sparkles, 20.dp, colors.onSurfaceVariant)
            Spacer(Modifier.width(12.dp))
            Text("桌面动效", fontSize = 15.sp, fontWeight = FontWeight.Medium)
        }
        Box(Modifier.fillMaxWidth().padding(horizontal = 13.dp, vertical = 11.dp)
            .background(colors.surfaceVariant, RoundedCornerShape(16.dp)).padding(4.dp)) {
            SlidingSelection(current.ordinal, modes.size)
            Row(Modifier.fillMaxWidth().selectableGroup().height(IntrinsicSize.Min)) {
                modes.forEach { option ->
                    val active = option == current
                    Box(Modifier.weight(1f).fillMaxHeight().heightIn(min = 42.dp).clip(RoundedCornerShape(13.dp))
                        .selectable(active, role = Role.RadioButton) { choose(option) }.padding(vertical = 7.dp),
                        contentAlignment = Alignment.Center) {
                        Text(option.title, fontSize = 14.sp, lineHeight = 20.sp, textAlign = TextAlign.Center,
                            color = if (active) colors.primary else colors.onSurfaceVariant,
                            fontWeight = if (active) FontWeight.SemiBold else FontWeight.Medium)
                    }
                }
            }
        }
        Caption(hint, Modifier.padding(start = 17.dp, end = 17.dp, bottom = 15.dp))
    }
}

// Some launchers do not offer the standard long-press edit affordance.
@Composable private fun PlacedWidgets(close: () -> Unit, edit: (PlacedWidget) -> Unit) {
    val ctx = LocalContext.current
    val library = LocalLibrary.current
    val today = LocalToday.current
    val installed by produceState<List<PlacedWidget>?>(null) {
        value = withContext(Dispatchers.IO) { DayWidget.installed(ctx) }
    }
    Sheet("已添加的小组件", close) {
        val cards = installed
        when {
            cards == null -> LinearProgressIndicator(Modifier.fillMaxWidth())
            cards.isEmpty() -> EmptyView("桌面还没有小组件", "先挑一款添加到桌面，之后可以在这里更换日子和配色。",
                Sticker.GULL, "挑选小组件", close)
            else -> {
                Caption("点按一张卡片进行编辑。要移除小组件，请在桌面长按它。", Modifier.padding(bottom = 8.dp))
                LazyColumn(Modifier.heightIn(max = 430.dp)) {
                    itemsIndexed(cards, key = { _, w -> w.id }) { index, w ->
                        val spec = w.spec
                        val style = spec.style
                        val counts = remember(library, today, spec) { spec.counts(library, today) }
                        val art by produceState<ImageBitmap?>(null, spec, counts) {
                            value = withContext(Dispatchers.Default) {
                                WidgetArt.draw(ctx, spec, counts).asImageBitmap()
                            }
                        }
                        val title = when {
                            style == WidgetStyle.AGENDA -> spec.agendaScope.label
                            spec.dayId == null -> "跟随首页封面"
                            else -> counts.firstOrNull()?.day?.title ?: "重新选择日子"
                        }
                        if (index > 0) Rule(100.dp)
                        Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp))
                            .clickable { edit(w) }.heightIn(min = 86.dp).padding(vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically) {
                            Box(Modifier.size(86.dp, 62.dp).clip(RoundedCornerShape(14.dp)).background(colors.surfaceVariant),
                                contentAlignment = Alignment.Center) {
                                art?.let { Image(it, null, Modifier.size(74.dp, 50.dp), contentScale = ContentScale.Fit) }
                            }
                            Spacer(Modifier.width(14.dp))
                            Column(Modifier.weight(1f)) {
                                Text(title, maxLines = 1, overflow = TextOverflow.Ellipsis,
                                    fontWeight = FontWeight.SemiBold, fontSize = 16.sp)
                                val color = when {
                                    style == WidgetStyle.SCENE -> {
                                    val day = counts.firstOrNull()?.day
                                        val art = spec.cover?.let { "  ·  ${it.label}" }.orEmpty()
                                        if (day != null && day.photo == null) "$art  ·  ${spec.motion.title}" else art
                                    }
                                style == WidgetStyle.MINI && spec.scenic -> "  ·  封面背景" +
                                    if (counts.firstOrNull()?.day?.photo == null) "  ·  ${spec.motion.title}" else ""
                                    else -> "  ·  ${spec.tone.label}"
                                }
                                Caption("${style.title}  ${style.grid}$color")
                            }
                            Glyph(R.drawable.ic_chevron_right, 18.dp, colors.onSurfaceVariant)
                        }
                    }
                }
            }
        }
    }
}
