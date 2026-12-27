package app.dayisle.android

import android.content.Intent
import android.os.Build
import android.os.SystemClock
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable internal fun WidgetAdd(spec: WidgetSpec, enabled: Boolean) {
    val ctx = LocalContext.current
    val nav = LocalNav.current
    val lifecycle = LocalLifecycleOwner.current.lifecycle
    val scope = rememberCoroutineScope()
    var guide by rememberSaveable { mutableStateOf(false) }
    var supported by remember { mutableStateOf(DayWidget.canPin(ctx)) }
    var requesting by remember { mutableStateOf(false) }
    var previous by rememberSaveable { mutableStateOf<IntArray?>(null) }
    var requestedStyle by rememberSaveable { mutableStateOf(spec.style) }
    var started by rememberSaveable { mutableLongStateOf(0L) }
    var unconfirmed by rememberSaveable(spec.style) { mutableStateOf(false) }

    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) { supported = DayWidget.canPin(ctx) }
    // A successful request only means the launcher accepts requests. A newly
    // bound ID is the evidence for the success message, including after resume.
    LaunchedEffect(previous, lifecycle) {
        val before = previous ?: return@LaunchedEffect
        lifecycle.repeatOnLifecycle(Lifecycle.State.RESUMED) {
            while (true) {
                val elapsed = SystemClock.elapsedRealtime() - started
                if (elapsed !in 0L..600_000L) {
                    previous = null
                    break
                }
                val now = withContext(Dispatchers.IO) { widgetIds(ctx, requestedStyle) }
                if (now?.any { it !in before } == true) {
                    previous = null
                    unconfirmed = false
                    guide = false
                    nav.message("已添加「${requestedStyle.title}」到桌面")
                    break
                }
                if (elapsed > 5_000L) {
                    DayWidget.finishAutomatic(ctx, requestedStyle)
                    unconfirmed = true
                    previous = null
                    break
                }
                delay(400)
            }
        }
    }

    val waiting = requesting || previous != null
    val manual = !supported || unconfirmed
    fun add(fromHome: Boolean) {
        if (requesting) return
        requesting = true
        scope.launch {
            try {
                val before = withContext(Dispatchers.IO) { widgetIds(ctx, spec.style) }
                if (fromHome) {
                    if (before != null) withContext(Dispatchers.IO) { DayWidget.prepareManual(ctx, spec, before) }
                    guide = false
                    val home = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
                        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    runCatching { ctx.startActivity(home) }.onFailure { nav.message("请返回桌面，长按空白处添加") }
                } else if (!DayWidget.pin(ctx, spec, before)) {
                    unconfirmed = true
                    guide = true
                    return@launch
                }
                requestedStyle = spec.style
                started = SystemClock.elapsedRealtime()
                unconfirmed = before == null
                previous = before
            } finally {
                requesting = false
            }
        }
    }

    Column(Modifier.fillMaxWidth().padding(horizontal = edge).padding(bottom = 12.dp),
        horizontalAlignment = Alignment.CenterHorizontally) {
        if (unconfirmed && supported) {
            TextButton(onClick = { unconfirmed = false; add(false) }, enabled = !waiting && enabled) {
                Text("还没看到新组件？再试一次", fontSize = 14.sp)
            }
        } else if (supported) {
            TextButton(onClick = { guide = true }, enabled = !requesting) {
                Glyph(R.drawable.ic_info, 16.dp, colors.onSurfaceVariant)
                Spacer(Modifier.width(6.dp))
                Text("找不到日屿？查看手动添加方法", color = colors.onSurfaceVariant, fontSize = 14.sp)
            }
        }
        Primary(when {
            waiting -> "等待桌面确认…"
            manual -> "查看添加步骤"
            else -> "添加到桌面"
        }, Modifier.fillMaxWidth(), enabled = !waiting && enabled,
            icon = if (waiting) null else if (manual) R.drawable.ic_house else R.drawable.ic_plus) {
            if (manual) guide = true else add(false)
        }
    }
    if (guide) WidgetGuide(spec.style, enabled && !requesting, { guide = false }) { add(true) }
}

@Composable private fun WidgetGuide(style: WidgetStyle, enabled: Boolean, close: () -> Unit, home: () -> Unit) {
    val ctx = LocalContext.current
    var vivo by rememberSaveable {
        mutableStateOf(listOf(Build.MANUFACTURER, Build.BRAND).any {
            it.equals("vivo", true) || it.equals("iQOO", true)
        })
    }
    val registered by produceState<List<WidgetStyle>?>(null) {
        value = withContext(Dispatchers.IO) { registeredStyles(ctx) }
    }
    Sheet("手动添加到桌面", close) {
        Row(Modifier.fillMaxWidth().background(colors.background, RoundedCornerShape(16.dp)).padding(4.dp)) {
            listOf("vivo / iQOO", "其他手机").forEachIndexed { index, label ->
                val active = (index == 0) == vivo
                Box(Modifier.weight(1f).clip(RoundedCornerShape(13.dp))
                    .background(if (active) colors.primaryContainer else colors.background)
                    .selectable(active, role = Role.Tab) { vivo = index == 0 }.heightIn(min = 46.dp),
                    contentAlignment = Alignment.Center) {
                    Text(label, color = if (active) colors.primary else colors.onSurfaceVariant,
                        fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                }
            }
        }
        Spacer(Modifier.height(20.dp))
        if (vivo) {
            GuideStep(1, "长按桌面空白处", "点「组件」或「原子组件」。")
            GuideStep(2, "滑到列表最底部", "打开「更多组件」或「应用挂件」，在应用列表里找「日屿」。顶部搜索可能找不到。")
        } else {
            GuideStep(1, "长按桌面空白处", "打开「小组件」或「桌面插件」。")
            GuideStep(2, "在应用列表找到「日屿」", "有些桌面需要先展开「更多组件」。")
        }
        GuideStep(3, "拖动「${style.title}」到桌面", "请留出 ${style.grid} 的空位。如果弹出编辑页，点「保存小组件」。")
        val styles = registered
        if (styles != null) {
            val text = if (style in styles) "系统已识别 ${styles.size} 款日屿组件。添加后可在右上角「管理」里调整。"
                else "系统暂未识别「${style.title}」。请先打开日屿，再返回桌面查看组件列表。"
            Caption(text, Modifier.fillMaxWidth().background(colors.background, RoundedCornerShape(14.dp)).padding(12.dp))
        }
        Spacer(Modifier.height(18.dp))
        Primary("去桌面手动添加", Modifier.fillMaxWidth(), enabled, R.drawable.ic_house, home)
        Caption("10 分钟内新增的第一张「${style.title}」会沿用当前设置。", Modifier.padding(top = 10.dp))
    }
}

@Composable private fun GuideStep(index: Int, title: String, hint: String) {
    Row(Modifier.fillMaxWidth().padding(bottom = 17.dp)) {
        Box(Modifier.size(26.dp).background(colors.primaryContainer, CircleShape), contentAlignment = Alignment.Center) {
            Text(index.toString(), fontFamily = digits, color = colors.primary, fontSize = 15.sp)
        }
        Column(Modifier.padding(start = 12.dp)) {
            Text(title, fontWeight = FontWeight.SemiBold, fontSize = 16.sp, lineHeight = 25.sp)
            Caption(hint, Modifier.padding(top = 3.dp))
        }
    }
}
