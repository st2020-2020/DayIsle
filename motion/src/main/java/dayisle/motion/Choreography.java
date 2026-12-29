package dayisle.motion;

import java.util.ArrayList;
import java.util.List;
import java.util.function.DoubleUnaryOperator;

import static java.lang.Math.*;

/**
 * Small, deterministic motion studies. Positions are art-directed per painting in
 * AtlasScene. No bitmaps, clocks, randomness or Android dependencies live here.
 * A shape is built once per selected cover, never once per video frame.
 */
final class Choreography {
    private static final double TAU = PI * 2;
    private static final String DOT = "M-1,0C-1,-1.333 1,-1.333 1,0C1,1.333 -1,1.333 -1,0Z";
    private static final String STAR = "M0,-1.25Q.08,-.09 .85,0Q.08,.09 0,1.25Q-.08,.09 -.85,0Q-.08,-.09 0,-1.25Z";
    private static final String PETAL = "M0,5Q-5,1 -3,-4Q-1.6,-5.1 0,-3.8Q2.7,-6 3.3,-3Q4,1 0,5Z";
    private static final String LEAF = "M-5,2Q-2,-5 5,-2Q3,4 -5,2ZM-4,1.8L3,-1Q.5,-.5 -4,1.8Z";
    private static final String HEART = "M0,4C-7,-.2 -2.8,-5.5 0,-2.7C2.8,-5.5 7,-.2 0,4Z";
    private static final String SEED = "M0,6L-.23,-1Q-2.8,-2 -4,-1Q-3,-3 -.3,-1.6Q-2,-4 -3.3,-4Q-1,-4.6 0,-1.6Q0,-4 2,-4.6Q.8,-3.6 .3,-1.4Q2,-3.4 4,-2Q2.3,-2.5 .22,-1L.2,5Z";
    private static final String WING = "M-8,-3Q-3,-4.2 0,-.6Q2.8,-4.2 8,-3Q2.2,-2.3 0,1.7Q-2.6,-2.2 -8,-3Z";
    private static final String BUTTERFLY = "M0,0C-10,-11 -10,1 -4,.2Q-7,5.6 0,1Q7,5.6 4,.2C10,1 10,-11 0,0Z";
    private static final String RING = "M-1,0C-1,-1.34 1,-1.34 1,0C1,1.34 -1,1.34 -1,0ZM-.94,0C-.94,1.23 .94,1.23 .94,0C.94,-1.23 -.94,-1.23 -.94,0Z";
    private static final String SHINE = "M-.82,-.14Q-.62,-.94 .22,-.76Q-.38,-.6 -.82,-.14Z";
    private static final String CURL = "M0,1C-1,-12 11,-16 3,-29C-1,-36 0,-39 3,-44C-5,-33 14,-23 7,-14C2,-8 .6,-5 0,1Z";
    private static final String FOIL = "M-2.2,-4H2.2V4H-2.2Z";
    private static final String BIT = "M-1,-3H1V-1H3V1H1V3H-1V1H-3V-1H-1Z";
    private static final String TONE = "M0,-5Q5,-4 3,-.5Q3,-2 1,-2.5V3C1,6 -5,6 -4,3Q-3,1 0,2Z";
    private static final String COMET = "M0,-1.1Q-2,0 0,1.1L54,0Z";
    private static final String FLARE = "M0,2Q-8,-3 -2,-13Q1,-17 .3,-24Q5,-18 4,-10Q10,1 0,2Z";

    private final AtlasScene scene;
    private final List<Track> tracks = new ArrayList<>(12);
    private final int x, y, span, light, shade;
    private final double phase;

    Choreography(AtlasScene scene) {
        this.scene = scene;
        x = scene.x;
        y = scene.y;
        span = scene.span;
        light = scene.light;
        shade = scene.shade;
        phase = (x * .037 + y * .029 + span * .011) % TAU;
    }

