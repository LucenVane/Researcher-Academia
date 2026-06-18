# 2. PROJECT OLYMPIA — EDUCATIONAL SCOPE SPECIFICATION

---

## Preamble

This document is the complete Educational Scope Specification of Project Olympia. It is the definitive map of the institution's knowledge universe — a structured, hierarchically decomposed account of every domain of knowledge that falls within the boundaries of Project Olympia's five pillars.

This document answers one question and one question only: what knowledge exists within Project Olympia? It does not prescribe the order in which that knowledge is acquired, the resources through which it is approached, the phases into which study is organised, or the methods by which understanding is assessed. Those determinations belong to separate institutional documents. This document establishes the complete educational territory from which all subsequent institutional planning draws.

The document is organised in five major parts, one for each pillar. Each pillar is described through a progressive hierarchical decomposition, beginning at the level of the field as a whole and descending through disciplines, subdisciplines, topics, subtopics, and atomic concepts, until further subdivision would no longer serve educational planning. Following the five-pillar descriptions, the document addresses the cross-pillar relationships that constitute the institution's most compositionally rich intellectual territory.

The document assumes no prior knowledge. Every technical term introduced for the first time is briefly explained. Technical precision is maintained throughout.

---

## Part I — Computer Systems & Programming Languages

### Field Overview

Computer Systems and Programming Languages is the study of how information is represented, stored, transmitted, and processed by machines, and how human thought is translated into the precise formal instructions those machines can execute. It spans the full vertical stack of computation — from the physics of transistors at the bottom to the design of high-level programming languages and distributed systems at the top — and every layer of abstraction in between.

This field is one of the most consequential intellectual developments in the history of civilisation. Every other pillar of Project Olympia depends, at some level, on computational infrastructure. But this pillar is not mere infrastructure. It is an autonomous scientific and engineering discipline with its own research frontier, its own deep theoretical questions, and its own extraordinary intellectual depth.

---

### Major Discipline 1 — Computer Architecture

**What it is.** Computer architecture is the study of how computing machines are designed and organised — how their components are structured, how they communicate, and how their design determines what computations they can perform and how efficiently.

**Why it exists.** Without architecture, a processor would be an undifferentiated mass of logic. Architecture imposes structure that makes computation feasible, efficient, and correct.

**Why it belongs.** Understanding computation at depth requires understanding the physical and logical machines on which computation runs.

#### Discipline 1.1 — Digital Logic and Circuit Design

*What digital logic is.* Digital logic is the study of circuits built from components whose outputs depend on logical combinations of binary inputs — inputs that are either zero or one.

- **Subdiscipline 1.1.1 — Boolean Algebra**
  - Laws of Boolean algebra: identity, complement, commutativity, associativity, distributivity, De Morgan's theorems
  - Canonical forms: sum of products, product of sums
  - Karnaugh maps — a graphical method for simplifying Boolean expressions
  - Quine-McCluskey algorithm — a systematic method for minimising Boolean functions
  - Boolean function minimisation — reducing logical expressions to their simplest equivalent form
  - Completeness of gate sets — which minimal collections of logic gates can express any Boolean function
  - NAND-completeness, NOR-completeness

- **Subdiscipline 1.1.2 — Combinational Logic**
  - Logic gates: AND, OR, NOT, NAND, NOR, XOR, XNOR — the elementary switching components
  - Half adders and full adders — circuits that perform binary addition
  - Ripple-carry adders, carry-lookahead adders, carry-select adders — progressively faster addition circuits
  - Multiplexers and demultiplexers — circuits that select between multiple inputs or direct outputs
  - Encoders and decoders — circuits that convert between representations
  - Comparators — circuits that determine the relative order of binary numbers
  - Arithmetic logic units (ALUs) — circuits that perform arithmetic and logical operations
  - Propagation delay and timing — how long it takes for signals to propagate through circuits

- **Subdiscipline 1.1.3 — Sequential Logic**
  - Latches and flip-flops — circuits that store a single binary value
  - SR latch, D latch, D flip-flop, JK flip-flop, T flip-flop
  - Setup time, hold time, clock-to-output time — timing constraints on sequential circuits
  - Registers — collections of flip-flops that store multi-bit values
  - Counters — circuits that cycle through sequences of binary values
  - Finite state machines (FSMs) — computational models whose behaviour depends on internal state
  - Mealy machines versus Moore machines — two models of state machine output behaviour
  - State minimisation — reducing the number of states in a finite state machine
  - Hazards in sequential circuits: static hazards, dynamic hazards, essential hazards

- **Subdiscipline 1.1.4 — Memory Circuits**
  - Static RAM (SRAM) — fast memory using flip-flop storage cells
  - Dynamic RAM (DRAM) — denser but slower memory using capacitor-based storage
  - Read-only memory (ROM), programmable ROM (PROM), erasable PROM (EPROM), flash memory
  - Content-addressable memory (CAM) — memory accessed by content rather than address
  - Memory timing: read cycle, write cycle, access time, cycle time

- **Subdiscipline 1.1.5 — Programmable Logic**
  - Programmable logic arrays (PLAs)
  - Field-programmable gate arrays (FPGAs) — chips whose logic can be reconfigured after manufacture
  - Hardware description languages (HDLs): VHDL, Verilog, SystemVerilog — languages for describing digital circuits formally
  - Logic synthesis — the automated translation of HDL descriptions into gate-level implementations
  - Place and route — the process of mapping a synthesised design onto physical hardware

**Current Research Frontier.** Novel computing substrates including silicon photonics, neuromorphic computing, and approximate computing. Ultra-low-power digital design for edge devices. Hardware security against side-channel attacks.

---

#### Discipline 1.2 — Processor Microarchitecture

*What microarchitecture is.* While the instruction set architecture defines what operations a processor can perform, the microarchitecture defines the specific internal implementation — how those operations are actually carried out in hardware.

- **Subdiscipline 1.2.1 — Instruction Set Architecture (ISA)**
  - RISC versus CISC design philosophies — Reduced Instruction Set Computing favours simple, uniform instructions; Complex Instruction Set Computing favours rich, varied instructions
  - ISA design space: instruction formats, addressing modes, register file organisation
  - RISC-V — an open, extensible ISA design
  - x86-64 — the dominant ISA in personal computers and servers
  - ARM — the dominant ISA in mobile and embedded systems
  - MIPS — widely used in embedded systems and education
  - Calling conventions — rules governing how functions pass arguments and return values
  - Application Binary Interface (ABI) — the binary-level interface between software components

- **Subdiscipline 1.2.2 — Pipeline Architecture**
  - Single-cycle versus multi-cycle versus pipelined implementations
  - Classic five-stage pipeline: fetch, decode, execute, memory, writeback
  - Pipeline hazards: structural hazards, data hazards, control hazards
  - Hazard detection and resolution: stalling, forwarding, branch prediction
  - Branch prediction: static prediction, dynamic prediction, branch target buffers, perceptron predictors
  - Tournament predictors, TAGE predictors — state-of-the-art branch prediction methods
  - Pipeline depth trade-offs: deeper pipelines versus higher clock frequency

- **Subdiscipline 1.2.3 — Superscalar and Out-of-Order Execution**
  - Instruction-level parallelism (ILP) — the degree to which instructions can be executed simultaneously
  - Superscalar processors — processors that issue multiple instructions per cycle
  - Register renaming — eliminating false data dependencies to increase parallelism
  - Tomasulo's algorithm — the foundational out-of-order execution algorithm
  - Reorder buffer (ROB) — the mechanism for maintaining correct program order while executing out of order
  - Reservation stations, functional units, load-store queues
  - Speculation and precise exceptions — executing instructions before knowing whether they should execute, while maintaining the ability to recover

- **Subdiscipline 1.2.4 — Memory Hierarchy**
  - Locality of reference: temporal locality, spatial locality — the principles underlying cache effectiveness
  - Cache organisation: direct-mapped, set-associative, fully associative
  - Cache parameters: cache size, block size, associativity, replacement policy
  - Replacement policies: LRU, LFU, FIFO, pseudo-LRU
  - Write policies: write-through, write-back, write-allocate, no-write-allocate
  - Cache coherence — maintaining consistent views of memory across multiple caches
  - MESI protocol, MOESI protocol — cache coherence protocols
  - Translation lookaside buffer (TLB) — a cache for virtual-to-physical address translations
  - Multi-level cache hierarchies: L1, L2, L3 caches and their trade-offs
  - Non-uniform memory access (NUMA) — memory access time depends on which processor requests it

- **Subdiscipline 1.2.5 — Virtual Memory**
  - Address spaces — the concept of each process having its own view of memory
  - Paging — dividing memory into fixed-size pages
  - Page tables — the data structures mapping virtual to physical addresses
  - Page table walks, page faults, demand paging
  - Segmentation — dividing memory into variable-size segments with associated permissions
  - x86 segmentation history and its interaction with paging
  - Memory-mapped files — treating file contents as directly accessible memory
  - Huge pages, transparent huge pages — using larger pages to reduce TLB pressure

- **Subdiscipline 1.2.6 — Speculative Execution and Security**
  - Spectre — a class of attacks exploiting speculative execution to leak information across security boundaries
  - Meltdown — an attack exploiting out-of-order execution
  - Transient execution attacks: Foreshadow, MDS, LVI
  - Microarchitectural side channels: cache timing, power analysis, electromagnetic analysis
  - Mitigations: retpoline, KPTI, microcode updates, hardware fixes
  - Hardware security enclaves: Intel SGX, AMD SEV

**Current Research Frontier.** Post-Moore's Law architecture: chiplet integration, 3D stacking, near-memory computing. Security-first microarchitecture design. Domain-specific accelerators. Disaggregated computing.

---

#### Discipline 1.3 — Parallel and Heterogeneous Computing

- **Subdiscipline 1.3.1 — Parallel Computing Models**
  - Flynn's taxonomy: SISD, SIMD, MISD, MIMD — a classification of parallel computing architectures
  - Shared memory parallelism versus distributed memory parallelism
  - Amdahl's Law — the theoretical limit on speedup from parallelisation given a fixed serial fraction
  - Gustafson's Law — reframing parallel speedup in terms of problem scaling
  - Work-span model — analysing the parallel complexity of algorithms
  - Data parallelism versus task parallelism
  - MapReduce — a programming model for data-parallel computation on large datasets

- **Subdiscipline 1.3.2 — GPU Architecture**
  - GPU design philosophy: massive data parallelism over latency optimisation
  - Streaming multiprocessors, CUDA cores, warps, thread blocks, grids
  - SIMT execution model — Single Instruction Multiple Threads
  - Memory hierarchy: registers, shared memory, L1/L2 cache, global memory, constant memory, texture memory
  - Memory coalescing — the critical importance of aligned, sequential memory access
  - Warp divergence — the performance cost of branching in parallel threads
  - Occupancy — the ratio of active warps to maximum possible warps on a streaming multiprocessor
  - Tensor cores — specialised hardware for matrix multiply-accumulate operations
  - NVLink, NVSwitch — high-bandwidth GPU interconnects

- **Subdiscipline 1.3.3 — GPU Programming**
  - CUDA programming model: kernels, threads, blocks, grids, streams
  - Memory management: cudaMalloc, cudaMemcpy, unified memory
  - Synchronisation: __syncthreads(), stream synchronisation, events
  - Atomic operations in GPU memory
  - cuBLAS, cuDNN, cuSPARSE — optimised CUDA libraries
  - Roofline model — a performance model relating computation and memory bandwidth
  - Profiling GPU code: Nsight, nvprof
  - OpenCL — an open standard for parallel programming across heterogeneous hardware
  - HIP — AMD's GPU programming interface
  - SYCL — a C++-based heterogeneous programming model

- **Subdiscipline 1.3.4 — Multi-Processor Systems**
  - Symmetric multiprocessing (SMP)
  - Non-uniform memory access (NUMA) architectures
  - Cache coherence protocols at scale: directory-based coherence
  - Interconnect fabrics: PCIe, InfiniBand, high-speed Ethernet
  - OpenMP — a shared-memory parallel programming API
  - MPI — Message Passing Interface, the standard for distributed memory parallel programming

- **Subdiscipline 1.3.5 — Domain-Specific Architectures**
  - Neural network accelerators: Google TPU, Cerebras WSE, Graphcore IPU
  - Systolic arrays — the computational structure underlying TPU matrix units
  - FPGAs as accelerators in data centres
  - Cryptographic accelerators
  - Signal processing and DSP processors
  - Near-memory and in-memory computing

**Current Research Frontier.** Wafer-scale integration. Photonic interconnects. Neuromorphic architectures. Quantum-classical hybrid architectures. Processing-in-memory.

---

### Major Discipline 2 — Operating Systems

*What an operating system is.* An operating system is a layer of software that manages the physical resources of a computer and provides abstractions through which application software can use those resources safely and efficiently.

#### Discipline 2.1 — Process and Thread Management

- **Subdiscipline 2.1.1 — Processes**
  - Process concept: program versus process
  - Process states: new, ready, running, blocked, terminated
  - Process control block (PCB) — the kernel data structure representing a process
  - Context switching — the mechanism of saving and restoring process state
  - Process creation: fork-exec model, CreateProcess on Windows
  - Process termination: exit, wait, zombie processes, orphan processes
  - Inter-process relationships: parent-child hierarchy, process groups, sessions

- **Subdiscipline 2.1.2 — Threads**
  - Thread concept: a lightweight unit of execution within a process
  - User-level threads versus kernel-level threads
  - Thread models: many-to-one, one-to-one, many-to-many
  - POSIX threads (pthreads) API
  - Thread creation, joining, detaching
  - Thread-local storage
  - Fibers and coroutines — cooperative multitasking primitives

- **Subdiscipline 2.1.3 — CPU Scheduling**
  - Scheduling criteria: CPU utilisation, throughput, turnaround time, waiting time, response time
  - Non-preemptive versus preemptive scheduling
  - FIFO/FCFS scheduling
  - Shortest Job First (SJF) scheduling
  - Priority scheduling
  - Round-robin scheduling
  - Multilevel queue scheduling
  - Multilevel feedback queue scheduling
  - Completely Fair Scheduler (CFS) — the Linux scheduler
  - Real-time scheduling: Rate Monotonic Scheduling, Earliest Deadline First
  - Multiprocessor scheduling: load balancing, processor affinity, work stealing
  - NUMA-aware scheduling

#### Discipline 2.2 — Synchronisation and Concurrency

- **Subdiscipline 2.2.1 — Concurrency Problems**
  - Race conditions — when the outcome of a concurrent computation depends on unpredictable timing
  - Critical sections — regions of code that must not be executed concurrently
  - Mutual exclusion — ensuring that at most one thread executes a critical section at a time
  - The producer-consumer problem
  - The readers-writers problem
  - The dining philosophers problem

- **Subdiscipline 2.2.2 — Synchronisation Primitives**
  - Spinlocks — busy-waiting locks
  - Mutexes — locks that sleep when blocked
  - Semaphores — integer-valued synchronisation primitives
  - Condition variables — mechanisms for waiting for conditions to become true
  - Monitors — the combination of a mutex with condition variables
  - Read-write locks — locks that allow multiple concurrent readers or a single writer
  - Barriers — synchronisation points that all threads must reach before any can proceed

- **Subdiscipline 2.2.3 — Deadlock**
  - Deadlock conditions: mutual exclusion, hold-and-wait, no preemption, circular wait
  - Deadlock prevention — structuring resource acquisition to eliminate one necessary condition
  - Deadlock avoidance — the Banker's algorithm
  - Deadlock detection and recovery
  - Livelock, starvation, priority inversion

