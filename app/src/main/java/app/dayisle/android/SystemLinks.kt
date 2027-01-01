package app.dayisle.android

import android.Manifest
import android.app.*
import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.*
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.content.res.Configuration
import android.util.SizeF
import android.widget.RemoteViews
import androidx.core.content.edit
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
import java.time.Instant
import java.time.LocalDate
import java.time.ZonedDateTime
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.withContext
import kotlin.math.abs
import kotlin.math.roundToInt

const val DAY_ID = "day_id"
private const val REMINDER = "app.dayisle.android.REMINDER"
private const val MIDNIGHT = "app.dayisle.android.MIDNIGHT"
private const val PIN_COMPLETE = "app.dayisle.android.WIDGET_PINNED"
private const val CHANNEL = "important_days"
private const val WIDGET_REFRESH_JOB_ID = 4201
private const val RENDERED_DATE = "rendered-date"
private const val RENDERED_ZONE = "rendered-zone"

private fun Context.activityFor(id: String?, requestCode: Int): PendingIntent {
    val launch = Intent(this, MainActivity::class.java).putExtra(DAY_ID, id)
        .setData(android.net.Uri.Builder().scheme("dayisle").authority("day").appendPath(id ?: "home").build())
        .addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP)
    return PendingIntent.getActivity(this, requestCode, launch, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
}

private fun Context.alarm(action: String, instant: Long?) {
    val alarms = getSystemService(AlarmManager::class.java)
    val broadcast = PendingIntent.getBroadcast(this, 0, Intent(this, AlertReceiver::class.java).setAction(action),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    if (instant == null) alarms.cancel(broadcast)
    else alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, instant, broadcast)
}

// Persisted one-shot JobScheduler fallback for the next midnight. Replaced whenever the midnight
// alarm succeeds, so it adds zero wakeups on normal days while surviving reboots and dropped alarms.
private fun Context.scheduleWidgetCatchUp(now: ZonedDateTime?, forceReschedule: Boolean = false) {
    val scheduler = getSystemService(JobScheduler::class.java) ?: return
    if (now == null) {
        scheduler.cancel(WIDGET_REFRESH_JOB_ID)
        return
    }
    if (!forceReschedule && scheduler.getPendingJob(WIDGET_REFRESH_JOB_ID) != null) return
    val (minLatency, deadline) = now.midnightCatchUpWindow()
    val job = JobInfo.Builder(WIDGET_REFRESH_JOB_ID, ComponentName(this, WidgetRefreshJob::class.java))
        .setPersisted(true)
        .setMinimumLatency(minLatency)
        .setOverrideDeadline(deadline)
        .build()
    runCatching { scheduler.schedule(job) }
}

fun Context.notificationsEnabled(): Boolean {
    val manager = getSystemService(NotificationManager::class.java)
    return manager.areNotificationsEnabled() && manager.getNotificationChannel(CHANNEL)?.importance != NotificationManager.IMPORTANCE_NONE
}

object Alerts {
    // Keep one pending alarm for the whole library, including when several days share a time.
    @Synchronized fun schedule(ctx: Context) {
        val prefs = ctx.getSharedPreferences("alerts", Context.MODE_PRIVATE)
        val now = ZonedDateTime.now()
        val items = ctx.repository.load().visible.filter { it.hasReminder }
        if (ctx.notificationsEnabled()) {
            val epoch = now.toInstant().toEpochMilli()
            val planned = prefs.getStringSet("scheduled", emptySet()).orEmpty()
                .associate { it.substringBefore('@') to it.substringAfter('@').toLongOrNull() }
            for (item in items) {
                val expected = planned[item.id] ?: continue
                if (epoch - expected !in 0..(12 * 3600000L)) continue
                val start = Instant.ofEpochMilli(expected - 1).atZone(now.zone)
                val due = item.nextNotice(start) ?: continue
                if (due.at.toInstant().toEpochMilli() == expected) send(ctx, item, due.target, now.toLocalDate())
            }
        }
        val times = items.mapNotNull { d -> d.nextAlarm(now)?.let { d.id to it.toInstant().toEpochMilli() } }
        val next = times.minOfOrNull { it.second }
        prefs.edit(commit = true) {
            putLong("next", next ?: 0)
            putStringSet("scheduled", times.map { "${it.first}@${it.second}" }.toSet())
        }
        ctx.alarm(REMINDER, next)
    }

