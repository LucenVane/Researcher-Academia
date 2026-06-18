# 3. PROJECT OLYMPIA — PHASE SPECIFICATION

---

## Preamble

This document is the complete Phase Specification of Project Olympia. It transforms the Educational Scope Specification into an executable lifelong educational journey — a precise, dependency-driven, implementation-oriented roadmap from zero prior knowledge to research-frontier capability across all five pillars.

The document is organised into phases. Each phase is not a time-bounded unit but a capability-bounded one. Advancement is determined entirely by demonstrated mastery at each phase's exit requirements. A phase may take weeks or years; the only question the institution asks is whether the Olympian has achieved what the phase requires.

The phases emerge from the dependency graph of knowledge itself. Topics are introduced when their prerequisites are in place and not before. Every phase includes all five pillars where dependencies allow. The ordering is not subject-driven — it does not attempt to complete one pillar before beginning another — it is dependency-driven, allowing knowledge from different pillars to develop in parallel and to reinforce each other from the earliest stages.

Resources are selected by a single criterion: they are the best available treatment of their subject matter, assessed by intellectual depth, pedagogical clarity, and alignment with the first-principles standard Project Olympia requires. Popularity is not a selection criterion. Accessibility to novices is considered only when multiple resources of equal intellectual depth exist.

---

## How to Use This Document

The Olympian reads each phase in full before beginning it. The phase description is itself a learning resource — it provides context, justification, and orientation that accelerates everything that follows. Every resource listed is listed because it is the best available; the Olympian does not substitute resources without serious justification. Every exercise is necessary; none is optional enrichment. Every mastery gate is a hard requirement, not a soft guideline.

Learning methods are integrated throughout each phase. They are not appendices. They describe how the learning activities in that phase should be executed, not merely what should be learned.

---

## Phase 0 — Orientation and Foundations of Foundations

### Purpose

Phase 0 establishes the intellectual identity of the Olympian and the meta-cognitive infrastructure on which all subsequent learning depends. It introduces the practice of rigorous thinking, the habits of first-principles reasoning, and the foundational mathematical and computational vocabulary on which every subsequent phase depends. It also introduces the learner to each of the five pillars at a level of depth sufficient to understand what they are and why they matter, before any of them is studied seriously.

### Rationale

Learning at the depth Project Olympia requires is qualitatively different from ordinary study. It requires the prior development of cognitive infrastructure: the ability to read technical material actively, to maintain a productive relationship with confusion, to implement ideas rather than merely describe them, and to track one's own understanding honestly. These capabilities are not acquired automatically; they must be developed deliberately, and Phase 0 is the phase in which that development begins.

The mathematical content of Phase 0 — arithmetic, basic algebra, and an introduction to mathematical reasoning — is not a concession to beginning from zero. It is the foundation of everything. The Olympian who has not internalised the discipline of mathematical reasoning — who treats symbolic manipulation as mechanical rather than meaningful — will find every subsequent mathematical phase built on sand.

### Entry Requirements

None. This phase is designed for an individual with no prior knowledge of any of the five pillars, no prior experience with formal mathematics, and no prior programming experience.

### Learning Objectives

Upon completing Phase 0, the Olympian will:

- Understand what each of the five pillars is, why it exists, and what makes it worth pursuing to the research frontier.
- Possess functional literacy in basic mathematics: arithmetic, elementary algebra, basic geometry, and the concept of a function.
- Have written and executed their first programs in Python, understanding what a program is and what execution means.
- Have read and written simple mathematical proofs by direct argument.
- Have established a systematic practice of retrieval, spaced repetition, and implementation-based verification of understanding.
- Have a functioning note-taking system, a spaced repetition schedule, and a programming environment.

---

### Topics Covered

#### Pillar I — Computer Systems & Programming Languages

**What a computer is, at first principles.** A computer is a machine that executes a defined sequence of instructions — a program — and produces an output. At its most fundamental level, a computer stores information as sequences of binary digits (bits) — values that are either zero or one — and performs operations on those digits according to a fixed repertoire of instructions. The physical implementation of this is the transistor — a microscopic electronic switch — but the learner need not understand transistors to understand computation. What matters is understanding that a computer's behaviour is completely determined by its instructions and its current state.

**What a program is.** A program is a finite, precisely specified sequence of instructions that, when executed by a computer, produces a defined computation. A program has no ambiguity: the computer executes exactly what it is instructed, nothing more and nothing less.

**Python as a first language.** Python is chosen as the entry programming language for Phase 0 for three reasons: its syntax is relatively close to natural language, its interactive read-evaluate-print loop (REPL) allows immediate experimentation, and it is used extensively throughout every pillar. Python is not a toy language; it is used at the research frontier in every pillar. The learner is not learning a simplified language they will discard.

Topics in Python for Phase 0:
- Installing Python and using the REPL
- Variables and assignment
- Primitive types: integers, floats, strings, booleans
- Arithmetic operators and their precedence
- Boolean expressions and conditional logic: if, elif, else
- Loops: for loops over ranges and sequences, while loops
- Functions: defining, calling, parameters, return values
- Lists: creation, indexing, slicing, appending
- Dictionaries: creation, access, iteration
- Basic input and output: print, input
- Reading error messages and debugging

**What computation means.** The Olympian should develop the mental model that running a program is a precise mechanical process: the computer fetches the next instruction, executes it, updates state, and repeats. Every program the Olympian writes should be understood as a precisely defined process, not a magic spell.

#### Pillar II — Mathematics & Computational Science

**Arithmetic and the number system.** The natural numbers, integers, rational numbers, and real numbers — what they are, how they relate to each other, and why the distinctions matter. Decimal notation, fractions, percentages, ratios, and their interconversion. Prime numbers and integer factorisation.

**Elementary algebra.** Variables and symbolic expressions. Evaluating expressions. Solving linear equations. Solving systems of two linear equations. Quadratic equations and the quadratic formula. Inequalities. Absolute value.

**Functions.** What a function is: a rule that assigns to each input exactly one output. Domain and range. Graphing functions. Linear functions: slope, intercept. Quadratic functions. Exponential functions: the idea of a quantity growing by a fixed factor per time unit. Logarithms as inverses of exponentials.

**Introduction to mathematical reasoning.** What a mathematical statement is. What it means to prove something. Direct proof by a simple example: proving that the sum of two even integers is even. The concept of a counterexample. The concept of a definition. The distinction between a conjecture and a theorem.

**Coordinate geometry.** The Cartesian plane. Plotting points. Distance and midpoint formulas. Equations of lines. Circles.

#### Pillar III — Artificial Intelligence

**What artificial intelligence is, in plain terms.** AI is the study of how to build computational systems that can learn from data, recognise patterns, make decisions, and solve problems that are too complex to solve by explicit programming. The Olympian does not study AI in Phase 0; they understand what it is and why it is worth understanding deeply.

**Introduction to the concept of learning from data.** The idea that a program could improve its performance on a task by experiencing examples of that task — without being explicitly programmed with rules for every case — is the foundational idea of machine learning. Phase 0 introduces this idea conceptually, with no mathematics.

#### Pillar IV — Financial Systems & Economics

**What economics is.** Economics is the study of how individuals, firms, and societies make decisions under scarcity — when they have limited resources and competing uses for them. It is a scientific discipline with mathematical foundations, not merely a collection of business advice.

**What a financial market is.** A financial market is a mechanism for exchanging financial assets — claims on future cash flows — between buyers and sellers. The price of an asset in a competitive market reflects the collective assessment of its value by all participants.

**The concept of price.** A price is information. In a market economy, prices aggregate the dispersed information and preferences of millions of agents into a single number that coordinates their decisions. This idea — that prices are signals, not merely numbers — is one of the most important in economics.

#### Pillar V — Quantitative Research

**What quantitative research is.** Quantitative research is the systematic application of the scientific method to questions that can be addressed through numerical data. It begins with a question, proceeds to hypothesis formation, designs a way to test the hypothesis, collects data, analyses it, and reports findings honestly — including findings that disconfirm the hypothesis.

**The scientific method.** What a hypothesis is. What it means to test a hypothesis. What falsifiability means: a hypothesis is scientific only if an observation could, in principle, disprove it. The distinction between correlation and causation. Why anecdotal evidence is insufficient.

**Introduction to uncertainty.** All scientific claims are probabilistic, not certain. Understanding that uncertainty does not mean ignorance — it means having a principled characterisation of what is known and what is not — is foundational to everything in Pillar V.

---

### Canonical Learning Resources

**Python Programming**
- *Automate the Boring Stuff with Python* — Al Sweigart. Reason: The most accessible introduction to Python programming that immediately demonstrates utility. The learner builds real programs from the first chapter, which is essential for maintaining the implementation standard. Freely available online.
- *Python Documentation — Tutorial* (docs.python.org). Reason: Primary source. The official Python tutorial is clear, precise, and authoritative. Learning to read primary documentation is itself an educational objective.

**Mathematics**
- *Basic Mathematics* — Serge Lang. Reason: Lang was one of the great mathematical expositors of the twentieth century. This book covers pre-calculus mathematics with genuine mathematical rigour — treating the reader as capable of understanding rather than merely calculating. No other pre-calculus text available treats the material with this combination of accessibility and intellectual seriousness.
- Khan Academy (khanacademy.org) — arithmetic through algebra. Reason: For interactive practice and immediate feedback on computational mechanics. Not a substitute for Lang; a complement for drilling calculations.

**Scientific Method**
- *The Logic of Scientific Discovery* — Karl Popper, Chapters 1–4. Reason: The foundational text of scientific epistemology. The learner reads only the first four chapters in Phase 0; the rest is returned to later. Understanding falsificationism before encountering any scientific data is the correct ordering.

**AI Overview**
- *Artificial Intelligence: A Guide for Thinking Humans* — Melanie Mitchell. Reason: The most intellectually honest and philosophically rigorous accessible introduction to AI currently available. It neither oversells nor underdiscounts the field's achievements.

**Economics**
- *The Worldly Philosophers* — Robert Heilbroner, Chapters 1–3. Reason: Provides historical and intellectual context for the development of economic thought without requiring mathematical prerequisites. The Olympian returns to economics proper in Phase 2; this reading provides orientation.

---

### Supplementary Resources

- *How to Prove It: A Structured Approach* — Daniel J. Velleman, Chapter 1 only. Introduces the logic of mathematical statements and the structure of proofs. The full text is a resource for Phase 2; only Chapter 1 belongs to Phase 0.
- *The Pragmatic Programmer* — Hunt and Thomas, Chapters 1–3. Introduces the professional practice of programming and the habits that distinguish competent programmers from novices.

---

### Practical Exercises

1. Write a Python program that takes a number as input and determines whether it is prime. Implement the algorithm from first principles — do not use any library.
2. Write a Python program that computes the first 50 terms of the Fibonacci sequence and stores them in a list.
3. Write a Python program that implements a simple calculator: reads two numbers and an operator, computes the result, and handles division by zero gracefully.
4. Plot the graphs of five different functions on paper: a linear function, a quadratic, an exponential, a logarithm, and an absolute value function. For each, identify domain, range, intercepts, and behaviour as x becomes large positive and large negative.
5. Write three original direct proofs of simple arithmetic facts — for example, that the product of two odd integers is odd — explaining every step in complete sentences.

### Programming Exercises

1. Implement a function that takes a positive integer n and returns the list of all prime numbers up to n (Sieve of Eratosthenes). Verify the result for n = 100 against a known table.
2. Implement a function that solves a quadratic equation ax² + bx + c = 0 and returns the roots (real or complex). Handle the discriminant cases explicitly.
3. Implement a function that takes a list of numbers and returns the mean, median, and mode.
4. Implement a simple text-based guessing game: the program picks a random integer between 1 and 100, the user guesses, and the program responds "too high", "too low", or "correct".

### Mathematical Exercises

1. Solve twenty linear equations, showing all steps.
2. Solve ten systems of two linear equations by substitution and by elimination.
3. Expand and factor ten quadratic expressions.
4. For each of five functions, compute f(0), f(1), f(-1), f(10), and find any zeros.
5. Prove, by direct argument, that if n is an integer, then n² + n is always even.

---

### Scientifically Backed Learning Methods

