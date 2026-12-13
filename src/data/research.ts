import { terminalBenchDigest } from "./benchmark-audit";
import type { ReadingSection } from "./types";
import { publications, resourceUrl } from "./publications";
import { hiddenCotPreprint } from "./artifacts";

interface Digest {
  lede: string;
  sections: readonly ReadingSection[];
  altitudes?: readonly (readonly [string, string])[];
  extraLinks?: readonly { label: string; url: string }[];
  readTime?: string;
  evidenceNote?: string;
}

export const connection = {
  before: "I connect these research questions in ",
  label: "Inside the loop",
  url: "/questions/inside-the-loop/#section-4",
  after: ", where I write about the wider direction of my work.",
};

const digests: Record<string, Digest> = {
  "terminal-bench": terminalBenchDigest,
  "factor-ut": {
    extraLinks: [{ label: "中文解读", url: "/zh/research/factor-ut/" }],
    lede: "I came to this work through prompt injection and system-prompt leakage. Factor(U,T) moved my attention to a different question: does the component checking a model’s work receive enough context to recognize a problem?",
    readTime: "4 min read",
    altitudes: [
      [
        "Question",
        "Can a weaker trusted monitor detect malicious intent from a stronger model’s decomposition before code executes?"
      ],
      [
        "Claim",
        "Oversight loses signal when factoring removes the concrete context in which intent becomes operational."
      ],
      [
        "System boundary",
        "An untrusted planner, isolated trusted implementers, a monitor, and the artifacts passed between them."
      ],
      [
        "Intervention",
        "Compare monitoring of high-level plans with monitoring of concrete implementations."
      ],
      [
        "Measurement",
        "The public paper reports AUROC for plan-only and implementation-visible monitoring on its evaluated trajectories."
      ],
      [
        "Failure mode",
        "A benign-looking plan can defer harmful meaning to implementation; an isolated monitor may never receive enough context."
      ],
      [
        "Next falsifier",
        "A plan-level protocol that retains safety-relevant context and remains reliable against an adaptive decomposer."
      ]
    ],
    sections: [
      {
        title: "The appeal of splitting the work",
        body: [
          "A capable model can break a coding task into smaller pieces, then pass those pieces to other models. That makes it natural to ask whether the separation also helps with control: let an untrusted model plan, limit what the implementers can see, and have a monitor check the plan.",
          "I led the protocol development, implementation, experiment design, adversarial evaluation, analysis, and writing with my co-authors. We examined where to put the monitor and what information to give it.",
          "“Trusted” and “untrusted” describe the assumptions of this protocol. They do not mean that any model is infallible. The question is how the arrangement behaves under those assumptions."
        ]
      },
      {
        title: "The monitor needs something to inspect",
        body: [
          "The same separation that limits what a component can do can also remove information it needs. An abstract task description may look harmless even when its implementation has a harmful effect. I wanted to understand whether checking the plan was enough.",
          "In the public paper, decomposition-only monitoring achieved AUROC 0.52, compared with 0.96 when the monitor could inspect concrete implementations. In these evaluated trajectories, the implementation gave the monitor much more useful evidence for distinguishing malicious from benign examples.",
          "AUROC describes ranking across thresholds, with 0.5 corresponding to chance ranking. The 0.96 result is not a claim that the system is 96% safe or catches 96% of attacks at a chosen threshold. It tells us about discrimination in this experiment."
        ],
        inlineLinks: [
          {
            label: "public paper",
            url: resourceUrl("factor-ut", "arXiv")
          }
        ]
      },
      {
        title: "Why this changed the question for me",
        body: [
          "Prompt injection drew my attention to what an instruction could make a model do. This project made me look harder at the information passed between components. If the evidence of a problem only becomes visible in code, a monitor restricted to the plan may be checking at the wrong point.",
          "For someone building a multi-agent coding system, I think that is worth testing directly. Splitting work into more agents does not, on its own, tell us whether oversight improved. We need to inspect which context the split preserves, which it discards, and where harmful behavior becomes observable."
        ]
      },
      {
        title: "What I still want to test",
        body: [
          "The result leaves a tradeoff I am still interested in: how much isolation can we introduce before it deprives the monitor of useful context? Could a plan retain enough relevant detail to support reliable checks earlier?",
          "An adaptive planner makes that question harder. I would want a protocol tested against a model that understands how it will be monitored. The current result is a comparison of monitoring conditions, not a guarantee about every future decomposer."
        ]
      }
    ]
  },
  "recall-debt": {
    lede: "I work with agents across research threads, so I care about whether one thread can use what another has already found. Recall Debt asks why saving the information can still leave that connection out of reach.",
    readTime: "4 min read",
    evidenceNote: "The digest follows the current manuscript and distinguishes the public MuSiQue measurement from the operational-corpus validity audit.",
    altitudes: [
      [
        "Question",
        "Can a flat memory retrieve evidence whose relevance only appears through an intermediate concept?"
      ],
      [
        "Claim",
        "On the selected MuSiQue chains, resolving an intermediate bridge improved retrieval of the final document over the tested direct-retrieval methods."
      ],
      [
        "System boundary",
        "Document retrieval and candidate selection, evaluated separately from the downstream model’s ability to answer from supplied evidence."
      ],
      [
        "Intervention",
        "Resolve the intermediate bridge before asking the retriever to surface the terminal document."
      ],
      [
        "Measurement",
        "Recall@10 on 159 gold-annotated two-hop MuSiQue chains, plus answer accuracy when the missing terminal is supplied."
      ],
      [
        "Failure mode",
        "Embedding-disjoint candidates can look like bridges without being semantically valid; disjointness is not a ground-truth label."
      ],
      [
        "Next falsifier",
        "A flat retriever that consistently recovers the residual bridge cases without an explicit traversal structure."
      ]
    ],
    sections: [
      {
        title: "Saving something is only the beginning",
        body: [
          "I want work with agents to accumulate. If a useful connection appears in one session, I want to be able to return to it from another question, without having to remember exactly where it was written. That is the practical concern behind this project.",
          "A memory store can contain both pieces of an answer and still retrieve only one. Imagine asking a question that first requires identifying a person, then finding a fact about them in another document. That second document may look unrelated to the original question. Its relevance only becomes clear after the first step.",
          "I led the framing, implementation, experiments, analysis, and writing of this work with Sean Wu. We tried to separate two problems that can look identical from the outside: the agent cannot reason through the answer, or the retrieval system never gives it the evidence it needs."
        ]
      },
      {
        title: "Separating retrieval from reasoning",
        body: [
          "We used a difficult subset of MuSiQue, a public question-answering benchmark with annotated two-hop connections. On 159 chains where the query and final document were far apart in embedding space, BM25 and dense retrieval found the final document 0% of the time at recall@10. That means it never appeared among their first ten candidates on this subset.",
          "To check whether retrieval was the obstacle, we ran a separate answer experiment on 80 chains. With standard retrieval, the model answered 5.0% correctly. Supplying the missing final document raised that to 47.5%. The model still made mistakes, but the change localized a substantial part of the failure to the evidence it received.",
          "We also tested stronger retrieval systems on the 159-chain subset. They reached at most 22.6% recall@10, compared with 61.6% for an oracle-assisted condition that resolves the intermediate bridge. I read that comparison as a reason to study how connections are represented and traversed. It is not a claim that every flat retriever must fail, or that the oracle-assisted result is a ready-to-deploy memory system."
        ]
      },
      {
        title: "The benchmark I had to question too",
        body: [
          "The operational-memory part of the study complicated the story. We mined candidate connections from a real corpus, used a model to judge them, and examined pairs that were distant in embedding space. But distance can mean two things: a subtle connection, or no useful connection at all.",
          "In the later audit, only 2% of candidates in that distant tail were judged genuine bridges. Many apparent connections were artifacts of shared tokens. The audit itself relies on model judgments, with agreement and stability checks; those labels are not infallible ground truth.",
          "This matters to how I present the work. The public MuSiQue experiment supports a retrieval failure on known-valid chains. The operational audit does not establish that the same failure is widespread in everyday agent memory. It shows how easily the process used to find a failure can manufacture examples of it."
        ]
      },
      {
        title: "What I want a memory system to preserve",
        body: [
          "For someone building a persistent assistant, storage is only part of the job. I would also ask whether the system can recover a connection when the next question uses different language, and whether it can show why that connection is relevant. Those are things to evaluate separately from how many notes it retains.",
          "That is what I mean by recall debt: keeping information without a reliable way to use it later. This study does not measure how that debt grows over time. It gives me a specific retrieval problem to test and a warning about how to construct the test.",
          "I am interested in comparing explicit links, graph retrieval, and learned traversal on validated cases. The next step needs to show which connections those methods recover, what they cost, and which remain missing. My work on handoffs approaches the same practical concern from the other direction: what should we preserve when a piece of work moves to someone new?"
        ],
        inlineLinks: [
          {
            label: "handoffs",
            url: "/questions/handoffs-are-memory/"
          }
        ]
      }
    ]
  },
  "site-confounds-parkinsons-eeg": {
    extraLinks: [{ label: "Official MICCAI paper record", url: "https://papers.miccai.org/miccai-2026-sat/AMAI_069.html" }],
    lede: "In this project, I worked on a question that has to come before a better medical-AI score: what is the benchmark rewarding? We tested whether a Parkinson’s EEG result could be explained by which dataset a recording came from.",
    readTime: "5 min read",
    evidenceNote: "The digest follows the current paper and claims ledger; it describes a benchmark audit, not clinical readiness.",
    altitudes: [
      [
        "Question",
        "Does a pooled cross-dataset score measure Parkinson’s signal, or does it reward recognizing which dataset produced the EEG?"
      ],
      [
        "Claim",
        "The standard pooled protocol is strongly influenced by site-associated label imbalance; honest cross-site discrimination exists, but it is modest and calibration-bound."
      ],
      [
        "System boundary",
        "Four public EEG datasets, their site-specific acquisition pipelines and label distributions, a TransformEEG encoder, and the evaluation protocol connecting them."
      ],
      [
        "Intervention",
        "Add a no-EEG site-prior null, hold out an entire dataset with LODO, separate ranking from threshold choice, and test SSL under the same cross-site protocol."
      ],
      [
        "Measurement",
        "Pooled balanced accuracy, subject-level LODO ROC-AUC, fixed and training-site-selected thresholds, three seeded runs, and explicit site-level limitations."
      ],
      [
        "Failure mode",
        "A model can score highly by learning dataset identity; a fixed 0.5 threshold can then hide above-chance ranking when deployment shifts to an unseen site."
      ],
      [
        "Next falsifier",
        "Replication over more independent hospitals, acquisition systems, populations, and architectures—where the site-prior null no longer explains the headline score."
      ]
    ],
    sections: [
      {
        title: "The benchmark could recognize the hospital",
        body: [
          "I led the benchmark-audit design, evaluation protocol, calibration analysis, tooling, result synthesis, and writing. The problem we examined was a pooled evaluation that held out people but left every dataset represented in both training and testing.",
          "That distinction matters because recording hardware, electrode arrangements, filtering, and patient groups differ across datasets. If dataset identity is associated with the diagnosis label, a model can exploit that association without learning the signal we hoped to measure.",
          "A diagnostic null makes the confound visible: predict each dataset’s majority class without looking at EEG. On the reconstructed pooled protocol, that no-EEG baseline reaches 0.901 segment-level and 0.700 subject-level balanced accuracy, comparable to the trained headline results.",
          "The public evaluation code contains the setup. For me, the no-EEG comparison is essential: before interpreting a high score as evidence about brain activity, I want to know how well the benchmark can be solved without looking at that activity at all."
        ],
        inlineLinks: [
          {
            label: "public evaluation code",
            url: resourceUrl("site-confounds-parkinsons-eeg", "Code")
          }
        ]
      },
      {
        title: "Hold out the site, not only the subject",
        body: [
          "We then held out an entire dataset. Training on several sites and testing on an unseen one asks a different question from holding out people inside a familiar mixture. It is closer to the transfer problem that motivates using multiple datasets in the first place.",
          "Under this protocol, the supervised model retains subject-level ROC-AUC of 0.763 ± 0.034 across three seeded runs. The signal is above chance, but far less deployment-ready than the pooled score implies."
        ]
      },
      {
        title: "Ranking survived better than the threshold",
        body: [
          "At a fixed 0.5 decision threshold, balanced accuracy falls to 0.585 ± 0.014 and predictions collapse toward one class. Yet the higher ROC-AUC shows that the score ordering still carries information on unseen sites.",
          "A threshold chosen only on training sites and then transferred unchanged reaches 0.643 ± 0.034 balanced accuracy. That does not solve cross-site detection; it identifies calibration as one substantial part of the failure instead of declaring the representation empty.",
          "I find this distinction useful because it changes what I would investigate next. Poor decisions at one threshold do not tell me, by themselves, whether the representation has lost all useful information or whether the decision rule failed to transfer."
        ]
      },
      {
        title: "Self-supervision did not rescue transfer",
        body: [
          "VICReg pretraining was tested through frozen probes, fine-tuning, and a label-budget sweep. Frozen cross-site probes reached 0.581 ± 0.002 AUC from OpenNeuro pretraining and 0.526 ± 0.003 from a disjoint TUH clinical corpus—below the supervised baseline.",
          "The negative result is conditional: one architecture, bounded compute, and the tested data regimes. It says that scale and unlabeled data did not automatically remove this domain shift—not that self-supervision can never help EEG."
        ]
      },
      {
        title: "Why I want the audit alongside the score",
        body: [
          "This is a benchmark audit, not a clinical deployment study. The evaluation covers four public datasets and only three held-out both-class sites. It does not establish a diagnostic device or performance on future hospitals.",
          "For teams evaluating medical models, I would want the site-prior baseline, whole-site holdouts, and the threshold-selection procedure visible alongside the headline number. I would also keep unsuccessful transfer experiments in the account. Otherwise, it is too easy to mistake a benchmark shortcut for progress toward a system that will work somewhere new."
        ]
      }
    ]
  },
  "before-you-scale": {
    lede: "I worked on this project to examine a tempting shortcut: use an expensive model to teach a cheaper one how to check reasoning. The teacher could benefit from extra information. The student did not inherit that benefit in our tested setup.",
    readTime: "4 min read",
    evidenceNote: "This account includes the verified transfer null and the format-matched supervision follow-up in the public repository manuscript reviewed on 11 September 2026.",
    altitudes: [
      [
        "Question",
        "Does privileged teacher feedback remain useful after it is compressed into a much smaller verifier?"
      ],
      [
        "Claim",
        "Teacher advantage and student learnability are separate variables; expensive supervision can collapse at the transfer boundary."
      ],
      [
        "System boundary",
        "A teacher with worked-solution context supervising a 1.5B student that lacks that context at inference time."
      ],
      [
        "Intervention",
        "Compare privileged and non-privileged supervision while holding the student evaluation target fixed."
      ],
      [
        "Measurement",
        "Threshold-free discrimination and downstream selection performance, not a single tuned classification cutoff."
      ],
      [
        "Failure mode",
        "A fixed threshold can manufacture an apparent gain that disappears under calibration or downstream evaluation."
      ],
      [
        "Next falsifier",
        "A capacity or data regime where the privileged signal transfers reproducibly and improves selection over majority vote."
      ]
    ],
    sections: [
      {
        title: "Why the shortcut is attractive",
        body: [
          "Checking every reasoning step with a large model is expensive. If a smaller model could learn to make the same judgments, we could use that feedback much more cheaply. But I want to know what the teacher’s judgment depends on before treating it as a useful training target.",
          "In our setup, the teacher could see a worked solution while scoring and critiquing individual steps. The smaller student would not have that solution when used later. We were asking it to reproduce a judgment made with information it could not see.",
          "My contribution covered research framing, experiment design, local teacher infrastructure, artifact verification, analysis, and paper integration. The public experiment code records the setup behind the comparison."
        ],
        inlineLinks: [
          {
            label: "public experiment code",
            url: resourceUrl("before-you-scale", "Code")
          }
        ]
      },
      {
        title: "The teacher did have something useful",
        body: [
          "The worked solution helped the teacher in a particular range: problems difficult enough to benefit from a reference, but still within the teacher’s ability to use it. On easy problems the reference added little; on the hardest problems it could not make up for an incapable judge.",
          "A bare final answer carried almost none of that benefit. The reasoning in the worked solution mattered. That distinction made the transfer question more interesting: could a student learn something useful from feedback whose quality depended on that extra context?"
        ]
      },
      {
        title: "The student did not inherit the advantage",
        body: [
          "In the tested 1.5B student, privileged and non-privileged supervision produced statistically indistinguishable results. Neither verifier beat the simple majority-vote baseline for selecting answers.",
          "That is the result I want this page to lead with. An earlier apparent gain at a fixed threshold did not survive the verification behind the current result. A classification cutoff can make one system look better without establishing better discrimination or more useful downstream decisions.",
          "For me, the practical lesson is to test the transfer before expanding the labeling pipeline. A teacher can genuinely be better informed while its labels still fail to improve the student. Spending more on those labels does not resolve that mismatch by itself."
        ]
      },
      {
        title: "What I would check before scaling",
        body: [
          "For a team building a cheap verifier, I would compare against the simple selection baseline early, then check whether any gain survives changes in threshold and appears in the decision the verifier is meant to support.",
          "The public repository manuscript now includes a useful follow-up: a 3B verifier learns substantially better from format-matched gold supervision, while the generated teacher labels remain weak at both tested student sizes. That points toward a mismatch in supervision rather than student capacity alone. I would now ask which changes to the feedback make its information transferable, instead of treating a larger student as the untested next step."
        ]
      }
    ]
  },
  "diagnosing-agent-capabilities": {
    lede: "My part of this project was running and auditing agents in an environment where we could remove specific information. I wanted the failed runs to tell us what the agent depended on, beyond whether it passed.",
    readTime: "4 min read",
    altitudes: [
      [
        "Question",
        "Which missing information actually causes an agent to fail inside a partially observed environment?"
      ],
      [
        "Claim",
        "Capability is a dependence profile across information channels, not a scalar attached to a model name."
      ],
      [
        "System boundary",
        "Agent policy, task environment, prompt-visible information, feedback channel, and the behavioral trace they jointly produce."
      ],
      [
        "Intervention",
        "Remove or degrade World, Goal, Mechanics, and Feedback information one axis at a time."
      ],
      [
        "Measurement",
        "Behavioral change under each knockout: success, exploration, adaptation, and trajectory—not verbal explanation alone."
      ],
      [
        "Failure mode",
        "A model can describe the missing mechanic correctly while its policy remains unchanged."
      ],
      [
        "Next falsifier",
        "A cross-environment representation that predicts knockout behavior without erasing environment-specific dependencies."
      ]
    ],
    sections: [
      {
        title: "What does a failed run tell me?",
        body: [
          "When an agent fails, “the model could not do it” leaves a lot unexplained. It may not know where it is, what goal it should pursue, how an action works, or what the feedback means. Those call for different changes to the system.",
          "We studied this by removing or degrading World, Goal, Mechanics, and Feedback information separately. Instead of changing everything at once, the benchmark asks how behavior changes when a particular source of information is missing."
        ]
      },
      {
        title: "My part was in the runs and the traces",
        body: [
          "I owned the KA59 experimental lane: building and auditing the evaluation infrastructure, running model and random-baseline sweeps, and analyzing the resulting traces. I also contributed to the paper’s framing and integration. The public evaluation code is available for inspecting the setup.",
          "For this work, the trace matters because it shows what an agent actually did with the information it had. A final score compresses exploration, repeated mistakes, and adaptation into one outcome. Looking at the sequence lets us ask more specific questions about the failure."
        ],
        inlineLinks: [
          {
            label: "public evaluation code",
            url: resourceUrl("diagnosing-agent-capabilities", "Code")
          }
        ]
      },
      {
        title: "Knowing the rule and using it come apart",
        body: [
          "Across the studied environments, the bottlenecks differed. Degrading world information was consistently destructive; degrading mechanics could be fatal or recoverable depending on the environment and model. I would not expect a single description of “reasoning ability” to explain all of those cases.",
          "Behavior and verbal explanation also separated. Agents could trigger or exploit a hidden mechanic without reliably stating its rule under the paper’s strict verbal filter. In the other direction, an explanation alone does not establish that the agent adapted its behavior.",
          "This is why I want evaluations to retain both the intervention and the trajectory. A convincing account after the fact is another output to examine, not a substitute for observing what changed."
        ]
      },
      {
        title: "The question I would bring to a deployed agent",
        body: [
          "If a team adds memory, tools, or feedback and the score improves, I want to know which addition the improvement depends on. Removing one channel at a time offers a way to investigate that, provided the intervention itself is well defined.",
          "That is a possible use of the method, rather than a result established across production systems. Our environments give us controlled comparisons. The harder next question is which diagnoses remain useful across tasks, and which are specific to the environment we built."
        ]
      }
    ]
  },
  "hidden-cot": {
    lede: "What can behavior tell us about reasoning a model does not show? This work compares prompting conditions and checks whether the resulting signal survives controls for response length.",
    readTime: "2 min read",
    sections: [
      {
        title: "What we can observe",
        body: [
          "I am a co-author on this work. We compare neutral prompting with explicit reasoning and answer-only conditions. HCDS measures which condition the neutral behavior resembles; it does not reveal a hidden reasoning trace."
        ]
      },
      {
        title: "Why the controls matter",
        body: [
          "The public paper reports positive length-adjusted scores on GSM8K for both Qwen3-4B variants, with similar results across two inference stacks. But unadjusted scores can also be positive on simple arithmetic and factual lookup. Accounting for output length reduces those control scores.",
          "That is the distinction I want readers to keep: a promising indicator needs tests of what else could produce it. The original robustness figure below examines the score across output-length tiers."
        ],
        inlineLinks: [
          {
            label: "public paper",
            url: hiddenCotPreprint
          }
        ]
      },
      {
        title: "What this supports",
        body: [
          "The findings are consistent with reasoning-like behavior under the tested conditions. They do not establish direct access to internal reasoning or a universal detector. The score’s scale depends on its feature space, and the mechanistic intervention evidence is mixed."
        ]
      }
    ]
  },
};

export const research = publications.flatMap((paper) => {
  if (!paper.url) return [];
  const digest = digests[paper.slug];
  if (!digest) throw new Error(`Missing digest for ${paper.slug}`);
  return [{ ...paper, ...digest, url: paper.url }];
});

for (const slug of Object.keys(digests)) {
  if (!research.some(paper => paper.slug === slug)) throw new Error(`Unlinked research digest: ${slug}`);
}
