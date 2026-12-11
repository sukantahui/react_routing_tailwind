// GATE CSE Algorithms Question Sets: Sets 36 to 40 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const ALG_SETS_36_TO_40 = [
  // =========================================================================
  // SET 36: Mixed All-Topics Algorithms Practice XVI
  // =========================================================================
  {
    setIndex: 35,
    title: "Set 36: Mixed All-Topics Algorithms XVI (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem fractional-power gaps, Radix vs QuickSort cache/bounds, Kruskal Union-Find path compression, Optimal Merge Tree, LCS/MCM counts & P/NP decision/optimization equivalences.",
    checklist: [
      "Asymptotics with iterated logarithms & fractional recursion bounds",
      "Comparison & non-comparison sorting, QuickSelect randomized bounds",
      "MST cycle/cut theorems, DP state transitions & NP self-reducibility",
    ],
    traps: [
      "Randomized **QuickSelect** finds the `k`-th smallest element in **`O(n)` expected** time (`Theta(n)`), yet its worst-case running time without Median-of-Medians remains `Theta(n^2)`!",
      "Checking whether a graph contains a **Cycle**, is **Bipartite**, is **Strongly Connected**, or has an **Eulerian Tour** are ALL solvable in **`O(V + E)`** linear time.",
    ],
    questions: [
      {
        id: "alg-s36-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Randomized QuickSelect Complexity",
        syllabusTopic: "Order Statistics & Randomized",
        question: "What are the **expected** and **worst-case** running times of standard Randomized QuickSelect on an unsorted array of `n` distinct elements?",
        options: [
          "Expected `Theta(n log n)`, Worst-case `Theta(n^2)`",
          "Expected `Theta(n)`, Worst-case `Theta(n^2)`",
          "Expected `Theta(n)`, Worst-case `Theta(n log n)`",
          "Expected `Theta(log n)`, Worst-case `Theta(n)`"
        ],
        answer: 1,
        explanation: "Random pivot splits reduce expected subproblem size geometrically (`E[T(n)] <= T(3n/4) + O(n) = Theta(n)`), whereas adversarial unlucky pivots shrink size by only `1` (`Theta(n^2)` worst case)."
      },
      {
        id: "alg-s36-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem Exact Evaluation",
        syllabusTopic: "Recurrence Relations",
        question: "Suppose `T(n) = 3 * T(n / 2) + n` for powers of `2`, with base `T(1) = 1`. What is the exact value of `T(8)`?",
        answer: 65,
        explanation: "`T(1) = 1`, `T(2) = 3(1) + 2 = 5`, `T(4) = 3(5) + 4 = 19`, `T(8) = 3(19) + 8 = 57 + 8 = 65`."
      },
      {
        id: "alg-s36-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Bounded DP vs Unbounded",
        syllabusTopic: "Dynamic Programming II",
        question: "In **Subset Sum** with distinct item weights `{2, 3, 5, 7, 8}`, how many distinct subsets have total weight equal to `10`?",
        answer: 3,
        explanation: "The `3` distinct subsets of `{2, 3, 5, 7, 8}` summing to `10` are `{2, 8}`, `{3, 7}`, and `{2, 3, 5}`."
      },
      {
        id: "alg-s36-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Asymptotic Logarithm Dominance",
        syllabusTopic: "Asymptotic Notations",
        question: "Which of the following asymptotic statements is **FALSE**?",
        options: [
          "`log2(n^5) = Theta(log2 n)`",
          "`n^(1 / log2 n) = Theta(1)`",
          "`(log2 n)^2 = O(n^(0.01))`",
          "`2^(2 * log2 n) = Theta(n)`"
        ],
        answer: 3,
        explanation: "`2^(2 log2 n) = (2^(log2 n))^2 = n^2`, which is `omega(n)`, NOT `Theta(n)`. Note `n^(1 / log2 n) = 2^(log2 n / log2 n) = 2^1 = Theta(1)` is TRUE!"
      },
      {
        id: "alg-s36-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Activity Selection With Setup Gap",
        syllabusTopic: "Greedy Algorithms",
        question: "Given `6` unit-value intervals `(1, 2), (3, 4), (0, 6), (5, 7), (8, 9), (5, 9)`, what is the **maximum number of mutually disjoint intervals** (`f_i <= s_j`) that can be selected?",
        answer: 4,
        explanation: "Greedy by earliest finish picks `(1,2)`, `(3,4)`, `(5,7)`, `(8,9)` -> `4` mutually disjoint intervals."
      },
      {
        id: "alg-s36-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra, Bellman-Ford & Floyd-Warshall",
        syllabusTopic: "Graph Shortest Paths",
        question: "Which of the following statements about shortest-path algorithms are **TRUE**?",
        options: [
          "Bellman-Ford always requires `Omega(V * E)` time even when shortest paths settle after `2` iterations if early termination is NOT implemented",
          "Floyd-Warshall takes `Theta(V^3)` time regardless of how sparse `E` is",
          "Running `|V|` calls of Dijkstra (`O(V E log V)`) is asymptotically faster than Floyd-Warshall (`O(V^3)`) on sparse non-negative graphs where `E = O(V)`",
          "Dijkstra's algorithm correctly detects negative-weight cycles"
        ],
        answer: [0, 1, 2],
        explanation: "Standard Bellman-Ford performs `|V|-1` passes over `E` edges (`Theta(VE)` without early stop); Floyd-Warshall always runs 3 nested loops (`Theta(V^3)`); sparse `|V|`-Dijkstra runs in `O(V^2 log V) << V^3`. Dijkstra assumes non-negative weights and cannot detect negative cycles."
      },
      {
        id: "alg-s36-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Stable Sorting Preservation",
        syllabusTopic: "Comparison Sorting",
        question: "Why does JavaScript `Array.prototype.sort` (ES2019+) and Python's `Timsort` guarantee **stability**?",
        options: [
          "They both use unstable QuickSort internally",
          "Both preserve the original relative order of elements comparing equal (`comp(a, b) == 0`), e.g. enabling multi-key sorting by secondary key first then primary key",
          "Stability eliminates comparison lower bounds making sorting `O(n)`",
          "Stable sorting always uses `O(1)` auxiliary space"
        ],
        answer: 1,
        explanation: "A stable sort guarantees equal-key records retain their input order, allowing lexicographical multi-column sorting via successive stable passes."
      },
      {
        id: "alg-s36-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Matrix Chain Cost Minimal Trace",
        syllabusTopic: "Dynamic Programming III",
        question: "Three matrices have dimensions `A1 (30 x 35)`, `A2 (35 x 15)`, `A3 (15 x 5)`. What is the **difference** `(max_cost - min_cost)` between the worst and best parenthesizations for computing `A1 * A2 * A3`?",
        answer: 10125,
        explanation: "`((A1 A2) A3)` costs `30*35*15 + 30*15*5 = 15750 + 2250 = 18000`. `(A1 (A2 A3))` costs `35*15*5 + 30*35*5 = 2625 + 5250 = 7875`. Difference = `18000 - 7875 = 10125`."
      },
      {
        id: "alg-s36-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Self-Reducibility Optimization to Decision",
        syllabusTopic: "P & NP Equivalence",
        question: "Suppose `NP = P` is discovered (so the **Decision** version of `3-SAT` or `TSP <= K` has a polynomial-time decider). Can we then also construct an actual satisfying assignment or optimal tour in polynomial time?",
        options: [
          "No, decision algorithms never help build solutions",
          "Yes, by **self-reducibility** (fixing variables or testing edges/binary-searching cost one step at a time using the polynomial decision oracle)",
          "Only if `EXP = NEXP`",
          "Only for trees, not general graphs"
        ],
        answer: 1,
        explanation: "NP-complete problems like SAT and TSP are self-reducible: binary search finds the exact optimal cost, and fixing one variable/edge per oracle call constructs the actual witness in polynomial time."
      },
      {
        id: "alg-s36-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Matching Window Shifts",
        syllabusTopic: "String Matching",
        question: "Text `T = \"ABABABABA\"` (length `9`) contains how many overlapping occurrences of pattern `P = \"ABA\"` (length `3`)?",
        answer: 4,
        explanation: "Occurrences start at `0`-based indices `0` (`ABA`), `2` (`ABA`), `4` (`ABA`), and `6` (`ABA`) -> `4` occurrences."
      },
      {
        id: "alg-s36-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Kruskal Sort Phase Bottleneck",
        syllabusTopic: "Minimum Spanning Trees",
        question: "In Kruskal's algorithm with `O(E log E)` sorting + Union-Find (`O(E alpha(V))`), if the input edges are ALREADY given sorted in non-decreasing weight order, what is the running time of Kruskal's MST construction?",
        options: [
          "`O(V^2)`",
          "`O(E log V)`",
          "`O(E * alpha(V))` (virtually linear in `E`)",
          "`O(V log V)`"
        ],
        answer: 2,
        explanation: "Skipping the `O(E log E)` sort leaves only `<= 2E` `FIND`/`UNION` operations with Union-by-Rank + Path Compression, costing `O(E * alpha(V))` amortized time."
      },
      {
        id: "alg-s36-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Potential Increment & Double-Pop",
        syllabusTopic: "Amortized Analysis",
        question: "Starting from a binary counter at `0`, if we perform `8` increments (`0 -> 8`) and define potential `Phi(x) = popcount(x)` (number of `1`-bits), what is `Phi(8) - Phi(0)`?",
        answer: 1,
        explanation: "`0` has `0` set bits (`Phi(0) = 0`), and `8 = 1000_2` has `1` set bit (`Phi(8) = 1`), so `Phi(8) - Phi(0) = 1 - 0 = 1`."
      },
      {
        id: "alg-s36-q13",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Graph Cycles, Trees & DFS",
        syllabusTopic: "Graph Traversals",
        question: "Consider an undirected simple graph `G` with `15` vertices and `15` edges. Which properties MUST hold?",
        options: [
          "`G` CANNOT be acyclic (it must contain at least one simple cycle)",
          "`G` MUST be connected",
          "Removing one appropriately chosen cycle edge makes every connected component a tree",
          "If `G` is connected, `G` has a unique cycle (`unicyclic graph`)"
        ],
        answer: [0, 3],
        explanation: "Any forest on `V = 15` vertices has at most `V - 1 = 14` edges, so `15` edges guarantees at least 1 cycle. Disconnected examples with `2` cycles exist (making connectedness and single-edge-removal tree guarantees false). Whenever `G` IS connected (`15` vertices, `15 = V` edges), `G` is unicyclic (exact 1 cycle)."
      },
      {
        id: "alg-s36-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Common Subsequence Length II",
        syllabusTopic: "Dynamic Programming III",
        question: "What is the length of the **Longest Common Subsequence (LCS)** of `X = \"ABCBDAB\"` and `Y = \"BDCABA\"`?",
        answer: 4,
        explanation: "`\"BCBA\"`, `\"BDAB\"`, and `\"BCAB\"` are valid common subsequences of length `4`. No subsequence of length `5` exists."
      },
      {
        id: "alg-s36-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Huffman Property Comparison",
        syllabusTopic: "Greedy Algorithms",
        question: "In any optimal binary Huffman tree with `n >= 2` symbols, which statement is ALWAYS true?",
        options: [
          "The two least-frequent symbols MUST sit at equal maximum depth and can be chosen as siblings",
          "Every internal node has exactly `1` or `2` children",
          "The most frequent symbol ALWAYS has codeword length `1`",
          "Every leaf always lies at depth `ceil(log2 n)`"
        ],
        answer: 0,
        explanation: "Every Huffman tree is a **full** binary tree (0 or 2 children per node), and by the exchange lemma there exists an optimal tree where the two smallest frequencies are siblings at maximum depth. Note the highest frequency need NOT have length 1 (e.g. uniform `[25, 25, 25, 25]` gives length `2` for all!)."
      },
      {
        id: "alg-s36-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Divide & Conquer Binary Search Rotated Array",
        syllabusTopic: "Divide & Conquer",
        question: "Using modified binary search on sorted rotated distinct array `[15, 18, 2, 3, 6, 12]` (`0`-indexed `0..5`), at what `0`-based index is the minimum element `2` located?",
        answer: 2,
        explanation: "Index `0 -> 15`, `1 -> 18`, `2 -> 2`. Minimum element `2` is at index `2` (rotation count = `2`), found in `O(log n)` comparisons."
      },
      {
        id: "alg-s36-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Backtracking vs Dynamic Programming Overlap",
        syllabusTopic: "Dynamic Programming Fundamentals",
        question: "Which essential condition justifies replacing exhaustive Backtracking with Dynamic Programming?",
        options: [
          "Absence of optimal substructure",
          "**Overlapping subproblems** combined with **optimal substructure**",
          "Graph contains negative-weight cycles",
          "Alphabet size exceeds `n`"
        ],
        answer: 1,
        explanation: "DP saves exponential redundant recomputation when recursive subproblems overlap repeatedly while subproblem optima compose cleanly (optimal substructure)."
      },
      {
        id: "alg-s36-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Topological Sort / Critical Path DAG",
        syllabusTopic: "Graph Shortest Paths & DAG",
        question: "A project DAG has tasks `A(dur 3) -> B(dur 4) -> D(dur 2)` and `A(dur 3) -> C(dur 6) -> D(dur 2)`. What is the minimum total time (length of **critical longest path**) to finish all tasks from start of `A` through end of `D`?",
        answer: 11,
        explanation: "Two paths: `A->B->D` takes `3 + 4 + 2 = 9`; `A->C->D` takes `3 + 6 + 2 = 11`. Critical path takes `max(9, 11) = 11`."
      },
      {
        id: "alg-s36-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSort Randomized Comparisons Constant",
        syllabusTopic: "Comparison Sorting",
        question: "What is the exact expected number of comparisons `C(n)` made by Randomized QuickSort asymptotically as `n -> inf`?",
        options: [
          "`~ 0.5 n log2 n`",
          "`~ 1.0 n log2 n`",
          "`~ 1.386 n log2 n` (`2 n ln n`)",
          "`~ 2.5 n log2 n`"
        ],
        answer: 2,
        explanation: "Randomized QuickSort performs `sum_{i<j} 2/(j-i+1) approx 2 n ln n = (2 ln 2) n log2 n approx 1.386 n log2 n` comparisons on average (within ~39% of Merge Sort)."
      },
      {
        id: "alg-s36-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack Equal Weights Count",
        syllabusTopic: "Dynamic Programming I",
        question: "Four items have `(weight, value)`: `(3, 20)`, `(4, 30)`, `(5, 40)`, `(6, 50)`. For knapsack capacity `W = 9`, what is the maximum achievable **0/1 Knapsack value**?",
        answer: 70,
        explanation: "Possible combinations within weight `9`: `{3, 6}` -> `w=9, v = 20 + 50 = 70`; `{4, 5}` -> `w=9, v = 30 + 40 = 70`; `{3, 4}` -> `v=50`; `{3, 5}` -> `v=60`. Max value = `70`."
      }
    ]
  },

  // =========================================================================
  // SET 37: Mixed All-Topics Algorithms Practice XVII
  // =========================================================================
  {
    setIndex: 36,
    title: "Set 37: Mixed All-Topics Algorithms XVII (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Akra-Bazzi uneven splits, ShellSort / Counting Sort properties, Prim's cut optimality, Palindrome Partitioning DP, Floyd-Warshall transitive closure & Clique/Vertex Cover bounds.",
    checklist: [
      "Asymptotic bounds, Akra-Bazzi `p`-equation & Master Theorem variations",
      "Sorting stability, in-place constraints & linear-time lower bounds",
      "Greedy MST/scheduling, DP intervals & graph/string reductions",
    ],
    traps: [
      "Transitive closure of a directed graph (`reachability[i][j]`) is computed by **Warshall's algorithm** in `O(V^3)` time using bitwise OR/AND optimization (`O(V^3 / w)` with word bitsets).",
      "For `(n/2)`-split `T(n) = T(n/5) + T(7n/10) + n` (Median-of-Medians QuickSelect!), `(1/5)^1 + (7/10)^1 = 9/10 < 1`, so level costs decrease geometrically giving **`O(n)`**!",
    ],
    questions: [
      {
        id: "alg-s37-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Median-of-Medians Recurrence Proof",
        syllabusTopic: "Deterministic Selection",
        question: "What is the tight asymptotic solution of the Blum-Floyd-Pratt-Rivest-Tarjan recurrence `T(n) = T(floor(n / 5)) + T(floor(7n / 10)) + c * n`?",
        options: [
          "`Theta(log n)`",
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n^2)`"
        ],
        answer: 1,
        explanation: "Because `n/5 + 7n/10 = 9n/10 < n`, work decreases by at least `1/10` per recursion level (`sum (9/10)^i cn = 10 cn`), solving strictly to `Theta(n)`."
      },
      {
        id: "alg-s37-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Palindrome Partitioning Minimum Cuts DP",
        syllabusTopic: "Dynamic Programming III",
        question: "For string `S = \"ABACDC\"` (length `6`), what is the **minimum number of cuts** needed so that every resulting substring piece is a palindrome?",
        answer: 1,
        explanation: "Split after index `2`: `\"ABA\" | \"CDC\"`. Both `\"ABA\"` and `\"CDC\"` are palindromes (`\"ABACDC\"` itself is not), so `1` cut suffices!"
      },
      {
        id: "alg-s37-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Fractional Knapsack Ratio Tie",
        syllabusTopic: "Greedy Algorithms",
        question: "Three divisible items have `(weight, value)`: `(15, 45)`, `(10, 40)`, `(25, 50)`. With knapsack capacity `W = 30`, what is the maximum **Fractional Knapsack** value?",
        answer: 95,
        explanation: "Value/weight ratios: `10->40 (4.0)`, `15->45 (3.0)`, `25->50 (2.0)`. Take all `(10, 40)` (`rem=20`), all `(15, 45)` (`rem=5`), and `5/25` of `(25, 50)` = `10`. Total = `40 + 45 + 10 = 95`."
      },
      {
        id: "alg-s37-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Optimal Substructure vs DP",
        syllabusTopic: "Greedy vs DP",
        question: "Consider solving the **Longest Path in a weighted DAG** vs **Minimum Spanning Tree**: which statement is accurate?",
        options: [
          "MST can be solved greedily (`Kruskal/Prim`), whereas DAG Longest Path requires DP in reverse/forward topological order (greedy heavy-edge fails)",
          "Both are solved optimally by Kruskal's greedy edge selection",
          "DAG Longest Path is NP-complete, while MST is in `P`",
          "Both require `O(V^3)` Floyd-Warshall"
        ],
        answer: 0,
        explanation: "Greedy heaviest outgoing edge from source can lead into a dead end in a DAG (missing a longer path down a lighter first edge), so DAG Longest Path needs topological DP `O(V + E)`, while MST is a matroid solved greedily."
      },
      {
        id: "alg-s37-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Radix Sort vs QuickSort vs Counting Sort",
        syllabusTopic: "Sorting Algorithms",
        question: "Which of the following statements about sorting algorithms are **TRUE**?",
        options: [
          "Counting Sort does NOT compare keys against each other, bypassing the `Omega(n log n)` comparison lower bound",
          "HeapSort uses `O(1)` auxiliary space (excluding input array) and runs in `O(n log n)` worst-case time",
          "Merge Sort's average-case and worst-case time complexities are both `Theta(n log n)`",
          "QuickSort runs in `O(n)` worst-case time if the array contains only `2` distinct values (`0` and `1`)"
        ],
        answer: [0, 1, 2],
        explanation: "Counting Sort relies on integer key indexing rather than key-to-key comparisons. HeapSort is strictly in-place `O(1)` extra memory with `O(n log n)` worst case. Merge Sort always splits in half (`Theta(n log n)`). Standard `2`-way QuickSort without equal-key partitioning can hit `Theta(n^2)` worst case even on binary inputs."
      },
      {
        id: "alg-s37-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Shortest Path With Multiple Ties",
        syllabusTopic: "Graph Shortest Paths",
        question: "In an undirected weighted graph on `{1, 2, 3, 4}` with edges `(1,2): 3`, `(1,3): 6`, `(2,3): 2`, `(2,4): 7`, `(3,4): 4`, what is the sum of shortest-path distances from vertex `1` to all other vertices (`dist[2] + dist[3] + dist[4]`)?",
        answer: 17,
        explanation: "`dist[1]=0`; `dist[2]=3` (`1-2`); `dist[3]=3+2=5` (`1-2-3`); `dist[4]=5+4=9` (`1-2-3-4`, better than `3+7=10`). Sum = `3 + 5 + 9 = 17`."
      },
      {
        id: "alg-s37-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Transitive Closure Complexity",
        syllabusTopic: "Graph Algorithms",
        question: "Given the `n x n` boolean adjacency matrix of a directed graph `G`, **Warshall's algorithm** computes its transitive closure matrix (`reach[i][j] = 1` iff a directed path exists from `i` to `j`) in time:",
        options: [
          "`O(n)`",
          "`O(n^2)`",
          "`O(n^3)`",
          "`O(2^n)`"
        ],
        answer: 2,
        explanation: "Warshall's algorithm iterates `k = 1..n`, `i = 1..n`, `j = 1..n`, setting `reach[i][j] |= (reach[i][k] & reach[k][j])` in `Theta(n^3)` time."
      },
      {
        id: "alg-s37-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Huffman Tree Number of Internal Nodes",
        syllabusTopic: "Greedy Algorithms",
        question: "An optimal binary Huffman tree is built for `25` distinct symbols (none having frequency `0`). How many **edges** (total branches) exist in this Huffman tree?",
        answer: 48,
        explanation: "A full binary tree with `L = 25` leaves has `L - 1 = 24` internal nodes, hence `N = 25 + 24 = 49` total nodes and `N - 1 = 48` edges."
      },
      {
        id: "alg-s37-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · 3-SAT vs 2-SAT vs Horn-SAT",
        syllabusTopic: "P, NP & SAT Variants",
        question: "Which satisfiability variant is **NP-complete** while the others are solvable in polynomial time?",
        options: [
          "`2-SAT`",
          "`Horn-SAT` (at most 1 positive literal per clause)",
          "`3-SAT`",
          "`XOR-SAT` (linear equations over `GF(2)`)"
        ],
        answer: 2,
        explanation: "`2-SAT` solves via SCC (`O(V+E)`), `Horn-SAT` via unit propagation (`O(N)`), and `XOR-SAT` via Gaussian elimination over `GF(2)` (`O(N^3)`). Only `3-SAT` is NP-complete."
      },
      {
        id: "alg-s37-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem Value Calculation",
        syllabusTopic: "Recurrence Relations",
        question: "Define `T(n) = 2 * T(n / 4) + sqrt(n)` for `n = 4^k` with `T(1) = 1`. What is the exact value of `T(16)`?",
        answer: 12,
        explanation: "`T(1) = 1`; `T(4) = 2(1) + 2 = 4`; `T(16) = 2(4) + 4 = 12` (falls in Master Theorem Case 2 giving `Theta(sqrt(n) * log n)`)."
      },
      {
        id: "alg-s37-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · DFS Topological Order Guarantee",
        syllabusTopic: "Graph Traversals",
        question: "Using DFS on a DAG `G`, how do you obtain a valid **topological ordering** in `O(V + E)` time?",
        options: [
          "Order vertices by **increasing** discovery time `disc[u]`",
          "Order vertices by **decreasing** finish time `finish[u]`",
          "Order vertices by **increasing** finish time `finish[u]`",
          "Order vertices by BFS level order"
        ],
        answer: 1,
        explanation: "For every directed edge `(u, v)` in a DAG, `finish[u] > finish[v]` (no back edges exist), so ordering vertices by **decreasing finish time** ensures `u` precedes `v`."
      },
      {
        id: "alg-s37-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Maximum Clique Complement Identity",
        syllabusTopic: "Graph Theory & NP",
        question: "An undirected graph `G` has `7` vertices and its largest **Independent Set** has size `3`. What is the size of the largest **Clique** in the complement graph `G_bar`?",
        answer: 3,
        explanation: "A subset `S` is an Independent Set in `G` iff every pair in `S` is non-adjacent in `G`, i.e., adjacent in `G_bar` (a Clique in `G_bar`). Thus `alpha(G) = omega(G_bar) = 3`."
      },
      {
        id: "alg-s37-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Worst-Case Text Scan Pointer",
        syllabusTopic: "String Matching",
        question: "During the text-scanning loop of KMP (`i` iterates `0..n-1` over `T`), how many times can the text index `i` move **backward** (decrement)?",
        options: [
          "Up to `m` times per mismatch",
          "Zero times — `i` NEVER moves backward in KMP",
          "Up to `log m` times",
          "`n / m` times"
        ],
        answer: 1,
        explanation: "KMP's core advantage is that `i` only advances forward through `T` without ever backing up, adjusting only pattern index `j = pi[j - 1]` on mismatch in `O(n)` total time."
      },
      {
        id: "alg-s37-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Edit Distance Between Two Permutations",
        syllabusTopic: "Dynamic Programming III",
        question: "Using unit cost `1` per insert/delete/replace, what is the minimum Edit Distance between `\"ALGO\"` and `\"GOAL\"`?",
        answer: 4,
        explanation: "Turning `\"ALGO\"` into `\"GOAL\"` (`LCS = \"GO\"`, length `2`) requires deleting `A` (`1`), deleting `L` (`1`), inserting `A` (`1`), and inserting `L` (`1`) — or `4` single-character edits minimum."
      },
      {
        id: "alg-s37-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Potential Method Design",
        syllabusTopic: "Amortized Analysis",
        question: "When constructing a valid Potential Function `Phi(D_i)` for amortized analysis starting from empty structure `D_0`, which conditions MUST hold?",
        options: [
          "`Phi(D_0) = 0` and `Phi(D_i) >= 0` for all reachable states `D_i` (or `Phi(D_i) >= Phi(D_0)`)",
          "Amortized cost equals `actual_cost + (Phi(D_i) - Phi(D_{i-1}))`",
          "`Phi(D_i)` MUST increase on every operation",
          "When an expensive `O(n)` rebuild happens, `Phi` drops steeply (`Delta Phi << 0`) to cancel most of the actual cost"
        ],
        answer: [0, 1, 3],
        explanation: "`Phi` stores potential during cheap ops (`Delta Phi > 0`) and **decreases** steeply (`Delta Phi < 0`) during expensive ops (like table doubling or multipop) so `c_i + Delta Phi` stays small."
      },
      {
        id: "alg-s37-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Kruskal Forest Components Remaining",
        syllabusTopic: "Minimum Spanning Trees",
        question: "A graph has `10` vertices. Kruskal's algorithm runs ONLY its first `6` successful edge additions (no failed cycle checks counted, i.e., `6` edges added to the forest `F`). How many **connected components** exist in the forest `F`?",
        answer: 4,
        explanation: "Each added acyclic edge reduces connected components by `1`. Starting from `10` components, `6` edges leave `10 - 6 = 4` connected components."
      },
      {
        id: "alg-s37-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Binary Search Invariant & Overflow Bug",
        syllabusTopic: "Divide & Conquer",
        question: "Why does `mid = low + (high - low) / 2` avoid a classic bug present in `mid = (low + high) / 2` in 32-bit C/Java implementations?",
        options: [
          "It runs twice as fast in hardware",
          "When `low + high > INT_MAX`, `(low + high)` overflows to negative, whereas `(high - low)` never overflows for `0 <= low <= high <= INT_MAX`",
          "`(low + high) / 2` gives wrong values when arrays have odd length",
          "`low + (high - low) / 2` sorts the array automatically"
        ],
        answer: 1,
        explanation: "Computing `low + ((high - low) >> 1)` prevents signed 32-bit integer addition overflow on large indices (`>= 2^30`)."
      },
      {
        id: "alg-s37-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recursive Branch & Bound / Backtracking Permutation Leaves",
        syllabusTopic: "Backtracking",
        question: "Consider generating all permutations of `{1, 2, 3, 4, 5}` using backtracking, pruned immediately whenever `perm[0]` is odd (`perm[0] in {1, 3, 5}`). How many **valid permutations** reach the base case?",
        answer: 48,
        explanation: "Only even first elements (`2` choices: `2` or `4`) survive level `0`. Remaining `4` positions permute freely in `4! = 24` ways. Total leaves reached = `2 * 24 = 48`."
      },
      {
        id: "alg-s37-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Prim's Algorithm Edge-Weight Negative Shift",
        syllabusTopic: "Minimum Spanning Trees",
        question: "If every edge weight `w(e)` in a connected graph `G` is transformed via `w'(e) = w(e) + 1000`, which statement is **TRUE**?",
        options: [
          "Every MST of `G` under `w` remains an MST of `G` under `w'`",
          "The Shortest Path Tree from source `s` always remains unchanged",
          "Prim's algorithm changes which edges it chooses first",
          "Kruskal's algorithm requires Bellman-Ford after shifting"
        ],
        answer: 0,
        explanation: "Every spanning tree has exactly `V - 1` edges, so shifting all weights by `+1000` adds identically `(V - 1)*1000` to every spanning tree's cost, preserving MSTs (and edge weight ordering!), while shortest paths CAN change due to hop counts."
      },
      {
        id: "alg-s37-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Increasing Subsequence Sum DP",
        syllabusTopic: "Dynamic Programming III",
        question: "In array `A = [1, 101, 2, 3, 100, 4, 5]`, what is the **Maximum Sum Increasing Subsequence** (strictly increasing subsequence maximizing the sum of its elements)?",
        answer: 106,
        explanation: "Increasing subsequence `[1, 2, 3, 100]` has sum `1 + 2 + 3 + 100 = 106` (beating `[1, 101]` = `102` and `[1, 2, 3, 4, 5]` = `15`)."
      }
    ]
  },

  // =========================================================================
  // SET 38: Mixed All-Topics Algorithms Practice XVIII
  // =========================================================================
  {
    setIndex: 37,
    title: "Set 38: Mixed All-Topics Algorithms XVIII (Recurrences, D&C, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem `O`/`Theta` distinctions, Binary Exponentiation mod steps, Fractional vs 0/1 Knapsack gap, Floyd-Warshall path reconstruction, String Z-array & TSP/Subset Sum NP.",
    checklist: [
      "Asymptotic functions comparison (`log* n`, iterated logs, polynomials)",
      "Greedy exchange arguments & tight comparison sorting counts",
      "DP parent pointers, string Z-values, graph matchings & NP hierarchy",
    ],
    traps: [
      "In **Floyd-Warshall**, reconstructing the actual shortest path requires updating `next[i][j] = next[i][k]` (or `pred[i][j] = pred[k][j]`) ONLY when `dist[i][k] + dist[k][j] < dist[i][j]`!",
      "Every graph problem in **`P`** (`2-SAT`, `Eulerian Cycle`, `MST`, `Shortest Path without neg cycles`, `Maximum Bipartite Matching`) still trivially belongs to **`NP`** (`P subseteq NP`).",
    ],
    questions: [
      {
        id: "alg-s38-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Master Theorem With `T(n/2) + n log n` Already Known",
        syllabusTopic: "Asymptotic Notations",
        question: "Which function grows **asymptotically SLOWER** than ALL others (`smallest growth rate`) as `n -> inf`?",
        options: [
          "`log2(n)`",
          "`log2(log2 n)`",
          "`(log2 n)^(0.5)`",
          "`n^(0.001)`"
        ],
        answer: 1,
        explanation: "`log(log n) << sqrt(log n) << log n << n^(0.001)` because `log u` grows strictly slower than `u^(0.5)` for `u = log2 n -> inf`."
      },
      {
        id: "alg-s38-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Z-Function Exact Sum",
        syllabusTopic: "String Matching",
        question: "For string `S = \"ABABABA\"` (`0`-indexed `0..6`, length `7`), let `Z[i]` (`i >= 1`) be the length of the longest substring starting at `i` that is also a prefix of `S` (take `Z[0] = 0`). Compute `Z[1] + Z[2] + Z[3] + Z[4] + Z[5] + Z[6]`.",
        answer: 9,
        explanation: "`S = A B A B A B A`: `Z[1]=0`, `Z[2]=5` (`ABABA`), `Z[3]=0`, `Z[4]=3` (`ABA`), `Z[5]=0`, `Z[6]=1` (`A`). Sum = `0 + 5 + 0 + 3 + 0 + 1 = 9`."
      },
      {
        id: "alg-s38-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Job Deadline Scheduling Count",
        syllabusTopic: "Greedy Algorithms",
        question: "Five unit-time jobs arrive at `t = 0` with deadlines `[2, 1, 2, 1, 3]` and profits `[100, 19, 27, 25, 15]`. What is the **maximum achievable profit**?",
        answer: 142,
        explanation: "Greedy descending profit: `(2, 100)->slot 2`; `(2, 27)->slot 1`; `(1, 25)` & `(1, 19)` missed (`slot 1` full); `(3, 15)->slot 3`. Total = `100 + 27 + 15 = 142`."
      },
      {
        id: "alg-s38-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bipartite Matching vs Max Flow Complexity",
        syllabusTopic: "Graph Algorithms",
        question: "In an unweighted bipartite graph `G = (L U R, E)` with `V` vertices and `E` edges, the **Hopcroft-Karp** algorithm finds a Maximum Cardinality Matching in worst-case time:",
        options: [
          "`O(E * sqrt(V))`",
          "`O(V^3)`",
          "`O(V * E^2)`",
          "`O(2^V)`"
        ],
        answer: 0,
        explanation: "Hopcroft-Karp finds maximal vertex-disjoint sets of shortest augmenting paths per BFS/DFS phase (`O(sqrt(V))` phases x `O(E)` work), achieving `O(E * sqrt(V))`."
      },
      {
        id: "alg-s38-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Comparison Sort Swap & Inversion Facts",
        syllabusTopic: "Sorting & Inversions",
        question: "Let `A` be a permutation of `{1, 2, ..., n}` with `I(A)` inversions. Which statements are **TRUE**?",
        options: [
          "The maximum possible number of inversions is `n(n - 1) / 2` (for reverse-sorted `[n, n-1, ..., 1]`)",
          "Any sorting algorithm that ONLY swaps **adjacent** elements requires at least `I(A)` swaps",
          "Insertion Sort ALWAYS runs in `Theta(n + I(A))` time on `A`",
          "Reversing `A` produces `n^2 - I(A)` inversions"
        ],
        answer: [0, 1, 2],
        explanation: "Total pairs is `C(n, 2) = n(n-1)/2`. Each adjacent swap fixes at most `1` inversion, proving the `I(A)` lower bound. Insertion Sort shifts exactly `I(A)` elements in `Theta(n + I(A))` time. Reversing `A` yields `C(n, 2) - I(A)` inversions, NOT `n^2 - I(A)`."
      },
      {
        id: "alg-s38-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford Relaxations & Negative Cycle",
        syllabusTopic: "Graph Shortest Paths",
        question: "A directed graph on `4` vertices `{0, 1, 2, 3}` has edges `0->1 (1)`, `1->2 (-1)`, `2->3 (-1)`, `3->0 (-1)`. Starting Bellman-Ford from source `0`, what is the total weight of the negative cycle `0 -> 1 -> 2 -> 3 -> 0`?",
        answer: -2,
        explanation: "`1 + (-1) + (-1) + (-1) = -2`, so every traversal around `0->1->2->3->0` reduces path distance by `2`."
      },
      {
        id: "alg-s38-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Greedy Huffman Ties & Depth",
        syllabusTopic: "Greedy Algorithms",
        question: "In fixed-length binary encoding of `20` distinct symbols vs optimal Huffman encoding when frequencies are strictly equal `[1, 1, ..., 1]`, what is true about the resulting codeword lengths?",
        options: [
          "Fixed-length uses `5` bits per symbol, while Huffman uses `4` or `5` bits (`4` for `12` symbols and `5` for `8` symbols)",
          "Both use strictly `5` bits for every symbol",
          "Huffman compresses uniform frequencies down to `3` bits each",
          "Huffman produces a degenerate chain of height `19`"
        ],
        answer: 0,
        explanation: "With `20` equal frequencies (`2^4 = 16 < 20 <= 32`), a minimal weighted tree puts `12` leaves at depth `4` and `8` leaves at depth `5` (`12*2^(-4) + 8*2^(-5) = 3/4 + 1/4 = 1`, Kraft equality!)."
      },
      {
        id: "alg-s38-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack With Value Limit",
        syllabusTopic: "Dynamic Programming I",
        question: "Four items have `(weight, value)`: `(4, 7), (2, 3), (3, 5), (5, 8)`. For capacity `W = 7`, what is the maximum achievable **0/1 Knapsack** value?",
        answer: 12,
        explanation: "Items `{w=4, v=7}` and `{w=3, v=5}` total weight `7` and value `7 + 5 = 12` (`{2, 5}` gives `3+8 = 11`; `{2, 4}` gives `10`). Max value = `12`."
      },
      {
        id: "alg-s38-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Merge Sort Inversion Split Recursion",
        syllabusTopic: "Divide & Conquer",
        question: "Using Merge Sort to count inversions in an array of `n` numbers takes what worst-case time complexity?",
        options: [
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n^2)`",
          "`Theta(log n)`"
        ],
        answer: 1,
        explanation: "During merge, whenever `R[j] < L[i]`, we add `(mid - i + 1)` cross-inversions in `O(1)` time, keeping total work `T(n) = 2T(n/2) + Theta(n) = Theta(n log n)`."
      },
      {
        id: "alg-s38-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Matrix Chain Cost For 4 Uniform Matrices",
        syllabusTopic: "Dynamic Programming III",
        question: "Suppose `4` matrices have dimensions `A1(2x10), A2(10x2), A3(2x10), A4(10x2)`. What is the **minimum number of scalar multiplications** to compute `A1 * A2 * A3 * A4`?",
        answer: 88,
        explanation: "Parenthesizing `(A1 A2)(A3 A4)` yields `A1 A2` (`2x2`, cost `2*10*2 = 40`), `A3 A4` (`2x2`, cost `2*10*2 = 40`), and `(2x2)*(2x2)` (`2*2*2 = 8`), for minimum total cost `40 + 40 + 8 = 88` (beating `((A1 A2)A3)A4` = `120` and `(A1(A2 A3))A4` = `248`)."
      },
      {
        id: "alg-s38-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · NP-Complete Graph Coloring & SAT",
        syllabusTopic: "P, NP & Reductions",
        question: "If a polynomial-time algorithm existed for `3-COLORING`, which of the following would follow immediately?",
        options: [
          "`P = NP`",
          "`P = PSPACE`",
          "`NP != co-NP`",
          "All problems become decidable (even the Halting Problem)"
        ],
        answer: 0,
        explanation: "Because `3-COLORING` is NP-complete, solving it in polynomial time collapses the entire class `NP` into `P` (`P = NP`), though Halting remains undecidable and `P = PSPACE` wouldn't automatically follow."
      },
      {
        id: "alg-s38-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · MST Prim's Key Update Trace",
        syllabusTopic: "Minimum Spanning Trees",
        question: "An undirected complete graph `K_4` on `{1, 2, 3, 4}` has edge weight `w(i, j) = i * j` for `i != j`. What is the **total weight of its MST**?",
        answer: 9,
        explanation: "Connecting `{2, 3, 4}` cheaply to `1` via star edges `(1,2)=2, (1,3)=3, (1,4)=4` gives weight `2 + 3 + 4 = 9`. All edges not incident to `1` have weights `2*3=6, 2*4=8, 3*4=12 > 4`, so the star at `1` is the unique MST of weight `9`."
      },
      {
        id: "alg-s38-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Splay / Multipop Aggregate Method",
        syllabusTopic: "Amortized Analysis",
        question: "Suppose `n` operations run on a data structure where the `i`-th operation (`i = 1..n`) costs `c_i = i` whenever `i` is a power of `2`, and `c_i = 1` otherwise. What is the **amortized cost per operation**?",
        options: [
          "`O(1)`",
          "`O(log n)`",
          "`O(sqrt(n))`",
          "`O(n)`"
        ],
        answer: 0,
        explanation: "Total actual cost is `< n + sum_{k=0}^{floor(log2 n)} 2^k < n + 2n = 3n = O(n)`. Dividing total cost by `n` operations yields `O(1)` amortized cost per operation."
      },
      {
        id: "alg-s38-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Binary Exponentiation Multiplications Count",
        syllabusTopic: "Divide & Conquer",
        question: "Consider standard iterative Binary Exponentiation computing `x^15` with `res = 1, base = x, exp = 15`: `while (exp > 0) { if (exp & 1) res *= base; exp >>= 1; if (exp > 0) base *= base; }`. How many total `*=` multiplications execute?",
        answer: 7,
        explanation: "Trace `exp = 15 (1111_2)`: iter1 (`res*=base`, `exp=7`, `base*=base`: `2`), iter2 (`res*=base`, `exp=3`, `base*=base`: `2`), iter3 (`res*=base`, `exp=1`, `base*=base`: `2`), iter4 (`res*=base`, `exp=0`, skips squaring: `1`). Total = `2 + 2 + 2 + 1 = 7` multiplications."
      },
      {
        id: "alg-s38-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dynamic Programming DAG / Longest Path",
        syllabusTopic: "Dynamic Programming Fundamentals",
        question: "Which of the following problems can be solved in **polynomial time** using Dynamic Programming?",
        options: [
          "Longest Simple Path in a general undirected cyclic graph",
          "Longest Directed Path in a Directed Acyclic Graph (DAG)",
          "Matrix Chain Multiplication",
          "Longest Common Subsequence of two fixed-length strings"
        ],
        answer: [1, 2, 3],
        explanation: "DAG Longest Path (`O(V+E)`), Matrix Chain (`O(n^3)`), and 2-string LCS (`O(nm)`) all run in polynomial time. Longest Simple Path in general cyclic graphs is NP-hard."
      },
      {
        id: "alg-s38-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence Substitution Exact Value",
        syllabusTopic: "Recurrence Relations",
        question: "Given `T(n) = T(n - 1) + n` for `n >= 1` and `T(0) = 5`, what is `T(10)`?",
        answer: 60,
        explanation: "`T(10) = T(0) + (1 + 2 + ... + 10) = 5 + 55 = 60`."
      },
      {
        id: "alg-s38-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · BFS Shortest Unweighted Cycle Length (Girth)",
        syllabusTopic: "Graph Traversals",
        question: "To find the length of the **shortest cycle (girth)** in an unweighted undirected graph `G = (V, E)`, what complexity does running BFS from each vertex `v in V` achieve?",
        options: [
          "`O(V + E)`",
          "`O(V * (V + E))`",
          "`O(V^3)` only",
          "`O(2^V)`"
        ],
        answer: 1,
        explanation: "One BFS from `s` takes `O(V + E)` and finds the shortest cycle passing through `s` (whenever a non-parent visited neighbor is encountered); repeating across all `V` vertices takes `O(V * (V + E))`."
      },
      {
        id: "alg-s38-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Minimum Ways vs Min Coins",
        syllabusTopic: "Dynamic Programming II",
        question: "Given unlimited coins of `{1, 3, 4}`, what is the **minimum number of coins** needed to form value `6`?",
        answer: 2,
        explanation: "Greedy picks `4 + 1 + 1` (`3` coins), whereas optimal DP picks `3 + 3 = 6` using `2` coins."
      },
      {
        id: "alg-s38-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dual-Pivot QuickSort vs Merge Sort Locality",
        syllabusTopic: "Comparison Sorting",
        question: "Why is tuned QuickSort typically faster in wall-clock runtime on large in-memory arrays than standard Merge Sort despite worse asymptotic worst case?",
        options: [
          "QuickSort makes fewer comparisons in every case",
          "QuickSort sorts **in-place** with sequential cache-friendly partitioning and tiny constant factors, avoiding `Theta(n)` auxiliary buffer allocation and copying",
          "Merge Sort has `Theta(n^2)` average case",
          "QuickSort is stable without extra memory"
        ],
        answer: 1,
        explanation: "QuickSort operates in-place (`O(log n)` stack), enjoys high spatial cache locality during linear array scans, and avoids extra `Theta(n)` heap copy overhead."
      },
      {
        id: "alg-s38-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Huffman Total Merge Weight",
        syllabusTopic: "Greedy Algorithms",
        question: "Six characters have frequencies `[2, 3, 5, 7, 11, 13]` (`sum = 41`). What is the **minimum total weighted path length** `sum f_i * l_i` of an optimal binary Huffman code?",
        answer: 97,
        explanation: "Merges: `(2,3)->5`; `{5, 5, 7, 11, 13}` -> `(5,5)->10`; `{7, 10, 11, 13}` -> `(7,10)->17`; `{11, 13, 17}` -> `(11,13)->24`; `(17,24)->41`. Total = `5 + 10 + 17 + 24 + 41 = 97`."
      }
    ]
  },

  // =========================================================================
  // SET 39: Mixed All-Topics Algorithms Practice XIX
  // =========================================================================
  {
    setIndex: 38,
    title: "Set 39: Mixed All-Topics Algorithms XIX (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem Case 1/2/3 boundaries, HeapSort swaps/extracts, Shortest Path DAG count, Rod Cutting ties, Tarjan SCC discovery/low & NP-Hard vs NP-Complete.",
    checklist: [
      "Master Theorem exact cases & logarithmic polynomial ratios",
      "Sorting lower bounds, QuickSelect & linear-time Bucket/Counting sorts",
      "DP path counting, Floyd-Warshall, SCC/Bridges & NP hardness distinctions",
    ],
    traps: [
      "A problem that is **NP-hard** does NOT have to lie inside `NP` (for example, the Halting Problem and Minimum TSP Optimization are NP-hard yet Halting is undecidable -> NOT NP-complete!).",
      "HeapSort requires `O(n)` to build the heap plus `O(n log n)` for `(n - 1)` `EXTRACT-MAX` calls, taking `Theta(n log n)` in **ALL cases** (best, average, and worst — when elements are distinct!).",
    ],
    questions: [
      {
        id: "alg-s39-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · NP-Hard Without Membership in NP",
        syllabusTopic: "P, NP & NP-Completeness",
        question: "Which statement correctly describes the relationship between **NP-complete** and **NP-hard**?",
        options: [
          "Every NP-hard problem is NP-complete",
          "Every NP-complete problem is NP-hard (specifically, `NP-complete = NP intersect NP-hard`), whereas an NP-hard problem need NOT even be decidable",
          "NP-hard problems are strictly easier than NP-complete problems",
          "No optimization problem can be NP-hard"
        ],
        answer: 1,
        explanation: "A problem `H` is NP-hard if every `L in NP` reduces to `H`. Adding `H in NP` makes `H` NP-complete. Thus `Halting Problem` is NP-hard (`SAT <=_p HALT`), NOT NP-complete."
      },
      {
        id: "alg-s39-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Shortest Path Count in Weighted DAG",
        syllabusTopic: "Graph Shortest Paths & DP",
        question: "Consider DAG `{1, 2, 3, 4}` with directed edges: `1->2 (2)`, `1->3 (3)`, `2->4 (4)`, `3->4 (3)`, `2->3 (1)`. How many distinct **shortest paths** (all achieving minimum weight) exist from `1` to `4`?",
        answer: 3,
        explanation: "Three distinct paths `1->4` tie at optimal total cost `6`: `1->2->4` (`2+4=6`), `1->3->4` (`3+3=6`), and `1->2->3->4` (`2+1+3=6`). Hence `3` shortest paths exist."
      },
      {
        id: "alg-s39-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSort Partition Comparisons Bound",
        syllabusTopic: "Comparison Sorting",
        question: "In deterministic `O(n log n)` Merge Sort on an array of `n = 8` elements, let `T(n) = 2 T(n / 2) + (n - 1)` be the worst-case number of comparisons (`T(1) = 0`). What is `T(8)`?",
        answer: 17,
        explanation: "`T(1) = 0`; `T(2) = 2(0) + 1 = 1`; `T(4) = 2(1) + 3 = 5`; `T(8) = 2(5) + 7 = 17`."
      },
      {
        id: "alg-s39-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · HeapSort Best/Worst Complexity",
        syllabusTopic: "Comparison Sorting",
        question: "What are the **best-case** and **worst-case** time complexities of HeapSort on `n` distinct elements?",
        options: [
          "Best `Theta(n)`, Worst `Theta(n log n)`",
          "Best `Theta(n log n)`, Worst `Theta(n log n)`",
          "Best `Theta(n log n)`, Worst `Theta(n^2)`",
          "Best `Theta(n)`, Worst `Theta(n^2)`"
        ],
        answer: 1,
        explanation: "When all `n` keys are distinct, extracting `(n - 1)` elements puts small elements at the root that sift near the bottom of height `log i`, making even the best case `Theta(n log n)` (`Theta(n)` happens only if all keys are equal!)."
      },
      {
        id: "alg-s39-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy vs Dynamic Programming Properties",
        syllabusTopic: "Algorithm Paradigms",
        question: "Which problems are solved **optimally** by a classic Greedy algorithm in polynomial time?",
        options: [
          "Minimum Spanning Tree (Kruskal / Prim)",
          "Single-Source Shortest Paths with non-negative weights (Dijkstra)",
          "0/1 Knapsack with arbitrary positive integer weights and values",
          "Optimal Prefix Code construction (Huffman)"
        ],
        answer: [0, 1, 3],
        explanation: "MST, non-negative Dijkstra, and Huffman codes all obey the greedy choice property; 0/1 Knapsack requires DP (or exponential search) because greedy by value/weight can fill capacity suboptimally."
      },
      {
        id: "alg-s39-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Ordered Permutations vs Combinations",
        syllabusTopic: "Dynamic Programming II",
        question: "Using unlimited dice rolls / steps from `{1, 2, 3}`, how many **ordered sequences** sum to `5` (order DOES matter, e.g., `1+4` isn't valid, `2+3` and `3+2` count as 2 separate sequences)?",
        answer: 13,
        explanation: "Tribonacci recurrence `f(0)=1, f(1)=1, f(2)=2, f(3)=4, f(4)=7, f(5)=4+7+2 = 13`."
      },
      {
        id: "alg-s39-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Asymptotic Equivalence Verification",
        syllabusTopic: "Asymptotic Notations",
        question: "Suppose `f(n) = n * sin(n)` and `g(n) = n`. Which statement holds?",
        options: [
          "`f(n) = O(g(n))` ONLY (neither `Omega(g(n))` nor `Theta(g(n))`)",
          "`f(n) = Theta(g(n))`",
          "`f(n) = Omega(g(n))`",
          "`|f(n)| = o(g(n))`"
        ],
        answer: 0,
        explanation: "Since `|n sin(n)| <= 1 * n`, `f(n) = O(n)` (or `|f|` bounded by `n`), whereas `sin(n)` passes arbitrarily close to `0` repeatedly so `n sin(n)` is NOT `Omega(n)`."
      },
      {
        id: "alg-s39-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Topological Sort Total Possible Edge Count",
        syllabusTopic: "Graph Theory & DAG",
        question: "What is the **maximum number of directed edges** possible in a Directed Acyclic Graph (DAG) with `8` vertices (no self-loops or duplicate parallel edges)?",
        answer: 28,
        explanation: "In a DAG with fixed topological ordering `v_1, ..., v_8`, edges can only go forward `(v_i -> v_j)` with `i < j`, giving `C(8, 2) = 8 * 7 / 2 = 28` edges."
      },
      {
        id: "alg-s39-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem Case 1 Identification",
        syllabusTopic: "Master Theorem",
        question: "For `T(n) = 9 * T(n / 3) + n * sqrt(n)`, what is the tight asymptotic growth of `T(n)`?",
        options: [
          "`Theta(n^(1.5))`",
          "`Theta(n^(1.5) * log n)`",
          "`Theta(n^2)`",
          "`Theta(n^2 * log n)`"
        ],
        answer: 2,
        explanation: "`n^(log_3 9) = n^2`. Comparing `f(n) = n^(1.5) = O(n^(2 - 0.5))` places it in Master Theorem Case 1 -> `T(n) = Theta(n^2)`."
      },
      {
        id: "alg-s39-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Maximum Activity Selection Count",
        syllabusTopic: "Greedy Algorithms",
        question: "Activities `(s, f)`: `(0, 3), (1, 5), (2, 4), (3, 6), (5, 7), (6, 8), (7, 9)`. Selecting mutually non-overlapping activities `(f_i <= s_j)`, what is the **maximum number of activities** that can be scheduled?",
        answer: 3,
        explanation: "Sorted by earliest finish: `(0, 3)` (`f=3`), `(3, 6)` (`f=6`), `(6, 8)` (`f=8`). Alternative chain `(2, 4)->(5, 7)->(7, 9)` also has length `3`. No `4` compatible activities exist, so max = `3`."
      },
      {
        id: "alg-s39-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Floyd-Warshall vs Dijkstra Applicability",
        syllabusTopic: "Graph Shortest Paths",
        question: "In which situation does **Floyd-Warshall** work accurately whereas running `|V|` instances of **Dijkstra** FAILS?",
        options: [
          "Disconnected undirected graphs with positive weights",
          "Graphs containing **negative-weight edges** (with NO negative-weight cycles)",
          "Complete graphs `K_n` with equal weights",
          "Directed Acyclic Graphs with all positive weights"
        ],
        answer: 1,
        explanation: "Floyd-Warshall's DP handles negative edge weights seamlessly (as long as there are no negative cycles), whereas Dijkstra can finalize incorrect distances on negative edges."
      },
      {
        id: "alg-s39-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Common Subsequence Dynamic Table",
        syllabusTopic: "Dynamic Programming III",
        question: "What is the length of the **Longest Common Subsequence (LCS)** of strings `A = \"STONE\"` and `B = \"LONGEST\"`?",
        answer: 3,
        explanation: "Subsequence `\"ONE\"` (indices `2,3,4` in `STONE` and `1,2,4` in `LONGEST`) has length `3`. Checking others: `L` absent in `STONE`; remaining letters `{S, T, O, N, E}` match in `LONGEST` (`O, N, E` in order, `S, T` appear after `E` -> max `3`)."
      },
      {
        id: "alg-s39-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Potential Method Table Shrink/Grow",
        syllabusTopic: "Amortized Analysis",
        question: "A dynamic table **doubles** size when `num == cap` (`100%` full) and **halves** size only when `num <= cap / 4` (`25%` full). Why does halving at `1/4` capacity instead of `1/2` preserve `O(1)` amortized time for mixed `INSERT`/`DELETE`?",
        options: [
          "Because `cap / 4` uses less memory",
          "Because halving at `1/4` leaves the array **half-full (`50%`)** immediately after shrinking, preventing an adversary from oscillating between expand and shrink on alternating `INSERT`/`DELETE` steps",
          "Because doubling never happens after deletion",
          "Because `DELETE` takes `O(n)` amortized anyway"
        ],
        answer: 1,
        explanation: "If shrinking triggered at `50%`, alternating `INSERT`/`DELETE` right around the boundary would trigger `Theta(n)` resize copies on every operation (`Theta(n)` amortized). Waiting until `25%` guarantees `>= n/4` deletions or `>= n/2` insertions before the next resize (`O(1)` amortized)."
      },
      {
        id: "alg-s39-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Backtracking Graph Coloring `K_{3,3}`",
        syllabusTopic: "Backtracking & Graphs",
        question: "What is the **chromatic number** (minimum vertex colors so adjacent vertices differ) of complete bipartite graph `K_{3, 3}`?",
        answer: 2,
        explanation: "Every bipartite graph (with at least one edge) has chromatic number exactly `2`."
      },
      {
        id: "alg-s39-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Prim & Kruskal Equivalence on Tied Weights",
        syllabusTopic: "Minimum Spanning Trees",
        question: "Suppose an undirected connected graph has several edges sharing the SAME weight (`ties exist`). Which statements are **TRUE**?",
        options: [
          "The graph may have multiple distinct Minimum Spanning Trees",
          "Prim's algorithm and Kruskal's algorithm are STILL guaranteed to produce trees of the exact same **minimum total weight**",
          "Kruskal's algorithm can generate EVERY possible MST of the graph under an appropriate tie-breaking sort order of equal-weight edges",
          "Prim's algorithm may output a non-minimal spanning tree when ties exist"
        ],
        answer: [0, 1, 2],
        explanation: "Both Prim and Kruskal always output a minimum-weight spanning tree (`same total weight`), and Kruskal can reach every MST under suitable equal-weight tie-breaking."
      },
      {
        id: "alg-s39-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Border Length Compute",
        syllabusTopic: "String Matching",
        question: "For string `P = \"ABCABCAB\"` (`1`-indexed `1..8`), what is `pi[8]` (length of longest proper prefix of `P` that is also a suffix of `P`)?",
        answer: 5,
        explanation: "Prefix `\"ABCAB\"` (`P[1..5]`) equals suffix `\"ABCAB\"` (`P[4..8]`), giving `pi[8] = 5`."
      },
      {
        id: "alg-s39-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Radix Sort Complexity Dependence on Bits",
        syllabusTopic: "Linear-Time Sorting",
        question: "To sort `n` `b`-bit integers using Radix Sort with radix `2^r` (where `r <= b`), what is the running time?",
        options: [
          "`Theta((b / r) * (n + 2^r))`",
          "`Theta(b * n * 2^r)`",
          "`Theta(n log b)`",
          "`Theta(2^b + n)`"
        ],
        answer: 0,
        explanation: "There are `ceil(b / r)` digits, each sorted by Counting Sort over `2^r` buckets in `Theta(n + 2^r)` time; choosing `r approx log2 n` gives `Theta((b / log n) * n)`."
      },
      {
        id: "alg-s39-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Rod Cutting Equal-Cost Tie Count",
        syllabusTopic: "Dynamic Programming II",
        question: "A rod of length `4` has prices `p[1]=1, p[2]=5, p[3]=8, p[4]=9`. What is the **maximum revenue** obtainable?",
        answer: 10,
        explanation: "Cutting into `2 + 2` yields `p[2] + p[2] = 5 + 5 = 10` (`4` gives `9`; `3+1` gives `8+1 = 9`). Max revenue = `10`."
      },
      {
        id: "alg-s39-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · NP-Complete Reduction `VERTEX-COVER -> DOMINATING-SET`",
        syllabusTopic: "P, NP & Reductions",
        question: "To decide if problem `Y` can be solved in polynomial time assuming `X` is **NP-complete** and `Y <=_p X` (`Y` reduces to `X`), what can we validly conclude?",
        options: [
          "`Y` must be NP-complete",
          "`Y` is NO harder than `X` (it could be in `P`, or NP-intermediate, or NP-complete)",
          "`Y` is strictly outside NP",
          "`X` is in `P`"
        ],
        answer: 1,
        explanation: "`Y <=_p X` gives only an UPPER bound on `Y`'s hardness (`Y` is at most as hard as `X` — e.g. `SORTING <=_p 3-SAT`!). Proving hardness requires `X <=_p Y`."
      },
      {
        id: "alg-s39-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · DFS Ancestor Condition Timestamp",
        syllabusTopic: "Graph Traversals",
        question: "In a DFS of a graph, vertex `u` has `[disc[u], finish[u]] = [2, 11]` and vertex `v` has `disc[v] = 4`. If `v` is a proper **descendant** of `u` in the DFS forest and `v`'s subtree contains `2` vertices total (`v` and one child), what is `finish[v]`?",
        answer: 7,
        explanation: "Parenthesis Theorem + subtree timestamp span: a subtree of size `2` uses `2 * 2 = 4` timestamps `[4, 5, 6, 7]`, so `finish[v] = 7` (strictly nested inside `[2, 11]`)."
      }
    ]
  },

  // =========================================================================
  // SET 40: Mixed All-Topics Algorithms Practice XX (Grand Full-Syllabus Mock)
  // =========================================================================
  {
    setIndex: 39,
    title: "Set 40: Mixed All-Topics Algorithms XX (Grand Full-Syllabus Mock)",
    subtitle: "Grand 20-question full-syllabus GATE Algorithms capstone mixing tricky Master Theorem gaps, QuickSort/MergeSort invariants, Greedy exchange arguments, Knapsack/MCM/LCS DP, Dijkstra/Bellman-Ford/Floyd-Warshall, SCC/Bridges, KMP, Amortized & P/NP.",
    checklist: [
      "Complete mastery of GATE Subject 5 Modules 1–7 (Algorithms)",
      "Multi-concept synthesis across Sorting, Greedy, DP, Graphs & Strings",
      "NP-completeness reductions, amortized potential proofs & GATE MSQ/NAT precision",
    ],
    traps: [
      "Before finalizing NAT answers on GATE mocks, double-check 0- vs 1-indexing (KMP `pi`, array indices), half-open `[s, f)` intervals, and whether ties or negative weights change the invariant.",
      "Always check Master Theorem's `log_b a` vs `f(n)` **both polynomially AND for regularity**: logarithmic factors lie in Case 2 (`n^(log_b a) log^k n` -> `+1` log power) or non-Master gaps (`n / log n` -> `log log n`).",
    ],
    questions: [
      {
        id: "alg-s40-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · Asymptotic & Recurrence Benchmark",
        syllabusTopic: "Master Theorem",
        question: "What is the tight asymptotic solution of `T(n) = 2 * T(n / 4) + sqrt(n) * log2(n)` (`T(1) = 1`)?",
        options: [
          "`Theta(sqrt(n))`",
          "`Theta(sqrt(n) * log n)`",
          "`Theta(sqrt(n) * (log n)^2)`",
          "`Theta(n)`"
        ],
        answer: 2,
        explanation: "`n^(log_4 2) = n^(1/2) = sqrt(n)`. Comparing `f(n) = sqrt(n) * log^1 n` matches extended Master Theorem Case 2 (`k = 1`), giving `Theta(sqrt(n) * (log n)^2)`."
      },
      {
        id: "alg-s40-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Optimal Merge / Huffman Combined Cost",
        syllabusTopic: "Greedy Algorithms",
        question: "Five sorted lists have lengths `[4, 8, 12, 15, 20]`. What is the **minimum total number of comparisons** in the worst case (assuming merging lists of lengths `a` and `b` uses `a + b - 1` comparisons) to merge all five lists into one sorted list?",
        answer: 126,
        explanation: "Optimal merge order pairs shortest lists: `(4+8->12`, cost `11`); `(12+12->24`, cost `23`); `(15+20->35`, cost `34`); `(24+35->59`, cost `58`). Total comparisons = `11 + 23 + 34 + 58 = 126`."
      },
      {
        id: "alg-s40-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Matrix Chain Multiplication Grand Problem",
        syllabusTopic: "Dynamic Programming III",
        question: "Four matrices have dimensions `A1(2x5), A2(5x4), A3(4x6), A4(6x2)`. What is the **minimum number of scalar multiplications** to compute `A1 * A2 * A3 * A4`?",
        answer: 104,
        explanation: "Across the `5` parenthesizations of `(2, 5, 4, 6, 2)`: `(A1 A2)(A3 A4)` gives `2*5*4 + 4*6*2 + 2*4*2 = 40 + 48 + 16 = 104`, beating `A1(A2(A3 A4))` (`48 + 40 + 20 = 108`), `((A1 A2)A3)A4` (`112`), `(A1(A2 A3))A4` (`204`), and `A1((A2 A3)A4)` (`204`). Minimal cost = `104`."
      },
      {
        id: "alg-s40-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Dijkstra Shortest Path With Cycle",
        syllabusTopic: "Graph Shortest Paths",
        question: "Which statement explains why **Dijkstra's algorithm** terminates correctly on graphs with **positive-weight cycles**, yet Bellman-Ford can still fail (detect cycles) ONLY on **negative-weight cycles**?",
        options: [
          "Positive cycles strictly increase path length so Dijkstra never improves an already-popped vertex by traversing a positive cycle",
          "Dijkstra explicitly skips any edge closing a cycle using a Disjoint Set",
          "Bellman-Ford ignores all cycles completely",
          "Positive cycles do not exist in directed graphs"
        ],
        answer: 0,
        explanation: "Since all edge weights are `>= 0`, traversing a cycle can never yield a strictly shorter distance, preserving the greedy invariant `dist[u]` finalized at extraction."
      },
      {
        id: "alg-s40-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Grand Mock · All-Algorithms Asymptotic Master Check",
        syllabusTopic: "Algorithm Complexity Overview",
        question: "Which worst-case time complexities for classic GATE algorithms are **TRUE**?",
        options: [
          "Kruskal MST (edge-list input): `O(E log V)`",
          "Floyd-Warshall APSP: `Theta(V^3)`",
          "KMP Pattern Search (`P` length `m`, `T` length `n`): `Theta(n + m)`",
          "Deterministic `O(n)` Median-of-Medians Selection: `O(n log n)`"
        ],
        answer: [0, 1, 2],
        explanation: "Kruskal sorts `E <= V^2` edges (`O(E log E) = O(E log V)`), Floyd-Warshall runs `Theta(V^3)`, KMP runs `Theta(n + m)`, and Median-of-Medians Selection runs strictly in **`O(n)`** linear worst-case time!"
      },
      {
        id: "alg-s40-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · 0/1 Knapsack Optimal Value",
        syllabusTopic: "Dynamic Programming I",
        question: "Five items have `(weight, value)`: `(2, 6), (2, 10), (3, 12), (4, 14), (5, 16)`. With knapsack capacity `W = 7`, what is the maximum achievable **0/1 Knapsack value**?",
        answer: 28,
        explanation: "Check `{w=2(10), w=2(6), w=3(12)}` -> total weight `2 + 2 + 3 = 7`, value = `10 + 6 + 12 = 28`! Compare `{2(10), 5(16)} = 26`; `{3(12), 4(14)} = 26`; `{2(10), 4(14)} = 24`. Maximum = `28`."
      },
      {
        id: "alg-s40-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · Comparison Sort Tightness",
        syllabusTopic: "Sorting & Lower Bounds",
        question: "Why does Radix Sort on `n` integers in `[0, n^2 - 1]` NOT violate the `Omega(n log n)` sorting lower bound?",
        options: [
          "Because `n log n` only applies to Merge Sort",
          "Because Radix Sort inspects numeric digit representations / memory addresses (`Omega(log n)` bits per key in base `n`) rather than restricted 2-element comparisons only",
          "Because `[0, n^2 - 1]` has fewer than `n` elements",
          "Because Radix Sort actually takes `Omega(n log n)` comparisons inside Counting Sort"
        ],
        answer: 1,
        explanation: "The `Omega(n log n)` bound strictly holds in the **comparison decision tree model** (`a < b`); non-comparison sorts extract radix digits/bits via direct array indexing."
      },
      {
        id: "alg-s40-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Tarjan Bridge & Cut Vertex Count",
        syllabusTopic: "Graph Traversals",
        question: "Consider an undirected graph formed by a central square cycle `1 - 2 - 3 - 4 - 1` plus two pending leaf edges `(2, 5)` and `(4, 6)` (`6` vertices, `6` edges). How many **articulation points (cut vertices)** does this graph have?",
        answer: 2,
        explanation: "Removing vertex `2` disconnects leaf `5`, and removing vertex `4` disconnects leaf `6`. Removing `1`, `3`, `5`, or `6` leaves the rest connected. Thus there are `2` articulation points (`{2, 4}`)."
      },
      {
        id: "alg-s40-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · QuickSort Inversion & Swap Proof",
        syllabusTopic: "Comparison Sorting",
        question: "During `PARTITION` in QuickSort, an unsorted array of `100` distinct elements runs **faster** if which invariant holds cleanly inside Lomuto/Hoare partition?",
        options: [
          "Every swap eliminates at least `2` inversions",
          "Each partition pass makes `Theta(n)` single linear comparisons and places the pivot at its final sorted rank (Lomuto) or guarantees `<= pivot` and `>= pivot` halves (Hoare)",
          "Pivot moves randomly even after recursion finishes",
          "No comparisons are performed against the pivot"
        ],
        answer: 1,
        explanation: "Partition divides elements around the pivot in `Theta(n)` linear comparisons, shrinking both subproblems recursively."
      },
      {
        id: "alg-s40-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Edit Distance Final Challenge",
        syllabusTopic: "Dynamic Programming III",
        question: "Using unit cost `1` per insert/delete/replace, what is the minimum Edit Distance between `\"KITTEN\"` and `\"SITTING\"`?",
        answer: 3,
        explanation: "Replace `K -> S` (`1`), replace `E -> I` (`1`), insert `G` at the end (`1`). Total = `3` edits (`KITTEN -> SITTEN -> SITTIN -> SITTING`)."
      },
      {
        id: "alg-s40-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · MST Uniqueness Under Equal Edge Addition",
        syllabusTopic: "Minimum Spanning Trees",
        question: "Suppose `G` has a **unique** MST `T`, and edge `e_new` is added between two non-adjacent vertices `u, v`. When does `e_new` enter the new MST?",
        options: [
          "Never",
          "Always",
          "Whenever `w(e_new)` is strictly smaller than the **maximum** weight edge on the unique path between `u` and `v` in `T`",
          "Whenever `w(e_new)` is smaller than the minimum weight edge in `T`"
        ],
        answer: 2,
        explanation: "Adding `e_new` creates a unique cycle `C` formed by `e_new` and the `u-v` path in `T`; by the Cut/Cycle Property, `e_new` replaces the heaviest edge `e_max` on that `u-v` path iff `w(e_new) < w(e_max)`."
      },
      {
        id: "alg-s40-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Bellman-Ford Worst-Case Distance Propagation",
        syllabusTopic: "Graph Shortest Paths",
        question: "A directed path `1 -> 2 -> 3 -> 4 -> 5 -> 6` has edges `(i -> i+1)` each of weight `3`. Bellman-Ford relaxes edges in REVERSE order `(5->6), (4->5), (3->4), (2->3), (1->2)` inside each iteration (`dist[1]=0`, others `inf`). What is `dist[4]` immediately after **3 full iterations** complete?",
        answer: 9,
        explanation: "Reverse relaxation propagates one hop per full iteration: after iter `1`, `dist[2]=3`; iter `2`, `dist[3]=6`; iter `3`, `dist[4]=9` (while `dist[5], dist[6]` are still `inf`)."
      },
      {
        id: "alg-s40-q13",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · P vs NP If `P = NP` Consequence",
        syllabusTopic: "P, NP & NP-Completeness",
        question: "Which of the following consequences would follow immediately if someone proves `P = NP`?",
        options: [
          "`NP = co-NP`",
          "The Halting Problem becomes solvable in polynomial time",
          "Every problem in `EXP` can be solved in `O(n^2)` time",
          "`TSP` still requires `Omega(2^n)` worst-case time"
        ],
        answer: 0,
        explanation: "Since `P = co-P`, if `P = NP` then `co-NP = co-P = P = NP`, collapsing the polynomial hierarchy completely to `P`."
      },
      {
        id: "alg-s40-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Fractional vs 0/1 Knapsack Profit Difference",
        syllabusTopic: "Greedy vs DP",
        question: "Items `(weight, value)` are `(3, 30), (4, 28), (5, 35)`. For knapsack capacity `W = 6`, compute the integer difference `OPT_Fractional - OPT_01` between optimal Fractional Knapsack value and optimal 0/1 Knapsack value.",
        answer: 16,
        explanation: "Value/weight ratios: `10, 7, 7`. Fractional Knapsack picks `(3, 30)` + `3` units of `(4, 28)` (`3 * 7 = 21`), earning `51`. In 0/1 Knapsack (`W = 6`), no two items fit (`3+4=7 > 6`), so best single item is `(5, 35)`. Difference = `51 - 35 = 16`."
      },
      {
        id: "alg-s40-q15",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Grand Mock · Graph Algorithms Complexity Synthesis",
        syllabusTopic: "Graph Algorithms",
        question: "Which graph algorithms run in **`O(V + E)`** linear time?",
        options: [
          "Testing whether an undirected graph is bipartite via BFS",
          "Topological sorting of a DAG using Kahn's or DFS algorithm",
          "Finding all Strongly Connected Components (Kosaraju / Tarjan)",
          "All-Pairs Shortest Paths on an arbitrary positive-weighted graph"
        ],
        answer: [0, 1, 2],
        explanation: "Bipartite check, Topological sort, and Kosaraju/Tarjan SCC all run in strict `O(V + E)` linear time. APSP requires at least `Omega(V^2)` just to output the distance matrix (`O(V^3)` Floyd-Warshall)."
      },
      {
        id: "alg-s40-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Longest Common Subsequence Exact Score",
        syllabusTopic: "Dynamic Programming III",
        question: "What is the length of the **Longest Common Subsequence (LCS)** of `X = \"PROGRAMMING\"` (`11` chars) and `Y = \"ALGORITHMS\"` (`10` chars)?",
        answer: 3,
        explanation: "Matching `\"PROGRAMMING\"` and `\"ALGORITHMS\"` yields common subsequences such as `O-R-M`, `G-R-M`, `O-R-I`, and `G-R-I` of length `3`. No common subsequence of length `>= 4` exists, so `LCS = 3`."
      },
      {
        id: "alg-s40-q17",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Grand Mock · Divide-and-Conquer Closest Pair Asymptotics",
        syllabusTopic: "Divide & Conquer",
        question: "With pre-sorting `x` and `y` coordinates once before recursion, the 2D **Closest Pair of Points** recurrence is `T(n) = 2 T(n/2) + Theta(n)`, giving overall complexity:",
        options: [
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n (log n)^2)`",
          "`Theta(n^2)`"
        ],
        answer: 1,
        explanation: "With initial `O(n log n)` sorting and `O(n)` splitting/merging of `y`-sorted lists, `T(n) = 2T(n/2) + O(n) = Theta(n log n)`."
      },
      {
        id: "alg-s40-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Amortized Union-Find Inverse Ackermann Bound",
        syllabusTopic: "Amortized & Disjoint Sets",
        question: "Define the Ackermann-inverse function `alpha(n) = min { k : A(k, 1) >= n }`, where `A(1, 1) = 3`, `A(2, 1) = 7`, `A(3, 1) = 61`, and `A(4, 1) = 2^(2^(2^...))` (far exceeding atoms in the universe). What is `alpha(50)`?",
        answer: 3,
        explanation: "Since `A(2, 1) = 7 < 50 <= 61 = A(3, 1)`, the smallest `k` with `A(k, 1) >= 50` is `3`."
      },
      {
        id: "alg-s40-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Grand Mock · KMP Failure Link Time & Prefix Match",
        syllabusTopic: "String Matching",
        question: "Which statement correctly explains why computing KMP's `pi[1..m]` array runs in `Theta(m)` rather than `Theta(m^2)` despite having an inner `while (k > 0 && P[k] != P[q]) k = pi[k - 1]` loop?",
        options: [
          "The inner `while` loop executes at most `log m` times per `q`",
          "Each iteration of the outer loop increases `k` by at most `1` (`<= m` total increments), and every execution of the inner loop strictly decreases `k` (`k >= 0`), bounding total inner iterations by `<= m`",
          "The `pi` array is always strictly increasing",
          "`P` contains only distinct characters"
        ],
        answer: 1,
        explanation: "Potential function `Phi = k` increases by `<= 1` per outer step (`<= m - 1` times) and strictly drops by `>= 1` on each inner step while staying `>= 0`; by aggregate/potential amortization, total inner `while` iterations across the entire algorithm `<= m`."
      },
      {
        id: "alg-s40-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Grand Mock · Final Capstone Recurrence Value",
        syllabusTopic: "Recurrence Relations",
        question: "Compute the exact value of `T(32)` where `T(1) = 1` and `T(n) = 2 * T(n / 2) + n` for powers of `2`.",
        answer: 192,
        explanation: "Closed form `T(n) = n * (log2 n + 1)`. For `n = 32 = 2^5`: `T(32) = 32 * (5 + 1) = 32 * 6 = 192`."
      }
    ]
  }
];
