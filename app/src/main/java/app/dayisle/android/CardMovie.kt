package app.dayisle.android

import android.content.Context
import android.graphics.Canvas
import android.media.MediaCodec
import android.media.MediaCodecInfo
import android.media.MediaFormat
import android.media.MediaMuxer
import android.os.SystemClock
import androidx.core.graphics.createBitmap
import kotlinx.coroutines.*
import java.io.File
import java.time.LocalDate

internal object CardMovie {
    data class Profile(val width: Int, val height: Int, val fps: Int, val bitrate: Int) {
        val frames get() = fps * MotionCard.DURATION_MS / 1000
        fun ptsNs(frame: Int) = frame * 1_000_000_000L / fps
    }
    val profiles = listOf(Profile(1080, 1440, 60, 12_000_000),
        Profile(720, 960, 60, 7_000_000), Profile(720, 960, 30, 5_000_000))

    /** No suspensions between attaching and releasing EGL. The coroutine may
     * otherwise resume on another thread even when using the same dispatcher. */
    suspend fun write(ctx: Context, day: Day, today: LocalDate, target: File, progress: (Float) -> Unit) =
        withContext(Dispatchers.Default) {
            val card = MotionCard.create(ctx, day.count(today), today)
            val task = currentCoroutineContext()
            var complete = false
            try {
                for (profile in profiles) {
                    task.ensureActive()
                    try {
                        encode(card, profile, target, { task.ensureActive() }, progress)
                        task.ensureActive()
                        complete = true
                        progress(1f)
                        return@withContext
                    } catch (e: CancellationException) {
                        throw e
                    } catch (e: Exception) {
                        if (profile == profiles.last()) throw e
                        // A device can advertise a size but reject a portrait surface.
                        target.delete()
                        progress(0f)
                    }
                }
            } finally {
                if (!complete) target.delete()
            }
        }

    private fun encode(card: MotionCard, profile: Profile, file: File, checkActive: () -> Unit, progress: (Float) -> Unit) {
        val type = MediaFormat.MIMETYPE_VIDEO_AVC
        val encoder = MediaCodec.createEncoderByType(type)
        try {
            val caps = encoder.codecInfo.getCapabilitiesForType(type)
            require(MediaCodecInfo.CodecCapabilities.COLOR_FormatSurface in caps.colorFormats)
            require(caps.videoCapabilities?.areSizeAndRateSupported(
                profile.width, profile.height, profile.fps.toDouble()) == true)
            val format = MediaFormat.createVideoFormat(type, profile.width, profile.height).apply {
                setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatSurface)
                setInteger(MediaFormat.KEY_BIT_RATE, profile.bitrate)
                setInteger(MediaFormat.KEY_FRAME_RATE, profile.fps)
                setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 2)
            }
            encoder.configure(format, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE)
            val input = encoder.createInputSurface()
            try {
                encoder.start()
                MovieSurface().use { surface ->
                    surface.attach(input, profile.width, profile.height)
                    val output = MediaMuxer(file.absolutePath, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4)
                    try {
                        val sink = MovieSink(encoder, output, checkActive)
                        val bitmap = createBitmap(profile.width, profile.height)
                        try {
                            val canvas = Canvas(bitmap)
                            for (frame in 0 until profile.frames) {
                                checkActive()
                                sink.drain(false)
                                card.draw(canvas, bitmap.width.toFloat(), bitmap.height.toFloat(),
                                    frame.toFloat() / (profile.frames - 1))
                                surface.submit(bitmap, profile.ptsNs(frame))
                                if (frame % 4 == 0) progress(frame.toFloat() / profile.frames)
                            }
                        } finally { bitmap.recycle() }
                        encoder.signalEndOfInputStream()
                        sink.drain(true)
                        check(sink.samples > 0)
                        output.stop()
                    } finally { output.release() }
                }
            } finally { input.release() }
        } finally { encoder.release() }
    }

    private class MovieSink(
        private val codec: MediaCodec, private val muxer: MediaMuxer, private val checkActive: () -> Unit
    ) {
        private val info = MediaCodec.BufferInfo()
        private var track = -1
        var samples = 0
            private set

        fun drain(end: Boolean) {
            val deadline = SystemClock.elapsedRealtime() + 15_000L
            while (true) {
                checkActive()
                val result = codec.dequeueOutputBuffer(info, if (end) 10_000 else 0)
                when {
                    result == MediaCodec.INFO_TRY_AGAIN_LATER -> {
                        if (!end) return
                        check(SystemClock.elapsedRealtime() < deadline)
                    }
                    result == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED -> {
                        check(track == -1)
                        track = muxer.addTrack(codec.outputFormat)
                        muxer.start()
                    }
                    result >= 0 -> {
                        try {
                            if (info.size > 0 && (info.flags and MediaCodec.BUFFER_FLAG_CODEC_CONFIG) == 0) {
                                check(track >= 0)
                                val bytes = checkNotNull(codec.getOutputBuffer(result))
                                bytes.position(info.offset)
                                bytes.limit(info.offset + info.size)
                                muxer.writeSampleData(track, bytes, info)
                                samples++
                            }
                        } finally { codec.releaseOutputBuffer(result, false) }
                        if ((info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM) != 0) return
                    }
                }
            }
        }
    }
}
