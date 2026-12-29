package dayisle;

import dayisle.motion.Track;
import java.util.function.DoubleUnaryOperator;

/**
 * Author accents in the same 350 × 224 coordinates as the app. Normally only
 * the rightmost 60% is animated. A full-size subject can wrap these accents.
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
        if (startMs < 0 || durationMs <= 0 || startMs + durationMs > Track.SCENE_MS)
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
                Track.clearance(x.applyAsDouble(t), y.applyAsDouble(t)));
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

    // Sample smooth paths at build time, omitting constant properties and
    // collinear keys. The XML holds control points, never individual frames.
    private void property(StringBuilder changes, String name, DoubleUnaryOperator curve) {
        property(drawing, changes, name, curve, 24);
    }

    static void property(StringBuilder drawing, StringBuilder changes, String name, DoubleUnaryOperator curve, int n) {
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

    static String number(double value) {
        // Keep a decimal point on integer-valued float keys and avoid
        // scientific notation in XML attributes close to zero.
        long scaled = Math.round(value * 100000);
        if (scaled != 0 && Math.abs(scaled) < 100)
            return java.math.BigDecimal.valueOf(scaled, 5).stripTrailingZeros().toPlainString();
        return Float.toString(scaled / 100000f);
    }

    private void animate(String target, int delay, int length, StringBuilder values) {
        animate(animations, target, delay, length, values);
    }

    static void animate(StringBuilder animations, String target, int delay, int length, StringBuilder values) {
        if (values.length() == 0) return;
        animations.append("""
                <target android:name="%s">
                    <aapt:attr name="android:animation">
                        <objectAnimator android:duration="%s" android:startOffset="%s"
                            android:interpolator="@android:anim/linear_interpolator">
                            %s
                        </objectAnimator>
                    </aapt:attr>
                </target>
                """.formatted(target, length, delay, values));
    }

    String xml(boolean crane) {
        if (sequence == 0) throw new IllegalStateException("Empty illustration");
        if (crane) return CraneVector.xml(drawing, animations);
        return document("android:width=\"210dp\" android:height=\"224dp\" " +
                "android:viewportWidth=\"210\" android:viewportHeight=\"224\"", drawing, animations);
    }

    static String document(String attributes, CharSequence drawing, CharSequence animations) {
        return """
                <animated-vector xmlns:android="http://schemas.android.com/apk/res/android"
                    xmlns:aapt="http://schemas.android.com/aapt">
                    <aapt:attr name="android:drawable">
                        <vector %s>
                            %s
                        </vector>
                    </aapt:attr>
                    %s
                </animated-vector>
                """.formatted(attributes, drawing, animations);
    }
}