- **Subdiscipline 2.2.4 — Lock-Free and Wait-Free Algorithms**
  - Compare-and-swap (CAS) — the fundamental atomic operation for lock-free programming
  - Fetch-and-add, test-and-set — other atomic read-modify-write operations
  - ABA problem — a correctness hazard in CAS-based algorithms
  - Lock-free queues, stacks, and linked lists
  - Wait-freedom versus lock-freedom versus obstruction-freedom
  - Hazard pointers — a technique for safe memory reclamation in lock-free data structures
  - Epoch-based reclamation

#### Discipline 2.3 — Memory Management

- **Subdiscipline 2.3.1 — Physical Memory Management**
  - Memory allocation strategies: first fit, best fit, worst fit
  - Fragmentation: external fragmentation, internal fragmentation
  - Buddy system allocator
  - Slab allocator — a caching allocator for kernel objects

- **Subdiscipline 2.3.2 — Virtual Memory Management**
  - Demand paging and page fault handling
  - Page replacement policies: FIFO, Optimal, LRU, Clock algorithm
  - Thrashing — the pathological condition of excessive page faulting
  - Working set model
  - Memory-mapped files and copy-on-write
  - Huge pages and transparent huge pages

- **Subdiscipline 2.3.3 — Heap Allocation**
  - Dynamic memory allocation: malloc, free, realloc
  - Allocator design: segregated free lists, binary buddies
  - Memory fragmentation in allocators
  - Garbage collection: reference counting, mark-and-sweep, generational GC, incremental GC
  - Finalisation and weak references

#### Discipline 2.4 — File Systems and Storage

- **Subdiscipline 2.4.1 — File System Concepts**
  - Files, directories, inodes — the fundamental abstractions of file systems
  - File system hierarchy
  - Hard links and symbolic links
  - File permissions and access control
  - POSIX file API: open, read, write, seek, close, stat

- **Subdiscipline 2.4.2 — File System Implementation**
  - On-disk layout: superblock, inode table, data blocks, free space management
  - Directory implementation: linear lists, hash tables, B-trees
  - inode-based file systems: ext2, ext3, ext4
  - Log-structured file systems: LFS, NILFS
  - Journaling and write-ahead logging — techniques for crash consistency
  - Copy-on-write file systems: ZFS, Btrfs
  - File system caching: page cache, buffer cache
  - VFS layer — the virtual file system abstraction in the Linux kernel

- **Subdiscipline 2.4.3 — Storage Devices**
  - Hard disk drives: mechanical structure, seek time, rotational latency, throughput
  - Solid-state drives: NAND flash, wear levelling, write amplification, FTL
  - NVMe protocol and NVMe SSDs
  - RAID: RAID 0, 1, 5, 6, 10 — combining multiple drives for performance and fault tolerance
  - Storage area networks (SANs) and network-attached storage (NAS)

- **Subdiscipline 2.4.4 — I/O Systems**
  - I/O hardware: ports, buses, controllers
  - Memory-mapped I/O versus port-mapped I/O
  - Programmed I/O, interrupt-driven I/O, direct memory access (DMA)
  - Device drivers — software that abstracts hardware devices for the operating system
  - I/O scheduling: CFQ, deadline, noop
  - Asynchronous I/O: io_uring, libaio, aio

#### Discipline 2.5 — OS Security and Isolation

- **Subdiscipline 2.5.1 — Protection Mechanisms**
  - Privilege levels: kernel mode versus user mode
  - System calls — the interface between user programs and the OS kernel
  - Capability-based security
  - Mandatory access control (MAC), discretionary access control (DAC)
  - SELinux, AppArmor — Linux security modules

- **Subdiscipline 2.5.2 — Virtualisation**
  - Hardware virtualisation: VM exits, VM entries, hypervisor modes
  - Type 1 versus Type 2 hypervisors
  - KVM, VMware, Hyper-V, Xen
  - Paravirtualisation versus full virtualisation
  - Containerisation: namespaces, cgroups, seccomp
  - Docker, OCI container specification
  - Container security: privilege escalation, container escape

**Current Research Frontier.** Unikernels — minimalist OSes specialised for single applications. Exokernels — moving resource management into application space. OS for persistent memory. Formal verification of OS kernels. eBPF — a technology for safely running user-supplied programs in the kernel.

---

### Major Discipline 3 — Networks and Distributed Systems

#### Discipline 3.1 — Computer Networking

- **Subdiscipline 3.1.1 — Network Layering and Models**
  - OSI model: physical, data link, network, transport, session, presentation, application layers
  - TCP/IP model: link, internet, transport, application
  - Protocol encapsulation and decapsulation
  - Protocol design principles: layering, end-to-end argument

- **Subdiscipline 3.1.2 — Physical Layer**
  - Transmission media: copper, optical fibre, wireless
  - Signal encoding: NRZ, Manchester encoding, 8b/10b
  - Modulation techniques: AM, FM, QAM, OFDM
  - Nyquist theorem, Shannon's capacity theorem — theoretical limits on data transmission
  - Error detection: parity, CRC — Cyclic Redundancy Check
  - Error correction: Hamming codes, Reed-Solomon codes, LDPC codes

- **Subdiscipline 3.1.3 — Data Link Layer**
  - Framing — dividing bit streams into discrete messages
  - MAC addresses — link-layer identifiers for network interfaces
  - ARP — Address Resolution Protocol, mapping IP to MAC addresses
  - Ethernet: CSMA/CD — Carrier Sense Multiple Access with Collision Detection
  - Spanning Tree Protocol — eliminating loops in Ethernet networks
  - VLANs — Virtual Local Area Networks
  - Switching and MAC address learning
  - Wi-Fi: 802.11 standards, CSMA/CA — Carrier Sense Multiple Access with Collision Avoidance

- **Subdiscipline 3.1.4 — Network Layer**
  - IP addressing: IPv4, IPv6, CIDR notation
  - Subnetting and supernetting
  - Routing: destination-based forwarding, longest-prefix matching
  - Routing protocols: RIP, OSPF, BGP — Border Gateway Protocol
  - ICMP — Internet Control Message Protocol
  - NAT — Network Address Translation
  - Tunneling and encapsulation: GRE, VXLAN, IPIP
  - Software-defined networking (SDN) — separating the control plane from the data plane
  - OpenFlow protocol

- **Subdiscipline 3.1.5 — Transport Layer**
  - UDP — User Datagram Protocol: connectionless, unreliable, low overhead
  - TCP — Transmission Control Protocol: connection-oriented, reliable, ordered
  - TCP connection establishment: three-way handshake
  - TCP flow control: sliding window protocol
  - TCP congestion control: slow start, congestion avoidance, fast retransmit, fast recovery
  - Cubic TCP, BBR — modern congestion control algorithms
  - QUIC — a modern transport protocol built on UDP
  - SCTP — Stream Control Transmission Protocol

- **Subdiscipline 3.1.6 — Application Layer**
  - DNS — Domain Name System: translating hostnames to IP addresses
  - HTTP/1.1, HTTP/2, HTTP/3 — protocols for web content transfer
  - TLS — Transport Layer Security: cryptographic protocol for secure communication
  - SMTP, IMAP, POP3 — email protocols
  - SSH — Secure Shell
  - WebSockets — a protocol for bidirectional communication over HTTP
  - gRPC — a high-performance RPC framework
  - REST, GraphQL — API design paradigms

#### Discipline 3.2 — Distributed Systems

*What a distributed system is.* A distributed system is a collection of computing nodes that communicate by passing messages over a network, with no shared memory, to collectively provide a service or perform a computation.

- **Subdiscipline 3.2.1 — Fundamental Challenges**
  - Partial failures — some nodes can fail while others continue running
  - Unbounded network delays — messages can take arbitrarily long to arrive
  - Lack of global time — no single clock that all nodes agree on
  - Byzantine failures — nodes that behave arbitrarily, including maliciously
  - The two generals problem — impossibility of reaching agreement over an unreliable channel
  - The Byzantine generals problem

- **Subdiscipline 3.2.2 — Time and Ordering**
  - Physical clocks and clock drift
  - Network Time Protocol (NTP)
  - Logical clocks — clocks that capture causal relationships rather than physical time
  - Lamport timestamps — a simple logical clock
  - Vector clocks — logical clocks that capture concurrent versus causally related events
  - Happened-before relation
  - Causality and causal consistency

- **Subdiscipline 3.2.3 — Consistency Models**
  - Linearisability — the strongest consistency model: every operation appears to take effect instantaneously at some point between its invocation and completion
  - Sequential consistency
  - Causal consistency
  - Eventual consistency
  - CAP theorem — a distributed system can provide at most two of: consistency, availability, partition tolerance
  - PACELC theorem — an extension of CAP accounting for latency trade-offs in the absence of partition
  - Consistency models in databases: ACID properties

- **Subdiscipline 3.2.4 — Consensus**
  - Consensus problem: getting distributed nodes to agree on a single value despite failures
  - FLP impossibility — it is impossible to solve consensus deterministically in an asynchronous system with even one faulty node
  - Paxos — the foundational consensus algorithm
  - Multi-Paxos
  - Raft — a consensus algorithm designed for understandability
  - Viewstamped Replication
  - Byzantine fault-tolerant consensus: PBFT, Tendermint, HotStuff

- **Subdiscipline 3.2.5 — Replication**
  - Reasons for replication: fault tolerance, availability, performance
  - Single-leader replication
  - Multi-leader replication and conflict resolution
  - Leaderless replication: Dynamo-style systems
  - Quorum reads and writes
  - Chain replication
  - State machine replication

- **Subdiscipline 3.2.6 — Distributed Transactions**
  - Two-phase commit (2PC) — the standard protocol for distributed atomic commitment
  - Three-phase commit (3PC)
  - Saga pattern — long-running transactions as sequences of compensatable steps
  - Distributed deadlock detection
  - Optimistic versus pessimistic concurrency control

- **Subdiscipline 3.2.7 — Distributed Data Systems**
  - Distributed key-value stores: Dynamo, Cassandra, Redis Cluster
  - Distributed databases: Google Spanner, CockroachDB, TiDB
  - Distributed file systems: GFS, HDFS
  - Distributed stream processing: Kafka, Flink, Spark Streaming
  - Content-addressable storage

**Current Research Frontier.** Geo-distributed consensus at sub-second latency. Serverless and FaaS architectures. CRDTs — Conflict-free Replicated Data Types — for eventual consistency without coordination. Formal verification of distributed protocols. Verifiable distributed systems.

---

### Major Discipline 4 — Databases and Storage Systems

#### Discipline 4.1 — Relational Databases

- **Subdiscipline 4.1.1 — Relational Model**
  - Relations, tuples, attributes — the mathematical foundation
  - Relational algebra: selection, projection, union, difference, Cartesian product, join
  - Relational calculus: tuple relational calculus, domain relational calculus
  - SQL — Structured Query Language: the dominant relational query language
  - Normalisation: 1NF, 2NF, 3NF, BCNF, 4NF, 5NF — eliminating redundancy and anomalies
  - Functional dependencies, multivalued dependencies
  - Entity-relationship modelling

- **Subdiscipline 4.1.2 — Query Processing and Optimisation**
  - Query parsing and validation
  - Query plan generation: logical plan, physical plan
  - Operator algorithms: nested-loop join, hash join, sort-merge join, index nested-loop join
  - Cost estimation: selectivity estimation, cardinality estimation, I/O cost models
  - Join ordering: dynamic programming for optimal join order
  - Query optimiser architecture
  - Adaptive query execution

- **Subdiscipline 4.1.3 — Indexing**
  - B-tree and B+ tree indexes — the most widely used database index structure
  - Hash indexes
  - Bitmap indexes
  - Full-text indexes
  - Spatial indexes: R-trees
  - Clustered versus non-clustered indexes
  - Index selection and design

- **Subdiscipline 4.1.4 — Transaction Processing**
  - ACID properties: Atomicity, Consistency, Isolation, Durability
  - Concurrency control: two-phase locking (2PL), optimistic concurrency control, multi-version concurrency control (MVCC)
  - Isolation levels: read uncommitted, read committed, repeatable read, serialisable
  - Phantom reads, non-repeatable reads, dirty reads
  - Write-ahead logging (WAL) for durability
  - Recovery: ARIES algorithm

#### Discipline 4.2 — Non-Relational Databases

- **Subdiscipline 4.2.1 — Document Stores**
  - Document model: JSON/BSON documents
  - Query and indexing in document stores
  - MongoDB architecture and replication
  - Schema flexibility and its trade-offs

- **Subdiscipline 4.2.2 — Wide-Column Stores**
  - Column family model
  - Cassandra: consistent hashing, virtual nodes, gossip protocol
  - HBase: BigTable model, LSM tree storage

- **Subdiscipline 4.2.3 — Graph Databases**
  - Property graph model
  - Graph query languages: Cypher, Gremlin, SPARQL
  - Neo4j, Amazon Neptune
  - Graph algorithms: BFS, DFS, shortest path, PageRank, community detection

- **Subdiscipline 4.2.4 — Time-Series Databases**
  - Time-series data characteristics: high write rate, time-ordered, often compressed
  - InfluxDB, TimescaleDB, Prometheus
  - Downsampling and retention policies

- **Subdiscipline 4.2.5 — Vector Databases**
  - Approximate nearest neighbour search — finding vectors close to a query vector without exhaustive search
  - HNSW — Hierarchical Navigable Small World graphs
  - IVF — Inverted File Index
  - Pinecone, Weaviate, Milvus, pgvector

#### Discipline 4.3 — Storage Engine Internals

- **Subdiscipline 4.3.1 — Log-Structured Storage**
  - LSM trees — Log-Structured Merge Trees: optimising write performance by accumulating writes in memory before flushing
  - SSTables — Sorted String Tables
  - Compaction strategies: size-tiered, levelled
  - Bloom filters — probabilistic data structures for testing set membership efficiently

- **Subdiscipline 4.3.2 — Page-Based Storage**
  - Buffer pool management
  - Page replacement in database buffer pools
  - Slotted page layout
  - Row stores versus column stores

**Current Research Frontier.** Hardware-software co-design for persistent memory. Learned index structures replacing B-trees with neural networks. NewSQL combining relational semantics with distributed scalability. Database kernels for modern hardware.

---

### Major Discipline 5 — Compilers and Programming Languages

#### Discipline 5.1 — Formal Language Theory

*What formal language theory is.* Formal language theory studies the mathematical properties of languages defined by precise grammatical rules — it provides the theoretical foundations for parsing, compiling, and verifying programs.

- **Subdiscipline 5.1.1 — Automata Theory**
  - Finite automata: deterministic (DFA), non-deterministic (NFA)
  - Regular expressions and their equivalence to finite automata
  - Pumping lemma for regular languages
  - Context-free grammars (CFGs) — grammars powerful enough to describe most programming language syntax
  - Pushdown automata — the class of machines corresponding to context-free grammars
  - Chomsky hierarchy: regular, context-free, context-sensitive, recursively enumerable languages
  - Turing machines — the abstract model of computation
  - Decidability and undecidability
  - The Halting Problem — the prototypical undecidable problem

- **Subdiscipline 5.1.2 — Parsing Theory**
  - Top-down parsing: recursive descent, LL(k) grammars
  - Bottom-up parsing: LR(0), SLR(1), LALR(1), LR(1) grammars
  - Parser generators: yacc/bison, ANTLR
  - Ambiguity in grammars and how to resolve it
  - Error recovery in parsers
  - Generalised parsing: GLR, GLL

#### Discipline 5.2 — Compiler Construction

- **Subdiscipline 5.2.1 — Lexical Analysis**
  - Tokens and lexemes — the basic units of programming language syntax
  - Regular expressions for token specifications
  - Lexer generators: lex, flex
  - Maximal munch rule
  - Handling whitespace, comments, string literals

