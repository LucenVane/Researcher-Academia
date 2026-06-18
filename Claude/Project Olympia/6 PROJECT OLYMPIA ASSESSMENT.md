# 6. PROJECT OLYMPIA — ASSESSMENT & STANDARDS SPECIFICATION

---

## Preamble

This document is the definitive competency and mastery framework of Project Olympia. It establishes the institutional meaning of mastery, defines the evidence required before any claim of competence is legitimate, specifies the standards applied to that evidence, and provides the diagnostic and remediation framework through which identified deficiencies are addressed.

This document does not define what the Olympian learns, in what order, or through what resources. Those determinations belong to the Educational Scope Specification, the Phase Specification, and the Olympian Canon respectively. This document defines only one thing: what it means, within Project Olympia, to know something — and what observable, reproducible evidence must exist before that claim is institutionally valid.

The central philosophical commitment of this document is this: knowledge without observable evidence of capability is not mastery. It is familiarity. Familiarity is valuable, but it is not the standard this institution applies. Every claim of competence within Project Olympia must be supported by an artefact — something built, proved, derived, implemented, or investigated — that could not have been produced without the competence it demonstrates.

---

## Part I — The Fundamental Philosophy of Competence

### The Hierarchy of Competence

There are nine qualitatively distinct levels at which a person can relate to a concept, method, or domain. Each level represents a genuine qualitative change — not merely a quantitative increase in knowledge — in what the person can do with that concept. They are not stages to be traversed once; they are levels at which the Olympian operates in relation to each specific concept they encounter, and the same Olympian will simultaneously operate at different levels across different concepts.

**Level 1 — Knowledge.** The person can state the concept: its name, its definition, and a few associated facts. They can reproduce the statement of a theorem, the definition of a data structure, or the name of a financial instrument. Knowledge without any deeper level is fragile. It cannot survive paraphrase, cannot transfer to novel problems, and fails immediately under pressure to explain rather than recall. Knowledge is necessary but, within Project Olympia, never sufficient.

*Behavioural signature.* The person says: "The Halting Problem is undecidable." They cannot explain what undecidable means, cannot say why this matters, cannot connect it to anything else. This is knowledge.

**Level 2 — Understanding.** The person can explain why the concept has the form it does, what problem it was developed to solve, what assumptions it rests on, and what would be different if those assumptions changed. Understanding is the first level at which the Olympian's engagement with a concept is genuinely active rather than passive. The test of understanding is explanation: can the Olympian explain the concept in their own words, to someone who has not encountered it, without losing essential content?

*Behavioural signature.* The person explains: "The Halting Problem is undecidable because any program that claims to decide it can be used to construct a program that contradicts its own output — the same diagonal argument Cantor used for uncountability." They understand the structure of the argument, not merely its conclusion.

**Level 3 — Application.** The person can apply the concept to solve specific instances of problems. They know when to use the concept, how to instantiate it for particular cases, and how to verify that it has been correctly applied. Application requires recognition of the problem type and mapping of the concept onto it — but this mapping is template-driven: the person applies a known technique to a recognised problem structure.

*Behavioural signature.* Given a new program, the person can explain why deciding its halting behaviour is equivalent to the Halting Problem, reducing it to the known undecidable case.

**Level 4 — Implementation.** The person can realise the concept in a concrete medium — typically code, mathematical derivation, formal proof, or physical construction — and produce a working instantiation that behaves correctly on all specified inputs. Implementation is the first genuinely productive level: it produces something that did not exist before and that has utility independent of the educational exercise. Implementation is also the most reliable test of understanding: every gap in understanding becomes immediately visible as a failure to implement correctly.

*Behavioural signature.* The person implements a Turing machine simulator in C, implements the halting decider, constructs the diagonal program that contradicts it, and demonstrates the contradiction by running the programs.

**Level 5 — Engineering.** The person builds systems — combinations of implemented components — that work correctly under real conditions: at scale, under failure, in the presence of resource constraints, and in interaction with other systems. Engineering requires judgment about design choices, awareness of trade-offs, and the ability to make systems that are not merely correct in isolation but reliable in deployment. Engineering is distinguished from implementation by the concern with the complete system rather than the individual component.

*Behavioural signature.* The person designs and implements a type checker for a programming language that correctly handles all the edge cases of the type system, produces useful error messages, and integrates into a compilation pipeline — going beyond implementing a single component to building a working system.

**Level 6 — Analysis.** The person can examine an existing system, proof, model, or algorithm with the rigour of an expert — identifying its assumptions, its limits, its failure modes, and its relationship to alternatives. Analysis is the capacity to evaluate rather than merely produce. An analyst can read a published proof and identify a gap, examine an algorithm and characterise its worst-case behaviour precisely, or inspect a financial model and enumerate the conditions under which it breaks down.

*Behavioural signature.* The person reads a published paper on a new static analysis algorithm, identifies the classes of programs it correctly analyses, the classes it misses, and the relationship between its approach and existing decidability results.

**Level 7 — Design.** The person can create novel solutions — new algorithms, new proof strategies, new system architectures, new models — in response to problems they have not previously encountered. Design requires sufficient depth across a domain to navigate the solution space intelligently: to know which approaches are likely to be productive, which constraints are binding, and how to compose known elements into new configurations.

*Behavioural signature.* Given a new computational problem, the person designs and proves the correctness of an algorithm for solving it, chooses appropriate data structures, and analyses the complexity, without template-matching to a known algorithm.

**Level 8 — Optimisation.** The person can take an existing correct solution and improve it along one or more dimensions — performance, correctness guarantees, generality, resource efficiency, robustness — with theoretical and empirical justification for the improvement. Optimisation requires the ability to model the behaviour of a system precisely enough to predict the effect of changes before they are made.

*Behavioural signature.* The person identifies the bottleneck in an existing algorithm through theoretical analysis and profiling, implements a more efficient version, proves that it preserves correctness, measures the empirical improvement, and characterises the conditions under which the improvement applies.

**Level 9 — Research.** The person identifies open questions at the frontier of a domain, designs investigations to address them, executes those investigations with appropriate rigour, and reports findings — including negative findings — honestly. Research requires all preceding levels simultaneously: the knowledge to identify what is known, the understanding to see what is not, the implementation and engineering skills to build the apparatus for investigation, the analytical capacity to evaluate findings, and the design capacity to pursue productive approaches.

*Behavioural signature.* The person identifies a class of programs for which existing static analysis algorithms have poor performance, formulates a hypothesis about a structural property that explains this, designs an experiment to test the hypothesis, implements the necessary analysis machinery, runs the experiment, and reports the results with appropriate statistical treatment.

**Level 10 — Original Contribution.** The person produces knowledge that did not previously exist — a new result, a new method, a new system, or a new theoretical framework — that withstands expert scrutiny and advances the frontier of a field. Original contribution is not merely performing research; it is successfully extending the boundary of what humanity knows. It is the horizon toward which every preceding level is oriented.

*Behavioural signature.* The person discovers a new decidable subclass of the Halting Problem, proves its boundaries, implements an algorithm that decides it, and produces a complete paper establishing the result.

**Level 11 — Institutional Mastery.** The person has sustained research-level capability in a domain over a sufficient period that their understanding has become integrated, reflexive, and generative — capable of producing novel insights not as the result of deliberate search but as the natural consequence of deep familiarity with the structure of the domain. Institutional mastery is not a level achieved at a point in time; it is a condition maintained through sustained engagement.

*Behavioural signature.* The person navigates the frontier of a domain with the ease of a native, recognises important problems immediately, generates productive approaches reflexively, and maintains connections to adjacent domains that enable cross-domain insight.

---

