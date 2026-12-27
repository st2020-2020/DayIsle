package app.dayisle.android

import android.Manifest
import android.os.Build
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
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
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.*
import org.json.JSONObject
import java.time.LocalDate
import java.time.ZonedDateTime

private val daySaver = Saver<Day, String>({ Codec.encode(it).toString() }, { Codec.decode(JSONObject(it)) })
private fun Kind.style() = when (this) {
    Kind.COUNTDOWN -> Sticker.TRIP to Cover.SEA
    Kind.ANNIVERSARY -> Sticker.HEART to Cover.SPRING
    Kind.BIRTHDAY -> Sticker.CAKE to Cover.DUSK
}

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
            val n = milestone.count(chosen).number
            val suffix = if (milestone.inclusive) "第 ${n} 天" else "满 ${n} 天"
            val name = milestone.title.take(32).trimEnd { it.isHighSurrogate() }
            Day(date = chosen, title = "$name · $suffix", cover = milestone.cover, sticker = Sticker.FLAG)
        } else source ?: Day(date = chosen ?: if (kind == Kind.COUNTDOWN) today.plusDays(1) else today,
            kind = kind, sticker = icon, cover = art, pinned = lib.visible.none { !it.preset || it.pinned },
            cycle = if (kind == Kind.COUNTDOWN) Cycle.ONCE else Cycle.YEARLY))
    }.value
    var draft by rememberSaveable(stateSaver = daySaver) { mutableStateOf(initial) }
    val hint = remember(draft.title, draft.kind, draft.lunar, today) {
        if (!draft.lunar) QuickDate.suggest(draft.title, today, draft.kind) else null
    }
    var sheet by rememberSaveable { mutableStateOf(if (showReminder) "reminder" else "") }
    var error by rememberSaveable { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var picked by rememberSaveable { mutableStateOf(initial.photo) }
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
        error = ""
        sheet = target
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
            item.cycle == source.cycle && item.advance == source.advance && item.minute == source.minute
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
                                date = if (source == null && draft.date == initial.date && chosen == null && next != Kind.COUNTDOWN)
                                    today else draft.date)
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
                                }, color = colors.outline, fontSize = 18.sp, maxLines = 1)
                                field()
                            }
                        })
                }
                if (hint != null) {
                    Row(Modifier.padding(start = 12.dp, end = 12.dp, bottom = 12.dp)
                        .fillMaxWidth().clip(RoundedCornerShape(15.dp)).background(colors.primaryContainer)
                        .clickable {
                            focus.clearFocus()
                            draft = draft.copy(title = hint.title, date = hint.date)
                            error = ""
                        }.heightIn(min = 50.dp).padding(horizontal = 13.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically) {
                        Glyph(R.drawable.ic_calendar_check, 19.dp, colors.onPrimaryContainer)
                        Spacer(Modifier.width(8.dp))
                        Text("使用 ${hint.date.longDate()}", Modifier.weight(1f), color = colors.onPrimaryContainer, fontSize = 14.sp)
                        Glyph(R.drawable.ic_chevron_right, 16.dp, colors.onPrimaryContainer)
                    }
                }
            }
            Spacer(Modifier.height(15.dp))
            Group {
                val lunarDate = if (!draft.lunar) null else LunarDates.of(draft.date)
                val display = if (lunarDate == null) draft.date.longDate() else "农历 ${lunarDate.year}年${lunarDate.text}"
                ActionRow(R.drawable.ic_calendar_days, if (draft.kind == Kind.BIRTHDAY) "出生日期" else "日期", display) { show("date") }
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
            }
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                BlockTitle("封面")
                Spacer(Modifier.weight(1f))
                TextButton({ show("cover") }, enabled = !busy) {
                    Text(if (draft.photo != null) "调整照片" else "预览封面", fontSize = 14.sp)
                }
            }
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(9.dp)) {
                val picture = picked
                Box(Modifier.size(65.dp, 65.dp).clip(RoundedCornerShape(16.dp)).background(colors.surface)
                    .semantics { contentDescription = "从相册选择封面" }
                    .clickable(enabled = !busy) { focus.clearFocus(); albums.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)) },
                    contentAlignment = Alignment.Center) { Glyph(R.drawable.ic_image_plus, 23.dp, colors.primary) }
                val covers = buildList<Cover?> { if (picture != null) add(null); addAll(Cover.entries) }
                val selected = covers.indexOf(if (draft.photo != null) null else draft.cover)
                val step = with(LocalDensity.current) { 102.dp.roundToPx() }
                val offset = (selected - 1).coerceAtLeast(0) * step
                val strip = rememberScrollState(offset)
                LaunchedEffect(selected) { strip.animateScrollTo(offset) }
                Row(Modifier.weight(1f).horizontalScroll(strip), horizontalArrangement = Arrangement.spacedBy(9.dp)) {
                    covers.forEachIndexed { index, image ->
                        val active = index == selected
                        val shape = RoundedCornerShape(16.dp)
                        Box(Modifier.size(93.dp, 65.dp).clip(shape)
                            .semantics { contentDescription = image?.label ?: "我的照片" }
                            .selectable(active) {
                                draft = if (image == null) draft.copy(photo = picture) else draft.copy(cover = image, photo = null)
                            }.then(if (active) Modifier.border(2.5.dp, colors.primary, shape) else Modifier)) {
                            if (image != null) Image(painterResource(image.art), null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
                            else PhotoOrArt(draft.copy(photo = picture), Modifier.fillMaxSize())
                            if (active) Box(Modifier.align(Alignment.BottomEnd).padding(6.dp).size(20.dp).background(Blue, CircleShape),
                                contentAlignment = Alignment.Center) { Glyph(R.drawable.ic_check, 14.dp, Color.White) }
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
        "cover" -> CoverOptions(draft, close) { cover, frame ->
            draft = draft.copy(cover = cover, frame = frame)
            close()
        }
        "date" -> ChooseDate(draft.date, draft.lunar, close) { date, lunar ->
            draft = draft.copy(date = date, lunar = lunar,
                cycle = if (lunar && draft.cycle in listOf(Cycle.WEEKLY, Cycle.MONTHLY)) Cycle.ONCE else draft.cycle)
        }
        "reminder" -> ChooseReminder(draft, close) { advance, minute -> draft = draft.copy(advance = advance, minute = minute) }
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
                        Box(Modifier.weight(1f).padding(vertical = 4.dp).clip(RoundedCornerShape(17.dp))
                            .background(if (active) colors.primaryContainer else Color.Transparent)
                            .semantics { contentDescription = icon.label }
                            .selectable(active) { draft = draft.copy(sticker = icon); close() }.padding(vertical = 12.dp),
                            contentAlignment = Alignment.Center) { StickerImage(icon, 51.dp) }
                    }
                }
            }
        }
    }
}

