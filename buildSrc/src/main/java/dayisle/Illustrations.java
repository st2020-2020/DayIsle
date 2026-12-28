package dayisle;

import java.util.List;
import java.util.function.DoubleUnaryOperator;
import static dayisle.VectorScene.*;
import static java.lang.Math.*;

/** Art direction for the launcher's one-shot, transparent illustration layers. */
final class Illustrations {
    static final List<String> COVERS = List.of(
            "sea", "spring", "field", "dusk", "winter",
            "alpine", "tulips", "street", "coast", "cosmos",
            "ink", "lantern", "koi", "osmanthus", "lotus",
            "cake", "whale", "mail", "wool", "orbit",
            "pixel", "canyon", "vinyl", "citrus", "sport");

    private static final String PETAL =
            "M0,5.5C-3.6,2.8 -5,-5.5 -1.4,-4.8Q-.5,-4.5 0,-3.1Q.6,-4.4 1.6,-4.6C5,-4.6 3,2.6 0,5.5Z";
    private static final String STAR =
            "M0,-1.2Q.12,-.12 .94,0Q.12,.12 0,1.2Q-.12,.12 -.94,0Q-.12,-.12 0,-1.2Z";
    private static final String OVAL =
            "M-1,0C-1,-1.333 1,-1.333 1,0C1,1.333 -1,1.333 -1,0Z";
    private static final double TAU = PI * 2;

    static VectorScene paint(String name) {
        VectorScene s = new VectorScene();
        switch (name) {
            case "spring" -> spring(s);
            case "sea" -> {
                birds(s, "27516B", 203, 64, false);
                lake(s, 168, "FFF8EA");
                glint(s, 600, 1210, 281, 78, 7, "FFF7CD");
            }
            case "field" -> {
                butterfly(s, 0, 3270, 206, 168, 301, 95, "FFBE28");
                butterfly(s, 520, 2860, 303, 178, 221, 83, "FFFFE6");
                pollen(s, "FFF9C9", 157);
            }
            case "dusk" -> {
                birds(s, "763D38", 193, 97, false);
                lake(s, 161, "FFF7C9");
                glint(s, 210, 1190, 202, 155, 5.8, "FFFCDB");
            }
            case "winter" -> snow(s);
            case "alpine" -> {
                stars(s, "FFF7EE", 0);
                glint(s, 840, 1740, 301, 84, 7.6, "FFF2CE");
                lake(s, 190, "FFDEC2");
            }
            case "tulips" -> {
                pollen(s, "FFF7D4", 92);
                petal(s, 0, 2870, "F78469", 291, 57, -45, 142, .87, 1.2);
                petal(s, 590, 2780, "FDAB68", 264, 77, -57, 105, .68, 4.5);
                glint(s, 750, 1460, 273, 160, 6, "FFFCDF");
            }
            case "street" -> rain(s);
            case "coast" -> {
                wake(s);
                lake(s, 142, "CEFFFF");
            }
            case "cosmos" -> {
                stars(s, "D7EAFF", 10);
                meteor(s, 500, 1330, 306, 18, 112, "D8E9FF");
            }
            case "ink" -> {
                birds(s, "432E24", 196, 76, true);
                ripple(s, 0, 2700, 242, 193, 33, "6D604B");
                ripple(s, 860, 2440, 222, 199, 25, "856D55");
            }
            case "lantern" -> {
                sparks(s, 155, "FFD26B");
                glint(s, 820, 1550, 296, 76, 6.5, "FFFFB8");
                glint(s, 1930, 1320, 248, 85, 4.5, "FFE38E");
            }
            case "koi" -> koi(s);
            case "osmanthus" -> osmanthus(s);
            case "lotus" -> {
                butterfly(s, 40, 3300, 295, 102, 204, 58, "F37D81");
                ripple(s, 80, 2750, 249, 189, 26, "5BA893");
                ripple(s, 1010, 2340, 227, 194, 30, "88BD6B");
                pollen(s, "FFFFEC", 147);
            }
            case "cake" -> cake(s);
            case "whale" -> {
                stars(s, "FFF2BE", 4);
                meteor(s, 350, 1410, 279, 7, 86, "E0F6FF");
                splash(s);
            }
            case "mail" -> hearts(s);
            case "wool" -> nap(s);
            case "orbit" -> orbit(s);
            case "pixel" -> pixels(s);
            case "canyon" -> {
                birds(s, "733825", 201, 65, false);
                dust(s);
            }
            case "vinyl" -> record(s);
            case "citrus" -> {
                birds(s, "24576D", 189, 112, false);
                glint(s, 870, 1640, 288, 97, 5.8, "FFFDE6");
                lake(s, 194, "FFFFEF");
            }
            case "sport" -> tennis(s);
            default -> throw new IllegalArgumentException(name);
        }
        return s;
    }

