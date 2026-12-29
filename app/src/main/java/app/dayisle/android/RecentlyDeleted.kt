package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

internal fun Navigator.restoreRemoved(id: String) {
    var restored = false
    update({ restored = store.restoreDay(id) }) {
        message(if (restored) "日子已恢复" else "已超过保留时间")
    }
}

internal fun Navigator.removedMessage(id: String) {
    scope.launch {
        snackbar.currentSnackbarData?.dismiss()
        if (snackbar.showSnackbar("已移至最近删除", actionLabel = "撤销", duration = SnackbarDuration.Short)
            == SnackbarResult.ActionPerformed) restoreRemoved(id)
    }
}

@Composable fun RecentlyDeleted() {
    val nav = LocalNav.current
    val data = LocalLibrary.current
    val entries = data.removed
    val now = currentMinute().toInstant().toEpochMilli()
    var removeId by rememberSaveable { mutableStateOf<String?>(null) }
    var confirmClear by rememberSaveable { mutableStateOf(false) }
    LaunchedEffect(now, data.nextExpiry) {
        if (now >= data.nextExpiry) withContext(Dispatchers.IO) { nav.store.load() }
    }
    Column(Modifier.fillMaxSize()) {
        Bar("最近删除", nav::pop) {
            if (entries.isNotEmpty()) {
                TextButton({ confirmClear = true }) {
                    Text("清空", color = colors.error, fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                }
            }
        }
        LazyColumn(Modifier.padding(horizontal = edge), verticalArrangement = Arrangement.spacedBy(12.dp),
            contentPadding = PaddingValues(bottom = 24.dp)) {
            if (entries.isEmpty()) item {
                EmptyView("没有最近删除的日子", "删除后有 30 天可以恢复。", Sticker.CLOVER)
            } else item {
                Caption("这里的日子不再提醒，也不会导出到备份。恢复后会回到原来的列表。", Modifier.padding(horizontal = 4.dp))
            }
            items(entries, key = { it.day.id }) { item ->
                val d = item.day
                Group(Modifier.animateItem()) {
                    Row(Modifier.fillMaxWidth().padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                        StickerImage(d.sticker, 43.dp)
                        Spacer(Modifier.width(12.dp))
                        Column(Modifier.weight(1f)) {
                            Text(d.title, fontSize = 16.sp, fontWeight = FontWeight.SemiBold,
                                lineHeight = 22.sp, maxLines = 2, overflow = TextOverflow.Ellipsis)
                            val label = when {
                                d.monthDayOnly -> d.birthdayMonthDay
                                d.preset -> d.count(LocalToday.current).target.shortDate()
                                else -> d.date.dotted()
                            }
                            Caption(if (d.archived) "$label · 已归档" else label)
                        }
                        Spacer(Modifier.width(6.dp))
                        val left = item.remaining(now)
                        Text(if (left <= 1) "不足 1 天" else "剩余 $left 天", color = if (left <= 3) colors.error else colors.onSurfaceVariant,
                            fontSize = 13.sp)
                    }
                    Rule(16.dp)
                    Row(Modifier.fillMaxWidth().padding(horizontal = 12.dp), horizontalArrangement = Arrangement.End) {
                        TextButton({ removeId = d.id }) { Text("彻底删除", color = colors.error) }
                        Spacer(Modifier.width(8.dp))
                        TextButton({ nav.restoreRemoved(d.id) }) { Text("恢复", fontWeight = FontWeight.SemiBold) }
                    }
                }
            }
        }
    }
    if (confirmClear) {
        Confirm("清空最近删除？", "这 ${entries.size} 个日子及独占照片将被永久删除，无法撤销。",
            "全部清空", { confirmClear = false }, true) {
            confirmClear = false
            nav.update({ nav.store.purgeAllRemoved() }) {
                nav.message("已清空最近删除")
            }
        }
    }
    entries.firstOrNull { it.day.id == removeId }?.let { item ->
        Confirm("彻底删除这个日子？", "「${item.day.title}」及其备注和封面副本将永久删除，无法撤销。",
            "彻底删除", { removeId = null }, true) {
            removeId = null
            var deleted = false
            nav.update({ deleted = nav.store.purgeRemoved(item.day.id) }) {
                nav.message(if (deleted) "已彻底删除" else "此日子已移出最近删除")
            }
        }
    }
}
