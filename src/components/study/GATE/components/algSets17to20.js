// GATE CSE Algorithms Question Sets: Sets 17 to 20 (20 GATE Qs per set = 80 Qs)

export const ALG_SETS_17_TO_20 = [
  // =========================================================================
  // SET 17: Single-Source Shortest Paths — Dijkstra, Bellman-Ford & DAGs
  // =========================================================================
  {
    setIndex: 16,
    title: "Set 17: Single-Source Shortest Paths — Dijkstra & Bellman-Ford",
    subtitle: "Covers Dijkstra negative-edge pitfalls, Bellman-Ford negative cycle & difference constraints, DAG SSSP, Dial's buckets, and A* admissibility.",
    checklist: [
      "Dijkstra's greedy invariant vs negative-weight failure counterexamples",
      "Bellman-Ford `V - 1` relaxation iterations (`O(V * E)`) & `V`-th pass negative-cycle detection",
      "Systems of Difference Constraints (`x_j - x_i <= b_k`), DAG SSSP `O(V + E)`, and A* heuristics",
    ],
    traps: [
      "Adding a uniform positive constant `+C` to EVERY edge weight can CHANGE shortest paths because paths with MORE edges get penalized by `+k * C`!",
      "Bellman-Ford detects ANY negative-weight cycle **reachable** from the source `s` on the `V`-th pass (`O(VE)`).",
    ],
    questions: [
      {
        id: "alg-s17-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bellman-Ford Pass Count",
        syllabusTopic: "Total Edge Relaxations V=8, E=20",
        question: "Standard Bellman-Ford (`V - 1` main passes relaxing ALL directed edges, followed by `1` negative-cycle verification pass checking ALL edges) runs on a directed graph with `V = 8` vertices and `E = 20` edges. How many total edge checks/relaxation attempts execute across all passes?",
        answer: 160,
        explanation: "`(8 - 1) + 1 = 8` passes across `20` edges = `8 * 20 = 160` edge checks (or `140` if excluding verification — here `7 * 20 + 20 = 160`)."
      },
      {
        id: "alg-s17-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Dijkstra Negative Edge Trap",
        syllabusTopic: "Non-Cyclic Negative Weight Failure",
        question: "Directed graph `{S, A, B}` has edges `S->A: 4`, `S->B: 6`, `B->A: -5` (`NO` negative cycle exists). Running standard Dijkstra from `S` permanently finalizes `dist[A]` as:",
        options: [
          "`1` (optimal shortest path)",
          "`4` (WRONG — `A` pops from Min-Heap BEFORE `B=6` discovers `S -> B -> A` of cost `6 - 5 = 1`!)",
          "`-5`",
          "Infinite loop"
        ],
        answer: 1,
        explanation: "Dijkstra settles `A` at distance `4` greedily (`4 < 6`) and never re-opens `A` once `B = 6` later improves `A` to `1`."
      },
      {
        id: "alg-s17-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Edge Relaxation Trace Dijkstra",
        syllabusTopic: "Shortest Path Value on Directed Graph",
        question: "Directed weighted graph on `{0..4}` has edges: `(0,1,10), (0,2,3), (1,2,1), (2,1,4), (1,3,2), (2,3,8), (2,4,2), (3,4,7), (4,3,9)`. Starting Dijkstra from `0`, compute `dist[1] + dist[3] + dist[4]`:",
        answer: 21,
        explanation: "`d[0]=0`, `d[2]=3`. From `2`: `d[1]=3+4=7`, `d[4]=3+2=5`, `d[3]=3+8=11`. Pop `4` (`5`): `5+9=14` (no improve). Pop `1` (`7`): `7+2=9` improves `d[3]=9`! Final: `d[1]=7, d[3]=9, d[4]=5` -> `7 + 9 + 5 = 21`."
      },
      {
        id: "alg-s17-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Shortest Path Variants Comparison",
        syllabusTopic: "Dijkstra, Bellman-Ford, DAG & +C Shift",
        question: "Which Single-Source Shortest Path statements are TRUE?",
        options: [
          "Topologically ordered DAG SSSP runs in `O(V + E)` time AND cleanly supports negative edge weights",
          "In a weighted graph, adding constant `+10` to every edge weight can CHANGE which `s-to-t` path is shortest",
          "Binary-Heap Dijkstra runs in `O((V + E) log V)` while Fibonacci-Heap Dijkstra achieves `O(E + V log V)` amortized",
          "Dijkstra's algorithm runs correctly whenever NO negative-weight cycles exist (even with negative edges)"
        ],
        answer: [0, 1, 2],
        explanation: "Dijkstra can return wrong shortest paths whenever ANY negative edge exists, even if the graph has zero cycles!"
      },
      {
        id: "alg-s17-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE System of Difference Constraints",
        syllabusTopic: "Constraint Graph Negative Cycle Infeasibility",
        question: "A linear constraint system `x_2 - x_1 <= 2`, `x_3 - x_2 <= -4`, `x_1 - x_3 <= 1` (`x_j - x_i <= w`) is modeled as a weighted directed graph `i -> j` with weight `w` and checked by Bellman-Ford. Is a real solution `(x_1, x_2, x_3)` feasible?",
        options: [
          "Yes, infinitely many solutions exist",
          "**NO** — cycle `1 -> 2 -> 3 -> 1` sums to `2 - 4 + 1 = -1 < 0` (`negative cycle => infeasible!`)",
          "Yes, unique solution `(0, 2, -2)`",
          "Only feasible if `x_i >= 0`"
        ],
        answer: 1,
        explanation: "Summing the 3 inequalities yields `0 <= -1` (contradiction!) — corresponding directly to the negative-weight cycle `-1` in the constraint graph."
      },
      {
        id: "alg-s17-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Shortest Path Edge-Count Bounded DP",
        syllabusTopic: "At Most K Edges Shortest Path",
        question: "Compute the shortest-path distance from vertex `1` to vertex `4` using **AT MOST `k = 2` edges** (`Bellman-Ford` capped at 2 iterations!) in graph: `(1,2,10), (1,3,2), (3,2,1), (2,4,1), (3,4,8)`:",
        answer: 10,
        explanation: "With `<= 2` edges: paths `1->4` (no direct edge), `1->3->4 = 2 + 8 = 10`, `1->2->4 = 10 + 1 = 11` (`1->3->2->4 = 4` takes `3` edges — forbidden under `k <= 2`!). Minimum = `10`!"
      },
      {
        id: "alg-s17-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Dijkstra Pop Order Uniqueness",
        syllabusTopic: "Settled in Non-Decreasing Distance Order",
        question: "When all edge weights are strictly **non-negative (`>= 0`)**, in what order does Dijkstra's algorithm extract vertices from its Min-Priority Queue?",
        options: [
          "Alphabetical vertex ID order",
          "Strictly **non-decreasing order of true shortest-path distances** `dist[s -> v]` from source `s`",
          "BFS edge-hop count order always",
          "Topological order"
        ],
        answer: 1,
        explanation: "Since edges only add `>= 0` weight, once the smallest frontier vertex `u` pops, no future path can reach any subsequent node closer than `dist[u]`."
      },
      {
        id: "alg-s17-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Counting Number of Distinct Shortest Paths",
        syllabusTopic: "Modified Dijkstra pathCount[v]",
        question: "Directed graph `{1, 2, 3, 4, 5}` has edges `(1,2,2), (1,3,2), (2,4,3), (3,4,3), (1,4,5), (4,5,1)`. How many **distinct shortest paths** exist from `1` to `5` (`dist[5] = 6`)?",
        answer: 3,
        explanation: "Shortest `1 -> 4` paths of cost `5`: `1->2->4` (`5`), `1->3->4` (`5`), `1->4` (`5`) -> `3` paths to `4`, extending via `(4,5,1)` to `3` shortest paths of cost `6` to `5`!"
      },
      {
        id: "alg-s17-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Bellman-Ford Early Stopping Optimization",
        syllabusTopic: "Terminating When No Edge Relaxes",
        question: "In practical Bellman-Ford implementations, adding a `changed` boolean flag per pass terminates immediately once zero relaxations occur. If edges happen to be relaxed in **topological order** on a DAG, after how many passes does Bellman-Ford stop?",
        options: ["1 pass (plus 1 early-exit check pass)", "V - 1 passes always", "E passes", "log V passes"],
        answer: 0,
        explanation: "All shortest distances settle in Pass 1 when edges align topologically; Pass 2 detects zero updates and exits early!"
      },
      {
        id: "alg-s17-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Multiplying Path Reliabilities via -log(p)",
        syllabusTopic: "Log-Sum Reduction to Shortest Path",
        question: "Reliability of links `(u,v)` (`0 < p <= 1`) multiplies along a path `prod(p_e)`. To find the most reliable path using standard **non-negative weight Dijkstra**, edge weight `w(e)` must be set to `-log(p_e) >= 0`! If edges on a path have reliabilities `0.5, 0.25, 0.5`, what is `-log2(path_reliability)`?",
        answer: 4,
        explanation: "`-log2(0.5 * 0.25 * 0.5) = -log2(1/16) = 4` (`1 + 2 + 1 = 4`)."
      },
      {
        id: "alg-s17-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE A* Search Admissibility & Consistency",
        syllabusTopic: "Heuristic Optimality Rules",
        question: "In **A* Shortest Path** (`f(n) = g(n) + h(n)`), which heuristic properties hold?",
        options: [
          "`h(n)` is **Admissible** iff `h(n) <= dist*(n, goal)` everywhere (never overestimates true remaining cost)",
          "`h(n)` is **Consistent (Monotone)** iff `h(u) <= w(u, v) + h(v)` for every edge `(u, v)`, implying `f` never decreases and visited nodes need ZERO re-expansion",
          "Every Consistent heuristic with `h(goal) = 0` is necessarily Admissible",
          "An inadmissible heuristic (`h(n) > dist*`) ALWAYS guarantees finding the exact optimal shortest path"
        ],
        answer: [0, 1, 2],
        explanation: "Overestimating remaining cost (`h(n) > dist*`) can prematurely prune the true optimal path, violating optimality."
      },
      {
        id: "alg-s17-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Dial's Bucket Algorithm Bounded C",
        syllabusTopic: "Integer Weights <= C in O(V*C + E)",
        question: "When all edge weights are small non-negative integers `<= C` (e.g., `C = 10`), **Dial's algorithm** speeds up Dijkstra by replacing the Min-Heap with:",
        options: [
          "Sorted arrays",
          "A circular bucket array of size `V * C + 1` (or `(C + 1)` buckets), dropping priority-queue `log V` factor to `O(V * C + E)`!",
          "Bellman-Ford passes",
          "Fibonacci heaps"
        ],
        answer: 1,
        explanation: "Buckets indexed modulo `(C + 1)` let `insert` and `extractMin` scan sequentially in amortized `O(V * C + E)`!"
      },
      {
        id: "alg-s17-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Bottleneck Minimax Path (Dijkstra Mod)",
        syllabusTopic: "Minimizing Max Edge on Path",
        question: "In graph `S->A(6), S->B(4), B->A(5), A->T(3), B->T(8)`, find the `S-to-T` path minimizing the **single heaviest edge weight** along the path (`min_path max(edge)`). What is that minimax bottleneck weight?",
        answer: 5,
        explanation: "`S->A->T` has max `6`; `S->B->T` has max `8`; `S->B->A->T` uses edges `{4, 5, 3}` with max `5`!"
      },
      {
        id: "alg-s17-q14",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Bidirectional BFS Speedup",
        syllabusTopic: "b^(d/2) + b^(d/2) Search Space",
        question: "To find the shortest unweighted path of length `d` between known `s` and `t` in a graph of branching factor `b`, running simultaneous **Bidirectional BFS** cuts explored states from `O(b^d)` down to:",
        options: ["`O(b * d)`", "`O(b^(d / 2))`", "`O(d log b)`", "`O(b^(2d))`"],
        answer: 1,
        explanation: "Meeting halfway expands two radius-`d/2` balls (`2 * b^(d/2)` states), exponentially smaller than `b^d`!"
      },
      {
        id: "alg-s17-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Maximum-Edge Shortest Path Weight Bound",
        syllabusTopic: "V-1 Tight Worst-Case Iterations",
        question: "On a directed chain `V -> V-1 -> ... -> 2 -> 1` (`10` vertices, `9` edges `(i, i-1, 1)`), edges are supplied to Bellman-Ford in **forward vertex order** `(1,0)`, `(2,1)` ... i.e. reverse topological order `1->2` relax order (`(2->1)` listed BEFORE `(3->2)`, `(10->9)` listed LAST!). Starting source at `10`, how many complete Bellman-Ford passes are needed before `dist[1]` settles at `9`?",
        answer: 9,
        explanation: "Pass 1 only settles `9`; Pass 2 settles `8`, ..., Pass `9` (`V - 1`) finally relaxes `(2->1)` to settle `1` (`9` passes!)."
      },
      {
        id: "alg-s17-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Dense Graph Unsorted Dijkstra Choice",
        syllabusTopic: "O(V^2) Beats O(E log V) When E ~ V^2",
        question: "On a completely dense weighted graph (`E = Theta(V^2)` edges), which Dijkstra priority-queue implementation achieves the FASTEST worst-case time?",
        options: [
          "Binary Heap (`O(E log V) = O(V^2 log V)`)",
          "Simple **Unsorted Array** (`V` `O(V)` min-scans + `E` `O(1)` updates = `O(V^2)`, OR Fibonacci Heap `O(E + V log V) = O(V^2)`!)",
          "Bellman-Ford (`O(V^3)`)",
          "Sorted Array (`O(V * E) = O(V^3)`)"
        ],
        answer: 1,
        explanation: "Unsorted array eliminates the `log V` factor on `E = V^2` relaxations cleanly in simple `Theta(V^2)` time without Fibonacci constant overhead!"
      },
      {
        id: "alg-s17-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Second-Shortest Path / Shortest Path With 1 Coupon",
        syllabusTopic: "State-Space Graph Layered (u, usedCoupon)",
        question: "Graph `{1->2: 10, 2->4: 10, 1->3: 6, 3->4: 8}`. You have `1` magic coupon that halves **ONE** edge weight (`floor(w / 2)`) along your `1 -> 4` journey (`10->5, 6->3, 8->4`). What is the MINIMUM cost from `1` to `4` using at most `1` coupon?",
        answer: 10,
        explanation: "`1->3->4` halving `8->4`: `6 + 4 = 10` (`1->2->4` halving `10->5` gives `5 + 10 = 15`). Min = `10`!"
      },
      {
        id: "alg-s17-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Negative Cycle Reached vs Unreachable",
        syllabusTopic: "Bellman-Ford Starting at Single Source s",
        question: "If a directed graph contains a negative-weight cycle completely **unreachable** from source `s`, what happens when running Bellman-Ford starting ONLY from `s` with `dist[s] = 0` and `dist[others] = +INF`?",
        options: [
          "`V`-th pass still triggers negative-cycle alert",
          "`V`-th pass sees ZERO relaxations cleanly because `INF + neg` never relaxes `+INF`, so `s` computes valid shortest distances without detecting the isolated negative cycle",
          "Infinite loop occurs",
          "Crashes on overflow"
        ],
        answer: 1,
        explanation: "To detect ANY negative cycle anywhere in a disconnected graph, initialize ALL `dist[v] = 0` (dummy super-source) before running Bellman-Ford!"
      },
      {
        id: "alg-s17-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Shortest Path Tree Edge Sum",
        syllabusTopic: "Dijkstra SPT Total Weight vs Distance",
        question: "In undirected graph `w(0,1)=2, w(0,2)=6, w(1,2)=3, w(1,3)=8, w(2,3)=2`, build Dijkstra's Shortest Path Tree (`SPT`) rooted at `0`. What is `dist[0] + dist[1] + dist[2] + dist[3]`?",
        answer: 14,
        explanation: "`d[0]=0`, `d[1]=2`, `d[2] = min(6, 2+3) = 5`, `d[3] = min(2+8=10, 5+2=7) = 7`. Sum = `0 + 2 + 5 + 7 = 14`."
      },
      {
        id: "alg-s17-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE SSSP Paradigms Verification",
        syllabusTopic: "Summary Checks",
        question: "Which SSSP complexity & correctness facts are TRUE?",
        options: [
          "Unweighted graphs take `O(V + E)` via standard BFS",
          "Graphs with arbitrary edge weights (no negative cycles reachable from `s`) take `O(V * E)` via Bellman-Ford",
          "Non-negative weighted graphs take `O((V + E) log V)` via Binary-Heap Dijkstra",
          "Dijkstra works cleanly on undirected graphs with negative edges without modification"
        ],
        answer: [0, 1, 2],
        explanation: "Every undirected negative edge `u - v` (`w < 0`) immediately creates a back-and-forth negative 2-cycle (`u -> v -> u` of weight `2w < 0`), breaking Dijkstra AND Bellman-Ford shortest simple paths!"
      }
    ]
  },

  // =========================================================================
  // SET 18: All-Pairs Shortest Paths — Floyd-Warshall & Johnson's Algorithm
  // =========================================================================
  {
    setIndex: 17,
    title: "Set 18: All-Pairs Shortest Paths — Floyd-Warshall & Johnson's",
    subtitle: "Covers Floyd-Warshall k-loop correctness, negative-cycle diagonals, Warshall transitive closure, Minimax APSP, and Johnson's reweighting.",
    checklist: [
      "Floyd-Warshall `O(V^3)` DP invariant (`intermediate vertices in {1..k}`)",
      "Why `k` MUST be the outermost loop (`k-i-j`) & diagonal negative cycle test",
      "Johnson's sparse APSP `O(V^2 log V + V E)` potential reweighting proof",
    ],
    traps: [
      "Reordering Floyd-Warshall loops as `(i, j, k)` checks each intermediate `k` prematurely BEFORE pairs `(i, k)` / `(k, j)` settle -> FAILS silently!",
      "In Johnson's algorithm, `w'(u, v) = w(u, v) + h(u) - h(v) >= 0` holds universally by Triangle Inequality `h(v) <= h(u) + w(u, v)`!",
    ],
    questions: [
      {
        id: "alg-s18-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Floyd-Warshall Loop Order Bug",
        syllabusTopic: "Why k Must Be Outermost",
        question: "In Floyd-Warshall (`D[i][j] = min(D[i][j], D[i][k] + D[k][j])`), putting the `k` loop **INSIDE** (`for i: for j: for k:`) fails to find exact shortest paths because:",
        options: [
          "Diagonal entries exceed `0`",
          "At fixed `(i, j)`, `D[i][k]` and `D[k][j]` may NOT yet include multi-hop paths using vertices `< k`, missing chained shortcuts unless repeated 3 times!",
          "Takes `O(V^4)` time",
          "Only works for undirected trees"
        ],
        answer: 1,
        explanation: "Outer loop `k = 1..V` guarantees by induction that BOTH `D[i][k]` and `D[k][j]` already represent optimal paths through `{1..k-1}` before considering vertex `k`."
      },
      {
        id: "alg-s18-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Johnson Potential Reweighting Check",
        syllabusTopic: "Computing Reweighted Non-Negative Edges",
        question: "Bellman-Ford from super-source `s` yields potentials `h = [h(1)=0, h(2)=-3, h(3)=-1, h(4)=-5]`. Given directed edge `(2 -> 4)` of original weight `w(2, 4) = 1`, what non-negative reweighted cost `w'(2, 4) = w(2, 4) + h(2) - h(4)` does Johnson's Dijkstra run on?",
        answer: 3,
        explanation: "`w'(2, 4) = 1 + (-3) - (-5) = 1 - 3 + 5 = 3 >= 0`."
      },
      {
        id: "alg-s18-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Floyd-Warshall After k=2 Trace",
        syllabusTopic: "Intermediate Subproblem Step Matrix",
        question: "Consider `4`-vertex directed graph (`1..4`) with direct edges: `1->2: 3`, `2->1: 8`, `2->3: 2`, `3->1: 5`, `3->4: 1`, `4->1: 2`, `1->4: 7` (`no other finite edges`). Run Floyd-Warshall through `k = 1` and `k = 2` (`allowed intermediates {1, 2}`). Right after finishing `k = 2`, what is `D[4][3] + D[3][2]`?",
        answer: 15,
        explanation: "Initial: `D[4][1]=2, D[1][2]=3, D[2][3]=2, D[3][1]=5`. After `k = 1` (allow via `1`): `D[3][2] = min(INF, 5 + 3) = 8`, `D[4][2] = min(INF, 2 + 3) = 5`, `D[2][4] = 8 + 7 = 15`. After `k = 2` (allow via `{1, 2}`): `D[4][3] = min(INF, D[4][2] + D[2][3]) = 5 + 2 = 7`, while `D[3][2]` remains `8`. Sum `D[4][3] + D[3][2] = 7 + 8 = 15`."
      },
      {
        id: "alg-s18-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE APSP Algorithm Comparisons",
        syllabusTopic: "Floyd-Warshall vs Johnson vs Sparse Repeated Dijkstra",
        question: "Which All-Pairs Shortest Paths (APSP) statements are TRUE (`|V| = n, |E| = m`)?",
        options: [
          "Floyd-Warshall takes `Theta(n^3)` time and `Theta(n^2)` space using in-place matrix updates (even with negative edges, provided no negative cycles)",
          "On sparse graphs (`m = O(n)`) with negative edges, Johnson's algorithm runs in `O(n^2 log n + n*m) = O(n^2 log n)`, asymptotically beating Floyd-Warshall's `O(n^3)`!",
          "For unweighted directed graphs, repeated BFS from all `n` vertices computes APSP in `O(n * m)`",
          "Johnson's reweighting changes which path is shortest between `(u, v)` whenever negative edges are present"
        ],
        answer: [0, 1, 2],
        explanation: "Every `u->v` path telescopes `h` potentials cleanly (`sum w' = sum w + h(u) - h(v)`), adding a fixed path-independent offset so optimal paths remain 100% unchanged!"
      },
      {
        id: "alg-s18-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Johnson Potential Proof",
        syllabusTopic: "Why Triangle Inequality Ensures w' >= 0",
        question: "In Johnson's algorithm, we add dummy vertex `s` with `0`-weight edges `s -> v` to all `v in V`, run Bellman-Ford to get `h(v) = dist(s, v)`, and define `w'(u, v) = w(u, v) + h(u) - h(v)`. Why is `w'(u, v) >= 0` ALWAYS guaranteed?",
        options: [
          "All original edges are positive",
          "At Bellman-Ford termination, every edge `(u, v)` satisfies `h(v) <= h(u) + w(u, v)` (`=> w(u, v) + h(u) - h(v) >= 0`!)",
          "`h(u) >= h(v)` everywhere",
          "Dummy vertex absorbs all negatives"
        ],
        answer: 1,
        explanation: "Direct consequence of shortest-path Triangle Inequality `d(s, v) <= d(s, u) + w(u, v)`!"
      },
      {
        id: "alg-s18-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Warshall Transitive Closure",
        syllabusTopic: "Counting Reachable Pairs in Closure",
        question: "Directed graph on `5` vertices `{1..5}` has directed edges `1->2, 2->3, 3->1, 4->3, 5->4`. How many ordered pairs `(u, v)` (`u != v`, non-reflexive pairs!) have a directed path of length `>= 1` from `u` to `v`?",
        answer: 13,
        explanation: "The directed 3-cycle `{1, 2, 3}` produces `3 * 2 = 6` ordered pairs (`u != v`): `1 -> {2,3}`, `2 -> {1,3}`, `3 -> {1,2}`. Vertex `4` reaches `{3, 1, 2}` (`3` pairs), and vertex `5` reaches `{4, 3, 1, 2}` (`4` pairs). Total distinct reachable pairs (`u != v`) = `6 + 3 + 4 = 13`."
      },
      {
        id: "alg-s18-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Shortest Cycle via Floyd-Warshall",
        syllabusTopic: "Positive-Weight Directed Shortest Cycle",
        question: "In a positively weighted directed graph (`w > 0`), initializing `D[i][i] = +INF` (instead of `0`) before running Floyd-Warshall lets you find the **shortest directed cycle** simply by taking:",
        options: [
          "`min_{i} D[i][i]` after completion (`O(V^3)`)",
          "`max_{i} D[i][i]`",
          "`min_{i != j} (D[i][j])`",
          "Not possible with Floyd-Warshall"
        ],
        answer: 0,
        explanation: "Leaving `D[i][i] = INF` forces `i -> ... -> i` paths to traverse `>= 1` edges, so `min_i D[i][i]` returns the exact shortest directed cycle length!"
      },
      {
        id: "alg-s18-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Floyd-Warshall Path Reconstruction (next[][])",
        syllabusTopic: "Number of Negative Cycles vs Johnson Abort",
        question: "A `4`-vertex directed graph runs Floyd-Warshall through `k = 4`, ending with main diagonal `D[i][i]` entries `[0, -2, -2, 0]`. How many vertices currently have `D[i][i] < 0`, indicating they lie on a negative-weight cycle?",
        answer: 2,
        explanation: "Vertices with `D[i][i] < 0` (`2` vertices: indices 2 and 3) lie directly on a negative-weight cycle."
      },
      {
        id: "alg-s18-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Floyd-Warshall Space Optimization Bug Check",
        syllabusTopic: "Why In-Place 2D Array Is Safe",
        question: "Why does overwriting the single `N x N` array `D[i][j]` in-place (instead of maintaining `D^(k)` and `D^(k-1)`) STILL give exact results in Floyd-Warshall (when ZERO negative cycles exist)?",
        options: [
          "`D[i][k]` and `D[k][j]` NEVER benefit from revisiting vertex `k` itself along a non-negative cycle, so `D^(k)[i][k] == D^(k-1)[i][k]` ALWAYS!",
          "`D` updates backward only",
          "`k` runs in reverse",
          "In-place actually fails when `w >= 0`"
        ],
        answer: 0,
        explanation: "A shortest simple path to or from `k` never passes through `k` strictly internally without negative cycles, leaving row `k` and col `k` unchanged during step `k`!"
      },
      {
        id: "alg-s18-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Repeated Min-Plus Matrix Squaring",
        syllabusTopic: "Number of O(V^3) Doublings for V=64",
        question: "Computing APSP via repeated **min-plus matrix squaring** (`D^(2m) = D^(m) (*) D^(m)`) needs `D^(V - 1)`. Using exponentiation-by-squaring (`D^1 -> D^2 -> D^4 -> ...`), how many matrix multiplications run for `V = 65` (`>= 64`)?",
        answer: 6,
        explanation: "`D^1 -> D^2 -> D^4 -> D^8 -> D^16 -> D^32 -> D^64` takes exact `ceil(log2(64)) = 6` squarings (`O(V^3 log V)` total)."
      },
      {
        id: "alg-s18-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Matrix APSP Algebraic Semirings",
        syllabusTopic: "Min-Plus, Transitive Closure & Widest Path",
        question: "Which APSP problems share the exact `O(V^3)` triple-loop Floyd-Warshall DP framework by substituting associative/distributive `(+, *)` semiring operators?",
        options: [
          "Standard Shortest Paths: `(min, +)`",
          "Reachability / Transitive Closure (Warshall): `(OR, AND)`",
          "All-Pairs Maximum Capacity / Widest Path: `(max, min)` (`D[i][j] = max(D[i][j], min(D[i][k], D[k][j]))`)",
          "Exact Longest Simple Path in a graph with positive cycles: `(max, +)`"
        ],
        answer: [0, 1, 2],
        explanation: "Longest Simple Path does NOT allow non-simple repeated cycles and fails Floyd-Warshall (NP-Hard on cyclic graphs!)."
      },
      {
        id: "alg-s18-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Warshall Bitset Optimization",
        syllabusTopic: "V^3 / 64 Speedup With 64-Bit OR",
        question: "In Warshall's Transitive Closure (`if (R[i][k]) for j: R[i][j] |= R[k][j]`), storing each row `R[i]` as a `64`-bit bitset array reduces time complexity on practical 64-bit CPUs to:",
        options: [
          "`O(V^2)`",
          "`O(V^3 / w)` where `w = 64` (bitwise row-OR skips row when `R[i][k] == 0`!)",
          "`O(V log V)`",
          "`O(2^V)`"
        ],
        answer: 1,
        explanation: "Row-level bitwise OR processes 64 column booleans per machine instruction, giving `~64x` speedup (`O(V^3 / 64)`)."
      },
      {
        id: "alg-s18-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Widest Path Matrix Update",
        syllabusTopic: "Maximum Bandwidth APSP Trace",
        question: "A 4-node network has directional link capacities: `1->2: 10`, `2->3: 6`, `3->4: 8`, `1->4: 4`, `1->3: 7`. Using widest-path `max(D[i][j], min(D[i][k], D[k][j]))`, what is the maximum bottleneck bandwidth from node `1` to node `4`?",
        answer: 7,
        explanation: "Paths `1 -> 4`: direct (`4`), `1->2->3->4` (`min(10, 6, 8) = 6`), `1->3->4` (`min(7, 8) = 7`!) -> maximum capacity `7`."
      },
      {
        id: "alg-s18-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Johnson Step Failure Check",
        syllabusTopic: "Detecting Negative Cycles Before Dijkstra",
        question: "What happens inside Johnson's algorithm if the initial Bellman-Ford step from dummy node `s` detects a negative-weight cycle?",
        options: [
          "Continues with `h(v) = 0`",
          "Immediately **aborts** and reports a negative cycle exists (because Dijkstra cannot run cleanly and all-pairs shortest paths are `-INF`)",
          "Ignores only that cycle",
          "Flips negative edges positive"
        ],
        answer: 1,
        explanation: "Since `s -> v` reaches every vertex in `G`, Bellman-Ford catches ALL negative cycles in `G` upfront; if any exists, APSP is ill-defined (`-INF`)."
      },
      {
        id: "alg-s18-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Unweighted Matrix All-Pairs Sum",
        syllabusTopic: "Graph Center / Wiener Index",
        question: "In a `4`-vertex cycle graph `0 - 1 - 2 - 3 - 0` (undirected unit weights), compute the sum of ALL `4 * 4 = 16` shortest-path entries `sum_{i,j} dist(i, j)`:",
        answer: 16,
        explanation: "For each of the 4 vertices, distances to `{self, 2 neighbors, opposite}` are `0 + 1 + 1 + 2 = 4`. Total `4 * 4 = 16`!"
      },
      {
        id: "alg-s18-q16",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE Graph Eccentricity & Radius/Diameter",
        syllabusTopic: "APSP Structural Metrics",
        question: "Using the APSP matrix `D`, what are `(Graph Diameter, Graph Radius)` defined as?",
        options: [
          "`(max_i max_j D[i][j], min_i max_j D[i][j])`",
          "`(min_i max_j D[i][j], max_i max_j D[i][j])`",
          "`(sum D / V, min_i min_j D)`",
          "`(max D, min_{i!=j} D)`"
        ],
        answer: 0,
        explanation: "Eccentricity `e(v) = max_u D[v][u]`; Diameter is the maximum eccentricity and Radius is the minimum eccentricity."
      },
      {
        id: "alg-s18-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Reconstructing Path Length + Edge Count",
        syllabusTopic: "Johnson Original Weight Recovery",
        question: "In Johnson's algorithm (`h(u) = 4, h(v) = -2`), Dijkstra on reweighted `w'` outputs `dist'(u, v) = 13`. What was the true shortest distance `dist(u, v)` under original weights `w` (`dist'(u,v) + h(v) - h(u)`)?",
        answer: 7,
        explanation: "Every `u->v` path telescopes `w'(P) = w(P) + h(u) - h(v)`, so `dist(u, v) = dist'(u, v) - h(u) + h(v) = 13 - 4 + (-2) = 7`!"
      },
      {
        id: "alg-s18-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Offline Query With New Edge Added",
        syllabusTopic: "Incremental APSP Update in O(V^2)",
        question: "Suppose we ALREADY have the complete `V x V` shortest-path matrix `D` for graph `G`, and ONE new undirected edge `(a, b)` of weight `w` is added. Updating ALL `V^2` distances in `D` takes:",
        options: [
          "`O(V^3)` full Floyd-Warshall rerun",
          "`O(V^2)` checking `D[i][j] = min(D[i][j], D[i][a] + w + D[b][j], D[i][b] + w + D[a][j])` for every `(i, j)`",
          "`O(V)`",
          "`O(E log V)`"
        ],
        answer: 1,
        explanation: "Since edge `(a, b)` can be traversed at most once on any shortest simple path, a single `O(V^2)` scan updates all pairs!"
      },
      {
        id: "alg-s18-q19",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE Floyd Iterations Constant",
        syllabusTopic: "Total Scalar Min-Additions",
        question: "Exact number of innermost `min(D[i][j], D[i][k] + D[k][j])` evaluations performed by Floyd-Warshall on a `10`-vertex graph (`V^3`)?",
        answer: 1000,
        explanation: "Three nested loops `1..10` perform exact `10^3 = 1000` relaxation checks."
      },
      {
        id: "alg-s18-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE APSP Method Selection",
        syllabusTopic: "Matching Graph Density & Weights",
        question: "Which APSP algorithm choices are optimal for the given graph regime (`|V| = n, |E| = m`)?",
        options: [
          "Dense graph (`m ~ n^2`) with arbitrary positive/negative weights -> **Floyd-Warshall** (`O(n^3)`)",
          "Sparse graph (`m = O(n)`) with negative edges -> **Johnson's Algorithm** (`O(n^2 log n)`)",
          "Sparse graph (`m = O(n)`) with ONLY non-negative edges -> **`n` independent Binary-Heap Dijkstra runs** (`O(n * m log n) = O(n^2 log n)`, no Bellman-Ford step needed!)",
          "Unweighted sparse graph (`m = O(n)`) -> **Johnson's + Floyd-Warshall** (`O(n^3)` beats BFS)"
        ],
        answer: [0, 1, 2],
        explanation: "`n` BFS runs solve unweighted APSP in `O(n * m) = O(n^2)` (faster than `O(n^3)` and `O(n^2 log n)`!)."
      }
    ]
  },

  // =========================================================================
  // SET 19: Backtracking, Branch & Bound, String Matching & Amortized Analysis
  // =========================================================================
  {
    setIndex: 18,
    title: "Set 19: Backtracking, Branch & Bound, String Matching & Amortized",
    subtitle: "Covers KMP LPS & Z-array traces, Rabin-Karp spurious hits, Backtracking vs LC Branch-and-Bound, and Potential/Aggregate proofs.",
    checklist: [
      "KMP Failure Function (`lps[]`) exact construction & `O(n + m)` linear bound",
      "Rabin-Karp rolling hash, Z-Algorithm `O(n + m)`, and Boyer-Moore heuristics",
      "Backtracking (DFS) vs Branch & Bound (LC/FIFO best-first pruning) + Binary Counter `O(1)` amortized",
    ],
    traps: [
      "Rabin-Karp runs in `O(n + m)` **expected** time, YET degrades to `Theta(n * m)` worst-case if spurious modulo collisions hit at every index!",
      "In `m`-bit binary counter increment (`0 -> 1 -> 2 -> ... -> N`), bit `i` flips only `floor(N / 2^i)` times -> total flips `<= 2N = O(N)` (`O(1)` amortized!).",
    ],
    questions: [
      {
        id: "alg-s19-q1",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE KMP Failure Array LPS Sum",
        syllabusTopic: "Exact Prefix-Suffix Borders",
        question: "Compute the KMP failure array `lps[0..8]` (`lps[i]` = length of longest proper prefix of `P[0..i]` that is also a suffix) for `P = \"ABABCABAB\"`. What is `sum_{i=0}^{8} lps[i]`?",
        answer: 13,
        explanation: "Longest proper prefix-suffix lengths `lps[0..8]` for `\"ABABCABAB\"`: `0:A(0)`, `1:AB(0)`, `2:ABA(1)`, `3:ABAB(2)`, `4:ABABC(0)`, `5:ABABCA(1)`, `6:ABABCAB(2)`, `7:ABABCABA(3)`, `8:ABABCABAB(4)`. Sum = `0 + 0 + 1 + 2 + 0 + 1 + 2 + 3 + 4 = 13`."
      },
      {
        id: "alg-s19-q2",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Backtracking vs Branch & Bound",
        syllabusTopic: "DFS Feasibility vs Bounding Optimization",
        question: "How does **Branch and Bound** fundamentally differ from pure **Backtracking**?",
        options: [
          "Branch and Bound ONLY uses DFS while Backtracking uses BFS",
          "Backtracking walks a DFS state-space tree pruning invalid **feasibility constraints** (`satisfaction`), whereas Branch & Bound tracks a global best bound and uses heuristic **lower/upper cost bounds** (`LC/FIFO/DFS`) to prune suboptimal optimization branches!",
          "Branch & Bound runs in polynomial `O(n^2)` always",
          "Backtracking never pops states"
        ],
        answer: 1,
        explanation: "Backtracking targets decision/constraint problems (`N-Queens`, `Sudoku`) via DFS; Branch & Bound computes relaxed optimistic bounds (`fractional bound` for 0/1 Knapsack, `reduced cost matrix` for TSP) to prune inferior subtrees."
      },
      {
        id: "alg-s19-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Rabin-Karp Spurious Hit Count",
        syllabusTopic: "Rolling Hash Modulo Collisions",
        question: "Run Rabin-Karp modulo `q = 11` (base `10` digits!) searching for `P = \"26\"` (`26 mod 11 = 4`) inside text `T = \"31415926535\"` (`10` 2-digit windows: `31, 14, 41, 15, 59, 92, 26, 65, 53, 35`). How many **spurious hits** (hash equals `4`, YET actual window != `26`) occur?",
        answer: 3,
        explanation: "Rolling hashes mod `11`: `31(9)`, `14(3)`, `41(8)`, `15(4 - spurious #1)`, `59(4 - spurious #2)`, `92(4 - spurious #3)`, `26(4 - true match)`, `65(10)`, `53(9)`, `35(2)`. Windows `15`, `59`, and `92` collide at residue `4`, giving `3` spurious hits."
      },
      {
        id: "alg-s19-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE String Matching Algorithms",
        syllabusTopic: "KMP, Z, Rabin-Karp & Boyer-Moore",
        question: "Given text length `n` and pattern length `m` (`m <= n`), which string matching facts are TRUE?",
        options: [
          "KMP guarantees strictly **`O(n + m)`** worst-case matching time with ZERO text pointer backups",
          "The **Z-Algorithm** computes `Z[i]` (`LCP(S, S[i..])`) in strict `O(|S|)` time (`O(n + m)` matching on `P + '$' + T`)",
          "Naive brute-force string matching degrades to `Theta((n - m + 1) * m)` on repetitive inputs (`T = \"aaaaa...b\"`, `P = \"aaab\"`)",
          "Rabin-Karp guarantees `O(n + m)` **strict worst-case** runtime even when modulo `q = 2`"
        ],
        answer: [0, 1, 2],
        explanation: "With poor modulus (`q = 2` or adversarial input), spurious collisions happen at `O(n)` windows, degrading Rabin-Karp verification to `Theta(n * m)` worst-case!"
      },
      {
        id: "alg-s19-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Binary Counter Amortized Flips",
        syllabusTopic: "Accounting / Aggregate Method Proof",
        question: "Starting a binary counter at `0` (`k` bits) and calling `Increment()` `n` times flips up to `k` trailing 1s on a single call (`Theta(k)` worst-case!). Across `n` increments, what is the tight total number of bit flips and amortized cost per increment?",
        options: [
          "`Theta(n * k)` total, `Theta(k)` amortized",
          "`< 2*n` total (`Theta(n)`), `O(1)` amortized (`2` credits paid per `0 -> 1` flip covers its future `1 -> 0` reset!)",
          "`Theta(n log n)` total",
          "`Theta(sqrt(n))` per increment"
        ],
        answer: 1,
        explanation: "Bit `0` flips `n`, bit `1` flips `n/2`, bit `2` flips `n/4` -> `sum < 2n` total flips (`O(1)` amortized per `Increment`)."
      },
      {
        id: "alg-s19-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Binary Counter Flips Numerical",
        syllabusTopic: "Exact Flip Count from 0 to 16",
        question: "Starting an initially all-zero binary counter at `0` (`00000`), execute `16` consecutive `Increment()` operations (`0 -> 1 -> ... -> 16`). How many TOTAL single-bit flips (`0->1` or `1->0`) execute across all `16` increments (`16 + 8 + 4 + 2 + 1`)?",
        answer: 31,
        explanation: "Bit `0`: `16` flips; Bit `1`: `8` flips; Bit `2`: `4`; Bit `3`: `2`; Bit `4`: `1` (`8->16`). Total = `16 + 8 + 4 + 2 + 1 = 31` flips (`2N - popcount(N) = 32 - 1 = 31`)!"
      },
      {
        id: "alg-s19-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE KMP Exact Amortized Potential Proof",
        syllabusTopic: "Why While-Loop Doesn't Cause O(m*n)",
        question: "Why does the inner `while (j > 0 && T[i] != P[j]) j = lps[j - 1];` rollback loop inside KMP NOT degrade runtime past `O(n)`?",
        options: [
          "`lps[j-1]` always drops straight to `0`",
          "Outside the `while`, `j` increments at most `+1` per `i = 0..n-1` (`<= n` total increases), and each `while` iteration strictly shrinks `j >= 1` (`j` cannot turn negative!), bounding total `while` steps to `<= n`",
          "Because `P` is sorted",
          "It runs at most `log m` iterations per step"
        ],
        answer: 1,
        explanation: "Using potential `Phi = j`, each non-negative decrease `j -> lps[j-1]` drops `j` by `>= 1`, bounded globally by total `+1` increments `<= n`!"
      },
      {
        id: "alg-s19-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Z-Array Numerical Sum",
        syllabusTopic: "Exact Longest Prefix Match Array",
        question: "For string `S = \"aabxaabx\"` (`0`-indexed `0..7`), `Z[i]` (`i >= 1`, setting `Z[0] = 0`) is the length of the longest substring starting at `i` that matches a prefix of `S` (`Z[1]=1` since `\"a\"`, `Z[4]=4` since `\"aabx\"`, `Z[5]=1` since `\"a\"`). What is `sum_{i=1}^{7} Z[i]`?",
        answer: 6,
        explanation: "`Z[1]=1` (`a`), `Z[2]=0` (`b`), `Z[3]=0` (`x`), `Z[4]=4` (`aabx`), `Z[5]=1` (`a`), `Z[6]=0` (`b`), `Z[7]=0` (`x`). Sum = `1 + 4 + 1 = 6`!"
      },
      {
        id: "alg-s19-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE N-Queens Solvability Boundaries",
        syllabusTopic: "Smallest N > 1 With Solutions",
        question: "For which positive integers `n` does the classical **`n`-Queens** problem have **ZERO** valid non-attacking placements?",
        options: [
          "Even `n` only",
          "ONLY `n = 2` and `n = 3` (all `n = 1` and all `n >= 4` have solutions!)",
          "`n <= 4`",
          "All odd `n > 1`"
        ],
        answer: 1,
        explanation: "`n = 1` works trivially; `n = 2, 3` have zero solutions; `n >= 4` always admits at least 1 solution (`2` solutions for `n = 4`)."
      },
      {
        id: "alg-s19-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Branch & Bound 0/1 Knapsack Upper Bound",
        syllabusTopic: "Fractional Relaxation Bound Computation",
        question: "To maximize `0/1` Knapsack (`W = 10`, items sorted by value/weight ratio: `(4, 40)` ratio `10`, `(7, 42)` ratio `6`, `(5, 25)` ratio `5`, `(3, 12)` ratio `4`), calculate the optimistic **Fractional Upper Bound** at the root node before picking any item (`take 4 + 6/7 * 42`):",
        answer: 76,
        explanation: "Greedy fractional relaxation at root takes `(4, 40)` (`rem W = 6`), plus `6/7` of `(7, 42)` (`+36`) -> `UB = 40 + 36 = 76`!"
      },
      {
        id: "alg-s19-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Amortized Methods Consistency",
        syllabusTopic: "Aggregate, Accounting & Potential Proofs",
        question: "Which Amortized Analysis facts are TRUE?",
        options: [
          "The **Potential Method** defines `Phi(D_i) >= Phi(D_0)` (usually `Phi >= 0` with `Phi_0 = 0`) so total amortized cost ALWAYS upper-bounds total actual cost",
          "**Multipop Stack** (`push`, `pop`, `multipop(k)`) runs `n` arbitrary operations in `O(n)` total (`O(1)` amortized per operation!)",
          "Amortized analysis guarantees **every single sequence** of `n` operations runs in `O(n * amortized)` **worst-case** (NO randomness assumption required!)",
          "Amortized `O(1)` means average-case randomness assuming uniform probability inputs"
        ],
        answer: [0, 1, 2],
        explanation: "Amortized `O(1)` is a deterministic worst-case bound over sequences, completely independent of input probability distributions!"
      },
      {
        id: "alg-s19-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Graph m-Coloring Chromatic Number",
        syllabusTopic: "Worst-Case Backtracking Tree Size",
        question: "Worst-case time complexity of naive Backtracking to find a valid `m`-coloring of an `n`-vertex graph is:",
        options: ["`O(n * m)`", "`O(m * m^n)` (`O(n * m^n)` checking neighbor conflicts across `m^n` assignments)", "`O(n! * m)`", "`O(2^n)` independent of `m`"],
        answer: 1,
        explanation: "Each of `n` vertices branches `<= m` colors (`m^n` states), testing edges at each assignment."
      },
      {
        id: "alg-s19-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Backtracking Nodes Pruned in Subset Sum",
        syllabusTopic: "Bounding Unreachable Sums",
        question: "Backtracking solves positive Subset Sum `[3, 5, 6, 7]` (`target = 15`) using pruning checks `sum + remaining_total >= target`. Initially `remaining = 21`. If we **SKIP `3`** at root (`sum = 0`), remaining sum of `[5, 6, 7]` is `18 >= 15`. If we THEN **ALSO SKIP `5`**, remaining sum of `[6, 7]` is `13 < 15`, pruning the whole `[no 3, no 5]` subtree! How many leaf combinations (`subsets of {6, 7}`) are immediately pruned without visiting?",
        answer: 4,
        explanation: "Pruning node `(no 3, no 5)` immediately cuts off all `2^2 = 4` leaf completions (`{}, {6}, {7}, {6,7}`)."
      },
      {
        id: "alg-s19-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Boyer-Moore vs KMP Strength",
        syllabusTopic: "Sublinear O(n/m) Typical Text Skip",
        question: "On long English/ASCII texts with large alphabet size and long non-matching pattern `m`, why can **Boyer-Moore** run **SUBLINEAR** (`O(n / m)` checks!) in typical cases while KMP must always inspect `>= n` characters?",
        options: [
          "Boyer-Moore hashes the text",
          "Matching backward from `m - 1` down to `0` lets a mismatching text character absent from `P` leap forward by the full `+m` pattern stride!",
          "Boyer-Moore runs in `O(1)` preprocessing",
          "KMP skips characters only on primes"
        ],
        answer: 1,
        explanation: "Bad-character jumping skips chunks of `m` untouched indices whenever `T[i + m - 1]` never occurs in `P`!"
      },
      {
        id: "alg-s19-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE TSP Branch & Bound Reduced Matrix Root LB",
        syllabusTopic: "Row + Column Minima Reduction Cost",
        question: "A 4-city asymmetric TSP cost matrix has `INF` on diagonal and row vectors: `R0:[INF, 10, 15, 20]`, `R1:[10, INF, 35, 25]`, `R2:[15, 35, INF, 30]`, `R3:[20, 25, 30, INF]`. Step 1 subtracts each row's minimum (`10, 10, 15, 20`) -> sum `55`. Check resulting columns (`C0:[INF,0,0,0]`, `C1:[0,INF,20,5]`, `C2:[5,25,INF,10]`, `C3:[10,15,15,INF]`) — columns `C2` (`min=5`) and `C3` (`min=10`) still reduce by `5 + 10 = 15`! What is the total initial Root Lower Bound (`row_mins + col_mins`)?",
        answer: 70,
        explanation: "Row reductions: `10 + 10 + 15 + 20 = 55`. Remaining column minimums: `C0=0, C1=0, C2=5, C3=10` (`+15`). Root Lower Bound = `55 + 15 = 70`!"
      },
      {
        id: "alg-s19-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Aho-Corasick Multi-Pattern Search",
        syllabusTopic: "Trie + KMP Failure Links",
        question: "To match `k` dictionary patterns simultaneously (total pattern characters `L`) inside a text of length `N` in `O(N + L + total_matches)` linear time, one constructs:",
        options: [
          "`k` independent KMP runs (`O(k * N)`)",
          "An **Aho-Corasick Automaton** (Prefix Trie augmented with BFS-built KMP failure/dictionary-suffix links!)",
          "Boyer-Moore matrix",
          "Floyd-Warshall graph"
        ],
        answer: 1,
        explanation: "Aho-Corasick generalizes KMP's single-string failure link onto a multi-pattern Trie, streaming `N` text chars in a single `O(N)` pass!"
      },
      {
        id: "alg-s19-q17",
        qType: "NAT",
        marks: 1,
        yearTag: "GATE KMP String Rotation Check",
        syllabusTopic: "Substring of S + S Test",
        question: "A string `B` of length `10` is tested to see if it is a cyclic rotation of `A` of length `10` by checking `KMP(text = A + A, pattern = B)`. What is the length of concatenated text `A + A`?",
        answer: 20,
        explanation: "Every cyclic shift of `A` appears as a contiguous length-`N` window inside `A + A` (`length = 2 * 10 = 20`), checked in `O(N)` time!"
      },
      {
        id: "alg-s19-q18",
        qType: "MCQ",
        marks: 1,
        yearTag: "GATE FIFO vs LC (Least-Cost) Branch & Bound",
        syllabusTopic: "Best-First Priority Pruning Advantage",
        question: "Why does **LC (Least-Cost / Best-First) Branch & Bound** generally expand fewer search nodes than FIFO-Queue BFS Branch & Bound?",
        options: [
          "Uses zero queue memory",
          "Always expands the live node with the **most promising optimistic bound** first, tightening the global incumbent solution rapidly to prune weak branches early",
          "Ignores constraints",
          "Runs only on sorted trees"
        ],
        answer: 1,
        explanation: "Finding a strong feasible solution early tightens the pruning threshold across all remaining queue states."
      },
      {
        id: "alg-s19-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Minimum Length Period of String via KMP",
        syllabusTopic: "String Period Formula n - lps[n-1]",
        question: "For string `S = \"abcabcabcabc\"` (length `n = 12`), KMP gives `lps[11] = 9`. By KMP border theorem, if `n % (n - lps[n-1]) == 0`, what is the shortest repeating period length of `S`?",
        answer: 3,
        explanation: "`p = n - lps[n - 1] = 12 - 9 = 3`; since `12 % 3 == 0`, shortest repeating period is `\"abc\"` of length `3`!"
      },
      {
        id: "alg-s19-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Backtracking, Strings & Amortized Summary",
        syllabusTopic: "Algorithm Foundations Verification",
        question: "Which algorithmic facts are TRUE?",
        options: [
          "KMP runs both preprocessing (`O(m)`) and matching (`O(n)`) strictly in worst-case linear `O(n + m)` time",
          "Backtracking systematically undoes choices upon hitting dead ends (DFS with constraint pruning)",
          "Both Accounting and Potential amortized proofs provide deterministic worst-case guarantees over arbitrary valid operation sequences",
          "Z-algorithm requires `O(n^2)` time on periodic strings like `\"aaaa...a\"`"
        ],
        answer: [0, 1, 2],
        explanation: "Using the `[L, R]` Z-box window keeps Z-algorithm strictly `Theta(n)` even on all-`'a'` periodic strings!"
      }
    ]
  },

  // =========================================================================
  // SET 20: Computability, P/NP Reductions & Full Algorithms Mock
  // =========================================================================
  {
    setIndex: 19,
    title: "Set 20: P, NP, NP-Completeness Reductions & Full Algorithms Mock",
    subtitle: "Covers polynomial reductions (3-SAT -> CLIQUE/IS/VC -> TSP), Co-NP, Strong/Weak NPC, 2-Approximations, and capstone synthesis.",
    checklist: [
      "Reduction direction: To prove `Y` is NP-Hard, reduce KNOWN NPC `X <=_p Y`!",
      "3-SAT, Clique, Independent Set, Vertex Cover, Hamiltonian Cycle, TSP & 2-Approximations",
      "Strong vs Weak NP-Completeness (`0/1 Knapsack` vs `Clique`) & Co-NP (`UNSAT / TAUT`)",
    ],
    traps: [
      "NEVER reduce `YourProblem <=_p 3-SAT` to prove hardness — that only proves YourProblem is IN NP (no harder than 3-SAT!). Reduce `3-SAT <=_p YourProblem`!",
      "2-Approximation for Metric TSP doubles MST (`<= 2*OPT`), yet **General Non-Metric TSP** has NO polynomial constant-factor approximation unless `P = NP`!",
    ],
    questions: [
      {
        id: "alg-s20-q1",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Correct NP-Hardness Reduction Direction",
        syllabusTopic: "Proving New Problem L Is NP-Hard",
        question: "To formally prove that a newly encountered decision problem `L` is **NP-Hard**, which polynomial-time many-one reduction MUST you construct?",
        options: [
          "`L <=_p 3-SAT` (reducing `L` to a known NP-Complete problem)",
          "`3-SAT <=_p L` (reducing a KNOWN NP-Complete problem to `L` in poly-time!)",
          "`L <=_p HALT`",
          "`P = NP <=_p L`"
        ],
        answer: 1,
        explanation: "`X <=_p Y` means `Y` is AT LEAST as hard as `X` (`Y in P => X in P`). Reducing a known NP-Complete `X` INTO `L` establishes `L`'s NP-Hardness!"
      },
      {
        id: "alg-s20-q2",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Independent Set + Vertex Cover Duality",
        syllabusTopic: "Complement Size Relation |I| + |VC| = |V|",
        question: "A simple connected graph has `V = 50` vertices and its **Minimum Vertex Cover** has size `18`. What is the exact size of its **Maximum Independent Set**?",
        answer: 32,
        explanation: "`S` is an Independent Set iff `V \\ S` is a Vertex Cover (Gallai identity)! Thus `alpha(G) + tau(G) = V => 50 - 18 = 32`."
      },
      {
        id: "alg-s20-q3",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Vertex Cover 2-Approximation Ratio",
        syllabusTopic: "Maximal Matching Endpoint Picking",
        question: "Given an undirected graph whose true Optimal Minimum Vertex Cover has size `OPT = 14`, the standard greedy **2-Approximation** collects BOTH endpoints of a maximal matching (`size <= 2 * OPT`). What is the MAXIMUM possible size of the cover produced by this 2-approximation?",
        answer: 28,
        explanation: "Every vertex cover needs `>= 1` endpoint of each disjoint matching edge (`OPT >= |M|`); picking both endpoints outputs `2 * |M| <= 2 * OPT = 28` vertices."
      },
      {
        id: "alg-s20-q4",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE P, NP, Co-NP & NPC Relationships",
        syllabusTopic: "Complexity Class Containment & Closure",
        question: "Assuming `P != NP` and standard complexity theory, which statements are **TRUE**?",
        options: [
          "`P` is closed under complement (`P = Co-P`, and `P subseteq NP intersect Co-NP`)",
          "If ANY NP-Complete problem has a polynomial-time algorithm, then `P = NP = Co-NP`",
          "`TAUTOLOGY` (checking if Boolean formula is true for ALL assignments) belongs to **Co-NP** (`Co-NP-Complete`)",
          "If `L1 <=_p L2` and `L2 in P`, then `L1` could still be exponential-only"
        ],
        answer: [0, 1, 2],
        explanation: "`L1 <=_p L2` + `L2 in P` immediately solves `L1` in polynomial time (`P` is closed downward under poly reductions!)."
      },
      {
        id: "alg-s20-q5",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE 3-SAT vs 2-SAT vs Horn-SAT",
        syllabusTopic: "Tractability Boundary of Satisfiability",
        question: "Which SAT variants sit in **`P`** (solvable in polynomial time) vs **NP-Complete**?",
        options: [
          "In `P`: `2-SAT` and `HORN-SAT`; NP-Complete: `3-SAT`",
          "In `P`: `3-SAT`; NP-Complete: `2-SAT`",
          "All three (`2-SAT, 3-SAT, HORN-SAT`) are NP-Complete",
          "In `P`: `HORN-SAT` ONLY; `2-SAT` is NPC"
        ],
        answer: 0,
        explanation: "`2-SAT` runs in `O(V + E)` SCCs and `HORN-SAT` (`<= 1` positive literal per clause) runs in `O(N)` unit-propagation; `3-SAT` is Cook-Levin NP-Complete!"
      },
      {
        id: "alg-s20-q6",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE 3-SAT to CLIQUE Construction Size",
        syllabusTopic: "Graph Vertices in Reduction Gadget",
        question: "In the standard polynomial reduction `3-SAT <=_p CLIQUE`, each clause `C_i` (`3` literals) creates `3` vertices `(l_{i,1}, l_{i,2}, l_{i,3})`, connecting vertices from DISTINCT clauses iff they are not contradictions (`x` and `~x`). For a 3-SAT formula with `m = 12` clauses, how many vertices exist in `G`, and what clique size `k` is queried (`V + k`)?",
        answer: 48,
        explanation: "`12 * 3 = 36` vertices and clique threshold `k = 12` (1 satisfied literal picked per clause). `36 + 12 = 48`."
      },
      {
        id: "alg-s20-q7",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Non-Metric vs Metric TSP Approximability",
        syllabusTopic: "Triangle Inequality Hardness Gap",
        question: "Why does Metric TSP (satisfying Triangle Inequality `w(u, w) <= w(u, v) + w(v, w)`) admit a `2`-approximation (doubled MST) and `1.5`-approximation (Christofides), whereas **General Non-Metric TSP** admits NO polynomial constant-factor approximation `c` (assuming `P != NP`)?",
        options: [
          "Negative edges exist only in Metric TSP",
          "Reducing Hamiltonian Cycle to General TSP sets cycle edges to `1` and non-edges to `c * V + 1` — any finite `c`-approx would decide Hamiltonian Cycle in poly-time!",
          "Metric TSP is in `P`",
          "General TSP isn't in NP"
        ],
        answer: 1,
        explanation: "Inflating missing edges by huge factor `c*n` forces any `c`-approximation algorithm to find a weight-`n` Hamiltonian tour iff one exists (`P = NP` contradiction!)."
      },
      {
        id: "alg-s20-q8",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Strong vs Weak NPC Value Encoding",
        syllabusTopic: "Christofides 1.5x Bound Check",
        question: "If a Metric TSP instance on `20` cities has exact optimal tour length `OPT = 200`, what is the worst-case upper bound on tour length returned by Christofides' `3/2`-approximation algorithm (`1.5 * OPT`)?",
        answer: 300,
        explanation: "`1.5 * 200 = 300` (matching MST <= OPT + minimum-weight odd-vertex matching <= `0.5 * OPT`)."
      },
      {
        id: "alg-s20-q9",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Vertex Cover on Trees / Bipartite Graphs",
        syllabusTopic: "König's Theorem Poly-Time Exception",
        question: "Minimum Vertex Cover is NP-Complete on general graphs, YET solvable in **polynomial time** on **Bipartite Graphs** (`König's Theorem`) AND **Trees** because:",
        options: [
          "On Bipartite graphs, `|Min Vertex Cover| == |Max Bipartite Matching|` (solvable via Hopcroft-Karp in `O(E sqrt(V))`), and on Trees DP solves it in `O(V)`!",
          "Bipartite graphs have no edges",
          "Every bipartite graph is a tree",
          "Greedy degree-first always works on general graphs too"
        ],
        answer: 0,
        explanation: "König's duality equates Min Vertex Cover to Max Matching cleanly in bipartite graphs, and Tree DP handles trees in `O(V)`."
      },
      {
        id: "alg-s20-q10",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Mock Synthesis: Graph + Heap + DP",
        syllabusTopic: "Complement Graph Edge Count",
        question: "An undirected simple graph `G` has `10` vertices and `17` edges (`Clique` of size `k` in `G` equals an `Independent Set` of size `k` in complement graph `~G`!). How many edges exist in the complement graph `~G`?",
        answer: 28,
        explanation: "Complete `K_10` has `10 * 9 / 2 = 45` edges. `|E(~G)| = 45 - 17 = 28` edges."
      },
      {
        id: "alg-s20-q11",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Strong vs Weak NP-Completeness",
        syllabusTopic: "Unary Polynomiality Distinction",
        question: "Which hardness classifications are TRUE?",
        options: [
          "**Weakly NP-Complete** problems (`0/1 Knapsack`, `Partition`, `Subset Sum`) admit pseudo-polynomial DP algorithms (`polynomial in numeric magnitudes`)",
          "**Strongly NP-Complete** problems (`3-SAT`, `TSP`, `Clique`, `Graph 3-Coloring`) remain NP-Hard EVEN when all input numbers are bounded polynomially in `n` (unless `P = NP`)",
          "`FPTAS` (Fully Polynomial-Time Approx Scheme, `(1 +/- eps)` in `O(poly(n, 1/eps))`) exists for `0/1 Knapsack`, whereas strongly NPC problems cannot have an FPTAS unless `P = NP`",
          "`0/1 Knapsack` is Strongly NP-Complete"
        ],
        answer: [0, 1, 2],
        explanation: "`0/1 Knapsack` admits an `O(nW)` pseudo-polynomial DP and an `O(n^3 / eps)` FPTAS — making it strictly Weakly NP-Complete!"
      },
      {
        id: "alg-s20-q12",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Shortest vs Longest Path Complexity Split",
        syllabusTopic: "Slight Problem Tweak Changes P <-> NPC",
        question: "Consider ALL-SIMPLE-PATHS in a general unweighted undirected graph: (I) Finding shortest simple `s-to-t` path, (II) Finding longest simple `s-to-t` path. Their complexity classes are:",
        options: [
          "(I) in `P` (`BFS O(V+E)`), (II) **NP-Hard** (contains Hamiltonian Path as special case `len == V - 1`!)",
          "Both in `P` via Bellman-Ford",
          "Both NP-Hard",
          "(I) NP-Hard, (II) in `P`"
        ],
        answer: 0,
        explanation: "Shortest simple path avoids positive cycles automatically (`P`); Longest simple path must enforce disjointness globally, reducing directly from Hamiltonian Path (`NPC`)!"
      },
      {
        id: "alg-s20-q13",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Capstone: Asymptotic + Recurrence + DP",
        syllabusTopic: "Master + Matrix + Longest Path",
        question: "Solve `T(1) = 4` and `T(n) = 2 * T(n / 2) + 3 * n` for `n = 32` (exact numerical value):",
        answer: 608,
        explanation: "Recursion levels `n = 32` (`5` splits): `2^5 * 4 = 128` at leaves + `5 * (3 * 32) = 5 * 96 = 480` across internal levels `0..4`. Total = `128 + 480 = 608`! Let's check step-by-step: `T(1)=4`, `T(2)=2(4)+6=14`, `T(4)=28+12=40`, `T(8)=80+24=104`, `T(16)=208+48=256`, `T(32)=512+96=608`! Exact `608`!"
      },
      {
        id: "alg-s20-q14",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Ladner's Theorem (NP-Intermediate)",
        syllabusTopic: "If P != NP Then NP - (P U NPC) Is Non-Empty",
        question: "If `P != NP`, what does **Ladner's Theorem** prove about problems strictly inside `NP`?",
        options: [
          "Every problem in `NP` is either in `P` or `NP-Complete`",
          "There MUST exist **NP-Intermediate** problems in `NP` that are NEITHER in `P` NOR NP-Complete (candidates include Graph Isomorphism & Integer Factorization)",
          "`P = Co-NP`",
          "Halting Problem lies inside `NP`"
        ],
        answer: 1,
        explanation: "Ladner's Theorem guarantees an infinite hierarchy of NP-Intermediate difficulties strictly between `P` and `NPC` whenever `P != NP`."
      },
      {
        id: "alg-s20-q15",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Capstone: Greedy vs DP Knapsack Gap",
        syllabusTopic: "Exact Profit Comparison",
        question: "Capacity `W = 6`. Items `(w, v)`: `(4, 24)`, `(3, 15)`, `(3, 15)`. Compute `OPT_01 - NaiveGreedyByWeightValueRatio`:",
        answer: 6,
        explanation: "Ratios: `24/4 = 6` vs `15/3 = 5`. Naive `0/1` Greedy takes `(4, 24)` leaving `2` unused (`profit = 24`), whereas `0/1` DP pairs `(3, 15) + (3, 15) = 30`. Difference = `30 - 24 = 6`!"
      },
      {
        id: "alg-s20-q16",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE Randomized Las Vegas vs Monte Carlo",
        syllabusTopic: "Always Correct vs Bounded Error Probability",
        question: "How do **Las Vegas** randomized algorithms (`Randomized QuickSort`) differ from **Monte Carlo** randomized algorithms (`Karger Min-Cut`, `Miller-Rabin Primality`)?",
        options: [
          "Las Vegas ALWAYS produces the **100% exact correct output** (runtime is random `ZPP`), whereas Monte Carlo runs in bounded deterministic time with a **small probability of incorrect output** (`RP/BPP`)",
          "Monte Carlo is always deterministic",
          "Las Vegas fails 50% of runs",
          "Monte Carlo takes exponential time"
        ],
        answer: 0,
        explanation: "Las Vegas gambles on runtime (`always right`), while Monte Carlo gambles on correctness (`fast time, tiny error bound` amplified down by repeating `k` runs)."
      },
      {
        id: "alg-s20-q17",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Karger Random Contraction Error Boost",
        syllabusTopic: "Boosting Success Probability by Repetitions",
        question: "Suppose one independent run of a Monte Carlo randomized algorithm succeeds with probability `1 / 2` (fails with `1 / 2`). Repeating it `k` independent times gives total failure probability `(1 / 2)^k`. What MINIMUM integer `k` reduces failure probability below `0.001` (`< 1 / 1000`)?",
        answer: 10,
        explanation: "`2^9 = 512 < 1000 < 1024 = 2^10 => k = 10` (`1 / 1024 < 0.001`)."
      },
      {
        id: "alg-s20-q18",
        qType: "MCQ",
        marks: 2,
        yearTag: "GATE All-Zero vs Positive Cycle / Euler Circuit Contrast",
        syllabusTopic: "Tractable vs Intractable Summary",
        question: "Which single problem below is **NP-Complete** while the other three run cleanly in **Polynomial Time**?",
        options: [
          "2-Coloring an undirected graph (`Bipartiteness`)",
          "3-Coloring an undirected graph",
          "Eulerian Circuit in a connected graph",
          "Minimum Spanning Tree of a negative-weighted graph"
        ],
        answer: 1,
        explanation: "2-Coloring (`O(V+E)`), Eulerian Circuit (`O(V+E)`), and negative-weight MST (`O(E log V)`) are all in `P`; **3-Coloring** is NP-Complete!"
      },
      {
        id: "alg-s20-q19",
        qType: "NAT",
        marks: 2,
        yearTag: "GATE Capstone: MST + SSSP + Sorting Hybrid",
        syllabusTopic: "Max Compares in Tournament Second-Best",
        question: "Using an optimal knockout tournament to find BOTH the **champion (maximum)** AND **second-largest** out of `N = 64` distinct contestants takes `(N - 1) + (ceil(log2 N) - 1)` matches (`63 + 5`). What exact minimum number of comparisons is required?",
        answer: 68,
        explanation: "Winner takes `64 - 1 = 63` matches. Only the `log2(64) = 6` players who lost directly to the champion can be 2nd best -> `6 - 1 = 5` additional matches -> `63 + 5 = 68`!"
      },
      {
        id: "alg-s20-q20",
        qType: "MSQ",
        marks: 2,
        yearTag: "GATE Full Algorithms Mastery Mock",
        syllabusTopic: "Cross-Topic Theorems Audit",
        question: "Which foundational GATE Algorithms theorems are unconditionally TRUE?",
        options: [
          "Every comparison-based sort needs `Omega(n log n)` worst-case comparisons",
          "Dijkstra fails cleanly on general negative edges, whereas Bellman-Ford handles negative edges and detects reachable negative cycles in `O(VE)`",
          "DP applies when subproblems overlap + exhibit Optimal Substructure, whereas Greedy additionally requires the Greedy-Choice Property",
          "Proving `X <=_p 3-SAT` proves that `X` is NP-Hard"
        ],
        answer: [0, 1, 2],
        explanation: "`X <=_p 3-SAT` proves `X` is in `NP` (no harder than 3-SAT); to prove `X` is NP-Hard requires `3-SAT <=_p X`."
      }
    ]
  }
];
