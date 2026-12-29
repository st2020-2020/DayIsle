# 日屿百景

[打开本地画册](index.html)　·　[创作提示词](prompts.md)　·　[动画定位与配色](../../motion/src/main/java/dayisle/motion/AtlasScene.java)

这 100 幅横版原画按 10 个主题收录。每幅画都是单独绘制的 1536 × 1024 PNG。画面左边给日子名称、天数和日期，右边安排叙事主体。选择一幅，可以从细节里发现节日、季节或一个生活片段。

## 看画与试播

保留仓库目录结构，直接在浏览器里打开 `art/atlas/index.html`。画册加载已有的 WebP，点「查看原画」可打开 PNG。可以输入自己的日子，隐藏文字，或用左右方向键换画。页面只对当前画面播放一轮动画，切到后台会停下。系统偏好减少动态效果时，点「重播」即可手动看一遍。

### [云鹤流金 · 细看展翅](flight.html)

点画面暂停或继续，点「近看」放大羽毛。拖动进度条或点「展翅」「下拍」「滑翔」停在对应姿态。暂停时切换「原画」和「桌面」，可以对照两种绘制方式。左右方向键可逐步查看动作。这里的桌面模式用于预览矢量构图，实际效果以手机桌面为准。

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
- [AtlasScene](../../motion/src/main/java/dayisle/motion/AtlasScene.java) 给每张图设置位置、跨度、色彩与动作。[Choreography](../../motion/src/main/java/dayisle/motion/Choreography.java) 负责花瓣翻转、水波扩散、光点明灭等运动，另给车灯、烛芯、火箭尾焰等细节单独定位。
- 应用和动态日签由 Canvas 沿曲线绘制。小组件在构建时把同一批路径转为原生矢量和关键帧。画册用浏览器 Canvas 预览这些轨迹，桌面实际效果受设备、系统动效设置和桌面实现影响。
- 增改画作时一同维护 `Covers.kt`、`CoverCatalog.kt`、`AtlasScene.java` 和画册中的 `paintings.js`。若更改动画曲线，也需同步浏览器侧的 `motions.js`。
