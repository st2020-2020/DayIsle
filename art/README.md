# 日屿美术资源

五张封面和十六款日子贴纸均以内置 image_gen 工具生成。安装包只使用 app/src/main/res/drawable-nodpi 中的 WebP。图片随包分发，不需要联网加载。这里保留 PNG 原稿、提示词和字体源文件，便于后续美术迭代。

- 晴海主图为 [sea.png](sea.png)。其余四幅的原稿和提示词在 [covers](covers/prompts.md)。
- 贴纸原稿、透明通道处理与生成提示词在 [stickers](stickers/README.md)。
- 应用内数字采用 Outfit 的 620 字重，SIL OFL 1.1。界面符号来自 Lucide，转换为 VectorDrawable。授权文本在 app/src/main/assets/licenses。
- 桌面小组件选择器的预览图由 WidgetArtTest 在 Android 系统内生成，再编码为 WebP。示例日期、名称不写入应用的个人记录。

## 晴海主图提示词

```text
Use case: stylized editorial illustration, original artwork for '日屿' mobile app. Create ONE exquisite full-bleed horizontal 3:2 landscape illustration, no typography or UI. A pure, joyful late-spring morning on a sparkling Japanese coast. Art direction: an award-winning contemporary Japanese children's book illustration, gorgeously composed minimal gouache poster on fine lightly grainy paper, crisp deliberate silhouettes with subtly dry-brushed edges, elegant graphic shapes, natural painted highlights, cinematic light. Serene, breezy, sophisticated and charming. Bright clean sky blue above, fading to very pale airy cyan near horizon, a few luscious large ivory cumulus clouds with muted periwinkle shadows only on the right. IMPORTANT asymmetric composition, high negative space: leave entire left 52% largely featureless empty very pale BLUE sky for dark numbers that will be added later. Keep upper 25% calm empty powder blue. Low horizon at 73% of height, shimmering bands of turquoise and ultramarine water with scattered ivory reflection dashes below. At the RIGHT, on a small grassy emerald rocky island at x=78%, a beautiful Mediterranean white lighthouse with red-orange roof, ONE red stripe, navy window, and tiny keeper's house, top of tower begins about 35% from top. A few swaying bushes & little yellow flowers. At lower right foreground on grassy bluff with daisies is an adorable round plump white seagull with soft grey wing, tiny black dot eye and yellow beak, wearing a small tangerine orange scarf fluttering to right, side view looking left towards the wide empty sea, simple and iconic, a charming original mascot. Seagull should be small but clearly readable, about 19% canvas height, placed at 66% from left and 78% from top. One tiny white sailboat far out at sea towards left, two tiny expressive dark flying gulls high near lighthouse. Balance luminous softly textured sky with rich colorful greens and deep marine blues near bottom right corner. No text, no border, no lettering, no frames, no UI, no photorealism, no 3D, no people, no watermark.
```
