package app.dayisle.android

/** Device settings take precedence over the saved style. */
enum class MotionStyle(val title: String) {
    LIVE("灵动"), GENTLE("轻柔"), STILL("静止");

    val moves get() = this != STILL
    val scenes get() = this == LIVE

    fun effective(systemEnabled: Boolean, powerSave: Boolean): MotionStyle = when {
        !systemEnabled -> STILL
        powerSave && this == LIVE -> GENTLE
        else -> this
    }
    fun duration(live: Int, gentle: Int = 140) = when (this) {
        LIVE -> live
        GENTLE -> gentle
        STILL -> 0
    }
}
