package app.dayisle.android

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.Intent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.*
import kotlinx.coroutines.*

@Composable fun WidgetStudio(
    initial: WidgetSpec, back: () -> Unit, configure: ((WidgetSpec) -> Unit)? = null
) {
    val ctx = LocalContext.current
    val db = LocalLibrary.current
    val today = LocalToday.current
    val scope = rememberCoroutineScope()
    var kind by rememberSaveable { mutableStateOf(initial.style) }
    var chosen by rememberSaveable { mutableStateOf(initial.dayId) }
    var tone by rememberSaveable { mutableStateOf(initial.tone) }
    var selecting by rememberSaveable { mutableStateOf(false) }
    var guide by rememberSaveable { mutableStateOf(false) }
    var managing by rememberSaveable { mutableStateOf(false) }
    var pinning by remember { mutableStateOf(false) }
    val id = if (kind == WidgetStyle.AGENDA) null else chosen
    val spec = WidgetSpec(kind, tone, id)
    val counts = remember(spec, db, today) { spec.counts(db, today) }
    val current = if (id == null) "跟随首页封面" else db[id]?.title ?: "重新选择"
    val canPin = remember { DayWidget.canPin(ctx) }
    val button = when {
        configure != null -> "保存小组件"
        canPin -> "添加到桌面"
        else -> "查看添加步骤"
    }
    Column(Modifier.fillMaxSize()) {
        Bar(if (configure == null) "桌面小组件" else "编辑小组件", back) {
            if (configure == null) {
                TextButton(onClick = { managing = true }) { Text("管理", fontWeight = FontWeight.SemiBold, fontSize = 15.sp) }
            }
        }
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = edge).padding(bottom = 25.dp)) {
            Box(Modifier.fillMaxWidth().clip(coverShape).background(
                Brush.linearGradient(if (colors.background.luminance() < .5f) listOf(Color(0xFF31455C), Color(0xFF4C6680))
                    else listOf(Color(0xFFE0ECFF), Color(0xFFCDDDF3)))), contentAlignment = Alignment.Center) {
                Canvas(Modifier.matchParentSize()) {
                    val gap = 19.dp.toPx()
                    for (x in 0..(size.width / gap).toInt()) for (y in 0..(size.height / gap).toInt()) {
                        drawCircle(Color.White.copy(alpha = .57f), 1.dp.toPx(), Offset(x * gap + gap / 2, y * gap + gap / 2))
                    }
                }
                BoxWithConstraints(Modifier.fillMaxWidth().padding(18.dp), contentAlignment = Alignment.Center) {
                    val scale = (maxWidth.value / 344f).coerceAtMost(1.28f)
                    Crossfade(spec to counts, Modifier.fillMaxWidth().height((224 * scale).dp),
                        animationSpec = tween(220), label = "桌面预览") { (option, events) ->
                        val style = option.style
                        val bitmap by produceState<ImageBitmap?>(null, option, events) {
                            value = withContext(Dispatchers.Default) {
                                WidgetArt.draw(ctx, option, events, preview = true).asImageBitmap()
                            }
                        }
                        Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                            bitmap?.let { art ->
                                Image(art, style.title + "小组件预览",
                                    Modifier.size((style.width * scale).dp, (style.height * scale).dp)
                                        .shadow(7.dp, RoundedCornerShape((22 * scale).dp), clip = false,
                                            ambientColor = Color(0x40133159), spotColor = Color(0x45133159)),
                                    contentScale = ContentScale.FillBounds)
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
                            Text(item.title, fontSize = 15.sp, fontWeight = FontWeight.Bold, color = ink)
                            Text(item.grid, fontSize = 12.sp, color = if (active) ink else colors.onSurfaceVariant)
                        }
                    }
                }
            } else {
                Spacer(Modifier.height(12.dp))
                Caption("${kind.title}  ·  ${kind.grid}", Modifier.align(Alignment.CenterHorizontally))
            }
            Spacer(Modifier.height(20.dp))
            if (kind != WidgetStyle.AGENDA) {
                Group { ActionRow(R.drawable.ic_calendar_heart, "显示日子", current) { selecting = true } }
                Caption(if (kind == WidgetStyle.SCENE) "随所选日子显示插画或照片，轻点小组件查看详情。"
                    else "轻点小组件，打开这个日子的详情。", Modifier.padding(top = 9.dp, start = 4.dp))
            } else {
                Group { ActionRow(R.drawable.ic_calendar_days, "即将到来", "最近 3 个日子") }
                Caption("按日期自动更新，轻点任一行查看详情。", Modifier.padding(start = 4.dp, top = 9.dp))
            }
            if (kind != WidgetStyle.SCENE) {
                BlockTitle("卡片颜色")
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    WidgetTone.entries.forEach { option ->
                        val active = tone == option
                        val shape = RoundedCornerShape(15.dp)
                        Row(Modifier.weight(1f).clip(shape).background(Color(option.paper))
                            .border(if (active) 2.dp else 1.dp, if (active) colors.primary else colors.outlineVariant, shape)
                            .selectable(active, role = Role.RadioButton) { tone = option }
                            .heightIn(min = 52.dp), verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.Center) {
                            if (active) {
                                Glyph(R.drawable.ic_check, 16.dp, Color(option.accent))
                                Spacer(Modifier.width(4.dp))
                            }
                            Text(option.label, fontSize = 14.sp, color = Color(option.ink), fontWeight = FontWeight.Medium)
                        }
                    }
                }
            }
            if (configure == null && canPin) {
                TextButton(onClick = { guide = true }, modifier = Modifier.padding(top = 7.dp).align(Alignment.CenterHorizontally)) {
                    Text("如何从桌面手动添加？", color = colors.onSurfaceVariant, fontSize = 13.sp)
                }
            }
        }
        Box(Modifier.fillMaxWidth().padding(horizontal = edge, vertical = 12.dp)) {
            Primary(button, Modifier.fillMaxWidth(), enabled = !pinning && (id == null || counts.isNotEmpty()),
                icon = if (configure == null) R.drawable.ic_plus else R.drawable.ic_check) {
                when {
                    configure != null -> { pinning = true; configure(spec) }
                    !canPin -> guide = true
                    else -> scope.launch {
                        pinning = true
                        try { if (!DayWidget.pin(ctx, spec)) guide = true }
                        finally { pinning = false }
                    }
                }
            }
        }
    }
    if (guide) Sheet("从桌面添加", { guide = false }) {
        Text("长按桌面空白处，在小组件列表中找到「日屿」。选择「${kind.title}」${kind.grid}，拖到桌面后选择日子或配色。", lineHeight = 25.sp)
        Spacer(Modifier.height(12.dp))
        Caption("不同桌面上的入口和实际占用格数可能不同。需要调整时，长按已添加的组件。")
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
                            style == WidgetStyle.AGENDA -> "即将到来"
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
                                val color = if (style == WidgetStyle.SCENE) "" else "  ·  ${spec.tone.label}"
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
