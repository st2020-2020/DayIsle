package dayisle;

import dayisle.motion.Subject;
import dayisle.motion.Track;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.function.DoubleUnaryOperator;

import static dayisle.motion.Subject.*;

/** Translate a painting into an AnimatedVectorDrawable. Joints stay nested:
 * a wing can roll beneath a turning shoulder, with an independent wrist.
 * A parent is reopened only if a foreground object changes the paint order. */
final class SubjectVector {
    private static final String[] NAMES = {"translateX","translateY","rotation","scaleX","scaleY"};
    // Maximum sampled error in 360-unit coordinates, degrees, and relative size.
    private static final double[] ERROR = {.085,.085,.11,.0024,.0024};
    private final Subject subject;
    private final StringBuilder paths = new StringBuilder();
    private final StringBuilder animations = new StringBuilder();
    private final List<Integer> stack = new ArrayList<>();
    private int serial;

    SubjectVector(Subject subject) {
        this.subject = subject;
    }

    String xml() {
        StringBuilder attrs = new StringBuilder("android:name=\"scene\" android:width=\"360dp\" android:height=\"240dp\" " +
                "android:viewportWidth=\"360\" android:viewportHeight=\"240\"");
        // Fade the completed artwork once, never the underlying text.
        StringBuilder fade = new StringBuilder();
        values(attrs, fade, "alpha", Subject::opacity, .0001);
        VectorScene.animate(animations, "scene", 0, Track.SCENE_MS, fade);
        for (Subject.Surface part : subject.surfaces) {
            seek(part.joint);
            inlay(part);
        }
        seek(0);
        return VectorScene.document(attrs.toString(), paths, animations);
    }

    private void seek(int index) {
        if (index == (stack.isEmpty() ? 0 : stack.get(stack.size() - 1))) return;
        List<Integer> chain = new ArrayList<>();
        for (int i = index; i != 0; i = subject.joints[i].parent) chain.add(i);
        Collections.reverse(chain);
        int shared = 0;
        while (shared < stack.size() && shared < chain.size() && stack.get(shared).equals(chain.get(shared))) shared++;
        while (stack.size() > shared) {
            int j = stack.remove(stack.size() - 1);
            if (subject.joints[j].axis != 0) paths.append("</group>");
            paths.append("</group>\n");
        }
        for (int i = shared; i < chain.size(); i++) {
            int j = chain.get(i);
            open(subject.joints[j]);
            stack.add(j);
        }
    }

    private void open(Subject.Joint joint) {
        String name = joint.name + "_" + serial++;
        String pivot = " android:pivotX=\"" + number(joint.px) + "\" android:pivotY=\"" + number(joint.py) + "\"";
        StringBuilder motion = new StringBuilder();
        paths.append("<group android:name=\"").append(name).append("\"").append(pivot);
        for (int i = 0; i < NAMES.length; i++) {
            Subject.Curve track = joint.tracks[i];
            double offset = i == TURN ? joint.axis : 0;
            if (track.fixed && track.at(0) + offset == (i >= SPAN ? 1 : 0)) continue;
            values(paths, motion, NAMES[i], t -> track.at(phase(t)) + offset, ERROR[i]);
        }
        paths.append(">\n");
        if (joint.axis != 0) paths.append("<group").append(pivot).append(" android:rotation=\"")
                .append(number(-joint.axis)).append("\">\n");
        VectorScene.animate(animations, name, 0, Track.SCENE_MS, motion);
    }

    private double alpha(int j, double t) {
        double a = 1;
        for (; j > 0; j = subject.joints[j].parent) {
            a *= subject.joints[j].tracks[OPACITY].at(t);
        }
        return Math.max(0, Math.min(a, 1));
    }

