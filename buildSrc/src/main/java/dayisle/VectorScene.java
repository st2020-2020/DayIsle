package dayisle;

import java.util.function.DoubleUnaryOperator;

/**
 * Author in the same 350 × 224 coordinates as the app. Only the rightmost
 * 60% of the widget is animated, so most of the caption is outside its bounds.
 * Android interpolates the curves at the launcher's own display cadence.
 */
final class VectorScene {
    private final StringBuilder drawing = new StringBuilder();
    private final StringBuilder animations = new StringBuilder();
    private int sequence;

    static DoubleUnaryOperator fixed(double value) { return t -> value; }
    static DoubleUnaryOperator line(double from, double to) { return t -> from + (to - from) * t; }

    void place(String path, String color, int startMs, int durationMs,
               DoubleUnaryOperator x, DoubleUnaryOperator y, DoubleUnaryOperator angle,
               DoubleUnaryOperator width, DoubleUnaryOperator height, DoubleUnaryOperator opacity) {
        place(path, color, null, startMs, durationMs, x, y, angle, width, height, opacity);
    }

    void place(String path, String color, String fold, int startMs, int durationMs,
               DoubleUnaryOperator x, DoubleUnaryOperator y, DoubleUnaryOperator angle,
               DoubleUnaryOperator width, DoubleUnaryOperator height, DoubleUnaryOperator opacity) {
        if (startMs < 0 || durationMs <= 0 || startMs + durationMs > 3600)
            throw new IllegalArgumentException("Scene must finish in 3.6 seconds");
        if (Math.abs(opacity.applyAsDouble(0)) > 0.0001 || Math.abs(opacity.applyAsDouble(1)) > 0.0001)
            throw new IllegalArgumentException("A sprite must begin and end invisible");
        int index = sequence++;
        String group = "layer" + index;
        String figure = "shape" + index;
        StringBuilder movement = new StringBuilder();
        drawing.append("<group android:name=\"").append(group).append("\"");
        property(movement, "translateX", t -> x.applyAsDouble(t) - 140);
        property(movement, "translateY", y);
        property(movement, "rotation", angle);
        property(movement, "scaleX", width);
        property(movement, "scaleY", height);
        drawing.append(">\n<path android:name=\"").append(figure)
                .append("\" android:pathData=\"").append(path).append("\"");
        StringBuilder fade = new StringBuilder();
        property(fade, "fillAlpha", t -> opacity.applyAsDouble(t) *
                captionClearance(x.applyAsDouble(t), y.applyAsDouble(t)));
        if (fade.isEmpty()) throw new IllegalArgumentException("Invisible layer: " + group);
        if (fold == null) {
            drawing.append(" android:fillColor=\"#").append(color).append("\"/>\n");
        } else {
            // Two lobes pick up the light differently as the petal turns.
            drawing.append("""
                    >
                        <aapt:attr name="android:fillColor">
                            <gradient android:startX="-3.3" android:startY="-0.5" android:endX="3.1" android:endY="0.4">
                                <item android:offset="0" android:color="#%s"/>
                                <item android:offset="0.47" android:color="#%s"/>
                                <item android:offset="0.54" android:color="#%s"/>
                                <item android:offset="1" android:color="#%s"/>
                            </gradient>
                        </aapt:attr>
                    </path>
                    """.formatted(fold, color, fold, color));
        }
        drawing.append("</group>\n");
        animate(group, startMs, durationMs, movement);
        animate(figure, startMs, durationMs, fade);
    }

    // Even the longest title can run to x=213. Fade out approaching that
    // boundary, then let the full width of the water show below the caption.
    // This is baked into the opacity keys, with no mask or work per frame.
    private static double captionClearance(double x, double y) {
        double edge = 221 - 16*smooth((y-50)/20) - 57*smooth((y-130)/22);
        return smooth((x-edge)/11);
    }

    private static double smooth(double t) {
        double u = Math.max(0, Math.min(1, t));
        return u*u*(3 - 2*u);
    }

    // Sample smooth paths at build time, omitting constant properties and
    // collinear keys. The XML holds control points, never individual frames.
    private void property(StringBuilder changes, String name, DoubleUnaryOperator curve) {
        int n = 24;
        double[] values = new double[n + 1];
        boolean fixed = true;
        for (int i = 0; i <= n; i++) {
            values[i] = curve.applyAsDouble((double) i / n);
            if (!Double.isFinite(values[i])) throw new IllegalArgumentException(name);
            fixed &= Math.abs(values[i] - values[0]) < .0001;
        }
        drawing.append(" android:").append(name).append("=\"").append(number(values[0])).append("\"");
        if (fixed) return;
        changes.append("<propertyValuesHolder android:propertyName=\"").append(name)
                .append("\" android:valueType=\"floatType\">\n");
        for (int i = 0; i <= n; i++) {
            if (i > 0 && i < n && Math.abs(2 * values[i] - values[i-1] - values[i+1]) < 0.00001) continue;
            changes.append("<keyframe android:fraction=\"").append(number((double) i / n))
                    .append("\" android:value=\"").append(number(values[i])).append("\"/>\n");
        }
        changes.append("</propertyValuesHolder>\n");
    }

    private static String number(double value) {
        return Float.toString(Math.round(value * 10000) / 10000f);
    }

    private void animate(String target, int delay, int length, StringBuilder values) {
        if (values.length() == 0) return;
        animations.append("""
                <target android:name="%s">
                    <aapt:attr name="android:animation">
                        <objectAnimator android:duration="%d" android:startOffset="%d"
                            android:interpolator="@android:anim/linear_interpolator">
                            %s
                        </objectAnimator>
                    </aapt:attr>
                </target>
                """.formatted(target, length, delay, values));
    }

    String xml() {
        if (sequence == 0) throw new IllegalStateException("Empty illustration");
        return """
                <animated-vector xmlns:android="http://schemas.android.com/apk/res/android"
                    xmlns:aapt="http://schemas.android.com/aapt">
                    <aapt:attr name="android:drawable">
                        <vector android:width="210dp" android:height="224dp"
                            android:viewportWidth="210" android:viewportHeight="224">
                            %s
                        </vector>
                    </aapt:attr>
                    %s
                </animated-vector>
                """.formatted(drawing, animations);
    }
}
