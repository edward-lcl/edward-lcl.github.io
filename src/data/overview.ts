import { auditLinks } from "./benchmark-audit";
import { evalEvidence, evalRepository, walkthroughUrl } from "./projects";
import { factorUT, resourceUrl } from "./publications";

export const zh = {
  intro: "我研究 AI 智能体的评估、验证与控制，也开发让实验更容易检查和复现的工具。",
  about: "来自特立尼达和多巴哥。就读于西交利物浦大学人工智能（智能系统）专业。",
  projects: [
    {
      title: "Terminal-Bench：任务难度与验证器审计",
      body: "当智能体都未能完成一道任务时，如何区分真正的难度、任务缺陷和评估工具的问题？",
      status: "NeurIPS 2026 Verify-Agents 研讨会：海报已录用。",
      links: [
        { label: "Hard or Broken?", url: auditLinks.site },
        { label: "解读 · 英文", url: "/research/terminal-bench/" },
        { label: "论文", url: resourceUrl("terminal-bench", "arXiv") },
        { label: "相关笔记", url: "/questions/a-zero-needs-adjudication/" },
      ],
    },
    {
      title: factorUT.title.split(":")[0],
      body: "研究可信监控器能否仅凭不可信模型的计划发现恶意意图，以及缺少实现细节会丢失什么信号。",
      status: "AAAI 2026 TrustAgent 研讨会 · 已录用",
      links: [
        { label: "解读", url: "/zh/research/factor-ut/" },
        { label: "论文", url: resourceUrl("factor-ut", "arXiv") },
        { label: "代码", url: resourceUrl("factor-ut", "Code") },
      ],
    },
    {
      title: evalEvidence.name,
      body: "把评估分数与配置、运行记录和文件哈希一起保存，便于检查来源、复现过程和发现文件变化。",
      status: "开源工具 · 可复现的合成示例",
      links: [
        { label: "解读", url: evalEvidence.url },
        { label: "示例", url: walkthroughUrl },
        { label: "代码", url: evalRepository },
      ],
    },
  ],
} as const;

export const navigation = {
  en: [["Home", "/"], ["Publications", "/#research"], ["Work", "/#systems"], ["Notes", "/notes/"], ["CV", "/cv/"]],
  zh: [["精选项目", "/zh/#research"], ["近期笔记", "/zh/#notebook"], ["索引", "/map/"], ["简历", "/cv/"]],
} as const;

export const cvSections = {
  experience: "Engineering experience",
  research: "Accepted publications",
  earlier: "Research & earlier engineering",
  stack: "Stack by capability",
  education: "Education & honors",
} as const;
