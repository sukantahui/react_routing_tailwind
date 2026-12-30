// Verified C Implementations, FAQs, and Printable Notes for Topics 10..15
// Advanced Graph Mastery: Connected Components/Flood Fill, DAG Shortest/Longest Path,
// Tarjan Bridges & Articulation Points, Kosaraju/Tarjan SCCs, Eulerian/Hamiltonian, Max-Flow Min-Cut

export const TOPIC_DATA_PART3 = {
  10: {
    codeTitle: "connected_components_flood_fill.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define R 4
#define C 5

int grid[R][C] = {
    {1, 1, 0, 0, 0},
    {1, 0, 0, 1, 1},
    {0, 0, 1, 0, 1},
    {0, 0, 0, 1, 1}
};
bool visited[R][C];

// 4-Directional orthogonal movement deltas: Up, Down, Left, Right
const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};

int floodFillDFS(int r, int c, int compId) {
    visited[r][c] = true;
    int size = 1;
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < R && nc >= 0 && nc < C &&
            grid[nr][nc] == 1 && !visited[nr][nc]) {
            size += floodFillDFS(nr, nc, compId);
        }
    }
    return size;
}

int main(void) {
    int islands = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 1 && !visited[r][c]) {
                islands++;
                int cells = floodFillDFS(r, c, islands);
                printf("Island #%d discovered at (%d,%d) -> area = %d cells\\n",
                       islands, r, c, cells);
            }
        }
    }
    printf("Total Connected Components = %d\\n", islands);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 10: Connected Components, Flood Fill & Grid Graphs",
    noteText: `TOPIC 10: CONNECTED COMPONENTS, FLOOD FILL & IMPLICIT GRID GRAPHS
1. Why A Single BFS/DFS Is Not Enough:
   - A standard BFS(0) only visits vertices reachable from vertex 0!
   - Disconnected islands remain UNVISITED unless an outer loop checks EVERY vertex i = 0..V-1.
   - Outer Loop Pattern:
       for (int i = 0; i < V; i++) if (!visited[i]) { compCount++; dfsOrBfs(i); }
2. Grid-as-a-Graph (Implicit Graph):
   - You NEVER build an explicit Adjacency Matrix (which would cost (R*C)^2 memory!).
   - Each cell (r, c) IS a vertex; neighbors are computed on-the-fly with direction arrays:
     4-way (Orthogonal): dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1}
     8-way (+ Diagonals): include (-1,-1), (-1,1), (1,-1), (1,1).
3. Multi-Source BFS Pattern:
   - Push ALL starting sources (e.g., all rotten oranges / gate cells) into Queue BEFORE starting loop.
   - Computes shortest distance from ANY nearest source simultaneously in O(R * C).
4. Complexity: Time = O(R * C) (or O(V + E)), Space = O(R * C) visited + stack/queue.`,
    questions: [
      { id: 1, level: "basic", question: "If an undirected graph has V = 10 vertices split across 3 isolated islands, what happens if you only call dfs(0)?", shortAnswer: "Only vertex 0's connected component is visited; the other 2 islands are completely missed!", explanation: "Finding ALL connected components requires wrapping BFS/DFS inside an outer `for (i = 0; i < V; i++) if (!visited[i])` driver loop.", hint: "Outer loop over all vertices." },
      { id: 2, level: "basic", question: "Why shouldn't you build an explicit Adjacency Matrix for a 1000 × 1000 image grid?", shortAnswer: "There are V = 10^6 cells, so a V × V matrix needs 10^12 entries (Terabytes!). Using 4-direction `(dr, dc)` offsets takes O(1) memory per step!", explanation: "Grids are implicit sparse graphs with at most 4 (or 8) neighbors per vertex.", hint: "Use dr[] and dc[] instead." },
      { id: 3, level: "moderate", question: "What is the exact time complexity of counting islands on an R × C matrix?", shortAnswer: "O(R × C), because each cell is marked visited at most once and checks 4 constant directions.", explanation: "Even with nested loops over (r, c), each cell enters DFS/BFS at most once.", hint: "Visited prevents revisits." },
      { id: 4, level: "moderate", question: "When must you use Multi-Source BFS instead of running single-source BFS from every target cell?", shortAnswer: "When finding minimum simultaneous distance from ANY starting cell (e.g., fire spread, rotten oranges, nearest exit gate) — enqueue all sources at t=0 for O(R×C) instead of O((R×C)^2)!", explanation: "All sources share Level 0 in one Queue, expanding unified waves.", hint: "Push all initial sources before while(!empty)." },
      { id: 5, level: "basic", question: "What fatal runtime risk happens in recursive C Flood Fill on a 2000 × 2000 grid?", shortAnswer: "Call Stack Overflow (SIGSEGV)! A winding snake path can push 4 × 10^6 recursive stack frames.", explanation: "Replace recursion with an explicit heap/static Queue (BFS) or manual Stack for production C code.", hint: "Recursion depth <= ~10^5 in C." },
      { id: 6, level: "moderate", question: "Can you distinguish Flood Fill 4-connectivity vs 8-connectivity visually?", shortAnswer: "YES! Two diagonally touching land cells belong to TWO separate 4-connected islands, but merge into ONE single 8-connected island.", explanation: "8-way adds (±1, ±1) diagonal offsets.", hint: "Diagonal adjacency." },
      { id: 7, level: "basic", question: "Name a classic real-world non-CS application of Flood Fill.", shortAnswer: "Paint Bucket fill tool in Photoshop/MS Paint, Minesweeper zero-cell reveal, and terrain segmentation.", explanation: "All group contiguous same-property pixels/tiles into one component.", hint: "Paint bucket tool." },
      { id: 8, level: "moderate", question: "What is an alternative way to maintain dynamic connected components when edges keep arriving online?", shortAnswer: "Disjoint-Set Union (Union-Find) maintains component IDs and counts in O(alpha(V)) per edge without re-traversing!", explanation: "Start `components = V`; each successful union decrements `components--`.", hint: "DSU component counter." }
    ]
  },

  11: {
    codeTitle: "dag_shortest_longest_path.c",
    cCode: `#include <stdio.h>
#include <limits.h>
#define V 6
#define INF 1000000000

typedef struct { int to, w; } Edge;
// Adjacency Matrix / List simplified via compact weighted matrix (INF = no edge)
int dag[V][V] = {
    {INF,   5,   3, INF, INF, INF},
    {INF, INF,   2,   6, INF, INF},
    {INF, INF, INF,   7,   4,   2},
    {INF, INF, INF, INF,  -1,   1},
    {INF, INF, INF, INF, INF,  -2},
    {INF, INF, INF, INF, INF, INF}
};

void dagShortestAndLongest(int src) {
    int inDeg[V] = {0}, q[V], topo[V], f = 0, r = 0, cnt = 0;
    for (int u = 0; u < V; u++)
        for (int v = 0; v < V; v++)
            if (dag[u][v] != INF) inDeg[v]++;

    for (int i = 0; i < V; i++) if (inDeg[i] == 0) q[r++] = i;
    while (f < r) {
        int u = q[f++];
        topo[cnt++] = u;
        for (int v = 0; v < V; v++)
            if (dag[u][v] != INF && --inDeg[v] == 0) q[r++] = v;
    }

    int minDist[V], maxDist[V];
    for (int i = 0; i < V; i++) { minDist[i] = INF; maxDist[i] = -INF; }
    minDist[src] = 0; maxDist[src] = 0;

    for (int idx = 0; idx < cnt; idx++) {
        int u = topo[idx];
        for (int v = 0; v < V; v++) {
            if (dag[u][v] == INF) continue;
            if (minDist[u] != INF && minDist[u] + dag[u][v] < minDist[v])
                minDist[v] = minDist[u] + dag[u][v];
            if (maxDist[u] != -INF && maxDist[u] + dag[u][v] > maxDist[v])
                maxDist[v] = maxDist[u] + dag[u][v];
        }
    }

    for (int i = 0; i < V; i++)
        printf("Node %d -> Shortest = %d | Longest (Critical Path) = %d\\n",
               i, minDist[i], maxDist[i]);
}

int main(void) {
    dagShortestAndLongest(1);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 11: Shortest & Longest Path in a DAG",
    noteText: `TOPIC 11: SHORTEST & LONGEST PATH IN A DAG IN O(V + E)
1. Why DAGs Beat Dijkstra AND Bellman-Ford:
   - Dijkstra takes O((V+E) log V) and BREAKS on negative weights.
   - Bellman-Ford handles negative weights but costs O(V * E).
   - On a DAG, NO cycles exist (no negative cycles possible!), so relaxing vertices ONCE in Topological Order computes EXACT shortest paths in O(V + E) — EVEN WITH NEGATIVE WEIGHTS!
2. Why It Works (One-Pass Proof):
   - By Topological Sort property, ALL edges u -> v satisfy pos(u) < pos(v).
   - Therefore, when we reach vertex v in the loop, EVERY predecessor u of v has ALREADY computed its final optimal dist[u]!
3. Longest Path / PERT Critical Path Method:
   - In general cyclic graphs, Longest Simple Path is NP-Hard!
   - In a DAG, negate edge weights (w -> -w) and run Shortest Path, OR simply initialize maxDist[i] = -INF, maxDist[src] = 0, and relax with '>'!
   - Used for CPU critical-path timing, PERT project scheduling, and DP on DAGs.`,
    questions: [
      { id: 1, level: "basic", question: "How fast can Single-Source Shortest Path be solved in a weighted DAG with negative edge weights?", shortAnswer: "O(V + E) using Topological Sort + single relaxation pass — faster than both Dijkstra and Bellman-Ford!", explanation: "Because all incoming edges arrive strictly from earlier topological positions, each edge is relaxed once.", hint: "Topological Order pass." },
      { id: 2, level: "moderate", question: "Why does Shortest Path in a DAG NOT break on negative edge weights like `-5`?", shortAnswer: "Because a DAG has ZERO cycles, so negative-weight cycles are mathematically impossible and predecessors finalize before successors!", explanation: "Every edge u -> v moves strictly forward in topological order.", hint: "No cycles = no negative loops." },
      { id: 3, level: "moderate", question: "How is finding the Longest Path different in a general graph vs a DAG?", shortAnswer: "NP-Hard in general cyclic graphs, but solvable in linear O(V + E) in a DAG via Topological Sort!", explanation: "Cycles let simple paths twist exponentially; DAG order converts Longest Path into straightforward DP.", hint: "General = NP-Hard; DAG = O(V + E)." },
      { id: 4, level: "basic", question: "Give two ways to compute Longest Path in a DAG.", shortAnswer: "(1) Initialize dist = -INF and relax `dist[u] + w > dist[v]`, OR (2) Multiply all edge weights by -1 and run DAG Shortest Path!", explanation: "Negating positive weights turns maximum into minimum without creating cycles.", hint: "Flip sign or flip comparison." },
      { id: 5, level: "basic", question: "Why do vertices BEFORE `src` in the topological array stay at distance `INF`?", shortAnswer: "Because in a DAG no edge can go backward in topological order, so no node before `src` is reachable from `src`!", explanation: "Checking `dist[u] != INF` skips unreachable prefix nodes safely.", hint: "Directed forward flow." },
      { id: 6, level: "moderate", question: "What is 'Critical Path' in Project Management (PERT/CPM charts)?", shortAnswer: "The LONGEST path in the task-duration DAG — delaying any task on it delays the entire project completion!", explanation: "Parallel tasks complete while waiting for the longest serial dependency chain.", hint: "Longest duration bottleneck." },
      { id: 7, level: "basic", question: "Can you count the TOTAL number of paths from S to T in a DAG in O(V + E)?", shortAnswer: "YES! Set `ways[S] = 1` and propagate `ways[v] += ways[u]` in topological order!", explanation: "Shows that DAG Shortest Path is fundamentally Dynamic Programming over topological order.", hint: "DP state propagation." },
      { id: 8, level: "moderate", question: "What happens if you ignore DFS vs Kahn and accidentally feed a graph with a cycle to the 1-pass algorithm?", shortAnswer: "Unvisited cyclic nodes never get valid topological ordering; `topo_count < V` alerts you that DAG precondition failed!", explanation: "Always verify `cnt == V` before relaxing edges.", hint: "Precondition check." }
    ]
  },

  12: {
    codeTitle: "tarjan_bridges_articulation.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define V 7
#define MIN(a,b) ((a)<(b)?(a):(b))

int adj[V][V] = {
    {0,1,1,0,0,0,0},
    {1,0,1,1,0,0,0},
    {1,1,0,0,0,0,0},
    {0,1,0,0,1,1,0},
    {0,0,0,1,0,1,0},
    {0,0,0,1,1,0,1},
    {0,0,0,0,0,1,0}
};
int tin[V], low[V], timer = 0;
bool visited[V], isAP[V];

void dfsTarjan(int u, int parent) {
    visited[u] = true;
    tin[u] = low[u] = ++timer;
    int children = 0;

    for (int v = 0; v < V; v++) {
        if (!adj[u][v] || v == parent) continue; // Rule 1: Skip immediate parent!

        if (visited[v]) {
            // Back Edge -> update low[u] using tin[v] (NEVER low[v]!)
            low[u] = MIN(low[u], tin[v]);
        } else {
            children++;
            dfsTarjan(v, u);
            low[u] = MIN(low[u], low[v]);

            // Rule 2: Bridge (strict >): subtree v has NO back-edge to u or above
            if (low[v] > tin[u])
                printf("BRIDGE (Cut Edge): %d -- %d\\n", u, v);

            // Rule 3: Articulation Point (>= for non-root u)
            if (parent != -1 && low[v] >= tin[u])
                isAP[u] = true;
        }
    }
    // Rule 4: Root special case! Needs >= 2 independent DFS children
    if (parent == -1 && children > 1) isAP[u] = true;
}

int main(void) {
    dfsTarjan(0, -1);
    printf("Articulation Points (Cut Vertices): ");
    for (int i = 0; i < V; i++) if (isAP[i]) printf("%d ", i);
    printf("\\n");
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 12: Tarjan's Bridges & Articulation Points",
    noteText: `TOPIC 12: TARJAN'S BRIDGES (CUT EDGES) & ARTICULATION POINTS (CUT VERTICES)
1. Definitions (Undirected Connected Graphs):
   - Bridge (Cut Edge): An edge whose removal disconnects the graph into more components.
   - Articulation Point (Cut Vertex): A vertex whose removal splits the graph into more components.
2. Two DFS Timestamps per Node u:
   - tin[u]: Discovery entry timestamp (never changes once set).
   - low[u]: Earliest tin[] reachable from u's subtree using at most ONE back-edge.
3. CRITICAL FORMULAS (Never Confuse > vs >= !):
   - Skip immediate parent edge (if (v == parent) continue).
   - Back-edge to visited v: low[u] = min(low[u], tin[v]).
   - BRIDGE CONDITION: low[v] > tin[u] (strictly greater: v CANNOT even reach u!).
   - ARTICULATION POINT (non-root u): low[v] >= tin[u] (can reach at best u itself — deleting u strands v!).
   - ARTICULATION POINT (DFS root, parent == -1): children > 1 independent DFS subtrees!
4. Time Complexity: O(V + E) in a SINGLE DFS pass!`,
    questions: [
      { id: 1, level: "moderate", question: "Write the EXACT formula difference between a Bridge and a non-root Articulation Point in Tarjan's Algorithm.", shortAnswer: "Bridge: `low[v] > tin[u]` (strictly greater); Non-root Articulation Point: `low[v] >= tin[u]` (greater or equal).", explanation: "If v has a back-edge back to u itself (`low[v] == tin[u]`), edge u-v is NOT a bridge (bypass exists), yet deleting vertex u STILL disconnects v!", hint: "Bridge needs strict >; AP needs >=." },
      { id: 2, level: "hard", question: "Why must DFS root (`parent == -1`) use `children > 1` instead of `low[v] >= tin[root]`?", shortAnswer: "Because for the root, EVERY node v satisfies `low[v] >= tin[root] = 1` automatically! Root is an AP ONLY if its DFS tree has 2+ disconnected children branches.", explanation: "If root's entire component connects through one child + back-edge loop, deleting root leaves everything connected.", hint: "Root has tin = 1!" },
      { id: 3, level: "moderate", question: "On a back-edge (u, v) to an already-visited ancestor, why write `low[u] = min(low[u], tin[v])` instead of `low[v]`?", shortAnswer: "Using `tin[v]` measures the highest reachable ancestor via ONE back-edge; for Articulation Points, using `low[v]` can falsely let u borrow bypasses past v that are broken if v is deleted!", explanation: "`tin[v]` is invariant and universally safe for both Bridges and Articulation Points.", hint: "Single back-edge rule." },
      { id: 4, level: "basic", question: "Why MUST we skip the immediate tree parent (`if (v == parent) continue`) in undirected DFS?", shortAnswer: "Going straight back up the single undirected edge `v -> u` would trick `low[v]` into thinking an alternate back-edge reaches u!", explanation: "If the graph has parallel multi-edges between u and v, skip ONLY the first parent edge instance (track parentEdgeId).", hint: "Do not treat tree parent edge as a back-edge." },
      { id: 5, level: "basic", question: "Does an edge inside a simple cycle EVER qualify as a Bridge?", shortAnswer: "NEVER! Every edge on a cycle has an alternate path around the rest of the cycle.", explanation: "A Bridge belongs to ZERO simple cycles.", hint: "Cycle vs Bridge." },
      { id: 6, level: "moderate", question: "If a vertex has a Bridge incident to it and degree >= 2, is it guaranteed to be an Articulation Point?", shortAnswer: "YES! Deleting that endpoint cuts off the other side across the Bridge (unless that side was only the deleted node itself of degree 1).", explanation: "Every Bridge endpoint with degree > 1 is an Articulation Point, though an AP can exist WITHOUT any bridges (bowtie graph!).", hint: "Think of a bowtie of two triangles." },
      { id: 7, level: "basic", question: "Name a critical engineering use case for finding Bridges and Articulation Points.", shortAnswer: "Identifying single points of failure (SPOF) in fiber optic networks, power grids, and road bridges.", explanation: "Resilient networks require 0 bridges / 0 articulation points (2-connected / biconnected).", hint: "Network fault tolerance." },
      { id: 8, level: "moderate", question: "What is the time complexity of Tarjan's Bridges & Articulation Points compared to naive edge removal?", shortAnswer: "O(V + E) in 1 DFS pass, vs O(E * (V + E)) for brute-force removing each edge and running BFS/DFS!", explanation: "Tarjan solves all edges simultaneously.", hint: "Single DFS pass." }
    ]
  },

  13: {
    codeTitle: "scc_kosaraju_and_tarjan.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define V 5
#define MIN(a,b) ((a)<(b)?(a):(b))

int adj[V][V] = {
    {0, 0, 1, 1, 0},
    {1, 0, 0, 0, 0},
    {0, 1, 0, 0, 0},
    {0, 0, 0, 0, 1},
    {0, 0, 0, 0, 0}
};

// Kosaraju Two-Pass Algorithm
bool vis[V];
int finishStack[V], top = -1;

void dfsPass1(int u) {
    vis[u] = true;
    for (int v = 0; v < V; v++)
        if (adj[u][v] && !vis[v]) dfsPass1(v);
    finishStack[++top] = u;
}

void dfsTransposePass2(int u) {
    vis[u] = true;
    printf("%d ", u);
    for (int v = 0; v < V; v++)
        if (adj[v][u] && !vis[v]) dfsTransposePass2(v); // Edge reversed! v -> u originally u <- v
}

int main(void) {
    for (int i = 0; i < V; i++) if (!vis[i]) dfsPass1(i);
    for (int i = 0; i < V; i++) vis[i] = false;

    int sccCount = 0;
    printf("Strongly Connected Components (Kosaraju):\\n");
    while (top >= 0) {
        int u = finishStack[top--];
        if (!vis[u]) {
            printf("SCC #%d: { ", ++sccCount);
            dfsTransposePass2(u);
            printf("}\\n");
        }
    }
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 13: Strongly Connected Components & Condensation DAG",
    noteText: `TOPIC 13: STRONGLY CONNECTED COMPONENTS (KOSARAJU & TARJAN)
1. Definition (Directed Graphs ONLY):
   - An SCC is a maximal set of vertices where EVERY vertex u can reach v AND v can reach u!
   - Example: A <-> B <-> C is one SCC; an outgoing one-way bridge C -> D keeps D separate.
2. Kosaraju's Two-Pass Algorithm (O(V + E)):
   - Pass 1: Run DFS on G, pushing vertices onto finishStack when exiting (post-order finish).
   - Step 2: Reverse ALL edge directions to form Transpose Graph G^T.
   - Pass 3: Pop finishStack top-to-bottom; each DFS on G^T carves out ONE complete SCC!
   - Intuition: Sinks in original G become Sources in G^T; reversing edges locks finishStack tops inside their own SCC!
3. Tarjan's Single-Pass SCC Algorithm (O(V + E)):
   - Maintains active Stack[] + boolean inStack[u] flag + tin[u], low[u].
   - CRITICAL DIFFERENCE FROM BRIDGES: Update low[u] on visited neighbor v ONLY IF inStack[v] == true! (Cross-edges to already-completed BLACK SCCs MUST be ignored!)
   - When low[u] == tin[u], u is the SCC root: pop Stack up to u to collect the entire SCC!
4. Condensation Graph Theorem:
   - Collapsing every SCC into a single super-node ALWAYS produces a Directed Acyclic Graph (DAG)!`,
    questions: [
      { id: 1, level: "basic", question: "What property must hold for vertices u and v to belong to the SAME Strongly Connected Component?", shortAnswer: "Mutual reachability: there is a directed path u ~> v AND a directed path v ~> u.", explanation: "Even if the graph is undirected-looking via bidirectional cycles, both directions are required in digraphs.", hint: "Two-way reachability." },
      { id: 2, level: "moderate", question: "Why does Kosaraju's Algorithm reverse ALL edges (build Transpose G^T) before Pass 2?", shortAnswer: "So DFS starting at a finish-stack 'source' SCC cannot leak across one-way bridges into downstream SCCs — reversed bridges block escape and isolate strictly one SCC!", explanation: "Mutual cycles stay identical in G^T while cross-component bridges flip direction.", hint: "Trap DFS inside one SCC." },
      { id: 3, level: "hard", question: "In Tarjan's SCC algorithm, why MUST we check `if (inStack[v])` before doing `low[u] = min(low[u], tin[v])`?", shortAnswer: "Because an already-visited node v NOT on the stack belongs to an OLDER finalized SCC; crossing into it would falsely merge two separate SCCs via a Cross Edge!", explanation: "Only vertices still inside the active Tarjan stack can form a cycle with u.", hint: "Ignore Cross-Edges to popped SCCs." },
      { id: 4, level: "moderate", question: "What structure ALWAYS emerges when you contract each SCC into a single super-node?", shortAnswer: "A Directed Acyclic Graph (Condensation DAG)!", explanation: "If two super-nodes formed a cycle, every vertex in both could mutually reach each other — contradicting maximality of SCCs!", hint: "No cycles remain after contraction." },
      { id: 5, level: "basic", question: "Compare Time Complexity of Kosaraju vs Tarjan SCC.", shortAnswer: "Both run in O(V + E) time; Tarjan finishes in 1 DFS pass without building G^T, while Kosaraju is simpler to memorize in 2 DFS passes.", explanation: "Tarjan saves a whole graph copy in memory.", hint: "2 passes vs 1 pass." },
      { id: 6, level: "moderate", question: "How do you make an ENTIRE directed graph strongly connected by adding the MINIMUM number of new edges?", shortAnswer: "Contract to Condensation DAG: count nodes with inDeg=0 (`S`) and outDeg=0 (`T`); if >1 SCC, answer is `max(S, T)`!", explanation: "Connecting sinks back to sources closes the entire meta-DAG into a single cycle.", hint: "Max of zero-indegree and zero-outdegree SCCs." },
      { id: 7, level: "basic", question: "Can an undirected connected graph have multiple SCCs?", shortAnswer: "Every connected component of an undirected graph acts as ONE giant SCC because every edge works both ways!", explanation: "SCCs are specifically meaningful for Directed Graphs.", hint: "Undirected edges are mutual." },
      { id: 8, level: "moderate", question: "Name a famous compiler / verification algorithm built directly on SCCs.", shortAnswer: "2-SAT Boolean Satisfiability (`x` and `~x` in same SCC -> Unsatisfiable!) and deadlock/import cycle resolution.", explanation: "Implication graph SCC topological order solves 2-SAT in linear O(V + E).", hint: "2-SAT implication graph." }
    ]
  },

  14: {
    codeTitle: "eulerian_hierholzer_circuit.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define V 5

// Connected multigraph/simple graph where EVERY vertex has EVEN degree (Euler Circuit!)
int adj[V][V] = {
    {0, 1, 1, 0, 0},
    {1, 0, 1, 1, 1},
    {1, 1, 0, 0, 0},
    {0, 1, 0, 0, 1},
    {0, 1, 0, 1, 0}
};

void hierholzerCircuit(int start) {
    int stack[100], top = 0;
    int circuit[100], cLen = 0;
    stack[0] = start;

    while (top >= 0) {
        int u = stack[top];
        int nextV = -1;
        for (int v = 0; v < V; v++) {
            if (adj[u][v] > 0) { nextV = v; break; }
        }
        if (nextV != -1) {
            adj[u][nextV]--;
            adj[nextV][u]--; // Consume edge immediately so never reused!
            stack[++top] = nextV;
        } else {
            circuit[cLen++] = stack[top--]; // Stuck -> finalize into reverse circuit!
        }
    }

    printf("Eulerian Circuit: ");
    for (int i = cLen - 1; i >= 0; i--)
        printf("%d%s", circuit[i], (i > 0) ? " -> " : "\\n");
}

int main(void) {
    hierholzerCircuit(0);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 14: Eulerian Paths/Circuits vs Hamiltonian Paths",
    noteText: `TOPIC 14: EULERIAN PATHS & CIRCUITS (HIERHOLZER) VS HAMILTONIAN PATHS
1. Core Distinction (NEVER Confuse Edges vs Vertices!):
   - EULERIAN Path/Circuit: Visits EVERY EDGE exactly ONCE (vertices may repeat!).
   - HAMILTONIAN Path/Cycle: Visits EVERY VERTEX exactly ONCE (edges may be skipped!).
2. Undirected Eulerian Degree Rules (assuming non-zero edges sit in 1 connected component):
   - Eulerian CIRCUIT (start == end): EVERY vertex has EVEN degree (0 odd-degree vertices).
   - Eulerian PATH (start != end): EXACTLY 2 vertices have ODD degree (must start at one odd vertex and end at the other!).
   - > 2 odd-degree vertices -> IMPOSSIBLE!
3. Directed Eulerian Rules:
   - Eulerian CIRCUIT: Weakly/Strongly connected + inDeg[v] == outDeg[v] for EVERY vertex.
   - Eulerian PATH: One start (out - in = +1), one end (in - out = +1), all others in == out.
4. Hierholzer's Algorithm O(V + E):
   - Walk greedy edges deleting used edges until stuck -> push node onto circuit stack -> splice sub-tours automatically!
5. Complexity Trap:
   - Eulerian test & construction: Polynomial O(V + E)!
   - Hamiltonian Path / TSP: NP-Complete (requires O(2^V * V^2) Bitmask DP or Backtracking)!`,
    questions: [
      { id: 1, level: "basic", question: "In one sentence, contrast Eulerian Path vs Hamiltonian Path.", shortAnswer: "Eulerian visits EVERY EDGE once; Hamiltonian visits EVERY VERTEX once!", explanation: "E -> Edges (Euler); V/Nodes -> Hamiltonian visits every vertex once.", hint: "E for Edge = Euler." },
      { id: 2, level: "basic", question: "Look at the classic Bridges of Konigsberg (4 landmasses with odd degrees 3, 3, 3, 5). Does an Eulerian walk exist?", shortAnswer: "NO! There are 4 vertices with odd degree — an undirected graph has an Eulerian Path/Circuit ONLY with 0 or 2 odd-degree vertices!", explanation: "Euler proved this in 1736, founding Graph Theory.", hint: "Count odd-degree nodes." },
      { id: 3, level: "moderate", question: "Why can an undirected graph NEVER have exactly 1 or 3 odd-degree vertices?", shortAnswer: "By the Handshaking Lemma, sum of all degrees is 2|E| (always EVEN), so odd-degree vertices ALWAYS come in even counts (0, 2, 4, ...)!", explanation: "Odd numbers must sum to an even total, requiring an even count of odd vertices.", hint: "Handshaking Lemma." },
      { id: 4, level: "moderate", question: "What are the exact degree conditions for a DIRECTED Eulerian Path (non-circuit)?", shortAnswer: "All non-zero-edge vertices are connected, one start has `out - in = 1`, one end has `in - out = 1`, and ALL others have `in == out`.", explanation: "Every intermediate stop must enter once for every time it exits.", hint: "Start exits +1; End enters +1." },
      { id: 5, level: "moderate", question: "How does Hierholzer's Algorithm avoid getting trapped by sub-cycles before covering all edges?", shortAnswer: "Whenever DFS hits a dead-end, it records the vertex on the circuit stack, unwinds back to an earlier node that STILL has unused edges, explores the missing sub-cycle, and splices cleanly in O(V + E)!", explanation: "Printing the recorded stack in reverse merges sub-loops automatically.", hint: "Post-order stack splicing." },
      { id: 6, level: "basic", question: "Compare the time complexity of finding an Eulerian Cycle vs a Hamiltonian Cycle.", shortAnswer: "Eulerian Cycle: O(V + E) polynomial; Hamiltonian Cycle: NP-Complete (exponential worst-case).", explanation: "Even though both sound similar, parity makes Euler easy while Hamiltonian lacks local degree shortcuts.", hint: "O(V + E) vs NP-Complete." },
      { id: 7, level: "basic", question: "Does a vertex with degree 0 disqualify a graph from having an Eulerian Circuit?", shortAnswer: "NO — isolated vertices with zero edges do not need to be visited because Eulerian paths only require visiting every EDGE!", explanation: "Only non-zero-degree vertices must form a single connected component.", hint: "Check edges, not empty islands." },
      { id: 8, level: "moderate", question: "Name a real bioinformatics application of Directed Eulerian Paths.", shortAnswer: "De Bruijn Graph DNA Genome Assembly (reconstructing long DNA strands from overlapping k-mer reads in O(E) time!).", explanation: "Using Eulerian paths made whole-genome sequencing computationally fast.", hint: "DNA De Bruijn Assembly." }
    ]
  },

  15: {
    codeTitle: "edmonds_karp_max_flow.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#include <string.h>
#define V 6
#define INF 1000000000
#define MIN(a,b) ((a)<(b)?(a):(b))

int bfsAugment(int rGraph[V][V], int s, int t, int parent[V]) {
    bool visited[V] = {false};
    int q[V], f = 0, r = 0;
    q[r++] = s; visited[s] = true; parent[s] = -1;

    while (f < r) {
        int u = q[f++];
        for (int v = 0; v < V; v++) {
            if (!visited[v] && rGraph[u][v] > 0) {
                parent[v] = u;
                visited[v] = true;
                if (v == t) return 1;
                q[r++] = v;
            }
        }
    }
    return 0;
}

int edmondsKarpMaxFlow(int cap[V][V], int s, int t) {
    int rGraph[V][V], parent[V], maxFlow = 0;
    memcpy(rGraph, cap, sizeof(rGraph));

    while (bfsAugment(rGraph, s, t, parent)) {
        int bottleneck = INF;
        for (int v = t; v != s; v = parent[v]) {
            int u = parent[v];
            bottleneck = MIN(bottleneck, rGraph[u][v]);
        }
        // Update residual capacities: subtract forward, ADD backward cancellation!
        for (int v = t; v != s; v = parent[v]) {
            int u = parent[v];
            rGraph[u][v] -= bottleneck;
            rGraph[v][u] += bottleneck;
        }
        printf("Augmented path bottleneck = +%d\\n", bottleneck);
        maxFlow += bottleneck;
    }
    return maxFlow;
}

int main(void) {
    int cap[V][V] = {
        {0, 16, 13, 0, 0, 0},
        {0,  0, 10, 12, 0, 0},
        {0,  4,  0, 0, 14, 0},
        {0,  0,  9, 0,  0, 20},
        {0,  0,  0, 7,  0,  4},
        {0,  0,  0, 0,  0,  0}
    };
    printf("Maximum S -> T Flow = %d\\n", edmondsKarpMaxFlow(cap, 0, 5));
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 15: Network Max-Flow & Max-Flow Min-Cut Theorem",
    noteText: `TOPIC 15: NETWORK MAX-FLOW (EDMONDS-KARP) & MAX-FLOW MIN-CUT THEOREM
1. Two Strict Network Flow Rules:
   - Capacity Constraint: 0 <= flow(u, v) <= capacity(u, v) on every pipe.
   - Flow Conservation: Total flow INTO every intermediate node == Total flow OUT (except Source S & Sink T).
2. Why Backward Residual Edges (rGraph[v][u] += bottleneck) Are MANDATORY:
   - A greedy early augmenting path might pick a "trap" bridge blocking better simultaneous routes!
   - Adding reverse residual capacity lets a later augmenting path CANCEL/REROUTE mistaken flow without starting over!
3. Ford-Fulkerson vs Edmonds-Karp:
   - Ford-Fulkerson (any DFS path): O(E * maxFlow) — can be slow or loop on irrational weights!
   - Edmonds-Karp (uses BFS for FEWEST-HOP augmenting path): guaranteed O(V * E^2) regardless of capacity size!
4. Max-Flow Min-Cut Theorem:
   - When BFS stops reaching Sink T, reachable nodes form set S and unreachable nodes form set T.
   - Maximum Flow from S to T EQUALS Minimum Cut Capacity of edges crossing S -> T (every S->T pipe is 100% saturated)!`,
    questions: [
      { id: 1, level: "moderate", question: "Why MUST residual graphs add backward capacity `rGraph[v][u] += bottleneck` on every flow push?", shortAnswer: "So future augmenting paths can 'undo' / redirect suboptimal greedy flow decisions along alternative routes!", explanation: "Without reverse edges, greedy blocking traps give strictly less than true Max-Flow.", hint: "Allows canceling/rerouting flow." },
      { id: 2, level: "basic", question: "How does Edmonds-Karp strictly improve over basic Ford-Fulkerson?", shortAnswer: "Edmonds-Karp forces BFS to choose the FEWEST-HOP augmenting path, guaranteeing O(V * E^2) polynomial time independent of edge capacity integers!", explanation: "DFS Ford-Fulkerson can bounce back and forth 1 unit at a time taking O(E * MaxFlow).", hint: "BFS shortest hops vs MaxFlow-dependent." },
      { id: 3, level: "basic", question: "State the Max-Flow Min-Cut Theorem cleanly.", shortAnswer: "In any S-T flow network, the maximum possible S->T flow equals the minimum total capacity of an edge cut separating S from T.", explanation: "Once zero residual S->T path exists, the reachable vs unreachable boundary is an exact saturated min-cut.", hint: "Reachable S vs Unreachable V\\S." },
      { id: 4, level: "moderate", question: "Once Edmonds-Karp finishes, how do you print the EXACT edges of the Minimum Cut?", shortAnswer: "Run one BFS/DFS from Source S over remaining `rGraph[u][v] > 0` edges; every original edge from a VISITED u to an UNVISITED v is a Min-Cut edge!", explanation: "Every such forward pipe has 0 residual capacity left (100% full).", hint: "Visited -> Unvisited boundary." },
      { id: 5, level: "basic", question: "What are the two fundamental physical laws every flow assignment must obey?", shortAnswer: "(1) Capacity constraint `0 <= f(e) <= cap(e)`, and (2) Flow conservation (`sum_in(u) == sum_out(u)` for all `u != S, T`).", explanation: "Pipes cannot burst and intermediate junctions cannot create/destroy fluid.", hint: "Pipe limit + Junction balance." },
      { id: 6, level: "moderate", question: "How do you solve Maximum Bipartite Matching using Max-Flow?", shortAnswer: "Connect Super-Source S to Left team (cap=1), Left to Right compatible edges (cap=1), Right team to Super-Sink T (cap=1), then run Max-Flow!", explanation: "Each unit of flow pairs one unique Left node with one unique Right node.", hint: "Super-Source & Super-Sink with capacity 1." },
      { id: 7, level: "basic", question: "How do you handle Multiple Sources (S1, S2) and Multiple Sinks (T1, T2) in a flow network?", shortAnswer: "Create ONE Super-Source S* -> S1, S2 (cap = INF) and T1, T2 -> ONE Super-Sink T* (cap = INF)!", explanation: "Reduces multi-source/multi-sink directly to standard single S*-T* Max-Flow.", hint: "INF capacity links to Super-Source/Sink." },
      { id: 8, level: "moderate", question: "What is the worst-case Time Complexity of Edmonds-Karp Algorithm?", shortAnswer: "O(V * E^2), because at most O(V * E) BFS augmentations can occur and each BFS scans O(E) edges.", explanation: "Dinic's Algorithm improves this further to O(V^2 * E) using level graphs.", hint: "V * E squared." }
    ]
  }
};