- **Subdiscipline 5.2.2 — Syntax Analysis**
  - Abstract syntax trees (ASTs) — tree representations of program structure
  - Parse tree versus AST
  - Attribute grammars — adding semantic information to syntactic rules

- **Subdiscipline 5.2.3 — Semantic Analysis**
  - Type checking: static versus dynamic typing
  - Type inference — automatically determining types without explicit annotations
  - Symbol tables — data structures mapping names to their declarations
  - Scope resolution
  - Name mangling

- **Subdiscipline 5.2.4 — Intermediate Representations**
  - Three-address code
  - Static single assignment (SSA) form — each variable assigned exactly once, enabling many optimisations
  - Control flow graphs (CFGs) — graph representations of program control flow
  - LLVM IR — the intermediate representation of the LLVM compiler infrastructure
  - Continuation-passing style (CPS)

- **Subdiscipline 5.2.5 — Compiler Optimisation**
  - Local optimisations: constant folding, constant propagation, dead code elimination
  - Global optimisations: common subexpression elimination, code motion
  - Loop optimisations: loop invariant code motion, loop unrolling, loop fusion, loop tiling
  - Inlining — replacing a function call with the function body
  - Interprocedural optimisation
  - Auto-vectorisation — automatically using SIMD instructions
  - Polyhedral model — a mathematical framework for loop nest optimisation
  - Profile-guided optimisation (PGO)

- **Subdiscipline 5.2.6 — Code Generation**
  - Instruction selection
  - Register allocation: graph colouring register allocation
  - Instruction scheduling
  - Calling convention implementation
  - Debug information generation: DWARF

- **Subdiscipline 5.2.7 — Runtime Systems**
  - Memory allocators for runtime systems
  - Garbage collectors: design and implementation
  - Just-in-time (JIT) compilation
  - Interpreter design: bytecode interpreters, direct threading
  - Runtime type information

#### Discipline 5.3 — Programming Language Design and Theory

- **Subdiscipline 5.3.1 — Type Theory**
  - Simply typed lambda calculus — the foundational formal model of typed computation
  - Parametric polymorphism — types that are parameterised by other types
  - Subtype polymorphism — a type can be used wherever a supertype is expected
  - Ad-hoc polymorphism / overloading
  - Hindley-Milner type inference algorithm
  - System F — the polymorphic lambda calculus
  - Dependent types — types that depend on values, enabling highly precise type specifications
  - Linear types — types that track resource usage
  - Intersection and union types

- **Subdiscipline 5.3.2 — Programming Paradigms**
  - Imperative programming — describing computation as sequences of state changes
  - Object-oriented programming — organising programs around objects with encapsulated state
  - Functional programming — computing by evaluating expressions without side effects
  - Logic programming — computing by expressing logical relationships and querying them
  - Concurrent programming models: actors, communicating sequential processes (CSP), software transactional memory

- **Subdiscipline 5.3.3 — Language Semantics**
  - Operational semantics — defining language meaning by describing evaluation steps
  - Denotational semantics — mapping programs to mathematical objects
  - Axiomatic semantics — defining program correctness via logical assertions
  - Hoare logic — a formal system for reasoning about program correctness
  - Separation logic — extending Hoare logic to reason about heap memory

- **Subdiscipline 5.3.4 — Memory Models**
  - Sequential consistency
  - The C++ memory model
  - The Java memory model
  - Relaxed memory models: total store order, partial store order
  - Memory model formalisation and verification

**Current Research Frontier.** Gradual typing — adding types incrementally to dynamic languages. Effect systems — tracking computational effects in types. Dependent type theory and proof assistants. Verified compilers: CompCert. Rust's ownership system as a model for safe systems programming. MLIR — a compiler infrastructure for heterogeneous computing.

---

### Major Discipline 6 — Programming Languages in Depth

#### Discipline 6.1 — C

- Memory model and undefined behaviour — the central challenge of C programming
- Pointer arithmetic, pointer aliasing, strict aliasing rules
- C standard library: string handling, I/O, math, memory allocation
- C11/C17 standards: atomics, threads, static assertions
- Preprocessing: macros, conditional compilation, include guards
- Linkage and the linker: symbols, object files, libraries, dynamic linking
- Inline assembly
- C ABI and calling conventions
- Implementing data structures in C: linked lists, hash maps, trees
- C in systems programming: file descriptors, signals, sockets, mmap

#### Discipline 6.2 — C++

- Object model: classes, inheritance, virtual dispatch, vtables
- Value categories: lvalues, rvalues, xvalues
- Move semantics and rvalue references
- Copy elision and return value optimisation (RVO, NRVO)
- Templates: function templates, class templates, template specialisation, variadic templates
- Template metaprogramming and constexpr evaluation
- SFINAE and concepts — mechanisms for constraining template parameters
- Standard Template Library (STL): containers, iterators, algorithms
- The Ranges library
- Smart pointers: unique_ptr, shared_ptr, weak_ptr
- RAII — Resource Acquisition Is Initialisation: the central C++ resource management idiom
- C++ memory model and atomics
- Coroutines in C++20
- Modules in C++20
- Exception handling and exception safety guarantees
- Zero-cost abstractions and performance engineering in C++

#### Discipline 6.3 — Rust

- Ownership, borrowing, lifetimes — Rust's central mechanism for memory safety without garbage collection
- The borrow checker — the compiler component that enforces ownership rules
- References and borrowing rules
- Lifetimes and lifetime annotations
- Move semantics in Rust
- Structs, enums, pattern matching
- Traits — Rust's mechanism for ad-hoc polymorphism
- Generics and trait bounds
- Error handling: Result, Option, the ? operator
- Closures and the Fn, FnMut, FnOnce traits
- Iterators and the Iterator trait
- Smart pointers: Box, Rc, Arc, RefCell
- Interior mutability pattern
- Unsafe Rust — controlled escape from the safety guarantees
- Concurrency in Rust: threads, channels, mutex, atomic types
- Async/await and the Future trait
- The Tokio async runtime
- Rust's module system and crate organisation
- Macros: declarative macros, procedural macros
- The Rust standard library in depth

#### Discipline 6.4 — Python

- Python object model: everything is an object, type system, metaclasses
- The Python data model: dunder methods, operator overloading
- Iterators and generators
- Decorators — functions that transform other functions
- Context managers and the with statement
- Python's memory model: reference counting, cycle detection
- The Global Interpreter Lock (GIL) and its implications for concurrency
- Concurrency in Python: threading, multiprocessing, asyncio, concurrent.futures
- Python type annotations and static type checking with mypy
- CPython internals: bytecode, the eval loop, frame objects
- Python C extensions and the C API
- Cython, PyPy, and alternative Python implementations
- NumPy internals: array memory layout, broadcasting, vectorised operations
- Scientific Python ecosystem: SciPy, Pandas, Matplotlib

#### Discipline 6.5 — Assembly Language

- x86-64 instruction set: data movement, arithmetic, logic, control flow, string operations
- Registers: general-purpose, segment, control, debug registers
- Calling conventions: System V AMD64 ABI, Windows x64 ABI
- Stack frame layout and stack discipline
- Inline assembly in C and C++
- SIMD intrinsics: SSE, AVX, AVX-512
- ARM64 assembly
- RISC-V assembly
- Assembly language for embedded systems
- Reading and understanding compiler output
- Performance analysis at the instruction level

**Current Research Frontier.** Formal semantics of C, C++, and assembly. Rust verification with Prusti, Creusot. Languages for quantum computing. Languages for differential privacy. Languages for probabilistic programming.

---

### Major Discipline 7 — Systems Programming and Performance Engineering

#### Discipline 7.1 — Systems Programming

- Writing operating system components: device drivers, kernel modules
- System call implementation and the kernel-user boundary
- Signal handling and asynchronous programming in Unix
- POSIX API: files, processes, threads, IPC, sockets, timers
- Memory-mapped I/O and zero-copy techniques
- Embedded systems programming: bare metal, RTOS, hardware abstraction
- Real-time programming: latency requirements, priority inversion avoidance, WCET analysis
- Firmware development

#### Discipline 7.2 — Performance Engineering

- Performance measurement methodology: why measurement must precede optimisation
- Profiling tools: perf, gprof, Valgrind, Intel VTune, AMD uProf
- Sampling versus instrumentation profiling
- Flame graphs — a visualisation of profiling data
- Microbenchmarking: methodology, pitfalls, JMH, Google Benchmark
- The roofline model — relating performance to arithmetic intensity and memory bandwidth
- Cache performance optimisation: data layout, access patterns, prefetching
- Branch prediction optimisation
- SIMD optimisation: intrinsics, auto-vectorisation, SIMD-friendly data layout
- Memory allocator performance
- Lock contention and false sharing
- System-level performance: I/O, network, OS scheduling effects
- Performance debugging: off-CPU analysis, lock profiling

**Current Research Frontier.** Dataflow architectures for latency-critical systems. Auto-tuning and machine learning for performance optimisation. Formal performance models. Hardware performance counters and their use in production.

---

## Part II — Mathematics & Computational Science

### Field Overview

Mathematics is the discipline of rigorous reasoning about abstract structures. It provides the most precise and general language available for describing the world, and its methods — proof, abstraction, formalisation — produce knowledge that is certain rather than merely probable. Computational Science is the discipline of translating mathematical structures into algorithms and the computational machinery to execute them at scale. Together, they form the theoretical and computational backbone of every other pillar in Project Olympia.

This pillar is not prerequisite knowledge for other pillars. It is an independent domain of extraordinary depth, beauty, and difficulty, whose research frontier is among the most expansive in human intellectual history.

---

### Major Discipline 1 — Foundations and Logic

#### Discipline 1.1 — Mathematical Logic

- **Subdiscipline 1.1.1 — Propositional Logic**
  - Syntax and semantics of propositional logic
  - Truth tables and tautologies
  - Logical connectives: conjunction, disjunction, negation, implication, biconditional
  - Normal forms: conjunctive normal form (CNF), disjunctive normal form (DNF)
  - Resolution — a complete proof procedure for propositional logic
  - SAT problem — Boolean satisfiability, the first NP-complete problem
  - DPLL algorithm, CDCL algorithm — modern SAT solver methods

- **Subdiscipline 1.1.2 — First-Order Logic**
  - Syntax: terms, atomic formulas, quantifiers
  - Semantics: structures, interpretations, satisfaction
  - Free and bound variables
  - Prenex normal form, Skolemisation
  - Unification — the process of finding substitutions that make two terms identical
  - Resolution in first-order logic
  - Completeness theorem: Gödel's completeness theorem for first-order logic
  - Incompleteness: Gödel's first and second incompleteness theorems
  - Tarski's undefinability of truth
  - Löwenheim-Skolem theorem — a result about the sizes of models of first-order theories

- **Subdiscipline 1.1.3 — Proof Theory**
  - Natural deduction — a proof system for first-order logic
  - Sequent calculus
  - Proof normalisation and cut elimination
  - Curry-Howard correspondence — the deep equivalence between proofs and programs
  - Intuitionistic logic and constructive mathematics

- **Subdiscipline 1.1.4 — Model Theory**
  - Models, theories, elementary equivalence
  - Compactness theorem and its applications
  - Ultraproducts
  - Quantifier elimination — showing that formulas can always be put in a quantifier-free form
  - O-minimality

- **Subdiscipline 1.1.5 — Computability Theory**
  - Turing machines: deterministic, non-deterministic, oracle
  - Church-Turing thesis
  - Recursive functions: primitive recursive, general recursive
  - Decidable and semi-decidable sets
  - Rice's theorem — most non-trivial properties of programs are undecidable
  - Reductions and completeness in computability theory
  - Kolmogorov complexity — measuring the intrinsic information content of a string

#### Discipline 1.2 — Complexity Theory

- **Subdiscipline 1.2.1 — Time Complexity**
  - Big-O notation and its precise definition
  - Best case, average case, worst case complexity
  - Complexity classes: P, NP, co-NP, NP-complete, NP-hard
  - NP-completeness: Cook-Levin theorem, reductions
  - Important NP-complete problems: SAT, 3-SAT, vertex cover, clique, Hamiltonian path
  - The P vs NP question — the most important open problem in computer science

- **Subdiscipline 1.2.2 — Space Complexity**
  - PSPACE, NPSPACE, L, NL complexity classes
  - Savitch's theorem
  - Space-time trade-offs

- **Subdiscipline 1.2.3 — Circuit Complexity**
  - Boolean circuits and circuit families
  - Circuit complexity classes: NC, AC, TC
  - Lower bound techniques
  - Relationship to P vs NP

- **Subdiscipline 1.2.4 — Randomised Complexity**
  - Probabilistic Turing machines
  - BPP, RP, ZPP complexity classes
  - Derandomisation
  - Pseudorandom generators

- **Subdiscipline 1.2.5 — Approximation and Parameterised Complexity**
  - Approximation algorithms and approximation ratios
  - APX-hardness, inapproximability results
  - Fixed-parameter tractability
  - Parameterised complexity classes: FPT, W[1], W[2]

**Current Research Frontier.** Algebraic complexity theory. Communication complexity. Geometric complexity theory and GCT approach to P vs NP. Hardness of approximation. Fine-grained complexity.

---

### Major Discipline 2 — Discrete Mathematics and Combinatorics

#### Discipline 2.1 — Combinatorics

- **Subdiscipline 2.1.1 — Enumerative Combinatorics**
  - Permutations and combinations
  - Binomial theorem and Pascal's triangle
  - Multinomial coefficients
  - Inclusion-exclusion principle
  - Pigeonhole principle
  - Generating functions — algebraic objects encoding sequences of combinatorial quantities
  - Ordinary and exponential generating functions
  - Catalan numbers and their combinatorial interpretations
  - Stirling numbers of the first and second kinds
  - Bell numbers, partition numbers

- **Subdiscipline 2.1.2 — Graph Theory**
  - Graphs: vertices, edges, directed and undirected
  - Paths, cycles, trees, forests, spanning trees
  - Connectivity: connected components, strongly connected components
  - Graph colouring: chromatic number, Brooks' theorem, four colour theorem
  - Planar graphs: Euler's formula, Kuratowski's theorem
  - Matching theory: Hall's theorem, maximum matching, perfect matching
  - Network flows: max-flow min-cut theorem, Ford-Fulkerson, Edmonds-Karp
  - Ramsey theory: Ramsey numbers
  - Spectral graph theory: adjacency matrix, Laplacian, eigenvalues of graphs
  - Random graphs: Erdős-Rényi model, threshold phenomena

- **Subdiscipline 2.1.3 — Algebraic Combinatorics**
  - Symmetric functions
  - Young tableaux and the Robinson-Schensted correspondence
  - Representation theory of the symmetric group
  - Polytopes and their face counts: Euler's relation, Dehn-Sommerville relations

#### Discipline 2.2 — Number Theory

- **Subdiscipline 2.2.1 — Elementary Number Theory**
  - Divisibility, primes, unique factorisation
  - Euclidean algorithm and extended Euclidean algorithm
  - Modular arithmetic: Fermat's little theorem, Euler's theorem
  - Chinese Remainder Theorem
  - Quadratic residues, Legendre and Jacobi symbols
  - Primitive roots and discrete logarithms
  - Prime number theorem

- **Subdiscipline 2.2.2 — Algebraic Number Theory**
  - Algebraic integers, rings of integers
  - Ideal class groups, unique factorisation of ideals
  - Quadratic fields, cyclotomic fields
  - p-adic numbers
  - Dirichlet's theorem on primes in arithmetic progressions

- **Subdiscipline 2.2.3 — Analytic Number Theory**
  - Riemann zeta function and its properties
  - Riemann hypothesis — the most famous unsolved problem in mathematics
  - Distribution of prime numbers
  - L-functions

