import { evalEvidence } from "../projects";

export const diagrams: Partial<Record<string, { title: string; note: string; steps: [string, string][] }>> = {
  "a-zero-needs-adjudication": {
    title: "A zero is the start of the diagnosis.",
    note: "Possible explanations to investigate, not a classification of a particular run. More than one can apply.",
    steps: [["Task", "Was the request clear and solvable?"], ["Environment", "Did the tools and infrastructure work?"], ["Agent", "What does the trajectory show it could not do?"], ["Verifier", "Did the check measure the intended outcome?"]]
  },
  "where-does-the-model-end": {
    title: "Name the pieces behind the result.",
    note: "A schematic of the assembled system. The contribution of each component needs a controlled comparison.",
    steps: [["Model", "Weights and post-training"], ["Context", "Instructions, memory, retrieved evidence"], ["Execution", "Tools, retries, budget, environment"], ["Evaluation", "Verifier and aggregation"]]
  },
  "red-teaming-as-accountability": {
    title: "Make a failure useful to someone else.",
    note: "A working research process, not a guarantee that a repaired system is safe.",
    steps: [["Find", "A concrete failure under a recorded setup"], ["Explain", "A trajectory and the boundary it crossed"], ["Repair", "A change that addresses the failure"], ["Recheck", "A separate test, including what could still go wrong"]]
  },
  "handoffs-are-memory": {
    title: "What should the next session inherit?",
    note: "A handoff is a starting point with evidence to revisit. It does not replace the underlying record.",
    steps: [["Current state", "What is done, what is unfinished"], ["Decisions", "What we chose and why"], ["Evidence", "Files and observations behind the account"], ["Next check", "What remains uncertain and how to investigate it"]]
  },
  "epistemic-grounding-is-the-missing-layer": {
    title: "Keep the claim attached to its support.",
    note: "A proposed record structure. Whether it improves decisions is an empirical question.",
    steps: [["Claim", "What is being asserted?"], ["Support", "Which observation or source supports it?"], ["Uncertainty", "What is inferred, missing, or disputed?"], ["Action", "What decision depends on accepting it?"]]
  },
  "the-ontology-is-the-interface": {
    title: "An action passes through a vocabulary.",
    note: "Illustrative architecture. A schema alone does not enforce permissions or make its representation correct.",
    steps: [["Records", "Source data and its provenance"], ["Objects", "Named entities, properties, relationships"], ["Permissions", "Which actor may invoke which action"], ["Consequences", "A change that can be inspected and challenged"]]
  },
  "the-shape-of-whats-absent": {
    title: "Observation is not yet an explanation.",
    note: "The comparison can establish a difference under recorded conditions, without identifying its internal cause.",
    steps: [["Baseline", "A recorded prompt, system, and setup"], ["Comparison", "Repeat or change one condition"], ["Observation", "Describe what changed in the output"], ["Interpretation", "Separate possible causes from what was measured"]]
  },
  "one-untrusted-agent-is-enough": {
    title: "Check what crosses the boundary.",
    note: "A threat-model schematic. Different studies test different routes; this does not establish one universal attack.",
    steps: [["Source", "A message, document, or tool result"], ["Transfer", "Content moves into another agent’s context"], ["Authority", "Is content being treated as an instruction?"], ["Action", "What can the receiving agent now change?"]]
  }
};

