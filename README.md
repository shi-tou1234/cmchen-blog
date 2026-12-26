# cmchen的博客

一个基于 [Astro](https://astro.build) 构建的静态博客站点，fork 自 [motues/Momo](https://github.com/motues/Momo) 并进行了深度改造：暖纸配色与「界面无衬线 + 正文衬线」的字体体系、完整的移动端交互重做、一套可扩展的自定义 Markdown 样式，以及无需本地环境的 GitHub 在线管理后台。

线上地址：<https://shi-tou1234.github.io/cmchen-blog/>

## 初始化版本

如果你想要一个功能齐全、内容为空的初始化模板，用来快速搭建自己的博客，可以使用 **[cmchen-blog-starter](https://github.com/shi-tou1234/cmchen-blog-starter)** —— 它是本仓库的初始化版本，已删除全部文章、关于、工具栏链接、旅行地图城市标记、音乐播放器等个人内容，只保留完整的功能与工程配置。

使用方法：

1. 克隆或 fork [cmchen-blog-starter](https://github.com/shi-tou1234/cmchen-blog-starter) 到你的仓库；
2. 按该仓库 README 中「填充你的内容」章节，填入你自己的文章与个人资料；
3. 按「部署」章节修改 `astro.config.mjs` 中的 `site` / `base` 为你的部署地址，推送后到仓库 `Settings → Pages` 将 Source 设为 GitHub Actions，即可自动构建发布。

## 功能特性

### 阅读体验

- **主题系统**：明亮（暖纸色）/ 暗黑（暖深色）/ 跟随系统三种模式，切换时以按钮为圆心的圆形揭示动画过渡，尊重 `prefers-reduced-motion`
- **字号调节**：正文字号 80%–150% 滑杆调节，偏好写入 localStorage 长期记住；调整时以阅读线上的可见段落为锚点保持阅读位置，菜单支持 Esc 退出
- **公式推导浮层**：桌面悬停或键盘聚焦、移动端点按公式弹出推导过程；Esc 或点击外部关闭，长推导在浮层内滚动不遮挡公式
- **文章列表**：单列卡片，封面与文字共享连续画面，桌面端偶数张镜像、图文左右交替，手机端保持上图下文；封面按 610 / 768 / 1200 三档候选图输出，首屏两张直接绘制并提高抓取优先级，其余懒加载、错峰入场；无封面或图片加载失败时收拢为纯文字卡片；分类与封面解析统一在列表层完成，卡片组件只负责渲染
- **移动归档**：标题正常换行、两行摘要直接显示，点击文章进入阅读；桌面保留悬停展开摘要，大屏触摸设备同样常显摘要
- **阅读进度**：文章顶部进度条、浮动按钮进度环和目录百分比共用同一份滚动数据。图片加载或字号调整改变正文高度时，进度自动更新。
- **文章目录**：手机首次展开目录时生成列表，横屏达到 768px 后启用平板或桌面目录。两套目录共用正文标题和锚点，切换章节时只更新前后两个条目的高亮。
- **沉浸阅读**：文章页支持进入全屏阅读模式，自动隐藏导航与侧栏
- **全文搜索**：基于 Pagefind 的本地索引搜索，带搜索历史与 `/`、`Ctrl/Cmd+K` 快捷键
- **相关阅读**：文末（评论前）列出最多 4 篇同分类文章，可跳转分类页查看全部
- **细节功能**：博客使用指南弹窗、一键复制邮箱、站点运行天数、图片灯箱、Giscus 评论（主题自动同步明暗）

### 移动端体验

- **收拢式浮动按钮（FAB）**：全部移动端页面右上角只有一个带阅读进度环的圆钮，点击直接展开快捷操作「搜索 / 主题 / 博客功能说明 / 复制邮箱 / 字号 / 回顶」（文章页另有「目录 / 返回上一页 / 评论」），平时收拢不遮挡正文
- **底部导航栏**：首页 / 归档 / 关于 / 工具栏四个固定入口，毛玻璃背景并适配安全区
- **工具栏页面**（`/tools`）：集中存放常用外部工具与项目链接

### 自定义样式与 Markdown 扩展

在标准 Markdown 与 GFM 之上，支持以下自定义语法（样式可嵌套，如 `!!==模糊彩虹==!!`）：

| 语法 | 效果 |
| --- | --- |
| `++文本++` | 下划线 |
| `!!文本!!` | 模糊/剧透遮蔽，悬停或点击后清晰 |
| `==文本==` | 彩虹文字 |
| `{汉字}(hàn\|zì)` | 拼音注音（ruby），支持逐字 `\|` 分隔 |
| `[^1]` | 脚注，文末自动生成编号列表并支持跳回 |
| `:::quote` | 引用卡片，`<right>—— 出处</right>` 右对齐落款 |
| `:::note` / `:::tip` / `:::important` / `:::warning` / `:::caution` | 提示框，支持自定义标题 |
| `:::derivation` | 推导容器（hover 浮层展示） |
| `::music{id="歌曲ID"}` | 音乐卡片 |
| `::github{repo="用户名/仓库名"}` | GitHub 仓库卡片 |
| `$...$` / `$$...$$` | KaTeX 数学公式 |
| ` ```typst ` 代码块 | Typst 公式/图形渲染（typst.ts） |

### 管理后台（`/admin`）

- **GitHub 集成**：通过 GitHub API 直接读写仓库中的文章，无需本地环境
- **文章管理**：在线新建、编辑、删除、置顶、草稿自动保存与恢复
- **列表增量刷新**：文章列表与分类加载按目录树版本复用标题、日期、置顶、草稿与分类，刷新时只重读新增或改动的正文；切换列表或分支后过期请求自动作废
- **Markdown 工具栏**：常规格式之外，自定义样式（下划线、模糊、彩虹、拼音、脚注、引用卡片、音乐/GitHub 卡片）均可一键插入语法模板，脚注自动编号并在文末补全定义
- **实时预览**：编辑区内容实时推送到预览 iframe，预览窗支持全部自定义样式（下划线、模糊、彩虹、拼音、脚注、引用卡片、提示框、卡片占位）与正文一致的渲染，支持独立预览编辑器与内容回填
- **站点设置 / 安全 / 导出**：站点信息配置、访问密码保护、数据批量导出、PDF 转图片

### 界面与工程

- **字体体系**：界面与卡片走系统无衬线栈（PingFang SC / 微软雅黑 / Noto Sans CJK SC），文章正文走中文衬线栈（Noto Serif SC / 宋体，18px / 1.95 行高），站名楷体、标语展示黑体、引用与代码另设字体，全站不依赖外部字体 CDN
- **视觉主题**：暖纸浅色（`#f8f6f0`）与暗暖深色（`#211f1b`）双调色板，卡片圆角收敛为 15 / 12 / 7px 三档，全部经 CSS 变量驱动
- **动效**：Astro View Transitions 路由过渡、基于 IntersectionObserver 的卡片入场动画，弹层退场与按压手感统一，不做常驻背景动画
- **代码质量**：ESLint + Prettier + `astro check`

## 本地开发

```bash
pnpm install        # 安装依赖
pnpm dev            # 启动开发服务器 http://localhost:4321
pnpm build          # 构建并生成 pagefind 索引到 dist/
pnpm preview        # 预览构建产物
pnpm newpost <目录名>   # 新建文章目录（如 pnpm newpost 我的新文章），生成 src/content/blog/<目录名>/zh-cn.md
pnpm check          # astro check 类型检查
pnpm test:posts     # 后台 Markdown 读写回归测试（Node.js 24）
node --test script/post-summaries.test.mjs   # 后台列表版本缓存与增量刷新测试
pnpm test:cards     # Markdown 信息卡输出测试
pnpm test:covers    # 封面缓存测试
pnpm lint           # ESLint 检查（lint:fix 自动修复）
pnpm format         # Prettier 格式化
```

## 目录结构（节选）

```text
src/
├── components/       # 组件（header/ 头部、control/ 交互控件、admin/ 后台、misc/ 杂项）
├── content/blog/     # 文章（Content Collections，每篇一个目录 + 语言 md）
├── data/             # 关于页时间轴在 about-personal.ts 的 siteTimeline 中，按日期从早到晚追加
├── layouts/          # 布局（Layout / MainPageLayout）
├── pages/            # 路由（首页、文章、归档、关于、工具栏、admin、404）
├── plugins/          # remark/rehype 插件（自定义样式、卡片、Typst 等）
├── styles/           # 全局样式与主题变量（variables.css / markdown.css 等）
└── utils/            # 工具函数（含后台 admin/ 逻辑）
```

## 切页与滚动维护

- 正文段落与卡片由 [reveal.ts](src/utils/reveal.ts) 统一驱动入场，`data-card-reveal` 元素进入视口时淡入，正文标题定位仍按入场前的布局位置计算。引用字体在 [variables.css](src/styles/variables.css) 的 `--font-quote` 中配置，优先使用本机的霞鹜字体，再回退到系统楷体。
- [动效时长和曲线](src/styles/motion.css)由前台和后台共用。按钮按下 80ms，常规反馈 120ms，面板进入 180ms、退出 140ms，列表移位 240ms。拖动和[阅读进度环](src/components/control/ReadingRing.astro)直接跟随输入。新增脚本动画时也要检查系统的“减少动态效果”设置。
- [Markdown 信息卡](src/utils/markdown-cards.ts)在距离视口 800px 内请求元数据。同页相同地址共用一次请求，超时或离开页面时取消。禁用脚本时仍可打开原始链接。修改卡片插件后可运行 `pnpm test:cards`，若本地预览仍使用旧的文章缓存，运行 `pnpm exec astro sync --force` 再构建。
- [切页排版](src/utils/navigation-preload.ts)在过渡结束后从页尾逐帧恢复屏外内容，文章每帧 2 块，其他页面每帧 4 块。历史前进或后退、带锚点的导航及减弱动效模式跳过延迟排版。点击目录、页内链接或归档筛选时立即恢复剩余内容。
- [滚动状态](src/utils/scroll.ts)由 `onPageScroll` 每帧统一分发。组件在 [onPageScoped](src/utils/page-lifecycle.ts) 中订阅，读取 `y`、`max`、`ratio` 或 `percent`。页面交换前清空订阅。正文尺寸变化由 `ResizeObserver` 触发重新测量，窗口缩放时也会刷新。
- [目录标题](src/utils/post-toc.ts)按正文元素缓存。手机与桌面共用 768px 分界，修改时一并核对 [MobileFab](src/components/control/MobileFab.astro) 和 [PostToc](src/components/control/PostToc.astro)。
- [后台列表缓存](src/utils/admin/post-summaries.ts)按路径与目录树 blob SHA 复用显示字段，只有版本变化的文章才重读正文；Contents API 或 CDN 兜底没有 SHA 时不缓存。缓存只在内存中，不保存正文与凭据。改完后运行 `node --test script/post-summaries.test.mjs`。
- [字号调节](src/components/control/FontSizeControl.astro)以阅读线上的可见块为锚点（`elementsFromPoint`）。普通文章随拖动更新正文。超过 160 个顶层元素或 60 个 KaTeX 公式时，拖动只更新样字和百分比，松手后统一排版并校正阅读位置。换页 `before-swap` 时中止旧页监听。[公式推导浮层](src/components/misc/DerivationPopup.astro)区分 `:focus-visible` 与点按，悬停与失焦统一走延迟收起，长推导在浮层内滚动。图片预览的键盘监听挂在 `pageSignal()` 上，换页自动释放。

修改后用生产构建检查普通文章和公式长文。分别测试切页后静置与立即滚动，检查目录跳转、返回恢复、横竖屏切换和回顶。停在文章中段调整字号，确认顶部进度条与当前可见的进度控件同步更新。

## 主题差异审阅

在任一检出运行 `pnpm drift` 即可比较源码，也可用 `--blog=<路径>` 和 `--starter=<路径>` 指定两个检出。

## 桌面版（Electron）

支持 Windows、macOS 和 Linux。推送 `v*` 标签会构建三个平台的安装包，本地默认打包 Windows 版。

```bash
pnpm run dist:electron    # 一键打包：桌面形态构建 + 精简 electron 应用
```

产物输出到 `release/`：

- `cmchen-blog-desktop <版本>.exe`：portable 便携版，双击即用
- `cmchen-blog-desktop Setup <版本>.exe`：NSIS 安装版

实现要点：桌面壳基于 [Electron](https://www.electronjs.org/)，启动时先在回环地址打开本地快照并探测线上站点。站点可达时切到线上，已开始阅读则显示手动切换入口（Pagefind 搜索依赖 http 源，两种模式均已处理）；线上地址可用环境变量 `DESKTOP_ONLINE_URL` 覆盖；staging 精简打包仅携带 serve-handler 依赖闭包（12 个包），exe 约 147MB。调试时先 `pnpm run build:desktop` 再 `pnpm exec electron .`。只有想让「离线快照」更新时才需要重新打包。

## 部署

仓库内置 GitHub Actions 工作流（`.github/workflows/deploy.yml`）：推送到 `main` 后自动构建并发布到 GitHub Pages。构建包含两步：`astro build` 与 `pagefind` 索引生成。注意 `astro.config.mjs` 中 `site` 与 `base` 需与实际的 Pages 地址一致。

封面采用「**每篇一张专属图、精选池 + 自动补齐**」，完全不需要 API Key：

- 每篇文章按 ID 的 sha256 生成唯一文件名（`public/covers/<hash>.webp`），互不重复。
- 图库由三部分组成：人工筛过的 Unsplash 精选照片、`cn.bing.com` 每日壁纸（专业风光大片），以及从 Pexels CDN 里按亮度/色彩/熵/肤色等规则筛出的风景静物。明显不合格的图片编号记录在 `script/cover-rejects.json`，永久拉黑。
- `pnpm run covers:curated` 会重新拉取精选照片、替换黑名单图片，并将预留图保存到 `script/cover-spares/`。网站只发布分配给文章的封面。
- `pnpm run covers:ensure`：扫描文章，新文章**优先从预留池取一张，完全不联网**；预留耗尽才回退到 Pexels CDN 自动下载并做质量筛选。已有封面直接复用，旧文章封面永不改变；删除文章时自动清理孤儿图片与记录。
- 已接入 `dev`、`build`、`build:desktop` 与 CI。图片随仓库提交，正常构建零网络请求。
- 图源许可：Unsplash / Pexels 允许免费商用；Bing 每日壁纸版权归原作者。追溯信息见 `public/covers/manifest.json`。

设置 `COVER_IMAGE_LOCAL_FALLBACK=false` 可改回 Picsum 随机照片外链（该域名在国内网络经常超时，届时 `cache:covers` 会在构建期尝试把原图下载为本站静态资源；源站不可达时仅探测一次并保留原地址）。如需按标题检索、让封面更贴题，可在 Actions secrets 中设置 `COVER_IMAGE_API_KEY`，并在 Actions variables 中设置 `COVER_IMAGE_PROVIDER`（`pexels`、`unsplash` 或 `pixabay`）；Key 只在构建阶段使用，不写入页面。

## 致谢

- 本项目 fork 自 [motues/Momo](https://github.com/motues/Momo) 并在其设计上深度进化，自定义样式语法与脚注样式参考了 Momo 的实现。

---

<p align="center">Made with ❤️ by cmchen</p>
