package app.dayisle.android

import android.app.Application
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Matrix
import androidx.exifinterface.media.ExifInterface
import android.net.Uri
import androidx.core.content.edit
import androidx.core.content.ContextCompat
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.MutableStateFlow
import org.json.JSONArray
import org.json.JSONObject
import java.io.*
import java.time.LocalDate
import java.util.UUID
import java.util.zip.ZipEntry
import java.util.zip.ZipInputStream
import java.util.zip.ZipOutputStream

private const val MAX_ENTRIES = 20000
private const val MAX_METADATA = 32 * 1024 * 1024
private const val MAX_PHOTO = 4 * 1024 * 1024
private const val MAX_PHOTO_TOTAL = 512L * 1024 * 1024

class BackupTooLarge : IOException()

class IsleApp : Application() {
    val store by lazy { Store(this) }
    val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    internal val artwork by lazy { ArtworkCache(this) }
    internal val dayClock = DayClock { refreshWidgets() }
    internal val widgetPower by lazy { WidgetPower(this) }

    override fun onCreate() {
        super.onCreate()
        // DATE_CHANGED and USER_PRESENT aren't exempt from manifest broadcast restrictions.
        // Use the application context for the lifetime of this process; USER_PRESENT is a
        // fast in-memory check and does zero work unless the calendar date actually rolled over.
        val clockFilter = IntentFilter().apply {
            addAction(Intent.ACTION_DATE_CHANGED)
            addAction(Intent.ACTION_USER_PRESENT)
        }
        ContextCompat.registerReceiver(this, AlertReceiver(), clockFilter,
            ContextCompat.RECEIVER_NOT_EXPORTED)
        dayClock.sync()
    }

    internal fun refreshWidgets() {
        scope.launch { runCatching { DayWidget.updateAll(this@IsleApp) } }
    }

    override fun onTrimMemory(level: Int) {
        super.onTrimMemory(level)
        if (level >= TRIM_MEMORY_UI_HIDDEN) artwork.clear()
    }
}

val Context.repository get() = (applicationContext as IsleApp).store

data class Preferences(
    val order: Ordering = Ordering.NEAREST,
    val appearance: Appearance = Appearance.AUTO,
    val holidays: Boolean = true,
    val monday: Boolean = true,
    val motion: MotionStyle = MotionStyle.LIVE,
    val homeLayout: HomeLayout = HomeLayout.LIST
)

data class RemovedDay(val day: Day, val removedAt: Long) {
    val expiresAt get() = removedAt + 30L * 86_400_000
    fun remaining(now: Long) = ((expiresAt - now + 86_399_999) / 86_400_000).toInt().coerceIn(0, 30)
}

data class Library(val days: List<Day>, val prefs: Preferences, val removed: List<RemovedDay> = emptyList()) {
    val nextExpiry = removed.minOfOrNull { it.expiresAt } ?: Long.MAX_VALUE
    val visible = days.filter { !it.archived && (prefs.holidays || !it.preset) }
    fun front(today: LocalDate) = featured(visibleCounts(days, today, prefs.order, prefs.holidays))
    operator fun get(id: String?): Day? = days.find { it.id == id }
}

object Codec {
    fun encode(d: Day): JSONObject = JSONObject().apply {
        put("id", d.id)
        put("title", d.title)
        put("date", d.date.toString())
        put("kind", d.kind.name)
        put("cycle", d.cycle.name)
        put("lunar", d.lunar)
        put("inclusive", d.inclusive)
        put("sticker", d.sticker.name)
        put("cover", d.cover.name)
        put("photo", d.photo)
        if (d.photo != null) {
            put("zoom", d.frame.zoom.toDouble())
            put("focusX", d.frame.x.toDouble())
            put("focusY", d.frame.y.toDouble())
            if (d.frame.light) put("photoLight", true)
        }
        put("note", d.note)
        if (d.tag.isNotBlank()) put("tag", d.tag)
        if (d.startDate != null) put("startDate", d.startDate.toString())
        put("advance", d.advance)
        if (d.otherAdvances.isNotEmpty()) put("otherAdvances", JSONArray(d.otherAdvances.sorted()))
        if (d.monthDayOnly) put("monthDayOnly", true)
        if (d.coverOrder != 0) put("coverOrder", d.coverOrder)
        put("minute", d.minute)
        put("pinned", d.pinned)
        put("archived", d.archived)
        put("preset", d.preset)
        put("created", d.created)
    }

