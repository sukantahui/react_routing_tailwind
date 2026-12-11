// GATE CSE Algorithms Question Sets: Sets 26 to 30 (Mixed All-Topics Practice, 20 Qs per set = 100 Qs)

export const ALG_SETS_26_TO_30 = [
  // =========================================================================
  // SET 26: Mixed All-Topics Algorithms Practice VI
  // =========================================================================
  {
    setIndex: 25,
    title: "Set 26: Mixed All-Topics Algorithms VI (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Akra-Bazzi recurrences, Radix Sort complexity, Activity Selection, Edit Distance, Prim MST, KMP prefix table & NP-complete problems.",
    checklist: [
      "Asymptotic ranking, non-uniform recurrences & Akra-Bazzi estimation",
      "Comparison/non-comparison sorting & binary search variants",
      "Greedy exchange arguments, DP transitions, MST/SSSP & reductions",
    ],
    traps: [
      "Radix Sort on `n` integers in range `[0, n^k - 1]` using base `n` runs in `O(k * n)` time; only when `k` is constant is this `O(n)`.",
      "For an undirected weighted graph with distinct edge weights, the Minimum Spanning Tree is ALWAYS unique, whereas adding/removing cycles requires checking all cycle-max edges carefully.",
    ],
    questions: [
      {
        id: "alg-s26-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Akra-Bazzi Uneven Recurrence",
        syllabusTopic: "Asymptotic & Recurrence Analysis",
        question: "What is the tight asymptotic solution of `T(n) = T(n / 3) + T(2n / 3) + n` with `T(1) = 1`?",
        options: [
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n^2)`",
          "`Theta(n^(log_3 2))`"
        ],
        answer: 1,
        explanation: "Every level of the recursion tree (until leaves begin at depth `log_3 n`) does `n` total work, and the longest path has depth `log_{3/2} n`. By Akra-Bazzi with `(1/3)^p + (2/3)^p = 1 => p = 1`, `T(n) = Theta(n^1 * (1 + integral_1^n 1/u du)) = Theta(n log n)`."
      },
      {
        id: "alg-s26-q2",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Radix Sort Base Choice",
        syllabusTopic: "Linear-Time Sorting",
        question: "Using Counting Sort as the stable subroutine inside Radix Sort, what is the optimal time complexity to sort `n` integers each in the range `0` to `n^4 - 1`?",
        options: [
          "`Theta(n log n)`",
          "`Theta(n)`",
          "`Theta(n^2)`",
          "`Theta(n^4)`"
        ],
        answer: 1,
        explanation: "Choosing base `b = n` represents each integer in `d = log_n(n^4) = 4` digits. Each Counting Sort pass takes `Theta(n + b) = Theta(n)`, so `4` passes take `Theta(4 * n) = Theta(n)`."
      },
      {
        id: "alg-s26-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Levenshtein Edit Distance",
        syllabusTopic: "Dynamic Programming III",
        question: "Using unit cost `1` each for insert, delete, and substitute, what is the minimum **Edit Distance** between strings `S1 = \"SATURDAY\"` and `S2 = \"SUNDAY\"`?",
        answer: 3,
        explanation: "Aligning `SATURDAY` -> `SUNDAY`: delete `A` (cost 1), delete `T` (cost 1), substitute `R -> N` (cost 1), giving `S-U-N-D-A-Y`. Total edits = `3`."
      },
      {
        id: "alg-s26-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Activity Selection Tie-Break",
        syllabusTopic: "Greedy Algorithms",
        question: "Consider `n` half-open intervals `[s_i, f_i)`. Which greedy rule ALWAYS yields a maximum-size subset of mutually non-overlapping intervals?",
        options: [
          "Pick shortest duration `(f_i - s_i)` first",
          "Pick earliest start time `s_i` first",
          "Pick fewest overlapping intervals first",
          "Pick earliest finish time `f_i` first"
        ],
        answer: 3,
        explanation: "Sorting by earliest finish time `f_i` maximizes remaining room for future intervals; standard exchange argument shows every optimal solution can match this first choice."
      },
      {
        id: "alg-s26-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Minimum Coins",
        syllabusTopic: "Dynamic Programming II",
        question: "Given unlimited coins of denominations `{1, 4, 6}` and target amount `8`, what is the difference `(greedy_count - optimal_DP_count)` in number of coins used if greedy picks the largest coin `<= remaining` at each step?",
        answer: 1,
        explanation: "Greedy picks `6 + 1 + 1 = 3` coins. Optimal DP picks `4 + 4 = 2` coins. Difference = `3 - 2 = 1`."
      },
      {
        id: "alg-s26-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · KMP Prefix Function Sum",
        syllabusTopic: "String Matching",
        question: "For KMP pattern `P = \"ABABAC\"` (1-indexed `1..6`), let `pi[i]` be the length of the longest proper prefix of `P[1..i]` that is also a suffix of `P[1..i]`. What is `pi[1] + pi[2] + pi[3] + pi[4] + pi[5] + pi[6]`?",
        answer: 6,
        explanation: "`P = A B A B A C`: `pi[1]=0`, `pi[2]=0`, `pi[3]=1` (`A`), `pi[4]=2` (`AB`), `pi[5]=3` (`ABA`), `pi[6]=0` (`C` fails match). Sum = `0 + 0 + 1 + 2 + 3 + 0 = 6`."
      },
      {
        id: "alg-s26-q7",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Shortest Path Edge Scaling",
        syllabusTopic: "Graph Shortest Paths",
        question: "Let `G` be a connected directed graph with positive edge weights `w(e) > 0`, and let `s` be a source vertex. Which transformations ALWAYS preserve the exact set of edges in a Shortest Path Tree from `s`?",
        options: [
          "Multiplying every edge weight `w(e)` by constant `c = 5`",
          "Adding a positive constant `c = 5` to every edge weight `w(e)`",
          "Squaring every edge weight `w(e)` -> `(w(e))^2`",
          "Dividing every edge weight `w(e)` by positive constant `2`"
        ],
        answer: [0, 3],
        explanation: "Multiplying or dividing all edge weights by a positive scalar multiplies every path's total weight by that same positive scalar, preserving path ordering. Adding `+5` penalizes paths with more edges more heavily, and squaring is nonlinear so e.g. `1+1=2 < 3` becomes `1^2+1^2=2 < 9` vs `2+2=4 > 3` becoming `4+4=8 < 9`."
      },
      {
        id: "alg-s26-q8",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · QuickSort Worst-Case Trigger",
        syllabusTopic: "Comparison Sorting",
        question: "In deterministic Lomuto QuickSort where the last element of the subarray is always chosen as the pivot, which input order on `n` distinct elements causes `Theta(n^2)` time?",
        options: [
          "Only strictly increasing order",
          "Only strictly decreasing order",
          "Both strictly increasing AND strictly decreasing orders",
          "Only random permutations"
        ],
        answer: 2,
        explanation: "With last-element pivot on sorted ascending `[1..n]`, pivot is max -> `(n-1, 0)` split. On descending `[n..1]`, pivot is min -> `(0, n-1)` split. Both give `T(n) = T(n-1) + Theta(n) = Theta(n^2)`."
      },
      {
        id: "alg-s26-q9",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Matrix Chain Multiplication Ways & Cost",
        syllabusTopic: "Dynamic Programming III",
        question: "Matrices `A1 (10x20)`, `A2 (20x30)`, `A3 (30x5)`, `A4 (5x40)` are to be multiplied. What is the **minimum number of scalar multiplications** required?",
        answer: 6000,
        explanation: "Minimum parenthesization is `((A1 (A2 A3)) A4)`: `(A2 A3)` costs `20*30*5 = 3000` (`20x5`); `A1(A2 A3)` costs `10*20*5 = 1000` (`10x5`); multiplying by `A4` costs `10*5*40 = 2000`. Total = `3000 + 1000 + 2000 = 6000`."
      },
      {
        id: "alg-s26-q10",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Strongly Connected Components DAG",
        syllabusTopic: "Graph Traversals & SCC",
        question: "After compressing every Strongly Connected Component (SCC) of a directed graph `G` into a single super-vertex, the resulting component graph `G^SCC` is ALWAYS:",
        options: [
          "A tree",
          "A Directed Acyclic Graph (DAG)",
          "A bipartite graph",
          "Strongly connected"
        ],
        answer: 1,
        explanation: "If `G^SCC` had a cycle of SCCs, all vertices in those SCCs would be mutually reachable and thus belong to the same single SCC. Hence `G^SCC` is always a DAG."
      },
      {
        id: "alg-s26-q11",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 0/1 Knapsack DP Optimal Value",
        syllabusTopic: "Dynamic Programming I",
        question: "Four items have weights `(2, 3, 4, 5)` and values `(3, 4, 5, 8)`. For knapsack capacity `W = 7`, what is the maximum achievable total value in **0/1 Knapsack**?",
        answer: 11,
        explanation: "Items `{w=2, v=3}` and `{w=5, v=8}` give weight `2 + 5 = 7` and value `3 + 8 = 11`. Checking `{3, 4}` -> `7, value=9`; `{2, 3}` -> `5, value=7`. Max is `11`."
      },
      {
        id: "alg-s26-q12",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · NP-Completeness & Polynomial Reductions",
        syllabusTopic: "P, NP & NP-Completeness",
        question: "Suppose `A <=_p B` (problem `A` polynomial-time reduces to problem `B`) and `A` is known to be **NP-hard**. Which of the following MUST hold?",
        options: [
          "`B` is NP-hard",
          "`B` is NP-complete",
          "If `B in P`, then `P = NP` (assuming `A` is NP-complete)",
          "`B <=_p A` necessarily"
        ],
        answer: [0, 2],
        explanation: "By transitivity of `<=_p`, every problem in NP reduces to `A` and hence to `B`, so `B` is NP-hard (not necessarily in NP, so not necessarily NP-complete). If `B in P` and `A` is NP-complete (so all NP reduces to `A <=_p B`), every NP problem is solved in P."
      },
      {
        id: "alg-s26-q13",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Mixed Alg · Median of Medians Group Size",
        syllabusTopic: "Deterministic Selection",
        question: "In the Blum-Floyd-Pratt-Rivest-Tarjan `O(n)` worst-case Selection algorithm using groups of size `5`, what is the minimum fraction `a / b` (with `gcd(a, b) = 1`) of elements guaranteed to be eliminated in each recursive call? Enter `a + b`.",
        answer: 13,
        explanation: "With groups of 5, at least `3/10` of elements are guaranteed >= pivot and `3/10` <= pivot, so at least `3/10` (`a=3, b=10`) of elements are eliminated per step (giving `T(n) <= T(7n/10) + T(n/5) + O(n)`). `a + b = 3 + 10 = 13`."
      },
      {
        id: "alg-s26-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford Iteration Bound",
        syllabusTopic: "Graph Shortest Paths",
        question: "Why does the Bellman-Ford algorithm relax all `|E|` edges `|V| - 1` times in a graph with `|V|` vertices and no negative cycles?",
        options: [
          "Because topological order needs `|V| - 1` passes",
          "Because any shortest simple path has at most `|V| - 1` edges",
          "Because `|E|` can be at most `|V| - 1`",
          "Because negative edges can appear at most `|V| - 1` times on any path"
        ],
        answer: 1,
        explanation: "With no negative-weight cycles, there exists an optimal shortest path that is simple (visits each vertex at most once), hence contains at most `|V| - 1` edges; the `i`-th pass resolves shortest paths using at most `i` edges."
      },
      {
        id: "alg-s26-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Floyd-Warshall Update Count",
        syllabusTopic: "All-Pairs Shortest Paths",
        question: "On a directed graph with `V = 5` vertices having initial adjacency matrix edges: `(1->2: 3), (2->3: 2), (3->4: -4), (4->5: 1), (1->5: 10), (2->4: 5)`, what is the shortest path distance from vertex `1` to vertex `5` after running Floyd-Warshall?",
        answer: 2,
        explanation: "Path `1 -> 2 -> 3 -> 4 -> 5` has cost `3 + 2 + (-4) + 1 = 2`, vs direct `1 -> 5` (`10`) or `1 -> 2 -> 4 -> 5` (`3 + 5 + 1 = 9`). No negative cycle exists, so `dist[1][5] = 2`."
      },
      {
        id: "alg-s26-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Amortized Potential Method Binary Counter",
        syllabusTopic: "Amortized Analysis",
        question: "In a `k`-bit binary counter initialized to `0`, using the potential function `Phi(D_i) = number of 1-bits after i-th increment`, what is the amortized cost of each `INCREMENT` operation?",
        options: [
          "`1`",
          "`2`",
          "`log k`",
          "`k`"
        ],
        answer: 1,
        explanation: "If an increment flips `t` trailing `1`s to `0` and sets one `0` to `1`, actual cost is `t + 1` and `Delta Phi = 1 - t`. Amortized cost = `(t + 1) + (1 - t) = 2`."
      },
      {
        id: "alg-s26-q17",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Rabin-Karp Worst-Case Complexity",
        syllabusTopic: "String Matching",
        question: "For text length `n` and pattern length `m`, when does naive-hash Rabin-Karp hit its `Theta((n - m + 1) * m)` worst-case running time?",
        options: [
          "Whenever the alphabet size is `2`",
          "When `m = n / 2`",
          "When spurious hash collisions occur at almost every text shift forcing `O(m)` character checks",
          "When the pattern contains no repeated characters"
        ],
        answer: 2,
        explanation: "Every spurious hit triggers full `Theta(m)` string verification. For example searching `P = \"a^m\"` in `T = \"a^n\"` or hash collisions mod `q` yields `Theta(nm)` worst-case time."
      },
      {
        id: "alg-s26-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Topological Orderings Count",
        syllabusTopic: "Graph Traversals & DAG",
        question: "Consider a DAG on `5` vertices `{1, 2, 3, 4, 5}` with directed edges `1 -> 2`, `1 -> 3`, `2 -> 4`, `3 -> 4`, `4 -> 5`. How many distinct valid **topological sort orderings** exist?",
        answer: 2,
        explanation: "`1` must be first, `4` after both `{2,3}`, and `5` last. Only `{2, 3}` can be swapped: `[1,2,3,4,5]` and `[1,3,2,4,5]` -> `2` orderings."
      },
      {
        id: "alg-s26-q19",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Increasing Subsequence O(n log n)",
        syllabusTopic: "Dynamic Programming III",
        question: "In the standard `O(n log n)` patience-sorting algorithm for Longest Increasing Subsequence (LIS), what invariant does the auxiliary array `tail[len]` maintain?",
        options: [
          "The actual elements of the optimal LIS",
          "The maximum last element among all increasing subsequences of length `len`",
          "The minimum possible ending element of any increasing subsequence of length `len`",
          "The frequency of elements of rank `len`"
        ],
        answer: 2,
        explanation: "`tail[len]` stores the smallest possible tail value among all strictly increasing subsequences of length `len` found so far, keeping `tail` sorted so binary search applies in `O(log n)`."
      },
      {
        id: "alg-s26-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Strassen Matrix Multiplication Recursion",
        syllabusTopic: "Divide & Conquer",
        question: "Using Strassen's algorithm (`7` recursive multiplications of `n/2 x n/2` submatrices) down to `1x1` base case (`T(1) = 1`, ignoring additions), how many scalar multiplications are performed for `n = 16`?",
        answer: 2401,
        explanation: "Number of scalar multiplications is `7^(log_2 16) = 7^4 = 2401` (compared to `16^3 = 4096` for standard multiplication)."
      }
    ]
  },

  // =========================================================================
  // SET 27: Mixed All-Topics Algorithms Practice VII
  // =========================================================================
  {
    setIndex: 26,
    title: "Set 27: Mixed All-Topics Algorithms VII (D&C, Sorting, Greedy, DP, Graphs, Amortized)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem Case 3, Merge Sort comparisons, Job Sequencing, Rod Cutting, Johnson's APSP, Bridges/Articulation Points & Disjoint Sets.",
    checklist: [
      "Master Theorem regularity condition (Case 3) & recursion depth bounds",
      "Comparison sort tree lower bounds, Merge Sort vs QuickSort constants",
      "Greedy deadlines, DP subset sum, DFS low-link values & union-find bounds",
    ],
    traps: [
      "Master Theorem Case 3 requires the regularity condition `a * f(n/b) <= c * f(n)` (`c < 1`). Without it (e.g. oscillatory `f(n)`), Case 3 does NOT hold!",
      "In an undirected graph, an edge `(u, v)` is a **bridge** iff `low[v] > disc[u]` (strictly greater, NOT `>=`, whereas articulation points use `low[v] >= disc[u]`).",
    ],
    questions: [
      {
        id: "alg-s27-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Master Theorem Case 3 Check",
        syllabusTopic: "Master Theorem",
        question: "What is the tight asymptotic solution of `T(n) = 3 * T(n / 2) + n^2 * log n`?",
        options: [
          "`Theta(n^(log_2 3))`",
          "`Theta(n^2)`",
          "`Theta(n^2 log n)`",
          "`Theta(n^(log_2 3) * log n)`"
        ],
        answer: 2,
        explanation: "`n^(log_2 3) approx n^1.585`. Here `f(n) = n^2 log n = Omega(n^(1.585 + eps))` and regularity `3 * (n/2)^2 log(n/2) <= (3/4) n^2 log n` holds with `c = 3/4 < 1`. Case 3 gives `T(n) = Theta(n^2 log n)`."
      },
      {
        id: "alg-s27-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Greedy Job Sequencing With Deadlines",
        syllabusTopic: "Greedy Algorithms",
        question: "Five unit-time jobs have `(deadline, profit)`: `J1:(2, 60)`, `J2:(1, 100)`, `J3:(3, 20)`, `J4:(2, 40)`, `J5:(1, 20)`. What is the **maximum total profit** achievable?",
        answer: 180,
        explanation: "Sort by profit descending: `J2(1,100) -> slot 1`, `J1(2,60) -> slot 2`, `J4(2,40) -> slots 1,2 full`, `J3(3,20) -> slot 3`, `J5(1,20) -> skipped`. Total profit = `100 + 60 + 20 = 180`."
      },
      {
        id: "alg-s27-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Rod Cutting Maximum Revenue",
        syllabusTopic: "Dynamic Programming II",
        question: "A rod of length `5` can be cut into integer lengths with price table `p[1]=2, p[2]=5, p[3]=7, p[4]=8, p[5]=10`. What is the **maximum obtainable revenue**?",
        answer: 12,
        explanation: "Check partitions of 5: `2 + 2 + 1 -> 5 + 5 + 2 = 12`, `3 + 2 -> 7 + 5 = 12`, `5 -> 10`, `4 + 1 -> 8 + 2 = 10`, `1*5 -> 10`. Maximum is `12`."
      },
      {
        id: "alg-s27-q4",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Johnson's Algorithm Reweighting",
        syllabusTopic: "All-Pairs Shortest Paths",
        question: "Why does Johnson's All-Pairs Shortest Path algorithm for sparse graphs compute vertex potentials `h(v)` using Bellman-Ford from a super-source `s` before running Dijkstra?",
        options: [
          "To eliminate cycles of length 2",
          "To reweight edges to `w'(u,v) = w(u,v) + h(u) - h(v) >= 0` while preserving shortest paths",
          "To force all edge weights to equal `1`",
          "To reduce the number of vertices by half"
        ],
        answer: 1,
        explanation: "By triangle inequality `h(v) <= h(u) + w(u, v)`, reweighted `w'(u,v) >= 0` makes Dijkstra valid, and along any `u->v` path internal `h` terms telescope so shortest paths remain invariant."
      },
      {
        id: "alg-s27-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Articulation Points via DFS",
        syllabusTopic: "Graph Traversals",
        question: "Let `T` be a DFS tree of a connected undirected graph `G`. Which conditions characterize a vertex `u` as an **articulation point (cut vertex)**?",
        options: [
          "`u` is the DFS root and has at least `2` children in `T`",
          "`u` is the DFS root and has degree at least `2` in `G`",
          "`u` is NOT the root and has some child `v` in `T` with `low[v] >= disc[u]`",
          "`u` has at least one back edge to an ancestor"
        ],
        answer: [0, 2],
        explanation: "A root needs `>= 2` DFS tree children (two graph neighbors connected by a back edge yield only 1 DFS child). A non-root `u` is a cut vertex iff some child subtree `v` cannot climb strictly above `u` (`low[v] >= disc[u]`)."
      },
      {
        id: "alg-s27-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Merge Sort Minimum Comparisons",
        syllabusTopic: "Comparison Sorting",
        question: "What is the **minimum number of element comparisons** needed to merge two sorted arrays of sizes `4` and `4` using standard two-way merge?",
        answer: 4,
        explanation: "Best case occurs when all 4 elements of one array are strictly smaller than the smallest element of the other array: after `4` comparisons, one array is exhausted and the remaining `4` elements are copied directly."
      },
      {
        id: "alg-s27-q7",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Comparison Lower Bound Permutation Count",
        syllabusTopic: "Lower Bounds",
        question: "Using an optimal binary decision tree to sort `5` distinct elements in the worst case, what is the information-theoretic minimum height `ceil(log2(5!))`?",
        options: [
          "`6`",
          "`7`",
          "`8`",
          "`10`"
        ],
        answer: 1,
        explanation: "`5! = 120`. Since `2^6 = 64 < 120 <= 128 = 2^7`, `ceil(log2(120)) = 7` comparisons are necessary (and in fact 7 suffices for `n=5`)."
      },
      {
        id: "alg-s27-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Subset Sum DP Count",
        syllabusTopic: "Dynamic Programming II",
        question: "Given set `S = {2, 3, 5, 6, 8, 10}` and target sum `10`, how many **subsets** of `S` sum exactly to `10`?",
        answer: 3,
        explanation: "The 3 subsets summing exactly to `10` are `{10}`, `{2, 8}`, and `{2, 3, 5}`."
      },
      {
        id: "alg-s27-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence Log Substitution",
        syllabusTopic: "Recurrence Relations",
        question: "What is the solution of `T(n) = 2 * T(sqrt(n)) + log2(n)` with `T(2) = 1`?",
        options: [
          "`Theta(log n)`",
          "`Theta(log n * log log n)`",
          "`Theta(sqrt(n))`",
          "`Theta((log n)^2)`"
        ],
        answer: 1,
        explanation: "Substitute `m = log2(n)`, `S(m) = T(2^m) = 2 S(m/2) + m`. By Master Theorem Case 2 on `S(m)`, `S(m) = Theta(m log m) = Theta(log n * log log n)`."
      },
      {
        id: "alg-s27-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Kruskal Second-Best / Cycle MST Edge",
        syllabusTopic: "Minimum Spanning Trees",
        question: "A connected undirected graph `G` has `6` vertices, distinct edge weights, and its MST has total weight `35`. One non-MST edge `e = (u, v)` has weight `14`, and the unique path between `u` and `v` in the MST has maximum edge weight `9`. If `w(e)` is reduced from `14` to `4`, what is the new MST total weight?",
        answer: 30,
        explanation: "With `w(e) = 4 < 9`, adding `e` creates a cycle whose heaviest edge is now `9`. Removing the weight-9 edge lowers the MST weight by `9 - 4 = 5`: `35 - 5 = 30`."
      },
      {
        id: "alg-s27-q11",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Union-Find With Union by Rank Only",
        syllabusTopic: "Amortized & Disjoint Set",
        question: "Using Disjoint Set Union (Union-Find) with **Union by Rank** ONLY (without path compression) over `m` operations on `n` elements, what is the worst-case time per `FIND` operation?",
        options: [
          "`O(1)`",
          "`O(alpha(n))`",
          "`O(log n)`",
          "`O(n)`"
        ],
        answer: 2,
        explanation: "Union by rank ensures tree height never exceeds `floor(log2 n)`, so `FIND` takes `O(log n)` worst-case time even without path compression."
      },
      {
        id: "alg-s27-q12",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · DFS Directed Edge Classification",
        syllabusTopic: "Graph Traversals",
        question: "In a DFS of a directed graph `G`, which of the following statements are ALWAYS true?",
        options: [
          "`G` contains a directed cycle iff DFS encounters at least one back edge",
          "For every forward edge `(u, v)`, `discovery[u] < discovery[v] < finish[v] < finish[u]`",
          "For every cross edge `(u, v)`, `finish[v] < discovery[u]`",
          "A topological ordering exists if and only if DFS has no forward edges"
        ],
        answer: [0, 1, 2],
        explanation: "Cycles iff back edges; forward edges connect ancestor `u` to descendant `v` (`[v]` nested inside `[u]`); cross edges connect to an already-finished vertex `v` (`finish[v] < disc[u]`). DAGs CAN have forward edges!"
      },
      {
        id: "alg-s27-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Closest Pair / Binary Search on Sorted Rotated",
        syllabusTopic: "Divide & Conquer",
        question: "Using standard binary search `(mid = floor((low + high) / 2))` on a sorted array of `1023` elements, what is the **maximum number of iterations** (probes) needed in the worst case?",
        answer: 10,
        explanation: "`floor(log2 1023) + 1 = 9 + 1 = 10` iterations maximum (`1023 = 2^10 - 1`, a perfect binary search tree of height 9 with 10 levels)."
      },
      {
        id: "alg-s27-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Optimal Merge Pattern Equivalence",
        syllabusTopic: "Greedy Algorithms",
        question: "Optimal k-way / 2-way file merge tree minimizing total record movements is structurally identical to which classic algorithm?",
        options: [
          "Bellman-Ford shortest path",
          "Huffman optimal prefix coding",
          "Floyd-Warshall transitive closure",
          "KMP failure table construction"
        ],
        answer: 1,
        explanation: "Repeatedly merging the two smallest sorted files mirrors Huffman's greedy merging of the two lowest-frequency trees, minimizing `sum(size_i * depth_i)`."
      },
      {
        id: "alg-s27-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Common Subsequence Length",
        syllabusTopic: "Dynamic Programming III",
        question: "What is the length of the **Longest Common Subsequence (LCS)** of `X = \"AGGTAB\"` and `Y = \"GXTXAYB\"`?",
        answer: 4,
        explanation: "The LCS is `\"GTAB\"` of length `4`. No common subsequence of length 5 exists (`A` after `G` in `Y` leaves `Y,B`, while in `X` `A` comes before `B` so `G T A B` matches both)."
      },
      {
        id: "alg-s27-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Branch & Bound vs Backtracking",
        syllabusTopic: "Backtracking & Branch and Bound",
        question: "Which statement accurately distinguishes **Branch and Bound** from **Backtracking**?",
        options: [
          "Backtracking is only for optimization, while Branch and Bound is only for decision problems",
          "Branch and Bound prunes using optimistic cost bounds (`BFS`/`best-first` often), whereas Backtracking uses DFS to find feasible solutions",
          "Branch and Bound uses `O(1)` space while Backtracking uses `O(2^n)` space",
          "Backtracking never revisits states, whereas Branch and Bound always finds approximate solutions"
        ],
        answer: 1,
        explanation: "Backtracking explores a DFS state-space tree pruning infeasible branches; Branch and Bound maintains a bound function for optimization problems and frequently expands live nodes via best-first or BFS order."
      },
      {
        id: "alg-s27-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Negative Edge Counterexample",
        syllabusTopic: "Graph Shortest Paths",
        question: "In a directed graph on vertices `{S, A, B}` with edges `S -> A (weight 5)`, `S -> B (weight 7)`, and `B -> A (weight -4)`, what value does standard **Dijkstra's algorithm** (never re-popping finalized vertices) wrongly finalize as `dist[A]` from source `S`?",
        answer: 5,
        explanation: "Dijkstra pops `S` (`d[A]=5, d[B]=7`), then pops `A` permanently with `dist[A] = 5` BEFORE popping `B` (`7`), missing the true shorter path `S -> B -> A` of cost `7 - 4 = 3`."
      },
      {
        id: "alg-s27-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Complexity Classes Containment",
        syllabusTopic: "P, NP & NP-Completeness",
        question: "Which inclusion is PROVEN true unconditionally (without assuming `P != NP`)?",
        options: [
          "`NP != P`",
          "`P` is a subset of `NP intersect co-NP`",
          "`NP = co-NP`",
          "`NP-complete` is disjoint from `P`"
        ],
        answer: 1,
        explanation: "Since `P` is closed under complement (`P = co-P`) and `P subseteq NP`, every problem in `P` lies in both `NP` and `co-NP`, so `P subseteq NP intersect co-NP` is proven."
      },
      {
        id: "alg-s27-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Prim's MST Priority Queue Decrease-Key",
        syllabusTopic: "Minimum Spanning Trees",
        question: "A connected undirected graph has `V = 10` vertices and `E = 25` edges. In a binary-heap implementation of Prim's MST algorithm, at most how many `DECREASE-KEY` operations can occur in the worst case across the entire execution (assuming initial keys are `infinity` and the first edge discovered to an unvisited vertex triggers `DECREASE-KEY`)?",
        answer: 25,
        explanation: "Every undirected edge `{u, v}` can trigger `DECREASE-KEY` at most once (when the first of its two endpoints is popped from the heap while the other endpoint is still inside the heap). Thus at most `|E| = 25` `DECREASE-KEY` operations occur in total."
      },
      {
        id: "alg-s27-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · QuickSort Best-Case Pivot Recurrence",
        syllabusTopic: "Divide & Conquer",
        question: "When QuickSort always splits an array into sizes `n / 10` and `9n / 10` at every recursive step, its worst-case asymptotic time complexity is:",
        options: [
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n^(1.1))`",
          "`Theta(n^2)`"
        ],
        answer: 1,
        explanation: "Any constant-fraction split `T(n) = T(alpha n) + T((1 - alpha)n) + cn` (`0 < alpha < 1`) produces a recursion tree of maximum depth `log_{1/(1-alpha)} n = Theta(log n)` with `<= cn` work per level -> `Theta(n log n)`."
      }
    ]
  },

  // =========================================================================
  // SET 28: Mixed All-Topics Algorithms Practice VIII
  // =========================================================================
  {
    setIndex: 27,
    title: "Set 28: Mixed All-Topics Algorithms VIII (Recurrences, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering asymptotic limits, Counting Sort stability, Fractional Knapsack, Optimal BST, Prim vs Kruskal, N-Queens & Vertex Cover reduction.",
    checklist: [
      "Big-O / Omega / Theta comparisons involving exponentials, logs & factorials",
      "Stability of sorting algorithms & linear-time Counting/Bucket Sort",
      "DP table dimensions, OBST cost, TSP Bitmask DP & Graph reductions",
    ],
    traps: [
      "Counting Sort is stable ONLY if the final placement pass iterates from `i = n - 1` down to `0` using prefix counts!",
      "2-SAT is solvable in **linear `O(V + E)` time** using Strongly Connected Components on the implication graph, whereas 3-SAT is NP-complete.",
    ],
    questions: [
      {
        id: "alg-s28-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Asymptotic Factorial Comparison",
        syllabusTopic: "Asymptotic Notations",
        question: "Which of the following asymptotic relationships is **TRUE**?",
        options: [
          "`n! = O(2^n)`",
          "`log2(n!) = Theta(n log2 n)`",
          "`n^(log2 n) = O(n^100)`",
          "`2^(2^n) = O((n!)^2)`"
        ],
        answer: 1,
        explanation: "By Stirling's approximation, `log2(n!) = n log2 n - n log2 e + O(log n) = Theta(n log n)`. All other options fail for sufficiently large `n`."
      },
      {
        id: "alg-s28-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Fractional Knapsack Value",
        syllabusTopic: "Greedy Algorithms",
        question: "Items have `(weight, value)`: `(10, 60)`, `(20, 100)`, `(30, 120)`. Using **Fractional Knapsack** with capacity `W = 50`, what is the maximum total value?",
        answer: 240,
        explanation: "Value/weight ratios: `6, 5, 4`. Take all of item 1 `(w=10, v=60)`, all of item 2 `(w=20, v=100)` -> remaining capacity `20`. Take `20/30` of item 3 -> `(2/3)*120 = 80`. Total = `60 + 100 + 80 = 240`."
      },
      {
        id: "alg-s28-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Optimal Binary Search Tree Cost",
        syllabusTopic: "Dynamic Programming IV",
        question: "Sorted keys `K1 < K2 < K3` have search probabilities `p1 = 0.5, p2 = 0.1, p3 = 0.4` (no unsuccessful searches). If cost is `sum p_i * (depth(K_i) + 1)`, what is the minimum expected search cost multiplied by `10` (i.e. `10 * min_cost`)?",
        answer: 16,
        explanation: "With root `K1` (cost `0.5*1`) and right subtree `{K2, K3}` rooted at `K3` (`0.4*2 + 0.1*3`), total cost = `0.5 + 0.8 + 0.3 = 1.6`. Other roots give `1.7` (root `K3`) and `1.9` (root `K2`). Thus `10 * 1.6 = 16`."
      },
      {
        id: "alg-s28-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Sorting Stability",
        syllabusTopic: "Comparison Sorting",
        question: "Which standard in-place sorting algorithm is **UNSTABLE** in its textbook implementation unless modified?",
        options: [
          "Insertion Sort",
          "Merge Sort",
          "Bubble Sort",
          "HeapSort"
        ],
        answer: 3,
        explanation: "Insertion, Merge (with `<=`), and Bubble Sort preserve relative order of equal keys. HeapSort swaps root with end and sifts across non-adjacent positions, breaking stability."
      },
      {
        id: "alg-s28-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Travelling Salesperson Bitmask DP",
        syllabusTopic: "Dynamic Programming IV",
        question: "Using Held-Karp Bitmask Dynamic Programming for Travelling Salesperson Problem (TSP) on `n` cities, which statements are correct?",
        options: [
          "The DP table has `O(n * 2^n)` states `(mask, last_city)`",
          "Total running time is `O(n^2 * 2^n)`",
          "Total running time is polynomial `O(n^3)`",
          "It gives the exact minimum Hamiltonian cycle cost"
        ],
        answer: [0, 1, 3],
        explanation: "Held-Karp defines `dp[mask][i]` (`2^n * n` states) with `O(n)` transitions each -> `O(n^2 * 2^n)` exact exponential time (`<< O(n!)`)."
      },
      {
        id: "alg-s28-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · 4-Queens Total Valid Solutions",
        syllabusTopic: "Backtracking",
        question: "What is the exact number of distinct valid placements of `4` non-attacking queens on a `4 x 4` chessboard?",
        answer: 2,
        explanation: "The `4`-Queens problem has exactly `2` valid solutions (mirror images of each other): column vectors `(2, 4, 1, 3)` and `(3, 1, 4, 2)`."
      },
      {
        id: "alg-s28-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Maximum Subarray Divide & Conquer Recurrence",
        syllabusTopic: "Divide & Conquer",
        question: "The divide-and-conquer Maximum Subarray Sum algorithm splits the array in half, finds crossing max in `Theta(n)`, and recurses on left and right halves. What is its recurrence and complexity?",
        options: [
          "`T(n) = T(n/2) + Theta(n)` -> `Theta(n)`",
          "`T(n) = 2T(n/2) + Theta(n)` -> `Theta(n log n)`",
          "`T(n) = 2T(n/2) + Theta(1)` -> `Theta(n)`",
          "`T(n) = T(n-1) + Theta(n)` -> `Theta(n^2)`"
        ],
        answer: 1,
        explanation: "D&C solves both `n/2` subproblems plus `Theta(n)` midpoint scan -> `T(n) = 2T(n/2) + Theta(n) = Theta(n log n)` (whereas Kadane's DP achieves `Theta(n)`)."
      },
      {
        id: "alg-s28-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford Single-Pass Edges Order",
        syllabusTopic: "Graph Shortest Paths",
        question: "A weighted directed path `1 -> 2 -> 3 -> 4 -> 5` has weights `2` each (`dist[1] = 0`, others `inf`). If Bellman-Ford relaxes edges in REVERSE order `(4->5), (3->4), (2->3), (1->2)` inside each iteration, how many full iterations are required until `dist[5]` reaches `8`?",
        answer: 4,
        explanation: "Reverse order propagates only one hop per full iteration: after iter 1 `d[2]=2`; iter 2 `d[3]=4`; iter 3 `d[4]=6`; iter 4 `d[5]=8`."
      },
      {
        id: "alg-s28-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · 2-SAT Complexity",
        syllabusTopic: "P, NP & Graph Applications",
        question: "What is the tight worst-case time complexity to decide **2-SAT** on `n` Boolean variables and `m` clauses?",
        options: [
          "`O(n + m)`",
          "`O(n^2 log m)`",
          "`O(2^n)` (NP-complete)",
          "`O(n^m)`"
        ],
        answer: 0,
        explanation: "Build implication graph with `2n` vertices and `2m` directed edges, run Tarjan/Kosaraju SCC in `O(n + m)` time, and check if `x` and `~x` lie in the same SCC."
      },
      {
        id: "alg-s28-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Counting Sort Index Placement",
        syllabusTopic: "Linear-Time Sorting",
        question: "In Counting Sort, an input array `A = [3, 1, 2, 1, 3, 2, 0]` (0-indexed `0..6`) has cumulative count array `C[v]` equal to number of elements `<= v` in `A`. What is `C[2]` before placing elements?",
        answer: 5,
        explanation: "Frequencies: `0:1, 1:2, 2:2, 3:2`. Prefix sums: `C[0]=1, C[1]=3, C[2]=5, C[3]=7`."
      },
      {
        id: "alg-s28-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Cycle Property of MST",
        syllabusTopic: "Minimum Spanning Trees",
        question: "Suppose `C` is any simple cycle in a connected undirected graph `G` with distinct edge weights, and `e_max` is the strictly heaviest edge on `C`. Then:",
        options: [
          "`e_max` MUST belong to the unique MST of `G`",
          "`e_max` CANNOT belong to ANY MST of `G`",
          "`e_max` belongs to the MST iff `e_max` is a bridge",
          "`e_max` can be in the MST if `G` has negative weights"
        ],
        answer: 1,
        explanation: "Cycle Property: removing `e_max` from a spanning tree containing it splits the tree across a cut that some lighter edge `e' in C` also crosses; replacing `e_max` with `e'` strictly lowers total weight."
      },
      {
        id: "alg-s28-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Kadane's Maximum Subarray Sum",
        syllabusTopic: "Dynamic Programming I",
        question: "What is the **maximum contiguous subarray sum** (at least 1 element chosen) of array `[-2, 1, -3, 4, -1, 2, 1, -5, 4]`?",
        answer: 6,
        explanation: "The subarray `[4, -1, 2, 1]` has sum `4 - 1 + 2 + 1 = 6`."
      },
      {
        id: "alg-s28-q13",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Amortized Dynamic Array Doubling",
        syllabusTopic: "Amortized Analysis",
        question: "A dynamic array starts with capacity `1` and **doubles capacity** whenever full (`1 -> 2 -> 4 -> ...`). Starting from empty, over `n` insertions (`push_back`), which statements are true?",
        options: [
          "Total element copies + insertions is `< 3n`",
          "Each `push_back` takes `O(1)` amortized time",
          "Worst-case time of a single `push_back` is `O(n)`",
          "Doubling by a constant additive `+100` each time instead of `*2` also gives `O(1)` amortized time"
        ],
        answer: [0, 1, 2],
        explanation: "Total copies for `n` pushes is `1 + 2 + 4 + ... < n`, plus `n` writes (`<= 2n`, or accounting cost `3`). Single resize takes `Theta(n)`. Additive `+100` resize yields `Theta(n^2 / 100) = Theta(n)` amortized per push!"
      },
      {
        id: "alg-s28-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Unbounded vs 0/1 Knapsack Space",
        syllabusTopic: "Dynamic Programming I",
        question: "When compressing 2D DP for Knapsack of capacity `W` into a 1D array `dp[0..W]`, what inner loop direction on weight `w` correctly implements **0/1 Knapsack**?",
        options: [
          "Increasing `w` from `wt[i]` up to `W`",
          "Decreasing `w` from `W` down to `wt[i]`",
          "Either increasing or decreasing works equally for 0/1 Knapsack",
          "Decreasing `w` implements Unbounded Knapsack"
        ],
        answer: 1,
        explanation: "Iterating `w` downward from `W` down to `wt[i]` ensures `dp[w - wt[i]]` still holds the value from the previous item row `i - 1`, preventing the same item `i` from being reused multiple times."
      },
      {
        id: "alg-s28-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Integer Multiplication Karatsuba",
        syllabusTopic: "Divide & Conquer",
        question: "Karatsuba's algorithm multiplies two `n`-digit numbers using `3` recursive `(n/2)`-digit multiplications plus `O(n)` additions. For `T(n) = 3 T(n/2) + n` with `T(1) = 1`, what is the value of `T(8)`?",
        answer: 65,
        explanation: "`T(1)=1`; `T(2) = 3(1) + 2 = 5`; `T(4) = 3(5) + 4 = 19`; `T(8) = 3(19) + 8 = 57 + 8 = 65`."
      },
      {
        id: "alg-s28-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Independent Set vs Vertex Cover Reduction",
        syllabusTopic: "P, NP & Reductions",
        question: "For an undirected graph `G = (V, E)` with `|V| = n`, a subset `S subseteq V` is a **Vertex Cover** iff `V \\ S` is an:",
        options: [
          "Clique",
          "Independent Set",
          "Dominating Set",
          "Eulerian subgraph"
        ],
        answer: 1,
        explanation: "`S` touches at least one endpoint of every edge `(u, v) in E` iff `V \\ S` cannot contain both `u` and `v` for any edge, meaning `V \\ S` is an Independent Set."
      },
      {
        id: "alg-s28-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Dijkstra Relaxations in Complete Graph",
        syllabusTopic: "Graph Shortest Paths",
        question: "Consider complete graph `K_5` (`V = {1,2,3,4,5}`) where edge `(i, j)` for `i != j` has weight `|i - j| + 1`. Starting Dijkstra from vertex `1`, what is the shortest path distance to vertex `5`?",
        answer: 5,
        explanation: "Direct `1 -> 5` costs `|1-5| + 1 = 5`. Any intermediate hop `(1, k) + (k, 5)` costs `(|1-k|+1) + (|k-5|+1) = (k-1+1) + (5-k+1) = 6 > 5` for `1 < k < 5`. Thus `dist[5] = 5`."
      },
      {
        id: "alg-s28-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Z-Algorithm / Pattern Matching Time",
        syllabusTopic: "String Matching",
        question: "Both the KMP algorithm and the Z-algorithm find all occurrences of pattern `P` (length `m`) in text `T` (length `n`) in worst-case time:",
        options: [
          "`Theta(n + m)`",
          "`Theta(n * m)`",
          "`Theta(n log m)`",
          "`Theta(m^2 + n)`"
        ],
        answer: 0,
        explanation: "Both preprocess `P` (or `P + '$' + T`) and scan linearly with amortized `O(1)` pointer movement, running in `Theta(n + m)` worst-case time."
      },
      {
        id: "alg-s28-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence Substitution Exact Value",
        syllabusTopic: "Recurrence Relations",
        question: "Suppose `T(n) = T(floor(n / 2)) + floor(n / 2)` for `n >= 2` and `T(1) = 1`. What is `T(32)`?",
        answer: 32,
        explanation: "`T(2)=1+1=2`, `T(4)=2+2=4`, `T(8)=4+4=8`, `T(16)=8+8=16`, `T(32)=16+16=32`."
      },
      {
        id: "alg-s28-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Prim vs Kruskal Sparse vs Dense",
        syllabusTopic: "Minimum Spanning Trees",
        question: "For a very **dense** connected undirected graph where `|E| = Theta(V^2)`, which MST implementation runs fastest asymptotically in `O(V^2)`?",
        options: [
          "Kruskal's algorithm with edge sorting (`O(E log E)`)",
          "Prim's algorithm using an unsorted array (`O(V^2)`)",
          "Prim's algorithm using a binary heap (`O(E log V)`)",
          "Reverse-delete using BFS (`O(E^2)`)"
        ],
        answer: 1,
        explanation: "When `|E| = Theta(V^2)`, Kruskal and binary-heap Prim both take `O(V^2 log V)`, whereas Prim with an unsorted `key[]` array performs `O(V^2)` linear min-scans and `O(1)` key updates, giving `Theta(V^2)`."
      }
    ]
  },

  // =========================================================================
  // SET 29: Mixed All-Topics Algorithms Practice IX
  // =========================================================================
  {
    setIndex: 28,
    title: "Set 29: Mixed All-Topics Algorithms IX (Recurrences, D&C, Greedy, DP, Graphs, Strings)",
    subtitle: "Full-syllabus GATE Algorithms mix covering Master Theorem on negative/sublinear gaps, Ternary vs Binary Search, Scheduling to minimize average completion time, Floyd-Warshall negative cycles, Suffix Arrays/Trie & Cook-Levin.",
    checklist: [
      "Master Theorem non-polynomial gaps (`f(n) = n / log n`)",
      "Shortest Processing Time (SPT) greedy proof & Huffman tree depth bounds",
      "DP on DAGs/trees, Floyd-Warshall diagonal check & String/NP theory",
    ],
    traps: [
      "`T(n) = 2T(n/2) + n / log n` falls in the **gap** between Case 1 and Case 2 of Master Theorem! Its true solution via recursion tree is `Theta(n log log n)` (NOT `Theta(n)` or `Theta(n log n)`).",
      "In Floyd-Warshall, a negative-weight cycle exists in the graph iff after termination any diagonal entry `dist[i][i] < 0`.",
    ],
    questions: [
      {
        id: "alg-s29-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Master Theorem Sub-Logarithmic Gap",
        syllabusTopic: "Master Theorem Gap",
        question: "What is the tight asymptotic solution of `T(n) = 2 * T(n / 2) + n / log2(n)` for `n >= 4`?",
        options: [
          "`Theta(n)`",
          "`Theta(n * log log n)`",
          "`Theta(n * log n)`",
          "`Theta(n * (log n)^2)`"
        ],
        answer: 1,
        explanation: "Level `i` (`0 <= i < log2 n`) of the recursion tree contributes `n / (log2 n - i)`. Summing over `i` yields `n * sum_{k=1}^{log2 n} (1 / k) = Theta(n * H_{log n}) = Theta(n log log n)`."
      },
      {
        id: "alg-s29-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimize Total Completion Time (SPT)",
        syllabusTopic: "Greedy Algorithms",
        question: "Four jobs have processing times `[5, 2, 8, 3]` and all arrive at `t = 0` on a single CPU. What is the **minimum possible sum of completion times** `sum C_i`?",
        answer: 35,
        explanation: "Shortest Processing Time (SPT) first schedules `[2, 3, 5, 8]`. Completion times are `2, 5, 10, 18`. Total completion time = `2 + 5 + 10 + 18 = 35`."
      },
      {
        id: "alg-s29-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Jumps to Reach End",
        syllabusTopic: "Greedy / DP",
        question: "Given jump array `A = [2, 3, 1, 1, 4, 2, 1]` (`0`-indexed, length `7`), where `A[i]` is max jump length from index `i`, what is the **minimum number of jumps** to reach index `6` starting from index `0`?",
        answer: 3,
        explanation: "From `0` (`A[0]=2`), max reach is index `2`; best next jump is index `1` (`A[1]=3`, reaches `1+3=4`). From `{2..4}`, `4` has `A[4]=4` reaching `4+4=8 >= 6`. Path: `0 -> 1 -> 4 -> 6` = `3` jumps."
      },
      {
        id: "alg-s29-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Binary Search vs Ternary Search",
        syllabusTopic: "Searching & Divide-and-Conquer",
        question: "When searching for a key in a **sorted array** of size `n`, why is 2-way Binary Search faster in worst-case element comparisons than 3-way Ternary Search?",
        options: [
          "Ternary search requires `O(n)` precomputation",
          "Binary search does `1` comparison per factor-`2` split (`~1 * log2 n`), whereas Ternary does `2` comparisons per factor-`3` split (`2 * log3 n approx 1.26 * log2 n`)",
          "Ternary search only works on unimodal functions, never sorted arrays",
          "Binary search has `O(1)` worst-case time"
        ],
        answer: 1,
        explanation: "`2 * log3(n) = (2 / log2 3) * log2(n) approx 1.262 * log2(n) > log2(n)`, so Ternary Search uses ~26% more comparisons in the worst case."
      },
      {
        id: "alg-s29-q5",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Spanning Tree Uniqueness & Properties",
        syllabusTopic: "Minimum Spanning Trees",
        question: "Let `G` be a connected undirected graph with `n` vertices where edge weights are NOT necessarily distinct. Which statements are ALWAYS true?",
        options: [
          "All MSTs of `G` have the exact same multiset of edge weights",
          "Every edge of minimum weight `w_min` in `G` must belong to EVERY MST of `G`",
          "If all edge weights are distinct, the MST of `G` is unique",
          "The second-lightest edge in `G` always belongs to at least one MST"
        ],
        answer: [0, 2, 3],
        explanation: "All MSTs share the exact same sorted list of edge weights, and distinct weights guarantee a unique MST. In any simple graph, only 1 lighter edge exists than the 2nd-lightest edge, so no lighter cycle can exclude it; thus the 2nd-lightest edge always enters the MST. However, if multiple minimum-weight edges form a cycle, not all of them belong to every MST."
      },
      {
        id: "alg-s29-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Longest Palindromic Subsequence",
        syllabusTopic: "Dynamic Programming III",
        question: "What is the length of the **Longest Palindromic Subsequence (LPS)** of string `S = \"BBABCBCAB\"` (length `9`)?",
        answer: 7,
        explanation: "`LPS(S) = LCS(S, reverse(S))`. Notice `\"BABCBAB\"` is a palindromic subsequence of length `7` (`B-B-A-B-C-B-C-A-B` picking indices `0,2,3,4,5,7,8` -> `B A B C B A B`). Neither 8 nor 9 is palindromic."
      },
      {
        id: "alg-s29-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Floyd-Warshall Negative Cycle Detection",
        syllabusTopic: "All-Pairs Shortest Paths",
        question: "How does Floyd-Warshall detect the presence of a negative-weight cycle in a weighted directed graph?",
        options: [
          "Check if any `dist[i][j] < 0` for `i != j`",
          "Check if `dist[i][i] < 0` for at least one vertex `i` after all `V` phases",
          "Run an extra `(V + 1)`-th outer loop over `k` and check if no entries change",
          "Check if any edge weight in the input adjacency matrix is negative"
        ],
        answer: 1,
        explanation: "`dist[i][i]` starts at `0` and becomes negative iff vertex `i` participates in (lies on) a negative-weight cycle after all `V` intermediate vertex phases complete."
      },
      {
        id: "alg-s29-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Hoare Partition Pointer Cross Count",
        syllabusTopic: "QuickSort Partitioning",
        question: "In textbook **Hoare Partition** (`pivot = A[0] = 5`) on array `A = [5, 3, 8, 4, 2, 7, 1, 6]`, `i` scans right until `A[i] >= pivot` (`5`) and `j` scans left until `A[j] <= pivot`, swapping while `i < j`. After the full Hoare partition terminates (returning `j`), what value is at index `0` (`A[0]`)?",
        answer: 1,
        explanation: "Start: `pivot=5`, `i=0` (`5>=5` stops!), `j=7`: `6>5`, `j=6` (`1<=5` stops). Swap `A[0]` (`5`) and `A[6]` (`1`) -> `A = [1, 3, 8, 4, 2, 7, 5, 6]`. Next `i=1(3), i=2(8>=5)`; `j=5(7>5), j=4(2<=5)`. Swap `A[2], A[4]` -> `[1, 3, 2, 4, 8, 7, 5, 6]`. Next `i=3(4), i=4(8)`; `j=3(4<=5)`. `i >= j`, stops! `A[0] = 1`."
      },
      {
        id: "alg-s29-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · DAG Longest / Shortest Path Complexity",
        syllabusTopic: "Graph Shortest Paths",
        question: "In a Directed Acyclic Graph (DAG) with arbitrary (including negative) edge weights, Single-Source **Longest** Path AND Single-Source **Shortest** Path can both be solved in worst-case time:",
        options: [
          "`O(V + E)`",
          "`O(V * E)`",
          "`O((V + E) log V)`",
          "NP-hard for longest path even in a DAG"
        ],
        answer: 0,
        explanation: "General graphs make longest simple path NP-hard, but in a DAG every path is simple and topological sort + single-pass relaxation (or max-relaxation) solves both shortest and longest path in `O(V + E)`."
      },
      {
        id: "alg-s29-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Maximum Activity Count",
        syllabusTopic: "Greedy Algorithms",
        question: "Consider intervals `(start, finish)`: `(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)`. Using Earliest Finish Time greedy selection, what is the **maximum number of mutually compatible activities**?",
        answer: 4,
        explanation: "Pick `(1,4)` -> skip `(3,5),(0,6)` -> pick `(5,7)` -> skip `(3,9),(5,9),(6,10)` -> pick `(8,11)` -> skip `(8,12),(2,14)` -> pick `(12,16)`. Count = `4`."
      },
      {
        id: "alg-s29-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Cook-Levin Theorem",
        syllabusTopic: "P, NP & NP-Completeness",
        question: "What was the foundational first NP-complete problem proven directly from non-deterministic Turing machines by the **Cook-Levin Theorem**?",
        options: [
          "`TSP (Travelling Salesperson)`",
          "`SAT (Boolean Satisfiability)`",
          "`CLIQUE`",
          "`HAMILTONIAN-CYCLE`"
        ],
        answer: 1,
        explanation: "Stephen Cook (1971) and Leonid Levin proved `SAT` is in NP and every language in NP reduces to `SAT` in polynomial time by encoding NTM computation tableaux."
      },
      {
        id: "alg-s29-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Knuth Optimization / Optimal Merge Cost",
        syllabusTopic: "Greedy Algorithms",
        question: "Five sorted files have record counts `[10, 20, 30, 5, 15]`. What is the **minimum total number of record comparisons/moves** needed to merge all five files into one via pairwise merges?",
        answer: 175,
        explanation: "Optimal merge order (Huffman on `[5, 10, 15, 20, 30]`): `(5+10)=15`; `{15, 15, 20, 30}` -> `(15+15)=30`; `{20, 30, 30}` -> `(20+30)=50`; `{30, 50}` -> `80`. Total cost = `15 + 30 + 50 + 80 = 175`."
      },
      {
        id: "alg-s29-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Amortized Stack Multipop",
        syllabusTopic: "Amortized Analysis",
        question: "A stack supports `PUSH(x)`, `POP()`, and `MULTIPOP(k)` (pops `min(k, |S|)` elements). Starting from an empty stack, a sequence of `n` mixed operations takes worst-case total time:",
        options: [
          "`O(n)`",
          "`O(n log n)`",
          "`O(n^2)`",
          "`O(n * k)`"
        ],
        answer: 0,
        explanation: "Every element pushed onto the stack can be popped (by `POP` or `MULTIPOP`) at most once. With `<= n` pushes, total pops `<= n`, so total time is `O(n)` (`O(1)` amortized per op)."
      },
      {
        id: "alg-s29-q14",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Divide & Conquer Time Recurrences",
        syllabusTopic: "Master Theorem",
        question: "Which recurrences solve to `Theta(n^2)`?",
        options: [
          "`T(n) = 4 T(n/2) + n`",
          "`T(n) = 4 T(n/2) + n^2`",
          "`T(n) = 2 T(n/2) + n^2`",
          "`T(n) = T(n-1) + n`"
        ],
        answer: [0, 2, 3],
        explanation: "`4T(n/2)+n -> Theta(n^(log_2 4)) = Theta(n^2)`; `4T(n/2)+n^2 -> Theta(n^2 log n)` (Case 2); `2T(n/2)+n^2 -> Theta(n^2)` (Case 3); `T(n-1)+n = sum_{i=1}^n i = Theta(n^2)`."
      },
      {
        id: "alg-s29-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Tree Independent Set / DP on Tree",
        syllabusTopic: "Dynamic Programming IV",
        question: "Consider a tree on vertices `{1, 2, 3, 4, 5, 6}` with edges `(1,2), (1,3), (2,4), (2,5), (3,6)`. What is the size of the **Maximum Independent Set** (no two selected vertices share an edge)?",
        answer: 4,
        explanation: "Picking leaves `{4, 5, 6}` together with vertex `1` gives an independent set `{1, 4, 5, 6}` of size `4` (no two vertices share an edge)."
      },
      {
        id: "alg-s29-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Randomized QuickSort Expected Comparisons",
        syllabusTopic: "Randomized Algorithms",
        question: "In Randomized QuickSort on `n` distinct elements, what is the probability that the `i`-th smallest and `j`-th smallest elements (`i < j`) are compared to each other during the entire execution?",
        options: [
          "`1 / (j - i + 1)`",
          "`2 / (j - i + 1)`",
          "`2 / n`",
          "`1 / (j - i)`"
        ],
        answer: 1,
        explanation: "Elements `z_i` and `z_j` are compared iff the first pivot chosen from the slice `{z_i, z_{i+1}, ..., z_j}` (size `j - i + 1`) is either `z_i` or `z_j`, which happens with probability `2 / (j - i + 1)`."
      },
      {
        id: "alg-s29-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Boyer-Moore / Naive String Comparisons",
        syllabusTopic: "String Matching",
        question: "How many character comparisons does **naive string matching** perform when searching pattern `P = \"AAAB\"` in text `T = \"AAAAAAAAAB\"` (length `10`)?",
        answer: 28,
        explanation: "`T` has length `10` (`9` `'A'`s followed by `'B'`), and `P` has length `4`, giving `7` shifts (`s = 0..6`). Shifts `s = 0..5` compare `4` chars each before mismatching `'B'` vs `'A'` (`6 * 4 = 24`), and `s = 6` matches all `4` chars (`4`). Total = `24 + 4 = 28` comparisons."
      },
      {
        id: "alg-s29-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Kosaraju Two-DFS Direction",
        syllabusTopic: "Graph Traversals",
        question: "In Kosaraju's algorithm for Strongly Connected Components, why is the second DFS run on the **transpose graph `G^T`** in decreasing finish-time order of the first DFS?",
        options: [
          "Because decreasing finish time orders vertices from sink SCCs to source SCCs in `G`",
          "Because decreasing finish time puts a source SCC of `G` first, which becomes a **sink SCC** in `G^T` so the 2nd DFS cannot escape it",
          "Because `G^T` has half as many edges as `G`",
          "Because DFS on `G^T` finds shortest paths"
        ],
        answer: 1,
        explanation: "The vertex with highest finish time in `G` lies in a source SCC of `G`, which has zero outgoing edges in `G^T` (a sink SCC of `G^T`), trapping the 2nd DFS strictly inside that SCC."
      },
      {
        id: "alg-s29-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Coin Change Number of Combinations",
        syllabusTopic: "Dynamic Programming II",
        question: "How many distinct **combinations (order does not matter)** of unlimited coins from `{1, 2, 5}` sum up to `7`?",
        answer: 6,
        explanation: "Enumerate by number of 5s: zero 5s (`{1,2}` summing to 7 -> `#of 2s in 0..3`: `(7), (5,2), (3,2,2), (1,2,2,2)` = `4` ways); one 5 (`5+1+1`, `5+2` = `2` ways). Total = `4 + 2 = 6`."
      },
      {
        id: "alg-s29-q20",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bipartite Graph Checking Complexity",
        syllabusTopic: "Graph Traversals",
        question: "An undirected graph `G = (V, E)` is **bipartite** (2-colorable) if and only if it contains no odd-length cycle. Checking whether `G` is bipartite via BFS/DFS takes:",
        options: [
          "`O(V + E)`",
          "`O(V * E)`",
          "`O(V^3)`",
          "`O(2^V)`"
        ],
        answer: 0,
        explanation: "A single BFS or DFS 2-coloring across all connected components checks every vertex and edge once, taking `O(V + E)` time."
      }
    ]
  },

  // =========================================================================
  // SET 30: Mixed All-Topics Algorithms Practice X
  // =========================================================================
  {
    setIndex: 29,
    title: "Set 30: Mixed All-Topics Algorithms X (Asymptotics, Sorting, Greedy, DP, Graphs, NP)",
    subtitle: "Full-syllabus GATE Algorithms mix covering little-o/omega, Insertion Sort inversion identity, Fractional vs 0/1 Knapsack, Partition Problem, Boruvka/MST count, Rabin-Karp rolling hash & P vs NP.",
    checklist: [
      "Strict asymptotic notations (`o`, `omega`) & tight comparison bounds",
      "Swap count of Insertion Sort = inversion count & stability",
      "DP partition, Hamiltonian/Eulerian decision complexity & reductions",
    ],
    traps: [
      "Eulerian circuit decision is in **`P`** (`O(V + E)`, check connectedness + all degrees even), whereas **Hamiltonian cycle** decision is **NP-complete**!",
      "In Insertion Sort, the exact number of element shifts/adjacent swaps equals the exact number of **inversions** in the input array.",
    ],
    questions: [
      {
        id: "alg-s30-q1",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Little-o vs Big-O",
        syllabusTopic: "Asymptotic Notations",
        question: "Which function pair satisfies `f(n) = o(g(n))` (strictly asymptotically smaller: `lim_{n->inf} f(n)/g(n) = 0`)?",
        options: [
          "`f(n) = 100n^2`, `g(n) = n^2`",
          "`f(n) = n^2 * log n`, `g(n) = n^2`",
          "`f(n) = n^(0.99) * (log n)^5`, `g(n) = n`",
          "`f(n) = 2^(n+1)`, `g(n) = 2^n`"
        ],
        answer: 2,
        explanation: "`(n^(0.99) * (log n)^5) / n = (log n)^5 / n^(0.01) -> 0` as `n -> inf`, because any positive polynomial power dominates any polylogarithmic factor."
      },
      {
        id: "alg-s30-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Insertion Sort Exact Swaps Count",
        syllabusTopic: "Elementary Sorting",
        question: "How many adjacent element swaps (shifts) does standard **Insertion Sort** perform on input array `A = [5, 2, 4, 6, 1, 3]`?",
        answer: 9,
        explanation: "Shifts equal the inversion count. Counting right-smaller pairs per element: `5 -> {2,4,1,3}` (`4`), `2 -> {1}` (`1`), `4 -> {1,3}` (`2`), `6 -> {1,3}` (`2`), `1 -> {}` (`0`), `3 -> {}` (`0`). Total = `4 + 1 + 2 + 2 = 9`."
      },
      {
        id: "alg-s30-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Weighted Job Scheduling DP",
        syllabusTopic: "Dynamic Programming I",
        question: "Four jobs have `(start, finish, weight)`: `J1:(1, 3, 5)`, `J2:(2, 5, 6)`, `J3:(4, 6, 5)`, `J4:(6, 7, 4)`. What is the maximum total weight of non-overlapping jobs (half-open intervals `[start, finish)`)?",
        answer: 14,
        explanation: "`J1(1,3,5) + J3(4,6,5) + J4(6,7,4) = 5 + 5 + 4 = 14` (since `3 <= 4` and `6 <= 6`, half-open intervals do not overlap). Compare `J2(2,5,6) + J4(6,7,4) = 10`. Max = `14`."
      },
      {
        id: "alg-s30-q4",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Eulerian vs Hamiltonian Complexity",
        syllabusTopic: "P vs NP",
        question: "Which complexity classification is **TRUE** for general graphs?",
        options: [
          "Both Eulerian Circuit and Hamiltonian Cycle are NP-complete",
          "Eulerian Circuit is in `P`, while Hamiltonian Cycle is NP-complete",
          "Hamiltonian Cycle is in `P`, while Eulerian Circuit is NP-complete",
          "Both Eulerian Circuit and Hamiltonian Cycle are solvable in `O(V + E)`"
        ],
        answer: 1,
        explanation: "Eulerian Circuit only checks connected non-zero-degree component + all even degrees in `O(V + E) in P`. Hamiltonian Cycle is one of Karp's 21 NP-complete problems."
      },
      {
        id: "alg-s30-q5",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Number of Platforms Greedy",
        syllabusTopic: "Greedy Algorithms",
        question: "Trains arrive and depart at times `(arr, dep)`: `(900, 910)`, `(940, 1200)`, `(950, 1120)`, `(1100, 1130)`, `(1500, 1900)`, `(1800, 2000)`. What is the **minimum number of railway platforms** needed so no train waits?",
        answer: 3,
        explanation: "Between `1100` and `1120`, three trains `(940,1200)`, `(950,1120)`, `(1100,1130)` are simultaneously at the station. Maximum overlap = `3`."
      },
      {
        id: "alg-s30-q6",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bellman-Ford vs Dijkstra vs Floyd-Warshall",
        syllabusTopic: "Graph Shortest Paths",
        question: "Which of the following statements about shortest-path algorithms are **TRUE**?",
        options: [
          "Dijkstra with binary heap runs in `O((V + E) log V)` on graphs with non-negative weights",
          "Bellman-Ford can detect negative cycles reachable from the source vertex",
          "Floyd-Warshall takes `O(V^3)` time and `O(V^2)` auxiliary space (in-place update)",
          "Dijkstra always finds shortest paths on ALL DAGs containing arbitrary negative edge weights"
        ],
        answer: [0, 1, 2],
        explanation: "Binary-heap Dijkstra takes `O((V + E) log V)` on non-negative weights; Bellman-Ford detects reachable negative cycles in pass `V`; Floyd-Warshall runs in `O(V^3)` time and `O(V^2)` space. Dijkstra CAN fail on DAGs with negative edges (it may greedily finalize a vertex via a longer non-negative detour before discovering a negative edge)."
      },
      {
        id: "alg-s30-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence via Characteristic Equation",
        syllabusTopic: "Recurrence Relations",
        question: "What is the tight asymptotic growth of `T(n) = 5 * T(n - 1) - 6 * T(n - 2)` with `T(0) = 1, T(1) = 4`?",
        options: [
          "`Theta(2^n)`",
          "`Theta(3^n)`",
          "`Theta(5^n)`",
          "`Theta(n * 3^n)`"
        ],
        answer: 1,
        explanation: "Characteristic equation `r^2 - 5r + 6 = (r - 2)(r - 3) = 0` has roots `2` and `3`. Solve `A + B = 1, 2A + 3B = 4 => B = 2, A = -1`, so `T(n) = 2 * 3^n - 2^n = Theta(3^n)`."
      },
      {
        id: "alg-s30-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Cayley's Formula & MST Spanning Trees",
        syllabusTopic: "Graph Theory & MST",
        question: "In an unweighted complete graph `K_5` (`5` labeled vertices), how many distinct spanning trees exist?",
        answer: 125,
        explanation: "By Cayley's formula, a complete graph `K_n` has `n^(n - 2)` labeled spanning trees. For `n = 5`, `5^(5 - 2) = 5^3 = 125`."
      },
      {
        id: "alg-s30-q9",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Deterministic QuickSort Median-of-Three",
        syllabusTopic: "Comparison Sorting",
        question: "When QuickSort selects the **median of `(first, middle, last)`** as pivot deterministically, what is its worst-case running time on an adversarial input of `n` elements?",
        options: [
          "`Theta(n)`",
          "`Theta(n log n)`",
          "`Theta(n^(1.5))`",
          "`Theta(n^2)`"
        ],
        answer: 3,
        explanation: "Deterministic median-of-three inspects only `3` fixed positions (`O(1)` indices), so an adversarial input sequence can still force unbalanced `(2, n - 3)` splits at every level, yielding `Theta(n^2)` worst-case running time."
      },
      {
        id: "alg-s30-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Egg Dropping / Binary Search Bound",
        syllabusTopic: "Dynamic Programming IV",
        question: "With `2` identical eggs and a `10`-story building, what is the **minimum number of drops guaranteed** in the worst case to find the critical threshold floor?",
        answer: 4,
        explanation: "Maximum floors covered by `k` moves with 2 eggs is `k(k + 1) / 2`. `k = 3 => 6 < 10`; `k = 4 => 4 * 5 / 2 = 10 >= 10`. Minimum worst-case drops = `4` (drop at floors 4, 7, 9, 10)."
      },
      {
        id: "alg-s30-q11",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Minimum Cut Property via Kruskal",
        syllabusTopic: "Minimum Spanning Trees",
        question: "In Kruskal's algorithm, an edge `(u, v)` selected during execution is ALWAYS:",
        options: [
          "The heaviest edge across some cut",
          "A lightest edge crossing the cut separating `u`'s current component from the rest of `V`",
          "Incident to the root vertex",
          "Shorter than every path in `G` between `u` and `v`"
        ],
        answer: 1,
        explanation: "By the Cut Property, when `(u, v)` is considered in non-decreasing weight order and `u, v` lie in different components, every edge crossing the cut `(Comp(u), V \\ Comp(u))` either wasn't processed yet (weight >= `w(u,v)`) or would violate `u`'s component boundary; thus `(u,v)` is a lightest cut edge."
      },
      {
        id: "alg-s30-q12",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Partition Equal Subset Sum Feasibility",
        syllabusTopic: "Dynamic Programming II",
        question: "Consider array `A = [3, 1, 5, 9, 12]`. If we wish to partition `A` into two subsets with equal sum, total sum is `30` (target `15`). How many distinct **unordered pairs `{S1, S2}`** partition `A` with `sum(S1) = sum(S2) = 15`?",
        answer: 1,
        explanation: "The unique partition into two equal-sum subsets of sum `15` is `{{12, 3}, {9, 5, 1}}` (only `1` unordered pair exists)."
      },
      {
        id: "alg-s30-q13",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Bucket Sort Input Assumption",
        syllabusTopic: "Linear-Time Sorting",
        question: "Standard Bucket Sort achieves `O(n)` expected running time on `n` numbers in `[0, 1)` primarily under which assumption?",
        options: [
          "Inputs are already nearly sorted",
          "Inputs are drawn independently from a uniform distribution over `[0, 1)`",
          "Each element is a 32-bit integer",
          "`n` is a power of `2`"
        ],
        answer: 1,
        explanation: "Uniform distribution guarantees `E[n_i^2] = O(1)` for each of `n` equal-width buckets, so total Insertion Sort cost across all buckets sums to `Theta(n)`."
      },
      {
        id: "alg-s30-q14",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Rabin-Karp Modulo Hash Value",
        syllabusTopic: "String Matching",
        question: "Using base `d = 10` and prime `q = 13`, treat string digits directly as base-10 integers. What is the hash value `H(\"31415\") mod 13` computed by Rabin-Karp?",
        answer: 7,
        explanation: "`31415 = 13 * 2416 + 7` (`13 * 2000 = 26000`, rem `5415`; `13 * 400 = 5200`, rem `215`; `13 * 16 = 208`, rem `7`). Thus `31415 mod 13 = 7`."
      },
      {
        id: "alg-s30-q15",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Approximation Ratio of 2-Approx Vertex Cover",
        syllabusTopic: "Approximation / P & NP",
        question: "The greedy maximal-matching 2-approximation algorithm for Minimum Vertex Cover picks both endpoints `(u, v)` of an uncovered edge repeatedly. Why is its output size guaranteed `<= 2 * OPT`?",
        options: [
          "Every graph has `OPT >= |V| / 2`",
          "The chosen edges form a matching `M`, and any optimal vertex cover must contain at least one endpoint of every edge in `M`",
          "Greedy always picks vertices of degree `>= 2`",
          "Every edge shares a vertex with at most two other edges"
        ],
        answer: 1,
        explanation: "Because edges in `M` share no vertices (disjoint), any valid vertex cover must pick `>= 1` vertex per edge in `M`, giving `OPT >= |M|`. The algorithm returns `2 * |M| <= 2 * OPT` vertices."
      },
      {
        id: "alg-s30-q16",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · All-Pairs Shortest Path Diameter",
        syllabusTopic: "Graph Shortest Paths",
        question: "In an unweighted undirected cycle graph `C_9` (`9` vertices), what is its graph **diameter** `max_{u, v} dist(u, v)`?",
        answer: 4,
        explanation: "In an undirected cycle `C_n`, maximum shortest-path distance between any two vertices is `floor(n / 2)`. For `n = 9`, `floor(9 / 2) = 4`."
      },
      {
        id: "alg-s30-q17",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Mixed Alg · Recurrence vs Master Theorem Applicability",
        syllabusTopic: "Master Theorem",
        question: "To which of the following recurrences does the standard 3-case **Master Theorem** directly apply?",
        options: [
          "`T(n) = 2 T(n/2) + n log n`",
          "`T(n) = 2 T(n/2) + 2^n`",
          "`T(n) = 2^n T(n/2) + n^n`",
          "`T(n) = 4 T(n/2) + n`"
        ],
        answer: [0, 1, 3],
        explanation: "Case 2 extended applies to `2T(n/2) + n log n` (`Theta(n log^2 n)`); Case 3 applies to `2T(n/2) + 2^n` (regularity `2*2^(n/2) <= c*2^n` holds for large `n`); Case 1 applies to `4T(n/2) + n`. In `2^n T(n/2) + n^n`, `a = 2^n` is NOT a constant!"
      },
      {
        id: "alg-s30-q18",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Bitonic / Maximum Element Binary Search",
        syllabusTopic: "Divide & Conquer",
        question: "Using binary search to find the unique peak element in a unimodal array of length `n = 15`, at most how many array element comparisons (`A[mid] < A[mid+1]`) are performed?",
        answer: 4,
        explanation: "With `lo = 0, hi = 14`, binary search halves `[lo, hi]` until `lo == hi`: lengths `15 -> 7 -> 3 -> 1` -> at most `ceil(log2 15) = 4` comparisons (`2^4 = 16 > 15`)."
      },
      {
        id: "alg-s30-q19",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Mixed Alg · Optimal Substructure Counterexample",
        syllabusTopic: "Dynamic Programming Fundamentals",
        question: "Which problem **FAILS** the Optimal Substructure property in general graphs containing cycles?",
        options: [
          "Unweighted Shortest Path",
          "Unweighted Longest Simple Path",
          "Minimum Spanning Tree",
          "Matrix Chain Multiplication"
        ],
        answer: 1,
        explanation: "Combinatorial longest simple path between `u` and `v` via `w` cannot independently compose optimal `u -> w` and `w -> v` subpaths because those subpaths might share vertices!"
      },
      {
        id: "alg-s30-q20",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mixed Alg · Tarjan's Bridge Count",
        syllabusTopic: "Graph Traversals",
        question: "How many **bridges (cut edges)** exist in an undirected graph on `6` vertices `{1..6}` formed by taking a `K_3` on `{1, 2, 3}`, a `K_3` on `{4, 5, 6}`, and connecting them with single edge `(3, 4)`?",
        answer: 1,
        explanation: "Edges inside the two triangles `{1,2,3}` and `{4,5,6}` each lie on a cycle and are NOT bridges. Only edge `(3, 4)` separates the two triangles, so there is `1` bridge."
      }
    ]
  }
];