    private static double ease(double value) {
        double x = min(1, max(0, value));
        return x*x*(3 - 2*x);
    }

    private static DoubleUnaryOperator veil(double strength) {
        return t -> strength * ease(t * 6) * ease((1 - t) * 4.8);
    }

    // Each petal follows a different gust. Its visible width narrows as it
    // turns edge-on and its descent slows briefly at the apex of each turn.
    private static void petal(VectorScene s, int delay, int length, String color,
                              double x, double y, double wind, double drop, double size, double phase) {
        String light = color.startsWith("FFF") ? "FFD2C9" : "FFD9DC";
        s.place(PETAL, color, light, delay, length,
                t -> x + wind*t + 10*sin(phase + t*TAU*1.3) + 3*sin(2*phase + t*TAU*2.4),
                t -> y + drop*t - 4.4*sin(phase + t*TAU*1.9),
                t -> 35 + 56*cos(phase + t*TAU*1.3) + 120*t,
                t -> size*(.78 + .36*cos(phase + t*TAU*2.5)),
                t -> size*(.95 + .06*sin(phase + t*TAU*1.7)), veil(.95));
    }

    private static void spring(VectorScene s) {
        // Three planes, from flecks caught in the branches to near-camera petals.
        petal(s, 100, 2740, "FFF7EE", 259,  4, -32, 116, .58, 1.1);
        petal(s, 280, 2520, "F381A1", 296, 45, -44,  99, .62, 2.7);
        petal(s, 400, 2640, "FFE8E8", 241, 14, -32,  90, .72, 5.6);
        petal(s, 120, 2600, "ED7399", 247, 52, -53, 115, .96, 1.9);
        petal(s, 540, 2720, "F787A9", 310, 59, -45, 127, .81, 1.0);
        petal(s, 650, 2770, "FFF7E4", 260, 35, -51, 127, 1.0, 4.0);
        petal(s, 340, 2650, "FC95AC", 232, 84, -56, 132, 1.12, 2.4);
        petal(s,  40, 2970, "F5668D", 278, 62, -66, 155, 1.32, 3.9);
        petal(s, 700, 2700, "F5729A", 268, 12, -65, 125, 1.34, .15);
        petal(s,  50, 2200, "FFF3E5", 218, 88, -49, 121, .92, 4.6);
        petal(s, 0, 2670, "FFC6D7", 301, 24, -82, 134, .80, 5.4);
        petal(s, 250, 3110, "EB6D89", 279, 52, -67, 172, 1.06, 1.5);
        ripple(s, 2170, 1270, 179, 169, 16, "FFFFE0");
        glint(s,  80, 940, 178, 172, 3.6, "FFF8E9");
        glint(s, 880, 910, 154, 184, 3.1, "FFFFF1");
        glint(s, 1920, 1230, 202, 161, 3.8, "FFF6DF");
    }

    private static void glint(VectorScene s, int at, int length, double x, double y, double size, String color) {
        DoubleUnaryOperator pulse = t -> size * sin(PI*t);
        s.place(STAR, color, at, length, fixed(x), fixed(y), line(-8, 10),
                pulse, pulse, t -> .94*sin(PI*t));
    }


