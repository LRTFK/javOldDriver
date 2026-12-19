# CLAUDE.md

本文件为 Claude Code 在本仓库工作时提供指引。

## 项目概述

`JavOldDriver-JavLibrary.user.js` 是一个单文件 Tampermonkey（油猴）用户脚本，名称「JAV老司机（JavLibrary版）」，版本 `2026.12.19.13`（日期版本），作者 Hobby，仓库 fork 自 `hobbyfang/javOldDriver`（本仓库 `origin` 为 `LRTFK/javOldDriver`，`upstream` 为原仓库）。脚本使用独立的 `@name`/`@namespace`、更新地址与存储空间（IndexedDB `javlibrary_v3`、GM 键统一 `javlib_` 前缀），可与原版脚本并存且互不覆盖，后续独立维护更新。当前版本**仅支持 JavLibrary 站点**，在 JavLibrary 详情页、列表页、个人图书馆页面注入增强功能：页面重排、无限滚动（瀑布流）、样张放大浮层与 blogjav 封面、磁力链接搜索与 115 离线下载、已阅记录与个人图书馆同步、DMM/JavDB 评分、字幕搜索与下载等。

- 无构建步骤、无依赖安装：单个 `.user.js` 文件即产物，直接安装/更新即可生效
- 第三方运行时依赖通过 `@require` 从 CDN 加载：jQuery 2.2.4、Lovefield 2.1.12（IndexedDB ORM）、SweetAlert2 9.17.2
- 全部代码包在一个 IIFE 中，`'use strict'`，`mainRun()` 为入口
- 头部注释包含完整版本更新日志，每次改动需同步更新 `@version` 和日志注释

## 修改范围约束（重要）

- **只允许修改 JavLibrary 相关的逻辑与样式**（`Jav.javlibaryScript`、JavLibrary 的瀑布流回调 `setJavlibCallback`、JavLibrary 详情页/列表页专用部分，以及被其独占使用的公共方法）。
- 其他站点（JavBus/AVMOO/AVSOX、OneJAV、JAV321、JavDB、JavStore、夸克网盘、115）的专属脚本、入口与配置已在 v3.11.0 移除，不再恢复或修改。
- JavLibrary 页面上的跨站链接/数据查询属于 JavLibrary 功能（如 JavBus/JavStore 跳转、JavDB 评分、DMM 评分、磁链搜索源），可以继续修改。
- 用户可能已在本地/分支上直接修改代码，动手前先 `git status`/`git diff`/`git log` 查看最新改动，禁止回退或覆盖用户改动。

## 文件结构

- `JavOldDriver-JavLibrary.user.js` —— 全部逻辑（约 4000 行）
- `CLAUDE.md` —— 本说明
- `README.md` —— 安装说明
- `115helper_icon_001.jpg` —— 通知图标
- `LICENSE` —— GPL-3.0

### 脚本内部结构（按出现顺序）

- 常量与全局状态
  - `PREFERRED_MAGNET_PATTERNS`：磁链版本偏好顺序（`[H265 1080p]` > `[MP4/720p]` > `+++ [FHD]` > `[HD 720p]` > `[FHDC]`），`rankByPreferredMagnetOrder()` 负责稳定排序
  - 默认域名常量：`BTSOW_DOMAIN`、`JAVDB_DOMAIN`、`TORRENTKITTY_DOMAIN`、`MMTV_DOMAIN`
  - 字幕相关常量：迅雷字幕 API、subtitlecat、简繁字对表
- `Common` 类：配置初始化与设置弹窗、版本比较、GM 请求封装（`request`/`requestBytes`/`requestGM_XHR`）、番号规范化 `getAvCode`、javlib index_cd 解析 `getJavlibIndexCd`、DMM/JavDB 评分抓取、FANZA 预览视频直链获取 `getFanzaPreviewVideo`、blogjav 封面/预览图获取、已阅缓存、Lovefield schema（`javlibrary_v3` 库 `MyMovie` 表）
- `Subtitle` 类：字幕搜索下载面板（迅雷字幕库 + subtitlecat），简繁识别、格式检测、候选排序、下载保存
- `Jav` 类：JavLibrary 主脚本与数据同步
  - `javlibaryScript()` —— JavLibrary 详情页 + 列表页 + 个人图书馆同步
  - `waterfallButton()` —— 瀑布流开关按钮
  - `getAvidAndChgPage()` —— 详情页番号提取与点击复制改造
  - `getMovie()` / `syncMovie()` / `loadData()` / `loadPageNumData()` / `mergeJson()` / `syncSaveData()` / `uniqueArray()` —— 已阅记录与个人图书馆同步
- `thirdparty` 对象：
  - `waterfallScrollInit()` —— JavLibrary 无限滚动初始化与列表回调（已阅标色/详情补全/过滤/排序属性）
  - `waterfall` —— 瀑布流引擎（队列、滚动/滚轮触发、next 选择器抓取下一页）
  - `nong` —— 磁链搜索模块：`main.javlibrary` 站点适配、`resource_sites`（javdb/btsow/btdig/nyaa/torrentkitty 磁链源）、`search_engines`、`magnet_table`（表格渲染、复制、115 离线）；渠道优先级由 `site_keys()` 决定（NYAA 优先，可在设置关闭）
