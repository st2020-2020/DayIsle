package dayisle.motion;

import static dayisle.motion.CraneArt.*;
import static java.lang.Math.*;

/**
 * Orthographic projection of a small articulated cloisonné crane. The upper
 * wing carries the wrist. The three sets of outer feathers turn about their
 * own span axes, and the long feathers reverse last. All angles are degrees.
 * A performer owns one pose buffer and reuses it for every frame.
 */
public final class CraneFlight {
    public static final int SAMPLES = 96;
    public static final double FADE = 0.042;
    public static final class Pose {
        public double x, y, angle, span, chord;
    }

    public final Pose[] parts = new Pose[PARTS.length];

    public CraneFlight() {
        for (int i = 0; i < parts.length; i++) parts[i] = new Pose();
        move(0);
    }

    public static double opacity(double t) {
        return min(1, max(0, min(t, 1 - t) / FADE));
    }

    // A soft gathering stroke, a quicker downstroke, a smaller repeat
    // and finally a long glide. The ends are held for the hand-off to paper.
    private static double sweep(double t, double a, double b) {
        double u = min(1, max(0, (t - a) / (b - a)));
        return .5 - .5 * cos(PI * u);
    }

    private static double beat(double t) {
        return sweep(t, .046, .160) - 2 * sweep(t, .160, .288)
                + 1.84 * sweep(t, .288, .470) - 1.58 * sweep(t, .470, .584)
                + 1.05 * sweep(t, .584, .764) - .31 * sweep(t, .764, .897);
    }

    private static double lift(double t) {
        return -.07 * sweep(t, .05, .123) + .79 * sweep(t, .123, .326)
                - .27 * sweep(t, .326, .464) + .55 * sweep(t, .464, .627)
                - sweep(t, .627, .950);
    }

    private static double cosine(double degrees) {
        return cos(degrees * PI / 180);
    }

    // The projected length is the physical span times the cosine of its
    // angle out of the image plane. The orthogonal chord rolls on recovery.
    private void pose(int index, double x, double y, double angle, double pitch, double roll) {
        Pose p = parts[index];
        p.x = x;
        p.y = y;
        p.angle = angle;
        p.span = cosine(pitch);
        p.chord = cosine(roll);
    }

    // Transform a joint in its parent's coordinate system first, then
    // orient the child's axis in camera space. No accumulated frame deltas.
    private void joint(int index, int parent, double angle, double pitch, double roll) {
        Pose p = parts[parent];
        Part a = PARTS[parent];
        Part b = PARTS[index];
        double dx = b.x - a.x;
        double dy = b.y - a.y;
        double c = cosine(a.axis);
        double s = cosine(90 - a.axis);
        double x = (c * dx + s * dy) * p.span;
        double y = (c * dy - s * dx) * p.chord;
        double cr = cosine(a.axis + p.angle);
        double sr = cosine(90 - a.axis - p.angle);
        pose(index, p.x + cr * x - sr * y, p.y + sr * x + cr * y, angle, pitch, roll);
    }

    public void move(double t) {
        double b = beat(t);
        double a = beat(t - .013);
        double m = beat(t - .022);
        double tip = beat(t - .031);
        double h = lift(t);
        double drift = sweep(t, .055, .490) - sweep(t, .547, .947);
        double bank = 2.2 * b - 1.8 * h;

        pose(SKY, 0, 0, 0, 0, 0);
        pose(BODY, PARTS[BODY].x - 32 * drift - 7 * h,
                PARTS[BODY].y - 63 * h, bank, 0, 0);
        // Head stabilisation, then a small independent lift of the bill.
        joint(NECK, BODY, -4 * lift(t + .017) - 1.8 * a, 0, 0);
        joint(LEGS, BODY, 7.4 * h + 3.2 * m, 9 * h, 0);
        joint(TAIL, BODY, -5.1 * m + 4.6 * h, 0, 17 * m);

        // Far wing. On recovery it folds towards the back to clear the
        // upper edge. On the downbeat it sweeps away into depth.
        double farDown = max(0, -b);
        joint(FAR_ARM, BODY, bank - 31 * b + 17 * b * b,
                18 * b * b + (28 - 18 * farDown * farDown) * h, 16 * b);
        double farPush = max(0, -tip);
        joint(FAR_LEAD, FAR_ARM, bank - 44 * tip + 29 * tip * tip,
                24 * tip * tip + 6 * farPush * farPush + (25 - 17 * farPush * farPush) * h, 21 * tip);
        joint(FAR_MID, FAR_ARM, bank - 38 * m + 24 * m * m,
                25 * m * m + 4 * farDown * farDown + (21 - 14 * farDown * farDown) * h, 16 * m);
        joint(FAR_TRAIL, FAR_ARM, bank - 33 * a + 20 * a * a,
                21 * a * a + 9 * h, 14 * a);

        // Near wing. The elbow leads, then the wrist, then each fan of
        // primaries. Delayed wrist extension keeps the silhouette open.
        joint(NEAR_ARM, BODY, bank + 26 * b, 13 * b, 22 * b);
        double reach = 30 * sweep(t, .058, .355) - 30 * sweep(t, .66, .934) + 7 * h;
        joint(NEAR_LEAD, NEAR_ARM, bank + 40 * tip + 7 * tip * tip,
                reach + 7 * tip * tip, 24 * tip);
        joint(NEAR_MID, NEAR_ARM, bank + 35 * m + 5 * m * m,
                reach + 5 * m * m, 17 * m);
        joint(NEAR_TRAIL, NEAR_ARM, bank + 29.5 * a + 1.5 * a * a,
                13 * drift + 9 * a * a, 13 * a);
    }
}
