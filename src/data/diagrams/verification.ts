export const modes = {
  digital: {
    label: "Software system",
    stages: [
      ["Fan out", "different planners · scouts · critics"],
      ["Synthesize", "constraints · disagreement · acceptance gate"],
      ["Act", "bounded agent in an isolated sandbox"],
      ["Verify", "tests · static analysis · external reviewer"],
      ["Remember", "trace · artifact · correction · next run"],
    ],
    verifier: "A separate gate can reject the builder’s story.",
  },
  physical: {
    label: "Physical discovery",
    stages: [
      ["Fan out", "candidate mechanisms · materials · protocols"],
      ["Synthesize", "experiment plan · controls · stop condition"],
      ["Act", "simulation first · bounded physical trial"],
      ["Verify", "assay · microscope · spectrometer · test rig"],
      ["Remember", "measurement · provenance · revised hypothesis"],
    ],
    verifier: "Measurements can falsify a proposal; controls and calibration still matter.",
  },
} as const;

export const pipeline = {
  kicker: "The abundance / bottleneck split",
  title: "Generate possibilities.",
  emphasis: "Keep verification independent.",
  abundance: "Compute-abundant side",
  warning: "More candidates need not mean more independent ideas.",
  planning: "Planning bottleneck",
  planningQuestion: "Which uncertainty deserves the next action?",
  verification: "Verification bottleneck",
  verificationQuestion: "What independent evidence can say no?",
  feedback: "measured evidence returns to orientation",
  caption: "Different agents can share the same blind spot. Independence requires distinct evidence and the authority to reject a result; a separate process alone is not enough.",
} as const;