    fun decode(o: JSONObject) = Day(
        id = o.getString("id"), title = o.getString("title"), date = LocalDate.parse(o.getString("date")),
        kind = Kind.valueOf(o.getString("kind")), cycle = Cycle.valueOf(o.getString("cycle")),
        lunar = o.getBoolean("lunar"), inclusive = o.getBoolean("inclusive"),
        sticker = Sticker.valueOf(o.getString("sticker")), cover = Cover.valueOf(o.getString("cover")),
        photo = if (o.isNull("photo")) null else o.getString("photo"), note = o.getString("note"),
        advance = o.getInt("advance"), minute = o.getInt("minute"),
        otherAdvances = if (!o.has("otherAdvances")) emptySet() else o.getJSONArray("otherAdvances").let { array ->
            require(array.length() <= offsets.size - 2)
            List(array.length()) { array.getInt(it) }.toSet().also { require(it.size == array.length()) }
        },
        monthDayOnly = o.has("monthDayOnly") && o.getBoolean("monthDayOnly"),
        coverOrder = if (o.has("coverOrder")) o.getInt("coverOrder") else 0,
        pinned = o.getBoolean("pinned"), archived = o.getBoolean("archived"),
        preset = o.getBoolean("preset"), created = o.getLong("created"),
        frame = PhotoFrame(o.optDouble("zoom", 1.0).toFloat(),
            o.optDouble("focusX", .5).toFloat(), o.optDouble("focusY", .5).toFloat(),
            o.optBoolean("photoLight", false)),
        tag = o.optString("tag", ""),
        startDate = if (o.has("startDate") && !o.isNull("startDate")) LocalDate.parse(o.getString("startDate")) else null
    )

    fun backup(days: List<Day>) = JSONObject().put("dayisle", 2)
        .put("days", JSONArray().apply { days.forEach { put(encode(it)) } }).toString()

    fun restore(text: String): List<Day> {
        val root = JSONObject(text)
        val version = root.getInt("dayisle")
        require(version in 1..2)
        val days = root.getJSONArray("days")
        require(days.length() <= MAX_ENTRIES)
        val restored = List(days.length()) { decode(days.getJSONObject(it)).validate() }
        require(restored.distinctBy { it.id }.size == restored.size)
        if (version == 1) require(restored.count { it.pinned } <= 1)
        return restored
    }
}

private class DayDb(ctx: Context) : SQLiteOpenHelper(ctx, "island.db", null, 1) {
    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL("CREATE TABLE days (id TEXT PRIMARY KEY NOT NULL, data TEXT NOT NULL)")
        firstDays().forEach { db.write(it) }
    }
    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
        error("不支持的数据库版本")
    }
}

private fun SQLiteDatabase.write(day: Day, removedAt: Long? = null) {
    val data = ContentValues().apply {
        put("id", day.id)
        put("data", Codec.encode(day.validate()).put("removedAt", removedAt).toString())
    }
    check(insertWithOnConflict("days", null, data, SQLiteDatabase.CONFLICT_REPLACE) != -1L)
}

private inline fun <T> SQLiteDatabase.atomic(block: SQLiteDatabase.() -> T): T {
    beginTransaction()
    return try { block().also { setTransactionSuccessful() } } finally { endTransaction() }
}

class Store(private val ctx: IsleApp) {
    private val db = DayDb(ctx)
    private val settings = ctx.getSharedPreferences("settings", Context.MODE_PRIVATE)
    val library = MutableStateFlow<Library?>(null)
    val lastBackupAt = MutableStateFlow(settings.getLong("lastBackupAt", 0L))
    @OptIn(ExperimentalCoroutinesApi::class)
    private val syncJobs = CoroutineScope(SupervisorJob() + Dispatchers.IO.limitedParallelism(1))

    fun prefs() = Preferences(
        Ordering.valueOf(settings.getString("order", Ordering.NEAREST.name)!!),
        Appearance.valueOf(settings.getString("appearance", Appearance.AUTO.name)!!),
        settings.getBoolean("holidays", true), settings.getBoolean("monday", true),
        MotionStyle.entries.firstOrNull { it.name == settings.getString("motion", null) } ?: MotionStyle.LIVE,
        HomeLayout.entries.firstOrNull { it.name == settings.getString("homeLayout", null) } ?: HomeLayout.LIST
    )

