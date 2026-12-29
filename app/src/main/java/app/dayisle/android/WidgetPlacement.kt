package app.dayisle.android

import android.appwidget.AppWidgetManager
import android.content.Context
import android.content.SharedPreferences
import android.os.Process
import androidx.core.content.edit

internal fun widgetIds(ctx: Context, style: WidgetStyle): IntArray? = runCatching {
    AppWidgetManager.getInstance(ctx).getAppWidgetIds(style.component(ctx))
}.getOrNull()

internal fun registeredStyles(ctx: Context): List<WidgetStyle>? = runCatching {
    val components = AppWidgetManager.getInstance(ctx)
        .getInstalledProvidersForPackage(ctx.packageName, Process.myUserHandle()).map { it.provider }
    WidgetStyle.entries.filter { it.component(ctx) in components }
}.getOrNull()

/**
 * A launcher can add a widget without running WidgetSetup. Hand the explicit
 * selection to the next *new* instance once, even if the process was evicted.
 */
internal class WidgetPlacement(private val prefs: SharedPreferences) {
    fun prepare(spec: WidgetSpec, existing: IntArray, now: Long = System.currentTimeMillis(), automatic: Boolean = false) {
        val key = "next-${spec.style.name}"
        prefs.edit {
            putLong(key, now)
            putBoolean("$key-auto", automatic)
            putString("$key-day", spec.dayId)
            putString("$key-tone", spec.tone.name)
            putString("$key-cover", spec.cover?.name)
            putString("$key-motion", spec.motion.name)
            putBoolean("$key-scenic", spec.scenic)
            putString("$key-scope", spec.agendaScope.name)
            putStringSet("$key-existing", existing.map { it.toString() }.toSet())
        }
    }

    fun cancel(style: WidgetStyle, automaticOnly: Boolean = false) {
        val key = "next-${style.name}"
        if (automaticOnly && !prefs.getBoolean("$key-auto", false)) return
        prefs.edit {
            remove(key)
            remove("$key-auto")
            remove("$key-day")
            remove("$key-tone")
            remove("$key-cover")
            remove("$key-motion")
            remove("$key-scenic")
            remove("$key-scope")
            remove("$key-existing")
        }
    }

    fun claim(id: Int, style: WidgetStyle, now: Long = System.currentTimeMillis()): WidgetSpec? {
        val key = "next-${style.name}"
        if (!prefs.contains(key)) return null
        val ttl = if (prefs.getBoolean("$key-auto", false)) 30_000L else 600_000L
        if (now - prefs.getLong(key, 0) !in 0L..ttl) {
            cancel(style)
            return null
        }
        if (id <= 0 || id.toString() in prefs.getStringSet("$key-existing", emptySet()).orEmpty()) return null
        if (prefs.contains("tone-$id") || prefs.contains(id.toString())) return null
        val tone = WidgetTone.entries.find { it.name == prefs.getString("$key-tone", null) } ?: WidgetTone.MILK
        val name = prefs.getString("$key-cover", null)
        val spec = WidgetSpec(style, tone, prefs.getString("$key-day", null), Cover.entries.find { it.name == name },
            WidgetMotion.read(prefs.getString("$key-motion", null)),
            prefs.getBoolean("$key-scenic", false),
            AgendaScope.read(prefs.getString("$key-scope", null)))
        cancel(style)
        return spec
    }
}
