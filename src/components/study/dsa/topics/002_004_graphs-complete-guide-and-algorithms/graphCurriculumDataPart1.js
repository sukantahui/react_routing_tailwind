// Verified C Implementations, FAQs (8 questions per chapter), and Printable Notes for Topics 0..4

export const TOPIC_DATA_PART1 = {
  0: {
    codeTitle: "graph_handshaking_degree_demo.c",
    cCode: `#include <stdio.h>
#define V 5

int main(void) {
    // Undirected graph degree calculation & Handshaking Lemma verification
    int adj[V][V] = {
        {0, 1, 1, 0, 0},
        {1, 0, 1, 1, 0},
        {1, 1, 0, 0, 1},
        {0, 1, 0, 0, 1},
        {0, 0, 1, 1, 0}
    };

    int sumDeg = 0;
    for (int i = 0; i < V; i++) {
        int deg = 0;
        for (int j = 0; j < V; j++) {
            deg += adj[i][j];
        }
        sumDeg += deg;
        printf("Vertex %c -> Degree = %d\\n", 'A' + i, deg);
    }

    printf("Sum of Degrees = %d, Edges = %d (Handshaking: 2*E = %d)\\n",
           sumDeg, sumDeg / 2, sumDeg);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 0: Foundations, Types & Handshaking Lemma",
    noteText: `TOPIC 0: GRAPH FOUNDATIONS & TAXONOMY
1. Formal Definition: G = (V, E), where V = finite non-empty vertex set and E = edge pairs (u, v).
2. Handshaking Lemma:
   - Undirected graph: Sum of all degrees deg(v) = 2 * |E| (always even!). Odd-degree vertices count is ALWAYS even.
   - Directed graph: Sum(in-degree) = Sum(out-degree) = |E|.
3. Complete Graph K_n: Max edges without self-loops = n*(n-1)/2 (undirected) or n*(n-1) (directed).
4. Tree vs Graph: Every connected acyclic undirected graph with |E| = |V| - 1 edges is a Tree!
5. Sparse vs Dense: Sparse -> |E| ~ O(V); Dense -> |E| ~ O(V^2).`,
    questions: [
      { id: 1, level: "basic", question: "How many edges does a complete undirected graph K_6 contain?", shortAnswer: "15 edges (formula: n*(n-1)/2 = 6*5/2 = 15).", explanation: "Each of the 6 vertices connects to the other 5 vertices, counted twice so divide by 2.", hint: "Use n*(n-1)/2." },
      { id: 2, level: "basic", question: "Can an undirected graph have an odd sum of vertex degrees (e.g., 1, 2, 2, 2)?", shortAnswer: "NO! By the Handshaking Lemma, sum(deg(v)) = 2 * |E| must always be even.", explanation: "Every edge contributes +1 to two endpoints, so the total degree sum is always an even integer.", hint: "Count endpoints of every edge." },
      { id: 3, level: "moderate", question: "What is the minimum number of edges required to keep an undirected graph of V vertices connected?", shortAnswer: "V - 1 edges (forming a Tree!).", explanation: "With fewer than V - 1 edges, at least two disconnected components exist.", hint: "Think of a spanning tree." },
      { id: 4, level: "basic", question: "In a directed graph, how do sum(in-degrees) and sum(out-degrees) compare?", shortAnswer: "Both equal |E| (the exact total number of directed edges).", explanation: "Every directed edge u -> v adds +1 to out(u) and +1 to in(v).", hint: "One tail + one head per directed arrow." },
      { id: 5, level: "moderate", question: "Is a Tree always a Graph? Is a Graph always a Tree?", shortAnswer: "Every Tree IS a connected acyclic undirected Graph; most Graphs are NOT trees because they contain cycles or are disconnected.", explanation: "A Tree is a restricted special case of a Graph without cycles and with exactly 1 path between any two vertices.", hint: "Subtypes vs supertypes." },
      { id: 6, level: "basic", question: "What defines a Weighted Graph with real-world examples?", shortAnswer: "Edges carry numerical weights (distance in km, network latency in ms, flight fare).", explanation: "Shortest path (Dijkstra/Bellman-Ford) and MST algorithms rely on edge weights.", hint: "Edge costs." },
      { id: 7, level: "moderate", question: "If a simple directed graph has 5 vertices, what is the maximum number of directed edges (no self-loops)?", shortAnswer: "20 directed edges (n*(n-1) = 5*4 = 20).", explanation: "Both u -> v and v -> u can exist independently.", hint: "Do not divide by 2 for directed edges." },
      { id: 8, level: "basic", question: "When is a graph called Sparse vs Dense?", shortAnswer: "Sparse when E ~ O(V); Dense when E is close to V^2.", explanation: "This single distinction decides between Adjacency List (Sparse) and Adjacency Matrix (Dense).", hint: "Compare E against V^2." }
    ]
  },

  1: {
    codeTitle: "graph_adj_list_in_c.c",
    cCode: `#include <stdio.h>
#include <stdlib.h>

typedef struct AdjNode {
    int dest;
    int weight;
    struct AdjNode *next;
} AdjNode;

typedef struct {
    int V;
    AdjNode **head;
} Graph;

Graph* createGraph(int V) {
    Graph *g = (Graph*)malloc(sizeof(Graph));
    g->V = V;
    g->head = (AdjNode**)calloc(V, sizeof(AdjNode*));
    return g;
}

void addEdge(Graph *g, int u, int v, int w, int isDirected) {
    AdjNode *node = (AdjNode*)malloc(sizeof(AdjNode));
    node->dest = v; node->weight = w;
    node->next = g->head[u];
    g->head[u] = node;

    if (!isDirected && u != v) {
        AdjNode *rev = (AdjNode*)malloc(sizeof(AdjNode));
        rev->dest = u; rev->weight = w;
        rev->next = g->head[v];
        g->head[v] = rev;
    }
}

void printGraph(Graph *g) {
    for (int i = 0; i < g->V; i++) {
        printf("[%c] -> ", 'A' + i);
        for (AdjNode *c = g->head[i]; c; c = c->next)
            printf("%c(w=%d) -> ", 'A' + c->dest, c->weight);
        printf("NULL\\n");
    }
}

int main(void) {
    Graph *g = createGraph(4);
    addEdge(g, 0, 1, 5, 0);
    addEdge(g, 0, 2, 3, 0);
    addEdge(g, 1, 3, 2, 0);
    printGraph(g);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 1: Adjacency Matrix, Adjacency List & Edge List",
    noteText: `TOPIC 1: GRAPH MEMORY REPRESENTATIONS
1. Adjacency Matrix (int mat[V][V]):
   - Space: O(V^2) regardless of edge count!
   - Edge lookup mat[u][v]: O(1) instant!
   - Iterating neighbors of u: O(V). Bad for sparse graphs (100,000 nodes -> 10^10 cells!).
2. Adjacency List (AdjNode* head[V]):
   - Space: O(V + E) (undirected stores 2E pointers). Optimal for real-world sparse networks!
   - Iterating neighbors of u: O(deg(u)).
   - Checking edge (u, v): O(deg(u)).
3. Edge List (struct Edge edges[E]):
   - Space: O(E). Ideal for Kruskal MST (sort E edges) and Bellman-Ford (loop over E edges).`,
    questions: [
      { id: 1, level: "basic", question: "How much memory does an Adjacency Matrix require for V = 10,000 vertices and only E = 20,000 edges?", shortAnswer: "O(V^2) = 100,000,000 cells (~400 MB with 4-byte ints), nearly all zeros!", explanation: "Adjacency Matrix wastes massive memory on sparse graphs; an Adjacency List uses under 1 MB.", hint: "10^4 squared." },
      { id: 2, level: "basic", question: "Which operation is O(1) in an Adjacency Matrix vs O(deg(u)) in an Adjacency List?", shortAnswer: "Checking whether an edge directly connects u and v (mat[u][v] != 0).", explanation: "Matrix indexes directly in memory; a linked adjacency list must scan u's chain.", hint: "O(1) array indexing." },
      { id: 3, level: "moderate", question: "In an undirected Adjacency List, why are 2*E list nodes allocated?", shortAnswer: "Every edge {u, v} must appear both in u's linked list (pointing to v) AND in v's linked list (pointing to u).", explanation: "Otherwise traversing from v would miss the edge back to u.", hint: "Symmetric storage." },
      { id: 4, level: "basic", question: "What is true about the Adjacency Matrix of every simple undirected graph?", shortAnswer: "It is symmetric across the main diagonal (mat[u][v] == mat[v][u]) with zeros on the diagonal.", explanation: "Undirected edges connect equally in both directions.", hint: "Transpose equals itself." },
      { id: 5, level: "moderate", question: "Which two famous algorithms directly prefer an Edge List representation over Matrix or Adj List?", shortAnswer: "Kruskal's MST (sorts all edges globally) and Bellman-Ford (relaxes every edge V - 1 times).", explanation: "Both algorithms scan edges directly rather than exploring vertex-by-vertex adjacency.", hint: "Edge-centric loops." },
      { id: 6, level: "basic", question: "What value is stored for missing edges in a WEIGHTED Adjacency Matrix when weight 0 is allowed?", shortAnswer: "INF (e.g., INT_MAX / sentinel value), NOT 0!", explanation: "Using 0 for missing edges makes 0-weight edges indistinguishable from non-existent edges.", hint: "Never confuse weight 0 with no edge." },
      { id: 7, level: "basic", question: "What is the time complexity to traverse ALL neighbors of ALL vertices in an Adjacency List?", shortAnswer: "O(V + E) (vs O(V^2) in an Adjacency Matrix).", explanation: "Sum of deg(u) across all V nodes equals E (directed) or 2E (undirected).", hint: "Handshaking Lemma." },
      { id: 8, level: "moderate", question: "Why must `freeGraph(g)` walk every linked list `head[i]` before calling `free(g->head)`?", shortAnswer: "To prevent memory leaks of all dynamically malloc'd AdjNode pointers.", explanation: "Freeing only the head array orphans every edge node in heap memory.", hint: "Free inner chains first." }
    ]
  },

  2: {
    codeTitle: "bfs_shortest_hop_path.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define V 6

void bfs(int adj[V][V], int start, int target) {
    bool visited[V] = { false };
    int dist[V], parent[V], queue[V];
    int front = 0, rear = 0;

    for (int i = 0; i < V; i++) { dist[i] = -1; parent[i] = -1; }

    visited[start] = true; // CRITICAL: Mark visited AT ENQUEUE TIME!
    dist[start] = 0;
    queue[rear++] = start;

    while (front < rear) {
        int u = queue[front++];
        printf("Dequeued %c (Level %d)\\n", 'A' + u, dist[u]);
        for (int v = 0; v < V; v++) {
            if (adj[u][v] && !visited[v]) {
                visited[v] = true;
                dist[v] = dist[u] + 1;
                parent[v] = u;
                queue[rear++] = v;
            }
        }
    }
    printf("Shortest hop distance %c -> %c = %d\\n", 'A' + start, 'A' + target, dist[target]);
}

int main(void) {
    int adj[V][V] = {
        {0,1,1,0,0,0}, {1,0,0,1,0,0}, {1,0,0,0,1,0},
        {0,1,0,0,0,1}, {0,0,1,0,0,1}, {0,0,0,1,1,0}
    };
    bfs(adj, 0, 5);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 2: Breadth-First Search (BFS)",
    noteText: `TOPIC 2: BREADTH-FIRST SEARCH (BFS)
1. Core Data Structure: FIFO Queue + visited[] array + parent[] array.
2. GOLDEN RULE: Always set visited[v] = true WHEN PUSHING INTO QUEUE (on enqueue), NEVER wait until dequeue! Waiting until dequeue lets multiple parents enqueue duplicate copies of v.
3. Shortest Path Rule: On unweighted graphs, first time BFS touches v gives the exact minimum number of hops dist[v].
4. Complexity: Time = O(V + E) (Adj List) / O(V^2) (Matrix); Space = O(V).
5. Note on Disconnected Graphs: Wrap BFS inside a loop over all vertices 0..V-1 to discover isolated components.`,
    questions: [
      { id: 1, level: "basic", question: "Which data structure drives Breadth-First Search (BFS)?", shortAnswer: "FIFO Queue (First-In, First-Out).", explanation: "FIFO guarantees vertices at hop distance k finish before distance k + 1.", hint: "First discovered = first expanded." },
      { id: 2, level: "hard", question: "What bug occurs if you set `visited[u] = true` on DEQUEUE instead of ON ENQUEUE?", shortAnswer: "Multiple neighbors can enqueue the SAME unvisited vertex before it pops, causing duplicate queue growth and wasted O(E) memory.", explanation: "Marking visited immediately on enqueue ensures every vertex enters the Queue at most ONCE.", hint: "Think of diamond shape A->B, A->C, B->D, C->D." },
      { id: 3, level: "basic", question: "Does BFS always find the shortest path in a WEIGHTED graph?", shortAnswer: "NO! BFS only minimizes the NUMBER OF EDGES (unweighted hops), not total edge weights.", explanation: "A 2-hop path of weight 2+2=4 loses to a 1-hop edge of weight 100 under raw BFS. Use Dijkstra instead!", hint: "BFS ignores edge weights." },
      { id: 4, level: "moderate", question: "How do you reconstruct the actual shortest path from start to target after BFS?", shortAnswer: "Store `parent[v] = u` whenever v is discovered from u, then walk backward from target via parent[] and reverse.", explanation: "Each vertex has a single parent in the BFS Shortest-Path Tree.", hint: "Follow parent pointers backward." },
      { id: 5, level: "basic", question: "What is the time complexity of BFS using an Adjacency List?", shortAnswer: "O(V + E).", explanation: "Each vertex is enqueued once O(V) and each edge is scanned at most once or twice O(E).", hint: "Sum of all adjacency chains = 2E." },
      { id: 6, level: "moderate", question: "What happens if BFS is started from node A when node Z is in a disconnected island?", shortAnswer: "Single BFS(A) leaves dist[Z] = -1. You must iterate `for i = 0..V-1: if(!visited[i]) bfs(i)` to traverse the full graph.", explanation: "Checking disconnected components is crucial for component counting.", hint: "Outer loop over all vertices." },
      { id: 7, level: "basic", question: "In BFS on an unweighted graph, what values can distances of adjacent neighbors (u, v) differ by?", shortAnswer: "At most 1 (|dist[u] - dist[v]| <= 1).", explanation: "Every edge crosses at most one BFS level boundary.", hint: "Concentric rings." },
      { id: 8, level: "basic", question: "Name two classic problems solved naturally with Multi-Source BFS.", shortAnswer: "Rotting Oranges / Nearest 0 in a binary matrix, and Fire spread simulation.", explanation: "Enqueue ALL starting sources at Level 0 simultaneously before running the standard BFS loop.", hint: "Start queue with multiple Level-0 seeds." }
    ]
  },

  3: {
    codeTitle: "dfs_timestamps_edges.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define V 5

int timer = 0, disc[V], fin[V], color[V]; // 0=White, 1=Gray, 2=Black

void dfs(int adj[V][V], int u) {
    color[u] = 1;
    disc[u] = ++timer;
    printf("Enter %c (d=%d)\\n", 'A' + u, disc[u]);

    for (int v = 0; v < V; v++) {
        if (!adj[u][v]) continue;
        if (color[v] == 0) {
            printf("  Tree Edge: %c -> %c\\n", 'A' + u, 'A' + v);
            dfs(adj, v);
        } else if (color[v] == 1) {
            printf("  Back Edge (CYCLE!): %c -> %c\\n", 'A' + u, 'A' + v);
        } else {
            printf("  %s Edge: %c -> %c\\n",
                   disc[u] < disc[v] ? "Forward" : "Cross", 'A' + u, 'A' + v);
        }
    }

    color[u] = 2;
    fin[u] = ++timer;
    printf("Exit  %c (f=%d)\\n", 'A' + u, fin[u]);
}

int main(void) {
    int adj[V][V] = {
        {0,1,1,0,0}, {0,0,0,1,0}, {0,0,0,1,1},
        {0,1,0,0,0}, {0,0,0,0,0}
    };
    for (int i = 0; i < V; i++) if (color[i] == 0) dfs(adj, i);
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 3: Depth-First Search (DFS) & Edge Classification",
    noteText: `TOPIC 3: DEPTH-FIRST SEARCH (DFS) & EDGE CLASSIFICATION
1. Mechanism: Recursively (System Call Stack) or explicitly (LIFO Stack) explores one branch completely before backtracking.
2. Discovery & Finish Timestamps (d[u], f[u]): Form nested parentheses intervals!
3. Directed DFS 4 Edge Types:
   - Tree Edge (to White): discovers new node.
   - Back Edge (to Gray active ancestor): PROVES A CYCLE EXISTS!
   - Forward Edge (to Black descendant, d[u] < d[v]).
   - Cross Edge (to Black in another finished branch, d[u] > d[v]).
4. Complexity: O(V + E) time, O(V) worst-case recursion depth.`,
    questions: [
      { id: 1, level: "basic", question: "Which data structure underlies Depth-First Search (DFS)?", shortAnswer: "LIFO Stack (either the system recursion Call Stack or an explicit array/stack).", explanation: "Last node pushed is explored immediately next.", hint: "Last-In, First-Out." },
      { id: 2, level: "moderate", question: "During Directed DFS, encountering an edge (u -> v) where `v` is currently GRAY means what?", shortAnswer: "v is an active ancestor on the call stack — a BACK EDGE exists, proving the graph has a CYCLE!", explanation: "Parenthesis property guarantees all Gray nodes hold open intervals containing u.", hint: "Back-Edge -> Cycle." },
      { id: 3, level: "basic", question: "In an undirected graph, why are there NO Forward or Cross edges during DFS?", shortAnswer: "Every undirected edge is either a Tree Edge or a Back Edge to an already-seen ancestor.", explanation: "Symmetry forces any non-tree encounter to connect back to an active ancestor.", hint: "Only Tree and Back edges." },
      { id: 4, level: "moderate", question: "What is the Parenthesis Theorem in DFS timestamps (disc[u], fin[u])?", shortAnswer: "For any two vertices u and v, intervals [d[u], f[u]] and [d[v], f[v]] are either completely disjoint OR one is strictly nested inside the other.", explanation: "Nested interval implies one vertex is a DFS descendant of the other.", hint: "LIFO call-return nesting." },
      { id: 5, level: "basic", question: "Does DFS find shortest weighted or unweighted paths?", shortAnswer: "NEITHER! DFS only guarantees reachability along the first branch discovered.", explanation: "A deep detour branch can hit the target long before a shorter 1-edge path.", hint: "Use BFS/Dijkstra for shortest paths." },
      { id: 6, level: "moderate", question: "In an iterative Stack-based DFS, why must you check `if (!visited[u])` AFTER popping u?", shortAnswer: "Because the same unvisited node may be pushed onto the stack multiple times by different neighbors before getting popped.", explanation: "Checking upon pop guarantees each node is processed exactly once.", hint: "Compare with BFS enqueue rule!" },
      { id: 7, level: "basic", question: "What is the worst-case auxiliary stack space of recursive DFS on V vertices?", shortAnswer: "O(V) (when the graph is a single path chain of V vertices).", explanation: "Every recursive frame remains active simultaneously until hitting the dead end.", hint: "Linear chain depth = V." },
      { id: 8, level: "moderate", question: "What distinguishes a Forward Edge from a Cross Edge when `v` is BLACK?", shortAnswer: "If `disc[u] < disc[v]`, v is u's finished descendant (Forward Edge); if `disc[u] > disc[v]`, v lies in a separate finished branch (Cross Edge).", explanation: "Discovery order uniquely tells whether v opened inside u's interval.", hint: "Compare disc[u] vs disc[v]." }
    ]
  },

  4: {
    codeTitle: "cycle_and_bipartite_check.c",
    cCode: `#include <stdio.h>
#include <stdbool.h>
#define V 5

// 1. Undirected Cycle Check (MUST pass parent!)
bool hasUndirCycle(int adj[V][V], int u, int par, bool vis[]) {
    vis[u] = true;
    for (int v = 0; v < V; v++) {
        if (!adj[u][v]) continue;
        if (!vis[v]) {
            if (hasUndirCycle(adj, v, u, vis)) return true;
        } else if (v != par) {
            return true; // Visited neighbor is NOT parent -> Cycle!
        }
    }
    return false;
}

// 2. Bipartite Check (2-Coloring BFS across all components)
bool isBipartite(int adj[V][V]) {
    int color[V], q[V];
    for (int i = 0; i < V; i++) color[i] = -1;

    for (int s = 0; s < V; s++) {
        if (color[s] != -1) continue;
        int f = 0, r = 0;
        color[s] = 0; q[r++] = s;
        while (f < r) {
            int u = q[f++];
            for (int v = 0; v < V; v++) {
                if (!adj[u][v]) continue;
                if (color[v] == -1) { color[v] = 1 - color[u]; q[r++] = v; }
                else if (color[v] == color[u]) return false; // Odd cycle!
            }
        }
    }
    return true;
}

int main(void) {
    int c5[V][V] = {
        {0,1,0,0,1}, {1,0,1,0,0}, {0,1,0,1,0}, {0,0,1,0,1}, {1,0,0,1,0}
    };
    bool vis[V] = {false};
    printf("Has Cycle: %s | Is Bipartite: %s\\n",
           hasUndirCycle(c5, 0, -1, vis) ? "YES" : "NO",
           isBipartite(c5) ? "YES" : "NO");
    return 0;
}`,
    noteTitle: "Graph Mastery Topic 4: Cycle Detection & Bipartite 2-Coloring",
    noteText: `TOPIC 4: CYCLE DETECTION RULES & BIPARTITE GRAPHS
1. Undirected Cycle Rule: Pass (u, parent). Encountering visited neighbor v is ONLY a cycle if v != parent!
2. Directed Cycle Rule: Needs 3 colors (White=0, Gray=1 in stack, Black=2 finished). Re-seeing a BLACK node in another branch is NOT a cycle (diamond DAG)! Only seeing a GRAY node proves a cycle.
3. Bipartite Rule: Graph can be 2-colored (Team 0 / Team 1) IF AND ONLY IF it contains NO ODD-LENGTH CYCLE!
4. Every Tree is Bipartite (has 0 cycles). Every Even Cycle (C4, C6) IS Bipartite; every Triangle/Pentagon (C3, C5) is NOT Bipartite.`,
    questions: [
      { id: 1, level: "moderate", question: "Why does `visited[v]` alone fail to detect cycles accurately in DIRECTED graphs?", shortAnswer: "In a DAG diamond (A->B, A->C, B->D, C->D), visiting D from C sees D is already visited, even though there is NO cycle!", explanation: "D is BLACK (finished), not GRAY (currently active ancestor). Thus 3 colors are mandatory for directed cycle detection.", hint: "Diamond DAG is acyclic." },
      { id: 2, level: "basic", question: "Why must Undirected Cycle DFS check `if (v != parent)` when `visited[v]` is true?", shortAnswer: "Because every undirected edge u-v appears symmetrically; bouncing immediately back from child v to parent u is NOT a cycle.", explanation: "Skipping only the immediate parent edge separates trivial backtracking from true loop back-edges.", hint: "Undirected edges go both ways." },
      { id: 3, level: "moderate", question: "What is the exact structural theorem characterizing Bipartite Graphs?", shortAnswer: "A graph is Bipartite IF AND ONLY IF it contains NO odd-length cycles.", explanation: "Even cycles alternate A-B-A-B cleanly; an odd cycle forces two adjacent nodes to share the same color.", hint: "Odd vs Even cycle length." },
      { id: 4, level: "basic", question: "Is every Tree a Bipartite graph?", shortAnswer: "YES! Because Trees contain zero cycles (and therefore zero odd cycles), alternating BFS levels gives a valid 2-coloring.", explanation: "Even-depth nodes = Color 0; Odd-depth nodes = Color 1.", hint: "BFS levels alternate!" },
      { id: 5, level: "basic", question: "How can Union-Find (DSU) also detect cycles in an Undirected graph?", shortAnswer: "Process each edge (u, v): if find(u) == find(v), both nodes are already connected -> adding (u, v) closes a cycle!", explanation: "This exact rule powers Kruskal's MST cycle guard.", hint: "Same Disjoint-Set root = Cycle." },
      { id: 6, level: "moderate", question: "Can Kahn's Topological Sort also detect Directed Cycles?", shortAnswer: "YES! If final ordered vertex count < V, at least one directed cycle blocked remaining nodes from reaching in-degree 0.", explanation: "Nodes inside a cycle permanently maintain in-degree >= 1.", hint: "Output count < V." },
      { id: 7, level: "basic", question: "Is a graph with a self-loop (u -> u) ever Bipartite?", shortAnswer: "NO! A self-loop is a cycle of length 1 (odd!), so u cannot have a different color from itself.", explanation: "A length-1 cycle breaks 2-coloring immediately.", hint: "Length = 1 is odd." },
      { id: 8, level: "moderate", question: "What is the time complexity of Bipartite 2-Coloring across a disconnected graph?", shortAnswer: "O(V + E) when looping BFS over all uncolored seed nodes.", explanation: "Each vertex and edge is inspected a constant number of times across components.", hint: "Standard BFS cost." }
    ]
  }
};
