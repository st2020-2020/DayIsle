# 日屿 DayIsle

日屿是一款原生 Android 纪念日应用。记下生日、旅行和相遇的日子，在首页、日历和桌面上查看还有几天，或已经一起走过多久。应用不需要账号，不申请网络权限。个人日子、备注和封面照片都保存在本机。

版本为 1.1.0，versionCode 为 3，正式包名为 `app.dayisle.android`。最低 API 26，编译和目标 API 36。界面使用 Kotlin、Jetpack Compose 和 Material 3，数据保存在应用私有 SQLite 数据库。

![日屿 1.1.0 首页、纪念日与提醒日程的 Android 实际界面](art/dayisle-1.1.jpg)

## 1.1.0 更新

- **首页多封面**　固定多个重要日子，左右滑动查看。在设置的“首页封面”里长按卡片拖动排序，也能一键设为首张。点首页大图底部的指示点也可进入管理页。
- **提醒日程**　点首页铃铛，按时间查看每个日子的下次提醒。一个日子可同时选择多个提前日期和当天，确认前会预览接下来的提醒。
- **纪念日里程碑**　查看近期的整百天、520 天、1314 天和周年。输入任意有效天数，换算公历、农历和星期，给未来的这一天单独建一个倒数。点周年行可直接设置每年提醒。
- **只记月日**　新建生日时可省略出生年份，支持公历和农历普通月。只记月日时不推算年龄或出生天数。输入“2月29日小满的生日”后，点建议即可应用。
- **最近删除**　删除后可以立即撤销，也能在“设置 → 最近删除”里恢复。保留 30 天，过期后下次读取时清理。恢复不会挤掉当前首张封面。

## 封面与桌面

- 日屿、光影、东方、手作、画报共 25 张离线封面。在新建或编辑日子的“封面”栏点“全部 25 张”，可以用自己的标题、日期和天数预览效果。选中后点“使用这张封面”，再保存日子。
- Android 12 以上的风景组件分层显示封面和文字。调整网格时，图片按比例裁切，文字独立等比缩放。旧系统等比显示已合成的圆角卡片。
- 每张风景组件可单独选择封面。同签名覆盖安装后已有的日子、卡片和配色继续有效。应用或系统桌面重新加载后会刷新组件。

[![日屿的 25 张封面，使用 Android 实际绘制的示例日子](art/collection/gallery.webp)](art/README.md)

## 如何使用

- 点底部加号创建倒数日、纪念日或生日。输入“8月16日去看海”后，点日期建议才会应用，标题保留“去看海”。
- 纪念日默认按过去的完整日数显示。可开启“起始日算第 1 天”。每年纪念不会重置累计天数。详情里可以为即将到来的整百或整千天创建独立倒数。
- 首页长按封面或列表日子，可以编辑、固定、添加到桌面或分享。新固定的日子排在首张。未指定封面时优先显示离今天最近的个人记录。
- 日历支持左右翻月、点年月快速跳转，点选某天后再点加号会带入这一天。设置可切换周一和周日开头。
- 支持公历 1901 年 1 月 1 日至 2100 年 12 月 31 日。每月或每年重复按原日期计算，短月取月末，下一期有对应日期时回到原日。农历按年重复，缺闰月时取同名普通月，小月取月末。
- 选择相册照片后可拖动、缩放调整位置。明信片和横版图片都不会带出备注。用户主动选择的封面照片会出现在分享图和相应风景组件中。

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

选择“跟随首页封面”的实例始终显示首页首张，滑动查看和切换分类不改变桌面内容。绑定到指定日子的组件保持自己的选择。除风景外均有云白、海盐和深海三种颜色。每个实例单独保存配置。应用使用标准 Android AppWidget 和 RemoteViews。日期更换、启动器调整尺寸、数据变化及应用回到前台时会刷新。系统休眠时跨日刷新可能延后。

## 提醒及备份

- 支持当天和提前 1、2、3、7、14、30 天，同一日子的多个提醒共用一个手机本地时刻。同一日子多条规则落在同一个时刻会合并。首次启用时可按系统提示授权，也可在“设置 → 系统通知”检查。提醒由系统的非精确闹钟调度，休眠、后台限制、强制停止或通知权限都会影响送达。归档后提醒暂停。
- 备份通过系统文档选择器导出到用户选定位置。ZIP 第一项为 `days.json`，其后为 JPEG 封面副本。备份未加密，包含备注，不含最近删除的日子及其独占的照片。换机或卸载前先导出。卸载时本机私有目录会被系统删除。
- 本版可读 1.0.x 的第 1 版备份和 1.1.0 的第 2 版备份。新导出的第 2 版备份不支持导入旧版应用。导入按 ID 合并缺失记录，保留本机已有个人记录，跳过最近删除中的记录。备份不迁移系统权限、桌面布局和应用显示偏好。上限为 20,000 条记录、32 MiB 元数据、单张照片 4 MiB、封面文件共 512 MiB。导入失败不会提交部分记录。

