export const strengths = [
  {
    title: "在真实业务里落地 AI",
    summary: "从东南亚电商核心链路，到从 0 到 1 构建 LLM 驱动的「问大家」业务。",
    evidence: "商品、评价、问答、店铺等业务实践；覆盖模型选型、Prompt、SFT、推理优化、多模态与自动化评测。"
  },
  {
    title: "独立构建与完整交付",
    summary: "我会把实际遇到的问题做成能运行的工具，并公开源码和演示。",
    evidence: "macOS 原生应用、Web Serial 硬件工具、Agent Skills 与 NAS 自动化编排。"
  },
  {
    title: "写作、分享与经验整理",
    summary: "我会把实践中的问题和解决方法写下来，也会通过分享和文章讲给别人听。",
    evidence: "云栖大会、AiDD、阿里云开发者文章，以及持续更新的技术文章。"
  }
];

export const capabilityProofs = [
  "0 → 1 商品 Agent",
  "Mac / Web / Agent 工具",
  "云栖大会分享嘉宾"
];

export const projectSummaries = [
  "我做了一款 Mac 原生待办应用，方便管理多层任务。支持 4 层任务嵌套、键盘操作、按日期自动分组，以及撤销重做和拖拽排序。",
  "这个工具用来补齐官方配置器没有开放的按键和旋钮功能。通过浏览器直接连接设备，可以设置 F13–F24、macOS 快捷键和自定义组合键。",
  "这个 Skill 用来减少 Coding Agent 写技术文档时的生造词、直译和黑话，同时保留事实、专业术语和必要的语气。",
  "让独立 Agent 专门挑错，原 Agent 修复后继续复审，直到通过。支持计划、代码和 diff，也能跨多种 Agent 工具使用。",
  "在 QQ 发送片名后，自动完成搜索、网盘转存、生成播放文件、刮削和追更，把多个手动步骤串成完整流程。"
];

export const projectProofs = [
  {
    challenge: "怎样清晰地管理多层任务，同时减少鼠标操作。",
    proof: "4 层任务嵌套、SwiftData 本地存储、菜单栏与主窗口同步、撤销重做与拖拽排序。"
  },
  {
    challenge: "官方配置器没有开放部分按键和旋钮功能。",
    proof: "通过 Web Serial 直接连接硬件，支持 F13–F24、macOS 快捷键与自定义组合键。"
  },
  {
    challenge: "让 Coding Agent 写出自然的中文技术文档，同时不改变原意。",
    proof: "按文档类型应用规则，保留项目术语和 MUST / SHOULD / MAY 强弱语义。"
  },
  {
    challenge: "让另一个 Agent 独立挑错，避免编写者只检查自己的答案。",
    proof: "支持计划、代码与 diff 审查，修复并复审直至通过，覆盖多种 Agent 运行时。"
  },
  {
    challenge: "把找片、转存、刮削、播放和追更串成一套自动化流程。",
    proof: "整合 QQ 机器人、夸克网盘、STRM 与极影视，支持剧集自动追更与缺集补齐。"
  }
];
