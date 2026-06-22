// ============================================================
// PROJECT OLYMPIA — DOCUMENT CONTENT
// Condensed, structured representations of the six governing
// documents for in-app reading, search, and cross-linking.
// Full prose preserved at section level; this is the institutional
// reference layer, not a replacement for the source documents.
// ============================================================

const DOCS = {

  constitution: {
    id: 'constitution',
    num: '01',
    title: 'Constitution',
    subtitle: 'The permanent foundation',
    icon: 'ti-gavel',
    color: '#1C1B19',
    summary: 'Defines what Project Olympia is, why it exists, and the philosophical principles every other document depends on.',
    sections: [
      {
        id: 'preamble', title: 'Preamble',
        body: `Project Olympia is a completely private, single-learner research institution. It exists to develop one individual into a frontier-level thinker, builder, engineer and researcher capable of operating across multiple scientific and technical disciplines at the highest known standards.

It is not a university, not a curriculum, not a certification programme. It is an institutional framework for lifelong intellectual development. Every other document within Project Olympia derives its authority from this Constitution.`
      },
      {
        id: 'philosophy', title: 'Fundamental Philosophy',
        body: `Genuine mastery is achieved by developing deep first-principles understanding, implementation capability, scientific reasoning and long-term intellectual independence.

Knowledge is not accumulated for examination. Knowledge is accumulated for understanding. Understanding is transformed into implementation. Implementation becomes engineering. Engineering becomes scientific investigation. Scientific investigation becomes original contribution.`
      },
      {
        id: 'olympian', title: 'The Olympian',
        body: `The Olympian is not merely a learner. The Olympian is an investigator, engineer, scientist, builder and lifelong researcher — simultaneously, in every encounter with every concept.

Standards: the Olympian holds one standard — the highest the relevant discipline has so far achieved. This is aspirational and directional, not an immediate performance bar. It defines the direction of movement.

Habits of mind: recursive depth-seeking, implementation as verification, rigorous uncertainty quantification, cross-domain synthesis, tolerance of sustained difficulty, investigative honesty, iterative refinement.`
      },
      {
        id: 'pillars', title: 'The Five Pillars',
        body: `Five equal institutional pillars, none subordinate to another, each pursued to its own research frontier:

I — Computer Systems & Programming Languages
II — Mathematics & Computational Science
III — Artificial Intelligence
IV — Financial Systems & Economics
V — Quantitative Research

Any pillar may be combined with any other, depending entirely on the problem under investigation. No pillar exists merely to serve another.`,
        links: [{ doc: 'scope', section: 'pillar-overview', label: 'See full pillar breakdown in Educational Scope →' }]
      },
      {
        id: 'depth', title: 'Depth Philosophy — Atom-Level Understanding',
        body: `Eleven layers through which every concept is progressively uncovered: meaning, purpose, historical origin, internal mechanics, mathematical structure, computational implementation, engineering implications, limitations, relationships, current frontier, future possibilities.

Mastery is achieved by progressively uncovering these layers rather than memorising isolated facts.`
      },
      {
        id: 'breadth', title: 'Breadth Philosophy — Galactic Exploration',
        body: `Depth alone is insufficient. Every deeply understood concept becomes a launching point for exploration into neighbouring disciplines. Knowledge should resemble a living ecosystem rather than isolated subjects.`
      },
      {
        id: 'first-principles', title: 'First Principles',
        body: `Concepts are never accepted merely because they are widely repeated. Understanding is rebuilt from the most fundamental assumptions possible — not as inefficiency, but as the only foundation that can be adapted, extended, and criticised.`
      },
      {
        id: 'lifelong', title: 'Lifelong Institution',
        body: `No graduation. No completion date. No final examination. No terminal phase. Project Olympia evolves alongside the Olympian throughout an entire lifetime.`,
        links: [{ doc: 'phases', section: 'phase-6', label: 'See Phase 6 — the permanent research phase →' }]
      },
    ]
  },

  scope: {
    id: 'scope',
    num: '02',
    title: 'Educational Scope',
    subtitle: 'The knowledge universe',
    icon: 'ti-map-2',
    color: '#185FA5',
    summary: 'The complete educational map of Project Olympia — what knowledge exists within its boundaries, organised hierarchically across all five pillars.',
    sections: [
      {
        id: 'pillar-overview', title: 'Pillar Overview',
        body: `Each pillar is decomposed hierarchically: Field → Major Discipline → Discipline → Subdiscipline → Core Topic → Subtopic → Concept → Fundamental Principle → Atomic Concept. Decomposition continues to research-level granularity, not stopping at standard university coverage.`
      },
      {
        id: 'pillar-1', title: 'Pillar I — Computer Systems & Programming Languages',
        body: `Computer Architecture, Digital Systems, Operating Systems, Networks & Distributed Systems, Databases, Compilers & Programming Languages (C, C++, Rust, Python, Assembly), Systems Programming & Performance Engineering, Parallel & Heterogeneous Computing.`,
        links: [{ doc: 'canon', section: 'pillar-1-canon', label: 'See Canon resources for Pillar I →' }]
      },
      {
        id: 'pillar-2', title: 'Pillar II — Mathematics & Computational Science',
        body: `Foundations & Logic, Discrete Mathematics & Combinatorics, Abstract Algebra, Real & Complex Analysis, Topology, Differential Equations, Linear Algebra & Matrix Analysis, Probability Theory & Stochastic Processes, Statistics & Statistical Inference, Numerical Analysis & Scientific Computing, Optimisation.`,
        links: [{ doc: 'canon', section: 'pillar-2-canon', label: 'See Canon resources for Pillar II →' }]
      },
      {
        id: 'pillar-3', title: 'Pillar III — Artificial Intelligence',
        body: `Foundations of AI, Classical Machine Learning, Deep Learning, Reinforcement Learning, AI Systems Engineering, AI Safety & Alignment, Natural Language Processing & Computer Vision.`,
        links: [{ doc: 'canon', section: 'pillar-3-canon', label: 'See Canon resources for Pillar III →' }]
      },
      {
        id: 'pillar-4', title: 'Pillar IV — Financial Systems & Economics',
        body: `Microeconomics, Game Theory, Macroeconomics, Financial Markets, Corporate Finance & Accounting, Econometrics. Treated as scientific systems, not a business discipline.`,
        links: [{ doc: 'canon', section: 'pillar-4-canon', label: 'See Canon resources for Pillar IV →' }]
      },
      {
        id: 'pillar-5', title: 'Pillar V — Quantitative Research',
        body: `Philosophy of Science & Scientific Methodology, Experimental Design, Statistical Inference (Advanced), Factor & Signal Research, Execution Research, Risk Research, Simulation Methods, Causal Inference, Research Engineering.`,
        links: [{ doc: 'canon', section: 'pillar-5-canon', label: 'See Canon resources for Pillar V →' }]
      },
      {
        id: 'cross-pillar', title: 'Cross-Pillar Relationships',
        body: `Independence, complementarity, composability, mutual reinforcement. Every composition of pillars is legitimate. Full five-pillar integration: original quantitative research into AI-driven financial systems, mathematically grounded, custom-built, rigorously validated.`,
        links: [{ doc: 'research', section: 'cross-pillar-integration', label: 'See cross-pillar project design guidance →' }]
      },
    ]
  },

  phases: {
    id: 'phases',
    num: '03',
    title: 'Phase Specification',
    subtitle: 'The executable journey',
    icon: 'ti-route',
    color: '#198038',
    summary: 'Transforms the educational scope into a dependency-driven lifelong journey — what is learned, when, why, and what proves mastery.',
    sections: [
      {
        id: 'phase-0', title: 'Phase 0 — Orientation & Foundations of Foundations',
        active: true,
        body: `Entry: none. Establishes intellectual identity and meta-cognitive infrastructure. Python basics, elementary algebra, introduction to mathematical reasoning, conceptual orientation to AI/finance/quant research, the scientific method.

Six mastery gates: Python (50+ line program from memory), Algebra (all equation types on paper), Functions (graph 5 types, identify domain/range/asymptotes), Proof (correct direct proof of an arithmetic fact), Methodology (hypothesis, falsifiability, correlation vs causation with original examples), Anki (200+ cards, 4+ weeks daily review).`,
        links: [
          { doc: 'canon', section: 'phase-0-resources', label: 'See Canon resources used in Phase 0 →' },
          { doc: 'standards', section: 'mastery-gates', label: 'See how mastery gates are assessed →' },
          { action: 'open-planner', label: 'Open today\'s Phase 0 log →' },
        ]
      },
      {
        id: 'phase-1', title: 'Phase 1 — Mathematical Rigour & Computational Thinking',
        body: `Entry: Phase 0 complete. Proof-based mathematics, algorithms and data structures, C programming, discrete mathematics, conceptual ML foundations, economic reasoning, descriptive statistics.

Engineering projects: C Data Structures Library, Sorting Algorithm Visualiser.`
      },
      {
        id: 'phase-2', title: 'Phase 2 — Mathematical Foundations for Science & Computing',
        body: `Entry: Phase 1 complete. Linear algebra, multivariable calculus, probability theory — pursued together for their mutual reinforcement. NumPy and numerical computing. Linear models for ML. Mathematical finance foundations. Introduction to statistical inference.`
      },
      {
        id: 'phase-3', title: 'Phase 3 — Systems, Analysis & Statistical Learning',
        body: `Entry: Phase 2 complete. Real analysis, measure-theoretic probability, numerical analysis. Operating systems and computer architecture in depth. C++ introduction. Complete classical ML toolkit. Linear econometrics. Advanced statistical inference.`
      },
      {
        id: 'phase-4', title: 'Phase 4 — Advanced Theory & Deep Implementation',
        body: `Entry: Phase 3 complete. Deep learning from foundations (backprop, CNNs, transformers — implemented from scratch). Stochastic calculus and continuous-time finance. Compiler construction. Rust in depth. Advanced statistical methods (GARCH, cointegration, causal inference).`
      },
      {
        id: 'phase-5', title: 'Phase 5 — Research Methods & Systems Integration',
        body: `Entry: Phase 4 complete. Transition to junior researcher. GPU programming, large language models end-to-end, advanced RL, technical AI safety, advanced quantitative finance. Central activity: paper reproduction.`
      },
      {
        id: 'phase-6', title: 'Phase 6 — Research Frontier & Original Contribution',
        body: `No exit. The permanent research practice: systematic reading of primary literature, identifying and pursuing open questions, original investigation, building research-grade systems, engaging the research community.`,
        links: [{ doc: 'research', section: 'stage-5', label: 'See Stage 5 of the Research Progression →' }]
      },
    ]
  },

  canon: {
    id: 'canon',
    num: '04',
    title: 'Olympian Canon',
    subtitle: 'The institutional library',
    icon: 'ti-books',
    color: '#9F1853',
    summary: 'Where to acquire knowledge for every concept in scope — every resource justified, classified, and sequenced by prerequisite.',
    sections: [
      {
        id: 'classification', title: 'Resource Classification',
        body: `Minimum Canon — essential, no serious engagement is possible without it. Core Canon — recommended for genuine mastery. Extended Canon — deep specialisation. Frontier Canon — the primary research literature itself.`
      },
      {
        id: 'phase-0-resources', title: 'Phase 0 Canon — Minimum',
        active: true,
        body: `Python: Automate the Boring Stuff with Python (Sweigart) — Minimum Canon. Official Python Tutorial (docs.python.org) — Minimum Canon, reference.

Mathematics: Basic Mathematics (Serge Lang) — Minimum Canon. Khan Academy arithmetic–algebra — supplementary drilling.

Scientific Method: The Logic of Scientific Discovery (Popper), chapters 1–4 — Minimum Canon.

AI overview: Artificial Intelligence: A Guide for Thinking Humans (Mitchell) — Minimum Canon.

Economics: The Worldly Philosophers (Heilbroner), chapters 1–3 — orientation only.`,
        links: [{ doc: 'phases', section: 'phase-0', label: '← Back to Phase 0 specification' }]
      },
      {
        id: 'pillar-1-canon', title: 'Pillar I Canon highlights',
        body: `The C Programming Language (K&R) — Minimum Canon. C Programming: A Modern Approach (King) — Core Canon. Computer Systems: A Programmer's Perspective (Bryant & O'Hallaron) — Minimum Canon. Operating Systems: Three Easy Pieces (free, ostep.org) — Minimum Canon. The Rust Programming Language (free, doc.rust-lang.org) — Minimum Canon.`
      },
      {
        id: 'pillar-2-canon', title: 'Pillar II Canon highlights',
        body: `How to Prove It (Velleman) — Minimum Canon. Introduction to Linear Algebra (Strang) — Minimum Canon. Linear Algebra Done Right (Axler, free) — Core Canon. Calculus (Spivak) — Minimum Canon. Principles of Mathematical Analysis (Rudin) — Core Canon. Introduction to Probability (Blitzstein & Hwang) — Minimum Canon.`
      },
      {
        id: 'pillar-3-canon', title: 'Pillar III Canon highlights',
        body: `Pattern Recognition and Machine Learning (Bishop) — Core Canon. The Elements of Statistical Learning (free) — Core Canon. Deep Learning (Goodfellow et al., free) — Core Canon. Reinforcement Learning: An Introduction (Sutton & Barto, free) — Minimum Canon.`
      },
      {
        id: 'pillar-4-canon', title: 'Pillar IV Canon highlights',
        body: `Intermediate Microeconomics (Varian) — Core Canon. Options, Futures, and Other Derivatives (Hull) — Minimum Canon. Arbitrage Theory in Continuous Time (Björk) — Core Canon. Mostly Harmless Econometrics (Angrist & Pischke) — Core Canon.`
      },
      {
        id: 'pillar-5-canon', title: 'Pillar V Canon highlights',
        body: `The Logic of Scientific Discovery (Popper) — Minimum Canon. Advances in Financial Machine Learning (López de Prado) — Core Canon. Design of Experiments (Box, Hunter, Hunter) — Core Canon.`
      },
      {
        id: 'frontier', title: 'Frontier Canon — primary venues',
        body: `Systems: SOSP, OSDI, NSDI, PLDI. Mathematics: Annals of Mathematics, JAMS. AI: NeurIPS, ICML, ICLR. Finance/Econ: Journal of Finance, Econometrica, JPE. Quant research: Annals of Statistics, JASA, Journal of Risk. Preprints: arXiv across all relevant categories.`
      },
    ]
  },

  standards: {
    id: 'standards',
    num: '05',
    title: 'Assessment & Standards',
    subtitle: 'What mastery actually means',
    icon: 'ti-target-arrow',
    color: '#B28600',
    summary: 'The competency framework, evidence categories, and diagnostic failure framework that define institutional mastery.',
    sections: [
      {
        id: 'hierarchy', title: 'The Hierarchy of Competence',
        body: `Eleven qualitative levels: Knowledge, Understanding, Application, Implementation, Engineering, Analysis, Design, Optimisation, Research, Original Contribution, Institutional Mastery. Each is a genuinely different mode of engagement, not more of the same.

Knowledge without observable evidence is never mastery within this institution.`
      },
      {
        id: 'mastery-gates', title: 'Mastery Gate Structure',
        body: `Five components per gate: Required Knowledge (Level 2+, assessed by unaided written explanation), Required Skills (Level 3–4, demonstrated on novel instances), Required Artefacts (meeting category minimum standards), Required Reasoning (first-principles justification on demand), Required Communication (a document an independent reader could follow).

Self-administered via a five-step protocol: cold reconstruction, blind assessment, adversarial probing, independent verification where possible, full documentation.`,
        links: [{ doc: 'phases', section: 'phase-0', label: 'See Phase 0 gates in context →' }]
      },
      {
        id: 'evidence', title: 'Evidence Categories (A–K)',
        body: `Software Systems, Mathematical Proofs, Mathematical Derivations, Simulations, Engineering Projects, AI Models & Experiments, Economic/Financial Models, Quantitative Research Reports, Technical Documentation, Literature Reviews, Research Replications. Each has a defined minimum standard — evidence below it does not satisfy any claim.`
      },
      {
        id: 'failure', title: 'The Failure Framework',
        body: `Failure is diagnostic, never terminal. Seven categories: Conceptual Misunderstanding, Implementation Deficiency, Mathematical Weakness, Engineering Weakness, Reasoning Deficiency, Research Deficiency, Communication Deficiency. Each has a specific, named remediation pathway.`,
        links: [{ action: 'open-planner', label: 'Log a failure signal in today\'s planner →' }]
      },
    ]
  },

  research: {
    id: 'research',
    num: '06',
    title: 'Research & Project Framework',
    subtitle: 'Turning knowledge into output',
    icon: 'ti-flask',
    color: '#8A3FFC',
    summary: 'How projects are conceived, scoped, executed, and how the Olympian progresses from reproduction to original contribution.',
    sections: [
      {
        id: 'project-types', title: 'Twelve Project Types',
        body: `Practice Exercises, Guided Projects, Independent Projects, Engineering Projects, Computational Projects, Mathematical Projects, Simulation Projects, Experimental Investigations, Research Replication, Comparative Studies, Original Research, Institutional Contributions. None is a lesser version of another.`
      },
      {
        id: 'progression', title: 'The Research Progression',
        body: `Five stages: Novice Implementation → Independent Engineering → Empirical Investigation → Critical Reproduction & Extension → Original Contribution. Capability-bounded, not phase-bound — transition criteria are demonstrated, not assumed.`
      },
      {
        id: 'stage-5', title: 'Stage 5 — Original Contribution',
        body: `No completion criterion. The permanent research practice. Sustained Level 9–10 capability; the beginning of Institutional Mastery as a long-term trajectory rather than an immediate target.`
      },
      {
        id: 'scientific-method', title: 'The Institutional Scientific Method',
        body: `Twelve steps, none skippable without documented justification: identify the problem, literature review, formulate the research question, construct the hypothesis, experimental design, data acquisition, statistical analysis, interpretation, identify assumptions, discuss limitations, replication, draw conclusions.`
      },
      {
        id: 'cross-pillar-integration', title: 'Cross-Pillar Integration in Project Design',
        body: `Single-pillar projects remain essential throughout. Dual-pillar requires genuine interdependence. Multi-pillar (3–4) only after independent single-pillar competence is demonstrated. Full five-pillar integration is the most ambitious category, not expected before Phase 5–6.`,
        links: [{ doc: 'scope', section: 'cross-pillar', label: '← Constitutional basis for pillar composability' }]
      },
      {
        id: 'ethics', title: 'Research Ethics',
        body: `Integrity, attribution, reproducibility as an ethical commitment, transparency, responsible use of AI, honest handling of uncertainty, reporting negative results, intellectual honesty about one's own past errors.`
      },
    ]
  },

};

const DOC_ORDER = ['constitution', 'scope', 'phases', 'canon', 'standards', 'research'];

window.Olympia = window.Olympia || {};
Object.assign(window.Olympia, { DOCS, DOC_ORDER });
