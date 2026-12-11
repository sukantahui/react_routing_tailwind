// GATE CSE Algorithms Question Sets: Sets 31 to 35 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const ALG_SETS_31_TO_35 = [
  // =========================================================================
  // SET 31: Mixed All-Topics Algorithms Practice XI
  // =========================================================================
  {
    setIndex: 30,
    title: "Set 31: Mixed All-Topics Algorithms XI (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering recursion tree bounds, Dual-Pivot/Tail-Recursive QuickSort stack space, Dijkstra priority queue counts, DAG Vertex Cover, 0/1 Knapsack trace & KMP border overlaps.",
    checklist: [
      "Tail-recursion elimination stack space & sorting lower bounds",
      "Greedy correctness conditions, Prim/Kruskal vs Boruvka MST phases",
      "DP parenthesization, shortest paths on DAGs & polynomial-time verifiers",
    ],
    traps: [
      "Tail-recursive QuickSort that always recurses first on the **SMALLER** subarray and iterates on the larger subarray bounds call-stack depth to `O(log n)` even in the `Theta(n^2)` time worst case!",
      "Dijkstra's algorithm CAN handle negative weights? NO — only **non-negative** weights (`w >= 0`). Bellman-Ford handles negative weights unless a **reachable negative cycle** exists.",
    ],
    questions: [
      {
        id: "alg-s31-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · QuickSort Worst-Case Stack Space",
        syllabusTopic: "Comparison Sorting & Recursion",
        question: "If QuickSort recurses explicitly on the **smaller** partition and loops iteratively (tail-call optimization) on the **larger** partition, what is its worst-case **auxiliary stack space** on an array of `n` elements?",
        options: [
          "`Theta(1)`",
          "`Theta(log n)`",
          "`Theta(sqrt(n))`",
          "`Theta(n)`"
        ],
        answer: 1,
        explanation: "Because each stacked recursive frame has size at most `half` of the parent array (`|smaller| <= |parent| / 2`), stack depth never exceeds `floor(log2 n)`, guaranteeing `Theta(log n)` worst-case auxiliary stack space (while time remains `Theta(n^2)`)."
      },
      {
        id: "alg-s31-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem Value Calculation",
        syllabusTopic: "Divide & Conquer",
        question: "Consider `T(n) = 4 * T(n / 2) + n` for `n >= 2` and `T(1) = 1`. What is the exact value of `T(8)`?",
        answer: 120,
        explanation: "`T(1) = 1`, `T(2) = 4(1) + 2 = 6`, `T(4) = 4(6) + 4 = 28`, `T(8) = 4(28) + 8 = 112 + 8 = 120`."
      },
      {
        id: "alg-s31-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Huffman Maximum Codeword Length",
        syllabusTopic: "Greedy Algorithms",
        question: "Suppose `7` symbols have frequencies equal to the first `7` Fibonacci numbers `[1, 1, 2, 3, 5, 8, 13]` (`sum = 33`). What is the **maximum codeword bit length** among all `7` symbols in an optimal binary Huffman tree?",
        answer: 6,
        explanation: "Merging sequentially: `(1,1)->2`, `(2,2)->4`, `(3,4)->7`, `(5,7)->12`, `(8,12)->20`, `(13,20)->33`. The tree is completely skewed like a caterpillar, so the two `1`-frequency symbols sit at depth `6` (`max length = 6`)."
      },
      {
        id: "alg-s31-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence Relation Polynomial Exponent",
        syllabusTopic: "Master Theorem",
        question: "Let `T(n) = 8 * T(n / 2) + n^2 * sqrt(n)`. What is the tight asymptotic bound for `T(n)`?",
        options: [
          "`Theta(n^2.5)`",
          "`Theta(n^2.5 * log n)`",
          "`Theta(n^3)`",
          "`Theta(n^3 * log n)`"
        ],
        answer: 2,
        explanation: "`n^(log_2 8) = n^3`. Since `f(n) = n^2.5 = O(n^(3 - 0.5))`, Master Theorem Case 1 yields `T(n) = Theta(n^3)`."
      },
      {
        id: "alg-s31-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Matrix Chain DP Subproblem Table",
        syllabusTopic: "Dynamic Programming III",
        question: "Matrices `M1(5x10), M2(10x3), M3(3x12), M4(12x5)` are multiplied optimally. What is the **minimum number of scalar multiplications** required?",
        answer: 405,
        explanation: "Parenthesize `((M1 M2) (M3 M4))`: `M1 M2` (`5x3`) costs `5*10*3 = 150`; `M3 M4` (`3x5`) costs `3*12*5 = 180`; combining `(5x3)(3x5)` costs `5*3*5 = 75`. Total = `150 + 180 + 75 = 405`. (Other splits: `(M1(M2 M3))M4` = `360 + 250 + 300 = 910`; `((M1 M2) M3) M4` = `150 + 180 + 300 = 630`; `M1((M2 M3)M4)` = `360 + 150 + 250 = 760`; `M1(M2(M3 M4))` = `180 + 500 + 250 = 930`). Minimum = `405`."
      },
      {
        id: "alg-s31-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Boruvka vs Prim vs Kruskal MST",
        syllabusTopic: "Minimum Spanning Trees",
        question: "Which of the following statements about Minimum Spanning Tree (MST) algorithms on a connected weighted undirected graph `G = (V, E)` are **TRUE**?",
        options: [
          "Boruvka's algorithm runs in `O(log V)` phases, achieving `O(E log V)` total time",
          "If all edge weights are identical `w`, every spanning tree of `G` is an MST",
          "Kruskal's algorithm remains correct even if edge weights can be negative",
          "Prim's algorithm fails if `G` contains a negative-weight cycle"
        ],
        answer: [0, 1, 2],
        explanation: "Each Boruvka phase at least halves the number of connected components (`<= floor(log2 V)` phases). Identical weights give equal total weight `(V - 1)*w` for every spanning tree. Both Kruskal and Prim work seamlessly with negative edge weights (cycles are never closed in trees)."
      },
      {
        id: "alg-s31-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Lower Bound Searching Ordered Matrix",
        syllabusTopic: "Searching & Sorting",
        question: "Given an `n x n` matrix where each row is sorted ascending left-to-right and each column is sorted ascending top-to-bottom, what is the worst-case time complexity of the classic staircase search starting from top-right?",
        options: [
          "`O(log n)`",
          "`O(n)`",
          "`O(n log n)`",
          "`O(n^2)`"
        ],
        answer: 1,
        explanation: "Starting at `(0, n - 1)`, each comparison either eliminates an entire row (`r++`) or an entire column (`c--`), taking at most `2n` steps = `O(n)`."
      },
      {
        id: "alg-s31-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Bounded Ways / Staircase DP",
        syllabusTopic: "Dynamic Programming I",
        question: "A student climbs `6` stairs taking steps of size `1`, `2`, or `3` at a time (order matters). In how many distinct ways can the student reach step `6` from step `0`?",
        answer: 24,
        explanation: "Tribonacci DP `ways[n] = ways[n-1] + ways[n-2] + ways[n-3]` with `ways[0]=1, ways[1]=1, ways[2]=2`: `ways[3]=4`, `ways[4]=7`, `ways[5]=13`, `ways[6]=24`."
      },
      {
        id: "alg-s31-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Verifier Definition of NP",
        syllabusTopic: "P, NP & NP-Completeness",
        question: "Which formal characterization correctly defines the complexity class **NP**?",
        options: [
          "The class of problems solvable in deterministic `O(n^k)` space",
          "The class of decision problems whose YES-instances possess a polynomial-length certificate verifiable in deterministic polynomial time",
          "The class of problems whose NO-instances can all be refuted in polynomial time without certificates",
          "The class of problems unsolvable by Turing machines"
        ],
        answer: 1,
        explanation: "By the verifier characterization (equivalent to polynomial-time NTM acceptance), `L in NP` iff there exists a polynomial-time deterministic verifier `V(x, c)` and polynomial `p` such that `x in L <=> exists c (|c| <= p(|x|)) with V(x, c) = 1`."
      },
      {
        id: "alg-s31-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Topological Sort Lexicographically Smallest",
        syllabusTopic: "Graph Traversals & DAG",
        question: "Consider DAG vertices `{1, 2, 3, 4}` with edges `4 -> 1`, `4 -> 2`, `1 -> 3`, `2 -> 3`. If Kahn's algorithm uses a min-heap (always picking the available zero-indegree vertex with smallest ID), what is the `2`-nd vertex output in the topological order?",
        answer: 1,
        explanation: "Initial zero-indegree: `{4}`. Pop `4` -> `1` and `2` both reach indegree `0` (`heap = {1, 2}`). Pop smallest: `1`. Thus order is `[4, 1, 2, 3]`, and the `2`-nd vertex is `1`."
      },
      {
        id: "alg-s31-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Binary Search Decision Comparison Tree",
        syllabusTopic: "Lower Bounds",
        question: "What is the information-theoretic worst-case lower bound on the number of comparisons to find the **both minimum and maximum** simultaneously among `n` distinct elements (`n >= 2` even)?",
        options: [
          "`2n - 2`",
          "`(3n / 2) - 2`",
          "`n + log2(n)`",
          "`n - 1`"
        ],
        answer: 1,
        explanation: "Comparing elements in disjoint pairs uses `n/2` comparisons (`n/2` losers compete only for min, `n/2` winners compete only for max), taking `n/2 + 2(n/2 - 1) = (3n / 2) - 2` comparisons total, which is provably optimal."
      },
      {
        id: "alg-s31-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Floyd-Warshall Intermediate Vertex Matrix",
        syllabusTopic: "All-Pairs Shortest Paths",
        question: "In a directed graph on vertices `{1, 2, 3}` with edge weights `(1->2: 4), (2->3: -6), (3->1: 3), (1->3: 2)`, after Floyd-Warshall completes phase `k = 2` (only intermediate vertices `{1, 2}` allowed), what is `dist[1][3]`?",
        answer: -2,
        explanation: "Initially `dist[1][3] = 2`. Phase `k = 1` changes nothing for `(1, 3)`. Phase `k = 2` evaluates `dist[1][2] + dist[2][3] = 4 + (-6) = -2 < 2`, updating `dist[1][3] = -2`."
      },
      {
        id: "alg-s31-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Fractional Knapsack vs 0/1 Ratio",
        syllabusTopic: "Greedy & DP",
        question: "For any instance of the Knapsack problem with positive weights and values, let `OPT_frac` be the optimal Fractional Knapsack value and `OPT_01` be the optimal 0/1 Knapsack value. Which inequality ALWAYS holds?",
        options: [
          "`OPT_frac <= OPT_01`",
          "`OPT_01 <= OPT_frac`",
          "`OPT_frac = 2 * OPT_01`",
          "Neither bounds the other in general"
        ],
        answer: 1,
        explanation: "Fractional Knapsack relaxes the integrality constraint (`x_i in {0, 1}` relaxed to `x_i in [0, 1]`), so every feasible 0/1 solution is feasible for Fractional Knapsack; thus `OPT_01 <= OPT_frac` always."
      },
      {
        id: "alg-s31-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Potential Increment & Reset",
        syllabusTopic: "Amortized Analysis",
        question: "Suppose we perform `16` consecutive increments on a binary counter initially at `0` (`0 -> 1 -> ... -> 16`). What is the **exact total number of individual bit flips** performed across all `16` increments?",
        answer: 31,
        explanation: "Bit `0` flips every step (`16`); bit `1` every 2nd (`8`); bit `2` every 4th (`4`); bit `3` every 8th (`2`); bit `4` flips once at step `16` (`1`). Total = `16 + 8 + 4 + 2 + 1 = 31` flips."
      },
      {
        id: "alg-s31-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Automaton & Failure Links",
        syllabusTopic: "String Matching",
        question: "Which properties of Knuth-Morris-Pratt (KMP) prefix function `pi[1..m]` on pattern `P` (`1`-indexed) are **TRUE**?",
        options: [
          "`pi[1] = 0` for every non-empty pattern `P`",
          "At most `m` increments and `m` decrements of length occur while computing `pi[1..m]`, giving `Theta(m)` time",
          "`P` has a period of length `m - pi[m]` (and is periodic with period `d = m - pi[m]` iff `d` divides `m` and `pi[m] > 0`)",
          "`pi[i]` can jump upward by `>= 2` from `pi[i - 1]` (i.e., `pi[i] >= pi[i - 1] + 2` is possible)"
        ],
        answer: [0, 1, 2],
        explanation: "Proper prefix of length-1 string is empty (`pi[1] = 0`). `k` increases by at most `+1` per step (`<= m - 1` times total) and decreases strictly (`Theta(m)` amortized). Smallest period is `m - pi[m]` when dividing `m`. Note `pi[i] <= pi[i - 1] + 1` always!"
      },
      {
        id: "alg-s31-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Closest Pair / 2nd Largest Lower Bound",
        syllabusTopic: "Divide & Conquer",
        question: "Using an optimal tournament tree method on `n = 16` distinct keys, what is the **minimum number of comparisons guaranteed** in the worst case to find the **second largest** element?",
        answer: 18,
        explanation: "Tournament minimum bound is `n + ceil(log2 n) - 2`. For `n = 16`, `16 + ceil(log2 16) - 2 = 16 + 4 - 2 = 18` comparisons (`15` to find winner + `3` among the `4` losers to the winner)."
      },
      {
        id: "alg-s31-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack Pseudo-Polynomiality",
        syllabusTopic: "Dynamic Programming & Complexity",
        question: "Why is the `O(n * W)` DP algorithm for 0/1 Knapsack (where `W` is integer knapsack capacity) classified as **pseudo-polynomial** rather than polynomial?",
        options: [
          "Because `O(n * W)` is actually `O(n^2)`",
          "Because `W` is encoded in `b = log2 W` bits, making `W = 2^b` exponential in the binary input length",
          "Because 0/1 Knapsack is solvable in greedy `O(n log n)`",
          "Because DP arrays require `O(W^2)` memory"
        ],
        answer: 1,
        explanation: "Input size of capacity `W` is `Theta(log W)` bits, so running time proportional to numeric value `W = 2^(log2 W)` is exponential in bit-length — i.e., pseudo-polynomial."
      },
      {
        id: "alg-s31-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Graph 2-Edge-Connected / Feedback Edge Count",
        syllabusTopic: "Graph Traversals & MST",
        question: "A connected undirected graph `G` has `12` vertices and `19` edges. At least how many edges must be removed from `G` to turn it into a spanning tree (removing all cycles without disconnecting `G`)?",
        answer: 8,
        explanation: "Any spanning tree on `V = 12` vertices has `V - 1 = 11` edges. Since `G` is connected, deleting `E - (V - 1) = 19 - 11 = 8` non-tree edges leaves a spanning tree."
      },
      {
        id: "alg-s31-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Backtracking Graph 3-Coloring Decision",
        syllabusTopic: "Backtracking & NP",
        question: "Every **planar graph** is guaranteed by the Four Color Theorem to be 4-colorable, and 2-colorability (bipartite) is in `P`. What is the complexity of deciding whether a given **planar graph** is **3-colorable**?",
        options: [
          "Always true for every planar graph",
          "In `P` (`O(V)` via DFS)",
          "NP-complete",
          "Undecidable"
        ],
        answer: 2,
        explanation: "While every planar graph is 4-colorable (and triangle-free planar graphs are 3-colorable), deciding 3-colorability of an arbitrary planar graph remains **NP-complete**."
      },
      {
        id: "alg-s31-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSelect Recursive Partitions",
        syllabusTopic: "Order Statistics",
        question: "Suppose we search for the `4`-th smallest element (`1`-indexed rank `4`) in unsorted distinct array `[19, 7, 12, 3, 25, 9, 15, 21]` using QuickSelect where pivot is always the first element of the active subarray (`19`) and elements `< 19` move strictly to the left. After partitioning around pivot `19`, what is the `0`-indexed position of pivot `19` in the partitioned array?",
        answer: 5,
        explanation: "Count elements strictly less than `19`: `{7, 12, 3, 9, 15}` (`5` elements). Therefore pivot `19` lands at index `5` (`6`-th smallest), so QuickSelect narrows to the left subarray (`0..4`)."
      }
    ]
  },

  // =========================================================================
  // SET 32: Mixed All-Topics Algorithms Practice XII
  // =========================================================================
  {
    setIndex: 31,
    title: "Set 32: Mixed All-Topics Algorithms XII (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering asymptotic Big-Omega bounds, Median-of-two-sorted-arrays `O(log n)`, Dijkstra vs BFS 0-1 Shortest Path, LCS reconstruction, Subset Sum & Clique vs Independent Set.",
    checklist: [
      "Asymptotic bounds with logarithms & `O(log(m+n))` divide-and-conquer",
      "0-1 BFS / Dijkstra priority-queue edge updates & DAG DP",
      "Greedy matroid intuition, NP reductions (3-SAT -> Clique -> Vertex Cover)",
    ],
    traps: [
      "Median of two sorted arrays of size `n` each can be found in **`O(log n)`** time via binary search partition — NOT `O(n)` merge!",
      "In a graph whose edge weights are ONLY `0` or `1`, shortest paths from source `s` can be computed in **`O(V + E)`** linear time using a double-ended queue (**0-1 BFS**), beating Dijkstra's `O(E log V)`.",
    ],
    questions: [
      {
        id: "alg-s32-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Asymptotic Exponential Dominance",
        syllabusTopic: "Asymptotic Analysis",
        question: "Arrange the following functions in strictly **increasing** asymptotic order: `f1 = n^(log2 n)`, `f2 = 2^(sqrt(n))`, `f3 = n^100`, `f4 = (log2 n)^(log2 n)`.",
        options: [
          "`f4 < f3 < f1 < f2`",
          "`f3 < f4 < f1 < f2`",
          "`f4 < f1 < f3 < f2`",
          "`f3 < f1 < f4 < f2`"
        ],
        answer: 1,
        explanation: "Comparing `log2`: `log2(f3) = 100 log2 n` << `log2(f4) = (log2 n)*(log2 log2 n)` << `log2(f1) = (log2 n)^2` << `log2(f2) = sqrt(n)`. Thus the strictly increasing asymptotic order is `f3 < f4 < f1 < f2`."
      },
      {
        id: "alg-s32-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Counting Distinct Binary Trees (Catalan DP)",
        syllabusTopic: "Dynamic Programming IV",
        question: "How many structurally distinct **unlabeled binary trees** (also equal to valid matrix-chain parenthesizations of `5` matrices / `4` multiplications) exist with `4` nodes (`C_4`)?",
        answer: 14,
        explanation: "Catalan number `C_n = (2n)! / ((n + 1)! n!)`. For `n = 4`: `C_0=1, C_1=1, C_2=2, C_3=5, C_4 = 1*5 + 1*2 + 2*1 + 5*1 = 14`."
      },
      {
        id: "alg-s32-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Execution Trace",
        syllabusTopic: "Graph Shortest Paths",
        question: "Consider directed graph `{S, A, B, C, T}` with edges `S->A(2), S->B(5), A->B(1), A->C(6), B->C(2), B->T(9), C->T(3)`. Starting Dijkstra from `S`, what is the shortest distance `dist[T]`?",
        answer: 8,
        explanation: "`S->A` = `2`; `A->B` lowers `d[B]` to `2+1 = 3`; `B->C` lowers `d[C]` to `3+2 = 5`; `C->T` lowers `d[T]` to `5+3 = 8` (`< 3+9 = 12`). Shortest path `S->A->B->C->T` = `8`."
      },
      {
        id: "alg-s32-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0-1 BFS Complexity",
        syllabusTopic: "Graph Shortest Paths",
        question: "In a directed graph with `V` vertices and `E` edges where every edge has weight in `{0, 1}`, what is the tightest worst-case time complexity to find Single-Source Shortest Paths using a `deque`?",
        options: [
          "`O(V + E)`",
          "`O(E log V)`",
          "`O(V^2)`",
          "`O(V * E)`"
        ],
        answer: 0,
        explanation: "Pushing `0`-weight transitions to the front of the `deque` and `1`-weight transitions to the back keeps distances monotonic in the deque, relaxing each edge at most once in `O(V + E)` time."
      },
      {
        id: "alg-s32-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Median of Two Sorted Arrays",
        syllabusTopic: "Divide & Conquer",
        question: "Two sorted arrays `A = [1, 3, 8, 9, 15]` (`n=5`) and `B = [7, 11, 18, 19, 21, 25]` (`m=6`) are conceptually merged (`total length = 11`). What is the **median** (6th smallest element) found by `O(log(min(m,n)))` binary search?",
        answer: 11,
        explanation: "Sorted union: `[1, 3, 7, 8, 9, 11, 15, 18, 19, 21, 25]`. The `6`-th element (`0`-indexed `5`) is `11`."
      },
      {
        id: "alg-s32-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Comparison Sorting Lower Bounds & Properties",
        syllabusTopic: "Sorting & Lower Bounds",
        question: "Which of the following statements about sorting `n` elements are **TRUE**?",
        options: [
          "Any comparison-based sorting algorithm takes `Omega(n log n)` comparisons in the worst case",
          "Any comparison-based sorting algorithm takes `Omega(n log n)` comparisons in the **average** case over uniform permutations",
          "Merge Sort requires `O(1)` auxiliary extra space on contiguous arrays in its standard textbook implementation",
          "Insertion Sort takes `O(n)` time when every element is at most `k = O(1)` positions away from its sorted index"
        ],
        answer: [0, 1, 3],
        explanation: "Decision tree height `log2(n!) = Omega(n log n)` holds for both worst-case max depth and average depth (since nearly all leaves lie at depth `>= log2(n!) - O(1)`). Nearly sorted arrays with constant inversion radius run in `O(kn) = O(n)` in Insertion Sort. Standard array Merge Sort takes `Theta(n)` auxiliary array space."
      },
      {
        id: "alg-s32-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Greedy Huffman Non-Uniqueness",
        syllabusTopic: "Greedy Algorithms",
        question: "Two different optimal Huffman trees built for the same frequency vector `{f_1, ..., f_n}` (due to tie-breaking among equal node weights) MUST always agree on:",
        options: [
          "Every individual symbol's exact bit length",
          "The **minimum total weighted external path length** `sum f_i * l_i`",
          "The exact height of the tree",
          "The left-to-right bit assignment `0/1` for every symbol"
        ],
        answer: 1,
        explanation: "Tie-breaking can produce trees of different shapes and individual codeword lengths (e.g. `[1,1,1,2]` can yield lengths `[2,2,2,2]` or `[3,3,2,1]`, total `10` in both!), so ONLY the optimal weighted path cost `sum f_i * l_i` is invariant."
      },
      {
        id: "alg-s32-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Spanning Tree Kruskal Edge Rejections",
        syllabusTopic: "Minimum Spanning Trees",
        question: "A connected undirected graph has `9` vertices and `15` edges with distinct weights. Kruskal's algorithm inspects edges in strictly ascending order until the MST is complete. If the `11`-th lightest edge completes the `8`-th MST edge, how many edges did Kruskal **reject** (because they formed cycles) before stopping?",
        answer: 3,
        explanation: "Out of the first `11` lightest edges inspected, `8` were added to the MST, so `11 - 8 = 3` edges formed cycles and were rejected."
      },
      {
        id: "alg-s32-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Subset Sum Exact vs Approximation",
        syllabusTopic: "P, NP & Complexity",
        question: "Which classic reduction path proves **3-SAT** reduces to **CLIQUE** in Karp's 1972 hierarchy?",
        options: [
          "Create 1 vertex per literal occurrence, grouped by clause, connecting two vertices iff they belong to different clauses and are not negations (`x_i` and `~x_i`)",
          "Create 1 vertex per variable and connect contradictory literals",
          "Replace every clause with a complete bipartite graph `K_{3,3}`",
          "Run Dijkstra on the clause implication graph"
        ],
        answer: 0,
        explanation: "With `k` clauses of 3 literals each, a clique of size `k` exists iff we can pick one true literal per clause with no variable contradicting its negation (`(u, v) in E` iff different clauses and `u != ~v`)."
      },
      {
        id: "alg-s32-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence via Master Method With Floor",
        syllabusTopic: "Recurrence Relations",
        question: "Let `T(n) = 2 * T(n / 2) + n * log2(n)` for powers of `2`, with `T(1) = 0`. What is the exact value of `T(8)`?",
        answer: 48,
        explanation: "`T(1) = 0`; `T(2) = 2(0) + 2*1 = 2`; `T(4) = 2(2) + 4*2 = 4 + 8 = 12`; `T(8) = 2(12) + 8*3 = 24 + 24 = 48`."
      },
      {
        id: "alg-s32-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Dynamic Programming Memoization vs Tabulation",
        syllabusTopic: "Dynamic Programming Fundamentals",
        question: "When a DP recurrence has sparse reachable subproblems (many `(i, j)` states in the full table are never actually needed from the root call), which approach can visit strictly fewer states?",
        options: [
          "Bottom-up iterative tabulation over the entire `N x M` table",
          "Top-down recursion with memoization",
          "Greedy selection without caching",
          "Floyd-Warshall triple nested loop"
        ],
        answer: 1,
        explanation: "Top-down memoization evaluates states lazily on demand from the initial query, skipping unreachable subproblems, whereas bottom-up tabulation fills the full state grid."
      },
      {
        id: "alg-s32-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Common Substring (Contiguous) DP",
        syllabusTopic: "Dynamic Programming III",
        question: "What is the length of the **Longest Common Substring (contiguous)** of `A = \"ABABCDE\"` and `B = \"BABCABD\"`?",
        answer: 4,
        explanation: "Contiguous substring `\"BABC\"` occurs in `A` (`ABABCDE` indices `1..4`) and in `B` (`BABCABD` indices `0..3`), length `4`. No 5-char substring of `A` (`ABABC`, `BABCD`, `ABCDE`) appears in `B`."
      },
      {
        id: "alg-s32-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Potential Energy & Accounting Analysis",
        syllabusTopic: "Amortized Analysis",
        question: "Under the Potential Method, if `Phi(D_0) = 0` and `Phi(D_i) >= 0` for all `i`, then the sum of **amortized costs** `sum c_hat_i` over `n` operations is ALWAYS:",
        options: [
          "Strictly less than the sum of actual costs `sum c_i`",
          "An **upper bound** on the total actual cost `sum c_i` (`sum c_hat_i >= sum c_i`)",
          "Always equal to `Phi(D_n)`",
          "Unrelated to `sum c_i`"
        ],
        answer: 1,
        explanation: "Telescoping gives `sum c_hat_i = (sum c_i) + Phi(D_n) - Phi(D_0) >= sum c_i` whenever `Phi(D_n) >= Phi(D_0) = 0`. Hence total amortized cost upper-bounds total actual cost."
      },
      {
        id: "alg-s32-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · BFS Shortest Path Tree Level Count",
        syllabusTopic: "Graph Traversals",
        question: "An undirected `3`-dimensional hypercube graph `Q_3` has `8` vertices labeled `000` through `111`, with edges between vertices differing in `1` bit. Starting BFS at `000`, how many vertices lie at shortest-path distance `2` from `000`?",
        answer: 3,
        explanation: "Vertices at Hamming distance `2` from `000` have weight `2`: `{011, 101, 110}` -> `C(3, 2) = 3` vertices."
      },
      {
        id: "alg-s32-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Divide & Conquer Fast Exponentiation",
        syllabusTopic: "Divide & Conquer",
        question: "To compute `a^n mod m` (`n >= 1`) using Binary Exponentiation (Exponentiation by Squaring), which statements are true?",
        options: [
          "The number of squarings/multiplications is `Theta(log n)`",
          "If `n = 25`, `a^25` computes `a^1 -> a^2 -> a^4 -> a^8 -> a^16` via `4` squarings and multiplies the powers for set bits `{16, 8, 1}`",
          "It runs in `Theta(n)` modular multiplications in the worst case",
          "It works for any associative multiplication operation including `k x k` matrix powers"
        ],
        answer: [0, 1, 3],
        explanation: "`25 = 11001_2` takes `4` squarings (`a^2, a^4, a^8, a^16`) plus `2` multiplications (`a^16 * a^8 * a^1`), `O(log n)` total; and it generalizes directly to matrix exponentiation (e.g. Fibonacci in `O(log n)`)."
      },
      {
        id: "alg-s32-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Job Profit With Max Deadline Slot",
        syllabusTopic: "Greedy Algorithms",
        question: "Four unit-time jobs have `(deadline, profit)`: `A:(4, 20), B:(1, 10), C:(1, 40), D:(1, 30)`. What is the **maximum total profit** achievable?",
        answer: 60,
        explanation: "Only one job among `{B, C, D}` (all deadline `1`) can finish by `t = 1`: pick `C(1, 40)` in slot `[0, 1]`. Then pick `A(4, 20)` in any slot up to `4`. Total profit = `40 + 20 = 60`."
      },
      {
        id: "alg-s32-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Radix Sort Digit Requirement",
        syllabusTopic: "Linear-Time Sorting",
        question: "Why MUST the per-digit inner sort used inside LSD (Least Significant Digit) Radix Sort be **stable**?",
        options: [
          "To save `O(n)` auxiliary memory",
          "So that sorting on a more significant digit preserves the relative ordering established by less significant digits when two keys tie on the current digit",
          "Because unstable sorts take `O(n^2)` time on single digits",
          "So negative numbers sort automatically"
        ],
        answer: 1,
        explanation: "When pass `d` sorts on digit `d`, elements having the SAME digit `d` must remain ordered according to digits `0..d-1` already sorted by earlier passes — which requires stability."
      },
      {
        id: "alg-s32-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack Weight Capacity Utilization",
        syllabusTopic: "Dynamic Programming I",
        question: "Consider Subset Sum / Knapsack with item weights `{6, 3, 4, 2}` and capacity `W = 10` (values equal weights). How many distinct subsets of items achieve the maximum total value `10`?",
        answer: 1,
        explanation: "Total sum of `{6, 3, 4, 2}` is `15`, so a subset achieves `10` iff its complement sums to `5`. Among `{6, 3, 4, 2}`, only `{3, 2}` sums to `5`, so `{6, 4}` is the unique (`1`) subset summing to `10`."
      },
      {
        id: "alg-s32-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Backtracking State Space Pruning (Graph Coloring / TSP)",
        syllabusTopic: "Backtracking & Branch and Bound",
        question: "In 0/1 Knapsack solved via Branch and Bound (Best-First Search maximizing profit), how is the **upper bound** `UB` of a tree node `(level i, currentWeight w, currentProfit p)` typically computed?",
        options: [
          "By running full dynamic programming inside each node",
          "By solving the **Fractional Knapsack** relaxation on the remaining items `[i+1..n]` for remaining capacity `W - w`",
          "By summing all weights of remaining items",
          "By assuming remaining items each have weight `1`"
        ],
        answer: 1,
        explanation: "Fractional Knapsack relaxation on remaining items (sorted by `v/w` descending) computes a tight, valid upper bound `UB` in `O(n)` time (`<= max profit` achievable in that subtree) to prune dominated branches."
      },
      {
        id: "alg-s32-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · DFS Discovery & Finish Time Interval",
        syllabusTopic: "Graph Traversals",
        question: "In a DFS of a graph with `12` vertices (`1`-based timestamps starting at `1` upon first discovery, incrementing on every discovery and finish), root `r` of a connected component of size `7` is discovered at `d[r] = 3`. At what timestamp does DFS **finish** vertex `r` (`f[r]`)?",
        answer: 16,
        explanation: "A connected component of `7` vertices allocates `2 * 7 = 14` timestamps `[d[r], f[r]]`. From `d[r] = 3`, `f[r] = 3 + 14 - 1 = 16`."
      }
    ]
  },

  // =========================================================================
  // SET 33: Mixed All-Topics Algorithms Practice XIII
  // =========================================================================
  {
    setIndex: 32,
    title: "Set 33: Mixed All-Topics Algorithms XIII (Recurrences, Sorting, Greedy, DP, Graphs, Strings)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem negative-degree `f(n)`, Counting Sort bounds, Dijkstra edge weights with zero edges, Optimal BST structure, String Finite Automaton & Independent Set.",
    checklist: [
      "Master Theorem Case 1 with fractional polynomials & telescoping recurrences",
      "Sorting tradeoffs: Radix, Counting, Merge, QuickSort & HeapSort",
      "DP string alignment, Dijkstra with 0-weight edges, Finite Automata matching & NP",
    ],
    traps: [
      "`T(n) = T(n/2) + c` has `a = 1, b = 2`, so `n^(log_2 1) = n^0 = 1`. Case 2 (`k = 0`) applies directly giving `Theta(log n)`!",
      "In KMP vs Finite-Automaton string matching (`|Sigma|` alphabet size), building the full transition table takes `O(m * |Sigma|)` whereas KMP builds `pi[]` in **`O(m)`** independent of `|Sigma|`.",
    ],
    questions: [
      {
        id: "alg-s33-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Master Theorem Case 1 Exact Gap",
        syllabusTopic: "Master Theorem",
        question: "What is the tight asymptotic solution of `T(n) = 16 * T(n / 4) + n^2 / log2(n)` for `n >= 4`?",
        options: [
          "`Theta(n^2)`",
          "`Theta(n^2 / log n)`",
          "`Theta(n^2 * log log n)`",
          "`Theta(n^2 * log n)`"
        ],
        answer: 2,
        explanation: "`n^(log_4 16) = n^2`. Since `f(n) = n^2 / log n` is smaller than `n^2` by only a `log n` factor (NOT a polynomial `n^eps` factor!), Case 1 does NOT apply! Recursion tree sums level work `n^2 / (log n - 2i)` across `(1/2) log2 n` levels, yielding `Theta(n^2 log log n)`."
      },
      {
        id: "alg-s33-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Minimum Coins Exact",
        syllabusTopic: "Dynamic Programming II",
        question: "With unlimited coins of denominations `{1, 5, 7, 9}`, what is the **minimum number of coins** needed to make amount `19`?",
        answer: 3,
        explanation: "Using `9 + 5 + 5 = 19` uses `3` coins (`9 + 9 + 1 = 19` also `3`; `7 + 7 + 5 = 19` also `3`). Two coins can make at most `9 + 9 = 18 < 19`, so minimum is `3`."
      },
      {
        id: "alg-s33-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Huffman Code Length Sum Check",
        syllabusTopic: "Greedy Algorithms",
        question: "Five characters `a, b, c, d, e` occur with frequencies `10, 15, 30, 16, 29` (`sum = 100`). What is the **minimum weighted average bit length * 100** (total weighted path length) in an optimal Huffman tree?",
        answer: 225,
        explanation: "Sorted frequencies `[10, 15, 16, 29, 30]`. Merges: `(10, 15) -> 25`; `(16, 25) -> 41`; `(29, 30) -> 59`; `(41, 59) -> 100`. Weighted path sum = `25 + 41 + 59 + 100 = 225`."
      },
      {
        id: "alg-s33-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Finite Automaton vs KMP Preprocessing",
        syllabusTopic: "String Matching",
        question: "For pattern `P` of length `m` over alphabet `Sigma`, what is the preprocessing time and matching time of the **Deterministic Finite Automaton (DFA)** string matcher vs **KMP**?",
        options: [
          "DFA preprocessing `O(m^3 |Sigma|)` naive (or `O(m |Sigma|)` optimized), matching `O(n)`; KMP preprocessing `O(m)`, matching `O(n)`",
          "Both require `O(m * |Sigma|)` preprocessing and `O(n * m)` matching",
          "KMP matching takes `O(n * |Sigma|)` while DFA matching takes `O(n)`",
          "DFA cannot scan the text in a single left-to-right pass"
        ],
        answer: 0,
        explanation: "DFA precomputes all `(m + 1) * |Sigma|` transitions (`O(m |Sigma|)` with prefix link) then matches in strict `O(n)` (`1` transition per char), whereas KMP needs only `O(m)` preprocessing regardless of `|Sigma|` and `O(n)` matching."
      },
      {
        id: "alg-s33-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Shortest Path Uniqueness & Modifications",
        syllabusTopic: "Graph Shortest Paths",
        question: "Let `G = (V, E)` be a connected undirected graph with strictly positive edge weights (`w(e) > 0`). Which of the following statements are **TRUE**?",
        options: [
          "If all edge weights in `G` are distinct, the shortest path between any two vertices `s` and `t` MUST be unique",
          "If all edge weights in `G` are equal (`w(e) = c > 0`), BFS from `s` finds shortest paths to all vertices in `O(V + E)` time",
          "Doubling every edge weight preserves BOTH the MST and all Shortest Path Trees",
          "Adding a large positive constant `+M` to every edge weight preserves the MST"
        ],
        answer: [1, 2, 3],
        explanation: "Distinct edge weights guarantee a unique MST, NOT unique shortest paths (e.g. `1+4 = 2+3 = 5`!). Equal positive weights make path length proportional to hop count -> BFS solves SSSP. Scaling by `+2` preserves both MST and SSSP; adding `+M` preserves MST (all spanning trees gain `(V-1)M`)."
      },
      {
        id: "alg-s33-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSort Best-Case Exact Comparisons",
        syllabusTopic: "Comparison Sorting",
        question: "Suppose balanced QuickSort on `n = 7` distinct elements chooses the true median as pivot at every recursive partition (comparing each of the `n - 1` non-pivot elements once against the pivot per call, base case `n <= 1` does `0` comparisons). How many **total pivot comparisons** are performed?",
        answer: 10,
        explanation: "At size `7`, median splits into `(3, 3)` using `7 - 1 = 6` comparisons. Each size-`3` subproblem splits into `(1, 1)` using `3 - 1 = 2` comparisons. Total = `6 + 2 + 2 = 10`."
      },
      {
        id: "alg-s33-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · DAG Dynamic Programming vs Bellman-Ford",
        syllabusTopic: "Graph Shortest Paths",
        question: "To compute Single-Source Shortest Paths in a weighted **DAG** with negative edge weights (`V` vertices, `E` edges), which algorithm is asymptotically fastest?",
        options: [
          "Bellman-Ford (`O(VE)`)",
          "Dijkstra (`O(E log V)` — fails on negative edges)",
          "Topological Sort followed by one-pass relaxation (`O(V + E)`)",
          "Floyd-Warshall (`O(V^3)`)"
        ],
        answer: 2,
        explanation: "Because edges only point forward in topological order, relaxing outgoing edges in topological order settles every vertex's exact shortest distance (even with negative weights!) in `O(V + E)`."
      },
      {
        id: "alg-s33-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Unbounded Knapsack Maximum Value",
        syllabusTopic: "Dynamic Programming I",
        question: "In **Unbounded Knapsack** (unlimited copies of each item allowed), three item types have `(weight, value)`: `(2, 5)`, `(3, 8)`, `(5, 13)`. What is the maximum achievable value for capacity `W = 8`?",
        answer: 21,
        explanation: "`dp[0]=0, dp[2]=5, dp[3]=8, dp[4]=10, dp[5]=13, dp[6]=16` (`3+3`), `dp[7]=18` (`5+2`), `dp[8]=max(dp[6]+5=21, dp[5]+8=21, dp[3]+13=21) = 21` (`3+3+2` or `5+3`)."
      },
      {
        id: "alg-s33-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · NP-Completeness Reduction Direction Pitfall",
        syllabusTopic: "P, NP & NP-Completeness",
        question: "To prove that a new problem `X in NP` is **NP-complete**, what reduction MUST you construct from a known NP-complete problem `L` (such as `3-SAT`)?",
        options: [
          "Reduce `X` to `L` (`X <=_p L`)",
          "Reduce `L` to `X` (`L <=_p X`)",
          "Show `X` runs in `O(2^n)` via backtracking",
          "Prove `P != NP` first"
        ],
        answer: 1,
        explanation: "To prove `X` is at least as hard as `L`, you transform arbitrary instances of known NP-complete problem `L` into instances of `X` in polynomial time (`L <=_p X`). (Reducing `X` to `L` only shows `X` is no harder than `L`!)."
      },
      {
        id: "alg-s33-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Edges for Connectivity & MST",
        syllabusTopic: "Minimum Spanning Trees",
        question: "A connected undirected graph has `10` vertices. Edge weights are `{1, 2, ..., 10}` appearing once each among `10` of its edges, plus `5` more edges of weight `20`. What is the **minimum possible weight** of an MST if the `9` edges of weights `1..9` happen to be acyclic?",
        answer: 45,
        explanation: "If the `9` lightest edges `{1, 2, ..., 9}` form no cycles, Kruskal selects all `9` of them into a spanning tree of weight `sum_{i=1}^9 i = 9 * 10 / 2 = 45`."
      },
      {
        id: "alg-s33-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Queue Using Two Stacks",
        syllabusTopic: "Amortized Analysis",
        question: "A FIFO queue is implemented using two stacks (`inStack` and `outStack`). `ENQUEUE` pushes onto `inStack`; `DEQUEUE` pops from `outStack` (moving all elements from `inStack` to `outStack` only when `outStack` is empty). What is the worst-case time of a single `DEQUEUE` and the amortized time per operation over `n` ops?",
        options: [
          "Worst-case `O(1)`, Amortized `O(1)`",
          "Worst-case `O(n)`, Amortized `O(1)`",
          "Worst-case `O(n)`, Amortized `O(log n)`",
          "Worst-case `O(n)`, Amortized `O(n)`"
        ],
        answer: 1,
        explanation: "A single `DEQUEUE` can transfer up to `n` elements (`O(n)` worst case), but each element is pushed to `inStack` once, moved once, and popped once (`3` ops total -> `O(1)` amortized per operation)."
      },
      {
        id: "alg-s33-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Backtracking Graph Coloring Chromatic Number",
        syllabusTopic: "Backtracking & Graphs",
        question: "What is the **chromatic number** `chi(G)` (minimum number of colors needed to properly color vertices) of a `5`-cycle graph `C_5`?",
        answer: 3,
        explanation: "An odd cycle `C_{2k+1}` is not bipartite (`2`-colorable fails at the wrap-around edge), and `3` colors always suffice (`1 - 2 - 1 - 2 - 3`), so `chi(C_5) = 3`."
      },
      {
        id: "alg-s33-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Merge Sort Recurrence Space vs Time",
        syllabusTopic: "Comparison Sorting",
        question: "During recursive top-down **Merge Sort** on an array of size `n` (with one shared temporary array of size `n`), what is the total auxiliary space including both the temporary array and the recursion call stack?",
        options: [
          "`O(log n)`",
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n^2)`"
        ],
        answer: 1,
        explanation: "Recursion call stack takes `Theta(log n)` and the temporary merge buffer takes `Theta(n)`, so total auxiliary space is `Theta(n + log n) = Theta(n)`."
      },
      {
        id: "alg-s33-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Increasing Subsequence Length",
        syllabusTopic: "Dynamic Programming III",
        question: "What is the length of the **Longest Strictly Increasing Subsequence** in `[10, 22, 9, 33, 21, 50, 41, 60, 80]`?",
        answer: 6,
        explanation: "Subsequence `[10, 22, 33, 50, 60, 80]` (or `[10, 22, 33, 41, 60, 80]`) has length `6`. Checking `dp`: `10(1), 22(2), 9(1), 33(3), 21(2), 50(4), 41(4), 60(5), 80(6)`. Maximum = `6`."
      },
      {
        id: "alg-s33-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence & Recursion Tree Comparisons",
        syllabusTopic: "Asymptotic & Recurrences",
        question: "Which of the following recurrences (`T(1) = 1`) have solution `Theta(n)`?",
        options: [
          "`T(n) = T(n / 2) + n`",
          "`T(n) = T(n / 2) + T(n / 4) + n`",
          "`T(n) = 2 * T(n / 2) + 1`",
          "`T(n) = 2 * T(n / 2) + sqrt(n)`"
        ],
        answer: [0, 1, 2, 3],
        explanation: "All four solve to `Theta(n)`! Geometric series sums `(1 + 1/2 + ...)n = Theta(n)` and `(1 + 3/4 + ...)n = Theta(n)`; for the bottom two, `n^(log_2 2) = n^1` dominates `f(n) = 1` and `f(n) = sqrt(n)` by Master Theorem Case 1!"
      },
      {
        id: "alg-s33-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Floyd-Warshall Edge Relaxation Count",
        syllabusTopic: "All-Pairs Shortest Paths",
        question: "Consider a `4`-vertex directed graph with edges `(1->2: 1), (2->3: 2), (3->4: 3), (4->1: 4), (1->3: 10), (2->4: 10)`. What is the sum of shortest-path distances `dist[1][4] + dist[4][2]`?",
        answer: 11,
        explanation: "`dist[1][4]` via `1->2->3->4` = `1 + 2 + 3 = 6`. `dist[4][2]` via `4->1->2` = `4 + 1 = 5`. Sum = `6 + 5 = 11`."
      },
      {
        id: "alg-s33-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Greedy Coin System Failure",
        syllabusTopic: "Greedy vs DP",
        question: "A greedy coin-changing algorithm always fails to be optimal when which property fails?",
        options: [
          "Larger coins exist than target",
          "The greedy choice property fails because picking the largest coin `<= rem` can force extra smaller coins that two medium coins would avoid",
          "Coins have positive integer weights",
          "The number of denominations is `>= 3`"
        ],
        answer: 1,
        explanation: "Non-canonical coin systems (e.g. `{1, 3, 4}` for target `6`: greedy picks `4+1+1 = 3` vs optimal `3+3 = 2`) violate the greedy choice property."
      },
      {
        id: "alg-s33-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Binary Search With Duplicates Upper Bound",
        syllabusTopic: "Searching",
        question: "In `0`-indexed sorted array `A = [2, 4, 4, 4, 4, 6, 8, 8, 10]`, how many elements in `A` lie strictly in the range `[4, 8]` inclusive (`4 <= A[i] <= 8`)?",
        answer: 7,
        explanation: "Indices `1..7` hold `[4, 4, 4, 4, 6, 8, 8]`, which is `7 - 1 + 1 = 7` elements (`lower_bound(4) = 1`, `upper_bound(8) = 8`, difference `8 - 1 = 7`)."
      },
      {
        id: "alg-s33-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Topological Sort & Longest Path DP State",
        syllabusTopic: "Dynamic Programming IV",
        question: "In an unweighted Directed Acyclic Graph (DAG) with `V` vertices and `E` edges, what is the recurrence to find the length `L[u]` of the **longest directed path starting at vertex `u`**?",
        options: [
          "`L[u] = 0` if `outdeg(u) == 0`, else `1 + min_{(u, v) in E} L[v]`",
          "`L[u] = 0` if `outdeg(u) == 0`, else `1 + max_{(u, v) in E} L[v]`",
          "`L[u] = outdeg(u) + sum L[v]`",
          "`L[u] = max_{(v, u) in E} (L[v] - 1)`"
        ],
        answer: 1,
        explanation: "A longest path starting at `u` takes some outgoing edge `(u, v)` followed by a longest path starting at `v`, solved in reverse topological order in `O(V + E)`."
      },
      {
        id: "alg-s33-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Strongly Connected Components Exact Count",
        syllabusTopic: "Graph Traversals",
        question: "A directed graph on `6` vertices `{1..6}` has edges: `1->2, 2->3, 3->1, 3->4, 4->5, 5->4, 5->6`. How many **Strongly Connected Components (SCCs)** does this graph have?",
        answer: 3,
        explanation: "`{1, 2, 3}` form a directed 3-cycle (SCC 1); `{4, 5}` form a directed 2-cycle (SCC 2); `{6}` has no outgoing edges (SCC 3). Cross edges `3->4` and `5->6` are one-way. Total = `3` SCCs."
      }
    ]
  },

  // =========================================================================
  // SET 34: Mixed All-Topics Algorithms Practice XIV
  // =========================================================================
  {
    setIndex: 33,
    title: "Set 34: Mixed All-Topics Algorithms XIV (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem exponential `f(n)`, Counting Inversions via Merge Sort, Minimum Coin / Knapsack DP, Cycle Detection via Union-Find, Bellman-Ford negative cycles & KMP.",
    checklist: [
      "Recurrences via iteration, Master Theorem & recursion-tree summation",
      "Divide-and-Conquer inversion counting, closest-pair `O(n log n)` strip",
      "Greedy optimality proofs, DP table transitions, Union-Find & reductions",
    ],
    traps: [
      "Closest Pair of Points in 2D runs in **`O(n log n)`** because sorting by `y` inside the `delta`-strip checks at most **7** subsequent points per point (packing bound in a `delta x 2delta` rectangle)!",
      "Path compression + Union by Rank achieves **`O(m * alpha(n))`** amortized time over `m` disjoint-set operations, where `alpha(n) <= 4` for all practical `n`.",
    ],
    questions: [
      {
        id: "alg-s34-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Closest Pair of Points Strip Bound",
        syllabusTopic: "Divide & Conquer",
        question: "In the divide-and-conquer `O(n log n)` **Closest Pair of Points** algorithm in 2D, after splitting at median `x`-coordinate (`min_dist = delta`), how many y-sorted points ahead in the `2 * delta` strip need to be checked for each point `p`?",
        options: [
          "Up to `n / 2` points",
          "At most a **constant number** (e.g. `7` points) because at most `8` `delta`-separated points fit in a `2*delta x delta` box",
          "`O(log n)` points",
          "`O(sqrt(n))` points"
        ],
        answer: 1,
        explanation: "Every `delta/2 x delta/2` square on one side of the dividing line holds at most 1 point (`sqrt(2)/2 * delta < delta`), so a `2*delta x delta` rectangle holds at most `8` points -> at most `7` subsequent points need checking, keeping the merge step `O(n)`."
      },
      {
        id: "alg-s34-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Disjoint Set Union Connected Components",
        syllabusTopic: "Union-Find & Graphs",
        question: "Starting with `8` singleton sets `{0}, {1}, ..., {7}`, we execute `UNION(0,1)`, `UNION(2,3)`, `UNION(4,5)`, `UNION(6,7)`, `UNION(0,2)`, `UNION(4,6)`, `UNION(1,3)`. How many disjoint sets remain?",
        answer: 2,
        explanation: "`{0,1,2,3}` merge (`UNION(1,3)` is already in the same set, redundant!); `{4,5,6,7}` merge. Thus `2` disjoint sets remain (`{0,1,2,3}` and `{4,5,6,7}`)."
      },
      {
        id: "alg-s34-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Edit Distance Asymmetric Costs",
        syllabusTopic: "Dynamic Programming III",
        question: "Suppose inserting a char costs `1`, deleting costs `1`, and substituting one distinct char for another costs `2`. What is the minimum edit cost to transform `\"CAT\"` into `\"CUT\"`?",
        answer: 2,
        explanation: "Direct substitution `A -> U` costs `2`. Deleting `A` (`1`) and inserting `U` (`1`) also costs `1 + 1 = 2`. Minimum cost = `2`."
      },
      {
        id: "alg-s34-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Counting Sort Exact Space & Time",
        syllabusTopic: "Linear-Time Sorting",
        question: "When sorting `n` integers in range `[0, k]` using standard stable Counting Sort, what are the tight worst-case time and auxiliary space complexities?",
        options: [
          "Time `Theta(n + k)`, Space `Theta(n + k)`",
          "Time `Theta(n log k)`, Space `Theta(k)`",
          "Time `Theta(n * k)`, Space `Theta(n)`",
          "Time `Theta(n)`, Space `Theta(1)`"
        ],
        answer: 0,
        explanation: "Counting Sort allocates count array `C[0..k]` (`Theta(k)`) and output array `B[0..n-1]` (`Theta(n)`), scanning `A` and `C` in `Theta(n + k)` time."
      },
      {
        id: "alg-s34-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem False Traps",
        syllabusTopic: "Master Theorem",
        question: "Which of the following statements about asymptotic bounds and recurrences are **TRUE**?",
        options: [
          "If `f(n) = Theta(g(n))`, then `2^(f(n)) = Theta(2^(g(n)))` always",
          "`T(n) = 2 * T(n - 1) + 1` with `T(0) = 0` gives `T(n) = 2^n - 1 = Theta(2^n)`",
          "`sum_{i=1}^n i^k = Theta(n^(k + 1))` for any fixed integer `k >= 0`",
          "`n! = omega(2^n)` and `n! = o(n^n)`"
        ],
        answer: [1, 2, 3],
        explanation: "`2^(2n)` is NOT `O(2^n)` even though `2n = Theta(n)`! Meanwhile `T(n) = 2^n - 1`, power sum `Theta(n^(k+1))`, and `2^n << n! << n^n` (`Stirling`) are all strictly true."
      },
      {
        id: "alg-s34-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Prim's MST Weight Step Sum",
        syllabusTopic: "Minimum Spanning Trees",
        question: "An undirected graph on vertices `{A, B, C, D, E}` has edges: `A-B: 2`, `A-C: 3`, `B-C: 1`, `B-D: 4`, `C-D: 5`, `C-E: 6`, `D-E: 2`. What is the **total weight of its MST**?",
        answer: 9,
        explanation: "Kruskal sorted edges: `B-C(1)`, `A-B(2)`, `D-E(2)`, `A-C(3)` (cycle A-B-C, skipped), `B-D(4)`. Selected MST edges are `{B-C(1), A-B(2), D-E(2), B-D(4)}` -> total weight = `1 + 2 + 2 + 4 = 9`."
      },
      {
        id: "alg-s34-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Greedy Interval Partitioning (Minimum Rooms)",
        syllabusTopic: "Greedy Algorithms",
        question: "To schedule `n` lectures `[s_i, f_i)` into the **minimum number of classrooms** (Interval Partitioning), which quantity equals the exact optimal minimum number of rooms?",
        options: [
          "The length of the longest lecture",
          "The **depth** (maximum number of intervals overlapping at any single point in time)",
          "The number of disjoint cliques divided by `2`",
          "Always `ceil(n / 2)`"
        ],
        answer: 1,
        explanation: "Interval graphs are perfect: sorting lectures by start time and greedily reusing any finished room uses exactly `depth` classrooms, which is also an obvious lower bound."
      },
      {
        id: "alg-s34-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence Recursion-Tree Work",
        syllabusTopic: "Recurrence Relations",
        question: "Let `T(n) = 3 * T(n / 3) + n` with `T(1) = 1`. What is the exact value of `T(27)`?",
        answer: 108,
        explanation: "Closed form for `n = 3^k`: `T(n) = n * (1 + log_3 n)`. For `n = 27 = 3^3`: `T(3)=6`, `T(9)=27`, `T(27) = 3(27) + 27 = 108` (`27 * (1 + 3) = 108`)."
      },
      {
        id: "alg-s34-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Cycle Detection Directed vs Undirected",
        syllabusTopic: "Graph Traversals",
        question: "Why does checking \"neighbor `v` is already visited and `v != parent`\" detect cycles in an **undirected** graph DFS, yet FAILS to correctly detect cycles in a **directed** graph?",
        options: [
          "Undirected graphs have no cross edges, whereas directed graphs can reach an already-finished vertex `v` from another branch (forward/cross edge) WITHOUT forming a directed cycle",
          "Directed graphs never have back edges",
          "`v != parent` takes `O(V)` time per vertex in directed graphs",
          "DFS only visits reachable components in directed graphs"
        ],
        answer: 0,
        explanation: "In a directed DAG like `A -> B, A -> C, C -> B`, visiting `B` from `C` hits an already-finished vertex (`BLACK`), NOT an ancestor on the active recursion stack (`GRAY`). Only a back edge to an active `GRAY` ancestor proves a directed cycle."
      },
      {
        id: "alg-s34-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Weighted Path DP Grid",
        syllabusTopic: "Dynamic Programming II",
        question: "A `3 x 3` grid has cell values `row0 = [1, 3, 1]`, `row1 = [1, 5, 1]`, `row2 = [4, 2, 1]`. Moving ONLY right or down from top-left `(0,0)` to bottom-right `(2,2)`, what is the **minimum path sum** (including endpoints)?",
        answer: 7,
        explanation: "Path `(0,0)->(0,1)->(0,2)->(1,2)->(2,2)` gives `1 + 3 + 1 + 1 + 1 = 7` (check `(0,0)->(1,0)->(2,0)->(2,1)->(2,2)` = `1+1+4+2+1 = 9`; via `(1,1)` adds `5`). Minimum is `7`."
      },
      {
        id: "alg-s34-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · P vs NP Closure Properties",
        syllabusTopic: "P & NP Complexity",
        question: "Which complexity class is **provably closed under complement** unconditionally (`L in C => complement(L) in C`)?",
        options: [
          "`NP`",
          "`P`",
          "`NP-complete`",
          "`co-NP` minus `P`"
        ],
        answer: 1,
        explanation: "Running a polynomial-time decider for `L in P` and flipping its YES/NO answer decides `complement(L)` in the same deterministic polynomial time, proving `P = co-P`. (`NP = co-NP` is an open conjecture!)."
      },
      {
        id: "alg-s34-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Border Length Array",
        syllabusTopic: "String Matching",
        question: "For string `S = \"AABAAAB\"` (`1`-indexed `1..7`), compute the maximum value among all entries of its KMP prefix function `pi[1..7]` (`max_{1<=i<=7} pi[i]`).",
        answer: 3,
        explanation: "`S = A A B A A A B`: `pi = [0, 1, 0, 1, 2, 2, 3]` (`S[1..3] = AAB` matches `S[5..7] = AAB` -> `pi[7] = 3`; check `pi[6]` at `'A'`: after `'AA'`, `S[3]='B' != 'A'`, fallback `pi[2]=1`, `S[2]='A' == 'A'` -> `pi[6]=2`, then `S[3]='B' == S[7]='B'` -> `pi[7]=3`). Maximum = `3`."
      },
      {
        id: "alg-s34-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Binary vs Fibonacci Heap",
        syllabusTopic: "Graph Shortest Paths",
        question: "Why does replacing a Binary Heap with a Fibonacci Heap improve Dijkstra's worst-case complexity from `O((V + E) log V)` to `O(E + V log V)`?",
        options: [
          "Fibonacci Heap supports `EXTRACT-MIN` in `O(1)`",
          "Fibonacci Heap supports `DECREASE-KEY` in **`O(1)` amortized** time instead of `O(log V)`, reducing `|E|` edge relaxations from `O(E log V)` to `O(E)`",
          "Fibonacci Heap eliminates sorting edges in Kruskal's algorithm",
          "Fibonacci Heap removes the `O(V)` space requirement"
        ],
        answer: 1,
        explanation: "Dijkstra executes `|V|` `EXTRACT-MIN` calls (`O(V log V)`) and up to `|E|` `DECREASE-KEY` calls. `O(1)` amortized `DECREASE-KEY` makes the second term `O(E)` instead of `O(E log V)`."
      },
      {
        id: "alg-s34-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Insertion Sort Worst-Case Comparisons",
        syllabusTopic: "Elementary Sorting",
        question: "What is the exact **maximum number of key comparisons** Insertion Sort makes on an array of `12` elements in the worst case (reverse sorted)?",
        answer: 66,
        explanation: "On reverse-sorted input of length `n`, element `i` (`1..n-1`) compares against all `i` preceding elements: `1 + 2 + ... + (n - 1) = n(n - 1)/2`. For `n = 12`, `12 * 11 / 2 = 66`."
      },
      {
        id: "alg-s34-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Backtracking N-Queens & Subset Generation",
        syllabusTopic: "Backtracking",
        question: "In standard recursive Backtracking, which statements are true?",
        options: [
          "Every `n`-Queens solution on an `n x n` board corresponds to a permutation of `{1..n}` with diagonal constraints `|r_i - r_j| != |c_i - c_j|`",
          "`n`-Queens has `0` solutions for `n = 2` and `n = 3`",
          "The auxiliary recursion call-stack space for `n`-Queens is `O(n)`",
          "Backtracking guarantees polynomial `O(n^3)` worst-case running time for `n`-Queens"
        ],
        answer: [0, 1, 2],
        explanation: "Placing 1 queen per row reduces choices to column permutations without same-diagonal conflicts (`|r1-r2| != |c1-c2|`). `n=2` and `n=3` are unsolvable. Recursion depth is `n` (`O(n)` stack), while exploring the tree takes exponential worst-case time in general."
      },
      {
        id: "alg-s34-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack Profit With Multiple Choices",
        syllabusTopic: "Dynamic Programming I",
        question: "Five items have weights `[1, 2, 3, 4, 5]` and values `[2, 4, 4, 5, 7]`. With knapsack capacity `W = 6`, what is the maximum value in **0/1 Knapsack**?",
        answer: 10,
        explanation: "Optimal subset of weight `<= 6` is `{w=1, w=2, w=3}` giving weight `6` and value `2 + 4 + 4 = 10` (`{1, 5}` gives `9`; `{2, 4}` gives `9`). Max value is `10`."
      },
      {
        id: "alg-s34-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Optimal Substructure of Shortest Simple Path",
        syllabusTopic: "Shortest Paths & DP",
        question: "Consider Floyd-Warshall's DP transition `dp[k][i][j] = min(dp[k-1][i][j], dp[k-1][i][k] + dp[k-1][k][j])`. Why can Floyd-Warshall drop the first dimension `k` and update `dist[i][j]` in-place?",
        options: [
          "Because only negative edges ever change `dist[i][j]`",
          "Because in a graph with no negative cycles, no shortest simple path repeats intermediate vertex `k`, so `dist[i][k]` and `dist[k][j]` do not need vertex `k` as an intermediate node anyway",
          "Because `dist[i][k]` and `dist[k][j]` are overwritten after `dist[i][j]`",
          "Because `k` goes in reverse order from `V` down to `1`"
        ],
        answer: 1,
        explanation: "Even if `dist[i][k]` or `dist[k][j]` has already been updated in phase `k`, `dp[k][i][k] = dp[k-1][i][k]` whenever `dist[k][k] >= 0` (no negative cycle through `k`), making in-place 2D update completely valid!"
      },
      {
        id: "alg-s34-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Merge Two Sorted Runs Exact Comparisons",
        syllabusTopic: "Divide & Conquer",
        question: "What is the **worst-case maximum number of key comparisons** to merge two sorted arrays of sizes `6` and `9` using standard linear two-way merge?",
        answer: 14,
        explanation: "Standard two-way merge of sizes `m` and `n` performs at most `m + n - 1` comparisons in the worst case (when both arrays reach their last element simultaneously). `6 + 9 - 1 = 14`."
      },
      {
        id: "alg-s34-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Strassen vs Standard Multiplication Exponent",
        syllabusTopic: "Divide & Conquer",
        question: "Standard matrix multiplication has complexity `Theta(n^3)`. Strassen's algorithm reduces the `8` recursive `(n/2)x(n/2)` multiplications down to `7`, yielding asymptotic time complexity approximately:",
        options: [
          "`Theta(n^(log_2 7)) approx Theta(n^2.807)`",
          "`Theta(n^(log_7 8)) approx Theta(n^1.069)`",
          "`Theta(n^2 log n)`",
          "`Theta(n^2.5)`"
        ],
        answer: 0,
        explanation: "`T(n) = 7 T(n/2) + Theta(n^2)` falls under Master Theorem Case 1 (`n^(log_2 7) > n^2`), giving `Theta(n^(log_2 7)) approx Theta(n^2.8074)`."
      },
      {
        id: "alg-s34-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Job Deadline With Unit Time",
        syllabusTopic: "Greedy Algorithms",
        question: "Six unit-time jobs have `(deadline, profit)`: `(2, 50), (3, 15), (1, 10), (3, 30), (2, 20), (4, 5)`. What is the **maximum profit** achievable?",
        answer: 105,
        explanation: "Sorted descending by profit: `(2, 50) -> slot 2`; `(3, 30) -> slot 3`; `(2, 20) -> slot 1`; `(3, 15)` & `(1, 10)` have no open slots `<= deadline`; `(4, 5) -> slot 4`. Total profit = `50 + 30 + 20 + 5 = 105`."
      }
    ]
  },

  // =========================================================================
  // SET 35: Mixed All-Topics Algorithms Practice XV
  // =========================================================================
  {
    setIndex: 34,
    title: "Set 35: Mixed All-Topics Algorithms XV (Asymptotics, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem Case 2 log power, HeapSort build-heap `O(n)`, MST vs Shortest Path Tree difference, Matrix Chain Catalan counts, Knuth-Morris-Pratt vs Rabin-Karp & Hamiltonian Reduction.",
    checklist: [
      "`O(n)` Build-Heap proof, asymptotic log identities & Master Theorem",
      "Shortest-path tree vs MST contrast on small weighted graphs",
      "DP sequence/interval problems, string borders & NP-complete hierarchy",
    ],
    traps: [
      "Building a binary heap bottom-up via Floyd's `BUILD-MAX-HEAP` runs in **`O(n)`**, NOT `O(n log n)`, because half the nodes sit at height `0`, a quarter at height `1`, giving `sum_{h=0}^{log n} (n / 2^(h+1)) * O(h) = O(n)`!",
      "Every MST of a graph has total weight `<=` the total edge weight of ANY Shortest Path Tree (because an SPT is also a spanning tree!), yet individual shortest paths `dist_G(u,v)` need NOT lie inside the MST.",
    ],
    questions: [
      {
        id: "alg-s35-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Build-Heap Tight Complexity Proof",
        syllabusTopic: "HeapSort & Asymptotics",
        question: "What is the tight asymptotic time complexity of Floyd's bottom-up `BUILD-MAX-HEAP` on an arbitrary array of `n` elements?",
        options: [
          "`Theta(log n)`",
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n * log log n)`"
        ],
        answer: 1,
        explanation: "Bottom-up heapification performs `O(h)` work on at most `ceil(n / 2^(h+1))` nodes at height `h`. Summing `sum_{h=0}^inf h / 2^h = 2` gives `Theta(n)` total work."
      },
      {
        id: "alg-s35-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · MST vs Shortest Path Tree Weight Contrast",
        syllabusTopic: "Minimum Spanning Trees vs SSSP",
        question: "Consider an undirected triangle on `{S, A, B}` with edge weights `S-A: 5`, `S-B: 5`, `A-B: 2`. Compute `(Total weight of Shortest Path Tree from S) - (Total weight of MST)`.",
        answer: 3,
        explanation: "Shortest Path Tree from `S` uses `S-A (5)` and `S-B (5)` (since `5 <= 5+2`), total weight `5 + 5 = 10`. MST uses `A-B (2)` and either `S-A` or `S-B` (`5`), total weight `2 + 5 = 7`. Difference = `10 - 7 = 3`."
      },
      {
        id: "alg-s35-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Matrix Chain Parenthesization Ways",
        syllabusTopic: "Dynamic Programming III",
        question: "In how many distinct ways can a product of `6` matrices `A1 * A2 * A3 * A4 * A5 * A6` be fully parenthesized (`Catalan(5)`)?",
        answer: 42,
        explanation: "Number of ways to parenthesize `n` matrices is `C_{n - 1}`. For `n = 6`, `C_5 = (10!) / (6! 5!) = 42`."
      },
      {
        id: "alg-s35-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem With Exponential f(n)",
        syllabusTopic: "Recurrence Relations",
        question: "What is the tight asymptotic bound of `T(n) = 4 * T(n / 2) + n^2 * (log2 n)^3`?",
        options: [
          "`Theta(n^2 (log n)^3)`",
          "`Theta(n^2 (log n)^4)`",
          "`Theta(n^3)`",
          "`Theta(n^2 (log n)^2)`"
        ],
        answer: 1,
        explanation: "`n^(log_2 4) = n^2`. Comparing `f(n) = n^2 * log^3 n` falls cleanly into extended Master Theorem Case 2 (`k = 3`), yielding `Theta(n^2 * (log n)^(3 + 1)) = Theta(n^2 (log n)^4)`."
      },
      {
        id: "alg-s35-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Graph Traversals BFS vs DFS Properties",
        syllabusTopic: "Graph Traversals",
        question: "For an unweighted connected undirected graph `G = (V, E)` traversed from vertex `s`, which statements are **TRUE**?",
        options: [
          "Every non-tree edge in a BFS tree connects two vertices whose BFS levels differ by at most `1`",
          "Every non-tree edge in a DFS tree of an undirected graph is strictly a **back edge** (no forward or cross edges exist)",
          "Both BFS and DFS always produce the same number of tree edges (`|V| - 1`)",
          "A BFS tree is always identical to a DFS tree when vertex degrees are `<= 3`"
        ],
        answer: [0, 1, 2],
        explanation: "BFS levels cannot jump across an undirected edge by `>= 2` (since the neighbor would have been discovered at `d[u] + 1`). Undirected DFS has ONLY tree and back edges. Any spanning tree of `G` has `|V| - 1` edges."
      },
      {
        id: "alg-s35-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Huffman Total Bits",
        syllabusTopic: "Greedy Algorithms",
        question: "A text contains only `4` distinct characters `A, B, C, D` with frequencies `40, 30, 20, 10` (`total = 100` chars). What is the **minimum number of bits** required to encode the entire 100-character file using an optimal binary Huffman code?",
        answer: 190,
        explanation: "Merges: `(10, 20) -> 30`; `(30, 30) -> 60`; `(40, 60) -> 100`. Weighted path sum = `30 + 60 + 100 = 190` bits (lengths: `A:1, B:2, C:3, D:3` -> `40*1 + 30*2 + 20*3 + 10*3 = 40 + 60 + 60 + 30 = 190`)."
      },
      {
        id: "alg-s35-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Deterministic vs Randomized Algorithms",
        syllabusTopic: "Randomized Algorithms",
        question: "What distinguishes a **Las Vegas** randomized algorithm (such as Randomized QuickSort) from a **Monte Carlo** randomized algorithm?",
        options: [
          "Las Vegas may occasionally output a wrong answer with bounded probability, whereas Monte Carlo is always exact",
          "Las Vegas ALWAYS produces the exact correct output while its running time is random; Monte Carlo has fixed time bound but may err with small probability",
          "Monte Carlo algorithms never use random bits",
          "Las Vegas algorithms always run in `O(1)` worst-case time"
        ],
        answer: 1,
        explanation: "Las Vegas is always correct (`0` error probability) with random runtime (e.g., Randomized QuickSort); Monte Carlo has deterministic runtime bound with small error probability (e.g., Rabin-Karp without explicit verification, or Karger's Min-Cut)."
      },
      {
        id: "alg-s35-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSort Lomuto Partition Final Pivot Index",
        syllabusTopic: "Comparison Sorting",
        question: "Apply **Lomuto Partition** (pivot = last element `A[7] = 6`, 0-indexed) to array `A = [9, 3, 7, 1, 8, 2, 5, 6]`. At what `0`-based index does pivot `6` settle after the partition finishes?",
        answer: 4,
        explanation: "Elements strictly `<= 6` (excluding pivot at index 7): `{3, 1, 2, 5}` -> `4` elements. Thus `i` stops at `3`, swaps `A[4]` with `A[7]` (`6`), placing pivot `6` at index `4`."
      },
      {
        id: "alg-s35-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Subset Sum Approximation / FPTAS vs Strong NP-Complete",
        syllabusTopic: "P, NP & Approximation",
        question: "Which classic NP-complete problem admits a **pseudo-polynomial time DP algorithm** AND an FPTAS (is **weakly** NP-complete, NOT strongly NP-complete)?",
        options: [
          "Travelling Salesperson Problem (general asymmetric TSP)",
          "Graph 3-Coloring",
          "0/1 Knapsack / Subset Sum",
          "Maximum Clique"
        ],
        answer: 2,
        explanation: "0/1 Knapsack and Subset Sum solve in `O(n * W)` pseudo-polynomial time and yield FPTAS via value scaling, so they are weakly NP-complete (unlike TSP, Clique, 3-Coloring which remain NP-complete even with unary-bounded inputs)."
      },
      {
        id: "alg-s35-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dynamic Programming Counting Paths in DAG Grid With Obstacles",
        syllabusTopic: "Dynamic Programming II",
        question: "In a `4 x 4` grid (`rows 0..3, cols 0..3`), moving ONLY right or down from `(0, 0)` to `(3, 3)`, cell `(1, 1)` is blocked. How many distinct valid paths reach `(3, 3)`?",
        answer: 8,
        explanation: "Total unrestricted paths from `(0,0)` to `(3,3)` = `C(6, 3) = 20`. Paths passing through `(1,1)` = `C(2, 1) * C(4, 2) = 2 * 6 = 12`. Remaining valid paths avoiding `(1,1)` = `20 - 12 = 8`."
      },
      {
        id: "alg-s35-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Amortized Accounting Credit Scheme",
        syllabusTopic: "Amortized Analysis",
        question: "In the **Accounting Method** of amortized analysis, what fundamental invariant must hold at all times to prove the amortized costs validly upper-bound actual costs?",
        options: [
          "Total remaining credit in the data structure must NEVER go negative (`credit >= 0`)",
          "Every operation must have amortized cost `<= 1`",
          "Credit can become arbitrarily negative as long as the last operation pays it back",
          "Actual cost must equal amortized cost at every step"
        ],
        answer: 0,
        explanation: "Credit stored across items represents prepaid work; requiring `total_credit >= 0` after every operation guarantees `sum c_hat_i - sum c_i >= 0`, so amortized cost always bounds actual cost."
      },
      {
        id: "alg-s35-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Bitonic Subsequence DP",
        syllabusTopic: "Dynamic Programming III",
        question: "For array `A = [1, 11, 2, 10, 4, 5, 2, 1]`, what is the length of the **Longest Bitonic Subsequence** (first strictly increasing, then strictly decreasing — monotonic also allowed)?",
        answer: 6,
        explanation: "`LIS` ending at each: `[1, 2, 2, 3, 3, 4, 2, 1]`. `LDS` starting at each: `[1, 5, 2, 4, 3, 3, 2, 1]`. `max(LIS[i] + LDS[i] - 1)`: at `10` (`3+4-1=6`), at `5` (`4+3-1=6`), at `11` (`2+5-1=6`). Max length = `6` (`[1, 2, 4, 5, 2, 1]`)."
      },
      {
        id: "alg-s35-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Relaxations With Multi-Edges",
        syllabusTopic: "Graph Shortest Paths",
        question: "Suppose an undirected connected graph has parallel edges between some pairs of vertices (all positive weights). If you run Dijkstra's algorithm on the full adjacency list without removing parallel edges, what happens?",
        options: [
          "Dijkstra enters an infinite loop",
          "Dijkstra produces wrong shortest-path distances",
          "Dijkstra STILL computes exact shortest paths (`d[v]` only updates when a shorter parallel edge offers a smaller distance)",
          "Time complexity becomes exponential"
        ],
        answer: 2,
        explanation: "Relaxation `if (d[u] + w < d[v])` handles multiple parallel edges effortlessly; only the minimum-weight edge ever wins in reducing `d[v]`, preserving correctness in `O((V + E) log V)`."
      },
      {
        id: "alg-s35-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Binary Search Tree / Decision Tree Leaves",
        syllabusTopic: "Lower Bounds",
        question: "In a decision tree using 2-way comparisons (`x <= A[mid]` vs `x > A[mid]`) to locate which sorted position or insertion gap in `[A[0]..A[11]]` (`12` distinct keys) a query `x` falls into (`12` exact matches plus `13` open gaps), what is the exact total number of **distinct leaf outcomes**?",
        answer: 25,
        explanation: "A sorted array of `12` distinct elements partitions the real line into `12` equality points plus `13` open gaps `(-inf, a0), (a0, a1), ..., (a11, +inf)`, giving `12 + 13 = 25` distinct leaf outcomes."
      },
      {
        id: "alg-s35-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · MST Edge Perturbation Sensitivity",
        syllabusTopic: "Minimum Spanning Trees",
        question: "Let `T` be a unique MST of weighted graph `G`. Which edge modifications leave `T` GUARANTEED to still be an MST of the modified graph?",
        options: [
          "Decreasing the weight of an MST edge `e in T`",
          "Increasing the weight of a non-MST edge `e not in T`",
          "Increasing the weight of an MST edge `e in T`",
          "Decreasing the weight of a non-MST edge `e not in T`"
        ],
        answer: [0, 1],
        explanation: "Decreasing a tree edge `e in T` or increasing a non-tree edge `e not in T` strictly helps `T` beat every other spanning tree by at least as much as before. Increasing a tree edge or decreasing a non-tree edge can trigger a tree swap!"
      },
      {
        id: "alg-s35-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Branch & Bound TSP Reduction Matrix",
        syllabusTopic: "Backtracking & Branch and Bound",
        question: "In Little's Branch-and-Bound lower bound for asymmetric TSP, consider the `4 x 4` cost matrix (diagonal `inf`): Row0: `[inf, 10, 15, 20]`, Row1: `[10, inf, 35, 25]`, Row2: `[15, 35, inf, 30]`, Row3: `[20, 25, 30, inf]`. After reducing every row by its row minimum, then reducing every column by its column minimum, what is the **total reduction lower bound** at the root node?",
        answer: 70,
        explanation: "Row minima: `10, 10, 15, 20` (`sum = 55`). Subtracting gives `[inf,0,5,10]`, `[0,inf,25,15]`, `[0,20,inf,15]`, `[0,5,10,inf]`. Column minima: `0, 0, 5, 10` (`sum = 15`). Root lower bound = `55 + 15 = 70`."
      },
      {
        id: "alg-s35-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Selection Sort Minimum Swaps",
        syllabusTopic: "Elementary Sorting",
        question: "Which comparison sort minimizes the **worst-case number of data writes/swaps** (`O(n)` swaps regardless of input order), making it preferred when writing to EEPROM/flash memory is expensive?",
        options: [
          "Insertion Sort",
          "Selection Sort",
          "Bubble Sort",
          "Merge Sort"
        ],
        answer: 1,
        explanation: "Selection Sort performs `O(n^2)` comparisons, but performs at most **`n - 1` swaps (`O(n)` writes)** in the worst case (whereas Insertion and Bubble Sort perform `O(n^2)` writes)."
      },
      {
        id: "alg-s35-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford Edge Count in Complete Graph",
        syllabusTopic: "Graph Shortest Paths",
        question: "Suppose Bellman-Ford runs its full textbook `(V - 1)` passes over ALL directed edges of a directed complete graph (no self-loops, both directions `(u,v)` and `(v,u)` present) with `V = 6` vertices (`E = 30` directed edges). How many total individual edge-relaxation checks execute in those `(V - 1)` passes?",
        answer: 150,
        explanation: "Bellman-Ford executes `(V - 1) * E` relaxations. With `V = 6` and `E = 6 * 5 = 30`, total relaxations = `5 * 30 = 150`."
      },
      {
        id: "alg-s35-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Prefix String Border Check",
        syllabusTopic: "String Matching",
        question: "What does the value `pi[n]` (where `n` is the length of string `S`) represent in KMP preprocessing?",
        options: [
          "The length of the longest palindromic prefix of `S`",
          "The length of the longest **proper** prefix of `S` that is also a **suffix** of `S`",
          "The number of distinct characters in `S`",
          "The shortest period of `S` regardless of divisibility"
        ],
        answer: 1,
        explanation: "By definition, `pi[i]` is the length of the longest proper border (`k < i`) of `S[1..i]` that matches both its prefix and suffix."
      },
      {
        id: "alg-s35-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem Value Evaluation",
        syllabusTopic: "Recurrence Relations",
        question: "Given `T(n) = 2 * T(n / 2) + n - 1` for powers of `2`, with `T(1) = 0`, what is `T(16)`?",
        answer: 49,
        explanation: "`T(1)=0`, `T(2)=2(0)+1=1`, `T(4)=2(1)+3=5`, `T(8)=2(5)+7=17`, `T(16)=2(17)+15 = 34 + 15 = 49` (closed form `n log2 n - n + 1 = 64 - 16 + 1 = 49`)."
      }
    ]
  }
];