**Retrieval Practice.** After every study session in Phase 0, the Olympian closes all materials and writes down, from memory, everything they covered that day. Not an outline — actual content: definitions, proofs, code. This exercise, which will feel difficult and uncomfortable, is the primary mechanism of learning. The difficulty is the signal that it is working.

**Spaced Repetition.** The Olympian should use Anki (a flashcard application implementing the SM-2 spaced repetition algorithm) from Day 1 of Phase 0. Every new definition, every new Python construct, every new mathematical fact is added as a flashcard. The daily review of Anki cards is non-negotiable. The system surfaces each card at the moment just before it would be forgotten, which is the optimal time for reinforcement. Ten to twenty minutes of Anki daily is worth more than an hour of re-reading.

**Elaboration.** When the Olympian learns a new concept, they should immediately ask: How does this connect to something I already know? Where have I seen a similar structure before? What would happen if one of the assumptions changed? Elaboration converts isolated facts into networked knowledge.

**Feynman Technique.** For every mathematical concept introduced in Phase 0, the Olympian should attempt to explain it in plain language as if speaking to someone with no mathematical background. Where the explanation becomes vague or uncertain, the vagueness identifies exactly what is not yet understood. The Olympian then returns to the source material specifically to resolve that vagueness.

**Concrete Examples.** Every abstract concept in Phase 0 should be grounded in at least three specific numerical examples worked through completely. Abstraction is built from examples, not the other way around.

---

### Common Misconceptions

**"I understand it if I can follow the steps."** Following a worked example does not constitute understanding. Understanding is the ability to reconstruct the solution to a novel problem from first principles. The test is always: can I do this without looking?

**"Programming is about memorising syntax."** Syntax is the smallest part of programming. Programming is about decomposing problems into precise logical steps and translating those steps into a form a computer can execute. The syntax is learnable in days; the thinking is developed over years.

**"Mathematics is about computing the right answer."** Mathematics is about rigorous reasoning. The computation is secondary to the argument. An answer without a valid justification is not mathematics.

**"The scientific method is a fixed procedure."** The scientific method is a set of principles — testability, falsifiability, honest reporting — not a fixed sequence of steps. It is a discipline of intellectual honesty, not a recipe.

---

### Failure Signals

- The Olympian re-reads the same passages repeatedly without testing themselves. This indicates passive engagement — the most common and most counterproductive learning strategy.
- The Olympian can describe what a function is but cannot produce one when asked. This indicates that vocabulary has been acquired without understanding.
- The Olympian's Python programs work but the Olympian cannot explain, line by line, what each line does. This indicates that programs have been produced by trial and error rather than by design.
- The Olympian feels that mathematical proofs are optional enrichment rather than the primary content. This indicates a misunderstanding of what Project Olympia's mathematical standard requires.

---

### Mastery Gates

The following must be demonstrated before advancing to Phase 1. There is no time requirement; all of these must simply be true.

1. **Python.** The Olympian can write, without reference to any external resource, a complete Python program of at least fifty lines that correctly implements a non-trivial algorithm specified verbally by the Olympian themselves. The program must include functions, conditionals, loops, and data structures.
2. **Algebra.** The Olympian can solve, on paper with no calculator, any linear equation, any system of two linear equations, and any quadratic equation, showing all steps and explaining each step.
3. **Functions.** The Olympian can define a function precisely, graph five different types of function from their equations, and identify domain, range, intercepts, and asymptotes where applicable.
4. **Proof.** The Olympian can write a correct and complete direct proof of a simple arithmetic or algebraic fact, with every step justified.
5. **Methodology.** The Olympian can explain, in precise terms, the distinction between a hypothesis and a theory, the meaning of falsifiability, and the difference between correlation and causation, with an original example for each.
6. **Spaced repetition.** The Olympian has maintained an Anki deck with at least 200 cards covering Phase 0 content and has a daily review practice in place.

### Exit Requirements

All six mastery gates passed. Anki deck established and maintained for at least four weeks. A written reflection of at least 500 words documenting what the Olympian found hardest in Phase 0 and how they resolved each difficulty. A working Python programming environment configured with version control (Git).

---

## Phase 1 — Mathematical Rigour and Computational Thinking

### Purpose

Phase 1 builds the foundational mathematical and computational infrastructure on which every subsequent phase depends. It introduces proof-based mathematics — the rigorous establishment of mathematical truth through logical argument — and develops computational thinking through the study of algorithms, data structures, and their mathematical analysis. It introduces the C programming language, through which the Olympian begins to understand computation at a low level.

By the end of Phase 1, the Olympian thinks mathematically and computationally simultaneously. They write proofs and programs with equal facility and understand the relationship between them.

### Rationale

Every subsequent phase of Project Olympia requires either mathematical maturity — the ability to read, write, and reason with formal mathematical arguments — or computational maturity — the ability to design, implement, and analyse algorithms. Phase 1 develops both simultaneously, because they reinforce each other powerfully. Writing proofs about algorithms makes both the proofs and the algorithms more deeply understood. Implementing mathematical objects in code tests mathematical understanding at a level that pure pen-and-paper work cannot.

The introduction of C at this phase, rather than later, is a deliberate choice. C forces the programmer to think about memory, data representation, and execution in a way that Python abstracts away. The mental model of computation that C requires — explicit memory management, direct address manipulation, the relationship between source code and machine behaviour — is essential for every systems topic in Pillar I, and for understanding the performance behaviour of algorithms in Pillars II and III.

### Entry Requirements

All Phase 0 mastery gates passed. Python programming at the level of Phase 0 exit requirements. Basic algebra and function understanding at the level of Phase 0 exit requirements.

### Learning Objectives

Upon completing Phase 1, the Olympian will:

- Read, write, and verify formal mathematical proofs using direct proof, proof by contradiction, and proof by mathematical induction.
- Understand and apply set theory, functions (in the mathematical sense), and relations formally.
- Implement and analyse algorithms for sorting, searching, and basic data structure operations.
- Use Big-O notation precisely to express and compare the asymptotic complexity of algorithms.
- Write correct, idiomatic C programs involving manual memory management, pointers, and data structures.
- Understand the relationship between source code and machine execution at the level of a C program.
- Understand elementary discrete mathematics: graphs, counting, and combinatorics.
- Understand propositional and predicate logic formally.

---

### Topics Covered

#### Pillar I — Computer Systems & Programming Languages

**The C programming language in depth.**

*Why C.* C is the language in which operating systems, compilers, databases, and runtime systems are written. It exposes the programmer to memory management, pointer arithmetic, and the structure of machine execution in a way that no higher-level language does. Understanding C is prerequisite to understanding how software systems actually work.

*Memory model.* In C, the programmer is responsible for memory. Variables occupy specific addresses in memory. Pointers are variables whose values are addresses. Understanding the relationship between values and addresses is the most important conceptual shift in learning C.

Topics:
- The compilation model: preprocessor, compiler, assembler, linker
- Basic types: char, int, float, double, their sizes and representations
- Operators: arithmetic, relational, logical, bitwise
- Control flow: if/else, switch, for, while, do-while
- Functions: definition, parameters, return values, stack frames
- Pointers: declaration, dereferencing, pointer arithmetic
- Arrays and their relationship to pointers
- Strings as null-terminated character arrays
- Dynamic memory allocation: malloc, calloc, realloc, free
- Structures and unions
- File I/O: fopen, fread, fwrite, fclose
- The C preprocessor: #define, #include, conditional compilation
- Debugging C programs: gdb, valgrind

**Algorithms and Data Structures — Foundations.**

*What an algorithm is.* An algorithm is a finite, precisely specified sequence of steps that, when followed, produces a defined output from a defined input. The study of algorithms concerns which algorithms exist for which problems and how efficient they are.

*Why efficiency matters.* An algorithm that runs in O(n²) time on a million-element input performs a trillion operations; an algorithm that runs in O(n log n) performs roughly twenty million. The difference between a correct but inefficient algorithm and a correct efficient one is not academic — it is the difference between a program that takes a second and one that takes a day.

Topics:
- Big-O notation: formal definition, common complexity classes (O(1), O(log n), O(n), O(n log n), O(n²), O(2^n))
- Arrays: implementation in C, operations, complexity
- Linked lists: singly linked, doubly linked, circular; implementation in C
- Stacks: array-based and linked-list-based; implementation
- Queues: array-based and linked-list-based; implementation
- Hash tables: open addressing, chaining; load factor; collision resolution
- Binary search trees: insertion, deletion, search; BST property; balance
- Heaps: binary heap, heap property, heapify, heap operations
- Sorting: bubble sort, insertion sort, selection sort, merge sort, quicksort, heapsort — full analysis of each
- Binary search
- Introduction to graphs: representations (adjacency list, adjacency matrix), BFS, DFS

#### Pillar II — Mathematics & Computational Science

**Logic and Proof.**

*What a proof is.* A mathematical proof is a finite sequence of statements, each of which follows necessarily from previous statements or from accepted axioms, establishing that a conclusion is true with certainty. Learning to write proofs is learning to argue with complete rigour — to be unable to claim something is true without being able to establish it.

Topics:
- Propositional logic: syntax, semantics, truth tables
- Logical connectives and their properties
- Tautologies and contradictions
- Logical equivalence
- Predicate logic: quantifiers, predicates, domains
- Proof techniques: direct proof, proof by contrapositive, proof by contradiction, proof by cases
- Mathematical induction: weak induction, strong induction, structural induction
- Well-ordering principle and its relationship to induction

**Set Theory.**

*What a set is.* A set is a collection of distinct objects. Set theory provides the foundational language for all of mathematics — functions, relations, numbers, and structures are all defined in terms of sets.

Topics:
- Sets: notation, membership, equality
- Set operations: union, intersection, difference, complement, power set
- Cartesian products
- Cardinality: finite sets, infinite sets, countable sets, Cantor's diagonal argument
- Relations: reflexive, symmetric, transitive, antisymmetric
- Equivalence relations and equivalence classes
- Partial orders and total orders
- Functions: injective (one-to-one), surjective (onto), bijective; composition; inverse

**Combinatorics and Discrete Mathematics.**

Topics:
- Counting principles: addition rule, multiplication rule
- Permutations and combinations
- Binomial theorem
- Pigeonhole principle
- Introduction to graph theory: definitions, paths, cycles, trees, bipartite graphs
- Introduction to number theory: divisibility, GCD, Euclidean algorithm, modular arithmetic, Fermat's little theorem

#### Pillar III — Artificial Intelligence

**Conceptual foundations of machine learning.**

At this phase, the mathematics for serious machine learning study is not yet in place. Phase 1 introduces AI concepts at the level that the Phase 0 and Phase 1 mathematics supports, building intuition for the formal treatment in later phases.

Topics:
- The general framework of supervised learning: training data, hypothesis class, loss function, generalisation
- Linear regression as the simplest model: y = wx + b, minimising sum of squared errors
- The concept of a decision boundary in classification
- The notion of overfitting: why a model that memorises training data may fail on new data
- The concept of a feature and feature engineering
- Simple implementation of linear regression in Python from scratch (no libraries): computing the optimal weights by the normal equations, plotted visually

#### Pillar IV — Financial Systems & Economics

**Economic reasoning from first principles.**

Topics:
- Scarcity and opportunity cost — the concept that every choice has a cost in terms of the best alternative foregone
- Supply and demand: the demand curve, the supply curve, market equilibrium, the effect of shifts in supply and demand
- Elasticity: price elasticity of demand, income elasticity, cross-price elasticity — measuring how sensitive quantity is to price changes
- Consumer surplus and producer surplus — the welfare gains from trade
- Price controls: price ceilings, price floors — effects on markets
- Introduction to firm behaviour: costs, revenues, profit maximisation

**Time value of money.**

*Why money has time value.* A dollar received today is worth more than a dollar received in a year, because the dollar received today can be invested and earn a return. This principle — the time value of money — is the foundation of all financial valuation.

Topics:
- Present value and future value: PV = FV / (1+r)^t
- Net present value (NPV)
- Internal rate of return (IRR)
- Annuities and perpetuities: present value formulas
- Compound interest versus simple interest
- Computing present value in Python from scratch

#### Pillar V — Quantitative Research

**Descriptive statistics and data literacy.**