    private static void birds(VectorScene s, String color, double x, double y, boolean returning) {
        String wing = "M-8,-3.7Q-1.7,-4.4 0,-.65Q2.8,-4.4 8,-3.6Q2.6,-2.6 0,1.7Q-1.7,-1.9 -8,-3.7Z";
        int[] height = {0, -10, 4};
        for (int i = 0; i < 3; i++) {
            int k = i;
            double size = i == 0 ? 1.21 : i == 1 ? .86 : .74;
            s.place(wing, color, 38 + i*160, 3000,
                    t -> x + (returning ? 1-t : t)*88 + 22 - 16*k,
                    t -> y + height[k] - 22*t + 4.9*cos(PI*1.4*t + .6*k),
                    t -> 7*sin(PI*2*t + k) + (returning ? 9 : -9),
                    fixed(size), t -> size*(.62 + .72*cos(TAU*3*t + k)), veil(.93));
        }
    }

    private static void lake(VectorScene s, double y, String color) {
        int[][] light = {{168, 11}, {221, 6}, {285, 15}, {193, 21}, {245, 13}, {201, 5}, {151, 19}};
        for (int i = 0; i < light.length; i++) {
            double x = light[i][0], surface = y+light[i][1];
            double width = (i%3)+3;
            s.place(OVAL, color, i*352, 1220, line(x, x+4), fixed(surface), fixed(-2),
                    t -> width*sin(PI*t), fixed(.84), t -> .97*sin(PI*t));
        }
        glint(s, 310, 1210, 171, y+11, 5.3, color);
        glint(s, 1380, 1280, 242, y+13, 4.4, color);
    }

    private static void butterfly(VectorScene s, int at, int length, double x, double y,
                                  double endX, double endY, String color) {
        String left = "M0,0C-2,-7 -10,-9 -7,-2.8Q-6,.6 -3.1,.5C-8,2 -6,7 -.8,3Z";
        String right = "M0,0C2,-7 10,-9 7,-2.8Q6,.6 3.1,.5C8,2 6,7 .8,3Z";
        DoubleUnaryOperator cx = t -> x+(endX-x)*t + 9*sin(PI*2.6*t);
        DoubleUnaryOperator cy = t -> y+(endY-y)*t - 15*sin(PI*2.7*t);
        DoubleUnaryOperator turn = t -> (endX>x ? 26 : -26) + 24*cos(TAU*1.4*t);
        DoubleUnaryOperator flap = t -> .62 + .38*cos(TAU*6*t);
        s.place(left, color, "FFEDB8", at, length, cx, cy, turn, flap, fixed(.86), veil(.99));
        s.place(right, color, "FFFCED", at, length, cx, cy, turn, flap, fixed(.86), veil(.99));
        s.place(OVAL, "71372A", at, length, cx, cy, turn, fixed(.55), fixed(3.2), veil(.86));
    }

    private static void pollen(VectorScene s, String color, double y) {
        for (int i = 0; i < 8; i++) {
            int k = i;
            double x = 215 + i*51%115, start = y + i*17%51;
            double radius = .9 + (i%4)*.45;
            s.place(OVAL, color, i*159, 2360, t -> x + 9*sin(PI*t + k) - 8*t,
                    line(start, start - 52 + i*17%18), fixed(0),
                    fixed(radius), fixed(radius), veil(.87));
        }
    }

