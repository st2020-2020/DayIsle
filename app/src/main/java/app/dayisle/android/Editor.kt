package app.dayisle.android

import android.Manifest
import android.os.Build
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.Saver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.*
import org.json.JSONObject
import java.time.LocalDate
import java.time.ZonedDateTime

private val daySaver = Saver<Day, String>({ Codec.encode(it).toString() }, { Codec.decode(JSONObject(it)) })
private fun Kind.style() = when (this) {
    Kind.COUNTDOWN -> Sticker.TRIP
    Kind.ANNIVERSARY -> Sticker.HEART
    Kind.BIRTHDAY -> Sticker.CAKE
} to defaultCover

@Composable fun Editor(source: Day?, chosen: LocalDate? = null, kind: Kind = Kind.COUNTDOWN,
                       milestone: Day? = null, showReminder: Boolean = false) {
    val today = LocalToday.current
    val nav = LocalNav.current
    val lib = LocalLibrary.current
    val focus = LocalFocusManager.current
    val scope = rememberCoroutineScope()
    val initial = rememberSaveable(stateSaver = daySaver) {
        val (icon, art) = kind.style()
        mutableStateOf(if (source?.preset == true) {
            source.copy(date = source.next(today) ?: source.date, preset = false, created = System.currentTimeMillis())
        } else if (milestone != null && chosen != null) {
            Day(date = chosen, title = milestone.markTitle(chosen), cover = milestone.cover,
                photo = milestone.photo, frame = milestone.frame, sticker = Sticker.FLAG)
        } else source ?: Day(date = chosen ?: if (kind == Kind.COUNTDOWN) today.plusDays(1) else today,
            kind = kind, sticker = icon, cover = art, pinned = lib.visible.none { !it.preset || it.pinned },
            cycle = if (kind == Kind.COUNTDOWN) Cycle.ONCE else Cycle.YEARLY))
    }.value
    var draft by rememberSaveable(stateSaver = daySaver) { mutableStateOf(initial) }
    val hint = remember(draft.title, draft.kind, today) {
        QuickDate.suggest(draft.title, today, draft.kind)
    }
    var sheet by rememberSaveable { mutableStateOf(if (showReminder) "reminder" else "") }
    var error by rememberSaveable { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var picked by rememberSaveable { mutableStateOf(initial.photo) }
    var previewCover by remember { mutableStateOf<Cover?>(null) }
    val ctx = nav.activity

    fun discardPhoto(key: String?) {
        if (key != null && key != initial.photo) (ctx.application as IsleApp).scope.launch { nav.store.discardIfUnused(key) }
    }
    fun leave() {
        if (busy) return
        if (initial == draft) { discardPhoto(picked); nav.pop() }
        else { focus.clearFocus(); sheet = "discard" }
    }
    fun show(target: String) {
        focus.clearFocus()
        previewCover = null
        error = ""
        sheet = target
    }
    fun selectCover(cover: Cover) {
        draft = draft.copy(cover = cover, photo = null)
        previewCover = cover
    }
    val close = { sheet = "" }
    val albums = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri ->
        if (uri != null) scope.launch {
            busy = true
            try {
                val key = withContext(Dispatchers.IO) { ctx.copyPhoto(uri) }
                discardPhoto(picked)
                picked = key
                draft = draft.copy(photo = key, frame = PhotoFrame())
                show("cover")
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { nav.message("这张照片无法读取，请换一张试试") }
            finally { busy = false }
        }
    }
    fun save() {
        if (busy) return
        val item = draft.copy(title = draft.title.trim(), note = draft.note.trim(), preset = false,
            frame = if (draft.photo != null) draft.frame else PhotoFrame())
        if (item.title.isBlank()) {
            error = "请先为这个日子取个名字"
            return
        }
        val oldReminder = source != null && source.hasReminder && item.date == source.date &&
            item.cycle == source.cycle && item.reminderOffsets == source.reminderOffsets && item.minute == source.minute &&
            item.lunar == source.lunar && item.monthDayOnly == source.monthDayOnly
        if (item.hasReminder && !item.archived && !oldReminder && item.nextAlarm(ZonedDateTime.now()) == null) {
            error = "这次提醒时间已过，请调整日期或选择不提醒"
            nav.message(error)
            return
        }
        busy = true
        scope.launch {
            try {
                withContext(Dispatchers.IO) { nav.store.save(item) }
                if (picked != item.photo) discardPhoto(picked)
                nav.pop()
                if (source == null) nav.detail(item.id)
                if (item.hasReminder && !ctx.notificationsEnabled()) nav.message("日子已保存，请在系统设置中允许通知")
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { busy = false; error = "保存失败，请检查可用空间"; nav.message(error) }
        }
    }
    val permission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { save() }
    fun submit() {
        if (busy) return
        focus.clearFocus()
        if (draft.hasReminder && draft.nextAlarm(ZonedDateTime.now()) != null && !draft.archived &&
            Build.VERSION.SDK_INT >= 33 && !ctx.notificationsEnabled() && draft.title.isNotBlank()) {
            permission.launch(Manifest.permission.POST_NOTIFICATIONS)
        } else save()
    }
    BackHandler { leave() }
    Column(Modifier.fillMaxSize()) {
        Bar(if (source == null) "新建日子" else "编辑日子", { leave() }) {
            TextButton(onClick = { submit() }, enabled = !busy && draft.title.isNotBlank()) {
                Text("保存", fontSize = 16.sp, fontWeight = FontWeight.Bold)
            }
        }
        if (busy) LinearProgressIndicator(Modifier.fillMaxWidth())
        Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = edge).padding(bottom = 30.dp)) {
            Group {
                Box(Modifier.padding(10.dp)) {
                    Segments(Kind.entries.map { it.label }, draft.kind.ordinal) { index ->
                        val next = Kind.entries[index]
                        if (next != draft.kind) {
                            val (icon, art) = next.style()
                            val previous = draft.kind.style()
                            draft = draft.copy(kind = next,
                                sticker = if (draft.sticker == previous.first) icon else draft.sticker,
                                cover = if (draft.cover == previous.second) art else draft.cover,
                                cycle = if (next == Kind.COUNTDOWN) Cycle.ONCE else Cycle.YEARLY,
                                inclusive = next == Kind.ANNIVERSARY && draft.inclusive,
                                monthDayOnly = false,
                                startDate = if (next == Kind.COUNTDOWN) draft.startDate else null,
                                date = when {
                                    draft.monthDayOnly -> if (next == Kind.ANNIVERSARY) today else draft.next(today) ?: today
                                    source == null && draft.date == initial.date && chosen == null && next != Kind.COUNTDOWN -> today
                                    else -> draft.date
                                })
                        }
                    }
                }
                Row(Modifier.fillMaxWidth().padding(start = 10.dp, end = 17.dp, top = 4.dp, bottom = 16.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(64.dp).clip(RoundedCornerShape(17.dp))
                        .semantics { contentDescription = "更换图标，当前${draft.sticker.label}" }
                        .clickable { show("sticker") }, contentAlignment = Alignment.Center) {
                        StickerImage(draft.sticker, 49.dp)
                        Box(Modifier.align(Alignment.BottomEnd).size(21.dp).background(colors.surfaceVariant, CircleShape),
                            contentAlignment = Alignment.Center) { Glyph(R.drawable.ic_pencil_line, 12.dp) }
                    }
                    Spacer(Modifier.width(12.dp))
                    BasicTextField(draft.title, { if (it.length <= TITLE_LENGTH) { draft = draft.copy(title = it.replace("\n", "").replace("\r", "")); error = "" } },
                        Modifier.weight(1f).heightIn(min = 52.dp).semantics { contentDescription = "日子名称" },
                        singleLine = true, cursorBrush = SolidColor(colors.primary),
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                        keyboardActions = KeyboardActions(onDone = { focus.clearFocus() }),
                        textStyle = TextStyle(colors.onSurface, 20.sp, FontWeight.SemiBold),
                        decorationBox = { field ->
                            Box(contentAlignment = Alignment.CenterStart) {
                                if (draft.title.isEmpty()) Text(when (draft.kind) {
                                    Kind.COUNTDOWN -> "如 8月16日去看海"
                                    Kind.ANNIVERSARY -> "想纪念哪一天？"
                                    Kind.BIRTHDAY -> "谁的生日？"
                                }, color = colors.outline, fontSize = 18.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                field()
                            }
                        })
                }
                if (hint != null) {
                    Row(Modifier.padding(start = 12.dp, end = 12.dp, bottom = 12.dp)
                        .fillMaxWidth().clip(RoundedCornerShape(15.dp)).background(colors.primaryContainer)
                        .clickable {
                            focus.clearFocus()
                            draft = draft.copy(
                                title = hint.title, date = hint.date, monthDayOnly = hint.monthDayOnly,
                                lunar = hint.lunar,
                                cycle = if (hint.lunar && draft.cycle in listOf(Cycle.WEEKLY, Cycle.MONTHLY)) Cycle.ONCE else draft.cycle,
                                startDate = draft.startDate?.takeIf { draft.kind == Kind.COUNTDOWN && it < hint.date }
                            )
                            error = ""
                        }.heightIn(min = 50.dp).padding(horizontal = 13.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically) {
                        Glyph(R.drawable.ic_calendar_check, 19.dp, colors.onPrimaryContainer)
                        Spacer(Modifier.width(8.dp))
                        val label = when {
                            hint.lunar && hint.monthDayOnly -> "每年农历" + LunarDates.of(hint.date).text
                            hint.lunar -> "农历" + LunarDates.of(hint.date).let { "${it.year}年${it.text}" }
                            hint.monthDayOnly -> "每年" + hint.date.shortDate()
                            else -> hint.date.longDate()
                        }
                        Text("使用 $label", Modifier.weight(1f), color = colors.onPrimaryContainer, fontSize = 14.sp)
                        Glyph(R.drawable.ic_chevron_right, 16.dp, colors.onPrimaryContainer)
                    }
                }
            }
            Spacer(Modifier.height(15.dp))
            Group {
                val lunarDate = if (!draft.lunar) null else LunarDates.of(draft.date)
                val display = when {
                    draft.monthDayOnly -> "每年" + draft.birthdayMonthDay
                    lunarDate == null -> draft.date.longDate()
                    else -> "农历 ${lunarDate.year}年${lunarDate.text}"
                }
                val dateLabel = when {
                    draft.monthDayOnly -> "生日日期"
                    draft.kind == Kind.BIRTHDAY -> "出生日期"
                    else -> "日期"
                }
                ActionRow(R.drawable.ic_calendar_days, dateLabel, display) { show("date") }
                Rule()
                if (draft.kind == Kind.ANNIVERSARY) {
                    ActionRow(R.drawable.ic_repeat_2, "每年纪念", checked = draft.cycle == Cycle.YEARLY) {
                        draft = draft.copy(cycle = if (draft.cycle == Cycle.YEARLY) Cycle.ONCE else Cycle.YEARLY)
                    }
                    Rule()
                    ActionRow(R.drawable.ic_calendar_check, "起始日算第 1 天", checked = draft.inclusive) {
                        draft = draft.copy(inclusive = !draft.inclusive)
                    }
                } else if (draft.kind == Kind.BIRTHDAY) {
                    ActionRow(R.drawable.ic_repeat_2, "重复", draft.repeatText)
                } else {
                    ActionRow(R.drawable.ic_repeat_2, "重复", draft.repeatText) { show("cycle") }
                }
                Rule()
                ActionRow(R.drawable.ic_bell, "提醒", draft.reminderText) { show("reminder") }
                if (draft.kind == Kind.COUNTDOWN) {
                    Rule()
                    ActionRow(R.drawable.ic_flag, "进度起始日", draft.startDate?.longDate() ?: "不显示") { show("startDate") }
                }
                Rule()
                ActionRow(R.drawable.ic_bookmark, "分组标签", draft.tag.ifEmpty { "未分组" }) { show("tag") }
            }
            if (error.isNotEmpty()) Caption(error, Modifier.padding(top = 9.dp, start = 4.dp), colors.error)
            if (draft.lunar && draft.cycle == Cycle.YEARLY) {
                Caption("遇到小月按月末计算，没有对应闰月时按同名月份计算。", Modifier.padding(top = 8.dp, start = 4.dp))
            } else if (draft.date.dayOfMonth > 28 && (draft.cycle == Cycle.MONTHLY || draft.date.monthValue == 2 && draft.cycle == Cycle.YEARLY))
                Caption("当月没有这一天时，按当月最后一天计算。", Modifier.padding(top = 8.dp, start = 4.dp))
            if (!draft.archived) {
                Spacer(Modifier.height(15.dp))
                Group {
                    ActionRow(R.drawable.ic_pin, "设为首页封面", checked = draft.pinned) { draft = draft.copy(pinned = !draft.pinned) }
                }
                if (draft.pinned && source?.pinned != true && lib.visible.any { it.pinned }) {
                    Caption("保存后排在首张，左右滑动可看其他封面。", Modifier.padding(top = 8.dp, start = 4.dp))
                }
            }
            Row(Modifier.fillMaxWidth().padding(top = 12.dp, bottom = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                Text("封面", Modifier.padding(start = 4.dp), color = colors.onSurfaceVariant,
                    fontSize = 14.sp, fontWeight = FontWeight.Medium)
                Spacer(Modifier.weight(1f))
                if (draft.photo != null) {
                    TextButton({ show("cover") }, enabled = !busy, contentPadding = PaddingValues(horizontal = 8.dp)) {
                        Text("调整照片", fontSize = 14.sp, maxLines = 1)
                    }
                }
                TextButton({ show("gallery") }, enabled = !busy, contentPadding = PaddingValues(horizontal = 8.dp)) {
                    Text("全部 ${gallery.size} 张", fontSize = 14.sp, maxLines = 1)
                    Glyph(R.drawable.ic_chevron_right, 16.dp, colors.primary)
                }
            }
            CoverCard(draft.withPreviewTitle().count(today), Modifier.fillMaxWidth(),
                scene = previewCover == draft.cover && draft.photo == null && sheet.isEmpty(),
                onClick = { show(if (draft.photo != null) "cover" else "gallery") })
            Spacer(Modifier.height(10.dp))
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(9.dp)) {
                val picture = picked
                Box(Modifier.size(65.dp, 65.dp).clip(RoundedCornerShape(16.dp)).background(colors.surface)
                    .semantics { contentDescription = "从相册选择封面" }
                    .clickable(enabled = !busy) { focus.clearFocus(); albums.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)) },
                    contentAlignment = Alignment.Center) { Glyph(R.drawable.ic_image_plus, 23.dp, colors.primary) }
                val covers = remember(picture) { buildList<Cover?> {
                    if (picture != null) add(null)
                    addAll(gallery)
                } }
                val selected = covers.indexOf(if (draft.photo != null) null else draft.cover)
                val start = (selected - 1).coerceAtLeast(0)
                val strip = rememberLazyListState(start)
                LaunchedEffect(selected) {
                    if (strip.layoutInfo.visibleItemsInfo.none { it.index == selected }) strip.scrollToItem(start)
                    else strip.animateScrollToItem(start)
                }
                LazyRow(Modifier.weight(1f), state = strip, horizontalArrangement = Arrangement.spacedBy(9.dp)) {
                    itemsIndexed(covers, key = { _, cover -> cover?.name ?: "photo" }) { index, image ->
                        val active = index == selected
                        val shape = RoundedCornerShape(14.dp)
                        val modifier = Modifier.size(93.dp, 65.dp).clip(shape)
                            .semantics { contentDescription = image?.label ?: "我的照片" }
                            .selectable(active, enabled = !busy) {
                                if (active) show(if (image == null) "cover" else "gallery")
                                else if (image == null) draft = draft.copy(photo = picture)
                                else selectCover(image)
                            }
                        if (image != null) CoverThumbnail(image, active, modifier)
                        else Box(modifier.then(if (active) Modifier.border(2.5.dp, colors.primary, shape) else Modifier)) {
                            PhotoOrArt(draft.copy(photo = picture), Modifier.fillMaxSize())
                            if (active) Box(Modifier.align(Alignment.BottomEnd).padding(6.dp).size(20.dp).background(colors.primary, CircleShape),
                                contentAlignment = Alignment.Center) { Glyph(R.drawable.ic_check, 14.dp, colors.onPrimary) }
                        }
                    }
                }
            }
            BlockTitle("备注")
            Group {
                BasicTextField(draft.note, { if (it.length <= NOTE_LENGTH) draft = draft.copy(note = it) },
                    Modifier.fillMaxWidth().padding(16.dp).heightIn(min = 60.dp).semantics { contentDescription = "备注" },
                    cursorBrush = SolidColor(colors.primary), textStyle = TextStyle(color = colors.onSurface, fontSize = 15.sp, lineHeight = 23.sp),
                    decorationBox = { field ->
                        if (draft.note.isEmpty()) Text("写下这一刻的心情…", fontSize = 15.sp, color = colors.outline)
                        field()
                    })
                if (draft.note.length > 400) Caption("${draft.note.length} / $NOTE_LENGTH", Modifier.align(Alignment.End).padding(10.dp))
            }
        }
    }

    when (sheet) {
        "gallery" -> CoverGallery(draft.withPreviewTitle().count(today), draft.cover, close) { cover ->
            if (cover != null) selectCover(cover)
            close()
        }
        "cover" -> PhotoOptions(draft.withPreviewTitle(), close) { frame ->
            draft = draft.copy(frame = frame)
            close()
        }
        "date" -> ChooseDate(draft.date, draft.lunar, close,
            if (draft.kind == Kind.BIRTHDAY) draft.monthDayOnly else null) { date, lunar, only ->
            draft = draft.copy(date = date, lunar = lunar, monthDayOnly = only,
                cycle = if (lunar && draft.cycle in listOf(Cycle.WEEKLY, Cycle.MONTHLY)) Cycle.ONCE else draft.cycle,
                startDate = draft.startDate?.takeIf { draft.kind == Kind.COUNTDOWN && it < date })
        }
        "startDate" -> ChooseDate(
            initial = draft.startDate ?: minOf(today, draft.date.minusDays(1)).coerceAtLeast(LocalDate.of(MIN_YEAR, 1, 1)),
            initialLunar = false,
            close = close,
            clearLabel = if (draft.startDate != null) "清除起始日" else null,
            onClear = { draft = draft.copy(startDate = null) }
        ) { date, _, _ ->
            if (date < draft.date) draft = draft.copy(startDate = date)
            else nav.message("起始日需早于目标日期")
        }
        "tag" -> {
            val existingTags = remember(lib.days) {
                (presetTags + lib.days.map { it.tag }.filter { it.isNotBlank() }).distinct()
            }
            TagPickerSheet(draft.tag, existingTags, close) { tag ->
                draft = draft.copy(tag = tag)
                close()
            }
        }
        "reminder" -> ChooseReminder(draft, close) { days, minute -> draft = draft.withReminders(days, minute) }
        "cycle" -> ChoiceSheet("重复方式",
            if (draft.lunar) listOf(Cycle.ONCE, Cycle.YEARLY) else Cycle.entries,
            draft.cycle, { if (draft.lunar && it == Cycle.YEARLY) "每年农历" else it.label }, close) {
            draft = draft.copy(cycle = it)
        }
        "discard" -> Confirm("放弃这次编辑？", "未保存的内容将会丢失。", "放弃", close, true) {
            discardPhoto(picked); sheet = ""; nav.pop()
        }
        "sticker" -> Sheet("选择图标", close) {
            Sticker.entries.chunked(4).forEach { row ->
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    row.forEach { icon ->
                        val active = draft.sticker == icon
                        Column(Modifier.weight(1f).padding(vertical = 4.dp).clip(RoundedCornerShape(17.dp))
                            .background(if (active) colors.primaryContainer else Color.Transparent)
                            .semantics { contentDescription = icon.label }
                            .selectable(active) { draft = draft.copy(sticker = icon); close() }.padding(vertical = 10.dp),
                            horizontalAlignment = Alignment.CenterHorizontally) {
                            StickerImage(icon, 44.dp)
                            Spacer(Modifier.height(4.dp))
                            Text(icon.label, Modifier.padding(horizontal = 4.dp), fontSize = 11.sp,
                                color = if (active) colors.primary else colors.onSurfaceVariant,
                                fontWeight = if (active) FontWeight.SemiBold else FontWeight.Normal,
                                maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    }
                }
            }
        }
    }
}

private fun Day.withPreviewTitle() = copy(title = title.trim().ifEmpty {
    when (kind) { Kind.COUNTDOWN -> "出发"; Kind.ANNIVERSARY -> "相遇"; Kind.BIRTHDAY -> "生日" }
})

@Composable private fun TagPickerSheet(current: String, options: List<String>, close: () -> Unit, accept: (String) -> Unit) {
    var text by rememberSaveable { mutableStateOf(current) }
    val focus = LocalFocusManager.current
    Sheet("分组标签", close, footer = {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            OutlinedButton({ accept("") }, Modifier.weight(1f).heightIn(min = 52.dp),
                shape = RoundedCornerShape(18.dp)) {
                Text("不分组", fontSize = 16.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
            }
            Primary("确定", Modifier.weight(1f)) { accept(text.trim().replace("\n", "").replace("\r", "")) }
        }
    }) {
        Caption("给日子加个轻标签，方便在首页筛选。")
        Spacer(Modifier.height(12.dp))
        options.chunked(3).forEach { row ->
            Row(Modifier.fillMaxWidth().padding(bottom = 8.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                row.forEach { item ->
                    val active = text.trim() == item
                    Box(Modifier.weight(1f).clip(RoundedCornerShape(14.dp))
                        .background(if (active) colors.primaryContainer else colors.surfaceVariant)
                        .then(if (active) Modifier.border(1.5.dp, colors.primary, RoundedCornerShape(14.dp)) else Modifier)
                        .selectable(active) { text = item; focus.clearFocus() }
                        .heightIn(min = 44.dp), contentAlignment = Alignment.Center) {
                        Text(item, Modifier.padding(horizontal = 8.dp), fontSize = 14.sp, maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            color = if (active) colors.onPrimaryContainer else colors.onSurfaceVariant,
                            fontWeight = if (active) FontWeight.SemiBold else FontWeight.Medium)
                    }
                }
                repeat(3 - row.size) { Spacer(Modifier.weight(1f)) }
            }
        }
        Spacer(Modifier.height(6.dp))
        Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(15.dp)).background(colors.surfaceVariant)
            .padding(horizontal = 14.dp, vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
            BasicTextField(text, { v ->
                if (v.length <= TAG_LENGTH) text = v.replace("\n", "").replace("\r", "")
            }, Modifier.weight(1f).heightIn(min = 46.dp).semantics { contentDescription = "自定义标签" },
                singleLine = true, cursorBrush = SolidColor(colors.primary),
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                keyboardActions = KeyboardActions(onDone = { focus.clearFocus() }),
                textStyle = TextStyle(color = colors.onSurface, fontSize = 15.sp),
                decorationBox = { field ->
                    Box(contentAlignment = Alignment.CenterStart) {
                        if (text.isEmpty()) Text("或输入自定义标签（最多 $TAG_LENGTH 字）", color = colors.outline, fontSize = 14.sp)
                        field()
                    }
                })
            if (text.isNotEmpty()) GlyphButton(R.drawable.ic_x, "清空标签", size = 16.dp) { text = "" }
        }
        Spacer(Modifier.height(6.dp))
    }
}

@Composable private fun PhotoOptions(day: Day, close: () -> Unit, accept: (PhotoFrame) -> Unit) {
    var zoom by rememberSaveable { mutableFloatStateOf(day.frame.zoom) }
    var x by rememberSaveable { mutableFloatStateOf(day.frame.x) }
    var y by rememberSaveable { mutableFloatStateOf(day.frame.y) }
    var light by rememberSaveable { mutableStateOf(day.frame.light) }
    val frame = PhotoFrame(zoom, x, y, light)
    Sheet("调整封面照片", close) {
        CoverCard(day.copy(frame = frame).count(LocalToday.current), Modifier.fillMaxWidth(),
            adjust = { pos -> zoom = pos.zoom; x = pos.x; y = pos.y })
        Spacer(Modifier.height(12.dp))
        Segments(listOf("深色柔光", "浅色柔光"), if (light) 1 else 0) { light = it == 1 }
        Spacer(Modifier.height(6.dp))
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            Caption("拖动照片调整位置，双指或滑杆缩放。", Modifier.weight(1f))
            TextButton({ zoom = 1f; x = .5f; y = .5f }) { Text("重置") }
        }
        Slider(zoom, { zoom = it }, Modifier.fillMaxWidth().semantics { contentDescription = "照片缩放" },
            valueRange = 1f..3f, colors = SliderDefaults.colors(inactiveTrackColor = colors.primaryContainer))
        Spacer(Modifier.height(16.dp))
        Primary("使用这张封面", Modifier.fillMaxWidth()) { accept(frame) }
    }
}
