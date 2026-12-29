package app.dayisle.android

import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import kotlin.math.abs

/** Swiping is transient. Only an explicit change of the first card affects linked widgets. */
@Composable internal fun HomeCoverPager(covers: List<Count>, visible: Boolean, focus: (Day) -> Unit, hold: (String) -> Unit) {
    val nav = LocalNav.current
    val motion = LocalMotion.current
    val card: @Composable (Count, Boolean, (() -> Float)?) -> Unit = { entry, active, offset ->
        val id = entry.day.id
        CoverCard(entry, Modifier.fillMaxWidth(), onClick = { nav.detail(id) },
            hold = { hold(id) }, share = { nav.push("share/$id") }, offset = offset,
            linked = active && visible, scene = active && visible)
    }
    if (covers.size == 1) {
        val day = covers.first().day
        LaunchedEffect(day, visible) { if (visible) focus(day) }
        card(covers.first(), true, null)
        return
    }
    key(covers.first().day.id) {
        val pager = rememberPagerState { covers.size }
        val total = covers.size
        val current = pager.currentPage.coerceIn(0, total - 1)
        val settled = pager.settledPage.coerceIn(0, total - 1)
        val day = covers[current].day
        LaunchedEffect(day, visible) { if (visible) focus(day) }
        val dotActive = colors.primary
        val dotIdle = colors.outline.copy(alpha = .45f)
        Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
            HorizontalPager(pager, pageSpacing = 6.dp, key = { covers[it].day.id }, beyondViewportPageCount = 1,
                modifier = Modifier.fillMaxWidth().motionFrames(motion.scenes && pager.isScrollInProgress).semantics {
                    contentDescription = "首页封面，左右滑动切换"
                }) { page ->
                val offset = remember(page, pager) {
                    { (pager.currentPage - page) + pager.currentPageOffsetFraction }
                }
                val semantics = if (page == current) Modifier else Modifier.clearAndSetSemantics { }
                Box(semantics.fillMaxWidth().graphicsLayer {
                    if (motion.scenes) {
                        val delta = abs(offset()).coerceAtMost(1f)
                        scaleX = 1f - .032f * delta
                        scaleY = scaleX
                    }
                }) { card(covers[page], settled == page, offset) }
            }
            Box(Modifier.padding(top = 6.dp).clip(CircleShape)
                .semantics { contentDescription = "管理首页封面"; stateDescription = "第 ${current + 1} 张，共 $total 张" }
                .clickable(role = Role.Button) { nav.push("covers") }
                .height(30.dp).padding(horizontal = 12.dp), contentAlignment = Alignment.Center) {
                Box(Modifier.clip(CircleShape).background(colors.surfaceVariant).padding(horizontal = 10.dp, vertical = 5.dp)) {
                    if (total > 7) {
                        Text("${current + 1} / $total", color = colors.onSurfaceVariant, fontSize = artworkSp(12f),
                            fontWeight = FontWeight.SemiBold, lineHeight = artworkSp(14f))
                    } else {
                        // Read the gesture in the draw phase. Dot changes must never remeasure the pager.
                        Canvas(Modifier.size((total * 12).dp, 5.dp)) {
                            val x = if (motion.scenes) pager.currentPage + pager.currentPageOffsetFraction else current.toFloat()
                            val step = size.width / total
                            val h = size.height
                            repeat(total) { n ->
                                drawCircle(dotIdle, h / 2, Offset(step * (n + .5f), h / 2))
                            }
                            val progress = x - kotlin.math.floor(x)
                            val half = step * (.5f + .8f * progress * (1f - progress))
                            drawRoundRect(dotActive, Offset(step * (x + .5f) - half, 0f),
                                Size(2 * half, h), CornerRadius(h / 2))
                        }
                    }
                }
            }
        }
    }
}

