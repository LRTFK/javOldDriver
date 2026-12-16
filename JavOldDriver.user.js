// ==UserScript==
// @name         JAV老司机
// @namespace    https://sleazyfork.org/zh-CN/users/25794
// @version      3.11.0
// @supportURL   https://sleazyfork.org/zh-CN/scripts/25781/feedback
// @source       https://github.com/hobbyfang/javOldDriver
// @description  JAV老司机（JavLibrary 专用）。拥有高效浏览Jav的页面排版，JAV高清预览大图，JAV列表无限滚动自动加载，合成“挊”的自动获取JAV磁链接，一键自动115离线下载，番号详情页一键搜索/保存中文字幕。。。。没时间解释了，快上车！
// @author       Hobby

// @require      https://lib.baomitu.com/jquery/2.2.4/jquery.min.js
// @require      https://lib.baomitu.com/lovefield/2.1.12/lovefield.min.js
// @require      https://lib.baomitu.com/limonte-sweetalert2/9.17.2/sweetalert2.all.min.js
// @require      https://cdn.jsdelivr.net/npm/jquery@2.2.4/dist/jquery.min.js
// @require      https://cdn.jsdelivr.net/npm/lovefield@2.1.12/dist/lovefield.min.js
// @require      https://cdn.jsdelivr.net/npm/sweetalert2@9.17.2/dist/sweetalert2.all.min.js
// @resource     icon https://cdn.jsdelivr.net/gh/hobbyfang/javOldDriver@master/115helper_icon_001.jpg

// javlib主要有码jav资源、排行榜、点评，最新地址在github.com/javlibcom
// @include      *://*javlibrary.com/*
// @include      *://*javlib.com/*
// @include      *://*o83h.com/*
// @include      *://*r86m.com/*

// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_notification
// @grant        GM_setClipboard
// @grant        GM_getResourceURL
// @grant        GM_registerMenuCommand
// @grant        GM_info
// @grant        GM_openInTab

// @connect      *
// @copyright    hobby 2016-12-18
// @license      GPL-3.0
// @compatible   chrome V52+ & Tampermonkey

// 大陆用户推荐Chrome(V52+) + Tampermonkey（必须扩展） + Clash/V2ray(代理) + Proxy SwitchyOmega（扩展）的环境下配合使用。
// 上车请使用chrome浏览器，其他浏览器的问题本人不支持发现和修复相关问题。

// 注意:2.0在每个版本号更新后,javlibrary每个不同域名站点在登录javlibrary的情况下，都会分别首次运行此脚本。
// 根据电脑性能及访问网速情况不同,正常能在1分钟以内(以5000个车牌量为例)缓存个人数据到本地浏览器中.
// 此目的用于过滤个人已阅览过的内容提供快速判断,目前个人图书馆账号的想要、看过、拥有及最新浏览过的番号为已阅数据依据。
// 目前在同步过程中如果浏览器当前页面不在javlibrary站点或者浏览器在后台,同步会被暂停或中止,需注意.
// 如果不登录javlibrary或同版本号已经同步过,就不会运行同步,那么则无此影响.

// 油猴脚本技术交流：https://t.me/+TgfN6vLVRew7aMWt

// 已知问题：javlib加了Cloudflare防御，目前更新版本利用新网址列表功能已经复活8成以上，代价是2秒左右刷新一个列表的番号。目前只能这样了。
//          如有更优方案，可留言反馈。另外blogjav站已经能访问了，但新番号基本无预览图了，就做一个备用预览大图源吧。

// v3.11.0 仅保留 JavLibrary 站点功能，移除其他站点脚本、入口与相关配置。
// v3.10.1 javlib 样张行追加 blogjav 普通封面（如 PRED-913.jpg），与 1080p 封面同款式。
// v3.10.0 番号详情页新增“字幕下载”按钮：迅雷字幕库 + subtitlecat 搜索，自动识别简繁与格式，直接保存字幕文件。
// v3.9.9  样张放大浮层支持滚轮和按钮缩放，拖动、点击关闭保持。
// v3.9.8  blogjav 1080p 样张复用前10张的尺寸与样式，避免显示过大。
// v3.9.7  javdb默认域名改为javdb.com；blogjav 1080p封面追加到样张行，支持缩放拖动。
// v3.9.6  额外大图优先1080p封面；样张放大改为浮层显示，缩略图保留并支持拖动。
// v3.9.5  额外预览大图改用第10张样张；修复javlib样张点击仍跳转（捕获阶段拦截外链）。
// v3.9.4  javlib样张改为点击原地缩放，不再跳转DMM图片地址。
// v3.9.3  预览图改为优先显示封面，并限制显示尺寸（最大480px）；磁链标题显示长度增加到80字符。
// v3.9.2  修复blogjav/javstore预览图获取：适配javfree图床与新搜索页面，Bing旧链接404时回退站内搜索。
// v3.9.1  兼容javlib新网址格式（javxxxx.html），修复磁链表不显示及已阅记录保存报错。
// v3.9.0  磁链渠道默认NYAA优先，磁链按版本偏好排序（MP4/720p > +++[FHD] > H265 1080p > HD 720p > FHDC），磁链标题显示长度增加到60字符。
// v3.8.9  优化预览图加载顺序，优化预览图加载问题。
// v3.8.8  修复javlib加了Cloudflare防御导致列表功能失效问题。
// v3.8.7  修复部分页面预览图失效的问题。javlib新增了FC2菜单跳转（onejav）。

// v3.8.6  增加了115离线成功，3秒后刷新当前页面。修复了磁力列表下javdb查找问题。
// v3.8.5  增加javdb影片详情页的115离线快捷键及115在线播放入口（by Stel000）。修复因新版chrome中DOMNodeInserted事件废弃导致无法离线下载问题。
// v3.8.4  修复了javlib同步问题。修复了115网盘关联视频问题。
// v3.8.3  修复javstore22年12月番号视频内容预览大图改版前后的图片获取及显示兼容问题。解决获取dmm评价数据受18岁询问限制。
// v3.8.2  修复javstore番号页图片显示问题,修复javstore备用预览图失效的问题。
// v3.8.1  javlib、javbus、javdb新增了VR菜单入口，javbus新增了FC2菜单跳转，javdb修改了FC2菜单内容（需登录）。修复了已知问题。
// v3.8.0  增加各Jav站点番号浏览记录缓存。增加javbus、javdb列表阅览番号标色。增加夸克在线播放的关联入口，夸克在线播放页排版调整。
//         优化dmm评分数据获取，多数番号突破dmm地区访问限制。代码调整优化。修复了已知问题。

// v3.7.1  再优化blogjav预览图获取方式，优化预览图加载时间。修复了已知问题。
// v3.7.0  增加javdb列表的JAV评分排序、屏蔽指定评分人数功能。优化blogjav预览图获取方式。

// v3.6.0  原番号页面增加dmm、javdb评分展示及在线播放跳转、JAV跳转，增加javstore番号页改造，增加javdb瀑布流及列表增加JAV跳转和排版优化。
//         原javlib番号页面自带预览图可点击查看，onejav列表简单优化，其他已知bug修复，部分代码优化。

// v3.5.2  修复部分地区无法访问脚本依赖库问题，重新梳理匹配脚本域名作用地址。
// v3.5.1  修复javdb站源的磁力搜索，增加jav磁链地址的修改入口。
// v3.5.0  图书馆jav列表“按评分排序”升级为“按【VR】+评分排序”，VR标题增加背景颜色区分。
// v3.4.0  针对JVR影片查找资源的需求，结合javlib站的进阶搜寻中多重搜寻来过滤VR资源，增加了javdb站做为jav磁链接下载来源。
//         修复了预览图失效的问题。
// v3.3.3  预览图备用站更换成javstore。
// v3.3.0  新增图书馆浏览时根据115在线播放来同步图书馆的已拥有功能（建议登录，不然会弹窗提示）。
// v3.2.0  新增javarchive站的预览图做备用，当blogjav预览图无法正常读取时使用。
//         优化图书馆缓存个人数据的同步效率(60秒内可完成)。优化图书馆站点瀑布流列表排版。修复了部分115在线播放查找识别问题。
// v3.1.7  增加脚本设置功能，支持磁链地址失效可自己更换。更新最新磁链地址。
// v3.1.6  更换失效的磁链地址。另btdig，nayy，torrentkitty站点需科学上网，其中btdig还需手工验证非机器访问。
// v3.1.5  增加过滤评分及排序时排除10分的番号，更换失效的磁链地址。
// v3.1.0  优化javbus/avmoo/avsox瀑布流排版。
// v3.0.0  增加115在线播放的关联入口。同时本代码重新梳理及优化。

// v2.3.0  增加jav321网站内容排版的支持，增加查找已登录115网盘是否拥有当前番号显示。
// v2.2.0  增加onejav网站内容排版的支持，热门Jav预览搜集更省时省力。更换两个磁链资源新地址。
// v2.1.5  增加点击番号完成复制功能。
// v2.1.3  增加btdigg磁链资源站点。修复了已知问题。
// v2.1.1  增加jav站点瀑布流控制按钮功能。
// v2.1.0  增加javbus站内磁链列表的复制、115离线的快捷键功能。

// v2.0.7  增加一种情况Jav列表排序功能支持(仅javlib)。
// v2.0.5  增加Jav列表“按评分排序”、“按时间排序”功能(仅javlib)，及更新Jav站点域名。
// v2.0.0  增加自动同步个人数据缓存到本地,jav列表能识别个人已阅览过的内容(需登录javlibray),针对javlibrary的高评价栏目,增加过滤"不看我阅览过"功能。

// v1.2.0  针对javlibrary的高评价栏目，增加过滤“只看当前月份”、“只看近两月份”功能。另默认此栏目近两月份的内容增加背景颜色区分。
// v1.2.0  更新了合成“挊”脚本的更多网站的支持，感谢作者thunderhit，同时修复原脚本部分网站功能失效问题。
// v1.1.0  优化更新了JAV列表无限滚动自动加载的代码,增加JAV列表中显示"发行日期"和"评分"的排版,以及修复了已知问题。
// v1.0.3  优化了高清预览大图的获取。
// v1.0.2  优化了javlibrary排版,做了最低分辨率1280x800的排版适配调整，及修复了已知问题。
// v1.0.0  支持javlibrary.com、javbus.com、avmo.pw、avso.pw等老司机站点，第一版发布。

