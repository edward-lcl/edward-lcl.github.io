import type { ReadingSection } from "./types";

// The public companion and the dated evidence record it describes.
export const auditLinks = {
  site: "https://benchmarkaudit.org/",
  poster: "https://benchmarkaudit.org/poster/",
  posterPdf: "https://benchmarkaudit.org/poster/hard-or-broken-poster.pdf",
  tb3: "https://benchmarkaudit.org/lab/platform/cases/tb3/",
  tb2: "https://benchmarkaudit.org/lab/platform/cases/tb2/",
  research: "https://benchmarkaudit.org/eval-evidence/",
  explorer: "https://benchmarkaudit.org/eval-evidence/explorer/",
  software: "https://benchmarkaudit.org/lab/platform/software/",
  notes: "https://benchmarkaudit.org/eval-evidence/notes/",
} as const;

const benchmark = "Terminal-Bench 3";
const snapshot = "3c5be84efd707da8";
const noPass = 125;
const candidates = 79;
const outcomes = [
  { label: "Certified-unsolved candidates", count: candidates },
  { label: "Uncertified", count: 23 },
  { label: "Broken oracle", count: 14 },
  { label: "Infrastructure-limited", count: 8 },
  { label: "Confirmed bypass", count: 1 },
];

if (outcomes.reduce((sum, outcome) => sum + outcome.count, 0) !== noPass) {
  throw new Error("The camera-ready outcomes must account for every task with no honest pass.");
}

export const auditFigure = {
  kicker: `${benchmark} · Camera-ready snapshot`,
  heading: "From the frozen record to the candidates",
  trials: "28,801 frozen trials",
  stages: [
    { count: 1081, label: "Pull requests" },
    { count: 639, label: "Scored tasks" },
    { count: noPass, label: "Tasks with no honest pass" },
    { count: candidates, label: "Certified-unsolved candidates" },
  ],
  breakdown: `Outcomes for the ${noPass} tasks with no honest pass`,
  outcomes: outcomes.map(({ label, count }) => ({ label, count, percent: (100 * count / noPass).toFixed(1) })),
  caption: `The other ${noPass - candidates} tasks fall into four groups. A broken oracle means the check used to judge a solution was faulty. All percentages are shares of the ${noPass} tasks.`,
} as const;

export const terminalBenchDigest = {
  lede: "When no agent earns an honest pass, how much does that tell us about the agents? A broken check or a failure in the infrastructure can produce the same zero.",
  sections: [
    {
      title: "What a zero establishes",
      body: [
        "Here, a zero means that none of the recorded trials produced an honest pass. The score alone cannot tell us why. Could the reference solution complete the task? Did the infrastructure give the agent a chance to finish? Could an agent earn credit by bypassing the check?",
        `We applied four reward-independent screens to the ${noPass} tasks with no honest pass. We checked the reference solution, infrastructure, strict bypass and solvability certification. The last check asks whether there is enough evidence that the task can be solved as written.`,
        `That leaves ${candidates} certified-unsolved candidates. The agents we evaluated did not solve them under these conditions. Whether the tasks are intrinsically difficult remains an open question.`,
      ],
    },
    {
      title: "Which record the counts describe",
      body: [
        `The live benchmark changes. These counts describe the frozen ${benchmark} record used for the NeurIPS 2026 Verify-Agents camera-ready paper, snapshot ${snapshot}.`,
        "The companion site keeps a later November 2026 reward-key correction as a dated note. The figures here retain the camera-ready counts so the two versions stay distinct.",
      ],
    },
    {
      title: "Go deeper",
      body: ["Eval Evidence continues this work with early case studies. The second case asks whether recalculating a leaderboard score also tells us which trials went into it."],
      inlineLinks: [{ label: "Eval Evidence", url: auditLinks.research }],
      links: [
        { label: `${benchmark} case study · What caused the zero?`, url: auditLinks.tb3 },
        { label: "Terminal-Bench 2 case study · Which trials were counted?", url: auditLinks.tb2 },
        { label: "NeurIPS 2026 Verify-Agents poster", url: auditLinks.poster },
        { label: "Hard or Broken? · Auditing What a Benchmark Zero Means", url: auditLinks.site },
      ],
    },
  ] satisfies ReadingSection[],
};
