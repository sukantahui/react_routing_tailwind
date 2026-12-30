import React from "react";
import { InterviewChapterLayout } from "./interviewShared";
import { TOPIC7_INTERVIEW_QS } from "./interviewBankPart3";
import { EXTRA_TOPIC7_QS } from "./interviewBankExtra";
import { Share2 } from "lucide-react";

const ALL_T7 = [...TOPIC7_INTERVIEW_QS, ...EXTRA_TOPIC7_QS];

const C_CODE = `// 1. Disjoint Set Union (Path Compression + Union by Size) -> O(alpha(N))
int findRoot(int parent[], int x) {
    return parent[x] == x ? x : (parent[x] = findRoot(parent, parent[x]));
}

void unite(int parent[], int sz[], int a, int b) {
    int ra = findRoot(parent, a), rb = findRoot(parent, b);
    if (ra == rb) return; // CRITICAL: avoid doubling size on same set!
    if (sz[ra] < sz[rb]) { int t = ra; ra = rb; rb = t; }
    parent[rb] = ra;
    sz[ra] += sz[rb];
}`;

const NOTE = `DSA INTERVIEW ROUND 7: DSU, SEGMENT TREES, FENWICK & B+ TREES
- DSU: Union by Rank/Size + Path Compression -> Amortized O(alpha(N)) <= 4 steps! Return early if rx == ry.
- Segment Tree Sizing: Allocate 4*N array so non-power-of-2 N leaves never overflow.
- Lazy Propagation: Park pending range delta on lazy[node] and pushDown() only when descending to children (O(log N)).
- Fenwick Tree (BIT): 1-indexed ONLY! Query: i -= i & -i; Update: i += i & -i.
- Tarjan Bridges: Edge (u, v) is a bridge iff low[v] > tin[u].
- Floyd-Warshall: Intermediate vertex k MUST sit as outermost loop; dist[i][i] < 0 detects negative cycle.`;

export default function Topic7() {
  return (
    <InterviewChapterLayout
      topicNumber={7}
      badgeText={`${ALL_T7.length} INTERVIEW Q&AS · DSU · SEGMENT TREE · FENWICK · B+ · TARJAN`}
      title="Advanced Tree & Graph Interviews:"
      highlightWord="DSU, Lazy Segment Trees, Fenwick & B+ Indexes"
      subtitle="Defend `4*N` Segment Tree sizing, choose between Fenwick vs Segment Tree, explain why databases use B+ Trees over AVL, find Bridges with Tarjan's `low[v]`, and prove Floyd-Warshall's outer `k` loop."
      questions={ALL_T7}
      cCode={C_CODE}
      codeTitle="dsu_path_compression_union_size.c"
      noteTitle="DSA Interview Sheet 7: Advanced Trees, DSU & Graph Flows"
      noteText={NOTE}
      noteFileName="DSA_Interview_7_AdvancedTreesDSU.txt"
      teacherTopic="Advanced Range Trees, DSU & Storage Engines"
      mentorAdvice="Always compare Fenwick Tree (simpler, 1N space, invertible prefix sums) vs Segment Tree (4N space, Range Min/Max + Lazy range updates)!"
    >
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 sm:p-6 space-y-3 shadow-xl">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Share2 className="w-5 h-5 text-emerald-400" /> Whiteboard Selector: Fenwick (<code className="font-mono text-sky-300">1N</code>) vs Segment Tree (<code className="font-mono text-amber-300">4N</code>) vs B+ Tree
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
            <div className="text-sky-300 font-bold">Fenwick Tree (BIT · 1N)</div>
            <div className="text-slate-300 font-sans">1-indexed <code className="font-mono">i &amp; -i</code>. Best for Prefix Sum / XOR point updates.</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
            <div className="text-amber-300 font-bold">Segment Tree (4N + Lazy)</div>
            <div className="text-slate-300 font-sans">Supports Range Min/Max/GCD and <code className="font-mono">O(log N)</code> range updates.</div>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
            <div className="text-emerald-300 font-bold">B+ Tree (4KB Disk Pages)</div>
            <div className="text-slate-300 font-sans">High fanout + linked leaf chain for fast SQL disk range queries.</div>
          </div>
        </div>
      </section>
    </InterviewChapterLayout>
  );
}
