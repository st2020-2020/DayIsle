# 日屿美术资源

625 张封面和 16 款日子贴纸均以内置 image_gen 工具生成。安装包使用 app/src/main/res/drawable-nodpi 中的 WebP 作为静态图。图片随包分发，不需要联网加载。这里保留 PNG 原稿、提示词和字体源文件，便于后续美术迭代。

- 1.8.0 的[第四辑 200 幅](atlas/volume-four.md)增加花事、炉香、绮想、珍器、瑞意等二十个主题。[国风精选](atlas/index.html#chinese)收录其中 161 幅。可看[四幅回放](atlas/volume-four.webp)，或按[制作手册](../skills/dayisle-animated-covers/SKILL.md)复用分镜、动作与验收方法。
- 1.7.0 的[第三辑 200 幅](atlas/volume-three.md)包括唯美、水墨、科幻、星空各 45 幅，跨界 20 幅。打开[第三辑画册](atlas/index.html#v3)按画风挑选，或查看[四幅局部回放](atlas/volume-three.webp)。在「细看动作」中可以切换原画和桌面画法。
- 1.6.0 的[第二辑 100 幅](atlas/volume-two.md)可以在[第二辑画册](atlas/index.html#v2)中逐幅查看。第二至四辑每个主题的 `index.json` 都保存了制作提示词、搜索标签、文字色和留白范围。每幅的动作编排和三处关键姿态见[动作源码](atlas/subjects/)。
- 1.5.0 新增的 100 幅画收在 [日屿百景](atlas/README.md)。同一目录有[创作指令](atlas/prompts.md)和[离线画册](atlas/index.html)，可以对照原画查看文字与矢量动效。
- 晴海主图为 [sea.png](sea.png)。其余四幅的原稿和提示词在 [covers](covers/prompts.md)。
- 1.0.1 新增[光影](collection/lens/prompts.md)、[东方](collection/east/prompts.md)、[手作](collection/craft/prompts.md)、[画报](collection/print/prompts.md)，每组五幅。每个链接包含实际提示词，原稿在同一目录。光影组使用摄影风格的生成图。
- 新增封面保留 1536 × 1024 分辨率，选择器使用单独的 384 × 256 缩略图。1.0.1 的 WebP 主图和缩略图编码质量分别为 92、85，百景四辑分别为 90、84。运行时通过 `CoverCatalog.kt` 选择图稿、缩略图和文字色。构建时无需重复压缩。
- `CoverCatalogTest` 检查资源、缩略图尺寸和文字区的抽样对比度。默认只在内存中检查 625 张卡片。需要留图时可添加 `-Pandroid.testInstrumentationRunnerArguments.coverGallery=true`，示例将写入测试应用的 `cache/previews/covers`。`WidgetLayoutTest` 对比真实 Compose 首页和 Android RemoteViews 在不同宽高比下的数字形状。
- 贴纸原稿、透明通道处理与生成提示词在 [stickers](stickers/README.md)。
- 应用内数字采用 Outfit 的 620 字重，SIL OFL 1.1。界面符号来自 Lucide，转换为 VectorDrawable。授权文本在 app/src/main/assets/licenses。
- 桌面小组件选择器的预览图由 WidgetArtTest 在 Android 系统内生成，再编码为 WebP。示例日期、名称不写入应用的个人记录。
- 1.3.0 的桌面动效由 [Illustrations.java](../buildSrc/src/main/java/dayisle/Illustrations.java) 描绘花瓣、飞鸟、水波等局部物体，按 350 × 224 的设计尺寸编排运动。矢量与关键帧在构建时生成。仓库中的 [樱花小组件演示](dayisle-1.3.webp) 由 Android 模拟器系统桌面录屏裁切压缩，演示动图不打入应用。

## 晴海主图提示词

```text
Use case: stylized editorial illustration, original artwork for '日屿' mobile app. Create ONE exquisite full-bleed horizontal 3:2 landscape illustration, no typography or UI. A pure, joyful late-spring morning on a sparkling Japanese coast. Art direction: an award-winning contemporary Japanese children's book illustration, gorgeously composed minimal gouache poster on fine lightly grainy paper, crisp deliberate silhouettes with subtly dry-brushed edges, elegant graphic shapes, natural painted highlights, cinematic light. Serene, breezy, sophisticated and charming. Bright clean sky blue above, fading to very pale airy cyan near horizon, a few luscious large ivory cumulus clouds with muted periwinkle shadows only on the right. IMPORTANT asymmetric composition, high negative space: leave entire left 52% largely featureless empty very pale BLUE sky for dark numbers that will be added later. Keep upper 25% calm empty powder blue. Low horizon at 73% of height, shimmering bands of turquoise and ultramarine water with scattered ivory reflection dashes below. At the RIGHT, on a small grassy emerald rocky island at x=78%, a beautiful Mediterranean white lighthouse with red-orange roof, ONE red stripe, navy window, and tiny keeper's house, top of tower begins about 35% from top. A few swaying bushes & little yellow flowers. At lower right foreground on grassy bluff with daisies is an adorable round plump white seagull with soft grey wing, tiny black dot eye and yellow beak, wearing a small tangerine orange scarf fluttering to right, side view looking left towards the wide empty sea, simple and iconic, a charming original mascot. Seagull should be small but clearly readable, about 19% canvas height, placed at 66% from left and 78% from top. One tiny white sailboat far out at sea towards left, two tiny expressive dark flying gulls high near lighthouse. Balance luminous softly textured sky with rich colorful greens and deep marine blues near bottom right corner. No text, no border, no lettering, no frames, no UI, no photorealism, no 3D, no people, no watermark.
```