// ==/UserScript==
/* jshint -W097 */
(function () {
    'use strict';
    const BTSOW_DOMAIN = 'btsow.motorcycles';
    const JAVDB_DOMAIN = 'javdb.com';
    const TORRENTKITTY_DOMAIN = 'www.torrentkitty.one';
    const MMTV_DOMAIN = '7mmtv.sx';
    const JAVLIB_DOMAIN = 'r86m.com';

    // 磁链版本偏好：站点标题格式不稳定（如 [HD 720p] / [HD/720p] / HD720p），用正则兼容分隔符。
    // 优先级：默认 [MP4/720p] > +++ [FHD] > [H265 1080p] > [HD 720p] > [FHDC]
    const PREFERRED_MAGNET_PATTERNS = [
        /MP4\s*[\/\-_ ]\s*720p/i,
        /\+{3}\s*\[?\s*FHD(?![A-Z0-9])/i,
        /H\.?265[\s\/\-_]*1080p/i,
        /\bHD[\s\/\-_]*720p/i,
        /FHDC/i,
    ];

    // 字幕搜索配置
    const SUBTITLE_XUNLEI_API = 'https://api-shoulei-ssl.xunlei.com/oracle/subtitle';
    const SUBTITLE_XUNLEI_CDN_HOST = 'subtitle.v.geilijiasu.com';
    const SUBTITLECAT_BASE = 'https://www.subtitlecat.com/';
    const SUBTITLE_PROXY_HINT = '127.0.0.1:7890';
    const SUBTITLE_MAX_BYTES = 5000000;
    const SUBTITLE_MAX_VARIANTS = 3;
    const SUBTITLE_MAX_XUNLEI_REQUESTS = 3;
    const SUBTITLE_MAX_SUBTITLECAT_SEARCHES = 2;
    const SUBTITLE_MAX_SUBTITLECAT_DETAILS = 4;
    const SUBTITLE_BEST_MAX_ATTEMPTS = 3;
    const SUBTITLE_FORMAT_RANK = { srt: 5, ass: 4, ssa: 3, vtt: 2, sub: 1 };
    const SUBTITLE_LANGUAGE_RANK = { 'zh-CN': 3, 'zh-TW': 2, unknown: 1 };
    // 常用简繁字对，用于判断字幕正文语言
    const SUBTITLE_VARIANT_PAIRS = [
        ['这', '這'], ['个', '個'], ['们', '們'], ['来', '來'], ['时', '時'],
        ['说', '說'], ['为', '為'], ['国', '國'], ['爱', '愛'], ['会', '會'],
        ['对', '對'], ['开', '開'], ['关', '關'], ['么', '麼'], ['儿', '兒'],
        ['东', '東'], ['车', '車'], ['见', '見'], ['听', '聽'], ['觉', '覺'],
        ['让', '讓'], ['给', '給'], ['还', '還'], ['没', '沒'], ['样', '樣'],
        ['动', '動'], ['话', '話'], ['实', '實'], ['现', '現'], ['发', '發'],
        ['后', '後'], ['里', '裡'], ['过', '過'], ['从', '從'], ['吗', '嗎'],
        ['门', '門'], ['马', '馬'], ['头', '頭'], ['长', '長'], ['问', '問'],
        ['间', '間'], ['电', '電'], ['语', '語'], ['读', '讀'], ['写', '寫'],
        ['书', '書'], ['学', '學'], ['风', '風'], ['飞', '飛'], ['云', '雲'],
        ['汉', '漢'], ['谁', '誰'], ['请', '請'], ['谢', '謝'], ['帮', '幫'],
        ['难', '難'], ['应', '應'], ['该', '該'], ['无', '無'], ['万', '萬'],
        ['专', '專'], ['业', '業'], ['乐', '樂'], ['习', '習'], ['买', '買'],
        ['卖', '賣'], ['饭', '飯'], ['馆', '館'], ['点', '點'], ['热', '熱'],
        ['亲', '親'], ['观', '觀'], ['欢', '歡'], ['气', '氣'], ['岁', '歲'],
        ['药', '藥'], ['医', '醫'], ['师', '師'], ['团', '團'], ['员', '員'],
        ['钱', '錢'], ['铁', '鐵'], ['阳', '陽'], ['队', '隊'], ['际', '際'],
        ['随', '隨'], ['双', '雙'], ['边', '邊'], ['达', '達'], ['运', '運'],
        ['进', '進'], ['远', '遠'], ['连', '連'], ['选', '選'], ['题', '題']
    ];
    const SUBTITLE_SIMPLIFIED_CHARS = new Set(SUBTITLE_VARIANT_PAIRS.map(pair => pair[0]));
    const SUBTITLE_TRADITIONAL_CHARS = new Set(SUBTITLE_VARIANT_PAIRS.map(pair => pair[1]));
    const SUBTITLE_COMMON_CHINESE = new Set('的了是不在我你他她这那吗呢就都也很要会说看好'.split(''));
    const SUBTITLE_HAN_CHAR_RE = /[㐀-䶿一-鿿豈-﫿]/;
    const SUBTITLE_HAN_ALL_RE = /[㐀-䶿一-鿿豈-﫿]/g;
    const SUBTITLE_KANA_ALL_RE = /[぀-ヿ]/g;

    /**
     * 按版本偏好稳定排序：命中的按 PREFERRED_MAGNET_PATTERNS 顺序靠前，
     * 未命中的保持站点原始顺序并排在最后。
     */
    function rankByPreferredMagnetOrder(list) {
        return list
            .map((item, index) => {
                let title = String(item.title || '');
                let rank = PREFERRED_MAGNET_PATTERNS.length;
                for (let i = 0; i < PREFERRED_MAGNET_PATTERNS.length; i++) {
                    if (PREFERRED_MAGNET_PATTERNS[i].test(title)) {
                        rank = i;
                        break;
                    }
                }
                return { item, rank, index };
            })
            .sort((a, b) => a.rank - b.rank || a.index - b.index)
            .map(x => x.item);
    }

    // 115用户ID
    let jav_userID = GM_getValue('jav_user_id', 0);
    // icon图标
    let icon = GM_getResourceURL('icon');
    // 瀑布流状态：1：开启、0：关闭
    let waterfallScrollStatus = GM_getValue('scroll_status', 1);
    // 当前网页域名
    let domain = location.host;
    // 数据库
    let javDb;
    // 表
    let myMovie;
    // 字幕面板状态
    let subtitleActiveState = null;
    let subtitleLastFocus = null;
    let subtitleStyleInjected = false;
    let subtitleKeywordPatternCache = Object.create(null);
    let subtitleOverlayEl = null;

    /**
     * 对Date的扩展，将 Date 转化为指定格式的String
     * 月(M)、日(d)、小时(h)、分(m)、秒(s)、季度(q) 可以用 1-2 个占位符，/';
     * 年(y)可以用 1-4 个占位符，毫秒(S)只能用 1 个占位符(是 1-3 位的数字)
     * 例子：(new Date()).Format("yyyy-MM-dd hh:mm:ss.S") ==> 2006-07-02 08:09:04.423f
     * (new Date()).Format("yyyy-M-d h:m:s.S")      ==> 2006-7-2 8:9:4.18
     * @param {string} fmt 日期格式
     * @returns {void | string} 格式化后的日期字符串
     */
    Date.prototype.Format = function (fmt) { //author: meizz
        var o = {
            "M+": this.getMonth() + 1, //月份
            "d+": this.getDate(), //日
            "h+": this.getHours(), //小时
            "m+": this.getMinutes(), //分
            "s+": this.getSeconds(), //秒
            "q+": Math.floor((this.getMonth() + 3) / 3), //季度
            "S": this.getMilliseconds() //毫秒
        };
        if (/(y+)/.test(fmt))
            fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp("(" + k + ")").test(fmt))
                fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        return fmt;
    };

    /**
     * 多线程异步队列 依赖 jQuery 1.8+
     * @param {Number} n 正整数, 线程数量
     */
    function Queue(n) {
        n = parseInt(n, 10);
        return new Queue.prototype.init((n && n > 0) ? n : 1)
    }

    Queue.prototype = {
        init: function (n) {
            this.threads = [];
            this.taskList = [];
            while (n--) {
                this.threads.push(new this.Thread)
            }
        },
        /**
         * @param {Function} callback promise对象done时的回调函数，它的返回值必须是一个promise对象
         */
        push: function (callback) {
            if (typeof callback !== 'function') return;
            var index = this.indexOfIdle();
            if (index != -1) {
                this.threads[index].idle(callback);
                //try { console.log('Thread-' + (index+1) + ' accept the task!') } catch (e) {}
            } else {
                this.taskList.push(callback);
                for (var i = 0, l = this.threads.length; i < l; i++) {
                    ((thread, self, id) => {
                        thread.idle(() => {
                            if (self.taskList.length > 0) {
                                //try { console.log('Thread-' + (id+1) + ' accept the task!') } catch (e) {}
                                let promise = self.taskList.shift()(); // 正确的返回值应该是一个promise对象
                                return promise.promise ? promise : $.Deferred().resolve().promise();
                            } else {
                                return $.Deferred().resolve().promise();
                            }
                        })
                    })(this.threads[i], this, i);

                }
            }
        },
        indexOfIdle: function () {
            var threads = this.threads,
                thread = null,
                index = -1;
            for (var i = 0, l = threads.length; i < l; i++) {
                thread = threads[i];
                if (thread.promise.state() === 'resolved') {
                    index = i;
                    break;
                }
            }
            return index;
        },
        Thread: function () {
            this.promise = $.Deferred().resolve().promise();
            this.idle = (callback) => {
                this.promise = this.promise.then(callback)
            }
        }
    };
    Queue.prototype.init.prototype = Queue.prototype;

    /**
     * 公用类
     */
    class Common {
        static init() {
            // 是否新版本
            let isNewVersion = Common.compareVersions(GM_info.script.version, GM_getValue("javOldDriver_version", "0.0.1"));

            // 磁链访问地址初始化
            if (isNewVersion || GM_getValue('btsow_url', undefined) === undefined) {
                GM_setValue('btsow_url', BTSOW_DOMAIN);
            }
            if (isNewVersion || GM_getValue('btdig_url', undefined) === undefined) {
                GM_setValue('btdig_url', 'www.btdig.com');
            }
            if (isNewVersion || GM_getValue('nyaa_url', undefined) === undefined) {
                GM_setValue('nyaa_url', 'sukebei.nyaa.si');
            }
            if (isNewVersion || GM_getValue('torrentkitty_url', undefined) === undefined) {
                GM_setValue('torrentkitty_url', TORRENTKITTY_DOMAIN);
            }
            if (isNewVersion || GM_getValue('javdb_url', undefined) === undefined) {
                GM_setValue('javdb_url', JAVDB_DOMAIN);
            }
            if (isNewVersion || GM_getValue('javbus_url', undefined) === undefined) {
                GM_setValue('javbus_url', 'www.javbus.com');
            }
            // 首次升级时把磁链搜索渠道默认切换到 NYAA（只执行一次）
            if (GM_getValue('nyaa_first', 1) !== 0 && !GM_getValue('javOldDriver_nyaa_migrated', false)) {
                GM_setValue('search_index', GM_getValue('nyaa_url'));
                GM_setValue('javOldDriver_nyaa_migrated', true);
            }
            // 字幕下载开关：只在未定义时初始化，避免版本升级重置用户选择
            if (GM_getValue('subtitle_button', undefined) === undefined) {
                GM_setValue('subtitle_button', 1);
            }
            if (GM_getValue('subtitlecat_enable', undefined) === undefined) {
                GM_setValue('subtitlecat_enable', 1);
            }
            GM_setValue("javOldDriver_version", GM_info.script.version);

            GM_registerMenuCommand('设置', () => { Common.openSystemConfig() });
        }

        static openSystemConfig() {
            let scroll_true = '';
            if (GM_getValue('scroll_status', 1) !== 0) {
                GM_setValue('scroll_status', 1);
                scroll_true = "checked";
            }
            let nyaa_first_true = GM_getValue('nyaa_first', 1) !== 0 ? 'checked' : '';
            let preferred_sort_true = GM_getValue('preferred_sort', 1) !== 0 ? 'checked' : '';
            let subtitle_button_true = GM_getValue('subtitle_button', 1) !== 0 ? 'checked' : '';
            let subtitlecat_true = GM_getValue('subtitlecat_enable', 1) !== 0 ? 'checked' : '';

            let dom = `<div>
                       <label class="tm-setting">开启瀑布流(自动加载下一页)<input type="checkbox" id="scroll_true" ${scroll_true} class="tm-checkbox"></label>
                       <label class="tm-setting">磁链搜索NYAA优先<input type="checkbox" id="nyaa_first" ${nyaa_first_true} class="tm-checkbox"></label>
                       <label class="tm-setting">磁链按版本偏好排序<input type="checkbox" id="preferred_sort" ${preferred_sort_true} class="tm-checkbox"></label>
                       <label class="tm-setting">详情页显示字幕下载<input type="checkbox" id="subtitle_button" ${subtitle_button_true} class="tm-checkbox"></label>
                       <label class="tm-setting">字幕搜索包含字幕猫<input type="checkbox" id="subtitlecat_enable" ${subtitlecat_true} class="tm-checkbox"></label>
                    <label class="tm-setting">javdb网址<input type="text" id="javdb_url" class="tm-text" value="${GM_getValue('javdb_url')}"></label>
                       <label class="tm-setting">btsow网址<input type="text" id="btsow_url" class="tm-text" value="${GM_getValue('btsow_url')}"></label>
                       <label class="tm-setting">btdig网址<input type="text" id="btdig_url" class="tm-text" value="${GM_getValue('btdig_url')}"></label>
                       <label class="tm-setting">nyaa网址<input type="text" id="nyaa_url" class="tm-text" value="${GM_getValue('nyaa_url')}"></label>
                    <label class="tm-setting">torrentkitty网址<input type="text" id="torrentkitty_url" class="tm-text" value="${GM_getValue('torrentkitty_url')}"></label>
                       <label class="tm-setting">javbus网址<input type="text" id="javbus_url" class="tm-text" value="${GM_getValue('javbus_url')}"></label>
                    </div>`;
            let $dom = $(dom);
            Swal.fire({
                title: '脚本设置',
                html: $dom[0],
                confirmButtonText: '保存'
            }).then((result) => {
                if (result.value) {
                    if ($('#scroll_true')[0].checked) {
                        GM_setValue('scroll_status', 1);
                    } else {
                        GM_setValue('scroll_status', 0);
                    }
                    GM_setValue('btsow_url', $('#btsow_url').val());
                    GM_setValue('btdig_url', $('#btdig_url').val());
                    GM_setValue('nyaa_url', $('#nyaa_url').val());
                    GM_setValue('torrentkitty_url', $('#torrentkitty_url').val());
                    GM_setValue('javdb_url', $('#javdb_url').val());
                    GM_setValue('javbus_url', $('#javbus_url').val());
                    GM_setValue('nyaa_first', $('#nyaa_first')[0].checked ? 1 : 0);
                    GM_setValue('preferred_sort', $('#preferred_sort')[0].checked ? 1 : 0);
                    GM_setValue('subtitle_button', $('#subtitle_button')[0].checked ? 1 : 0);
                    GM_setValue('subtitlecat_enable', $('#subtitlecat_enable')[0].checked ? 1 : 0);
                    if ($('#nyaa_first')[0].checked) {
                        GM_setValue('search_index', GM_getValue('nyaa_url'));
                    }
                    history.go(0);
                }
            })
        }
        /**
         * 版本号比较方法
         * 传入两个字符串，当前版本号：curV；比较版本号：reqV
         * @param {string} curV 当前版本号
         * @param {string} reqV 比较版本号
         * @returns {boolean} 调用方法举例：compare("3.1.10","3.1.9")，将返回true
         */
        static compareVersions(curV, reqV) {
            if (curV && reqV) {
                //将两个版本号拆成数字
                var arr1 = curV.split('.'),
                    arr2 = reqV.split('.');
                var minLength = Math.min(arr1.length, arr2.length),
                    position = 0,
                    diff = 0;
                //依次比较版本号每一位大小，当对比得出结果后跳出循环（后文有简单介绍）
                while (position < minLength && ((diff = parseInt(arr1[position]) - parseInt(arr2[position])) == 0)) {
                    position++;
                }
                diff = (diff != 0) ? diff : (arr1.length - arr2.length);
                //若curV大于reqV，则返回true
                return diff > 0;
            } else {
                //输入为空
                console.log("版本号不能为空");
                return false;
            }
        }
        /**
         * 设置cookie
         * @param {string} cname  名字
         * @param {string} cvalue 值
         */
        static setCookie(cname, cvalue) {
            let d = new Date();
            d.setTime(d.getTime() + (30 * 24 * 60 * 60 * 1000));
            let expires = "expires=" + d.toUTCString();
            document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
        }
        /**
         * html文本转换为Document对象 https://jsperf.com/domparser-vs-createelement-innerhtml/3
         * @param {string} text
         * @returns {Document}
         */
        static parsetext(text) {
            try {
                let doc = document.implementation.createHTMLDocument('');
                doc.documentElement.innerHTML = text;
                return doc;
            } catch (e) {
                alert('parse error');
            }
        }

        /**
         * 判断日期是否最近X个月份的日期
         * @param {String} DateStr 日期
         * @param {Number} MonthNum 月数(X)
         * @returns {boolean}
         */
        static isLastXMonth(DateStr, MonthNum) {
            let now = new Date(); //当前日期
            let compDate = new Date(DateStr);
            let m2 = now.getFullYear() * 12 + now.getMonth();
            let m1 = compDate.getFullYear() * 12 + compDate.getMonth();
            if ((m2 - m1) < MonthNum) {
                return true;
            }
            return false;
        }

        /**
         * 方法: 通用chrome通知
         * @param {string} title
         * @param {string} body
         * @param {string} icon
         * @param {string} click_url
         */
        static notifiy(title, body, icon, click_url) {
            var notificationDetails = {
                text: body,
                title: title,
                timeout: 3000,
                image: icon,
                onclick: () => {
                    window.open(click_url);
                }
            };
            GM_notification(notificationDetails);
        }

        /**
         * 发起网络请求
         * @param {string} url 对象参数
         * @param {string} referrer
         * @param {number} timeoutInt 超时毫秒数
         * @returns {Promise} 
         */
        static request(url, referrerStr, timeoutInt) {
            return new Promise((resolve, reject) => {
                console.log(`发起网址请求：${url}`);
                GM_xmlhttpRequest({
                    url,
                    method: 'GET',
                    headers: {
                        "Cache-Control": "no-cache",
                        referrer: referrerStr
                    },
                    timeout: timeoutInt > 0 ? timeoutInt : 20000,
                    onload: response => { //console.log(url + " reqTime:" + (new Date() - time1));
                        response.loadstuts = true;
                        resolve(response);
                    },
                    onabort: response => {
                        console.log(url + " abort");
                        response.loadstuts = false;
                        resolve(response);
                    },
                    onerror: response => {
                        console.log(url + " error");
                        console.log(response);
                        response.loadstuts = false;
                        resolve(response);
                    },
                    ontimeout: response => {
                        console.log(`${url} ${timeoutInt > 0 ? timeoutInt : 20000}ms timeout`);
                        response.loadstuts = false;
                        response.finalUrl = url;
                        resolve(response);
                    },
                });
            });
        }

        /**
         * 发起二进制请求（字幕文件等），始终 resolve
         * @param {string} url 请求地址
         * @param {string} referrerStr
         * @param {number} timeoutInt 超时毫秒数
         * @returns {Promise}
         */
        static requestBytes(url, referrerStr, timeoutInt) {
            return new Promise((resolve) => {
                console.log(`发起二进制请求：${url}`);
                GM_xmlhttpRequest({
                    url,
                    method: 'GET',
                    headers: {
                        "Cache-Control": "no-cache",
                        "Accept": "*/*",
                        referrer: referrerStr
                    },
                    responseType: 'arraybuffer',
                    timeout: timeoutInt > 0 ? timeoutInt : 30000,
                    onload: response => {
                        let bytes = null;
                        try {
                            if (response.response instanceof ArrayBuffer) {
                                bytes = new Uint8Array(response.response);
                            } else if (response.response && ArrayBuffer.isView(response.response)) {
                                bytes = new Uint8Array(
                                    response.response.buffer,
                                    response.response.byteOffset,
                                    response.response.byteLength
                                );
                            }
                        } catch (e) {
                            console.log("二进制响应解析失败：", e);
                            bytes = null;
                        }
                        response.loadstuts = response.status >= 200 && response.status < 300;
                        response.bytes = bytes;
                        resolve(response);
                    },
                    onabort: response => {
                        response.loadstuts = false;
                        response.bytes = null;
                        resolve(response);
                    },
                    onerror: response => {
                        response.loadstuts = false;
                        response.bytes = null;
                        resolve(response);
                    },
                    ontimeout: response => {
                        console.log(`${url} ${timeoutInt > 0 ? timeoutInt : 30000}ms timeout`);
                        response.loadstuts = false;
                        response.bytes = null;
                        resolve(response);
                    }
                });
            });
        }

        /**
         * 发起网络请求
         * @param {*} details 对象参数
         * @returns {Promise}
         */
        static requestGM_XHR(details) {
            return new Promise((resolve, reject) => {
                console.log(`发起网址请求：${details.url}`);
                let req = GM_xmlhttpRequest({
                    method: details.method ? details.method : "GET",
                    url: details.url,
                    headers: details.headers,
                    timeout: details.timeout > 0 ? details.timeout : 20000,
                    onprogress: rsp => {
                        if (details.onprogress && details.onprogress(rsp)) {
                            resolve(rsp);
                            req.abort();
                        }
                    },
                    onload: rsp => resolve(rsp),
                    onerror: rsp => {
                        console.log(`${details.url} : error`);
                        reject(`error`);
                    },
                    ontimeout: rsp => {
                        console.log(`${details.url} ${details.timeout > 0 ? details.timeout : 20000}ms timeout`);
                        reject(`timeout`);
                    }
                });
            });
        }

        /**
         * 获取带-的番号 
         * @param {String} avid 番号如:ABP888
         * @returns {String}  带-的番号
         */
        static getAvCode(avid) {
            //debugger;
            // 带-的番号不处理，除了-0 如：DSVR-01167
            if (avid.match(/-[^0]/g)) return avid;
            // 999999_001,999999-001 不处理
            if (avid.match(/^[0-9-_]+$/g)) return avid;
            // crazyasia99999,sm999,video_999,BrazzersExxtra.99.99.99 不处理
            if (avid.match(/^(crazyasia|sm|video_|BrazzersExxtra)+/gi)) return avid;
            //去除开头的FC2
            avid = avid.replace(/\b(FC2+)/gi, ""); 
            let letter = avid.match(/[a-z|A-Z]+/gi);
            let num = avid.match(/\d+$/gi)[0];
            if (num.length > 3) {
                num = num.replace(/\b(0+)/gi, ""); //去除开头的0
                if (num.length < 3) {
                    num = (Array(3).join(0) + num).slice(-3);
                }
            }
            return letter.toString().replace(/,/g, "-") + "-" + num;
        }
        /**
         * 从 javlib 详情页链接中提取 index_cd
         * 兼容旧格式 ?v=javxxxx 与新格式 javxxxx.html
         * @param {String} url
         * @returns {String}
         */
        static getJavlibIndexCd(url) {
            let str = String(url || '');
            let match = str.match(/[?&]v=([^&#]+)/) || str.match(/(jav[a-z0-9]+)\.html/i);
            return match ? match[1] : '';
        }
        /**
         * 通过图片或视频url解析出DmmId
         * @param {String} url 带DmmId的图片或视频url
         * @returns {String}  DmmId的番号
         */
        static getDmmId(url) {
            //let url = "https://pics.dmm.co.jp/digital/video/1mtall028/1mtall028-2.jpg";
            let array = url.split("/");
            let dmmId = array[array.length - 2];
            //结尾数字串
            let num = dmmId.match(/\d+$/gi);
            //前缀
            let prefix = dmmId.replace(num, "");

            if (num) {
                //非00开头的数字同时字符数小于5的，添加00开头
                if (!num[0].match(/^00/) && num[0].length < 5) {
                    num = '00' + num;
                }
                return prefix + num;
            } else {
                return null;
            }
        }
        /**
         * 根据avid转成dmmId即cid
         * @param {string} avid 番号
         * @returns {string}  dmmId dmm的cid番号
         */
        static avIdToDmmId(avid) {
            // todo:待优化
            return avid;
        }
        /**
         * 获取查询blogjav的番号处理过后的查询字符
         * @param {string} avid 番号
         * @returns {string}  返回番号处理过后的查询字符
         */
        static getBlogJavSearchVal(avid) {
            //FC2-PPV-9999999 => FC2+PPV+9999999 , HEYZO-9999 => HEYZO+9999
            let cd = avid.replace(/-/g, "+");
            // 不含空格的情况,同时只含有字母与数字
            if (!(/\s+/g).test(cd) && (/^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]+$/g).test(cd)) {
                // ABP999 => ABP+999
                // 取结尾数字
                let num = cd.match(/\d+$/gi);
                //前缀
                let prefix = cd.replace(num, "");
                cd = prefix + "+" + num;
            }
            return cd;
        }
        /**
         * 获取查询javstore的url
         * @param {string} avid 番号
         * @returns {Promise}  返回符合JavStore查询番号参数的url
         */
        static getJavStoreSearchUrl(avid) {
            let promise1 = Common.request(`https://javstore.net/search/${avid}.html`);
            return promise1.then((result) => {
                if (!result.loadstuts) return;
                let doc = Common.parsetext(result.responseText);
                // 查找包含avid番号的a标签数组
                let a_array = $(doc).find(`.news_1n li h3 span a`);
                let a = a_array[0];
                //如果找到全高清大图优先获取全高清的
                for (let i = 0; i < a_array.length; i++) {
                    // 筛选匹配的番号数据  FC2-PPV-9999999 => 正则/FC2.*PPV.*9999999/gi
                    let reg = RegExp(avid.replace(/-/g, ".*"), "gi");
                    if (a_array[i].title.search(reg) > 0) {
                        if (!a) a = a_array[i];
                        let search_idx = a_array[i].title.search(/Uncensored|FHD|4K|Mosaic/i);
                        // 是否更新的链接
                        if ( parseInt(a_array[i].href.match(/\d+/)[0]) > parseInt(a.href.match(/\d+/)[0]) && search_idx >= 0) {
                            a = a_array[i];
                        }
                    }
                }

                return a ? `https://javstore.net${a.pathname}` : null;
            });
        }
        /**
         * javstore链接加入鼠标点击打开页面事件
         * @param {jQuery} $ele 链接元素
         * @param {String} avid 番号
         * @returns {jQuery} 链接元素
         */
        static javstoreLinkMousedown($ele, avid) {
            $ele.mousedown((e) => {
                //鼠标左键 0  鼠标中键滚轮 1
                if (e.button < 2) {
                    //FC2-PPV-9999999 => FC2+PPV+9999999 , HEYZO-9999 => HEYZO+9999
                    avid = avid.replace(/-/g, "+");
                    Common.getJavStoreSearchUrl(avid).then((url) => {
                        if (url) {
                            GM_setValue(url, avid);
                            GM_openInTab(url, { active: !e.button, insert: true, setParent: true });
                        } else {
                            Common.notifiy(`JavStore查无此番号: ${avid}`, '换个JAV站点查找试试吧!', icon, "");
                        }
                    });
                }
            });
            return $ele;
        }
        /**
         * 根据番号从blogjav获取封面与预览图Url
         * @param {string} avid av唯一码
         * @returns {Promise} { hdCover, cover, lastSample }，每项为图片Url或null
         */
        static getBlogJavPreviewImages(avid) {
            // 解析 blogjav 文章内的预览图（兼容 pixhost / imagetwist / javfree 等图床）
            function parseImgs(doc) {
                let img_array = $(doc).find('.entry-content img').filter((i, img) => {
                    let src = $(img).attr('data-src') || $(img).attr('data-lazy-src') || $(img).attr('src') || '';
                    return /imagetwist|pixhost|javfree/i.test(src);
                });
                if (img_array.length === 0) return null;
                let normalize = function (src) {
                    let targetImgUrl = src.replace('thumbs', 'images').replace('//t', '//img').replace(/[\?*\"*]/, '').replace('/th/', '/i/');
                    if (/imagetwist/gi.test(targetImgUrl)) targetImgUrl = targetImgUrl.replace('.jpg', '.jpeg');
                    return targetImgUrl;
                };
                let srcOf = function (img) {
                    return $(img).attr('data-src') || $(img).attr('data-lazy-src') || $(img).attr('src') || '';
                };
                // 1080p 封面（如 PRED-913-1080p.jpeg）、普通封面（如 PRED-913.jpg）、最后一张样张
                let pattern = avid.split('-').map(function (p) {
                    return p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                }).join('[-_]?');
                let hdRe = new RegExp('/' + pattern + '-1080p\\.(?:jpe?g|png|webp)$', 'i');
                let coverRe = new RegExp('/' + pattern + '\\.(?:jpe?g|png|webp)$', 'i');
                let hdCover = null, cover = null;
                img_array.each(function (i, img) {
                    let src = srcOf(img);
                    if (!src) return;
                    if (!hdCover && hdRe.test(src)) hdCover = normalize(src);
                    if (!cover && coverRe.test(src)) cover = normalize(src);
                });
                let lastSrc = srcOf(img_array[img_array.length - 1]);
                return { hdCover: hdCover, cover: cover, lastSample: lastSrc ? normalize(lastSrc) : null };
            }
            function fetchArticle(url) {
                return Common.request(url, "https://pixhost.to/", 15000).then((result) => {
                    if (!result.loadstuts) return null;
                    // Bing 可能返回无关站点，只解析 blogjav 页面
                    if (result.finalUrl && result.finalUrl.search(/blogjav\.net/i) < 0) return null;
                    let doc = Common.parsetext(result.responseText);
                    let imgs = parseImgs(doc);
                    if (imgs && (imgs.hdCover || imgs.cover)) console.log("blogjav获取的图片地址:" + (imgs.hdCover || imgs.cover));
                    return imgs;
                });
            }
            function searchBlogJavSite() {
                return Common.request(`https://blogjav.net/?s=${Common.getBlogJavSearchVal(avid)}`, "", 15000).then((result) => {
                    if (!result.loadstuts) return null;
                    let doc = Common.parsetext(result.responseText);
                    let a_array = $(doc).find(".entry-title a");
                    let reg = RegExp(avid.replace(/-/g, ".*"), "gi");
                    for (let i = 0; i < a_array.length && i < 5; i++) {
                        if (a_array[i].innerHTML.search(reg) >= 0) {
                            let href = a_array[i].href;
                            if (href && href.indexOf('http') !== 0) href = 'https://blogjav.net' + href;
                            return fetchArticle(href);
                        }
                    }
                    console.log("blogjav站内搜索未找到番号");
                    return null;
                });
            }
            //请求搜索blogjav.net的番号
            return Common.searchBing(Common.getBlogJavSearchVal(avid),"blogjav.net","&mkt=zh-TW")
            // .then(a => {
            //     if (a) {
            //         return Promise.resolve(a);
            //     } else {
            //         return Common.request(`https://blogjav.net/?s=${Common.getBlogJavSearchVal(avid)}`, "", 15000).then((result) => {
            //             if (!result.loadstuts) {
            //                 console.log("从blogjav查找番号出错");
            //                 return null;
            //             }
            //             var doc = Common.parsetext(result.responseText);
            //             let a_array = $(doc).find(".entry-title a");
            //             let a = null;
            //             console.log("avid:" + avid);
            //             //如果找到全高清大图优先获取全高清的
            //             for (let i = 0; i < a_array.length; i++) {
            //                 if (i == 5) break;
            //                 // 筛选匹配的番号数据  mium-999 => 正则/mium.*999/gi
            //                 let reg = RegExp(avid.replace(/-/g, ".*"), "gi");
            //                 if (a_array[i].innerHTML.search(reg) > 0) {
            //                     if (!a) a = a_array[i];
            //                     var fhd_idx = a_array[i].innerHTML.search(/FHD/i);
            //                     if (fhd_idx > 0) {
            //                         a = a_array[i];
            //                         break;
            //                     }
            //                 }
            //             };
            //             return Promise.resolve(a);
            //         });
            //     }
            //})
            .then(url => {
                if (!url || url.length === 0) return null;
                return fetchArticle(url);
            }).then(imgs => {
                if (imgs) return imgs;
                // Bing 可能索引到已改名的 404 地址，回退到 blogjav 站内搜索
                return searchBlogJavSite();
            });
        }
        /**
         *
         * @param {string} key
         * @param {string} site
         * @returns {Promise}  Promise内实现异步返回参数url
         */
        static searchBing(key,site,other) {
            return Common.request(`https://www.bing.com/search?q=site:${site}+${key}${other}`, "", 3000).then((result) => {
                if (!result.loadstuts) {
                    console.log(`从bing查找${site}番号出错`);
                    return Promise.resolve("");
                }
                var doc = Common.parsetext(result.responseText);
                let a_array = $(doc).find("#b_results .b_algo h2 a"); //$(doc).find("#rso span a");google
                let url = "",b = true;
                //如果找到全高清大图优先获取全高清的
                for (let i = 0; i < a_array.length; i++) {
                    if (i == 5)
                        break;
                    // 筛选匹配的番号数据  mium-999 => 正则/mium.*999/gi
                    let reg = RegExp(key.replace(/\+/g, ".*").replace(/-/g, ".*"), "gi");
                    if (a_array[i].innerHTML.search(reg) >= 0) {
                        if (url.length == 0) url = a_array[i].href;
                        var search_idx = a_array[i].innerHTML.search(/Uncensored|FHD|4K|Mosaic/i);
                        // 是否更新的链接，针对javstore
                        if((/(javstore)/g).test(site) && parseInt(a_array[i].href.match(/\d+/)[0]) < parseInt(url.match(/\d+/)[0])) b = false ;
                        if ( b && search_idx >= 0) {
                            url = a_array[i].href;
                        }
                    }
                };
                return new Promise(resolve => { resolve(url)});
            });
        }

        /**
         * 获取Dmm对应番号的数据
         * @param {string} dmmIdUrl DmmId网址 
         * @returns {Promise}  Promise内实现异步返回参数dmmData
         */
        static getDmmData(dmmIdUrl) {
            if (!dmmIdUrl) return Promise.resolve(null);
            //异步请求dmm的番号页面
            return Common.requestGM_XHR({
                url: dmmIdUrl,
                timeout: 15000,
                headers: {
                    "Accept-Language": "ja-JP", //突破dmm地区访问限制，部分作品限制日本ip访问，例如STARS-706
                    "cookie": "age_check_done=1;" //跳过18岁以上限制
                },
            }).then((result) => {
                var doc = Common.parsetext(result.responseText);
                let dmmData = {};
                dmmData.collect_num = $(doc).find(".tx-count span").text();
                dmmData.score = $(doc).find(".d-review__average strong").text();
                dmmData.user_num = $(doc).find(".d-review__evaluates strong").text();
                dmmData.url = dmmIdUrl;
                dmmData.finalUrl = result.finalUrl;
                return dmmData; 
            }).catch(msg => {
                return {};
            });
        }
        /**
         * 获取JavDb对应番号的数据
         * @param {string} avid av编号 
         * @returns {Promise}  Promise内实现异步返回参数javdbData
         */
        static getJavDbData(avid) {
            return new Promise((resolve, reject) => {
                let promise = Common.request("https://" + GM_getValue('javdb_url') + "/search?f=all&q=" + avid);
                promise.then((result) => {
                    if (!result.loadstuts) {
                        console.log("javdb获取番号数据出错");
                    }
                    let doc = Common.parsetext(result.responseText);
                    let a = $(doc).find(`.box .video-title:contains('${avid.toUpperCase()}')`);
                    if (a.length) {
                        let javdbData = {};
                        javdbData.score = $(a[0].parentElement).find('.score>span').text();
                        if(a[0].parentElement.href.indexOf("http") >= 0) {
                            javdbData.url = a[0].parentElement.href.replace(location.origin, 'https://' + [GM_getValue('javdb_url')]);
                        } else {
                            javdbData.url = 'https://' + [GM_getValue('javdb_url')] + a[0].parentElement.href;
                        }
                        resolve(javdbData);
                    } else {
                        reject("javdb没查找到此番号");
                    }
                });
            });
        }
        /**
         * 查询115网盘是否拥有番号
         * @param {string} javId 番号
         * @param {Function} callback 回调函数
         */
        static search115Data(javId, callback) {
            //异步请求搜索115番号 //115查询
            let javId2 = javId.replace(/(-)/g, ""); //把番号-去除，例如ABC-123 =》 ABC123
            let javId3 = javId.replace(/(-)/g, "00"); //把番号-替换为00，例如CCVR-065 =》 CCVR00065
            let javId4 = javId.replace(/(-)/g, "-0"); //把番号-替换为-0，例如DSVR-584 =》 DSVR-0584
            let javId5 = javId.replace(/(-0)/g, "-"); //把番号-替换为-0，例如VRKM-01057 =》 VRKM-1057
            let javId6 = javId.replace(/(-)/g, "0"); //把番号-替换为0，例如VRKM-1192 =》 VRKM01192
            let javId_Key = javId.replace(/(-)/g, "+"); //把番号-替换为+，例如VRKM-1192 =》 VRKM+1192
            
            //保存查询关键词参数
            GM_setValue("115_search_var", `${javId}|${javId2}|${javId3}|${javId4}|${javId5}|${javId6}`);
            let promise1 = Common.request(`https://webapi.115.com/files/search?search_value=${javId_Key}&format=json&limit=100`,"",3000);
            promise1.then((result) => {
                if(result.loadstuts){
                    let resultJson = JSON.parse(result.responseText);
                    if (resultJson.count > 0) {
                        let pickcode = '';
                        let reg = new RegExp(GM_getValue("115_search_var"), "gi");
                        for (let i = 0; i < resultJson.data.length; i++) {
                            let row = resultJson.data[i];
                            if (row.play_long && (row.n.search(reg) >= 0)) { //iv vdi ico play_long
                                pickcode = row.pc;
                                callback(true, `https://v.anxia.com/?pickcode=${pickcode}`, pickcode);
                                return;
                            }
                        }
                    }
                }
                callback(false, null, null);
            });
        }
        /**
         * 查询夸克网盘是否拥有番号
         * @param {string} javId 番号
         * @returns {Promise}  Promise内返回参数resultData
         */
        static searchQuarkData(javId) {
            //异步请求搜索夸克番号
            let javId2 = javId.replace(/(-)/g, " "); //把番号-去除，例如ABC-123 =》 ABC 123
            let javId3 = javId.replace(/(-)/g, "00"); //把番号-替换为00，例如CCVR-065 =》 CCVR00065
            let javId4 = javId.replace(/(-)/g, "-0"); //把番号-替换为-0，例如DSVR-584 =》 DSVR-0584
            //保存查询关键词参数
            GM_setValue("quark_search_var", `${javId}|${javId2}|${javId3}|${javId4}`);
            let p1 = Common.request(`https://drive.quark.cn/1/clouddrive/file/search?pr=ucpro&fr=pc&q=${javId2}&_page=1&_size=50&_fetch_total=1&_sort=file_type:desc,updated_at:desc&_is_hl=1`,"",3000);
            return p1.then((result) => {
                if(result.loadstuts){
                    let resultJson = JSON.parse(result.responseText);
                    if (resultJson.status == 200 && resultJson.metadata._count > 0) {
                        let reg = new RegExp(GM_getValue("quark_search_var"), "gi");
                        for (let i = 0; i < resultJson.data.list.length; i++) {
                            let row = resultJson.data.list[i];
                            if (row.duration && (row.file_name.search(reg) >= 0)) { //时长、文件名判断
                                return Promise.resolve({
                                    isHave: true,
                                    playUrl: `https://pan.quark.cn/list#/video/${row.fid}`,
                                    pickcode: row.fid
                                });
                            }
                        }
                    }
                }
                return Promise.resolve({ isHave: false });
            });
        }
        /**
         * 查找番号是否存在于缓存
         * @param {string} javId 番号
         * @returns {boolean}
         */
        static browseJavidHasCache(javId) {
            return GM_getValue("myBrowseJavidArray", '[]').indexOf(javId) > 0 ? true : false;
        }
        /**
         * 保存番号到GM缓存
         * @param {string} javId 番号
         */
        static addBrowseJavidCache(javId) {
            if (!this.browseJavidHasCache(javId)) {
                let myBrowseJavidArray = JSON.parse(GM_getValue("myBrowseJavidArray", '[]'));
                myBrowseJavidArray.push(javId);
                GM_setValue("myBrowseJavidArray", JSON.stringify(myBrowseJavidArray));
            }
        }
        static getSchemaBuilder() {
            // 构造jav库
            let ds = lf.schema.create('jav_v3', 5);
            // 创建MyMovie表
            ds.createTable('MyMovie').
                //addColumn('id', lf.Type.INTEGER).
                //索引编码 如javlikqu54
                addColumn('index_cd', lf.Type.STRING).
                //识别编码 如CHN-141 番号
                addColumn('code', lf.Type.STRING).
                //缩略图路径
                addColumn('thumbnail_url', lf.Type.STRING).
                //片名
                addColumn('movie_name', lf.Type.STRING).
                //演员
                addColumn('actor', lf.Type.STRING).
                //封面图路径
                addColumn('cover_img_url', lf.Type.STRING).
                //预览图路径
                addColumn('prev_img_url', lf.Type.STRING).
                //发布日期
                addColumn('release_date', lf.Type.STRING).
                //评分
                addColumn('score', lf.Type.STRING).
                //片长(分钟)
                addColumn('duration', lf.Type.INTEGER).
                //导演
                addColumn('director', lf.Type.STRING).
                //制作商
                addColumn('maker', lf.Type.STRING).
                //发行商
                addColumn('publisher', lf.Type.STRING).
                //加入时间
                addColumn('add_time', lf.Type.STRING).
                //115的pickcode
                addColumn('pick_code', lf.Type.STRING).
                //是否已阅
                addColumn('is_browse', lf.Type.BOOLEAN).
                //是否想要 0:否 1：是 2：未知
                addColumn('is_want', lf.Type.INTEGER).
                //是否看过 0:否 1：是 2：未知
                addColumn('is_seen', lf.Type.INTEGER).
                //是否拥有 0:否 1：是 2：未知
                addColumn('is_have', lf.Type.INTEGER).
                //是否同步
                addColumn('is_sync', lf.Type.BOOLEAN).
                //定义主键
                addPrimaryKey(['index_cd']).
                //定义索引
                addIndex('idxaddtime', ['add_time'], false, lf.Order.DESC);
            return ds;
        }
    };

    /**
     * 字幕搜索与下载：迅雷字幕库 + subtitlecat
     */
    class Subtitle {
        static enabled() {
            return GM_getValue('subtitle_button', 1) !== 0;
        }

        static subtitlecatEnabled() {
            return GM_getValue('subtitlecat_enable', 1) !== 0;
        }

        static addStyle() {
            if (subtitleStyleInjected) return;
            subtitleStyleInjected = true;
            GM_addStyle(`
                #jav-sub-overlay {position: fixed; left: 0; top: 0; right: 0; bottom: 0; z-index: 2147483000; display: none; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.62);}
                #jav-sub-overlay.open {display: flex;}
                #jav-sub-panel {width: 760px; max-width: 94vw; max-height: 80vh; display: flex; flex-direction: column; overflow: hidden; background: #fff !important; color: #222 !important; border-radius: 8px; box-shadow: 0 12px 40px rgba(0,0,0,.45); font: 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif;}
                #jav-sub-panel * {box-sizing: border-box;}
                #jav-sub-head, #jav-sub-toolbar {display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid #eee; background: #fff;}
                #jav-sub-title {font-weight: bold; font-size: 15px;}
                #jav-sub-code {color: #666; font-weight: normal;}
                #jav-sub-close {margin-left: auto; width: 28px; height: 28px; border: 0; border-radius: 4px; background: #f2f2f2 !important; color: #333 !important; font-size: 18px; line-height: 1; cursor: pointer;}
                #jav-sub-status {display: flex; flex-wrap: wrap; gap: 8px; padding: 8px 12px; border-bottom: 1px solid #eee;}
                .jav-sub-source {padding: 2px 8px; border-radius: 10px; background: #f1f1f1; color: #444; font-size: 12px;}
                .jav-sub-source.is-loading {background: #e8f0ff; color: #1d4ed8;}
                .jav-sub-source.is-ok {background: #e6f7e9; color: #166534;}
                .jav-sub-source.is-error {background: #ffecec; color: #a40000;}
                .jav-sub-source.is-disabled {background: #f1f1f1; color: #777;}
                #jav-sub-errors {padding: 0 12px; color: #a40000; font-size: 12px;}
                #jav-sub-errors div {padding: 2px 0; word-break: break-all;}
                #jav-sub-message {color: #555; font-size: 12px; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
                #jav-sub-message.is-error {color: #a40000;}
                .jav-sub-btn {appearance: none; -webkit-appearance: none; border: 1px solid #cfcfcf; border-radius: 4px; background: #f7f7f7 !important; color: #222 !important; font: inherit; line-height: 1.2; padding: 4px 10px; cursor: pointer;}
                .jav-sub-btn:hover:not(:disabled) {background: #fff !important;}
                .jav-sub-btn:disabled {opacity: .55; cursor: default;}
                #jav-sub-best {background: #0f766e !important; border-color: #0f766e; color: #fff !important; font-weight: bold;}
                #jav-sub-body {overflow: auto; min-height: 80px;}
                #jav-sub-table {width: 100%; border-collapse: collapse; table-layout: fixed; background: #fff !important;}
                #jav-sub-table th, #jav-sub-table td {padding: 7px 8px; border-bottom: 1px solid #eee; background: transparent !important; color: #222 !important; text-align: left; vertical-align: middle; font-size: 12px;}
                #jav-sub-table th {background: #fafafa !important; font-weight: bold;}
                #jav-sub-table th:nth-child(1) {width: 70px;}
                #jav-sub-table th:nth-child(3) {width: 60px;}
                #jav-sub-table th:nth-child(4) {width: 52px;}
                #jav-sub-table th:nth-child(5) {width: 70px;}
                .jav-sub-badge {display: inline-block; padding: 1px 6px; border-radius: 8px; background: #eef2ff; color: #3730a3; font-size: 11px;}
                .jav-sub-title-text {display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;}
                #jav-sub-loading, #jav-sub-empty {padding: 22px 12px; text-align: center; color: #666;}
                #jav-sub-entry {margin: 8px 0;}
                #jav-sub-entry .jav-sub-trigger {color: #08c; cursor: pointer;}
                #jav-sub-entry .button.jav-sub-trigger {color: #fff;}
                body.jav-sub-lock {overflow: hidden !important;}
            `);
        }

        static normalizeAvid(raw) {
            let code = String(raw || '').replace(/\s+/g, ' ').trim().replace(/\s+/g, '');
            try {
                code = Common.getAvCode(code) || code;
            } catch (e) {
                console.log('番号规范化失败：', e);
            }
            return String(code || '').trim().toUpperCase();
        }

        static buildVariants(avid) {
            let canonical = Subtitle.normalizeAvid(avid);
            let variants = [];
            let add = (value) => {
                let code = String(value || '').trim().toUpperCase().replace(/\s+/g, '');
                if (code && variants.indexOf(code) === -1) variants.push(code);
            };
            add(canonical);
            add(String(avid || '').replace(/\s+/g, '').toUpperCase());
            add(canonical.replace(/^[A-Z]?\d{3}(?=[A-Z])/, '').replace(/^\d+(?=[A-Z])/, ''));
            add(canonical.replace(/-/g, ''));
            return variants.slice(0, SUBTITLE_MAX_VARIANTS);
        }

        static compileKeywordPattern(keyword) {
            let cacheKey = String(keyword || '').toUpperCase();
            if (cacheKey in subtitleKeywordPatternCache) {
                return subtitleKeywordPatternCache[cacheKey];
            }
            let compact = cacheKey.normalize('NFKC').replace(/[^0-9A-Z]+/g, '')
                .replace(/\d+/g, (digits) => digits.replace(/^0+/, '') || '0');
            if (!compact) {
                subtitleKeywordPatternCache[cacheKey] = null;
                return null;
            }
            // 允许可选的 3 位站点前缀（如 300MIUM-473 与 MIUM-473），不使用 lookbehind。
            let pattern = '(?:^|[^0-9A-Z])(?:[A-Z]?\\d{3})?';
            let previousWasDigit = false;
            for (let i = 0; i < compact.length; i++) {
                let ch = compact.charAt(i);
                let isDigit = ch >= '0' && ch <= '9';
                pattern += '[-_ ]*';
                if (isDigit && !previousWasDigit) pattern += '0*';
                pattern += ch;
                previousWasDigit = isDigit;
            }
            // 允许紧贴的版本后缀：SNOS-422ch、SSIS468C、SNOS-449UC、SSIS-334LTX。
            pattern += '(?:CH|C|UC|LTX|AI|HD|FHD|4K|VR)?(?![0-9A-Z])';
            let compiled = null;
            try {
                compiled = new RegExp(pattern);
            } catch (e) {
                console.log('番号匹配正则生成失败：', e);
            }
            subtitleKeywordPatternCache[cacheKey] = compiled;
            return compiled;
        }

        static keywordMatches(keyword, title) {
            let pattern = Subtitle.compileKeywordPattern(keyword);
            return pattern ? pattern.test(String(title || '').normalize('NFKC').toUpperCase()) : false;
        }

        static compactCode(value) {
            return String(value || '').normalize('NFKC').toUpperCase().replace(/[^0-9A-Z]/g, '')
                .replace(/\d+/g, (digits) => digits.replace(/^0+(?=\d)/, ''));
        }

        static exactCodeMatch(variant, title) {
            let code = Subtitle.compactCode(variant);
            if (!code) return false;
            let titleCode = Subtitle.compactCode(title);
            if (titleCode.indexOf(code) === 0) return true;
            return new RegExp('^[A-Z]?[0-9]{3}' + code).test(titleCode);
        }

        static languageFromHint(hint) {
            let text = String(hint || '').normalize('NFKC').toLowerCase();
            if (/zh[-_ ]?cn|zh[-_ ]?hans|\bchs\b|\bsc\b|简体|简中|simplified/.test(text)) return 'zh-CN';
            if (/zh[-_ ]?tw|zh[-_ ]?hant|\bcht\b|\btc\b|繁体|繁體|繁中|traditional/.test(text)) return 'zh-TW';
            return null;
        }

        static languageFromHints(list) {
            let hints = Array.isArray(list) ? list : [];
            let foundCn = false;
            let foundTw = false;
            for (let i = 0; i < hints.length; i++) {
                let language = Subtitle.languageFromHint(hints[i]);
                if (language === 'zh-CN') foundCn = true;
                if (language === 'zh-TW') foundTw = true;
            }
            return foundCn ? 'zh-CN' : (foundTw ? 'zh-TW' : null);
        }

        static compareCandidates(left, right) {
            let diff = (SUBTITLE_LANGUAGE_RANK[right.language] || 0) - (SUBTITLE_LANGUAGE_RANK[left.language] || 0);
            if (diff !== 0) return diff;
            let leftExact = Subtitle.exactCodeMatch(left.matchedVariant, left.title) ? 1 : 0;
            let rightExact = Subtitle.exactCodeMatch(right.matchedVariant, right.title) ? 1 : 0;
            if (leftExact !== rightExact) return rightExact - leftExact;
            diff = (SUBTITLE_FORMAT_RANK[right.format] || 0) - (SUBTITLE_FORMAT_RANK[left.format] || 0);
            if (diff !== 0) return diff;
            let sourceRank = left.source === 'xunlei' ? 0 : 1;
            let rightSourceRank = right.source === 'xunlei' ? 0 : 1;
            if (sourceRank !== rightSourceRank) return sourceRank - rightSourceRank;
            diff = (Number(right.score) || 0) - (Number(left.score) || 0);
            if (diff !== 0) return diff;
            return left.order - right.order;
        }

        static rankCandidates(list) {
            return list.slice().sort(Subtitle.compareCandidates);
        }

        static findCandidate(state, id) {
            for (let i = 0; i < state.candidates.length; i++) {
                if (state.candidates[i].id === id) return state.candidates[i];
            }
            return null;
        }

        static newState(avid) {
            return {
                avid: Subtitle.normalizeAvid(avid),
                variants: Subtitle.buildVariants(avid),
                candidates: [],
                seenKeys: Object.create(null),
                nextId: 0,
                nextOrder: 0,
                sourceStatus: { xunlei: 'waiting', subtitlecat: 'waiting' },
                sourceErrors: { xunlei: [], subtitlecat: [] },
                pending: 0,
                message: '',
                messageError: false,
                bestBusy: false,
                downloading: Object.create(null),
                cancelled: false
            };
        }

        static mergeOne(state, candidate) {
            if (!candidate || !candidate.downloadUrl) return false;
            // 迅雷同一文件常以不同 gcid 返回，按名称/格式/时长折叠，只展示一条。
            let dedupeKey = candidate.source === 'xunlei'
                ? 'x|' + String(candidate.title || '').toLowerCase() + '|' + candidate.format + '|' + (candidate.durationMs || 0)
                : 'u|' + candidate.downloadUrl;
            if (state.seenKeys[dedupeKey]) {
                let existing = state.seenKeys[dedupeKey];
                if (existing.language === 'unknown' && candidate.language !== 'unknown') {
                    existing.language = candidate.language;
                }
                return false;
            }
            candidate.id = 'c' + (++state.nextId);
            candidate.order = state.nextOrder++;
            state.seenKeys[dedupeKey] = candidate;
            state.candidates.push(candidate);
            return true;
        }

        static async runSearches(state) {
            state.pending = 1;
            state.sourceStatus.xunlei = 'loading';
            Subtitle.renderPanel(state);
            try {
                await Subtitle.searchXunlei(state);
            } catch (e) {
                state.sourceStatus.xunlei = 'failed';
                state.sourceErrors.xunlei.push('迅雷搜索异常：' + (e && e.message ? e.message : String(e)));
            }
            if (state.cancelled || subtitleActiveState !== state) return;
            state.pending = 0;
            Subtitle.renderPanel(state);

            if (!Subtitle.subtitlecatEnabled()) {
                state.sourceStatus.subtitlecat = 'disabled';
                Subtitle.renderPanel(state);
                return;
            }

            state.pending = 1;
            state.sourceStatus.subtitlecat = 'loading';
            Subtitle.renderPanel(state);
            try {
                await Subtitle.searchSubtitlecat(state);
            } catch (e) {
                state.sourceStatus.subtitlecat = 'failed';
                state.sourceErrors.subtitlecat.push('字幕猫搜索异常：' + (e && e.message ? e.message : String(e)));
            }
            if (state.cancelled || subtitleActiveState !== state) return;
            state.pending = 0;
            Subtitle.renderPanel(state);
        }

        static async searchXunlei(state) {
            let variants = state.variants.slice(0, SUBTITLE_MAX_XUNLEI_REQUESTS);
            let succeeded = 0;
            let added = 0;
            for (let i = 0; i < variants.length; i++) {
                if (state.cancelled) return;
                let variant = variants[i];
                let url = SUBTITLE_XUNLEI_API + '?gcid=&cid=&name=' + encodeURIComponent(variant);
                let response = null;
                try {
                    response = await Common.request(url, 'https://api-shoulei-ssl.xunlei.com/', 10000);
                } catch (e) {
                    state.sourceErrors.xunlei.push(variant + '：请求异常');
                    continue;
                }
                if (!response || !response.loadstuts || !(response.status >= 200 && response.status < 300)) {
                    state.sourceErrors.xunlei.push(variant + '：请求失败' + (response && response.status ? '（HTTP ' + response.status + '）' : ''));
                    continue;
                }
                succeeded++;
                let parsed = Subtitle.parseXunlei(response.responseText);
                if (parsed.error) {
                    state.sourceErrors.xunlei.push(variant + '：' + parsed.error);
                }
                for (let j = 0; j < parsed.items.length; j++) {
                    let item = parsed.items[j];
                    if (!Subtitle.keywordMatches(variant, item.name)) continue;
                    let candidate = Subtitle.xunleiItemToCandidate(item, variant);
                    if (candidate && Subtitle.mergeOne(state, candidate)) added++;
                }
                if (added > 0) {
                    state.sourceStatus.xunlei = 'ok';
                    Subtitle.renderPanel(state);
                }
            }
            state.sourceStatus.xunlei = added > 0 ? 'ok' : (succeeded > 0 ? 'no_result' : 'failed');
            Subtitle.renderPanel(state);
        }

        static parseXunlei(text) {
            let data = null;
            try {
                data = JSON.parse(String(text || '').replace(/^﻿/, ''));
            } catch (e) {
                return { items: [], error: '返回不是 JSON' };
            }
            if (!data || (data.code !== 0 && data.code !== '0')) {
                return { items: [], error: '接口 code=' + (data && data.code) };
            }
            let list = data.data;
            if (list && !Array.isArray(list) && Array.isArray(list.list)) {
                list = list.list;
            }
            if (!Array.isArray(list)) {
                return { items: [], error: '响应 data 不是数组' };
            }
            let items = [];
            for (let i = 0; i < list.length; i++) {
                let raw = list[i];
                if (!raw || typeof raw !== 'object') continue;
                let url = String(raw.url || raw.link || raw.download_url || '').trim();
                let name = String(raw.name || raw.filename || raw.title || '').trim();
                if (!url || !name) continue;
                let ext = String(raw.ext || '').replace(/^\./, '').toLowerCase() ||
                    Subtitle.extensionOf(url) || Subtitle.extensionOf(name);
                if (!SUBTITLE_FORMAT_RANK[ext]) continue;
                let languages = Array.isArray(raw.languages) ? raw.languages :
                    (typeof raw.languages === 'string' ? raw.languages.split(/[,/|、]/) : []);
                let language = Subtitle.languageFromHints(languages) ||
                    Subtitle.languageFromHint(name + ' ' + String(raw.simple_name || '')) || 'unknown';
                let duration = Number(raw.duration);
                items.push({
                    url: url,
                    name: name,
                    ext: ext,
                    language: language,
                    durationMs: isFinite(duration) && duration > 0 ? duration : 0,
                    score: Number(raw.score) || 0
                });
            }
            return { items: items, error: '' };
        }

        static extensionOf(value) {
            let text = String(value || '').split(/[?#]/)[0];
            let match = text.match(/\.([a-z0-9]{2,5})$/i);
            return match ? match[1].toLowerCase() : '';
        }

        static isAllowedXunleiUrl(url) {
            try {
                let parsed = new URL(url, location.href);
                return parsed.protocol === 'https:' &&
                    parsed.hostname === SUBTITLE_XUNLEI_CDN_HOST &&
                    !parsed.username && !parsed.password &&
                    (parsed.port === '' || parsed.port === '443');
            } catch (e) {
                return false;
            }
        }

        static xunleiItemToCandidate(item, variant) {
            if (!Subtitle.isAllowedXunleiUrl(item.url)) return null;
            return {
                source: 'xunlei',
                language: item.language,
                format: item.ext,
                title: item.name,
                matchedVariant: variant,
                detailUrl: SUBTITLE_XUNLEI_API + '?name=' + encodeURIComponent(variant),
                downloadUrl: item.url,
                durationMs: item.durationMs,
                score: item.score
            };
        }

        static async searchSubtitlecat(state) {
            let variants = state.variants.slice(0, SUBTITLE_MAX_SUBTITLECAT_SEARCHES);
            let matched = [];
            let seenHref = Object.create(null);
            let failures = [];
            let succeeded = 0;
            let chineseLinks = 0;

            for (let i = 0; i < variants.length; i++) {
                if (state.cancelled) return;
                let variant = variants[i];
                let url = SUBTITLECAT_BASE + 'index.php?search=' + encodeURIComponent(variant);
                let response = null;
                try {
                    response = await Common.request(url, SUBTITLECAT_BASE, 12000);
                } catch (e) {
                    failures.push(variant + '：请求异常');
                    continue;
                }
                if (!response || !response.loadstuts || !(response.status >= 200 && response.status < 300)) {
                    failures.push(variant + '：请求失败' + (response && response.status ? '（HTTP ' + response.status + '）' : ''));
                    continue;
                }
                succeeded++;
                let parsed = Subtitle.parseSubtitlecatSearch(response.responseText);
                if (parsed.blocked) {
                    failures.push(variant + '：站点返回验证页');
                    continue;
                }
                for (let j = 0; j < parsed.results.length; j++) {
                    let result = parsed.results[j];
                    if (!Subtitle.keywordMatches(variant, result.title)) continue;
                    let detailUrl = '';
                    try {
                        detailUrl = new URL(result.href, SUBTITLECAT_BASE).href;
                    } catch (e) {
                        continue;
                    }
                    if (seenHref[detailUrl]) continue;
                    seenHref[detailUrl] = true;
                    matched.push({ detailUrl: detailUrl, title: result.title, variant: variant });
                }
            }

            let details = matched.slice(0, SUBTITLE_MAX_SUBTITLECAT_DETAILS);
            let added = 0;
            for (let i = 0; i < details.length; i++) {
                if (state.cancelled) return;
                let entry = details[i];
                let response = null;
                try {
                    response = await Common.request(entry.detailUrl, SUBTITLECAT_BASE, 12000);
                } catch (e) {
                    failures.push(entry.title + '：详情请求异常');
                    continue;
                }
                if (!response || !response.loadstuts || !(response.status >= 200 && response.status < 300)) {
                    failures.push(entry.title + '：详情请求失败' + (response && response.status ? '（HTTP ' + response.status + '）' : ''));
                    continue;
                }
                let links = Subtitle.findSubtitlecatDownloads(response.responseText);
                let languages = ['zh-CN', 'zh-TW'];
                for (let j = 0; j < languages.length; j++) {
                    let language = languages[j];
                    let href = language === 'zh-CN' ? links.zhCN : links.zhTW;
                    if (!href) continue;
                    let downloadUrl = '';
                    try {
                        downloadUrl = new URL(href, entry.detailUrl).href;
                    } catch (e) {
                        continue;
                    }
                    if (!Subtitle.isAllowedSubtitlecatUrl(downloadUrl)) continue;
                    chineseLinks++;
                    let ext = Subtitle.extensionOf(downloadUrl);
                    if (!SUBTITLE_FORMAT_RANK[ext]) ext = 'srt';
                    if (Subtitle.mergeOne(state, {
                        source: 'subtitlecat',
                        language: language,
                        format: ext,
                        title: entry.title,
                        matchedVariant: entry.variant,
                        detailUrl: entry.detailUrl,
                        downloadUrl: downloadUrl,
                        durationMs: 0,
                        score: 0
                    })) {
                        added++;
                    }
                }
                if (added > 0) {
                    state.sourceStatus.subtitlecat = 'ok';
                    Subtitle.renderPanel(state);
                }
            }

            state.sourceErrors.subtitlecat = failures.slice();
            if (added > 0) {
                state.sourceStatus.subtitlecat = 'ok';
            } else if (succeeded === 0) {
                state.sourceStatus.subtitlecat = 'failed';
            } else if (matched.length > 0 && chineseLinks === 0) {
                state.sourceStatus.subtitlecat = failures.length > 0 ? 'failed' : 'no_chinese';
            } else {
                state.sourceStatus.subtitlecat = 'no_result';
            }
            if (failures.length > 0) {
                state.sourceErrors.subtitlecat.push('直连可能被阻断，可开启本地代理 ' + SUBTITLE_PROXY_HINT + ' 后重试');
            }
            Subtitle.renderPanel(state);
        }

        static parseSubtitlecatSearch(html) {
            let text = String(html || '');
            let doc = null;
            try {
                doc = Common.parsetext(text);
            } catch (e) {
                return { blocked: false, results: [] };
            }
            if (!doc) return { blocked: false, results: [] };
            let hasTable = doc.querySelector('table.sub-table') !== null;
            if (!hasTable && /Just a moment|cf-browser-verification|Attention Required|challenge-platform/i.test(text)) {
                return { blocked: true, results: [] };
            }
            let results = [];
            let seen = Object.create(null);
            let tables = doc.querySelectorAll('table.sub-table');
            for (let i = 0; i < tables.length; i++) {
                let table = tables[i];
                let style = String(table.getAttribute('style') || '').toLowerCase();
                if (/display\s*:\s*none/.test(style) || table.hasAttribute('hidden')) continue;
                let links = table.querySelectorAll('tr td a[href]');
                for (let j = 0; j < links.length; j++) {
                    let link = links[j];
                    let href = String(link.getAttribute('href') || '').trim();
                    let title = String(link.textContent || '').trim();
                    if (!href || !title || seen[href]) continue;
                    if (!/(^|\/)subs\//i.test(href)) continue;
                    seen[href] = true;
                    results.push({ href: href, title: title });
                }
            }
            return { blocked: false, results: results };
        }

        static findSubtitlecatDownloads(html) {
            let doc = null;
            try {
                doc = Common.parsetext(String(html || ''));
            } catch (e) {
                return { zhCN: null, zhTW: null };
            }
            if (!doc) return { zhCN: null, zhTW: null };
            let pick = (language) => {
                let direct = doc.querySelector('a.green-link#download_' + language);
                if (direct) {
                    let href = direct.getAttribute('href');
                    if (href) return href;
                }
                let links = doc.querySelectorAll('a.green-link');
                for (let i = 0; i < links.length; i++) {
                    let link = links[i];
                    let href = String(link.getAttribute('href') || '').trim();
                    if (!href) continue;
                    let id = String(link.getAttribute('id') || '');
                    if (id.slice(-(language.length + 1)) === '_' + language) return href;
                    if (href.toLowerCase().indexOf('-' + language.toLowerCase() + '.srt') !== -1) return href;
                }
                return null;
            };
            return { zhCN: pick('zh-CN'), zhTW: pick('zh-TW') };
        }

        static isAllowedSubtitlecatUrl(url) {
            try {
                let parsed = new URL(url, SUBTITLECAT_BASE);
                return parsed.protocol === 'https:' &&
                    /(^|\.)subtitlecat\.com$/i.test(parsed.hostname) &&
                    !parsed.username && !parsed.password;
            } catch (e) {
                return false;
            }
        }

        static decodeSubtitle(bytes) {
            if (bytes.length >= 3 && bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF) {
                return { text: new TextDecoder('utf-8').decode(bytes), encoding: 'utf-8' };
            }
            if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) {
                return { text: new TextDecoder('utf-16le').decode(bytes), encoding: 'utf-16le' };
            }
            if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
                return { text: new TextDecoder('utf-16be').decode(bytes), encoding: 'utf-16be' };
            }
            try {
                return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes), encoding: 'utf-8' };
            } catch (e) {
                // 继续尝试中文常见编码。
            }
            let decoded = [];
            let encodings = ['gb18030', 'big5'];
            for (let i = 0; i < encodings.length; i++) {
                try {
                    let text = new TextDecoder(encodings[i]).decode(bytes);
                    decoded.push({ text: text, encoding: encodings[i], score: Subtitle.scoreChineseText(text) });
                } catch (e) {
                    console.log('字幕编码不可用：' + encodings[i]);
                }
            }
            decoded.sort((left, right) => right.score - left.score);
            if (decoded.length > 0 && decoded[0].score > 0) return decoded[0];
            return { text: new TextDecoder('utf-8').decode(bytes), encoding: 'utf-8-fallback' };
        }

        static scoreChineseText(text) {
            let score = 0;
            for (let i = 0; i < text.length; i++) {
                let ch = text.charAt(i);
                if (SUBTITLE_COMMON_CHINESE.has(ch)) {
                    score += 5;
                } else if (SUBTITLE_SIMPLIFIED_CHARS.has(ch) || SUBTITLE_TRADITIONAL_CHARS.has(ch)) {
                    score += 2;
                } else if (SUBTITLE_HAN_CHAR_RE.test(ch)) {
                    score += 1;
                }
            }
            return score;
        }

        static detectFormatFromText(text) {
            let sample = String(text || '').replace(/^﻿/, '').slice(0, 8000);
            if (/^WEBVTT/.test(sample)) return 'vtt';
            if (/\[Script Info\]|\[Events\]|^\s*Dialogue:/im.test(sample)) {
                return /\[V4 Styles\]/.test(sample) ? 'ssa' : 'ass';
            }
            if (/-->/.test(sample) && /^\s*\d+\s*$/m.test(sample)) return 'srt';
            if (/^\s*\{\d+\}\{\d+\}/m.test(sample)) return 'sub';
            return null;
        }

        static detectChineseLanguage(text, hint) {
            let normalized = String(text || '').normalize('NFKC')
                .replace(/\{[^}]*\}/g, ' ')
                .replace(/<[^>]*>/g, ' ');
            let dialogueSample = [];
            let lines = normalized.split(/\r?\n/);
            for (let i = 0; i < lines.length && dialogueSample.length < 200; i++) {
                let match = lines[i].match(/^\s*Dialogue:\s*(.*)$/i);
                if (!match) continue;
                let parts = match[1].split(',');
                if (parts.length >= 10) dialogueSample.push(parts.slice(9).join(','));
            }
            if (dialogueSample.length > 0) normalized = dialogueSample.join(' ');

            let hanCount = (normalized.match(SUBTITLE_HAN_ALL_RE) || []).length;
            let kanaCount = (normalized.match(SUBTITLE_KANA_ALL_RE) || []).length;
            let simplified = 0;
            let traditional = 0;
            let common = 0;
            for (let i = 0; i < normalized.length; i++) {
                let ch = normalized.charAt(i);
                if (SUBTITLE_SIMPLIFIED_CHARS.has(ch)) {
                    simplified++;
                } else if (SUBTITLE_TRADITIONAL_CHARS.has(ch)) {
                    traditional++;
                }
                if (SUBTITLE_COMMON_CHINESE.has(ch)) common++;
            }
            let hintLanguage = hint && hint !== 'unknown' ? (Subtitle.languageFromHint(hint) || hint) : null;
            let isChinese = hanCount >= 20 &&
                kanaCount / Math.max(1, hanCount) < 0.15 &&
                (common >= 3 || hintLanguage !== null);
            let language = null;
            if (isChinese) {
                if (simplified > traditional) {
                    language = 'zh-CN';
                } else if (traditional > simplified) {
                    language = 'zh-TW';
                } else {
                    language = hintLanguage === 'zh-TW' ? 'zh-TW' : 'zh-CN';
                }
            }
            return { isChinese: isChinese, language: language, hanCount: hanCount, kanaCount: kanaCount };
        }

        static validateBytes(bytes, candidate) {
            if (!bytes || bytes.length === 0) return { ok: false, reason: 'empty' };
            if (bytes.length > SUBTITLE_MAX_BYTES) return { ok: false, reason: 'too_large' };
            let decoded = Subtitle.decodeSubtitle(bytes);
            let text = decoded.text.replace(/^﻿/, '');
            if (/^\s*<(?:!doctype|html|head|body)/i.test(text.slice(0, 512))) {
                return { ok: false, reason: 'html' };
            }
            let format = Subtitle.detectFormatFromText(text);
            if (!format) return { ok: false, reason: 'format' };
            let detection = Subtitle.detectChineseLanguage(text, candidate.language);
            let language = detection.language || (candidate.language !== 'unknown' ? candidate.language : '');
            return {
                ok: true,
                bytes: bytes,
                format: format,
                language: language,
                isChinese: detection.isChinese,
                text: text
            };
        }

        static sanitizeFilenamePart(value) {
            let text = String(value || '').trim()
                .replace(/[\\/:*?"<>|\r\n\t]/g, '-')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .replace(/^[-. ]+|[-. ]+$/g, '');
            return text.slice(0, 80);
        }

        static saveSubtitle(state, candidate, valid) {
            let code = Subtitle.sanitizeFilenamePart(state.avid) || 'subtitle';
            let filename = code + (valid.language ? '.' + valid.language : '') + '.' + valid.format;
            let blob = new Blob([valid.bytes], { type: 'application/octet-stream' });
            let objectUrl = URL.createObjectURL(blob);
            let link = document.createElement('a');
            link.href = objectUrl;
            link.download = filename;
            link.rel = 'noopener';
            link.style.display = 'none';
            document.body.appendChild(link);
            link.click();
            setTimeout(() => {
                URL.revokeObjectURL(objectUrl);
                if (link.parentNode) link.parentNode.removeChild(link);
            }, 1000);
            return filename;
        }

        static reasonText(reason, status) {
            if (reason === 'empty') return '文件为空';
            if (reason === 'too_large') return '文件超过 5MB';
            if (reason === 'html') return '返回的是网页错误页';
            if (reason === 'format') return '无法识别字幕格式';
            if (reason === 'no_bytes') return '浏览器未返回二进制数据';
            if (reason === 'busy') return '该字幕正在下载';
            if (reason === 'network') return '网络错误或超时' + (status ? '（HTTP ' + status + '）' : '');
            return '未知错误';
        }

        static async fetchAndValidate(candidate) {
            let referrer = candidate.source === 'subtitlecat' ? SUBTITLECAT_BASE : 'https://api-shoulei-ssl.xunlei.com/';
            let response = await Common.requestBytes(candidate.downloadUrl, referrer, 30000);
            if (!response || !response.loadstuts) {
                return { ok: false, reason: 'network', status: response && response.status ? response.status : 0 };
            }
            if (!response.bytes) return { ok: false, reason: 'no_bytes' };
            return Subtitle.validateBytes(response.bytes, candidate);
        }

        static async downloadCandidate(state, candidate, fromBest) {
            if (!candidate || state.downloading[candidate.id]) return { ok: false, reason: 'busy' };
            state.downloading[candidate.id] = true;
            state.message = '正在下载：' + candidate.title;
            state.messageError = false;
            Subtitle.renderPanel(state);

            let result = null;
            try {
                result = await Subtitle.fetchAndValidate(candidate);
            } catch (e) {
                console.log('字幕下载失败：', e);
                result = { ok: false, reason: 'network' };
            }
            delete state.downloading[candidate.id];

            if (result.ok) {
                try {
                    let filename = Subtitle.saveSubtitle(state, candidate, result);
                    state.message = '已下载：' + filename + (result.isChinese ? '' : '（内容可能不是中文字幕）');
                    state.messageError = false;
                    Common.notifiy('字幕下载', filename, icon);
                } catch (e) {
                    console.log('字幕保存失败：', e);
                    state.message = '保存失败：' + (e && e.message ? e.message : String(e));
                    state.messageError = true;
                }
            } else {
                state.message = '下载失败：' + Subtitle.reasonText(result.reason, result.status);
                state.messageError = true;
            }
            if (!state.cancelled && subtitleActiveState === state) {
                Subtitle.renderPanel(state);
            }
            return result;
        }

        static async downloadBest(state) {
            if (state.bestBusy || state.candidates.length === 0) return;
            state.bestBusy = true;
            state.message = '正在挑选最佳字幕…';
            state.messageError = false;
            Subtitle.renderPanel(state);

            let ranked = Subtitle.rankCandidates(state.candidates);
            let attempts = Math.min(ranked.length, SUBTITLE_BEST_MAX_ATTEMPTS);
            let fallback = null;
            for (let i = 0; i < attempts; i++) {
                if (state.cancelled) break;
                let candidate = ranked[i];
                state.message = '正在尝试 ' + (i + 1) + '/' + attempts + '：' + candidate.title;
                Subtitle.renderPanel(state);
                let result = null;
                try {
                    result = await Subtitle.fetchAndValidate(candidate);
                } catch (e) {
                    result = { ok: false, reason: 'network' };
                }
                if (!result.ok || !result.isChinese) continue;
                if (result.language === 'zh-CN') {
                    fallback = { candidate: candidate, result: result };
                    break;
                }
                if (!fallback) fallback = { candidate: candidate, result: result };
            }

            state.bestBusy = false;
            if (fallback) {
                try {
                    let filename = Subtitle.saveSubtitle(state, fallback.candidate, fallback.result);
                    state.message = '已下载：' + filename;
                    state.messageError = false;
                    Common.notifiy('字幕下载', filename, icon);
                } catch (e) {
                    console.log('字幕保存失败：', e);
                    state.message = '保存失败：' + (e && e.message ? e.message : String(e));
                    state.messageError = true;
                }
            } else {
                state.message = '未找到中文字幕';
                state.messageError = true;
            }
            if (!state.cancelled && subtitleActiveState === state) {
                Subtitle.renderPanel(state);
            }
        }

        static sourceStatusText(source, status, count) {
            let name = source === 'xunlei' ? '迅雷' : '字幕猫';
            if (status === 'waiting') return name + '：等待中';
            if (status === 'loading') return name + '：搜索中…';
            if (status === 'ok') return name + '：' + count + ' 条';
            if (status === 'no_result') return name + '：无结果';
            if (status === 'no_chinese') return name + '：无中文字幕';
            if (status === 'failed') return name + '：失败';
            if (status === 'disabled') return name + '：已关闭';
            return name;
        }

        static statusClass(status) {
            if (status === 'loading') return 'is-loading';
            if (status === 'ok') return 'is-ok';
            if (status === 'failed') return 'is-error';
            if (status === 'disabled') return 'is-disabled';
            return '';
        }

        static languageLabel(language) {
            if (language === 'zh-CN') return '简体';
            if (language === 'zh-TW') return '繁体';
            return '未知';
        }

        static sourceLabel(source) {
            return source === 'xunlei' ? '迅雷' : '字幕猫';
        }

        static ensurePanel() {
            if (subtitleOverlayEl) {
                // 页面被 SPA 重绘时，浮层可能脱离 body；这里补挂回去。
                if (!document.documentElement.contains(subtitleOverlayEl[0])) {
                    subtitleOverlayEl.appendTo(document.body);
                }
                return;
            }
            let html = `
                <div id="jav-sub-overlay" aria-hidden="true">
                    <div id="jav-sub-panel" role="dialog" aria-modal="true" aria-labelledby="jav-sub-title">
                        <div id="jav-sub-head">
                            <span id="jav-sub-title">字幕下载</span>
                            <span id="jav-sub-code"></span>
                            <button type="button" id="jav-sub-close" data-sub-action="close" aria-label="关闭">×</button>
                        </div>
                        <div id="jav-sub-status">
                            <span class="jav-sub-source" data-source="xunlei">迅雷：等待中</span>
                            <span class="jav-sub-source" data-source="subtitlecat">字幕猫：等待中</span>
                        </div>
                        <div id="jav-sub-errors"></div>
                        <div id="jav-sub-toolbar">
                            <button type="button" class="jav-sub-btn" id="jav-sub-best" data-sub-action="best">下载最佳</button>
                            <span id="jav-sub-message"></span>
                        </div>
                        <div id="jav-sub-body">
                            <table id="jav-sub-table">
                                <thead><tr><th>来源</th><th>标题</th><th>语言</th><th>格式</th><th>操作</th></tr></thead>
                                <tbody id="jav-sub-rows"></tbody>
                            </table>
                            <div id="jav-sub-loading">搜索中…</div>
                            <div id="jav-sub-empty" style="display:none;">未找到可用字幕。</div>
                        </div>
                    </div>
                </div>`;
            subtitleOverlayEl = $(html).appendTo(document.body);
            subtitleOverlayEl.on('click', function (e) {
                if (e.target === this) Subtitle.closePanel();
            });
            subtitleOverlayEl.on('click', '[data-sub-action="close"]', function (e) {
                e.preventDefault();
                Subtitle.closePanel();
            });
            subtitleOverlayEl.on('click', '[data-sub-action="best"]', function (e) {
                e.preventDefault();
                if (subtitleActiveState) Subtitle.downloadBest(subtitleActiveState);
            });
            subtitleOverlayEl.on('click', '[data-sub-action="download"]', function (e) {
                e.preventDefault();
                let state = subtitleActiveState;
                if (!state) return;
                let candidate = Subtitle.findCandidate(state, $(this).attr('data-sub-id'));
                if (candidate) Subtitle.downloadCandidate(state, candidate, false);
            });
        }

        static openPanel(avid) {
            if (!Subtitle.enabled()) return;
            if (subtitleActiveState) Subtitle.closePanel();
            Subtitle.addStyle();
            Subtitle.ensurePanel();
            let state = Subtitle.newState(avid);
            subtitleActiveState = state;
            subtitleLastFocus = document.activeElement;
            $('body').addClass('jav-sub-lock');
            $('#jav-sub-overlay').addClass('open').attr('aria-hidden', 'false');
            $('#jav-sub-rows').empty();
            $('#jav-sub-errors').empty();
            $('#jav-sub-message').removeClass('is-error').text('');
            $(document).off('keydown.javSub').on('keydown.javSub', function (e) {
                if (e.key === 'Escape') Subtitle.closePanel();
            });
            Subtitle.renderPanel(state);
            if (state.variants.length === 0) {
                state.sourceStatus.xunlei = 'failed';
                state.sourceStatus.subtitlecat = 'disabled';
                state.message = '无法识别番号';
                state.messageError = true;
                Subtitle.renderPanel(state);
                return;
            }
            Subtitle.runSearches(state);
        }

        static closePanel() {
            if (subtitleActiveState) subtitleActiveState.cancelled = true;
            subtitleActiveState = null;
            $(document).off('keydown.javSub');
            $('body').removeClass('jav-sub-lock');
            if (subtitleOverlayEl) subtitleOverlayEl.removeClass('open').attr('aria-hidden', 'true');
            if (subtitleLastFocus && document.documentElement.contains(subtitleLastFocus) && subtitleLastFocus.focus) {
                try {
                    subtitleLastFocus.focus();
                } catch (e) {
                    console.log('字幕面板焦点恢复失败：', e);
                }
            }
            subtitleLastFocus = null;
        }

        static renderPanel(state) {
            if (!state || subtitleActiveState !== state) return;
            $('#jav-sub-title').text('字幕下载');
            $('#jav-sub-code').text(state.avid ? '· ' + state.avid : '');
            let sources = ['xunlei', 'subtitlecat'];
            for (let i = 0; i < sources.length; i++) {
                let source = sources[i];
                let status = state.sourceStatus[source];
                let count = 0;
                for (let j = 0; j < state.candidates.length; j++) {
                    if (state.candidates[j].source === source) count++;
                }
                $('#jav-sub-status .jav-sub-source[data-source="' + source + '"]')
                    .text(Subtitle.sourceStatusText(source, status, count))
                    .removeClass('is-loading is-ok is-error is-disabled')
                    .addClass(Subtitle.statusClass(status))
                    .attr('title', (state.sourceErrors[source] || []).join('；'));
            }

            let $errors = $('#jav-sub-errors').empty();
            let allErrors = (state.sourceErrors.xunlei || []).concat(state.sourceErrors.subtitlecat || []);
            for (let i = 0; i < allErrors.length; i++) {
                if (allErrors[i]) $('<div>').text(allErrors[i]).appendTo($errors);
            }

            let ranked = Subtitle.rankCandidates(state.candidates);
            let $rows = $('#jav-sub-rows').empty();
            for (let i = 0; i < ranked.length; i++) {
                $rows.append(Subtitle.buildRow(state, ranked[i]));
            }

            let loading = state.pending > 0 && ranked.length === 0;
            $('#jav-sub-loading').toggle(loading);
            if (loading) {
                $('#jav-sub-loading').text(state.sourceStatus.xunlei === 'loading' ? '正在搜索迅雷字幕库…' : '正在搜索字幕猫…');
            }
            let empty = ranked.length === 0 && state.pending === 0;
            $('#jav-sub-empty').toggle(empty).text(empty ? ('未找到可用字幕（已尝试 ' + state.variants.join(' / ') + '）') : '');

            let $best = $('#jav-sub-best');
            $best.prop('disabled', state.bestBusy || ranked.length === 0);
            $best.text(state.bestBusy ? '下载中…' : '下载最佳');
            $('#jav-sub-message').text(state.message || '').toggleClass('is-error', !!state.messageError);
        }

        static buildRow(state, candidate) {
            let $row = $('<tr>').attr('data-sub-id', candidate.id);
            $('<td>').append($('<span class="jav-sub-badge">').text(Subtitle.sourceLabel(candidate.source))).appendTo($row);
            $('<td class="jav-sub-title-cell">')
                .append($('<span class="jav-sub-title-text">').attr('title', candidate.title).text(candidate.title))
                .appendTo($row);
            $('<td>').text(Subtitle.languageLabel(candidate.language)).appendTo($row);
            $('<td>').text(String(candidate.format || '').toUpperCase()).appendTo($row);
            let $button = $('<button type="button" class="jav-sub-btn jav-sub-dl">')
                .attr('data-sub-action', 'download')
                .attr('data-sub-id', candidate.id)
                .text('下载');
            if (state.downloading[candidate.id]) {
                $button.prop('disabled', true).text('下载中…');
            } else if (state.bestBusy) {
                $button.prop('disabled', true);
            }
            $('<td>').append($button).appendTo($row);
            return $row;
        }

        static entryHtml(style) {
            return '<div id="jav-sub-entry" class="item"><table><tbody><tr>' +
                '<td class="header">字幕下载:</td>' +
                '<td><a href="javascript:void(0);" class="jav-sub-trigger">搜索/下载</a></td>' +
                '</tr></tbody></table></div>';
        }

        static mount(avid, options) {
            if (!Subtitle.enabled()) return false;
            let code = Subtitle.normalizeAvid(avid);
            if (!code) return false;
            if ($('#jav-sub-entry').length) return true;
            Subtitle.addStyle();
            let anchors = options && options.anchors ? options.anchors : [];
            let $entry = $(Subtitle.entryHtml());
            $entry.find('.jav-sub-trigger').attr('data-avid', code).on('click', function (e) {
                e.preventDefault();
                Subtitle.openPanel($(this).attr('data-avid') || code);
            });
            for (let i = 0; i < anchors.length; i++) {
                let $anchor = $(anchors[i].selector).first();
                if (!$anchor.length) continue;
                let position = anchors[i].position || 'after';
                if (position === 'append') {
                    $anchor.append($entry);
                } else if (position === 'prepend') {
                    $anchor.prepend($entry);
                } else if (position === 'before') {
                    $anchor.before($entry);
                } else {
                    $anchor.after($entry);
                }
                return true;
            }
            console.warn('字幕下载入口未找到插入位置：' + code);
            return false;
        }
    }

    class Jav {
        /**
         * 加载数据  todo 改进
         * @param {String} pageName 访问网页名
         */
        static loadData(pageName, queue) {
            Common.toString();// 无此步骤Common作用域失效,暂时未知原因
            let todo = async () => {    // todo 190628
                await this.loadPageNumData(pageName, 1);
                for (let i = 2; i < GM_getValue(pageName + "_pageNum") + 1; i++) {
                    queue.push(() => {
                        let defer = $.Deferred();
                        this.loadPageNumData(pageName, i).then(() => {
                            defer.resolve();
                        });
                        return defer.promise();
                    });
                }
            };
            return todo();
        }

        static loadPageNumData(pageName, PageNum) {
            let url = location.origin + "/cn/" + pageName + ".php?&sort=added&page=" + PageNum;// console.log("打开链接url:" + url);
            let commonClass = Common;// 无此步骤Common作用域失效,暂时未知原因
            let promise1 = Common.request(url);
            promise1.then((result) => {
                return new Promise(resolve => {
                    if ($.type(result) !== "function" && result.status !== 200) {
                        return resolve();
                    }
                    let doc = result.responseText;
                    //设置初始化总页数
                    if (PageNum == 1) {
                        let docArr = doc.split("的影片: ");
                        let totalNum = parseInt(docArr[1].substring(0, docArr[1].search(/<\/div/)));
                        GM_setValue(pageName + "_pageNum", parseInt((totalNum + 19) / 20));
                    }
                    let tableText = doc.substring(doc.search(/<table class="videotextlist">/), doc.search(/<table style="width: 95%; margin: 10px auto;">/));
                    //<table class="videotextlist">  //<table style="width: 95%; margin: 10px auto;">
                    let $movList = $(commonClass.parsetext(tableText)).find("tr");
                    let indexArrStr = "0";
                    let timeArrStr = "0";
                    let myBrowseJson = "";
                    for (let i = 1; i < $movList.length; i++) {
                        let movie = $movList.get(i);
                        let $aEle = $($(movie).children("td.title").find("a").get(0));
                        // 索引编码
                        let index_cd = $aEle.attr("href").split("=")[1];
                        // 番号
                        let code = $aEle.attr("title").match(/^[A-Za-z0-9-]+/g);
                        // 创建时间
                        let add_time = $($(movie).children("td").get(2)).text();
                        indexArrStr = indexArrStr + index_cd + ',';
                        timeArrStr = timeArrStr + add_time + "|";
                        myBrowseJson = myBrowseJson + `{"index_cd":"${index_cd}","code":"${code}","add_time":"${add_time}"},`;
                    }

                    // 保存当前页的json格式数据
                    GM_setValue(pageName + "_myBrowseJson" + result.finalUrl.split("page=")[1], myBrowseJson);
                    console.log("处理完url:" + location.origin + "/ja/" + pageName + ".php?&sort=added&page=" + PageNum);
                    resolve();
                });
            });
            return promise1;
        }

        /**
         * 合并json数据
         * @param {string} pageName 访问网页名
         */
        static mergeJson(pageName) {
            // 读取访问指定网页的页数量
            var p = GM_getValue(pageName + "_pageNum");
            if (p > 0) {
                GM_setValue(pageName + "_myBrowseJsonAll", "");
                // 循环合并Json,以同步方式保存.
                let loopMerge = async () => {
                    for (let i = 1; i < p; i++) {
                        let tempJson = GM_getValue(pageName + "_myBrowseJson" + i);
                        if (tempJson && tempJson !== "") {
                            await new Promise(resolve => {
                                GM_setValue(pageName + "_myBrowseJsonAll", GM_getValue(pageName + "_myBrowseJsonAll") + tempJson);
                                resolve();
                            })
                        }
                    }
                };
                return loopMerge().then(() => {
                    console.log("doNum:" + (GM_getValue("doNum") + 1) + "  --" + pageName);
                    GM_setValue("doNum", GM_getValue("doNum") + 1);
                });
            }
        }

        /**
          * JSON数组去重
          * @param {Array} array Array
          * @param {string} key 唯一的key名，根据此键名进行去重
          * @param {function} func
          */
        static uniqueArray(array, key, func) {
            var result = [array[0]];
            for (var i = 1; i < array.length; i++) {
                var item = array[i];
                var repeat = false;
                for (var j = 0; j < result.length; j++) {
                    if (item[key] == result[j][key]) {
                        func(item, result[j]);
                        repeat = true;
                        break;
                    }
                }
                if (!repeat) {
                    result.push(item);
                }
            }
            return result;
        }



        /**
         * 初始化同步保存数据方法
         */
        static syncSaveData() {
            GM_setValue("doNum", 0);//console.log("saveData");
            let pm1 = this.mergeJson("mv_wanted");
            let pm2 = this.mergeJson("mv_watched");
            let pm3 = this.mergeJson("mv_owned");

            Promise.all([pm1, pm2, pm3]).then(() => {
                console.log("mergeJson处理完毕");
                if (GM_getValue("doNum") === 3) {
                    let j1 = GM_getValue("mv_wanted_myBrowseJsonAll");
                    let j2 = GM_getValue("mv_watched_myBrowseJsonAll");
                    let j3 = GM_getValue("mv_owned_myBrowseJsonAll");
                    //let myBrowseAll = j3.substring(0, j3.length - 1);
                    let myBrowseAll = j1 + j2 + j3.substring(0, j3.length - 1);
                    let myBrowseArray = JSON.parse("[" + myBrowseAll + "]");

                    //json数组去重
                    myBrowseArray = this.uniqueArray(myBrowseArray, "index_cd", (item, resultObj) => {
                        if (item["add_time"] < resultObj["add_time"]) {
                            resultObj["add_time"] = item["add_time"];
                        }
                    });
                    GM_setValue("myBrowseAllData", JSON.stringify(myBrowseArray));
                    //应同步的总数
                    GM_setValue("myBrowseAllNum", myBrowseArray.length);//console.log(JSON.stringify(myBrowseArray));

                    let startTime = new Date();//console.log("startTime: " + startTime);
                    let b = GM_getValue(domain + "_stepTwo_V3", false);
                    if (!b) {
                        let jsonObj;
                        let row;
                        for (let i = 0; i < myBrowseArray.length; i++) {
                            jsonObj = myBrowseArray[i];
                            row = myMovie.createRow({
                                'index_cd': jsonObj.index_cd,
                                'code': jsonObj.code,
                                'release_date': '',
                                'duration': '',
                                'director': '',
                                'maker': '',
                                'score': '',
                                'actor': '',
                                'cover_img_url': '',
                                'thumbnail_url': '',
                                'prev_img_url': '',
                                'movie_name': '',
                                'publisher': '',
                                'add_time': jsonObj.add_time,
                                'pick_code': '',
                                'is_browse': true,
                                'is_want': 2,
                                'is_seen': 2,
                                'is_have': 2,
                                'is_sync': false
                            });
                            javDb.insertOrReplace().into(myMovie).values([row]).exec();
                            Common.addBrowseJavidCache(jsonObj.code);
                        }
                        // 如果保存影片数量大于等于需同步总数，则同步完成
                        if (GM_getValue(domain + "_saveMovieNum", 0) >= myBrowseArray.length) {
                            GM_setValue(domain + "_stepTwo_V3", true);
                            GM_setValue(domain + "_doDataSyncStepAll_V3", true);
                        }
                        console.log(domain + "_stepTwoTime:" + (new Date() - startTime));
                        return Promise.resolve();
                    }
                }
            });
        }

        static getMovie($doc) {
            let $titleLink = $('#video_title a', $doc);
            return {
                index_cd: Common.getJavlibIndexCd($titleLink.length ? $titleLink.attr('href') : ''),
                code: $('.header', $doc)[0].nextElementSibling.textContent,
                release_date: $('#video_date .text', $doc).text(),
                duration: $('#video_length .text', $doc).text(),
                director: $('#video_director .text', $doc).text(),
                maker: $('#video_maker .text', $doc).text(),
                score: $('#video_review .text .score', $doc).text(),
                actor: $('#video_cast .text', $doc).text(),
                cover_img_url: $('#video_jacket_img', $doc).attr("src").replace("http://", "").replace("https://", ""),
                thumbnail_url: $('#video_jacket_img', $doc).attr("src").replace("http://", "").replace("https://", "").replace("pl", "ps"),
                prev_img_url: "",
                movie_name: $('#video_title a', $doc).text(),
                publisher: $('#video_label .text a', $doc).text(),
                add_time: (new Date()).Format("yyyy-MM-dd hh:mm:ss"),
                pick_code: '',
                is_browse: true,
                is_want: ($('#subscribed .smallbutton.hidden', $doc).length > 0) ? 1 : 0,
                is_seen: ($('#watched .smallbutton.hidden', $doc).length > 0) ? 1 : 0,
                is_have: ($('#owned .smallbutton.hidden', $doc).length > 0) ? 1 : 0,
                is_sync: true
            }
        }
        /**
         * 同步movie信息到myMovie表中
         * @param result 页面响应结果
         */
        static syncMovie(result) {
            let commonClass = Common;// 无此步骤Common作用域失效,暂时未知原因
            let $doc = $(commonClass.parsetext(result.responseText));
            let movie = Jav.getMovie($doc);
            let myBrowseJsonArray = JSON.parse(GM_getValue("myBrowseAllData", "[]"));
            if (myBrowseJsonArray.length > 0) {
                let finalIndexCd = Common.getJavlibIndexCd(result.finalUrl);
                let jsonObj = myBrowseJsonArray.filter((p) => {
                    return p.index_cd == finalIndexCd;
                });
                if (jsonObj.length > 0) movie.add_time = jsonObj[0].add_time;
            }
            let row = myMovie.createRow(movie);
            javDb.insertOrReplace().into(myMovie).values([row]).exec();
        }

        /**
         * javlib记录已阅影片
         */
        static javlibSaveData(AVID, pickcode, pm_mater) {
            //console.log($(document));
            let movie = Jav.getMovie($(document));
            movie.pick_code = pickcode;
            let newId = Common.getAvCode(AVID);
            Common.addBrowseJavidCache(AVID);
            if(AVID !== newId) Common.addBrowseJavidCache(newId);
            pm_mater.then(() => {
                //查找是否存在此番号数据
                return javDb.select().from(myMovie).where(myMovie.index_cd.eq(movie.index_cd)).exec()
                    .then((results) => {
                        if (results.length > 0) movie.add_time = results[0].add_time;
                        let row = myMovie.createRow(movie);
                        javDb.insertOrReplace().into(myMovie).values([row]).exec();
                        console.log(`${movie.code} 已经存入已阅影片`);
                    });
            });
        }

        /**
         * 针对页面的番号信息增加功能及样式修改. javlib使用
         * @returns {string} 番号
         */
        static getAvidAndChgPage() {
            let AVID = $('.header')[0].nextElementSibling.textContent;
            // 实现点击番号复制到系统剪贴板 todo 181221v1
            $('.header')[0].nextElementSibling.id = "avid";
            $('#avid').empty().attr("title", "点击复制番号").attr("avid", AVID);
            let a_avid = document.createElement('a');
            $(a_avid).attr("href", "#").append(AVID);
            $(a_avid).click(() => {
                GM_setClipboard($('#avid').attr("avid"));
            });
            $('#avid').append(a_avid);
            $('#avid').after("<span style='color:red;'>(←点击复制)</span>");
            $($('.header')[0]).attr("class", "header_hobby");
            return AVID;
        }

        static waterfallButton() {
            // 瀑布流ui按钮
            let a3 = document.createElement('a');
            (waterfallScrollStatus > 0) ? $(a3).append('关闭瀑布流&nbsp;&nbsp;') : $(a3).append('开启瀑布流&nbsp;&nbsp;');
            $(a3).css({
                "color": "blue",
                "font": "bold 12px monospace"
            });
            $(a3).attr("href", "#");
            $(a3).click(function () {
                if ((/关闭/g).test($(this).html())) {
                    GM_setValue('scroll_status', 0);
                } else {
                    GM_setValue('scroll_status', 1);
                }
                window.location.reload();
            });
            return a3;
        }

        static javlibaryScript() {
            let a3 = this.waterfallButton();
            if ((/(JAVLibrary)/g).test(document.title)) {
                //数据库初始化  start01
                var pm_mater = Common.getSchemaBuilder().connect({
                    storeType: lf.schema.DataStoreType.INDEXED_DB
                }).then((database) => {
                    javDb = database;
                    myMovie = javDb.getSchema().table('MyMovie');
                    //javDb.delete().from(myMovie).exec();// 清空MyMovie表数据.
                    return javDb.select().from(myMovie).where(myMovie.is_browse.eq(true)).exec();
                }).then((results) => {
                    console.log("已经保存已阅影片数量:" + results.length);
                    GM_setValue(domain + "_saveMovieNum", results.length);
                    // results.forEach(function(row) {
                    //     console.log(row['index_cd'],'|',row['code'],'|', row['add_time'],'|',row['movie_name']);
                    // });
                    if (document.URL.indexOf("bestrated") > 0) {
                        $(".left select").after("<a href='/cn/vl_bestrated.php?deleteTwoMonthAway' class='hobby-a'>&nbsp;&nbsp;只看近两月份</a>");
                        $(".left select").after("<a href='/cn/vl_bestrated.php?deleteOneMonthAway' class='hobby-a'>&nbsp;&nbsp;只看当前月份</a>");
                        $(".left select").after("<a href='/cn/vl_bestrated.php?filterMyBrowse' class='hobby-a'>&nbsp;&nbsp;不看我阅览过(上个月)</a>");
                        $(".left select").after("<a href='/cn/vl_bestrated.php?filterMyBrowse&mode=2' class='hobby-a'>&nbsp;&nbsp;不看我阅览过(全部)</a>");
                        //todo
                    } else if (document.URL.indexOf("vl_newrelease") > 0 || document.URL.indexOf("vl_update") > 0
                        || document.URL.indexOf("vl_genre") > 0 || document.URL.indexOf("vl_mostwanted") > 0) {
                        $(".displaymode .right").prepend("<a href='" + document.location.origin + document.location.pathname
                            + "?delete9down" + document.location.search.replace('?', '&') + "' class='hobby-a'>只看9分以上&nbsp;&nbsp;</a>");
                        $(".displaymode .right").prepend("<a href='" + document.location.origin + document.location.pathname
                            + "?delete8down" + document.location.search.replace('?', '&') + "' class='hobby-a'>只看8分以上&nbsp;&nbsp;</a>");
                        $(".displaymode .right").prepend("<a href='" + document.location.origin + document.location.pathname
                            + "?delete7down" + document.location.search.replace('?', '&') + "' class='hobby-a'>只看7分以上&nbsp;&nbsp;</a>");
                    }

                    if ((/(bestrated|newrelease|newentries|vl_update|mostwanted|vl_star)/g).test(document.URL) ||
                        (/(vl_genre|vl_searchbycombo|mv_owned|mv_watched|mv_wanted|mv_visited)/g).test(document.URL) ||
                        (/(vl_label|vl_maker|vl_director|vl_searchbyid|userwanted|userowned)/g).test(document.URL)) {

                        // 指定站点页面加入瀑布流控制按钮
                        $(".displaymode .right").prepend($(a3));

                        // 瀑布流脚本
                        thirdparty.waterfallScrollInit();

                        let a1 = document.createElement('a');

                        $(a1).append('按【VR】+评分排序&nbsp;&nbsp;');
                        $(a1).css({
                            "color": "blue",
                            "font": "bold 12px monospace"
                        });
                        $(a1).attr("href", "#");
                        $(a1).click(() => {
                            let div_array = $("div.videos div.video");
                            div_array.sort((a, b) => {
                                let a_score = parseFloat($(a).children("a").attr("score"));
                                let b_score = parseFloat($(b).children("a").attr("score"));
                                if (a_score > b_score) {
                                    return -1;
                                } else if (a_score === b_score) {
                                    return 0;
                                } else {
                                    return 1;
                                }
                            });
                            div_array.sort((a, b) => {
                                let a_val = $(a).children("a").attr("title").indexOf("【VR】") >= 0 ? 1 : 0;
                                let b_val = $(b).children("a").attr("title").indexOf("【VR】") >= 0 ? 1 : 0;
                                if (a_val > b_val) {
                                    return -1;
                                } else if (a_val === b_val) {
                                    return 0;
                                } else {
                                    return 1;
                                }
                            });
                            // 删除Dom列表数据关系，重新添加排序数据
                            div_array.detach().appendTo("#waterfall");
                        });

                        let a2 = $(a1).clone();
                        $(a2).html('按时间排序&nbsp;&nbsp;');
                        $(a2).click(() => {
                            let div_array = $("div.videos div.video");
                            div_array.sort((a, b) => {
                                let a_time = new Date($(a).children("a").attr("release_date").replace(/-/g, "\/")).getTime();
                                let b_time = new Date($(b).children("a").attr("release_date").replace(/-/g, "\/")).getTime();
                                let a_score = parseFloat($(a).children("a").attr("score"));
                                let b_score = parseFloat($(b).children("a").attr("score"));
                                if (a_time > b_time) {
                                    return -1;
                                } else if (a_time === b_time) {
                                    return (a_score > b_score) ? -1 : 1;
                                } else {
                                    return 1;
                                }
                            });

                            // 删除Dom列表数据关系，重新添加排序数据
                            div_array.detach().appendTo("#waterfall");
                        });
                        $(".displaymode .right").prepend($(a2));
                        $(".displaymode .right").prepend($(a1));
                    }
                });
                //JavWebSql.DBinit();
                if ($('a[href="myaccount.php"]').length) {
                    // 已经登录
                    // 从未同步过,同步云数据到本地数据库
                    let isSync = GM_getValue(domain + "_doDataSyncStepAll_V3", false);
                    console.log(domain + "  是否同步过：" + isSync);
                    if (!isSync) {
                        pm_mater.then(() => {
                            return new Promise(resolve => {
                                var hasStepOne = GM_getValue(domain + "_stepOne_V3", false);
                                let stepOneStartTime = new Date();
                                console.log(domain + "  同步是否完成第一步：" + hasStepOne);
                                if (!hasStepOne) {
                                    // 立即下载数据
                                    GM_setValue("mv_wanted_pageNum", 0);
                                    GM_setValue("mv_watched_pageNum", 0);
                                    GM_setValue("mv_owned_pageNum", 0);

                                    //start02 todo lovefieldDB
                                    // 创建请求队列  //浏览器对同一域名进行请求的最大并发连接数:chrome为6
                                    let queue = new Queue(7);
                                    // 读取想要的影片
                                    this.loadData("mv_wanted", queue);
                                    // 读取看过的影片
                                    this.loadData("mv_watched", queue);
                                    // 读取拥有的影片
                                    this.loadData("mv_owned", queue);
                                    // 延迟1秒运行定时循环函数
                                    setTimeout(() => {
                                        // 定时循环函数,当队列执行完成时结束
                                        var s4 = setInterval(() => {
                                            //console.log("queue.taskList.length : " + queue.taskList.length);
                                            if (queue.taskList.length == 0) {
                                                let end_num = 0;
                                                for (let i = 0, l = queue.threads.length; i < l; i++) {
                                                    if (queue.threads[i].promise.state() === 'resolved') {
                                                        end_num++;
                                                    }
                                                }
                                                if (end_num == queue.threads.length) {
                                                    GM_setValue(domain + "_stepOne_V3", true);  // todo 需打开
                                                    console.log(domain + "_stepOneTime:" + (new Date() - stepOneStartTime));
                                                    clearInterval(s4);
                                                    return resolve();
                                                }
                                            }
                                        }, 300);
                                    }, 1000);
                                } else {
                                    return resolve();
                                }
                            });
                        }).then(() => {
                            this.syncSaveData();
                        });
                    }
                    // 增加同步数据到本地的触发按钮
                }

                // 新增VR发行、FC2发行菜单入口
                $('.menul1 ul li:contains("新发行")').after('<li><a href="https://onejav.com/popular/?amateur=1" target="_blank" style="color: red;">FC2发行</a></li>');
                $('.menul1 ul li:contains("新发行")').after('<li><a href="vl_genre.php?g=aaua" style="color: red;">VR发行</a></li>');
                

                // 处理javlib番号详情页面的脚本
                if ($('.header').length && $('meta[name="keywords"]').length) {
                    //获取番号影片详情页的番号  例如：http://www.javlibrary.com/cn/?v=javli7j724
                    let AVID = this.getAvidAndChgPage();

                    window.onload = () => {
                        $('iframe').remove();
                    };
                    let pickcode = '';

                    // 样张放大浮层：缩略图保持原位，大图居中显示并支持拖动
                    GM_addStyle(`
                        .previewthumbs img { cursor: zoom-in; }
                        #jav-preview-overlay {
                            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
                            z-index: 100000; background: rgba(0,0,0,.78);
                            display: none; align-items: center; justify-content: center;
                        }
                        #jav-preview-overlay.open { display: flex; }
                        #jav-preview-overlay img {
                            max-width: 92vw; max-height: 92vh; width: auto; height: auto;
                            box-shadow: 0 0 24px rgba(0,0,0,.7);
                            cursor: grab; user-select: none; -webkit-user-drag: none;
                            touch-action: none;
                        }
                        #jav-preview-overlay img.dragging { cursor: grabbing; }
                        #jav-preview-tools {
                            position: fixed; top: 16px; right: 16px; z-index: 100001;
                            display: flex; gap: 8px;
                        }
                        #jav-preview-tools button {
                            min-width: 36px; height: 36px; padding: 0 10px;
                            border: 0; border-radius: 18px; cursor: pointer;
                            background: rgba(255,255,255,.9); color: #222; font-size: 18px; line-height: 1;
                        }
                        #jav-preview-tools button:hover { background: #fff; }
                    `);
                    let $previewOverlay = $('#jav-preview-overlay');
                    if (!$previewOverlay.length) {
                        $previewOverlay = $(
                            '<div id="jav-preview-overlay"><img alt="">' +
                            '<div id="jav-preview-tools">' +
                            '<button type="button" data-op="out" title="缩小">−</button>' +
                            '<button type="button" data-op="reset" title="还原大小和位置">重置</button>' +
                            '<button type="button" data-op="in" title="放大">+</button>' +
                            '</div></div>'
                        ).appendTo(document.body);
                    }
                    let previewOverlayImg = $previewOverlay.find('img')[0];
                    let previewOffsetX = 0, previewOffsetY = 0;
                    let previewScale = 1;
                    let previewDrag = null;
                    function applyPreviewTransform() {
                        previewOverlayImg.style.transform = `translate(${previewOffsetX}px, ${previewOffsetY}px) scale(${previewScale})`;
                    }
                    function resetPreviewOverlay() {
                        previewOffsetX = 0;
                        previewOffsetY = 0;
                        previewScale = 1;
                        previewDrag = null;
                        applyPreviewTransform();
                        previewOverlayImg.classList.remove('dragging');
                    }
                    function openPreview(largeSrc) {
                        if (!largeSrc) return;
                        resetPreviewOverlay();
                        previewOverlayImg.src = largeSrc;
                        $previewOverlay.addClass('open');
                    }
                    function closePreview() {
                        $previewOverlay.removeClass('open');
                        previewOverlayImg.removeAttribute('src');
                        resetPreviewOverlay();
                    }
                    $previewOverlay.off('click.javPreview').on('click.javPreview', function (e) {
                        if (e.target === this) closePreview();
                    });
                    $previewOverlay.off('wheel.javPreview').on('wheel.javPreview', function (e) {
                        if (!$previewOverlay.hasClass('open')) return;
                        e.preventDefault();
                        let oe = e.originalEvent || e;
                        previewScale = oe.deltaY > 0 ? Math.max(0.2, previewScale / 1.1) : Math.min(5, previewScale * 1.1);
                        applyPreviewTransform();
                    });
                    $previewOverlay.off('click.javPreviewTools').on('click.javPreviewTools', '#jav-preview-tools button', function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        let op = $(this).data('op');
                        if (op === 'in') {
                            previewScale = Math.min(5, previewScale * 1.2);
                        } else if (op === 'out') {
                            previewScale = Math.max(0.2, previewScale / 1.2);
                        } else {
                            previewOffsetX = 0;
                            previewOffsetY = 0;
                            previewScale = 1;
                        }
                        applyPreviewTransform();
                    });
                    previewOverlayImg.onpointerdown = function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        previewDrag = {
                            pointerId: e.pointerId,
                            startX: e.clientX,
                            startY: e.clientY,
                            baseX: previewOffsetX,
                            baseY: previewOffsetY,
                            moved: false
                        };
                        try { previewOverlayImg.setPointerCapture(e.pointerId); } catch (err) { }
                        previewOverlayImg.classList.add('dragging');
                        previewOverlayImg.addEventListener('pointermove', onPreviewPointerMove);
                        previewOverlayImg.addEventListener('pointerup', onPreviewPointerUp);
                        previewOverlayImg.addEventListener('pointercancel', onPreviewPointerUp);
                    };
                    function onPreviewPointerMove(e) {
                        if (!previewDrag || e.pointerId !== previewDrag.pointerId) return;
                        let dx = e.clientX - previewDrag.startX;
                        let dy = e.clientY - previewDrag.startY;
                        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) previewDrag.moved = true;
                        previewOffsetX = previewDrag.baseX + dx;
                        previewOffsetY = previewDrag.baseY + dy;
                        applyPreviewTransform();
                    }
                    function onPreviewPointerUp(e) {
                        if (!previewDrag || e.pointerId !== previewDrag.pointerId) return;
                        let moved = previewDrag.moved;
                        try { previewOverlayImg.releasePointerCapture(e.pointerId); } catch (err) { }
                        previewOverlayImg.classList.remove('dragging');
                        previewOverlayImg.removeEventListener('pointermove', onPreviewPointerMove);
                        previewOverlayImg.removeEventListener('pointerup', onPreviewPointerUp);
                        previewOverlayImg.removeEventListener('pointercancel', onPreviewPointerUp);
                        previewDrag = null;
                        if (!moved) closePreview(); // 单击大图关闭
                    }
                    document.addEventListener('keydown', function (e) {
                        if (e.key === 'Escape' && $previewOverlay.hasClass('open')) closePreview();
                    });
                    let imgs = $('.previewthumbs>img').clone();
                    $('.previewthumbs>img').remove();
                    imgs.each((i, img) => {
                        $(img).on('click', function (e) {
                            e.preventDefault();
                            e.stopPropagation();
                            openPreview(this.src.replace("-", "jp-"));
                        });
                        $('.previewthumbs').eq(0).append(img);
                    });

                    // 站点自身可能仍给样张包了外链，捕获阶段拦截，确保点击只放大不跳转
                    const sampleLinkRe = /pics\.dmm\.co\.jp\/digital\/video\/|cf\.javfree\.me/i;
                    document.addEventListener('click', function (e) {
                        let target = e.target;
                        let a = target && target.closest ? target.closest('a') : null;
                        if (!a || !sampleLinkRe.test(a.href)) return;
                        let img = target.tagName === 'IMG' ? target : a.querySelector('img');
                        if (!img || img.id === 'javRealImg') return;
                        e.preventDefault();
                        e.stopPropagation();
                        e.stopImmediatePropagation();
                        openPreview(a.href);
                    }, true);

                    //加入坐标div，辅助插入元素
                    $('#video_genres').before(`<div id="zuobiao" class="item"></div>`);
                    let $div_zuobiao = $('#zuobiao');

                    console.log("番号输出:" + AVID);
                    // 页面重排（不再单独插入预览大图）
                    let divEle = $("div[id='video_title']")[0];
                    if (divEle) {
                        $(divEle).after(
                            '<div style="width: 100%;height: 100%;display: inline-block;margin: 0px 0px 0px 0px;">' +
                            '<div id="hobby_div_left" style="float: left;min-width: 60%;"></div>' +
                            '<div id="hobby_div_right" style="float: left;min-width: 66px;"></div>' +
                            '</div>'
                        );
                        $('#hobby_div_left').append($('#video_jacket_info'));
                        $('#hobby_div_left').append($('#video_favorite_edit'));
                    }

                    // blogjav 1080p 封面与普通封面追加到 10 张样张后面，复用浮层的缩放/拖动
                    Common.getBlogJavPreviewImages(Common.getAvCode(AVID)).then(imgs => {
                        if (!imgs) return;
                        // 复用前面样张的尺寸/样式，避免原图把整行撑大
                        let $ref = $('.previewthumbs img').first();
                        let appendedUrls = [];
                        let appendExtraImg = function (imgUrl, alt) {
                            if (!imgUrl || appendedUrls.indexOf(imgUrl) >= 0) return;
                            appendedUrls.push(imgUrl);
                            let $extra = ($ref.length ? $ref.clone() : $('<img>'))
                                .removeAttr('id srcset sizes data-src data-lazy-src onclick')
                                .attr('src', imgUrl)
                                .attr('alt', alt)
                                .css('cursor', 'zoom-in');
                            $extra.on('click', function (e) {
                                e.preventDefault();
                                e.stopPropagation();
                                openPreview(this.src);
                            });
                            $('.previewthumbs').eq(0).append($extra);
                        };
                        appendExtraImg(imgs.hdCover || imgs.lastSample, '1080p 封面');
                        appendExtraImg(imgs.cover, '封面');
                    });

                    // 挊
                    thirdparty.nong.searchMagnetRun();

                    //加入dmm评分数据
                    if (imgs.length) {
                        let dmmId = Common.getDmmId(imgs[0].src);
                        if (!dmmId) {
                            dmmId = Common.avIdToDmmId(AVID);
                        }

                        Common.getDmmData(`https://www.dmm.co.jp/digital/videoa/-/detail/=/cid=${dmmId}/`).then((dmmData) => {
                            $div_zuobiao.before(addLinkHtml(dmmData));

                            function addLinkHtml(dmmData) {
                                return `
                                    <div id="video_review_dmm" class="item">
                                        <table><tbody><tr>
                                            <td class="header"><a target="_blank" href="${dmmData.url}">DMM评价:</a></td>
                                            <td><span class="text">${dmmData.score.replace("点", "分")}</span>, ${dmmData.user_num}人评, ${dmmData.collect_num}收藏</td>
                                        </tr></tbody></table>
                                    </div>
                                `;
                            }
                        });
                    }

                    //加入javdb评分数据
                    let p3 = Common.getJavDbData(Common.getAvCode(AVID));
                    p3.then((javdbData) => {
                        let score = javdbData.score.trim().replace("由", "").replace("人評價", "人评");
                        $div_zuobiao.after(`
                            <div id="video_review_javdb" class="item">
                                <table><tbody><tr>
                                    <td class="header"><a target="_blank" href="${javdbData.url}">javdb评价:</a></td>
                                    <td><span class="text">${score}</td>
                                </tr></tbody></table>
                            </div>
                        `);
                    }).catch(errMsg => { console.log(errMsg); });

                    let $div_video_cast = $('#video_cast');
                    //加入Jav跳转
                    $div_video_cast.after(`
                        <div id="javweb_jump" class="item">
                            <table><tbody><tr>
                                <td class="header">JAV跳转:</td>
                                <td id="linkJump">
                                    <span class="genre"><a href="https://${GM_getValue('javbus_url')}/${AVID}" target="_blank">JavBus</a></span>
                                </td>
                            </tr></tbody></table>
                        </div>
                    `);
                    // javstoreLink
                    let $span = $(`<span class="genre"><a href="javascript:void(0);">JavStore</a></span>`);
                    $('#linkJump').prepend(Common.javstoreLinkMousedown($span, AVID));


                    //加入在线预览跳转
                    $div_video_cast.after(`
                        <div id="video_webplayer" class="item">
                            <table><tbody><tr>
                                <td class="header">在线预览:</td>
                                <td>
                                    <span class="genre"><a href="https://missav.com/cn/${AVID}" target="_blank" title="需解封印" >missav</a></span>
                                    <span class="genre"><a href="https://${MMTV_DOMAIN}/zh/censored_search/all/${AVID}/1.html" target="_blank" title="需解封印" >7mmtv</a></span>
                                    <span class="genre"><a href="https://supjav.com/zh/?s=${Common.getAvCode(AVID)}+${AVID}" target="_blank" title="需解封印">supjav</a></span>
                                </td>
                            </tr></tbody></table>
                        </div>
                    `);

                    // 字幕下载入口
                    Subtitle.mount(AVID, {
                        style: 'javlib',
                        anchors: [
                            { selector: '#video_webplayer', position: 'after' },
                            { selector: '#javweb_jump', position: 'after' },
                            { selector: '#video_cast', position: 'after' }
                        ]
                    });

                    $('#watched .smallbutton').html("放弃了");
                    $('#watched .smalldarkbutton.hidden').html("我放弃这片了");




                    //查找115是否有此番号
                    Common.search115Data(AVID, (BOOLEAN_TYPE, playUrl, pc) => {
                        if (BOOLEAN_TYPE) {
                            let $imgObj = $('#video_jacket_img');
                            pickcode = pc;
                            $imgObj.after(`
                                <div style="position: absolute;width: 100%;height: 12%;background: rgba(0,0,0,0.5);top: 88%;left: 0;">
                                    <p style="color: white;font-size: 46px;margin: 0 0 0px;display: inline-block;text-align: left;">115网盘已拥有此片</p>
                                    <a target="_blank" href="${playUrl}">
                                    <p style="color: white;font-size: 46px;margin: 0 0 0px;display: inline-block;text-align: right;width: 50%;">115在线播放 ►</p></a>
                                </div>
                            `);
                            $('#owned button[class="smallbutton"]').click();
                        }

                        // 只支持javlibray处理已阅影片
                        this.javlibSaveData(AVID, pickcode, pm_mater);
                    });

                    //查找夸克是否有此番号
                    Common.searchQuarkData(AVID).then(result => {
                        if (result.isHave) {
                            let $imgObj = $('#video_jacket_img');
                            $imgObj.after(`
                                <div style="position: absolute;width: 100%;height: 12%;background: rgba(0,0,0,0.5);top: 88%;left: 0;">
                                    <p style="color: white;font-size: 46px;margin: 0 0 0px;display: inline-block;text-align: left;">夸克网盘已有此片</p>
                                    <a target="_blank" href="${result.playUrl}">
                                    <p style="color: white;font-size: 46px;margin: 0 0 0px;display: inline-block;text-align: right;width: 50%;">夸克在线播放 ►</p></a>
                                </div>
                            `);
                            $('#owned button[class="smallbutton"]').click();
                        }

                        // 只支持javlibray处理已阅影片
                        this.javlibSaveData(AVID, pickcode, pm_mater);
                    });

                    //标题去除超链接
                    $('#video_title h3').after($('#video_title a'));
                    $('#video_title h3').text($('#video_title a').text());
                    $('#video_title a').empty();


                }//番号影片详情页处理end
            }
        }
    }

    // 第三方脚本调用
    var thirdparty = {
        // 瀑布流脚本
        waterfallScrollInit: () => {
            var w = new thirdparty.waterfall({});
            // javlibrary
            var $pages2 = $('div.videos div.video');
            if ($pages2.length) {
                GM_addStyle(`
                            .videothumblist .videos .video {height: 270px;padding: 0px;margin: 4px;}
                            .videothumblist .videos .video .title {height: 2.8em;}
                            .id {height: 1.3em;overflow: hidden;}
                        `);
                $pages2[0].parentElement.id = "waterfall";
                w = new thirdparty.waterfall({
                    next: 'a[class="page next"]',
                    item: 'div.videos div.video',
                    cont: '#waterfall',
                    pagi: '.page_selector',
                });
            }

            w.setSecondCallback((cont, elems) => {
                if (location.pathname.includes('/star/') && elems) {
                    cont.append(elems.slice(1));
                } else {
                    cont.append(elems);
                }
            });

            // javlib脚本
            w.setJavlibCallback((elems) => {
                // hobby mod script
                let filerMonth = (indexCd_id, dateString) => {
                    //过滤最新X月份的影片
                    if ($(indexCd_id).context.URL.indexOf("bestrated.php?delete") > 0) {
                        if ($(indexCd_id).context.URL.indexOf("bestrated.php?deleteOneMonthAway") > 0 && !Common.isLastXMonth(dateString, 1)) {
                            $(indexCd_id).remove();
                        } else if ($(indexCd_id).context.URL.indexOf("bestrated.php?deleteTwoMonthAway") > 0 && !Common.isLastXMonth(dateString, 2)) {
                            $(indexCd_id).remove();
                        }
                    }
                }

                let filerScore = (indexCd_id, score) => {
                    //过滤X评分以下的影片  //if(vid == 'javlikq7qu')debugger;
                    if ($(indexCd_id).context.URL.indexOf("?delete") > 0) {
                        if ($(indexCd_id).context.URL.indexOf("delete7down") > 0 && score <= 7.01) {
                            $(indexCd_id).remove();
                        } else if ($(indexCd_id).context.URL.indexOf("delete8down") > 0 && score <= 8.01) {
                            $(indexCd_id).remove();
                        } else if ($(indexCd_id).context.URL.indexOf("delete9down") > 0 && score <= 9.01) {
                            $(indexCd_id).remove();
                        }
                    }
                }

                let setbgcolor = (indexCd_id, dateString) => {
                    // 如果是最近两个月份的影片标上背景色
                    if ($(indexCd_id).context.URL.indexOf("bestrated") > 0 && Common.isLastXMonth(dateString, 2)) {
                        //$(indexCd_id).css("background-color", "blanchedalmond");
                        $('div[class="hobby_add"]', $(indexCd_id)).css("background-color", "#ffffc9");
                    }
                }

                let extCode = (indexCd_id, actor, dateString, pingfengString) => {
                    $(indexCd_id).find(".id").append(` &nbsp;${actor}`);
                    let t = $(indexCd_id).find(".title").get(0); //todo v3.5.0
                    $(t).text().indexOf("【VR】") >= 0 ? $(t).css("background-color", "black").css("color", "white") : null;
                    $(indexCd_id).children("a").append(`<div class='hobby_add'style='color: red;font-size: 14px;'>
                                ${dateString}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${pingfengString}</div>`);
                    $(indexCd_id).children("a").attr("release_date", dateString);
                    let s = 0;
                    let r = Math.random() / 100;
                    if (pingfengString.replace(/[\\(\\)]/g, "") != '') {
                        s = r + parseFloat(pingfengString.replace(/[\\(\\)]/g, ""));
                    } else {
                        s = 0 + r;
                    }
                    if (s >= 10) {
                        s = 0.01;
                    }
                    $(indexCd_id).children("a").attr("score", s);
                    setbgcolor(indexCd_id, dateString);
                    filerMonth(indexCd_id, dateString);
                    filerScore(indexCd_id, s);
                }

                if (document.title.search(/JAVLibrary/) > 0 && elems) {//javlib列表
                    for (let i = 0; i < elems.length; i++) {
                        let _vid = $(elems[i]).attr("id").replace('vid_', ''); //vid_javlikd42y
                        // 给列表中的影片添加鼠标点击事件
                        $("a", $("#vid_" + _vid)).first().mousedown((event) => {
                            // 判断鼠标左键或中间才执行
                            if (event.button < 2) {
                                // 设置点击后填充新的背景色peachpuff
                                $("#vid_" + _vid).css("background-color", "#ffe7d3");
                            }
                        });
                        let indexCd_id, actor, dateString, pingfengString;
                        let code = $(elems[i]).find('.id').text();
                        // 查找影片是否存在我浏览过的MyMovie表中
                        let prom = javDb.select().from(myMovie).
                            where(lf.op.and(myMovie.is_browse.eq(true), myMovie.index_cd.eq(_vid))).exec();
                        prom.then(results => {
                            //let promise1 = Promise.resolve();
                            //return new Promise(resolve => {
                            if (results.length != 0) {  //存在MyMovie表中
                                indexCd_id = "#vid_" + results[0].index_cd;
                                if ($(indexCd_id).context.URL.indexOf("bestrated.php?filterMyBrowse") > 0) {
                                    $(indexCd_id).remove();
                                } else {
                                    $(indexCd_id).css("background-color", "#ffe7d3"); //hotpink,khaki,indianred,peachpuff
                                    if (results.length != 0 && results[0].is_sync) { //已经同步过
                                        extCode(indexCd_id, results[0].actor, results[0].release_date, results[0].score);
                                    } else { //未同步过
                                        getMovieInfo(true);
                                    }
                                    Common.addBrowseJavidCache(code);
                                }
                            }
                            else if (Common.browseJavidHasCache(code)) {    //存在GM缓存中
                                getMovieInfo(true);
                            }
                            else { //都不存在
                                getMovieInfo(false);
                            }

                            function getMovieInfo(isSave) {
                                //console.log(`push:${_vid}`);
                                //console.log(w.queue);
                                w.queue.push(() => {
                                    let defer = $.Deferred();
                                    let promise1 = Common.request(`https://${JAVLIB_DOMAIN}/ja/?v=${_vid}`);
                                    promise1.then((result) => {
                                        if(result.loadstuts && result.status < 300){
                                            indexCd_id = "#vid_" + result.finalUrl.split("=")[1]; //例如：http://www.j12lib.com/cn/?v=javlikd42a
                                            let doc = result.responseText;
                                            let movie_info = doc.substring(doc.search(/<table id="video_jacket_info">/),
                                                doc.search(/<div id="video_favorite_edit" class="">/));
                                            // 阻止构造Document对象时加载src内容
                                            movie_info = movie_info.replace("src", "hobbysrc");
                                            let $doc = $(Common.parsetext(movie_info));
                                            actor = $('#video_cast .text .star a', $doc).text();
                                            dateString = $('#video_date .text', $doc).text();
                                            pingfengString = $('#video_review .text .score', $doc).text();
                                            extCode(indexCd_id, actor, dateString, pingfengString);
                                            // todo 1118
                                            if (isSave) Jav.syncMovie(result);
                                        } else {
                                            if(result.status > 300) console.log(`${result.finalUrl} 加载出错：${result.responseXML.title}`);
                                        }
                                        return Promise.resolve();
                                    }).then(() => { // 等待0.8秒执行下一个任务，受Cloudflare限制访问
                                        setTimeout(() => {
                                            defer.resolve();
                                        },800);
                                    });
                                    return defer.promise();
                                });
                            }
                        });
                    }
                }
            });

        },
        // 瀑布流脚本
        waterfall: (() => {
            function waterfall(selectorcfg = {}) {
                // 瀑布流脚本使用类
                class Lock {
                    constructor(d = false) {
                        this.locked = d;
                    }
                    lock() {
                        this.locked = true;
                    }
                    unlock() {
                        this.locked = false;
                    }
                }
                // 创建请求队列  //浏览器对同一域名进行请求的最大并发连接数:chrome为6
                this.queue = new Queue(1);
                this.page_queue = new Queue(1);
                this.lock = new Lock();
                this.baseURI = this.getBaseURI();
                this.selector = {
                    next: 'a.next',
                    item: '',
                    cont: '#waterfall', //container
                    pagi: '.pagination',
                };
                Object.assign(this.selector, selectorcfg);
                this.pagegen = this.fetchSync(location.href);
                this.anchor = $(this.selector.pagi)[0];
                this._count = 0;
                this._1func = (cont, elems) => {
                    cont.empty().append(elems);
                };
                this._2func = (cont, elems) => {
                    cont.append(elems);
                };
                this._3func = (elems) => { };
                if ($(this.selector.item).length) {
                    // 开启关闭瀑布流判断
                    if (waterfallScrollStatus > 0) {
                        document.addEventListener('scroll', this.scroll.bind(this));
                        document.addEventListener('wheel', this.wheel.bind(this));
                    }
                    this.appendElems(this._1func);
                }
            }

            waterfall.prototype.getBaseURI = () => {
                let _ = location;
                return `${_.protocol}//${_.hostname}${(_.port && `:${_.port}`)}`;
            };
            waterfall.prototype.getNextURL = function (href) {
                let a = document.createElement('a');
                a.href = href;
                return `${this.baseURI}${a.pathname}${a.search}`;
            };
            // 瀑布流脚本
            waterfall.prototype.fetchURL = function (url) {
                console.log(`fetchUrl = ${url}`);
                let status = 404;
                const fetchwithcookie = fetch(url, { credentials: 'same-origin' });
                return fetchwithcookie.then(response => {
                        status = response.status;
                        return response.text();
                    }).then(html => new DOMParser().parseFromString(html, 'text/html'))
                    .then(doc => {
                        let $doc = $(doc);
                        let elems = [];
                        let nextURL;
                        if(status < 300){
                            let href = $doc.find(this.selector.next).attr('href');
                            nextURL = href ? this.getNextURL(href) : undefined;
                            elems = $doc.find(this.selector.item);
                            for (const elem of elems) {
                                const links = elem.getElementsByTagName('a');
                                for (const link of links) {
                                    link.target = "_blank";
                                }
                            }
                        } else {
                            nextURL = $doc.url;
                        }
                        return {
                            nextURL,
                            elems
                        };
                    });
            };
            // 瀑布流脚本
            waterfall.prototype.fetchSync = function* (urli) {
                let url = urli;
                do {
                    yield new Promise((resolve, reject) => {
                        if (this.lock.locked) {
                            reject();
                        }
                        else {
                            this.lock.lock();
                            resolve();
                        }
                    }).then(() => {
                        return this.fetchURL(url).then(info => {
                            url = info.nextURL;
                            return info.elems;
                        });
                    }).then(elems => {
                        this.lock.unlock();
                        return elems;
                    }).catch((err) => {
                        // Locked!
                    });
                } while (url);
            };
            // 瀑布流脚本
            waterfall.prototype.appendElems = function () {
                let nextpage = this.pagegen.next();
                if (!nextpage.done) {
                    nextpage.value.then(elems => {
                        const cb = (this._count === 0) ? this._1func : this._2func;
                        cb($(this.selector.cont), elems);
                        this._count += 1;
                        // hobby mod script
                        this._3func(elems);
                    });
                }
                return nextpage.done;
            };
            // 瀑布流脚本
            waterfall.prototype.end = function () {
                document.removeEventListener('scroll', this.scroll.bind(this));
                document.removeEventListener('wheel', this.wheel.bind(this));
                let $end = $(`<h1>The End</h1>`);
                $(this.anchor).replaceWith($end);
            };
            waterfall.prototype.reachBottom = function (elem, limit) {
                return (elem.getBoundingClientRect().top - $(window).height()) < limit;
            };
            //滚动条事件触发
            waterfall.prototype.scroll = function () {
                this.pageQueuePush();
            };
            //滚轮事件触发
            waterfall.prototype.wheel = function () {
                this.pageQueuePush();
            };
            waterfall.prototype.pageQueuePush = function () {
                this.page_queue.push(() => {
                    let defer = $.Deferred();
                    new Promise(resolve => {
                        if (this.reachBottom(this.anchor, 1200) && this.appendElems(this._2func)) {
                            this.end();
                        }
                        resolve();
                    }).then(() => {
                        // 延迟1秒运行定时循环函数
                        setTimeout(() => {
                            // 判断域名是否当前页
                            if (new RegExp(JAVLIB_DOMAIN).test(domain)) {
                                // 定时循环函数,当队列执行完成时结束
                                var s4 = setInterval(() => {
                                    if (this.queue.taskList.length == 0) {
                                        defer.resolve();
                                    }
                                }, 200);
                            } else {
                                defer.resolve();
                            }
                        }, 500);
                    });
                    return defer.promise();
                });
            };
            waterfall.prototype.setFirstCallback = function (f) {
                this._1func = f;
            };
            waterfall.prototype.setSecondCallback = function (f) {
                this._2func = f;
            };
            waterfall.prototype.setJavlibCallback = function (f) {
                this._3func = f;
            };
            return waterfall;
        })(),
        // 挊
        nong: {
            // 磁链搜索渠道顺序：NYAA 优先（可在设置中关闭）
            site_keys: () => {
                let keys = Object.keys(thirdparty.nong.resource_sites);
                let nyaa = GM_getValue('nyaa_url');
                if (GM_getValue('nyaa_first', 1) !== 0 && keys.indexOf(nyaa) >= 0) {
                    keys = [nyaa].concat(keys.filter(k => k !== nyaa));
                }
                return keys;
            },
            main: {
                //av信息查询类
                javlibrary: {
                    type: 0,
                    // 兼容旧格式 ?v=javxxxx 与新格式 /javxxxx.html
                    re: /.*(?:[?&]v=jav|\/jav[a-z0-9]+\.html).*/i,
                    vid: () => {
                        // 兼容 #video_id .text[avid] 缺失，回退到 getAvidAndChgPage 写入的 #avid
                        let $text = $('#video_id .text');
                        let avid = ($text.length ? $text.attr('avid') : '') || $('#avid').attr('avid') || ($text.length ? $text.text().trim() : '');
                        return avid ? Common.getAvCode(String(avid).trim()) : '';
                    },
                    proc: (main) => {
                        //去十八岁警告
                        Common.setCookie("over18", 18);
                        $('.socialmedia').remove();
                        GM_addStyle(`
                            #video_info {text-align: left;font: 14px Arial;min-width: 230px;max-width: 260px;padding: 0px 0px 0px 0px;}
                            #video_jacket_info {overflow: hidden;} //table-layout: fixed;
                            #coverimg {vertical-align: top;overflow: hidden;max-width: 50%;}
                            #javtext {vertical-align: top;width: 260px;}
                            #video_info td.header {width: 75px;}
                            #video_info td.icon {width: 0px;}
                            #content {padding-top: 0px;}
                            #video_info table {margin-top: 6px;border-bottom: 1px solid #ffffff;}
                        `);

                        var tdE = $("td[style='vertical-align: top;']")[0];
                        if (!tdE) {
                            // 页面结构变化时的兜底：把磁链表挂到标题后面
                            $('#video_title').after(main.cur_tab);
                            return;
                        }
                        tdE.id = "coverimg";
                        var tdE2 = $("td[style='vertical-align: top;']")[1];
                        if (tdE2) tdE2.id = 'javtext';
                        $('#leftmenu').remove();
                        $('#rightcolumn').attr("style", "margin: 0px 0px 0px 0px;width: 100%;padding: initial;");
                        $(tdE.parentElement).append('<td id="hobby" style="vertical-align: top;"></td>');
                        $('#hobby').append(main.cur_tab);
                    }
                },
            },
            resource_sites: {
                [GM_getValue('javdb_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search?f=download&q=" + kw, "https://" + GM_getValue('search_index') + "/");
                    promise.then((result) => {
                        let data = [];
                        return new Promise((resolve, reject) => {
                            thirdparty.nong.search_engines.full_url = result.finalUrl;
                            let doc = Common.parsetext(result.responseText);
                            let a = $(doc).find(`.box .video-title:contains('${kw.toUpperCase().replace("+", "-")}')`);
                            if (a) {
                                let url = a[0].parentElement.href.replace(location.origin, 'https://' + [GM_getValue('javdb_url')]);
                                if(url.indexOf("http") < 0) {
                                    url = 'https://' + [GM_getValue('javdb_url')] + url;
                                } 
                                resolve(url);
                            }
                            else {
                                reject();
                            }
                        }).then(url => {
                            Common.request(url).then(result => {
                                thirdparty.nong.search_engines.full_url = result.finalUrl;
                                let doc = Common.parsetext(result.responseText);
                                let t = $(doc).find('#magnets-content .item');
                                if (t) {
                                    for (let elem of t) {
                                        data.push({
                                            "title": elem.querySelector(".magnet-name span:nth-child(1)").textContent,
                                            "maglink": elem.querySelector(".magnet-name a:nth-child(1)").href,
                                            "size": elem.querySelector(".magnet-name .meta") ? elem.querySelector(".magnet-name .meta").textContent : "",
                                            "src": result.finalUrl,
                                        });
                                    }
                                }
                                else {
                                    data.push({
                                        "title": "没有找到磁链接",
                                        "maglink": "",
                                        "size": "0",
                                        "src": result.finalUrl,
                                    });
                                }
                                callback(result.finalUrl, data);
                            })
                        }).catch(() => {
                            data.push({
                                "title": "没有找到磁链接",
                                "maglink": "",
                                "size": "0",
                                "src": result.finalUrl,
                            });
                            callback(result.finalUrl, data);
                        });
                    });
                },
                [GM_getValue('btsow_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search/" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        var doc = Common.parsetext(result.responseText);
                        if (!doc) {
                            thirdparty.nong.search_engines.parse_error(GM_getValue('search_index'));
                        }
                        var data = [];
                        var t = doc.getElementsByClassName('data-list')[0];
                        if (t) {
                            var a = t.getElementsByTagName('a');
                            for (var i = 0; i < a.length; i++) {
                                if (!a[i].className.match('btn')) {
                                    data.push({
                                        'title': a[i].title,
                                        'maglink': 'magnet:?xt=urn:btih:' + a[i].outerHTML.replace(/.*hash\//, '').replace(/" .*\n.*\n.*\n.*/, ''),
                                        'size': a[i].nextElementSibling.textContent,
                                        'src': a[i].href,
                                    });
                                }
                            }
                        }
                        callback(result.finalUrl, data);
                    });
                },
                [GM_getValue('btdig_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search?q=" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        let doc = Common.parsetext(result.responseText);
                        let data = [];
                        let t = doc.querySelectorAll("div.one_result");
                        if (t) {
                            for (let elem of t) {
                                data.push({
                                    "title": elem.querySelector(".torrent_name a").textContent,
                                    "maglink": elem.querySelector(".fa.fa-magnet a").href,
                                    "size": elem.querySelector(".torrent_size").textContent,
                                    "src": elem.querySelector(".torrent_name a").href,
                                });
                            }
                        }
                        else {
                            data.push({
                                "title": "没有找到磁链接",
                                "maglink": "",
                                "size": "0",
                                "src": result.finalUrl,
                            });
                        }
                        callback(result.finalUrl, data);
                    });
                },
                [GM_getValue('nyaa_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/?f=0&c=0_0&q=" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        let doc = Common.parsetext(result.responseText);
                        if (!doc) {
                            thirdparty.nong.search_engines.parse_error(GM_getValue('search_index'));
                        }
                        let data = [];
                        let t = doc.querySelectorAll("tr.default,tr.success");
                        if (t.length !== 0) {
                            for (let elem of t) {
                                data.push({
                                    "title": elem.querySelector("td:nth-child(2)>a:nth-child(1)").title,
                                    "maglink": elem.querySelector("td:nth-child(3)>a:nth-last-child(1)").href,
                                    //"torrent_url": "https://nyaa.si" + elem.querySelector("td:nth-child(3)>a:nth-child(1)").href,
                                    "size": elem.querySelector("td:nth-child(4)").textContent,
                                    "src": "https://" + [GM_getValue('nyaa_url')]
                                        + elem.querySelector("td:nth-child(2)>a:nth-child(1)").getAttribute('href'),
                                });
                            }
                        }
                        callback(result.finalUrl, data);
                    });
                },
                [GM_getValue('torrentkitty_url')]: (kw, callback) => {
                    let promise = Common.request("https://" + GM_getValue('search_index') + "/search/" + kw);
                    promise.then((result) => {
                        thirdparty.nong.search_engines.full_url = result.finalUrl;
                        let doc = Common.parsetext(result.responseText);
                        let data = [];
                        let t = $(doc).find("#archiveResult tr:gt(0)");
                        if (t) {
                            for (let elem of t) {
                                if ((/(No result)/g).test(elem.querySelector(".name").textContent))
                                    break;
                                data.push({
                                    "title": elem.querySelector(".name").textContent,
                                    "maglink": elem.querySelector(".action>a:nth-child(2)").href,
                                    "size": elem.querySelector(".size").textContent,
                                    "src": "https://" + [GM_getValue('torrentkitty_url')] + elem.querySelector(".action>a:nth-child(1)").getAttribute('href'),
                                });
                            }
                        }
                        else {
                            data.push({
                                "title": "没有找到磁链接",
                                "maglink": "",
                                "size": "0",
                                "src": result.finalUrl,
                            });
                        }
                        callback(result.finalUrl, data);
                    });
                },
            },
            offline_sites: {
                115: {
                    name: '115离线',
                    url: 'http://115.com/?tab=offline&mode=wangpan',
                    enable: true,
                },
            },
            // 挊
            search_engines: {
                switch_engine: (i) => {
                    // var index = GM_getValue("search_index",0);
                    GM_setValue('search_index', i);
                    return i;
                },
                cur_engine: (kw, callback) => {
                    let ops = thirdparty.nong.site_keys();
                    let z = thirdparty.nong.resource_sites[GM_getValue('search_index', ops[0])];
                    if (!z) {
                        //alert("search engine not found");
                        GM_setValue('search_index', thirdparty.nong.site_keys()[0]);
                        z = thirdparty.nong.resource_sites[GM_getValue('search_index')];
                    }
                    return z(kw, callback);
                },
                parse_error: (a) => {
                    alert("调用搜索引擎错误，可能需要更新，请向作者反馈。i=" + a);
                },
                full_url: '',

            },
            // 挊
            magnet_table: {
                template: {
                    create_head: () => {
                        var a = document.createElement('tr');
                        a.className = 'jav-nong-row';
                        a.id = 'jav-nong-head';
                        var list = ['标题', '大小', '操作', '离线下载'];
                        for (var i = 0; i < list.length; i++) {
                            var b = thirdparty.nong.magnet_table.template.head.cloneNode(true);
                            if (i === 0) {
                                var select = document.createElement("select");
                                var ops = thirdparty.nong.site_keys(); // todo 181225
                                var cur_index = GM_getValue("search_index", ops[0]);
                                for (var j = 0; j < ops.length; j++) {
                                    var op = document.createElement("option");
                                    op.value = ops[j];
                                    op.textContent = ops[j];
                                    if (cur_index == ops[j]) {
                                        op.setAttribute("selected", "selected");
                                    }
                                    select.appendChild(op);
                                }
                                b.removeChild(b.firstChild);
                                b.appendChild(select);
                                let a3 = document.createElement('a');
                                $(a3).append('&nbsp;修改&nbsp;')
                                $(a3).css({
                                    "color": "blue",
                                    "font": "bold 12px monospace"
                                });
                                $(a3).attr("href", "#");
                                $(a3).click(() => {
                                    Common.openSystemConfig();
                                });
                                b.append(a3);
                                a.appendChild(b);
                                continue;
                            }
                            b.firstChild.textContent = list[i];
                            a.appendChild(b);
                        }
                        // var select_box = this.create_select_box();
                        // a.firstChild.appendChild(select_box);

                        return a;
                    },
                    create_row: (data) => {
                        var a = document.createElement('tr');
                        a.className = 'jav-nong-row';
                        a.setAttribute('maglink', data.maglink);
                        // 暂时针对cnbtkitty.pw站点生效。
                        if (data.maglink.indexOf("#magnetlink") > -1) {
                            a.setAttribute('id', data.id);
                            let promise1 = Common.request(data.maglink + "?hobbyId=" + data.id);// 传递修改hobbyId，用于修改时定位。
                            promise1.then((result) => {
                                //定位磁链编码开始下标位置
                                let indexNum = result.responseText.indexOf('#website#infohash#');
                                if (indexNum >= 0) {
                                    let magnetlink = result.responseText.substring(indexNum + 18, indexNum + 58);
                                    let hobbyId = result.finalUrl.substring(result.finalUrl.indexOf('?hobbyId=') + 9, result.finalUrl.length);
                                    $("#" + hobbyId).attr("maglink", "magnet:?xt=urn:btih:" + magnetlink);
                                }
                            });
                        }

                        var b = document.createElement('td');
                        var list = [
                            thirdparty.nong.magnet_table.template.create_info(data.title, data.maglink),
                            thirdparty.nong.magnet_table.template.create_size(data.size, data.src),
                            thirdparty.nong.magnet_table.template.create_operation(data.maglink),
                            thirdparty.nong.magnet_table.template.create_offline()
                        ];
                        for (var i = 0; i < list.length; i++) {
                            var c = b.cloneNode(true);
                            c.appendChild(list[i]);
                            a.appendChild(c);
                        }
                        return a;
                    },
                    create_loading: () => {
                        var a = document.createElement('tr');
                        a.className = 'jav-nong-row';
                        var p = document.createElement('p');
                        p.textContent = 'Loading';
                        p.id = 'notice';
                        a.appendChild(p);
                        return a;
                    },
                    create_info: (title, maglink) => {
                        var a = thirdparty.nong.magnet_table.template.info.cloneNode(true);
                        a.firstChild.textContent = title.length <= 80 ? title : title.substr(0, 80) + '...';
                        a.firstChild.href = maglink;
                        a.title = title;
                        return a;
                    },
                    create_size: (size, src) => {
                        var a = thirdparty.nong.magnet_table.template.size.cloneNode(true);
                        a.textContent = size;
                        a.href = src;
                        return a;
                    },
                    create_operation: (maglink) => {
                        var a = thirdparty.nong.magnet_table.template.operation.cloneNode(true);
                        a.firstChild.href = maglink;
                        return a;
                    },
                    create_offline: () => {    //有用 hobby
                        var a = thirdparty.nong.magnet_table.template.offline();
                        a.className = 'nong-offline';
                        return a;
                    },
                    create_select_box: () => {
                        var select_box = document.createElement('select');
                        select_box.id = 'nong-search-select';
                        select_box.setAttribute('title', '切换搜索结果');
                        var search_name = GM_getValue('search', default_search_name);
                        for (var k in thirdparty.nong.search_engines) {
                            var o = document.createElement('option');
                            if (k == search_name) {
                                o.setAttribute('selected', 'selected');
                            }
                            o.setAttribute('value', k);
                            o.textContent = k;
                            select_box.appendChild(o);
                        }
                        return select_box;
                    },
                    head: (() => {
                        var a = document.createElement('th');
                        var b = document.createElement('a');
                        a.appendChild(b);
                        return a;
                    })(),
                    info: (() => {
                        var a = document.createElement('div');
                        var b = document.createElement('a');
                        b.textContent = 'name';
                        b.href = 'src';
                        a.appendChild(b);
                        return a;
                    })(),
                    size: (() => {
                        var a = document.createElement('a');
                        a.textContent = 'size';
                        return a;
                    })(),
                    operation: (() => {
                        var a = document.createElement('div');
                        var copy = document.createElement('a');
                        copy.className = 'nong-copy';
                        copy.textContent = '复制';
                        a.appendChild(copy);
                        return a;
                    })(),
                    offline: () => {
                        var a = document.createElement('div');
                        var b = document.createElement('a');
                        b.className = 'nong-offline-download';
                        b.target = '_blank';
                        for (var k in thirdparty.nong.offline_sites) {
                            if (thirdparty.nong.offline_sites[k].enable) {
                                var c = b.cloneNode(true);
                                c.href = thirdparty.nong.offline_sites[k].url;
                                c.textContent = thirdparty.nong.offline_sites[k].name;
                                a.appendChild(c);
                            }
                        }
                        return a;
                    },
                },
                create_empty_table: () => {   //有用 hobby
                    var a = document.createElement('table');
                    a.id = 'nong-table-new';
                    return a;
                },
                updata_table: (src, data, type) => {
                    if (type == 'full') {
                        if (GM_getValue('preferred_sort', 1) !== 0) {
                            data = rankByPreferredMagnetOrder(data);
                        }
                        var tab = $('#nong-table-new')[0];
                        tab.removeChild(tab.querySelector("#notice").parentElement);
                        for (var i = 0; i < data.length; i++) {
                            tab.appendChild(thirdparty.nong.magnet_table.template.create_row(data[i]));
                        }
                    }
                    thirdparty.nong.magnet_table.reg_event();
                },
                full: (src, data) => {
                    var tab = thirdparty.nong.magnet_table.create_empty_table();
                    tab.appendChild(thirdparty.nong.magnet_table.template.create_head());
                    var loading = thirdparty.nong.magnet_table.template.create_loading();
                    tab.appendChild(loading);
                    return tab;
                },
                handle_event: (event) => {
                    var maglink = event.target.parentElement.parentElement.getAttribute('maglink')
                        || event.target.parentElement.parentElement.parentElement.getAttribute('maglink')|| event.target.getAttribute("href");
                    if ($(event.target).hasClass("nong-copy")) {
                        event.target.innerHTML = '成功';
                        maglink = maglink.substr(0, 60);
                        GM_setClipboard(maglink);
                        setTimeout(() => {
                            event.target.innerHTML = '复制';
                        }, 1000);
                        event.preventDefault(); //阻止跳转
                    }
                    else if ($(event.target).hasClass("nong-offline-download")) {
                        maglink = maglink.substr(0, 60);
                        GM_setValue('magnet', maglink);
                        //获取115 token接口
                        let promise = Common.request('http://115.com/?ct=offline&ac=space&_=' + new Date().getTime());
                        promise.then((responseDetails) => {
                            if (responseDetails.responseText.indexOf('html') >= 0) {
                                //未登录处理
                                Common.notifiy("115还没有登录",
                                    '请先登录115账户后,再离线下载！',
                                    icon,
                                    'http://115.com/?mode=login'
                                );
                                return false;
                            }
                            var sign115 = JSON.parse(responseDetails.response).sign;
                            var time115 = JSON.parse(responseDetails.response).time;
                            console.log("uid=" + jav_userID + " sign:" + sign115 + " time:" + time115);
                            console.log("rsp:" + responseDetails.response);
                            GM_xmlhttpRequest({
                                method: 'POST',
                                url: 'http://115.com/web/lixian/?ct=lixian&ac=add_task_url', //添加115离线任务接口
                                headers: {
                                    "Content-Type": "application/x-www-form-urlencoded"
                                },
                                data: "url=" + encodeURIComponent(maglink) + "&uid=" + jav_userID + "&sign=" + sign115
                                    + "&time=" + time115,
                                onload: (responseDetails) => {
                                    var lxRs = JSON.parse(responseDetails.responseText); //离线结果
                                    if (lxRs.state) {
                                        //离线任务添加成功
                                        Common.notifiy("115老司机自动开车",
                                            '离线任务添加成功 , 3秒后刷新本页面',
                                            icon,
                                            'http://115.com/?tab=offline&mode=wangpan'
                                        );
                                        setTimeout(() => {
                                            location.reload();
                                        }, 3000);
                                    }
                                    else {
                                        //离线任务添加失败
                                        if (lxRs.errcode == '911') {
                                            lxRs.error_msg = '你的帐号使用异常，需要在线手工重新验证即可正常使用。';
                                        }
                                        Common.notifiy("失败了",
                                            '请重新打开115,' + lxRs.error_msg,
                                            icon,
                                            'http://115.com/?tab=offline&mode=wangpan'
                                        );
                                    }
                                    console.log("sign:" + sign115 + " time:" + time115);
                                    console.log("磁链:" + maglink + " 下载结果:" + lxRs.state + " 原因:" + lxRs.error_msg);
                                    console.log("rsp:" + responseDetails.response);
                                }
                            });

                        });
                        event.preventDefault(); //阻止跳转
                    }
                },
                reg_event: () => { // target 处理 更精准
                    var list = [
                        '.nong-copy',
                        '.nong-offline-download'
                    ];
                    for (var i = 0; i < list.length; i++) {
                        var a = document.querySelectorAll(list[i]);
                        for (var u = 0; u < a.length; u++) {
                            a[u].addEventListener('click', thirdparty.nong.magnet_table.handle_event, false);
                        }
                    }
                },
            },
            // 挊
            searchMagnetRun: () => {
                let main = thirdparty.nong.main;
                let main_keys = Object.keys(main);
                main.cur_tab = null;
                main.cur_vid = '';
                for (var i = 0; i < main_keys.length; i++) {
                    var v = main[main_keys[i]];
                    if (new RegExp(v.re).test(location.href)) {
                        if (v.type === 0) {
                            try {
                                main.cur_vid = v.vid();
                                console.log('挊的番号：', main.cur_vid);
                            }
                            catch (e) {
                                console.log('挊的番号解析失败：', e);
                                main.cur_vid = '';
                            }
                            if (main.cur_vid) {
                                GM_addStyle(`
                                    #nong-table-new{margin:10px auto;color:#666 !important;font-size:13px;text-align:center;background-color: #F2F2F2;}
                                    #nong-table-new th,#nong-table-new td{text-align: center;height:30px;background-color: #FFF;padding:0 5px 0;border: 1px solid #EFEFEF;}
                                    .jav-nong-row{text-align: center;height:30px;background-color: #FFF;padding:0 5px 0;border: 1px solid #EFEFEF;}
                                    .nong-copy{color:#08c !important;}
                                    .nong-offline{text-align: center;}
                                    #jav-nong-head a {margin-right: 5px;color: black;}
                                    .nong-offline-download{color: rgb(0, 180, 30) !important; margin-right: 4px !important;}
                                    .nong-offline-download:hover{color:red !important;}
                                `);
                                main.cur_tab = thirdparty.nong.magnet_table.full();
                                v.proc(main);

                                let t = $('#jav-nong-head')[0].firstChild;
                                t.firstChild.addEventListener('change', (e) => {
                                    console.log("url: http://" + e.target.value);
                                    GM_setValue('search_index', e.target.value);
                                    let s = $('#nong-table-new')[0];
                                    s.parentElement.removeChild(s);
                                    thirdparty.nong.searchMagnetRun();
                                });

                                if (GM_getValue('search_index', null) === null) {
                                    GM_setValue('search_index', thirdparty.nong.site_keys()[0]);
                                }
                                thirdparty.nong.search_engines.cur_engine(main.cur_vid, (src, data) => { //callback
                                    if (data.length === 0) {
                                        let url = thirdparty.nong.search_engines.full_url;
                                        $('#nong-table-new #notice').text('No search result! ');   //todo 181224
                                        $('#nong-table-new #notice').append(
                                            `<a href="${url}" target="_blank" style="color: red;">&nbsp;Go</a>`);   //todo 190630
                                    }
                                    else {
                                        thirdparty.nong.magnet_table.updata_table(src, data, 'full');
                                        /*display search url*/
                                        var y = $('#jav-nong-head th')[1].firstChild;
                                        y.href = thirdparty.nong.search_engines.full_url;
                                    }
                                });
                            }
                        }
                        break;
                    }
                }
            },
        },
    };

    function mainRun() {
        Common.init();
        GM_addStyle(`
			.tm-setting {display: flex;align-items: center;justify-content: space-between;padding-top: 20px;}
            .tm-checkbox {width: 16px;height: 16px;}
			.tm-text {width: 150px;height: 16px;}
		`);

        // 判断是否指定页面
        if ((/(JAVLibrary)/g).test(document.title)) {
            GM_addStyle(`
                .container {width: 100%;float: left;}
                .col-md-3 {float: left;max-width: 260px;}
                .col-md-9 {width: inherit;}
                .hobby-a {color: red; font: bold 12px monospace;}   /*javlib*/
                #nong-table-new {margin: initial !important;important;color: #666 !important;font-size: 13px;text-align: center;background-color: #F2F2F2;float: left;}
                .header_hobby {font-weight: bold;text-align: right;width: 75px;}
            `);
            Jav.javlibaryScript();
        }
    }
    mainRun();
})();