@Composable fun HomeCoverSettings() {
    val nav = LocalNav.current
    val data = LocalLibrary.current
    val today = LocalToday.current
    val visible = remember(data) { data.visible }
    val pinned = remember(visible) { visible.filter { it.pinned }.sortedBy { it.coverOrder } }
    val others = remember(visible) { visible.filterNot { it.pinned } }
    val first = remember(data, today) { data.front(today) }
    val scroll = rememberLazyListState()
    val moves = LocalMotion.current.moves
    val order = remember(scroll, pinned) {
        CoverOrder(scroll, pinned) { ids -> nav.update({ nav.store.reorderCovers(ids) }) }
    }
    val scope = rememberCoroutineScope()
    var adding by rememberSaveable { mutableStateOf(false) }
    fun promote(day: Day) {
        nav.update({ nav.store.save(day.copy(pinned = true), first = true) }) {
            scope.launch { if (moves) scroll.animateScrollToItem(0) else scroll.scrollToItem(0) }
            nav.message("已设为首张封面")
        }
    }
    Column(Modifier.fillMaxSize().padding(bottom = 12.dp)) {
        Bar("首页封面", nav::pop)
        LazyColumn(Modifier.weight(1f).padding(horizontal = edge).reorderCovers(order), state = scroll,
            userScrollEnabled = order.dragging == null, contentPadding = PaddingValues(bottom = 20.dp)) {
            if (first != null) item {
                CoverCard(first, Modifier.fillMaxWidth())
                Spacer(Modifier.height(14.dp))
            }
            item {
                if (pinned.isEmpty()) {
                    if (first == null) {
                        EmptyView("还没有可选的封面", "先记下一个日子，它会出现在这里。", Sticker.GULL)
                    } else {
                        Text("自动选择封面", Modifier.padding(start = 3.dp), fontWeight = FontWeight.Bold, fontSize = 18.sp)
                        Caption("首页优先展示离今天最近的个人日子。固定当前封面后，可添加更多日子并左右滑动查看。",
                            Modifier.padding(start = 3.dp, top = 5.dp, bottom = 14.dp))
                        Group {
                            ActionRow(R.drawable.ic_pin, "固定当前封面", first.day.title) { promote(first.day) }
                        }
                    }
                } else {
                    Row(Modifier.fillMaxWidth().padding(horizontal = 3.dp), verticalAlignment = Alignment.CenterVertically) {
                        Text("已固定 ${pinned.size} 个日子", Modifier.weight(1f), fontWeight = FontWeight.Bold, fontSize = 18.sp)
                        if (pinned.size > 1) Caption("长按拖动排序")
                    }
                    Caption("首页左右滑动即可切换。跟随首页的小组件始终显示首张。",
                        Modifier.padding(start = 3.dp, top = 5.dp, bottom = 14.dp))
                }
            }
            itemsIndexed(order.cards, key = { _, item -> item.id }) { index, day ->
                val motion = if (!moves || order.dragging == day.id) Modifier else Modifier.animateItem()
                val row = with(order) { motion.coverRow(index, day.id) }
                Row(row.fillMaxWidth().clip(cardShape).background(colors.surface)
                    .heightIn(min = 84.dp).padding(start = 12.dp, end = 2.dp, top = 9.dp, bottom = 9.dp),
                    verticalAlignment = Alignment.CenterVertically) {
                    val image = Modifier.size(67.dp, 48.dp).clip(RoundedCornerShape(11.dp))
                    if (day.photo == null) Image(painterResource(day.cover.thumb), null, image, contentScale = ContentScale.Crop)
                    else Box(image) { PhotoOrArt(day, Modifier.fillMaxSize()) }
                    Spacer(Modifier.width(11.dp))
                    Column(Modifier.weight(1f)) {
                        Text(day.title, fontWeight = FontWeight.SemiBold, fontSize = 15.sp, lineHeight = 21.sp,
                            maxLines = 2, overflow = TextOverflow.Ellipsis)
                        Caption(if (day.photo != null) "我的照片" else day.cover.label)
                    }
                    if (index == 0) Text("首张", Modifier.clip(CircleShape).background(colors.primaryContainer)
                        .padding(horizontal = 12.dp, vertical = 5.dp), color = colors.onPrimaryContainer,
                        fontSize = 13.sp, fontWeight = FontWeight.Medium)
                    else TextButton(onClick = { promote(day) }, contentPadding = PaddingValues(horizontal = 6.dp)) {
                        Text("设为首张", fontSize = 13.sp)
                    }
                    GlyphButton(R.drawable.ic_x, "移出封面，${day.title}", size = 18.dp, tint = colors.onSurfaceVariant) {
                        nav.togglePin(day)
                    }
                }
                Spacer(Modifier.height(10.dp))
            }
        }
        Primary(if (others.isEmpty()) "新建日子" else "添加封面", Modifier.padding(horizontal = edge).fillMaxWidth(),
            icon = R.drawable.ic_plus) {
            if (others.isEmpty()) nav.add() else adding = true
        }
    }
    if (adding) PickDaySheet("添加到首页封面", others, { adding = false }) { promote(it) }
}
