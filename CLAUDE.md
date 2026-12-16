# CLAUDE.md

本文件为 Claude Code 在本仓库工作时提供指引。

## 项目概述

`JavOldDriver.user.js` 是一个单文件 Tampermonkey（油猴）用户脚本，版本 3.10.0，作者 Hobby，仓库 fork 自 `hobbyfang/javOldDriver`（本仓库 `origin` 为 `LRTFK/javOldDriver`，`upstream` 为原仓库）。脚本在多个 JAV 资源站点上注入增强功能：页面重排、无限滚动（瀑布流）、大预览图、磁力链接搜索与 115 离线下载、已阅记录/个人图书馆同步、各站互跳、115/夸克网盘查重、字幕搜索与下载等。

- 无构建步骤、无依赖安装：单个 `.user.js` 文件即产物，直接安装/更新即可生效
- 第三方运行时依赖通过 `@require` 从 CDN 加载：jQuery 2.2.4、Lovefield 2.1.12（IndexedDB ORM）、SweetAlert2 9.17.2
- 全部代码包在一个 IIFE 中，`'use strict'`，`mainRun()` 为入口
- 头部注释包含完整版本更新日志，每次改动需同步更新 `@version` 和日志注释

## 文件结构

- `JavOldDriver.user.js` —— 全部逻辑（约 5000 行）
- `README.md` —— 安装说明
- `115helper_icon_001.jpg` —— 通知图标
- `LICENSE` —— GPL-3.0

### 脚本内部结构（按出现顺序）

- 约 148 行起：常量与全局状态
  - `PREFERRED_MAGNET_PATTERNS`：磁链版本偏好顺序（`[MP4/720p]` > `+++ [FHD]` > `[H265 1080p]` > `[HD 720p]` > `[FHDC]`），`rankByPreferredMagnetOrder()` 负责稳定排序
  - 站点默认域名常量：`BTSOW_DOMAIN`、`JAVDB_DOMAIN`、`TORRENTKITTY_DOMAIN`、`MMTV_DOMAIN`、`JAVLIB_DOMAIN`（`r86m.com`，Cloudflare 绕过/拉取列表与详情信息用）
  - 字幕相关常量：迅雷字幕 API、subtitlecat、简繁字对表
- `Common` 类：配置初始化与设置弹窗、版本比较、GM 请求封装（`request`/`requestBytes`/`requestGM_XHR`）、番号规范化 `getAvCode`、javlib index_cd 解析 `getJavlibIndexCd`、DMM/JavDB 评分抓取、预览图获取（Bing → blogjav → 站内搜索；javstore 备用）、115/夸克网盘查重、已阅缓存、Lovefield schema（`jav_v3` 库 `MyMovie` 表）
- `Subtitle` 类：字幕搜索下载面板（迅雷字幕库 + subtitlecat），简繁识别、格式检测、候选排序、下载保存
- `Jav` 类：各站点主脚本
  - `javlibaryScript()` —— JavLibrary（详情页 + 列表页 + 个人图书馆同步）
  - `javBusScript()` —— JavBus / AVMOO / AVSOX
  - `oneJavScript()` —— OneJAV
  - `jav321Script()` —— JAV321
  - `javDBScript()` —— JavDB
  - `javStoreScript()` —— JavStore
  - `quarkScript()` —— 夸克网盘在线播放页排版
  - 列表同步辅助：`loadData`/`loadPageNumData`/`mergeJson`/`syncSaveData`/`getMovie`/`syncMovie`/`javlibSaveData`
- `thirdparty` 对象：
  - `login115Run()` —— 115.com 上获取并缓存用户 ID
  - `waterfallScrollInit()` —— 各站无限滚动初始化及列表项回调（javlib 已阅标记/补全信息、javbus/javdb 列表改造、onejav 跳转与预览图）
  - `waterfall` —— 瀑布流引擎（队列、滚动/滚轮触发、next 选择器抓取下一页）
  - `nong` —— 磁链搜索模块：`resource_sites`（javdb/btsow/btdig/nyaa/torrentkitty）、`search_engines`、`magnet_table`（表格渲染、复制、115 离线）；渠道优先级由 `site_keys()` 决定（NYAA 优先，可在设置关闭）
- `mainRun()`：`Common.init()` 后按顺序调用各站脚本

## 站点匹配与入口

`mainRun()` 中：

