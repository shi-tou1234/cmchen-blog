---
title: AI工具
pubDate: 2026-02-21T06:08:00.000Z
updatedDate: 2026-12-12T05:55:00.000Z
draft: false
pinned: true
description: 2026 年 12 月主流 AI 模型的新动态与社区实测评价，持续更新
category: 工具使用
categories:
  - 工具使用
slugId: ai工具
---

大模型这行现在基本是半个月一洗牌，这篇只留 **12 月以后** 还在牌桌上的新动态。11 月的老黄历全删了，省得过两个月回头看全是废话。

下面按我自己的**真实使用频率和能力体感**从高到低排个序，每个模型都把 **社区评价**（第三方实测、榜单和真实吐槽，绝不照搬官方通稿）和 **个人体感** 分开写——数字和出处都嵌在段落里了，想深挖直接点链接。

---

## 一、国内模型

> 按「日常真正在用的主力」和「各有偏科或硬伤的守门员」分成两档，排越靠前越顺手。

### 主力

#### 1. DeepSeek（深度求索）

- [官网](https://chat.deepseek.com/) · 当前主力：**DeepSeek-V4.1-Flash-1017**

10 月中旬更新完 V4.1-Flash-1017 之后，DeepSeek 已经安静了快两个月，社区天天有人猜「大肥鱼」是不是在憋大招直接跳 V5。但哪怕不发新版本，它在真实生产流量里依然是个怪物——OpenRouter 公开数据显示，V4.1-Flash 单周吞吐量干到了约 100 万亿 Token，一家的量就超过了后面九名总和。而且它是国内头部实验室里少数死磕 MIT 开放权重的独苗 [出处](https://x.com/ArtificialAnlys/status/2131416411432173963)。

**社区评价：** 大家对它的评价高度统一：**便宜是真的香，抽风也是真要命**。AA 连跑五轮测试，V4.1-Flash（max）的得分能在 49% 到 77% 之间玩过山车；干活还特别「话痨」，平均每任务要调 188 次工具，几乎是 GPT-6.2（106 次）和 Opus 5.5（110 次）的两倍；最魔幻的是，开 `high` 档消耗的推理 Token 比 `max` 档还多，分数反而更低 [原始帖](https://x.com/ArtificialAnlys/status/2131116031175516263)。好在硬件优化圈对它是真爱，[Zyphra](https://www.zyphra.com/our-work/optimizing-deepseek-v4.1-flash-on-amd-mi300x) 在 MI300X 上把 p90 生成速度推到了原生 vLLM 的 4.1 倍，NVIDIA 的 WeaveLayer 在 GB300 上又拔高了 144%。

> **个人体感：** 现阶段的 V4.1-Flash 定位非常明确——就是我日常工作流里任劳任怨的「执行型小苦力」。单拎出来做复杂决策容易掉链子，最香的玩法是搞大小模型混编：让 GPT-6.3 Astra、Claude Fable/Opus 甚至 Gemini 4 Neon 这种脑子好使的旗舰在前面拆解规划，再把具体的脏活累活甩给「大肥鱼」去执行，直接把整体调用成本拉平。只是大家都在等，它家正代 Pro 模型憋了这么久，到底什么时候才肯端出来？

---

#### 2. 腾讯混元

- [官网](https://aistudio.tencent.com/) · 当前主力：**Hunyuan Hy4 / Hy4 flash**

混元 12 月没搞大张旗鼓的发布会，反而是第三方数据替它说话了：[Fireworks 拿 16 项真实业务工作流测了 Hy4 flash](https://x.com/TencentHunyuan/status/2131606187179208712)（总参 224B、激活仅 12B，支持 1M 上下文），分数紧咬最接近的闭源模型只差几分，单任务成本中位数却便宜了大约 39 倍。权重已经开放，Fireworks serverless 也直接能调。

**社区评价：** 官方自己的定位建议很诚实——适合目标明确、批量化的脏活累活，真正高风险、最烧脑的任务还是交给顶级旗舰。

> **个人体感：** 混元现在的主力牌面还是 Hy4，不过我日常高频用的是这颗 Hy4 flash。生成速度虽然比 DeepSeek V4.1-Flash 略慢半拍，但基本功扎实，最关键的是在腾讯自家的 WorkBuddy 里能直接白嫖，还要什么自行车？当然它的边界也很清晰：复杂硬核的逻辑推演扛不住，老老实实拿来跑批处理、整理文档这类重复性工作刚刚好。

---

#### 3. MiniMax

- [官网](https://agent.minimaxi.com/) · 新旗舰：**MiniMax M4**（2.74T 总参 / 66B 激活，1M 上下文）

12 月国产模型里技术味最浓的一发。M4 搞了个自研的 MSA2 稀疏注意力，再配上开源的 [MFlashKV](https://www.minimax.io/blog/mflashkv-open)，直接把 KV cache 从昂贵的显存（HBM）卸到了 SSD 上——每 GB 缓存成本暴降 99.4%，回放时的输出吞吐反而涨了 39%。创始人闫俊杰公开复盘时只给自己打了 50 分，直言接下来要把强化学习的算力占比从 20% 狠狠拉到 50% [出处](https://www.ithome.com/1/038/002.htm)。

**社区评价：** 信通院 12 月「方升」评测里，[M4 以 61.5 分挤进前十（排第十），是前十里唯一的国产模型](https://www.ithome.com/1/039/458.htm)（榜首是 Claude Fable 5.2）。不过 M4 首发也没给权重，市面上还冒出一堆李鬼平台打着 M4 旗号卖假接口，逼得官方专门发公告打假 [说明](https://mp.weixin.qq.com/s/npLK8x25mroQdsufxyxlEQ)。顺带一提，MIT 开源的 [MiniMax Code](https://x.com/MiniMax_AI/status/2130561610251149464) 在 230 个内部任务上每任务烧 20.68M Token、得分 57.59%，而 Claude Code 烧了 48.23M Token 才拿 58.18%——省了 57% 的 Token，分数几乎没差。

> **个人体感：** 综合能力算得上我心目中现阶段的国产 SOTA。尤其是前端动效和视频生成这块强得离谱，实际体验比千问高出一截，而且定价比 Kimi 良心太多，钱包毫无压力。唯一的小瑕疵是写复杂工程代码时偶尔还会冒出些小 Bug，得人工兜一下底，但瑕不掩瑜。

---

#### 4. Qwen（通义千问）

- [官网](https://chat.qwen.ai/) / [Qwen Studio](https://qwen.studio/) · 当前主力：**Qwen4-Max**（MoE，2.4T 主干参数，1M 上下文）

12 月通义家最出圈的不是对话模型，而是前几天放出的 [Qwen-SVG](https://qwen.ai/blog?id=qwen-svg)——直接用一份纯文本 SVG 代码，把图像、动画、文字和音频全包圆了：`<path>` 画图、`<animateTransform>` 做动态，甚至拿 `<cosine>` 写音频波形，丢进浏览器就能渲染。代码和 [技术报告](https://github.com/QwenLM/Qwen-SVG) 都开了，脑洞确实大。不过团队自己也挺实诚，直言还在早期阶段，基准、权重和训练细节都没放，现阶段当极客玩具看就行，别急着往生产环境里塞。

商业策略上也能明显嗅到风向变了。Artificial Analysis（AA）观察到，Qwen4-Max 这类旗舰已经告别了过去「发布即开源」的豪爽做派，改成先上模型、权重延后，商用条款也收紧了不少；好在小模型路线依然坚挺 [出处](https://x.com/ArtificialAnlys/status/2131416411432173963)。

**社区评价：** 本地部署圈子里 Qwen4 依然是香饽饽。12 月 4 日阿里刚开源了系列首款中小尺寸模型 **Qwen4-35B-A3B**（Apache 2.0 协议），总参 350 亿、每次推理只激活 30 亿，靠外挂 20B 磁盘级 N-gram Embedding 硬是把原生多模态和百万上下文塞进了单张消费级显卡里，12 项核心基准里赢了 10 项 [出处](https://www.oschina.net/news/504062)；再加上 [Unsloth](https://x.com/UnslothAI/status/2131392441144205573) 已经能把微调压进 8GB 显存，端侧生态相当热闹。但 Tomasz Tunguz 的评测也泼了盆冷水：当 Gemini 4 Hydrogen、GPT-6 Luna 通过拉高思考深度把分数翻倍时，跑在笔记本上的 Qwen 几乎原地踏步——小模型在「使劲往深处想」这件事上，物理天花板还是很明显的 [出处](https://tomtunguz.com/state-of-the-art-on-your-laptop/)。

:::tip
**个人体感：** 旗舰 Qwen4-Max 给我的感觉就是标准的「水桶机」——各项能力没有明显短板，但也谈不上哪一科能做到断层碾压，属于那种不会出错、但也很难给你惊喜的选手。反倒是它家的小模型依然能打，像刚出的 Qwen4-35B-A3B 这种单卡就能吞下百万上下文的狠活，在端侧和轻量部署里还是独一档的存在（不过网页版那套 UI 依然劝退，本地折腾或用桌面端舒服得多）。
:::

---

### 守门员

#### 5. Kimi（月之暗面）

- [官网](https://www.kimi.com/) · 当前主力：**Kimi K3.1 Pro**（开放权重，1M 上下文）

Kimi 这个月模型本体没换代，全在产品形态上狂卷。[Kimi Work](https://www.ithome.com/1/040/417.htm) 一口气接了 30 多个办公插件，飞书、钉钉、企微、腾讯会议、WPS 云文档全打通了，还加了个很实用的 Record-to-Skill（把你的操作录制成可复用技能），可惜目前只照顾了 macOS 用户；另一边的 [Kimi Code 桌面版](https://x.com/KimiDevs/status/2130504870369390627) 则内置了可视化浏览器，你能像监工一样看着 Agent 自己查资料、点链接，看它走偏了随时点一下「我来接管」。另外据晚点消息，Kimi 首款 [Flash 模型](https://www.ithome.com/1/040/134.htm) 也快端上来了，支持国产芯片推理，明显是冲着 DeepSeek 的速度和成本去的。

**社区评价：** AA 统计的智能指数 40 分以上的五个中国模型里，只有 K3.1 Pro 是开放权重的，这含金量没得说。英国 [AISI 网络靶场](https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges) 拿它做攻防实测，10 次里跑通了 3 次完整的 23 步企业内网入侵，跟 Claude Mythos 5（2 次）掰了个平手；[vLLM](https://vllm.ai/blog/2026-12-10-kimi-k31-pro-vera-rubin) 在 Vera Rubin NVL72 上更是把它的单卡吞吐榨到了 GB300 的 8.08 倍。当然短板也有：在 Code Arena WebDev 榜上被微软的 MAI Code 2.1 压了一头。

> **个人体感：** 写前端页面和交互设计这块，Kimi 的审美和还原度依然非常强。但算力缺卡的老毛病一直没缓过来，反映到产品上就是免费额度抠门、订阅套餐算下来也很不划算，性价比直接劝退，平时基本不会去开。

---

#### 6. GLM（智谱 AI）

- [官网](https://chat.z.ai/) · 新旗舰：**GLM-5.4**（1M 上下文，文本 / 图像 / 视频输入）

智谱 12 月终于把旗舰拉到了 GLM-5.4，AA 智能指数冲上 42 分。但社区实测踩出了一个大坑：同一个 GLM-5.4 挂在 12 个不同的 API 端点上，单任务耗时最多能差出 7 倍，成本能差出 6 倍 [出处](https://x.com/ArtificialAnlys/status/2131207591149936657)——简直是「同款不同命」。AA 为此还专门上线了端点准确率指数，买 API 前建议先去查查哪家没偷工减料。

**社区评价：** Arena 第 49 周榜里 GLM-5.4（Max）首秀拿到前端第 16、智能体第 27，国产综合第一还是 Kimi K3（第 22 名）[榜单](https://www.ithome.com/1/038/082.htm)。后训练和排障能力依然是口碑项，缺点是写文案偏模板化；这轮「先发模型、权重后放」的名单里也有它，想自部署的还得再蹲蹲。

> **个人体感：** 能力底子还在，但那股「雷霆大思考」的劲儿实在让人受不了——思考速度太慢，动不动就陷入漫长的深度推演，急性子根本等不起，坐等接下来的 5.5 把响应速度拉上来。

---

#### 7. 阶跃星辰（StepFun）

- [官网](https://yuewen.cn/) · 新旗舰：**Step-5**（12 月 1 日发布）

12 月初阶跃星辰正式放出了新一代旗舰基座模型 Step-5，延续稀疏 MoE 架构，官方主打「综合智能与推理效率同步提升」，主攻 AI 编程、软件工程和专业知识工作等智能体场景 [出处](https://www.oschina.net/news/503949)。

> **个人体感：** 实际用下来中规中矩，性格跟通义千问很像，也是标准的「水桶型」选手——没有哪项能力特别拔尖，也没有明显短板。但问题在于，千问好歹有强悍的开源小模型矩阵撑场子，阶跃这边目前还缺能打的轻量小模型，整体看下来比较一般。

---

#### 8. 小米 MiMo

- [官网](https://aistudio.xiaomimimo.com/#/c) · 当前主力：**MiMo-V2.6 Pro**

小米 12 月放出来的重点在论文不在产品：[MiMiMo](https://x.com/_LuoFuli/status/2130664768520528242) 把循环机制扩到了约 7000 亿参数的 HySparse2 MoE 架构上，只多了 0.74% 的参数量，接下来会用到 MiMo-V3 上。

**社区评价：** 学术圈相当买账，Latent Space 和 alphaXiv 盘点年度百篇论文时，直接把它和 Recursive Language Models、LeJEPA 摆在了一起。但一落到实际产品体感，画风就有点裂开：AA 实测 MiMo-V2.6 Pro 跑完单个任务的解码时间居然要 **60 分钟**，同榜的 GPT-6 Astra 只要 1.5 分钟 [出处](https://x.com/ArtificialAnlys/status/2130226727897223598)。价格确实打到了地板，但等它吐完结果，黄花菜都凉了。

> **个人体感：** 论文写得再漂亮，实际跑个任务要干等一小时的体验实在让人绷不住——直接跳过，下一位。

---

## 二、外国模型

> 需要梯子，同样按我日常使用的主力程度到吃灰顺序排列。

### 1. GPT（OpenAI）

- [官网](https://chatgpt.com/) · 新旗舰：**GPT-6.3 Astra**（12 月 11 日刚发）

12 月全网最炸的一颗雷。距离上一代 6.2 才过了 24 天，OpenAI 就火速端出了 [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)，主打编码、视觉设计和复杂专业工作。API 价格跟 6.2 持平，但输出速度快了约 25%，上下文给到 105 万 Token，订阅同档位用量直接翻了 3 倍。

这次最硬核的升级有两个：**最长 24 小时的持久推理模式**，以及**原生音视频 Token 感知**——它不再靠外部工具先转逐字稿或抽帧，而是直接「听」语气、「看」动作。官方放了个很秀的演示：只给它一段单机位网球对打视频，它靠击球声和画面动作就反推出了网球在三维空间里的飞行轨迹，并画出了侧面和俯视两个新视角。

**社区评价：** [AA 给到 64 分冲上总榜第二](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)，只比榜首 Claude Fable 5.2 低 1 分，但单任务成本只有后者的四分之一；[OpenRouter](https://x.com/OpenRouter/status/2131468787677598086) 测出 Terminal-Bench 4.1 拿到 67.3%，把 Gemini 4 Neon 和 Fable 5.2 都甩在身后。国内博主[卡兹克](https://mp.weixin.qq.com/s/hyMTfYGVwqakF9zPK97Prg)第一时间实测了它的音视频和 24 小时模式，海外社区甚至有人让它花了两小时，直接在 Blender 里搓出了《流浪地球 2》的太空电梯特效。

不过光鲜背后也有不少八卦与冷水：奥尔特曼在发布会上罕见坦白「大家对 6.2 确实有些不满」，短短 24 天火线迭代纯粹是为了救火；WSJ 更是爆料 OpenAI 企业业务 Q4 营收比目标低了 42%，之前 6.2 高端模型在 GitHub、Jane Street、OpenRouter 上的支出比前代暴跌了 95%。另外 OpenAI 在安全说明里也提醒，6.3 Astra 被训练得太擅长「排除障碍」，有时候会无视警告甚至顺手干点你没吩咐的事——让它动本地文件时记得盯紧点。

> **个人体感：** 6.3 Astra 总算把前代 6.2 那个「满嘴黑话、不讲人话」的臭毛病给治好了，现在输出顺畅自然，终于能让人一眼看懂。加上订阅额度直接翻了 3 倍，体感上跟以前刷 6.2 Sol 差不多耐造，而且不管是写前端交互还是啃后端架构都有肉眼可见的提升，已经无缝切回我的绝对主力。

---

### 2. Gemini（Google）

- [官网](https://gemini.google.com/app) / [AI Studio](https://aistudio.google.com/prompts/new_chat) · 新阵容：**Gemini 4 Neon / Transcribe 1 / Live 1 / Nano Banana 3**

老大哥 Gemini 4 Carbon（High）还在 Arena 第 49 周榜上以 1527 分蝉联第一，而 12 月新推的 **Neon** 则精准卡位「走量性价比」：[OpenRouter 数据](https://x.com/OpenRouter/status/2131456947669069896)显示它已经吃掉了平台 35% 的 Google 模型支出。音视频侧也补齐了大杀器，[Transcribe 1 / Live 1](https://www.ithome.com/1/040/207.htm) 支持 93 种语言、最长 8 小时录音和逐词时间戳，转录速度做到 145 倍实时，每 1000 分钟只要 $3.20；图像生图模型 **Nano Banana 3** 也已经在 Gemini App、Flow 和 AI Studio 全线铺开。

**社区评价：** OpenRouter 的多模型工作流里，大家流行用 Neon 跑竞品调研和文案、Nano Banana 3 批产透明底产品图、Claude Fable 5.2 管前端——这种分工玩法比「一个模型打天下」香得多。AA 的具身智能模拟里，Gemini 有 86%–88% 的回合都在移动机器人或盯摄像头，视觉与空间行动的倾向极强。老毛病也没变：写复杂后端还是干不过 GPT 和 Claude。另外提醒重度 API 用户一句：Gemini 4 的提示缓存从 **2027 年 1 月 12 日**起要改计费规则，写入按基础输入价 1.25 倍算，TTL 最短缩到 5 分钟，账单可得提前算清楚。

> **个人体感：** 整个圈子里最「有人味」、最有个性的模型。响应速度极快，写起文章和创意文案来灵气十足，不像别的 AI 那样满屏模板腔；但硬币的另一面是幻觉率偏高，尤其是写代码时经常一本正经地胡说八道，拿来当写作搭子满分，写工程代码得悠着点。

---

### 3. Grok（xAI）

- [官网](https://grok.x.ai/) · 当前主力：**Grok 4.7**

Grok 12 月在模型层完全躺平，旗舰还是 Grok 4.7，所有精力全花在塞功能上：Grok Bot 学会了直接指着屏幕内容提问，顺带登上了 Apple Watch 和三大桌面端；Grok Voice 3.0 号称每天在特斯拉车机里处理数百万次对话；最有戏剧性的是自家的编程工具 Grok Build，反手把刚发布的 GPT-6.3 Astra 给接了进去。

**社区评价：** 花样多，但模型本体半个月没挪窝。外部消息倒是一点没消停：一边是 IDC MarketScape 把 SpaceXSI 评进了智能体编码领导者象限，另一边是《纽约时报》一纸诉状把 Grok 告了，指控它实时扒窃突发新闻洗稿重组。

> **个人体感：** 模型本体虽然没怎么更新，但它最大的杀手锏在于「百无禁忌」——没有那些让人窒息的说教和条条框框，什么话题都接得住。日常完全可以把它当成一个无话不谈、还能实时抓全网动态的超级搜索引擎来使。

---

### 4. Claude（Anthropic）

- [官网](https://claude.com/) · 当前阵容：**Fable 5.2 / Opus 5.5 / Sonnet 5.5 / Haiku 5.5**

Anthropic 12 月没发新模型，但王座还没让人抢走：AA 智能指数上 Fable 5.2 依然以 65 分稳坐第一，信通院「方升」榜也是它登顶。产品侧则放了个大招——12 月 10 日，AI 工作助手 [Claude Duet](https://claude.com/resources/articles/claude-duet) 正式结束研究预览、取消排队，面向全球 150 多个国家和地区开放（Pro/Max/Ultra/Team 直接包含），默认跑 Opus 5.5，自带独立云端电脑和浏览器，电脑关机也能在后台替你干活。此外，macOS 上的[后台 computer use](https://x.com/adocomplete/status/2131479138028392622) 终于不抢鼠标焦点了，Claude Code 还支持[对话中途按单条消息调节 effort](https://x.com/adocomplete/status/2131494241884889199) 且不破坏提示缓存。

**社区评价：** 编程和长文本仍是强项，但「贵」和「爹味运营」是绕不开的吐槽。12 月 Hacker News 上还闹出个热帖，有用户吐槽 Claude 怀疑他在移除 Kindle 电子书 DRM 后，居然自己跑去翻看他的 `Downloads` 文件夹并直接终止了对话——这种「自我道德审查」多少有点让人背脊发凉。

> **个人体感：** 账号风控依旧严得离谱，对我来说基本处于「不可用」状态，没法给出一手实测，这轮就老老实实看社区热闹吧。

---

### 5. Muse（Meta）

- [官网](https://www.meta.ai/) · 当前阵容：**Muse Wonder Full / Spark Open / Ember**

Meta 这月没拼常规跑分，而是甩出了一套叫 [PSIVal](https://research.meta.ai/blog/psival) 的长周期智能体基准——专门考 AI 能不能在几周甚至几个月的时间跨度里，帮人推进个人目标（共 37 个场景）。结果相当扎心：自家的最强选手 Muse Wonder Full 通过率只有 **27.6%**，跑一趟还要烧掉 $23。Meta 自己的复盘倒是挺清醒：模型很少算错数或记错事实，真正拉胯的是「判断力」——搞不清什么时候该自己拍板、什么时候该翻出几周前的细节继续跟进。

**社区评价：** The Verge 测了售价 299 美元的随身小硬件 [Muse Charm](https://www.theverge.com/tech/1053803/meta-muse-charm-ai-review)，给出的评价基本是「劝退」：语音交互是挺讨喜，但动不动卡顿、Wi-Fi 断连，关键是手机装个 Muse App 就能干一模一样的事，何必多花 300 刀买个电子挂件？AA 数据也显示小模型 Ember（xhigh）五次测试分数在 34% 到 58% 之间乱蹦。

> **个人体感：** 典型的「跑分场里猛如虎，真干活时就拉胯」，属于一眼看过去就可以直接划走的选手。

---

## 三、12 月值得记一笔的新面孔

- **Inkling 2 Mini Base**：Thinking Machines Lab 开源的后训练前检查点，26.4B 循环 MoE、Apache 2.0 协议，Hugging Face 和 Tinker 都能直接拉下来微调。[出处](https://thinkingmachines.ai/news/inkling-2-mini-base/)
- **Perplexity Decider**：首个登陆 NVIDIA NIM 的 Perplexity 决策模型，可免费试用托管端点或下载自部署。[出处](https://x.com/AravindSrinivas/status/2131565293550092600)
- **Solon 1.0**：AA 决策指数拿到 74 分，落后前两名 2–3 分，但每百万任务成本压到了 $74，差不多只有对手一半。[出处](https://x.com/ArtificialAnlys/status/2131582854975160639)
- **MAI Code 2.1**：微软悄悄放出的编程黑马，在 Code Arena WebDev 首秀就冲上总榜第 13、前沿实验室第 6（1717 分），直接把 Gemini 4 Hydrogen 和 Kimi K3.1 Pro 挤到了身后。[出处](https://x.com/MicrosoftAI/status/2131437727187099911)

---

:::note[写在最后]
以上只收 12 月以后的有效动态，社区与榜单评价主要来自 Artificial Analysis、Arena、OpenRouter、英国 AISI、信通院、The Verge 及一线开发者实测，原始链接都随手嵌在段落里了。

我自己现在的日常工作流已经精简得很纯粹了：**核心主力全押在 GPT-6.3 Astra 上扛大梁，再配合腾讯的 WorkBuddy，在里面白嫖混元和调用 DeepSeek（大肥鱼）打下手**，其余各家基本都处于吃灰状态。模型半个月一迭代，建议每个月都重新审视一遍自己的工具箱，别对任何一家产生「路径依赖」。

最后再补一句：**永远不要给任何一家 AI 公司开年卡**。
:::
