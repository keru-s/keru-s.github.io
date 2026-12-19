export const profile = {
  name: "宋科儒",
  role: "AI 研发工程师",
  github: "https://github.com/keru-s"
};

export const talk = {
  title: "穿越代码迷宫，交付快人一步",
  description: "接手一个维护了十年的项目，文档又不全，怎么顺着一个需求找到要改的代码？在云栖大会和 AiDD 深圳站，我分享了用 Qoder 梳理项目结构、追踪调用关系的方法。",
  replay: "https://www.bilibili.com/video/BV1pQrnBYEaq",
  event: "https://www.aidd.vip/DCZC-2025sz",
  portrait: "/images/footprints/aidd-shenzhen-4.webp"
};

export const albums = [
  {
    title: "2025 云栖大会",
    photos: [0, 1, 2, 3, 4, 5, 6, 7].map((id) => `/images/footprints/yunqi-2025-${id}.webp`)
  },
  {
    title: "AiDD 研发数字峰会 · 深圳站",
    photos: [6, 0, 1, 2, 3, 4, 5, 7].map((id) => `/images/footprints/aidd-shenzhen-${id}.webp`)
  }
];

export const publications = [
  {
    date: "2025.12",
    source: "阿里集团内部直播",
    title: "让 Aone 替你干「体力活」",
    audience: "同时在线 3000+",
    image: "/images/footprints/ali-internal-share.webp",
    imageLabel: "直播海报",
    href: "https://zhuanlan.zhihu.com/p/1987571817444034394",
    linkLabel: "知乎文章"
  },
  {
    date: "2025.02",
    source: "阿里云开发者公众号",
    title: "JDK 11 升级后竟让内存利用率飙升到 90% 以上？",
    image: "/images/footprints/aliyun-article.webp",
    imageLabel: "文章截图",
    href: "https://mp.weixin.qq.com/s/-GcKchuSEjn46BEDM8bnGA",
    linkLabel: "微信原文"
  }
];

export const demos = [
  {
    id: "todo-block",
    title: "Todo Block",
    description: "我用 SwiftUI 和 AppKit 做了这款 macOS 待办应用。用键盘就能拆分任务，最多四层。任务按日期分组，菜单栏与主窗口实时同步，支持拖拽排序、撤销和重做。",
    source: "https://github.com/keru-s/todo-block",
    video: "/videos/todo-block-intro.mp4",
    poster: "/images/projects/todo-block-poster.jpg",
    duration: "01:17"
  },
  {
    id: "touchfish",
    title: "TouchFish 扩展配置器",
    description: "通过 Web Serial 在浏览器里连接摸鱼二代键盘。五个按键和旋钮的按下、左转、右转都能单独配置，支持 F13–F24、macOS 快捷键和自定义组合键。",
    source: "https://github.com/keru-s/touchfish-extended-configurator",
    live: "https://keru-s.github.io/touchfish-extended-configurator/",
    video: "/videos/touchfish-promo.mp4",
    poster: "/images/projects/touchfish-poster.jpg",
    duration: "00:29"
  },
  {
    id: "mediary",
    title: "片到家",
    description: "在 QQ 里发个片名，QQ Mediary Stack 会自动搜片、转存到夸克网盘，再把播放链接整理进 NAS 片库。追剧时，新集也能自动补上。",
    source: "https://github.com/keru-s/qq-mediary-stack",
    video: "/videos/pian-dao-jia.mp4",
    poster: "/images/projects/pian-dao-jia.jpg",
    duration: "01:00"
  }
];

export const tools = [
  {
    title: "Humanize Tech Writing",
    description: "让 Coding Agent 去掉中文技术文档里的生造词和直译，保留事实、术语和原文的约束强度。",
    href: "https://github.com/keru-s/humanize-tech-writing"
  },
  {
    title: "Adversarial Review for Agents",
    description: "让独立的 Agent 审查计划或代码，把问题交给原 Agent 修复后再复审。支持 Codex、Kimi Code 等工具。",
    href: "https://github.com/keru-s/adversarial-review-for-agents"
  }
];

export const experience = [
  {
    org: "阿里巴巴",
    span: "国际电商 · 5 年",
    paragraphs: [
      "在阿里，我做过东南亚电商的商品发布、评价、问答和店铺系统，连续 4 年获评优秀绩效。",
      "我主导了商品 Agent 和「问大家」两个项目从零到一的研发，把大模型用在电商问答中。我也参与制定了企业级 Skill 标准，开发了商品发布相关的 Skill。"
    ]
  },
  {
    org: "顺丰科技",
    span: "2019.07 – 2021.05 · Java 开发工程师",
    paragraphs: [
      "我参与重构的客户通知平台每天接收约 2,400 万个任务，发送超过 1,000 万条通知，峰值每分钟约 18 万条，上线一年无重大故障。",
      "我还参与了客服工作台的微服务拆分和 Kubernetes 迁移，开发的工单分派功能每天支撑约 60 万个售后工单。"
    ]
  }
];
