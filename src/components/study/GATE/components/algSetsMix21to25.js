// GATE CSE Algorithms Question Sets: Sets 21 to 25 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const ALG_SETS_21_TO_25 = [
  // =========================================================================
  // SET 21: Mixed All-Topics Algorithms Practice I
  // =========================================================================
  {
    setIndex: 20,
    title: "Set 21: Mixed All-Topics Algorithms I (Master Theorem, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering asymptotic growth, Master Theorem, QuickSort pivots, Huffman coding, 0/1 Knapsack, Dijkstra relaxation & NP-completeness.",
    checklist: [
      "Asymptotic bounds, recurrences & Master Theorem regular cases",
      "Comparison & linear sorts, divide-and-conquer & greedy optimality",
      "DP recurrences, MST cut/cycle rules, shortest paths & P/NP reductions",
    ],
    traps: [
      "In Master Theorem `T(n) = a T(n/b) + f(n)`, if `f(n) = n^(log_b a) * log^k n`, Case 2 applies cleanly giving `Theta(n^(log_b a) * log^(k+1) n)` — do NOT mistake logarithmic factors for polynomial gaps!",
      "Adding a fixed constant `+c` to EVERY edge weight in a graph preserves **MST** edges identically, yet **CAN CHANGE Dijkstra Shortest Paths** because paths with fewer hops gain less penalty!",
    ],
    questions: [
      {
        id: "alg-s21-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Master Theorem With Log Factor",
        syllabusTopic: "Master Theorem Case 2",
        question: "What is the tight asymptotic solution of `T(n) = 4 * T(n / 2) + n^2 * log2(n)` (`T(1) = 1`)?",
        options: [
          "`Theta(n^2)`",
          "`Theta(n^2 * log n)`",
          "`Theta(n^2 * (log n)^2)`",
          "`Theta(n^3)`"
        ],
        answer: 2,
        explanation: "`n^(log_2 4) = n^2`. Since `f(n) = n^2 * log^1 n`, Case 2 (extended) yields `Theta(n^2 * (log n)^(1 + 1)) = Theta(n^2 (log n)^2)`."
      },
      {
        id: "alg-s21-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Inversion Count in Permutation",
        syllabusTopic: "Divide-and-Conquer Inversions",
        question: "How many **inversions** `(pairs (i, j) with i < j and A[i] > A[j])` exist in array `A = [8, 4, 2, 9, 1, 5]`?",
        answer: 9,
        explanation: "Count elements to the right smaller than each `A[i]`: `8 -> {4,2,1,5}` (`4`), `4 -> {2,1}` (`2`), `2 -> {1}` (`1`), `9 -> {1,5}` (`2`), `1 -> {}` (`0`). Total = `4 + 2 + 1 + 2 + 0 = 9`."
      },
      {
        id: "alg-s21-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Huffman Optimal Code Weighted Path Length",
        syllabusTopic: "Greedy Huffman Trees",
        question: "Symbols have frequencies `[5, 9, 12, 13, 16, 45]` (`sum = 100`). Construct an optimal binary Huffman tree. What is the **minimum total weighted code length** `sum (freq_i * bit_len_i)`?",
        answer: 224,
        explanation: "Merges: `(5, 9) -> 14`; `{12, 13, 14, 16, 45}` -> `(12, 13) -> 25`; `(14, 16) -> 30`; `(25, 30) -> 55`; `(45, 55) -> 100`. Sum of internal merge weights = `14 + 25 + 30 + 55 + 100 = 224`."
      },
      {
        id: "alg-s21-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Adding Constant +C to All Edge Weights",
        syllabusTopic: "MST vs Shortest Path Sensitivity",
        question: "Suppose you add a constant `+10` to EVERY edge weight in a connected undirected positive-weight graph `G`. Which statement is **ALWAYS TRUE**?",
        options: [
          "Every shortest path between any `s` and `t` stays identical",
          "Every **Minimum Spanning Tree (MST)** of `G` remains an MST (`and every cycle's heaviest edge stays heaviest`), while shortest paths between `s` and `t` **may change**",
          "Both MST and shortest paths change arbitrarily",
          "Dijkstra stops working cleanly"
        ],
        answer: 1,
        explanation: "Every spanning tree has exact `|V| - 1` edges, so adding `+10` adds fixed `10(|V| - 1)` uniformly (`MST unchanged`). However a 1-edge path increases by `+10` while a 4-edge path increases by `+40`, potentially switching the shortest path!"
      },
      {
        id: "alg-s21-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack Optimal Value",
        syllabusTopic: "Dynamic Programming I",
        question: "Given `4` items with `(weight, value)` = `(2, 12), (1, 10), (3, 20), (2, 15)` and knapsack capacity `W = 5`. What is the **maximum value** achievable in **0/1 Knapsack**?",
        answer: 37,
        explanation: "Try optimal combinations totaling `weight <= 5`: `{w=1(10), w=2(12), w=2(15)}`: total weight `1+2+2 = 5`, total value `10 + 12 + 15 = 37` (beating `{w=3(20), w=2(15)} = 35`)."
      },
      {
        id: "alg-s21-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Sorting Stability & Worst Bounds MSQ",
        syllabusTopic: "Comparison & Non-Comparison Sorting",
        question: "Which sorting claims are **TRUE**? (Choose ALL that apply)",
        options: [
          "Standard Merge Sort is **stable** and takes `Theta(n log n)` in worst, average, and best cases.",
          "Lomuto-partition QuickSort degrades to `Theta(n^2)` on already sorted inputs when picking the last element as pivot.",
          "Counting Sort is **stable** (`when scanning input backward during placement`) and takes `Theta(n + k)` time.",
          "HeapSort is naturally **stable** without extra tags."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are accurate sorting properties. (D) is false: long-distance heap sift swaps break relative ordering of equal keys, making HeapSort unstable."
      },
      {
        id: "alg-s21-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Matrix Chain Multiplication Cost",
        syllabusTopic: "Dynamic Programming Interval MCM",
        question: "Four matrices have dimensions `A_1(10x20), A_2(20x5), A_3(5x10), A_4(10x30)`. What is the **MINIMUM scalar multiplications** required to multiply `A_1 A_2 A_3 A_4`?",
        answer: 4000,
        explanation: "Comparing all 5 Catalan parenthesizations: `((A_1 A_2)(A_3 A_4))` multiplies `10*20*5 = 1000`, `5*10*30 = 1500`, then `10*5*30 = 1500` -> minimum `4000` (beating `((A_1 A_2) A_3) A_4 = 4500`)."
      },
      {
        id: "alg-s21-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Floyd-Warshall Negative Edge Update",
        syllabusTopic: "APSP Shortest Path Trace",
        question: "A 4-vertex directed graph (`1..4`) has initial edges `1->2: 4`, `2->3: -2`, `3->4: 3`, `1->4: 8` (`all others INF`, diagonal `0`). After Floyd-Warshall finishes all `k = 1..4`, what is the shortest distance **`D[1][4]`**?",
        answer: 5,
        explanation: "Path `1 -> 2 -> 3 -> 4` has cost `4 + (-2) + 3 = 5 < 8`, updating `D[1][4] = 5`."
      },
      {
        id: "alg-s21-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford vs Dijkstra Negative Edge Failure",
        syllabusTopic: "Shortest Path Preconditions",
        question: "Why can standard **Dijkstra's algorithm** return a WRONG shortest-path distance when a graph contains negative-weight edges (`even with zero negative cycles`)?",
        options: [
          "Dijkstra loops infinitely on negative edges",
          "Dijkstra **permanently locks (`finalizes`)** the vertex with current minimum `dist[u]`, assuming future paths through unvisited vertices cannot decrease `dist[u]` — false if negative edges reduce a longer-path distance later!",
          "Dijkstra takes exponential time on negative weights",
          "Min-Heaps forbid negative numbers"
        ],
        answer: 1,
        explanation: "Greedy monotonic finalization fails when a negative-weight arc lowers an already-popped vertex's distance afterward (`whereas Bellman-Ford re-relaxes every edge V - 1 passes`)."
      },
      {
        id: "alg-s21-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Minimum Coins DP",
        syllabusTopic: "Unbounded Coin Change",
        question: "With unlimited coins of denominations `{1, 4, 6}`, what is the **MINIMUM number of coins** needed to sum to **`8`** (`notice greedy picks 6+1+1 = 3 coins, yet DP beats greedy!`)?",
        answer: 2,
        explanation: "DP chooses `4 + 4 = 8` using only `2` coins (exposing why greedy fails on non-canonical denominations `{1, 4, 6}`!)."
      },
      {
        id: "alg-s21-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Prefix Function (LPS) Trace",
        syllabusTopic: "String Matching KMP",
        question: "Compute the KMP failure table `lps[0..6]` (`longest proper prefix = suffix`) for pattern `P = \"AABAACA\"` (`indices 0..6`). What is **`sum_{i=0}^{6} lps[i]`**?",
        answer: 5,
        explanation: "Failure table `lps[0..6]` for `\"AABAACA\"`: `[0, 1, 0, 1, 2, 0, 1]`. Sum = `0 + 1 + 0 + 1 + 2 + 0 + 1 = 5`."
      },
      {
        id: "alg-s21-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Asymptotic Growth Comparison Pair",
        syllabusTopic: "Asymptotic Notations",
        question: "Which asymptotic relationship between `f(n) = n^(1.5)` and `g(n) = n * (log2 n)^4` holds as `n -> infinity`?",
        options: [
          "`f(n) = O(g(n))`",
          "`f(n) = omega(g(n))` (`i.e. g(n) = o(f(n))`, polynomial `n^0.5` beats every polylog `(log n)^4`!)",
          "`f(n) = Theta(g(n))`",
          "Functions are asymptotically incomparable"
        ],
        answer: 1,
        explanation: "Ratio `f(n)/g(n) = sqrt(n) / (log2 n)^4 -> infinity`, so `f(n)` strictly dominates `g(n)` (`g(n) = o(f(n))`)."
      },
      {
        id: "alg-s21-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Kruskal MST Total Weight & Edge Ties",
        syllabusTopic: "Minimum Spanning Trees",
        question: "A 5-vertex undirected graph `{A,B,C,D,E}` has edges: `A-B:1, B-C:2, C-D:3, D-E:4, E-A:5, A-C:3, B-D:2`. What is the **weight of its Minimum Spanning Tree**?",
        answer: 9,
        explanation: "Kruskal picks sorted edges: `A-B(1)`, `B-C(2)`, `B-D(2)`, `D-E(4)` (`skipping A-C(3) and C-D(3) which form cycles in {A,B,C,D}`). Weight `1 + 2 + 2 + 4 = 9`."
      },
      {
        id: "alg-s21-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Complexity Classes P, NP, NP-Complete",
        syllabusTopic: "NP-Completeness Reductions",
        question: "Suppose problem `X` is known to be **NP-Complete**, and you design a polynomial-time reduction `X <=_p Y` (`to a problem Y`). What does this ALONE prove about `Y`?",
        options: [
          "`Y` is in `NP`",
          "`Y` is **NP-Hard** (`and if you also show Y in NP, then Y is NP-Complete!`)",
          "`Y` cannot be solved in exponential time",
          "`Y` is solvable in polynomial time"
        ],
        answer: 1,
        explanation: "Reducing a known NP-Complete problem `X` TO `Y` proves every NP problem reduces to `Y` (`Y is NP-Hard`). Proving `Y is NP-Complete` additionally requires `Y in NP`."
      },
      {
        id: "alg-s21-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Binary Search Worst Comparisons",
        syllabusTopic: "Searching Lower Bounds",
        question: "Using standard 2-way comparison (`mid` check vs key, or `ceil(log2(N+1))` maximum probes), at most how many array probes can standard Binary Search make on a sorted array of `1000` elements (`worst case`)?",
        answer: 10,
        explanation: "Since `2^9 = 512 < 1000 <= 1024 = 2^10`, worst-case binary search checks at most `floor(log2 1000) + 1 = 10` elements."
      },
      {
        id: "alg-s21-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Activity Selection Greedy Count",
        syllabusTopic: "Greedy Scheduling",
        question: "Six intervals `(start, finish)` are `[(1, 4), (3, 5), (5, 7), (6, 10), (8, 11), (2, 14)]`. What is the **MAXIMUM number of mutually compatible (non-overlapping) intervals** (`next.start >= prev.finish`)?",
        answer: 3,
        explanation: "Greedy earliest-finish picks `(1, 4)` (`finish 4`), skips `(3, 5)` and `(2, 14)`, picks `(5, 7)` (`finish 7`), skips `(6, 10)`, picks `(8, 11)` (`start 8 >= 7`). Exact `3` compatible intervals."
      },
      {
        id: "alg-s21-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Counting Sort Exact Linear Condition",
        syllabusTopic: "Linear-Time Sorting",
        question: "When does **Radix Sort** (with stable Counting Sort per digit in base `b = n`) sort `n` integers in strictly **`Theta(n)`** time?",
        options: [
          "For all arbitrary 64-bit numbers (`even up to 2^(n)`)",
          "Whenever all keys lie in `[0 .. n^c - 1]` for some constant `c` (`O(1)` base-`n` digits!)",
          "Only when input is already sorted",
          "Never — comparison lower bound forces `Omega(n log n)` for all integers"
        ],
        answer: 1,
        explanation: "With base `b = n`, integers bounded by `n^c` require `d = log_n(n^c) = c = O(1)` passes of `Theta(n + n) = Theta(n)` Counting Sort, achieving linear `Theta(c * n) = Theta(n)` time."
      },
      {
        id: "alg-s21-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Potential Increment Binary Counter",
        syllabusTopic: "Amortized Analysis",
        question: "A `k`-bit binary counter starts at `0` (`0000...0`) and runs `Increment()` `16` consecutive times (`reaching 16`). How many **total bit flips (`0->1` plus `1->0`)** occur across all `16` increments (`exact integer`)?",
        answer: 31,
        explanation: "Exact flip counts: bit `0` flips `16` times; bit `1` flips `8`; bit `2` flips `4`; bit `3` flips `2`; bit `4` flips `1` (`0->1` at 16). Total = `16 + 8 + 4 + 2 + 1 = 31` flips (`< 2 * 16`, amortized `< 2`)."
      },
      {
        id: "alg-s21-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · LCS Length Exact DP Check",
        syllabusTopic: "Dynamic Programming Strings",
        question: "What is the length of the **Longest Common Subsequence (LCS)** between `X = \"AGGTAB\"` and `Y = \"GXTXAYB\"`?",
        answer: 4,
        explanation: "Common subsequence `\"GTAB\"` has length `4`, and no common subsequence of length `5` exists."
      },
      {
        id: "alg-s21-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy vs DP vs D&C Comparisons MSQ",
        syllabusTopic: "Algorithm Paradigms Synthesis",
        question: "Which algorithmic statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Strassen's matrix multiplication improves `n x n` matrix product from `Theta(n^3)` to `Theta(n^(log2 7)) ≈ O(n^2.81)` using `7` recursive sub-products instead of `8`.",
          "Bellman-Ford detects ANY negative-weight cycle reachable from source `s` on the `V`-th edge relaxation pass.",
          "Deterministic `Median-of-Medians` (`BFPRT`) finds the `k`-th smallest element in `Theta(n)` **worst-case** time.",
          "Fractional Knapsack requires Dynamic Programming (`cannot be solved greedily`)."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental GATE theorems. (D) is false: Fractional Knapsack IS solved optimally by greedy value-to-weight density sorting (`only 0/1 Knapsack needs DP`)."
      }
    ]
  },

  // =========================================================================
  // SET 22: Mixed All-Topics Algorithms Practice II
  // =========================================================================
  {
    setIndex: 21,
    title: "Set 22: Mixed All-Topics Algorithms II (Recurrences, QuickSelect, DP, Graphs, Strings)",
    subtitle: "Full-syllabus GATE Algorithms mix featuring recursion trees, QuickSort randomized bounds, job sequencing, Edit Distance DP, Kosaraju SCCs & N-Queens backtracking.",
    checklist: [
      "Substitution & recursion-tree recurrences + unequal split bounds",
      "QuickSelect expected/worst times, comparison lower bounds & greedy scheduling",
      "Edit distance, longest increasing subsequence, DFS/SCCs & string matching",
    ],
    traps: [
      "`T(n) = T(n/3) + T(2n/3) + cn` solves to **`Theta(n log n)`**, NOT `O(n)` (`every full tree level costs cn across log_{3/2} n levels`!).",
      "Topological sort exists **IF AND ONLY IF** a directed graph has ZERO directed cycles (`is a DAG`), and is unique iff a Hamiltonian directed path spans all vertices!",
    ],
    questions: [
      {
        id: "alg-s22-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Unequal Split Recurrence Tree",
        syllabusTopic: "Recursion Tree Method",
        question: "What is the tight asymptotic bound for `T(n) = T(n / 4) + T(3n / 4) + n` (`base T(1) = 1`)?",
        options: [
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n^2)`",
          "`Theta(n^(1.5))`"
        ],
        answer: 1,
        explanation: "Total cost at every complete depth level sums to `n/4 + 3n/4 = n`, while the longest branch (`(3/4)^k n = 1`) has depth `log_{4/3} n = Theta(log n)`, yielding `Theta(n log n)`."
      },
      {
        id: "alg-s22-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Job Sequencing With Deadlines",
        syllabusTopic: "Greedy Deadlines Scheduling",
        question: "Five unit-time jobs have `(deadline, profit)` pairs: `J1(2, 60), J2(1, 100), J3(3, 20), J4(2, 40), J5(1, 20)`. Each job takes `1` unit slot `[t-1, t] <= deadline`. What is the **maximum total profit** achievable?",
        answer: 180,
        explanation: "Sort by profit descending: `J2(100, d=1)` takes `[0,1]`; `J1(60, d=2)` takes `[1,2]`; `J4(40, d=2)` skipped (`slots 1,2 full`); `J3(20, d=3)` takes `[2,3]`. Total = `100 + 60 + 20 = 180`."
      },
      {
        id: "alg-s22-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Edit Distance (Levenshtein) DP",
        syllabusTopic: "String Dynamic Programming",
        question: "Using unit cost `1` per Insert, Delete, or Replace operation, what is the **minimum Edit Distance** transforming `\"SUNDAY\"` into `\"SATURDAY\"`?",
        answer: 3,
        explanation: "Align `SUNDAY` -> `SATURDAY`: insert `'A'`, insert `'T'`, replace `'N' -> 'R'` (`S_U_NDAY` -> `SATUR_DAY`): exact `3` edit operations (`1` replace + `2` inserts)."
      },
      {
        id: "alg-s22-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Randomized QuickSort Expected Comparisons",
        syllabusTopic: "QuickSort & Lower Bounds",
        question: "What is the expected number of comparisons performed by **Randomized QuickSort** on an array of `n` distinct keys (`for ANY permutation`)?",
        options: [
          "`Theta(n)`",
          "`2 * n * ln(n) ≈ 1.39 * n * log2(n) = Theta(n log n)` (strictly independent of input ordering!)",
          "`Theta(n^2)` on sorted arrays",
          "`n * log2(n)` exact worst-case bound"
        ],
        answer: 1,
        explanation: "Choosing a random pivot uniformly guarantees `2n H_n ≈ 1.39 n log2 n` expected comparisons for ALL inputs (`no adversarial input forces O(n^2) deterministically`, though worst-case random coin flips still remains `O(n^2)`)."
      },
      {
        id: "alg-s22-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Prim's MST Cut Selection Step",
        syllabusTopic: "Prim vs Kruskal MST",
        question: "An undirected weighted graph has vertices `{1, 2, 3, 4}` and edges `(1,2): 3, (1,3): 1, (2,3): 2, (2,4): 4, (3,4): 5`. Starting **Prim's MST at vertex `1`**, what edge weight is picked **3rd (last)** (`sum of 1st + 3rd edge weights picked`)?",
        answer: 5,
        explanation: "From `{1}`: min outgoing edge is `(1, 3)` (`weight 1`, 1st picked -> `{1,3}`). Next from `{1,3}`: edges `(1,2):3, (3,2):2, (3,4):5` -> picks `(3, 2)` (`weight 2`, 2nd picked -> `{1,2,3}`). Next min edge to `{4}` is `(2, 4)` (`weight 4`, 3rd picked!). Sum `1st + 3rd = 1 + 4 = 5`."
      },
      {
        id: "alg-s22-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · MST Cut & Cycle Uniqueness Theorems MSQ",
        syllabusTopic: "MST Proof Properties",
        question: "For any weighted undirected connected graph `G(V, E)`, which theorems are **ALWAYS TRUE**? (Choose ALL that apply)",
        options: [
          "If all edge weights in `G` are **strictly distinct**, then the MST of `G` is **UNIQUE**.",
          "**Cut Property**: Across any partition `(S, V - S)`, a strictly lightest crossing edge MUST belong to every MST.",
          "**Cycle Property**: Inside any cycle `C`, the strictly heaviest edge CANNOT belong to any MST.",
          "Replacing every edge weight `w` by `w^2` (`for positive weights`) changes which tree is the MST."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental MST theorems. (D) is false: `f(w) = w^2` is strictly monotone increasing on `w > 0`, preserving ALL edge orderings so Kruskal/Prim pick the EXACT same MST!"
      },
      {
        id: "alg-s22-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Subset Sum Exact DP Count",
        syllabusTopic: "Dynamic Programming Subset Sum",
        question: "How many **distinct subsets** of `{2, 3, 5, 6, 8, 10}` sum to **`10`**?",
        answer: 3,
        explanation: "Enumerate valid subsets summing to `10`: `{10}`, `{2, 8}`, and `{2, 3, 5}` -> exact `3` subsets."
      },
      {
        id: "alg-s22-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Increasing Subsequence (LIS) Length",
        syllabusTopic: "Dynamic Programming LIS",
        question: "Compute the length of the **Longest Strictly Increasing Subsequence (LIS)** of `[10, 22, 9, 33, 21, 50, 41, 60, 80]`.",
        answer: 6,
        explanation: "LIS: `[10, 22, 33, 50, 60, 80]` (`or 41 -> 60 -> 80`) has exact length `6`."
      },
      {
        id: "alg-s22-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford Worst Iterations Before Stop",
        syllabusTopic: "SSSP Bellman-Ford Mechanics",
        question: "On a graph with `V = 50` vertices and `E = 200` edges, Bellman-Ford performs at most how many outer relaxation passes over all edges (`standard unoptimized bound`)?",
        options: [
          "`50`",
          "`49` (`V - 1` passes, plus 1 optional `V`-th pass only to detect negative cycles)",
          "`200`",
          "`199`"
        ],
        answer: 1,
        explanation: "Every simple shortest path contains at most `V - 1 = 49` edges, guaranteeing convergence in `V - 1` passes (followed by a check on pass `V` for negative cycles)."
      },
      {
        id: "alg-s22-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Topological Ordering Count in Small DAG",
        syllabusTopic: "DAG Counting & Topological Sort",
        question: "A DAG has `4` vertices `{A, B, C, D}` with directed edges `A -> B`, `A -> C`, `B -> D`, `C -> D` (`diamond DAG`). How many **distinct valid topological orderings** exist?",
        answer: 2,
        explanation: "`A` must be first and `D` must be last. `B` and `C` have no edge between them, yielding `2` valid orders: `A, B, C, D` and `A, C, B, D`."
      },
      {
        id: "alg-s22-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · N-Queens Branching / Backtracking Count",
        syllabusTopic: "Backtracking Classic Sizes",
        question: "What is the sum of distinct valid solutions for **3-Queens** (`on 3x3 board`) plus **4-Queens** (`on 4x4 board`)?",
        answer: 2,
        explanation: "3-Queens has `0` solutions (`neither 2x2 nor 3x3 can place N non-attacking queens!`). 4-Queens has `2` symmetric solutions. Total `0 + 2 = 2`."
      },
      {
        id: "alg-s22-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Comparison Lower Bound Tournament",
        syllabusTopic: "Decision Tree Lower Bounds",
        question: "To find **BOTH** the minimum AND the maximum of `N = 100` unordered elements simultaneously (`pair tournament method`), how many element comparisons suffice in the worst case?",
        options: [
          "`198` (`2*N - 2`)",
          "`148` (`ceil(3*N/2) - 2 = 150 - 2 = 148` comparisons!)",
          "`100`",
          "`99`"
        ],
        answer: 1,
        explanation: "Comparing elements in pairs (`50` pairs = `50` comps) puts `50` winners against each other for Max (`49` comps) and `50` losers for Min (`49` comps): `50 + 49 + 49 = 148` (`strictly 3n/2 - 2` optimal lower bound!)."
      },
      {
        id: "alg-s22-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Rabin-Karp Modular Hash Value",
        syllabusTopic: "String Matching Rolling Hash",
        question: "Base-`10` numeric Rabin-Karp hashes 3-digit windows modulo `q = 13`. Compute the hash residue (`0..12`) for pattern `P = \"314\"`, and then slide 1 digit right inside `\"3145\"` to hash `\"145\"`: compute **`hash(314) * 10 + hash(145)`**.",
        answer: 22,
        explanation: "`314 mod 13`: `13 * 24 = 312`, so `hash(314) = 2`. Next `145 mod 13`: `13 * 11 = 143`, so `hash(145) = 2`. Output `2 * 10 + 2 = 22`."
      },
      {
        id: "alg-s22-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · P-NP Poly-Time Reducibility Direction",
        syllabusTopic: "Reductions & Solvability",
        question: "Suppose decision problem `A` polynomial-time reduces to `B` (`A <=_p B`), and later someone proves that **`B` is in `P`**. Which deduction is valid?",
        options: [
          "`A` is NP-Complete",
          "`A` MUST also belong to **`P`** (`polynomial solver for B composed with poly reduction solves A in polynomial time!`)",
          "`P != NP` is proved",
          "`B` must be undecidable"
        ],
        answer: 1,
        explanation: "Contrapositive / composition of polynomial functions: `A <=_p B` and `B in P => A in P` (equivalently `A not in P => B not in P`)."
      },
      {
        id: "alg-s22-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Rod Cutting Maximum Revenue DP",
        syllabusTopic: "Dynamic Programming Rod Cutting",
        question: "Rod lengths `1, 2, 3, 4, 5` sell at prices `p = [2, 5, 7, 8, 10]`. What is the **MAXIMUM revenue** obtainable from cutting and selling a rod of total length **`5`**?",
        answer: 12,
        explanation: "Cutting length `5` into `2 + 3` yields `5 + 7 = 12` (`or 2 + 2 + 1 = 5 + 5 + 2 = 12`), strictly beating selling uncut (`10`)."
      },
      {
        id: "alg-s22-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Strongly Connected Components Kosaraju Count",
        syllabusTopic: "DFS & Graph SCCs",
        question: "A 6-vertex directed graph `{1..6}` has directed edges: `1->2, 2->3, 3->1, 3->4, 4->5, 5->4, 5->6`. How many **Strongly Connected Components (SCCs)** does this graph have?",
        answer: 3,
        explanation: "`{1, 2, 3}` forms one directed cycle SCC; `{4, 5}` forms a 2-cycle SCC; `{6}` has zero outgoing arcs (`singleton SCC`). Total = `3` SCCs."
      },
      {
        id: "alg-s22-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence Relation Polynomial vs Log",
        syllabusTopic: "Recurrence Analysis",
        question: "Solve `T(n) = 2 * T(sqrt(n)) + log2(n)` (`let n = 2^m`, `T(2) = 1`). What is its tight bound?",
        options: [
          "`Theta(log n)`",
          "`Theta(log n * log log n)`",
          "`Theta((log n)^2)`",
          "`Theta(n)`"
        ],
        answer: 1,
        explanation: "Substitute `n = 2^m`: `S(m) = 2 * S(m / 2) + m` (Master Theorem Case 2 -> `Theta(m log m)`). Substituting back `m = log2 n` gives `Theta(log n * log log n)`."
      },
      {
        id: "alg-s22-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Optimal Merge Pattern Cost",
        syllabusTopic: "Greedy File Merging",
        question: "Five sorted lists have sizes `[10, 20, 30, 5, 15]`. Merging two lists of sizes `a, b` costs `a + b`. What is the **minimum total merge cost** to combine all `5` lists into `1`?",
        answer: 175,
        explanation: "Always merge the two smallest (`identical to Huffman tree internal node sum!`): `(5, 10) -> 15`; remaining `[15, 15, 20, 30]` -> `(15, 15) -> 30`; `[20, 30, 30]` -> `(20, 30) -> 50`; `(30, 50) -> 80`. Total cost = `15 + 30 + 50 + 80 = 175`."
      },
      {
        id: "alg-s22-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Counting Sort Exact Output Position",
        syllabusTopic: "Linear Time Sorting Trace",
        question: "Array `A = [3, 1, 2, 3, 0, 2, 1]` (`length 7`, values `0..3`) is stably sorted into `B[0..6]` using Counting Sort. At what 0-based index range `[start..end]` in `B` do the two `'2'`s sit (`compute start + end`)?",
        answer: 7,
        explanation: "Counts: `0:1, 1:2, 2:2, 3:2`. Prefix sums place `0` at `0`, `1`s at `1..2`, `2`s at `3..4`, `3`s at `5..6`. Indices `[3, 4]` sum `3 + 4 = 7`."
      },
      {
        id: "alg-s22-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Shortest Paths & DP Synthesis MSQ",
        syllabusTopic: "Graph & DP Review MSQ",
        question: "Which algorithmic statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Computing **Single-Source Shortest Paths** on a weighted DAG (even with negative weights!) takes `Theta(V + E)` via one topological ordering pass.",
          "Johnson's algorithm combines 1 Bellman-Ford pass (`reweighting to >= 0`) with `V` Dijkstra runs to compute APSP in `O(V^2 log V + V*E)`.",
          "Any problem in `P` also belongs to `NP` (`P SUBSET NP`).",
          "Dynamic Programming ALWAYS runs faster asymptotically than Greedy for Activity Selection."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental GATE facts. (D) is false: Activity Selection runs in `O(n log n)` greedy (or `O(n)` if pre-sorted), whereas DP takes `O(n^2)`."
      }
    ]
  },

  // =========================================================================
  // SET 23: Mixed All-Topics Algorithms Practice III
  // =========================================================================
  {
    setIndex: 22,
    title: "Set 23: Mixed All-Topics Algorithms III (Recurrences, Divide & Conquer, DP, MST, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem traps, deterministic QuickSelect, Prim vs Kruskal uniqueness, Fractional Knapsack, Floyd-Warshall & Boyer-Moore.",
    checklist: [
      "Asymptotics with exponentials/factorials & Akra-Bazzi/Master pitfalls",
      "Sorting lower bounds, QuickSort Lomuto vs Hoare & Greedy MST cuts",
      "DP table filling (Subset sum / OBST / MCM) & NP-Completeness proofs",
    ],
    traps: [
      "Master Theorem **DOES NOT APPLY** to `T(n) = 2 T(n/2) + n / log n` (`f(n)` is smaller by ONLY a logarithmic factor `1/log n`, NOT polynomially `n^(1-eps)`!) — Recursion Tree gives `Theta(n log log n)`!",
      "A weighted graph has a **UNIQUE MST** whenever all edge weights are distinct (`sufficient condition`, NOT strictly necessary if extra heavy edges never enter MST anyway!).",
    ],
    questions: [
      {
        id: "alg-s23-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Non-Master Recurrence n / log n",
        syllabusTopic: "Recursion Tree Limits",
        question: "What is the tight asymptotic solution of `T(n) = 2 * T(n / 2) + n / log2(n)` (`note Master Theorem fails because n/log n is not polynomially smaller than n`)?",
        options: [
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n * log(log n))`",
          "`Theta(n / log n)`"
        ],
        answer: 2,
        explanation: "At depth `k`, work is `n / (log n - k)`. Summing from `k = 0` to `log2 n - 1` yields the Harmonic series `n * H_{log n} = Theta(n log log n)`."
      },
      {
        id: "alg-s23-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Fractional Knapsack Maximum Profit",
        syllabusTopic: "Greedy Knapsack",
        question: "Three items have `(weight, profit)` = `(10, 60), (20, 100), (30, 120)` (`density ratios 6, 5, 4`) and capacity `W = 50`. Compute the **maximum profit** in **Fractional Knapsack** (`fractions allowed`).",
        answer: 240,
        explanation: "Greedy takes full `w=10 (60)` and full `w=20 (100)`, leaving capacity `20` from third item `(20 / 30) * 120 = 80`. Total profit `60 + 100 + 80 = 240`."
      },
      {
        id: "alg-s23-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Shortest Path DAG Longest Path DP",
        syllabusTopic: "DAG Dynamic Programming",
        question: "A 5-vertex weighted DAG `{1..5}` has directed edges `1->2(4), 1->3(2), 2->4(5), 3->2(1), 3->4(8), 4->5(3)`. Compute the **LONGEST directed path weight** from vertex `1` to vertex `5`.",
        answer: 13,
        explanation: "Topological order `1, 3, 2, 4, 5`: `dp[1]=0`; `dp[3]=2`; `dp[2] = max(0+4, 2+1) = 4`; `dp[4] = max(dp[2]+5=9, dp[3]+8=10) = 10`; `dp[5] = dp[4] + 3 = 13` (path `1 -> 3 -> 4 -> 5`)."
      },
      {
        id: "alg-s23-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Deterministic Median-of-Medians Group Size 5",
        syllabusTopic: "O(N) Selection Algorithm",
        question: "Why does the deterministic **Median-of-Medians** selection algorithm divide elements into groups of size **`5`** (instead of groups of `3`) to guarantee `O(n)` worst-case time?",
        options: [
          "Groups of 3 fail comparison symmetry",
          "With group size `3`, recursive subproblems satisfy `T(n/3) + T(2n/3) + O(n) = Theta(n log n)` (`fractions sum >= 1`), whereas group size `5` yields `T(n/5) + T(7n/10) + O(n) = Theta(n)` (`1/5 + 7/10 = 9/10 < 1`!)",
          "Sorting 3 elements takes `O(n^2)`",
          "`5` is prime"
        ],
        answer: 1,
        explanation: "Because `1/5 + 7/10 = 9/10 < 1`, the geometric series across recursive levels converges strictly to `Theta(n)` (`whereas group 3 gives 1/3 + 2/3 = 1 -> Theta(n log n)`)."
      },
      {
        id: "alg-s23-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Execution Relax Order Sum",
        syllabusTopic: "Dijkstra Algorithm Step Trace",
        question: "Directed weighted graph (`vertices 1..5`) has edges `1->2: 10`, `1->3: 3`, `3->2: 4`, `3->4: 8`, `2->4: 2`, `4->5: 6`, `3->5: 15`. Run Dijkstra from source `1`. Compute **`dist[2] + dist[4] + dist[5]`**.",
        answer: 31,
        explanation: "`dist[1]=0`. From `1`: `d[2]=10, d[3]=3`. Extract `3` (`dist 3`): relaxes `2 -> min(10, 3+4) = 7`, `4 -> 11`, `5 -> 18`. Extract `2` (`dist 7`): relaxes `4 -> min(11, 7+2) = 9`. Extract `4` (`dist 9`): relaxes `5 -> min(18, 9+6) = 15`. Final: `d[2]=7, d[4]=9, d[5]=15`. Sum `7 + 9 + 15 = 31`."
      },
      {
        id: "alg-s23-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Asymptotics Growth & Stirling MSQ",
        syllabusTopic: "Asymptotic Identities",
        question: "Which asymptotic equivalences hold strictly (`for base-2 log`)? (Choose ALL that apply)",
        options: [
          "`log(n!) = Theta(n log n)` (Stirling's bound)",
          "`2^(2 * log2 n) = Theta(n^2)`",
          "`n^(1 / log2 n) = Theta(1)` (`simplifies to constant 2`)",
          "`(n + 1)! = O(n!)`"
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard identities (`2^(2 log2 n) = (2^(log2 n))^2 = n^2`, `n^(1/log2 n) = 2`). (D) is false: `(n + 1)! / n! = n + 1 -> infinity`."
      },
      {
        id: "alg-s23-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Railway Platforms Greedy",
        syllabusTopic: "Interval Sweep / Platforms",
        question: "Trains have `(arrival, departure)` times in 24h minutes: `(540, 580), (560, 720), (570, 680), (660, 700), (900, 1140), (1080, 1200)`. What is the **MINIMUM number of platforms** needed so no train waits?",
        answer: 3,
        explanation: "At time `570..580`, `(540,580), (560,720), (570,680)` overlap simultaneously (`3` trains). Check `[660, 680]`: `(560,720), (570,680), (660,700)` (`3` trains). Max overlap = `3`."
      },
      {
        id: "alg-s23-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Partitioning Lomuto Swaps Trace",
        syllabusTopic: "QuickSort Lomuto Partition",
        question: "Run standard Lomuto partition (`pivot = last element A[5] = 4`) on `A = [7, 2, 1, 6, 3, 4]` (`scanning j = 0..4, swapping whenever A[j] <= 4 and incrementing index i`). At what 0-based index does pivot `4` land after final swap `swap(A[i+1], A[5])`?",
        answer: 3,
        explanation: "Elements `<= 4` among `A[0..4]` (`{7, 2, 1, 6, 3}`) are `{2, 1, 3}` (`3` elements!), placed at `A[0..2]`. Final pivot swap moves `4` into index `3`."
      },
      {
        id: "alg-s23-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Transitive Closure Complexity Comparison",
        syllabusTopic: "APSP & Warshall Complexity",
        question: "Computing the Boolean **Transitive Closure** of a directed unweighted graph `G(V, E)` takes `O(V^3)` via Warshall's DP algorithm, OR faster on sparse graphs (`E = O(V)`) via:",
        options: [
          "Bellman-Ford in `O(V^2 E)`",
          "`V` runs of **BFS/DFS** from every vertex in **`O(V * (V + E))`** (`O(V^2)` on sparse graphs!)",
          "Floyd-Warshall in `O(V^4)`",
          "Prim's algorithm in `O(E log V)`"
        ],
        answer: 1,
        explanation: "Running DFS/BFS from all `V` vertices marks reachable targets in `O(V(V + E))` time, strictly beating `O(V^3)` whenever `E = o(V^2)`."
      },
      {
        id: "alg-s23-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Optimal Binary Search Tree Cost DP",
        syllabusTopic: "DP OBST Cost Formula",
        question: "Three sorted keys `k1 < k2 < k3` have search frequencies `p = [4, 2, 6]` (`no dummy missed-key weights`). Cost of a key at `depth d` (`root depth = 1`, number of comparisons!) is `d * p_i`. What is the **minimum total search cost** of an Optimal BST?",
        answer: 20,
        explanation: "Try `k2` as root: cost `1*2 + 2*(4 + 6) = 22`. Try `k3` as root with left subtree `{k1, k2}` rooted at `k1` (`1*6 + 2*4 + 3*2 = 20`). Try `k1` as root: `1*4 + 2*6 + 3*2 = 22`. Minimum OBST cost = `20`."
      },
      {
        id: "alg-s23-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Articulation Points & Bridges Count",
        syllabusTopic: "DFS Connectivity Cuts",
        question: "An undirected graph has `7` vertices: a `4`-cycle `1-2-3-4-1` (`with chord 1-3`), attached via single bridge `(3, 5)` to triangle `5-6-7-5`. How many **bridges (cut-edges)** and how many **articulation points (cut-vertices)** exist (`compute bridges + cut_vertices`)?",
        answer: 3,
        explanation: "Edges inside `{1,2,3,4}` (`two triangles sharing 1-3`) and `{5,6,7}` (`triangle`) all lie on cycles -> zero bridges inside them! Only edge `(3, 5)` is a bridge (`1` bridge). Its two degree `>= 2` endpoints `{3, 5}` are the exact `2` articulation points! Sum `1 + 2 = 3`."
      },
      {
        id: "alg-s23-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Comparison Sorting Decision Tree Depth",
        syllabusTopic: "Lower Bound on Comparison Sorting",
        question: "In any comparison-based sorting algorithm on `n` distinct elements, the height of its binary decision tree MUST be at least:",
        options: [
          "`n`",
          "`ceil(log2(n))`",
          "`ceil(log2(n!))` (`= Omega(n log n)`)",
          "`n^2`"
        ],
        answer: 2,
        explanation: "A binary decision tree must have at least `n!` leaves (one per possible input permutation), forcing height `>= ceil(log2(n!)) = Omega(n log n)`."
      },
      {
        id: "alg-s23-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Unbounded Knapsack Maximum Value",
        syllabusTopic: "Dynamic Programming II",
        question: "Item types `(weight, value)` are `(2, 5), (3, 8), (5, 13)` with **unlimited supply** and knapsack capacity `W = 9`. What is the **maximum total value** achievable?",
        answer: 24,
        explanation: "Check `w=3 (value 8)` density `2.667`: three copies of weight `3` give total weight `9` and value `3 * 8 = 24` (`beating 5+2+2 = 13+5+5 = 23`)."
      },
      {
        id: "alg-s23-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · NP-Complete Canonical Reductions",
        syllabusTopic: "Graph & SAT Reductions",
        question: "In Karp's reduction chain, `Clique <=_p Independent Set <=_p Vertex Cover` relies on which exact complements/identities for a `n`-vertex graph `G`?",
        options: [
          "`G` has a `k`-clique <=> complement `G'` has a `k`-independent set `S` <=> `V - S` is a `(n - k)`-vertex cover of `G'`",
          "`G` has a `k`-clique <=> `G` is `k`-colorable",
          "Vertex Cover equals Minimum Spanning Tree",
          "`G` has a `k`-clique <=> `G` has an Euler cycle of length `k`"
        ],
        answer: 0,
        explanation: "Pairwise adjacent vertices (`k`-clique) in `G` are pairwise non-adjacent (`k`-independent set) in `G'`, whose complement `V - S` hits every edge of `G'` (`(n - k)`-vertex cover)."
      },
      {
        id: "alg-s23-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Karatsuba Polynomial / Integer Multiplication",
        syllabusTopic: "Divide-and-Conquer Subproblems",
        question: "Using Karatsuba's multiplication (`T(n) = 3 T(n/2) + O(n)`), if multiplying two `256`-bit integers splits cleanly down to `1`-bit base cases (`8` levels of halving), how many **`1`-bit recursive base multiplications** (`3^8`) occur?",
        answer: 6561,
        explanation: "`256 = 2^8`. At depth `8` with branching factor `3`, total leaf base multiplications = `3^8 = 6561` (vs `4^8 = 65,536` naive!)."
      },
      {
        id: "alg-s23-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Stack Multipop Aggregate Analysis",
        syllabusTopic: "Amortized Aggregate Bound",
        question: "On an initially empty stack, `30` operations execute (`mixed Push(x) and Multipop(k)`), of which `18` are `Push(x)`. What is the **MAXIMUM total number of individual `Pop` steps** that could possibly occur across ALL `Multipop` calls combined?",
        answer: 18,
        explanation: "Every element popped inside any `Multipop` must first have been pushed onto the stack (`18` pushes -> at most `18` total pops ever)."
      },
      {
        id: "alg-s23-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSort Worst Case Elimination",
        syllabusTopic: "Algorithm Engineering QuickSort",
        question: "Which modification guarantees QuickSort's **worst-case** runtime drops from `O(n^2)` strictly down to **`Theta(n log n)`** (`deterministically`)?",
        options: [
          "Picking the first element as pivot",
          "Using median-of-three pivot",
          "Choosing the pivot using **Median-of-Medians (`O(n)` deterministic selection)** at every partition step",
          "Switching to Bubble Sort on small arrays"
        ],
        answer: 2,
        explanation: "Deterministic `O(n)` Median-of-Medians pivot guarantees exact `50/50` split (`T(n) = 2T(n/2) + O(n) = Theta(n log n)` deterministically in worst case!)."
      },
      {
        id: "alg-s23-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Branch & Bound 0/1 Knapsack Upper Bound",
        syllabusTopic: "Branch and Bound Pruning",
        question: "In Branch & Bound for 0/1 Knapsack (`maximization`), items sorted by decreasing `v/w` density are `(w=2, v=40), (w=3, v=50), (w=5, v=60)` with capacity `W = 7`. At root (`no items decided yet`), what is the **optimistic fractional upper bound**?",
        answer: 114,
        explanation: "Fractional bound fills `w=2 (40)` + `w=3 (50)` (`weight 5, value 90`), plus `2 / 5` of `(w=5, v=60)` = `24`. Total optimistic upper bound = `40 + 50 + 24 = 114`."
      },
      {
        id: "alg-s23-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Insertion Sort Worst-Case Swaps",
        syllabusTopic: "Elementary Sorting Complexity",
        question: "How many key comparisons AND swaps (`total element shifts`) does Insertion Sort perform when sorting `[10, 9, 8, 7, 6, 5, 4, 3, 2, 1]` (`10` descending items)? Count **exact number of swaps**.",
        answer: 45,
        explanation: "In reverse-sorted order, element `i` (`1..9`) moves past all `i` preceding elements: `1 + 2 + ... + 9 = 9 * 10 / 2 = 45` swaps (equals total inversions!)."
      },
      {
        id: "alg-s23-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dynamic Programming Optimal Substructure MSQ",
        syllabusTopic: "Greedy vs DP Structure",
        question: "Which algorithmic statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Shortest paths (`with no negative cycles`) exhibit **optimal substructure**: every subpath of a shortest path is itself a shortest path.",
          "Longest **Simple** Path (`even in positive weighted general cyclic graphs`) does NOT exhibit simple optimal substructure (`making Longest Path NP-Hard on cyclic graphs!`).",
          "Memoized top-down DP visits ONLY reachable subproblems, whereas bottom-up tabulation fills every table cell systematically.",
          "Every problem solvable by Greedy MUST fail Dynamic Programming."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are foundational truths (`simple path constraint breaks substructure in cyclic graphs`). (D) is false: every greedy problem ALSO has optimal substructure and can be formulated (`albeit slower`) via DP."
      }
    ]
  },

  // =========================================================================
  // SET 24: Mixed All-Topics Algorithms Practice IV
  // =========================================================================
  {
    setIndex: 23,
    title: "Set 24: Mixed All-Topics Algorithms IV (DP, Sorting, Shortest Paths, Strings, Recurrences)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Akra-Bazzi intuition, Hoare partitioning, TSP bitmask DP, KMP vs Z, Bellman-Ford vs Floyd-Warshall & P/co-NP.",
    checklist: [
      "Recurrences & divide-and-conquer closest-pair / FFT intuition",
      "Sorting stability, in-place constraints & linear-time bucket/radix",
      "Bitmask/tree DP, shortest-path negative cycle detection & string matching",
    ],
    traps: [
      "Floyd-Warshall checks for **ANY negative cycle** across the whole graph simply by checking whether ANY diagonal entry `D[i][i] < 0` after completion!",
      "In KMP string matching, text pointer `i` **NEVER decrements (`never backs up!`)**, guaranteeing strict `O(n + m)` time regardless of repetitive inputs!",
    ],
    questions: [
      {
        id: "alg-s24-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed Alg · Recurrence Relation Exact Evaluation",
        syllabusTopic: "Divide-and-Conquer Recurrence Trace",
        question: "Given `T(1) = 1` and `T(n) = 2 * T(n / 2) + n` for powers of `2`, what is **`T(32)`**?",
        answer: 192,
        explanation: "`T(1)=1, T(2)=2(1)+2=4, T(4)=2(4)+4=12, T(8)=2(12)+8=32, T(16)=2(32)+16=80, T(32)=2(80)+32 = 192` (`n * (log2 n + 1) = 32 * 6 = 192`)."
      },
      {
        id: "alg-s24-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bitmask DP Traveling Salesperson States",
        syllabusTopic: "Bitmask TSP Complexity",
        question: "Using Held-Karp Bitmask DP (`dp[mask][last]`) starting from fixed city `0` on `N = 5` cities (`fixing start city 0 so mask ranges over remaining 4 cities? Or all 5: standard 2^N * N`), compute `N * 2^(N - 1)` when `N = 6` (`fixing start city`) vs general `(N - 1) * 2^(N - 1)`: evaluate `(N - 1) * 2^(N - 1)` for `N = 6` (`table entries`).",
        answer: 160,
        explanation: "With start city `0` fixed, mask tracks subsets of `{1..5}` (`2^5 = 32`), and `last in {1..5}` (`5` choices). Total non-trivial DP states = `5 * 32 = 160`."
      },
      {
        id: "alg-s24-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · MergeSort vs InsertionSort Small Arrays",
        syllabusTopic: "Hybrid Sorting Design",
        question: "Why do industrial sorting libraries (`Timsort, Introsort`) switch recursively from QuickSort / MergeSort to **Insertion Sort** once subarray size drops below ~`16–32`?",
        options: [
          "Insertion Sort has asymptotically better `O(log n)` growth",
          "Smaller recursion trees eliminate recursive call overhead, and Insertion Sort has tiny constant factors + sequential cache hits on short runs",
          "Insertion Sort takes `O(1)` time on 32 arbitrary elements",
          "Merge Sort becomes unstable on short subarrays"
        ],
        answer: 1,
        explanation: "Low constant factors, zero recursion stack overhead, and branch/cache predictability make Insertion Sort faster than Merge/QuickSort for tiny subarrays (`O(k^2)` beats `c * k log k` for small `k`)."
      },
      {
        id: "alg-s24-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Closest Pair Divide-and-Conquer Strip Checks",
        syllabusTopic: "Divide-and-Conquer Geometry",
        question: "In the classic `O(n log n)` 2D Closest Pair of Points algorithm, once `d = min(d_L, d_R)` is found across the vertical split line, each point inside the `2d`-wide middle strip (sorted by `y`) needs to be compared against at most how many subsequent points in the strip (`standard tight geometric packing bound`)?",
        answer: 7,
        explanation: "The `d x 2d` strip rectangle splits into `8` boxes of size `(d/2) x (d/2)`, each holding at most 1 point from the same half, leaving at most `7` other points to inspect per point."
      },
      {
        id: "alg-s24-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Minimizing Average Completion Time",
        syllabusTopic: "Shortest Job First Optimal Schedule",
        question: "Four CPU jobs require burst times `[5, 2, 8, 3]` on a single core (`all arrive at t = 0`). Scheduling them to **minimize total completion time (`sum C_i`)**, what is the **minimum possible `sum C_i`**?",
        answer: 35,
        explanation: "Shortest Job First orders `[2, 3, 5, 8]`, yielding completion times `2`, `5`, `10`, and `18`. Sum `2 + 5 + 10 + 18 = 35`."
      },
      {
        id: "alg-s24-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Graph Shortest Path & MST True Statements MSQ",
        syllabusTopic: "Graph Algorithms Review MSQ",
        question: "Which graph algorithm statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Prim's algorithm grows a single connected tree component step by step, whereas Kruskal's grows a forest of trees via sorted edges.",
          "Dijkstra's algorithm with a binary heap runs in `O((V + E) log V)` on non-negative edge weights.",
          "Bellman-Ford can detect negative cycles reachable from the source in `O(V * E)` time.",
          "Floyd-Warshall uses `O(V)` auxiliary space ONLY (`cannot store N x N table`)."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are standard graph algorithm properties. (D) is false: Floyd-Warshall stores an `N x N` distance matrix (`Theta(V^2)` space)."
      },
      {
        id: "alg-s24-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Palindromic Subsequence DP",
        syllabusTopic: "DP Palindrome Subsequences",
        question: "What is the length of the **Longest Palindromic Subsequence (LPS)** of `S = \"BBABCBCAB\"`?",
        answer: 7,
        explanation: "Equivalent to `LCS(S, reverse(S))`: subsequence `\"BABCBAB\"` (`or \"BBCBB\"` shorter, `\"BABCBAB\"` length `7`!) is palindromic. Exact LPS length = `7`."
      },
      {
        id: "alg-s24-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSelect Randomized Partition Elimination",
        syllabusTopic: "Order Statistics Tracing",
        question: "Find the `4`-th smallest element (`1-indexed`) in `[17, 5, 29, 8, 12, 3, 21, 10]` (`note: 8 elements`). How many **recursive partitions** occur if the 1st pivot chosen is **`12`**, and the 2nd pivot chosen in the subarray is **`8`**?",
        answer: 2,
        explanation: "Sorted array is `[3, 5, 8, 10, 12, 17, 21, 29]`, so 4th smallest is `10`. Partition #1 around `12` leaves `[3, 5, 8, 10]` on the left (`12` has rank 5). Partition #2 around `8` leaves `[10]` (size `1`) on the right -> returns `10` after `2` partitions."
      },
      {
        id: "alg-s24-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP vs Rabin-Karp Worst Case",
        syllabusTopic: "String Search Worst Case",
        question: "Comparing worst-case string matching runtime for pattern `P` (`len m`) in text `T` (`len n`) over ASCII:",
        options: [
          "Rabin-Karp worst-case `O(n + m)`, KMP worst-case `O(n * m)`",
          "**KMP worst-case `Theta(n + m)`**; Rabin-Karp degrades to **`Theta(n * m)`** if every window collides modulo `q`",
          "Both are `Theta(n * m)` worst case",
          "Naive brute-force runs in `Theta(n + m)` always"
        ],
        answer: 1,
        explanation: "KMP guarantees linear `Theta(n + m)` worst-case comparisons using its prefix failure array; Rabin-Karp can suffer `Theta(n * m)` spurious verification collisions on pathological inputs."
      },
      {
        id: "alg-s24-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Kruskal Skip Cycle Edges Count",
        syllabusTopic: "MST Cycle Filtering",
        question: "A connected undirected graph has `9` vertices and `22` edges (`distinct weights`). When Kruskal's algorithm runs to completion (`testing edges in sorted order until 8 MST edges are added`), suppose it examines `15` edges in sorted order before finishing its `8`-th tree edge. How many **cycle-creating edges** did Kruskal **reject/skip** among those `15` edges?",
        answer: 7,
        explanation: "Out of `15` examined edges, `8` were added to the MST, so exact `15 - 8 = 7` edges were skipped due to cycles."
      },
      {
        id: "alg-s24-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Ways Counting DP",
        syllabusTopic: "Unbounded Coin Combinations",
        question: "How many **distinct combinations** (order does NOT matter) of coins `{1, 2, 5}` sum up to **`10`**?",
        answer: 10,
        explanation: "Enumerate by count of `5`s: (1) zero `5`s -> `0..5` `2`s = `6` ways (`10 = 2*b + a`); (2) one `5` -> `0..2` `2`s = `3` ways (`5 = 2*b + a`); (3) two `5`s -> `1` way (`5+5`). Total `6 + 3 + 1 = 10` ways."
      },
      {
        id: "alg-s24-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Asymptotic Exponential Dominance",
        syllabusTopic: "Growth Order Ranking",
        question: "Which function grows **STRICTLY FASTEST** asymptotically as `n -> infinity`?",
        options: [
          "`n^1000`",
          "`2^(100 * n)`",
          "`n^n`",
          "`n!`"
        ],
        answer: 2,
        explanation: "`n^1000 << 2^(100n) << n! ≈ (n/e)^n * sqrt(2*pi*n) << n^n`."
      },
      {
        id: "alg-s24-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Floyd-Warshall K=1 Update Matrix",
        syllabusTopic: "Floyd-Warshall Trace Step",
        question: "Vertices `{1, 2, 3}` have initial directed distances `1->2: 5`, `2->1: 2`, `1->3: 9`, `3->1: 1`, `2->3: 10`, `3->2: 4` (`zero diagonals`). After running Floyd-Warshall ONLY for `k = 1` (`allowing intermediate 1`), compute **`D^(1)[2][3] + D^(1)[3][2]`**.",
        answer: 14,
        explanation: "At `k = 1`: `D[2][3] = min(10, 2 + 9) = 10` and `D[3][2] = min(4, 1 + 5) = 4`. Neither path improves via `1`, so sum = `10 + 4 = 14`."
      },
      {
        id: "alg-s24-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem Case Gap Violation",
        syllabusTopic: "Master Theorem Gaps",
        question: "Consider `T(n) = 2 * T(n / 2) + n * log2(n)` (`Case 2`) versus `T2(n) = 4 * T(n / 2) + n^2 * sqrt(n)`. Which statement is **TRUE**?",
        options: [
          "`T(n) = Theta(n (log n)^2)` and `T2(n) = Theta(n^2.5)` (Case 3 holds cleanly since `n^2.5 >= n^(2 + 0.5)` and `4*(n/2)^2.5 = 4/2^2.5 n^2.5 <= c n^2.5`!)",
          "Both fail Master Theorem",
          "`T2(n) = Theta(n^2 log n)`",
          "`T(n) = Theta(n log n)`"
        ],
        answer: 0,
        explanation: "`T(n)` hits Master Case 2 (`Theta(n log^2 n)`), while `T2(n)` satisfies Case 3 (`eps = 0.5`, regularity ratio `4 / 2^2.5 = 1/sqrt(2) < 1`), giving `Theta(n^2.5)`."
      },
      {
        id: "alg-s24-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Huffman Max Depth Leaf Bound",
        syllabusTopic: "Fibonacci Huffman Tree Height",
        question: "What is the **MAXIMUM possible depth (`longest codeword bit length`)** in an optimal binary Huffman tree built over `5` symbols with **Fibonacci weights `[1, 1, 2, 3, 5]`**?",
        answer: 4,
        explanation: "Merges: `(1,1)->2`, `(2,2)->4`, `(4,3)->7`, `(7,5)->12` — completely skewed chain yielding max codeword length `n - 1 = 4` bits."
      },
      {
        id: "alg-s24-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Z-Algorithm Prefix Length Sum",
        syllabusTopic: "String Matching Z-Array",
        question: "Compute the Z-array `Z[1..5]` (`Z[i] = length of longest substring starting at i matching prefix of S`) for `S = \"AABAAX\"` (`indices 0..5`: `Z[1..5]`). Sum `Z[1] + Z[2] + Z[3] + Z[4] + Z[5]`.",
        answer: 4,
        explanation: "`S = \"AABAAX\"`: `Z[1]` (`ABAAX` vs `AABAAX`) = `1`; `Z[2]` (`BAAX`) = `0`; `Z[3]` (`AAX` vs `AAB`) = `2`; `Z[4]` (`AX` vs `AA`) = `1`; `Z[5]` (`X`) = `0`. Sum `1 + 0 + 2 + 1 + 0 = 4`."
      },
      {
        id: "alg-s24-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Branch & Bound vs Backtracking Search Order",
        syllabusTopic: "Search Tree Exploration",
        question: "Which statement accurately describes **Least-Cost (LC) Branch & Bound**?",
        options: [
          "Uses strict LIFO DFS without any bounding function",
          "Maintains active E-nodes in a **Priority Queue (Min-Heap)** keyed by optimistic lower-bound cost (`or upper-bound profit`), expanding the most promising node next and pruning any node worse than current global best",
          "Always visits every leaf node",
          "Runs only on sorted arrays"
        ],
        answer: 1,
        explanation: "LC Branch & Bound pairs a heuristic bound function with a priority queue to find an optimal solution first and prune suboptimal branches early."
      },
      {
        id: "alg-s24-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Potential Dynamic Table Doubling",
        syllabusTopic: "Accounting / Potential Method",
        question: "Under potential function `Phi(T) = 2 * size - capacity` (`starting empty: size=0, cap=0`, capacity doubles `1, 2, 4, 8, ...` when full), what is the **exact potential `Phi(T)`** right after inserting the **`10`-th** item (`where capacity = 16`)?",
        answer: 4,
        explanation: "At `size = 10` and `capacity = 16`, `Phi(T) = 2(10) - 16 = 20 - 16 = 4` (`confirming amortized insertion cost stays 3`!)."
      },
      {
        id: "alg-s24-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Radix Sort Digit Passes Calculation",
        syllabusTopic: "Linear Sorting Passes",
        question: "Sort `1000` decimal integers each in `[0 .. 999999]` (`up to 6 decimal digits`) using LSD Radix Sort with base `b = 100` (`Counting Sort buckets 0..99`). How many **passes** of Counting Sort are needed?",
        answer: 3,
        explanation: "`100^3 = 1,000,000 > 999,999`, so base-`100` Radix Sort requires exactly `3` passes (`pairs of decimal digits`)."
      },
      {
        id: "alg-s24-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · NP, co-NP, & Reductions MSQ",
        syllabusTopic: "Complexity Theory Basics",
        question: "Which complexity theory claims are **TRUE**? (Choose ALL that apply)",
        options: [
          "If ANY NP-Complete problem is solved in polynomial time, then `P = NP`.",
          "Every problem in `NP` can be solved in deterministic exponential time (`2^(poly(n))`).",
          "2-SAT is solvable in **linear time `O(V + E)`** (`using implication graph SCCs`), whereas 3-SAT is NP-Complete.",
          "NP stands for 'Non-Polynomial time'."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) are fundamental complexity theory facts (`2-SAT in P, 3-SAT NP-Complete`). (D) is the notorious naming trap: **NP** stands for **Nondeterministic Polynomial** time (`includes P!`)."
      }
    ]
  },

  // =========================================================================
  // SET 25: Mixed All-Topics Algorithms Practice V
  // =========================================================================
  {
    setIndex: 24,
    title: "Set 25: Mixed All-Topics Algorithms V (Asymptotics, DP, Greedy, Graphs, String/NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master vs recursion trees, QuickSort Hoare loops, Bellman-Ford negative cycles, DP bitmask/subset & Johnson's reweighting.",
    checklist: [
      "Recurrences, exponential vs polylog ranks & Akra-Bazzi checks",
      "Comparison sorts, partition invariants, Greedy scheduling & Huffman/MST",
      "Dynamic programming, APSP/SSSP, KMP/Rabin-Karp, amortized & NP-Complete",
    ],
    traps: [
      "In Johnson's algorithm, adding a dummy vertex `s` with `0`-weight edges `s -> v` to ALL `v in V` computes shortest distances `h(v) = d(s, v)` via Bellman-Ford, guaranteeing `w'(u, v) = w(u, v) + h(u) - h(v) >= 0` even when `G` starts disconnected!",
      "In **Dijkstra**, relaxing edges in an unweighted graph simplifies directly to **BFS (`O(V + E)`)** without needing a heap!",
    ],
    questions: [
      {
        id: "alg-s25-q1",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed Alg · Exponential Overtake Crossover",
        syllabusTopic: "Asymptotic Crossover Analysis",
        question: "What is the **SMALLEST positive integer `n >= 1`** for which `2^n > 10 * n^2` holds strictly?",
        answer: 10,
        explanation: "`n = 9`: `2^9 = 512 < 10 * 81 = 810`. `n = 10`: `2^10 = 1024 > 10 * 100 = 1000`. Smallest integer = `10`."
      },
      {
        id: "alg-s25-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Hoare vs Lomuto QuickSort Swaps Count",
        syllabusTopic: "Sorting & Partitioning",
        question: "Given `A = [5, 3, 8, 4, 2, 7, 1, 6]`, how many elements are strictly **smaller than `5`** (so after any correct partition around `pivot = 5`, they all sit to the left of index `p`)? What is the **exact final sorted 0-based index** of `5`?",
        answer: 4,
        explanation: "Elements `< 5` are `{1, 2, 3, 4}` (`4` elements at indices `0..3`), placing `5` strictly at 0-based index `4`."
      },
      {
        id: "alg-s25-q3",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Kruskal Negative Edge Weights Behavior",
        syllabusTopic: "MST Edge Weight Signs",
        question: "What happens if an undirected connected graph has **NEGATIVE edge weights** when running **Prim's** or **Kruskal's** MST algorithm?",
        options: [
          "Both Prim and Kruskal fail (`like Dijkstra`)",
          "ONLY Kruskal works; Prim enters an infinite loop",
          "**BOTH Prim and Kruskal STILL find the EXACT MST** cleanly (`MST depends only on relative weight ordering!`)",
          "Both negate all weights automatically"
        ],
        answer: 2,
        explanation: "Cut and Cycle properties depend solely on edge comparisons (`<`), NOT non-negativity (`unlike Dijkstra`), so both Prim and Kruskal work with arbitrary negative weights!"
      },
      {
        id: "alg-s25-q4",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack Space-Optimized 1D Row",
        syllabusTopic: "DP Knapsack Optimization",
        question: "Solve 0/1 Knapsack for `4` items `(weight, value)` = `(1, 1), (3, 4), (4, 5), (5, 7)` with capacity `W = 7`. What is the **maximum value** achievable?",
        answer: 9,
        explanation: "Choosing `(3, 4)` + `(4, 5)` gives total weight `7 <= 7` and value `4 + 5 = 9` (`beating (5,7) + (1,1) = 8`)."
      },
      {
        id: "alg-s25-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford Single Pass Edge Relaxation",
        syllabusTopic: "Bellman-Ford Trace",
        question: "From source `1` (`dist[1] = 0`, others `INF`) in graph `{1, 2, 3, 4}`, Bellman-Ford relaxes edge list in exact order `[(3->4: 2), (2->3: 3), (1->2: 5)]`. What is **`dist[2] + dist[3]`** right after **Pass 2** completes?",
        answer: 13,
        explanation: "Pass 1: `(3->4)` skips (`INF`), `(2->3)` skips (`INF`), `(1->2)` sets `dist[2] = 5`. Pass 2: `(3->4)` still skips (`dist[3]=INF`), `(2->3)` sets `dist[3] = 5 + 3 = 8`, `(1->2)` unchanged (`5`). Sum `dist[2] + dist[3] = 5 + 8 = 13` (classic demo of why edge order controls Bellman-Ford pass count!)."
      },
      {
        id: "alg-s25-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · String Matching Algorithms MSQ",
        syllabusTopic: "KMP, Boyer-Moore & Rabin-Karp",
        question: "Which string matching claims (`text len n, pattern len m`) are **TRUE**? (Choose ALL that apply)",
        options: [
          "Computing KMP `lps` failure array for pattern `P` takes `Theta(m)` time.",
          "Boyer-Moore's bad-character heuristic scans pattern from **right to left** (`enabling O(n / m) sublinear skips in typical ASCII text`).",
          "Finite-automaton string matcher processes each text character in `O(1)` (`Theta(n)` scan time after `O(m * |Sigma|)` build).",
          "Naive string matching runs in `Theta(n)` worst-case time (`even on P=\"aaaab\", T=\"aaaaaaaaaa\"`)."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold cleanly. (D) is false: naive matching takes `Theta((n - m + 1) * m)` worst-case comparisons on repetitive patterns."
      },
      {
        id: "alg-s25-q7",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · MCM Parenthesizations Count Catalan",
        syllabusTopic: "Matrix Chain Parenthesizations",
        question: "How many **distinct valid ways** exist to fully parenthesize a product of `6` matrices `M_1 M_2 M_3 M_4 M_5 M_6` (`C_5`)?",
        answer: 42,
        explanation: "Parenthesizing `N` matrices = `C_{N - 1}`. For `N = 6`: `C_5 = C(10, 5) / 6 = 252 / 6 = 42`."
      },
      {
        id: "alg-s25-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence Relation Solving Exact Value",
        syllabusTopic: "Linear Divide-and-Conquer Trace",
        question: "Given `T(1) = 3` and `T(n) = 3 * T(n / 2) + n` for `n` a power of `2`, compute **`T(8)`**.",
        answer: 119,
        explanation: "`T(1)=3`; `T(2) = 3(3) + 2 = 11`; `T(4) = 3(11) + 4 = 37`; `T(8) = 3(37) + 8 = 119`."
      },
      {
        id: "alg-s25-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Backtracking Graph Coloring NP Complexity",
        syllabusTopic: "NP-Completeness of k-Coloring",
        question: "Decision problem **`2`-COLORABILITY** (`testing if graph G can be properly vertex-colored using 2 colors`) vs **`3`-COLORABILITY**:",
        options: [
          "Both are NP-Complete",
          "**`2`-Colorability is in `P`** (`O(V + E)` bipartite BFS check!), whereas **`3`-Colorability is NP-Complete** (`even on planar graphs of max degree 4!`)",
          "`2`-Colorability is NP-Complete; `3`-Colorability is in `P`",
          "Both are in `P`"
        ],
        answer: 1,
        explanation: "2-Coloring equals Bipartiteness (`linear-time BFS`), while 3-Coloring jumps straight to NP-Complete."
      },
      {
        id: "alg-s25-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Johnson Reweighting Modified Edge Weight",
        syllabusTopic: "Johnson APSP Reweighting",
        question: "In Johnson's algorithm, dummy Bellman-Ford gives potentials `h(u) = -3`, `h(v) = -7`, and original edge `(u, v)` has weight `w(u, v) = -2`. Compute the reweighted non-negative weight **`w'(u, v) = w(u, v) + h(u) - h(v)`**.",
        answer: 2,
        explanation: "`w'(u, v) = -2 + (-3) - (-7) = -5 + 7 = +2 >= 0`."
      },
      {
        id: "alg-s25-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Spanning Tree Distinct Weights Uniqueness",
        syllabusTopic: "MST Edge Weight Changes",
        question: "In a `6`-vertex graph whose unique MST has total weight `28`, an edge `e = (u, v)` (`NOT in the MST`, originally weight `10`) sits across a cycle where the heaviest MST edge on the `u-v` cycle path has weight `7`. To what **LARGEST integer weight** can you **reduce `w(e)`** so `e` **STRICTLY replaces** that cycle edge inside the new unique MST?",
        answer: 6,
        explanation: "Any weight `< 7` forces `e` into the MST (`by Cycle Property, weight 7 becomes strictly heaviest`), so largest integer strictly guaranteeing replacement is `6`."
      },
      {
        id: "alg-s25-q12",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Master Theorem Case 1 vs Case 3",
        syllabusTopic: "Master Theorem Recognition",
        question: "Which recurrence solves to `Theta(n^2)` by **Master Theorem Case 1** (`leaf-dominated`: `f(n) = O(n^(log_b a - eps))`)?",
        options: [
          "`T(n) = 4 * T(n / 2) + n^2` (`Case 2`)",
          "`T(n) = 4 * T(n / 2) + n * log2(n)` (`n^(log_2 4) = n^2`, `f(n) = O(n^(2 - 0.5))`!)",
          "`T(n) = 2 * T(n / 2) + n^2` (`Case 3`)",
          "`T(n) = T(n - 1) + n`"
        ],
        answer: 1,
        explanation: "For `T(n) = 4 T(n/2) + n log n`: `n^(log_2 4) = n^2` polynomially dominates `n log n = O(n^1.5)`, matching Case 1 -> `Theta(n^2)`."
      },
      {
        id: "alg-s25-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Fractional vs 0/1 Knapsack Profit Gap",
        syllabusTopic: "Greedy vs DP Comparison",
        question: "Items `(w, v)` = `(10, 60), (20, 100), (30, 120)` with capacity `W = 50`. Compute **`Profit(Fractional Knapsack) - Profit(0/1 Knapsack)`**.",
        answer: 20,
        explanation: "Fractional profit = `60 + 100 + (20/30)*120 = 240`. 0/1 Knapsack best picks `{20, 30}` -> `100 + 120 = 220`. Gap `240 - 220 = 20`."
      },
      {
        id: "alg-s25-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Sorting Stability Preservation Check",
        syllabusTopic: "Sorting Algorithms Properties",
        question: "Which comparison sorting algorithm is **IN-PLACE** (`O(1)` extra space) AND **STABLE** simultaneously in standard textbook form?",
        options: [
          "Standard QuickSort",
          "Standard HeapSort",
          "**Insertion Sort**",
          "Standard Top-Down Merge Sort (`uses O(n) buffer`)"
        ],
        answer: 2,
        explanation: "Insertion Sort shifts adjacent items right only while `key < arr[j]` (never passing equal elements -> stable!) and operates completely in-place in `O(1)` auxiliary space."
      },
      {
        id: "alg-s25-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Backtracking Sum of Subsets Leaf Pruning",
        syllabusTopic: "Backtracking Optimization",
        question: "A positive-integer array `[2, 4, 6, 8, 10]` seeks subsets summing to `target = 12`. If the root decision **INCLUDES `2`** and **INCLUDES `4`** (`current sum = 6`), how many ways can the remaining suffix `[6, 8, 10]` complete `sum = 12` (`so backtracking finds solutions` — count valid completions from `{6, 8, 10}` totaling `6`)?",
        answer: 1,
        explanation: "Only `{6}` among subsets of `{6, 8, 10}` sums to `12 - 6 = 6` -> exact `1` solution (`{2, 4, 6}`)."
      },
      {
        id: "alg-s25-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Relaxations With Parallel Edges",
        syllabusTopic: "Shortest Path Multi-Edge Graph",
        question: "Directed graph has vertices `{S, A, B, T}` and parallel edges `S->A: 7`, `S->A: 4`, `A->B: 5`, `S->B: 10`, `B->T: 3`, `A->T: 9`. What is the shortest distance from `S` to `T`?",
        answer: 12,
        explanation: "Min `S->A` = `4`. Then `A->B` gives `4 + 5 = 9 < 10`. Finally `B->T` gives `9 + 3 = 12` (`beating S->A->T = 4+9 = 13`)."
      },
      {
        id: "alg-s25-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bitonic / Peak Element Binary Search",
        syllabusTopic: "Binary Search Extensions",
        question: "Finding any **local peak element** (`a[i] >= neighbors`) in an unsorted `N`-element array (`where boundaries equal -INF`) can be solved in worst-case time:",
        options: [
          "`Omega(N)` strictly required",
          "**`O(log N)`** (compare `a[mid]` vs `a[mid+1]` and step toward the strictly increasing side!)",
          "`O(N log N)`",
          "`O(1)`"
        ],
        answer: 1,
        explanation: "If `a[mid] < a[mid+1]`, the right half `[mid+1..r]` MUST contain at least one peak (`since array ends drop to -INF`), yielding `O(log N)` binary search."
      },
      {
        id: "alg-s25-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Maximum Subarray Kadane DP",
        syllabusTopic: "1D Dynamic Programming Kadane",
        question: "Apply Kadane's algorithm to `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`. What is the **maximum contiguous subarray sum**?",
        answer: 6,
        explanation: "Contiguous subarray `[4, -1, 2, 1]` sums to `4 - 1 + 2 + 1 = 6`."
      },
      {
        id: "alg-s25-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bucket Sort Uniform Random Expected Cost",
        syllabusTopic: "Bucket Sort Uniform Inputs",
        question: "With `n` independent uniform `[0, 1)` numbers distributed across `n` buckets (`alpha = 1`), Insertion Sort runs inside each bucket. What is the **expected asymptotic runtime** (`enter exponent k if O(n^k)`)?",
        answer: 1,
        explanation: "Expected bucket size is `1` and `E[n_i^2] = 2 - 1/n = O(1)`, so summing across all `n` buckets takes expected `Theta(n)` (`k = 1`)."
      },
      {
        id: "alg-s25-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · All-Topics Verification MSQ",
        syllabusTopic: "Algorithms Synthesis MSQ",
        question: "Which algorithmic statements are **TRUE**? (Choose ALL that apply)",
        options: [
          "Floyd-Warshall takes `Theta(V^3)` time regardless of edge density `|E|`.",
          "Bellman-Ford handles negative edge weights cleanly (`provided no negative cycle is reachable`).",
          "Huffman coding produces optimal prefix-free codes minimizing average bit length.",
          "In 0/1 Knapsack, sorting items greedily by `value / weight` ALWAYS gives the optimal 0/1 integer solution."
        ],
        answer: [0, 1, 2],
        explanation: "(A), (B), and (C) hold strictly. (D) is false: greedy density fails on 0/1 Knapsack (`e.g. W=50 with (10,60), (20,100), (30,120)` gives greedy `160` vs optimal `220`!)."
      }
    ]
  }
];
