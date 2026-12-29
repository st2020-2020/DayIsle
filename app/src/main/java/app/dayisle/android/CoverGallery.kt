package app.dayisle.android

import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.grid.rememberLazyGridState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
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
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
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
    var tab by rememberSaveable { mutableStateOf(ALL_COVERS) }
    var searching by rememberSaveable { mutableStateOf(false) }
    var query by rememberSaveable { mutableStateOf("") }
    var replay by remember { mutableIntStateOf(0) }
    // Search the entire library even when opened from one collection.
    val options = remember(tab, searching, query) {
        if (searching) galleryMatches(ALL_COVERS, query) else galleryMatches(tab, "")
    }
    val state = rememberLazyGridState(initialFirstVisibleItemIndex = options.indexOf(initial).coerceAtLeast(0))
    LaunchedEffect(tab, searching, query) {
        if (options.isNotEmpty()) state.scrollToItem(
            if (searching && query.isNotBlank()) 0 else options.indexOf(chosen).coerceAtLeast(0)
        )
    }
    val theme = chosen
    val selection = if (theme == null) count else count.copy(day = count.day.copy(cover = theme, photo = null))
    ModalBottomSheet(onDismissRequest = close, containerColor = colors.surface,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        dragHandle = null, shape = RoundedCornerShape(topStart = 30.dp, topEnd = 30.dp)) {
        val focus = LocalFocusManager.current
        BoxWithConstraints(Modifier.fillMaxWidth().fillMaxHeight(.92f).padding(horizontal = edge).padding(bottom = 12.dp)) {
            val wide = maxWidth > maxHeight && maxWidth >= 510.dp
            val columns = if (wide || maxWidth < 302.dp) 2 else 3
            val previewWidth = minOf(maxWidth, maxHeight * .34f * COVER_ASPECT)
            val showPreview = wide || maxHeight >= 410.dp
            Column(Modifier.fillMaxSize(), horizontalAlignment = Alignment.CenterHorizontally) {
                Spacer(Modifier.height(10.dp))
                Box(Modifier.size(34.dp, 4.dp).background(colors.outlineVariant, CircleShape))
                Row(Modifier.fillMaxWidth().heightIn(min = 54.dp), verticalAlignment = Alignment.CenterVertically) {
                    if (searching) {
                        GallerySearch(query, Modifier.weight(1f)) { query = it }
                        TextButton(onClick = { query = ""; searching = false }) { Text("取消") }
                    } else {
                        Text("封面图库", fontWeight = FontWeight.Bold, fontSize = 19.sp, maxLines = 1)
                        Spacer(Modifier.width(9.dp))
                        Text(theme?.label ?: "跟随日子", Modifier.weight(1f), fontSize = 13.sp,
                            color = colors.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        if (allowFollow && theme != null) {
                            TextButton(onClick = { chosen = null }) { Text("跟随日子", maxLines = 1) }
                        }
                        GlyphButton(R.drawable.ic_search, "搜索封面", action = { searching = true })
                        GlyphButton(R.drawable.ic_x, "关闭图库", action = close)
                    }
                }
                if (!wide && showPreview) {
                    GalleryPreview(selection, Modifier.width(previewWidth), replay) { replay++ }
                    Spacer(Modifier.height(6.dp))
                }
                if (searching) {
                    Row(Modifier.fillMaxWidth().heightIn(min = 36.dp), verticalAlignment = Alignment.CenterVertically) {
                        Caption("共 ${options.size} 张", Modifier.weight(1f))
                        Caption("已选  ${theme?.label ?: "跟随日子"}")
                    }
                } else {
                    GalleryTabs(tab) { tab = it }
                }
                Row(Modifier.fillMaxWidth().weight(1f), horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                    if (wide) {
                        Box(Modifier.weight(1f).fillMaxHeight(), contentAlignment = Alignment.Center) {
                            GalleryPreview(selection, Modifier.fillMaxWidth(), replay) { replay++ }
                        }
                    }
                    if (options.isEmpty()) {
                        Column(Modifier.weight(1f).fillMaxHeight().verticalScroll(rememberScrollState()),
                            horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
                            Caption("没有找到，试试「星空」「生日」或「海」")
                            TextButton(onClick = { query = "" }) { Text("查看全部封面") }
                        }
                    } else LazyVerticalGrid(
                        columns = GridCells.Fixed(columns),
                        modifier = Modifier.weight(1f).fillMaxHeight(),
                        state = state,
                        contentPadding = PaddingValues(top = 8.dp, bottom = 12.dp),
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp),
                    ) {
                        items(options, key = { it.name }) { option ->
                            val active = option == theme
                            Column(Modifier.clip(RoundedCornerShape(14.dp)).selectable(active) {
                                focus.clearFocus()
                                if (active) replay++ else chosen = option
                            }, horizontalAlignment = Alignment.CenterHorizontally) {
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

@Composable private fun GallerySearch(query: String, modifier: Modifier, update: (String) -> Unit) {
    val requester = remember { FocusRequester() }
    val focus = LocalFocusManager.current
    LaunchedEffect(Unit) { requester.requestFocus() }
    Row(modifier.heightIn(min = 46.dp).clip(RoundedCornerShape(15.dp)).background(colors.surfaceVariant)
        .padding(start = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Glyph(R.drawable.ic_search, 19.dp, colors.onSurfaceVariant)
        Spacer(Modifier.width(9.dp))
        BasicTextField(query, { update(it.take(48)) },
            Modifier.weight(1f).focusRequester(requester).semantics { contentDescription = "搜索封面名称或主题" },
            singleLine = true, textStyle = TextStyle(color = colors.onSurface, fontSize = 16.sp),
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
            keyboardActions = KeyboardActions(onSearch = { focus.clearFocus() }),
            cursorBrush = SolidColor(colors.primary),
            decorationBox = { input ->
                Box(Modifier.fillMaxWidth().heightIn(min = 44.dp), contentAlignment = Alignment.CenterStart) {
                    if (query.isEmpty()) Text("搜名称、主题或场合", color = colors.outline, fontSize = 15.sp, maxLines = 1)
                    input()
                }
            })
        if (query.isNotEmpty()) GlyphButton(R.drawable.ic_x, "清空搜索", action = { update(""); requester.requestFocus() })
    }
}

@Composable private fun GalleryPreview(count: Count, modifier: Modifier, replay: Int, again: () -> Unit) {
    Crossfade(count, modifier.aspectRatio(COVER_ASPECT), animationSpec = tween(LocalMotion.current.duration(208)), label = "切换图片") { current ->
        val canReplay = LocalMotion.current.scenes && current.day.photo == null
        CoverCard(current, Modifier.fillMaxWidth(), scene = true, replay = replay, onReplay = if (canReplay) again else null)
    }
}

@Composable private fun GalleryTabs(selected: String, choose: (String) -> Unit) {
    val density = LocalDensity.current
    val textSize = if (density.fontScale > 1.2f) 13.sp else 15.sp
    val tabWidth = maxOf(54.dp, with(density) { textSize.toDp() * 2 + 22.dp })
    val step = with(density) { tabWidth.roundToPx() }
    val scroll = rememberScrollState()
    val motion = LocalMotion.current
    var viewport by remember { mutableIntStateOf(0) }
    LaunchedEffect(selected, viewport, step) {
        if (viewport > 0) {
            val index = galleryTabs.indexOf(selected).coerceAtLeast(0)
            val x = (index * step - (viewport - step) / 2).coerceAtLeast(0)
            if (motion.moves) scroll.animateScrollTo(x, tween(motion.duration(242))) else scroll.scrollTo(x)
        }
    }
    Row(Modifier.fillMaxWidth().onSizeChanged { viewport = it.width }.horizontalScroll(scroll).selectableGroup()) {
        for (item in galleryTabs) {
            val active = selected == item
            val line by animateDpAsState(if (active) 21.dp else 0.dp, tween(motion.duration(168)), label = "主题选择")
            Column(Modifier.width(tabWidth).heightIn(min = 48.dp).clip(RoundedCornerShape(12.dp))
                .selectable(active, role = Role.Tab) { choose(item) }.padding(top = 10.dp),
                horizontalAlignment = Alignment.CenterHorizontally) {
                Text(item, fontSize = textSize, fontWeight = if (active) FontWeight.Bold else FontWeight.Medium,
                    color = if (active) colors.primary else colors.onSurfaceVariant, maxLines = 1)
                Spacer(Modifier.height(6.dp))
                Box(Modifier.size(line, 3.dp).background(colors.primary, CircleShape))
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
