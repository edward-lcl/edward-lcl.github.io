import { auditLinks } from "./benchmark-audit.ts";

type PaperLink = {
  kind: "arXiv" | "OpenReview" | "Site" | "Poster PDF";
  label: string;
  url: string;
};

interface Citation {
  slug: string;
  title: string;
  venue: string;
  venueNote?: string;
  note?: "Poster" | "Oral" | "Archival" | "Full paper";
  role: "First author" | "Mentor / Co-author" | "Co-author";
  authors?: string;
  resources: readonly PaperLink[];
  codeUrl?: string;
}

export interface Publication extends Citation {
  url?: string;
}

function arXiv(url: `https://arxiv.org/abs/${string}`): PaperLink {
  return { kind: "arXiv", label: `arXiv:${url.split("/").at(-1)}`, url };
}

function openReview(url: `https://openreview.net/forum?id=${string}`): PaperLink {
  return { kind: "OpenReview", label: "OpenReview", url };
}

// Resume order and labels. Bylines come from the digests and the public audit site.
// Omit hasDigest for a paper without a local write-up.
const citations: (Citation & { hasDigest?: boolean })[] = [
  {
    slug: "factor-ut",
    title: "Factor(U,T): Controlling Untrusted AI by Monitoring their Plans",
    venue: "AAAI 2026 · TrustAgent",
    note: "Poster",
    role: "First author",
    authors: "Edward Lue Chee Lip · Anthony Channg · Diana Kim · Aaron Sandoval · Kevin Zhu",
    resources: [
      arXiv("https://arxiv.org/abs/2512.14745"),
      openReview("https://openreview.net/forum?id=rzk3XfBpyC"),
    ],
    codeUrl: "https://github.com/edward-lcl/factor-ut-untrusted-decomposer",
    hasDigest: true,
  },
  {
    slug: "terminal-bench",
    title: "What Makes a Terminal-Bench Task Hard? Separating Genuine Hardness from Fake-Hardness on an Adjudicated Agentic Corpus",
    venue: "NeurIPS 2026 · Verify-Agents",
    venueNote: "Workshop “Who Verifies the Agents? Toward Reliable Agent Development” · Sydney · 12 Dec 2026",
    authors: "Edward Lue Chee Lip · Boden Moraski · Tim Knappe · Lang Xiong · Sarvesh Gharat · Antonio Mari · Ivan Bercovich",
    note: "Poster",
    role: "First author",
    resources: [
      { kind: "Site", label: "Audit site", url: auditLinks.site },
      { kind: "Poster PDF", label: "Poster PDF", url: auditLinks.posterPdf },
      arXiv("https://arxiv.org/abs/2609.26826"),
      openReview("https://openreview.net/forum?id=ul49nuTn3y"),
    ],
    hasDigest: true,
  },
  {
    slug: "recall-debt",
    title: "The Recall Debt: Flat Memory Schemas Structurally Fail Multi-Hop Retrieval",
    venue: "COLM 2026 · CBW Workshop",
    note: "Poster",
    role: "First author",
    authors: "Edward Lue Chee Lip · Sean Wu",
    resources: [openReview("https://openreview.net/forum?id=ASc6U3cOcW")],
    hasDigest: true,
  },
  {
    slug: "illusion-of-success",
    title: "The Illusion of Success: Defending LLMs Through Deceptive Responses",
    venue: "AAAI 2027 · SPF-LLM",
    note: "Oral",
    role: "Mentor / Co-author",
    resources: [openReview("https://openreview.net/forum?id=S9JAehI6By")],
  },
  {
    slug: "sandbagging",
    title: "Stress-Testing Sandbagging Detection Under Adaptive Attack",
    venue: "AACL-IJCNLP 2026 · R2A-FM",
    note: "Archival",
    role: "Co-author",
    resources: [arXiv("https://arxiv.org/abs/2611.14950")],
  },
  {
    slug: "hidden-cot",
    title: "Detecting Hidden Chain-of-Thought in LLMs with Linguistic, Behavioral, and Mechanistic Indicators",
    venue: "ICML 2026 · NeurIPS 2026 LP4FM",
    role: "Co-author",
    authors: "Armaan Singh · Ryan Trinh Le · Jasmine Kaur · Abdullah Sultan · Edward Lue Chee Lip · Kiran Nijjer · Adnan Ahmed · Vasu Sharma",
    resources: [arXiv("https://arxiv.org/abs/2608.29956")],
    codeUrl: "https://github.com/a4maan/detecting-hct",
    hasDigest: true,
  },
  {
    slug: "diagnosing-agent-capabilities",
    title: "Diagnosing Agent Capabilities through Information-Axis Knockouts",
    venue: "COLM 2026 · Agent Behavior",
    note: "Poster",
    role: "Co-author",
    authors: "Kaaustaaub Shankar · Edward Lue Chee Lip · Joshua Liu · Benjamin J. Smith",
    resources: [openReview("https://openreview.net/forum?id=gzyVgXngzx")],
    codeUrl: "https://github.com/KaaustaaubShankar/BreakingAgentsIntoPOMDP",
    hasDigest: true,
  },
  {
    slug: "before-you-scale",
    title: "Before You Scale: The Cost of Supervision Mismatch in PRM Distillation",
    venue: "COLM 2026 · Efficient Reasoning",
    role: "Co-author",
    authors: "Saksham Kapoor · Henry Tran · Edward Lue Chee Lip · Charlotte Le",
    resources: [openReview("https://openreview.net/forum?id=gKNwyhDxPk")],
    codeUrl: "https://github.com/edward-lcl/feedback-distillation",
    hasDigest: true,
  },
  {
    slug: "site-confounds-parkinsons-eeg",
    title: "A Benchmark Audit of Site Confounds, Calibration, and Self-Supervision in Cross-Dataset Parkinson's EEG Detection",
    venue: "MICCAI 2026 · AMAI",
    note: "Full paper",
    role: "Co-author",
    authors: "Edward Lue Chee Lip · Van Mai · Saanvi Neema · Alexander Jameson · Karolina Torbus · Jithin Suresh",
    resources: [openReview("https://openreview.net/forum?id=Gy9A8YWwF7")],
    codeUrl: "https://github.com/edward-lcl/sjji-eeg",
    hasDigest: true,
  },
];

export const publications: readonly Publication[] = citations.map(({ hasDigest, ...paper }) => ({
  ...paper,
  url: hasDigest ? `/research/${paper.slug}/` : undefined,
}));

export function resourceUrl(slug: string, kind: PaperLink["kind"] | "Code"): string {
  const paper = publications.find((item) => item.slug === slug);
  const url = kind === "Code" ? paper?.codeUrl : paper?.resources.find((item) => item.kind === kind)?.url;
  if (!url) throw new Error(`Missing ${kind} link for ${slug}`);
  return url;
}

export const factorUT = publications.find((paper) => paper.slug === "factor-ut")!;
