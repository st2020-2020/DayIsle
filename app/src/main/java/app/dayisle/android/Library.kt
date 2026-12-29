package app.dayisle.android

import android.content.Intent
import androidx.core.net.toUri
import android.provider.Settings as DeviceSettings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import kotlinx.coroutines.*
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.temporal.ChronoUnit

@Composable fun Search() {
    val nav = LocalNav.current
    val db = LocalLibrary.current
    val today = LocalToday.current
    var term by rememberSaveable { mutableStateOf("") }
    var shortcuts by rememberSaveable { mutableStateOf<String?>(null) }
    val keyboard = remember { FocusRequester() }
    val days = remember(db, today) { visibleCounts(db.days, today, db.prefs.order, db.prefs.holidays) }
    val found = remember(days, term) {
        val key = term.trim()
        days.filter { it.day.title.contains(key, true) || it.day.note.contains(key, true) ||
                it.day.tag.contains(key, true) ||
                it.dateLine.contains(key) || it.target.shortDate().contains(key) ||
                    (if (it.day.monthDayOnly) it.day.birthdayMonthDay else it.day.date.toString()).contains(key) }
    }
    LaunchedEffect(Unit) { keyboard.requestFocus() }
    Column(Modifier.fillMaxSize().padding(horizontal = edge)) {
        Row(Modifier.fillMaxWidth().heightIn(min = 78.dp), verticalAlignment = Alignment.CenterVertically) {
            Row(Modifier.weight(1f).clip(RoundedCornerShape(18.dp)).background(colors.surface)
                .padding(start = 16.dp, end = if (term.isEmpty()) 14.dp else 4.dp),
                verticalAlignment = Alignment.CenterVertically) {
                Glyph(R.drawable.ic_search, 20.dp, colors.onSurfaceVariant)
                Spacer(Modifier.width(10.dp))
                BasicTextField(term, { term = it.take(100) }, Modifier.weight(1f).focusRequester(keyboard)
                    .semantics { contentDescription = "搜索名称、日期或备注" }.heightIn(min = 50.dp),
                    singleLine = true, textStyle = TextStyle(color = colors.onSurface, fontSize = 16.sp),
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                    cursorBrush = SolidColor(colors.primary), decorationBox = { field ->
                        Box(contentAlignment = Alignment.CenterStart) {
                            if (term.isEmpty()) Text("搜索名称、日期或备注", color = colors.outline, fontSize = 15.sp)
                            field()
                        }
                    })
                if (term.isNotEmpty()) GlyphButton(R.drawable.ic_x, "清空搜索", size = 18.dp) { term = ""; keyboard.requestFocus() }
            }
            TextButton({ nav.pop() }) { Text("取消", fontSize = 15.sp) }
        }
        Caption(if (term.isBlank()) "全部日子" else "找到 ${found.size} 个日子", Modifier.padding(start = 4.dp, bottom = 12.dp))
        LazyColumn(verticalArrangement = Arrangement.spacedBy(11.dp), contentPadding = PaddingValues(bottom = 24.dp)) {
            items(found, key = { it.day.id }) { DayRow(it, hold = { shortcuts = it.day.id }) { nav.detail(it.day.id) } }
            if (found.isEmpty()) item { EmptyView("没有找到日子", "换个关键词，或试试输入月日", Sticker.BOAT) }
        }
    }
    db[shortcuts]?.let { day -> DayQuickSheet(day, { shortcuts = null }) }
}

@Composable fun Archive() {
    val nav = LocalNav.current
    val today = LocalToday.current
    val archived = LocalLibrary.current.days.filter { it.archived }.sortedByDescending { if (it.monthDayOnly) it.count(today).target else it.date }
    Column(Modifier.fillMaxSize()) {
        Bar("已归档", nav::pop)
        LazyColumn(Modifier.padding(horizontal = edge), verticalArrangement = Arrangement.spacedBy(10.dp),
            contentPadding = PaddingValues(bottom = 24.dp)) {
            if (archived.isEmpty()) item { EmptyView("归档里还是空的", "暂时不想在首页看到的日子，可以放在这里。", Sticker.CAT) }
            else item { Caption("已归档的日子会暂停提醒。打开详情可移回首页。", Modifier.padding(bottom = 6.dp)) }
            items(archived, key = { it.id }) { DayRow(it.count(today)) { nav.detail(it.id) } }
        }
    }
}

