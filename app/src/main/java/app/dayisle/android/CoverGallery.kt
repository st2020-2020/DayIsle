package app.dayisle.android

import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.grid.rememberLazyGridState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/** The day editor and each widget get an independent draft. Back discards the preview. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable fun CoverGallery(
    count: Count,
    initial: Cover?,
    close: () -> Unit,
    allowFollow: Boolean = false,
    accept: (Cover?) -> Unit,
) {
    var chosen by rememberSaveable { mutableStateOf(initial) }
    var group by rememberSaveable { mutableStateOf<CoverGroup?>(null) }
    val options = remember(group) { gallery.filter { group == null || it.group == group } }
    val state = rememberLazyGridState(initialFirstVisibleItemIndex = gallery.indexOf(initial).coerceAtLeast(0))
    LaunchedEffect(group) {
        state.scrollToItem(options.indexOf(chosen).coerceAtLeast(0))
    }
    val theme = chosen
    val selection = if (theme == null) count else count.copy(day = count.day.copy(cover = theme, photo = null))
    ModalBottomSheet(onDismissRequest = close, containerColor = colors.surface,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        dragHandle = null, shape = RoundedCornerShape(topStart = 30.dp, topEnd = 30.dp)) {
        BoxWithConstraints(Modifier.fillMaxWidth().fillMaxHeight(.92f).padding(horizontal = edge).padding(bottom = 12.dp)) {
            val wide = maxWidth > maxHeight
            val columns = if (wide || maxWidth < 302.dp) 2 else 3
            val previewWidth = minOf(maxWidth, maxHeight * .34f * COVER_ASPECT)
            Column(Modifier.fillMaxSize(), horizontalAlignment = Alignment.CenterHorizontally) {
                Spacer(Modifier.height(10.dp))
                Box(Modifier.size(34.dp, 4.dp).background(colors.outlineVariant, CircleShape))
                Row(Modifier.fillMaxWidth().heightIn(min = 54.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text("封面图库", fontWeight = FontWeight.Bold, fontSize = 19.sp)
                    Spacer(Modifier.width(9.dp))
                    Caption(theme?.label ?: "跟随日子", Modifier.weight(1f))
                    if (allowFollow && theme != null) {
                        TextButton(onClick = { chosen = null }) { Text("跟随日子") }
                    }
                    GlyphButton(R.drawable.ic_x, "关闭图库", action = close)
                }
                if (!wide) {
                    GalleryPreview(selection, Modifier.width(previewWidth))
                    Spacer(Modifier.height(6.dp))
                }
                GalleryTabs(group) { group = it }
                Row(Modifier.fillMaxWidth().weight(1f), horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                    if (wide) {
                        Box(Modifier.weight(1f).fillMaxHeight(), contentAlignment = Alignment.Center) {
                            GalleryPreview(selection, Modifier.fillMaxWidth())
                        }
                    }
                    LazyVerticalGrid(
                        columns = GridCells.Fixed(columns),
                        modifier = Modifier.weight(1f).fillMaxHeight(),
                        state = state,
                        contentPadding = PaddingValues(top = 8.dp, bottom = 12.dp),
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp),
                    ) {
                        items(options, key = { it.name }) { option ->
                            val active = option == theme
                            Column(Modifier.clip(RoundedCornerShape(14.dp)).selectable(active) { chosen = option },
                                horizontalAlignment = Alignment.CenterHorizontally) {
                                CoverThumbnail(option, active, Modifier.fillMaxWidth().aspectRatio(1.5f))
                                Text(option.label, Modifier.padding(top = 5.dp), fontSize = 13.sp,
                                    fontWeight = if (active) FontWeight.Bold else FontWeight.Medium,
                                    color = if (active) colors.primary else colors.onSurfaceVariant,
                                    maxLines = 1, overflow = TextOverflow.Ellipsis)
                            }
                        }
                    }
                }
                Spacer(Modifier.height(8.dp))
                Primary(if (theme == null) "跟随日子封面" else "使用这张封面", Modifier.fillMaxWidth()) { accept(theme) }
            }
        }
    }
}

@Composable private fun GalleryPreview(count: Count, modifier: Modifier) {
    Crossfade(count, modifier.aspectRatio(COVER_ASPECT), animationSpec = tween(LocalMotion.current.duration(208)), label = "切换图片") { current ->
        CoverCard(current, Modifier.fillMaxWidth(), scene = true)
    }
}

@Composable private fun GalleryTabs(selected: CoverGroup?, choose: (CoverGroup?) -> Unit) {
    val tabs = listOf(null) + CoverGroup.entries
    val size = if (LocalDensity.current.fontScale > 1.2f) 13.sp else 15.sp
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
        for (item in tabs) {
            val active = selected == item
            Column(Modifier.weight(1f).heightIn(min = 48.dp).clip(RoundedCornerShape(12.dp))
                .selectable(active, role = Role.Tab) { choose(item) }.padding(top = 10.dp),
                horizontalAlignment = Alignment.CenterHorizontally) {
                Text(item?.label ?: "全部", fontSize = size, fontWeight = if (active) FontWeight.Bold else FontWeight.Medium,
                    color = if (active) colors.primary else colors.onSurfaceVariant, maxLines = 1)
                Spacer(Modifier.height(6.dp))
                if (active) Box(Modifier.size(20.dp, 3.dp).background(colors.primary, CircleShape))
            }
        }
    }
}

@Composable fun CoverThumbnail(cover: Cover, active: Boolean, modifier: Modifier) {
    val shape = RoundedCornerShape(14.dp)
    Box(modifier.clip(shape).then(if (active) Modifier.border(2.5.dp, colors.primary, shape) else Modifier)) {
        Image(painterResource(cover.thumb), null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
        if (active) Box(Modifier.align(Alignment.BottomEnd).padding(6.dp).size(20.dp).background(colors.primary, CircleShape),
            contentAlignment = Alignment.Center) { Glyph(R.drawable.ic_check, 14.dp, colors.onPrimary) }
    }
}