    @Synchronized fun load(): Library {
        val now = System.currentTimeMillis()
        return library.value?.takeIf { now < it.nextExpiry } ?: reload(now)
    }

    // The extra field lives only in the private SQLite envelope. Export, search,
    // app links, reminders and widgets can never enumerate removed records.
    private fun reload(now: Long = System.currentTimeMillis()): Library {
        val active = mutableListOf<Day>()
        val removed = mutableListOf<RemovedDay>()
        val expired = mutableListOf<Day>()
        db.readableDatabase.rawQuery("SELECT data FROM days ORDER BY rowid DESC", null).use { cursor ->
            while (cursor.moveToNext()) {
                val obj = JSONObject(cursor.getString(0))
                val day = Codec.decode(obj)
                if (obj.has("removedAt")) {
                    val entry = RemovedDay(day, obj.getLong("removedAt"))
                    if (entry.expiresAt <= now) expired.add(day) else removed.add(entry)
                } else active.add(day)
            }
        }
        if (expired.isNotEmpty()) db.writableDatabase.atomic {
            expired.forEach { delete("days", "id=?", arrayOf(it.id)) }
        }
        val result = Library(active, prefs(), removed.sortedByDescending { it.removedAt })
        library.value = result
        expired.mapNotNull { it.photo }.distinct().forEach { discardIfUnused(it) }
        return result
    }

    private fun changed() {
        reload()
        syncJobs.launch {
            runCatching { Alerts.schedule(ctx) }
            runCatching { DayWidget.updateAll(ctx) }
        }
    }

    @Synchronized fun preferences(new: Preferences) {
        settings.edit(commit = true) {
            putString("order", new.order.name)
            putString("appearance", new.appearance.name)
            putBoolean("holidays", new.holidays)
            putBoolean("monday", new.monday)
            putString("motion", new.motion.name)
            putString("homeLayout", new.homeLayout.name)
        }
        changed()
    }

    @Synchronized fun save(day: Day, first: Boolean = false) {
        val old = load()
        check(old.removed.none { it.day.id == day.id })
        val before = old[day.id]
        val pin = day.pinned && !day.archived
        val promote = pin && (first || before?.pinned != true)
        db.writableDatabase.atomic {
            if (promote) old.days.filter { it.pinned && it.id != day.id }.sortedBy { it.coverOrder }
                .forEachIndexed { index, other ->
                    if (other.coverOrder != index + 1) write(other.copy(coverOrder = index + 1))
                }
            write(day.copy(pinned = pin, coverOrder = if (promote || !pin) 0 else before?.coverOrder ?: 0))
        }
        changed()
        if (before?.hasReminder == true && (day.archived || !day.hasReminder)) cancelNotice(day.id)
        before?.photo?.takeIf { it != day.photo }?.let { discardIfUnused(it) }
    }

    @Synchronized fun reorderCovers(ids: List<String>) {
        val data = load()
        val visible = data.visible.filter { it.pinned }.associateBy { it.id }
        // Refuse a stale order after a pin change. Hidden holidays keep their relative order.
        if (visible.size != ids.size || visible.keys != ids.toSet()) return
        val hidden = data.days.filter { it.pinned && it.id !in visible }.sortedBy { it.coverOrder }
        val ordered = ids.map { visible.getValue(it) } + hidden
        db.writableDatabase.atomic {
            ordered.forEachIndexed { index, day ->
                if (day.coverOrder != index) write(day.copy(coverOrder = index))
            }
        }
        changed()
    }

    @Synchronized fun changeReminders(id: String, offsets: Set<Int>, minute: Int, annual: Boolean = false) {
        val day = checkNotNull(load()[id])
        require(!annual || day.kind == Kind.ANNIVERSARY)
        val updated = day.withReminders(offsets, minute)
        save(if (annual && offsets.isNotEmpty()) updated.copy(cycle = Cycle.YEARLY) else updated)
    }

