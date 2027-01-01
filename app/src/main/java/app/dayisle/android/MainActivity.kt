@file:OptIn(androidx.compose.animation.ExperimentalSharedTransitionApi::class)

package app.dayisle.android

import android.app.Activity
import android.appwidget.AppWidgetManager
import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.*
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.unit.dp
import androidx.core.view.WindowCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.*
import java.time.LocalDate

const val SHORTCUT_ADD = "app.dayisle.android.SHORTCUT_ADD"
const val SHORTCUT_CALENDAR = "app.dayisle.android.SHORTCUT_CALENDAR"
const val SHORTCUT_REMINDERS = "app.dayisle.android.SHORTCUT_REMINDERS"
private val shortcutActions = setOf(SHORTCUT_ADD, SHORTCUT_CALENDAR, SHORTCUT_REMINDERS)

class MainActivity : ComponentActivity() {
    private var pending by mutableStateOf<String?>(null)
    private var pendingShortcut by mutableStateOf<String?>(null)
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        if (savedInstanceState == null) {
            pending = intent.getStringExtra(DAY_ID)
            pendingShortcut = intent.action?.takeIf { it in shortcutActions }
        }
        setContent {
            Island(this, pending, pendingShortcut, { pending = null }, { pendingShortcut = null })
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        pending = intent.getStringExtra(DAY_ID)
        pendingShortcut = intent.action?.takeIf { it in shortcutActions }
    }
}

@Stable
class Navigator(
    val activity: MainActivity, val scope: CoroutineScope,
    val snackbar: SnackbarHostState,
    private val history: MutableState<List<String>>
) {
    val store get() = activity.repository
    val stack get() = history.value
    // A message belongs to the screen that requested it. On a compact display a
    // lingering undo bar can otherwise intercept taps intended for the next page.
    private fun navigate(routes: List<String>) {
        snackbar.currentSnackbarData?.dismiss()
        history.value = routes
    }
    fun pop() {
        if (stack.size > 1) navigate(stack.dropLast(1)) else activity.finish()
    }
    fun push(route: String) {
        if (route != stack.last()) navigate(stack + route)
    }
    fun returnHome() = navigate(listOf("main"))
    fun detail(id: String) = push("detail/$id")
    fun add(date: LocalDate? = null, kind: Kind = Kind.COUNTDOWN) = push("add/${date ?: ""}/${kind.name}")
    fun milestone(day: Day, date: LocalDate) = push("add/$date/COUNTDOWN/${day.id}")
    fun message(text: String) {
        scope.launch {
            snackbar.currentSnackbarData?.dismiss()
            snackbar.showSnackbar(text, duration = SnackbarDuration.Short)
        }
    }
    fun savePrefs(prefs: Preferences) {
        scope.launch { withContext(Dispatchers.IO) { store.preferences(prefs) } }
    }
    fun update(action: () -> Unit, done: () -> Unit = {}) {
        scope.launch {
            try {
                withContext(Dispatchers.IO) { action() }
                done()
            } catch (e: CancellationException) { throw e }
            catch (_: Exception) { message("操作未完成，请检查存储空间后重试") }
        }
    }
}

val LocalNav = staticCompositionLocalOf<Navigator> { error("页面没有导航") }
val LocalLibrary = compositionLocalOf<Library> { error("尚未加载") }
val LocalToday = compositionLocalOf { LocalDate.now() }
val LocalNotifications = compositionLocalOf { true }

@Composable private fun ScreenStack(stack: List<String>, content: @Composable (List<String>) -> Unit) {
    val motion = LocalMotion.current
    SharedTransitionLayout(Modifier.fillMaxSize()) {
        val space = this
        AnimatedContent(stack, Modifier.fillMaxSize(), contentKey = { it.last() },
            transitionSpec = { screenMotion(motion) }, label = "切换页面") { target ->
            val link = remember(space, this) { CoverTravel(space, this) }
            CompositionLocalProvider(LocalCoverTravel provides link) {
                Box(Modifier.fillMaxSize().background(colors.background)) { content(target) }
            }
        }
    }
}