- **Subdiscipline 2.2.4 — Computational Number Theory**
  - Integer factorisation algorithms: trial division, Pollard's rho, quadratic sieve, general number field sieve
  - Primality testing: Miller-Rabin test, AKS primality test
  - Discrete logarithm algorithms: baby-step giant-step, index calculus
  - Cryptographic applications of number theory

**Current Research Frontier.** Langlands programme — a vast web of conjectured connections between number theory, representation theory, and automorphic forms. Bounded gaps between primes. Additive combinatorics. Integer factorisation and the quantum threat.

---

### Major Discipline 3 — Abstract Algebra

#### Discipline 3.1 — Group Theory

- **Subdiscipline 3.1.1 — Fundamentals**
  - Groups: axioms, examples, basic properties
  - Subgroups, cosets, Lagrange's theorem
  - Normal subgroups and quotient groups
  - Group homomorphisms and isomorphism theorems
  - Cyclic groups, direct products
  - Permutation groups: symmetric group, alternating group, Cayley's theorem
  - Group actions, orbits, stabilisers, Burnside's lemma

- **Subdiscipline 3.1.2 — Structure Theory**
  - Sylow theorems — classifying subgroups of prime-power order
  - Solvable and nilpotent groups
  - Simple groups, classification of finite simple groups
  - Free groups and group presentations

#### Discipline 3.2 — Ring and Field Theory

- Rings, subrings, ideals, quotient rings
- Integral domains, unique factorisation domains, principal ideal domains, Euclidean domains
- Polynomial rings, power series rings
- Field extensions, algebraic closure
- Galois theory — the study of symmetries of algebraic equations
- Fundamental theorem of Galois theory
- Constructibility with ruler and compass: classical impossibility proofs
- Finite fields: GF(p^n) — their construction and applications

#### Discipline 3.3 — Linear Algebra (Algebraic)

- Vector spaces over arbitrary fields
- Linear maps, matrices, determinants
- Eigenvalues, eigenvectors, characteristic polynomial
- Jordan normal form, rational canonical form
- Bilinear forms, inner product spaces, spectral theorem
- Tensor products
- Exterior algebra, differential forms (introduction)
- Representation theory: group representations, characters

**Current Research Frontier.** Derived categories and homological algebra. Non-commutative geometry. Quantum groups. Geometric group theory.

---

### Major Discipline 4 — Real and Complex Analysis

#### Discipline 4.1 — Real Analysis

- **Subdiscipline 4.1.1 — Topology of the Real Line**
  - Construction of real numbers: Dedekind cuts, Cauchy sequences
  - Metric spaces: distance, open and closed sets, completeness
  - Sequences and convergence: limits, Cauchy sequences
  - Compactness: Heine-Borel theorem
  - Connectedness
  - Baire category theorem

- **Subdiscipline 4.1.2 — Differential Calculus**
  - Derivatives and their properties
  - Mean value theorem, Taylor's theorem with remainder
  - Differentiation of vector-valued functions
  - Implicit function theorem
  - Inverse function theorem

- **Subdiscipline 4.1.3 — Integral Calculus**
  - Riemann integral: definition, Darboux approach
  - Riemann-Stieltjes integral
  - Improper integrals
  - Fundamental theorem of calculus, rigorous proof
  - Multiple integrals, Fubini's theorem
  - Change of variables in multiple integrals

- **Subdiscipline 4.1.4 — Measure Theory**
  - Sigma-algebras — collections of sets closed under complementation and countable union
  - Measures: properties, construction, Lebesgue measure on R^n
  - Measurable functions
  - Lebesgue integral — extending Riemann integration to a larger class of functions
  - Convergence theorems: monotone convergence, Fatou's lemma, dominated convergence
  - L^p spaces and their completeness
  - Radon-Nikodym theorem
  - Product measures and Fubini's theorem for Lebesgue integrals

- **Subdiscipline 4.1.5 — Functional Analysis**
  - Normed spaces, Banach spaces, Hilbert spaces
  - Bounded linear operators
  - Dual spaces and the Hahn-Banach theorem
  - Open mapping theorem, closed graph theorem, uniform boundedness principle
  - Spectral theory of bounded operators
  - Compact operators
  - Distributions and Sobolev spaces — generalisations of functions crucial in PDEs

#### Discipline 4.2 — Complex Analysis

- **Subdiscipline 4.2.1 — Complex Differentiation**
  - Complex numbers, the complex plane
  - Holomorphic functions — functions that are differentiable in the complex sense
  - Cauchy-Riemann equations — conditions for complex differentiability
  - Analytic functions and power series
  - Elementary functions: exponential, logarithm, trigonometric

- **Subdiscipline 4.2.2 — Complex Integration**
  - Contour integrals
  - Cauchy's theorem and Cauchy's integral formula
  - Taylor series, Laurent series
  - Isolated singularities: removable, poles, essential
  - Residue theorem — computing contour integrals via residues
  - Applications to real integrals

- **Subdiscipline 4.2.3 — Advanced Topics**
  - Analytic continuation
  - Riemann mapping theorem
  - Conformal mappings and their applications
  - Riemann surfaces
  - Elliptic functions, modular forms

**Current Research Frontier.** Geometric measure theory. Non-linear analysis. Teichmüller theory. Several complex variables. Analytic continuation and its computational aspects.

---

### Major Discipline 5 — Topology

#### Discipline 5.1 — Point-Set Topology

- Topological spaces: open sets, closed sets, basis
- Continuous functions, homeomorphisms
- Connectedness, path-connectedness
- Compactness, sequential compactness
- Separation axioms: T1, Hausdorff, regular, normal
- Product topology, quotient topology
- Metrisation theorems

#### Discipline 5.2 — Algebraic Topology

- Homotopy and homotopy equivalence
- Fundamental group and its computation
- Covering spaces
- Simplicial complexes and simplicial homology
- Singular homology, cohomology
- Exact sequences, Mayer-Vietoris sequence
- CW complexes
- Higher homotopy groups
- Fibrations and fibre bundles

#### Discipline 5.3 — Differential Topology and Geometry

- Smooth manifolds — spaces that locally look like Euclidean space
- Tangent vectors, tangent bundles
- Differential forms on manifolds
- De Rham cohomology
- Stokes' theorem on manifolds
- Riemannian metrics, geodesics, curvature
- Gauss-Bonnet theorem

**Current Research Frontier.** Topological data analysis (TDA) — applying topological methods to data. Persistent homology. Low-dimensional topology. Geometric topology. Applications of topology to physics and machine learning.

---

### Major Discipline 6 — Differential Equations

#### Discipline 6.1 — Ordinary Differential Equations

- **Subdiscipline 6.1.1 — First-Order ODEs**
  - Separable equations
  - Linear first-order equations, integrating factors
  - Exact equations
  - Existence and uniqueness: Picard-Lindelöf theorem
  - Euler's method and basic numerical integration

- **Subdiscipline 6.1.2 — Higher-Order ODEs**
  - Linear ODEs with constant coefficients
  - Method of undetermined coefficients, variation of parameters
  - Reduction of order
  - Power series solutions, Frobenius method
  - Bessel functions, Legendre polynomials — special functions arising from ODEs
  - Systems of ODEs, phase plane analysis
  - Stability analysis: Lyapunov functions

- **Subdiscipline 6.1.3 — Dynamical Systems**
  - Autonomous systems, fixed points, limit cycles
  - Linearisation near fixed points
  - Stable and unstable manifolds
  - Bifurcation theory: saddle-node, pitchfork, Hopf bifurcations
  - Chaos: Lorenz system, Lyapunov exponents, strange attractors
  - Poincaré maps
  - Hamiltonian systems and conservation laws

#### Discipline 6.2 — Partial Differential Equations

- **Subdiscipline 6.2.1 — Classical PDEs**
  - Classification: elliptic, parabolic, hyperbolic
  - Laplace and Poisson equations — elliptic PDEs describing steady-state phenomena
  - Heat equation — parabolic PDE describing diffusion
  - Wave equation — hyperbolic PDE describing wave propagation
  - Method of characteristics

- **Subdiscipline 6.2.2 — Solution Methods**
  - Separation of variables
  - Fourier series and Fourier transform methods
  - Green's functions
  - Distributions and weak solutions
  - Variational formulations and weak formulations

- **Subdiscipline 6.2.3 — Modern PDE Theory**
  - Sobolev spaces and elliptic regularity
  - Maximum principles
  - Nonlinear PDEs: Navier-Stokes equations, Hamilton-Jacobi equations, conservation laws
  - Viscosity solutions

**Current Research Frontier.** Regularity of Navier-Stokes solutions — a Millennium Prize Problem. Geometric flows: Ricci flow, mean curvature flow. PDEs in machine learning: physics-informed neural networks, neural PDEs.

---

### Major Discipline 7 — Linear Algebra and Matrix Analysis

#### Discipline 7.1 — Core Linear Algebra

- Vector spaces, subspaces, basis, dimension
- Linear maps, null space, column space, rank-nullity theorem
- Matrix operations: addition, multiplication, transpose, inverse
- Determinants: definition, properties, geometric interpretation
- Eigenvalues and eigenvectors
- Diagonalisation
- Symmetric matrices and the spectral theorem
- Positive definite matrices and their characterisations

#### Discipline 7.2 — Matrix Factorizations

- LU decomposition with partial pivoting
- QR decomposition: Gram-Schmidt, Householder reflectors, Givens rotations
- Cholesky decomposition for positive definite matrices
- Singular Value Decomposition (SVD) — the most informative matrix factorisation
- Applications of SVD: low-rank approximation, pseudoinverse, PCA
- Eigendecomposition versus SVD
- Schur decomposition

#### Discipline 7.3 — Numerical Linear Algebra

- Floating-point arithmetic: IEEE 754 standard
- Condition numbers — measuring the sensitivity of a problem to perturbations
- Backward stability and forward stability
- Direct solvers for linear systems: Gaussian elimination, LU, Cholesky
- Iterative solvers: Jacobi, Gauss-Seidel, SOR
- Krylov subspace methods: conjugate gradient, GMRES, BiCGSTAB
- Preconditioning — transforming linear systems to improve convergence
- Eigenvalue algorithms: power iteration, QR algorithm, Lanczos, Arnoldi

#### Discipline 7.4 — Randomised Linear Algebra

- Sketching and random projections — using randomness to reduce dimensionality
- Johnson-Lindenstrauss lemma
- Randomised SVD
- Randomised least squares
- Randomised preconditioning

**Current Research Frontier.** Tensor decompositions. Structured matrices: Toeplitz, circulant, hierarchical. Randomised numerical linear algebra. Applications of linear algebra to machine learning theory.

---

### Major Discipline 8 — Probability Theory and Stochastic Processes

#### Discipline 8.1 — Foundations of Probability

- Probability spaces: sample space, sigma-algebra, probability measure
- Random variables: definition, distribution functions
- Expectation, variance, moments, moment generating functions
- Characteristic functions (Fourier transforms of distributions)
- Independence, conditional probability, Bayes' theorem
- Common distributions: Bernoulli, binomial, Poisson, geometric, uniform, exponential, Gaussian, gamma, beta, Dirichlet

#### Discipline 8.2 — Limit Theorems

- Law of large numbers: weak and strong versions
- Central limit theorem: statement, proof, extensions
- Berry-Esseen theorem — rate of convergence in the CLT
- Large deviation theory: Cramér's theorem, Sanov's theorem
- Concentration inequalities: Markov, Chebyshev, Chernoff, Hoeffding, Azuma

#### Discipline 8.3 — Stochastic Processes

- **Subdiscipline 8.3.1 — Discrete-Time Processes**
  - Random walks: simple random walk, return probabilities, recurrence versus transience
  - Markov chains: definition, transition matrices, stationarity
  - Classification of states: recurrence, transience, periodicity
  - Ergodic theorem for Markov chains
  - Mixing times and spectral gap
  - Martingales: definition, optional stopping theorem, convergence theorems

- **Subdiscipline 8.3.2 — Continuous-Time Processes**
  - Poisson process: definition, properties, Poisson arrivals see time averages (PASTA)
  - Continuous-time Markov chains, generator matrix
  - Brownian motion: definition, properties, sample path regularity
  - Wiener process and its construction
  - Gaussian processes: definition, covariance functions, sample paths
  - Lévy processes

- **Subdiscipline 8.3.3 — Stochastic Calculus**
  - Itô integral — the stochastic integral with respect to Brownian motion
  - Itô's lemma — the chain rule for stochastic calculus
  - Stochastic differential equations (SDEs): existence and uniqueness
  - Ornstein-Uhlenbeck process
  - Geometric Brownian motion — the foundation of Black-Scholes
  - Girsanov's theorem — change of measure for SDEs
  - Martingale representation theorem

**Current Research Frontier.** Rough paths theory. Stochastic partial differential equations. Universality results. Random matrix theory. Interacting particle systems and mean-field limits.

---

### Major Discipline 9 — Statistics and Statistical Inference

#### Discipline 9.1 — Classical Statistical Inference

- **Subdiscipline 9.1.1 — Point Estimation**
  - Statistical models: parametric, semi-parametric, non-parametric
  - Estimators: bias, variance, mean squared error
  - Sufficient statistics, Fisher-Neyman factorisation theorem
  - Completeness and the Rao-Blackwell theorem
  - Maximum likelihood estimation: properties, asymptotic theory
  - Method of moments
  - Cramér-Rao lower bound — a lower bound on the variance of unbiased estimators
  - Efficiency and asymptotic efficiency

- **Subdiscipline 9.1.2 — Hypothesis Testing**
  - Null and alternative hypotheses, significance level, power
  - Type I and Type II errors
  - Neyman-Pearson lemma — the most powerful test for simple hypotheses
  - Uniformly most powerful tests
  - Likelihood ratio tests
  - Score tests, Wald tests
  - Multiple testing: Bonferroni correction, Benjamini-Hochberg procedure, false discovery rate

- **Subdiscipline 9.1.3 — Confidence Intervals**
  - Construction via pivot quantities
  - Asymptotic confidence intervals
  - Bootstrap confidence intervals

#### Discipline 9.2 — Bayesian Statistics

- Prior distributions, likelihood, posterior distributions
- Conjugate priors
- Bayesian point estimates: posterior mean, median, mode
- Credible intervals
- Bayesian model comparison: Bayes factors, marginal likelihood
- Empirical Bayes
- Hierarchical models
- Markov Chain Monte Carlo (MCMC): Metropolis-Hastings, Gibbs sampling
- Variational inference
- Approximate Bayesian Computation (ABC)

#### Discipline 9.3 — Regression and Generalised Linear Models

- Simple and multiple linear regression
- Ordinary least squares: derivation, properties, geometric interpretation
- Gauss-Markov theorem
- Model diagnostics: residual analysis, influence measures
- Generalised linear models: logistic regression, Poisson regression, probit
- Non-parametric regression: kernel regression, splines, LOESS
- Regularisation: ridge regression, LASSO, elastic net
- Variable selection: AIC, BIC, cross-validation

#### Discipline 9.4 — Multivariate Statistics

- Multivariate normal distribution
- Hotelling's T-squared test
- Multivariate regression
- MANOVA
- Principal Component Analysis (PCA): derivation from SVD, interpretation
- Factor analysis
- Discriminant analysis
- Cluster analysis: k-means, hierarchical clustering, Gaussian mixture models

**Current Research Frontier.** High-dimensional statistics: the p >> n regime. Sparse estimation and compressed sensing. Conformal prediction and distribution-free inference. Valid selective inference. Random matrix theory in statistics.

---