1. `Jav.javStoreScript()` 无条件调用，内部靠 DOM 选择器 `$('.all_page_javstore1 .danhgia_thich').length` 判断
2. 若 `document.title` 匹配 `JAVLibrary|JavBus|AVMOO|AVSOX` 或页脚含 `JavBus`，则调用 `Jav.javlibaryScript()` 和 `Jav.javBusScript()`（两者内部再按 title 二次判断）
3. 依次调用 `oneJavScript()`、`jav321Script()`、`javDBScript()`、`quarkScript()`，均按 title 或 DOM 特征判断
4. `login115Run()` 仅在 `115.com` 域名生效

`@include` 匹配的域名/站点：

- javlibrary.com、javlib.com、o83h.com、r86m.com（JavLibrary 及镜像）
- javbus.com、`www.*bus*`、`www.*javsee*`、`www.*seejav*`
- onejav.com、avsox.*、jav321.com/video/*、javdb*.com、javstore.*、avmoo.*、tellme.pw/avmoo
- 115.com、`*.quark.cn/list*`、`www.*dmm*`

## 各站能力对照

| 站点 | 页面重排 | 瀑布流 | 预览大图 | 磁链（挊） | 115/夸克查重 | DMM/JavDB 评分 | 字幕下载 | 已阅缓存 | 其他 |
|---|---|---|---|---|---|---|---|---|---|
| JavLibrary | 详情页/列表 | 支持（列表页，Cloudflare 限速补信息） | 详情页原生样张缩放浮层 + blogjav 1080p 追加 | 支持，内嵌表格 | 支持，且命中后自动标记 Library 的 owned | 支持（DMM 用样张 URL 提取 dmmId，JavDB 用番号） | 支持 | 支持（Lovefield + 个人图书馆同步 + GM 缓存） | 个人图书馆 wanted/watched/owned 同步、列表排序/筛选、FC2/VR 菜单 |
| JavBus/AVMOO/AVSOX | 支持 | 支持 | 支持（blogjav/javstore 备用） | 支持；详情页给原生磁链表加复制/离线列 | 支持 | 支持（DMM 仅部分条件，JavDB 总是查） | 支持 | 仅详情页写入 GM 缓存，列表标色 | 站内磁链表改造、javlib/javstore 跳转 |
| OneJAV | 列表布局调整 | 支持 | 列表项有预览图 | 无 | 无 | 无 | 无 | 无 | 列表项加 JavLib 跳转链接（FC2 跳过） |
| JAV321 | 支持 | 无 | 详情页有预览图 | 详情页磁链表加复制/离线、不搜外部磁链 | 支持 | 无 | 支持 | 仅详情页写入 GM 缓存 | — |
| JavDB | 列表/详情排版 | 支持 | 无 | 详情页已有磁链加 115 离线按钮（不搜外部） | 支持（仅详情页） | 自身评分用于列表排序 | 支持 | 详情页写入 GM 缓存，列表标色 | 列表评分/评分人数排序、屏蔽评分人数、站内互跳标签 |
| JavStore | 详情页改造 | 无 | 列表页大图 | 支持（详情页） | 无 | 无 | 支持 | 详情页写入 GM 缓存 | 在线预览链接 |
| 夸克网盘 | 视频详情页排版 | 无 | 无 | 无 | 无 | 无 | 无 | 无 | — |
| 115.com | 无 | 无 | 无 | 无 | 无 | 无 | 无 | 无 | 缓存 user_id 供离线接口用 |

## 关键实现说明

### 磁链搜索（挊 / nong）
- `searchMagnetRun()` 按 URL 正则匹配当前站点（`thirdparty.nong.main` 的 jav/javbus/javlibrary/javstore 四个分支），提取番号后渲染磁链表，默认查 NYAA（`search_index` 存储当前渠道域名）
- 磁链排序受设置 `preferred_sort` 控制；标题截断 80 字符
- 115 离线：取 `magnet.substr(0, 60)` 暂存，先请求 `115.com/?ct=offline&ac=space` 拿 sign/time，再 POST `add_task_url`；成功后 3 秒刷新页面
- 注意：`javlibaryScript` 详情页通过 `thirdparty.nong.searchMagnetRun()` 注入，依赖 `getAvidAndChgPage()` 写入的 `#avid[avid]`（新网址格式下 `#video_id .text` 可能没有 avid 属性）

### 字幕下载（Subtitle）
- 入口由 `Subtitle.mount(avid, {style, anchors})` 注入，各站传入不同的 `style`（`javlib`/`javbus`/`javdb`/`jav321`/`javstore`）与锚点
- 同时搜迅雷字幕库与 subtitlecat（可分别由 `subtitle_button`、`subtitlecat_enable` 开关控制）
- 番号变体经 `buildVariants` 生成，候选经 `rankCandidates` 排序（格式权重 srt > ass > ssa > vtt > sub，语言权重 zh-CN > zh-TW > unknown）
- 下载走 `requestBytes`，校验大小（≤5MB）、格式、中文特征后通过 blob 保存

### 预览大图
- `Common.addAvImg` 先查 blogjav（Bing 搜索 → 失败回退站内搜索），再 HEAD 校验，失效则回退 javstore（`temp_img_url_${avid}` 暂存 GM）
- JavLibrary 详情页不再调用 `addAvImg`，而是把原生 `.previewthumbs>img` 改为点击打开缩放浮层（`#jav-preview-overlay`，支持滚轮/按钮缩放、拖动、Esc/点击关闭），并追加 blogjav 1080p 封面
- `sampleLinkRe` 在捕获阶段拦截指向 `pics.dmm.co.jp/digital/video/` 或 `cf.javfree.me` 的外链，防止点击跳转

### JavLibrary 个人数据同步
- 使用 Lovefield IndexedDB（`jav_v3`，版本 5）的 `MyMovie` 表，主键 `index_cd`
- 首次登录 javlibrary 且未同步过时，抓取 `mv_wanted`/`mv_watched`/`mv_owned` 全部分页（`/cn/<page>.php?&sort=added&page=N`），合并去重写入数据库，按域名记录 `_stepOne_V3`/`_stepTwo_V3`/`_doDataSyncStepAll_V3` 标记
- 列表项通过 `index_cd` 查库，已阅标色/过滤；已同步且库中有完整信息的直接展示演员/日期/评分，否则入队请求 `https://${JAVLIB_DOMAIN}/ja/?v=<index_cd>` 并间隔 800ms（规避 Cloudflare）
- 详情页打开后会调用 `javlibSaveData` 记录已阅，并用 `Common.getAvCode` 处理番号后同时写入 GM 缓存

### 站点数据抓取
- DMM 评分：`getDmmData` 带 `Accept-Language: ja-JP` 与 `cookie: age_check_done=1` 突破地区/年龄限制，解析 `.d-review__average strong` 等
- JavDB 评分：`getJavDbData` 请求 `https://${javdb_url}/search?f=all&q=...`
- 115 查重：`search115Data` 构造多种番号写法并请求 `webapi.115.com/files/search`，要求 `row.play_long` 且文件名匹配
- 夸克查重：`searchQuarkData` 请求 `drive.quark.cn/1/clouddrive/file/search`，要求有 `duration` 与文件名匹配

## 配置项（GM 存储）

设置面板由菜单命令「设置」打开，主要键值：

- `scroll_status`：瀑布流开关（默认 1）
- `nyaa_first`：磁链 NYAA 优先（默认 1）；升级时若未迁移过会一次性把 `search_index` 设为 nyaa 域名
- `preferred_sort`：磁链版本偏好排序（默认 1）
- `subtitle_button` / `subtitlecat_enable`：字幕入口/字幕猫开关
- 各站域名：`javdb_url`、`btsow_url`、`btdig_url`、`nyaa_url`、`torrentkitty_url`、`javlib_url`、`javbus_url`、`avsox_url`（版本升级时会被重置为默认常量，**新增域名配置时注意此逻辑**）
- `search_index`：当前磁链搜索渠道的域名
- `jav_user_id`：115 用户 ID

## 修改注意事项

- 新增/修改版本时：更新头部 `@version`、补充版本日志注释（格式 `// vX.Y.Z  说明`）
- `@include` 新增站点时同步检查 `mainRun()` 与对应 `*Script()` 的 title/DOM 条件
- 当前代码风格为 ES6 + jQuery，保持与周围代码一致（4 空格缩进、单引号与双引号混用情况较普遍，跟随所在函数）
- 全局存在对 `document.title` 的匹配依赖；部分选择器（如 JavLibrary 的 `#video_id`、`.previewthumbs`、`.header` 等）随站点改版易失效，修改时优先使用兼容回退
- 调试时可在浏览器控制台查看大量 `console.log` 输出（请求 URL、番号、解析结果）
- JavDB 详情块条件 `if ($("div.video-detail"))` 永远为真（jQuery 对象），实际靠内部 `AVID` 判空，改动时留意
- 提交遵循 Conventional Commits 中文提交信息，不带协作者署名；当前分支 `feature/magnet-preference`