Topics:
- Data types: numerical (continuous, discrete), categorical (nominal, ordinal)
- Measures of central tendency: mean, median, mode — when to use each
- Measures of spread: range, variance, standard deviation, interquartile range
- Histograms and frequency distributions
- Box plots and their interpretation
- Scatter plots and the intuitive concept of correlation
- The distinction between the sample and the population
- Sources of bias in data collection: selection bias, measurement bias, survivorship bias
- Implementation: computing all descriptive statistics in Python from scratch using only lists — no NumPy, no Pandas

---

### Canonical Learning Resources

**C Programming**
- *The C Programming Language* — Kernighan and Ritchie (K&R), 2nd edition. Reason: This is the definitive reference for C, written by the language's creators. Every C programmer must read it. It is extraordinarily concise; every sentence contains information. The exercises are essential. No modern tutorial matches its precision and authority.
- *C Programming: A Modern Approach* — K.N. King. Reason: A more pedagogically structured companion to K&R. King provides the explicit explanation that K&R assumes; reading them together gives complete coverage.

**Algorithms and Data Structures**
- *Introduction to Algorithms* (CLRS) — Cormen, Leiserson, Rivest, Stein, 4th edition. Reason: The standard reference for algorithms. Its coverage of analysis, correctness, and design is unmatched. The Olympian reads the first four parts in Phase 1. This is a reference text, not a tutorial; it rewards careful study rather than rapid reading.
- MIT OpenCourseWare 6.006 *Introduction to Algorithms* (lecture notes and problem sets). Reason: Provides the pedagogical structure that CLRS assumes. The problem sets are well-designed and correspond directly to CLRS content.

**Mathematics — Proof and Logic**
- *How to Prove It: A Structured Approach* — Daniel J. Velleman, 3rd edition. Reason: The best available introduction to mathematical proof for a complete beginner. Velleman builds from propositional logic through set theory to mathematical induction with exceptional clarity. Every exercise should be completed.
- *Book of Proof* — Richard Hammack. Reason: Freely available, excellent supplementary treatment. Particularly good on quantifiers and proof by induction.

**Discrete Mathematics**
- *Discrete Mathematics and Its Applications* — Kenneth Rosen, 8th edition. Reason: The most comprehensive treatment of discrete mathematics at the introductory level. Rosen covers logic, sets, algorithms, number theory, combinatorics, and graphs with consistent depth and extensive exercises. Not a beautiful book, but a thorough one.
- *Mathematics for Computer Science* — Leighton and Meyer (MIT OCW, freely available). Reason: More mathematically sophisticated than Rosen and specifically oriented toward computer science applications. Contains some of the best problem sets available for this material.

**Economics**
- *Principles of Economics* — N. Gregory Mankiw, Chapters 1–10. Reason: The most widely used introductory economics text, which is not a recommendation in itself — but Mankiw's treatment of supply and demand, elasticity, and basic market analysis is precise and well-organised. The Olympian reads only the microeconomic fundamentals in Phase 1.

**Statistics**
- *Statistics* — Freedman, Pisani, and Purves, 4th edition. Reason: The best introductory statistics text available for developing genuine statistical intuition rather than mechanical technique. Its emphasis on what statistics can and cannot tell you, and its persistent attention to the gap between data and conclusion, is exactly the mindset Project Olympia requires.

---

### Research Papers

None required in Phase 1. The mathematical and computational foundations of this phase are classical and do not require engagement with primary research literature. Research papers are introduced progressively from Phase 3 onward.

---

### Programming Exercises

1. Implement, in C, a singly linked list with insert, delete, and search operations. Test with at least twenty operations and verify the list state after each.
2. Implement, in C, a hash table with open addressing (linear probing). Handle collisions correctly. Verify with a test suite covering insertions, lookups, deletions, and full-table behaviour.
3. Implement, in C, merge sort and quicksort. Sort arrays of 10, 100, 1,000, and 10,000 integers. Measure and record the time taken for each. Plot the relationship between input size and time.
4. Implement, in Python, linear regression from scratch using only built-in Python (no NumPy). Generate synthetic data (y = 3x + 2 + noise), fit the model by the normal equations, and plot fitted versus actual values.
5. Implement, in Python, all basic descriptive statistics from scratch for a dataset of at least 100 numbers. Verify results against hand calculations for a small subset.

### Mathematical Exercises