- `mainRun()`：`Common.init()` 后，标题匹配 `JAVLibrary` 时注入公共样式并调用 `Jav.javlibaryScript()`

## 加载条件

`@include` 仅匹配 JavLibrary 域名：

- `*://*javlibrary.com/*`
- `*://*javlib.com/*`

## JavLibrary 功能说明

### 详情页
- `getAvidAndChgPage()` 提取番号，给 `#avid` 写入 `avid` 属性并支持点击复制
- 移除页面 iframe；把原生 `.previewthumbs>img` 改为点击打开缩放浮层 `#jav-preview-overlay`（滚轮/按钮缩放 0.2–5 倍、拖动、单击/遮罩/Esc 关闭）；在捕获阶段拦截指向 `pics.dmm.co.jp/digital/video/` 或 `cf.javfree.me` 的外链点击
- 异步向 blogjav 取 1080p 封面与普通封面，按同样式追加到样张行末尾（复用浮层；`alt` 分别为「1080p 封面」「封面」）
- 页面重排：将 `#video_jacket_info`、`#video_favorite_edit` 移到标题下方左栏（`#hobby_div_left`，最小宽度 60%）
- 注入「挊」磁链搜索表格（`thirdparty.nong.searchMagnetRun()`）
- 演员条 `#video_cast` 下方自上而下依次为：「DMM评价」「JAV跳转」（JavStore、JavBus）「在线预览」（missav、blogjav、7mmtv、supjav、预览视频下载）「字幕下载」
- 「在线预览」行末的「预览视频」「预览视频下载」按钮：从首张样张 URL 提取 `dmmId`（失败用 `avIdToDmmId` 兜底），请求 FANZA GraphQL 取预告片签名直链（悬停预取）；「预览视频」在当前窗口的 `#jav-preview-video-overlay` 浮层 `<video>` 播放，工具栏支持「新窗口预览」和关闭，Esc/点击遮罩关闭；「预览视频下载」通过 `requestBytes` 整包取回后 Blob 保存为 `<番号>_preview.mp4`（超时 300 秒）
- 若存在样张，从首张样张 URL 提取 `dmmId`（失败回退 `avIdToDmmId`）并异步请求 DMM 评分填入「DMM评价」；同时异步请求 JavDB 评分，插入 `#video_favorite_edit` 内与现有内容同行显示
- `Subtitle.mount` 以 `#video_webplayer` 为锚点，把字幕下载入口插在「在线预览」下方
- 把「想看」按钮文案改为「放弃了」；去掉标题文字上的超链接

### 列表页
- 针对 `bestrated` 等列表 URL 注入筛选链接：只看当前月份/近两个月、不看我阅览过（上个月/全部）；对 `vl_newrelease`/`vl_update`/`vl_genre`/`vl_mostwanted` 注入「只看 7/8/9 分以上」
- 注入瀑布流开关、「按【VR】+评分排序」、「按时间排序」按钮
- 每个列表项（`vid_<index_cd>`）先查 Lovefield：已阅则标色（`filterMyBrowse` 模式下删除项）；库里有 `is_sync` 记录时直接用已有演员/日期/评分渲染，否则（或仅 GM 缓存）入队请求 `https://<当前域名>/ja/?v=<index_cd>`，解析 `#video_cast .text .star a`、`#video_date .text`、`#video_review .text .score`，每项间隔 800ms 规避 Cloudflare，必要时 `syncMovie` 写回数据库
- 列表项扩展信息显示红色日期和评分（评分加随机小数避免 10 分整值）；近两个月内容在 bestrated 页加浅黄背景，VR 标题黑底白字

### 个人图书馆同步
- 使用 Lovefield IndexedDB（`javlibrary_v3`，版本 5）的 `MyMovie` 表，主键 `index_cd`
- 首次登录 javlibrary 且该域名未同步过时，以 7 并发队列抓取 `mv_wanted`/`mv_watched`/`mv_owned` 全部分页（`/cn/<page>.php?&sort=added&page=N`），合并去重写入数据库；按域名记录 `_stepOne_V3`/`_stepTwo_V3`/`_doDataSyncStepAll_V3` 标记避免重复同步

## 关键实现说明

### 磁链搜索（挊 / nong）
- 仅保留 `main.javlibrary` 站点分支：URL 正则兼容旧 `?v=javxxxx` 与新 `/javxxxx.html`，番号依次从 `#video_id .text[avid]`、`#avid`、文本回退解析，经 `getAvCode` 规范化
- 默认查 NYAA（`search_index` 存当前渠道域名），可切换 javdb/btsow/btdig/torrentkitty；标题截断 80 字符
- 磁链排序受设置 `preferred_sort` 控制
- 115 离线：取 `magnet.substr(0, 60)` 暂存，先请求 `115.com/?ct=offline&ac=space` 拿 sign/time，再 POST `add_task_url`；成功后 3 秒刷新页面。`jav_userID` 从 GM `jav_user_id` 读取（旧的 115.com 登录缓存脚本已移除）