export const layers = [
  {
    id: "input",
    label: "Input",
    short: "What is encoded",
    text: "Tokenization, retrieved context, and instruction order shape what enters the system. Missing relationships can keep evidence out before reasoning starts.",
    source: "Recall Debt",
    url: "/research/recall-debt/"
  },
  {
    id: "representation",
    label: "Representation",
    short: "What the model can express",
    text: "Internal representations are part of the causal route. A stable signal or a successful intervention does not by itself identify the construct we named.",
    source: "Control and representation",
    url: "/questions/control-has-grammar/"
  },
  {
    id: "harness",
    label: "Harness",
    short: "What context survives",
    text: "Memory, prompts, classifiers, tools, and delegation route capability. Decomposition can remove the very context a monitor needs.",
    source: "Factor(U,T)",
    url: "/research/factor-ut/"
  },
  {
    id: "action",
    label: "Action",
    short: "What changes the world",
    text: "Code, experiments, and control signals give outputs consequences. The action changes what the next observer will encounter.",
    source: "From proposal to bench",
    url: "/work/pop2-protein-expression/"
  },
  {
    id: "evaluation",
    label: "Evaluation",
    short: "What counts as evidence",
    text: "A reward needs a trace and adjudication. The verifier must be able to reject the optimizer’s claimed success, and its own validity remains a question.",
    source: evalEvidence.name,
    url: evalEvidence.url
  },
  {
    id: "institution",
    label: "Institution",
    short: "Who can contest success",
    text: "Institutions allocate resources and authority. My open question: can independent evaluators preserve correction when incentives favor the same answer?",
    source: "Distributed corrigibility · hypothesis",
    url: "/questions/inside-the-loop/#section-7"
  },
  {
    id: "time",
    label: "Time",
    short: "What the next loop inherits",
    text: "People and systems adapt to one another. Decisions become context, infrastructure, and future data; memory needs lineage if later correction is to remain possible.",
    source: "Handoffs are memory",
    url: "/questions/handoffs-are-memory/"
  }
] as const;

export const loop = {
  kicker: "The same object · seven altitudes",
  title: "One output,",
  emphasis: "seven layers of cause.",
  intro: "Trace an output into action, evidence, and the conditions of its next use. Each layer links to work or a question; the institutional extension remains a hypothesis.",
} as const;

export const forces = [
  { word: "MUST NOT", force: "prohibition", width: "100%" },
  { word: "MUST", force: "requirement", width: "100%" },
  { word: "SHOULD", force: "default", width: "67%" },
  { word: "MAY", force: "permission", width: "34%" },
] as const;

export const surfaces = ["Protocol spec", "System prompt", "Judge rubric", "Agent policy"] as const;

export const grammar = {
  kicker: "A recurring control grammar",
  title: "Words become",
  emphasis: "control surfaces.",
  intro: "RFC 2119 gives specifications a small vocabulary for obligation. The same grammar reappears wherever systems turn prose into behavior.",
  caveat: "Inference boundary",
  warning: "Structural clue ≠ proof of authenticity.",
  detail: "Force words are useful experimental variables. They are not a jailbreak, a leak detector, or evidence that a prompt came from a particular lab.",
  caption: "A public method can expose the measurement and the ablation without publishing an attack playbook.",
} as const;

export const phases = [
  {
    id: "observe",
    index: "01",
    label: "Observe",
    input: "traces · failures · outside signal",
    detail: "Instrument first. A run should leave evidence about the environment, the model, the harness, and the change it produced.",
  },
  {
    id: "orient",
    index: "02",
    label: "Orient",
    input: "provenance · constraints · prior runs",
    detail: "Build the system model. Connect what happened to the conditions, histories, permissions, and incentives that made it possible.",
  },
  {
    id: "plan",
    index: "03",
    label: "Plan",
    input: "operation · falsifier · gate",
    detail: "Turn orientation into an evidence contract: hypothesis, provenance, acceptance, falsifier, kill condition, budget, rollback, and the next thread.",
  },
  {
    id: "act",
    index: "04",
    label: "Act",
    input: "bounded agent · deterministic code",
    detail: "Change the system inside a sandbox. The agent handles judgment; code owns known operations, boundaries, and acceptance.",
  },
  {
    id: "verify",
    index: "05",
    label: "Verify",
    input: "independent test · reality · reject",
    detail: "Let a verifier reject the builder’s claim. Keep its evidence and authority separate; tests and instruments still need validation, calibration, and scope.",
  },
  {
    id: "remember",
    index: "06",
    label: "Remember",
    input: "lineage · correction · next event",
    detail: "Preserve what was observed, asserted, derived, unavailable, and corrected so the next loop begins from evidence rather than reconstructed lore.",
  },
] as const;