    private static DoubleUnaryOperator at(double n) { return t -> n; }
    private static DoubleUnaryOperator across(double a, double b) { return t -> a + (b - a) * t; }
    private static DoubleUnaryOperator veil(double a) {
        return t -> a * Track.smooth(t * 5) * Track.smooth((1 - t) * 4.5);
    }
    private static double pulse(double t) { return sin(PI * t); }
    private static double safe(double p) { return max(234, min(333, p)); }
    private static double band(double p) { return max(10, min(213, p)); }
    private int color(int i) { return (i & 1) == 0 ? light : shade; }

    private void add(String shape, int rgb, int start, int duration, DoubleUnaryOperator sx, DoubleUnaryOperator sy,
                     DoubleUnaryOperator angle, DoubleUnaryOperator w, DoubleUnaryOperator h, DoubleUnaryOperator alpha) {
        tracks.add(new Track(shape, rgb, start, duration, sx, sy, angle, w, h, alpha));
    }

    List<Track> build() {
        switch (scene.effect) {
            case PETAL, LEAF, SNOW, SEED, CONFETTI -> fall();
            case GLINT, STARS, PIXEL, FIREFLY -> sparkles();
            case FLIGHT -> pearls();
            case SPARKS, DUST, HEART, NOTES -> lift();
            case DEW, BUBBLE -> bubbles();
            case RAIN -> rain();
            case BUTTERFLY, BIRDS -> flight();
            case RIPPLE, WATER, WAKE -> water();
            case STEAM -> steam();
            case AURORA -> aurora();
            case METEOR -> meteor();
            case ORBIT -> orbit();
            case SPRAY -> spray();
            case PAGES -> pages();
        }
        // Pin very small highlights to specific objects, independently of the
        // ambient motion. In particular, the flames must sit on their wicks.
        switch (scene) {
            case TRAM -> {
                lamp(268, 134, 6.1, 0xFFDF82);
                lamp(300, 56, 9.8, 0xFFAA4F);
            }
            case FJORD -> lamp(277, 109, 9.5, 0xFFB958);
            case TORII -> lamp(240, 132, 5.8, 0xFFC967);
            case AURORA -> lamp(279, 158, 7.2, 0xFFC04E);
            case SLEEPER -> lamp(253, 39, 7.6, 0xFFD587);
            case HOMEKEY -> lamp(279, 122, 12, 0xFFDF88);
            case SUSHI -> {
                lamp(234, 73, 8, 0xFFAF42);
                lamp(253, 78, 8, 0xFFBE55);
                lamp(272, 83, 8, 0xFFAF42);
            }
            case CANDLES -> {
                candle(230, 105, .2);
                candle(247, 70, 1.8);
                candle(267, 39, 3.5);
                candle(288, 79, 2.8);
                candle(303, 107, 4.9);
            }
            case ROCKET -> {
                add(FLARE, 0xFFAD28, 0, 3240, at(267), at(95), at(0), at(.76),
                        t -> -1.08 - .25 * sin(8 * PI * t), veil(.70));
                add(FLARE, 0xFFF9B4, 70, 3310, at(267), at(95), at(0), at(.4),
                        t -> -.64 - .23 * cos(10 * PI * t), veil(.96));
            }
            case JADE -> glint(260, 136, 1680, 1770, 4.6, 0xFFFFED);
            case FIREFLY -> lamp(218, 68, 6.1, 0xFFE876);
            case RINGS -> glint(288, 126, 1520, 1620, 5.5, 0xFFF9CA);
            case LILYBELL -> glint(248, 96, 1640, 1370, 4.6, 0xFFFFF3);
            case MUSHROOMS -> {
                lamp(251, 83, 9, 0xFFC161);
                lamp(244, 130, 6, 0xFFC161);
            }
            case BEAR -> lamp(226, 52, 8, 0xFFB946);
            case TENBEAT -> glint(239, 111, 450, 1500, 6.5, 0xFFF29B);
            case CAROUSEL -> {
                lamp(244, 24, 5, 0xFFF9D7);
                lamp(285, 44, 5, 0xFFF9D7);
                lamp(333, 54, 5, 0xFFF9D7);
            }
            default -> { }
        }
        return tracks;
    }

