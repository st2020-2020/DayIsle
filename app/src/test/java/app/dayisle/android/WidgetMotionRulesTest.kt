package app.dayisle.android

import java.time.LocalDate
import org.junit.Assert.*
import org.junit.Test

class WidgetMotionRulesTest {
    private val today = LocalDate.of(2027, 3, 1)
    private val day = Day(title = "等花开", date = today.plusDays(5), cover = Cover.SPRING)
    private val scene = WidgetSpec(WidgetStyle.SCENE)

    @Test fun missingOrFuturePreferencesFallBackWithoutChangingKnownOnes() {
        assertEquals(WidgetMotion.HOME, scene.motion)
        assertEquals(scene.motion, WidgetMotion.read(null))
        assertEquals(scene.motion, WidgetMotion.read("unknown"))
        for (mode in WidgetMotion.entries) assertEquals(mode, WidgetMotion.read(mode.name))
    }

    @Test fun photosTextCardsAndEmptyStatesNeverRequestMovement() {
        for (mode in WidgetMotion.entries) {
            val spec = scene.copy(motion = mode)
            assertEquals(0, spec.selector(null))
            assertEquals(0, spec.selector(day.copy(photo = "portrait.jpg")))
            for (other in WidgetStyle.entries - WidgetStyle.SCENE) {
                assertEquals(0, spec.copy(style = other).selector(day))
            }
        }
        assertEquals(0, scene.copy(motion = WidgetMotion.OFF).selector(day))
    }

    @Test fun onlyTheIllustratedSquareSharesTheWideCardsAnimation() {
        val square = WidgetSpec(WidgetStyle.MINI, scenic = true)
        assertTrue(square.showsCover)
        assertFalse(square.copy(scenic = false).showsCover)
        assertFalse(WidgetSpec(WidgetStyle.STRIP, scenic = true).showsCover)
        for (mode in WidgetMotion.entries) {
            assertEquals(0, square.copy(motion = mode).selector(null))
            assertEquals(0, square.copy(motion = mode).selector(day.copy(photo = "mine")))
        }
        assertEquals(0, square.copy(motion = WidgetMotion.OFF).selector(day))
    }
}
