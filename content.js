window.CONCEPT_MONTHS = [
  {
    month: "2026-12",
    label: "December 2026",
    state: "provisional",
    note: "The month is open. Selection favors concepts that make internal reasoning trainable, move AI into production silicon, and give genetic variation a cell-specific context.",
    concepts: [
      {
        rank: 1,
        concept: "Mechanistic shaping",
        contributor: "Goodfire · mechanistic alignment researchers",
        published: "05 Nov 2026",
        status: "Emerging",
        thesis: "Alignment can specify the route a model uses, not just the answer it emits: expose internal concepts, penalize reliance on shortcuts or expression of unwanted behavior, and make ‘right for the right reasons’ part of training.",
        whyNow: "Mechanistic Shaping uses internal representation directions as training signals across vision, medical imaging, and language models, reducing chest-X-ray shortcuts, sycophancy, and reward hacking while preserving task performance in the reported experiments. The method works at small-to-medium scale and often requires retraining probes after representations move, so it is a control primitive—not evidence that frontier alignment is solved.",
        links: [
          {
            role: "Origin",
            title: "Shaping and Monitoring Models Through Their Internal Representations",
            url: "https://www.goodfire.com/research/mechanistic-shaping"
          },
          {
            role: "Proof",
            title: "Mechanistic shaping technical paper",
            url: "https://arxiv.org/abs/2611.07071"
          },
          {
            role: "Context",
            title: "Training a Misaligned Reward Seeker",
            url: "https://alignment.anthropic.com/2026/reward-seeker/"
          }
        ]
      },
      {
        rank: 2,
        concept: "AI-designed production silicon",
        contributor: "OpenAI · AMD · Synopsys",
        published: "18 Nov 2026",
        status: "Emerging",
        thesis: "The model is entering the hardware design loop as an RTL engineer: generate and optimize circuits, use EDA tools to preserve behavior, measure power-performance-area, and feed working silicon back into the model–system stack.",
        whyNow: "OpenAI reports model-authored RTL improvements on Jalapeño that were validated in silicon and up to 14% PPA gains on selected AMD GPU blocks, with some changes sent to manufacturing. The result is a co-design loop across model, compiler, chip, memory, and network, but the gains are reported by the builder and apply to selected blocks rather than a fully autonomous chip designer.",
        links: [
          {
            role: "Origin",
            title: "Advancing chip design with OpenAI models",
            url: "https://openai.com/index/advancing-chip-design-with-our-models/"
          },
          {
            role: "Proof",
            title: "Jalapeño’s first results show industry-leading speed and efficiency in AI inference",
            url: "https://openai.com/index/jalapeno-first-results/"
          },
          {
            role: "Context",
            title: "OpenAI and Synopsys announce GPT-Synopsys",
            url: "https://news.synopsys.com/2026-09-30-OpenAI-and-Synopsys-Announce-GPT-Synopsys-Frontier-Intelligence-to-Revolutionize-Chip-Design?tags=SocialMedia"
          }
        ]
      },
      {
        rank: 3,
        concept: "Cell-contextual genome modeling",
        contributor: "Google DeepMind · Human Cell Atlas collaborators",
        published: "11 Nov 2026",
        status: "Emerging",
        thesis: "Variant interpretation should be conditioned on the cell that reads the DNA: combine a long sequence with a tissue, cell type, or state, then predict regulatory consequences instead of treating the genome as one context-free program.",
        whyNow: "AlphaGenome 2 trains on more than 100 million cell profiles across 68 tissues, identifies nearly twice as many gene-expression-linked variants as its predecessor in specific cell types, and can adapt to unseen single-cell states without fine-tuning. It is a preprint and an API, not a clinical diagnostic or causal proof, but it turns cell atlases into a predictive layer for genetics.",
        links: [
          {
            role: "Origin",
            title: "AlphaGenome 2: Deciphering how cells read DNA to better understand disease",
            url: "https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/"
          },
          {
            role: "Proof",
            title: "AlphaGenome 2 technical paper",
            url: "https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/alphagenome-2.pdf"
          },
          {
            role: "Context",
            title: "DeepMind’s ultra-powerful AI for genome mapping wows scientists",
            url: "https://www.nature.com/articles/d41586-026-03673-0"
          }
        ]
      }
    ]
  },
  {
    month: "2026-11",
    label: "November 2026",
    state: "archived",
    note: "The month is closed. Selection favors systems that move beyond model output into physical experiments, machine-checked software, and new hardware resources.",
    concepts: [
      {
        rank: 1,
        concept: "AI-native wet-lab control",
        contributor: "Shanghai Jiao Tong University · Yuanzi Zhishu Technology",
        published: "04 Nov 2026",
        status: "Emerging",
        thesis: "An AI scientist becomes an experimental system when language intent, instrument control, safety checks, and measured outcomes share one loop: the lab is part of the agent's environment, not a separate service.",
        whyNow: "AutoDNA coordinated more than 20 instrument types and over 11,000 experimental operations, including an end-to-end DNA-storage task, while its agents planned, executed, interpreted, and iterated experiments. The result is an AI-native lab substrate, but it remains bounded by one laboratory's protocols, maintenance, and exception handling.",
        links: [
          {
            role: "Origin",
            title: "An AI-native experimental laboratory for autonomous biomolecular operations",
            url: "https://www.nature.com/articles/s41586-026-11228-6"
          },
          {
            role: "Proof",
            title: "AutoDNA source code and experimental protocols",
            url: "https://github.com/IPADS-X/AutoDNA"
          },
          {
            role: "Context",
            title: "AI lab's autonomous experiments shift biology into new phase",
            url: "https://www.nature.com/articles/d41586-026-03270-1"
          }
        ]
      },
      {
        rank: 2,
        concept: "Proof-carrying production software",
        contributor: "Google DeepMind · Google Research",
        published: "10 Nov 2026",
        status: "Emerging",
        thesis: "Formal verification can move from isolated libraries to deployed machine code when an agent searches the implementation, specification, and proof together: software leaves the loop with a certificate, not only a test result.",
        whyNow: "AlphaProof Code formalized key correctness and security properties of the full Signal protocol down to AArch64 machine code, producing roughly 6 million lines of Lean and catching seeded bugs in the implementation. The artifact covers selected properties under explicit assumptions, not every behavior of Signal, but it makes proof-carrying production software a practical engineering target.",
        links: [
          {
            role: "Origin",
            title: "Introducing AlphaProof Code",
            url: "https://deepmind.google/blog/introducing-alphaproof-code/"
          },
          {
            role: "Proof",
            title: "Code verification artifacts for AlphaProof Code",
            url: "https://github.com/google-deepmind/code-verification"
          },
          {
            role: "Context",
            title: "Formal verification of the Signal protocol",
            url: "https://deepmind.google/documents/36/Formal_Verification_of_Signal_4.pdf"
          }
        ]
      },
      {
        rank: 3,
        concept: "Cultivated quantum resources",
        contributor: "Google Quantum AI · academic collaborators",
        published: "15 Oct 2026",
        status: "Emerging",
        thesis: "Fault-tolerant quantum computing needs more than error correction: a processor can consume many noisy magic states to cultivate a smaller supply of high-fidelity states, turning an expensive resource into a manufacturable one.",
        whyNow: "Google's Willow experiment reported 99.99% fidelity for a cultivated magic state and a 40× error reduction over its best input, crossing the 99% threshold the paper identifies for scalable protocols. The experiment is a hardware milestone, not a universal fault-tolerant computer, but it changes the resource pipeline future quantum algorithms depend on.",
        links: [
          {
            role: "Origin",
            title: "Magic-state cultivation on a superconducting quantum processor",
            url: "https://www.science.org/doi/10.1126/science.aee7961"
          },
          {
            role: "Proof",
            title: "Magic-state cultivation experiment record",
            url: "https://pubmed.ncbi.nlm.nih.gov/42879532/"
          },
          {
            role: "Context",
            title: "Cultivating magic states for quantum computing",
            url: "https://blog.google/innovation-and-ai/models-and-research/quantum-computing/magic-state-cultivation-quantum-computing/"
          }
        ]
      }
    ]
  },
  {
    month: "2026-10",
    label: "October 2026",
    state: "archived",
    note: "The month is closed. Selection favors concepts that change the unit of progress—from machine-checkable discovery to continuous representation and distributed physical inference.",
    concepts: [
      {
        rank: 1,
        concept: "Machine-generated mathematical proof",
        contributor: "OpenAI · internal research system",
        published: "08 Sep 2026",
        status: "Emerging",
        thesis: "AI systems can now propose research-grade mathematical constructions and leave a machine-checkable artifact: the useful unit is not a fluent explanation but a proof that formal tools can inspect.",
        whyNow: "OpenAI shared a 166-page finite-time blowup construction for the forced three-dimensional incompressible Navier–Stokes equations together with Lean certificates, targeting alternatives C and D in the Clay formulation. It is a new discovery-and-verification loop, but OpenAI explicitly does not claim the Millennium Prize and independent mathematical scrutiny remains essential.",
        links: [
          {
            role: "Origin",
            title: "On the Navier–Stokes Millennium Prize Problem",
            url: "https://openai.com/index/navier-stokes-solution/"
          },
          {
            role: "Proof",
            title: "Lean certificates accompanying Navier-Stokes and Euler results",
            url: "https://github.com/openai/NavierStokesAndEuler"
          },
          {
            role: "Context",
            title: "Navier–Stokes Existence and Smoothness",
            url: "https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf"
          }
        ]
      },
      {
        rank: 2,
        concept: "Continuous multimodal modeling",
        contributor: "Huazhong University of Science and Technology · Beijing Jiaotong University · Horizon Robotics",
        published: "30 Sep 2026",
        status: "Emerging",
        thesis: "Language and images can share one continuous generative process without forcing vision into tokens or splitting modalities into incompatible objectives: represent both as ordered continuous hyperchunks and learn a single flow.",
        whyNow: "Multimodal Flow trains 0.6B–1.6B models with a chunk-causal flow backbone, reports competitive scores with 150B pretraining tokens, and releases code plus model weights. The architectural claim is unusually clean, but the paper is newly public and external reproduction is still pending.",
        links: [
          {
            role: "Origin",
            title: "Multimodal Flow: Unified Flow Modeling of Language and Vision in Embedding Spaces",
            url: "https://arxiv.org/abs/2609.40362"
          },
          {
            role: "Proof",
            title: "Multimodal Flow open-source implementation",
            url: "https://github.com/hustvl/Multimodal-Flow"
          },
          {
            role: "Context",
            title: "Multimodal Flow model checkpoints",
            url: "https://huggingface.co/hustvl/Multimodal-Flow"
          }
        ]
      },
      {
        rank: 3,
        concept: "Distributed physical AI inference",
        contributor: "Microsoft Research · Physical AI Toolchain",
        published: "23 Sep 2026",
        status: "Emerging",
        thesis: "A robot does not need to carry the model that controls it: separate the low-power physical body from heavier edge or cloud inference, then treat latency, bandwidth, battery, and safety as one systems problem.",
        whyNow: "Microsoft’s measurement study shows that smaller onboard GPUs can cut VLA accuracy by 50%, while offloading inference improves success rates and can more than double battery life for Stretch-3. The released Kubernetes toolchain makes the architecture usable, but network failures and real-time safety remain the boundary.",
        links: [
          {
            role: "Origin",
            title: "Offloaded inference for real-world physical AI robotics",
            url: "https://www.microsoft.com/en-us/research/blog/offloaded-inference-for-real-world-physical-ai-robotics/"
          },
          {
            role: "Proof",
            title: "Offload or Overload: A Platform Measurement Study of Mobile Robotic Manipulation Workloads",
            url: "https://www.microsoft.com/en-us/research/publication/offload-or-overload-a-platform-measurement-study-of-mobile-robotic-manipulation-workloads/"
          },
          {
            role: "Context",
            title: "Physical AI Toolchain",
            url: "https://github.com/microsoft/physical-ai-toolchain/tree/main"
          }
        ]
      }
    ]
  },
  {
    month: "2026-09",
    label: "September 2026",
    state: "archived",
    note: "The month is closed. Selection favors concepts that change the trust, search, or verification layer—not another model launch.",
    concepts: [
      {
        rank: 1,
        concept: "Auditable model training",
        contributor: "Gensyn · open-1b",
        published: "15 Sep 2026",
        status: "Emerging",
        thesis: "Open weights can become a verifiable training trajectory: fix nondeterminism across heterogeneous hardware, publish per-step evidence, and let independent auditors replay the run instead of trusting the recipe.",
        whyNow: "Open-1B releases a 1.61B model trained on 400B tokens with 80,957 hashed steps, intermediate checkpoints, data, code, and an audit harness. Exact replay on CPUs, GPUs, and Apple Silicon turns provenance from a claim into evidence someone else can check; the substantial speed cost and weaker benchmark score make clear that the breakthrough is the transparency layer, not the model itself.",
        links: [
          {
            role: "Origin",
            title: "OPEN-1B: A Fully Auditable Training Run",
            url: "https://arxiv.org/abs/2609.17380"
          },
          {
            role: "Proof",
            title: "OPEN training and audit-replay harness",
            url: "https://github.com/gensyn-ai/open-transformers"
          },
          {
            role: "Context",
            title: "Introducing open-1b: the first model you don’t have to trust",
            url: "https://www.gensyn.ai/news/introducing-open-1b-auditable-training"
          }
        ]
      },
      {
        rank: 2,
        concept: "Replay-world self-improvement",
        contributor: "Google · Google DeepMind · University of Maryland · University of Virginia",
        published: "14 Sep 2026",
        status: "Emerging",
        thesis: "The self-improvement target can be the exploration policy, not the base model: turn completed discovery trees into replay worlds, test branching and stopping strategies offline, then redeploy the winner to collect a richer world.",
        whyNow: "Dream-RSI evaluates this loop across algorithm engineering, mathematical optimization, and GPU-kernel engineering, reporting up to 162× fewer agent calls than SimpleTES and better results at matched budgets in several settings. It moves recursive improvement into the economics of search, while the full codebase and reproduction scripts remain pending.",
        links: [
          {
            role: "Origin",
            title: "Dream-RSI: Recursive Self-Improvement through Evolving Worlds",
            url: "https://arxiv.org/abs/2609.14858"
          },
          {
            role: "Proof",
            title: "Dream-RSI project page and interactive walkthrough",
            url: "https://www.dream-rsi.com/"
          },
          {
            role: "Context",
            title: "Official Dream-RSI repository and release status",
            url: "https://github.com/zhengkid/Dream-RSI"
          }
        ]
      },
      {
        rank: 3,
        concept: "AI formalization at scale",
        contributor: "Anthropic · Columbia University formalization research",
        published: "04 Sep 2026",
        status: "Emerging",
        thesis: "The useful unit of AI mathematics is not a persuasive explanation but a proof artifact that a small kernel can check: agents can assemble a long argument in a formal language and leave the final claim to machine verification.",
        whyNow: "Anthropic released a complete Lean formalization of Fermat’s Last Theorem after an 11-day largely autonomous effort, with 13 million lines and roughly 29,500 intermediate theorems. Lean and an independent Rust kernel checked the artifact against standard axioms; the result formalizes the known Wiles–Taylor–Wiles proof rather than claiming a new theorem, but makes large-scale formal verification a practical research object.",
        links: [
          {
            role: "Origin",
            title: "Formalizing Fermat’s Last Theorem",
            url: "https://www.anthropic.com/news/formalizing-fermats-last-theorem"
          },
          {
            role: "Proof",
            title: "Fermat’s Last Theorem in Lean 4",
            url: "https://github.com/anthropics/fermats-last-theorem"
          },
          {
            role: "Context",
            title: "Imperial College London FLT formalization project",
            url: "https://github.com/ImperialCollegeLondon/FLT"
          }
        ]
      }
    ]
  },
  {
    month: "2026-08",
    label: "August 2026",
    state: "archived",
    note: "The month is closed. Selection favors concepts that change the interface, evidence, or data pipeline—not another model launch.",
    concepts: [
      {
        rank: 1,
        concept: "Physical agent interface",
        contributor: "Anthropic · HHMI Janelia · QuEra Computing",
        published: "27 Aug 2026",
        status: "Emerging",
        thesis: "An agent reaches the physical world through a standard device layer: capabilities, state, and safety limits become discoverable, composable interfaces rather than bespoke integrations.",
        whyNow: "The hard step beyond a robot demo is coordinating instruments that were never designed to share a language. MHS turns physical equipment into an agent-readable substrate while keeping bounds and interlocks at the device boundary.",
        links: [
          {
            role: "Origin",
            title: "Previewing the Model Hardware Standard",
            url: "https://www.anthropic.com/news/model-hardware-standard-research-preview"
          },
          {
            role: "Proof",
            title: "QuEra uses AI to automate a critical quantum computer subsystem",
            url: "https://www.quera.com/press-releases/quera-computing-uses-ai-to-automate-a-critical-quantum-computer-subsystem-enabling-the-acceleration-of-commercial-grade-quantum-computing-deployments-from-quera"
          },
          {
            role: "Context",
            title: "Model Hardware Standard",
            url: "https://modelhardwarestandard.com/"
          }
        ]
      },
      {
        rank: 2,
        concept: "Double-blind model evaluation",
        contributor: "Google DeepMind · OpenMined · AVERI · MLCommons",
        published: "27 Aug 2026",
        status: "Emerging",
        thesis: "A trustworthy benchmark can become a cryptographic protocol: evaluators keep prompts secret while model owners keep weights private, and neither side must rely on the other’s promise.",
        whyNow: "Static benchmarks decay when models can learn their questions. Confidential enclaves make independent testing possible without transferring the assets whose secrecy gives the test value.",
        links: [
          {
            role: "Origin",
            title: "Piloting the world's first double-blind AI evaluations",
            url: "https://deepmind.google/blog/piloting-the-worlds-first-double-blind-ai-evaluations/"
          },
          {
            role: "Proof",
            title: "Double Blind Evals: Resolving the Dual Confidentiality Dilemma",
            url: "https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/piloting-the-worlds-first-double-blind-ai-evaluations/double-blind-evaluations-technical-report.pdf"
          },
          {
            role: "Context",
            title: "Verifiable, private AI: Confidential Computing frontiers",
            url: "https://cloud.google.com/blog/products/identity-security/verifiable-trust-in-the-ai-era-whats-new-in-confidential-computing"
          }
        ]
      },
      {
        rank: 3,
        concept: "Open-world geospatial modeling",
        contributor: "Google Research · Google Earth AI",
        published: "26 Aug 2026",
        status: "Emerging",
        thesis: "Geospatial prediction becomes an open-world agent task: start with a natural-language question, discover relevant signals, curate multimodal data, train models, and audit generalization in one loop.",
        whyNow: "The bottleneck is no longer only the model. It is finding the right geography, time window, proxy, and leakage boundary. PPE makes that hidden data-engineering work part of the system and tests it across health, food security, and outbreak response.",
        links: [
          {
            role: "Origin",
            title: "Planetary Prediction Engine: Autonomous Geospatial Prediction",
            url: "https://arxiv.org/abs/2608.26088"
          },
          {
            role: "Proof",
            title: "Planetary prediction engine: Automating global models via Earth AI",
            url: "https://research.google/blog/planetary-prediction-engine-automating-global-models-via-earth-ai/"
          },
          {
            role: "Context",
            title: "Google Earth AI: Geospatial insights with foundation models",
            url: "https://research.google/blog/google-earth-ai-unlocking-geospatial-insights-with-foundation-models-and-cross-modal-reasoning/"
          }
        ]
      }
    ]
  },
  {
    month: "2026-07",
    label: "July 2026",
    state: "archived",
    note: "The month is closed. Links are the shortest route to the underlying work.",
    concepts: [
      {
        rank: 1,
        concept: "Evaluation validity",
        contributor: "OpenAI · coding evaluations",
        published: "08 Jul 2026",
        status: "Established",
        thesis: "A benchmark is part of the system being measured; its broken tasks can become a louder signal than the model itself.",
        whyNow: "The contribution is a change in what counts as progress: audit the task, prompt, test, and contamination surface before trusting the score.",
        links: [
          {
            role: "Origin",
            title: "Separating signal from noise in coding evaluations",
            url: "https://openai.com/index/separating-signal-from-noise-coding-evaluations/"
          },
          {
            role: "Proof",
            title: "SWE-bench",
            url: "https://github.com/SWE-bench/SWE-bench"
          },
          {
            role: "Context",
            title: "Why SWE-bench Verified no longer measures frontier coding capabilities",
            url: "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/"
          }
        ]
      },
      {
        rank: 2,
        concept: "Self-play safety",
        contributor: "OpenAI · GPT-Red",
        published: "15 Jul 2026",
        status: "Emerging",
        thesis: "Red teaming can become an automated adversarial ecology: attackers and defenders improve against one another instead of waiting for a fixed test set.",
        whyNow: "Safety work gains a new loop when the red team can generate pressure, learn from failures, and train the defender population against the pressure it discovers.",
        links: [
          {
            role: "Origin",
            title: "GPT-Red: unlocking self-improvement for robustness",
            url: "https://openai.com/index/unlocking-self-improvement-gpt-red/"
          },
          {
            role: "Proof",
            title: "GPT-Red technical report",
            url: "https://arxiv.org/abs/2607.26115"
          },
          {
            role: "Context",
            title: "Designing agents to resist prompt injection",
            url: "https://openai.com/index/designing-agents-to-resist-prompt-injection/"
          }
        ]
      },
      {
        rank: 3,
        concept: "Agentic work beyond roles",
        contributor: "OpenAI · work and deployment",
        published: "27 Jul 2026",
        status: "Emerging",
        thesis: "The unit of knowledge work is beginning to move from a fixed role toward an adaptable agent that can cross tasks, tools, and organizational boundaries.",
        whyNow: "The meaningful question is no longer whether a model can do one job. It is how people redesign the boundary between judgment, execution, escalation, and ownership.",
        links: [
          {
            role: "Origin",
            title: "How AI is expanding what people do at work",
            url: "https://openai.com/index/how-ai-is-expanding-what-people-do-at-work/"
          },
          {
            role: "Proof",
            title: "Codex for knowledge work",
            url: "https://openai.com/index/codex-for-knowledge-work/"
          },
          {
            role: "Context",
            title: "Introducing OpenAI Presence",
            url: "https://openai.com/index/introducing-openai-presence/"
          }
        ]
      }
    ]
  },
  {
    month: "2026-06",
    label: "June 2026",
    state: "archived",
    note: "The month is closed. Selection favors concepts that open a new design space.",
    concepts: [
      {
        rank: 1,
        concept: "Agentic RAG",
        contributor: "Google Research",
        published: "05 Jun 2026",
        status: "Emerging",
        thesis: "Retrieval becomes an agentic process: decompose the question, search across sources, inspect what was found, and keep going until the evidence is sufficient.",
        whyNow: "RAG stops being a single lookup primitive and becomes a controlled search loop for answers that cross corpora, tools, and intermediate hypotheses.",
        links: [
          {
            role: "Origin",
            title: "Unlocking dependable responses with Agentic RAG",
            url: "https://research.google/blog/unlocking-dependable-responses-with-gemini-enterprise-agent-platforms-agentic-rag/"
          },
          {
            role: "Proof",
            title: "A-RAG: agentic retrieval augmented generation",
            url: "https://arxiv.org/abs/2602.03442"
          },
          {
            role: "Context",
            title: "ARAG reference implementation",
            url: "https://github.com/Ayanami0730/arag"
          }
        ]
      },
      {
        rank: 2,
        concept: "Closed-loop AI chemistry",
        contributor: "Anthropic · OpenAI · Molecule.one",
        published: "05–17 Jun 2026",
        status: "Emerging",
        thesis: "An AI chemist is not a chatbot for papers; it is a loop that proposes, analyzes, executes, and learns from experiments.",
        whyNow: "The breakthrough is the coupling of language reasoning to instruments, reaction data, and measurable outcomes—the beginning of a scientific control loop.",
        links: [
          {
            role: "Origin",
            title: "Making Claude a chemist",
            url: "https://www.anthropic.com/research/making-claude-a-chemist"
          },
          {
            role: "Proof",
            title: "A near-autonomous AI chemist improves a challenging reaction",
            url: "https://openai.com/index/ai-chemist-improves-reaction/"
          },
          {
            role: "Context",
            title: "Introducing LifeSciBench",
            url: "https://openai.com/index/introducing-life-sci-bench/"
          }
        ]
      },
      {
        rank: 3,
        concept: "Language world models",
        contributor: "Qwen",
        published: "23 Jun 2026",
        status: "Emerging",
        thesis: "An agent can learn a world model in language: simulate tools, environments, and consequences before taking the next action.",
        whyNow: "The world model is no longer only a visual or game-playing abstraction. A language-native simulator can cover the heterogeneous software worlds where agents actually work.",
        links: [
          {
            role: "Origin",
            title: "Qwen-AgentWorld",
            url: "https://arxiv.org/abs/2606.24597"
          },
          {
            role: "Proof",
            title: "Qwen-AgentWorld code and models",
            url: "https://github.com/QwenLM/Qwen-AgentWorld"
          },
          {
            role: "Context",
            title: "Agent-authored world modeling",
            url: "https://arxiv.org/abs/2606.25421"
          }
        ]
      }
    ]
  },
  {
    month: "2026-05",
    label: "May 2026",
    state: "archived",
    note: "The month is closed. A concept earns space when it changes the unit of work, not just the model.",
    concepts: [
      {
        rank: 1,
        concept: "Natural-language autoencoders",
        contributor: "Anthropic · Transformer Circuits",
        published: "07 May 2026",
        status: "Emerging",
        thesis: "Model activations can be translated through a natural-language bottleneck, making internal representations inspectable at the level of concepts.",
        whyNow: "Interpretability moves from naming a neuron to tracing a distributed feature and asking what evidence in the activation caused a behavior.",
        links: [
          {
            role: "Origin",
            title: "Natural-language autoencoders",
            url: "https://www.anthropic.com/research/natural-language-autoencoders"
          },
          {
            role: "Proof",
            title: "Natural-language autoencoders · technical report",
            url: "https://transformer-circuits.pub/2026/nla/index.html"
          },
          {
            role: "Context",
            title: "RECAP: reasoning about concepts and pathways",
            url: "https://arxiv.org/abs/2607.20379"
          }
        ]
      },
      {
        rank: 2,
        concept: "Code as agent harness",
        contributor: "Code as Harness",
        published: "18 May 2026",
        status: "Emerging",
        thesis: "Code is not merely the agent output; it is the executable substrate that lets an agent model state, use tools, verify work, and recover.",
        whyNow: "The concept gives a precise reason that coding agents feel different from chat: the artifact is also the memory, interface, plan, and testable environment.",
        links: [
          {
            role: "Origin",
            title: "Code as agent harness",
            url: "https://arxiv.org/abs/2605.18747"
          },
          {
            role: "Proof",
            title: "Code as Harness project page",
            url: "https://code-as-harness.github.io/code-as-harness-webpage/"
          },
          {
            role: "Context",
            title: "Program agent harnesses with the AI SDK",
            url: "https://vercel.com/changelog/program-agent-harnesses-with-ai-sdk"
          }
        ]
      },
      {
        rank: 3,
        concept: "Research agents narrow the search space",
        contributor: "Tang · Yang",
        published: "27 May 2026",
        status: "Emerging",
        thesis: "Current research agents are strong at local elaboration and recombination, but their generated ideas occupy a narrower region than human exploration.",
        whyNow: "The useful breakthrough is diagnostic: scale alone does not guarantee novelty. Research systems need mechanisms that deliberately widen the questions they are willing to ask.",
        links: [
          {
            role: "Origin",
            title: "AI research agents generate more concentrated ideas",
            url: "https://arxiv.org/abs/2605.27905"
          },
          {
            role: "Proof",
            title: "Paper summary and discussion",
            url: "https://huggingface.co/papers/2605.27905"
          },
          {
            role: "Context",
            title: "A new era of innovation · Google Research at I/O 2026",
            url: "https://research.google/blog/a-new-era-of-innovation-google-research-at-io-2026/"
          }
        ]
      }
    ]
  },
  {
    month: "2026-04",
    label: "April 2026",
    state: "archived",
    note: "The month is closed. Systems around agents are now part of the concept.",
    concepts: [
      {
        rank: 1,
        concept: "Task tracker as control plane",
        contributor: "OpenAI · Symphony",
        published: "27 Apr 2026",
        status: "Established",
        thesis: "A task tracker can become the control plane for a fleet of coding agents: issues become workspaces, state, and a route to review.",
        whyNow: "The unit of execution moves above the chat session. The durable object is the task, while agents can be created, interrupted, and replaced around it.",
        links: [
          {
            role: "Origin",
            title: "Open-sourcing Codex orchestration with Symphony",
            url: "https://openai.com/index/open-source-codex-orchestration-symphony/"
          },
          {
            role: "Proof",
            title: "OpenAI Symphony",
            url: "https://github.com/openai/symphony"
          },
          {
            role: "Context",
            title: "Symphony specification",
            url: "https://github.com/openai/symphony/blob/main/SPEC.md"
          }
        ]
      },
      {
        rank: 2,
        concept: "Agentic harness engineering",
        contributor: "Harness Engineering",
        published: "28 Apr 2026",
        status: "Emerging",
        thesis: "The harness itself can be iterated: observe agent behavior, diagnose the bottleneck, change the environment, and measure the next run.",
        whyNow: "Agent capability becomes partly an engineering property. The surrounding tools, tests, feedback, and constraints can improve even when the base model stays fixed.",
        links: [
          {
            role: "Origin",
            title: "Agentic harness engineering",
            url: "https://arxiv.org/abs/2604.25850"
          },
          {
            role: "Proof",
            title: "Harness engineering at OpenAI",
            url: "https://openai.com/index/harness-engineering/"
          },
          {
            role: "Context",
            title: "Harness design for long-running applications",
            url: "https://www.anthropic.com/engineering/harness-design-long-running-apps"
          }
        ]
      },
      {
        rank: 3,
        concept: "Network-level agent safety",
        contributor: "Microsoft Research",
        published: "08 Apr 2026",
        status: "Emerging",
        thesis: "A network of agents is not a larger single agent: interaction creates propagation, amplification, trust capture, and failures that do not appear in isolation.",
        whyNow: "The safety object expands from one model and one prompt to an ecosystem with communication paths, shared state, and emergent behavior.",
        links: [
          {
            role: "Origin",
            title: "Red-teaming a network of agents",
            url: "https://www.microsoft.com/en-us/research/blog/red-teaming-a-network-of-agents-understanding-what-breaks-when-ai-agents-interact-at-scale/"
          },
          {
            role: "Proof",
            title: "Taxonomy of failure modes in agentic AI systems",
            url: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/Taxonomy-of-Failure-Modes-in-Agentic-AI-Systems-v2-0.pdf"
          },
          {
            role: "Context",
            title: "AI agent standards initiative",
            url: "https://www.nist.gov/artificial-intelligence/ai-agent-standards-initiative"
          }
        ]
      }
    ]
  },
  {
    month: "2026-03",
    label: "March 2026",
    state: "archived",
    note: "The month is closed. Diagnosis and memory become first-class agent components.",
    concepts: [
      {
        rank: 1,
        concept: "Interactive agentic intelligence",
        contributor: "ARC Prize",
        published: "25 Mar 2026",
        status: "Established",
        thesis: "Intelligence can be measured as the ability to explore an unfamiliar interactive world, infer its rules, build a model, and adapt without a written recipe.",
        whyNow: "ARC-AGI-3 turns interaction itself into the test. It asks for active discovery rather than passive pattern completion.",
        links: [
          {
            role: "Origin",
            title: "ARC-AGI-3 launch",
            url: "https://arcprize.org/blog/arc-agi-3-launch"
          },
          {
            role: "Proof",
            title: "ARC-AGI-3 technical report",
            url: "https://arcprize.org/media/ARC_AGI_3_Technical_Report.pdf"
          },
          {
            role: "Context",
            title: "ARC Prize documentation",
            url: "https://docs.arcprize.org/"
          }
        ]
      },
      {
        rank: 2,
        concept: "Agent failure diagnosis",
        contributor: "Microsoft Research · AgentRx",
        published: "12 Mar 2026",
        status: "Emerging",
        thesis: "Agent debugging needs a causal object: find the critical failure step, classify its root cause, and change the system that made it likely.",
        whyNow: "A final answer is too coarse for a long trajectory. The path to failure becomes the artifact engineers inspect, annotate, and improve.",
        links: [
          {
            role: "Origin",
            title: "Systematic debugging for AI agents",
            url: "https://www.microsoft.com/en-us/research/blog/systematic-debugging-for-ai-agents-introducing-the-agentrx-framework/"
          },
          {
            role: "Proof",
            title: "Microsoft AgentRx",
            url: "https://github.com/microsoft/AgentRx"
          },
          {
            role: "Context",
            title: "AgentRx technical paper",
            url: "https://arxiv.org/abs/2602.02475"
          }
        ]
      },
      {
        rank: 3,
        concept: "Memory as reusable knowledge",
        contributor: "Microsoft Research · PlugMem",
        published: "10 Mar 2026",
        status: "Emerging",
        thesis: "Agent memory should compile interaction into reusable propositions and procedures, not merely append another transcript to the context window.",
        whyNow: "The memory boundary moves from storage to knowledge design: what should be retained, generalized, retrieved, and applied in a new task?",
        links: [
          {
            role: "Origin",
            title: "From raw interaction to reusable knowledge",
            url: "https://www.microsoft.com/en-us/research/blog/from-raw-interaction-to-reusable-knowledge-rethinking-memory-for-ai-agents/"
          },
          {
            role: "Proof",
            title: "PlugMem technical paper",
            url: "https://arxiv.org/abs/2603.03296"
          },
          {
            role: "Context",
            title: "PlugMem code",
            url: "https://github.com/TIMAN-group/PlugMem"
          }
        ]
      }
    ]
  },
  {
    month: "2026-02",
    label: "February 2026",
    state: "archived",
    note: "The month is closed. The surrounding system starts to matter as much as the model.",
    concepts: [
      {
        rank: 1,
        concept: "Harness engineering",
        contributor: "OpenAI",
        published: "11 Feb 2026",
        status: "Established",
        thesis: "When agents write most of the code, human engineering shifts toward shaping the environment, intent, feedback loops, and constraints that make the work reliable.",
        whyNow: "The contribution names the missing layer between a capable model and a useful software system: the harness that gives the agent a place to act and a way to know.",
        links: [
          {
            role: "Origin",
            title: "Harness engineering",
            url: "https://openai.com/index/harness-engineering/"
          },
          {
            role: "Proof",
            title: "OpenAI Codex",
            url: "https://github.com/openai/codex"
          },
          {
            role: "Context",
            title: "Harness design for long-running applications",
            url: "https://www.anthropic.com/engineering/harness-design-long-running-apps"
          }
        ]
      },
      {
        rank: 2,
        concept: "Agent Skills",
        contributor: "SkillsBench · BenchFlow",
        published: "13 Feb 2026",
        status: "Established",
        thesis: "A skill is deployable procedural knowledge: a small, targeted capability package that can be attached to an agent and tested against work.",
        whyNow: "The idea treats know-how as a modular artifact rather than a prompt trick, making the question of what a skill contains—and whether it transfers—measurable.",
        links: [
          {
            role: "Origin",
            title: "Introducing SkillsBench",
            url: "https://www.skillsbench.ai/blogs/introducing-skillsbench"
          },
          {
            role: "Proof",
            title: "SkillsBench technical paper",
            url: "https://arxiv.org/abs/2602.12670"
          },
          {
            role: "Context",
            title: "SkillsBench repository",
            url: "https://github.com/benchflow-ai/skillsbench"
          }
        ]
      },
      {
        rank: 3,
        concept: "Reflective search for AI research",
        contributor: "Google Research · MARS",
        published: "02 Feb 2026",
        status: "Emerging",
        thesis: "Automated research can be organized as budgeted search with decomposition, implementation, comparison, and memory that transfers lessons across branches.",
        whyNow: "The agent is not asked for one clever answer. It is given a constrained search space and a mechanism for learning which experiments are worth continuing.",
        links: [
          {
            role: "Origin",
            title: "MARS: modular agent with reflective search",
            url: "https://research.google/pubs/mars-modular-agent-with-reflective-search-for-automated-ai-research/"
          },
          {
            role: "Proof",
            title: "MARS technical paper",
            url: "https://arxiv.org/abs/2602.02660"
          },
          {
            role: "Context",
            title: "Microsoft RD-Agent",
            url: "https://github.com/microsoft/rd-agent"
          }
        ]
      }
    ]
  },
  {
    month: "2026-01",
    label: "January 2026",
    state: "archived",
    note: "The first archive month. Earlier work is intentionally not backfilled.",
    concepts: [
      {
        rank: 1,
        concept: "The agent loop",
        contributor: "OpenAI · Codex",
        published: "23 Jan 2026",
        status: "Established",
        thesis: "The unit of an agent is not the model response but the loop around it: state, tools, execution, observation, and another decision.",
        whyNow: "This is the smallest useful abstraction for an agent. It explains why the environment and the run matter as much as the model that starts the run.",
        links: [
          {
            role: "Origin",
            title: "Unrolling the Codex agent loop",
            url: "https://openai.com/index/unrolling-the-codex-agent-loop/"
          },
          {
            role: "Proof",
            title: "OpenAI Codex",
            url: "https://github.com/openai/codex"
          },
          {
            role: "Context",
            title: "Demystifying evals for AI agents",
            url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
          }
        ]
      },
      {
        rank: 2,
        concept: "Science-native AI workspace",
        contributor: "OpenAI · Prism",
        published: "27 Jan 2026",
        status: "Emerging",
        thesis: "A scientific collaborator needs a shared workspace for literature, code, computation, and human judgment—not just a chat window beside the work.",
        whyNow: "The contribution is a change in the interface to discovery: the AI participates inside the materials and tools that make a research result reproducible.",
        links: [
          {
            role: "Origin",
            title: "AI as a scientific collaborator",
            url: "https://cdn.openai.com/pdf/f4b4a5da-b2de-418d-9fcd-6b293e9dc157/oai_ai-as-a-scientific-collaborator_jan-2026.pdf"
          },
          {
            role: "Proof",
            title: "Introducing Prism",
            url: "https://openai.com/index/introducing-prism/"
          },
          {
            role: "Context",
            title: "Scientific computing in the age of agentic AI",
            url: "https://openai.com/index/scientific-computing-agentic-ai/"
          }
        ]
      },
      {
        rank: 3,
        concept: "Trajectory evaluation",
        contributor: "Anthropic",
        published: "09 Jan 2026",
        status: "Established",
        thesis: "Evaluating an agent means evaluating the whole trajectory: task, trial, tool calls, transcript, grader, and final outcome.",
        whyNow: "The score at the end hides the engineering story. A trajectory gives teams a common object for testing behavior, diagnosing failure, and improving the harness.",
        links: [
          {
            role: "Origin",
            title: "Demystifying evals for AI agents",
            url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
          },
          {
            role: "Proof",
            title: "AgentRx systematic debugging",
            url: "https://github.com/microsoft/AgentRx"
          },
          {
            role: "Context",
            title: "Harness engineering",
            url: "https://openai.com/index/harness-engineering/"
          }
        ]
      }
    ]
  }
];
