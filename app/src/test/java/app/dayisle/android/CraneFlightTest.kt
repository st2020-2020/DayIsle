package app.dayisle.android

import dayisle.motion.CraneArt
import dayisle.motion.CraneFlight
import org.junit.Assert.*
import org.junit.Test
import kotlin.math.cos
import kotlin.math.sin

class CraneFlightTest {
    private val flight = CraneFlight()

    @Test fun bothEndsMatchTheOriginalEvenAfterSeeking() {
        assertEquals(CraneArt.PARTS.size, CraneArt.PARTS.distinctBy { it.name }.size)
        for (t in listOf(1.0, 0.0, 1.0 - CraneFlight.FADE, CraneFlight.FADE)) {
            flight.move(.308)
            flight.move(t)
            for ((i, shape) in CraneArt.PARTS.withIndex()) {
                val pose = flight.parts[i]
                assertEquals(shape.x.toDouble(), pose.x, 1e-6)
                assertEquals(shape.y.toDouble(), pose.y, 1e-6)
                assertEquals(0.0, pose.angle, 1e-6)
                assertEquals(1.0, pose.span, 1e-6)
                assertEquals(1.0, pose.chord, 1e-6)
            }
        }
        assertEquals(0.0, CraneFlight.opacity(0.0), 0.0)
        assertEquals(0.0, CraneFlight.opacity(1.0), 0.0)
        assertEquals(1.0, CraneFlight.opacity(.308), 0.0)
    }

    private fun project(index: Int, x: Int, y: Int): Pair<Double, Double> {
        val part = CraneArt.PARTS[index]
        val pose = flight.parts[index]
        val axis = Math.toRadians(part.axis.toDouble())
        val angle = axis + Math.toRadians(pose.angle)
        val u = (cos(axis) * (x - part.x) + sin(axis) * (y - part.y)) * pose.span
        val v = (cos(axis) * (y - part.y) - sin(axis) * (x - part.x)) * pose.chord
        return (pose.x + cos(angle) * u - sin(angle) * v) to (pose.y + sin(angle) * u + cos(angle) * v)
    }

    @Test fun tipsSweepIndependentlyOfTheBodyAndStayClearOfTheCaption() {
        val caption = Cover.CRANE.captionRight / COVER_WIDTH * 1536
        for (i in 0..360) {
            flight.move(i / 360.0)
            val near = project(CraneArt.NEAR_LEAD, 726, 508)
            val far = project(CraneArt.FAR_LEAD, 1336, 64)
            assertTrue(near.first > caption && near.second in 0.0..720.0)
            assertTrue(far.first < 1536 && far.second in 0.0..720.0)
            for (pose in flight.parts) {
                assertTrue(pose.x.isFinite() && pose.y.isFinite() && pose.angle.isFinite())
                assertTrue(pose.span in .7..1.0 && pose.chord in .9..1.0)
            }
        }
        flight.move(.18)
        val nearUp = project(CraneArt.NEAR_LEAD, 726, 508)
        val farUp = project(CraneArt.FAR_LEAD, 1336, 64)
        val shoulder = flight.parts[CraneArt.BODY].y
        flight.move(.308)
        assertTrue(project(CraneArt.NEAR_LEAD, 726, 508).second - nearUp.second > 300)
        assertTrue(project(CraneArt.FAR_LEAD, 1336, 64).second - farUp.second > 220)
        assertTrue(flight.parts[CraneArt.BODY].y < shoulder - 25)
    }

    @Test fun interpolatedWidgetPosesFollowTheSameCurves() {
        val a = CraneFlight()
        val b = CraneFlight()
        val n = CraneFlight.SAMPLES.toDouble()
        for (i in 0 until CraneFlight.SAMPLES) {
            a.move(i / n)
            b.move((i + 1) / n)
            flight.move((i + .5) / n)
            for ((j, mid) in flight.parts.withIndex()) {
                val left = a.parts[j]
                val right = b.parts[j]
                assertEquals(mid.x, (left.x + right.x) / 2, 2.0)
                assertEquals(mid.y, (left.y + right.y) / 2, 2.0)
                assertEquals(mid.angle, (left.angle + right.angle) / 2, .8)
                assertEquals(mid.span, (left.span + right.span) / 2, .005)
                assertEquals(mid.chord, (left.chord + right.chord) / 2, .005)
            }
        }
    }
}