@Composable private fun Island(activity: MainActivity, pending: String?, pendingShortcut: String?,
                               consumed: () -> Unit, shortcutConsumed: () -> Unit) {
    val store = activity.repository
    val scope = rememberCoroutineScope()
    val history = rememberSaveable { mutableStateOf(listOf("main")) }
    val snackbar = remember { SnackbarHostState() }
    val nav = remember { Navigator(activity, scope, snackbar, history) }
    var deferredDay by rememberSaveable { mutableStateOf<String?>(null) }
    var deferredShortcut by rememberSaveable { mutableStateOf<String?>(null) }
    var openCalendarTick by rememberSaveable { mutableIntStateOf(0) }
    var enabled by remember { mutableStateOf(activity.notificationsEnabled()) }
    val library by store.library.collectAsStateWithLifecycle()
    var failed by remember { mutableStateOf(false) }
    val app = activity.applicationContext as IsleApp
    val today by app.dayClock.today.collectAsStateWithLifecycle()
    fun load() {
        failed = false
        scope.launch {
            try { withContext(Dispatchers.IO) { store.load() } }
            catch (e: CancellationException) { throw e }
            catch (_: Exception) { failed = true }
        }
    }
    LaunchedEffect(Unit) { load() }
    LifecycleEventEffect(Lifecycle.Event.ON_RESUME) {
        app.dayClock.sync()
        enabled = activity.notificationsEnabled()
        app.scope.launch {
            runCatching { Alerts.schedule(activity.applicationContext) }
            runCatching { DayWidget.updateAll(activity.applicationContext) }
        }
    }
    LaunchedEffect(pending, library != null) {
        if (pending != null && library != null) {
            if (library!![pending] != null) {
                deferredDay = pending
                if (nav.stack.last().substringBefore('/') in listOf("edit", "add")) {
                    nav.message("完成当前编辑后，将打开你点选的日子")
                }
            } else nav.message("这个日子已删除")
            consumed()
        }
    }
    LaunchedEffect(pendingShortcut, library != null) {
        if (pendingShortcut != null && library != null) {
            deferredShortcut = pendingShortcut
            shortcutConsumed()
        }
    }
    // A reminder or widget may be opened while the user has a half-written entry.
    LaunchedEffect(deferredDay, deferredShortcut, nav.stack.last(), library != null) {
        if (library == null || nav.stack.last().substringBefore('/') in listOf("edit", "add")) return@LaunchedEffect
        val id = deferredDay
        if (id != null) {
            deferredDay = null
            if (library!![id] != null) {
                nav.returnHome()
                nav.detail(id)
            }
            return@LaunchedEffect
        }
        val action = deferredShortcut ?: return@LaunchedEffect
        deferredShortcut = null
        when (action) {
            SHORTCUT_ADD -> { nav.returnHome(); nav.add() }
            SHORTCUT_REMINDERS -> { nav.returnHome(); nav.push("reminders") }
            SHORTCUT_CALENDAR -> { nav.returnHome(); openCalendarTick++ }
        }
    }
    val data = library
    IsleTheme(data?.prefs?.appearance ?: Appearance.AUTO, data?.prefs?.motion ?: MotionStyle.LIVE) {
        val view = LocalView.current
        val isLight = colors.background.luminance() > .5f
        SideEffect {
            WindowCompat.getInsetsController(activity.window, view).apply {
                isAppearanceLightStatusBars = isLight
                isAppearanceLightNavigationBars = isLight
            }
            if (android.os.Build.VERSION.SDK_INT >= 29) activity.window.isNavigationBarContrastEnforced = false
        }
        BoxWithConstraints(Modifier.fillMaxSize().background(if (nav.stack.last() == "main") colors.surface else colors.background)
            .windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Bottom)).background(colors.background)
            .windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Top + WindowInsetsSides.Horizontal)),
            contentAlignment = Alignment.TopCenter) {
            if (failed) {
                Column(Modifier.align(Alignment.Center).padding(24.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("暂时无法读取日子，请检查设备存储空间。")
                    TextButton({ load() }) { Text("重新读取") }
                }
            } else if (data != null) {
                val holder = rememberSaveableStateHolder()
                val stack = nav.stack
                BackHandler(stack.size > 1) { nav.pop() }
                CompositionLocalProvider(LocalNav provides nav, LocalLibrary provides data, LocalToday provides today,
                    LocalNotifications provides enabled, LocalSmall provides (maxWidth < 370.dp),
                    LocalShort provides (maxHeight < 710.dp)) {
                    ScreenStack(stack) { target ->
                        val key = target.last()
                        val path = key.split("/")
                        val day = data[path.getOrNull(1)]
                        DisposableEffect(key) {
                            onDispose { if (key !in nav.stack) holder.removeState(key) }
                        }
                        Box(Modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
                            Box(Modifier.widthIn(max = if (key == "main") 1100.dp else 600.dp).fillMaxSize()) {
                                holder.SaveableStateProvider(key) {
                                    when (path.first()) {
                                        "main" -> Home(openCalendarTick)
                                        "settings" -> Settings()
                                        "motion" -> MotionSettings()
                                        "widgets" -> WidgetStudio(WidgetSpec(WidgetStyle.SCENE, dayId = day?.id), nav::pop)
                                        "archive" -> Archive()
                                        "trash" -> RecentlyDeleted()
                                        "covers" -> HomeCoverSettings()
                                        "reminders" -> ReminderPage()
                                        "search" -> Search()
                                        "calc" -> DateCalcPage()
                                        "detail" -> if (day != null) Detail(day)
                                        "share" -> if (day != null) Share(day)
                                        "edit" -> if (day != null) Editor(day, showReminder = path.getOrNull(2) == "reminder")
                                        "add" -> Editor(null, path[1].takeIf { it.isNotEmpty() }?.let(LocalDate::parse),
                                            Kind.valueOf(path[2]), data[path.getOrNull(3)])
                                    }
                                }
                            }
                        }
                    }
                    val lift = when (stack.last().substringBefore('/')) {
                        "main", "widgets", "share", "detail", "covers" -> 86.dp
                        else -> 16.dp
                    }
                    SnackbarHost(snackbar, Modifier.align(Alignment.BottomCenter)
                        .padding(horizontal = 16.dp).padding(bottom = lift)) {
                        Snackbar(it, shape = androidx.compose.foundation.shape.RoundedCornerShape(18.dp),
                            containerColor = if (isLight) Color(0xFF1A2940) else Color(0xFF283A52),
                            contentColor = Color(0xFFF4F7FD), actionColor = Color(0xFF8EC0FF))
                    }
                }
            }
        }
    }
}

