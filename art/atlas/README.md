# 日屿百景

[打开本地画册](index.html)　·　[细看动画](flight.html#whale)　·　[创作提示词](prompts.md)　·　[动作源码](subjects/)

画册收录 15 个主题的 125 幅横版原画。最早的 25 幅来自日屿、光影、东方、手作、画报。下表另列十个主题的百幅新画。

## 看画与试播

保留仓库目录结构，直接在浏览器里打开 `art/atlas/index.html`。画册加载已有的 WebP，点「查看原画」可打开 PNG。可以输入自己的日子，隐藏文字，或用左右方向键换画。页面只对当前画面播放一轮动画，切到后台会停下。系统偏好减少动态效果时，点「重播」即可手动看一遍。

### 逐幅看动作

点「细看动作」进入[全幅播放器](flight.html#koi)。用标题两侧的箭头翻页。点画面暂停或继续，左右方向键以 1/60 秒微调，按住 Shift 以 0.25 秒微调。每幅都有三个动作节点。暂停后切换「原画」和「桌面」可比较同一姿态下的纹理和矢量填色。桌面是构图预览，实际效果由手机桌面决定。

[锦鲤绕游](flight.html#koi)　·　[雨巷撑伞](flight.html#street)　·　[小马腾跃](flight.html#puppet)　·　[海獭牵手](flight.html#otters)　·　[纸鲸跃浪](flight.html#whale)　·　[翠鸟点水](flight.html#kingfisher)

[四幅动态局部预览](subject-motion.webp)和下面的仙鹤动图仅供画册使用。

### [云鹤流金 · 细看展翅](flight.html#crane)

点「近看」放大羽毛。拖动进度条或点「展翅」「下拍」「滑翔」可以停在对应姿态。

[查看循环动图](crane-flight.webp)　·　[查看原画](heritage/crane.png)

画册和应用沿用原画的珠母与金线纹理。桌面端用矢量路径勾勒羽片和釉色。[CraneArt](../../motion/src/main/java/dayisle/motion/CraneArt.java) 记录各层轮廓、转轴和底色，[CraneFlight](../../motion/src/main/java/dayisle/motion/CraneFlight.java) 计算身体、颈、足、尾羽和两翼的姿态。调整这两份源码后，在项目根目录运行 `node art/atlas/sync-crane.mjs` 更新画册，追加 `--check` 可检查两端是否同步。循环动图只用于展示，应用和小组件均不加载它。

| 主题 | 看点 | 适合记录的日子 |
| --- | --- | --- |
| [国韵](heritage/) | 剪纸喜鹊、掐丝云鹤、皮影小马、瓷上庭院 | 春节、端午、团圆 |
| [生灵](wild/) | 海獭牵手、翠鸟点水、雪地狐狸、萤火小鹿 | 领养、亲子、出游 |
| [花间](bloom/) | 蓝晒蕨影、向日葵、铃兰露珠、胭脂牡丹 | 生日、花期、毕业 |
| [远行](roam/) | 热气球、梯田、电车、峡湾、夜行卧铺 | 旅行、返乡、重逢 |
| [星海](galaxy/) | 极光、星云、深海水母、行星仪 | 观星、探险、约定 |
| [食光](feast/) | 海盐汽水、长寿面、团圆汤圆、热咖啡 | 节气、聚餐、周末 |
| [相伴](heart/) | 对戒、两辆单车、新家钥匙、婴儿鞋 | 结婚、乔迁、宝宝出生 |
| [奇境](fable/) | 云上书屋、机械花园、瓶中帆船、小熊捕星 | 童年纪念、阅读计划 |
| [趣玩](play/) | 滑轮鞋、抓娃娃机、爵士乐器、攀岩 | 演出、爱好、比赛 |
| [万象](elements/) | 光谱、紫晶、流动绸带、浪花、折纸山 | 创作、独处、个人目标 |

## 创作参考

以下资料用于研究工艺、色彩与自然现象。画面由内置图像生成工具根据[逐幅指令](prompts.md)创作。画册没有嵌入或转载网站上的藏品图、照片和视频。

- 「喜上眉梢」与「小马踏春」分别从剪纸的镂空线条和皮影关节的透光感入手。[联合国教科文组织的中国剪纸资料](https://ich.unesco.org/en/RL/chinese-paper-cutting-00219) · [中国皮影戏资料](https://ich.unesco.org/en/RL/chinese-shadow-puppetry-00421)
- 「云鹤流金」把金属掐丝和釉色当作羽毛的分界。「雨过石桥」借鉴套色版画过渡雨雾的方法。「黑金芒草」以暗色衬托细密金粉。[大都会艺术博物馆的掐丝珐琅](https://www.metmuseum.org/art/collection/search/40702) · [木版雨景](https://www.metmuseum.org/art/collection/search/51084) · [莳绘秋草](https://www.metmuseum.org/art/collection/search/58414)
- 「蓝晒蕨影」取材于植物接触印相的蓝白剪影。「幽兰夜话」关注花瓣层次和唇瓣轮廓。[荷兰国立博物馆的蓝晒资料](https://www.rijksmuseum.nl/en/collection/node/Anna-Atkins--475ec801bfe456de80f2f6ad1a936778) · [史密森尼花园的兰花线描](https://gardens.si.edu/wp-content/uploads/2022/02/phalaenopsis-sumatrana.pdf)
- 「晨曦热气球」和「梯田映霞」分别借鉴侵蚀地貌的轮廓与稻田的等高线。公路和户外主题研究了旅行海报如何用几块颜色交代远近。[格雷梅国家公园](https://whc.unesco.org/en/list/357/) · [红河哈尼梯田](https://whc.unesco.org/en/news/1044/) · [美国国会图书馆的铁路旅行海报](https://www.loc.gov/item/2018646001/)
- 「造星悬崖」用暖色尘埃映衬发光的边缘。「极光营地」和「海月水母」尝试把天空与深海的微光放进同一个系列。[NASA 的星云资料](https://science.nasa.gov/asset/webb/cosmic-cliffs-in-the-carina-nebula-nircam-image/) · [极光影像](https://science.nasa.gov/image-article/apod-2009-july-28-a-floral-aurora-corona/) · [NOAA 的生物发光资料](https://oceanexplorer.noaa.gov/ocean-fact/bioluminescence/)

## 编排与资源

- `cover_*.webp` 在原画分辨率编码，质量 90。`thumb_*.webp` 为 384 × 256，质量 84。两者位于 [drawable-nodpi](../../app/src/main/res/drawable-nodpi/)。原画和这个浏览页留在仓库中，应用只引用 Android 资源。
- 仙鹤沿用独立的金线羽翼模型。其余作品在 [subjects](subjects/) 逐幅描述动作、关节、遮挡、笔触和桌面填色。用 [sync-subjects.mjs](sync-subjects.mjs) 生成 [动作表](subject-book.js)。[Subject.java](../../motion/src/main/java/dayisle/motion/Subject.java) 解析单幅数据，用保形三次插值算出局部位姿。
- App 和动态日签用原画作为局部纹理，把被挡的部分画在下面，再依次绘制转动的关节。桌面使用 [SubjectVector.java](../../buildSrc/src/main/java/dayisle/SubjectVector.java) 转出的同一组父子关系和矢量细节，按视觉误差压缩关键帧。两端都在动作结束后隐藏整层，保留原始高清图。
- 增改时同步维护 `Covers.kt`、`CoverCatalog.kt`、`GalleryIndex.kt`、`paintings.js`，检查两种画法及文字边界。专用 Android 环境构建时从动作表拆出每张独立的原生资源，手机端不执行 JavaScript。

从项目根目录执行下面的轻量源码检查，无需 Android 环境。编辑动作后先运行 `node art/atlas/sync-subjects.mjs`。

```sh
node art/atlas/sync-subjects.mjs --check
node art/atlas/sync-crane.mjs --check
node art/atlas/check-subjects.mjs
```
