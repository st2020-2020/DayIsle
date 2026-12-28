package app.dayisle.android

import android.os.Handler
import android.os.Looper
import androidx.annotation.MainThread
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import java.time.ZonedDateTime

// The next local date may start after 23 or 25 hours, or have no 00:00.
internal fun ZonedDateTime.nextDayMillis() =
    toLocalDate().plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli()

/** One non-waking callback for the process. It is never used as the durable
 * widget alarm. Re-read the wall clock on every delivery, including late ones. */
internal class DayClock(
    private val now: () -> ZonedDateTime = { ZonedDateTime.now() },
    private val onMidnight: () -> Unit
) {
    private val handler = Handler(Looper.getMainLooper())
    private val dates = MutableStateFlow(now().toLocalDate())
    val today = dates.asStateFlow()
    private val rollover = Runnable { if (sync()) onMidnight() }

    /** Resume and clock-change callers perform their own widget refresh. */
    @MainThread fun sync(): Boolean {
        val time = now()
        val date = time.toLocalDate()
        val changed = dates.value != date
        dates.value = date
        cancel()
        val wait = time.nextDayMillis() - time.toInstant().toEpochMilli()
        handler.postDelayed(rollover, wait.coerceAtLeast(1L))
        return changed
    }

    @MainThread fun cancel() = handler.removeCallbacks(rollover)
}