    private void inlay(Subject.Surface part) {
        boolean opaque = true;
        for (int j = part.joint; j > 0; j = subject.joints[j].parent) {
            Subject.Curve c = subject.joints[j].tracks[OPACITY];
            if (!c.fixed || c.at(0) != 1) opaque = false;
        }
        paths.append("<path android:pathData=\"").append(part.path).append("\"");
        if (!opaque) {
            String name = "pigment" + serial++;
            paths.append(" android:name=\"").append(name).append("\"");
            DoubleUnaryOperator opacity = t -> alpha(part.joint, phase(t));
            StringBuilder keys = new StringBuilder();
            if (part.fill != null) values(paths, keys, "fillAlpha", opacity, .006);
            if (part.stroke != null) values(paths, keys, "strokeAlpha", opacity, .006);
            VectorScene.animate(animations, name, 0, Track.SCENE_MS, keys);
        }
        StringBuilder gradients = new StringBuilder();
        if (part.fill != null) color(gradients, "fillColor", part.fill);
        if (part.stroke != null) {
            paths.append(" android:strokeLineJoin=\"round\" android:strokeLineCap=\"round\" android:strokeWidth=\"")
                    .append(part.width).append("\"");
            color(gradients, "strokeColor", part.stroke);
        }
        if (gradients.isEmpty()) paths.append("/>\n");
        else paths.append(">\n").append(gradients).append("</path>\n");
    }

    private static String hex(int rgb) {
        String digits = Integer.toHexString(rgb);
        return "#00000000".substring(0, 9 - digits.length()) + digits;
    }

    private void color(StringBuilder gradients, String name, Subject.Pigment pigment) {
        int[] stops = pigment.colors;
        if (stops.length == 1) {
            paths.append(" android:").append(name).append("=\"").append(hex(stops[0])).append("\"");
            return;
        }
        gradients.append("<aapt:attr name=\"android:").append(name).append("\"><gradient android:startX=\"")
                .append(pigment.x1).append("\" android:startY=\"").append(pigment.y1)
                .append("\" android:endX=\"").append(pigment.x2).append("\" android:endY=\"").append(pigment.y2)
                .append("\">\n");
        for (int i = 0; i < stops.length; i++) gradients.append("<item android:offset=\"")
                .append((float) i / (stops.length - 1)).append("\" android:color=\"").append(hex(stops[i])).append("\"/>\n");
        gradients.append("</gradient></aapt:attr>\n");
    }

    // Fit piecewise-linear segments to a high-rate reference. Unlike a fixed
    // frame list, long holds use only two keys. Launcher interpolation remains
    // continuous and the resource carries no decoded animation frames.
    private static void values(StringBuilder attributes, StringBuilder changes, String name,
                               DoubleUnaryOperator curve, double tolerance) {
        // Nine milliseconds per sample, with the two 4.5% handoffs exactly
        // on the grid. This also catches short blinks and ground contacts.
        int n = 400;
        double[] samples = new double[n + 1];
        boolean constant = true;
        for (int i = 0; i <= n; i++) {
            samples[i] = curve.applyAsDouble((double) i / n);
            if (!Double.isFinite(samples[i])) throw new IllegalArgumentException(name);
            if (Math.abs(samples[i] - samples[0]) > tolerance) constant = false;
        }
        attributes.append(" android:").append(name).append("=\"").append(number(samples[0])).append("\"");
        if (constant) return;
        boolean[] keys = new boolean[n + 1];
        keys[0] = keys[n] = true;
        refine(samples, keys, 0, n, tolerance);
        changes.append("<propertyValuesHolder android:propertyName=\"").append(name)
                .append("\" android:valueType=\"floatType\">\n");
        for (int i = 0; i <= n; i++) {
            if (!keys[i]) continue;
            changes.append("<keyframe android:fraction=\"").append(number((double) i/n))
                    .append("\" android:value=\"").append(number(samples[i])).append("\"/>\n");
        }
        changes.append("</propertyValuesHolder>\n");
    }

    private static String number(double n) {
        return VectorScene.number(n);
    }

    private static void refine(double[] v, boolean[] keys, int a, int b, double limit) {
        double max = limit;
        int selected = -1;
        for (int i = a + 1; i < b; i++) {
            double d = Math.abs(v[i] - v[a] - (v[b] - v[a]) * (i - a) / (b - a));
            if (d > max) {
                max = d;
                selected = i;
            }
        }
        if (selected < 0) return;
        keys[selected] = true;
        refine(v, keys, a, selected, limit);
        refine(v, keys, selected, b, limit);
    }
}