### Major Discipline 10 — Numerical Analysis and Scientific Computing

#### Discipline 10.1 — Numerical Methods Foundations

- Floating-point representation and arithmetic
- Round-off errors and error propagation
- Numerical stability: forward and backward error analysis
- Condition numbers for problems and algorithms
- Convergence rates: linear, quadratic, superlinear

#### Discipline 10.2 — Numerical Linear Algebra (see above)

#### Discipline 10.3 — Numerical Optimisation

- Convex sets, convex functions: definitions, properties, examples
- First-order optimality conditions: gradient conditions, KKT conditions
- Gradient descent: convergence analysis, step size selection
- Newton's method: quadratic convergence, implementation
- Quasi-Newton methods: BFGS, L-BFGS
- Conjugate gradient method for optimisation
- Constrained optimisation: Lagrangian, augmented Lagrangian, penalty methods
- Interior point methods: barrier method, primal-dual interior point
- Linear programming: simplex method, revised simplex, duality theory
- Integer programming: branch and bound, cutting planes
- Nonlinear programming
- Stochastic optimisation: SGD, Adam, Adagrad, RMSProp
- Global optimisation: basin hopping, differential evolution, simulated annealing

#### Discipline 10.4 — Numerical Integration and Differential Equations

- Newton-Cotes quadrature: trapezoidal rule, Simpson's rule
- Gaussian quadrature — optimally accurate integration rules
- Adaptive quadrature
- Monte Carlo integration — using random sampling to estimate integrals
- Numerical ODE solvers: Euler, Runge-Kutta, Adams-Bashforth, Adams-Moulton
- Stiffness and implicit methods: backward Euler, trapezoidal, BDF methods
- Numerical PDE solvers: finite difference, finite element, finite volume methods
- Spectral methods for PDEs

#### Discipline 10.5 — High-Performance Scientific Computing

- Structured and unstructured mesh computations
- Domain decomposition methods for parallel PDEs
- Fast multipole method
- FFT — Fast Fourier Transform: algorithm, complexity, applications
- Hierarchical matrix methods (H-matrices, H^2-matrices)
- GPU-accelerated scientific computing
- Mixed-precision computation

**Current Research Frontier.** Physics-informed neural networks (PINNs). Neural operators. Randomised numerical methods at scale. Scientific computing on exascale systems. Automatic differentiation in scientific computing.

---

### Major Discipline 11 — Optimisation

#### Discipline 11.1 — Convex Optimisation

- Convexity: sets, functions, operations preserving convexity
- Duality theory: Lagrangian duality, strong and weak duality, Slater's condition
- Conic programming: linear, quadratic, second-order cone, semidefinite programming
- Semidefinite programming (SDP) applications: control, combinatorics, graph theory
- Interior point methods: theory and implementation
- Decomposition methods: Benders, Dantzig-Wolfe
- ADMM — Alternating Direction Method of Multipliers

#### Discipline 11.2 — Non-Convex Optimisation

- Local minima, saddle points, their prevalence in neural network loss landscapes
- Gradient descent in non-convex settings: convergence to stationary points
- Landscape analysis for neural networks
- Second-order methods for non-convex optimisation
- Global optimisation: branch and bound, spatial branch and bound

#### Discipline 11.3 — Combinatorial Optimisation

- Graph algorithms as optimisation: shortest path, minimum spanning tree, maximum flow
- Matching and assignment problems
- Travelling salesman problem and its relatives
- Integer linear programming: branch and bound, cutting plane methods
- Approximation algorithms for NP-hard combinatorial problems
- Online optimisation and competitive analysis

**Current Research Frontier.** Machine learning for combinatorial optimisation. Sum-of-squares hierarchy. Quantum optimisation. Optimisation in games and multi-agent settings.

---

## Part III — Artificial Intelligence

### Field Overview

Artificial Intelligence is the scientific and engineering discipline concerned with creating computational systems that exhibit intelligent behaviour — perception, reasoning, learning, communication, planning, and autonomous action. It spans theoretical foundations rooted in mathematics and logic, computational methods requiring systems expertise, and profound empirical questions about the nature of learning and intelligence.

Project Olympia approaches AI as a scientific discipline in its own right, not merely as a set of tools. The Olympian pursues AI to understand it fully — its foundations, its mechanisms, its limits, and its relationship to the broader questions of intelligence, computation, and knowledge.

---

### Major Discipline 1 — Foundations of Artificial Intelligence

#### Discipline 1.1 — History and Philosophy of AI

- Origins of AI: Turing's foundational papers, the Dartmouth workshop
- Symbolic AI period: LISP, expert systems, GOFAI
- First and second AI winters: causes and lessons
- The connectionist resurgence
- Deep learning revolution
- Philosophy of mind relevance: functionalism, Chinese Room argument, consciousness
- Intelligence: definitions, Turing test, alternative proposals
- Artificial general intelligence (AGI): definitions, timelines, debates

#### Discipline 1.2 — Search and Classical Planning

- State space representation
- Uninformed search: BFS, DFS, iterative deepening, bidirectional search
- Informed search: A* algorithm, heuristic design, admissible heuristics
- Adversarial search: minimax algorithm, alpha-beta pruning
- Monte Carlo Tree Search (MCTS) — the search algorithm underlying AlphaGo
- Classical planning: STRIPS representation, PDDL
- Satisficing versus optimal planning
- Heuristic search in planning

#### Discipline 1.3 — Knowledge Representation and Reasoning

- Propositional and first-order logic in AI
- Knowledge bases and inference engines
- Description logics and ontologies
- OWL — Web Ontology Language
- Semantic networks, frames
- Common-sense reasoning challenges
- Theorem proving and automated reasoning
- Probabilistic logic and Markov logic networks

---

### Major Discipline 2 — Classical Machine Learning

#### Discipline 2.1 — Statistical Learning Theory

- **Subdiscipline 2.1.1 — PAC Learning**
  - Probably Approximately Correct (PAC) framework — when is a concept class learnable?
  - VC dimension — measuring the complexity of a hypothesis class
  - Fundamental theorem of statistical learning: VC dimension characterises learnability
  - Sample complexity bounds
  - Rademacher complexity

- **Subdiscipline 2.1.2 — Bias-Variance Trade-off**
  - Decomposition of mean squared error into bias and variance
  - Overfitting and underfitting
  - Model complexity and generalisation
  - Regularisation as bias introduction
  - Double descent phenomenon — the surprising improvement in performance with very large models

- **Subdiscipline 2.1.3 — Information-Theoretic Foundations**
  - Entropy, mutual information, KL divergence
  - MDL — Minimum Description Length principle
  - Information-theoretic lower bounds on learning

#### Discipline 2.2 — Supervised Learning Methods

- **Subdiscipline 2.2.1 — Linear Methods**
  - Linear regression, ridge regression, LASSO
  - Logistic regression, regularised logistic regression
  - Linear discriminant analysis
  - Perceptron algorithm, convergence theorem

- **Subdiscipline 2.2.2 — Kernel Methods**
  - Kernels: definition, Mercer's theorem — conditions for a function to be a valid kernel
  - Feature maps and the kernel trick — computing inner products in high-dimensional spaces implicitly
  - Support Vector Machines (SVMs): hard-margin, soft-margin, dual formulation
  - Kernel ridge regression
  - Gaussian processes as kernel methods
  - Reproducing Kernel Hilbert Spaces (RKHS)

- **Subdiscipline 2.2.3 — Tree-Based Methods**
  - Decision trees: CART algorithm, splitting criteria (Gini, entropy)
  - Random forests — ensembles of trees trained on random subsets
  - Gradient boosting machines: XGBoost, LightGBM, CatBoost
  - Extremely randomised trees

- **Subdiscipline 2.2.4 — Ensemble Methods**
  - Bagging — training models on bootstrap samples and aggregating
  - Boosting — sequentially training models to correct predecessor errors
  - AdaBoost
  - Stacking — using a meta-learner to combine base learner predictions

- **Subdiscipline 2.2.5 — Nearest Neighbour Methods**
  - k-nearest neighbours: classification and regression
  - Voronoi diagrams and decision boundaries
  - Efficient data structures for nearest neighbour search: KD-trees, ball trees
  - Curse of dimensionality

#### Discipline 2.3 — Unsupervised Learning

- **Subdiscipline 2.3.1 — Clustering**
  - k-means and k-means++ initialisation
  - Gaussian Mixture Models (GMMs) and Expectation-Maximisation (EM)
  - Hierarchical clustering: agglomerative, divisive
  - DBSCAN — density-based clustering
  - Spectral clustering

- **Subdiscipline 2.3.2 — Dimensionality Reduction**
  - Principal Component Analysis (PCA): derivation, interpretation, limitations
  - Independent Component Analysis (ICA)
  - Non-negative Matrix Factorisation (NMF)
  - t-SNE — t-distributed Stochastic Neighbour Embedding: for visualisation
  - UMAP — Uniform Manifold Approximation and Projection
  - Autoencoders as dimensionality reduction

- **Subdiscipline 2.3.3 — Density Estimation**
  - Histograms and their limitations
  - Kernel density estimation
  - Normalising flows — exact density estimation using invertible transformations
  - Variational Autoencoders (VAEs): ELBO, reparameterisation trick

#### Discipline 2.4 — Probabilistic Graphical Models

- Bayesian networks: directed acyclic graphs, conditional independence
- Markov Random Fields: undirected graphical models
- Factor graphs
- Inference in graphical models: variable elimination, belief propagation
- Learning graphical models: structure learning, parameter learning
- Hidden Markov Models (HMMs) — sequential models with latent states
  - Viterbi algorithm — finding the most probable sequence of latent states
  - Baum-Welch algorithm — learning HMM parameters
- Conditional Random Fields (CRFs)
- Latent Dirichlet Allocation (LDA) — a topic model for text

---

### Major Discipline 3 — Deep Learning

#### Discipline 3.1 — Fundamentals of Neural Networks

- **Subdiscipline 3.1.1 — Perceptron and Multi-Layer Networks**
  - Single-layer perceptron: geometry of linear classification
  - Multi-layer perceptron (MLP): universal approximation theorems
  - Activation functions: sigmoid, tanh, ReLU, GELU, Swish, Mish
  - Loss functions: cross-entropy, mean squared error, Huber loss, focal loss

- **Subdiscipline 3.1.2 — Backpropagation**
  - Forward pass and backward pass
  - Chain rule for nested functions
  - Computational graph representation
  - Backpropagation algorithm: derivation, matrix form
  - Gradient flow in deep networks
  - Vanishing and exploding gradients: causes and solutions

- **Subdiscipline 3.1.3 — Optimisation for Deep Learning**
  - SGD: mini-batch gradient descent, effect of batch size
  - Momentum methods: SGD with momentum, Nesterov momentum
  - Adaptive learning rate methods: Adagrad, RMSProp, Adam, AdamW
  - Learning rate schedules: step decay, cosine annealing, warmup
  - Gradient clipping
  - Second-order methods for deep learning: K-FAC

- **Subdiscipline 3.1.4 — Regularisation**
  - L2 regularisation (weight decay)
  - L1 regularisation and sparsity
  - Dropout — randomly deactivating neurons during training
  - Batch normalisation — normalising activations within a training batch
  - Layer normalisation, group normalisation, instance normalisation
  - Data augmentation
  - Early stopping

#### Discipline 3.2 — Convolutional Neural Networks

- Convolution operation: discrete convolution, cross-correlation
- Convolutional layers: filters, stride, padding, receptive field
- Pooling layers: max pooling, average pooling, global average pooling
- CNN architectures: LeNet, AlexNet, VGG, ResNet, Inception, DenseNet, EfficientNet, ConvNeXt
- Residual connections and skip connections
- Depthwise separable convolutions
- Object detection: R-CNN family, YOLO, SSD, DETR
- Semantic segmentation: FCN, U-Net, DeepLab
- Instance segmentation: Mask R-CNN

#### Discipline 3.3 — Recurrent Neural Networks and Sequence Models

- Vanilla RNNs: architecture, backpropagation through time (BPTT)
- Vanishing gradient problem in RNNs
- LSTM — Long Short-Term Memory: cell state, input/forget/output gates
- GRU — Gated Recurrent Unit
- Bidirectional RNNs
- Sequence-to-sequence models with encoder-decoder architecture
- Attention mechanisms: additive attention (Bahdanau), multiplicative attention (Luong)

#### Discipline 3.4 — Transformer Architecture

- **Subdiscipline 3.4.1 — Attention Mechanisms**
  - Scaled dot-product attention: query, key, value formulation
  - Multi-head attention — running multiple attention computations in parallel
  - Self-attention — attending to different positions within the same sequence
  - Cross-attention — attending from one sequence to another
  - Computational complexity of attention: O(n^2) in sequence length
  - Efficient attention variants: linear attention, sparse attention, FlashAttention

- **Subdiscipline 3.4.2 — Transformer Architecture Details**
  - Encoder architecture: multi-head self-attention, feed-forward network, layer normalisation, residual connections
  - Decoder architecture: masked self-attention, cross-attention
  - Positional encoding: sinusoidal, learned, relative, RoPE — Rotary Position Embedding, ALiBi
  - Pre-norm versus post-norm layer normalisation placement
  - Feed-forward network design: SwiGLU, GeGLU activations

- **Subdiscipline 3.4.3 — Transformer Variants**
  - BERT — bidirectional encoder for masked language modelling
  - GPT — autoregressive decoder for causal language modelling
  - T5 — encoder-decoder for sequence-to-sequence tasks
  - Vision Transformer (ViT)
  - CLIP — contrastive language-image pretraining
  - Mixtral, LLaMA, Mistral — open-weight LLM architectures

#### Discipline 3.5 — Generative Models

- **Subdiscipline 3.5.1 — Variational Autoencoders**
  - Evidence lower bound (ELBO) derivation
  - Reparameterisation trick
  - Disentangled VAEs
  - Hierarchical VAEs

- **Subdiscipline 3.5.2 — Generative Adversarial Networks**
  - Original GAN formulation: generator-discriminator game
  - GAN training instability: mode collapse, vanishing gradients
  - DCGAN, Progressive GAN, StyleGAN, BigGAN
  - Wasserstein GAN — using Wasserstein distance to stabilise GAN training
  - Conditional GANs, Pix2Pix, CycleGAN

- **Subdiscipline 3.5.3 — Diffusion Models**
  - Forward diffusion process: gradually adding noise
  - Reverse diffusion process: learning to denoise
  - DDPM — Denoising Diffusion Probabilistic Models: derivation
  - Score matching and score-based generative models
  - DDIM — Denoising Diffusion Implicit Models: accelerated sampling
  - Latent diffusion models: compressing to latent space before diffusion
  - Classifier guidance and classifier-free guidance
  - Flow matching — an alternative to diffusion with straight trajectories

- **Subdiscipline 3.5.4 — Normalising Flows**
  - Change of variables formula for probability densities
  - Coupling layers, autoregressive flows
  - RealNVP, Glow, Neural Spline Flows

#### Discipline 3.6 — Large Language Models

- **Subdiscipline 3.6.1 — Pretraining**
  - Next-token prediction objective for autoregressive LLMs
  - Masked language modelling for bidirectional models
  - Data: tokenisation (BPE, WordPiece, SentencePiece), data curation, deduplication
  - Scaling laws: Chinchilla scaling — the optimal relationship between model size and data
  - Training stability: loss spikes, gradient norms, batch size schedules
  - Distributed training for LLMs: data parallelism, tensor parallelism, pipeline parallelism, sequence parallelism