1. Write twenty proofs: five by direct argument, five by contradiction, five by induction, five by contrapositive. All twenty should be original problems, not textbook problems.
2. Prove that there are infinitely many prime numbers (Euclid's proof). Write the complete proof in standard mathematical form.
3. Prove that √2 is irrational. Write the complete proof in standard mathematical form.
4. For each of the five sorting algorithms implemented in programming exercises, write a complete analysis of best-case, average-case, and worst-case time complexity, with proofs.
5. Prove by induction that the sum of the first n positive integers equals n(n+1)/2.
6. Compute by hand the GCD of each of five pairs of large integers using the Euclidean algorithm, showing all steps.

### Mathematical Investigations

1. Investigate the growth rates of the complexity classes O(log n), O(n), O(n log n), O(n²), O(n³), O(2^n) by computing their values at n = 10, 100, 1000, 10000 and producing a table. Write a one-page analysis of what this implies for algorithm selection.
2. Investigate the Fibonacci sequence: prove by induction that Fibonacci numbers satisfy F(n) = F(n-1) + F(n-2), derive the closed-form expression (Binet's formula), and implement both the recursive and the closed-form version in Python, comparing their efficiency.

---

### Scientifically Backed Learning Methods

**Interleaving.** Phase 1 deliberately mixes mathematics and programming exercises. The Olympian should not study mathematics for a week and then programming for a week. They should alternate: a proof-writing session, then a C programming session, then a discrete mathematics session, then an algorithms analysis session. Interleaving feels harder than blocking — performance during practice is lower — but retention and transfer are substantially higher.

**Self-Explanation.** For every step in every proof and every function in every program, the Olympian should be able to explain in plain language why that step or function is there. Reading a proof and following its logic is not sufficient; the Olympian must be able to reconstruct the motivation for each step from scratch. Writing marginal annotations in proof workbooks that explain each step in natural language is a direct implementation of self-explanation.

**Dual Coding.** Mathematical concepts benefit from visual representation. Every graph in the discrete mathematics syllabus should be drawn by hand. Every recursion in an algorithm should be traced as a tree. Every data structure operation should be drawn step by step. Diagrams in one's own hand are retained far more effectively than those reproduced from books.

**SQ3R (Survey, Question, Read, Recite, Review).** Before reading any chapter of CLRS or Velleman, the Olympian should: Survey — read headings and summary to understand the structure; Question — convert each heading into a question to answer; Read — read carefully with the questions in mind; Recite — close the book and answer the questions from memory; Review — return to the text to check and correct.

**Cornell Note-Taking.** For all Phase 1 lectures and textbook readings, the Olympian should use Cornell format: a narrow left column for questions and keywords, a wide right column for notes, and a bottom section for summaries. After each session, the left column should be filled with questions that the right column answers. The bottom summary should be written from memory. This format converts notes from a passive record into an active retrieval tool.

---

### Engineering Projects

**Project 1.1 — C Data Structures Library.** Build a complete C library containing: dynamic array, singly linked list, doubly linked list, stack, queue, hash table (separate chaining), binary search tree, and binary heap. Each structure should have a consistent interface (create, destroy, insert, delete, search, iterate). Write a test suite that exercises every operation. Document every function with a comment describing inputs, outputs, and invariants. *Purpose:* Forces deep engagement with C memory management, pointer manipulation, and interface design. Demonstrates that data structures are not abstractions but concrete implementations.

**Project 1.2 — Sorting Algorithm Visualiser.** Build a Python program that visualises the execution of bubble sort, insertion sort, merge sort, and quicksort on an array, printing the array state after every comparison or swap. Then measure actual runtime on inputs of sizes 100, 1000, 10000, and produce a plot comparing measured runtimes to theoretical complexity predictions. *Purpose:* Makes algorithmic complexity concrete and testable. Builds the habit of verifying theoretical predictions empirically.

---

### Cross-Pillar Integration

Phase 1 begins the practice of cross-pillar thinking:

- Implement the time-value-of-money calculations (Pillar IV) as C functions with proper memory management, and verify them with unit tests. This demonstrates that financial calculations are computations subject to the same engineering discipline as any other program.
- Represent a supply-and-demand equilibrium as a system of two linear equations (Pillar IV + Pillar II) and solve it algebraically and computationally.
- Implement the descriptive statistics (Pillar V) in C as a library with the same interface discipline as Project 1.1.

---

### Required Artefacts

1. Completed C Data Structures Library (Project 1.1) with test suite and documentation.
2. Completed Sorting Algorithm Visualiser with timing report (Project 1.2).
3. Written proof notebook containing all 20 mathematical proofs with self-assessed corrections.
4. Python linear regression implementation with generated data and plots.
5. Complexity analysis report for all sorting algorithms with proofs.
6. Anki deck expanded to at least 500 cards covering Phase 1 content.

---

### Mastery Gates

1. **C.** The Olympian can write, from scratch with no reference materials, a correct implementation of a hash table with open addressing in C, including insertion, lookup, deletion, and resize when load factor exceeds 0.75. The implementation must compile without warnings and pass a provided test suite.
2. **Algorithms.** The Olympian can, given any two sorting algorithms, analyse and compare their time and space complexity in all three cases, and explain which is preferable for specified input characteristics, with complete justification.
3. **Proof.** The Olympian can, given any simple statement about integers, sets, or functions, construct a valid proof using the appropriate technique. The proof must be correct, complete, and written in standard mathematical form.
4. **Discrete mathematics.** The Olympian can solve any problem from the standard introductory discrete mathematics curriculum — combinatorics, number theory, graph theory, logic — demonstrating the relevant proof or calculation in full.
5. **Economics.** The Olympian can analyse the effect of any supply or demand shock on market equilibrium price and quantity, producing a correct diagram and written analysis.
6. **Statistics.** The Olympian can compute and correctly interpret all standard descriptive statistics for any dataset, explaining the choice of each measure and its limitations.

### Exit Requirements

All six mastery gates passed. Project 1.1 library completed, documented, and passing all tests. Project 1.2 completed with written analysis of timing results. All 20 mathematical proofs written and verified. Written reflection of at least 1,000 words addressing: the most common C programming errors encountered, how they were diagnosed and resolved, and what they reveal about the machine execution model.

---

## Phase 2 — Mathematical Foundations for Science and Computing

### Purpose

Phase 2 builds the core mathematical machinery on which every quantitative discipline in Project Olympia depends: linear algebra, calculus, and probability. These are not merely tools to be learned for their use in other subjects — they are independent intellectual achievements of the highest order, and Phase 2 pursues them as such. By the end of Phase 2, the Olympian possesses the mathematical foundation required to study machine learning, numerical methods, statistics, stochastic processes, and financial mathematics seriously.

### Rationale

Linear algebra, calculus, and probability are the three pillars of the mathematical infrastructure of computational science and quantitative research. They are introduced together in Phase 2 — not sequentially — because they mutually reinforce each other. The geometry of linear algebra clarifies the meaning of derivatives. Probability theory requires both calculus (for continuous distributions) and linear algebra (for covariance matrices and change of basis). Studying them in parallel builds the connections between them from the beginning.

This phase is mathematically demanding. The standard required — proof-level understanding with implementation capability — is high. The Olympian should expect Phase 2 to be the most technically demanding phase so far, and should resist the temptation to move through it quickly. A shallow understanding of linear algebra and calculus creates compounding deficits in every subsequent phase.

### Entry Requirements

All Phase 1 mastery gates passed. Proof-writing at the level of Phase 1 exit requirements. C and Python programming at Phase 1 levels.

### Learning Objectives

Upon completing Phase 2, the Olympian will:

- Understand and operate with vectors and matrices in n dimensions, proving key properties from the definitions.
- Compute and interpret eigenvalues, eigenvectors, and singular value decompositions.
- Understand continuity, differentiability, and integration rigorously at the level of epsilon-delta proofs.
- Compute derivatives and integrals of functions of one and multiple variables.
- Understand and apply the rules of probability to compute distributions, expectations, variances, and conditional probabilities.
- Implement linear algebra operations, numerical differentiation, numerical integration, and random variable simulation in Python using NumPy, while understanding what NumPy is doing internally.
- Apply these mathematical tools to preliminary machine learning, finance, and statistics problems.

---

### Topics Covered

#### Pillar II — Mathematics & Computational Science

**Linear Algebra.**

*What linear algebra is.* Linear algebra is the mathematical study of vector spaces — structured collections of objects that can be added together and scaled by numbers — and of the linear transformations between them. It is the language in which neural networks, principal component analysis, quantum mechanics, and differential equations are all expressed.

Topics in depth:
- Vectors in R^n: geometric and algebraic interpretations; addition, scalar multiplication
- Dot product and its geometric interpretation: angle, projection
- Norms: L1, L2, Lp, infinity norm
- Matrix-vector multiplication as linear transformation
- Matrix-matrix multiplication: definition and geometric interpretation
- Special matrices: identity, diagonal, symmetric, orthogonal, triangular
- Systems of linear equations: matrix form Ax = b
- Gaussian elimination with partial pivoting: row reduction to RREF
- Row echelon form, reduced row echelon form
- Solution sets: unique solution, no solution, infinitely many solutions
- Linear independence: definition, testing, relationship to determinants
- Span, basis, dimension
- Null space, column space, row space; rank-nullity theorem
- Determinants: definition (Leibniz formula), cofactor expansion, properties, geometric interpretation as signed volume
- Invertibility conditions: equivalent characterisations
- LU decomposition: factoring A = LU via Gaussian elimination
- Inner product spaces: definition, Cauchy-Schwarz inequality, orthogonality
- Gram-Schmidt orthogonalisation
- QR decomposition via Gram-Schmidt
- Eigenvalues and eigenvectors: definition, characteristic polynomial, computation
- Diagonalisation: when possible, how to perform
- Symmetric matrices: real eigenvalues, orthogonal diagonalisation
- Spectral theorem for symmetric matrices
- Positive definite matrices: definition, tests, meaning
- Singular Value Decomposition (SVD): statement, computation, geometric interpretation, applications

**Multivariable Calculus.**

*What calculus is.* Calculus is the mathematical study of continuous change. Differential calculus studies rates of change; integral calculus studies accumulation. Together they provide the mathematical language for describing physical processes, optimising functions, and understanding how systems evolve.

Topics:
- Limits: intuitive definition, formal epsilon-delta definition, limit laws
- Continuity: definition, properties, the intermediate value theorem
- Derivatives of one-variable functions: definition as limit, geometric interpretation as tangent
- Differentiation rules: sum, product, quotient, chain
- Derivatives of standard functions: polynomials, exponentials, logarithms, trigonometric
- Higher derivatives, Taylor's theorem, Taylor series
- Optimisation in one variable: critical points, first and second derivative tests
- Integration: Riemann sum definition, fundamental theorem of calculus (both parts), with proofs
- Integration techniques: substitution, integration by parts, partial fractions
- Functions of multiple variables: partial derivatives, gradient vector
- Directional derivatives and their relationship to the gradient
- Jacobian matrix
- Chain rule for multivariable functions
- Critical points of multivariable functions: Hessian matrix, second-order conditions
- Lagrange multipliers for constrained optimisation
- Double and triple integrals: Fubini's theorem, change of variables

**Probability Theory.**

*What probability is.* Probability theory is the mathematical framework for reasoning about uncertain outcomes. It provides the language for expressing what we know and do not know about random phenomena, and the tools for deriving consequences of probabilistic assumptions.

Topics:
- Sample spaces, events, probability axioms (Kolmogorov)
- Probability rules: complement, union, conditional probability
- Bayes' theorem: statement, proof, applications
- Independence: definition, relationship to conditional probability
- Discrete random variables: definition, PMF, CDF
- Expected value and variance: definition, properties, linearity of expectation
- Common discrete distributions: Bernoulli, binomial, geometric, Poisson
- Continuous random variables: PDF, CDF, their relationship
- Common continuous distributions: uniform, exponential, normal (Gaussian)
- The normal distribution: properties, standard normal, standardisation, 68-95-99.7 rule
- Joint distributions: joint PMF/PDF, marginal distributions, independence
- Covariance and correlation: definitions, properties, matrix form
- Law of total expectation, law of total variance
- Moment generating functions: definition, properties, use in computing moments
- Central limit theorem: statement, intuition, simulation
- Law of large numbers: weak form, intuition

#### Pillar I — Computer Systems & Programming Languages

**NumPy and Numerical Computing.**

*What NumPy is.* NumPy is a Python library providing efficient multi-dimensional array operations implemented in C. Understanding NumPy requires understanding the data representation it uses (contiguous memory blocks, strides) and the vectorised operation model it exposes (applying operations to entire arrays rather than element by element in Python loops). NumPy operations are orders of magnitude faster than equivalent Python loops because they execute compiled C code.

Topics:
- NumPy arrays: creation, shape, dtype, memory layout (C vs Fortran order, strides)
- Array operations: element-wise arithmetic, broadcasting
- Linear algebra operations: np.dot, np.linalg.inv, np.linalg.eig, np.linalg.svd
- Indexing and slicing: basic, fancy, boolean
- Vectorisation versus Python loops: measuring the performance difference
- Random number generation: np.random
- Writing numerical algorithms in NumPy efficiently
- Introduction to matplotlib for plotting

**Introduction to Computer Architecture (Conceptual).**

Topics (conceptual, no implementation yet):
- The relationship between Python → bytecode → C extensions → machine code
- Why NumPy is fast: C implementation, BLAS libraries, SIMD instructions
- Memory layout and its effect on computation speed
- What a cache is and why cache-friendly data access matters
- Introduction to the concept of hardware accelerators

#### Pillar III — Artificial Intelligence

**Linear Models for Machine Learning.**

With linear algebra and calculus now available, the Olympian can treat linear models rigorously.

Topics:
- Linear regression: normal equations derivation, geometric interpretation as projection, probabilistic interpretation (maximum likelihood under Gaussian noise)
- Gradient descent: derivation, convergence, step size selection
- Logistic regression: sigmoid function, cross-entropy loss, gradient computation
- Multi-class logistic regression: softmax function
- Regularisation: L2 (ridge) and L1 (lasso), geometric interpretation
- The bias-variance trade-off: mathematical decomposition, implications
- Implementation: all models implemented from scratch in NumPy, then verified against sklearn

**Probabilistic Foundations.**

Topics:
- Maximum likelihood estimation: definition, derivation for Bernoulli and Gaussian models
- Bayesian interpretation of regularisation: L2 as Gaussian prior, L1 as Laplace prior
- Naive Bayes classifier: derivation, assumptions, implementation
- Introduction to Gaussian distributions in multiple dimensions: multivariate Gaussian, covariance matrix, elliptical contours

#### Pillar IV — Financial Systems & Economics

**Mathematical Finance Foundations.**

Topics:
- Expected return and variance of a portfolio: mathematical derivation
- Covariance between asset returns
- Portfolio diversification: why combining assets reduces variance
- Two-asset portfolio frontier: mathematical derivation
- Introduction to the normal distribution in finance: returns as approximately normal (with critique)
- Time value of money revisited: continuous compounding, e^(rt)
- Introduction to Brownian motion: the idea of a random walk in continuous time

#### Pillar V — Quantitative Research

**Introduction to Statistical Inference.**

Topics:
- Sampling distributions: the distribution of sample statistics across repeated samples
- The sampling distribution of the mean: derivation using CLT
- Standard error: definition, interpretation
- Confidence intervals: construction for the mean (known and unknown variance)
- Hypothesis testing: null hypothesis, alternative hypothesis, test statistic, p-value
- z-test, t-test: derivation and application
- Type I and Type II errors: definitions, trade-offs
- Statistical power: definition, determinants, power calculations
- The p-value misinterpretation: what a p-value does and does not tell you

---

### Canonical Learning Resources

**Linear Algebra**
- *Introduction to Linear Algebra* — Gilbert Strang, 5th edition. Reason: Strang's geometric intuition for linear algebra is unmatched. His ability to make abstract structures visually clear without sacrificing mathematical content makes this the best first serious treatment. MIT 18.06 lectures (freely available on OCW and MIT OpenCourseWare) must be watched alongside the book — they are among the best mathematics lectures available online.
- *Linear Algebra Done Right* — Sheldon Axler, 4th edition. Reason: Axler's determinant-last approach develops linear algebra on a foundation of linear maps and vector spaces, providing the rigorous structural understanding that Strang's computational approach complements. Both books are required: Strang for geometric intuition, Axler for mathematical rigour.

**Calculus**
- *Calculus* — Michael Spivak, 4th edition. Reason: Spivak is the only calculus text that teaches calculus as a mathematical discipline — developing everything from epsilon-delta definitions through careful proofs. It is significantly harder than standard calculus texts and substantially more rewarding. Every subsequent phase that uses calculus benefits from the rigour developed here.
- *Multivariable Calculus* — James Stewart, 8th edition, Chapters 12–16. Reason: After Spivak for single-variable rigour, Stewart's multivariable treatment provides the systematic coverage needed. Not rigorous at Spivak's level, but geometrically clear.

**Probability**
- *Introduction to Probability* — Blitzstein and Hwang (Stat110). Reason: The best available introduction to probability that combines mathematical rigour, intuitive explanation, and a genuine feeling for probabilistic reasoning. The Harvard Stat110 lectures (freely available on YouTube) are exceptional. This is one of the most important resources in Phase 2.
- *Probability and Statistics* — DeGroot and Schervish, 4th edition. Reason: Provides the statistical inference content missing from Blitzstein, with the mathematical rigour Phase 2 requires. Chapters 1–7 cover the Phase 2 probability content in depth.

**Numerical Computing**
- *Numerical Python* — Robert Johansson, 2nd edition. Reason: The most systematic treatment of scientific computing with NumPy and SciPy. Chapters 1–5 cover Phase 2 content; later chapters are returned to in subsequent phases.
- NumPy documentation (numpy.org/doc). Reason: Primary source. The Olympian should read the NumPy user guide and reference for every function they use.

---

### Seminal Papers

1. **Eckart, C. & Young, G. (1936).** "The approximation of one matrix by another of lower rank." *Psychometrika.* — The original proof that the best rank-k approximation of a matrix (in Frobenius norm) is given by the truncated SVD. Reading this paper connects the mathematical result to its history.
2. **Pearson, K. (1901).** "On lines and planes of closest fit to systems of points in space." *Philosophical Magazine.* — The original PCA paper. Reading Pearson's original derivation connects modern dimensionality reduction to its foundations.

---

### Programming Exercises

1. Implement from scratch in Python (using only NumPy for array storage): Gaussian elimination with partial pivoting, LU decomposition, QR decomposition via Gram-Schmidt, and SVD computation via the eigenvalue method. Verify each against NumPy's implementations.
2. Implement gradient descent for linear regression and logistic regression from scratch in NumPy. Apply to synthetic datasets, measuring convergence for different learning rates.
3. Implement Monte Carlo estimation of π: scatter random points uniformly in a unit square, estimate π as 4 × (fraction inside unit circle). Measure accuracy as a function of sample size. Plot the estimate and its confidence interval.
4. Implement a simulation of the central limit theorem: generate samples from binomial, exponential, and uniform distributions; compute sample means for increasing sample sizes; show empirically that the distribution of sample means converges to normal.

### Mathematical Exercises

1. For each of ten specified matrices: compute determinant, trace, rank, eigenvalues, eigenvectors, and SVD. Verify all results both by hand (for small matrices) and by code (for larger).
2. Prove the rank-nullity theorem from the definitions.
3. Prove that the SVD of any matrix exists (using the spectral theorem for A^T A).
4. Prove the fundamental theorem of calculus, both parts, from the epsilon-delta definition of the integral.
5. Prove Bayes' theorem from the definition of conditional probability. Apply it to five specific problems from the Blitzstein text.
6. Derive the maximum likelihood estimator for the mean and variance of a Gaussian distribution.
7. Prove that the sample mean is an unbiased estimator of the population mean.

---

### Engineering Projects

**Project 2.1 — Linear Algebra Library.** Implement a complete linear algebra library in Python (without NumPy): vectors, matrices, addition, multiplication, transpose, determinant (Sarrus for 3×3, cofactor expansion for n×n), Gaussian elimination, LU decomposition. The library must handle arbitrary dimensions. Write a comprehensive test suite. Then compare the performance of each operation to the equivalent NumPy operation and explain the difference. *Purpose:* Establishes that linear algebra operations are concrete computations with specific costs, not abstract operations.

**Project 2.2 — Statistical Testing Framework.** Build a Python framework that: loads a dataset from a CSV file, computes all descriptive statistics, generates histograms and Q-Q plots, performs t-tests and z-tests against specified hypotheses, computes confidence intervals, and generates a readable summary report. Apply to three real datasets (freely available financial, biological, and physical datasets). *Purpose:* Unifies statistical inference theory with implementation and creates a tool that will be reused in Pillar V projects throughout subsequent phases.

**Project 2.3 — Linear Regression System.** Build a complete linear regression system from scratch in NumPy: ordinary least squares via normal equations, OLS via gradient descent (comparing convergence), ridge regression, LASSO with coordinate descent, cross-validation for hyperparameter selection, and residual analysis plots. Apply to a real financial dataset (e.g., predicting stock returns from features). *Purpose:* Connects machine learning, statistics, linear algebra, and finance in a single unified project.

---

### Cross-Pillar Integration

- **Pillar II + Pillar III:** All machine learning models in Phase 2 should be derived mathematically (Pillar II) before being implemented computationally (Pillar I/III). The derivation and the implementation should be understood as two facets of the same thing.
- **Pillar II + Pillar IV:** Portfolio variance is a quadratic form — it is computed as w^T Σ w, where w is a vector of portfolio weights and Σ is the covariance matrix of returns. Derive this expression, implement it in NumPy, and compute the minimum variance portfolio weights using constrained optimisation.
- **Pillar II + Pillar V:** Every statistical test should be derived mathematically — the Olympian should not use a statistical test whose distribution they cannot derive. Derive the t-distribution as the ratio of a standard normal to the square root of a chi-squared divided by its degrees of freedom.

---

### Mastery Gates

1. **Linear algebra.** Given any matrix A, the Olympian can compute (by hand for 3×3, by code for larger): rank, null space basis, column space basis, determinant, eigenvalues, eigenvectors, and SVD. For each computation, the Olympian can state the relevant theorem and sketch its proof.
2. **Calculus.** The Olympian can find the maximum or minimum of any twice-differentiable function of two variables subject to one equality constraint (using Lagrange multipliers), checking second-order conditions. The Olympian can prove the chain rule for multivariable functions.
3. **Probability.** The Olympian can derive the distribution of any linear combination of independent normal random variables, compute the probability of any event defined over common distributions, apply Bayes' theorem to any inference problem, and state and prove the law of large numbers.
4. **Machine learning.** The Olympian can derive and implement linear regression, logistic regression, and naive Bayes from scratch, explaining every step mathematically.
5. **Statistics.** The Olympian can construct and interpret a confidence interval, perform a hypothesis test, and compute the required sample size for a specified power level, deriving all results from first principles.
6. **NumPy.** The Olympian can explain the performance difference between a vectorised NumPy operation and an equivalent Python loop, and can identify and eliminate performance bottlenecks in numerical code.

---

## Phase 3 — Systems, Analysis, and Statistical Learning

### Purpose

Phase 3 deepens the Olympian's capability in all five pillars simultaneously, building on the Phase 2 mathematical foundations. It introduces real analysis and measure-theoretic probability (the rigorous foundations of calculus and probability), the formal study of operating systems and computer architecture in depth, the full classical machine learning toolkit, and the statistical foundations of econometrics.

### Rationale

Phase 3 marks the transition from foundational to intermediate capability. The Olympian now has the mathematical and programming infrastructure to engage with each pillar at a level of depth that demands genuine scientific thinking. Real analysis — the rigorous theory underlying calculus — is introduced at this phase because the Olympian now has sufficient mathematical maturity to engage with epsilon-delta reasoning, measure theory, and the subtleties of infinite processes. Understanding analysis at this depth is what separates genuine mathematical competence from sophisticated calculation.

### Entry Requirements

All Phase 2 mastery gates passed. Linear algebra, calculus, and probability at Phase 2 exit level. C and Python at Phase 2 levels.

### Learning Objectives

Upon completing Phase 3, the Olympian will:

- Understand real analysis: metric spaces, continuity, uniform convergence, the Lebesgue integral.
- Understand measure-theoretic probability: probability spaces, sigma-algebras, random variables as measurable functions, expectation as the Lebesgue integral.
- Implement and deeply understand operating system mechanisms: process management, virtual memory, file systems, synchronisation.
- Understand computer architecture at the microarchitecture level.
- Master the complete classical machine learning toolkit with theoretical understanding.
- Understand the statistical foundations of linear econometrics.

---

### Topics Covered

#### Pillar II — Mathematics & Computational Science

**Real Analysis.**

Topics:
- Metric spaces: definition, examples, convergence, Cauchy sequences, completeness
- Topology of metric spaces: open sets, closed sets, compactness, connectedness
- Uniform continuity versus pointwise continuity
- Uniform convergence of sequences of functions
- The Lebesgue measure on R^n: construction via outer measure, measurable sets
- Measurable functions
- The Lebesgue integral: construction, comparison with Riemann, convergence theorems (MCT, DCT, Fatou)
- L^p spaces: definition, completeness, Hölder and Minkowski inequalities
- Differentiation of measures: Radon-Nikodym theorem
- Introduction to Hilbert spaces: inner product, completeness, orthonormal bases

**Measure-Theoretic Probability.**

Topics:
- Probability space as a measure space: (Ω, F, P)
- Random variables as measurable functions
- Expectation as Lebesgue integral
- Independence in measure-theoretic terms
- Characteristic functions (Fourier transforms of distributions): definition, properties, inversion
- Modes of convergence: almost sure, in probability, in L^p, in distribution
- Strong law of large numbers (measure-theoretic proof)
- Central limit theorem (via characteristic functions)
- Conditional expectation as a projection in L^2

**Numerical Analysis.**

Topics:
- Floating-point arithmetic: IEEE 754 standard, machine epsilon, rounding, catastrophic cancellation
- Condition numbers: forward and backward error analysis, stability
- Direct solvers for linear systems: LU with pivoting, Cholesky, computational cost, stability
- Iterative solvers: Jacobi, Gauss-Seidel, convergence conditions
- Krylov methods: conjugate gradient (derivation, convergence theory), GMRES
- Numerical differentiation: forward, backward, central differences; Richardson extrapolation
- Numerical integration: Newton-Cotes, Gaussian quadrature; error analysis
- Numerical ODE solvers: Euler, Runge-Kutta (RK4), stiff equations and implicit methods
- Eigenvalue algorithms: power iteration, QR algorithm (basic version)

#### Pillar I — Computer Systems & Programming Languages

**Operating Systems in Depth.**

Topics (all implemented in code where possible):
- Process management: PCB, process states, context switching
- CPU scheduling: FIFO, SJF, round-robin, multilevel feedback queue; the Linux CFS scheduler
- Synchronisation: race conditions, critical sections, mutex, semaphore, condition variable, monitor
- Deadlock: conditions, detection, prevention, the Banker's algorithm
- Virtual memory: paging, page tables, TLB, page replacement (FIFO, LRU, clock)
- File systems: inode structure, directory implementation, journaling, crash consistency
- I/O systems: device drivers, DMA, polling versus interrupt-driven I/O
- The kernel-user boundary: system calls, privilege levels, protection mechanisms

**Computer Architecture in Depth.**

Topics:
- Pipeline stages: fetch, decode, execute, memory, writeback
- Hazards: data, structural, control; solutions: forwarding, stalling, branch prediction
- Cache design: direct-mapped, set-associative, fully associative; replacement policies
- Memory hierarchy: registers, L1/L2/L3, DRAM; locality principles
- Virtual memory revisited: TLBs, page table walks, multi-level page tables
- Amdahl's Law: derivation, implications for parallel speedup

**C++ Introduction.**

*Why C++ now.* C++ is the language of high-performance systems and production machine learning infrastructure. Phase 3 introduces C++ as an extension of C, using the Olympian's existing C expertise as the foundation.

Topics:
- From C to C++: the C++ object model, classes and structs
- RAII — Resource Acquisition Is Initialisation: the central C++ resource management idiom
- Constructors, destructors, copy and move semantics
- References versus pointers
- Templates: function templates, class templates
- The Standard Template Library: vector, map, unordered_map, set, algorithm
- Smart pointers: unique_ptr, shared_ptr — implementing RAII

#### Pillar III — Artificial Intelligence

**Classical Machine Learning — Complete Treatment.**

Topics:
- Support Vector Machines (SVMs): linear SVM derivation as a quadratic programming problem, the kernel trick, Mercer's theorem, Gaussian and polynomial kernels, soft-margin SVM
- Decision trees: CART algorithm, information gain, Gini impurity, overfitting and pruning
- Random forests: bagging, feature subsampling, out-of-bag error estimation
- Gradient boosting: AdaBoost derivation, gradient boosting as stagewise additive modelling, XGBoost
- Expectation-Maximisation (EM) algorithm: derivation from ELBO, application to Gaussian mixture models
- Principal Component Analysis (PCA): derivation from covariance matrix eigendecomposition and from SVD, geometric interpretation, when to use each derivation
- Gaussian Processes: definition, covariance kernels, posterior mean and variance derivation, hyperparameter learning
- Hidden Markov Models: formal definition, Viterbi algorithm, Baum-Welch algorithm

**Statistical Learning Theory.**

Topics:
- PAC learning framework: the learnable concept class, sample complexity
- VC dimension: definition, computation for linear classifiers, interpretation
- Fundamental theorem of statistical learning: equivalence with uniform convergence
- Rademacher complexity: definition, relationship to VC dimension
- Bias-variance decomposition: formal derivation
- Regularisation as Bayesian inference: mathematical equivalence

#### Pillar IV — Financial Systems & Economics

**Econometrics — Linear Methods.**

Topics:
- Classical linear regression model (CLRM): derivation of OLS, Gauss-Markov theorem proof
- OLS estimator properties: unbiasedness, consistency, asymptotic normality — all with proofs
- Hypothesis testing in regression: t-tests, F-tests, joint tests
- Heteroscedasticity: White test, Breusch-Pagan test; robust (HC) standard errors
- Autocorrelation: Durbin-Watson test, Newey-West HAC standard errors
- Omitted variable bias: formal derivation and interpretation
- Introduction to instrumental variables: motivation, two-stage least squares

**Asset Pricing Foundations.**

Topics:
- State-price securities: Arrow-Debreu securities
- No-arbitrage principle: definition, Law of One Price
- Risk-neutral pricing: change of measure, the risk-neutral probability
- Capital Asset Pricing Model (CAPM): derivation from mean-variance optimisation
- CAPM tests: time-series tests, cross-sectional tests, anomalies
- Fama-French three-factor model: construction and interpretation

#### Pillar V — Quantitative Research

**Statistical Inference — Advanced.**

Topics:
- Maximum likelihood theory: information matrix, Fisher information, Cramér-Rao lower bound
- Delta method: deriving asymptotic distributions of functions of estimators
- Bootstrap: nonparametric bootstrap, bootstrap confidence intervals (percentile, BCa)
- Permutation tests: construction, validity, power
- Multiple testing: Bonferroni correction, Holm-Bonferroni, Benjamini-Hochberg FDR
- Survival analysis: Kaplan-Meier estimator, log-rank test, Cox proportional hazards model

**Factor Research Foundations.**

Topics:
- What a financial factor is: a persistent, economically interpretable source of return variation
- Factor construction: portfolio sorts, long-short portfolios
- Fama-MacBeth two-stage regression: derivation, implementation
- Factor evaluation: t-statistics, Sharpe ratios, drawdown analysis
- Backtest methodology: in-sample versus out-of-sample, walk-forward analysis

---

### Canonical Learning Resources

**Real Analysis**
- *Principles of Mathematical Analysis* — Walter Rudin (Baby Rudin), 3rd edition. Reason: The standard graduate analysis text for seventy years. Rudin's terseness is famous — every sentence is necessary and sufficient. Working through it slowly, completing all exercises, develops mathematical maturity at a level that no other text achieves. It will be hard. That is the point.
- *Understanding Analysis* — Stephen Abbott, 2nd edition. Reason: A companion to Rudin that provides the motivation and geometric intuition Rudin deliberately omits. Read Abbott's treatment first, then Rudin's rigorous version. Together they provide both intuition and rigour.

**Measure Theory and Probability**
- *Real Analysis* — Folland, 2nd edition, Chapters 1–3. Reason: The best treatment of measure theory at the graduate level. Chapters 1–3 cover exactly what Phase 3 requires.
- *Probability: Theory and Examples* — Rick Durrett, 5th edition, Chapters 1–3. Reason: The standard graduate probability text in the United States. Durrett's measure-theoretic treatment with abundant examples and exercises is the best available.

**Numerical Analysis**
- *Numerical Linear Algebra* — Trefethen and Bau, Chapters 1–28. Reason: The most elegant treatment of numerical linear algebra available. Trefethen and Bau illuminate not just what algorithms do but why they work, with a geometric clarity that distinguishes this from every competitor.
- *Numerical Analysis* — Burden and Faires, 10th edition, Chapters 1–6. Reason: The most systematic coverage of numerical methods for differential equations and integration. Less elegant than Trefethen but more comprehensive for the Phase 3 scope.

**Operating Systems**
- *Operating Systems: Three Easy Pieces* (OSTEP) — Arpaci-Dusseau and Arpaci-Dusseau. Reason: Freely available online. The best modern treatment of operating system concepts, written with exceptional pedagogical clarity. Covers virtualisation, concurrency, and persistence in depth.
- *Computer Systems: A Programmer's Perspective* (CS:APP) — Bryant and O'Hallaron, 3rd edition. Reason: Integrates computer architecture and systems programming more tightly than any other text. The chapter on memory hierarchy alone is worth the book. The labs (available free online) are the most important educational artefacts in systems programming.

**Machine Learning**
- *Pattern Recognition and Machine Learning* — Bishop. Reason: The most mathematically rigorous treatment of classical machine learning available. Bishop derives every algorithm from probabilistic first principles, making the relationship between Bayesian inference and machine learning explicit throughout.
- *The Elements of Statistical Learning* — Hastie, Tibshirani, Friedman, 2nd edition. Reason: Freely available online. Broader than Bishop, covering more algorithms with less derivation but more geometric intuition. The two books complement each other.

**Econometrics**
- *Econometric Analysis* — William H. Greene, 7th edition. Reason: The most comprehensive graduate-level treatment of econometric methods. Chapters 1–8 cover the Phase 3 content. Dense and demanding, but thorough.
- *Introduction to Econometrics* — James H. Stock and Mark W. Watson, 4th edition. Reason: The most pedagogically clear introductory econometrics text. More accessible than Greene; used as the first exposure before Greene's treatment.

---

### Seminal Papers

1. **Vapnik, V. & Chervonenkis, A. (1971).** "On the uniform convergence of relative frequencies of events to their probabilities." *Theory of Probability and its Applications.* — The foundational paper on VC theory and the conditions for PAC learnability.
2. **Fama, E. & French, K. (1993).** "Common risk factors in the returns on stocks and bonds." *Journal of Financial Economics.* — The paper that established the three-factor model, one of the most influential papers in empirical asset pricing.
3. **Fama, E. & MacBeth, J. (1973).** "Risk, return, and equilibrium: Empirical tests." *Journal of Political Economy.* — The paper that introduced the two-stage cross-sectional regression methodology that is still the standard for testing factor models.

---

### Engineering Projects

**Project 3.1 — Operating System Shell.** Implement a Unix shell in C that supports: command execution, output redirection, piping, background execution, signal handling (Ctrl-C, Ctrl-Z), and job control. The shell must fork and exec correctly, handle errors at every step, and manage process groups properly. *Purpose:* Forces engagement with process management, file descriptors, signals, and the kernel-user boundary at an implementation level that no amount of reading can substitute.

**Project 3.2 — Concurrent Data Server.** Implement a multi-threaded key-value store server in C that: accepts client connections over TCP, handles multiple concurrent clients using a thread pool, stores key-value pairs in a hash table protected by reader-writer locks, and handles client disconnections gracefully. The server must be correct under concurrent access. *Purpose:* Combines networking, concurrency, synchronisation, and data structures into a single system that must be both correct and efficient.

**Project 3.3 — Factor Research Engine.** Build a complete factor research system in Python that: loads historical financial data, constructs factor portfolios via portfolio sorts, performs Fama-MacBeth regressions, computes factor Sharpe ratios and t-statistics with Newey-West standard errors, and generates a research report. Evaluate at least three factors (e.g., value, momentum, size). *Purpose:* Integrates econometrics, statistics, financial markets knowledge, and software engineering. Produces a genuinely useful quantitative research tool.

**Project 3.4 — Numerical Analysis Suite.** Implement in Python a complete suite of numerical methods: LU and Cholesky solvers (from scratch), conjugate gradient for sparse systems, RK4 ODE integrator, Gaussian quadrature, and eigenvalue computation via QR iteration. Benchmark each against SciPy equivalents and explain discrepancies. *Purpose:* Grounds numerical analysis in implementation, making the stability and accuracy analysis concrete.

---

### Mastery Gates

1. **Real analysis.** The Olympian can prove the dominated convergence theorem from the definitions of measure and integral, and explain why the Lebesgue integral is strictly more powerful than the Riemann integral with an explicit example.
2. **Measure-theoretic probability.** The Olympian can prove the strong law of large numbers using measure-theoretic tools and explain the distinction between almost-sure convergence and convergence in probability with examples.
3. **Operating systems.** The Olympian can explain and demonstrate, with code, the mechanisms of virtual memory, process scheduling, and file system journaling, identifying the design trade-offs in each.
4. **Computer architecture.** The Olympian can explain the pipeline, describe all three types of hazard and their solutions, and compute the CPI (cycles per instruction) for a specified program on a specified pipeline.
5. **Machine learning.** The Olympian can derive the SVM dual formulation from the primal, explain the kernel trick precisely, and implement SVMs from scratch in NumPy, verifying against sklearn.
6. **Econometrics.** The Olympian can prove the Gauss-Markov theorem, derive the OLS asymptotic distribution, and implement robust standard errors from scratch.

---

## Phase 4 — Advanced Theory and Deep Implementation

### Purpose

Phase 4 marks the transition to advanced study across all five pillars. It introduces deep learning from foundations, stochastic calculus and financial derivatives theory, advanced compiler construction, Rust as a systems language, and the advanced statistical methods required for serious quantitative research. By the end of Phase 4, the Olympian is operating at the level of a first-year doctoral student in each pillar.

### Rationale

The mathematical, computational, and scientific infrastructure built in Phases 1–3 is now sufficient to engage with the advanced content of each pillar at a level that demands both theoretical depth and implementation sophistication. Phase 4 introduces deep learning not as a collection of techniques but as a mathematical and engineering discipline, deriving everything from first principles and implementing everything from scratch. It introduces stochastic calculus — Itô's lemma, SDEs, the Girsanov theorem — as the mathematical foundation of continuous-time finance. It introduces compiler construction as a programming languages discipline of extraordinary depth.

### Entry Requirements

All Phase 3 mastery gates passed. Real analysis, measure-theoretic probability, and numerical analysis at Phase 3 levels. Operating systems and computer architecture at Phase 3 levels. Classical machine learning at Phase 3 levels.

### Learning Objectives

Upon completing Phase 4, the Olympian will:

- Understand and implement deep neural networks from scratch, including backpropagation, convolutional networks, and attention mechanisms.
- Understand stochastic calculus: Brownian motion, Itô's lemma, SDEs, the Girsanov theorem, and the Black-Scholes model derived rigorously.
- Implement a complete compiler for a small programming language.
- Write production-quality systems code in Rust, understanding the ownership and borrow checker at depth.
- Apply advanced statistical methods: GARCH models, cointegration, panel data, and causal inference.

---

### Topics Covered

#### Pillar I — Computer Systems & Programming Languages

**Rust in Depth.**

Topics:
- Ownership, borrowing, lifetimes: the theoretical foundation in linear type theory
- The borrow checker: how it reasons about lifetimes and aliasing
- Move semantics, copy semantics
- Traits and generics
- Error handling: Result, Option, the ? operator
- Lifetimes in detail: lifetime elision, explicit annotations, 'static
- Concurrency in Rust: threads, channels, Arc<Mutex<T>>
- Async/await: the Future trait, Tokio runtime
- Unsafe Rust: what it permits, when to use it, how to contain it
- FFI: calling C from Rust, calling Rust from C

**Compiler Construction.**

Topics:
- Lexer implementation: hand-written DFA-based lexer
- Parser implementation: recursive descent parser for an LL(1) grammar
- Abstract syntax tree design and traversal
- Semantic analysis: type checking, symbol tables, scope resolution
- Three-address code generation
- SSA form: construction, use for optimisation
- Register allocation via graph colouring
- Code generation for x86-64 from SSA

**Distributed Systems in Depth.**

Topics:
- The Raft consensus algorithm: leader election, log replication, safety proof
- Paxos: basic Paxos, Multi-Paxos
- Consistency models: linearisability, sequential consistency, causal consistency, eventual consistency
- Vector clocks and their implementation
- Two-phase commit: protocol, failure handling, limitations
- CRDT — Conflict-free Replicated Data Types: counters, sets, registers

#### Pillar II — Mathematics & Computational Science

**Stochastic Calculus.**

Topics:
- Brownian motion: formal construction, properties (continuity, non-differentiability, quadratic variation)
- Stochastic integration: the Itô integral — definition via L^2 approximation, properties
- Itô's lemma: statement, proof, applications
- Stochastic differential equations: existence and uniqueness, Euler-Maruyama simulation
- Ornstein-Uhlenbeck process: derivation, properties, mean-reversion interpretation
- Geometric Brownian motion: derivation, log-normal distribution of the solution
- Girsanov's theorem: change of measure for SDEs, construction of the risk-neutral measure
- Martingale representation theorem
- Feynman-Kac formula: connecting PDEs and expectations of SDEs

**Optimisation Theory (Advanced).**

Topics:
- Convex sets and functions: definitions, operations preserving convexity, examples
- Subdifferentials and subgradients
- Strong duality: Lagrangian, KKT conditions, Slater's condition
- Linear programming: simplex method derivation, LP duality
- Quadratic programming: KKT conditions, active set methods
- Interior point methods: barrier method, primal-dual interior point
- Proximal algorithms: proximal operator, ISTA, FISTA, ADMM
- Stochastic optimisation: SGD convergence theory, adaptive methods

**Functional Analysis.**

Topics:
- Normed spaces, Banach spaces, Hilbert spaces
- Bounded linear operators and their norms
- Hahn-Banach theorem: statement, proof, applications
- Open mapping theorem, closed graph theorem
- Dual spaces: duality in L^p spaces
- Spectral theory of compact operators
- Reproducing Kernel Hilbert Spaces: Riesz representation, Mercer's theorem revisited

#### Pillar III — Artificial Intelligence

**Deep Learning — Foundations and Architecture.**

Topics:
- Multi-layer perceptrons: universal approximation theorems (Cybenko, Hornik), their limitations
- Backpropagation: derivation using computational graphs, matrix form
- Initialisation: Xavier, He initialisation — derivation from variance preservation
- Batch normalisation: derivation, forward and backward pass
- Dropout: forward and backward pass, relationship to Bayesian inference
- Convolutional neural networks: convolution as matrix multiplication, weight sharing, equivariance
- Residual networks: motivation (gradient flow), mathematical analysis
- Attention mechanism: scaled dot-product attention derivation
- Transformer architecture: complete derivation of every component
- Training deep networks: gradient flow analysis, vanishing/exploding gradients, gradient clipping

**Implementing Deep Learning from Scratch.**

Topics:
- Building an automatic differentiation library (autograd) from scratch
- Implementing forward and backward passes for all operations
- Dynamic versus static computation graphs
- Building and training MLP, CNN, and Transformer from the autograd library
- Writing GPU kernels in CUDA for matrix multiplication
- Mixed-precision training: implementation details

#### Pillar IV — Financial Systems & Economics

**Continuous-Time Finance.**

Topics:
- Black-Scholes model: derivation via replication argument, via risk-neutral pricing
- Black-Scholes PDE: derivation, boundary conditions, solution
- Greeks: derivation of each from the Black-Scholes formula
- Hedging: delta hedging, P&L of a hedged position
- The risk-neutral measure: construction via Girsanov, relationship to the physical measure
- Term structure models: Vasicek model derivation, Hull-White model
- Interest rate derivatives: caplets, floorlets, swaptions, Black's formula
- Implied volatility: definition, extraction from market prices
- Volatility surface: smile, skew, term structure; local volatility (Dupire)

**Market Microstructure.**

Topics:
- Limit order book: formal model, dynamics
- Kyle model: derivation of the linear equilibrium
- Glosten-Milgrom model: derivation of the spread
- Market impact: linear and square-root law
- Almgren-Chriss optimal execution: derivation of the optimal trading trajectory
- High-frequency data: tick data, cleaning, regularisation

#### Pillar V — Quantitative Research

**Time Series Econometrics.**

Topics:
- ARMA models: Wold decomposition theorem, spectral representation
- Unit roots: formal definition, consequences for OLS, spurious regression
- ADF test: Dickey-Fuller distribution, critical values
- Cointegration: Engle-Granger representation theorem, Johansen procedure
- GARCH models: ARCH derivation, GARCH(1,1), asymmetric models (EGARCH, GJR-GARCH)
- Realised volatility: Hayashi-Yoshida estimator, microstructure noise correction
- VAR models: estimation, impulse response functions, forecast error variance decomposition

**Causal Inference.**

Topics:
- Potential outcomes framework: rigorous formulation
- Average treatment effect, LATE, CATE — distinctions
- Regression discontinuity: formal identification conditions, bandwidth selection, McCrary density test
- Instrumental variables: Wald estimator, 2SLS consistency proof, weak instrument problem
- Difference-in-differences: parallel trends assumption, pre-trend testing, staggered adoption (Callaway-Sant'Anna)
- Synthetic control: formal construction, permutation-based inference

---

### Canonical Learning Resources

**Stochastic Calculus**
- *Stochastic Differential Equations* — Øksendal, 6th edition. Reason: The most accessible rigorous treatment of Itô calculus available. Øksendal develops the theory with clarity and provides the financial applications in context.
- *Brownian Motion and Stochastic Calculus* — Karatzas and Shreve, 2nd edition. Reason: The rigorous graduate-level treatment. More demanding than Øksendal, but necessary for complete understanding of measure-theoretic foundations.

**Rust**
- *The Rust Programming Language* — Klabnik and Nichols (The Book, available free at doc.rust-lang.org). Reason: The official Rust book is exceptional — the most complete introduction to Rust's ownership system available, written by the language team.
- *Rust for Rustaceans* — Jon Gjengset. Reason: The best intermediate-to-advanced Rust text, covering lifetimes, traits, and unsafe Rust with the depth Phase 4 requires.

**Compilers**
- *Engineering a Compiler* — Cooper and Torczon, 3rd edition. Reason: The most complete and modern compiler textbook, covering all phases from lexing to code generation with contemporary methods.
- *Crafting Interpreters* — Robert Nystrom (freely available at craftinginterpreters.com). Reason: The most pedagogically effective introduction to language implementation, building two complete interpreters from scratch.

**Deep Learning Theory**
- *Deep Learning* — Goodfellow, Bengio, and Courville. Reason: The standard reference for deep learning foundations, covering the mathematical prerequisites, core architectures, and research perspectives. Essential but dated on recent architectures; supplemented by papers.
- *Understanding Deep Learning* — Simon Prince. Reason: A newer, mathematically rigorous treatment that covers modern architectures (transformers, diffusion models) that Goodfellow predates. Freely available online.

**Continuous-Time Finance**
- *Arbitrage Theory in Continuous Time* — Tomas Björk, 4th edition. Reason: The best exposition of continuous-time finance at a mathematically rigorous level that remains accessible to the reader with stochastic calculus at Øksendal's level.
- *Options, Futures, and Other Derivatives* — John Hull, 11th edition. Reason: The most comprehensive coverage of derivative products and their pricing, providing market context for the mathematical theory.

**Causal Inference**
- *Causal Inference: The Mixtape* — Scott Cunningham (freely available online). Reason: The most accessible rigorous treatment of the modern causal inference toolkit.
- *Mostly Harmless Econometrics* — Angrist and Pischke. Reason: The book that brought the credibility revolution in econometrics to a wide audience. Essential reading.

---

### Seminal Papers

1. **Hochreiter, S. & Schmidhuber, J. (1997).** "Long short-term memory." *Neural Computation.* — Read to understand what problem LSTMs were solving and why, before transformers.
2. **Vaswani, A. et al. (2017).** "Attention is all you need." *NeurIPS.* — The transformer paper. Read, understand every architectural choice, and implement.
3. **Black, F. & Scholes, M. (1973).** "The pricing of options and corporate liabilities." *Journal of Political Economy.* — Read the original derivation.
4. **Engle, R. (1982).** "Autoregressive conditional heteroscedasticity with estimates of the variance of United Kingdom inflation." *Econometrica.* — The paper that introduced ARCH. Read the original derivation.
5. **Kyle, A.S. (1985).** "Continuous auctions and insider trading." *Econometrica.* — The foundational market microstructure model.
6. **Almgren, R. & Chriss, N. (2001).** "Optimal execution of portfolio transactions." *Journal of Risk.* — The foundational optimal execution paper.

---

### Engineering Projects

**Project 4.1 — Autograd Engine and Neural Network Library.** Build from scratch in Python: an automatic differentiation library (forward and reverse mode), and on top of it a neural network library supporting MLP, CNN, and Transformer architectures. Train all three on standard datasets (MNIST, a simple NLP task). Compare performance to PyTorch's equivalent. *Purpose:* This is the most important deep learning exercise available. Building autograd forces complete understanding of every operation's forward and backward pass.

**Project 4.2 — Compiler.** Design and implement a compiler for a small statically typed language (similar to a subset of C) that: performs lexical analysis, parsing to AST, type checking, SSA-form IR generation, simple optimisations (constant folding, dead code elimination), and x86-64 code generation. The compiler must correctly compile and produce correct output for test programs including recursive functions, conditionals, and basic data structures. *Purpose:* Compiling a real program to machine code that executes correctly is one of the most demanding and revealing software engineering exercises. It requires simultaneous competence in algorithms, data structures, formal language theory, and assembly language.

**Project 4.3 — Options Pricing Library.** Build a complete options pricing library in Python that implements: Black-Scholes analytical pricing for European calls and puts (all greeks), binomial tree pricing for American options, Monte Carlo pricing (with variance reduction), finite difference methods for the PDE. Calibrate the model to real market implied volatility data and construct an implied volatility surface. *Purpose:* Unites stochastic calculus, numerical methods, and financial markets in a single implementation.

**Project 4.4 — Causal Inference Toolkit.** Implement from scratch: OLS with robust standard errors, 2SLS, regression discontinuity (local linear regression bandwidth), difference-in-differences with staggered adoption, and propensity score matching. Apply each to a publicly available dataset with a known causal effect, comparing your results to published estimates. *Purpose:* Grounds causal inference in implementation, preventing the misconception that it is merely applied regression.

---

### Mastery Gates

1. **Deep learning.** The Olympian can implement a complete Transformer architecture from their own autograd engine, train it on a sequence modelling task, and explain every architectural choice mathematically.
2. **Stochastic calculus.** The Olympian can prove Itô's lemma, apply it to derive the Black-Scholes PDE, and explain the risk-neutral measure change via Girsanov's theorem.
3. **Rust.** The Olympian can write a concurrent, safe, production-quality Rust program involving multiple threads, channels, and lifetimes, with all ownership rules satisfied at compile time.
4. **Compilers.** The Olympian's compiler correctly compiles and executes a test suite of twenty programs including recursion, conditionals, loops, and structured data.
5. **Time series.** The Olympian can derive the ADF test distribution, test for cointegration in a real dataset, and fit a GARCH model with appropriate diagnostic checks.

---

## Phase 5 — Research Methods and Systems Integration

### Purpose

Phase 5 transitions the Olympian from advanced student to junior researcher. It introduces the formal practice of scientific research: reading primary literature, reproducing published results, identifying research gaps, and designing original investigations. It simultaneously deepens systems capability to the level of distributed systems, GPU programming, and large-scale ML training infrastructure, and introduces the advanced AI topics — large language models, reinforcement learning, and AI safety — at a serious technical level.

### Rationale

The tools and knowledge developed in Phases 1–4 have built the foundation. Phase 5 is where the Olympian begins to use that foundation for genuine scientific work. The transition is marked by a change in the primary activity: from studying what others know to investigating questions that are not fully answered. Paper reproduction — re-implementing results from the primary literature — is the central pedagogical method of Phase 5, because it simultaneously develops research skills, deepens technical understanding, and provides honest feedback on the gap between what a paper describes and what one needs to know to reproduce it.

### Entry Requirements

All Phase 4 mastery gates passed. Deep learning implementation capability at Phase 4 level. Stochastic calculus at Phase 4 level. Compiler and Rust at Phase 4 level.

### Learning Objectives

Upon completing Phase 5, the Olympian will:

- Read, critically evaluate, and reproduce results from the primary scientific literature in all five pillars.
- Implement GPU-accelerated deep learning systems at scale.
- Understand reinforcement learning from foundations to PPO and MuZero.
- Understand large language models at the architecture, training, and inference level, capable of implementing and training one from scratch.
- Apply advanced market microstructure and execution research methods.
- Design, execute, and report an original scientific investigation.

---

### Topics Covered

#### Pillar I — Computer Systems & Programming Languages

**GPU Programming.**

Topics (CUDA in C/C++):
- CUDA programming model: grid, block, thread hierarchy
- Memory hierarchy: global, shared, constant, texture memory
- Memory coalescing: why it matters, how to achieve it
- Warp divergence: causes and mitigation
- Implementing matrix multiplication in CUDA: naive, shared memory tiling, tensor core
- Profiling GPU code: Nsight, roofline model
- cuBLAS, cuDNN: using optimised libraries versus writing kernels
- Multi-GPU programming: NCCL, collective operations (AllReduce, AllGather)
- Implementing a distributed matrix multiplication across multiple GPUs

**Distributed Systems Advanced Topics.**

Topics:
- Google Bigtable paper: read, analyse, implement a simplified version
- Amazon Dynamo paper: read, analyse, implement consistent hashing and vector clocks
- Kafka log architecture: read, implement a simplified log-based message queue
- The Raft paper (Ongaro & Ousterhout): read and implement Raft in Rust

#### Pillar II — Mathematics & Computational Science

**Random Matrix Theory (Introduction).**

Topics:
- Wigner semicircle law: statement, intuition
- Marchenko-Pastur law: statement, implications for sample covariance matrices
- Applications to machine learning: understanding the bulk eigenvalue distribution of weight matrices
- Applications to finance: understanding the noise in sample covariance matrices

**Information Theory.**

Topics:
- Entropy: Shannon entropy, differential entropy
- KL divergence: definition, asymmetry, relationship to maximum likelihood
- Mutual information: definition, relationship to correlation
- Channel capacity: Shannon's theorem
- Minimum description length principle
- Information-theoretic lower bounds on learning: Fano's inequality
- Applications: VAE ELBO as information-theoretic objective, information bottleneck

#### Pillar III — Artificial Intelligence

**Large Language Models — Complete Treatment.**

Topics:
- Tokenisation: BPE algorithm, WordPiece, SentencePiece — implement BPE from scratch
- Pre-training: next-token prediction, masked language modelling — mathematical objective, implementation
- Scaling laws: Chinchilla derivation, optimal compute allocation
- Training LLMs at scale: data parallelism, tensor parallelism, pipeline parallelism, ZeRO optimiser
- RLHF: reward model training, PPO for RLHF
- DPO: derivation from first principles
- KV cache: derivation of memory and compute savings
- Speculative decoding: theoretical speedup analysis
- Quantisation: post-training quantisation, QAT, GPTQ derivation
- Flash Attention: algorithm, IO complexity analysis

**Reinforcement Learning — Advanced.**

Topics:
- Policy gradient theorem: derivation
- PPO: derivation, implementation from scratch
- Actor-critic methods: A2C, A3C, SAC derivation
- Model-based RL: Dyna architecture
- AlphaGo, AlphaZero, MuZero: read papers, understand each architectural innovation
- Offline RL: conservative Q-learning (CQL), implicit Q-learning (IQL)
- Multi-agent RL: MADDPG, QMIX

**AI Safety and Alignment — Technical.**

Topics:
- Adversarial examples: FGSM, PGD attacks; certified defences
- Mechanistic interpretability: superposition hypothesis, sparse autoencoders, circuits
- RLHF and its failure modes: reward hacking, specification gaming
- ELK problem: formal statement, current approaches
- Constitutional AI: methodology, trade-offs
- Evaluating dangerous capabilities: methodological challenges

#### Pillar IV — Financial Systems & Economics

**Advanced Quantitative Finance.**

Topics:
- Stochastic volatility models: Heston model derivation, characteristic function, pricing
- Jump-diffusion models: Merton model
- SABR model: derivation, calibration
- Rough volatility: fractional Brownian motion, rough Heston
- Variance swaps: replication using log contracts, pricing formula
- Volatility trading: vega hedging, dispersion trading

**Portfolio Construction.**

Topics:
- Black-Litterman model: derivation from Bayesian inference
- Factor risk models: estimation, shrinkage (Ledoit-Wolf)
- Risk parity: derivation, implementation
- Robust portfolio optimisation: worst-case approach
- Transaction cost-aware portfolio optimisation: Almgren-Chriss generalisation

#### Pillar V — Quantitative Research

**Research Methodology in Practice.**

Topics:
- How to read a research paper: structure, critical reading, identifying assumptions
- The replication crisis: causes, extent, implications for quantitative research
- Pre-registration: rationale, execution
- Multiple testing in financial research: the Harvey-Liu-Zhu analysis of factor zoo
- Research communication: structure of a quantitative research report, visualisation standards

**Paper Reproduction Methodology.**

Topics:
- Selecting papers: how to choose papers worth reproducing
- Gap analysis: what a paper states versus what it implies about implementation
- Implementation from description: filling in underdocumented details
- Discrepancy analysis: when results differ from published, why, and what to do
- Extensions: how to move from reproduction to original contribution

---

### Canonical Learning Resources

**GPU Programming**
- *CUDA Programming Guide* (NVIDIA, docs.nvidia.com). Reason: Primary source. Complete, authoritative, and necessary.
- *Programming Massively Parallel Processors* — Kirk and Hwu, 4th edition. Reason: The most systematic pedagogical treatment of CUDA programming, covering all aspects from hardware model to optimisation techniques.

**Large Language Models**
- *Attention Is All You Need* (Vaswani et al., 2017) — read and implement.
- *GPT-3 paper* (Brown et al., 2020) — understand the scaling results.
- *Chinchilla paper* (Hoffmann et al., 2022) — understand scaling laws.
- *FlashAttention* (Dao et al., 2022) — read and understand the IO complexity analysis.
- *DPO paper* (Rafailov et al., 2023) — derive from the PPO relationship.
- Andrej Karpathy's *nanoGPT* repository — study as a reference implementation before building your own.

**Reinforcement Learning**
- *Reinforcement Learning: An Introduction* — Sutton and Barto, 2nd edition (freely available). Reason: The definitive RL textbook, deriving every algorithm from first principles.
- *Spinning Up in Deep RL* — OpenAI (spinningup.openai.com). Reason: The best practical deep RL resource, with clean implementations of all major algorithms.

**AI Safety**
- *Interpretability in the Wild* (Wang et al., 2022) — circuits-level interpretability in GPT-2.
- *Toy Models of Superposition* (Elhage et al., 2022) — the superposition hypothesis.
- *Towards Monosemanticity* (Bricken et al., 2023) — sparse autoencoders for interpretability.

**Information Theory**
- *Elements of Information Theory* — Cover and Thomas, 2nd edition. Reason: The standard text, comprehensive and rigorous.

---

### Engineering Projects

**Project 5.1 — Train a Language Model from Scratch.** Implement a complete GPT-style language model in Python using your Phase 4 autograd engine (or PyTorch with full understanding of every operation). Train on a publicly available text corpus. Implement BPE tokenisation from scratch. Implement the complete transformer, training loop, and inference (including KV cache and temperature sampling). Evaluate perplexity and generate samples. The model should be functional and the training should converge. *Purpose:* The most demanding integration project so far, requiring GPU programming, deep learning systems, and NLP simultaneously.

**Project 5.2 — Raft Implementation.** Implement the Raft consensus algorithm in Rust from the paper specification. The implementation must handle: leader election, log replication, leader crashes, follower crashes, network partitions, and log compaction. Verify correctness using a deterministic network simulator that can inject arbitrary failures. *Purpose:* Implementing a distributed consensus protocol is one of the most technically demanding software engineering exercises. It requires deep understanding of concurrency, networking, and formal reasoning about distributed state.

**Project 5.3 — Paper Reproduction.** Select two papers from the primary AI research literature (suggested: a mechanistic interpretability paper and a deep learning systems paper) and reproduce their key results independently. Document every implementation decision, every discrepancy from published results, and every gap in the paper's methodology description. Write a 2,000-word reproduction report for each paper. *Purpose:* The most important research skills exercise in Phase 5. Nothing develops critical reading and implementation depth simultaneously as effectively as attempting to reproduce a published result.

**Project 5.4 — Integrated Research System.** Design and build a system that: trains a neural network signal predictor on financial return data, evaluates its predictive performance with rigorous multiple testing correction, estimates market impact of trading on the signal, and reports the risk-adjusted performance net of costs. The system must integrate Pillars I, III, IV, and V simultaneously. *Purpose:* The first genuinely cross-pillar integration project at research level.

---

### Mastery Gates

1. **GPU programming.** The Olympian can implement a correct and optimised CUDA matrix multiplication kernel, explain its performance relative to cuBLAS using the roofline model, and profile a deep learning training job to identify the primary bottleneck.
2. **LLMs.** The Olympian has trained a functional GPT-style language model from scratch, implemented KV cache inference, and can explain every architectural and training decision mathematically.
3. **RL.** The Olympian can derive PPO from the policy gradient theorem, implement it from scratch, and train an agent on a continuous control task.
4. **Research.** The Olympian has produced two complete paper reproduction reports, each accurately documenting the implementation, the results, and any discrepancies.
5. **Integration.** The Olympian has completed Project 5.4 and can defend every methodological decision in the context of rigorous quantitative research standards.

---

## Phase 6 — Research Frontier and Original Contribution

### Purpose

Phase 6 is the final structured phase of Project Olympia and the transition into the unstructured permanent research practice that follows. It is the phase in which the Olympian moves from consuming the research frontier to operating at it — generating original contributions, building research-grade systems, and establishing an independent research identity.

### Rationale

There is no course for Phase 6. There is no canonical text. The research frontier has no pedagogical structure, because it is the edge of what is known. Phase 6 is therefore structured differently from all preceding phases: instead of topics to cover, it specifies a research practice — a set of activities, disciplines, and standards that define what it means to operate at the frontier.

### Entry Requirements

All Phase 5 mastery gates passed. Demonstrated research capability through Project 5.3 reproductions. Demonstrated integration capability through Project 5.4.

### Phase 6 Practice

**Reading the primary literature systematically.** The Olympian reads the primary research literature in all five pillars continuously. Not textbooks, not blog posts, not secondary sources — the papers themselves, in the journals and preprint servers where they appear first. The Olympian maintains a reading log — a structured record of every paper read, including a summary of the contribution, an evaluation of the methodology, and an identification of the open questions it leaves.

**Identifying and pursuing open questions.** Research begins with questions, and the ability to identify good questions — questions that are both open and tractable — is one of the most important and most difficult research skills. The Olympian develops this skill by maintaining a research question log: a continuously updated list of open questions they have identified from reading and thinking, annotated with why they are interesting and what approach might address them.

**Original investigation.** The Olympian conducts original scientific investigations: generating hypotheses, designing tests, collecting and analysing data, and reporting results honestly — including negative results. Not every investigation produces a publishable result. The standard is rigour, not novelty alone.

**Building research-grade systems.** The Olympian builds systems that are not merely functional but research-grade: correct, efficient, reproducible, well-documented, and capable of supporting scientific investigation. The systems built in Phase 6 should be the best implementations of their kind that the Olympian can produce.

**Engaging with the research community.** Writing and, where appropriate, submitting research for peer review. Attending seminars and reading groups. Engaging with primary authors of influential work. Contributing to open-source research infrastructure.

### Permanent Continuation

Phase 6 has no exit. It is not completed. It is the permanent practice of the Olympian's intellectual life.

---

## Appendix A — Learning Methods Reference

### Retrieval Practice

**What it is.** Retrieving information from memory — without looking at notes or sources — is substantially more effective for long-term retention than re-studying. The generation of an answer, even an incorrect one, strengthens memory for the correct answer more than passive review.

**How to apply it throughout the phases.** After every study session, close all materials and write out everything covered from memory. Before every lecture or textbook session, write down what you already know about the topic. Use Anki for systematic retrieval practice on facts and definitions. For mathematical proofs, attempt to reconstruct the proof from memory before reviewing it.

### Spaced Repetition

**What it is.** Information reviewed at expanding intervals — just before it would be forgotten — is retained far more durably than information reviewed repeatedly in short succession. The Ebbinghaus forgetting curve describes this quantitatively.

**How to apply it.** Anki implements the SM-2 algorithm, which computes optimal review intervals. The Olympian maintains a single Anki deck throughout all phases, adding cards continuously. Twenty minutes of daily review is the non-negotiable minimum. Reducing Anki review to accommodate other activities is a false economy.

### Interleaving

**What it is.** Alternating between different topics or problem types within a single study session produces better long-term retention and transfer than studying a single topic exhaustively.

**How to apply it.** Never spend more than ninety minutes on a single topic without switching to a different topic from a different pillar. Structure each day to include at least two different pillars. When practising mathematics, interleave problem types from different areas within a session.

### Elaboration

**What it is.** Connecting new information to existing knowledge — asking how new material relates to what is already known, why it has the structure it does, and what it implies — substantially enhances retention and understanding.

**How to apply it.** For every new concept, write: one connection to something already known, one reason the concept has the form it does rather than a different form, and one implication the concept has that is not explicitly stated.

### Feynman Technique

**What it is.** Explaining a concept in plain language to a person with no background in the area reveals gaps in understanding with extraordinary precision. Where the explanation becomes vague, the understanding is incomplete.

**How to apply it.** For every important concept in every phase, write a plain-language explanation (not more than a page) as if for someone with no technical background. Identify every point where the explanation becomes vague, hedged, or hand-wavy. Return to the source to resolve each vagueness. Repeat until the explanation has no vagueness.

---

## Appendix B — Required Tools and Environment

### Programming Environment

- **Git and GitHub.** Version control is mandatory from Phase 0. Every piece of code, every project, every exercise must be version-controlled. Commit messages must be descriptive. Branches must be used for features and experiments.
- **Python environment.** pyenv for Python version management; virtual environments (venv or conda) for dependency isolation; pip for package management.
- **C/C++ environment.** GCC or Clang; GDB for debugging; Valgrind for memory error detection; CMake for build management.
- **Rust environment.** rustup; cargo for build and dependency management.
- **CUDA environment.** NVIDIA driver; CUDA toolkit; Nsight Systems and Nsight Compute for profiling.
- **LaTeX.** For all mathematical writing from Phase 2 onward. Every proof, every derivation, every technical document produced by the Olympian should be typeset in LaTeX.

### Note-Taking and Knowledge Management

- **Anki.** For spaced repetition from Phase 0. The single most important tool in the Olympian's learning stack.
- **Obsidian or equivalent.** For interconnected note-taking. Notes should be linked — a web of connected ideas rather than isolated documents.
- **Physical notebooks.** For mathematical derivations, proof sketches, and diagrams. Mathematical reasoning done on paper is not redundant to digital notes; it engages spatial and motor processing that enhances retention.

---

*This Phase Specification is a living document. As the Olympian advances through phases and as the research frontiers of the five pillars evolve, this document will require revision. Every revision must be consistent with the constitutional principles of Project Olympia and must not reduce the depth, rigour, or interdisciplinary ambition of the institution.*