    private fun send(ctx: Context, day: Day, target: LocalDate, today: LocalDate) {
        if (Build.VERSION.SDK_INT >= 33 && ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return
        val manager = ctx.getSystemService(NotificationManager::class.java)
        manager.createNotificationChannel(NotificationChannel(CHANNEL, "重要日子提醒", NotificationManager.IMPORTANCE_DEFAULT))
        val remaining = java.time.temporal.ChronoUnit.DAYS.between(today, target)
        val title = when {
            remaining > 0 -> "${day.title}还有 ${remaining} 天"
            remaining < 0 -> "${day.title} · ${target.shortDate()}"
            day.kind == Kind.BIRTHDAY -> "今天是${day.title}"
            else -> "${day.title} · 就是今天"
        }
        val notification = Notification.Builder(ctx, CHANNEL)
            .setContentTitle(title)
            .setContentText("${target.longDate()}  ${target.weekday()}")
            .setSmallIcon(R.drawable.ic_calendar_heart)
            .setColor(0xff2479ef.toInt())
            .setAutoCancel(true)
            .setVisibility(Notification.VISIBILITY_PRIVATE)
            .setContentIntent(ctx.activityFor(day.id, day.id.hashCode()))
            .setCategory(Notification.CATEGORY_REMINDER)
            .build()
        manager.notify(day.id, 1, notification)
    }
}

private fun BroadcastReceiver.dispatch(ctx: Context, task: () -> Unit) {
    val result = goAsync()
    (ctx.applicationContext as IsleApp).scope.launch {
        try { task() } finally { result.finish() }
    }
}

class WidgetRefreshJob : JobService() {
    private var running: Job? = null

    override fun onStartJob(params: JobParameters): Boolean {
        val app = applicationContext as IsleApp
        running = app.scope.launch {
            try {
                runCatching { DayWidget.updateIfStale(applicationContext) }
            } finally {
                jobFinished(params, false)
            }
        }
        return true
    }

    override fun onStopJob(params: JobParameters): Boolean {
        running?.cancel()
        running = null
        return false
    }
}

class AlertReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val action = intent.action
        val changed = (ctx.applicationContext as IsleApp).dayClock.sync()
        val stale = DayWidget.isStale(ctx)
        // Unlock check runs in memory only; skip immediately when already up-to-date for today.
        if (action == Intent.ACTION_USER_PRESENT && !changed && !stale) return
        // The process timer sometimes wins the race with DATE_CHANGED, while a cold-started
        // process may still have stale widgets from yesterday.
        if (action == Intent.ACTION_DATE_CHANGED && !changed && !stale) return
        val clockReset = action == Intent.ACTION_TIME_CHANGED || action == Intent.ACTION_TIMEZONE_CHANGED ||
            action == Intent.ACTION_BOOT_COMPLETED || action == Intent.ACTION_MY_PACKAGE_REPLACED || action == MIDNIGHT
        dispatch(ctx) {
            if (action != MIDNIGHT && action != Intent.ACTION_USER_PRESENT) Alerts.schedule(ctx)
            if (action != REMINDER || changed || stale) DayWidget.updateAll(ctx, forceReschedule = clockReset)
        }
    }
}

class MiniWidget : DayWidget()
class StripWidget : DayWidget()
class AgendaWidget : DayWidget()

data class PlacedWidget(val id: Int, val spec: WidgetSpec)

