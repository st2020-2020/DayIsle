package app.dayisle.android

import androidx.activity.compose.BackHandler
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.animateIntAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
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
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntOffset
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
    var topics by rememberSaveable { mutableStateOf(false) }
    var searching by rememberSaveable { mutableStateOf(false) }
    var query by rememberSaveable { mutableStateOf("") }
    var replay by remember { mutableIntStateOf(0) }
    // Returning from the theme index keeps the current artwork at rest.
    // Selecting a new picture or tapping replay starts a fresh scene.
    var playSelection by remember(chosen, replay) { mutableStateOf(true) }
    val closeTopics = {
        playSelection = false
        topics = false
    }
    // Search the entire library even when opened from one collection.
    val options = remember(tab, searching, query) {
        if (searching) galleryMatches(ALL_COVERS, query) else galleryMatches(tab, "")
    }
    val showTerms = remember(tab, searching, query) { showingSolarTerms(tab, query, searching) }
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
            BackHandler(enabled = topics, onBack = closeTopics)
            Crossfade(topics, Modifier.fillMaxSize(), animationSpec = tween(LocalMotion.current.duration(178)),
                label = "浏览封面主题") { showTopics ->
                if (showTopics) {
                    TopicIndex(tab, done = closeTopics) {
                        tab = it
                        closeTopics()
                    }
                    return@Crossfade
                }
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
                        GalleryPreview(selection, Modifier.width(previewWidth), replay, playSelection) { replay++ }
                        Spacer(Modifier.height(6.dp))
                    }
                    if (searching && query.isBlank()) {
                        Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).heightIn(min = 48.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalAlignment = Alignment.CenterVertically) {
                            for (term in gallerySuggestions) {
                                SuggestionChip(
                                    onClick = { query = term; focus.clearFocus() },
                                    label = { Text(term, maxLines = 1) },
                                    shape = CircleShape,
                                )
                            }
                        }
                    } else if (searching) {
                        Row(Modifier.fillMaxWidth().heightIn(min = 48.dp), verticalAlignment = Alignment.CenterVertically) {
                            Caption("共 ${options.size} 张", Modifier.weight(1f), maxLines = 1)
                            Caption("已选  ${theme?.label ?: "跟随日子"}", maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    } else {
                        GalleryTabs(tab, openTopics = { topics = true }) { tab = it }
                    }
                    Row(Modifier.fillMaxWidth().weight(1f), horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                        if (wide) {
                            Box(Modifier.weight(1f).fillMaxHeight(), contentAlignment = Alignment.Center) {
                                GalleryPreview(selection, Modifier.fillMaxWidth(), replay, playSelection) { replay++ }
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
                                    val term = if (showTerms) solarTermsByCover[option] else null
                                    CoverThumbnail(option, active, Modifier.fillMaxWidth().aspectRatio(1.5f), term)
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
}

@Composable private fun GallerySearch(query: String, modifier: Modifier, update: (String) -> Unit) {
    val requester = remember { FocusRequester() }
    val focus = LocalFocusManager.current
    LaunchedEffect(Unit) { requester.requestFocus() }
    Row(modifier.heightIn(min = 46.dp).clip(RoundedCornerShape(15.dp)).background(colors.surfaceVariant)
        .padding(start = 12.dp, end = if (query.isEmpty()) 12.dp else 4.dp), verticalAlignment = Alignment.CenterVertically) {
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
                    if (query.isEmpty()) Text("搜名称、场合或画风", color = colors.outline, fontSize = 15.sp,
                        maxLines = 1, overflow = TextOverflow.Ellipsis)
                    input()
                }
            })
        if (query.isNotEmpty()) GlyphButton(R.drawable.ic_x, "清空搜索", action = { update(""); requester.requestFocus() })
    }
}

@Composable private fun GalleryPreview(
    count: Count, modifier: Modifier, replay: Int, play: Boolean, again: () -> Unit,
) {
    Crossfade(count, modifier.aspectRatio(COVER_ASPECT), animationSpec = tween(LocalMotion.current.duration(208)), label = "切换图片") { current ->
        val canReplay = LocalMotion.current.scenes && current.day.photo == null
        CoverCard(current, Modifier.fillMaxWidth(), scene = play && current == count, replay = replay,
            onReplay = if (canReplay) again else null)
    }
}

/** The style shortcuts and edition index reuse the same thumbnail cache. */
@Composable private fun TopicIndex(
    active: String,
    done: () -> Unit,
    choose: (String) -> Unit,
) {
    val density = LocalDensity.current
    val cellWidth = maxOf(76.dp, with(density) { 14.sp.toDp() * 4 + 12.dp })
    Column(Modifier.fillMaxSize()) {
        Row(Modifier.fillMaxWidth().heightIn(min = 60.dp), verticalAlignment = Alignment.CenterVertically) {
            GlyphButton(R.drawable.ic_chevron_left, "返回封面图库", action = done)
            Text("按主题挑选", fontWeight = FontWeight.Bold, fontSize = 19.sp)
            Spacer(Modifier.weight(1f))
            Caption("${galleryTopics.size} 组")
        }
        LazyVerticalGrid(
            columns = GridCells.Adaptive(cellWidth), modifier = Modifier.weight(1f).fillMaxWidth()
                .semantics { contentDescription = "封面主题网格" },
            contentPadding = PaddingValues(top = 4.dp, bottom = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp),
        ) {
            // Keep the back action reachable while allowing the shortcuts
            // to scroll away, even in landscape and split-screen windows.
            item(key = "shortcuts", span = { GridItemSpan(maxLineSpan) }) {
                TopicShortcuts(active, choose)
            }
            for ((heading, topics) in topicSections) {
                item(key = heading, span = { GridItemSpan(maxLineSpan) }) {
                    Row(Modifier.fillMaxWidth().padding(top = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                        Text(heading, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, color = colors.onSurface)
                        Spacer(Modifier.width(8.dp))
                        Caption("${topics.size} 组")
                    }
                }
                items(topics, key = { it.first().group.name }) { covers ->
                    val first = covers.first()
                    val title = first.group.label
                    val selected = title == active
                    Column(Modifier.clip(RoundedCornerShape(14.dp))
                        .selectable(selected, role = Role.Tab) { choose(title) },
                        horizontalAlignment = Alignment.CenterHorizontally) {
                        CoverThumbnail(first, selected, Modifier.fillMaxWidth().aspectRatio(1.5f))
                        Row(Modifier.padding(top = 4.dp, start = 2.dp, end = 2.dp), verticalAlignment = Alignment.CenterVertically) {
                            Text(title, Modifier.weight(1f, false), fontSize = 14.sp, fontWeight = FontWeight.SemiBold,
                                maxLines = 1, overflow = TextOverflow.Ellipsis,
                                color = if (selected) colors.primary else colors.onSurface)
                            Spacer(Modifier.width(4.dp))
                            Caption(covers.size.toString(), maxLines = 1)
                        }
                    }
                }
            }
        }
    }
}

@Composable private fun CollectionShortcuts(active: String, choose: (String) -> Unit) {
    val width = with(LocalDensity.current) { maxOf(56.dp, 14.sp.toDp() * 3.2f + 12.dp) }
    BoxWithConstraints(Modifier.fillMaxWidth()) {
        // At large font scales the counts need a second row to stay legible.
        val columns = if (maxWidth < width * galleryShortcuts.size + 24.dp) 2 else galleryShortcuts.size
        Column(Modifier.fillMaxWidth().selectableGroup(), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            for (names in galleryShortcuts.chunked(columns)) {
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    for (name in names) {
                        val selected = name == active
                        Column(Modifier.weight(1f).heightIn(min = 60.dp).clip(RoundedCornerShape(16.dp))
                            .background(if (selected) colors.primaryContainer else colors.surfaceVariant)
                            .selectable(selected, role = Role.Tab) { choose(name) }.padding(vertical = 6.dp),
                            verticalArrangement = Arrangement.Center, horizontalAlignment = Alignment.CenterHorizontally) {
                            Text(name, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 1,
                                color = if (selected) colors.primary else colors.onSurface)
                            Caption("${galleryMatches(name, "").size} 张", maxLines = 1)
                        }
                    }
                }
            }
        }
    }
}

@Composable private fun TopicShortcuts(active: String, choose: (String) -> Unit) {
    val density = LocalDensity.current
    val styleWidth = maxOf(48.dp, with(density) { maxOf(14.sp.toDp() * 2, 11.sp.toDp() * 3) + 12.dp })
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        CollectionShortcuts(active, choose)
        // Keep all ten styles visible on typical portrait screens. Large text
        // and split screen share one scroll position across both rows.
        BoxWithConstraints(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp))
            .background(colors.surfaceVariant).padding(4.dp)) {
            val compact = maxWidth < styleWidth * galleryStyleRows.maxOf { it.size }
            val scroll = if (compact) Modifier.horizontalScroll(rememberScrollState()) else Modifier.fillMaxWidth()
            Column(scroll.selectableGroup(), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                for (styles in galleryStyleRows) {
                    Row {
                        for (style in styles) {
                            val selected = style == active
                            val cell = if (compact) Modifier.width(styleWidth) else Modifier.weight(1f)
                            Column(cell.clip(RoundedCornerShape(12.dp))
                                .then(if (selected) Modifier.background(colors.surface) else Modifier)
                                .selectable(selected, role = Role.Tab) { choose(style) }.heightIn(min = 52.dp),
                                horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
                                Text(style, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, maxLines = 1,
                                    color = if (selected) colors.primary else colors.onSurface)
                                Text("${galleryMatches(style, "").size} 张", fontSize = 11.sp, maxLines = 1,
                                    color = colors.onSurfaceVariant)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable private fun GalleryTabs(selected: String, openTopics: () -> Unit, choose: (String) -> Unit) {
    val density = LocalDensity.current
    val textSize = if (density.fontScale > 1.2f) 13.sp else 15.sp
    val tabWidth = maxOf(48.dp, with(density) { textSize.toDp() * 2 + 16.dp })
    val step = with(density) { tabWidth.roundToPx() }
    val scroll = rememberScrollState()
    val motion = LocalMotion.current
    var viewport by remember { mutableIntStateOf(0) }
    var positioned by remember { mutableStateOf(false) }
    LaunchedEffect(selected, viewport, step) {
        if (viewport > 0) {
            val index = galleryTabs.indexOf(selected).coerceAtLeast(0)
            val x = (index * step - (viewport - step) / 2).coerceAtLeast(0)
            if (positioned && motion.moves) scroll.animateScrollTo(x, tween(motion.duration(242))) else scroll.scrollTo(x)
            positioned = true
        }
    }
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.weight(1f).onSizeChanged { viewport = it.width }.horizontalScroll(scroll)) {
            Row(Modifier.selectableGroup()) {
                for (item in galleryTabs) {
                    val active = selected == item
                    Box(Modifier.width(tabWidth).heightIn(min = 48.dp).clip(RoundedCornerShape(12.dp))
                        .selectable(active, role = Role.Tab) { choose(item) }.padding(bottom = 6.dp),
                        contentAlignment = Alignment.Center) {
                        Text(item, Modifier.padding(horizontal = 4.dp), fontSize = textSize,
                            fontWeight = if (active) FontWeight.Bold else FontWeight.Medium,
                            color = if (active) colors.primary else colors.onSurfaceVariant,
                            maxLines = 1, overflow = TextOverflow.Ellipsis)
                    }
                }
            }
            // Animate one indicator without allocating an animation per theme.
            val index = galleryTabs.indexOf(selected).coerceAtLeast(0)
            // Each tab is rounded to pixels independently by Row. Use the
            // same step so fractional densities cannot accumulate drift.
            val indicator = 21.dp
            val start = index * step + (step - with(density) { indicator.roundToPx() }) / 2
            val marker by animateIntAsState(start, tween(motion.duration(210)), label = "主题选择")
            Box(Modifier.align(Alignment.BottomStart).offset { IntOffset(marker, 0) }
                .padding(bottom = 5.dp).size(indicator, 3.dp).background(colors.primary, CircleShape))
        }
        GlyphButton(R.drawable.ic_layout_grid, "查看所有封面主题", tint = colors.onSurfaceVariant,
            size = 20.dp, action = openTopics)
    }
}

@Composable fun CoverThumbnail(cover: Cover, active: Boolean, modifier: Modifier, term: String? = null) {
    val shape = RoundedCornerShape(14.dp)
    Box(modifier.clip(shape).then(if (active) Modifier.border(2.5.dp, colors.primary, shape) else Modifier)) {
        ThumbnailArt(cover, Modifier.fillMaxSize())
        if (term != null) {
            Text(term, Modifier.align(Alignment.TopStart).padding(6.dp)
                .background(colors.surface.copy(alpha = .92f), RoundedCornerShape(7.dp))
                .padding(horizontal = 6.dp, vertical = 2.dp), color = colors.onSurface,
                fontWeight = FontWeight.SemiBold, fontSize = 11.sp, lineHeight = 14.sp,
                maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        if (active) Box(Modifier.align(Alignment.BottomEnd).padding(6.dp).size(20.dp).background(colors.primary, CircleShape),
            contentAlignment = Alignment.Center) { Glyph(R.drawable.ic_check, 14.dp, colors.onPrimary) }
    }
}
