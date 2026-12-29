package dayisle;

import dayisle.motion.AtlasScene;
import dayisle.motion.Track;
import org.gradle.api.DefaultTask;
import org.gradle.api.file.DirectoryProperty;
import org.gradle.api.tasks.CacheableTask;
import org.gradle.api.tasks.OutputDirectory;
import org.gradle.api.tasks.TaskAction;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;

/** Package native Android drawables. Nothing in this module runs on the phone. */
@CacheableTask
public abstract class WidgetVectors extends DefaultTask {
    @OutputDirectory public abstract DirectoryProperty getOutputDirectory();

    @TaskAction public void generate() throws IOException {
        Path directory = getOutputDirectory().get().getAsFile().toPath().resolve("drawable");
        Files.createDirectories(directory);
        for (String name : Illustrations.COVERS) {
            write(directory, name, Illustrations.paint(name), false);
        }
        for (AtlasScene scene : AtlasScene.values()) {
            VectorScene layer = new VectorScene();
            for (Track part : scene.tracks()) {
                layer.place(part.path, String.format(Locale.ROOT, "%06X", part.rgb), part.startMs,
                        part.durationMs, part.x, part.y, part.rotation, part.width, part.height, part.opacity);
            }
            write(directory, scene.name().toLowerCase(Locale.ROOT), layer, scene == AtlasScene.CRANE);
        }
    }

    private static void write(Path directory, String name, VectorScene scene, boolean fullSize) throws IOException {
        String vector = "breeze_" + name;
        Files.writeString(directory.resolve(vector + ".xml"), scene.xml(fullSize));
        Files.writeString(directory.resolve(vector + "_home.xml"), selector(vector, true, fullSize));
        Files.writeString(directory.resolve(vector + "_tap.xml"), selector(vector, false, fullSize));
    }

    // Either releasing the sparkle or returning focus to the launcher may start a
    // single transition. Neither state has a visible resting drawable.
    private static String selector(String vector, boolean home, boolean fullSize) {
        // An ImageView measures the initially transparent selector. Its intrinsic
        // aspect must already match the painting before a transition starts.
        return """
                <animated-selector xmlns:android="http://schemas.android.com/apk/res/android"
                    android:constantSize="%s">
                    <item android:id="@+id/breezeReady" android:state_pressed="false" %s
                        android:drawable="@android:color/transparent"/>
                    <item android:id="@+id/breezeIdle" android:drawable="@android:color/transparent"/>
                    <transition android:fromId="@id/breezeIdle" android:toId="@id/breezeReady"
                        android:drawable="@drawable/%s"/>
                </animated-selector>
                """.formatted(fullSize, home ? "android:state_window_focused=\"true\"" : "", vector);
    }
}