    private static void snow(VectorScene s) {
        String crystal = "M-.6,-4H.6V-1L3,-2.4L3.6,-1.4L1.2,0L3.6,1.4L3,2.4L.6,1V4H-.6V1L-3,2.4L-3.6,1.4L-1.2,0L-3.6,-1.4L-3,-2.4L-.6,-1Z";
        for (int i = 0; i < 19; i++) {
            int k = i;
            boolean large = i%4 == 0;
            double size = large ? 1-i*.025 : .9 + (i%3)*.7;
            double x = 212 + (i*71+19)%133, y = -8 + i*31%130;
            s.place(large ? crystal : OVAL, "FFFFFF", i*317%810, 2720 - i*71%620,
                    t -> x - 12*t + 8*sin(k+t*TAU), line(y, y + (large ? 139 : 95) + i%6),
                    large ? line(i*8, i*8+103) : fixed(0), fixed(size), fixed(size), veil(large ? .97 : .78));
        }
        glint(s, 1510, 1270, 192, 183, 4.5, "FFFCE5");
    }

    private static void stars(VectorScene s, String color, int dy) {
        int[][] sky = {{232, 13}, {286, 36}, {212, 85}, {309, 66}, {251, 53}, {229, 71}, {269, 15}};
        for (int i = 0; i < sky.length; i++) {
            glint(s, 30 + i*331, 1260, sky[i][0], sky[i][1]+dy, i%2 == 0 ? 4.9 : 2.8, color);
        }
    }

    private static void meteor(VectorScene s, int delay, int length, double x, double y,
                               double distance, String color) {
        DoubleUnaryOperator cx = line(x, x-distance);
        DoubleUnaryOperator cy = line(y, y+distance*.53);
        s.place("M-.6,0Q-.4,-1 1,-1L48,0L1,1Q-.4,1 -.6,0Z", color, delay, length, cx, cy,
                fixed(-28), t -> .3 + .65*sin(PI*t), fixed(.87), veil(.7));
        s.place(STAR, "FFFAED", delay, length, cx, cy, line(-13, 33),
                t -> 4.5*sin(t*PI), t -> 4.5*sin(t*PI), veil(.96));
    }

    private static void ripple(VectorScene s, int delay, int length, double x, double y,
                               double radius, String color) {
        String water = "M-9.9,-.12C-9.3,-2.75 8,-3.4 10,0C8,-2.6 -8.3,-2.2 -9.9,-.12Z"
                + "M-10,.1C-8.2,3.6 8.8,3.2 10,0C7,2.1 -7.5,2.4 -10,.1Z";
        DoubleUnaryOperator expand = t -> radius*(.09 + .91*t*(2-t))/10;
        s.place(water, color, delay, length, fixed(x), fixed(y), fixed(0), expand, expand,
                t -> .89*ease(t*7)*(1-t*t));
    }

    private static void rain(VectorScene s) {
        String drizzle = "M-.44,0L0,-27L.44,0Q0,1 -.44,0Z M8,-43L8.3,-59L8.7,-43Z M-9,47L-8.7,32L-8.4,47Z";
        for (int i = 0; i < 20; i++) {
            double x = 211 + (i*61)%126, y = 159 + i*47%67;
            s.place(drizzle, i%4 == 0 ? "FFDFAC" : "DCF0FF", i*137, 717+(i*101)%191,
                    line(x, x-14), line(-6, y), fixed(4), fixed(1), fixed(.72), veil(.51));
        }
        ripple(s, 520, 1160, 235, 187, 16, "FFEDB5");
        ripple(s, 1040, 1480, 303, 198, 14, "FFBC74");
        ripple(s, 1970, 1340, 199, 206, 17, "84CBFF");
    }

    private static void wake(VectorScene s) {
        String foam = "M-17,0Q-2,-1.6 14,.6Q0,-.23 -17,0Z M4,-2.1Q9,-2.4 15,-1Q9,-2 4,-2.1Z";
        for (int i = 0; i < 7; i++) {
            boolean top = i%2 == 0;
            s.place(foam, "EDFFFD", i*341, 1470,
                    line(268, 336), line(113, top ? 141 : 155), fixed(top ? 24 : 32),
                    line(.57, 1.24), line(.75, 1.43), veil(.91));
        }
        glint(s, 130, 1310, 255, 105, 5, "FFFFF6");
    }