    private fun cancelNotice(id: String) {
        // A notification service failure must not turn an already committed edit into a failed save.
        runCatching { ctx.getSystemService(android.app.NotificationManager::class.java).cancel(id, 1) }
    }

    @Synchronized fun moveToTrash(id: String, now: Long = System.currentTimeMillis()) {
        val day = load()[id] ?: return
        db.writableDatabase.write(day, now)
        changed()
        cancelNotice(id)
    }

    @Synchronized fun restoreDay(id: String): Boolean {
        val old = load()
        val removed = old.removed.firstOrNull { it.day.id == id } ?: return false
        // Keep the user's currently selected first cover in front on restore.
        val last = old.days.filter { it.pinned }.maxOfOrNull { it.coverOrder }
        val day = removed.day
        db.writableDatabase.write(if (!day.pinned || last == null) day else
            day.copy(coverOrder = (last.toLong() + 1).coerceAtMost(Int.MAX_VALUE.toLong()).toInt()))
        changed()
        return true
    }

    @Synchronized fun purgeRemoved(id: String): Boolean {
        if (load().removed.none { it.day.id == id }) return false
        delete(id)
        return true
    }

    @Synchronized fun purgeAllRemoved(): Int {
        val removed = load().removed
        if (removed.isEmpty()) return 0
        db.writableDatabase.atomic {
            removed.forEach { delete("days", "id=?", arrayOf(it.day.id)) }
        }
        changed()
        removed.mapNotNull { it.day.photo }.distinct().forEach { discardIfUnused(it) }
        return removed.size
    }

    @Synchronized fun delete(id: String) {
        val data = load()
        val old = data[id] ?: data.removed.firstOrNull { it.day.id == id }?.day ?: return
        db.writableDatabase.delete("days", "id=?", arrayOf(id))
        changed()
        cancelNotice(id)
        old.photo?.let { discardIfUnused(it) }
    }

    @Synchronized fun discardIfUnused(photo: String) {
        val data = load()
        if (data.days.none { it.photo == photo } && data.removed.none { it.day.photo == photo }) {
            ctx.photoFile(photo).delete()
            ctx.artwork.removePhoto(photo)
        }
    }

    @Synchronized fun exportTo(uri: Uri) {
        val days = load().days
        val photos = days.mapNotNull { it.photo }.distinct().map { ctx.photoFile(it) }
        if (days.size > MAX_ENTRIES || photos.sumOf { it.length() } > MAX_PHOTO_TOTAL ||
            photos.any { it.length() > MAX_PHOTO }) throw BackupTooLarge()
        val metadata = Codec.backup(days).toByteArray()
        if (metadata.size > MAX_METADATA) throw BackupTooLarge()
        ZipOutputStream(BufferedOutputStream(checkNotNull(ctx.contentResolver.openOutputStream(uri, "wt")))).use { zip ->
            zip.putNextEntry(ZipEntry("days.json"))
            zip.write(metadata)
            zip.closeEntry()
            photos.forEach { file ->
                zip.putNextEntry(ZipEntry(file.name))
                file.inputStream().use { it.copyTo(zip) }
                zip.closeEntry()
            }
        }
        val now = System.currentTimeMillis()
        settings.edit { putLong("lastBackupAt", now) }
        lastBackupAt.value = now
    }

