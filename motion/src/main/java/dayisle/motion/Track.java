package dayisle.motion;

import java.util.function.DoubleUnaryOperator;

/**
 * One vector shape moving in the 350 × 224 cover coordinate system.
 * Both the widget compiler and the Android Canvas player use these curves.
 * Every time argument passed to a curve is local to the track, in [0, 1].
 */
public final class Track {
    public static final int SCENE_MS = 3600;
    public final String path;
    public final int rgb, startMs, durationMs;
    public final DoubleUnaryOperator x, y, rotation, width, height, opacity;

    Track(String path, int rgb, int startMs, int durationMs, DoubleUnaryOperator x, DoubleUnaryOperator y,
          DoubleUnaryOperator rotation, DoubleUnaryOperator width, DoubleUnaryOperator height,
          DoubleUnaryOperator opacity) {
        if (startMs < 0 || durationMs <= 0 || startMs + durationMs > SCENE_MS) {
            throw new IllegalArgumentException("Invalid track duration: " + startMs + " + " + durationMs);
        }
        this.path = path;
        this.rgb = rgb;
        this.startMs = startMs;
        this.durationMs = durationMs;
        this.x = x;
        this.y = y;
        this.rotation = rotation;
        this.width = width;
        this.height = height;
        this.opacity = opacity;
    }

    // Leave the title, count and date untouched. Below the date the full width
    // of the widget's transparent 210dp layer is available for low ripples.
    public static double clearance(double x, double y) {
        double edge = 221 - 16 * smooth((y - 50) / 20) - 57 * smooth((y - 130) / 22);
        return smooth((x - edge) / 11);
    }

    static double smooth(double t) {
        double u = Math.max(0, Math.min(1, t));
        return u * u * (3 - 2 * u);
    }
}
