import { auditLinks } from "./benchmark-audit.ts";
import type { ReadingSection } from "./types";

export interface Project {
  public: boolean;
  slug: string;
  url: string;
  name: string;
  kind: string;
  description: string;
  lede: string;
  sourceUrl: string | null;
  sourceLabel?: string;
  secondaryLinks?: readonly { label: string; url: string }[];
  status?: string;
  contribution?: string;
  evidenceClass?: string;
  provenance?: string;
  lastVerified?: string;
  artifactState?: string;
  evidenceNote?: string;
  readTime?: string;
  sections: readonly ReadingSection[];
}

export const walkthroughUrl = "/work/eval-evidence-walkthrough/";
export const walkthroughLabel = "Try the synthetic walkthrough: change a file, then check the saved evidence →";
export const evalRepository = "https://github.com/edward-lcl/eval-evidence";
export const pop2Repository = "https://github.com/edward-lcl/UiS-POP2-v2";

const projects: readonly Omit<Project, "url">[] = [
  {
    "public": true,
    "slug": "eval-evidence",
    "name": "Eval Evidence",
    "kind": "evaluation infrastructure",
    "description": "Ongoing exploratory research that traces evaluation scores back to the trials and files behind them, continuing the Terminal-Bench audit through early case studies.",
    "sourceUrl": auditLinks.research,
    "sourceLabel": "Eval Evidence research",
    "secondaryLinks": [
      { label: "Claim explorer", url: auditLinks.explorer },
      { label: "Software and reproducibility", url: auditLinks.software },
      { label: "Research notes · 21 Oct 2026", url: auditLinks.notes },
      { label: "TB2 leaderboard reconstruction", url: auditLinks.tb2 }
    ],
    "status": "Ongoing research · Early exploratory case studies",
    "contribution": "Designed and implemented the evidence model, schemas, CLI, adapters, integrity checks, trust boundary, documentation, and review workflow.",
    "evidenceClass": "E3 · deterministic demo and test-backed implementation",
    "provenance": "Evidence snapshot 2026-10-21",
    "artifactState": "Source candidate 0.2.0rc1 · Latest tagged release v0.1.0",
    "evidenceNote": "The tool checks identity and provenance. Whether a score is correct still requires a separate review.",
    "lede": "How far can you trace a score back to the trials that produced it? Eval Evidence builds on the Terminal-Bench paper through a series of early exploratory case studies.",
    "sections": [
      {
        "title": "Two worked examples",
        "body": [
          "What caused the zero? The first case follows the Terminal-Bench paper from the tasks with no honest pass to the evidence for each outcome.",
          "Which trials were counted? All 142 scores on the TB2 leaderboard can be recalculated. Yet in 72 rows, the trial count differs from the nominal 445. The selection policy could not be recovered."
        ],
        "inlineLinks": [
          { "label": "What caused the zero?", "url": auditLinks.tb3 },
          { "label": "Terminal-Bench paper", "url": "/research/terminal-bench/" },
          { "label": "Which trials were counted?", "url": auditLinks.tb2 }
        ]
      },
      {
        "title": "Trace a claim",
        "body": [
          "The claim explorer follows one claim through five evidence links. Each link has its own status. “Verified” and “Contradicted” describe what the evidence shows. “Not found” and “Not examined” distinguish a missing result from a check that has yet to be made."
        ],
        "inlineLinks": [{ "label": "claim explorer", "url": auditLinks.explorer }]
      },
      {
        "title": "What I want to know after a run",
        "body": [
          "In my evaluation work, I care about what happens after a score appears. Someone else should be able to ask which model ran, which tools and budget it had, how success was checked, and which files support the number. Those questions become harder when the answer is scattered across logs and summaries.",
          "I built Eval Evidence to preserve that account in a form software can check. It is a narrower task than deciding whether an evaluation is scientifically sound, but it gives that later review something concrete to work from."
        ]
      },
      {
        "title": "What goes in and what comes out",
        "body": [
          "The tool inspects a run folder and bundles the evidence with file digests. It records the model, harness, budget, task, environment, verifier, and available artifacts. It validates the bundle and can compare referenced files with their recorded hashes.",
          "The public repository contains the schemas, CLI, tests, and trust model. The tool works after the run; it does not need to call the model again."
        ],
        "inlineLinks": [
          {
            "label": "public repository",
            "url": evalRepository
          }
        ]
      },
      {
        "title": "Try a small example",
        "body": [
          "The synthetic walkthrough starts with a score file and saves a bundle. It then changes the score file while leaving the bundle untouched. Checking only the bundle still passes; checking the referenced files detects the change.",
          "That example demonstrates an integrity check. It does not establish that the original score measured the intended capability."
        ],
        "inlineLinks": [
          {
            "label": "synthetic walkthrough",
            "url": walkthroughUrl
          }
        ]
      },
      {
        "title": "What I built",
        "body": [
          "I designed and implemented the evidence model, schemas, command-line tool, adapters, integrity checks, documentation, and review workflow. A central design choice is to keep an operator’s assertion separate from a direct observation.",
          "Missing historical evidence stays marked as unavailable. A tidy bundle should not quietly fill a gap with something plausible."
        ]
      },
      {
        "title": "What the bundle cannot establish",
        "body": [
          "A hash can identify bytes; it cannot make their contents true. An unsigned bundle does not establish who produced it, and a bundle made after a run cannot prove what happened before it was created.",
          "For another team using this, I would want the bundle to make a review easier: find the relevant files, identify missing evidence, and check whether something changed. Verifier correctness and the interpretation of the score still require their own investigation. Preserving the record is a starting point for independent verification."
        ]
      }
    ],
    "readTime": "3 min read"
  },
  {
    "slug": "node-zero",
    "name": "Node Zero",
    "kind": "substrate",
    "description": "Operational intelligence infrastructure for context, orchestration, and durable machine-readable state.",
    "sourceUrl": "https://github.com/edward-lcl/node-zero",
    "lede": "A research system should not wake up amnesiac every morning. Node Zero is the substrate I use to preserve operational context, provenance, delegation, and the state needed for long-running work.",
    "sections": [
      {
        "title": "Why it exists",
        "body": [
          "Research spills across repositories, agents, conversations, machines, and timescales. Without a durable state layer, every tool reconstructs the project from a partial view and important decisions decay into prose."
        ]
      },
      {
        "title": "The design instinct",
        "body": [
          "Treat context as infrastructure rather than prompt decoration. Identity, provenance, artifacts, tasks, and handoffs should be machine-readable enough to survive a model change and human-readable enough to audit."
        ]
      },
      {
        "title": "What it taught me",
        "body": [
          "Memory is not storage. It is the controlled reappearance of the right state, with enough lineage to know why it deserves to shape the next action."
        ]
      }
    ],
    "public": false
  },
  {
    "slug": "algoverse-foundry",
    "name": "Algoverse Foundry",
    "kind": "research OS",
    "description": "An ontology-first operating system for turning research activity into a living, queryable ecosystem.",
    "sourceUrl": "https://github.com/edward-lcl/algoverse-foundry",
    "lede": "Foundry treats a research program as a graph of people, claims, artifacts, experiments, decisions, and open questions—not a folder of documents.",
    "sections": [
      {
        "title": "The missing layer",
        "body": [
          "Teams often have plenty of files and very little shared state. The work becomes hard to query because its relationships live in individual memory or meeting history."
        ]
      },
      {
        "title": "Ontology first",
        "body": [
          "A small set of explicit entities and relationships makes the program inspectable across interfaces. The ontology is not there to bureaucratize discovery; it lets tools compose without each inventing a different meaning for the same object."
        ]
      },
      {
        "title": "The larger direction",
        "body": [
          "The aim is a living research environment in which claims remain attached to evidence, work can be handed between humans and agents, and the operating system gets more useful as the group learns."
        ]
      }
    ],
    "public": false
  },
  {
    "slug": "temporal-self-consistency",
    "name": "Temporal Self-Consistency",
    "kind": "alignment",
    "description": "Research on whether consistency across time can become a useful training signal instead of a post-hoc score.",
    "sourceUrl": "https://github.com/edward-lcl/temporal-self-consistency",
    "lede": "If a system changes its answer across time, that change may reveal more than a single final score. This project asks whether temporal consistency can become a training signal without rewarding rigidity.",
    "sections": [
      {
        "title": "The intuition",
        "body": [
          "A model that revisits the same underlying claim under changed wording or delayed context exposes a trajectory. Agreement, revision, and contradiction each carry different information."
        ]
      },
      {
        "title": "The hard part",
        "body": [
          "Consistency is not the same as correctness. A confidently wrong system can be perfectly stable, while a capable system may revise itself when evidence changes. The useful signal must distinguish principled updating from arbitrary drift."
        ]
      },
      {
        "title": "Status",
        "body": [
          "This is active research. The optimization behavior is understood more clearly than the behavioral outcome, which remains sensitive to experimental choices. The open work is to find a signal that rewards coherent updating rather than surface repetition."
        ]
      }
    ],
    "public": false
  },
  {
    "public": true,
    "slug": "circuit-compass",
    "name": "Circuit Compass",
    "kind": "biomedical",
    "description": "I built an analysis and handoff workflow to help a collaborator compare biological explanations against public single-cell evidence.",
    "sourceUrl": null,
    "status": "System note · hypothesis-generating system",
    "contribution": "Designed and built the end-to-end analysis and handoff pipeline: data ingestion, hypothesis panels, pseudobulk analysis, literature/reagent layers, figures, and scientific self-critique.",
    "evidenceClass": "E2 · artifact-backed; biological interpretation provisional",
    "provenance": "This note describes the pipeline and its critique; the implementation is not currently public. Biological interpretations require independent and physical validation.",
    "lastVerified": "13 Aug 2026",
    "artifactState": "Implementation not currently public · access checked 10 Sep 2026",
    "evidenceNote": "The former public repository is no longer accessible. This note preserves the scope and limitations, not a reproducibility claim. The scientific interpretation is provisional: current analyses contain cohort, sex/strain, modality, and replication limits.",
    "lede": "Circuit Compass organizes competing explanations for a biological result and the evidence that could distinguish them. I built the analysis and handoff pipeline; the proposed mechanisms still need experimental validation.",
    "sections": [
      {
        "title": "Start with competing explanations",
        "body": [
          "The project began with a collaborator’s experiment where behavior and molecular readouts appeared to disagree. The pipeline organizes possible explanations rather than selecting one plausible story immediately.",
          "My part was computational. I wanted the handoff to make the alternatives inspectable: what supports each explanation, what else could produce the same observation, and which measurement would distinguish them. Choosing a plausible mechanism too early would make the software look more decisive than the evidence allowed."
        ]
      },
      {
        "title": "What I built",
        "body": [
          "I built the data-ingestion, analysis, literature, figure, and handoff workflow. It uses public single-nucleus datasets and aggregates measurements at the mouse level when biological replication permits that analysis.",
          "The output brings hypotheses, supporting evidence, limitations, and proposed follow-up measurements into one reviewable document. Synthetic installation checks are kept separate from real-data outputs."
        ]
      },
      {
        "title": "Where interpretation remains uncertain",
        "body": [
          "The existing critique identifies cohort and sex/strain confounding, limits of replication and cell annotation, and the distance between RNA measurements and protein or circuit behavior. Several mechanisms may fit the same signature.",
          "Those limitations determine what needs checking next. The pipeline does not establish a biological mechanism or substitute for the collaborator’s experiment."
        ]
      },
      {
        "title": "What is available here",
        "body": [
          "The implementation is not currently public. This page explains the workflow and its limits; it is not a reproducible release of the analysis.",
          "This is a practical reason I care about independent verification. A computational workflow can organize more explanations than a team could easily work through by hand, but the usefulness depends on what happens at the handoff. I want a collaborator to be able to challenge the explanation and choose a measurement that could prove it wrong."
        ],
        "inlineLinks": [
          {
            "label": "independent verification",
            "url": "/questions/verification-must-touch-reality/"
          }
        ]
      }
    ],
    "readTime": "2 min read"
  },
  {
    "slug": "ontology",
    "name": "Ontology",
    "kind": "public primitive",
    "description": "A small set of durable primitives for identity, provenance, context, delegation, and reasoning across implementations.",
    "sourceUrl": "https://gitlawb.com/node/repos/z6MkshbnDRCjdmEhwhLa6HL19Urs8JNM59t6t9yZWLxweYLh/ontology",
    "lede": "Tools become composable when they agree on a few durable objects. Ontology is an attempt to make identity, evidence, context, and delegation portable across systems.",
    "sections": [
      {
        "title": "Why primitives",
        "body": [
          "A large schema hardens today’s assumptions. A tiny vocabulary can preserve the relationships that must survive even as interfaces, models, and storage systems change."
        ]
      },
      {
        "title": "What it carries",
        "body": [
          "The primitives describe who or what acted, which context shaped the action, what artifact or claim resulted, how authority was delegated, and where the evidence came from."
        ]
      },
      {
        "title": "Open by design",
        "body": [
          "The value of an ontology increases when other systems can implement and challenge it. This is a public primitive rather than a proprietary product surface."
        ]
      }
    ],
    "public": false
  },
  {
    "public": true,
    "slug": "brewery-control-systems",
    "name": "Brewery Control Systems",
    "kind": "industrial systems",
    "description": "P&ID and AutoCAD work for automated brewery control, instrumentation, and compliance monitoring in Trinidad.",
    "sourceUrl": null,
    "status": "Completed · 2024",
    "contribution": "Designed P&ID drawings in AutoCAD and supported CCTV–PLC monitoring for an automated brewery environment.",
    "evidenceClass": "E2 · experience and artifact-backed",
    "provenance": "Personal work record; client-sensitive operating artifacts are not public.",
    "lastVerified": "13 Aug 2026",
    "artifactState": "Private industrial artifacts · public case note only",
    "lede": "During a service-engineering internship in Trinidad, I drew piping and instrumentation diagrams for brewery automation. The work connected physical equipment, monitoring, and the people operating the process.",
    "sections": [
      {
        "title": "My part in the work",
        "body": [
          "I designed P&ID drawings in AutoCAD and supported CCTV–PLC monitoring for an automated brewery environment. A P&ID is a piping and instrumentation diagram; a PLC is a programmable logic controller.",
          "The drawings brought pipes, valves, sensors, and control relationships into a representation operators and engineers could work from."
        ]
      },
      {
        "title": "What carried into my AI work",
        "body": [
          "Looking back at that work, I see a connection to the questions I now ask about AI: where does a signal come from, what transforms it, and which action depends on it? In the brewery work, the diagram made relationships between physical equipment and control components explicit. It gave people something to inspect together.",
          "With agents, I want a similarly inspectable account of observations, decisions, and actions. The systems are different, but the need to trace a problem across components is familiar. A clear diagram helps with that; the equipment and software still have to be checked in operation."
        ]
      },
      {
        "title": "Artifact availability",
        "body": [
          "The operating drawings and client-sensitive materials are private. This is a case note about my role and what I learned, not a public design package or an independent certification of the installation."
        ]
      }
    ],
    "readTime": "2 min read"
  },
  {
    "public": true,
    "slug": "pop2-protein-expression",
    "name": "POP2 Protein Expression",
    "kind": "wet-lab system",
    "description": "A ten-person undergraduate research workflow combining wet-lab iteration, AI-assisted parameter search, and a shared evidence interface.",
    "sourceUrl": pop2Repository,
    "status": "Completed · CURC Highest Honors · 2025",
    "contribution": "Led a ten-person undergraduate team and built the shared experimental, literature, and AI-assisted decision workflow.",
    "evidenceClass": "E2 · public companion and award record",
    "provenance": "Public companion repository plus project and CURC records; the bench measurements remain the scientific authority.",
    "lastVerified": "13 Aug 2026",
    "artifactState": "Public project companion · completed wet-lab work",
    "lede": "I led a ten-person undergraduate team working on human POP2 protein expression in E. coli and yeast. My role included organizing the experiments, literature, and shared decision workflow.",
    "sections": [
      {
        "title": "The work and my role",
        "body": [
          "Leading a ten-person team meant my work included how we moved between literature, parameter choices, protocols, and results. I built the shared workflow so those pieces could be considered together. The research still depended on the team carrying out and interpreting the experiments.",
          "The project received CURC Highest Honors in 2025. The public project companion preserves project context and the interactive research interface; it should not be treated as a complete raw-data release."
        ],
        "inlineLinks": [
          {
            "label": "public project companion",
            "url": pop2Repository
          }
        ]
      },
      {
        "title": "Where AI helped",
        "body": [
          "We used AI to explore possible parameters and organize literature for discussion. Its suggestions were inputs to the team’s decisions, not experimental results.",
          "The bench measurements remained the evidence about expression. A recommendation still had to be tested through the protocol, controls, and interpretation of the measured output."
        ]
      },
      {
        "title": "What I took from it",
        "body": [
          "The project made the handoff between suggestion and experiment important to me. I wanted the next decision to retain the evidence and reasoning behind the last one.",
          "That concern carries into my later memory and evaluation work. A useful research tool should help the next person understand why a choice was made and whether it has been tested. For a team using AI in experimental work, I think that continuity deserves as much attention as how many new suggestions the model can generate."
        ],
        "inlineLinks": [
          {
            "label": "memory",
            "url": "/research/recall-debt/"
          },
          {
            "label": "evaluation",
            "url": "/work/eval-evidence/"
          }
        ]
      }
    ],
    "sourceLabel": "Project companion",
    "readTime": "2 min read"
  }
];

export const selectedSystems = projects.map((project) => ({ ...project, url: `/work/${project.slug}/` }));
export const visibleSystems = selectedSystems.filter((project) => project.public);
const evidence = visibleSystems.find((project) => project.slug === "eval-evidence");
if (!evidence) throw new Error("The CV and walkthrough require the public Eval Evidence project.");
export const evalEvidence = evidence;
