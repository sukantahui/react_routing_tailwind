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

  10: {
    analogyTitle: "Mental Model: Satellite Ocean Radar & Paint Bucket Flood Fill",
    analogy:
      "Imagine looking down at an archipelago map made of 1s (Land) and 0s (Water). Calling DFS/BFS from a single coordinate paints EVERY connected land tile of that island before returning. Your outer grid loop simply discovers the next unpainted island — NEVER needing to allocate a massive Adjacency Matrix!",
    whyRuleTitle: "Why Implicit (dr, dc) Offsets Beat Explicit Graph Structures on Grids",
    whyRule:
      "On a 500 × 500 grid there are V = 250,000 cells. Building an explicit V × V Adjacency Matrix requires 62.5 BILLION entries! Computing `nr = r + dr[d], nc = c + dc[d]` generates each cell's 4 or 8 neighbors dynamically in O(1) memory, keeping total algorithm complexity strictly linear O(R × C).",
    traceTitle: "Worked Dry-Run: Counting Islands on a 4×5 Land/Water Grid",
    traceCols: ["Outer Scan (r,c)", "Grid Value", "Already Visited?", "Flood Action & Island Count"],
    traceRows: [
      ["(0, 0)", "1 (Land)", "No", "Start Island #1 -> floods (0,0),(0,1),(1,0) [3 cells]"],
      ["(0, 1) & (1, 0)", "1 (Land)", "YES (Painted!)", "Skipped automatically — already part of Island #1"],
      ["(1, 3)", "1 (Land)", "No", "Start Island #2 -> floods (1,3),(1,4),(2,4),(3,4),(3,3) [5 cells]"],
      ["(2, 2)", "1 (Land)", "No (4-way)", "Diagonal to (1,3)/(3,3)! Start Island #3 [1 cell]"],
      ["Scan Ends", "—", "All 1s visited", "4-Connected Total = 3 Islands (vs 2 if 8-Connected!)"],
    ],
  },

  11: {
    analogyTitle: "Mental Model: Assembly Line Timing (No Loops Allowed!)",
    analogy:
      "Because tasks in a DAG only point strictly downstream, you NEVER have to circle back and re-evaluate a finished station. Computing stations in Topological Order settles shortest AND longest path costs in ONE clean O(V + E) sweep — even when edges carry negative cashback weights!",
    whyRuleTitle: "Why Longest Path Works on a DAG Despite Being NP-Hard Generally",
    whyRule:
      "In a graph with cycles, avoiding infinite loops forces exponential backtracking (NP-Hard). In a DAG, cycles CANNOT exist, so Topological Order turns Longest Path (PERT Critical Path) into simple single-pass Dynamic Programming: `maxDist[v] = max(maxDist[v], maxDist[u] + w)`!",
    traceTitle: "Worked Trace from Source B on 6-Node Weighted DAG (Topo: A -> B -> C -> D -> E -> F)",
    traceCols: ["Popped u", "Min Dist So Far", "Max (Critical) Dist So Far", "Outgoing Relaxations Executed"],
    traceRows: [
      ["A", "INF", "-INF", "Skipped (A lies BEFORE source B in Topo Order)"],
      ["B (Src)", "0", "0", "Updates C(min=2,max=2), D(min=6,max=6)"],
      ["C", "2", "2", "C->E(4): E=6 | C->D(7): D max becomes 2+7=9! | C->F(2): F=4"],
      ["D", "6 (min)", "9 (max)", "D->E(-1): min E=5, max E=8! | D->F(1): max F=10"],
      ["E", "5 (min)", "8 (max)", "E->F(-2): min F=5-2=3 (< 4)! | max stays F=10"],
    ],
  },

  12: {
    analogyTitle: "Mental Model: Single Point of Failure Detection (Tin & Low-Link)",
    analogy:
      "Suppose server u passes an expedition downward to child v. Ask one question: 'From v's entire subtree, can ANY emergency bypass cable climb back ABOVE u?' If the earliest reachable ancestor `low[v]` stays strictly below u (`low[v] > tin[u]`), edge u—v is a fragile BRIDGE!",
    whyRuleTitle: "Why Bridges Require Strict `>` While Articulation Points Require `>=`",
    whyRule:
      "If v's loop climbs back ONLY as high as u itself (`low[v] == tin[u]`), edge u—v is safe from single-cable failure because a loop returns to u. HOWEVER, if server u itself catches fire and disappears, both edge u—v and that return cable break — stranding v! Thus Articulation Points trigger at `low[v] >= tin[u]` (except Root, which needs `children > 1`).",
    traceTitle: "Worked Tarjan Trace on Triangle (0-1-2) + Bridge (1-3) + Triangle (3-4-5) + Leaf Bridge (5-6)",
    traceCols: ["Vertex u", "tin[u]", "Final low[u]", "Rule Evaluation Verdict"],
    traceRows: [
      ["2 (via 0->1->2)", "3", "1 (back-edge 2->0!)", "Triangle 0-1-2 returns safely above 1 -> NO Bridge inside triangle"],
      ["3 (via 1->3)", "4", "4 (triangle 3-4-5 never climbs < 4!)", "low[3]=4 > tin[1]=2 -> BRIDGE (1--3)! & Node 1 + Node 3 are APs!"],
      ["5 (via 3->4->5)", "6", "4 (back-edge 5->3!)", "Back-edge 5->3 pulls low[5]=tin[3]=4 -> 3-4-5 edges NOT Bridges"],
      ["6 (via 5->6)", "7", "7 (leaf, zero back-edges)", "low[6]=7 > tin[5]=6 -> BRIDGE (5--6)! & Node 5 is an AP!"],
    ],
  },

  13: {
    analogyTitle: "Mental Model: Round-Trip Transit Hubs & One-Way Bridges",
    analogy:
      "Inside Kolkata's Metro loop you can ride from any station to any other and return (one Strongly Connected Component). Take a one-way expressway bridge out to an isolated satellite station and you can NEVER drive back! Collapsing each loop into a single super-city always leaves a loop-free DAG.",
    whyRuleTitle: "Why Kosaraju Reverses Edges AND Why Tarjan Checks `inStack[v]`",
    whyRule:
      "In Kosaraju, pushing finish-times places Upstream Source SCCs on top of the stack; reversing edges flips every one-way exit bridge backward so Pass-2 DFS cannot leak out of the top SCC! In single-pass Tarjan, checking `inStack[v]` ensures an edge pointing into an already-completed SCC is ignored.",
    traceTitle: "Worked Kosaraju Two-Pass Trace: Cycle (0 -> 2 -> 1 -> 0) + Bridge (0 -> 3 -> 4)",
    traceCols: ["Phase", "DFS Order / Action", "Stack / Component State"],
    traceRows: [
      ["Pass 1 (DFS G)", "0 -> 2 -> 1 (finishes 1,2), then 0 -> 3 -> 4 (finishes 4,3,0)", "Finish Stack (bottom -> top): [1, 2, 4, 3, 0]"],
      ["Transpose G^T", "Reverse ALL edges: 0<-2<-1<-0 (cycle intact!) & 3<-0, 4<-3", "Bridge 0->3 flips to 3->0 (0 can NO LONGER reach 3!)"],
      ["Pass 2 Pop 0", "DFS on G^T from 0 visits 1, 2 -> stopped at flipped 3->0!", "SCC #1 Discovered: {0, 1, 2}"],
      ["Pass 2 Pop 3, 4", "Pop 3 -> SCC #2 {3} (4->3 flipped!); Pop 4 -> SCC #3 {4}", "Condensation DAG: SCC#1 -> SCC#2 -> SCC#3"],
    ],
  },

  14: {
    analogyTitle: "Mental Model: One-Stroke Pen Drawing (Euler) vs World Tour (Hamilton)",
    analogy:
      "Euler's 1736 Konigsberg bridge puzzle asks whether you can trace every bridge/street with a pen WITHOUT lifting it or retracing any line (revisiting intersections IS allowed!). Every intermediate stop must pair 1 arriving line with 1 departing line — forcing EVEN degrees everywhere except at most Start & End!",
    whyRuleTitle: "Why Degree Counting Solves Euler in O(V+E) While Hamilton Remains Hard",
    whyRule:
      "Local vertex parity completely determines whether edges can pair up into one continuous stroke (Hierholzer's Algorithm splices trapped sub-loops in O(V + E)). Visiting every VERTEX once (Hamiltonian Path) has no local degree shortcut — deciding existence on arbitrary graphs is famously NP-Complete.",
    traceTitle: "Worked Eulerian Verdict & Hierholzer Trace",
    traceCols: ["Graph / Step", "Odd-Degree Vertices / Stack State", "Verdict / Output Trail"],
    traceRows: [
      ["Konigsberg Bridges", "Degrees {3, 3, 3, 5} -> 4 Odd Vertices", "IMPOSSIBLE (> 2 odd vertices -> breaks entry/exit pairing!)"],
      ["House Envelope (4+roof)", "Bottom corners deg=3 (2 odd); others even", "EULER PATH ONLY: Must start at one deg=3 corner & end at the other!"],
      ["Hierholzer Sub-loop", "Walk 0->1->2->0 stuck, rewind to 1 -> detour 1->3->4->1", "Spliced Circuit: 0 -> 1 -> 3 -> 4 -> 1 -> 2 -> 0 (Every Edge Once!)"],
    ],
  },

  15: {
    analogyTitle: "Mental Model: Water Pipes & Refundable Routing Mistakes",
    analogy:
      "Imagine pushing water through city mains from Reservoir S to City T. Suppose your first route greedily hogs a diagonal cross-pipe that steals capacity from two parallel highways. Adding a REVERSE 'cancel/refund' pipe lets later water push backward along that diagonal, effectively splitting flow into optimal parallel lanes!",
    whyRuleTitle: "Why Max-Flow MUST Equal Min-Cut When BFS Can No Longer Reach Sink T",
    whyRule:
      "Every unit of flow pushed from S to T reduces remaining capacity along some cut boundary. When Edmonds-Karp BFS cannot find ANY residual path from S to T, the set of still-reachable vertices S_cut vs unreachable vertices T_cut defines an S-T partition whose forward pipes are 100% full — proving Max-Flow = Min-Cut!",
    traceTitle: "Worked Edmonds-Karp BFS Trace (CLRS 6-Node Network: Nodes 0..5, Cap S->T Max = 23)",
    traceCols: ["BFS Step", "Shortest Hop Path Chosen", "Bottleneck Push", "Residual Note & Cumulative Flow"],
    traceRows: [
      ["Pass 1", "0 -> 1 -> 3 -> 5", "+12 units", "Saturates 1->3 (cap 12)! Flow = 12"],
      ["Pass 2", "0 -> 2 -> 4 -> 5", "+4 units", "Saturates 4->5 (cap 4)! Flow = 16"],
      ["Pass 3", "0 -> 2 -> 4 -> 3 -> 5", "+7 units", "Detours 4->3 (cap 7) -> 3->5! Flow = 23"],
      ["Pass 4", "BFS from 0 stops at {0, 1, 2, 4}", "No path to 5!", "Min-Cut {0,1,2,4} | {3,5}: Caps (1->3:12)+(4->3:7)+(4->5:4) = 23!"],
    ],
  },
};