    private static void sparks(VectorScene s, double y, String color) {
        for (int i = 0; i < 12; i++) {
            int k = i;
            double x = 190 + i*47%134, start = y + i*73%62;
            double size = .9 + .45*(i%4);
            s.place(i%3 == 1 ? STAR : OVAL, color, i*313%1140, 2360,
                    t -> x+7*sin(k+t*4.5)+13*t,
                    line(start, start-85-i*11%52), line(-12,19), fixed(size), fixed(size*1.36), veil(.84));
        }
    }

    private static void koi(VectorScene s) {
        String bubble = "M-.9,0C-.9,-1.3 .9,-1.3 .9,0C.9,1.3 -.9,1.3 -.9,0Z"
                + "M-.68,0C-.68,.9 .68,.9 .68,0C.68,-.9 -.68,-.9 -.68,0Z M-.42,-.24Q-.51,-.62 -.14,-.52Q-.03,-.1 -.42,-.24Z";
        for (int i = 0; i < 7; i++) {
            int k = i;
            double x = 246 + (i*29%48), y = 158 + i*31%32;
            double radius = 2 + i%4;
            DoubleUnaryOperator swell = t -> radius*(.5 + .6*t);
            s.place(bubble, "FFFFFF", i*185, 2390, t -> x + 5*sin(PI*t*2+k),
                    line(y, y-58-i%5), fixed(0), swell, swell, veil(.85));
        }
        ripple(s, 100, 2440, 230, 131, 31, "FFFFFB");
        ripple(s, 800, 2580, 304, 96, 36, "FFFEE8");
        glint(s, 1070, 1320, 242, 78, 4, "FFFFE1");
    }

    private static void osmanthus(VectorScene s) {
        String flower = "M0,-1C-3.8,-7.7 3.8,-7.7 .9,-1C6,-6 8,1 1,.3C7,3.3 1.5,7.3 .3,1"
                + "C-1,7.3 -7,4 -.9,.4C-7,1.2 -6,-6 0,-1Z";
        for (int i = 0; i < 7; i++) {
            int k = i;
            double x = 254 + i*67%89, y = 31 + i*17%32, size = .46 + (i%4)*.18;
            s.place(flower, "F9B027", "FFEC94", i*135, 2680,
                    t -> x - 49*t + 8*cos(TAU*t+k), t -> y + 119*t - 5*sin(TAU*t*1.5+k),
                    line(-15*i, 148+12*i), t -> size*(.74+.25*sin(4*PI*t+k)), fixed(size), veil(.97));
        }
        glint(s, 120, 1270, 218, 73, 4.5, "FFC645");
        glint(s, 650, 1120, 305, 54, 5.7, "FFFAAC");
        glint(s, 1810, 1540, 220, 144, 4.7, "FFE693");
    }

    private static void cake(VectorScene s) {
        String flame = "M0,1Q-3,.2 -1,-4L0,-7Q4,0 0,1Z";
        for (int i = 0; i < 3; i++) {
            int k = i;
            double x = 266 + 13*i, y = i == 1 ? 41 : 48;
            s.place(flame, "FFFFDB", 60+i*41, 2920, fixed(x), fixed(y),
                    t -> -12*cos(TAU*2.6*t+k), fixed(1.23),
                    t -> 1+.19*sin(TAU*4*t+k), veil(.95));
            glint(s, 270+i*380, 1300, x, y-4, 5.2, "FFFFBE");
        }
        String[] candy = {"D94362", "FAA831", "F27191", "FFFFF0", "85BCA3"};
        for (int i = 0; i < 11; i++) {
            int k = i;
            double x = 214 + i*41%119;
            s.place("M-1.6,-3L1.6,-3L1.6,3L-1.6,3Z", candy[i%5], i*100, 2500,
                    t -> x+11*cos(PI*2*t+k), line(3+(i*17%22), 143+i*13%50), line(-60*i, 340-30*i),
                    t -> .68+.32*cos(TAU*4*t+k), fixed(.98), veil(.93));
        }
    }

