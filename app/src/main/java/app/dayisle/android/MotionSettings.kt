package app.dayisle.android

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import kotlin.math.abs

private val samples = listOf(Cover.SPRING, Cover.WHALE, Cover.WINTER, Cover.STREET, Cover.WOOL, Cover.MAIL)
    .let { it + gallery.filterNot(it::contains) }

@Composable internal fun MotionSettings() {
    val nav = LocalNav.current
    val preferences = LocalLibrary.current.prefs
    val limits = LocalMotionLimits.current
    val today = LocalToday.current
    val style = LocalMotion.current
    val pager = rememberPagerState { samples.size }
    val strip = rememberLazyListState()
    val scope = rememberCoroutineScope()
    val artwork = samples[pager.currentPage]
    LaunchedEffect(pager.settledPage) {
        val selected = pager.settledPage
        val viewport = strip.layoutInfo
        val position = viewport.visibleItemsInfo.find { it.index == selected }
        if (position == null || position.offset < 0 ||
            position.offset + position.size > viewport.viewportEndOffset - viewport.afterContentPadding) {
            val start = (selected - 1).coerceAtLeast(0)
            if (style.moves) strip.animateScrollToItem(start) else strip.scrollToItem(start)
        }
    }
    var replay by remember { mutableIntStateOf(0) }
    val tone = animateColorAsState(artwork.reflection, tween(style.duration(435)), label = "插画映色")
    CoverLight(tone)
    Column(Modifier.fillMaxSize()) {
        Bar("动效", nav::pop) {
            Caption("${pager.currentPage + 1} / ${samples.size}", Modifier.padding(end = 14.dp))
        }
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(bottom = 30.dp)) {
            HorizontalPager(pager, Modifier.padding(horizontal = edge).motionFrames(style.scenes && pager.isScrollInProgress)
                .semantics { contentDescription = "动效预览" },
                beyondViewportPageCount = 1, pageSpacing = 10.dp, key = { samples[it].name }) { page ->
                val sample = samples[page]
                val demo = remember(sample, today) {
                    Day(title = "下次旅行", cover = sample, date = today.plusDays(26)).count(today)
                }
                val offset = remember(pager, page) {
                    { (pager.currentPage - page) + pager.currentPageOffsetFraction }
                }
                val active = page == pager.settledPage
                val semantics = if (page == pager.currentPage) Modifier else Modifier.clearAndSetSemantics { }
                CoverCard(demo, semantics.fillMaxWidth(), scene = active, replay = replay, offset = offset,
                    onReplay = if (style.scenes) ({ replay++ }) else null)
            }
            Spacer(Modifier.height(12.dp))
            LazyRow(state = strip, horizontalArrangement = Arrangement.spacedBy(10.dp), contentPadding = PaddingValues(horizontal = edge)) {
                itemsIndexed(samples, key = { _, item -> item.name }) { index, item ->
                    val active = item == artwork
                    Column(Modifier.width(74.dp).clip(RoundedCornerShape(14.dp))
                        .selectable(active) {
                            if (active) replay++ else scope.launch {
                                if (style.scenes && abs(index - pager.currentPage) <= 2) {
                                    pager.animateScrollToPage(index, animationSpec = tween(363, easing = Settle))
                                } else pager.scrollToPage(index)
                            }
                        },
                        horizontalAlignment = Alignment.CenterHorizontally) {
                        CoverThumbnail(item, active, Modifier.fillMaxWidth().aspectRatio(1.5f))
                        Text(item.label, Modifier.padding(top = 5.dp, bottom = 3.dp),
                            fontSize = artworkSp(12f), maxLines = 1,
                            color = if (active) colors.primary else colors.onSurfaceVariant,
                            fontWeight = if (active) FontWeight.SemiBold else FontWeight.Medium)
                    }
                }
            }
            Column(Modifier.padding(horizontal = edge)) {
                BlockTitle("动效风格")
                Group {
                    MotionStyle.entries.forEachIndexed { index, option ->
                        if (index > 0) Rule(18.dp)
                        val active = option == preferences.motion
                        Row(Modifier.fillMaxWidth().selectable(active, role = Role.RadioButton) {
                            if (!active) nav.savePrefs(preferences.copy(motion = option)) else replay++
                        }.padding(horizontal = 18.dp, vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
                            Column(Modifier.weight(1f)) {
                                Text(option.title, fontSize = 16.sp, fontWeight = FontWeight.SemiBold,
                                    color = if (active) colors.primary else colors.onSurface)
                                Caption(when (option) {
                                    MotionStyle.LIVE -> "封面有视差，插画和风景小组件可播放短动画"
                                    MotionStyle.GENTLE -> "保留淡入淡出，关闭插画动画和视差"
                                    MotionStyle.STILL -> "直接切换页面和封面，桌面小组件保持静止"
                                }, Modifier.padding(top = 3.dp))
                            }
                            Spacer(Modifier.width(10.dp))
                            if (active) Glyph(R.drawable.ic_check, 21.dp, colors.primary)
                        }
                    }
                }
                Caption(when {
                    !limits.enabled -> "系统已关闭动画，日屿会暂时使用静止模式。"
                    limits.saving && preferences.motion == MotionStyle.LIVE -> "省电模式已开启，日屿会暂时使用轻柔动效。"
                    style.scenes -> "左右滑动切换插画，轻点星光重播。预览不会更改你的日子。"
                    else -> "选择上方插画预览切换效果，不会更改你的日子。"
                }, Modifier.padding(top = 12.dp, start = 4.dp, end = 4.dp))
            }
        }
    }
}
