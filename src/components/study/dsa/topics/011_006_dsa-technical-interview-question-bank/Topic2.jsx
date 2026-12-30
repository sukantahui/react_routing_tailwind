import React from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC2_INTERVIEW_QS } from "./interviewBankPart1";
import { EXTRA_TOPIC2_QS } from "./interviewBankExtra";
import { Network } from "lucide-react";

const ALL_T2 = [...TOPIC2_INTERVIEW_QS, ...EXTRA_TOPIC2_QS];

const C_CODE = `// Directed Graph Cycle Detection: 3 Colors (0=Unvisited, 1=Active, 2=Finished)
int dfsHasCycle(int u, int **adj, int *deg, int state[]) {
    state[u] = 1; // Visiting (currently on Call Stack)
    for (int i = 0; i < deg[u]; i++) {
        int v = adj[u][i];
        if (state[v] == 1) return 1; // Back edge to active ancestor -> CYCLE!
        if (state[v] == 0 && dfsHasCycle(v, adj, deg, state)) return 1;
    }
    state[u] = 2; // Finished safely
    return 0;
}`;

const NOTE = `DSA INTERVIEW ROUND 2: HASHING, GRAPHS, MST & SHORTEST PATHS
- Linear Probing Delete: MUST place DELETED tombstones so lookup probe chains never snap early!
- BFS Duplicate Explosion: Always mark visited[v] = 1 BEFORE enqueue, never after dequeue!
- Cycle Detection: Undirected uses (v != parent); Directed uses 3-color states (0=Unvisited, 1=Active, 2=Done) or Kahn's BFS.
- Shortest Path Selector:
  * Unweighted (w=1) -> BFS O(V+E)
  * 0/1 Weights -> 0-1 BFS Deque O(V+E)
  * Non-negative Weights -> Dijkstra Min-Heap O(E log V)
  * Negative Edges -> Bellman-Ford O(V*E)`;

export default function Topic2() {
  return (
    <InterviewChapterLayout
      topicNumber={2}
      badgeText={`${ALL_T2.length} INTERVIEW Q&AS · HASHING · BFS/DFS · TOPO · DIJKSTRA · MST`}
      title="Hashing & Graph Interviews:"
      highlightWord="Tombstones, Cycles, Shortest Paths & MST"
      subtitle="Master hash collision design, directed 3-color cycle detection, Kahn's Topological Sort, 0-1 BFS, Dijkstra negative-weight failures, and MST vs Shortest-Path Tree."
      questions={ALL_T2}
      cCode={C_CODE}
      codeTitle="directed_3color_cycle_dfs.c"
      noteTitle="DSA Interview Sheet 2: Hashing & Graphs"
      noteText={NOTE}
      noteFileName="DSA_Interview_2_HashingGraphs.txt"
      teacherTopic="Hashing & Graph Theory Interviews"
      mentorAdvice="Memorize the Shortest-Path Selection Ladder (BFS -> 0-1 BFS -> Dijkstra -> Bellman-Ford -> Floyd-Warshall)—almost every graph round tests picking the exact right one!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-3 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Network className="w-5 h-5 text-amber-400" /> Whiteboard Selector: Directed Diamond DAG (<code className="font-mono text-emerald-300">state == 2</code>) vs Back Edge (<code className="font-mono text-rose-300">state == 1</code>)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs font-mono">
          {[
            { name: "Unweighted (w=1)", algo: "BFS Queue", speed: "O(V + E)" },
            { name: "Binary Weights {0,1}", algo: "0-1 BFS Deque", speed: "O(V + E)" },
            { name: "Weights >= 0", algo: "Dijkstra Min-Heap", speed: "O(E log V)" },
            { name: "Negative Edges", algo: "Bellman-Ford", speed: "O(V * E)" },
          ].map((b, i) => (
            <div key={i} className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
              <div className="text-slate-400">{b.name}</div>
              <div className="text-emerald-300 font-bold">{b.algo}</div>
              <div className="text-sky-300">{b.speed}</div>
            </div>
          ))}
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
