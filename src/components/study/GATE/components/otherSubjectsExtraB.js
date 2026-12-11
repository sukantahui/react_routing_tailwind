// 15 additional GATE-standard questions (q06..q20) per subject for Segment 1 Modules 8–12 (75 new Qs).
// Combined with otherSubjectsSetB.js (5 Qs/subject) => 20 GATE Questions per Starter Set.

export const SUBJECT_EXTRA_B = {
  // =========================================================================
  // 001_008: COMPILER DESIGN (cd-q06..cd-q20)
  // =========================================================================
  "001_008_compiler-design-gate-question-sets": [
    {
      id: "cd-q06",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE FIRST & FOLLOW Cardinality",
      syllabusTopic: "Nullable Non-Terminals LL(1)",
      question: "Given the CFG `S -> A B c`, `A -> a | epsilon`, `B -> b | epsilon`, what is `|FIRST(S)| + |FOLLOW(A)|` (counting ONLY terminal symbols `{a, b, c}`, excluding `epsilon` and `$`)?",
      answer: 5,
      explanation: "Since `A` and `B` are both nullable, `FIRST(S) = {a, b, c}` (size 3). For `FOLLOW(A)`, look at `B c`: `FIRST(B)` gives `b`, and since `B ->* epsilon`, `c` follows too -> `FOLLOW(A) = {b, c}` (size 2). Total = `3 + 2 = 5`."
    },
    {
      id: "cd-q07",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Left Recursion Elimination",
      syllabusTopic: "CFG Transformation for Top-Down",
      question: "Eliminating immediate left recursion from `E -> E + T | T` yields:",
      options: [
        "`E -> T E'` and `E' -> + T E' | epsilon`",
        "`E -> + T E` and `E' -> T | epsilon`",
        "`E -> T E'` and `E' -> E' + T | epsilon`",
        "`E -> T + E | epsilon`"
      ],
      answer: 0,
      explanation: "Rule `A -> A alpha | beta` transforms to right-recursive `A -> beta A'` and `A' -> alpha A' | epsilon` (`alpha = + T`, `beta = T`)."
    },
    {
      id: "cd-q08",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Control Flow Basic Blocks",
      syllabusTopic: "Leader Identification",
      question: "How many **Basic Blocks** are formed in this 8-line Three-Address Code (3AC) fragment?",
      code: `(1) i = 1
(2) t1 = i * 2
(3) if t1 > 10 goto (7)
(4) x = x + t1
(5) i = i + 1
(6) goto (2)
(7) t2 = x + 1
(8) return t2`,
      answer: 4,
      explanation: "Leaders: `(1)` first statement; `(2)` target of `goto (2)`; `(4)` immediately following conditional jump `(3)`; `(7)` target of `(3)` (and follows `(6)`). Blocks: `{1}, {2,3}, {4,5,6}, {7,8}` -> `4` basic blocks."
    },
    {
      id: "cd-q09",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Parsing Hierarchy",
      syllabusTopic: "LL(1), SLR(1), LALR(1), CLR(1)",
      question: "Which parser theory statements are TRUE?",
      options: [
        "Every LL(1) grammar is unambiguous",
        "`SLR(1)` and `LR(0)` parsing tables always have the exact same number of states",
        "Merging LR(1) states with identical LR(0) cores to build `LALR(1)` can create Reduce-Reduce conflicts, never new Shift-Reduce conflicts",
        "Left-recursive grammars can be parsed directly by predictive `LL(1)` recursive-descent parsers"
      ],
      answer: [0, 1, 2],
      explanation: "`LL(1)` loops infinitely on left recursion. All three statements about unambiguity, state-counts, and LALR merging are true."
    },
    {
      id: "cd-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Data-Flow Analysis",
      syllabusTopic: "Live Variable vs Reaching Definitions",
      question: "What is the direction of **Live Variable Analysis** (`in[B] = use[B] U (out[B] - def[B])`) used for register allocation and dead-code elimination?",
      options: [
        "Forward analysis (from Entry to Exit)",
        "Backward analysis (from Exit / uses backward to definitions)",
        "Bidirectional fixed-point only on SSA",
        "Lexical pass only"
      ],
      answer: 1,
      explanation: "Liveness checks whether a variable's current value will be read in the *future*, propagating information backward along CFG edges."
    },
    {
      id: "cd-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Expression DAG Optimization",
      syllabusTopic: "Common Subexpression Node Count",
      question: "How many **total nodes** (shared variable leaves + operator nodes) exist in the minimal Directed Acyclic Graph (DAG) for the expression `((a + b) * (c - d)) + (a + b)`?",
      answer: 8,
      explanation: "Unique leaves: `{a, b, c, d}` (`4` nodes). Internal ops: `n1 = a + b`, `n2 = c - d`, `n3 = n1 * n2`, `n4 = n3 + n1` (`4` nodes, reusing `n1`). Total = `8` nodes."
    },
    {
      id: "cd-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Ambiguity & LR(k)",
      syllabusTopic: "Shift-Reduce Conflicts",
      question: "Which statement is ALWAYS true regarding ambiguous context-free grammars?",
      options: [
        "Some ambiguous grammars are `CLR(1)`",
        "No ambiguous grammar can ever be `LL(k)` or `LR(k)` for any `k >= 0`",
        "`LALR(1)` resolves all ambiguity automatically",
        "Every ambiguous grammar contains left recursion"
      ],
      answer: 1,
      explanation: "Every deterministic `LL(k)` and `LR(k)` grammar produces unique parse trees; ambiguous grammars necessarily yield conflicts (unless resolved externally via precedence/associativity directives)."
    },
    {
      id: "cd-q13",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE SSA Form IR",
      syllabusTopic: "Static Single Assignment",
      question: "What is the defining invariant of Static Single Assignment (SSA) intermediate representation?",
      options: [
        "Every variable is assigned at most once statically, using `phi`-functions at control-flow join points",
        "Each basic block contains at most one instruction",
        "No loops are allowed in the CFG",
        "All pointers are disallowed"
      ],
      answer: 0,
      explanation: "SSA guarantees each IR temporary/version has a single static definition, simplifying constant propagation and dead-code elimination."
    },
    {
      id: "cd-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Lexical Maximal Munch",
      syllabusTopic: "Counting Lexer Tokens in C",
      question: "How many lexical tokens does a standard C99 lexer recognize in the single statement `int x = a+++b;`?",
      answer: 8,
      explanation: "Maximal munch produces: `(1)int`, `(2)x`, `(3)=`, `(4)a`, `(5)++`, `(6)+`, `(7)b`, `(8);` -> `8` tokens."
    },
    {
      id: "cd-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Compiler Optimizations",
      syllabusTopic: "Strength Reduction, LICM & Peephole",
      question: "Which code optimization characterizations are TRUE?",
      options: [
        "Loop-invariant code motion hoists computations whose values do not change inside the loop to its preheader",
        "Strength reduction replaces costly multiplications/divisions with cheaper additions or bit-shifts",
        "Constant propagation substitutes known compile-time variable values into expressions",
        "Peephole optimization solves global inter-procedural pointer aliasing across the whole codebase"
      ],
      answer: [0, 1, 2],
      explanation: "Peephole optimization is strictly a *local* pass inspecting a small sliding window of generated machine instructions."
    },
    {
      id: "cd-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE S-Attributed vs L-Attributed",
      syllabusTopic: "SDT Attribute Direction",
      question: "Every `S`-attributed Syntax-Directed Definition (SDD) is ALSO `L`-attributed because:",
      options: [
        "Both use only inherited attributes from right siblings",
        "`S`-attributed definitions use strictly synthesized attributes, which trivially satisfy `L`-attributed constraints",
        "`L`-attributed grammars require two-pass LR parsing",
        "Synthesized attributes propagate strictly top-down"
      ],
      answer: 1,
      explanation: "`L`-attributed allows synthesized attributes plus left-to-right inherited attributes; since `S`-attributed has only synthesized attributes, `S-attributed subset of L-attributed`."
    },
    {
      id: "cd-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Register Allocation Coloring",
      syllabusTopic: "Live Range Interference Graph",
      question: "Four variables have live intervals (line ranges): `t1:[1,3]`, `t2:[2,5]`, `t3:[2,4]`, `t4:[4,6]`. Assuming variables active on the same line interfere and require distinct registers, what is the MINIMUM number of CPU registers needed?",
      answer: 3,
      explanation: "At lines 2–3 `{t1, t2, t3}` are simultaneously live (a `K3` clique), and at line 4 `{t2, t3, t4}` form another `K3` clique. Since `t1` and `t4` never overlap, `t4` reuses `t1`'s register -> minimum `3` registers."
    },
    {
      id: "cd-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Linkers & Loaders",
      syllabusTopic: "Binding Times",
      question: "Resolving external function references across separately compiled `.o` object files (`foo.o` calling `bar()` in `bar.o`) is performed by:",
      options: ["Preprocessor", "Assembler", "Linker", "Loader"],
      answer: 2,
      explanation: "The Linker patches external symbol references across `.o` object files into a unified executable."
    },
    {
      id: "cd-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Non-Standard Operator SDT",
      syllabusTopic: "CFG Precedence Reversal",
      question: "Given the SDT rules below (`#` is left-associative in `E`, `&` is left-associative in `T`), what is `E.val` when parsing `2 # 3 & 4 # 5`?",
      code: `E -> E1 # T  { E.val = E1.val * T.val; }
E -> T       { E.val = T.val; }
T -> T1 & F  { T.val = T1.val + F.val; }
T -> F       { T.val = F.val; }
F -> num     { F.val = num.lexval; }`,
      answer: 70,
      explanation: "`T` binds tighter than `E`, so `&` computes addition (`3 + 4 = 7`) FIRST, and `#` multiplies left-to-right: `(2 * 7) * 5 = 70`."
    },
    {
      id: "cd-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Runtime Storage Allocation",
      syllabusTopic: "Static, Stack & Heap Allocation",
      question: "Which runtime memory-management statements are TRUE?",
      options: [
        "Pure static allocation binds fixed data addresses at compile time and cannot support general recursion",
        "Stack allocation pushes/pops activation records in LIFO order to support recursion",
        "Heap allocation allows dynamic objects to outlive the function call that created them",
        "Dangling references are impossible whenever heap memory is used"
      ],
      answer: [0, 1, 2],
      explanation: "Premature `free()` on heap blocks (or returning pointers to local stack frames) directly causes dangling pointers."
    }
  ],

  // =========================================================================
  // 001_009: OPERATING SYSTEMS (os-q06..os-q20)
  // =========================================================================
  "001_009_operating-systems-gate-question-sets": [
    {
      id: "os-q06",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Round-Robin Scheduling",
      syllabusTopic: "Average Waiting Time Calculation",
      question: "Processes `P1` (burst `6`), `P2` (burst `3`), and `P3` (burst `6`) arrive in order `P1, P2, P3` all at time `t = 0`. Using **Round-Robin** scheduling with time quantum `q = 3` (zero context-switch overhead), what is the average waiting time?",
      answer: 6,
      explanation: "Schedule: `P1(0..3)`, `P2(3..6, WT=3)`, `P3(6..9)`, `P1(9..12, WT=6)`, `P3(12..15, WT=9)`. Avg Waiting Time = `(6 + 3 + 9) / 3 = 6`."
    },
    {
      id: "os-q07",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Peterson's Software Mutex",
      syllabusTopic: "Critical Section Guarantees",
      question: "On a machine with sequential memory consistency, Peterson's 2-process software solution (`flag[2]`, `turn`) satisfies:",
      options: [
        "Mutual Exclusion only",
        "Mutual Exclusion and Progress, NOT Bounded Waiting",
        "Mutual Exclusion, Progress, AND Bounded Waiting",
        "None without disabled interrupts"
      ],
      answer: 2,
      explanation: "Peterson's classical solution satisfies all three critical-section criteria (Mutual Exclusion, Progress, and 1-turn Bounded Waiting) for two threads."
    },
    {
      id: "os-q08",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Pigeonhole Deadlock-Free Bound",
      syllabusTopic: "Minimum Safe Resource Instances",
      question: "Three processes `P1, P2, P3` require at most `4, 5, 6` identical instances respectively of resource `R`. What is the **MINIMUM** total number of instances of `R` that guarantees deadlock can NEVER occur?",
      answer: 13,
      explanation: "Worst-case deadlock allocation gives each `max_i - 1`: `3 + 4 + 5 = 12`. Adding `1` extra instance (`13`) guarantees at least one process completes."
    },
    {
      id: "os-q09",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Process Lifecycle & Threads",
      syllabusTopic: "State Transitions & Thread Models",
      question: "Which statements about OS processes and threads are TRUE?",
      options: [
        "The short-term scheduler moves processes from Ready to Running",
        "A process transitions from Running to Blocked (Waiting) upon initiating blocking disk I/O",
        "Threads within the same process share code, heap, and open file descriptors",
        "Under the Many-to-One user-level thread model, one thread blocking in a system call allows sibling user threads to keep running via kernel scheduling"
      ],
      answer: [0, 1, 2],
      explanation: "In a Many-to-One model, the kernel sees only a single process thread, so a blocking system call stalls all user threads in that process."
    },
    {
      id: "os-q10",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE fork() Short-Circuit Puzzle",
      syllabusTopic: "Logical AND Short-Circuit with fork",
      question: "Excluding the initial parent process, how many **new child processes** are created by executing `if (fork() && fork()) fork();` (assuming all `fork()` calls succeed)?",
      answer: 3,
      explanation: "Parent calls 1st `fork()` (`C1` receives `0`, short-circuits `&&`), parent enters 2nd `fork()` (`C2` receives `0`, exits `if`), parent enters body and calls 3rd `fork()` (`C3`). Total new children = `3`."
    },
    {
      id: "os-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Demand Paging EAT",
      syllabusTopic: "Effective Access Time with Faults",
      question: "A paged memory system has `100 ns` RAM access time and `100,100 ns` (`100.1 us`) page-fault service time. If the page fault probability is `p = 0.001` (`0.1%`), what is the Effective Memory Access Time in nanoseconds?",
      answer: 200,
      explanation: "`EAT = (1 - 0.001) * 100 + 0.001 * 100100 = 99.9 + 100.1 = 200` ns."
    },
    {
      id: "os-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Two-Level Page Table Math",
      syllabusTopic: "Inner Page Table Coverage",
      question: "A 32-bit virtual address space uses `4 KB` pages and `4`-byte page table entries. How much virtual address space does a **single** 2nd-level page table (occupying one `4 KB` frame) map?",
      options: ["4 KB", "1 MB", "4 MB", "4 GB"],
      answer: 2,
      explanation: "One `4 KB` frame holds `4096 / 4 = 1024` PTEs. Each PTE maps one `4 KB` page -> `1024 * 4 KB = 4 MB`."
    },
    {
      id: "os-q13",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE LRU Page Replacement",
      syllabusTopic: "3-Frame Reference Trace",
      question: "Consider page reference string `7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2` with `3` initially empty frames. How many page faults occur under **LRU** replacement?",
      answer: 9,
      explanation: "Faults occur on: `7` [7], `0` [7,0], `1` [7,0,1], `2` (evict 7), hit `0`, `3` (evict 1), hit `0`, `4` (evict 2), `2` (evict 3), `3` (evict 0), `0` (evict 4), hit `3`, hit `2` -> total `9` faults."
    },
    {
      id: "os-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Unix Inode File Blocks",
      syllabusTopic: "Direct + Indirect Block Capacity",
      question: "A filesystem uses `1 KB` (`1024`-byte) disk blocks and `8`-byte block pointers (`128` pointers/block). Each inode has `10` direct pointers, `1` single-indirect pointer, and `1` double-indirect pointer. What is the MAXIMUM number of data blocks a single file can address?",
      answer: 16522,
      explanation: "`10` (direct) `+ 128` (single indirect) `+ 128 * 128` (double indirect) = `10 + 128 + 16384 = 16522` data blocks."
    },
    {
      id: "os-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Virtual Memory & Thrashing",
      syllabusTopic: "Working Set & Anomalies",
      question: "Which virtual memory statements are TRUE?",
      options: [
        "Thrashing occurs when the sum of active processes' working sets exceeds physical frames, collapsing CPU utilization",
        "The working-set model estimates active locality over a window of the last `Delta` page references",
        "Raising multiprogramming degree too high can sharply decrease overall throughput due to paging storms",
        "Optimal (Belady's MIN) replacement can experience Belady's Anomaly"
      ],
      answer: [0, 1, 2],
      explanation: "Both LRU and Optimal are stack algorithms (the set of pages in `k` frames is always a subset of `k+1` frames), making them immune to Belady's Anomaly."
    },
    {
      id: "os-q16",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Semaphore State Interpretation",
      syllabusTopic: "Negative Counting Semaphore",
      question: "A counting semaphore `S` initialized to `5` receives `12` `wait(S)` calls and `4` `signal(S)` calls. What is its final value and meaning?",
      options: [
        "`+3`; 3 free slots available",
        "`-3`; 3 processes are currently blocked waiting on `S`",
        "`0`; queue empty",
        "`-8`; 8 processes blocked"
      ],
      answer: 1,
      explanation: "`5 - 12 + 4 = -3`. Magnitude of a negative semaphore value gives the number of blocked processes waiting in its queue."
    },
    {
      id: "os-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Disk SSTF Scheduling",
      syllabusTopic: "Total Cylinder Head Movement",
      question: "A disk head starts at cylinder `50` with pending requests `{82, 170, 43, 140, 24, 16, 190}`. Under **SSTF (Shortest Seek Time First)**, what is the total head movement in cylinders?",
      answer: 208,
      explanation: "Order served: `50 -> 43 -> 24 -> 16 -> 82 -> 140 -> 170 -> 190`. Total movement = `(50 - 16) + (190 - 16) = 34 + 174 = 208` cylinders."
    },
    {
      id: "os-q18",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Context Switching Cost",
      syllabusTopic: "Process Switch vs Thread Switch",
      question: "Why is switching between two kernel threads of the SAME process generally faster than switching between two separate processes?",
      options: [
        "Threads do not have registers",
        "Threads share the same virtual address space (page tables / CR3), avoiding full TLB/cache invalidations",
        "Threads never invoke the kernel",
        "Processes cannot hold open files"
      ],
      answer: 1,
      explanation: "Switching processes typically reloads page directory registers and invalidates untagged TLB entries; threads in the same process keep the memory map intact."
    },
    {
      id: "os-q19",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE TLB Hit-Rate Latency",
      syllabusTopic: "1-Level Page Table + TLB EAT",
      question: "A system has `10 ns` TLB lookup time, `90%` TLB hit ratio, and `100 ns` main RAM access time (single-level paging: miss needs 1 RAM read for PTE + 1 RAM read for word). What is the Effective Access Time (ns)?",
      answer: 120,
      explanation: "Hit (`0.9`): `10 + 100 = 110 ns`. Miss (`0.1`): `10 + 100 (PTE) + 100 (data) = 210 ns`. `EAT = 0.9*110 + 0.1*210 = 99 + 21 = 120 ns`."
    },
    {
      id: "os-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Locks & Deadlock Criteria",
      syllabusTopic: "Priority Inversion, Mutex & RAG",
      question: "Which synchronization & deadlock statements are TRUE?",
      options: [
        "Priority inversion happens when a high-priority task awaits a lock held by a low-priority task preempted by medium-priority tasks",
        "A mutex carries lock ownership (only the acquiring thread should release it), unlike a general semaphore",
        "Spinlocks burn CPU cycles busy-waiting if the lock holder cannot quickly run on another core",
        "A cycle in a Resource Allocation Graph guarantees deadlock even when every resource type has multiple identical instances"
      ],
      answer: [0, 1, 2],
      explanation: "For multi-instance resources, a RAG cycle is a *necessary* condition, NOT sufficient (knot/Banker's check is required)."
    }
  ],

  // =========================================================================
  // 001_010: DBMS (db-q06..db-q20)
  // =========================================================================
  "001_010_dbms-gate-question-sets": [
    {
      id: "db-q06",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Candidate Key Discovery",
      syllabusTopic: "Multi-Key Functional Dependencies",
      question: "Given relation `R(A, B, C, D)` with FDs `{AB -> C, C -> D, D -> A}`, how many **distinct candidate keys** does `R` have?",
      answer: 3,
      explanation: "`AB+ = ABCD`, `BC+ = ABCD` (since `C->D->A` gives `A`), and `BD+ = ABCD` (since `D->A` gives `AB`). No single attribute closes to `ABCD`. Candidate keys: `{AB, BC, BD}` (`3`)."
    },
    {
      id: "db-q07",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Normal Form Classification",
      syllabusTopic: "All-Prime Attributes 3NF vs BCNF",
      question: "What is the **highest** normal form satisfied by relation `R(A, B, C, D)` with FDs `{AB -> C, C -> D, D -> A}`?",
      options: ["1NF only", "2NF only", "3NF (but not BCNF)", "BCNF"],
      answer: 2,
      explanation: "With candidate keys `{AB, BC, BD}`, every attribute is prime, satisfying 3NF automatically. However `C -> D` violates BCNF because `C` is not a superkey."
    },
    {
      id: "db-q08",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Foreign Key Natural Join Size",
      syllabusTopic: "Cardinality Under FK Constraint",
      question: "Table `R(A, B)` has `100` tuples and table `S(B, C)` has `200` tuples. Column `B` is the PRIMARY KEY of `S` and a NOT-NULL FOREIGN KEY in `R` referencing `S(B)`. How many tuples exist in `R NATURAL JOIN S`?",
      answer: 100,
      explanation: "Every row in `R` has a non-null `B` matching exactly one unique primary-key row in `S`, producing exact `100` tuples."
    },
    {
      id: "db-q09",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE WAL & Recovery Protocols",
      syllabusTopic: "ACID, Checkpointing & Deadlocks",
      question: "Which transaction recovery and concurrency statements are TRUE?",
      options: [
        "Write-Ahead Logging (WAL) forces undo/redo log records to stable storage BEFORE the dirty data page is written to disk",
        "Checkpointing limits how far back recovery scans the WAL after a crash",
        "Strict 2PL guarantees both conflict serializability and cascadeless schedules",
        "Basic Timestamp Ordering can produce deadlocks between concurrent transactions"
      ],
      answer: [0, 1, 2],
      explanation: "Timestamp Ordering never makes transactions wait on locks — conflicting ops abort and restart immediately, making it deadlock-free."
    },
    {
      id: "db-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE SQL Three-Valued NULL Trap",
      syllabusTopic: "NOT IN with NULL in Subquery",
      question: "Table `R(x)` has rows `{1, 2, 5}` and table `S(x)` has rows `{5, 10, NULL}`. How many rows does `SELECT x FROM R WHERE x NOT IN (SELECT x FROM S);` return?",
      options: ["0 rows", "2 rows (`1, 2`)", "3 rows (`1, 2, 5`)", "1 row (`5`)"],
      answer: 0,
      explanation: "`x NOT IN (5, 10, NULL)` expands to `x <> 5 AND x <> 10 AND x <> NULL`. Because `x <> NULL` evaluates to `UNKNOWN`, `AND` yields `UNKNOWN` (never `TRUE`), returning `0` rows!"
    },
    {
      id: "db-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE B+ Tree Internal Node Order",
      syllabusTopic: "Page Size + Key/Pointer Packing",
      question: "A B+ Tree has block size `1024` bytes, search key size `12` bytes, data record pointer `8` bytes, and block pointer `4` bytes. What is the maximum block-pointer order `p` of an **internal** (non-leaf) node?",
      answer: 64,
      explanation: "`p * 4 + (p - 1) * 12 <= 1024 => 16p - 12 <= 1024 => 16p <= 1036 => p = 64`."
    },
    {
      id: "db-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE View vs Conflict Serializability",
      syllabusTopic: "Role of Blind Writes",
      question: "Every conflict-serializable schedule is view-serializable. When can a schedule be **view-serializable** WITHOUT being conflict-serializable?",
      options: [
        "Only when transactions hold read locks",
        "Only when the schedule contains blind writes (writing a data item without reading it first)",
        "Whenever `COMMIT` occurs early",
        "Never — both classes are identical"
      ],
      answer: 1,
      explanation: "Without blind writes, every view-equivalence constraint matches a conflict precedence edge, making the two sets identical; blind writes allow dead/overwritten cycles that remain view-serializable."
    },
    {
      id: "db-q13",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Relational Division in SQL",
      syllabusTopic: "Universal Quantification Query",
      question: "To express Relational Algebra Division `Enrolled(sid, cid) / RequiredCourses(cid)` (\"students enrolled in ALL required courses\") in standard SQL without `COUNT`, one uses:",
      options: [
        "A `LEFT OUTER JOIN` only",
        "A double `NOT EXISTS` nested correlated subquery",
        "`SELECT DISTINCT sid FROM Enrolled INTERSECT RequiredCourses`",
        "`NATURAL JOIN` with `HAVING MIN(cid)`"
      ],
      answer: 1,
      explanation: "\"There does NOT exist a required course `c` that student `s` is NOT enrolled in\" translates cleanly via nested `NOT EXISTS`."
    },
    {
      id: "db-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE SQL GROUP BY + HAVING",
      syllabusTopic: "Aggregate Filtering Count",
      question: "Table `Emp(id, dept, sal)` contains `(1,'IT',50), (2,'IT',70), (3,'HR',40), (4,'HR',55), (5,'Sales',80), (6,'Sales',20)`. How many rows are returned by `SELECT dept FROM Emp GROUP BY dept HAVING MAX(sal) - MIN(sal) >= 20;`?",
      answer: 2,
      explanation: "IT diff = `70-50 = 20` (passes); HR diff = `55-40 = 15` (fails); Sales diff = `80-20 = 60` (passes) -> `2` departments."
    },
    {
      id: "db-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Armstrong Axioms & Normalization",
      syllabusTopic: "FD Inference & Guarantees",
      question: "Which normalization & functional dependency facts are TRUE?",
      options: [
        "If `X -> Y` and `Y -> Z`, then `X -> Z` (Transitivity)",
        "If `X -> Y`, then `XZ -> YZ` (Augmentation)",
        "Any relation schema having only 2 attributes (`R(A, B)`) is ALWAYS in BCNF",
        "Every relation can be decomposed into BCNF while preserving BOTH lossless join AND all functional dependencies"
      ],
      answer: [0, 1, 2],
      explanation: "Dependency preservation is NOT always possible for BCNF (whereas 3NF ALWAYS admits a lossless, dependency-preserving decomposition)."
    },
    {
      id: "db-q16",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE SQL EXISTS Semantics",
      syllabusTopic: "Non-Empty Subquery Truth",
      question: "If a correlated subquery inside `EXISTS (SELECT col FROM T ...)` returns 1 row whose `col` value is `NULL`, `EXISTS (...)` evaluates to:",
      options: ["FALSE", "UNKNOWN", "TRUE", "SQL Runtime Error"],
      answer: 2,
      explanation: "`EXISTS` tests purely whether the subquery returns at least one row (`cardinality >= 1`), ignoring NULL column values inside that row."
    },
    {
      id: "db-q17",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Counting Conflict Pairs",
      syllabusTopic: "Precedence Edge Identification",
      question: "In schedule `S: r1(X); r2(X); w2(X); r1(Y); w1(X); w3(X);`, how many **conflicting pairs of operations** (across distinct transactions on the same data item) exist?",
      answer: 7,
      explanation: "`r1(Y)` has no partner. On `X`: `(r1,w2), (r1,w3), (r2,w1), (r2,w3), (w2,w1), (w2,w3), (w1,w3)` -> `7` conflicting pairs."
    },
    {
      id: "db-q18",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Indexing Structures",
      syllabusTopic: "Sparse vs Dense Indexes",
      question: "Which property differentiates a **Sparse (Primary/Clustering)** index from a **Dense (Secondary)** index?",
      options: [
        "Sparse index requires an entry for every record in the file",
        "Sparse index stores one entry per data block and requires the data file to be physically sorted on the search key",
        "Dense index can only be built on primary keys",
        "Sparse index works on unsorted heap files without clustering"
      ],
      answer: 1,
      explanation: "A sparse index points to block anchors (requiring physical sorting on the index key); unclustered secondary indexes must be dense."
    },
    {
      id: "db-q19",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Unspanned File Blocking",
      syllabusTopic: "Data Block Allocation Count",
      question: "A file holds `5000` fixed-length records of `120` bytes each inside `1024`-byte disk blocks using **unspanned** record organization. How many disk blocks are required?",
      answer: 625,
      explanation: "Blocking factor `bfr = floor(1024 / 120) = 8` records/block. Total blocks = `ceil(5000 / 8) = 625`."
    },
    {
      id: "db-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Isolation & 2PL Variants",
      syllabusTopic: "Conservative vs Strict 2PL",
      question: "Which transaction concurrency statements are TRUE?",
      options: [
        "`SERIALIZABLE` isolation prevents dirty reads, non-repeatable reads, and phantom reads",
        "A dirty read occurs when `T2` reads uncommitted data written by `T1` before `T1` rolls back",
        "Conservative (Static) 2PL avoids deadlock by acquiring all needed locks atomically upfront",
        "Strict 2PL releases exclusive (`X`) locks as soon as the final write completes, before `COMMIT`"
      ],
      answer: [0, 1, 2],
      explanation: "Strict 2PL retains ALL exclusive locks until `COMMIT` or `ABORT` to prevent cascading aborts."
    }
  ],

  // =========================================================================
  // 001_011: COMPUTER NETWORKS (cn-q06..cn-q20)
  // =========================================================================
  "001_011_computer-networks-gate-question-sets": [
    {
      id: "cn-q06",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Link Utilization & BDP",
      syllabusTopic: "Optimal Sliding Window Frames",
      question: "A `10 Mbps` link has Round-Trip Time `RTT = 40 ms` and fixed frame size `1000` bytes (`8000` bits). Ignoring ACK transmission time, what MINIMUM sender window size (in frames) achieves `100%` link utilization?",
      answer: 51,
      explanation: "`T_t = 8000 / 10^7 = 0.8 ms`. `2 * T_p = RTT = 40 ms`, so `2a = 40 / 0.8 = 50`. Optimal window `W = 1 + 2a = 51` frames."
    },
    {
      id: "cn-q07",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE ARQ Sequence Numbers",
      syllabusTopic: "GBN vs Selective Repeat Window Max",
      question: "If a data-link protocol allocates `k = 5` bits for frame sequence numbers, what are the MAXIMUM valid sender window sizes for `(Go-Back-N, Selective Repeat)` respectively?",
      options: ["(32, 16)", "(31, 16)", "(16, 16)", "(31, 31)"],
      answer: 1,
      explanation: "GBN supports up to `2^k - 1 = 31`; Selective Repeat splits sequence space equally between sender and receiver (`2^(k-1) = 16`)."
    },
    {
      id: "cn-q08",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE IPv4 MTU Fragmentation",
      syllabusTopic: "Last Fragment Offset Calculation",
      question: "An IPv4 datagram of total size `4000` bytes (with a `20`-byte IP header) crosses a link with `MTU = 1500` bytes (carrying `20`-byte headers). What is the decimal **Fragment Offset** header value of the LAST fragment?",
      answer: 370,
      explanation: "Payload = `3980` bytes. Max payload/fragment divisible by 8 under `1500 - 20 = 1480` is `1480` bytes. Frag 1 carries `[0..1479]`, Frag 2 carries `[1480..2959]`, Frag 3 starts at byte `2960`. Offset field = `2960 / 8 = 370`."
    },
    {
      id: "cn-q09",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE TCP Congestion Control",
      syllabusTopic: "Slow Start, Reno Fast Recovery & Timeout",
      question: "Which statements about standard TCP Reno congestion control are TRUE?",
      options: [
        "During Slow Start, `cwnd` grows exponentially (increasing by `+1 MSS` per ACK, doubling roughly every RTT)",
        "Receiving 3 duplicate ACKs halves `ssthresh = cwnd / 2` and enters Fast Recovery without resetting `cwnd` to `1 MSS`",
        "An RTO timeout sets `ssthresh = cwnd / 2` and drops `cwnd` back down to `1 MSS`",
        "Actual unacknowledged bytes in flight can reach `max(cwnd, rwnd)`"
      ],
      answer: [0, 1, 2],
      explanation: "TCP respects BOTH flow control and congestion control, capping outstanding data at `min(cwnd, rwnd)`."
    },
    {
      id: "cn-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Longest Prefix Match",
      syllabusTopic: "CIDR Routing Table Lookup",
      question: "A router table has prefixes: `192.168.16.0/22 -> R1`, `192.168.18.0/23 -> R2`, `192.168.18.128/25 -> R3`, default -> `R4`. Which next-hop receives a packet for `192.168.18.200`?",
      options: ["R1", "R2", "R3", "R4"],
      answer: 2,
      explanation: "Although `/22`, `/23`, and `/25` all match `192.168.18.200` (`200 >= 128`), Longest Prefix Match selects the most specific mask `/25` (`R3`)."
    },
    {
      id: "cn-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Token Bucket Shaper",
      syllabusTopic: "Maximum Burst Duration",
      question: "A Token Bucket traffic shaper has capacity `C = 12 MB`, token refill rate `r = 2 MB/s`, and maximum output link rate `M = 5 MB/s`. Starting with a full bucket, for how many seconds can it transmit continuously at maximum `5 MB/s`?",
      answer: 4,
      explanation: "Drain time `t = C / (M - r) = 12 / (5 - 2) = 4` seconds."
    },
    {
      id: "cn-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE CSMA/CD Minimum Frame",
      syllabusTopic: "Collision Detection RTT Bound",
      question: "A `10 Mbps` CSMA/CD Ethernet segment spans `2 km` with propagation speed `2 * 10^8 m/s`. What is the MINIMUM valid frame size (in bytes) to detect worst-case collisions?",
      options: ["10 bytes", "25 bytes", "50 bytes", "64 bits"],
      answer: 1,
      explanation: "`T_p = 2000 / 2e8 = 10 us`; `2*T_p = 20 us`. Min frame = `10 Mbps * 20 us = 200 bits = 25 bytes`."
    },
    {
      id: "cn-q13",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Protocol Responsibilities",
      syllabusTopic: "ARP, DNS, DHCP Mapping",
      question: "Which protocol maps a known **IPv4 address** dynamically to its **48-bit LAN MAC address**?",
      options: ["DNS", "DHCP", "ARP", "ICMP"],
      answer: 2,
      explanation: "ARP (Address Resolution Protocol) broadcasts a request on the local Ethernet segment to resolve IPv4 -> MAC."
    },
    {
      id: "cn-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Hamming Error Correction",
      syllabusTopic: "Minimum Parity Bits r",
      question: "What is the MINIMUM number of redundant parity check bits `r` required to construct a single-error-correcting Hamming code for `m = 11` data bits?",
      answer: 4,
      explanation: "Inequality `2^r >= m + r + 1`: checking `r = 4` gives `16 >= 11 + 4 + 1 = 16` -> exact minimum `r = 4`."
    },
    {
      id: "cn-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Transport & Web Protocols",
      syllabusTopic: "TCP 3-Way Handshake, TIME_WAIT & HTTP",
      question: "Which Transport/Application layer statements are TRUE?",
      options: [
        "TCP establishes a bidirectional connection using a 3-way handshake (`SYN`, `SYN-ACK`, `ACK`)",
        "TCP `TIME_WAIT` (`2*MSL`) protects against delayed duplicate segments from a closed connection colliding with a new one on the same 4-tuple",
        "`HTTP/1.1` supports persistent TCP connections by default",
        "UDP guarantees ordered, duplicate-free delivery"
      ],
      answer: [0, 1, 2],
      explanation: "UDP is unreliable/unordered and makes zero delivery or ordering guarantees."
    },
    {
      id: "cn-q16",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Collision vs Broadcast Domains",
      syllabusTopic: "Hub vs Switch vs Router",
      question: "Connecting 12 workstations to a 12-port Layer-2 Ethernet Switch (without VLANs) creates:",
      options: [
        "1 collision domain and 1 broadcast domain",
        "12 collision domains and 1 broadcast domain",
        "12 collision domains and 12 broadcast domains",
        "1 collision domain and 12 broadcast domains"
      ],
      answer: 1,
      explanation: "Each switch port buffers/isolates its own collision domain (12 total), while Layer-2 switches still forward broadcasts across all ports (1 broadcast domain)."
    },
    {
      id: "cn-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE CIDR Block Size",
      syllabusTopic: "Addresses in /21 Block",
      question: "How many TOTAL IPv4 addresses (including network and broadcast addresses) are contained in a `/21` CIDR allocation?",
      answer: 2048,
      explanation: "`32 - 21 = 11` host bits => `2^11 = 2048` total addresses."
    },
    {
      id: "cn-q18",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE ALOHA Efficiency",
      syllabusTopic: "Pure vs Slotted ALOHA",
      question: "What are the maximum achievable channel utilizations for **Pure ALOHA** and **Slotted ALOHA** respectively?",
      options: [
        "`1/(2e) (~18.4%)` and `1/e (~36.8%)`",
        "`1/e (~36.8%)` and `1/(2e) (~18.4%)`",
        "`50%` and `100%`",
        "`25%` and `50%`"
      ],
      answer: 0,
      explanation: "Vulnerable time halves from `2 T_fr` in Pure ALOHA (`G e^{-2G}`, max at `G=0.5 -> 1/2e`) to `1 T_fr` in Slotted ALOHA (`G e^{-G}`, max at `G=1 -> 1/e`)."
    },
    {
      id: "cn-q19",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Fixed-Length Subnetting",
      syllabusTopic: "Equal Subnets from /24",
      question: "A `/24` IPv4 network must be split into the MAXIMUM number of equal subnets such that each subnet provides at least `25` usable host addresses. How many equal subnets are formed?",
      answer: 8,
      explanation: "`2^h - 2 >= 25 => h = 5` host bits (`/27` subnet mask). Borrowed subnet bits = `27 - 24 = 3 => 2^3 = 8` subnets."
    },
    {
      id: "cn-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Internet Routing Protocols",
      syllabusTopic: "RIP, OSPF & BGP Comparison",
      question: "Which routing protocol statements are TRUE?",
      options: [
        "Distance Vector routing (`RIP`) suffers from count-to-infinity slow convergence on link failures",
        "Link State routing (`OSPF`) floods LSAs so every router runs Dijkstra locally on the full topology graph",
        "Split Horizon with Poisoned Reverse mitigates 2-node routing loops in Distance Vector",
        "`BGP` selects inter-AS paths strictly by minimum hop count like `RIP`"
      ],
      answer: [0, 1, 2],
      explanation: "BGP is a Path-Vector protocol driven by AS-PATH policies and business peering agreements, not raw hop count."
    }
  ],

  // =========================================================================
  // 001_012: GENERAL APTITUDE (ga-q06..ga-q20)
  // =========================================================================
  "001_012_general-aptitude-gate-question-sets": [
    {
      id: "ga-q06",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Quantitative Aptitude",
      syllabusTopic: "Pipes & Work Rates",
      question: "Pipe `A` fills a tank in `12` hours, Pipe `B` fills it in `15` hours, and Drain `C` empties a full tank in `20` hours. Starting empty with all three opened simultaneously, in how many hours does the tank fill completely?",
      answer: 10,
      explanation: "Net fill rate = `1/12 + 1/15 - 1/20 = (5 + 4 - 3) / 60 = 6 / 60 = 1/10` tank/hour -> `10` hours."
    },
    {
      id: "ga-q07",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Verbal Aptitude",
      syllabusTopic: "Antonyms & Vocabulary",
      question: "Choose the word MOST nearly **opposite** in meaning to **EPHEMERAL**:",
      options: ["Transient", "Fleeting", "Perpetual", "Fragile"],
      answer: 2,
      explanation: "`Ephemeral` means short-lived or transitory; `Perpetual` (lasting forever) is its direct antonym."
    },
    {
      id: "ga-q08",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Counting & Permutations",
      syllabusTopic: "Even 4-Digit Numbers Without Repetition",
      question: "How many **4-digit even integers** can be formed using the digits `{1, 2, 3, 4, 5}` without repeating any digit?",
      answer: 48,
      explanation: "Units digit has `2` choices (`2` or `4`). Remaining 3 positions choose from 4 leftover digits: `4 * 3 * 2 = 24`. Total = `24 * 2 = 48`."
    },
    {
      id: "ga-q09",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Analytical Syllogism",
      syllabusTopic: "Deductive Statements",
      question: "Given: (1) All engineers are logical. (2) Some artists are engineers. Which conclusions NECESSARILY follow?",
      options: [
        "Some artists are logical",
        "Some logical persons are artists",
        "All artists are logical",
        "No engineer is an artist"
      ],
      answer: [0, 1],
      explanation: "Since the overlap of Artists and Engineers lies inside Logical, both `Some artists are logical` and its converse `Some logical persons are artists` hold universally."
    },
    {
      id: "ga-q10",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Mixtures & Ratios",
      syllabusTopic: "Ratio Inversion",
      question: "A `60`-liter mixture has milk and water in ratio `2 : 1`. How many liters of pure water must be added to invert the ratio to `1 : 2`?",
      options: ["30 liters", "40 liters", "60 liters", "80 liters"],
      answer: 2,
      explanation: "Initially: `40 L` milk, `20 L` water. To achieve `milk : water = 1 : 2` keeping milk `40 L`, water must become `80 L` -> add `80 - 20 = 60` liters."
    },
    {
      id: "ga-q11",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Mensuration Scaling",
      syllabusTopic: "Sphere Surface Area Percentage Change",
      question: "If a sphere's radius increases by `50%`, by what **percentage** (`%`) does its surface area increase?",
      answer: 125,
      explanation: "Surface area scales with `r^2`: `(1.5)^2 = 2.25`, representing a `+125%` increase."
    },
    {
      id: "ga-q12",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Financial Arithmetic",
      syllabusTopic: "2-Year CI vs SI Difference",
      question: "The difference between Compound Interest (compounded annually) and Simple Interest on a sum `P` at `10%` p.a. for `2` years is `Rs. 75`. What is `P`?",
      options: ["Rs. 5000", "Rs. 7500", "Rs. 8000", "Rs. 10000"],
      answer: 1,
      explanation: "2-year difference `CI - SI = P * (r / 100)^2 = P * (0.10)^2 = 0.01 P = 75 => P = 7500`."
    },
    {
      id: "ga-q13",
      qType: "MCQ",
      marks: 1,
      yearTag: "GATE Verbal Grammar",
      syllabusTopic: "Neither-Nor Subject Concord",
      question: "Complete the sentence grammatically: \"Neither the project lead nor the junior developers ___ informed about the deadline extension.\"",
      options: ["was", "is", "were", "has been"],
      answer: 2,
      explanation: "With `neither ... nor`, the verb agrees with the closer noun (`junior developers`, plural) -> `were`."
    },
    {
      id: "ga-q14",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Logarithmic Algebra",
      syllabusTopic: "Base-Change Log Equation",
      question: "Find the value of `x` satisfying `log2(x) + log4(x) + log16(x) = 14`:",
      answer: 256,
      explanation: "`log2(x) + (1/2)log2(x) + (1/4)log2(x) = (7/4)log2(x) = 14 => log2(x) = 8 => x = 2^8 = 256`."
    },
    {
      id: "ga-q15",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Data Interpretation",
      syllabusTopic: "Revenue Growth Analysis",
      question: "A company's annual revenues (in Crores) were: 2023 = `100`, 2024 = `125`, 2025 = `150`, 2026 = `180`. Which statements are TRUE?",
      options: [
        "Percentage growth in 2024 (`25%`) exceeds percentage growth in 2025 (`20%`)",
        "Cumulative growth from 2023 to 2026 is `80%`",
        "Year-over-year growth from 2025 to 2026 is `20%`",
        "The 4-year mean annual revenue is `145` Crores"
      ],
      answer: [0, 1, 2],
      explanation: "Check averages: `(100 + 125 + 150 + 180) / 4 = 555 / 4 = 138.75`, not `145`. The three percentage claims are exact (`25/100=25%`, `25/125=20%`, `30/150=20%`, `(180-100)/100=80%`)."
    },
    {
      id: "ga-q16",
      qType: "NAT",
      marks: 2,
      yearTag: "GATE Speed, Time & Distance",
      syllabusTopic: "Train Crossing Platform",
      question: "A `150 m` long train moving at `54 km/hr` passes completely through a `300 m` long platform. How many seconds does it take?",
      answer: 30,
      explanation: "`54 km/hr = 54 * (5/18) = 15 m/s`. Total distance = `150 + 300 = 450 m`. Time = `450 / 15 = 30` seconds."
    },
    {
      id: "ga-q17",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Number Theory Cyclicity",
      syllabusTopic: "Unit Digit of Large Power",
      question: "What is the units (last) digit of `7^2027`?",
      answer: 3,
      explanation: "Last digits of `7^k` repeat every 4: `7, 9, 3, 1`. Since `2027 mod 4 = 3`, unit digit matches `7^3 = 343 -> 3`."
    },
    {
      id: "ga-q18",
      qType: "MCQ",
      marks: 2,
      yearTag: "GATE Spatial Reasoning",
      syllabusTopic: "Painted Cube Slicing",
      question: "A solid `4 x 4 x 4` cube painted red on ALL six exterior faces is cut into `64` identical `1 x 1 x 1` unit cubes. How many unit cubes have **exactly TWO** painted faces?",
      options: ["8", "16", "24", "32"],
      answer: 2,
      explanation: "Exactly-2-face cubes lie along the `12` edges excluding corners: `12 * (4 - 2) = 24`."
    },
    {
      id: "ga-q19",
      qType: "NAT",
      marks: 1,
      yearTag: "GATE Markup & Discount",
      syllabusTopic: "Net Profit Percentage",
      question: "A merchant marks an item `40%` above cost price and then gives a `20%` discount on the marked price. What is his net profit percentage (`%`)?",
      answer: 12,
      explanation: "Let `CP = 100`. Marked `= 140`. Selling price `= 140 * 0.80 = 112`. Net profit `= 12%`."
    },
    {
      id: "ga-q20",
      qType: "MSQ",
      marks: 2,
      yearTag: "GATE Quantitative Logic",
      syllabusTopic: "Integer Divisibility Identities",
      question: "For any positive integer `n`, which statements are ALWAYS true?",
      options: [
        "`n(n + 1)(n + 2)` is always divisible by `6`",
        "`n^2 - n` is always even",
        "If `p > 3` is a prime number, `p^2 - 1` is always divisible by `24`",
        "The sum of any two prime numbers is always even"
      ],
      answer: [0, 1, 2],
      explanation: "`2 + 3 = 5` (odd), disproving option 4. Every other property holds unconditionally (`p-1` and `p+1` give `8 * 3 = 24`)."
    }
  ]
};
