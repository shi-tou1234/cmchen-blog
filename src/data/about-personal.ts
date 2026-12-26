/**
 * 关于页（src/pages/about.astro）的个人内容数据：
 * 简介、站点时间线、音乐卡片曲目、旅行地图到访城市（含经纬度）。
 * 后台「站点设置 → 个人介绍」通过 GitHub API 读取并回写本文件（见 utils/admin/site-settings.ts）。
 */
export type SiteTimelineItem = {
  date: string;
  content: string[];
};

export type MusicTrack = {
  title: string;
  artist: string;
  url: string;
};

export type TravelProvince = {
  province: string;
  city: string;
  visited: boolean;
  lat?: number;
  lng?: number;
};

export type AboutPersonal = {
  intro: string;
  siteTimeline: SiteTimelineItem[];
  musicTracks: MusicTrack[];
  travelCities: TravelProvince[];
};

const aboutPersonal: AboutPersonal = {
  "intro": "cmchen, 一个奇怪的名字，不是吗？这个名字源于高中时的一个谐音梗。喜欢旅行，  尝试用我的足迹去探索这个世界的美丽。喜欢 R&B、电子、K-pop 路人选手。",
  "siteTimeline": [
    {
      "date": "2026.2.12",
      "content": [
        "开发最初框架"
      ]
    },
    {
      "date": "2026.2.14",
      "content": [
        "参考 Momo 开源页面进行设计"
      ]
    },
    {
      "date": "2026.2.15",
      "content": [
        "部署到 GitHub Pages"
      ]
    },
    {
      "date": "2026.2.17",
      "content": [
        "增加分类功能，优化响应速度"
      ]
    },
    {
      "date": "2026.2.19",
      "content": [
        "增加背景粒子交互效果"
      ]
    },
    {
      "date": "2026.2.20",
      "content": [
        "后台预制 Markdown 语法插入"
      ]
    },
    {
      "date": "2026.2.21",
      "content": [
        "窄屏栏目按钮改为侧边显示"
      ]
    },
    {
      "date": "2026.2.25",
      "content": [
        "后台支持一键插入友链结构"
      ]
    },
    {
      "date": "2026.2.26",
      "content": [
        "新增博客介绍弹窗与运行时间显示"
      ]
    },
    {
      "date": "2026.3.7",
      "content": [
        "博客图片支持点击放大与左右切换"
      ]
    },
    {
      "date": "2026.3.8",
      "content": [
        "合并分类和归档，增加字数统计"
      ]
    },
    {
      "date": "2026.3.14",
      "content": [
        "修复缩放白屏，增加目录功能"
      ]
    },
    {
      "date": "2026.3.16",
      "content": [
        "新增返回按钮、打字机签名和摘要系统"
      ]
    },
    {
      "date": "2026.3.23",
      "content": [
        "后台增加预选已发布主题按钮"
      ]
    },
    {
      "date": "2026.3.26",
      "content": [
        "阅读页支持同分类文章跳转"
      ]
    },
    {
      "date": "2026.3.28",
      "content": [
        "修复问题并增强博客更新提示"
      ]
    },
    {
      "date": "2026.3.31",
      "content": [
        "增加双击全屏阅读功能"
      ]
    },
    {
      "date": "2026.4.6",
      "content": [
        "修改归档分类按钮逻辑，优化过渡动画"
      ]
    },
    {
      "date": "2026.4.12",
      "content": [
        "新增旅行地图、音乐播放器，优化关于页面"
      ]
    },
    {
      "date": "2026.4.22",
      "content": [
        "增加后台 Markdown 预览功能"
      ]
    },
    {
      "date": "2026.5.2",
      "content": [
        "完善预览界面"
      ]
    },
    {
      "date": "2026.5.3",
      "content": [
        "增加阅读进度与热力图，完善后台导出"
      ]
    },
    {
      "date": "2026.5.7",
      "content": [
        "优化动画效果，导航栏置顶和透明"
      ]
    },
    {
      "date": "2026.5.10",
      "content": [
        "提升移动端体验，文章卡片增加封面图"
      ]
    },
    {
      "date": "2026.5.15",
      "content": [
        "友链改为工具栏，新增博客置顶"
      ]
    },
    {
      "date": "2026.5.29",
      "content": [
        "修复目录与回弹按钮，新增字号调节"
      ]
    },
    {
      "date": "2026.6.1",
      "content": [
        "分类页支持大小分类，优化移动端体验"
      ]
    },
    {
      "date": "2026.6.14",
      "content": [
        "清理冗余代码，拆分大文件，优化部署"
      ]
    },
    {
      "date": "2026.7.2",
      "content": [
        "拆分组件、按需图标，启用图片压缩"
      ]
    },
    {
      "date": "2026.7.3",
      "content": [
        "归档时间线增强、全局快捷键、接入 Giscus 评论"
      ]
    },
    {
      "date": "2026.7.8",
      "content": [
        "安全加固（PBKDF2 / XSS / Open Redirect）与依赖清理"
      ]
    },
    {
      "date": "2026.7.9",
      "content": [
        "合并重复函数，外部 URL 集中配置"
      ]
    },
    {
      "date": "2026.7.10",
      "content": [
        "实现推导浮层与三栏编辑器，接入 ESLint / Lighthouse CI"
      ]
    },
    {
      "date": "2026.7.26",
      "content": [
        "字体与大小逻辑调整，主题改为偏暖色调"
      ]
    },
    {
      "date": "2026.8.2",
      "content": [
        "集中修复后台与阅读体验问题，清理死代码"
      ]
    },
    {
      "date": "2026.8.3",
      "content": [
        "配色与图标收敛到变量，补齐可访问性与 SEO"
      ]
    },
    {
      "date": "2026.8.4",
      "content": [
        "后台预览可查看图片"
      ]
    },
    {
      "date": "2026.8.9",
      "content": [
        "仓库开源并初始化主题，新增站点信息编辑器"
      ]
    },
    {
      "date": "2026.8.12",
      "content": [
        "主题切换增加圆形揭示过渡动画"
      ]
    },
    {
      "date": "2026.8.18",
      "content": [
        "新增 8 种自定义样式语法与移动端浮动按钮"
      ]
    },
    {
      "date": "2026.8.19",
      "content": [
        "新增 RSS 与分享卡片，评论区增加加载态"
      ]
    },
    {
      "date": "2026.8.23",
      "content": [
        "安全加固、图片转 WebP、工程化清理"
      ]
    },
    {
      "date": "2026.8.27",
      "content": [
        "后台工具栏补齐全部自定义语法快捷插入"
      ]
    },
    {
      "date": "2026.9.4",
      "content": [
        "主题切换回退至原版圆形揭示动画"
      ]
    },
    {
      "date": "2026.9.9",
      "content": [
        "移动端顶栏支持滑动隐藏与显示"
      ]
    },
    {
      "date": "2026.9.10",
      "content": [
        "改用系统字体栈，修复顶栏字体丢失"
      ]
    },
    {
      "date": "2026.9.22",
      "content": [
        "统一设计令牌与动效，硬编码颜色改为主题变量"
      ]
    },
    {
      "date": "2026.9.23",
      "content": [
        "顶栏标题与 slogan 左移，避免遮挡卡片"
      ]
    },
    {
      "date": "2026.9.25",
      "content": [
        "归档改单行列表与平滑展开，新增三级分类"
      ]
    },
    {
      "date": "2026.9.29",
      "content": [
        "字号行高令牌化，弹层补齐统一退场动画"
      ]
    },
    {
      "date": "2026.10.10",
      "content": [
        "移动端快捷操作收进右上「+」浮动按钮"
      ]
    },
    {
      "date": "2026.11.15",
      "content": [
        "首页改单列图文融合布局，重调暖色配色"
      ]
    },
    {
      "date": "2026.11.16",
      "content": [
        "封面加分类图标与日期细节，归档移动端常显摘要"
      ]
    },
    {
      "date": "2026.11.19",
      "content": [
        "网站记录精简为短句并改用杂志日期样式，文章卡片增加描边光晕悬停反馈"
      ]
    },
    {
      "date": "2026.11.28",
      "content": [
        "后台草稿增加版本保护，预览多窗口隔离，桌面端在线切换失败自动回落",
        "封面按文章目录哈希重建，后台配置解析改用 JSON5，地图按需加载且热力图复用 Git 快照"
      ]
    },
    {
      "date": "2026.12.2",
      "content": [
        "评论、音频与公式样式改为临近视口再加载，文章图片首屏直出、其余懒加载",
        "构建复用同一份内容快照，公式重复矢量路径合并，备用封面移出发布目录",
        "部署工作流精简依赖安装与缓存键，构建警告改为从源头消除"
      ]
    },
    {
      "date": "2026.12.4",
      "content": [
        "首页文章卡片改用暖纸配色与中文衬线标题，图文比例保持不变",
        "卡片文字侧新增书脊线，悬停时点亮为棕色强调",
        "搜索模块重构为可分享链接与分类筛选，标题纳入 Pagefind 索引",
        "后台预览图片路径渲染时解析，发布校验改用文章版本清单",
        "卡片悬停动效统一时长与缓动，置顶与分类标签字号调大",
        "浏览器标签改用站点标语，favicon 换成薄荷绿代码图标"
      ]
    },
    {
      "date": "2026.12.12",
      "content": [
        "文章卡片回到暖纸漫染版式，封面候选图按 610 / 768 / 1200 三档输出",
        "首屏两张封面直出并提高抓取优先级，其余卡片懒加载后错峰入场",
        "卡片取数收拢到列表层，去掉重复的全局样式导入与逐卡重复计算"
      ]
    },
    {
      "date": "2026.12.14",
      "content": [
        "搜索支持分批加载全部结果，返回列表时恢复分页、滚动位置与焦点",
        "中文输入法组词时取消待发查询，清空输入即时生效并缩短搜索等待",
        "目录当前章节改用二分查找，消除标题入场动画造成的定位偏差，换页清理统一走 AbortSignal",
        "正文图片按阅读位置加载，查看器首次放大时才初始化；卡片复用未变更的封面缩略图并分批错峰显示",
        "后台文本设置读写合并，修复工具配色光标定位；移动端顶栏标题去掉暖纸色块，改用顶部渐隐"
      ]
    },
    {
      "date": "2026.12.15",
      "content": [
        "全站补充代码注释并核对实现，更新 README 中过期的功能与用法说明",
        "清理过期任务文档与旧构建日志，包名改为 cmchen-blog 并升至 1.0.0"
      ]
    },
    {
      "date": "2026.12.18",
      "content": [
        "顶栏标题换成带焊盘收笔的 cmchen 手写签名，墨色随主题变化",
        "修复换页后签名位置露出站点名文字的问题，站点名改为链接的无障碍标签",
        "导航当前页改用透明描边滑动指示块，去掉滚动后标题与按钮的暖纸色块",
        "手写签名补全为 cmchen’s blog，导线从末尾的 g 延伸到焊盘",
        "重写导航滑动动画，描边随按钮宽度变化，换页时不再从左侧重新滑入"
      ]
    },
    {
      "date": "2026.12.19",
      "content": [
        "切页时先排好眼前的内容，过渡结束后再从页尾分批恢复正文、归档和文章卡片的排版",
        "点击目录或页内链接时立即恢复排版，浏览器返回时保留原来的阅读位置"
      ]
    },
    {
      "date": "2026.12.21",
      "content": [
        "顶部进度条、目录百分比和回顶进度环共用滚动数据，图片加载或调整字号后也能同步更新",
        "手机目录首次展开时再生成，旋转到宽屏后自动切换到平板或桌面目录",
        "切换章节时只更新前后两个标题的高亮，手机上只保留一个回顶入口"
      ]
    },
    {
      "date": "2026.12.24",
      "content": [
        "后台保存草稿不再被写成发布状态，统一用 YAML 读写 frontmatter，保留自定义字段、独立 slugId 与多级分类，保存时不再清空图片替代文字与正文缩进",
        "GitHub 与网易云信息卡改为静态链接并按需请求，移动端底栏高亮改为构建时输出，快捷键与进度条脚本合并，引文改用本机字体栈",
        "保留原有的页面、正文与段落淡入动画和卡片入场；修复手机放大字号后宽表格公式撑开页面、中断切页过渡的问题"
      ]
    },
    {
      "date": "2026.12.25",
      "content": [
        "后台文章列表按目录树版本复用标题、日期、置顶、草稿与分类，刷新时只重新读取新增或改动的正文，切换列表或分支后过期请求不再回填",
        "字号调节改为在阅读线上定位可见段落作为锚点，拖动和松手都校正滚动位置，菜单支持 Esc 退出并同步展开状态",
        "公式推导浮层修复触屏首次点按连续开关，长推导在浮层内滚动不再遮挡公式；图片预览快捷键随换页释放"
      ]
    },
    {
      "date": "2026.12.26",
      "content": [
        "全站动效节奏统一由 motion.css 控制，前台与后台共用时长和曲线，去掉页面与正文常驻淡入及逐帧重绘，卡片只在从视口下缘进入时轻淡入一次",
        "阅读进度环改用旋转两半圆绘制，不逐帧改写 SVG 描边；滚动进度条与回顶按钮用 inert 管理焦点，长文拖动字号时只缩放样字、松手后统一排版",
        "弹层入场改用 @starting-style，归档与导航减少 transition: all 与布局抖动，并补齐时间轴展开按钮等无障碍属性"
      ]
    }
  ],
  "musicTracks": [
    {
      "title": "Paris-in-the-Rain",
      "artist": "Lauv",
      "url": "/cmchen-blog/music/Lauv---Paris-in-the-Rain.mp3"
    }
  ],
  "travelCities": [
    {
      "province": "安徽省",
      "city": "黄山市",
      "visited": true
    },
    {
      "province": "北京市",
      "city": "朝阳区",
      "visited": true
    },
    {
      "province": "北京市",
      "city": "东城区",
      "visited": true
    },
    {
      "province": "北京市",
      "city": "海淀区",
      "visited": true
    },
    {
      "province": "北京市",
      "city": "西城区",
      "visited": true
    },
    {
      "province": "重庆市",
      "city": "江北区",
      "visited": true
    },
    {
      "province": "重庆市",
      "city": "南岸区",
      "visited": true
    },
    {
      "province": "重庆市",
      "city": "沙坪坝区",
      "visited": true
    },
    {
      "province": "重庆市",
      "city": "渝中区",
      "visited": true
    },
    {
      "province": "福建省",
      "city": "厦门市",
      "visited": true
    },
    {
      "province": "甘肃省",
      "city": "嘉峪关市",
      "visited": true
    },
    {
      "province": "甘肃省",
      "city": "酒泉市",
      "visited": true
    },
    {
      "province": "甘肃省",
      "city": "兰州市",
      "visited": true
    },
    {
      "province": "甘肃省",
      "city": "武威市",
      "visited": true
    },
    {
      "province": "甘肃省",
      "city": "张掖市",
      "visited": true
    },
    {
      "province": "广东省",
      "city": "潮州市",
      "visited": true
    },
    {
      "province": "广东省",
      "city": "广州市",
      "visited": true
    },
    {
      "province": "广东省",
      "city": "揭阳市",
      "visited": true
    },
    {
      "province": "广东省",
      "city": "汕头市",
      "visited": true
    },
    {
      "province": "广东省",
      "city": "珠海市",
      "visited": true
    },
    {
      "province": "广西壮族自治区",
      "city": "北海市",
      "visited": true
    },
    {
      "province": "广西壮族自治区",
      "city": "南宁市",
      "visited": true
    },
    {
      "province": "河北省",
      "city": "秦皇岛市",
      "visited": true
    },
    {
      "province": "河南省",
      "city": "三门峡市",
      "visited": true
    },
    {
      "province": "湖北省",
      "city": "恩施土家族苗族自治州",
      "visited": true
    },
    {
      "province": "湖北省",
      "city": "武汉市",
      "visited": true
    },
    {
      "province": "吉林省",
      "city": "白山市",
      "visited": true
    },
    {
      "province": "吉林省",
      "city": "延边朝鲜族自治州",
      "visited": true
    },
    {
      "province": "江苏省",
      "city": "南京市",
      "visited": true
    },
    {
      "province": "江苏省",
      "city": "苏州市",
      "visited": true
    },
    {
      "province": "江苏省",
      "city": "无锡市",
      "visited": true
    },
    {
      "province": "江西省",
      "city": "上饶市",
      "visited": true
    },
    {
      "province": "辽宁省",
      "city": "大连市",
      "visited": true
    },
    {
      "province": "辽宁省",
      "city": "沈阳市",
      "visited": true
    },
    {
      "province": "内蒙古自治区",
      "city": "呼伦贝尔市",
      "visited": true
    },
    {
      "province": "青海省",
      "city": "海南藏族自治州",
      "visited": true
    },
    {
      "province": "青海省",
      "city": "西宁市",
      "visited": true
    },
    {
      "province": "山东省",
      "city": "青岛市",
      "visited": true
    },
    {
      "province": "山西省",
      "city": "大同市",
      "visited": true
    },
    {
      "province": "山西省",
      "city": "太原市",
      "visited": true
    },
    {
      "province": "陕西省",
      "city": "西安市",
      "visited": true
    },
    {
      "province": "上海市",
      "city": "虹口区",
      "visited": true
    },
    {
      "province": "上海市",
      "city": "黄浦区",
      "visited": true
    },
    {
      "province": "上海市",
      "city": "闵行区",
      "visited": true
    },
    {
      "province": "上海市",
      "city": "浦东新区",
      "visited": true
    },
    {
      "province": "上海市",
      "city": "徐汇区",
      "visited": true
    },
    {
      "province": "四川省",
      "city": "成都市",
      "visited": true
    },
    {
      "province": "四川省",
      "city": "乐山市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "杭州市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "湖州市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "嘉兴市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "金华市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "丽水市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "宁波市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "绍兴市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "台州市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "温州市",
      "visited": true
    },
    {
      "province": "浙江省",
      "city": "舟山市",
      "visited": true
    }
  ]
};

export default aboutPersonal;