    private void lamp(int px, int py, double radius, int rgb) {
        DoubleUnaryOperator breath = t -> .5 + .5 * cos(4 * PI * t + px * .11);
        DoubleUnaryOperator size = t -> radius * (.69 + .31 * breath.applyAsDouble(t));
        add(DOT, rgb, 0, 3490, at(px), at(py), at(0), size, size,
                t -> pulse(t) * (.11 + .23 * breath.applyAsDouble(t)));
    }

    private void candle(int px, int py, double a) {
        add(FLARE, 0xFFF6A1, 0, 3490, at(px), at(py),
                t -> 8 * sin(8 * PI * t + a) + 3 * cos(14 * PI * t),
                t -> .49 + .11 * sin(t * 5 * TAU + a),
                t -> .78 + .19 * cos(t * 4 * TAU + a), veil(.91));
    }

    private void glint(double px, double py, int start, int length, double size, int rgb) {
        DoubleUnaryOperator scale = t -> size * pulse(t) * pulse(t);
        add(STAR, rgb, start, length, at(safe(px)), at(band(py)), across(-12, 15), scale, scale, veil(.96));
    }

    private void fall() {
        boolean snow = scene.effect == AtlasScene.Effect.SNOW;
        boolean seed = scene.effect == AtlasScene.Effect.SEED;
        boolean leaf = scene.effect == AtlasScene.Effect.LEAF;
        boolean confetti = scene.effect == AtlasScene.Effect.CONFETTI;
        String shape = snow ? DOT : seed ? SEED : leaf ? LEAF : confetti ? FOIL : PETAL;
        int count = snow ? 16 : confetti ? 12 : 8;
        for (int i = 0; i < count; i++) {
            double a = phase + i * 2.4;
            double size = (snow ? 1.65 : .97) * (.54 + .5 * (i % 4) / 3);
            double from = safe(x + span * .87 * cos(a));
            double top = band(y + (snow ? 30 : 17) * sin(a));
            double distance = (seed ? -1 : 1) * (snow ? 146 : seed ? 72 : 109) * (.83 + .1 * (i % 4));
            double wind = (seed ? -47 : leaf ? -34 : -19) + 13 * sin(a);
            DoubleUnaryOperator dx = t -> from + wind * t + (snow ? 5 : 10) * sin(a + 1.42 * TAU * t);
            DoubleUnaryOperator dy = t -> top + distance * t + (snow ? 2 : 6) * sin(a + 1.82 * TAU * t);
            add(shape, color(i), 51 * i, 2770 - 93 * (i % 4), dx, dy,
                    snow ? at(0) : t -> 23 + 43 * sin(a + t * TAU) + (confetti ? 410 : seed ? 25 : 154) * t,
                    snow || seed ? at(size) : t -> size * (.57 + .39 * cos(a + t * 1.9 * TAU)),
                    at(size), veil(snow ? .81 : .93));
        }
        if (!snow && !seed) glint(x + .34 * span, y + 31, 1030, 1580, 5.6, light);
    }

    // The crane itself uses the articulated flight rig. Keep reflections on
    // the four stationary pearls, out of the way of the moving feathers.
    private void pearls() {
        glint(328, 104, 400, 990, 3.25, light);
        glint(325, 131, 950, 970, 4.1, shade);
        glint(269, 149, 1970, 1100, 3.6, light);
        glint(332, 122, 2280, 1130, 3.2, light);
    }

    private void sparkles() {
        boolean fire = scene.effect == AtlasScene.Effect.FIREFLY;
        boolean bits = scene.effect == AtlasScene.Effect.PIXEL;
        boolean gleam = scene.effect == AtlasScene.Effect.GLINT;
        int n = fire ? 6 : gleam ? 7 : 10;
        for (int i = 0; i < n; i++) {
            double a = phase + i * 2.4;
            double px = i == 0 ? x : safe(x + span * cos(a));
            double py = i == 0 ? y : band(y + span * (.56 + .14 * (i % 4)) * sin(a));
            double size = i == 0 ? 6.4 : 2.1 + i % 3;
            if (fire) {
                DoubleUnaryOperator dx = t -> px + 13 * sin(a + t * 5) - 10 * t;
                DoubleUnaryOperator dy = t -> py + 8 * cos(2 * a + t * 6) - 23 * t;
                DoubleUnaryOperator blink = t -> pulse(t) * (.61 + .38 * sin(a + 12 * t));
                add(DOT, color(i), i * 123, 2950, dx, dy, at(0), at(4.7), at(4.7), t -> .22 * blink.applyAsDouble(t));
                add(DOT, light, i * 123, 2950, dx, dy, at(0), at(1.7), at(1.7), blink);
            } else if (bits) {
                double s = .68 + .24 * (i % 3);
                add(BIT, color(i), i * 156, 1910, at(px), across(py + 12, py - 18), at(0), at(s), at(s), veil(.92));
            } else {
                glint(px, py, i * (gleam ? 309 : 206), 1540 + 86 * (i % 3), size, color(i));
            }
        }
    }

