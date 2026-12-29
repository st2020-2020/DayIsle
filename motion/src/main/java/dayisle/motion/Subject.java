package dayisle.motion;

import java.util.ArrayList;
import java.util.List;

/**
 * Immutable, per-illustration joints and enamel/texture paths. This is the
 * shared data reader for the Android Canvas and the widget resource compiler.
 * Coordinates are absolute in a 360 × 240 rest pose. Each joint rotates about
 * its own pivot inside its parent's frame. The root is fixed.
 */
public final class Subject {
    public static final double DISSOLVE = .045;
    public static final int X = 0, Y = 1, TURN = 2, SPAN = 3, CHORD = 4, OPACITY = 5;
    public final String id;
    public final Joint[] joints;
    public final Surface[] surfaces;

    private Subject(String id, List<Joint> joints, List<Surface> surfaces) {
        this.id = id;
        this.joints = joints.toArray(new Joint[0]);
        this.surfaces = surfaces.toArray(new Surface[0]);
    }

    public static double phase(double t) {
        return Math.min(1, Math.max(0, (t - DISSOLVE) / (1 - 2 * DISSOLVE)));
    }

    public static double opacity(double t) {
        return Math.min(1, Math.max(0, Math.min(t, 1 - t) / DISSOLVE));
    }

    public static final class Joint {
        public final String name;
        public final int parent;
        public final float px, py, axis;
        public final Curve[] tracks = new Curve[6];

        private Joint(String[] f) {
            name = f[1];
            parent = Integer.parseInt(f[2]);
            px = Float.parseFloat(f[3]);
            py = Float.parseFloat(f[4]);
            axis = Float.parseFloat(f[5]);
            for (int i = 0; i < tracks.length; i++) {
                tracks[i] = f[i + 6].isEmpty() ? (i < SPAN ? Curve.ZERO : Curve.ONE) : new Curve(f[i + 6]);
            }
        }

        public float value(int property, double t) {
            return (float) tracks[property].at(t);
        }
    }

    /** Cubic Hermite interpolation with harmonic tangents. Pauses at reversals
     * avoid overshoot (especially on eyelids, fingertips and opacity). */
    public static final class Curve {
        private static final Curve ZERO = new Curve("0"), ONE = new Curve("1");
        private final double[] time, value, slope;
        public final boolean fixed;
        private Curve(String code) {
            fixed = code.indexOf(':') < 0;
            if (fixed) {
                value = new double[] { Double.parseDouble(code) };
                time = slope = null;
                return;
            }
            String[] keys = code.split(" ");
            int n = keys.length;
            time = new double[n];
            value = new double[n];
            slope = new double[n];
            for (int i = 0; i < n; i++) {
                int cut = keys[i].indexOf(':');
                time[i] = Double.parseDouble(keys[i].substring(0, cut));
                value[i] = Double.parseDouble(keys[i].substring(cut + 1));
                if (i > 0 && time[i] <= time[i - 1]) throw new IllegalArgumentException(code);
                if (i > 1) {
                    double a = (value[i-1] - value[i-2]) / (time[i-1] - time[i-2]);
                    double b = (value[i] - value[i-1]) / (time[i] - time[i-1]);
                    if (a * b > 0) slope[i-1] = 2 * a * b / (a + b);
                }
            }
        }

        public double at(double t) {
            if (fixed || t <= time[0]) return value[0];
            int lo = 0, hi = time.length - 1;
            if (t >= time[hi]) return value[hi];
            while (hi - lo > 1) {
                int mid = (lo + hi) >>> 1;
                if (t >= time[mid]) lo = mid;
                else hi = mid;
            }
            double dt = time[hi] - time[lo];
            double w = (t - time[lo]) / dt, v = 1 - w;
            return value[lo] * v * v * (1 + 2 * w) + value[hi] * w * w * (1 + 2 * v)
                    + dt * w * v * (v * slope[lo] - w * slope[hi]);
        }
    }

    public static final class Pigment {
        public final int[] colors;
        public final float x1, y1, x2, y2;
        private Pigment(String source) {
            String[] parts = source.split(",");
            boolean gradient = parts.length > 1;
            x1 = gradient ? Float.parseFloat(parts[0]) : 0;
            y1 = gradient ? Float.parseFloat(parts[1]) : 0;
            x2 = gradient ? Float.parseFloat(parts[2]) : 0;
            y2 = gradient ? Float.parseFloat(parts[3]) : 0;
            int skip = gradient ? 4 : 0;
            colors = new int[parts.length - skip];
            for (int i = 0; i < colors.length; i++) {
                String hex = parts[i + skip].substring(1);
                colors[i] = (int) Long.parseLong(hex, 16) | (hex.length() == 6 ? 0xff000000 : 0);
            }
        }
    }

    public static final class Surface {
        public final int joint;
        public final String path;
        public final Pigment fill, stroke;
        public final float width, dx, dy;
        public final boolean texture, vectorOnly;

        private Surface(String[] f) {
            joint = Integer.parseInt(f[1]);
            fill = f[2].isEmpty() ? null : new Pigment(f[2]);
            stroke = f[3].isEmpty() ? null : new Pigment(f[3]);
            width = Float.parseFloat(f[4]);
            dx = Float.parseFloat(f[5]);
            dy = Float.parseFloat(f[6]);
            path = f[7];
            vectorOnly = f[0].equals("D");
            texture = f[0].equals("S") || (f[0].equals("B") && (dx != 0 || dy != 0));
        }
    }

    /** The app reads only one raw resource. The build also checks every
     * parent, path and color before generating its launcher illustration. */
    public static Subject parse(String script) {
        String[] lines = script.trim().split("\n");
        String id = lines[0].substring(1, lines[0].indexOf('|'));
        List<Joint> joints = new ArrayList<>();
        joints.add(new Joint("J|root|-1|0|0|0||||||".split("\\|", -1)));
        List<Surface> surfaces = new ArrayList<>();
        for (int i = 1; i < lines.length; i++) {
            String[] fields = lines[i].trim().split("\\|", -1);
            if (fields[0].equals("J")) {
                if (fields.length != 12) throw new IllegalArgumentException(id + " joint " + i);
                Joint joint = new Joint(fields);
                if (joint.parent < 0 || joint.parent >= joints.size()) throw new IllegalArgumentException(joint.name);
                joints.add(joint);
            } else {
                if (fields.length != 8) throw new IllegalArgumentException(id + " path " + i);
                Surface part = new Surface(fields);
                if (part.joint < 0 || part.joint >= joints.size()) throw new IllegalArgumentException(id + " joint index");
                surfaces.add(part);
            }
        }
        if (surfaces.isEmpty() || joints.size() == 1) throw new IllegalArgumentException("Empty " + id);
        return new Subject(id, joints, surfaces);
    }
}