### Why the Hierarchy is Qualitative, Not Quantitative

The levels above are not points on a continuous scale. They are qualitatively distinct modes of engagement. A person at Level 4 (Implementation) is not simply someone with more knowledge than a person at Level 2 (Understanding). They have a fundamentally different relationship with the concept — they have been forced to make it concrete, to resolve all ambiguities, to deal with every case. This qualitative change cannot be produced by accumulating more Level 2 activities; it requires a genuinely different activity.

This is why the primary evidence categories in this document are implementation-oriented, research-oriented, and engineering-oriented — not knowledge-retrieval-oriented. An Olympian who can reproduce a definition on demand has demonstrated Level 1. An Olympian who has implemented the mechanism, proved a non-trivial property of it, and built a system that uses it has demonstrated Levels 4, 2–3, and 5 simultaneously. The gap is not quantitative.

---

## Part II — The Universal Competency Framework

### Architecture

The competency framework consists of three components applied uniformly to every concept, method, and discipline within Project Olympia: a capability level descriptor, a behavioural specification for each level, and an evidence requirement for each level. Every claim of competence within the institution is located within this framework.

---

### Capability Levels — Complete Specification

The twelve capability levels described below are the institutional scale. For every concept the Olympian studies, their current capability level can be located on this scale by matching the behavioural specification. No level can be claimed without satisfying the evidence requirement for that level.

---

**Level 0 — Exposure**

*Behavioural definition.* The Olympian has encountered the concept: they know the name, can place it in a general category, and can say approximately what domain it belongs to. They cannot define it precisely, cannot state any non-trivial property, and cannot relate it to other concepts with accuracy.

*Evidence requirement.* None — Exposure is pre-evidential. It is not a claimable competency level. It is the state that immediately precedes engagement with a concept.

*Institutional note.* Exposure is common and acceptable for the vast majority of concepts within the institution's scope. The Olympian has been exposed to more than they will ever master. The value of exposure is awareness: knowing that a concept exists and approximately where to find it.

---

**Level 1 — Recognition**

*Behavioural definition.* The Olympian can correctly identify a concept when it is presented, distinguish it from superficially similar concepts, and state its canonical definition. They can recognise examples and non-examples when presented. They cannot produce the concept spontaneously in a novel context.

*Evidence requirement.* A written definition in the Olympian's own words that is correct, complete, and free of circular reasoning. Correct identification of at least three examples and three non-examples of the concept, with justification.

*Standard for evidence.* The definition must not rely on unexplained technical terms. It must correctly characterise both what the concept is and what it is not. Identification exercises must include genuinely borderline cases.

---

**Level 2 — Understanding**

*Behavioural definition.* The Olympian can explain the concept from first principles: why it has the form it does, what problem it was developed to address, what assumptions it rests on, how it relates to at least three other concepts in the domain, and what would change if one of its defining assumptions were altered.

*Evidence requirement.* A written explanation (at least 500 words) structured as: (1) the problem the concept addresses, (2) the conceptual structure of the solution, (3) the key assumptions, (4) at least three relationships to other concepts, (5) at least one consequence of violating an assumption. The explanation must be written without reference to source materials.

*Standard for evidence.* The explanation must be correct, complete in all essential respects, and comprehensible to someone with the necessary prerequisite knowledge but no prior encounter with the concept. Vagueness at any point in the explanation indicates incomplete understanding at that point.

---

**Level 3 — Application**

*Behavioural definition.* The Olympian can apply the concept to solve specific problems: recognising when the concept is applicable, correctly instantiating it for particular cases, and verifying that the result is correct.

*Evidence requirement.* Correct, complete, and explained solutions to at least five problems of varying structure requiring application of the concept. At least two problems must be of types not previously encountered by the Olympian. All solutions must include verification — a demonstration that the result is correct, not merely plausible.

*Standard for evidence.* Solutions must be original (not reproduced from worked examples), must show all intermediate steps, and must include explicit verification of correctness for each.

---

**Level 4 — Implementation**

*Behavioural definition.* The Olympian can realise the concept concretely: in working code, a complete mathematical proof, a formal derivation, or a physical construction, as appropriate to the domain. The implementation must handle all specified cases correctly and must be verifiable.

*Evidence requirement.* A complete implementation in the appropriate medium, with:
- For software: working code that passes a comprehensive test suite covering normal cases, boundary cases, and edge cases; the test suite is itself an artefact.
- For mathematical proofs: a complete, self-contained proof in standard mathematical form with every step justified.
- For derivations: a complete derivation showing every algebraic or analytical step, with the final result verified against known results or computed independently.

*Standard for evidence.* The implementation must be correct in all cases tested. The test suite must cover cases that the Olympian would not have specifically anticipated — indicating that it was designed to probe rather than confirm. Proofs must have no unjustified steps and no appeals to intuition in place of argument.

---

**Level 5 — Engineering**

*Behavioural definition.* The Olympian can build complete, reliable systems from implemented components — systems that work under real conditions, handle failures gracefully, and make principled trade-off decisions. The engineering level requires the ability to document design decisions, justify the choice among alternatives, and characterise the system's behaviour under a range of operating conditions.

*Evidence requirement.* A complete, working system with:
- Source code in version control with a meaningful commit history.
- Comprehensive test suite including unit, integration, and stress tests.
- Design documentation explaining: the architecture, the trade-offs considered, the alternative approaches rejected and why, the performance characteristics, the failure modes and how they are handled.
- A measured performance characterisation — not a theoretical analysis alone, but actual measurements under specified conditions.

*Standard for evidence.* The system must work correctly under conditions beyond the simplest happy path. The documentation must be sufficient for someone with the prerequisite knowledge to understand every design decision without access to the author. The performance characterisation must compare measured to predicted behaviour.

---

**Level 6 — Analysis**

*Behavioural definition.* The Olympian can rigorously evaluate an existing system, proof, model, or algorithm: identifying its assumptions, characterising its behaviour at its limits, establishing its relationship to alternatives, and identifying specific conditions under which it fails or produces incorrect results.

*Evidence requirement.* A written analysis of a specified artefact (paper, system, algorithm, model) of at least 1,000 words addressing: (1) the assumptions required for correctness, (2) the conditions under which each assumption is violated in practice, (3) the consequences of each violation, (4) the quantitative performance limits, (5) comparison with at least two alternatives, (6) specific improvements that would address identified weaknesses, with justification.

*Standard for evidence.* The analysis must identify genuine limitations, not trivial ones. The comparison with alternatives must be fair and accurate. The proposed improvements must be technically sound.

---

**Level 7 — Design**

*Behavioural definition.* The Olympian can create novel solutions to problems they have not previously encountered: new algorithms, new proof strategies, new architectures, new models, or new methods — designed with awareness of the solution space and with justification for design choices.

*Evidence requirement.* A complete design specification for a novel solution to a specified problem, including:
- Formal specification of the problem.
- Proof or argument of correctness of the proposed solution.
- Complexity or performance analysis.
- Comparison with existing approaches (if any exist).
- Implementation of the design sufficient to verify the key claims.

*Standard for evidence.* The solution must be genuinely novel — not a minor variant of an example the Olympian has previously studied. The correctness argument must be complete. The implementation must produce correct outputs on test cases.

---

**Level 8 — Optimisation**

*Behavioural definition.* The Olympian can take a correct existing solution and produce a measurably improved version along specified dimensions, with theoretical and empirical justification showing that the improvement is genuine, that correctness is preserved, and that the conditions under which the improvement applies are characterised.

