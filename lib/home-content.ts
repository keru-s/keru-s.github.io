export const strengths = [
  {
    title: "复杂业务中的 AI 落地",
    summary: "从东南亚电商核心链路，到从 0 到 1 构建 LLM 驱动的「问大家」业务。",
    evidence: "商品、评价、问答、店铺等业务实践；覆盖模型选型、Prompt、SFT、推理优化、多模态与自动化评测。"
  },
  {
    title: "独立构建与完整交付",
    summary: "不止写代码，也把真实问题做成可运行、可演示、可公开获取的产品。",
    evidence: "macOS 原生应用、Web Serial 硬件工具、Agent Skills 与 NAS 自动化编排。"
  },
  {
    title: "技术表达与经验复用",
    summary: "把工程实践整理成团队与行业可以复用的方法，而不只停留在个人经验。",
    evidence: "云栖大会、AiDD、3000+ 人内部直播、阿里云开发者文章与持续技术写作。"
  }
];

export const capabilityProofs = [
  "0 → 1 商品 Agent",
  "Mac / Web / Agent 工具",
  "云栖大会分享嘉宾"
];

export const projectSummaries = [
  "一款 Mac 原生待办应用，重点解决多层任务编辑和快速操作的问题。支持 4 层任务嵌套、键盘操作、按日期自动分组，以及撤销重做和拖拽排序。",
  "一个补齐官方能力的硬件配置工具。通过浏览器直接连接设备，可以设置 F13–F24、macOS 快捷键、自定义组合键和旋钮。",
  "帮助 Coding Agent 写出自然、准确的中文技术文档。清理生造词、直译和不必要的黑话，同时保留事实、专业术语和重要语气。",
  "让独立 Agent 专门挑错，原 Agent 修复后继续复审，直到通过。支持计划、代码和 diff，也能跨多种 Agent 工具使用。",
  "在 QQ 发送片名后，自动完成搜索、网盘转存、生成播放文件、刮削和追更，把多个手动步骤串成完整流程。"
];

export const projectProofs = [
  {
    challenge: "把复杂的任务组织与编辑体验，做成键盘优先的 Mac 原生工具。",
    proof: "4 层任务嵌套、SwiftData 本地存储、菜单栏与主窗口同步、撤销重做与拖拽排序。"
  },
  {
    challenge: "补齐官方硬件配置器未开放的按键与旋钮能力。",
    proof: "通过 Web Serial 直接连接硬件，支持 F13–F24、macOS 快捷键与自定义组合键。"
  },
  {
    challenge: "让 Coding Agent 写出自然的中文技术文档，同时不破坏事实与语义。",
    proof: "按文档类型应用规则，保留项目术语和 MUST / SHOULD / MAY 强弱语义。"
  },
  {
    challenge: "让独立评审与宿主 Agent 形成真正的对抗性审查闭环。",
    proof: "支持计划、代码与 diff 审查，修复并复审直至通过，覆盖多种 Agent 运行时。"
  },
  {
    challenge: "把找片、转存、刮削、播放和追更串成一套自动化流程。",
    proof: "整合 QQ 机器人、夸克网盘、STRM 与极影视，支持剧集自动追更与缺集补齐。"
  }
];