export const operating = {
  kicker: "How I work · OODA extended into an evidence system",
  title: "Find the constraint.",
  emphasis: "Keep the trace.",
  intro: "Boyd’s sketch is the ancestry. I add a plan contract, bounded action, and a verifier that can reject the work. The trace returns as memory: correction must survive the next pass.",
  description: "Outside information and unfolding circumstances become observations. Orientation combines context, prior experience, new information, constraints, and analysis. A decision is treated as a hypothesis and action as a test. Feed-forward, implicit guidance, and three feedback routes return evidence to observation.",
  note: "The important part is not the four nouns. Orientation changes observation; decisions are hypotheses; actions are tests; every layer can feed evidence back before a full cycle completes.",
  feedback: "feedback becomes the next observation",
  caption: "The full OODA sketch explains the feedback topology. The six-stage rail explains how I operationalize it.",
} as const;

export const rails = [
  { label: "Plan contract", title: "Precommit the evidence.", detail: "Operation · hypothesis · falsifier · kill · rollback" },
  { label: "Harness", title: "Assemble the capability.", detail: "Context · model · prompt · tools · memory" },
  { label: "Workflow", title: "Put the graph in code.", detail: "Phases · typed handoffs · retries · gates · trace" },
  { label: "Sandbox", title: "Bound the consequence.", detail: "Filesystem · network · secrets · time · writes" },
  { label: "Verifier", title: "Let the gate say no.", detail: "Tests · reviewers · instruments · receipts · reality" },
] as const;

type MapLabel = { x: number; y: number; text: string; style?: "sub" | "feedback-label" };
type Region = "headings" | "inputs" | "observe" | "orient" | "decide" | "act" | "labels";
export const mapLabels: Record<Region, readonly MapLabel[]> = {
  headings: [
    { x: 200, y: 56, text: "OBSERVE" },
    { x: 605, y: 56, text: "ORIENT" },
    { x: 975, y: 56, text: "DECIDE" },
    { x: 1245, y: 56, text: "ACT" },
  ],
  inputs: [
    { x: 104, y: 209, text: "OUTSIDE" },
    { x: 104, y: 226, text: "INFORMATION" },
    { x: 104, y: 289, text: "UNFOLDING" },
    { x: 104, y: 306, text: "CIRCUMSTANCES" },
    { x: 105, y: 492, text: "INTERACTION WITH" },
    { x: 105, y: 509, text: "THE ENVIRONMENT" },
  ],
  observe: [
    { x: 200, y: 308, text: "observations" },
    { x: 200, y: 333, text: "trace · signal · anomaly", style: "sub" },
  ],
  orient: [
    { x: 605, y: 203, text: "cultural" },
    { x: 605, y: 223, text: "context" },
    { x: 500, y: 313, text: "prior" },
    { x: 500, y: 333, text: "experience" },
    { x: 710, y: 313, text: "analysis &" },
    { x: 710, y: 333, text: "synthesis" },
    { x: 535, y: 423, text: "new" },
    { x: 535, y: 443, text: "information" },
    { x: 675, y: 413, text: "constraints" },
    { x: 675, y: 433, text: "&" },
    { x: 675, y: 453, text: "assumptions" },
  ],
  decide: [
    { x: 975, y: 308, text: "decision" },
    { x: 975, y: 333, text: "hypothesis + gate", style: "sub" },
  ],
  act: [
    { x: 1245, y: 308, text: "action" },
    { x: 1245, y: 333, text: "bounded test", style: "sub" },
  ],
  labels: [
    { x: 338, y: 298, text: "FEED FORWARD" },
    { x: 856, y: 298, text: "FEED FORWARD" },
    { x: 1114, y: 298, text: "FEED FORWARD" },
    { x: 418, y: 103, text: "IMPLICIT GUIDANCE & CONTROL" },
    { x: 974, y: 103, text: "IMPLICIT GUIDANCE & CONTROL" },
    { x: 660, y: 522, text: "ORIENTATION CHANGES WHAT CAN BE OBSERVED", style: "feedback-label" },
    { x: 700, y: 562, text: "THE DECISION UPDATES THE HYPOTHESIS", style: "feedback-label" },
    { x: 760, y: 612, text: "ACTION PRODUCES NEW EVIDENCE", style: "feedback-label" },
  ],
};
