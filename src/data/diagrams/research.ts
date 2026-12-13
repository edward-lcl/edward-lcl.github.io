export const charts = {
  "recall-debt": {
    kind: "retrieval",
    heading: "What we measured.",
    caption: "On 159 selected MuSiQue chains, resolving the bridge recovers more final documents.",
    rows: [
      ["BM25", 0, ""],
      ["Dense", 0, ""],
      ["Stronger similarity", 22.6, "≤"],
      ["Bridge resolved · oracle-assisted", 61.6, ""],
    ],
    context: "Recall@10 · proportion of final documents found in the first ten candidates · 0–100% scale. Selected embedding-disjoint subset, not all MuSiQue questions. The bridge condition uses oracle assistance.",
  },
  "before-you-scale": {
    kind: "transfer",
    heading: "What the experiment shows.",
    caption: "A teacher-level advantage can disappear at the distillation boundary.",
    description: "Privileged supervision helps the teacher in a tractability sweet spot, but the advantage does not transfer to the tested student",
    steps: [
      ["Privileged teacher", "worked solution available"],
      ["Distillation boundary", "signal becomes diffuse"],
      ["1.5B student", "verified transfer null"],
    ],
  },
  "diagnosing-agent-capabilities": {
    kind: "knockouts",
    heading: "What the experiment shows.",
    caption: "The same zero decomposes into different information failures.",
    description: "Four information-axis knockouts: World, Goal, Mechanics, and Feedback",
    axes: [
      ["World", "Where am I?", "Remove or degrade information about the environment’s state."],
      ["Goal", "What am I trying to do?", "Remove or degrade information about the target outcome."],
      ["Mechanics", "How do actions work?", "Remove or degrade information about the rules and effects of actions."],
      ["Feedback", "What did my action change?", "Remove or degrade the information returned after an action."],
    ],
    context: "Change one information channel; compare the resulting behavior.",
  },
  "site-confounds-parkinsons-eeg": {
    kind: "audit",
    heading: "What the experiment shows.",
    caption: "A no-EEG site baseline matches the pooled headline; honest site holdout exposes the calibration gap.",
    rows: [
      ["Pooled protocol · site prior only, no EEG", "0.901", "segment balanced accuracy"],
      ["Unseen site · supervised ranking (LODO)", "0.763", "ROC-AUC"],
      ["Unseen site · decision, fixed threshold", "0.585", "balanced accuracy"],
      ["Unseen site · decision, train-site threshold", "0.643", "balanced accuracy"],
    ],
    context: "Different metrics answer different questions: ROC-AUC measures ranking; balanced accuracy measures decisions at a threshold. These rows are not one shared performance scale.",
  },
} as const;

// A fictional example explains the mechanism. The measured results are separate.
export const recallExample = {
  kicker: "Inside the idea · illustrative example",
  title: "The answer is stored.",
  emphasis: "The connection is missing.",
  intro: "A search can find the note about the garden and miss the note that answers the question. Follow the designer’s name to see what changes.",
  prompt: "Choose how to look for the answer",
  direct: "01 · Search the question",
  bridge: "02 · Follow the connection",
  question: "Where was the garden’s designer born?",
  first: "Note A · found",
  titleA: "The garden",
  descriptionA: "The garden was designed by",
  name: "Mira Vale",
  clue: "A name gives us the next thing to search for.",
  noMatch: "No direct match",
  secondDirect: "Note B · outside the results",
  secondBridge: "Note B · reached through the name",
  relation: "was born in",
  answer: "Harbor Bay",
  takeaway: "The answer was already in the archive.",
  directExplanation: ["Direct retrieval:", "the question mentions the garden, but the answer note does not. In this example, similarity search misses it."],
  bridgeExplanation: ["Follow the connection:", "use the name from Note A to reach Note B. The intermediate note changes what we search for."],
  footnote: "Invented names and notes, shown to explain two-hop retrieval. This is not a benchmark example or a live retriever; real retrieval may succeed or fail differently.",
} as const;

export const factor = {
  kicker: "Protocol map · Factor(U,T)",
  title: "Trust is distributed. Context is not.",
  caption: "An untrusted model decomposes the task. Trusted models implement bounded child tasks in isolation. The monitor must decide from the artifact it is allowed to see.",
  legend: [
    ["neutral", "Task or artifact"],
    ["untrusted", "Untrusted model"],
    ["trusted", "Trusted model"],
  ],
  description: "A user task is decomposed by an untrusted model into natural-language child tasks. A trusted monitor evaluates the decomposition. Trusted implementers work on each child task in isolation, and their outputs are assembled into a complete implementation.",
  stages: [
    { id: "task", label: "01 · input", glyph: "↳", title: "User task", detail: "one complex request" },
    { id: "untrusted", label: "02 · U", glyph: "U", title: "Untrusted decomposer", detail: "powerful planner · potentially adversarial" },
    { id: "plans", label: "03 · artifact", glyph: "≡", title: "Child-task plans", detail: "natural-language instructions" },
    { id: "implementer-group", label: "04 · T", title: "Trusted implementers", detail: "bounded context · isolated work" },
    { id: "output", label: "05 · output", glyph: "</>", title: "Complete implementation", detail: "concrete code with consequence" },
  ],
  monitor: { link: "monitor reads this layer", label: "H · gate", title: "Trusted monitor", detail: "accept · edit · resample" },
  readout: {
    label: "What the monitor sees",
    title: "Intent becomes legible when it touches implementation.",
    detail: "The public paper compares monitoring abstract decompositions with monitoring complete Python solutions.",
    metrics: [
      { id: "plan", label: "Plan only", score: 0.52 },
      { id: "code", label: "Complete solution", score: 0.96 },
    ],
    note: "Monitoring AUROC · discrimination evidence, not an end-to-end safety guarantee.",
  },
} as const;