    // A restore merges missing records. Existing personal edits always win.
    @Synchronized fun importFrom(uri: Uri): Int {
        val old = load()
        val existing = old.days.associateBy { it.id }
        val removedIds = old.removed.mapTo(hashSetOf()) { it.day.id }
        val photos = mutableMapOf<String, String>()
        var committed = false
        try {
            val additions = ZipInputStream(BufferedInputStream(checkNotNull(ctx.contentResolver.openInputStream(uri)))).use { zip ->
                require(zip.nextEntry?.name == "days.json")
                val fresh = Codec.restore(zip.limited(MAX_METADATA).toString(Charsets.UTF_8))
                    .filter { candidate ->
                        if (candidate.id in removedIds) return@filter false
                        val local = existing[candidate.id] ?: return@filter true
                        // A fresh install already has the built-in holidays. Bring back the
                        // user's settings for them without overwriting a local customisation.
                        local.preset && (!candidate.preset ||
                            (!local.pinned && !local.archived && !local.hasReminder &&
                                (candidate.pinned || candidate.archived || candidate.hasReminder)))
                    }
                val needed = fresh.mapNotNull { it.photo }.toSet()
                var budget = MAX_PHOTO_TOTAL
                var entries = 0
                while (true) {
                    val entry = zip.nextEntry ?: break
                    require(++entries <= MAX_ENTRIES)
                    val key = entry.name.removeSuffix(".jpg")
                    val bytes = zip.limited(MAX_PHOTO)
                    budget -= bytes.size
                    require(budget >= 0)
                    if (entry.name != "$key.jpg" || key !in needed) continue
                    require(key !in photos)
                    val info = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                    BitmapFactory.decodeByteArray(bytes, 0, bytes.size, info)
                    require(info.outMimeType == "image/jpeg" && info.outWidth in 1..2048 && info.outHeight in 1..2048)
                    val photo = checkNotNull(BitmapFactory.decodeByteArray(bytes, 0, bytes.size))
                    photo.recycle()
                    // Keep the original backup JPEG to avoid quality loss on successive transfers.
                    photos[key] = ctx.storePhoto { it.write(bytes) }
                }
                require(photos.keys == needed)
                val last = old.days.filter { it.pinned }.maxOfOrNull { it.coverOrder }
                val ranks = fresh.filter { it.pinned }.sortedBy { it.coverOrder }.mapIndexed { index, day ->
                    day.id to if (last == null) index else
                        (last.toLong() + 1 + index).coerceAtMost(Int.MAX_VALUE.toLong()).toInt()
                }.toMap()
                fresh.map { it.copy(photo = it.photo?.let(photos::get), coverOrder = ranks[it.id] ?: 0) }
            }
            db.writableDatabase.atomic { additions.forEach { write(it) } }
            committed = true
            changed()
            return additions.size
        } finally {
            if (!committed) photos.values.forEach { ctx.photoFile(it).delete() }
        }
    }
}

private fun InputStream.limited(max: Int): ByteArray {
    val result = ByteArrayOutputStream()
    val buffer = ByteArray(16384)
    while (true) {
        val n = read(buffer)
        if (n < 0) return result.toByteArray()
        require(result.size() + n <= max)
        result.write(buffer, 0, n)
    }
}

fun Context.photoFile(key: String): File = File(filesDir, "pictures/$key.jpg")

private fun Context.storePhoto(write: (OutputStream) -> Unit): String {
    val key = UUID.randomUUID().toString()
    val file = photoFile(key)
    file.parentFile?.mkdirs()
    var complete = false
    try {
        file.outputStream().buffered().use(write)
        complete = true
        return key
    } finally {
        if (!complete) file.delete()
    }
}

fun Context.copyPhoto(uri: Uri): String {
    fun stream() = checkNotNull(contentResolver.openInputStream(uri))
    val orientation = runCatching {
        stream().use { ExifInterface(it).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1) }
    }.getOrDefault(1)
    val options = BitmapFactory.Options().apply { inJustDecodeBounds = true }
    stream().use { BitmapFactory.decodeStream(it, null, options) }
    val size = maxOf(options.outWidth, options.outHeight)
    require(size in 1..65536)
    options.inJustDecodeBounds = false
    while (size / options.inSampleSize.coerceAtLeast(1) > 2800) {
        options.inSampleSize = 2 * options.inSampleSize.coerceAtLeast(1)
    }
    val source = checkNotNull(stream().use { BitmapFactory.decodeStream(it, null, options) })
    val scale = (1600f / maxOf(source.width, source.height)).coerceAtMost(1f)
    val matrix = Matrix().apply {
        when (orientation) {
            2 -> setScale(-1f, 1f)
            3 -> setRotate(180f)
            4 -> setScale(1f, -1f)
            5 -> { setRotate(90f); postScale(-1f, 1f) }
            6 -> setRotate(90f)
            7 -> { setRotate(-90f); postScale(-1f, 1f) }
            8 -> setRotate(-90f)
        }
        postScale(scale, scale)
    }
    val result = Bitmap.createBitmap(source, 0, 0, source.width, source.height, matrix, true)
    if (result !== source) source.recycle()
    return try { storePhoto { check(result.compress(Bitmap.CompressFormat.JPEG, 90, it)) } }
    finally { result.recycle() }
}
