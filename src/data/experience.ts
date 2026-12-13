import { csu } from "./education.ts";
import { evalEvidence } from "./projects.ts";

const ctl = "Control Technologies Limited";
export const scope = { deals: "500+", channels: 56, teams: 7 } as const;

interface Job {
  featured?: boolean;
  org: string;
  role: string;
  when: string;
  bullets: readonly [lead: string, detail: string][];
}

export const engineering: readonly Job[] = [
  {
    org: ctl,
    featured: true,
    role: "Sole AI Engineer · Talos & Node Zero · 26-year turnkey EPC contractor for government infrastructure",
    when: "2025 – PRESENT",
    bullets: [
      ["Proposal & procurement automation.", `Built Talos, an AI operations platform that automates proposals, tracks assets and forecasts procurement across ${scope.deals} open commercial opportunities and ${scope.channels} active project channels.`],
      ["One source of truth.", "Built Node Zero, the data and orchestration layer that unifies instrumentation, inventory and procurement records for the AI tools and dashboards."],
      ["Reliability by design.", "Added concurrency safeguards, verification harnesses and acceptance testing so automated outputs are checked before the business relies on them."],
      ["Legacy records to live data.", "Turned years of history locked in spreadsheets and logs into structured data, making forecasting and efficiency analysis possible for the first time."],
    ],
  },
  {
    org: "Algoverse",
    featured: true,
    role: "Research Engineer & Mentor · Remote",
    when: "JUN 2025 – PRESENT",
    bullets: [
      ["Multi-team engineering.", `Support up to ${scope.teams} concurrent research groups with agentic chains, eval harnesses, prompt scaffolds, statistical analysis, SOPs and submission support.`],
      ["Research infrastructure & community agents.", "Build shared infrastructure and community AI agents for the program's research groups."],
      ["Evaluation lead.", "Led a four-person team through Factor(U,T)'s evaluation design (AUROC, attack success rate, audit thresholds on BigCodeBench / Inspect AI) and full write-up."],
      ["Stand-in project lead.", "Stepped into the sandbagging-detection project mid-stream and carried it through to an archival AACL-IJCNLP 2026 acceptance after the original lead was sidelined by injury."],
    ],
  },
  {
    org: "Biotechnology Startup",
    role: "Research Advisor · Cryoprotectant discovery",
    when: "JAN – MAY 2025",
    bullets: [
      ["Discovery pipeline.", "Built a workflow over a 9,495-molecule PostgreSQL database with RDKit fingerprint similarity (Numba-accelerated; Tanimoto, Dice, cosine) and multi-layer toxicity, physicochemical and permeability scoring."],
      ["Embeddings + vector search.", "Integrated transformer molecular embeddings with vector similarity search to surface novel candidates; automated ingestion from PubChem and ChEMBL."],
    ],
  },
];

export const earlier = [
  {
    org: evalEvidence.name,
    when: "2026",
    role: "Open-source project",
    detail: evalEvidence.description,
    slug: evalEvidence.slug,
  },
  {
    org: csu,
    when: "Sep 2024 – Jun 2025",
    role: "Student Researcher",
    detail: "Led a 10-person protein-expression team (United in STEMM); AI-assisted parameter-search workflows raised its iteration rate and earned CURC Highest Honors.",
    slug: "pop2-protein-expression",
  },
  {
    org: ctl,
    when: "Jun – Aug 2024",
    role: "Service Engineer Intern",
    detail: "P&ID systems for automated brewery control and CCTV-PLC monitoring for compliance and traceability. Re-engaged in 2025 to build Talos & Node Zero.",
    slug: "brewery-control-systems",
  },
] as const;
