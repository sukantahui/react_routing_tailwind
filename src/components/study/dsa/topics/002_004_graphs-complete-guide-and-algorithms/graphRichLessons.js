// Deep descriptive intuition, step-by-step worked dry-run trace tables,
// and mandatory rule justifications automatically rendered for Topics 1..9.

export const GRAPH_RICH_LESSONS = {
  1: {
    analogyTitle: "Mental Model: Hotel Room Grid vs Address Book",
    analogy:
      "Think of an Adjacency Matrix like printing an N×N spreadsheet of EVERY city pair in India just to record flights (99.9% zeros!). An Adjacency List is a compact address book storing only actual connections out of each city, while an Edge List is a pure manifest of flight tickets.",
    whyRuleTitle: "Why Space Chooses Your Algorithm Performance",
    whyRule:
      "Scanning all neighbors of vertex u in BFS/DFS loops across the row in an Adjacency Matrix (O(V) every time -> O(V^2) total!). In an Adjacency List, iterating node u's linked chain visits strictly deg(u) neighbors -> O(V + E) total!",
    traceTitle: "Worked Comparison: V = 10,000 Nodes, E = 25,000 Edges",
    traceCols: ["Representation", "Exact Memory (4B ints)", "Check Edge(u,v)", "Iterate Neighbors(u)", "Best Used For"],
    traceRows: [
      ["Adjacency Matrix", "10^8 cells ≈ 400 MB", "O(1) instant", "O(V) = 10,000 steps", "Dense graphs, Floyd-Warshall"],
      ["Adjacency List", "V + 2E ≈ 60K nodes (< 1 MB)", "O(deg(u))", "O(deg(u)) steps", "BFS, DFS, Dijkstra, Prim"],
      ["Edge List", "25,000 structs ≈ 300 KB", "O(E) scan", "O(E) scan", "Kruskal MST, Bellman-Ford"],
    ],
  },

  2: {
    analogyTitle: "Mental Model: Ripples on Calm Water",
    analogy:
      "Drop a stone at vertex Start. Ring 1 visits all friends 1 hop away; only after ALL Ring-1 nodes are queued and processed does Ring 2 (friends-of-friends) begin. Because rings strictly expand by 1 edge each wave, the very first time water hits vertex T gives the shortest hop path!",
    whyRuleTitle: "Why You MUST Mark visited[v] on ENQUEUE (Never Wait for Dequeue)",
    whyRule:
      "Suppose A connects to B & C, and both B & C connect to D. When A pops, B & C enter the Queue. When B pops, B inspects D. If B did NOT mark D visited upon enqueueing D, then when C pops next, C ALSO sees D as unvisited and pushes D a second time! In dense grids this causes exponential duplicate explosion.",
    traceTitle: "Worked Dry-Run Trace on 6-Node Network (Start = A)",
    traceCols: ["Step", "Popped (u)", "New Visited Discovered", "Queue After Step", "Level Dist[]"],
    traceRows: [
      ["1", "— (Init)", "A marked on enqueue", "[A]", "L(A)=0"],
      ["2", "A", "Discover B, C (mark both!)", "[B, C]", "L(B)=1, L(C)=1"],
      ["3", "B", "Discover D (skip A already visited)", "[C, D]", "L(D)=2"],
      ["4", "C", "Discover E (skip A already visited)", "[D, E]", "L(E)=2"],
      ["5", "D", "Discover F", "[E, F]", "L(F)=3"],
      ["6", "E & F", "F already marked -> Done!", "[]", "Shortest A->F = 3 hops"],
    ],
  },

  3: {
    analogyTitle: "Mental Model: Exploring a Cave with Chalk & String",
    analogy:
      "DFS walks as deep as possible down one tunnel until hitting a dead end (or a chalk mark from an earlier visit), then rewinds string step-by-step back to the last unexplored fork. The recursion Call Stack is literally that trail of string.",
    whyRuleTitle: "How 4 Edge Types Emerge Automatically from Timestamps",
    whyRule:
      "Every node records Entry time d[u] and Exit time f[u]. An edge u -> v going to an active ancestor (d[v] < d[u] and v not finished yet) is a Back Edge closing a loop! An edge to a finished node is Forward (if v opened inside u's lifetime: d[u] < d[v]) or Cross (unrelated finished subtree: d[u] > d[v]).",
    traceTitle: "Worked Dry-Run Trace on Course DAG (A -> C,D; C -> E; D -> E,F; E -> F)",
    traceCols: ["Step", "Action", "Active Call Stack", "Timestamp / Verdict"],
    traceRows: [
      ["1", "Enter A", "[A]", "d[A] = 1 (GRAY)"],
      ["2", "Enter C via A->C", "[A, C]", "Tree Edge A->C, d[C] = 2"],
      ["3", "Enter E via C->E", "[A, C, E]", "Tree Edge C->E, d[E] = 3"],
      ["4", "Enter F via E->F -> Exit F", "[A, C, E]", "d[F]=4, f[F]=5 (F BLACK)"],
      ["5", "Exit E, Exit C", "[A]", "f[E]=6, f[C]=7"],
      ["6", "Enter D -> sees E(BLACK) & F(BLACK) -> Exit A", "[]", "Cross Edges D->E, D->F; Zero Back Edges (DAG!)"],
    ],
  },

  4: {
    analogyTitle: "Mental Model: Seating Rival Guests at Two Tables (Bipartite)",
    analogy:
      "Imagine inviting people to two dinner tables (Blue & Amber) where connected friends MUST sit at opposite tables. Along an even circle of 4 guests (A-B-C-D-A), seating alternates cleanly (Blue-Amber-Blue-Amber). Along a triangle or pentagon (odd cycle!), the 5th guest collides with BOTH neighbors!",
    whyRuleTitle: "Why Directed Graphs Require 3 Colors Instead of 2 Flags",
    whyRule:
      "In a diamond DAG (A->B, A->C, B->D, C->D), branch A->B->D finishes and marks D BLACK before branch A->C runs. When C inspects edge C->D, D is already visited — YET THERE IS NO CYCLE because D is NOT an active ancestor on the current call stack! Only hitting GRAY proves a cycle.",
    traceTitle: "Cycle & 2-Coloring Test Comparison",
    traceCols: ["Scenario", "Graph Type", "Algorithm Rule Applied", "Final Verdict"],
    traceRows: [
      ["Triangle A-B-C-A", "Undirected", "C sees visited A != parent B", "CYCLE DETECTED & NOT BIPARTITE"],
      ["Square A-B-C-D-A", "Undirected", "Colors: A(Blue)-B(Amb)-C(Blue)-D(Amb)", "CYCLIC YET BIPARTITE (Even Len 4!)"],
      ["Diamond A->B,C->D", "Directed", "C sees D is BLACK (finished, not GRAY)", "NO CYCLE (Valid DAG!)"],
      ["Loop 2->3->4->2", "Directed", "4 sees active GRAY ancestor 2", "DIRECTED CYCLE FOUND!"],
    ],
  },

  5: {
    analogyTitle: "Mental Model: Getting Dressed in the Morning",
    analogy:
      "Socks MUST go on before Shoes, and Shirt before Jacket — while Watch can go on anytime because its dependency count (in-degree) is 0! Topological Sort always picks ready items whose unresolved prerequisites equal zero.",
    whyRuleTitle: "Why Only DAGs Support Topological Order (And How Kahn Catches Cycles)",
    whyRule:
      "Suppose Task X waits for Task Y and Task Y waits for Task X (cycle X <-> Y). Both maintain in-degree >= 1 forever, so neither can EVER enter the ready Queue. Therefore, if Kahn's algorithm exits with scheduled_count < V, those leftover nodes strictly contain a cycle!",
    traceTitle: "Worked Dry-Run: Kahn's Algorithm on Course DAG (V = 6)",
    traceCols: ["Step", "Popped (in=0)", "Remaining In-Degrees Modified", "Ready Queue After Step", "Schedule Built"],
    traceRows: [
      ["Init", "—", "in: A=0, B=0, C=1, D=2, E=2, F=2", "[A, B]", "[]"],
      ["1", "A", "C becomes 0 (enqueued!), D drops 2->1", "[B, C]", "[A]"],
      ["2", "B", "D drops 1->0 (enqueued!)", "[C, D]", "[A, B]"],
      ["3", "C", "E drops 2->1", "[D]", "[A, B, C]"],
      ["4", "D", "E drops 1->0, F drops 2->1", "[E]", "[A, B, C, D]"],
      ["5–6", "E -> F", "F drops 1->0 -> scheduled last", "[]", "[A, B, C, D, E, F] (All 6!)"],
    ],
  },

  6: {
    analogyTitle: "Mental Model: Toll Highways (Dijkstra) vs Cashback Couriers (Bellman-Ford)",
    analogy:
      "Every highway toll is >= ₹0, so once you find the cheapest city closest to origin, taking ANY extra roads can only add more positive tolls — you never need to re-check that city (Dijkstra!). But if a secret shortcut gives a negative cashback rebate (-₹4), revisiting a city via an indirect path CAN suddenly make it cheaper (Bellman-Ford!).",
    whyRuleTitle: "Why Pass V Detects Negative Cycles Mathematically",
    whyRule:
      "Across V cities, a simple loop-free path contains at most V - 1 roads. So after V - 1 full relaxation sweeps across all edges, every finite simple shortest path has already converged. Any cost still dropping on Pass V proves you can loop infinitely around a negative-sum cycle!",
    traceTitle: "Worked Example Proving Dijkstra Failure on Negative Edge (S->A=5, S->B=2, A->B=-4)",
    traceCols: ["Step", "Dijkstra (Wrong Greedy Lock!)", "Bellman-Ford (V-1 = 2 Passes)"],
    traceRows: [
      ["Init", "dist[S]=0, dist[A]=5, dist[B]=2", "dist[S]=0, dist[A]=∞, dist[B]=∞"],
      ["Step 1", "Pops min B(2) & LOCKS B=2 forever!", "Pass 1: S->A(5), S->B(2), then A->B updates B = min(2, 5-4) = 1!"],
      ["Step 2", "Pops A(5): sees A->B=-4, skips closed B!", "Pass 2: No updates; Pass 3 check: Zero neg cycles!"],
      ["Result", "WRONG dist[B] = 2 (missed cost 1 path!)", "EXACT OPTIMAL dist[B] = 1 via S -> A -> B!"],
    ],
  },

  7: {
    analogyTitle: "Mental Model: Progressive Flight Layover Permission",
    analogy:
      "First compute direct flights only (no layovers). Next unlock city 0 as an allowed layover for all pairs (i -> 0 -> j). Then unlock city 1, then city 2... Because pivoting through city k only relies on shorter routes built via cities {0..k-1}, ordering k outermost makes the 4-line DP exact!",
    whyRuleTitle: "Why Placing Pivot k Inside Inner Loops Produces Silent Bugs",
    whyRule:
      "To route i -> k -> j via multiple intermediate cities (e.g. 0 -> 1 -> 2 -> 3), subpaths (0 -> 2) and (2 -> 3) MUST already reflect lower-numbered pivots before later pivots combine them. Outer k ensures monotonic subproblem completion.",
    traceTitle: "Worked Trace on 4-Node Digraph (Initial 0->3 direct edge = 10)",
    traceCols: ["Outer Pivot k", "Candidate Shortcut Checked", "Matrix Update?", "dist[0][3] Value"],
    traceRows: [
      ["Initial", "Direct edge (0->3) only", "—", "10"],
      ["k = 0", "No shorter routes via node 0", "None", "10"],
      ["k = 1", "0 -> 1 -> 2 = 5 + 3 = 8 (< ∞!)", "dist[0][2] becomes 8!", "10"],
      ["k = 2", "0 -> 2 -> 3 = dist[0][2] + dist[2][3] = 8 + 1 = 9 < 10!", "dist[0][3] becomes 9!", "9 (Improved!)"],
      ["k = 3", "Check diagonal dist[i][i] >= 0", "No negative cycles", "9 (Final Optimal)"],
    ],
  },

  8: {
    analogyTitle: "Mental Model: Village Bridge Builders (Kruskal) vs Growing City Power Grid (Prim)",
    analogy:
      "Kruskal lists every possible bridge across the entire country from cheapest to costliest and builds bridges everywhere simultaneously — skipping any bridge whose villages are already linked via Union-Find. Prim starts at one power plant and grows a single continuous grid outward across the cheapest wire touching an unpowered house.",
    whyRuleTitle: "Crucial Contrast: Prim's Single-Edge Key vs Dijkstra's Total Path",
    whyRule:
      "If vertex S reaches A (cost 2) and A links to B (cost 4) while S directly links to B (cost 5): Dijkstra scores B from S via A as 2 + 4 = 6 > 5 (prefers direct S->B=5 for shortest path from S!). Prim only asks what single wire connects B cheapest into {S, A} — edge A-B costs 4 < 5, picking A-B for optimal total cable (2 + 4 = 6 vs 2 + 5 = 7)!",
    traceTitle: "Worked Kruskal MST Trace on Weighted Grid (V = 6, Target = 5 Edges)",
    traceCols: ["Edge (w)", "DSU Roots find(u), find(v)", "Cycle Check", "Action & Running Cost"],
    traceRows: [
      ["(A-B, w=1)", "A vs B (Different)", "Safe", "ACCEPT -> Sets={AB, S, C, D, T}, Cost=1"],
      ["(S-B, w=2)", "S vs A (Different)", "Safe", "ACCEPT -> Sets={SAB, C, D, T}, Cost=3"],
      ["(C-D, w=2)", "C vs D (Different)", "Safe", "ACCEPT -> Sets={SAB, CD, T}, Cost=5"],
      ["(D-T, w=3)", "C vs T (Different)", "Safe", "ACCEPT -> Sets={SAB, CDT}, Cost=8"],
      ["(S-A, w=4)", "S vs S (SAME!)", "CYCLE!", "REJECT (S and A already joined via S-B-A)"],
      ["(A-C, w=5)", "S vs C (Different)", "Safe", "ACCEPT -> 5th edge hits V-1! MST Cost = 13"],
    ],
  },

  9: {
    analogyTitle: "Exam Field Guide: 3-Second Algorithm Classifier",
    analogy:
      "Never memorize C code blindly before reading problem constraints. Every competitive programming, GATE, and technical interview prompt hides 3 keywords that uniquely force the right graph algorithm.",
    whyRuleTitle: "3 Golden Questions That Eliminate Wrong Choices Instantly",
    whyRule:
      "1) 'Minimum hops / unweighted / grid maze' -> BFS O(V+E). 2) 'Cheapest path with all costs >= 0' -> Dijkstra O((V+E) log V); if negative weights appear -> Bellman-Ford O(V·E) (or Topo Sort on DAG!). 3) 'Minimum wire / connect all vertices' -> Kruskal/Prim MST O(E log E).",
    traceTitle: "Quick Constraint -> Algorithm Mapping",
    traceCols: ["Problem Constraint Signal", "Mandatory Algorithm", "Reject Immediately"],
    traceRows: [
      ["Unweighted + Shortest Hop Distance", "BFS (Queue)", "DFS (fails shortest path)"],
      ["Weighted + Negative Edges (Directed)", "Bellman-Ford (or DAG Topo)", "Dijkstra (wrong greedy lock)"],
      ["Task Build Order + Prerequisites", "Kahn's Topological Sort", "Undirected MST"],
      ["Odd-Cycle / 2-Team Conflict Check", "Bipartite 2-Coloring BFS", "Floyd-Warshall"],
      ["All-Pairs Table + Small V (<= 400)", "Floyd-Warshall O(V^3)", "Running Bellman V times O(V^2 E)"],
    ],
  },
};