*Evidence requirement.* A documented optimisation cycle including:
- The original implementation and its measured performance baseline.
- A theoretical analysis identifying the bottleneck and predicting the improvement.
- The optimised implementation.
- Measured performance of the optimised implementation.
- Verification that correctness is preserved across the complete test suite.
- Characterisation of the conditions under which the improvement applies and those under which it does not.

*Standard for evidence.* The improvement must be real and measured, not estimated. The characterisation of conditions must be precise. Correctness preservation must be verified by test suite, not claimed.

---

**Level 9 — Research**

*Behavioural definition.* The Olympian identifies an open question, designs an investigation to address it, executes the investigation with appropriate rigour, and reports findings honestly — including null or negative results.

*Evidence requirement.* A complete research report structured as: (1) the research question and its motivation, (2) a review of existing work establishing that the question is open, (3) the experimental or theoretical approach, (4) the implementation or derivation machinery, (5) the results with appropriate statistical or mathematical characterisation, (6) honest discussion of limitations and alternative explanations, (7) conclusions and identified next questions.

*Standard for evidence.* The research question must be genuinely open, not a reproduction of a known result. The methodology must be appropriate to the question. The results must be reported with appropriate uncertainty characterisation. The limitations section must be substantive, not perfunctory.

---

**Level 10 — Original Contribution**

*Behavioural definition.* The Olympian produces a result, method, system, or theoretical framework that did not previously exist and that advances the state of knowledge in the relevant domain.

*Evidence requirement.* A complete research manuscript, technical report, or working system presenting the contribution, including: complete statement of the contribution, proof or demonstration of its correctness or validity, comparison establishing its novelty, and either formal peer review or rigorous self-review by an independent application of the analysis standards in Level 6.

*Standard for evidence.* Novelty must be demonstrable by reference to the existing literature. The contribution must withstand rigorous analysis by Level 6 standards applied by the Olympian themselves.

---

**Level 11 — Institutional Mastery**

*Behavioural definition.* The Olympian sustains Level 9–10 capability across a domain over time, with demonstrated ability to navigate the frontier reflexively, generate productive research directions from domain knowledge alone, and maintain connections to adjacent areas.

*Evidence requirement.* A portfolio of at least three Level 9 or Level 10 contributions in the domain, spanning at least two years of engagement, with documented progression of increasing sophistication.

*Standard for evidence.* The contributions must be independent (not all variants of the same approach), must be distributed across the breadth of the domain rather than concentrated in a single niche, and must show increasing sophistication over time.

---

## Part III — Evidence of Mastery: Categories and Standards

### Primary Evidence Categories

Evidence of mastery falls into the following primary categories. Each category has a defined minimum standard that must be met for the evidence to be accepted. Evidence that does not meet its minimum standard does not satisfy the competency claim it is submitted to support.

---

**Category A — Software Systems**

*Definition.* A software system is a collection of code that implements a defined specification, runs correctly on a specified platform, handles all specified cases, and is accompanied by tests, documentation, and version history.

*Minimum standard for acceptance:*
- Source code is in a version control system (Git) with a meaningful commit history. A single commit containing all code does not meet this standard.
- The system compiles or interprets without errors or warnings on a clean environment.
- A test suite exists that covers: normal operation on valid inputs, boundary conditions, invalid inputs, and at least one scenario not anticipated during initial development.
- Documentation covers: what the system does, how to build and run it, how to run the tests, and a description of the architecture and key design decisions.
- The system handles errors gracefully — it does not produce undefined behaviour, crash unexpectedly, or produce incorrect output silently.

*Graduated standard by competency level:*
- Level 4 (Implementation): A single component implementing a specified algorithm or data structure, with a test suite.
- Level 5 (Engineering): A multi-component system integrating several implementations, with architecture documentation and stress tests.
- Level 8 (Optimisation): Paired implementations (original and optimised) with comparative benchmarks and a maintained test suite confirming preserved correctness.
- Level 9 (Research): A research system with a reproducibility specification — a documented procedure allowing the Olympian to regenerate all results from raw inputs.

---

**Category B — Mathematical Proofs**

*Definition.* A mathematical proof is a finite sequence of statements in which every statement is either an accepted axiom, a previously established result, or follows necessarily from previous statements by a named rule of inference.

*Minimum standard for acceptance:*
- Every step is explicitly stated. No steps are elided with "it follows that" or "clearly" unless the justification has been separately established.
- Every definition is stated precisely. Terms are not used with meanings assumed from context.
- Every axiom or previously established result invoked is named and, on first use, cited or stated.
- The scope of each quantifier is unambiguous.
- The proof is presented in a readable form — typeset in LaTeX, or handwritten with sufficient legibility and organisation. Mathematical prose connects the steps into a coherent argument rather than presenting a sequence of equations without explanation.
- The proof is verified: the Olympian has checked every step against the definitions, and the conclusion follows necessarily from the premises.

*Quality classification:*
- **Acceptable:** Correct, complete, and readable. All steps justified. No gaps.
- **Strong:** Correct, complete, readable, and elegant. The approach illuminates why the result is true, not merely that it is.
- **Deficient:** Contains unjustified steps, appeals to intuition without argument, or circular reasoning. Not accepted.

---

**Category C — Mathematical Derivations**

*Definition.* A derivation is a sequence of algebraic, analytical, or computational steps establishing a quantitative result from specified premises.

*Minimum standard for acceptance:*
- Every algebraic step is shown explicitly. No steps are combined unless the combination is trivial (e.g., combining like terms).
- The final result is verified independently — either against a known result, against a numerical computation, or by substituting back into the original expression and confirming identity.
- All intermediate quantities are defined.
- The derivation is typeset or handwritten with sufficient clarity that every step can be checked without ambiguity.

---

**Category D — Simulations**

*Definition.* A simulation is a computational model of a system or process that produces quantitative outputs approximating the behaviour of the modelled system, with characterised accuracy.

*Minimum standard for acceptance:*
- The simulation implements a specified mathematical model exactly as specified.
- The outputs are validated against known analytical results (where available) or against the outputs of a second independent implementation.
- The accuracy of the simulation is characterised: the error relative to the true value (where computable) is measured, and the dependence of error on simulation parameters (step size, number of samples, etc.) is established.
- The simulation is reproducible: given the same random seed and the same parameters, it produces identical outputs.
- The code is documented sufficiently that the mapping from mathematical model to code is unambiguous.

---

**Category E — Engineering Projects**

*Definition.* An engineering project is a complete system built to specified requirements, operating under real constraints, with documented design decisions and measured performance.

*Minimum standard for acceptance:*
- Requirements are stated explicitly at the outset. The system is evaluated against the stated requirements.
- The architecture is documented with sufficient detail to be understood by someone with prerequisite knowledge but no prior exposure to the project.
- All significant design decisions are documented with: the options considered, the criteria used to choose, and the trade-offs accepted.
- Performance is measured under the conditions the system will actually face, not idealised conditions.
- Failure modes are documented: the conditions under which the system fails gracefully, the conditions under which it fails ungracefully, and the mitigations for each.

---

**Category F — AI Models and Experiments**

*Definition.* An AI model or experiment is a complete training and evaluation pipeline that produces a model with characterised performance on a specified task, with all choices justified and all results reproducible.

*Minimum standard for acceptance:*
- The model is trained on a specified dataset. The dataset, the preprocessing steps, and the train/validation/test split are documented and reproducible.
- All hyperparameters are reported. The process by which they were selected is documented.
- The evaluation metric is justified: the Olympian can explain why this metric is appropriate for this task and what its limitations are.
- Results are reported on the held-out test set, not the validation set used for hyperparameter selection.
- A reproducibility specification exists: a documented procedure (preferably a script) that regenerates all reported results from the raw data.
- The model is not merely trained — it is analysed. The Olympian must characterise: when it fails, what patterns it has learned, and how its performance compares to appropriate baselines.