## 构建

准备 JDK 17、Android SDK Platform 36、Build Tools 35.0.0 和 Platform Tools。用 Android Studio 打开根目录，或通过环境变量 `ANDROID_HOME` 指定 SDK 路径。项目使用 Gradle Wrapper 8.13、AGP 8.11.1、Kotlin 2.2.20。首次构建需要下载构建工具和依赖，已安装的应用可以离线使用。

```sh
./gradlew :app:assembleDebug :app:testDebugUnitTest :app:lintDebug
./gradlew :app:assembleRelease :app:bundleRelease :app:lintRelease
```

调试包使用 `.debug` 后缀，可与正式包共存。输出位于 `app/build/outputs/apk` 和 `app/build/outputs/bundle`。正式构建启用 R8 和资源压缩。私有签名文件不随源码包提供。若要给现有用户分发兼容更新，请在原项目中保留原签名并递增 versionCode。自行创建的新密钥不能覆盖安装现有签名的 APK。

构建时，根目录可放置本地的 `signing.properties`。四个配置项分别为 `storeFile`、`storePassword`、`keyAlias`、`keyPassword`。缺少此文件时 Gradle 生成未签名发布产物。私钥和口令不能提交到仓库或打入公开下载包。

## 复现验证

在独立的、可丢弃的 Android 模拟器上运行，将 `ANDROID_SERIAL` 设为这台模拟器的序列号。UI 测试使用调试包并会修改调试包的偏好与测试记录。完整测试需先给调试包开启通知，否则涉及授权的提醒用例会跳过。AlarmJourneyTest 会等待系统实际投递通知，最长约 210 秒。

```sh
./gradlew :app:testDebugUnitTest :app:installDebug
# 仅使用专用模拟器。Android 13 及以上先给调试包开启通知，低版本跳过下一行。
adb -s "$ANDROID_SERIAL" shell pm grant app.dayisle.android.debug android.permission.POST_NOTIFICATIONS
# 运行连接测试时应只连接一台专用测试模拟器。
./gradlew :app:connectedDebugAndroidTest
```

| 位置 | 职责 |
| --- | --- |
| `Days.kt`、`QuickDate.kt`、`Birthday.kt` | 日期、重复、农历换算、只记月日和名称识别 |
| `Store.kt`、`RecentlyDeleted.kt`、`PhotoFrame.kt` | 本地存储、合并备份、最近删除和照片取景 |
| `MainActivity.kt`、`Design.kt` | 导航、界面状态、主题和通用组件 |
| `Home.kt`、`Calendar.kt`、`Editor.kt`、`DatePicker.kt`、`Detail.kt`、`Library.kt` | 主要页面 |
| `HomeCovers.kt`、`CoverOrder.kt` | 首页滑动、管理和拖动排序 |
| `Milestones.kt`、`MilestonePanel.kt` | 纪念日与生日的天数计算、周年和独立倒数 |
| `Reminders.kt`、`ReminderPage.kt` | 多次提醒的时间计算和提醒日程 |
| `SystemLinks.kt`、`WidgetStudio.kt`、`WidgetArt.kt` | 通知、桌面组件配置和渲染 |
| `WidgetAdd.kt`、`WidgetPlacement.kt` | 系统添加状态和手动添加时的一次性配置 |
| `CoverCatalog.kt`、`CoverGallery.kt` | 封面索引、预览和分组选择 |
| `Banner.kt`、`Share.kt` | 绘制风景卡片、明信片和导出 PNG |
| `app/src/test`、`app/src/androidTest` | 本地单元测试和 Android 设备测试 |
| `art`、`app/src/main/assets/licenses` | 图稿与来源说明、第三方许可文本 |

源文件位于 `app/src/main/java/app/dayisle/android`。更多说明见 [美术与字体](art/README.md)。农历边界采用 [lunar-java](https://github.com/6tail/lunar-java) 的月份数据。桌面交互和闹钟调度参考 [AppWidgetManager](https://developer.android.com/reference/android/appwidget/AppWidgetManager)、[组件尺寸适配](https://developer.android.com/develop/ui/views/appwidgets/layouts)和 [Android 闹钟文档](https://developer.android.com/develop/background-work/services/alarms)。