@Composable private fun CoverOptions(day: Day, close: () -> Unit, accept: (Cover, PhotoFrame) -> Unit) {
    var cover by rememberSaveable { mutableStateOf(day.cover) }
    var zoom by rememberSaveable { mutableFloatStateOf(day.frame.zoom) }
    var x by rememberSaveable { mutableFloatStateOf(day.frame.x) }
    var y by rememberSaveable { mutableFloatStateOf(day.frame.y) }
    val frame = PhotoFrame(zoom, x, y)
    val preview = day.copy(title = day.title.trim().ifEmpty {
        when (day.kind) { Kind.COUNTDOWN -> "出发"; Kind.ANNIVERSARY -> "相遇"; Kind.BIRTHDAY -> "生日" }
    }, cover = cover, frame = frame)
    val photo = day.photo != null
    Sheet(if (photo) "调整封面照片" else "预览封面", close) {
        CoverCard(preview.count(LocalToday.current), Modifier.fillMaxWidth(),
            adjust = if (photo) ({ pos -> zoom = pos.zoom; x = pos.x; y = pos.y }) else null)
        if (photo) {
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Caption("拖动照片调整位置，双指或滑杆缩放。", Modifier.weight(1f))
                TextButton({ zoom = 1f; x = .5f; y = .5f }) { Text("重置") }
            }
            Slider(zoom, { zoom = it }, Modifier.fillMaxWidth().semantics { contentDescription = "照片缩放" },
                valueRange = 1f..3f, colors = SliderDefaults.colors(inactiveTrackColor = colors.primaryContainer))
        } else {
            Row(Modifier.fillMaxWidth().padding(top = 14.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Cover.entries.forEach { option ->
                    val active = cover == option
                    val shape = RoundedCornerShape(13.dp)
                    Column(Modifier.weight(1f).clip(shape).selectable(active) { cover = option },
                        horizontalAlignment = Alignment.CenterHorizontally) {
                        Image(painterResource(option.art), null, Modifier.fillMaxWidth().aspectRatio(1.07f).clip(shape)
                            .then(if (active) Modifier.border(2.dp, colors.primary, shape) else Modifier),
                            contentScale = ContentScale.Crop)
                        Caption(option.label, Modifier.padding(top = 5.dp),
                            if (active) colors.primary else colors.onSurfaceVariant)
                    }
                }
            }
        }
        Spacer(Modifier.height(16.dp))
        Primary("使用这张封面", Modifier.fillMaxWidth()) { accept(cover, frame) }
    }
}