---

**Category G — Economic and Financial Models**

*Definition.* An economic or financial model is a mathematical or computational representation of an economic or financial system, with specified assumptions, calibrated parameters, and characterised outputs.

*Minimum standard for acceptance:*
- The assumptions of the model are stated explicitly and in full.
- The implications of each assumption are noted: what the model cannot capture because of each assumption.
- Parameters are either derived from first principles or calibrated from data. The calibration procedure is documented.
- Model outputs are compared against empirical data where available. The goodness-of-fit is measured and interpreted.
- The model is stress-tested: the Olympian examines model behaviour under extreme parameter values and boundary conditions.
- All computation is reproducible from a documented specification.

---

**Category H — Quantitative Research Reports**

*Definition.* A quantitative research report is a complete, self-contained account of a scientific investigation: question, methodology, data, analysis, results, and discussion.

*Minimum standard for acceptance:*
- The research question is stated precisely. It is distinguishable from questions that have already been answered.
- The methodology section is complete enough for an independent researcher to reproduce the investigation without contacting the author.
- Every statistical claim is supported by an appropriate statistical test with: test statistic, degrees of freedom (where applicable), p-value or confidence interval, and effect size.
- Multiple testing is addressed: where multiple hypotheses are tested, the report explicitly addresses the multiple testing problem and applies an appropriate correction.
- The limitations section addresses: potential sources of bias, the conditions under which the conclusions may not generalise, and the alternative explanations for the results that cannot be ruled out.
- Data and code are provided in a form allowing independent reproduction of all reported results.

---

**Category I — Technical Documentation**

*Definition.* Technical documentation is a written description of a system, algorithm, model, or method sufficient for an independent reader with prerequisite knowledge to understand, use, and evaluate it.

*Minimum standard for acceptance:*
- The document is self-contained given its stated prerequisites.
- Technical terms are defined on first use.
- The document is structured: sections are clearly delimited, the structure is logical, and the reader can locate specific information by section.
- Examples are provided for every non-trivial concept or operation.
- The document is typeset or formatted with sufficient care for comfortable reading. Mathematical content is in LaTeX or equivalent.
- The document is honest about limitations: what the system cannot do, what conditions are required for correct behaviour, what the known failure modes are.

---

**Category J — Literature Reviews**

*Definition.* A literature review is a systematic examination of published research in an area, establishing what is known, what methods have been used, what the open questions are, and how the reviewed work relates to each other.

*Minimum standard for acceptance:*
- The scope of the review is defined explicitly.
- The search methodology is documented: how papers were identified, what databases were searched, what inclusion criteria were applied.
- The review is organised thematically or chronologically, not as a sequence of isolated summaries.
- Each paper reviewed is placed in context: how it relates to preceding work, what it contributes, what its limitations are, and how it has influenced subsequent work.
- The open questions section identifies genuine gaps — not merely the absence of work, but the presence of unanswered questions of identifiable importance.
- All claims about specific papers are accurate. The Olympian is responsible for checking every claim against the primary source.

---

**Category K — Research Replications**

*Definition.* A research replication is an independent implementation of a published result, producing findings that can be compared to the published findings, with documented discrepancies and their explanations.

*Minimum standard for acceptance:*
- The target paper is specified, and the specific claims being replicated are enumerated.
- The implementation is independent — not derived from existing code. All implementation decisions are made from the paper description.
- Every underdocumented implementation detail is noted, and the decision made is documented along with the alternatives considered.
- All reported numerical results are compared to published results. The comparison is quantitative, not qualitative.
- Discrepancies are analysed: whether they are within expected numerical error, attributable to identified implementation differences, or unexplained.
- The replication report is honest: it does not edit out discrepancies or choose favourable metrics post-hoc.

---

## Part IV — Pillar-Specific Standards

### Pillar I — Computer Systems & Programming Languages

#### Competency Expectations

The Olympian's competence in this pillar is assessed across five dimensions: theoretical understanding, implementation capability, systems engineering, performance reasoning, and language command. All five dimensions must be developed; deficiency in any one is a pillar-level deficiency regardless of strength in others.

