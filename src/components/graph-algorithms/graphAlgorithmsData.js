// Comprehensive specification, rules, preconditions, complexity, pitfalls, and pseudocode
// for 8 foundational Graph Algorithms.

export const GRAPH_ALGORITHM_LIST = [
  {
    id: "bfs",
    name: "Breadth-First Search (BFS)",
    shortName: "BFS",
    category: "Traversal",
    badge: "O(V + E)",
    recommendedPreset: "unweighted_network",
    needsStartVertex: true,
    requirements: {
      directedSupport: "Both Directed & Undirected",
      weightedSupport: "Treats edges as Unweighted (hop count = 1)",
      negativeWeights: "Ignored (unweighted hop count)",
    },
    summary:
      "Explores a graph level by level outward from a start vertex using a FIFO Queue, guaranteeing minimum-hop paths in unweighted graphs.",
    invariant:
      "Every vertex at distance k hops from the source is visited strictly before any vertex at distance k + 1.",
    rules: [
      {
        title: "Mark Visited ON ENQUEUE (Critical Rule)",
        detail:
          "Always mark visited[v] = true at the exact moment v is pushed into the queue — never wait until dequeue, otherwise multiple neighbors push duplicate copies of v.",
      },
      {
        title: "FIFO Queue Ordering",
        detail:
          "Process the oldest discovered vertex first (Queue front). Switching the Queue to a Stack converts BFS into DFS.",
      },
      {
        title: "Unweighted Shortest Path Guarantee",
        detail:
          "The first time BFS reaches vertex v, the path length in edge hops is provably minimum — provided all edges carry equal weight.",
      },
    ],
    whenToUse:
      "Minimum hop count in unweighted networks, peer-to-peer broadcast, shortest maze grid moves, or level-order social network distance.",
    pitfall:
      "Do NOT use raw BFS for shortest weighted paths! A 3-hop path with total weight 4 beats a 1-hop edge of weight 20.",
    complexity: {
      time: "O(V + E)",
      space: "O(V)",
      structure: "FIFO Queue + visited[]",
    },
    pseudocode: [
      "1. visited[start] = true; dist[start] = 0",
      "2. queue.enqueue(start)",
      "3. while queue is not empty:",
      "4.   u = queue.dequeue()",
      "5.   for each neighbor v of u:",
      "6.     if !visited[v]:",
      "7.       visited[v] = true; dist[v] = dist[u] + 1",
      "8.       queue.enqueue(v)",
    ],
  },

  {
    id: "dfs",
    name: "Depth-First Search (DFS)",
    shortName: "DFS",
    category: "Traversal",
    badge: "O(V + E)",
    recommendedPreset: "unweighted_network",
    needsStartVertex: true,
    requirements: {
      directedSupport: "Both Directed & Undirected",
      weightedSupport: "Traversal ignores edge weights",
      negativeWeights: "Allowed (ignored)",
    },
    summary:
      "Plunges as deep as possible along each branch via recursion / explicit LIFO Stack before backtracking to explore remaining branches.",
    invariant:
      "At any step, the active Stack contains a valid simple path from the root down to the currently exploring vertex.",
    rules: [
      {
        title: "Explore Before Backtracking",
        detail:
          "Move immediately to the first unvisited neighbor rather than scanning siblings at the same depth.",
      },
      {
        title: "Track Visited State to Prevent Infinite Loops",
        detail:
          "In cyclic graphs, visiting an already-visited node must be skipped immediately so recursion terminates cleanly.",
      },
      {
        title: "Not Shortest Path",
        detail:
          "DFS discovers A valid path quickly, but the first path found may be much longer than the shortest path.",
      },
    ],
    whenToUse:
      "Maze solving, cycle detection, topological ordering, connected components, Strongly Connected Components (Kosaraju/Tarjan), and bridge finding.",
    pitfall:
      "Assuming DFS yields shortest paths or forgetting to reset/maintain visited[] across cyclic edges causes wrong routes or stack overflow.",
    complexity: {
      time: "O(V + E)",
      space: "O(V) Stack",
      structure: "LIFO Stack / Call Stack",
    },
    pseudocode: [
      "1. stack.push(start)",
      "2. while stack is not empty:",
      "3.   u = stack.pop()",
      "4.   if !visited[u]:",
      "5.     visited[u] = true; process(u)",
      "6.     for each neighbor v of u (reverse order):",
      "7.       if !visited[v]: stack.push(v)",
      "8. backtrack when neighbors exhausted",
    ],
  },

  {
    id: "dijkstra",
    name: "Dijkstra's Shortest Path",
    shortName: "Dijkstra",
    category: "Shortest Path",
    badge: "O((V + E) log V)",
    recommendedPreset: "weighted_roads",
    needsStartVertex: true,
    requirements: {
      directedSupport: "Both Directed & Undirected",
      weightedSupport: "Weighted graphs",
      negativeWeights: "FORBIDDEN (Weights must be >= 0)",
    },
    summary:
      "Greedily expands the unfinalized vertex with the smallest tentative distance, permanently locking shortest paths in non-negative weighted graphs.",
    invariant:
      "Every vertex popped from the Min-Priority Queue already holds its true global minimum distance from the source.",
    rules: [
      {
        title: "Strict Non-Negative Weight Rule (w >= 0)",
        detail:
          "Dijkstra NEVER re-opens finalized vertices. A negative edge downstream could make a closed node shorter later — invalidating the greedy choice.",
      },
      {
        title: "Edge Relaxation Condition",
        detail:
          "For edge u -> v with weight w, update dist[v] = dist[u] + w and parent[v] = u ONLY when dist[u] + w < dist[v].",
      },
      {
        title: "Greedy Finalization",
        detail:
          "Always pick the unvisited vertex with the minimum known dist[] next.",
      },
    ],
    whenToUse:
      "GPS road routing, OSPF network latency routing, airline fare paths — whenever all edge weights are >= 0.",
    pitfall:
      "Running Dijkstra on graphs containing negative weights produces silent wrong answers! Use Bellman-Ford whenever negative edges can occur.",
    complexity: {
      time: "O((V + E) log V)",
      space: "O(V)",
      structure: "Min-Priority Queue",
    },
    pseudocode: [
      "1. dist[all] = INF; dist[start] = 0",
      "2. pq.push((0, start))",
      "3. while pq is not empty:",
      "4.   (d, u) = pq.extractMin()",
      "5.   if visited[u]: continue (stale entry)",
      "6.   visited[u] = true",
      "7.   for each edge (u -> v, w):",
      "8.     if dist[u] + w < dist[v]: dist[v] = dist[u] + w; pq.push(v)",
    ],
  },

  {
    id: "bellman_ford",
    name: "Bellman-Ford Shortest Path",
    shortName: "Bellman-Ford",
    category: "Shortest Path",
    badge: "O(V · E)",
    recommendedPreset: "negative_bellman",
    needsStartVertex: true,
    requirements: {
      directedSupport: "Directed (or undirected with non-negative edges)",
      weightedSupport: "Weighted graphs",
      negativeWeights: "SUPPORTED (Detects negative cycles!)",
    },
    summary:
      "Relaxes ALL edges across V - 1 full passes to handle negative edge weights safely, then runs a V-th check to catch negative-weight cycles.",
    invariant:
      "After pass k, all shortest paths using at most k edges are guaranteed optimal.",
    rules: [
      {
        title: "Exactly V - 1 Relaxation Passes",
        detail:
          "A shortest simple path across V vertices contains at most V - 1 edges, so V - 1 complete passes propagate all valid improvements.",
      },
      {
        title: "Pass V Negative-Cycle Rule",
        detail:
          "If ANY edge (u, v, w) still satisfies dist[u] + w < dist[v] on the extra V-th pass, a reachable negative cycle exists (shortest path is -Infinity).",
      },
      {
        title: "Reachability Guard",
        detail:
          "Never relax an edge out of an unreachable vertex where dist[u] == Infinity.",
      },
    ],
    whenToUse:
      "Graphs with negative edge weights (financial arbitrage, rebate/credit costs) or when verifying absence of negative-weight cycles.",
    pitfall:
      "Running Bellman-Ford on an undirected graph with any negative edge immediately creates a length-2 negative cycle (u -> v -> u = 2w < 0)!",
    complexity: {
      time: "O(V · E)",
      space: "O(V)",
      structure: "Edge List + Distance Array",
    },
    pseudocode: [
      "1. dist[all] = INF; dist[start] = 0",
      "2. repeat V - 1 times:",
      "3.   for each edge (u -> v, w) in E:",
      "4.     if dist[u] != INF and dist[u] + w < dist[v]:",
      "5.       dist[v] = dist[u] + w; parent[v] = u",
      "6. // Extra V-th pass for negative cycle check:",
      "7. for each edge (u -> v, w) in E:",
      "8.   if dist[u] != INF and dist[u] + w < dist[v]: report NEGATIVE CYCLE",
    ],
  },

  {
    id: "kruskal",
    name: "Kruskal's Minimum Spanning Tree",
    shortName: "Kruskal MST",
    category: "Spanning Tree (MST)",
    badge: "O(E log E)",
    recommendedPreset: "weighted_roads",
    needsStartVertex: false,
    requirements: {
      directedSupport: "MUST be Undirected",
      weightedSupport: "Weighted edges",
      negativeWeights: "Allowed cleanly",
    },
    summary:
      "Sorts every edge globally from cheapest to costliest and greedily adds edges that bridge two disconnected Union-Find components.",
    invariant:
      "Every chosen edge is the minimum-weight cut edge between two distinct components (Cut Property), so the growing forest is always part of an MST.",
    rules: [
      {
        title: "Undirected Graph Required",
        detail:
          "Minimum Spanning Trees are defined on undirected graphs so every node pair can be connected cleanly into one tree.",
      },
      {
        title: "Disjoint-Set (Union-Find) Cycle Rule",
        detail:
          "Accept edge (u, v) ONLY if find(u) != find(v). If both endpoints share the same root, adding (u, v) forms a cycle — REJECT it.",
      },
      {
        title: "V - 1 Edges Stopping Rule",
        detail:
          "A spanning tree of V vertices always contains exactly V - 1 edges. Once V - 1 edges are accepted, stop early!",
      },
    ],
    whenToUse:
      "Sparse graphs where edges are already stored as an edge list — optical fiber cable layout, campus LAN wiring, clustering.",
    pitfall:
      "Applying Kruskal on a disconnected graph produces a Minimum Spanning Forest (< V - 1 edges), not a single spanning tree.",
    complexity: {
      time: "O(E log E)",
      space: "O(V)",
      structure: "Sorted Edges + Union-Find (DSU)",
    },
    pseudocode: [
      "1. Sort all edges E in ascending order of weight",
      "2. Initialize Union-Find parent[v] = v for each vertex",
      "3. for each edge (u, v, w) in sorted E:",
      "4.   if find(u) != find(v):",
      "5.     union(u, v)",
      "6.     MST.add((u, v, w))",
      "7.   else: reject (would create cycle)",
      "8.   if MST.size == V - 1: break",
    ],
  },

  {
    id: "prim",
    name: "Prim's Minimum Spanning Tree",
    shortName: "Prim MST",
    category: "Spanning Tree (MST)",
    badge: "O((V + E) log V)",
    recommendedPreset: "weighted_roads",
    needsStartVertex: true,
    requirements: {
      directedSupport: "MUST be Undirected",
      weightedSupport: "Weighted edges",
      negativeWeights: "Allowed cleanly",
    },
    summary:
      "Grows one connected tree outward from a chosen start vertex by always picking the cheapest edge crossing from Tree to Non-Tree vertices.",
    invariant:
      "The selected tree always spans a subset of vertices with minimum possible edge cost across every cut between Tree and Remaining vertices.",
    rules: [
      {
        title: "Undirected Graph Required",
        detail:
          "Prim's Cut Property assumes undirected symmetric edges connecting the visited tree to remaining unvisited nodes.",
      },
      {
        title: "Minimum Cut Edge Selection",
        detail:
          "At each step, pick the minimum key[v] among UNVISITED vertices (not global edge total like Dijkstra!).",
      },
      {
        title: "Relax Edge Weight Only (key[v] > w)",
        detail:
          "Unlike Dijkstra (dist[u] + w < dist[v]), Prim compares purely the single connecting edge weight: w < key[v].",
      },
    ],
    whenToUse:
      "Dense graphs (using adjacency matrix O(V^2) or min-heap) where growing a single root-anchored backbone is desired.",
    pitfall:
      "Confusing Prim's relaxation check (w < key[v]) with Dijkstra's cumulative path cost (dist[u] + w < dist[v])!",
    complexity: {
      time: "O((V + E) log V)",
      space: "O(V)",
      structure: "Min-Heap + inMST[] + key[]",
    },
    pseudocode: [
      "1. key[all] = INF; key[start] = 0; parent[start] = -1",
      "2. while unvisited vertices exist:",
      "3.   u = unvisited vertex with minimum key[u]",
      "4.   inMST[u] = true; add (parent[u], u) to MST",
      "5.   for each neighbor v of u with edge weight w:",
      "6.     if !inMST[v] and w < key[v]:",
      "7.       key[v] = w; parent[v] = u",
      "8. repeat until all reachable vertices join MST",
    ],
  },

  {
    id: "topological_sort",
    name: "Topological Sort (Kahn's DAG)",
    shortName: "Topo Sort",
    category: "Structural & DAG",
    badge: "O(V + E)",
    recommendedPreset: "course_dag",
    needsStartVertex: false,
    requirements: {
      directedSupport: "MUST be Directed",
      weightedSupport: "Ignores edge weights",
      negativeWeights: "DAG Required (Zero Cycles!)",
    },
    summary:
      "Produces a dependency-safe linear schedule where every directed prerequisite u -> v places u strictly before v.",
    invariant:
      "Every vertex inside the ready Queue currently has remaining unresolved incoming prerequisites equal to 0.",
    rules: [
      {
        title: "Strict DAG Requirement (Directed + Acyclic)",
        detail:
          "Topological ordering ONLY exists for Directed Acyclic Graphs. Undirected graphs and directed cycles make ordering impossible.",
      },
      {
        title: "In-Degree Zero Trigger Rule",
        detail:
          "Only enqueue vertex v when its live inDegree[v] reaches exactly 0 (meaning every prerequisite pointing into v has finished).",
      },
      {
        title: "Cycle Detection Proof",
        detail:
          "If output.length < V when the Queue empties, remaining vertices form a cycle!",
      },
    ],
    whenToUse:
      "University course prerequisites, Makefile / npm package build order, task scheduling, spreadsheet formula evaluation order.",
    pitfall:
      "Running Topological Sort on an undirected graph or a graph with a cycle — Kahn's algorithm will stall before visiting all V vertices.",
    complexity: {
      time: "O(V + E)",
      space: "O(V)",
      structure: "FIFO Queue + inDegree[]",
    },
    pseudocode: [
      "1. Compute inDegree[v] for every vertex",
      "2. Enqueue all vertices with inDegree[v] == 0",
      "3. while queue is not empty:",
      "4.   u = queue.dequeue(); output.append(u)",
      "5.   for each directed neighbor v of u:",
      "6.     inDegree[v]--",
      "7.     if inDegree[v] == 0: queue.enqueue(v)",
      "8. if output.length < V: CYCLE BLOCKED TOPO SORT",
    ],
  },

  {
    id: "bipartite",
    name: "Bipartite Check (2-Coloring BFS)",
    shortName: "Bipartite 2-Color",
    category: "Structural & DAG",
    badge: "O(V + E)",
    recommendedPreset: "odd_cycle_non_bipartite",
    needsStartVertex: true,
    requirements: {
      directedSupport: "Designed for Undirected Graphs",
      weightedSupport: "Ignores edge weights",
      negativeWeights: "Allowed (ignored)",
    },
    summary:
      "Tests whether vertices can be partitioned into 2 conflict-free sets (Color A vs Color B) such that no edge joins two nodes of the same color.",
    invariant:
      "A graph is Bipartite if and only if it contains NO odd-length cycle.",
    rules: [
      {
        title: "Alternating Neighbor Color Rule",
        detail:
          "Whenever vertex u is Color A (Cyan), every uncolored neighbor v MUST receive Color B (Amber), and vice versa.",
      },
      {
        title: "Same-Color Conflict Rule",
        detail:
          "If an already-colored neighbor v has color[v] == color[u], an odd-length cycle exists — the graph is NOT Bipartite!",
      },
      {
        title: "Handle Disconnected Components",
        detail:
          "Every uncolored component must be started cleanly with BFS so isolated odd cycles are never missed.",
      },
    ],
    whenToUse:
      "Job-applicant bipartite matching, two-team tournament scheduling, conflict resolution, register/frequency two-coloring.",
    pitfall:
      "Checking only the component reachable from Start Vertex misses a hidden odd cycle (triangle/pentagon) in another component!",
    complexity: {
      time: "O(V + E)",
      space: "O(V)",
      structure: "BFS Queue + color[]",
    },
    pseudocode: [
      "1. color[all] = UNCOLORED",
      "2. for each vertex s in V (handles disconnected parts):",
      "3.   if color[s] == UNCOLORED:",
      "4.     color[s] = TEAM_A; queue.enqueue(s)",
      "5.     while queue not empty: u = dequeue()",
      "6.       for each neighbor v of u:",
      "7.         if color[v] == UNCOLORED: color[v] = opposite(u); enqueue(v)",
      "8.         else if color[v] == color[u]: RETURN NOT BIPARTITE!",
    ],
  },
];

export const GRAPH_ALGORITHM_MAP = Object.fromEntries(
  GRAPH_ALGORITHM_LIST.map((algo) => [algo.id, algo])
);