- **Subdiscipline 3.6.2 — Fine-Tuning and Alignment**
  - Supervised fine-tuning (SFT)
  - Instruction tuning
  - RLHF — Reinforcement Learning from Human Feedback
  - DPO — Direct Preference Optimisation: an alternative to RLHF
  - Constitutional AI
  - PEFT — Parameter-Efficient Fine-Tuning: LoRA, QLoRA, prefix tuning, prompt tuning

- **Subdiscipline 3.6.3 — LLM Inference**
  - KV cache — caching intermediate computations to accelerate generation
  - Speculative decoding — using a smaller draft model to propose tokens
  - Quantisation: INT8, INT4, GPTQ, AWQ
  - Continuous batching
  - PagedAttention and vLLM
  - Sampling strategies: temperature, top-k, top-p, beam search

---

### Major Discipline 4 — Reinforcement Learning

#### Discipline 4.1 — Foundations

- **Subdiscipline 4.1.1 — Markov Decision Processes**
  - States, actions, transition dynamics, reward function, discount factor
  - Policy: deterministic and stochastic
  - Value functions: state value V, action value Q
  - Bellman equations: consistency conditions for value functions
  - Bellman optimality equations
  - Policy evaluation, policy improvement, policy iteration, value iteration

- **Subdiscipline 4.1.2 — Exploration and Exploitation**
  - Multi-armed bandit problem
  - Epsilon-greedy exploration
  - UCB — Upper Confidence Bound algorithms
  - Thompson sampling — Bayesian approach to exploration
  - Posterior sampling and optimism in the face of uncertainty

#### Discipline 4.2 — Model-Free Methods

- **Subdiscipline 4.2.1 — Temporal Difference Learning**
  - TD(0), TD(λ): learning value functions from incomplete episodes
  - SARSA — on-policy TD control
  - Q-learning — off-policy TD control: derivation and convergence

- **Subdiscipline 4.2.2 — Deep RL**
  - DQN — Deep Q-Network: experience replay, target networks
  - Double DQN, Dueling DQN, Prioritised Experience Replay
  - Policy gradient methods: REINFORCE, actor-critic architecture
  - A3C/A2C — Asynchronous/Advantage Actor-Critic
  - PPO — Proximal Policy Optimisation: the dominant policy gradient algorithm
  - TRPO — Trust Region Policy Optimisation: constrained policy update
  - SAC — Soft Actor-Critic: maximum entropy RL framework

#### Discipline 4.3 — Model-Based RL

- World models: learning environment models for planning
- Dyna architecture: interleaving real experience and simulated experience
- AlphaGo, AlphaZero, MuZero — combining MCTS with learned models
- Dreamer — latent space model-based RL
- Model ensembles for uncertainty estimation

#### Discipline 4.4 — Multi-Agent RL

- Cooperative, competitive, and mixed settings
- Nash equilibria in multi-agent games
- Independent Q-learning
- MADDPG — Multi-Agent Deep Deterministic Policy Gradient
- QMIX, VDN — value decomposition methods
- Communication between agents
- Mean-field games

**Current Research Frontier.** RL from human feedback at scale. Decision transformers. Offline RL. Safe RL with formal constraints. RL for scientific discovery. Reward hacking and specification gaming.

---

### Major Discipline 5 — AI Systems Engineering

#### Discipline 5.1 — Training Infrastructure

- Distributed training: data parallelism, model parallelism, pipeline parallelism
- Mixed-precision training: FP16, BF16, FP8
- Gradient checkpointing — trading compute for memory
- ZeRO — Zero Redundancy Optimiser for memory-efficient distributed training
- Communication primitives: AllReduce, AllGather, ReduceScatter
- Frameworks: PyTorch, JAX, TensorFlow

#### Discipline 5.2 — Inference Infrastructure

- Model serving: latency, throughput, batching
- Hardware selection: GPU, TPU, CPU inference
- Quantisation and pruning for deployment
- KV cache management
- Retrieval-Augmented Generation (RAG) systems
- LLM orchestration: LangChain, LlamaIndex

#### Discipline 5.3 — MLOps

- Experiment tracking: metrics, hyperparameters, artefacts
- Model registries and model versioning
- Feature stores
- Data pipelines and dataset versioning
- Monitoring: data drift, concept drift, performance degradation
- A/B testing for models
- CI/CD for machine learning

---

### Major Discipline 6 — AI Safety and Alignment

#### Discipline 6.1 — Technical AI Safety

- **Subdiscipline 6.1.1 — Robustness**
  - Adversarial examples — inputs designed to fool neural networks
  - Adversarial training — augmenting training with adversarial examples
  - Certified robustness: randomised smoothing, interval bound propagation
  - Distribution shift: covariate shift, label shift, domain adaptation
  - Out-of-distribution detection

- **Subdiscipline 6.1.2 — Interpretability**
  - Feature attribution methods: saliency maps, integrated gradients, SHAP
  - Concept activation vectors (CAVs)
  - Probing classifiers — testing what information is encoded in representations
  - Mechanistic interpretability: circuits, superposition, features
  - Polysemanticity — a single neuron encoding multiple unrelated concepts
  - Monosemanticity and sparse autoencoders
  - Activation patching and causal interventions

- **Subdiscipline 6.1.3 — Specification and Reward**
  - Reward misspecification and Goodhart's Law
  - Reward hacking examples and patterns
  - Inverse Reward Design
  - Cooperative Inverse Reinforcement Learning (CIRL)
  - Reward learning from human feedback
  - Scalable oversight: debate, recursive reward modelling

#### Discipline 6.2 — Alignment Frameworks

- Ambitious value alignment versus narrow safety
- Corrigibility — designing AI systems to accept correction
- Eliciting Latent Knowledge (ELK)
- Deceptive alignment — the risk that models appear aligned during training but are not
- Inner alignment versus outer alignment
- Goal misgeneralisation
- Constitutional AI and rule-based training

**Current Research Frontier.** Formal verification of neural networks. Scalable mechanistic interpretability. AI control under capability uncertainty. Evaluating dangerous capabilities. Sleeper agents and deceptive alignment in practice.

---

### Major Discipline 7 — Natural Language Processing and Computer Vision

#### Discipline 7.1 — Natural Language Processing

- Tokenisation, stemming, lemmatisation
- Part-of-speech tagging
- Named entity recognition
- Dependency parsing, constituency parsing
- Coreference resolution
- Semantic role labelling
- Machine translation: history, statistical MT, neural MT, LLM-based MT
- Question answering
- Summarisation: extractive, abstractive
- Sentiment analysis
- Information retrieval: TF-IDF, BM25, dense retrieval
- Dialogue systems and task-oriented dialogue

#### Discipline 7.2 — Computer Vision

- Image classification, ImageNet challenge history
- Object detection and tracking
- Semantic segmentation, instance segmentation, panoptic segmentation
- Depth estimation, optical flow
- 3D vision: point clouds, NeRF — Neural Radiance Fields
- Video understanding: action recognition, video captioning
- Medical imaging: classification, segmentation, detection
- Autonomous driving perception
- Multimodal models: vision-language models

**Current Research Frontier.** Foundation models for vision. 3D generation. Video generation. Embodied AI and visual navigation. Long-context multimodal models.

---

## Part IV — Financial Systems & Economics

### Field Overview

Financial Systems and Economics is the scientific study of how resources, value, and risk are allocated, transferred, and managed in human societies. Project Olympia approaches this domain as a rigorous scientific discipline characterised by formal mathematical models, careful empirical methodology, and genuine scientific curiosity about the structure and behaviour of markets and economies — not as a business discipline oriented toward practical technique alone.

The scope extends from microeconomic theory at the level of individual agents to macroeconomic dynamics at the level of entire economies, and from the mathematical theory of derivative pricing to the empirical measurement of market microstructure.

---

### Major Discipline 1 — Microeconomics

#### Discipline 1.1 — Consumer Theory

- **Subdiscipline 1.1.1 — Preference and Utility**
  - Preference relations: completeness, transitivity, continuity
  - Utility functions: existence, ordinal properties
  - Indifference curves, marginal rate of substitution
  - Budget constraints, optimal choice
  - Walrasian demand, Hicksian demand
  - Expenditure function, indirect utility function
  - Roy's identity, Shephard's lemma

- **Subdiscipline 1.1.2 — Demand Theory**
  - Slutsky equation — decomposing price effects into substitution and income effects
  - Compensated demand, uncompensated demand
  - Integrability conditions
  - Revealed preference theory
  - Aggregation of demand across consumers

- **Subdiscipline 1.1.3 — Choice Under Uncertainty**
  - Expected utility theory: von Neumann-Morgenstern axioms
  - Risk aversion: Arrow-Pratt measure, absolute and relative risk aversion
  - CRRA, CARA utility functions
  - Stochastic dominance: first order, second order
  - Prospect theory — the behavioural alternative to expected utility theory
  - Allais paradox, Ellsberg paradox

#### Discipline 1.2 — Producer Theory

- Production functions: inputs, outputs, returns to scale
- Cost functions: duality with production functions
- Profit maximisation, cost minimisation
- Supply functions, comparative statics
- Factor demand
- Technological change

#### Discipline 1.3 — Equilibrium and Welfare

- **Subdiscipline 1.3.1 — General Equilibrium**
  - Walrasian equilibrium: competitive equilibrium
  - Arrow-Debreu model: complete markets, contingent commodities
  - First and Second Welfare Theorems
  - Pareto efficiency
  - Edgeworth box analysis

- **Subdiscipline 1.3.2 — Market Failure**
  - Externalities: positive and negative, Pigouvian taxes
  - Public goods: non-excludability, non-rivalry, free rider problem
  - Common pool resources: tragedy of the commons
  - Asymmetric information: adverse selection, moral hazard, signalling, screening
  - Akerlof's market for lemons — adverse selection destroying markets

#### Discipline 1.4 — Industrial Organisation

- Perfect competition, monopoly, oligopoly, monopolistic competition
- Bertrand competition, Cournot competition, Stackelberg leadership
- Product differentiation, spatial competition
- Price discrimination: first, second, third degree
- Entry deterrence, strategic commitment
- Two-sided markets and platform economics

---

### Major Discipline 2 — Game Theory

#### Discipline 2.1 — Non-Cooperative Game Theory

- **Subdiscipline 2.1.1 — Strategic Form Games**
  - Players, strategies, payoff functions
  - Dominant and dominated strategies
  - Nash equilibrium: definition, existence theorem
  - Mixed strategy Nash equilibrium
  - Rationalisability, iterated deletion of dominated strategies
  - Correlated equilibrium

- **Subdiscipline 2.1.2 — Extensive Form Games**
  - Game trees, information sets
  - Subgame perfect equilibrium — backward induction
  - Sequential rationality
  - Signalling games, pooling equilibria, separating equilibria

- **Subdiscipline 2.1.3 — Repeated Games**
  - Folk theorem — under what conditions cooperation can be sustained in infinitely repeated games
  - Trigger strategies
  - Reputation effects

#### Discipline 2.2 — Cooperative Game Theory

- Characteristic function form
- Core, Shapley value, nucleolus
- Stable matching: Gale-Shapley algorithm
- Mechanism design: revelation principle, incentive compatibility, individual rationality
- Vickrey-Clarke-Groves (VCG) mechanism
- Auction theory: first-price, second-price, revenue equivalence theorem
- Market design: matching markets, school choice

---

### Major Discipline 3 — Macroeconomics

#### Discipline 3.1 — National Accounts and Macroeconomic Aggregates

- GDP measurement: expenditure, income, production approaches
- National income accounting identities
- Price indices: CPI, PCE, GDP deflator
- Business cycle measurement

#### Discipline 3.2 — Classical and Keynesian Macroeconomics

- Classical model: flexible prices, Say's law, quantity theory of money
- Keynesian model: aggregate demand, multiplier, paradox of thrift
- IS-LM model: goods market and money market equilibrium
- AD-AS model: aggregate demand and supply
- Phillips curve: inflation-unemployment trade-off
- Stagflation and supply shocks

#### Discipline 3.3 — Modern Macroeconomics

- **Subdiscipline 3.3.1 — Dynamic Optimisation**
  - Ramsey growth model — optimal savings in continuous time
  - Overlapping generations model
  - Bellman equation and dynamic programming in macroeconomics
  - Hamiltonian methods

- **Subdiscipline 3.3.2 — Real Business Cycle Theory**
  - Kydland-Prescott model
  - Technology shocks as business cycle driver
  - Calibration methodology

- **Subdiscipline 3.3.3 — New Keynesian Models**
  - Price stickiness: Calvo pricing, Rotemberg pricing
  - New Keynesian IS curve, New Keynesian Phillips curve
  - Taylor rule — a rule for central bank interest rate setting
  - Zero lower bound on interest rates

- **Subdiscipline 3.3.4 — DSGE Models**
  - Dynamic Stochastic General Equilibrium models
  - Solution methods: log-linearisation, perturbation, projection
  - Bayesian estimation of DSGE models

#### Discipline 3.4 — Monetary Economics

- Money supply, money demand, liquidity preference
- Quantity theory of money
- Monetary transmission mechanisms
- Central banking: history, objectives, instruments
- Open market operations, reserve requirements, interest on reserves
- Unconventional monetary policy: quantitative easing, forward guidance
- Inflation targeting
- Currency crises

---

### Major Discipline 4 — Financial Markets

#### Discipline 4.1 — Market Structure and Microstructure

- **Subdiscipline 4.1.1 — Market Organisation**
  - Order-driven markets versus quote-driven markets
  - Limit order books — the data structure recording outstanding orders
  - Market makers and dealers
  - Exchange architecture
  - Dark pools and alternative trading systems
  - Fragmentation across trading venues

- **Subdiscipline 4.1.2 — Microstructure Theory**
  - Bid-ask spread: inventory models, adverse selection models
  - Kyle model — the seminal model of strategic trading with informed traders
  - Glosten-Milgrom model — information-based spread model
  - Amihud illiquidity measure
  - Market impact models: linear, square-root, propagator models
  - Price discovery: Hasbrouck information share, common factor model
  - Intraday patterns in volume, volatility, spreads

- **Subdiscipline 4.1.3 — High-Frequency Trading**
  - Latency and its sources: propagation, processing, queuing
  - Co-location and proximity hosting
  - Market making at high frequency
  - Statistical arbitrage at high frequency
  - Latency arbitrage
  - Regulation of HFT: MiFID II, SEC Rule 15c3-5

#### Discipline 4.2 — Asset Pricing Theory

- **Subdiscipline 4.2.1 — Efficient Market Hypothesis**
  - Weak, semi-strong, strong forms
  - Random walk hypothesis
  - Event studies
  - Joint hypothesis problem

- **Subdiscipline 4.2.2 — Factor Models**
  - CAPM — Capital Asset Pricing Model: derivation, empirical tests, anomalies
  - Arbitrage Pricing Theory (APT)
  - Fama-French three-factor model: market, size (SMB), value (HML) factors
  - Carhart four-factor model: adding momentum
  - Fama-French five-factor model: adding profitability and investment
  - Q-factor model
  - Characteristics versus covariances debate

- **Subdiscipline 4.2.3 — Discount Factor Approach**
  - Stochastic discount factor (SDF) — the unifying framework for asset pricing
  - Hansen-Jagannathan bounds — limits on the variance of the SDF
  - Consumption-based asset pricing
  - Equity premium puzzle — why historical equity returns are so high relative to risk-free rates
  - Long-run risks model, rare disasters model, habit formation models

#### Discipline 4.3 — Equity Markets

- Primary markets: IPOs, SPACs, secondary offerings
- Secondary markets: exchanges, OTC markets
- Stock indices: construction, weighting schemes, rebalancing
- Equity valuation: dividend discount model, DCF, relative valuation
- Corporate actions: dividends, buybacks, splits, mergers
- Short selling mechanics and constraints