**Theoretical understanding standards.** The Olympian must be able to: state and prove correctness properties of algorithms and data structures; reason about computational complexity using the formal definitions; demonstrate understanding of computability theory (the Halting Problem, Rice's theorem, and their implications for program analysis); and understand the formal semantics of the programming languages they use.

*Evidence standard:* Written proofs of non-trivial properties of specified algorithms and data structures. Complexity analysis of specified algorithms with formal derivation, not informal argument.

**Implementation capability standards.** The Olympian must implement, from scratch without reference to existing implementations, every major data structure and algorithm in the standard undergraduate curriculum and selected graduate-level algorithms. Implementations must be in the appropriate language for the computational demands of the structure (C or C++ for performance-critical structures, Python acceptable for higher-level algorithms with Python-appropriate complexity).

*Evidence standard:* Each implementation accompanied by a test suite (Category A standard), a complexity analysis (Category C standard), and a short written explanation of the implementation approach and alternatives considered.

**Systems engineering standards.** The Olympian must have built at least one complete system at every level of the computing stack: a user-space application, a library with a well-defined interface, a component interfacing with the OS (using system calls, signals, or the filesystem directly), and a concurrent or distributed component. These are not independent exercises — they must appear in the same project or in a documented sequence of projects of increasing complexity.

*Evidence standard:* Project artefacts at Category E standard. Each project must be accompanied by a reflection document addressing: what was harder than expected, what the implementation revealed about the underlying system, and what would be done differently.

**Performance reasoning standards.** The Olympian must be able to: predict the performance of a specified program on a specified architecture before measuring it; measure actual performance using profiling tools; explain discrepancies between prediction and measurement in terms of specific hardware mechanisms (cache effects, branch misprediction, memory bandwidth saturation, etc.); and propose and implement a targeted optimisation with predicted and measured improvement.

*Evidence standard:* A performance analysis report (Category H standard) for a specified program, including the prediction methodology, the measurement results, the discrepancy analysis, and the optimisation cycle.

**Language command standards.** For each language in the curriculum (C, C++, Rust, Python, Assembly), the Olympian must demonstrate:
- The ability to write idiomatic, correct, readable code without reference to documentation for standard operations.
- Understanding of the language's memory model, concurrency model, and compilation model.
- The ability to identify and explain undefined behaviour, implementation-defined behaviour, and unspecified behaviour (for C and C++).
- For Rust specifically: the ability to satisfy the borrow checker through principled design rather than trial-and-error.

*Evidence standard:* An original non-trivial program in each language that demonstrates idiomatic usage, accompanied by a code review document in which the Olympian identifies every non-obvious decision and justifies it.

---

### Pillar II — Mathematics & Computational Science

#### Competency Expectations

Mathematical competence within Project Olympia is assessed by a single overriding standard: every significant mathematical result used must be understood at the proof level. Using a theorem without being able to prove it is acceptable when the theorem is outside the Olympian's current learning scope; it is not acceptable for theorems within that scope.

**Proof standards.** Every proof produced by the Olympian must meet Category B standard. Additionally: the Olympian must be able to distinguish between a proof that is correct and a proof that is merely plausible. They must be able to read a proposed proof and identify errors, gaps, or unjustified steps. They must be able to construct counterexamples to false conjectures.

*Specific expectations by area:*

- **Linear algebra:** The Olympian can prove the fundamental theorems (rank-nullity, spectral theorem for symmetric matrices, existence of SVD) from the definitions, without reference to the derivation.
- **Real analysis:** The Olympian can produce epsilon-delta proofs of continuity, differentiation, and integration results at the level of Baby Rudin.
- **Measure theory:** The Olympian can prove the dominated convergence theorem and the Radon-Nikodym theorem from the measure-theoretic definitions.
- **Probability:** The Olympian can prove the strong law of large numbers and the central limit theorem (via characteristic functions) in the measure-theoretic framework.
- **Optimisation:** The Olympian can derive KKT conditions from the Lagrangian and prove the relationship between strong duality and constraint qualification.

**Numerical computation standards.** The Olympian must be able to: implement every major numerical method in the curriculum from the algorithm description; characterise the stability and accuracy of the implementation; and diagnose numerical errors using backward error analysis.

*Evidence standard:* For each implemented numerical method, a comparative accuracy analysis measuring the method's error against exact solutions on a range of test problems, with the error characterised as a function of problem parameters.

**Mathematical communication standards.** Mathematical writing must be in LaTeX. Every theorem, definition, and proof must be typeset. The Olympian's mathematical writing must be readable by an independent reader with the prerequisite knowledge — it must not rely on the reader knowing what the author intended.

---

### Pillar III — Artificial Intelligence

#### Competency Expectations

AI competence is assessed across four dimensions: mathematical foundations, algorithmic understanding, implementation capability, and research engagement. The mathematical foundation dimension is shared with Pillar II; its AI-specific application is assessed here.

**Mathematical foundation standards.** The Olympian must be able to derive every major algorithm in the curriculum from its mathematical premises, without reference to standard derivations. This includes: deriving backpropagation through a computational graph defined at the level of the specific network architecture; deriving the ELBO from first principles; deriving the policy gradient theorem from the MDP formalism; and deriving the diffusion model reverse process from the forward process specification.

*Evidence standard:* Written derivations at Category C standard for each algorithm, completed from the specified mathematical premises without reference to existing derivations.

**Implementation standards.** The Olympian must implement, from scratch, each of the following without use of deep learning frameworks (NumPy and standard libraries only): a feedforward network with backpropagation for an arbitrary computation graph; a convolutional layer with forward and backward pass; multi-head attention with scaled dot-product attention; a training loop with a specified optimiser. Subsequently, the same implementations using PyTorch must be verified to produce identical outputs.

*Evidence standard:* Paired implementations (scratch and framework), with a numerical verification that they produce identical outputs (within floating-point tolerance) on identical inputs.

**Research engagement standards.** The Olympian must have: reproduced the key results of at least five significant AI papers (Category K standard); critically evaluated the methodology of at least three papers, identifying specific methodological concerns; and identified at least one open question in a sub-field of AI that they can articulate precisely.

*Evidence standard:* Replication reports at Category K standard; critical evaluations at Category H standard (methodology section).

**AI safety standards.** The Olympian must understand the technical content of AI safety and alignment research at sufficient depth to: describe the mechanistic interpretability approach and implement a simple probing classifier; reproduce a basic adversarial example attack; and explain the RLHF training pipeline from the reward model training through the PPO fine-tuning, with ability to identify the assumptions required for the training to produce the intended outcome.

---

### Pillar IV — Financial Systems & Economics

#### Competency Expectations

Financial and economic competence is assessed as a scientific discipline, not as a practical one. The standard is the same as for any other scientific domain: mathematical rigour, empirical honesty, and recognition of the limits of models.

**Economic theory standards.** The Olympian must be able to: derive consumer demand from utility maximisation, including the Slutsky decomposition; prove the first and second welfare theorems from Arrow-Debreu axioms; and compute Nash equilibria in both pure and mixed strategies for specified games, with derivation.

*Evidence standard:* Written derivations at Category C standard and proofs at Category B standard for each topic.

**Econometrics standards.** The Olympian must be able to: derive the OLS estimator and prove its BLUE property (Gauss-Markov) from first principles; derive the asymptotic distribution of the OLS estimator; implement OLS with heteroscedasticity-robust standard errors from scratch; implement instrumental variables estimation with first-stage F-statistics; and perform a complete cointegration analysis of a specified time series dataset.

*Evidence standard:* Software implementations at Category A standard for each econometric method. For each method, a comparison of the implementation output against a standard statistical software package (R, Stata) on an identical dataset, with any discrepancies explained.

**Financial theory standards.** The Olympian must be able to: derive the Black-Scholes PDE via replication and via risk-neutral pricing; derive the Itô formula for a specified SDE and compute the resulting dynamics; calibrate a specified term structure model to a given yield curve; and compute option prices and greeks using at least three methods (analytical, binomial, Monte Carlo) for the same specification, comparing results.

*Evidence standard:* For derivatives pricing: a comparative pricing report (Category H standard) covering at least three methods, with comparison tables and analysis of sources of discrepancy.

**Honest model assessment standards.** Every financial or economic model produced by the Olympian must include a section explicitly addressing: the conditions under which the model is valid, the empirical violations of its assumptions, and the known cases where the model produces incorrect predictions. Models presented without this section do not meet the pillar standard.

---

### Pillar V — Quantitative Research

#### Competency Expectations

Quantitative research competence is assessed by the standards of scientific practice, not by the standards of financial analysis. The distinction is significant: a financial analyst is assessed on the profitability of their conclusions; a quantitative researcher is assessed on the rigour of their methodology, the honesty of their reporting, and the reproducibility of their findings.

**Scientific methodology standards.** The Olympian must demonstrate in every research report: a precisely stated hypothesis that is falsifiable; an experimental design that tests the hypothesis rather than confirming it; statistical analysis that accounts for multiple testing wherever more than one hypothesis is tested; honest reporting of all results including those that do not support the hypothesis; and an explicit limitations section that is substantive.

*Evidence standard:* Research reports at Category H standard. A research report that reports only positive results, that does not address multiple testing, or that does not include a substantive limitations section does not meet the institutional standard regardless of the quality of the statistical analysis.

**Reproducibility standards.** Every quantitative analysis produced by the Olympian must be fully reproducible. This means: given the raw data and the code, an independent person can regenerate every number in the report. This is not a goal — it is a minimum standard. Analysis that is not reproducible is not accepted as evidence of research competence.

*Evidence standard:* A reproducibility specification (a README or a script) that an independent person can follow to regenerate all reported results. The Olympian must be able to demonstrate that the specification works by running it on a clean environment.

**Statistical inference standards.** Every statistical conclusion must be accompanied by: the appropriate test statistic, its distribution under the null hypothesis, the degrees of freedom, the observed value, the p-value, a confidence interval or credible interval, and an effect size with an interpretation of its practical significance. A p-value without an effect size is not an acceptable statistical conclusion.

**Factor and signal research standards.** When evaluating a financial signal or factor, the Olympian must address: the in-sample period and the out-of-sample period (these must be distinct and the out-of-sample period must not have been used in model selection); the multiple testing correction applied to the t-statistic of the signal; the sensitivity of the result to the choice of evaluation period and evaluation metric; and the economic intuition for why the signal should work, and what market inefficiency or risk premium it reflects.

---

## Part V — Cross-Pillar Competency Standards

### The Integration Imperative

Project Olympia holds that the five pillars are not merely complementary — they are composable. Cross-pillar competency is not the ability to name the connections between pillars; it is the ability to build systems, conduct research, and produce artefacts that simultaneously require genuine competence in multiple pillars and that could not be produced by someone operating in only one.

Cross-pillar competency is therefore assessed by artefacts, not by explanations of connections.

### Levels of Cross-Pillar Integration

**Level 1 — Parallel Engagement.** The Olympian works in two pillars simultaneously but their outputs in each pillar do not depend on each other. This is not cross-pillar integration in the sense the institution values; it is concurrent single-pillar work.

**Level 2 — Pillar Transfer.** The Olympian applies a method developed in one pillar to a problem in another: applying numerical methods from Pillar II to a machine learning problem in Pillar III, or applying statistical methods from Pillar V to a financial dataset in Pillar IV. Transfer requires recognising that a problem in one pillar has the same structure as a problem in another.

*Evidence standard.* A complete artefact demonstrating the transfer, with documentation explaining: the structural analogy between the source problem and the target problem, the translation of the method, and the validation that the transferred method produces correct results in the new context.

**Level 3 — Pillar Composition.** The Olympian builds a system or conducts an investigation in which two or more pillars are not merely used in sequence but are genuinely integrated — where the design of the system requires simultaneous competence in each pillar and the components are not separable.

*Evidence standard.* A complete artefact at Category E standard that demonstrably requires simultaneous competence in each pillar it integrates. The architecture documentation must identify which components require which pillar competencies and explain why the components cannot be separated.

**Level 4 — Full-Pillar Integration.** The Olympian builds a complete system or conducts a complete investigation that simultaneously requires and demonstrates research-level or engineering-level competence in all five pillars.

*Evidence standard.* A complete artefact at Category E or Category H standard, with a cross-pillar competency map identifying: for each significant design or methodological decision, which pillar(s) it draws on, what level of that pillar it requires, and how the decision would change if the Olympian had only shallow rather than deep competence in that pillar.

### Cross-Pillar Artefact Standards

A cross-pillar artefact must meet the following standards in addition to the category standards for its type:

- Every pillar it claims to integrate must contribute substantively to the artefact. Superficial mention of a pillar's vocabulary without genuine deployment of its methods does not constitute integration.
- The quality of the contribution from each pillar must meet at least Level 4 (Implementation) for that pillar, with higher levels expected as the Olympian's overall development advances.
- The integration points — where competencies from different pillars interact — must be explicitly documented and are the primary site of assessment for cross-pillar artefacts.

---

## Part VI — Mastery Gates

### Purpose of Mastery Gates

A mastery gate is a formal checkpoint at which the Olympian demonstrates sufficient capability to justify advancing to more demanding material or more complex integration. Mastery gates are not time-bounded. They are capability-bounded. The gate opens when the capability standard is met, regardless of elapsed time.

### Mastery Gate Structure

Every mastery gate consists of five components:

**1. Required Knowledge.** The set of concepts for which the Olympian must demonstrate at least Level 2 (Understanding) capability. This is assessed through written explanations produced without reference to materials.

**2. Required Skills.** The set of operations, procedures, or techniques for which the Olympian must demonstrate at least Level 3 (Application) or Level 4 (Implementation) capability, as specified. This is assessed through demonstration on novel instances.

**3. Required Artefacts.** The set of Category A–K artefacts that must be complete and meet their minimum standard before the gate can be passed. Artefacts are assessed by the Quality Standards defined in Part VIII.

**4. Required Reasoning.** The ability to produce, on demand, a coherent first-principles justification for specified conclusions within the gate's scope. This is assessed by presenting the Olympian with a scenario and asking for a reasoned analysis — not a recitation of memorised conclusions.

**5. Required Communication.** The ability to produce a clear, accurate, technically complete written account of a specified topic within the gate's scope, structured for an independent reader with the prerequisite knowledge. This is assessed by examining a document produced by the Olympian against the Category I standard.

### Mastery Gate Self-Administration

Since Project Olympia is a single-learner institution, mastery gates are self-administered. Self-administration requires the following protocol to maintain objectivity:

**Step 1 — Cold Reconstruction.** Before reviewing any gate materials, the Olympian writes down, from memory, everything they believe they know about each topic in the gate's scope. This establishes a baseline without contamination from the gate criteria.

**Step 2 — Blind Assessment.** For each required artefact, the Olympian evaluates it against the quality standards as if reviewing it for the first time — applying the minimum standard checklist without foreknowledge of which elements will satisfy it. Where uncertainty exists about whether an element meets the standard, it is treated as deficient.

**Step 3 — Adversarial Probing.** For each required reasoning item, the Olympian generates, in advance, the hardest questions they can imagine being asked — questions they would find hardest to answer correctly. They then answer those questions, not easier ones.

**Step 4 — Independent Verification.** Where possible, at least one artefact per gate is submitted for review by someone with relevant expertise — a collaborator, an online community of practitioners, or a reviewer identified through professional networks. This is not always feasible, but it should be pursued when the opportunity exists.

**Step 5 — Documentation.** The complete gate assessment is documented: the cold reconstruction, the artefact evaluation, the adversarial Q&A, any external review, and the final self-assessment of gate status. This documentation forms part of the institutional record.

---

## Part VII — The Failure Framework

### Philosophical Basis

Failure within Project Olympia is not a terminal judgment. It is diagnostic information. Every failure identifies a specific type of deficiency in a specific area, and every type of deficiency has a specific remediation pathway. The purpose of the failure framework is to transform the experience of not meeting a standard from demoralisation into actionable direction.

### Diagnostic Categories

**Category 1 — Conceptual Misunderstanding**

*Definition.* The Olympian has formed an incorrect model of a concept — a model that produces wrong predictions when applied to novel cases.

*Indicators:*
- Can state the definition correctly but predicts wrong outcomes from it.
- Correct on worked examples but wrong on novel instances with the same structure.
- Explanation contains statements that are mutually inconsistent.
- Cannot produce a counterexample to a stated false claim.

*Remediation pathway:*
1. Identify the specific incorrect prediction: find a case where the Olympian's model and the correct model diverge.
2. Trace the incorrect prediction to the incorrect assumption in the model.
3. Return to the primary source material at the point where the correct concept is first defined.
4. Produce five new worked examples from the corrected model, verifying each.
5. Re-attempt the failed assessment item cold, without review of the assessment.

*Warning.* Conceptual misunderstanding cannot be remediated by re-reading. Re-reading exposes the Olympian to the correct statement again, but if the misunderstanding is formed, the correct statement will be assimilated to the incorrect model. Remediation requires actively using the correct model to produce predictions and checking them, which forces the model to update.

---

**Category 2 — Implementation Deficiency**

*Definition.* The Olympian understands the concept but cannot translate that understanding into a correct, complete implementation.

*Indicators:*
- Can explain the algorithm correctly but the implementation fails on edge cases.
- Implementation works on the examples tested during development but fails on new cases.
- Cannot reproduce the implementation from scratch after a short interval.
- Implementation requires reference to existing code to complete.

*Remediation pathway:*
1. Implement the concept again from scratch, without reference to any previous implementation.
2. Before beginning, write a complete algorithm specification (not code) in precise natural language — every case must be handled.
3. Translate the specification into code, one step at a time, with the specification visible.
4. Write a test suite that covers cases not mentioned in any worked example the Olympian has encountered.
5. Continue until the implementation can be produced from memory without the specification.

---

**Category 3 — Mathematical Weakness**

*Definition.* The Olympian cannot produce the mathematical reasoning required — proofs, derivations, or formal analysis — at the required level of rigour and completeness.

*Subcategories:*
- **3a — Logical gap:** The proof or derivation contains a step that is asserted without justification.
- **3b — Incorrect inference:** The proof or derivation contains a step that does not follow from the premises.
- **3c — Definitional confusion:** The proof or derivation uses a term with an incorrect meaning or switches between definitions.
- **3d — Incomplete case analysis:** The proof handles some cases but not all.

*Remediation by subcategory:*
- 3a: Return to the step where the gap occurs. Prove or derive that step from the preceding steps without any further gaps.
- 3b: Identify the specific inference rule applied and verify that it is valid. If the inference rule itself is not fully understood, return to the logical foundations.
- 3c: Return to the primary definition of the term and rewrite every statement involving it using only the primary definition, not intuitive paraphrase.
- 3d: Enumerate all cases explicitly and verify that the proof handles each.

---

**Category 4 — Engineering Weakness**

*Definition.* The Olympian implements correct algorithms but cannot build systems that work under real conditions.

*Indicators:*
- System works correctly in isolation but fails when components interact.
- System works on small inputs but fails or degrades unacceptably on large inputs.
- System cannot handle errors or unexpected inputs gracefully.
- Design decisions cannot be justified — they were made by trial and error rather than by principled reasoning.

*Remediation pathway:*
1. Specify the exact failure mode: what input or condition causes the failure.
2. Trace the failure to the component responsible.
3. Redesign that component with explicit attention to: the contract it must fulfil, the contracts of the components it depends on, and the error conditions it must handle.
4. Test the redesigned component in isolation and in integration.
5. Document the design reasoning for the redesigned component to the Category I standard.

---

**Category 5 — Reasoning Deficiency**

*Definition.* The Olympian cannot produce sound, complete, first-principles reasoning about a topic — either because the reasoning is circular, because it relies on authority rather than argument, or because it reaches conclusions that do not follow from the premises.

*Indicators:*
- Explanations contain "because that's how it works" or equivalent.
- Arguments appeal to what textbooks say rather than to what the definitions imply.
- Conclusions are stated correctly but the path from premises to conclusion contains gaps.
- Cannot articulate the chain of reasoning that connects premises to conclusions.

*Remediation pathway:*
1. State the premises explicitly.
2. State the conclusion explicitly.
3. Write the complete chain of inference connecting them, one logical step at a time.
4. For each step, verify that it follows from the preceding steps by a named rule of inference.
5. If any step cannot be verified, return to the relevant foundational material.

---

**Category 6 — Research Deficiency**

*Definition.* The Olympian cannot conduct or report scientific investigations at the required standard.

*Subcategories:*
- **6a — Hypothesis deficiency:** The research question is not falsifiable, not precisely stated, or not genuinely open.
- **6b — Methodological deficiency:** The experimental design does not test the hypothesis, introduces confounds, or lacks appropriate controls.
- **6c — Statistical deficiency:** The analysis does not account for multiple testing, misinterprets p-values, reports effect sizes incorrectly, or uses an inappropriate statistical test.
- **6d — Reporting deficiency:** The report does not disclose all results, does not include a substantive limitations section, or is not reproducible.
- **6e — Interpretation deficiency:** The conclusions claim more than the evidence supports, or fail to identify alternative explanations that the evidence cannot rule out.

*Remediation by subcategory:*
- 6a: Restate the research question so that it identifies a specific, measurable outcome that would occur if the hypothesis is true and would not occur if the hypothesis is false.
- 6b: Redesign the experiment with explicit identification of potential confounds and explicit description of how each is controlled.
- 6c: Re-perform the statistical analysis with explicit correction for multiple testing and explicit reporting of effect sizes.
- 6d: Rewrite the report adding all omitted results and a substantive limitations section. Generate a reproducibility script.
- 6e: Rewrite the conclusions section, removing any claim that exceeds what the evidence supports, and adding alternative explanations that cannot be ruled out.

---

**Category 7 — Communication Deficiency**

*Definition.* The Olympian has the competence but cannot communicate it clearly, completely, and correctly in written form.

*Indicators:*
- Technical terms are used without definition or with incorrect definitions.
- Arguments are stated but not explained.
- The document requires the reader to know what the author intended rather than being self-contained.
- Mathematical notation is ambiguous or inconsistent.
- The document structure does not match the logical structure of the content.

*Remediation pathway:*
1. Read the document as if encountering it for the first time, with no knowledge of the author's intent.
2. Mark every sentence that requires information not provided in the document to be understood.
3. Mark every step in every argument that is not supported by the preceding steps.
4. Revise until all markings are resolved.
5. Apply the Feynman Technique: explain the content verbally to an imaginary interlocutor and identify every point where the explanation becomes vague.

---

## Part VIII — Self-Assessment Protocols

### Rationale

Self-assessment in a single-learner institution requires deliberate design to counteract the natural tendency toward lenient evaluation of one's own work. The protocols below are designed to make self-assessment as objective as possible through specific techniques that reduce the assessor's knowledge of the content being assessed.

### Protocol 1 — Blind Reconstruction

*Application.* Used to assess memory and understanding. Not used as the primary evidence category, but used to calibrate confidence in claimed competency levels.

*Procedure:*
1. Select a concept for which the Olympian believes they are at Level 2 (Understanding) or above.
2. Without reference to any materials, write a complete account of the concept from memory: definition, motivation, key properties, relationship to at least three other concepts, and at least one worked example.
3. Compare the written account to the primary source material.
4. For every discrepancy, classify it: (a) minor factual error, (b) structural gap, (c) conceptual error.
5. Each structural gap indicates that the Olympian is at Level 1 (Recognition), not Level 2.
6. Each conceptual error indicates a Category 1 (Conceptual Misunderstanding) deficiency.

---

### Protocol 2 — Implementation Verification

*Application.* Used to assess implementation capability. Applied to every claimed Level 4 or above competency.

*Procedure:*
1. Choose a concept for which the Olympian has produced an implementation.
2. After an interval of at least one week (the longer the better), attempt to reproduce the implementation from scratch without reference to the previous implementation.
3. Upon completion, compare the new implementation to the original.
4. If the new implementation is functionally equivalent: the implementation capability is confirmed.
5. If the new implementation differs significantly: the original was produced by following worked examples rather than from genuine understanding. This is a Category 2 (Implementation Deficiency) flag.

---

### Protocol 3 — Adversarial Self-Questioning

*Application.* Used to assess reasoning depth. Applied to every mastery gate reasoning requirement.

*Procedure:*
1. For the topic being assessed, generate the hardest questions the Olympian can imagine being asked — questions that would require the deepest understanding to answer correctly.
2. The hardest questions are those that: ask for the proof of a theorem the Olympian can state, ask for the failure mode of a method the Olympian can describe, ask for the counterexample to a claim that sounds plausible, or ask for the connection between two concepts that seem unrelated.
3. Answer each question in writing, in full, without reference to materials.
4. Compare the written answers to the primary sources.
5. For every question that could not be answered fully: this identifies a specific area where depth is insufficient.

---

### Protocol 4 — Peer-Quality Documentation Review

*Application.* Used to assess communication capability. Applied to every artefact at Category I standard and every research report at Category H standard.

*Procedure:*
1. After producing a document, read it as if encountering it for the first time.
2. Specifically: pretend that the document was sent by a colleague whose expertise is unknown, and the task is to evaluate whether it meets the institutional standard.
3. Apply the minimum standard checklist for the relevant category.
4. Mark every failure to meet the standard without exception.
5. Every marking is a required revision.

---

### Protocol 5 — Reproducibility Verification

*Application.* Used to assess every quantitative analysis and software system.

*Procedure:*
1. On a clean computing environment (or by clearing all cached outputs), follow the documented reproducibility specification for the artefact.
2. Verify that every reported result is regenerated from the raw inputs.
3. If any result cannot be regenerated: the reproducibility specification is deficient, and the result cannot be accepted as evidence.

---

### Protocol 6 — First-Principles Justification

*Application.* Used to verify that application and implementation capability is grounded in understanding rather than pattern-matching.

*Procedure:*
1. For any result, algorithm, or implementation produced by the Olympian, identify the most fundamental premises from which it can be derived.
2. Derive the result from those premises, step by step, without assuming any intermediate result that has not been separately established.
3. If any intermediate step cannot be derived without consulting external materials: the competency level is lower than claimed, and the specific step that required consultation identifies the gap.

---

## Part IX — Quality Standards

### Definition of Quality

Quality within Project Olympia is not a subjective judgment. Every category of artefact has a defined minimum standard (Part III) and a set of quality dimensions evaluated against the following scale:

- **Does not meet minimum standard.** Not accepted. Identify the specific shortfall. Remediate before resubmission.
- **Meets minimum standard.** Accepted. Identifies the lower bound of acceptable work.
- **Strong.** Correct, complete, clear, and efficient. No gaps, no unnecessary complexity, no unjustified assumptions.
- **Excellent.** Strong plus: illuminates the concept beyond what is required, demonstrates creative or unusually efficient approaches, or reveals connections not visible at the minimum standard level.

The institutional aspiration is Strong as the routine standard and Excellent as the ceiling. Minimum standard is the floor, not the target.

---

### Correctness

*Definition.* An artefact is correct if its outputs, conclusions, or assertions are true given its specified inputs and assumptions.

*Standards:*
- For software: correct means produces the specified output on all inputs in the specified domain, including boundary cases and edge cases.
- For proofs: correct means every step follows necessarily from the preceding steps by a valid rule of inference.
- For derivations: correct means every algebraic step is valid, and the final result is verified against an independent computation.
- For research reports: correct means every statistical claim is supported by the reported analysis, and no conclusion exceeds what the evidence supports.

*Common errors treated as incorrectness (not style issues):*
- A proof step that is plausible but not rigorously justified.
- A statistical claim without an associated test statistic.
- A software system that behaves correctly on easy inputs but incorrectly on edge cases.
- A model output that has not been verified against a known result or independent computation.

---

### Clarity

*Definition.* An artefact achieves clarity when an independent reader with the specified prerequisite knowledge can understand it without assistance from the author.

*Standards:*
- Technical terms are defined on first use.
- Mathematical notation is defined and consistent throughout.
- Arguments are explained, not merely stated.
- Structure is visible: sections, subsections, and paragraphs are organised to reflect the logical structure of the content.
- Examples are provided for every non-trivial concept or operation.
- The reader is never required to know what the author intended.

---

### Reproducibility

*Definition.* An artefact achieves reproducibility when an independent person can regenerate all reported results by following a documented procedure, starting from raw inputs.

*Standards:*
- Software: builds and runs on a clean environment following the documented build procedure.
- Analysis: all numerical results are regenerated by running the documented code on the documented data.
- Experiments: the procedure is described in sufficient detail for an independent person to repeat the experiment and obtain results within the reported confidence intervals.

*Irreproducibility as an automatic disqualification.* Any quantitative analysis that is not reproducible is not accepted as evidence, regardless of its apparent quality.

---

### Maintainability

*Definition.* A software system achieves maintainability when a programmer with the requisite skills and no prior exposure to the system can: understand its architecture, modify a specified component, and verify that the modification does not break existing functionality — all within a reasonable time.

*Standards:*
- Architecture documentation exists and is accurate.
- Component interfaces are defined and documented.
- The test suite covers all major functionality and runs automatically.
- The code is written to be read: comments explain intent and non-obvious decisions, not syntax.
- The commit history is informative: each commit describes a coherent change.

---

### Mathematical Rigour

*Definition.* Mathematical rigour means that every mathematical claim is supported by a valid argument from specified premises, with no unjustified steps and no appeals to intuition in place of argument.

*Standards:*
- No step in a proof or derivation is justified by "obviously," "clearly," or "it can be shown."
- Every quantifier is explicit about its domain.
- Every definition is stated precisely enough to rule out counterexamples.
- The scope of every assumption is clearly delimited.

---

### Scientific Rigour

*Definition.* Scientific rigour means that every empirical claim is supported by evidence appropriate to the type of claim, with appropriate uncertainty characterisation and honest acknowledgment of alternative explanations.

*Standards:*
- Every causal claim is supported by experimental evidence or a justified causal inference methodology, not mere correlation.
- Every statistical claim is accompanied by an effect size and a confidence or credible interval, not a p-value alone.
- Every conclusion explicitly acknowledges the specific conditions under which it may not generalise.
- Negative and null results are reported with the same completeness as positive results.

---

### Research Ethics

*Definition.* Research ethics in this context means the honest, transparent conduct of scientific investigation, without selective reporting, post-hoc rationalisation, or misrepresentation of methods.

*Standards:*
- All results are reported, not only those that support the hypothesis.
- Data and code are preserved and available for independent verification.
- No analysis decisions are made after observing the data without explicit acknowledgment that this occurred (HARKing — Hypothesising After Results are Known — is explicitly flagged and handled appropriately).
- Uncertainty is expressed honestly: the Olympian does not claim more certainty than the evidence supports.
- Errors, when discovered, are acknowledged and corrected rather than concealed.

---

## Part X — Long-Term Evolution of the Standards

### Structural Stability

The assessment framework in this document is designed to remain structurally stable across the full duration of Project Olympia. The twelve competency levels, the primary evidence categories, the quality dimensions, the diagnostic categories, and the self-assessment protocols are the permanent institutional machinery of assessment. They do not require revision as scientific and technological progress changes the content of the five pillars.

What will change, and is expected to change, is the content assessed by this structure: the specific concepts whose implementation is required, the specific papers whose replication is expected, the specific systems whose engineering demonstrates Pillar I competency. The standards document does not enumerate these — that is the function of the Phase Specification and the Olympian Canon. This document defines only the assessment machinery; the Phase Specification and Canon define what is assessed.

### Evolution Principles

When new evidence categories become necessary — because a new type of artefact becomes relevant as scientific practice changes — they are added to Part III following the same structure: definition, minimum standard, and graduated standard by competency level. Existing categories are not modified to accommodate new types of artefact.

When new diagnostic categories become necessary — because a new type of deficiency is identified that does not fit existing categories — they are added to Part VII with the same structure: definition, indicators, and remediation pathway.

When a pillar's frontier advances such that the specific competency expectations in Part IV become outdated — because new mathematical methods, new computational paradigms, or new scientific standards emerge — the pillar-specific standards are updated to reflect the new frontier. The assessment machinery does not change; only the content of what is expected at each level changes.

### Version Control of the Standards

Every revision of this document must be dated, described, and justified. The institutional record must contain the complete history of revisions, the rationale for each, and the date from which each version applies. This is a standards document; its evolution must be as traceable as any other scientific record maintained within Project Olympia.

---

## Closing Statement

This document establishes, completely and without ambiguity, what it means to know something within Project Olympia. Every competency claim must be supported by evidence. Every piece of evidence must meet a defined minimum standard. Every claimed level of capability must be substantiated by the specific behavioural indicators for that level. Every failure to meet a standard must be diagnosed into a specific category and addressed through the specified remediation pathway. Every assessment must be conducted with the objectivity protocols defined in Part VIII.

The standard is high. It is intended to be. An institution that accepts lower evidence — that permits a claim of understanding without requiring demonstration of understanding — does not produce the capability it claims to develop. Project Olympia exists to produce genuine frontier capability, and genuine frontier capability has observable consequences: systems that work, proofs that hold, models that predict, analyses that are reproducible, and investigations that advance what is known. The standards in this document are calibrated to that ambition, and they do not yield to the difficulty of meeting them.

---

*This document constitutes the complete Assessment & Standards Specification of Project Olympia. It supersedes any prior informal standards and applies to every competency claim made within the institution from the date of its adoption.*