    private void lift() {
        boolean music = scene.effect == AtlasScene.Effect.NOTES;
        boolean heart = scene.effect == AtlasScene.Effect.HEART;
        boolean dust = scene.effect == AtlasScene.Effect.DUST;
        int n = music ? 5 : heart ? 7 : scene == AtlasScene.CANDLES ? 9 : 12;
        for (int i = 0; i < n; i++) {
            double a = phase + i * 2.4;
            double left = safe(x + span * cos(a));
            double top = band(y + (dust ? 5 : 12) * sin(a));
            double length = dust ? 25 + 9 * (i % 3) : 59 + 11 * (i % 4);
            double size = (music ? 1.3 : heart ? .94 : dust ? 1.77 : 1.48) * (.69 + .14 * (i % 4));
            double wind = dust ? -50 : 12 * cos(a);
            DoubleUnaryOperator scale = t -> size * (.5 + .6 * pulse(t));
            add(music ? TONE : heart ? HEART : DOT, color(i), (music ? 300 : heart ? 211 : 108) * i, 2220,
                    t -> left + wind * t + 7 * sin(a + t * 6),
                    t -> top - length * t + (dust ? 22 * t * t : 4 * cos(a + t * 5)),
                    music || heart ? t -> 19 * sin(a + t * 7) : at(0), scale, scale, veil(dust ? .62 : .9));
        }
        if (!dust) glint(x + 9, y - 28, 790, 2180, 5, light);
    }

    private void bubbles() {
        boolean dew = scene.effect == AtlasScene.Effect.DEW;
        int n = dew ? 4 : 6;
        for (int i = 0; i < n; i++) {
            double a = phase + i * 2.4;
            double from = safe(x + span * cos(a));
            double top = band(y + (dew ? 4 : 20) * sin(a));
            double size = dew ? 1.6 + .65 * (i % 3) : 2.6 + 1.52 * (i % 4);
            double distance = dew ? 68 : -86;
            int delay = i * (dew ? 590 : 195);
            int duration = dew ? 1550 : 2530;
            DoubleUnaryOperator dx = dew ? at(from) : t -> from + 5 * sin(a + t * 8) + 5 * t;
            DoubleUnaryOperator dy = t -> top + distance * (dew ? t * t : t);
            DoubleUnaryOperator w = t -> size * (.68 + .36 * t);
            DoubleUnaryOperator h = t -> size * (.72 + (dew ? .85 : .32) * t);
            add(dew ? DOT : RING, color(i), delay, duration, dx, dy, at(0), w, h, veil(dew ? .68 : .83));
            add(SHINE, light, delay, duration, dx, dy, at(0), w, h, veil(.98));
        }
        if (dew) glint(x, y, 160, 1870, 5.3, light);
    }

    private void rain() {
        for (int i = 0; i < 12; i++) {
            double from = 235 + (i * 43 + x) % 106;
            double top = 7 + (i * 27 + y) % 81;
            double size = 4.5 + 1.2 * (i % 4);
            add(DOT, color(i), i * 208, 820 + i % 4 * 70,
                    across(from, from - 17), across(top, top + 127), at(7.6), at(.59), at(size), veil(.60));
        }
        ripple(x, y, 551, 2020, span, light);
        ripple(x + 17, band(y + 11), 1740, 1640, span * .72, shade);
    }

