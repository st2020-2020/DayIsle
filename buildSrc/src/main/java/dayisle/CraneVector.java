package dayisle;

import dayisle.motion.CraneArt;
import dayisle.motion.CraneFlight;
import dayisle.motion.Track;
import java.util.function.ToDoubleFunction;

import static dayisle.motion.CraneFlight.SAMPLES;

/** The launcher can animate groups and paints without waking the app.
 * Project the skeleton once at resource generation time, not in RemoteViews. */
final class CraneVector {
    private CraneVector() {}

    static String xml(CharSequence pearls, CharSequence reflections) {
        StringBuilder attributes = new StringBuilder("android:name=\"flight\" android:width=\"360dp\" " +
                "android:height=\"240dp\" android:viewportWidth=\"1536\" android:viewportHeight=\"1024\"");
        StringBuilder drawing = new StringBuilder();
        StringBuilder animations = new StringBuilder();
        StringBuilder opacity = new StringBuilder();
        VectorScene.property(attributes, opacity, "alpha", CraneFlight::opacity, SAMPLES);
        VectorScene.animate(animations, "flight", 0, Track.SCENE_MS, opacity);

        CraneFlight[] frames = new CraneFlight[SAMPLES + 1];
        for (int i = 0; i <= SAMPLES; i++) {
            frames[i] = new CraneFlight();
            frames[i].move((double) i / SAMPLES);
        }
        for (int i = 0; i < CraneArt.PARTS.length; i++) {
            CraneArt.Part part = CraneArt.PARTS[i];
            String pivot = " android:pivotX=\"" + part.x + "\" android:pivotY=\"" + part.y + "\"";
            StringBuilder motion = new StringBuilder();
            drawing.append("<group android:name=\"").append(part.name).append("\"").append(pivot);
            // R(angle + axis) × S(span, chord) × R(-axis) about the wrist
            // or shoulder, exactly as in CranePainter and the offline viewer.
            if (i != CraneArt.SKY) {
                Keyframes keys = new Keyframes(frames, i, drawing, motion);
                keys.add("translateX", p -> p.x - part.x);
                keys.add("translateY", p -> p.y - part.y);
                keys.add("rotation", p -> p.angle + part.axis);
                keys.add("scaleX", p -> p.span);
                keys.add("scaleY", p -> p.chord);
            }
            drawing.append(">\n<group").append(pivot).append(" android:rotation=\"")
                    .append(-part.axis).append("\">\n");
            for (CraneArt.Inlay layer : part.layers) {
                if (!layer.texture) inlay(drawing, layer);
            }
            drawing.append("</group>\n</group>\n");
            VectorScene.animate(animations, part.name, 0, Track.SCENE_MS, motion);
        }
        // Undo the standard 140-unit crop of the small, independent accents.
        drawing.append("<group android:translateX=\"614.4\" android:scaleX=\"4.3885714\" " +
                "android:scaleY=\"4.5714286\">\n").append(pearls).append("</group>\n");
        animations.append(reflections);
        return VectorScene.document(attributes.toString(), drawing, animations);
    }

    private record Keyframes(CraneFlight[] frames, int index, StringBuilder drawing, StringBuilder changes) {
        void add(String name, ToDoubleFunction<CraneFlight.Pose> get) {
            VectorScene.property(drawing, changes, name,
                    t -> get.applyAsDouble(frames[(int) Math.round(t * SAMPLES)].parts[index]), SAMPLES);
        }
    }

    private static void inlay(StringBuilder out, CraneArt.Inlay layer) {
        out.append("<path android:pathData=\"").append(layer.path).append("\"");
        if (layer.rim > 0) {
            out.append(" android:strokeColor=\"#D69841\" android:strokeLineJoin=\"round\" ")
                    .append("android:strokeLineCap=\"round\" android:strokeWidth=\"").append(layer.rim).append("\"");
        }
        if (layer.colors.length == 1) {
            out.append(" android:fillColor=\"#").append(Integer.toHexString(layer.colors[0])).append("\"/>\n");
            return;
        }
        out.append(">\n<aapt:attr name=\"android:fillColor\"><gradient android:startX=\"").append(layer.x1)
                .append("\" android:startY=\"").append(layer.y1).append("\" android:endX=\"").append(layer.x2)
                .append("\" android:endY=\"").append(layer.y2).append("\">\n");
        for (int j = 0; j < layer.colors.length; j++) {
            out.append("<item android:offset=\"").append((float) j / (layer.colors.length - 1))
                    .append("\" android:color=\"#").append(Integer.toHexString(layer.colors[j])).append("\"/>\n");
        }
        out.append("</gradient></aapt:attr>\n</path>\n");
    }
}
