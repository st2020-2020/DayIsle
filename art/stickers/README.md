# 日屿贴纸素材

应用使用内置 image_gen 配合透明背景生成四张原始图集。第一张取自海边插画的海鸥形象与笔触，后三张以第一张图集为参考。所有贴纸按原图裁切，仅进行尺寸适配和 WebP 编码，无附加底色或文字。编码前后的透明度通道逐像素一致。

每个图集的顺序均为左上、右上、左下、右下。资源位于 `app/src/main/res/drawable-nodpi/sticker_*.webp`。海鸥图标为 448 × 448，其余为 224 × 224。

| 源文件 | 参考图 | 对应资源名 |
| --- | --- | --- |
| atlas-a.png | ../sea.png | gull、cake、heart、trip |
| atlas-b.png | atlas-a.png | book、lantern、firework、tree |
| atlas-c.png | atlas-a.png | flower、flag、moon、gift |
| atlas-d.png | atlas-a.png | boat、camera、cat、clover |

[透明图总览](preview.png) · [48 像素浅色底](light.png) · [48 像素深色底](dark.png)

## 图集 A 提示词

Use case: style-transfer. Image 1 is a visual STYLE reference for a timekeeping mobile app, and source of its little seagull mascot. Produce a square 1:1 production sprite atlas with exactly FOUR separate small gouache painted icons isolated on a fully transparent background. 2 by 2 arrangement of four equal quadrants; no drawn grid lines or background. Center each object inside its quadrant at 25% and 75% vertically and horizontally, all the same visual size, taking up 78% of their individual quadrant's width or height, large transparent gaps between them. Each subject completely intact with clear transparent margin all around, carefully separated so can be cut out. Match reference's charming breezy hand-painted Japanese children's book gouache, clean deliberate silhouettes, rich vibrant colors, subtle grained paint texture inside crisp edges with gently rounded faceted shapes, charming little details and highlights. Highly legible even at very small 40-pixel size against a white screen, a bit of variety in angles for liveliness. Each is one compact object. No drop shadows, no ground, no scenery, no sticker outlines, no white borders, no keylines, no additional elements between icons. Absolutely no writing, logos, symbols, words, numbers, or frames anywhere.

TOP LEFT: Exact plump white seagull mascot matching the bottom right of input image, standing, looking LEFT, navy dot eye, yellow beak, pale blue-grey wing with navy feather tip, little yellow feet, orange scarf fluttering gently to right, cloudy blue shading on its lower body. TOP RIGHT: a very appealing triangular slice of strawberry shortcake, thick pink and yellow sponge layers with white cream and a bright red strawberry on top. BOTTOM LEFT: warm buttery yellow love letter envelope sealed with a big red heart front and center. BOTTOM RIGHT: gorgeous tangerine orange vintage travel suitcase with brown corner straps, handle and a blue round luggage sticker, slightly tilted.

## 图集 B、C、D 共用前缀

Use case: style-transfer. Image 1 is the existing mobile app sprite atlas. Replace its four objects with these four entirely new ones while preserving Image 1's style, colors, legibility, size, and composition. Square 1:1 production sprite atlas with exactly FOUR separate gouache painted icons isolated on a fully transparent background. 2 by 2 arrangement of four equal quadrants; no drawn grid lines or background. Center each object inside its quadrant at 25% and 75% vertically and horizontally, all the same visual size, taking up 77% of their individual quadrant's width or height, large transparent gaps between them. Each subject completely intact with clear transparent margin all around, carefully separated so can be cut out. Match reference's charming breezy hand-painted Japanese children's book gouache, clean deliberate silhouettes, rich vibrant colors, subtle grained paint texture inside crisp edges with gently rounded faceted shapes, charming little details and highlights. Highly legible even at very small 40-pixel size against a white screen, a bit of variety in angles for liveliness. Each is one compact object. No drop shadows, no ground, no scenery, no sticker outlines, no white borders, no keylines, no additional elements between icons. Absolutely no writing, logos, words, numbers, or frames anywhere.

### 图集 B

TOP LEFT: stack of two closed schoolbooks, cobalt blue book with a golden yellow bookmark ribbon on top of a turquoise one, dynamic diagonal 3/4 view, visible spines with a golden line. TOP RIGHT: festive Chinese New Year red round hanging lantern with a small gold tassel, gold accents and tiny loop. BOTTOM LEFT: one jubilant vivid coral-red firework starburst with thick dashes and smaller gold stars and a second small blue burst beside it, compact composition, high contrast. BOTTOM RIGHT: small festive Christmas tree with a bright yellow five-point star on top, evergreen fir boughs, red and gold baubles and a tiny trunk.

### 图集 C

TOP LEFT: a single vivid golden sunflower seen nearly straight on with a chocolate brown center, two prominent green leaves and a short stem at a gentle angle. TOP RIGHT: short scarlet summit flag fluttering on a dark pole on top of a chunky ultramarine-blue mountain peak dusted with snow. BOTTOM LEFT: charming Mid Autumn Festival full golden moon with a tiny white rabbit with long pink ears, blue shaded white fur and a navy dot eye looking up, sitting in the foreground on the lower right of the moon. BOTTOM RIGHT: cheerful strawberry-pink gift box with deep red ribbon and very large rich red tied bow, slightly angled 3/4 view.

### 图集 D

TOP LEFT: small sailboat with a red hull, two cream sails shaded in pale blue, a tiny triangular orange pennant flying from the mast, and a small swoosh of brilliant turquoise water directly underneath. TOP RIGHT: adorable powder blue and navy retro compact film camera with a large round dark lens, cream top and a little orange shutter button. BOTTOM LEFT: an endearing seated ginger kitten, chubby cheeks and round cream belly, stripes, pointy ears, two navy dot eyes and a curled tail, seen mostly from the front. BOTTOM RIGHT: one vibrant emerald green four-leaf clover. Exactly four broad heart-shaped leaves and a curved little stem at the bottom. Fresh and bright, sunny highlights.