fun Navigator.notificationSettings() {
    val intent = Intent(DeviceSettings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(DeviceSettings.EXTRA_APP_PACKAGE, activity.packageName)
    runCatching { activity.startActivity(intent) }.onFailure { message("请在系统设置中打开「日屿」的通知权限") }
}

@Composable fun Settings() {
    val nav = LocalNav.current
    val data = LocalLibrary.current
    val enabled = LocalNotifications.current
    val prefs = data.prefs
    val today = LocalToday.current
    val lastBackup by nav.store.lastBackupAt.collectAsStateWithLifecycle()
    val backupLabel = remember(lastBackup, today) {
        if (lastBackup <= 0L) "尚未备份"
        else {
            val backupDate = Instant.ofEpochMilli(lastBackup).atZone(ZoneId.systemDefault()).toLocalDate()
            val gap = ChronoUnit.DAYS.between(backupDate, today)
            when {
                gap <= 0L -> "今天已备份"
                gap == 1L -> "昨天"
                else -> "$gap 天前"
            }
        }
    }
    var panel by rememberSaveable { mutableStateOf("") }
    var uri by rememberSaveable { mutableStateOf<String?>(null) }
    var working by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    val close = { panel = "" }
    fun transact(task: () -> String) {
        if (working) return
        working = true
        scope.launch {
            try {
                val result = withContext(Dispatchers.IO) { task() }
                nav.message(result)
            } catch (e: CancellationException) { throw e }
            catch (_: BackupTooLarge) { nav.message("备份过大，最多支持 2 万条日子和 512 MB 照片") }
            catch (_: Exception) { nav.message("操作未完成，请检查文件和剩余空间") }
            finally { working = false }
        }
    }
    val output = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/zip")) { file ->
        if (file != null) transact { nav.store.exportTo(file); "备份已导出" }
    }
    val input = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { file ->
        if (file != null) { uri = file.toString(); panel = "confirm" }
    }
    Column(Modifier.fillMaxSize()) {
        Bar("设置", nav::pop)
        if (working) LinearProgressIndicator(Modifier.fillMaxWidth())
        Column(Modifier.verticalScroll(rememberScrollState()).padding(horizontal = edge).padding(bottom = 30.dp)) {
            Group {
                ActionRow(R.drawable.ic_palette, "外观", prefs.appearance.label) { panel = "appearance" }
                Rule()
                ActionRow(R.drawable.ic_sparkles, "动效", prefs.motion.title) { nav.push("motion") }
                Rule()
                ActionRow(R.drawable.ic_calendar_days, "每周开始于", if (prefs.monday) "周一" else "周日") { panel = "week" }
                Rule()
                ActionRow(R.drawable.ic_gift, "显示内置节日", checked = prefs.holidays) {
                    nav.savePrefs(prefs.copy(holidays = !prefs.holidays))
                }
            }
            BlockTitle("日子与提醒")
            Group {
                val count = data.visible.count { it.pinned }
                ActionRow(R.drawable.ic_house, "首页封面", if (count == 0) "自动选择" else "$count 张") { nav.push("covers") }
                Rule()
                ActionRow(R.drawable.ic_bell, "系统通知", if (enabled) "已开启" else "未开启") { nav.notificationSettings() }
                Rule()
                ActionRow(R.drawable.ic_panels_top_left, "桌面小组件") { nav.push("widgets") }
                Rule()
                ActionRow(R.drawable.ic_calculator, "日期计算") { nav.push("calc") }
                Rule()
                ActionRow(R.drawable.ic_archive, "已归档", "${data.days.count { it.archived }} 个") { nav.push("archive") }
                Rule()
                ActionRow(R.drawable.ic_trash_2, "最近删除", "${data.removed.size} 个") { nav.push("trash") }
            }
            BlockTitle("备份与恢复")
            Group {
                ActionRow(R.drawable.ic_file_down, "导出备份", backupLabel, action = if (working) null else ({ panel = "backup" }))
                Rule()
                ActionRow(R.drawable.ic_file_up, "导入备份", action = if (working) null else ({
                    input.launch(arrayOf("application/zip", "application/x-zip-compressed", "application/octet-stream"))
                }))
            }
            Caption("日子和照片只保存在这台设备上。换机或卸载前，请先导出一份备份。", Modifier.padding(top = 10.dp, start = 4.dp, end = 4.dp))
            Spacer(Modifier.height(20.dp))
            Group {
                ActionRow(R.drawable.ic_shield_check, "隐私说明") { panel = "privacy" }
                Rule()
                ActionRow(R.drawable.ic_info, "关于日屿", BuildConfig.VERSION_NAME) { panel = "about" }
            }
        }
    }
    when (panel) {
        "appearance" -> ChoiceSheet("外观", Appearance.entries, prefs.appearance, { it.label }, close) {
            nav.savePrefs(prefs.copy(appearance = it))
        }
        "week" -> ChoiceSheet("每周开始于", listOf(true, false), prefs.monday, { if (it) "周一" else "周日" }, close) {
            nav.savePrefs(prefs.copy(monday = it))
        }
        "backup" -> Confirm("导出备份？", "备份包含日子、备注和封面照片，最近删除的内容除外。文件未加密，请保存在可信的位置。",
            "选择位置", close) { close(); output.launch("日屿-$today.zip") }
        "confirm" -> Confirm("导入这份备份？", "只补充本机缺少的日子，保留已有的个人记录，跳过最近删除中的日子。导入后会恢复对应的提醒。",
            "导入", close) {
            close()
            val path = uri
            if (path != null) transact { "已导入 ${nav.store.importFrom(path.toUri())} 个日子" }
        }
        "privacy" -> Sheet("隐私说明", close) {
            Text("日屿不需要账号，也不申请网络权限。日期、备注和选择的照片保存在应用私有目录中。卸载应用会删除这些数据。", lineHeight = 25.sp)
            Spacer(Modifier.height(12.dp))
            Text("删除的日子和封面副本在本机保留 30 天，不会进入新备份。可在「最近删除」提前彻底删除。", lineHeight = 25.sp)
            BlockTitle("你可以选择")
            Text("开启提醒时，系统会询问是否允许通知。通知可能在锁屏显示日子名称。选择封面时，日屿只读取你选中的照片。", lineHeight = 25.sp)
            Spacer(Modifier.height(12.dp))
            Text("桌面小组件显示名称和日期。分享卡片不包含备注。导出的备份包含备注和照片，请妥善保管。", lineHeight = 25.sp)
        }
        "about" -> Sheet("关于日屿", close) {
            Column(Modifier.fillMaxWidth().padding(vertical = 12.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                StickerImage(Sticker.GULL, 86.dp)
                Text("日屿", fontSize = 24.sp, fontWeight = FontWeight.Bold)
                Caption("版本 ${BuildConfig.VERSION_NAME}")
                Spacer(Modifier.height(12.dp))
                Text("那些值得一数再数的日子。", fontSize = 15.sp)
            }
            ActionRow(R.drawable.ic_bookmark, "开源许可") { panel = "licenses" }
        }
        "licenses" -> Sheet("开源许可", close) {
            listOf("Outfit", "Lucide", "lunar", "AndroidX").forEach { item ->
                val license = remember(item) { nav.activity.assets.open("licenses/$item.txt").bufferedReader().use { it.readText() } }
                BlockTitle(item)
                Caption(license)
            }
        }
    }
}