open class DayWidget : AppWidgetProvider() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != PIN_COMPLETE) {
            super.onReceive(context, intent)
            return
        }
        val id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID)
        val style = styleOf(context, id) ?: return
        if (intent.getStringExtra("style")?.let { it != style.name } == true) return
        if (intent.getIntArrayExtra("existing")?.contains(id) == true) return
        val tone = WidgetTone.entries.find { it.name == intent.getStringExtra("tone") } ?: WidgetTone.MILK
        val coverName = intent.getStringExtra("cover")
        val cover = Cover.entries.find { it.name == coverName }
        remember(context, id, WidgetSpec(style, tone, intent.getStringExtra(DAY_ID), cover,
            WidgetMotion.read(intent.getStringExtra("motion")),
            intent.getBooleanExtra("scenic", false),
            AgendaScope.read(intent.getStringExtra("scope"))))
        finishAutomatic(context, style)
        dispatch(context) { updateAll(context) }
    }

    override fun onUpdate(context: Context, manager: AppWidgetManager, appWidgetIds: IntArray) {
        dispatch(context) { updateAll(context) }
    }

    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, appWidgetId: Int, newOptions: Bundle) {
        dispatch(context) { updateAll(context) }
    }

    override fun onDeleted(context: Context, appWidgetIds: IntArray) {
        (context.applicationContext as IsleApp).widgetPower.forget(appWidgetIds)
        store(context).edit {
            appWidgetIds.forEach {
                remove(it.toString()); remove("tone-$it"); remove("cover-$it"); remove("motion-$it")
                remove("scenic-$it"); remove("scope-$it")
            }
        }
    }

    override fun onDisabled(context: Context) {
        if (!hasInstalled(context)) {
            context.alarm(MIDNIGHT, null)
            context.scheduleWidgetCatchUp(null)
            clearRenderedStamp(context)
        }
    }

    override fun onRestored(context: Context, oldWidgetIds: IntArray, newWidgetIds: IntArray) {
        val prefs = store(context)
        val specs = oldWidgetIds.map { read(context, it, WidgetStyle.SCENE) }
        prefs.edit {
            oldWidgetIds.forEach {
                remove(it.toString()); remove("tone-$it"); remove("cover-$it"); remove("motion-$it")
                remove("scenic-$it"); remove("scope-$it")
            }
        }
        newWidgetIds.forEachIndexed { i, id -> specs.getOrNull(i)?.let { remember(context, id, it) } }
    }

    companion object {
        @Volatile private var cachedHasWidgets: Boolean? = null
        @Volatile private var cachedRenderedDate: String? = null
        @Volatile private var cachedRenderedZone: String? = null

        fun hasInstalled(ctx: Context): Boolean {
            val manager = AppWidgetManager.getInstance(ctx)
            val present = WidgetStyle.entries.any { manager.getAppWidgetIds(it.component(ctx)).isNotEmpty() }
            cachedHasWidgets = present
            return present
        }

        internal fun isStale(ctx: Context, now: ZonedDateTime = ZonedDateTime.now()): Boolean {
            if (cachedHasWidgets == false) return false
            var date = cachedRenderedDate
            var zone = cachedRenderedZone
            if (date == null || zone == null) {
                val prefs = store(ctx)
                date = prefs.getString(RENDERED_DATE, null)
                zone = prefs.getString(RENDERED_ZONE, null)
                if (date == null || zone == null) {
                    if (!hasInstalled(ctx)) return false
                    return true
                }
                cachedRenderedDate = date
                cachedRenderedZone = zone
            }
            return isWidgetDayStale(date, zone, now)
        }

        private fun recordRenderedStamp(ctx: Context, now: ZonedDateTime) {
            val date = now.toLocalDate().toString()
            val zone = now.zone.id
            cachedHasWidgets = true
            cachedRenderedDate = date
            cachedRenderedZone = zone
            store(ctx).edit {
                putString(RENDERED_DATE, date)
                putString(RENDERED_ZONE, zone)
            }
        }

        private fun clearRenderedStamp(ctx: Context) {
            cachedHasWidgets = false
            cachedRenderedDate = null
            cachedRenderedZone = null
            store(ctx).edit {
                remove(RENDERED_DATE)
                remove(RENDERED_ZONE)
            }
        }

        fun installed(ctx: Context): List<PlacedWidget> {
            val manager = AppWidgetManager.getInstance(ctx)
            return WidgetStyle.entries.flatMap { style ->
                manager.getAppWidgetIds(style.component(ctx)).map { id ->
                    PlacedWidget(id, read(ctx, id, style))
                }
            }.sortedBy { it.id }
        }

        fun styleOf(ctx: Context, id: Int): WidgetStyle? {
            val component = AppWidgetManager.getInstance(ctx).getAppWidgetInfo(id)?.provider ?: return null
            return WidgetStyle.entries.find { it.component(ctx) == component }
        }

        private fun store(ctx: Context): SharedPreferences = ctx.getSharedPreferences("widgets", Context.MODE_PRIVATE)
        private val placementLock = Any()

        fun remember(ctx: Context, id: Int, spec: WidgetSpec) = synchronized(placementLock) {
            store(ctx).edit {
                putString(id.toString(), spec.dayId)
                putString("tone-$id", spec.tone.name)
                putString("cover-$id", spec.cover?.name)
                putString("motion-$id", spec.motion.name)
                putBoolean("scenic-$id", spec.scenic)
                putString("scope-$id", spec.agendaScope.name)
            }
        }

        fun read(ctx: Context, id: Int, style: WidgetStyle): WidgetSpec {
            val prefs = store(ctx)
            val toneName = prefs.getString("tone-$id", null)
            val tone = WidgetTone.entries.find { it.name == toneName } ?: WidgetTone.MILK
            val coverName = prefs.getString("cover-$id", null)
            val cover = Cover.entries.find { it.name == coverName }
            return WidgetSpec(style, tone, prefs.getString(id.toString(), null), cover,
                WidgetMotion.read(prefs.getString("motion-$id", null)),
                prefs.getBoolean("scenic-$id", false),
                AgendaScope.read(prefs.getString("scope-$id", null)))
        }

        fun prepareManual(ctx: Context, spec: WidgetSpec, existing: IntArray) = synchronized(placementLock) {
            WidgetPlacement(store(ctx)).prepare(spec, existing)
        }

        fun resolve(ctx: Context, id: Int, style: WidgetStyle): WidgetSpec = synchronized(placementLock) {
            val selected = WidgetPlacement(store(ctx)).claim(id, style) ?: return@synchronized read(ctx, id, style)
            remember(ctx, id, selected)
            selected
        }

        fun canPin(ctx: Context): Boolean = runCatching {
            AppWidgetManager.getInstance(ctx).isRequestPinAppWidgetSupported
        }.getOrDefault(false)

        fun finishAutomatic(ctx: Context, style: WidgetStyle) = synchronized(placementLock) {
            WidgetPlacement(store(ctx)).cancel(style, automaticOnly = true)
        }

        suspend fun pin(ctx: Context, spec: WidgetSpec, existing: IntArray?): Boolean {
            val manager = AppWidgetManager.getInstance(ctx)
            if (!canPin(ctx)) return false
            val target = spec.style.component(ctx)
            val confirmation = Intent(ctx, DayWidget::class.java).setAction(PIN_COMPLETE)
                .putExtra(DAY_ID, spec.dayId).putExtra("tone", spec.tone.name)
                .putExtra("cover", spec.cover?.name)
                .putExtra("motion", spec.motion.name)
                .putExtra("scenic", spec.scenic)
                .putExtra("scope", spec.agendaScope.name)
                .putExtra("style", spec.style.name).putExtra("existing", existing)
            // The launcher fills in the new widget ID. Only this explicit receiver may consume it, once.
            val mutable = if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0
            val callback = PendingIntent.getBroadcast(ctx, spec.hashCode(), confirmation,
                mutable or PendingIntent.FLAG_CANCEL_CURRENT or PendingIntent.FLAG_ONE_SHOT)
            val preview = try {
                withContext(Dispatchers.IO) {
                    val counts = spec.counts(ctx.repository.load(), LocalDate.now())
                    Bundle().apply {
                        putParcelable(AppWidgetManager.EXTRA_APPWIDGET_PREVIEW,
                            render(ctx, spec, counts, spec.style.width, spec.style.height, null))
                    }
                }
            } catch (e: CancellationException) { throw e } catch (_: Exception) { null }
            // Some hosts send the first update before (or without) the pin callback.
            synchronized(placementLock) {
                val placement = WidgetPlacement(store(ctx))
                if (existing == null) placement.cancel(spec.style)
                else placement.prepare(spec, existing, automatic = true)
            }
            val requested = try {
                manager.requestPinAppWidget(target, preview, callback)
            } catch (_: RuntimeException) {
                // Some hosts only accept the manifest preview.
                preview != null && runCatching { manager.requestPinAppWidget(target, null, callback) }.getOrDefault(false)
            }
            if (!requested) {
                callback.cancel()
                finishAutomatic(ctx, spec.style)
            }
            return requested
        }

        internal fun render(ctx: Context, spec: WidgetSpec, counts: List<Count>, width: Int,
                            height: Int, id: Int?, compact: Boolean = false,
                            motion: Int = spec.selector(counts.firstOrNull()?.day)): RemoteViews {
            val scene = spec.style == WidgetStyle.SCENE && counts.isNotEmpty()
            // Subject motion needs a common scale and anchor for both layers
            // on every host. Other pre-12 cards can use a pre-rounded bitmap.
            val illustrated = spec.showsCover && id != null && counts.isNotEmpty() && counts.first().day.photo == null
            val layered = Build.VERSION.SDK_INT >= 31 && id != null
            val views = if (illustrated || (scene && layered)) {
                Banner.views(ctx, counts.first(), width, height, compact, square = spec.style == WidgetStyle.MINI)
            } else {
                val layout = when {
                    id == null -> R.layout.widget_request
                    scene -> R.layout.widget_scene
                    else -> R.layout.widget_banner
                }
                RemoteViews(ctx.packageName, layout).apply {
                    val art = WidgetArt.draw(ctx, spec, counts, width, height,
                        compact = compact || id == null)
                    if (layered) setInt(R.id.widgetBanner, "setBackgroundColor",
                        if (spec.style == WidgetStyle.MINI && spec.scenic) android.graphics.Color.TRANSPARENT else spec.tone.resolved(ctx).paper)
                    setImageViewBitmap(R.id.widgetBanner, art)
                }
            }
            val label = counts.joinToString("，") { "${it.day.title}，${it.spoken}，${it.dateLine}" }.ifEmpty { "打开日屿" }
            if (id == null) return views
            if (illustrated) views.setWidgetMotion(if (compact) 0 else motion)
            val cells = listOf(R.id.widgetFirst, R.id.widgetSecond, R.id.widgetThird, R.id.widgetFourth, R.id.widgetFifth)
            if (!scene && counts.size > 1) {
                views.setViewVisibility(R.id.widgetLinks, android.view.View.VISIBLE)
                cells.forEachIndexed { index, view ->
                    val c = counts.getOrNull(index)
                    views.setViewVisibility(view, if (c == null) android.view.View.GONE else android.view.View.VISIBLE)
                    if (c != null) {
                        views.setContentDescription(view, "${c.day.title}，${c.spoken}，${c.dateLine}")
                        views.setOnClickPendingIntent(view, ctx.activityFor(c.day.id, id * 8 + index + 1))
                    }
                }
            } else {
                if (!scene && !illustrated) views.setViewVisibility(R.id.widgetLinks, android.view.View.GONE)
                val action = if (spec.dayId != null && counts.isEmpty()) {
                    val setup = Intent(ctx, WidgetSetup::class.java).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
                    PendingIntent.getActivity(ctx, id, setup, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
                } else ctx.activityFor(counts.firstOrNull()?.day?.id, id * 8)
                val hit = if (illustrated) R.id.widgetCover else R.id.widgetBanner
                views.setContentDescription(hit, label)
                views.setOnClickPendingIntent(hit, action)
                if (illustrated) {
                    views.setOnClickPendingIntent(R.id.subjectOpen, action)
                    views.setOnClickPendingIntent(R.id.subjectBelow, action)
                    views.setOnClickPendingIntent(R.id.subjectAfter, action)
                    views.setOnClickPendingIntent(R.id.subjectAbove, action)
                }
            }
            return views
        }

        // Exact sizes are optional even on Android 12+. Never pair extrema across
        // orientations if the host provided a concrete width and height together.
        @Suppress("DEPRECATION")
        internal fun widgetSize(bounds: Bundle, landscape: Boolean, style: WidgetStyle): Pair<Int, Int> {
            val firstAxis = if (landscape) AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH else AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH
            val secondAxis = if (landscape) AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT else AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT
            val width = bounds.getInt(firstAxis).takeIf { it > 0 } ?: style.width
            val height = bounds.getInt(secondAxis).takeIf { it > 0 } ?: style.height
            val exact = if (Build.VERSION.SDK_INT >= 31) {
                bounds.getParcelableArrayList<SizeF>(AppWidgetManager.OPTION_APPWIDGET_SIZES)
                    ?.filter { it.width > 0 && it.height > 0 }
                    ?.minByOrNull { abs(it.width - width) + abs(it.height - height) }
            } else null
            return (exact?.width?.roundToInt() ?: width).coerceIn(100, 1000) to
                (exact?.height?.roundToInt() ?: height).coerceIn(42, 1000)
        }

        @Synchronized fun updateIfStale(ctx: Context): Boolean {
            val now = ZonedDateTime.now()
            if (!hasInstalled(ctx)) {
                ctx.alarm(MIDNIGHT, null)
                ctx.scheduleWidgetCatchUp(null)
                clearRenderedStamp(ctx)
                return false
            }
            if (!isStale(ctx, now)) {
                ctx.alarm(MIDNIGHT, now.nextMidnightAlarmMillis())
                ctx.scheduleWidgetCatchUp(now, forceReschedule = true)
                return false
            }
            updateAll(ctx, forceReschedule = true)
            return true
        }

        @Synchronized fun updateAll(ctx: Context, forceReschedule: Boolean = false) {
            val manager = AppWidgetManager.getInstance(ctx)
            val landscape = ctx.resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
            val now = ZonedDateTime.now()
            val today = now.toLocalDate()
            val wasStale = isStale(ctx, now)
            var any = false
            val library by lazy { ctx.repository.load() }
            val effects = mutableMapOf<Int, WidgetEffect>()
            val enabled by lazy { ctx.allowWidgetMotion() }
            for (style in WidgetStyle.entries) {
                for (id in manager.getAppWidgetIds(style.component(ctx))) {
                    any = true
                    val spec = resolve(ctx, id, style)
                    val (width, height) = widgetSize(manager.getAppWidgetOptions(id), landscape, style)
                    val limit = if (style == WidgetStyle.AGENDA && height >= 240) 5 else 3
                    val counts = spec.counts(library, today, limit)
                    val selector = if (library.prefs.motion.scenes) spec.selector(counts.firstOrNull()?.day) else 0
                    try {
                        val views = render(ctx, spec, counts, width, height, id,
                            motion = if (selector != 0 && enabled) selector else 0)
                        manager.updateAppWidget(id, views)
                        if (selector != 0) effects[id] = WidgetEffect(views, selector)
                    } catch (_: IllegalArgumentException) {
                        // Hosts with a lower bitmap budget get the same layout at reduced resolution.
                        runCatching { manager.updateAppWidget(id, render(ctx, spec, counts, width, height, id, compact = true)) }
                    }
                }
            }
            if (any) {
                recordRenderedStamp(ctx, now)
                ctx.alarm(MIDNIGHT, now.nextMidnightAlarmMillis())
                ctx.scheduleWidgetCatchUp(now, forceReschedule = forceReschedule || wasStale)
            } else {
                ctx.alarm(MIDNIGHT, null)
                ctx.scheduleWidgetCatchUp(null)
                clearRenderedStamp(ctx)
            }
            (ctx.applicationContext as IsleApp).widgetPower.track(effects, effects.isNotEmpty() && enabled)
        }
    }
}