### 字幕下载（Subtitle）
- 入口由 `Subtitle.mount(avid, { style: 'javlib', anchors })` 注入，开关由 `subtitle_button`、`subtitlecat_enable` 控制
- 番号变体经 `buildVariants` 生成，候选经 `rankCandidates` 排序（格式权重 srt > ass > ssa > vtt > sub，语言权重 zh-CN > zh-TW > unknown）
- 下载走 `requestBytes`，校验大小（≤5MB）、格式、中文特征后通过 blob 保存

### 预览图与封面
- `Common.getBlogJavPreviewImages(avid)` 直接使用 blogjav.net 站内搜索（`/?s=<番号>`）定位文章，解析文章内图片，一次返回 `{ hdCover, cover, lastSample }`
- 解析兼容 pixhost / imagetwist / javfree，`normalize` 转换缩略图地址为大图
- `sampleLinkRe` 在捕获阶段拦截指向 DMM/javfree 的外链点击，防止跳转

### 站点数据抓取
- DMM 评分：`getDmmData` 带 `Accept-Language: ja-JP` 与 `cookie: age_check_done=1` 突破地区/年龄限制，解析 `.d-review__average strong` 等
- JavDB 评分：`getJavDbData` 请求 `https://${javdb_url}/search?f=all&q=...`
- 预览视频（预告片）来源：FANZA 内部 GraphQL `POST https://api.video.dmm.co.jp/graphql`（仅需 `Content-Type: application/json`），查询 `ppvContent(id: <dmm cid>) { sample2DMovie { highestMovieUrl } sampleVRMovie { highestMovieUrl } }`，返回带签名的 MP4 直链（域名 `tencc3001.dmm.co.jp`，非日本 IP 直连返回 403，需代理）。cid 先取样张图/补零 cid 直查，查不到时用 `legacySearchPPV(queryWord: 补零 cid)` 搜索候选并校验 `makerContentId`（覆盖 SOD 等带发行商前缀的 cid，如 `STARS-141` → `1stars00141`）；请求失败自动重试一次。JavDB 预告片需登录且为 HLS，JavBus/blogjav 无视频直链，故不采用

### 网络访问与代理
- 调研或验证时若目标站点无法访问（Cloudflare/DMM 地区限制等），先尝试本地代理 `http://127.0.0.1:7890`（如 `curl -x http://127.0.0.1:7890 <url>`）；脚本内 `SUBTITLE_PROXY_HINT = '127.0.0.1:7890'` 与此一致
- 实测直连不通、经该代理可访问的站点：JavDB、DMM/FANZA（`api.video.dmm.co.jp`、`tencc3001.dmm.co.jp`）、7mmtv、supjav、missav；blogjav 直连与代理均可访问

## 配置项（GM 存储）

设置面板由菜单命令「设置」打开。脚本正文统一通过 `gmGet`/`gmSet` 访问 GM 存储，实际键名均带 `javlib_` 前缀，避免与原版脚本冲突。主要键值（以下为不含前缀的逻辑键名）：

- `scroll_status`：瀑布流开关（默认 1）
- `nyaa_first`：磁链 NYAA 优先（默认 1）；升级时若未迁移过会一次性把 `search_index` 设为 nyaa 域名
- `preferred_sort`：磁链版本偏好排序（默认 1）
- `subtitle_button` / `subtitlecat_enable`：字幕入口/字幕猫开关
- 域名配置：`javdb_url`、`javbus_url`、`btsow_url`、`btdig_url`、`nyaa_url`、`torrentkitty_url`（版本升级时会被重置为默认常量，**新增域名配置时注意此逻辑**）
- `search_index`：当前磁链搜索渠道的域名
- `jav_user_id`：115 用户 ID

## 修改注意事项

- 新增/修改版本时：更新头部 `@version`（日期版本格式 `YYYY.MM.DD`，同日多次更新可追加 `.N`，如 `2026.12.19.1`）、补充版本日志注释（格式 `// YYYY.MM.DD[.N] 说明`，历史 vX.Y.Z 日志保留）
- 保持与周围代码一致的 ES6 + jQuery 风格（4 空格缩进）
- 全局存在对 `document.title` 的匹配依赖；部分选择器（如 `#video_id`、`.previewthumbs`、`.header` 等）随站点改版易失效，修改时优先使用兼容回退
- 调试时可在浏览器控制台查看大量 `console.log` 输出（请求 URL、番号、解析结果）
- 已知遗留问题：个人图书馆同步与列表补全中的 `href.split("=")[1]` / `finalUrl.split("=")[1]` 仅兼容旧 `?v=javxxxx` 链接格式
- 提交遵循 Conventional Commits 中文提交信息，不带协作者署名
