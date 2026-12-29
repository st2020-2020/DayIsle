package app.dayisle.android

import dayisle.motion.Subject
import java.io.File
import kotlin.math.abs
import org.junit.Assert.*
import org.junit.Test

class SubjectTest {
    // The same section text is packaged into each R.raw.subject_* resource.
    private fun scripts(): Sequence<String> {
        val relative = "art/atlas/subject-book.js"
        val file = listOf(File(relative), File("..", relative)).first { it.isFile }
        return file.readText().splitToSequence('`').filter { it.startsWith("\n@") }
    }

    @Test fun allIllustrationsHaveIndependentFiniteJointMotion() {
        val missing = (Cover.entries - Cover.CRANE).map { it.name.lowercase() }.toMutableSet()
        val signatures = mutableSetOf<List<Int>>()
        for (script in scripts()) {
            val subject = Subject.parse(script)
            assertTrue(subject.id, missing.remove(subject.id))
            assertTrue(subject.id, subject.surfaces.any { !it.vectorOnly && it.joint != 0 })
            val signature = mutableListOf<Int>()
            var active = 0
            for ((index, joint) in subject.joints.withIndex()) {
                if (index == 0) continue
                assertTrue(joint.name, joint.parent in 0 until index)
                var moved = false
                for (step in 0..120) {
                    val t = step / 120.0
                    val a = joint.value(Subject.OPACITY, t)
                    assertTrue(subject.id, a in -.0001f..1.0001f)
                    for (p in Subject.X..Subject.CHORD) {
                        val value = joint.value(p, t)
                        assertTrue(joint.name, value.isFinite())
                        if (a > .05f && abs(value - joint.value(p, 0.0)) > .001f) moved = true
                        if (step % 10 == 0) signature.add((value * 1000).toInt())
                    }
                }
                if (moved) active++
            }
            assertTrue(subject.id, active >= 2)
            assertTrue(subject.id, signatures.add(signature))
        }
        assertTrue("Missing artwork: $missing", missing.isEmpty())
    }

    @Test fun poseSeeksAreDeterministicAndMotionHandsOffAtRest() {
        val fade = Subject.DISSOLVE
        for (t in listOf(0.0, 1.0)) assertEquals(0.0, Subject.opacity(t), 0.0)
        assertEquals(0.0, Subject.phase(fade / 2), 0.0)
        assertEquals(1.0, Subject.phase(1 - fade / 2), 0.0)
        assertEquals(1.0, Subject.opacity(.5), 0.0)
        val script = """
            @bird|飞行|起|落|停|.2,.5,.8
            J|wing|0|10|11|30|0:0 0.5:10 1:0|||||0:0 0.5:1 1:0
            S|1|#F2B462||0|0|0|M0 0 L9 4 L8 21Z
        """.trimIndent()
        val wing = Subject.parse(script).joints[1]
        for (t in listOf(.25, .75, .5, .25)) {
            val x = wing.value(Subject.X, t)
            assertEquals(if (t == .5) 10f else 5f, x, .0001f)
            assertEquals(x / 10, wing.value(Subject.OPACITY, t), .0001f)
            assertEquals(1f, wing.value(Subject.SPAN, t), .0001f)
        }
    }
}
