package app.dayisle.android

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.LruCache
import androidx.compose.runtime.*
import androidx.compose.ui.platform.LocalContext
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import java.util.concurrent.atomic.AtomicLong

internal val Context.artworkCache get() = (applicationContext as IsleApp).artwork

/** The immutable photo ID or built-in resource is the cache key. Editing a crop
 * never decodes the same picture again. Only decoded artwork is retained, never the rendered card or its text. */
internal class ArtworkCache(private val app: IsleApp) {
    private val limit = (Runtime.getRuntime().maxMemory() / 9).coerceIn(12L shl 20, 36L shl 20)
    // Reserve space for the selector inside the same memory budget. A fling
    // through hundreds of thumbnails must not evict the full-size active painting.
    private val thumbLimit = (limit / 6).toInt()
    private val thumbnails = object : LruCache<Cover, Bitmap>(thumbLimit) {
        override fun sizeOf(key: Cover, value: Bitmap) = value.allocationByteCount
    }
    private val images = object : LruCache<String, Bitmap>(limit.toInt() - thumbLimit) {
        override fun sizeOf(key: String, value: Bitmap) = value.allocationByteCount
    }
    private val generation = AtomicLong()
    private val locks = Array(16) { Mutex() }
    private val thumbLocks = Array(16) { Mutex() }
    @OptIn(ExperimentalCoroutinesApi::class)
    private val decode = Dispatchers.IO.limitedParallelism(2)

    fun peekThumbnail(cover: Cover): Bitmap? = thumbnails.get(cover)

    suspend fun thumbnail(cover: Cover): Bitmap? {
        thumbnails.get(cover)?.let { return it }
        return thumbLocks[cover.ordinal and 15].withLock {
            thumbnails.get(cover) ?: withContext(decode) {
                val version = generation.get()
                val bitmap = BitmapFactory.decodeResource(app.resources, cover.thumb)
                if (bitmap != null) {
                    ensureActive()
                    bitmap.prepareToDraw()
                    synchronized(images) {
                        if (generation.get() == version) thumbnails.put(cover, bitmap)
                    }
                }
                bitmap
            }
        }
    }

    // Gallery tiles use a quarter of the decoded pixels. Keep the two sizes
    // separate so a small, cached tile can never become the exported artwork.
    private fun key(day: Day, tile: Boolean) =
        day.photo ?: if (tile) "tile/${day.cover.name}" else day.cover.name
    fun peek(day: Day, tile: Boolean = false): Bitmap? = images.get(key(day, tile))

    suspend fun load(day: Day, tile: Boolean = false): Bitmap? {
        val key = key(day, tile)
        images.get(key)?.let { return it }
        return locks[key.hashCode() and 15].withLock {
            images.get(key) ?: withContext(decode) {
                val version = generation.get()
                val bitmap = if (day.photo == null) {
                    val options = if (tile) BitmapFactory.Options().apply { inSampleSize = 2 } else null
                    BitmapFactory.decodeResource(app.resources, day.cover.art, options)
                } else BitmapFactory.decodeFile(app.photoFile(day.photo).path)
                if (bitmap != null) {
                    ensureActive()
                    bitmap.prepareToDraw()
                    synchronized(images) {
                        if (generation.get() == version) images.put(key, bitmap)
                    }
                }
                bitmap
            }
        }
    }

    // Evict references, never recycle a bitmap still being drawn by a graphics layer.
    fun clear() = synchronized(images) {
        generation.incrementAndGet()
        images.evictAll()
        thumbnails.evictAll()
    }

    fun removePhoto(id: String) {
        synchronized(images) {
            generation.incrementAndGet()
            images.remove(id)
        }
    }
}

@Composable internal fun rememberThumbnail(cover: Cover): Bitmap? {
    val cache = LocalContext.current.artworkCache
    return key(cache, cover) {
        val image by produceState(cache.peekThumbnail(cover)) {
            if (value == null) value = cache.thumbnail(cover)
        }
        image
    }
}

@Composable internal fun rememberArtwork(day: Day, tile: Boolean = false): Bitmap? {
    val cache = LocalContext.current.artworkCache
    return key(day.photo ?: day.cover, tile) {
        val image by produceState(cache.peek(day, tile)) {
            if (value == null) value = cache.load(day, tile)
        }
        image
    }
}