    private static void splash(VectorScene s) {
        String drop = "M0,3C-.4,1 -1.8,.1 -1.8,-1.6C-1.8,-4 1.8,-4 1.8,-1.6C1.8,.1 .5,1 0,3Z";
        for (int i = 0; i < 8; i++) {
            boolean near = i%2 == 0;
            double x = near ? 281 : 217, y = near ? 150 : 138;
            double dx = 16 + i*5, arc = 21 + i*19%33;
            s.place(drop, near ? "FFFDE1" : "8BE7FA", 240+i*221, 1550,
                    line(x, x+(near ? 1 : -1)*dx), t -> y-arc*4*t*(1-t)+9*t,
                    near ? line(4,150) : line(-4,-150), line(.91,.6), line(1.14,.52), veil(.89));
        }
    }

    private static final String HEART =
            "M0,5C-12,-3 -3,-8 0,-3.5C3,-8 12,-3 0,5Z";

    private static void hearts(VectorScene s) {
        int[] dx = {-41, 24, -12, 42, -50, 9};
        String[] color = {"B72043", "F26D86", "FFFCED"};
        for (int i = 0; i < 6; i++) {
            int k = i;
            double size = i == 1 ? 1.36 : .61 + i%3*.21;
            DoubleUnaryOperator expand = t -> size*(.38 + .64*ease(3*t));
            s.place(HEART, color[i%3], "FEC6CE", i*245, 2200,
                    t -> 279+dx[k]*t + 7*sin(TAU*t), line(127, 23 + i*7%32),
                    t -> 17*sin(PI*t*2+k), expand, expand, veil(.96));
        }
        glint(s, 110, 1020, 279, 125, 6, "FFF6EA");
        glint(s, 1370, 1200, 220, 77, 4.4, "FFFAE5");
        glint(s, 2180, 1180, 302, 58, 4.4, "FFF5D4");
    }

    private static void nap(VectorScene s) {
        String z = "M-4,-4Q0,-5 4,-4L4,-2.5L-1.8,2.7Q1,.9 4.7,1.8L4.3,3.9Q.1,2.9 -4,5L-4.3,3L1,-2.7Q-2,-2.7 -4,-1.8Z";
        for (int i = 0; i < 3; i++) {
            double size = .78 + .29*i;
            DoubleUnaryOperator grow = t -> size*(.58 + .42*ease(t*3));
            s.place(z, "335E5C", i*510, 2400,
                    t -> 245 - 37*t + 6*sin(t*TAU), line(80, 15), line(14, -16),
                    grow, grow, veil(.82));
        }
        DoubleUnaryOperator pulse = t -> .84+.17*sin(TAU*3*t);
        s.place(HEART, "E57062", 420, 2610, line(298, 308), line(72, 54), fixed(14), pulse, pulse, veil(.91));
    }

    private static void orbit(VectorScene s) {
        // The orbit only passes in front of the planet for the lower half of its ellipse.
        for (int i = 0; i < 5; i++) {
            double size = i == 0 ? 5.6 : 2.6 - .39*i;
            DoubleUnaryOperator theta = t -> PI*(1.03-t);
            s.place(i == 0 ? STAR : OVAL, i == 0 ? "FFFFFF" : "B3CCFF", i*83, 2600,
                    t -> 274 + 59*cos(theta.applyAsDouble(t)),
                    t -> 105 - 22*cos(theta.applyAsDouble(t)) + 13*sin(theta.applyAsDouble(t)),
                    i == 0 ? line(-55, 39) : fixed(0), fixed(size), fixed(size), veil(1));
        }
        glint(s, 190, 1200, 238, 34, 4.2, "FFAC6C");
        glint(s, 1040, 1110, 253, 87, 5.4, "CCFAFF");
        glint(s, 1880, 1430, 297, 143, 4.6, "FFD0ED");
        glint(s, 2410, 1130, 313, 76, 4.2, "FFEA89");
    }

