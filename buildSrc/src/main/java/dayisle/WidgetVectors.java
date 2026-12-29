package dayisle;

import dayisle.motion.AtlasScene;
import dayisle.motion.Subject;
import dayisle.motion.Track;
import org.gradle.api.DefaultTask;
import org.gradle.api.file.DirectoryProperty;
import org.gradle.api.file.RegularFileProperty;
import org.gradle.api.tasks.CacheableTask;
import org.gradle.api.tasks.InputFile;
import org.gradle.api.tasks.OutputDirectory;
import org.gradle.api.tasks.PathSensitive;
import org.gradle.api.tasks.PathSensitivity;
import org.gradle.api.tasks.TaskAction;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.LinkedHashSet;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Package native Android drawables. Nothing in this module runs on the phone. */
@CacheableTask
public abstract class WidgetVectors extends DefaultTask {
    @InputFile @PathSensitive(PathSensitivity.NONE)
    public abstract RegularFileProperty getBook();
    @InputFile @PathSensitive(PathSensitivity.NONE)
    public abstract RegularFileProperty getCatalog();
    @OutputDirectory public abstract DirectoryProperty getOutputDirectory();

    @TaskAction public void generate() throws IOException {
        Path res = getOutputDirectory().get().getAsFile().toPath();
        Path drawable = Files.createDirectories(res.resolve("drawable"));
        Path raw = Files.createDirectories(res.resolve("raw"));
        // Use the exact resource IDs referenced by the app. The crane has a
        // separate renderer and is the only entry without a raw subject.
        Set<String> expected = new LinkedHashSet<>();
        Matcher references = Pattern.compile("\\bR\\.raw\\.subject_([a-z0-9_]+)\\b")
                .matcher(Files.readString(getCatalog().get().getAsFile().toPath()));
        while (references.find()) {
            String id = references.group(1);
            if ("crane".equals(id) || !expected.add(id)) {
                throw new IllegalArgumentException("Invalid or repeated subject " + id);
            }
        }
        if (expected.isEmpty()) throw new IllegalArgumentException("No illustrated covers found");
        // The local gallery wraps each block in a template literal so it can
        // open on file://. Only the plain data inside is packaged for Android.
        StringBuilder script = null;
        for (String line : Files.readAllLines(getBook().get().getAsFile().toPath())) {
            if (line.startsWith("@")) script = new StringBuilder();
            if (script == null) continue;
            if (!line.equals("`")) {
                script.append(line).append('\n');
                continue;
            }
            Subject subject = Subject.parse(script.toString());
            if (!expected.remove(subject.id)) throw new IllegalArgumentException("Unexpected subject " + subject.id);
            Files.writeString(raw.resolve("subject_" + subject.id + ".txt"), script);
            write(drawable, subject.id, new SubjectVector(subject).xml());
            script = null;
        }
        if (!expected.isEmpty()) throw new IllegalArgumentException("Missing subjects: " + expected);
        VectorScene pearls = new VectorScene();
        for (Track part : AtlasScene.CRANE.tracks()) {
            pearls.place(part.path, String.format(Locale.ROOT, "%06X", part.rgb), part.startMs,
                    part.durationMs, part.x, part.y, part.rotation, part.width, part.height, part.opacity);
        }
        write(drawable, "crane", pearls.xml(true));
    }

    private static void write(Path directory, String name, String xml) throws IOException {
        String vector = "breeze_" + name;
        Files.writeString(directory.resolve(vector + ".xml"), xml);
        Files.writeString(directory.resolve(vector + "_home.xml"), selector(vector, true));
        Files.writeString(directory.resolve(vector + "_tap.xml"), selector(vector, false));
    }

    // Either releasing the sparkle or returning focus to the launcher starts
    // one transition. Both resting items are completely transparent.
    private static String selector(String vector, boolean home) {
        return """
                <animated-selector xmlns:android="http://schemas.android.com/apk/res/android"
                    android:constantSize="true">
                    <item android:id="@+id/breezeReady" android:state_pressed="false" %s
                        android:drawable="@android:color/transparent"/>
                    <item android:id="@+id/breezeIdle" android:drawable="@android:color/transparent"/>
                    <transition android:fromId="@id/breezeIdle" android:toId="@id/breezeReady"
                        android:drawable="@drawable/%s"/>
                </animated-selector>
                """.formatted(home ? "android:state_window_focused=\"true\"" : "", vector);
    }
}