    private void flight() {
        boolean butterfly = scene.effect == AtlasScene.Effect.BUTTERFLY;
        int n = butterfly ? 2 : 3;
        for (int i = 0; i < n; i++) {
            // Stagger the wing beats as well as the launches, so that the
            // silhouettes never all turn edge-on in the same frame.
            double a = phase + i * (butterfly ? 2.4 : 3.5);
            double left = safe(x - span * .54 + i * 17);
            double top = band(y - i * 14);
            double size = butterfly ? 1 - .21 * i : 1.08 - .2 * i;
            double drift = butterfly && i == 1 ? -38 : span;
            double rise = butterfly ? 72 - 22 * i : 20;
            add(butterfly ? BUTTERFLY : WING, color(i), i * 282, 2900,
                    t -> left + drift * t + (butterfly ? 8 : 1.5) * sin(a + 7 * t),
                    t -> top - rise * t + (butterfly ? 10 : 4) * cos(a + 10 * t),
                    t -> -12 + (butterfly ? 27 : 7) * cos(a + 9 * t),
                    butterfly ? t -> size * (.64 + .35 * cos(a + 5 * TAU * t)) : at(size),
                    butterfly ? at(size) : t -> size * (.49 + .78 * cos(a + 3.5 * TAU * t)),
                    veil(.94));
        }
        if (butterfly) {
            glint(x - 9, y - 12, 810, 1860, 4, shade);
            glint(x + 11, y - 47, 1500, 1680, 3, light);
        }
    }

    private void ripple(double cx, double cy, int start, int length, double radius, int rgb) {
        // Wide ellipse silhouettes must stay below the title even near the
        // left edge of the animated area. Ease out as the water settles.
        double full = min(radius, cx - (cy < 160 ? 198 : 145));
        DoubleUnaryOperator w = t -> full * (.06 + .94 * (1 - pow(1 - t, 2.1)));
        add(RING, rgb, start, length, at(cx), at(cy), at(-2), w, t -> w.applyAsDouble(t) * .22,
                t -> Track.smooth(8 * t) * (1 - t) * .89);
    }

    private void water() {
        boolean wake = scene.effect == AtlasScene.Effect.WAKE;
        boolean waves = scene.effect == AtlasScene.Effect.WATER;
        if (!waves) {
            ripple(x, y, 0, 2630, span, light);
            ripple(x + 1, y, 930, 2560, .85 * span, shade);
        }
        if (wake) {
            for (int i = 0; i < 9; i++) {
                double a = phase + i * 2.4;
                double start = max(212, x + 5 * sin(a));
                double distance = min(span, 47) * cos(a);
                double height = 14 + (i % 4) * 7;
                double size = 1 + .35 * (i % 3);
                add(DOT, color(i), 237 * i, 1410,
                        across(start, max(208, start + distance)), t -> y - 4 * height * t * (1 - t) + 4 * t,
                        t -> 50 * (t - .5), at(size), at(1.67 * size), veil(.95));
            }
        } else {
            for (int i = 0; i < 7; i++) {
                double a = phase + i * 2.4;
                double left = safe(x + span * cos(a));
                double width = 3 + (i % 4) * 1.5;
                add(DOT, color(i), 318 * i, 1390,
                        across(left - 2, left + 4), at(band(y + 14 * sin(a))), at(-1),
                        t -> width * pulse(t), at(.83), veil(.88));
            }
            glint(x - 8, y + 7, 460, 1660, 4.7, light);
            glint(x + 28, y - 10, 1510, 1770, 3.8, shade);
        }
    }

    private void steam() {
        for (int i = 0; i < 6; i++) {
            double a = phase + 2 * i;
            double from = safe(x + .65 * span * cos(a));
            double size = .74 + .18 * (i % 3);
            add(CURL, color(i), i * 297, 2100,
                    t -> from + 6 * sin(a + t * 4), across(y, y - 37),
                    t -> 12 * sin(a + t * 5), t -> size * cos(a + 3 * t),
                    t -> size * (.45 + .7 * t), t -> .63 * pulse(t) * pulse(t));
        }
        glint(x + .7 * span, y + 6, 260, 1730, 3.7, light);
    }