    private static void pixels(VectorScene s) {
        String cross = "M-1,-4H1V-1H3V1H1V4H-1V1H-3V-1H-1Z";
        int[][] sky = {{232,35}, {268,54}, {242,15}, {210,95}, {252,79}, {224,72}, {262,19}, {221,62}};
        for (int i = 0; i < sky.length; i++) {
            double x = sky[i][0], y = sky[i][1], size = .56+.24*(i%3);
            s.place(cross, i%3 == 0 ? "FFBB7F" : "FDFAED", i*321, 1190,
                    fixed(x), fixed(y), fixed(0), fixed(size), fixed(size), t -> sin(PI*t));
        }
        String trail = "M0,0H3V3H0Z M3,0H6V-1.5H3Z M6,-1.5H9V-3H6Z M9,-3H12V-4.5H9Z M13,-4.5H15V-6H13Z M18,-7H19V-8H18Z";
        s.place(trail, "FFF099", 660, 1400, line(282, 203), line(31, 70), fixed(0),
                fixed(1), fixed(1), veil(.99));
    }

    private static void dust(VectorScene s) {
        for (int i = 0; i < 8; i++) {
            int k = i;
            DoubleUnaryOperator expand = t -> 1+4*t+k%2;
            s.place(OVAL, "FFCF83", i*254, 1690, line(277+i*2, 343),
                    t -> 177 - (10+k*3)*sin(t*PI/2), fixed(5),
                    expand, t -> .6*expand.applyAsDouble(t), t -> .64*sin(PI*t)*(1-t));
        }
        glint(s, 220, 1320, 191, 174, 6.2, "FFFFDF");
        glint(s, 1240, 1440, 226, 153, 4, "FFFFDF");
    }

    private static void record(VectorScene s) {
        String note = "M0,-7Q.2,-5 5,-3Q7,-2 5.7,1Q5,-1 2,-1.9L2,5C2,9 -7,10 -6,5Q-6,2 0,3Z";
        for (int i = 0; i < 5; i++) {
            int k = i;
            double scale = .74 + (i%3)*.21;
            s.place(note, i%2 == 0 ? "FF6183" : "FFF0A9", i*370, 2040,
                    t -> 268 - (k%2 == 0 ? 39 : 55)*t - 7*sin(t*TAU), line(104, 14+i%3*12),
                    t -> 11+21*sin(TAU*t+k), fixed(scale), fixed(scale), veil(.97));
        }
        glint(s, 190, 1290, 303, 52, 7.1, "FFEAAC");
        glint(s, 1230, 1320, 268, 102, 6.7, "FFFFF2");
        glint(s, 2300, 1240, 319, 124, 4.3, "FFA1E9");
    }

    private static void tennis(VectorScene s) {
        // One continuous trajectory, with the three contacts on exact keyframes.
        double[] time = {0, 12, 19, 24}, x = {222, 246, 274, 295}, y = {112, 190, 187, 184};
        double[] height = {75, 44, 21};
        DoubleUnaryOperator squash = t -> .21*max(0, 1-min(abs(t*24-12), abs(t*24-19)));
        s.place(OVAL, "EBFA47", 0, 2952,
                t -> bounce(t, time, x, null), t -> bounce(t, time, y, height), fixed(-6),
                t -> 5.7*(1+squash.applyAsDouble(t)), t -> 5.7*(1-squash.applyAsDouble(t)), veil(.99));
        for (int i = 1; i <= 3; i++) {
            glint(s, (int)time[i]*123-90, 630, x[i], y[i]+4, 7-i, "FFFFBD");
        }
        glint(s, 690, 1400, 253, 53, 5, "FFFFE7");
    }

    private static double bounce(double t, double[] time, double[] values, double[] heights) {
        double key = 24*t;
        int i = key < time[1] ? 0 : key < time[2] ? 1 : 2;
        double u = (key-time[i])/(time[i+1]-time[i]);
        double arc = heights == null ? 0 : 4*heights[i]*u*(1-u);
        return values[i]+(values[i+1]-values[i])*u-arc;
    }
}
