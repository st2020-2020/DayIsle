package dayisle;

import org.gradle.api.DefaultTask;
import org.gradle.api.file.DirectoryProperty;
import org.gradle.api.tasks.CacheableTask;
import org.gradle.api.tasks.OutputDirectory;
import org.gradle.api.tasks.TaskAction;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

/** Package native Android drawables. Nothing in this module runs on the phone. */
@CacheableTask
public abstract class WidgetVectors extends DefaultTask {
    @OutputDirectory public abstract DirectoryProperty getOutputDirectory();

    @TaskAction public void generate() throws IOException {
        Path directory = getOutputDirectory().get().getAsFile().toPath().resolve("drawable");
        Files.createDirectories(directory);
        for (String name : Illustrations.COVERS) {
            String vector = "breeze_" + name;
            Files.writeString(directory.resolve(vector + ".xml"), Illustrations.paint(name).xml());
            Files.writeString(directory.resolve(vector + "_home.xml"), selector(vector, true));
            Files.writeString(directory.resolve(vector + "_tap.xml"), selector(vector, false));
        }
    }

    // Either releasing the sparkle or returning focus to the launcher may start a
    // single transition. Neither state has a visible resting drawable.
    private static String selector(String vector, boolean home) {
        return """
                <animated-selector xmlns:android="http://schemas.android.com/apk/res/android">
                    <item android:id="@+id/breezeReady" android:state_pressed="false" %s
                        android:drawable="@android:color/transparent"/>
                    <item android:id="@+id/breezeIdle" android:drawable="@android:color/transparent"/>
                    <transition android:fromId="@id/breezeIdle" android:toId="@id/breezeReady"
                        android:drawable="@drawable/%s"/>
                </animated-selector>
                """.formatted(home ? "android:state_window_focused=\"true\"" : "", vector);
    }
}
