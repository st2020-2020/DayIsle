# 日屿 DayIsle

日屿是一款原生 Android 纪念日应用。记下生日、旅行和相遇的日子，在首页、日历和桌面上查看还有几天，或已经一起走过多久。应用不需要账号，不申请网络权限。个人日子、备注和封面照片都保存在本机。

源码版本为 1.8.0，versionCode 为 11，正式包名为 `app.dayisle.android`。最低 API 26，编译和目标 API 36。界面使用 Kotlin、Jetpack Compose 和 Material 3，数据保存在应用私有 SQLite 数据库。

## 会动的日屿百景

[翻阅 625 幅画](art/atlas/index.html)　·　[国风精选](art/atlas/index.html#chinese)　·　[二十四节气](art/atlas/index.html#terms)　·　[第四辑 200 幅](art/atlas/volume-four.md)　·　[桌面动效](art/atlas/README.md)　·　[封面制作 Skill](skills/dayisle-animated-covers/SKILL.md)

### 1.8.0 第四辑

![寿带流云、蟳埔花海、仙壶乘风、山城沸腾的局部回放](art/atlas/volume-four.webp)

打开「封面图库 → 国风」可直接挑选这一辑的 161 幅作品。喜欢安静的画面，可以看[海棠春睡](art/atlas/flight.html#style-grace/vxcrabapple)。花瓣上的水珠坠落，枝头的花苞还在轻轻摆动。想给元宵节选一盏灯，可以看[灯里跑马](art/atlas/flight.html#style-splendor/vxroundabout)。四匹剪纸马从灯背后轮流跑出来，最下方的穗子随风晃动。

「节气」把本辑中的 24 幅按立春到大寒排列，缩略图上标有对应节气。点[小满](art/atlas/flight.html#terms/vasilkworm)看蚕宝宝一点点吃掉桑叶，或在搜索里输入「霜降 柿子」。这些标记只在选图时显示，保存后仍用你写的标题和日期。

「新作」包含第四辑的全部 200 幅，分为清雅、锦绣、烟火、绮境和漫游。点主题网格可以快速跳转。搜索支持组合词，比如「中式 珍器」「烟火 鱼灯」。手动重播和回到桌面沿用现有的小组件设置。

[制作手册](skills/dayisle-animated-covers/SKILL.md)附有分镜模板、真实清单、动作示例和只读检查工具。仓库中的原画与演示动图供创作和预览使用，Android 应用直接读取编码后的 WebP 和原生动画资源。

### 1.7.0 第三辑

![飞红一剑、瓷雪守望、天马行空、破浪鎏蓝的局部回放](art/atlas/volume-three.webp)

[飞红一剑](art/atlas/flight.html#style-ink/mosword)里，剑锋先回转，双袖和发带慢半拍追上。[瓷雪守望](art/atlas/flight.html#style-scifi/sfsnowsentinel)里的雪豹抬头追着萤火看，长尾从根部卷向尾尖。[天马行空](art/atlas/flight.html#style-stars/stpegasus)里，白马蹬离山脊，银翼从肩到翼尖依次下拍。[破浪鎏蓝](art/atlas/flight.html#style-romantic/wmsailfish)里的旗鱼甩尾跃出水面，背上的蓝帆一片片张开。

「封面图库 → 三辑」收录[第三辑 200 幅](art/atlas/volume-three.md)。按画风挑选时，[唯美](art/atlas/index.html#style-romantic)、[水墨](art/atlas/index.html#style-ink)、[科幻](art/atlas/index.html#style-scifi)、[星空](art/atlas/index.html#style-stars)各有 45 幅，[跨界](art/atlas/index.html#style-fusion)收录 20 幅。点右侧网格图标，按画集浏览全部 65 个主题。已经保存的日子和小组件沿用原来的封面。

### 1.6.0 第二辑

![醒狮跃桩、铁皮机器人招手、瓢虫展翅和海龟划水的局部回放](art/atlas/volume-two.webp)

醒狮先蹲下蓄力，腾空后四只脚依次落桩。发条小人醒来挥手，眨了眨眼，头顶的天线还在轻颤。绒毡瓢虫打开鞘翅，亮出半透明的薄翼。玻璃镶嵌的海龟舒展前鳍，掠过海底的珊瑚。

「封面图库 → 二辑」收录[第二辑 100 幅](art/atlas/volume-two.md)，分为岁时、潮汐、心愿、造物、城记、森语、跃动、灵境、物候、乘风，每组十幅。

| 岁时 · 莲灯渡水 | 森语 · 蜂鸟吻花 | 乘风 · 云端领航 |
| --- | --- | --- |
| [![湖上莲灯](app/src/main/res/drawable-nodpi/thumb_lotuslight.webp)](art/atlas/festival/lotuslight.png) | [![蜂鸟](app/src/main/res/drawable-nodpi/thumb_hummingbird.webp)](art/atlas/forest/hummingbird.png) | [![双翼飞机](app/src/main/res/drawable-nodpi/thumb_biplane.webp)](art/atlas/transit/biplane.png) |

App、动态日签和桌面共用动作时间轴。这里的局部演示循环播放。手机每次只播放当前封面的一段 3.6 秒动画，结束后停回高清原画。风景组件和开启「封面背景」的方卡使用分层矢量动画，可以选「回到桌面」「轻点星光」或「静止」。回到桌面能否触发取决于启动器。

在[凌空灌篮](art/atlas/flight.html#v2/dunk)、[银剑出鞘](art/atlas/flight.html#v2/fencing)、[云鹤流金](art/atlas/flight.html#crane)等画面里，分享或重播按钮放在日期下方，给篮球、剑手和鹤翼让出空间。2×2 方卡的星光仍在右上角，图标随卡片缩小，点击区保持 50 × 50 dp。

选择器按需解码缩略图，复用已有的图片内存预算。缩略图和大图分开缓存，快速翻画时仍可保留正在预览的原图。

### 1.5.0 原画集

[首批 25 幅和第一辑 100 幅](art/atlas/subject-motion.webp)均有独立动作。锦鲤的尾鳍逐节拨水，红伞下的人走过咖啡馆，鲸鱼跃出纸浪。主画面为标题、天数和日期预留空间。

| 国韵 · 喜上眉梢 | 生灵 · 翠鸟入水 | 星海 · 极光营地 |
| --- | --- | --- |
| [![剪纸喜鹊](app/src/main/res/drawable-nodpi/thumb_magpies.webp)](art/atlas/heritage/magpies.png) | [![翠鸟](app/src/main/res/drawable-nodpi/thumb_kingfisher.webp)](art/atlas/wild/kingfisher.png) | [![极光](app/src/main/res/drawable-nodpi/thumb_aurora.webp)](art/atlas/galaxy/aurora.png) |

### 选画与回放

在封面图库里可以横滑主题，或点放大镜搜「生日」「星空」「毕业」等关键词。点选封面即可代入当前日子，在灵动模式下轻点星光或再次点选这张图可重播。点「使用这张封面」后再保存日子或小组件。

首页画廊会从原画取色。两列小图按一半宽高解码，与首页大图和分享图片分开缓存。风景小组件和启用「封面背景」的方卡可播放动画，个人照片始终静止。

浏览器直接打开 [本地画册](art/atlas/index.html) 即可按名称、动作或日子查找，试填日期，查看原画。点「细看动作」可在原画和桌面画法之间切换。选「4×2 风景」或「2×2 方卡」，可以在同一个动作节点比较两种组件的文字与画面比例。画册和手机共用动作数据，桌面排版为离线示意。

**[云鹤流金](art/atlas/crane-flight.webp)**　白鹤抬起双翼，长羽稍晚转向，下拍时身体跟着升起。两次扇翅后，白鹤滑翔回到原画的位置。打开本地的[细看展翅](art/atlas/flight.html)，可以半速回放、拖动进度，或在同一姿态切换原画和桌面两种画法。

## 1.4.0 更新

- **视觉与深色模式打磨**　统一主按钮、日历选中态与角标的语义配色，柔化夜间高亮度封面，调整底部导航浮钮描边与吸顶筛选分割线。首页多封面指示点移至画幅下方，避免遮挡插画。
- **首页画廊与轻标签**　筛选栏支持一键切换「列表 / 画廊」双视图。可为日子添加轻分组标签（家人、伴侣、旅行、学习、生活、工作或自定义），有标签时首页自动出现筛选条。提醒未开启通知权限时顶栏铃铛给出柔和提示点，排序非默认时图标高亮。列表同时显示提醒与重复图标，农历条目补充农历日期，已过期倒数使用中性灰区分纪念日累计天数。
- **编辑实时预览与照片柔光**　编辑页「封面」栏直接展示实时联动的卡片预览；相册照片支持「深色柔光 / 浅色柔光」两档字色与渐变；贴纸选择器补齐文字名称。输入“农历八月十五妈妈生日”“腊月廿三小年”等可一键应用农历日期建议。
- **时间换算、进度条与仪式感**　详情页轻点大数字可切换 `天数 / 年月日 / 周数`；倒数日支持可选「进度起始日」并在详情、首页和横条小组件展示阶段进度。当天为生日、纪念日里程碑或目标日时显示庆祝卡片及快捷日签入口。详情与日历支持平板/横屏双栏，日历补充二十四节气、内置节日短名与三色图例，顶栏与设置新增独立「日期计算器」（间隔天数 / 工作日 / 前后推算）。
- **明信片、竖版壁纸与相册直存**　静态明信片升级对齐动态日签设计（封面取色微染纸底、圆形邮戳、波浪戳线与农历行），新增 `9:16` 竖版壁纸，并提供默认关闭的「附带备注」显式开关。Android 10+ 支持一键保存图片和动态日签视频到系统相册（`Pictures/DayIsle` / `Movies/DayIsle`），无需额外存储权限。
- **小组件与效率提升**　方卡（2×2）支持封面插画或照片背景；卡片颜色新增「跟随系统」；清单小组件支持按「全部 / 仅个人 / 倒数日 / 纪念日 / 生日」筛选，拉高时自动显示最多 5 项。新增桌面图标长按快捷方式（新建日子 / 日历 / 提醒日程）、日历与搜索列表长按快捷菜单、设置页上次备份时间提示，以及「最近删除」一键清空。保持零账号、零网络权限与无加密的纯本地轻体验。

## 1.3.0 风景小组件

![在 Android 系统桌面轻点星光，樱花落向湖面](art/dayisle-1.3.webp)

花瓣在风里翻面，飘到湖边时水面泛起一圈涟漪。25 张内置封面各有一段短动画，换成“初雪”会下雪，“雨巷”会飘雨，“午睡”里的小猫会打呼噜。轻点卡片能打开日子，右上角的星光用来重播。上面的动图取自 Android 16 模拟器的系统桌面录屏，为演示循环显示。桌面每次只播一遍。

在 **设置 → 桌面小组件** 选“风景”。已有卡片点右上角“管理”，选择卡片，调整后点“保存小组件”。同签名升级保留原来的日子和封面。每张卡可以单独设置。

| 桌面动效 | 什么时候播放 |
| --- | --- |
| 回到桌面 | 默认选项。系统桌面重新获得窗口焦点时播放一次，也可以点星光 |
| 轻点星光 | 只在按下并松开星光时播放，适合经常解锁、频繁切换应用的人 |
| 静止 | 关闭动画并隐藏星光 |

风景和启用「封面背景」的方卡可以单独换成插画。个人照片、纯色方卡、横条和清单保持静止。全局「设置 → 动效」选「轻柔」或「静止」会一起暂停桌面插画，切回「灵动」会恢复每张卡原先的选择。

不同桌面传递窗口焦点和按压状态的方式有差异。没有自动播放时可以试试星光。系统桌面不支持这些效果时仍能读日期、看天数和打开日子。

![日屿 1.2.0 动态日签示例，樱花、鲸与月、午睡](art/dayisle-1.2.webp)

## 1.2.0 更新

- **25 张插画有了各自的动效**　春日的花瓣飘向湖面，鲸鱼上方有流星划过，猫咪头顶的“Z”慢慢飘散。打开封面后播放一小段，随后画面静止。点详情页右上角的星光可重播。使用自己的照片时不叠加插画动效。
- **首页、详情与日历**　左右拖动封面时，画面、指示点和顶部的颜色随滑动变化。点开日子，封面移动到详情页。切换日历再回来，仍停在刚才那一张。翻月时，周数变化会平滑调整下方列表的位置。
- **跨过零点**　封面从 85 天变成 84 天时，十位留在原位，只有个位向下滚动。归零时换成“就是今天”。应用和桌面预览使用同一份本地日期，按当地下一天的起点更新，适应夏令时和时区切换。
- **三种动效风格**　在“设置 → 动效”选择“灵动”“轻柔”或“静止”。可以滑动预览全部插画，不会改动个人记录。系统关闭动画时使用静止模式，开启省电时自动把灵动降为轻柔。
- **动态日签**　点“分享日子 → 动态日签”，可播放、暂停、拖动进度条和重播。支持保存或分享一段 5 秒、3∶4 的无声 H.264 MP4。程序按编码器能力依次尝试 1080 × 1440（60 帧/秒）、720 × 960（60 帧/秒）及 720 × 960（30 帧/秒）。预览与导出使用同一份绘制代码。制作过程在本机完成，个人备注不会进入画面。原有明信片和横版 PNG 仍可使用。

动图由应用使用示例日子导出的三段视频并排制作。应用内动画会适应屏幕刷新率，保存的 MP4 使用独立的时间轴。

![日屿首页、纪念日与提醒日程的 Android 实际界面](art/dayisle-1.1.jpg)

## 1.1.0 更新

- **首页多封面**　固定多个重要日子，左右滑动查看。在设置的“首页封面”里长按卡片拖动排序，也能一键设为首张。点首页大图底部的指示点也可进入管理页。
- **提醒日程**　点首页铃铛，按时间查看每个日子的下次提醒。一个日子可同时选择多个提前日期和当天，确认前会预览接下来的提醒。
- **纪念日里程碑**　查看近期的整百天、520 天、1314 天和周年。输入任意有效天数，换算公历、农历和星期，给未来的这一天单独建一个倒数。点周年行可直接设置每年提醒。
- **只记月日**　新建生日时可省略出生年份，支持公历和农历普通月。只记月日时不推算年龄或出生天数。输入“2月29日小满的生日”后，点建议即可应用。
- **最近删除**　删除后可以立即撤销，也能在“设置 → 最近删除”里恢复。保留 30 天，过期后下次读取时清理。恢复不会挤掉当前首张封面。

## 封面与桌面

- 新建或编辑日子时，点「封面」旁的「全部 625 张」即可预览。用「按主题挑选」跳转到任意一组。搜索框下可以点选「生日」「水彩」「羊毛毡」等关键词，或组合搜索「刺绣 狐狸」「羊毛毡 春天」。
- 插画小组件将画面、动效和文字分开绘制，底图与动画等比缩放，共用对齐方式。标题和天数分别预留空间，长标题会先省去可选的「距离」。方卡也按原画中主体的位置调整数字宽度和底色渐变。
- 每张风景组件可单独选择封面。同签名覆盖安装后已有的日子、卡片和配色继续有效。应用或系统桌面重新加载后会刷新组件。

[![早期 25 张封面，使用 Android 实际绘制的示例日子](art/collection/gallery.webp)](art/README.md)

## 如何使用

- 点底部加号创建倒数日、纪念日或生日。输入“8月16日去看海”后，点日期建议才会应用，标题保留“去看海”。
- 纪念日默认按过去的完整日数显示。可开启“起始日算第 1 天”。每年纪念不会重置累计天数。详情里可以为即将到来的整百或整千天创建独立倒数。
- 首页长按封面或列表日子，可以编辑、固定、添加到桌面或分享。新固定的日子排在首张。未指定封面时优先显示离今天最近的个人记录。
- 日历支持左右翻月、点年月快速跳转，点选某天后再点加号会带入这一天。设置可切换周一和周日开头。
- 支持公历 1901 年 1 月 1 日至 2100 年 12 月 31 日。每月或每年重复按原日期计算，短月取月末，下一期有对应日期时回到原日。农历按年重复，缺闰月时取同名普通月，小月取月末。
- 选择相册照片后可拖动、缩放调整位置。三种分享样式都不会带出备注。用户主动选择的封面照片会出现在分享图、动态日签和相应风景组件中。

## 桌面组件

从日子详情进入“添加到桌面”，或进入“设置 → 桌面小组件”。在支持应用内添加的启动器上，点底部按钮并通过系统确认。也可长按桌面空白处，在系统小组件列表里找到日屿。若要更新现有组件，进入组件页右上角“管理”，选择卡片，修改后点“保存小组件”。不同启动器的网格大小及操作入口有差异。

**vivo / iQOO** 的系统桌面可以长按空白处，打开“组件”或“原子组件”，滑到列表底部，在“更多组件”或“应用挂件”里找日屿。入口名称会随桌面版本变化，可参考[滴答清单的 VIVO 添加步骤](https://help.dida365.com/articles/6950366960659988480)和[钱迹的 vivo 图解](https://docs.qianjiapp.com/widget/android.html)。

在应用内点“找不到日屿？查看手动添加方法”或“查看添加步骤”，可查看系统识别的组件数量。选择“去桌面手动添加”后，10 分钟内新增的第一张同款组件会沿用当前选择。应用通过新绑定的组件 ID 判断结果。系统已识别组件、桌面接受请求和成功添加分别对应不同状态。

| 样式 | 建议网格 | 内容 |
| --- | --- | --- |
| 风景 | 4 × 2 | 可跟随日子的封面或照片，也可以独立选图 |
| 方卡 | 2 × 2 | 大号天数、图标和日期 |
| 横条 | 4 × 1 | 标题、日期、天数并排显示 |
| 清单 | 4 × 2 | 最近三项即将到来的日期，按行打开详情 |

选择“跟随首页封面”的实例始终显示首页首张，滑动查看和切换分类不改变桌面内容。绑定到指定日子的组件保持自己的选择。除风景外均有云白、海盐和深海三种颜色。每个实例单独保存配置。应用使用标准 Android AppWidget 和 RemoteViews。日期更换、启动器调整尺寸、数据变化及应用回到前台时会刷新。

进程运行时，日屿在当地下一天开始时刷新日期，通知桌面更新，并在运行时监听日期变化。时区和系统时间修改由[系统允许静态接收的广播](https://developer.android.com/develop/background-work/background-tasks/broadcasts/broadcast-exceptions)处理。小组件另有一次[非精确、不会唤醒设备的定时刷新](https://developer.android.com/develop/background-work/services/alarms)，用于进程退出后的补刷。系统休眠、后台限制和桌面策略都可能让刷新延后。无需精确闹钟权限。

## 提醒及备份

- 支持当天和提前 1、2、3、7、14、30 天，同一日子的多个提醒共用一个手机本地时刻。同一日子多条规则落在同一个时刻会合并。首次启用时可按系统提示授权，也可在“设置 → 系统通知”检查。提醒由系统的非精确闹钟调度，休眠、后台限制、强制停止或通知权限都会影响送达。归档后提醒暂停。
- 备份通过系统文档选择器导出到用户选定位置。ZIP 第一项为 `days.json`，其后为 JPEG 封面副本。备份未加密，包含备注，不含最近删除的日子及其独占的照片。换机或卸载前先导出。卸载时本机私有目录会被系统删除。
- 本版可读 1.0.x 的第 1 版备份和 1.1.0 起使用的第 2 版备份。新导出的第 2 版备份不支持导入 1.0.x。导入按 ID 合并缺失记录，保留本机已有个人记录，跳过最近删除中的记录。备份不迁移系统权限、桌面布局和应用显示偏好。上限为 20,000 条记录、32 MiB 元数据、单张照片 4 MiB、封面文件共 512 MiB。导入失败不会提交部分记录。

## 构建

准备 JDK 17、Android SDK Platform 36、Build Tools 35.0.0 和 Platform Tools。用 Android Studio 打开根目录，或通过环境变量 `ANDROID_HOME` 指定 SDK 路径。项目使用 Gradle Wrapper 8.13、AGP 8.11.1、Kotlin 2.2.20。首次构建需要下载构建工具和依赖，已安装的应用可以离线使用。

```sh
./gradlew :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
./gradlew :app:assembleRelease :app:bundleRelease :app:lintRelease
```

调试包使用 `.debug` 后缀，可与正式包共存。输出位于 `app/build/outputs/apk` 和 `app/build/outputs/bundle`。正式构建启用 R8 和资源压缩。私有签名文件不随源码包提供。若要给现有用户分发兼容更新，请在原项目中保留原签名并递增 versionCode。自行创建的新密钥不能覆盖安装现有签名的 APK。

构建时，根目录可放置本地的 `signing.properties`。四个配置项分别为 `storeFile`、`storePassword`、`keyAlias`、`keyPassword`。缺少此文件时 Gradle 生成未签名发布产物。私钥和口令不能提交到仓库或打入公开下载包。

## 动效与性能

**桌面**　构建时由 `buildSrc` 为每幅原画生成独立的原生矢量和两种播放选择器。应用通过 [RemoteViews](https://developer.android.com/reference/android/widget/RemoteViews) 传递资源 ID。[AnimatedStateListDrawable](https://developer.android.com/reference/android/graphics/drawable/AnimatedStateListDrawable) 根据窗口与按压状态触发一次 [AnimatedVectorDrawable](https://developer.android.com/reference/android/graphics/drawable/AnimatedVectorDrawable)。标准速度下每段 3.6 秒，起止帧透明，随后回到原画。重播无需唤醒日屿、逐帧传图、循环刷新或运行常驻服务。

4×2 风景把原画和动画一起居中裁切，铺满桌面分配的空间。2×2 方卡按卡片的短边计算插画大小，上下留给标题、星光和日期，数字及「天」字下方保留接近不透明的底色。日屿为每个正在使用动效的组件保存[布局编号](https://developer.android.com/reference/android/widget/RemoteViews#getLayoutId())和动画资源编号，以便将省电状态变化应用到对应布局。

刷新组件时会检查系统动画与省电状态。日屿进程运行期间也监听设置变化，通过[局部更新](https://developer.android.com/develop/ui/views/appwidgets/advanced)移除或恢复动效层。若进程被冻结或回收，桌面可能暂存上一状态，下次刷新或打开日屿后同步。要始终避免自动播放，请选“轻点星光”或“静止”。

灵动模式下，正在移动的封面、日历和动态日签会在支持的系统上向 [Compose 请求高刷新率](https://developer.android.com/reference/kotlin/androidx/compose/ui/Modifier#preferredFrameRate(androidx.compose.ui.FrameRateCategory))，由系统决定实际帧率。插画按时间推进，离开前台暂停，结束后停止绘制动画层。封面原图在后台解码，按内存预算缓存。

`app/src/main/baseline-prof.txt` 收录启动、翻页、详情、日历、编辑与分享等路径。使用 Android 16 专用模拟器和关闭代码压缩的非调试包，按 [Android Baseline Profile 采集步骤](https://developer.android.com/topic/performance/baselineprofiles/manually-create-measure) 单独采集启动，并对两次日常操作取交集，保留日屿及农历换算代码。正式构建会开启 R8，打包时可用 `profgen dumpProfile` 配合本次生成的 `mapping.txt` 核对优化规则。

## 复现验证

在独立的、可丢弃的 Android 模拟器上运行，将 `ANDROID_SERIAL` 设为这台模拟器的序列号。UI 测试使用调试包并会修改调试包的偏好与测试记录。完整测试需先给调试包开启通知，否则涉及授权的提醒用例会跳过。AlarmJourneyTest 会等待系统实际投递通知，最长约 210 秒。

```sh
./gradlew :app:testDebugUnitTest :app:installDebug
# 仅使用专用模拟器。Android 13 及以上先给调试包开启通知，低版本跳过下一行。
adb -s "$ANDROID_SERIAL" shell pm grant app.dayisle.android.debug android.permission.POST_NOTIFICATIONS
# 运行连接测试时应只连接一台专用测试模拟器。
./gradlew :app:connectedDebugAndroidTest
```

在专用 Android 环境中关闭省电模式，设置系统动画为 1×。`WidgetFramesTest` 检查风景与插画方卡的实际文字像素、播放、复位和重播。常规测试在两种尺寸上抽取新旧作品。下面的 `widgetGallery` 参数支持按范围测试。

| 参数值 | 测试范围 | 保存截图 |
| --- | --- | --- |
| `new` / `third` / `previous` | 第四辑 200 幅 / 第三辑 200 幅 / 第二辑 100 幅 | 否 |
| `chinese` | 第四辑国风精选 161 幅 | 否 |
| `terms` | 二十四节气精选 24 幅 | 否 |
| `grace` / `splendor` / `everyday` / `fantasy` / `world` | 清雅、锦绣、烟火、绮境或漫游 | 否 |
| `romantic` / `ink` / `scifi` / `stars` / `fusion` | 唯美、水墨、科幻、星空或跨界 | 否 |
| `all` | 全部 625 幅 | 否 |
| `true` | 全部 625 幅 | 是 |

仅在需要导出时选 `true`，静止帧和播放帧会写入调试包的 `cache/widget-frames` 与 `cache/square-frames`。

```sh
./gradlew :app:connectedDebugAndroidTest \
  -Pandroid.testInstrumentationRunnerArguments.class=app.dayisle.android.WidgetFramesTest \
  -Pandroid.testInstrumentationRunnerArguments.widgetGallery=new
```

| 位置 | 职责 |
| --- | --- |
| `Days.kt`、`QuickDate.kt`、`Birthday.kt` | 日期、重复、农历换算、只记月日和名称识别 |
| `Store.kt`、`RecentlyDeleted.kt`、`PhotoFrame.kt` | 本地存储、合并备份、最近删除和照片取景 |
| `MainActivity.kt`、`Design.kt` | 导航、界面状态、主题和通用组件 |
| `Home.kt`、`Calendar.kt`、`Editor.kt`、`DatePicker.kt`、`Detail.kt`、`Library.kt` | 主要页面 |
| `HomeCovers.kt`、`CoverOrder.kt` | 首页滑动、管理和拖动排序 |
| `Motion.kt`、`MotionStyle.kt`、`MotionSettings.kt` | 动效偏好、系统状态和插画预览 |
| `CoverMotion.kt`、`ScenePainter.kt`、`SubjectPainter.kt`、`ArtworkCache.kt` | 封面过渡、主体关节、原画纹理、后台解码与缓存 |
| `DayClock.kt`、`NumberRoll.kt` | 当地日期同步与封面数字换日动效 |
| `Milestones.kt`、`MilestonePanel.kt` | 纪念日与生日的天数计算、周年和独立倒数 |
| `Reminders.kt`、`ReminderPage.kt` | 多次提醒的时间计算和提醒日程 |
| `SystemLinks.kt`、`WidgetStudio.kt`、`WidgetArt.kt` | 通知、桌面组件配置和渲染 |
| `WidgetAdd.kt`、`WidgetPlacement.kt` | 系统添加状态和手动添加时的一次性配置 |
| `WidgetMotion.kt`、`buildSrc/src/main/java/dayisle` | 桌面动效模式、系统省电响应及构建时生成的插画轨迹 |
| `Covers.kt`、`CoverCatalog.kt`、`GalleryIndex.kt`、`CoverGallery.kt` | 封面编号、资源、搜索与分组预览 |
| `motion/src/main/java/dayisle/motion`、`art/atlas/subjects` | 关节、材质、遮挡、运动路径和各画的动作编排 |
| `art/atlas/sync-collection.mjs`、`art/atlas/sync-subjects.mjs` | 从原画目录及动作源码同步图库、Android 资源引用和动画数据 |
| `Banner.kt`、`Share.kt` | 风景卡片、明信片、分享与保存 |
| `MotionCard.kt`、`MovieControls.kt`、`CardMovie.kt`、`MovieSurface.kt` | 动态日签绘制、播放控制、离线视频编码 |
| `app/src/test`、`app/src/androidTest` | 本地单元测试和 Android 设备测试 |
| `art`、`app/src/main/assets/licenses` | 图稿与来源说明、第三方许可文本 |

源文件位于 `app/src/main/java/app/dayisle/android`。更多说明见 [美术与字体](art/README.md)。农历边界采用 [lunar-java](https://github.com/6tail/lunar-java) 的月份数据。桌面交互和闹钟调度参考 [AppWidgetManager](https://developer.android.com/reference/android/appwidget/AppWidgetManager)、[组件尺寸适配](https://developer.android.com/develop/ui/views/appwidgets/layouts)和 [Android 闹钟文档](https://developer.android.com/develop/background-work/services/alarms)。动画和导出实现参考 [Compose 共享元素转场](https://developer.android.com/develop/ui/compose/animation/shared-elements)及 [MediaCodec](https://developer.android.com/reference/android/media/MediaCodec)。
