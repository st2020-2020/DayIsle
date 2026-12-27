package app.dayisle.android

import android.app.Application
import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Matrix
import androidx.exifinterface.media.ExifInterface
import android.net.Uri
import androidx.core.content.edit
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
}

val Context.repository get() = (applicationContext as IsleApp).store

data class Preferences(
    val order: Ordering = Ordering.NEAREST,
    val appearance: Appearance = Appearance.AUTO,
    val holidays: Boolean = true,
    val monday: Boolean = true
)

data class Library(val days: List<Day>, val prefs: Preferences) {
    val visible get() = days.filter { !it.archived && (prefs.holidays || !it.preset) }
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
        }
        put("note", d.note)
        put("advance", d.advance)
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
        pinned = o.getBoolean("pinned"), archived = o.getBoolean("archived"),
        preset = o.getBoolean("preset"), created = o.getLong("created"),
        frame = PhotoFrame(o.optDouble("zoom", 1.0).toFloat(),
            o.optDouble("focusX", .5).toFloat(), o.optDouble("focusY", .5).toFloat())
    )

    fun backup(days: List<Day>) = JSONObject().put("dayisle", 1)
        .put("days", JSONArray().apply { days.forEach { put(encode(it)) } }).toString()

    fun restore(text: String): List<Day> {
        val root = JSONObject(text)
        require(root.getInt("dayisle") == 1)
        val days = root.getJSONArray("days")
        require(days.length() <= MAX_ENTRIES)
        val restored = List(days.length()) { decode(days.getJSONObject(it)).validate() }
        require(restored.distinctBy { it.id }.size == restored.size)
        require(restored.count { it.pinned } <= 1)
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

private fun SQLiteDatabase.write(day: Day) {
    val data = ContentValues().apply {
        put("id", day.id)
        put("data", Codec.encode(day.validate()).toString())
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
    @OptIn(ExperimentalCoroutinesApi::class)
    private val syncJobs = CoroutineScope(SupervisorJob() + Dispatchers.IO.limitedParallelism(1))

    fun prefs() = Preferences(
        Ordering.valueOf(settings.getString("order", Ordering.NEAREST.name)!!),
        Appearance.valueOf(settings.getString("appearance", Appearance.AUTO.name)!!),
        settings.getBoolean("holidays", true), settings.getBoolean("monday", true)
    )

    @Synchronized fun load(): Library = library.value ?: reload()
    private fun reload(): Library {
        val items = buildList {
            db.readableDatabase.rawQuery("SELECT data FROM days ORDER BY rowid DESC", null).use { cursor ->
                while (cursor.moveToNext()) add(Codec.decode(JSONObject(cursor.getString(0))))
            }
        }
        return Library(items, prefs()).also { library.value = it }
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
        }
        changed()
    }

    @Synchronized fun save(day: Day) {
        val old = load()
        db.writableDatabase.atomic {
            if (day.pinned) old.days.filter { it.pinned && it.id != day.id }.forEach { write(it.copy(pinned = false)) }
            write(day)
        }
        changed()
        old[day.id]?.photo?.let { discardIfUnused(it) }
    }

    @Synchronized fun delete(id: String) {
        val old = load()[id] ?: return
        db.writableDatabase.delete("days", "id=?", arrayOf(id))
        changed()
        old.photo?.let { discardIfUnused(it) }
    }

    @Synchronized fun discardIfUnused(photo: String) {
        if (load().days.none { it.photo == photo }) ctx.photoFile(photo).delete()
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
    }

    // A restore merges missing records. Existing personal edits always win.
    @Synchronized fun importFrom(uri: Uri): Int {
        val old = load()
        val existing = old.days.associateBy { it.id }
        val photos = mutableMapOf<String, String>()
        var committed = false
        try {
            val additions = ZipInputStream(BufferedInputStream(checkNotNull(ctx.contentResolver.openInputStream(uri)))).use { zip ->
                require(zip.nextEntry?.name == "days.json")
                val fresh = Codec.restore(zip.limited(MAX_METADATA).toString(Charsets.UTF_8))
                    .filter { existing[it.id] == null || (existing[it.id]!!.preset && !it.preset) }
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
                val canPin = old.days.none { it.pinned }
                fresh.map { it.copy(photo = it.photo?.let(photos::get), pinned = it.pinned && canPin) }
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