#### Discipline 4.4 — Fixed Income

- **Subdiscipline 4.4.1 — Bond Mechanics**
  - Bond cash flows, coupon, face value, maturity
  - Yield to maturity, current yield, yield conventions
  - Duration: Macaulay duration, modified duration, effective duration
  - Convexity
  - Price-yield relationship

- **Subdiscipline 4.4.2 — Term Structure of Interest Rates**
  - Spot rates, forward rates, par rates
  - Bootstrapping the yield curve
  - Theories of the term structure: expectations, liquidity preference, market segmentation, preferred habitat
  - Yield curve shapes: normal, inverted, flat, humped
  - Nelson-Siegel model, Svensson extension

- **Subdiscipline 4.4.3 — Term Structure Models**
  - Vasicek model — the foundational short-rate model
  - Cox-Ingersoll-Ross (CIR) model — ensuring non-negative rates
  - Hull-White model — fitting the initial yield curve exactly
  - HJM framework — modelling the entire forward rate curve
  - LIBOR market model (LMM)

- **Subdiscipline 4.4.4 — Credit Markets**
  - Credit risk: default probability, recovery rate, loss given default
  - Credit spreads, Z-spread, OAS
  - Structural models: Merton model — treating equity as a call option on firm value
  - Reduced-form models: intensity-based models
  - Credit default swaps (CDS)
  - Collateralised debt obligations (CDOs), CDO squared
  - Copula models for credit correlation: Gaussian copula, t-copula

#### Discipline 4.5 — Derivatives

- **Subdiscipline 4.5.1 — Options Pricing**
  - Binomial model: one-period, multi-period, convergence to Black-Scholes
  - Black-Scholes-Merton model: derivation via replication, via risk-neutral pricing
  - Black-Scholes formula: call, put, greeks
  - Put-call parity
  - Risk-neutral measure and the Girsanov theorem
  - Feynman-Kac formula — connecting PDEs and stochastic processes
  - American options: early exercise premium, free boundary problem

- **Subdiscipline 4.5.2 — Greeks and Hedging**
  - Delta, gamma, theta, vega, rho — sensitivities of option prices to inputs
  - Delta hedging — eliminating first-order price risk
  - Gamma-vega management
  - Dynamic hedging and its costs
  - Hedging with transaction costs

- **Subdiscipline 4.5.3 — Volatility Modelling**
  - Implied volatility and the volatility surface
  - Volatility smile, skew, term structure
  - Local volatility model: Dupire's formula — an exact fit to any volatility surface
  - Stochastic volatility: Heston model — mean-reverting variance
  - SABR model — used in interest rate markets
  - Rough volatility models: rough Heston, rough Bergomi
  - VIX and realised volatility

- **Subdiscipline 4.5.4 — Exotic Derivatives**
  - Path-dependent options: barriers, lookbacks, Asians, digitals
  - Variance swaps and volatility swaps
  - Interest rate derivatives: caps, floors, swaptions
  - Equity exotics
  - Pricing via Monte Carlo, finite differences, tree methods

#### Discipline 4.6 — Portfolio Theory and Risk Management

- **Subdiscipline 4.6.1 — Mean-Variance Framework**
  - Markowitz efficient frontier — the set of optimal risk-return portfolios
  - Minimum variance portfolio
  - Capital market line, Sharpe ratio
  - Black-Litterman model — incorporating investor views into portfolio optimisation
  - Robust mean-variance optimisation
  - Resampled efficiency
  - Risk budgeting and risk parity

- **Subdiscipline 4.6.2 — Risk Measures**
  - Variance and standard deviation as risk measures
  - Value at Risk (VaR): definition, computation, limitations
  - Expected shortfall (CVaR): a coherent risk measure
  - Coherent risk measures: axioms, representation
  - Tail risk measures: extreme value theory applications
  - Stress testing and scenario analysis

- **Subdiscipline 4.6.3 — Factor Investing**
  - Risk factors: equity, size, value, momentum, profitability, investment, quality, low volatility
  - Factor timing
  - Smart beta strategies
  - Factor crowding

---

### Major Discipline 5 — Corporate Finance and Accounting

#### Discipline 5.1 — Accounting

- **Subdiscipline 5.1.1 — Financial Statements**
  - Balance sheet: assets, liabilities, equity
  - Income statement: revenues, expenses, net income
  - Cash flow statement: operating, investing, financing
  - Statement of shareholders' equity
  - Double-entry bookkeeping
  - GAAP versus IFRS

- **Subdiscipline 5.1.2 — Financial Statement Analysis**
  - Ratio analysis: liquidity, solvency, profitability, efficiency
  - DuPont decomposition
  - Earnings quality analysis
  - Forensic accounting
  - Accruals and their management

#### Discipline 5.2 — Corporate Finance

- Capital structure: Modigliani-Miller theorem — capital structure irrelevance in perfect markets
- Taxes and capital structure: tax shield, optimal leverage
- Costs of financial distress, trade-off theory
- Agency theory: conflicts between shareholders, debtholders, managers
- Pecking order theory
- Dividend policy
- Capital budgeting: NPV, IRR, payback period
- Real options in capital budgeting

---

### Major Discipline 6 — Econometrics

#### Discipline 6.1 — Linear Econometrics

- Classical linear regression model (CLRM) assumptions
- OLS estimation: derivation, properties (BLUE, consistency, asymptotic normality)
- Hypothesis testing in regression
- Heteroscedasticity: detection (White test, Breusch-Pagan), robust standard errors
- Autocorrelation: detection (Durbin-Watson, Ljung-Box), GLS, HAC estimators
- Multicollinearity: detection, consequences, solutions
- Specification errors: omitted variable bias, irrelevant variables

#### Discipline 6.2 — Time Series Econometrics

- **Subdiscipline 6.2.1 — Time Series Processes**
  - Stationarity: weak stationarity, strict stationarity
  - Autocovariance function, autocorrelation function, partial autocorrelation function
  - White noise, random walk, unit root processes
  - ARMA models: AR, MA, ARMA
  - ARIMA and seasonal ARIMA
  - Box-Jenkins methodology

- **Subdiscipline 6.2.2 — Non-Stationarity**
  - Unit roots and Dickey-Fuller tests
  - Augmented Dickey-Fuller (ADF) test
  - Phillips-Perron test, KPSS test
  - Structural breaks and their detection
  - Cointegration: Engle-Granger test, Johansen test
  - Error correction models (ECM)
  - Vector autoregression (VAR) models
  - Impulse response functions, variance decomposition

- **Subdiscipline 6.2.3 — Volatility Models**
  - ARCH — AutoRegressive Conditional Heteroscedasticity: Engle's original model
  - GARCH — Generalised ARCH: the dominant volatility model
  - EGARCH, GJR-GARCH — asymmetric volatility models
  - Realised volatility using high-frequency data
  - High-frequency volatility estimation: Hayashi-Yoshida, pre-averaging

#### Discipline 6.3 — Causal Inference in Econometrics

- Potential outcomes framework (Rubin causal model)
- Selection bias and the fundamental problem of causal inference
- Randomised controlled trials
- Instrumental variables: conditions, two-stage least squares (2SLS)
- Regression discontinuity design (RDD): sharp, fuzzy
- Difference-in-differences (DiD): assumptions, parallel trends
- Synthetic control method
- Propensity score matching
- Mediation analysis

#### Discipline 6.4 — Panel Data Econometrics

- Fixed effects models — controlling for time-invariant unobserved heterogeneity
- Random effects models
- Hausman test — choosing between fixed and random effects
- Dynamic panel models: Arellano-Bond estimator

#### Discipline 6.5 — Limited Dependent Variables and Microeconometrics

- Binary outcome models: logit, probit
- Tobit models for censored outcomes
- Sample selection models: Heckman selection correction
- Count data models: Poisson regression, negative binomial
- Quantile regression

**Current Research Frontier.** Machine learning in econometrics: double machine learning, causal forests. High-dimensional econometrics. Causal discovery algorithms. Non-parametric identification. Synthetic data for causal inference.

---

## Part V — Quantitative Research

### Field Overview

Quantitative Research is the scientific practice of generating, testing, validating, and communicating quantitative knowledge — applying the methods of science to questions that admit numerical measurement, formal modelling, and statistical analysis. Within Project Olympia, it is treated as an independent scientific discipline with its own methods, standards, epistemology, and research frontier.

Quantitative Research is not the application of statistics to a specific domain. It is the discipline of rigorous empirical inquiry, encompassing the design of investigations, the analysis of their results, the characterisation of their uncertainty, and the communication of their findings with complete intellectual honesty.

---

### Major Discipline 1 — Philosophy of Science and Scientific Methodology

#### Discipline 1.1 — Foundations of Scientific Reasoning

- **Subdiscipline 1.1.1 — Epistemology of Science**
  - What is scientific knowledge? Demarcation problem
  - Falsificationism: Popper's criterion for scientific hypotheses
  - Verification versus falsification
  - Kuhn's paradigm shifts — the structure of scientific revolutions
  - Lakatos's research programmes
  - Scientific realism versus instrumentalism
  - Bayesian epistemology

- **Subdiscipline 1.1.2 — Induction and Deduction**
  - Problem of induction: Hume's challenge
  - Abductive reasoning: inference to the best explanation
  - Hypothetico-deductive method
  - Underdetermination of theories by data

- **Subdiscipline 1.1.3 — Causality in Science**
  - Correlation versus causation
  - Counterfactual theory of causation
  - Mechanistic theories of causation
  - Causal graphs and directed acyclic graphs (DAGs)
  - Causal hierarchy: association, intervention, counterfactual

#### Discipline 1.2 — Scientific Methodology

- Generation of hypotheses: deduction from theory, induction from data, abduction
- Hypothesis specification: prior probability, effect size, precision
- Experimental design principles: randomisation, blinding, control
- Pre-registration — registering study design before data collection to prevent HARKing
- Reproducibility and replicability — the distinction and their importance
- Open science practices: open data, open code, pre-prints
- Registered reports

---

### Major Discipline 2 — Experimental Design

#### Discipline 2.1 — Principles of Design

- **Subdiscipline 2.1.1 — Classical Design Principles**
  - Randomisation — the foundational tool for eliminating confounding
  - Replication — having sufficient observations to detect effects reliably
  - Blocking — controlling for known sources of variation
  - Factorial designs — testing multiple factors simultaneously
  - Latin square designs
  - Fractional factorial designs

- **Subdiscipline 2.1.2 — Treatment Assignment**
  - Complete randomisation
  - Stratified randomisation
  - Cluster randomisation
  - Sequential randomisation and adaptive designs
  - Covariate-adaptive randomisation

- **Subdiscipline 2.1.3 — Sample Size and Power**
  - Statistical power: definition and importance
  - Type I and Type II error rates
  - Effect size: Cohen's d, Cohen's f, odds ratio, correlation
  - Power calculations for common designs
  - Sequential testing and group sequential designs
  - Adaptive designs with sample size re-estimation

#### Discipline 2.2 — Observational Studies

- Propensity score methods: matching, stratification, inverse probability weighting
- Regression adjustment
- Sensitivity analysis for unmeasured confounding: Rosenbaum bounds
- Natural experiments
- Instrumental variables in observational studies
- Interrupted time series

---

### Major Discipline 3 — Statistical Inference (Advanced)

#### Discipline 3.1 — Frequentist Inference

- Uniformly most powerful tests and their construction
- Composite hypotheses and generalised likelihood ratio tests
- Bootstrap: nonparametric bootstrap, parametric bootstrap, confidence intervals
- Permutation tests
- Multiple testing: FWER control, FDR control
- Adaptive procedures for multiple testing

#### Discipline 3.2 — Bayesian Inference

- Model specification: likelihood, prior
- Conjugate analysis
- MCMC: Metropolis-Hastings, Gibbs sampling, Hamiltonian Monte Carlo
- Variational inference: ELBO maximisation, mean-field approximation
- Stan, PyMC — probabilistic programming languages for Bayesian analysis
- Bayesian model averaging
- Prior sensitivity analysis
- Empirical Bayes

#### Discipline 3.3 — Non-Parametric and Semi-Parametric Methods

- Rank tests: Wilcoxon, Mann-Whitney, Kruskal-Wallis
- Permutation tests for arbitrary test statistics
- Non-parametric density estimation
- Non-parametric regression: kernel regression, LOESS, splines
- Semi-parametric models: Cox proportional hazards model
- Efficient estimation in semi-parametric models

#### Discipline 3.4 — Modern Statistical Theory

- High-dimensional statistics: lasso theory, restricted eigenvalue conditions
- Sparse recovery and compressed sensing
- Random matrix theory in statistics: Marchenko-Pastur law
- Conformal prediction — distribution-free prediction intervals
- E-values and testing by betting
- Valid selective inference after model selection: data splitting, POSI, selective type I error control

---

### Major Discipline 4 — Factor and Signal Research

#### Discipline 4.1 — Factor Research Methodology

- **Subdiscipline 4.1.1 — Factor Definition and Construction**
  - Economic rationale for factors: risk premia versus mispricing
  - Factor construction: signals, portfolio sorts, factor-mimicking portfolios
  - Long-short factors: construction, normalisation
  - Factor definitions: value, momentum, size, quality, low-volatility, carry, term, credit

- **Subdiscipline 4.1.2 — Factor Testing**
  - Portfolio sorts: univariate and double sorts
  - Fama-MacBeth regressions — the standard method for testing factor pricing
  - Factor spanning tests
  - GRS test for alpha
  - Factor zoo problem — the proliferation of proposed factors

- **Subdiscipline 4.1.3 — Factor Decay and Crowding**
  - Post-publication decay of factor returns
  - Arbitrage forces and factor crowding
  - Capacity constraints
  - Transaction cost adjustment for factor returns

#### Discipline 4.2 — Signal Research

- **Subdiscipline 4.2.1 — Signal Discovery**
  - Hypothesis-driven signal generation
  - Data-driven signal discovery
  - Statistical significance versus economic significance
  - Multiple testing in signal research
  - Out-of-sample testing: walk-forward analysis, hold-out sample

- **Subdiscipline 4.2.2 — Signal Combination**
  - Linear combination of signals
  - Machine learning for signal combination
  - Dimensionality reduction of signal universes
  - Signal turnover and implementation considerations

- **Subdiscipline 4.2.3 — Signal Decay**
  - Information decay and signal half-life
  - Autocorrelation of signals
  - Signal capacity estimation

#### Discipline 4.3 — Alternative Data Research

- Types of alternative data: satellite, credit card, web scraping, NLP on text, sensor data
- Data quality assessment: coverage, accuracy, latency
- Legal and regulatory considerations
- Signal extraction from unstructured data using NLP and ML
- Normalisation and integration with traditional data

---

### Major Discipline 5 — Execution Research

#### Discipline 5.1 — Market Impact

- Market impact measurement: pre-trade, intraday, post-trade
- Linear impact models: Kyle lambda
- Square-root law of market impact — empirical regularity across many markets
- Transient impact and the propagator model
- Permanent versus temporary impact

#### Discipline 5.2 — Optimal Execution

- Almgren-Chriss framework — optimal execution with market impact and price risk
- VWAP strategies — Volume Weighted Average Price as execution benchmark
- TWAP strategies — Time Weighted Average Price
- Participation rate strategies
- Dynamic programming for optimal execution
- Reinforcement learning for execution

#### Discipline 5.3 — Transaction Cost Analysis

- Implementation shortfall — comparing executed price to arrival price
- Slippage measurement
- Spread cost, market impact cost, opportunity cost
- Attribution of transaction costs to strategy decisions

---

### Major Discipline 6 — Risk Research

#### Discipline 6.1 — Risk Factor Models

