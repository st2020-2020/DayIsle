package app.dayisle.android

import android.Manifest
import android.app.*
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.*
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.content.res.Configuration
import android.widget.RemoteViews
import androidx.core.content.edit
import kotlinx.coroutines.launch
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.ZonedDateTime
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

const val DAY_ID = "day_id"
private const val REMINDER = "app.dayisle.android.REMINDER"
private const val MIDNIGHT = "app.dayisle.android.MIDNIGHT"
private const val PIN_COMPLETE = "app.dayisle.android.WIDGET_PINNED"
private const val CHANNEL = "important_days"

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
    when {
        instant == null -> alarms.cancel(broadcast)
        action == MIDNIGHT -> alarms.set(AlarmManager.RTC, instant, broadcast)
        else -> alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, instant, broadcast)
    }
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
                val due = item.nextAlarm(start) ?: continue
                if (due.toInstant().toEpochMilli() == expected) send(ctx, item, due, now.toLocalDate())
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

    private fun send(ctx: Context, day: Day, due: ZonedDateTime, today: LocalDate) {
        if (Build.VERSION.SDK_INT >= 33 && ctx.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return
        val manager = ctx.getSystemService(NotificationManager::class.java)
        manager.createNotificationChannel(NotificationChannel(CHANNEL, "重要日子提醒", NotificationManager.IMPORTANCE_DEFAULT))
        val target = due.toLocalDate().plusDays(day.advance.toLong())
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

class AlertReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        dispatch(ctx) {
            if (intent.action != MIDNIGHT) Alerts.schedule(ctx)
            if (intent.action != REMINDER) DayWidget.updateAll(ctx)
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
        val tone = WidgetTone.entries.find { it.name == intent.getStringExtra("tone") } ?: WidgetTone.MILK
        remember(context, id, WidgetSpec(style, tone, intent.getStringExtra(DAY_ID)))
        dispatch(context) { updateAll(context) }
    }

    override fun onUpdate(context: Context, manager: AppWidgetManager, appWidgetIds: IntArray) {
        dispatch(context) { updateAll(context) }
    }

    override fun onAppWidgetOptionsChanged(context: Context, manager: AppWidgetManager, appWidgetId: Int, newOptions: Bundle) {
        dispatch(context) { updateAll(context) }
    }

    override fun onDeleted(context: Context, appWidgetIds: IntArray) {
        store(context).edit {
            appWidgetIds.forEach { remove(it.toString()); remove("tone-$it") }
        }
    }

    override fun onDisabled(context: Context) {
        val manager = AppWidgetManager.getInstance(context)
        if (WidgetStyle.entries.all { manager.getAppWidgetIds(it.component(context)).isEmpty() }) context.alarm(MIDNIGHT, null)
    }

    override fun onRestored(context: Context, oldWidgetIds: IntArray, newWidgetIds: IntArray) {
        val prefs = store(context)
        val specs = oldWidgetIds.map { read(context, it, WidgetStyle.SCENE) }
        prefs.edit { oldWidgetIds.forEach { remove(it.toString()); remove("tone-$it") } }
        newWidgetIds.forEachIndexed { i, id -> specs.getOrNull(i)?.let { remember(context, id, it) } }
    }

    companion object {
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

        fun remember(ctx: Context, id: Int, spec: WidgetSpec) {
            store(ctx).edit {
                putString(id.toString(), spec.dayId)
                putString("tone-$id", spec.tone.name)
            }
        }

        fun read(ctx: Context, id: Int, style: WidgetStyle): WidgetSpec {
            val prefs = store(ctx)
            val tone = WidgetTone.entries.find { it.name == prefs.getString("tone-$id", null) } ?: WidgetTone.MILK
            return WidgetSpec(style, tone, prefs.getString(id.toString(), null))
        }

        fun canPin(ctx: Context): Boolean = AppWidgetManager.getInstance(ctx).isRequestPinAppWidgetSupported

        suspend fun pin(ctx: Context, spec: WidgetSpec): Boolean = runCatching {
            val manager = AppWidgetManager.getInstance(ctx)
            if (!manager.isRequestPinAppWidgetSupported) return false
            val target = spec.style.component(ctx)
            val confirmation = Intent(ctx, DayWidget::class.java).setAction(PIN_COMPLETE)
                .putExtra(DAY_ID, spec.dayId).putExtra("tone", spec.tone.name)
            // The launcher fills in the new widget ID. Only this explicit receiver may consume it, once.
            val mutable = if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0
            val callback = PendingIntent.getBroadcast(ctx, spec.hashCode(), confirmation,
                mutable or PendingIntent.FLAG_CANCEL_CURRENT or PendingIntent.FLAG_ONE_SHOT)
            val preview = withContext(Dispatchers.IO) {
                val counts = spec.counts(ctx.repository.load(), LocalDate.now())
                Bundle().apply {
                    putParcelable(AppWidgetManager.EXTRA_APPWIDGET_PREVIEW,
                        render(ctx, spec, counts, spec.style.width, spec.style.height, null))
                }
            }
            manager.requestPinAppWidget(target, preview, callback)
        }.getOrDefault(false)

        private fun render(ctx: Context, spec: WidgetSpec, counts: List<Count>, width: Int,
                           height: Int, id: Int?): RemoteViews {
            val art = WidgetArt.draw(ctx, spec, counts, width, height)
            val views = RemoteViews(ctx.packageName, if (id == null) R.layout.widget_request else R.layout.widget_banner)
            views.setImageViewBitmap(R.id.widgetBanner, art)
            val label = counts.joinToString("，") { "${it.day.title}，${it.spoken}，${it.dateLine}" }.ifEmpty { "打开日屿" }
            if (id == null) return views
            val cells = listOf(R.id.widgetFirst, R.id.widgetSecond, R.id.widgetThird)
            if (counts.size > 1) {
                views.setViewVisibility(R.id.widgetLinks, android.view.View.VISIBLE)
                cells.forEachIndexed { index, view ->
                    val c = counts.getOrNull(index)
                    views.setViewVisibility(view, if (c == null) android.view.View.GONE else android.view.View.VISIBLE)
                    if (c != null) {
                        views.setContentDescription(view, "${c.day.title}，${c.spoken}，${c.dateLine}")
                        views.setOnClickPendingIntent(view, ctx.activityFor(c.day.id, id * 4 + index + 1))
                    }
                }
            } else {
                views.setViewVisibility(R.id.widgetLinks, android.view.View.GONE)
                val action = if (spec.dayId != null && counts.isEmpty()) {
                    val setup = Intent(ctx, WidgetSetup::class.java).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id)
                    PendingIntent.getActivity(ctx, id, setup, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
                } else ctx.activityFor(counts.firstOrNull()?.day?.id, id * 4)
                views.setContentDescription(R.id.widgetBanner, label)
                views.setOnClickPendingIntent(R.id.widgetBanner, action)
            }
            return views
        }

        @Synchronized fun updateAll(ctx: Context) {
            val manager = AppWidgetManager.getInstance(ctx)
            val landscape = ctx.resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
            val today = LocalDate.now()
            val firstAxis = if (landscape) AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH else AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH
            val secondAxis = if (landscape) AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT else AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT
            var any = false
            val library by lazy { ctx.repository.load() }
            for (style in WidgetStyle.entries) {
                for (id in manager.getAppWidgetIds(style.component(ctx))) {
                    any = true
                    val spec = read(ctx, id, style)
                    val counts = spec.counts(library, today)
                    val bounds = manager.getAppWidgetOptions(id)
                    val width = bounds.getInt(firstAxis, style.width).takeIf { it > 0 } ?: style.width
                    val height = bounds.getInt(secondAxis, style.height).takeIf { it > 0 } ?: style.height
                    // A large or resized widget must not prevent others from updating.
                    val views = render(ctx, spec, counts, width.coerceIn(110, 1000), height.coerceIn(50, 1000), id)
                    try {
                        manager.updateAppWidget(id, views)
                    } catch (_: IllegalArgumentException) {
                        manager.updateAppWidget(id, render(ctx, spec, counts, width / 2 + 1, height / 2 + 1, id))
                    }
                }
            }
            if (any) {
                val next = today.plusDays(1).atStartOfDay(ZoneId.systemDefault())
                ctx.alarm(MIDNIGHT, next.toInstant().toEpochMilli())
            }
        }
    }
}
