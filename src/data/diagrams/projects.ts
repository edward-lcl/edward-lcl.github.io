interface ProcessStep {
  label: string;
  title: string;
  detail: string | readonly string[];
  focus?: boolean;
}

interface ProcessDiagram {
  overline: string;
  title: string;
  emphasis?: string;
  layout: "eval-envelope" | "circuit-route" | "project-process";
  description?: string;
  hypotheses?: readonly string[];
  steps: readonly ProcessStep[];
  caption: string;
}

export const systemDiagrams: Partial<Record<string, ProcessDiagram>> = {
  "eval-evidence": {
    overline: "System boundary",
    title: "A score becomes",
    emphasis: "an evidence envelope.",
    layout: "eval-envelope",
    description: "An evaluation run is sealed with instrument, verifier, artifact and provenance fields, then reviewed as matched, different, unavailable or failed integrity",
    steps: [
      { label: "01 · Run", title: "Reported score", detail: "A result exists, but its meaning is still underspecified." },
      { label: "02 · Seal", title: "Evidence envelope", detail: ["model + provider state", "harness + budget", "task + environment", "verifier + artifacts", "field provenance"], focus: true },
      { label: "03 · Review", title: "Condition-aware finding", detail: "Matched · different · unavailable · integrity failure" },
    ],
    caption: "The envelope preserves what a score can be compared against. It does not certify that the score is ground truth.",
  },
  "circuit-compass": {
    overline: "Decision-support loop",
    title: "Do not collapse the paradox.",
    emphasis: "Make it testable.",
    layout: "circuit-route",
    description: "A biological contradiction branches into competing hypotheses, is scored against public data, attacked by an explicit critique, and routed to the next physical experiment",
    hypotheses: ["Compensation", "Desensitization", "Activity elevation", "Network failure"],
    steps: [
      { label: "Observation", title: "Behavior ≠ molecular readout", detail: "Keep the contradiction alive." },
      { label: "Public evidence", title: "Dataset + literature", detail: "Score directions; preserve cohort and modality limits." },
      { label: "Adversarial pass", title: "Critique the story", detail: "Confounds · replication · statistics · alternative mechanisms", focus: true },
      { label: "Reality-facing output", title: "Next experiment", detail: "The handoff narrows what the wet lab should discriminate." },
    ],
    caption: "The system accelerates hypothesis generation. Authority remains with the experiment that can disagree.",
  },
  "brewery-control-systems": {
    overline: "How the work connects",
    title: "From physical equipment to a readable system.",
    layout: "project-process",
    steps: [
      { label: "01 · Equipment", title: "Pipes, valves, sensors", detail: "The physical components and the relationships the drawing needs to represent." },
      { label: "02 · My work", title: "Draw the connections", detail: "Piping and instrumentation diagrams in AutoCAD; support for CCTV–PLC monitoring." },
      { label: "03 · Use", title: "A shared reference", detail: "A representation engineers and operators can inspect alongside the installation." },
    ],
    caption: "A schematic of my role, not a reproduction of private operating drawings.",
  },
  "pop2-protein-expression": {
    overline: "How the work connects",
    title: "From a suggestion to something we can test.",
    layout: "project-process",
    steps: [
      { label: "01 · Explore", title: "Literature and suggestions", detail: "The team reviews possible parameters, with AI helping organize ideas." },
      { label: "02 · My work", title: "Coordinate the experiment", detail: "A shared workflow connects choices, protocols, and the ten-person team." },
      { label: "03 · Check", title: "Return to the bench", detail: "Measured expression informs the next decision. Suggestions remain separate from results." },
    ],
    caption: "A schematic of the research workflow, not a claim about expression yield.",
  },
};
