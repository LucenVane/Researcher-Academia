/* ============================================================
   PROJECT OLYMPIA — PLANNER DATA
   ============================================================ */

const PILLARS = [
  {
    id: 'cs', tag: 'I', short: 'Systems', name: 'Computer Systems & Programming Languages',
    accent: '#185FA5', icon: 'ti-cpu', docRef: { doc: 'scope', section: 'pillar-1' },
    fields: [
      { key: 'topics', label: 'Topics covered today', full: true, placeholder: 'e.g. Python variables, arithmetic operators, conditional logic...' },
      { key: 'concept', label: 'Key concept understood', placeholder: 'In your own words, what clicked today?' },
      { key: 'built', label: 'What I built / implemented', placeholder: 'e.g. Wrote a prime-checker function...' },
      { key: 'gaps', label: 'Gaps / still unclear', full: true, placeholder: 'What confused me? What needs revisiting?' },
      { key: 'resource', label: 'Resource used (Canon reference)', placeholder: 'e.g. Automate the Boring Stuff ch. 2' },
      { key: 'sections', label: 'Pages / sections completed', placeholder: 'e.g. pp. 45–67' },
    ],
  },
  {
    id: 'math', tag: 'II', short: 'Mathematics', name: 'Mathematics & Computational Science',
    accent: '#198038', icon: 'ti-math-function', docRef: { doc: 'scope', section: 'pillar-2' },
    fields: [
      { key: 'topics', label: 'Topics covered today', full: true, placeholder: 'e.g. Linear equations — solving by substitution...' },
      { key: 'proof', label: 'Proof / derivation attempted', placeholder: 'e.g. Proved product of two odd integers is odd...' },
      { key: 'exercises', label: 'Exercises completed', placeholder: 'e.g. Lang §3 exercises 1–12, correct except #7' },
      { key: 'gaps', label: 'Gaps / still unclear', full: true, placeholder: 'Where did the reasoning break down?' },
      { key: 'resource', label: 'Resource used (Canon reference)', placeholder: 'e.g. Lang, Basic Mathematics §3' },
      { key: 'sections', label: 'Pages / sections completed', placeholder: 'e.g. pp. 78–91' },
    ],
  },
  {
    id: 'ai', tag: 'III', short: 'AI', name: 'Artificial Intelligence',
    accent: '#9F1853', icon: 'ti-brain', docRef: { doc: 'scope', section: 'pillar-3' },
    fields: [
      { key: 'topics', label: 'Conceptual introduction today (Phase 0 — no implementation yet)', full: true, placeholder: 'e.g. Overview of supervised learning...' },
      { key: 'connections', label: 'Connections made to other pillars', full: true, placeholder: 'e.g. Maps to the function concept from Pillar II...' },
      { key: 'resource', label: 'Resource used (Canon reference)', placeholder: 'e.g. Mitchell, AI: A Guide for Thinking Humans ch. 1' },
      { key: 'questions', label: 'Open questions generated', placeholder: 'e.g. How does the model know it is wrong?' },
    ],
  },
  {
    id: 'fin', tag: 'IV', short: 'Finance', name: 'Financial Systems & Economics',
    accent: '#B28600', icon: 'ti-chart-line', docRef: { doc: 'scope', section: 'pillar-4' },
    fields: [
      { key: 'topics', label: 'Concepts encountered today', full: true, placeholder: 'e.g. Supply and demand, opportunity cost...' },
      { key: 'feynman', label: 'First-principles explanation (Feynman test)', full: true, placeholder: 'Explain as if to someone with no background...' },
      { key: 'resource', label: 'Resource used (Canon reference)', placeholder: 'e.g. Heilbroner, The Worldly Philosophers ch. 2' },
      { key: 'gaps', label: 'Gaps / still unclear', placeholder: 'e.g. Nominal vs real price?' },
    ],
  },
  {
    id: 'qr', tag: 'V', short: 'Quant Research', name: 'Quantitative Research',
    accent: '#8A3FFC', icon: 'ti-flask', docRef: { doc: 'scope', section: 'pillar-5' },
    fields: [
      { key: 'topics', label: 'Scientific method / methodology concept today', full: true, placeholder: "e.g. Falsifiability — Popper's criterion..." },
      { key: 'example', label: 'Original example constructed', full: true, placeholder: "e.g. 'All ravens are black' is falsifiable..." },
      { key: 'resource', label: 'Resource used (Canon reference)', placeholder: 'e.g. Popper, Logic of Scientific Discovery ch. 1' },
      { key: 'gaps', label: 'Gaps / still unclear', placeholder: 'e.g. Falsifiability for probabilistic claims?' },
    ],
  },
];

const METHODS = [
  { key: 'retrieval', name: 'Retrieval practice', desc: 'Closed materials, recalled from memory', icon: 'ti-rotate-clockwise' },
  { key: 'spaced', name: 'Spaced repetition', desc: 'Anki cards reviewed daily', icon: 'ti-calendar-repeat' },
  { key: 'interleaving', name: 'Interleaving', desc: 'Switched between pillars / topics', icon: 'ti-arrows-shuffle' },
  { key: 'elaboration', name: 'Elaboration', desc: 'Connected new to existing knowledge', icon: 'ti-link' },
  { key: 'feynman', name: 'Feynman technique', desc: 'Explained concept in plain language', icon: 'ti-bulb' },
  { key: 'dual', name: 'Dual coding', desc: 'Drew diagrams alongside text', icon: 'ti-eye' },
  { key: 'self', name: 'Self-explanation', desc: 'Annotated every step in the margin', icon: 'ti-message-question' },
  { key: 'cornell', name: 'Cornell notes', desc: 'Q column / notes / summary format', icon: 'ti-notes' },
];

const GATES = [
  { key: 'python', pillar: 'cs', label: 'Python — write 50+ line program from memory', sub: 'Functions, conditionals, loops, data structures. No reference materials.' },
  { key: 'algebra', pillar: 'math', label: 'Algebra — solve all equation types on paper', sub: 'Linear, simultaneous, quadratic. Show every step.' },
  { key: 'functions', pillar: 'math', label: 'Functions — graph 5 types, identify domain/range/asymptotes', sub: 'Linear, quadratic, exponential, logarithm, absolute value.' },
  { key: 'proof', pillar: 'math', label: 'Proof — write a correct direct proof of an arithmetic fact', sub: 'Every step justified.' },
  { key: 'methodology', pillar: 'qr', label: 'Methodology — hypothesis, falsifiability, correlation vs causation', sub: 'With original examples.' },
  { key: 'anki200', pillar: null, label: 'Anki — 200+ card deck, daily review for 4+ weeks', sub: 'Cross-pillar. Review is non-negotiable.' },
];

const FAILURE_CHECKS = [
  { key: 'rereading', label: 'Re-reading without testing?', options: ['—', 'No — active retrieval used', 'Partial', 'Yes — flag for remediation'] },
  { key: 'describing', label: 'Described without implementing?', options: ['—', 'No — built / proved it', 'Partial', 'Yes — flag for remediation'] },
  { key: 'unexplained', label: 'Program unexplained line-by-line?', options: ['—', 'No — can explain each line', 'Partial', 'Yes — flag for remediation'] },
];

window.Olympia = window.Olympia || {};
Object.assign(window.Olympia, { PILLARS, METHODS, GATES, FAILURE_CHECKS });