class WidgetSetup : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setResult(Activity.RESULT_CANCELED)
        enableEdgeToEdge()
        val id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID)
        val style = DayWidget.styleOf(this, id)
        if (style == null) { finish(); return }
        fun choose(spec: WidgetSpec) {
            lifecycleScope.launch {
                val updated = withContext(Dispatchers.IO) {
                    runCatching {
                        check(DayWidget.styleOf(this@WidgetSetup, id) == spec.style)
                        DayWidget.remember(this@WidgetSetup, id, spec)
                        DayWidget.updateAll(this@WidgetSetup)
                    }.isSuccess
                }
                if (updated) setResult(Activity.RESULT_OK, Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id))
                else android.widget.Toast.makeText(this@WidgetSetup, "小组件已失效，请重新添加", android.widget.Toast.LENGTH_SHORT).show()
                finish()
            }
        }
        val initial = DayWidget.resolve(this, id, style)
        lifecycleScope.launch(Dispatchers.IO) { repository.load() }
        setContent {
            val data by repository.library.collectAsStateWithLifecycle()
            val app = application as IsleApp
            val today by app.dayClock.today.collectAsStateWithLifecycle()
            LifecycleEventEffect(Lifecycle.Event.ON_RESUME) {
                if (app.dayClock.sync() || DayWidget.isStale(app)) app.refreshWidgets()
            }
            IsleTheme(data?.prefs?.appearance ?: Appearance.AUTO, data?.prefs?.motion ?: MotionStyle.LIVE) {
                val view = LocalView.current
                val light = colors.background.luminance() > .5f
                SideEffect {
                    WindowCompat.getInsetsController(window, view).apply {
                        isAppearanceLightStatusBars = light
                        isAppearanceLightNavigationBars = light
                    }
                }
                BoxWithConstraints(Modifier.fillMaxSize().background(colors.background).safeDrawingPadding(),
                    contentAlignment = Alignment.TopCenter) {
                    data?.let { db ->
                        CompositionLocalProvider(LocalLibrary provides db, LocalToday provides today,
                            LocalSmall provides (maxWidth < 370.dp)) {
                            Box(Modifier.widthIn(max = 600.dp).fillMaxSize()) {
                                WidgetStudio(initial, { finish() }, ::choose)
                            }
                        }
                    }
                }
            }
        }
    }
}