- Fundamental factor models (Barra-style): factor exposures from characteristics
- Statistical factor models: PCA-based
- Hybrid factor models
- Risk model estimation: covariance matrix shrinkage, factor model estimation
- Ledoit-Wolf shrinkage estimator

#### Discipline 6.2 — Tail Risk and Extreme Events

- Extreme value theory (EVT): block maxima, peaks over threshold
- GEV distribution, GPD distribution
- Tail index estimation: Hill estimator
- Expected shortfall estimation
- Copulas for joint tail dependence
- Stress testing: historical scenarios, hypothetical scenarios, reverse stress testing

#### Discipline 6.3 — Risk Attribution

- Marginal contributions to risk
- Factor risk attribution
- Asset-level risk decomposition
- Risk budgeting with non-normal distributions

---

### Major Discipline 7 — Simulation Methods

#### Discipline 7.1 — Monte Carlo Methods

- Pseudo-random number generation: LCGs, Mersenne Twister, xorshift
- Random variate generation: inverse CDF, acceptance-rejection, Box-Muller
- Monte Carlo estimation: variance reduction techniques
  - Antithetic variates
  - Control variates
  - Importance sampling
  - Stratified sampling
  - Quasi-Monte Carlo: low-discrepancy sequences (Sobol, Halton, lattice rules)

#### Discipline 7.2 — Simulation of Financial Models

- Geometric Brownian motion simulation
- Heston model simulation: Euler, Milstein, exact simulation
- Jump-diffusion process simulation: Merton model
- Correlation and copula simulation
- Interest rate model simulation

#### Discipline 7.3 — Agent-Based Modelling

- Agent specification: heterogeneous agents with rules
- Market simulation with artificial agents
- Emergence of stylised facts from agent-based models
- Santa Fe Institute approach to complex systems
- Network effects in agent-based models

---

### Major Discipline 8 — Causal Inference

#### Discipline 8.1 — Potential Outcomes Framework

- Rubin causal model: potential outcomes, treatment effects
- Average treatment effect (ATE), average treatment effect on the treated (ATT)
- Stable unit treatment value assumption (SUTVA)
- Ignorability and unconfoundedness assumptions
- Propensity score: definition, estimation, use

#### Discipline 8.2 — Identification Strategies

- Randomised experiments: Fisher exact test, Neyman analysis
- Regression discontinuity: identification, estimation, validity tests
- Instrumental variables: LATE, two-stage least squares
- Difference-in-differences: parallel trends, staggered adoption
- Synthetic control: donor pool selection, validity checks
- Regression kink design

#### Discipline 8.3 — Causal Discovery

- PC algorithm — constraint-based causal discovery from data
- FCI algorithm — for settings with unmeasured confounders
- Score-based methods: GES algorithm
- LiNGAM — linear non-Gaussian acyclic model
- Granger causality for time series
- Limitations of causal discovery from observational data

---

### Major Discipline 9 — Research Engineering

#### Discipline 9.1 — Research Infrastructure

- Version control for research: Git workflows, branching strategies
- Reproducible research environments: Docker, conda, pip-tools
- Data versioning: DVC, Delta Lake, Iceberg
- Experiment tracking: MLflow, Weights & Biases, Neptune
- Workflow orchestration: Airflow, Prefect, Dagster
- Research computing environments: HPC clusters, cloud computing

#### Discipline 9.2 — Data Pipeline Engineering

- ETL and ELT pipelines
- Data quality monitoring
- Schema evolution
- Streaming versus batch processing
- Data lineage tracking

#### Discipline 9.3 — Paper Reproduction

- Selecting papers for reproduction: significance, reproducibility risk
- Reading papers critically: assumptions, methodology, statistical practice
- Implementing algorithms from scratch from paper descriptions
- Identifying and handling underdocumented implementation details
- Reporting discrepancies honestly
- Extending reproduced results

#### Discipline 9.4 — Scientific Communication

- Structure of scientific papers: IMRaD format
- Writing mathematical arguments clearly
- Visualisation for scientific communication: principles of effective data graphics
- Oral presentation of quantitative research
- Peer review from author and reviewer perspectives
- Statistical graphics: choosing appropriate chart types, avoiding misleading representations

---

## Part VI — Cross-Pillar Relationships

### Overview

The five pillars of Project Olympia are independent in the sense that each can be pursued on its own terms to its own frontier. They are simultaneously among the most compositionally rich intellectual domains in human knowledge. When two or more pillars are combined, the result is not a diminished version of each pillar but a distinct intellectual territory with its own questions, methods, and frontiers that cannot be inhabited by someone operating within only one pillar.

The following sections describe the most important cross-pillar interactions within Project Olympia.

---

### Computer Systems ↔ Artificial Intelligence

This is arguably the most consequential active intersection in technology. Modern AI — in particular the training and deployment of large neural networks — is a computational problem of extraordinary difficulty, and its solution requires deep integration of systems expertise and AI understanding.

From the systems side, the training of a large language model on thousands of GPUs is a distributed systems problem, a high-performance computing problem, a compiler problem, and a hardware architecture problem simultaneously. Techniques including mixed-precision training, gradient checkpointing, memory-efficient attention, tensor parallelism, and pipeline parallelism are as much systems engineering as they are machine learning. The design of AI accelerators — TPUs, Graphcore IPUs, Cerebras WSE — requires understanding both the mathematical structure of neural network computation and the physical constraints of chip design.

From the AI side, the efficiency of neural network training and inference depends critically on how well AI computations can be expressed in a form that hardware executes efficiently. Understanding transformer attention complexity, KV cache design, quantisation effects on model quality, and speculative decoding requires understanding both the AI algorithms and the systems on which they run.

Research questions unique to this intersection include: How should future hardware be designed to support future AI architectures? How can compilers automatically optimise AI workloads across heterogeneous hardware? What AI architectures are maximally hardware-efficient? How can operating systems be redesigned to support AI workloads in production?

---

### Computer Systems ↔ Mathematics

The relationship between computer systems and mathematics operates at multiple levels. At the foundational level, computability theory and complexity theory — branches of mathematics — determine what problems computers can solve, in principle and in practice. At the algorithmic level, the design of efficient algorithms and data structures is a mathematical discipline, drawing on combinatorics, probability theory, linear algebra, and number theory. At the systems level, the mathematical theory of queuing, scheduling, and resource allocation provides the foundations for operating system design and network protocol engineering.

Cryptography — a critical component of every modern system — is almost entirely mathematical in its foundations, drawing on number theory, group theory, lattice theory, and probability. The security guarantees of cryptographic systems are mathematical proofs, and breaking those guarantees requires mathematical breakthroughs.

Formal methods — the use of mathematical proof to verify the correctness of systems — represent the deepest integration of computer systems and mathematics. Verified compilers (CompCert), verified operating system kernels (seL4), and verified distributed protocols (IronFleet) demonstrate that mathematical rigour can be applied directly to the construction of computer systems whose correctness is established with certainty.

---

### Computer Systems ↔ Financial Systems

Financial systems are, at their implementation level, computer systems — and highly demanding ones. The matching engines at the heart of electronic trading venues must process millions of orders per second with microsecond latency, demanding the deepest expertise in systems programming, network engineering, and hardware design. Understanding latency at every layer — propagation delay through fibre, serialisation delay in network hardware, processing delay in software — is essential to operating at the frontier of this intersection.

The design of risk management systems that compute portfolio risk in real time, the engineering of data pipelines that process terabytes of market data daily, and the construction of back-testing frameworks capable of simulating trading strategies across decades of historical data all require serious systems engineering combined with financial domain knowledge.

High-frequency trading — at the frontier of this intersection — is as much a systems engineering discipline as a financial one. The competitive advantage in this domain is often as much in hardware and software optimisation as in signal alpha.

---

### Computer Systems ↔ Quantitative Research

The infrastructure of quantitative research is computational. Research pipelines that process large financial datasets, simulation environments that run millions of Monte Carlo paths, and machine learning systems trained on alternative data all depend on systems expertise for their efficient construction and operation.

Research engineering — the discipline of building the computational infrastructure that makes rigorous quantitative research possible — is one of the most valuable and undervalued skills in this space. A quantitative researcher who can build their own data pipelines, simulation infrastructure, and execution systems operates with dramatically more independence and capability than one who depends entirely on pre-built infrastructure.

At a deeper level, computer science algorithms and data structures appear throughout quantitative research: efficient data structures for order book simulation, graph algorithms for network analysis, numerical methods for calibration and pricing.

---

### Artificial Intelligence ↔ Mathematics

The mathematical foundations of AI are deep and extensive. Probability theory and statistics provide the foundational framework within which learning is understood. Linear algebra provides the computational substrate of neural networks — the forward pass of a transformer is largely matrix multiplication. Optimisation theory — both convex and non-convex — provides the methods for training neural networks and the theoretical tools for understanding when and why those methods work.

The most productive current research in AI theory operates at the intersection with mathematics. Statistical learning theory seeks to understand generalisation in neural networks through tools from probability theory and functional analysis. The theory of neural network approximation asks, using techniques from harmonic analysis and approximation theory, what functions neural networks can represent. The emerging theory of large language models draws on information theory, complexity theory, and statistical mechanics. Mechanistic interpretability uses tools from linear algebra, group theory, and topology to reverse-engineer the computations performed by neural networks.

Going in the other direction, AI is increasingly used in mathematics: for automated theorem proving (Lean, Coq assisted by neural networks), for discovering new mathematical conjectures (AlphaGeometry, AlphaTensor), and for numerical computation at scales and complexities that traditional methods cannot handle.

---

### Artificial Intelligence ↔ Economics

Economics and AI intersect in multiple directions. From economics to AI: mechanism design provides the framework for designing the incentive structures governing AI training through human feedback. Game theory provides the framework for multi-agent AI systems, for understanding how multiple AI agents interact, and for analysing the strategic behaviour of agents in competitive environments. Causal inference from economics is increasingly recognised as essential for AI systems that must reason about interventions rather than mere correlations.

From AI to economics: machine learning methods are being applied in econometrics for causal inference (causal forests, double machine learning), for structural model estimation, and for forecasting economic outcomes. Large language models are being used as research tools in economics and as synthetic agents in economic experiments. AI is also increasingly relevant as a subject of economic analysis: the economics of AI adoption, the labour market effects of automation, and the market structure implications of AI capabilities are all active research areas.

---

### Artificial Intelligence ↔ Quantitative Research

Quantitative research in financial markets is being transformed by AI. Machine learning provides more powerful signal discovery and combination methods than traditional statistical approaches, capable of exploiting non-linear relationships in high-dimensional data. Natural language processing provides tools for extracting alpha signals from unstructured text — earnings call transcripts, news articles, regulatory filings, social media. Deep learning provides new approaches to time series modelling, volatility forecasting, and portfolio optimisation.

Going in the other direction, quantitative research methodology provides discipline that AI practitioners often lack: rigorous multiple testing correction, out-of-sample validation methodology, causal thinking about model predictions, and honesty about uncertainty. The financial domain — with its immediate and precise feedback on prediction quality through profit and loss — provides one of the most demanding and informative testing environments for AI methods.

The intersection also includes AI safety considerations: the deployment of AI systems in financial markets raises questions about market stability, systemic risk, and the behaviour of AI systems in adversarial environments with other AI agents.

---

### Mathematics ↔ Economics and Finance

This intersection is one of the oldest and deepest in the intellectual history of Project Olympia's pillars. Mathematical economics — the rigorous formalisation of economic theory in mathematical language — has been central to the development of economics as a scientific discipline since the mid-twentieth century. Optimization theory provides the foundations of consumer theory, producer theory, and equilibrium analysis. Fixed-point theorems — particularly the Kakutani fixed-point theorem — are used to prove the existence of competitive equilibrium. Measure theory provides the foundations of expected utility theory under uncertainty and the rigorous treatment of probability in economic models.

Mathematical finance is built on stochastic calculus. The Black-Scholes model is a theorem in stochastic analysis. The theory of arbitrage pricing is a theorem in probability theory. Term structure models are stochastic differential equations. Risk measures are studied using the mathematics of convex analysis.

Going in the other direction, economics provides mathematics with hard problems of genuine intellectual interest: the existence and uniqueness of equilibria in complex markets, the mathematical properties of market mechanisms, and the structure of strategic games.

---

### Mathematics ↔ Quantitative Research

Statistics — a branch of mathematics — is the foundational tool of quantitative research. But the relationship runs deeper than applied statistics. The mathematical theory of estimation and inference provides the principled basis for evaluating the reliability of research findings. Probability theory provides the language for expressing uncertainty about research conclusions. Measure theory provides the rigorous foundations for probability that become essential in sophisticated research methodology.

Causal inference — one of the most active areas of quantitative research methodology — is becoming increasingly mathematical, drawing on the theory of directed graphical models, the mathematics of counterfactuals, and the algebra of interventional distributions.

High-dimensional statistics — studying the behaviour of statistical methods when the number of variables approaches or exceeds the number of observations — is a deeply mathematical field whose results have direct implications for quantitative research in financial markets, where the number of potential predictive signals vastly exceeds the number of available data points.

---

### Financial Systems ↔ Quantitative Research

This is the most direct and obvious intersection within Project Olympia, and the one that most naturally defines the domain of quantitative finance. Quantitative research methods — experimental design, statistical inference, signal testing, risk modelling, simulation — are applied systematically to the empirical questions raised by financial systems: which factors predict returns, which signals have genuine predictive power, how should risk be measured and managed, and how can trading strategies be implemented efficiently.

But the intersection is not one-directional. Financial systems provide quantitative research with some of its most demanding empirical environments: markets generate enormous quantities of data, but the signal-to-noise ratio is extremely low; the feedback between research and market is fast but confounded by changing market conditions; the multiple testing problem is severe given the vast space of possible strategies; and the stakes of being wrong are immediate and financially concrete.

The research questions unique to this intersection include: How can causal inference methods be applied to financial data where randomised experiments are impossible? How can factor research be conducted rigorously when the multiple testing problem is severe? How can market impact be measured and modelled accurately? And how can the entire research pipeline — from signal generation through execution — be understood as a unified system?

---

### All Five Pillars Together

The integration of all five pillars produces an intellectual capacity that no individual pillar, or any pair of pillars, can provide on its own: the ability to pursue original quantitative research in AI-driven financial systems, built on custom computational infrastructure, grounded in deep mathematical foundations, executed with rigorous scientific methodology, and implemented as production-quality engineering.

This is the level of integration that Project Olympia ultimately aims to develop. It is not a predetermined destination — the Olympian may find that their intellectual trajectory leads elsewhere, and the institution accommodates that with full legitimacy. But it is the clearest example of what the simultaneous development of all five pillars to frontier level makes possible: a synthetic capability that belongs to none of the individual disciplines but emerges from their deep integration.

---

## Conclusion: The Knowledge Ecosystem

The knowledge mapped in this document is not a fixed territory. Every frontier described here is moving. New subdisciplines emerge as existing ones mature and their methods spread to new domains. New intersections between pillars open as research in each pillar advances. New computational tools change what questions can be asked and what computations are feasible.

The Educational Scope Specification is therefore not a fixed boundary but a living map — a description of the knowledge ecosystem as it exists at the time of writing, designed with a structure that can accommodate the growth of that ecosystem without requiring fundamental redesign. New topics within any pillar can be added at the appropriate level of the hierarchy. New cross-pillar interactions can be added as they become significant. New frontiers can be identified as they open.

What will not change is the depth philosophy — atom-level understanding at every point in the hierarchy — and the breadth philosophy — galactic exploration from every point of deep understanding. These principles are constitutional, and they apply to whatever the content of the knowledge ecosystem becomes. The map grows; the principles for navigating it remain stable.