    private void aurora() {
        for (int i = 0; i < 11; i++) {
            double a = phase + i * .53;
            double from = safe(x + span * (i - 5) / 5.0);
            double top = band(y + 18 * cos(a));
            double length = 1.45 + .7 * sin(i * .68);
            add(FLARE, color(i), i * 42, 3150,
                    t -> from + 7 * sin(a + t * 4), t -> top + 8 * cos(a + t * 4.7),
                    t -> 18 + 10 * sin(a + 5 * t), at(1.81), t -> length * (1.3 + .4 * cos(a + t * 4.8)),
                    t -> pulse(t) * (.22 + .13 * cos(a + t * 6)));
        }
        glint(x - 6, y - 43, 110, 1430, 3.9, shade);
        glint(x + 21, y - 30, 1740, 1550, 3.4, light);
    }

    private void meteor() {
        glint(x + span * .42, y, 120, 1220, 5, light);
        glint(x - span * .6, y + 27, 1250, 1510, 3.8, shade);
        glint(x + 8, y - 7, 2120, 1440, 3, light);
        for (int i = 0; i < 2; i++) {
            double left = safe(x + span * .69 - i * 17);
            double top = band(y + i * 26 - 11);
            double end = max(231, left - span * 1.38);
            int start = 380 + i * 1460;
            int duration = 1360 - i * 117;
            DoubleUnaryOperator dx = across(left, end);
            DoubleUnaryOperator dy = across(top, top + (left - end) * .55);
            add(COMET, color(i), start, duration, dx, dy, at(-29), t -> .7 * pulse(t), at(.83), veil(.84));
            DoubleUnaryOperator r = t -> 3.6 * pulse(t);
            add(STAR, light, start, duration, dx, dy, at(15), r, r, veil(.98));
        }
    }

    private void orbit() {
        for (int i = 0; i < 3; i++) {
            double start = phase + i * 2.25;
            double rx = min(span, x - 230) * (1 - i * .15);
            double ry = rx * (.38 + i * .12);
            int delay = i * 166;
            DoubleUnaryOperator dx = t -> x + rx * cos(start + t * TAU);
            DoubleUnaryOperator dy = t -> y + ry * sin(start + t * TAU) - .33 * rx * cos(start + t * TAU);
            DoubleUnaryOperator r = t -> 1.86 + .78 * sin(start + t * TAU);
            add(DOT, color(i), delay, 3190, dx, dy, at(0), r, r, veil(.97));
            add(DOT, color(i), delay, 3190, dx, dy, at(0),
                    t -> 2.35 * r.applyAsDouble(t), t -> 2.35 * r.applyAsDouble(t), veil(.21));
        }
        glint(x + .51 * span, y - .44 * span, 920, 1770, 6.2, light);
    }

    private void spray() {
        // The little paper elephant sends an arc of droplets to the flowers.
        for (int i = 0; i < 10; i++) {
            double reach = span * (.62 + .12 * (i % 4));
            double height = 28 + 5 * (i % 3);
            double size = 1.27 + .29 * (i % 4);
            add(DOT, color(i), i * 202, 1370, across(x, x + reach),
                    t -> y - height * 4 * t * (1 - t) - 18 * t,
                    across(17, 144), at(size * .74), at(1.41 * size), veil(.94));
        }
        glint(x + 14, y - 20, 980, 1310, 4, 0xFFFECC);
    }

    private void pages() {
        String page = "M0,0Q-3,-2 -6,-1L-5,-5Q-1,-5 0,-3Q1,-5 5,-5L6,-1Q3,-2 0,0Z";
        for (int i = 0; i < 3; i++) {
            double a = i * 1.72;
            double start = x + i * 11;
            double size = .64 + .12 * i;
            add(page, color(i), 138 + i * 362, 2610,
                    t -> start - span * t + 4 * sin(t * TAU + a),
                    t -> y - 37 * t + 8 * sin(t * TAU * 1.35 + a),
                    t -> 14 + 18 * cos(a + t * 7), at(size),
                    t -> size * (.41 + .66 * cos(a + t * 3.5 * TAU)), veil(.97));
        }
        glint(x - 24, y - 7, 240, 1640, 4, light);
        glint(x + 14, y - 21, 1610, 1560, 4, shade);
    }
}
