// Verified C Implementations, FAQs, and Printable Notes for Topics 5..9

export const TOPIC_DATA_PART2 = {
  5: {
    codeTitle: "kahn_topological_sort.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define V 6

bool kahnTopoSort(int adj[V][V]) {
    int inDeg[V] = {0}, q[V], order[V];
    int front = 0, rear = 0, cnt = 0;

    for (int u = 0; u < V; u++)
        for (int v = 0; v < V; v++)
            if (adj[u][v]) inDeg[v]++;

    for (int i = 0; i < V; i++)
        if (inDeg[i] == 0) q[rear++] = i;

    while (front < rear) {
        int u = q[front++];
        order[cnt++] = u;
        for (int v = 0; v < V; v++) {
            if (adj[u][v] && --inDeg[v] == 0)
                q[rear++] = v;
        }
    }

    if (cnt != V) { printf("CYCLE DETECTED — Not a DAG!\\n"); return false; }
    printf("Topological Order: ");
    for (int i = 0; i < cnt; i++) printf("%c ", 'A' + order[i]);
    printf("\\n");
    return true;
}

int main(void) {
    int dag[V][V] = {
        {0,0,1,1,0,0}, {0,0,0,1,0,0}, {0,0,0,0,1,0},
        {0,0,0,0,1,1}, {0,0,0,0,0,1}, {0,0,0,0,0,0}
    };
    kahnTopoSort(dag);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 5: DAG & Topological Sort",
    noteText: `TOPIC 5: DIRECTED ACYCLIC GRAPHS (DAG) & TOPOLOGICAL SORT
1. Definition Rule: Linear order of vertices where for every edge u -> v, u appears BEFORE v.
2. Strict Precondition: Exists ONLY in Directed Acyclic Graphs (DAGs). Cyclic or undirected graphs CANNOT have topological order.
3. Uniqueness: A DAG can have MULTIPLE valid topological orders (whenever >= 2 vertices simultaneously have in-degree 0).
4. Two Standard Algorithms (both O(V + E)):
   - Kahn's Algorithm (BFS + inDegree[]): Enqueue nodes with inDegree == 0; decrement neighbors; if count < V -> Cycle!
   - DFS Post-Order Stack: Push vertex onto stack AFTER all descendants finish; pop stack = Topological Order!`,
    questions: [
      { id: 1, level: "basic", question: "For which class of graphs is Topological Sort defined?", shortAnswer: "Strictly Directed Acyclic Graphs (DAGs).", explanation: "If a cycle A -> B -> A exists, neither A nor B can come strictly before the other.", hint: "Directed + Acyclic." },
      { id: 2, level: "basic", question: "Is a Topological Ordering always unique?", shortAnswer: "NO! Whenever multiple vertices have in-degree 0 at the same step, choosing different tie-breakers yields different valid schedules.", explanation: "It is unique ONLY when the DAG contains a Hamiltonian path (total order chain).", hint: "Multiple independent courses at semester 1." },
      { id: 3, level: "moderate", question: "How does Kahn's Algorithm know when a DAG has a cycle?", shortAnswer: "The BFS queue empties while total scheduled vertices `count < V`.", explanation: "Vertices stuck inside a cycle always wait on at least 1 incoming dependency so in-degree never drops to 0.", hint: "Check count != V." },
      { id: 4, level: "moderate", question: "How do you compute Topological Sort using DFS instead of Kahn's Algorithm?", shortAnswer: "Run DFS and push each vertex onto a Stack ONLY upon exiting (post-order finish); reversing/popping the stack gives the Topological Order.", explanation: "Every edge u -> v finishes v BEFORE u finishes, putting u above v on the stack.", hint: "Push after visiting all neighbors." },
      { id: 5, level: "basic", question: "What is the time complexity of Kahn's Topological Sort with Adjacency List?", shortAnswer: "O(V + E).", explanation: "Computing in-degrees scans E edges once, and each vertex/edge is processed once.", hint: "Linear in V + E." },
      { id: 6, level: "moderate", question: "How do you guarantee the lexicographically SMALLEST topological order?", shortAnswer: "Replace Kahn's plain FIFO Queue with a Min-Heap (Priority Queue) so the smallest available label always pops next.", explanation: "Priority queue breaks ties deterministically by vertex ID.", hint: "Min-Heap instead of Queue." },
      { id: 7, level: "basic", question: "Name two real-world engineering tools powered by Topological Sort.", shortAnswer: "Package managers (`npm` / `apt` dependency build order) and Makefile / compiler build pipelines.", explanation: "Dependencies must compile strictly before dependents.", hint: "Task prerequisites." },
      { id: 8, level: "moderate", question: "Can a DAG have shortest paths computed FASTER than Dijkstra (even with negative weights)?", shortAnswer: "YES! Process vertices in Topological Order and relax outgoing edges once: O(V + E)!", explanation: "Because no backward paths exist in a DAG, one topological pass is optimal even with negative weights!", hint: "Single pass over topo order." }
    ]
  },

  6: {
    codeTitle: "dijkstra_vs_bellman_ford.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define INF 1000000000
#define V 5

typedef struct { int u, v, w; } Edge;

void bellmanFord(Edge edges[], int E, int src) {
    int dist[V];
    for (int i = 0; i < V; i++) dist[i] = INF;
    dist[src] = 0;

    // Rule 1: Relax ALL E edges (V - 1) passes
    for (int pass = 1; pass <= V - 1; pass++) {
        for (int i = 0; i < E; i++) {
            int u = edges[i].u, v = edges[i].v, w = edges[i].w;
            if (dist[u] != INF && dist[u] + w < dist[v])
                dist[v] = dist[u] + w;
        }
    }

    // Rule 2: Extra V-th pass detects Negative Weight Cycle!
    for (int i = 0; i < E; i++) {
        int u = edges[i].u, v = edges[i].v, w = edges[i].w;
        if (dist[u] != INF && dist[u] + w < dist[v]) {
            printf("NEGATIVE WEIGHT CYCLE DETECTED!\\n");
            return;
        }
    }
    for (int i = 0; i < V; i++) printf("dist[%c] = %d\\n", 'A' + i, dist[i]);
}

int main(void) {
    Edge edges[] = { {0,1,6}, {0,2,7}, {1,3,5}, {1,2,8}, {1,4,-4}, {3,1,-2}, {2,3,-3}, {2,4,9}, {4,0,2} };
    bellmanFord(edges, 9, 0);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 6: Dijkstra vs Bellman-Ford Shortest Paths",
    noteText: `TOPIC 6: DIJKSTRA VS BELLMAN-FORD
1. Dijkstra's Algorithm:
   - STRICT RULE: All edge weights MUST be >= 0!
   - Strategy: Greedy Min-Heap extract; locks popped vertex forever; relaxes outgoing edges.
   - Time: O((V + E) log V) with Binary Heap (or O(V^2) with array scan).
2. Bellman-Ford Algorithm:
   - NEGATIVE WEIGHTS ALLOWED!
   - Strategy: Relaxes ALL E edges across (V - 1) full passes.
   - Negative Cycle Rule: Run 1 extra (V-th) pass. Any further relaxation proves a Negative Weight Cycle exists!
   - Time: O(V * E).
3. Undirected Warning: Any undirected edge with w < 0 creates an immediate negative cycle u -> v -> u (-2|w|)!`,
    questions: [
      { id: 1, level: "basic", question: "Why MUST all edge weights be >= 0 for Dijkstra's Algorithm?", shortAnswer: "Dijkstra assumes once a node is popped from the Min-Heap, no future path can decrease its distance. A negative edge downstream violates that assumption!", explanation: "Greedy finalization never revisits already-closed vertices.", hint: "Closed vertices never re-open." },
      { id: 2, level: "moderate", question: "Why does Bellman-Ford run exactly (V - 1) relaxation passes?", shortAnswer: "Any shortest simple path across V vertices uses at most V - 1 edges; each pass settles at least one more hop along every shortest path.", explanation: "Pass k guarantees all <= k-edge shortest paths are optimal.", hint: "Max edges in simple path." },
      { id: 3, level: "moderate", question: "What is proved when ANY edge still relaxes on Bellman-Ford's V-th pass?", shortAnswer: "There is a reachable NEGATIVE-WEIGHT CYCLE (total path sum < 0) where shortest cost drops toward -Infinity.", explanation: "Simple paths have <= V - 1 edges, so a V-th improvement must walk around a negative loop.", hint: "Pass V = cycle alarm." },
      { id: 4, level: "basic", question: "Compare time complexities of Dijkstra (Min-Heap) vs Bellman-Ford.", shortAnswer: "Dijkstra: O((V + E) log V) — much faster on non-negative graphs; Bellman-Ford: O(V * E).", explanation: "Only pay Bellman-Ford's O(V*E) cost when negative edge weights exist.", hint: "E log V vs V * E." },
      { id: 5, level: "moderate", question: "Does adding a constant +K to EVERY edge in a graph preserve shortest paths so Dijkstra can work on negative edges?", shortAnswer: "NO! Wait — a 4-edge path gains +4K while a 1-edge path gains only +1K, changing which path is shortest!", explanation: "Constant edge shift breaks path comparison; Johnson's algorithm uses potential reweighting instead.", hint: "Different paths have different edge counts!" },
      { id: 6, level: "basic", question: "Why must Bellman-Ford check `dist[u] != INF` before adding `dist[u] + w`?", shortAnswer: "Adding negative weight w to INF gives (INF - |w|), falsely relaxing unreachable nodes via overflow/invalid sums.", explanation: "Unreachable vertices stay INF.", hint: "Reachability guard." },
      { id: 7, level: "moderate", question: "Can Bellman-Ford run safely on an UNDIRECTED graph that contains a `-5` edge?", shortAnswer: "NO! An undirected negative edge can be traversed back and forth endlessly (`u -> v -> u = -10`), creating a trivial negative cycle.", explanation: "Negative edges only produce well-defined finite shortest paths in Directed Graphs without negative loops.", hint: "Bounce back and forth on -5." },
      { id: 8, level: "basic", question: "What early optimization stops Bellman-Ford sooner?", shortAnswer: "Track an `updated` flag per pass: if zero edges relax during a pass, break immediately!", explanation: "All shortest paths have already converged.", hint: "No relaxations -> converged." }
    ]
  },

  7: {
    codeTitle: "floyd_warshall_all_pairs.c",
    cCode: `#include <stdio.h>
#define INF 1000000
#define V 4

void floydWarshall(int dist[V][V]) {
    // k = intermediate pivot vertex MUST be the OUTERMOST loop!
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] < INF && dist[k][j] < INF &&
                    dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }

    for (int i = 0; i < V; i++) {
        if (dist[i][i] < 0) { printf("Negative cycle detected via node %d!\\n", i); return; }
    }
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) printf("%4s ", dist[i][j] >= INF ? "INF" : (char[8]){0});
        printf("\\n");
    }
}

int main(void) {
    int g[V][V] = {
        {0, 5, INF, 10}, {INF, 0, 3, INF},
        {INF, INF, 0, 1}, {INF, INF, INF, 0}
    };
    floydWarshall(g);
    printf("Shortest 0 -> 3 via pivots = %d\\n", g[0][3]);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 7: Floyd-Warshall All-Pairs Shortest Paths",
    noteText: `TOPIC 7: FLOYD-WARSHALL ALL-PAIRS SHORTEST PATHS (APSP)
1. Goal: Compute shortest paths between ALL pairs (i, j) simultaneously.
2. DP State Formula: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).
3. CRITICAL LOOP ORDER RULE: Pivot variable k MUST be the OUTERMOST loop! Putting i or j outside breaks DP subproblem dependencies.
4. Negative Cycle Detection Rule: After all V pivots finish, inspect main diagonal dist[i][i]: if any dist[i][i] < 0, a negative-weight cycle exists!
5. Complexity: Time = O(V^3), Space = O(V^2). Best for dense or small graphs (V <= ~400).`,
    questions: [
      { id: 1, level: "hard", question: "Why MUST the intermediate vertex `k` loop be the OUTERMOST loop in Floyd-Warshall?", shortAnswer: "Because `dist[i][j]` after iteration k represents paths using only intermediates `{0..k}`; inner updates rely on `{0..k-1}` subproblems being completely settled first!", explanation: "Placing `k` inside `i, j` skips multi-pivot combinations.", hint: "DP depends on smaller pivot sets." },
      { id: 2, level: "moderate", question: "How does Floyd-Warshall detect a negative-weight cycle?", shortAnswer: "Check diagonal entries `dist[i][i]` after completion: if any `dist[i][i] < 0`, vertex i can return to itself with net negative cost!", explanation: "Diagonal starts at 0 and drops below 0 only if a negative cycle touches i.", hint: "Inspect the main diagonal." },
      { id: 3, level: "basic", question: "What are the Time and Space complexities of Floyd-Warshall?", shortAnswer: "Time: O(V^3); Space: O(V^2) in-place distance matrix.", explanation: "Three nested loops of length V over a V x V matrix.", hint: "V cubed." },
      { id: 4, level: "moderate", question: "When is running Dijkstra V times better than Floyd-Warshall?", shortAnswer: "When weights >= 0 AND the graph is SPARSE (E << V^2): V * O((V+E) log V) beats O(V^3).", explanation: "For dense graphs or negative edges, Floyd-Warshall wins in simplicity and generality.", hint: "Compare O(VE log V) vs O(V^3)." },
      { id: 5, level: "basic", question: "What variation of Floyd-Warshall computes Boolean reachability (Transitive Closure)?", shortAnswer: "Warshall's Algorithm: `reach[i][j] = reach[i][j] || (reach[i][k] && reach[k][j])`.", explanation: "Replaces `min` and `+` with Boolean `OR` and `AND`.", hint: "True/False connectivity." },
      { id: 6, level: "basic", question: "What should `dist[i][i]` be initialized to before Floyd-Warshall starts?", shortAnswer: "0 (zero cost to stay at the same vertex), unless self-loops carry negative cost.", explanation: "Zero self-cost lets `dist[i][i] < 0` signal a negative cycle clearly.", hint: "Diagonal starts at 0." },
      { id: 7, level: "moderate", question: "Why must we verify `dist[i][k] < INF && dist[k][j] < INF` before summing?", shortAnswer: "Prevents integer overflow (`INF + INF` wrapping negative) or `INF + (-5)` corrupting unreachable cells!", explanation: "Safeguards arithmetic when combining unreachable distances.", hint: "Avoid INF arithmetic bugs." },
      { id: 8, level: "basic", question: "Up to roughly what V is O(V^3) Floyd-Warshall practical in 1 second of CPU time?", shortAnswer: "V up to ~400–500 (since 500^3 = 1.25 × 10^8 simple operations).", explanation: "Above V = 1000, V^3 = 10^9 becomes too slow.", hint: "~10^8 ops/sec limit." }
    ]
  },

  8: {
    codeTitle: "kruskal_union_find_mst.c",
    cCode: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int u, v, w; } Edge;
int parent[100], rnk[100];

int findRoot(int x) {
    return (parent[x] == x) ? x : (parent[x] = findRoot(parent[x])); // Path Compression
}

void unite(int a, int b) {
    a = findRoot(a); b = findRoot(b);
    if (a == b) return;
    if (rnk[a] < rnk[b]) { parent[a] = b; }
    else { parent[b] = a; if (rnk[a] == rnk[b]) rnk[a]++; }
}

int cmpEdge(const void *a, const void *b) {
    return ((Edge*)a)->w - ((Edge*)b)->w;
}

int main(void) {
    int V = 6, E = 9, cost = 0, used = 0;
    Edge e[] = { {0,1,4},{0,2,2},{1,2,1},{1,3,5},{2,3,8},{2,4,10},{3,4,2},{3,5,6},{4,5,3} };
    for (int i = 0; i < V; i++) { parent[i] = i; rnk[i] = 0; }
    qsort(e, E, sizeof(Edge), cmpEdge);

    for (int i = 0; i < E && used < V - 1; i++) {
        if (findRoot(e[i].u) != findRoot(e[i].v)) {
            unite(e[i].u, e[i].v);
            cost += e[i].w; used++;
            printf("MST Edge %d-%d (w=%d)\\n", e[i].u, e[i].v, e[i].w);
        }
    }
    printf("Total MST Cost = %d\\n", cost);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 8: Kruskal & Prim Minimum Spanning Trees",
    noteText: `TOPIC 8: MINIMUM SPANNING TREES (KRUSKAL & PRIM)
1. Spanning Tree Definition: Connects ALL V vertices of an undirected connected graph using strictly V - 1 edges and ZERO cycles.
2. Cut Property: Minimum-weight edge crossing ANY partition (S, V\\S) is safe to include in an MST!
3. Kruskal's Algorithm (Edge-Centric, O(E log E)):
   - Sort ALL edges ascending; pick next edge (u, v) ONLY if find(u) != find(v) via Union-Find. Stop at V - 1 edges.
4. Prim's Algorithm (Vertex-Centric, O((V + E) log V)):
   - Grow single tree from start vertex by picking minimum single-edge key[v] (w < key[v], NOT dist[u]+w!).
5. Rule Check: Works on UNDIRECTED graphs; negative weights ARE allowed in MST!`,
    questions: [
      { id: 1, level: "basic", question: "How many edges does a Spanning Tree of V vertices always contain?", shortAnswer: "Strictly V - 1 edges (zero cycles, fully connected).", explanation: "Adding one more edge creates a cycle; removing one breaks connectivity.", hint: "Tree property." },
      { id: 2, level: "moderate", question: "How do Prim's and Dijkstra's relaxation formulas differ?", shortAnswer: "Dijkstra checks `dist[u] + w < dist[v]` (cumulative total from source); Prim checks ONLY single cut edge `w < key[v]`!", explanation: "MST minimizes total edge sum across tree cuts, not path length from root.", hint: "Total path vs single edge." },
      { id: 3, level: "basic", question: "Which auxiliary data structure lets Kruskal test cycles in near-O(1) amortized time?", shortAnswer: "Disjoint-Set Union (Union-Find) with Path Compression and Union by Rank.", explanation: "`find(u) == find(v)` catches cycle-forming edges in O(alpha(V)) time.", hint: "DSU / Union-Find." },
      { id: 4, level: "moderate", question: "Do Kruskal and Prim work if an undirected graph has NEGATIVE edge weights?", shortAnswer: "YES! Both Kruskal and Prim handle negative edge weights cleanly without any issue!", explanation: "Cut Property holds regardless of sign since neither algorithm assumes non-negative sums.", hint: "Only Dijkstra forbids negatives!" },
      { id: 5, level: "basic", question: "When can a connected graph have MORE than one valid Minimum Spanning Tree?", shortAnswer: "Whenever edge weights are NOT distinct (ties exist among weights) — different tie-breaks still sum to the exact same unique minimum total cost!", explanation: "Total MST cost is unique even if multiple valid spanning trees achieve it.", hint: "Duplicate edge weights." },
      { id: 6, level: "moderate", question: "When should you prefer Prim's Algorithm over Kruskal's?", shortAnswer: "When the graph is DENSE (E ~ V^2) — Matrix Prim runs in O(V^2) without sorting O(V^2 log V) edges!", explanation: "Sparse graphs -> Kruskal; Dense graphs -> Matrix Prim.", hint: "Dense vs Sparse." },
      { id: 7, level: "basic", question: "What does Kruskal produce if the input graph has 2 disconnected islands?", shortAnswer: "A Minimum Spanning Forest with V - 2 edges spanning each component separately.", explanation: "Union-Find naturally prevents disconnected cross-links cleanly.", hint: "Spanning Forest." },
      { id: 8, level: "basic", question: "How do you compute a MAXIMUM Spanning Tree?", shortAnswer: "Sort edges DESCENDING in Kruskal (or negate all edge weights and run standard Kruskal/Prim)!", explanation: "Exact dual of the Min Spanning Tree problem.", hint: "Negate weights or reverse sort." }
    ]
  },

  9: {
    codeTitle: "graph_master_decision_quiz.c",
    cCode: `#include <stdio.h>

// Quick Reference: Selecting the Right Graph Algorithm in C
const char* recommendAlgorithm(int isDirected, int isWeighted, int hasNegative, int needAllPairs, int wantTree) {
    if (wantTree) return isDirected ? "INVALID (MST requires Undirected)" : "Kruskal (Sparse) / Prim (Dense)";
    if (needAllPairs) return "Floyd-Warshall O(V^3)";
    if (!isWeighted) return "BFS (Shortest Hops / Level) or DFS (Reachability / Cycles)";
    if (hasNegative) return isDirected ? "Bellman-Ford O(V*E) (checks neg cycles!)" : "INVALID (Negative Cycle!)";
    return "Dijkstra O((V + E) log V)";
}

int main(void) {
    printf("Unweighted Maze       -> %s\\n", recommendAlgorithm(0, 0, 0, 0, 0));
    printf("GPS Highway (w >= 0)  -> %s\\n", recommendAlgorithm(0, 1, 0, 0, 0));
    printf("Finance Arb (w < 0)   -> %s\\n", recommendAlgorithm(1, 1, 1, 0, 0));
    printf("Campus Fiber Wiring   -> %s\\n", recommendAlgorithm(0, 1, 0, 0, 1));
    printf("City All-Pair Grid    -> %s\\n", recommendAlgorithm(1, 1, 0, 1, 0));
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 9: Exam Decision Matrix & Complete Review",
    noteText: `TOPIC 9: WHICH GRAPH ALGORITHM SHOULD I CHOOSE?
- Minimum hops in UNWEIGHTED graph -> BFS O(V + E)
- Cycle Detection (Undirected) -> DFS with parent != neighbor OR Union-Find
- Cycle Detection (Directed) -> 3-Color DFS (White/Gray/Black Back-Edge) OR Kahn's (count < V)
- Task Scheduling / Prerequisites -> Kahn's Topological Sort (DAG required!)
- 2-Team Conflict Partition -> Bipartite 2-Coloring BFS (No odd cycles!)
- Shortest Path (All weights >= 0) -> Dijkstra O((V+E) log V)
- Shortest Path (Negative weights OR negative cycle check) -> Bellman-Ford O(V*E)
- Shortest Path in DAG (any weights) -> Topological Order Relaxation O(V + E)
- All-Pairs Shortest Paths -> Floyd-Warshall O(V^3)
- Minimum Spanning Tree (Undirected) -> Kruskal (Sparse, E log E) or Prim (Dense, V^2)`,
    questions: [
      { id: 1, level: "basic", question: "You need shortest paths from node S in a weighted directed graph with NO negative weights. Best choice?", shortAnswer: "Dijkstra's Algorithm with a Min-Heap in O((V + E) log V).", explanation: "Beats Bellman-Ford's O(V*E) cleanly whenever weights are >= 0.", hint: "Non-negative single-source." },
      { id: 2, level: "moderate", question: "A directed graph has edge weight `-4` and V = 50 vertices. Why can't you use Dijkstra, and what replaces it?", shortAnswer: "Negative weights break Dijkstra's greedy finality rule; use Bellman-Ford O(V*E) (or Topological Sort if it is a DAG!).", explanation: "Topological relaxation handles negative edges in linear O(V+E) on DAGs.", hint: "Bellman-Ford or DAG pass." },
      { id: 3, level: "basic", question: "Which graph algorithm runs fastest to wire 500 buildings with minimum optical cable?", shortAnswer: "Kruskal's or Prim's Minimum Spanning Tree Algorithm!", explanation: "Shortest path from one building is NOT minimum total cable across all buildings.", hint: "Spanning Tree != Shortest Path Tree." },
      { id: 4, level: "moderate", question: "What is the key difference between a Shortest-Path Tree (Dijkstra) and a Minimum Spanning Tree (Prim)?", shortAnswer: "Dijkstra minimizes sum of distances FROM S to each individual node; MST minimizes TOTAL sum of edges connecting all nodes together.", explanation: "An edge on the cheapest MST may NOT be part of the shortest path from S to node T.", hint: "Individual distance vs total backbone." },
      { id: 5, level: "basic", question: "When must you pick Adjacency Matrix over Adjacency List?", shortAnswer: "Dense graphs where E ~ V^2 or Floyd-Warshall APSP / O(1) edge existence checks.", explanation: "Floyd-Warshall inherently operates on a V x V distance matrix.", hint: "Dense E ~ V^2." },
      { id: 6, level: "moderate", question: "Which two algorithms check for odd-length vs general cycles respectively?", shortAnswer: "Bipartite 2-Coloring detects ODD-length cycles; 3-Color DFS / Kahn's detects ANY directed cycle.", explanation: "Graphs with only even cycles (squares, hexagons) are cyclic yet still Bipartite!", hint: "Even cycle is Bipartite." },
      { id: 7, level: "basic", question: "Why does `dist[i][i] < 0` after Floyd-Warshall prove a negative cycle?", shortAnswer: "Because starting at vertex i and returning to vertex i yielded negative cumulative cost!", explanation: "Normally staying at i costs 0.", hint: "Round trip cost < 0." },
      { id: 8, level: "basic", question: "Where can you step forward/backward interactively across all 8 graph algorithms on this site?", shortAnswer: "Tools -> Graph Algorithm Studio (/tools/graph-algorithm-visualizer)!", explanation: "Lets you drag vertices, edit negative/positive weights, inspect live rule checks, and step through pseudocode line by line.", hint: "Tools menu -> Graph Algorithm Studio." }
    ]
  }
};
