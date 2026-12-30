import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART1 } from "./graphCurriculumDataPart1";
import { Table2, ArrowRight } from "lucide-react";

const NODES = [
  { id: "A", x: 140, y: 80 },
  { id: "B", x: 480, y: 80 },
  { id: "C", x: 480, y: 230 },
  { id: "D", x: 140, y: 230 },
];

export default function Topic1() {
  const [isDirected, setIsDirected] = useState(false);
  const [matrix, setMatrix] = useState([
    [0, 5, 0, 3],
    [5, 0, 2, 0],
    [0, 2, 0, 7],
    [3, 0, 7, 0],
  ]);
  const data = TOPIC_DATA_PART1[1];

  const toggleCell = (r, c) => {
    if (r === c) return;
    setMatrix((prev) => {
      const next = prev.map((row) => [...row]);
      const val = next[r][c] ? 0 : ((r + c) % 4) + 2;
      next[r][c] = val;
      if (!isDirected) next[c][r] = val;
      return next;
    });
  };

  const { edges, adjList } = useMemo(() => {
    const outEdges = [];
    const list = NODES.map((n) => ({ node: n.id, neighbors: [] }));
    for (let i = 0; i < NODES.length; i++) {
      for (let j = 0; j < NODES.length; j++) {
        if (matrix[i][j] > 0) {
          list[i].neighbors.push(`${NODES[j].id}(w=${matrix[i][j]})`);
          if (isDirected || i < j) {
            outEdges.push({
              id: `${i}-${j}`,
              from: NODES[i].id,
              to: NODES[j].id,
              weight: matrix[i][j],
            });
          }
        }
      }
    }
    return { edges: outEdges, adjList: list };
  }, [matrix, isDirected]);

  return (
    <GraphTopicLayout
      topicNumber={1}
      badgeText="ADJACENCY MATRIX · ADJACENCY LIST · EDGE LIST"
      title="Graph Representations"
      highlightWord="in C Memory"
      subtitle="Picking the wrong memory layout wastes gigabytes or destroys runtime. Compare O(V^2) Adjacency Matrix against O(V + E) Adjacency Lists and Edge Lists live."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 1 Mastery Check (8 Questions)"
      faqSubtitle="Test Space/Time trade-offs across Matrix, Adj List, and Edge List"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic1_Representations.txt"
      teacherTopic="Graph Representations in C"
      mentorAdvice="For 90% of real-world sparse graphs (road networks, web links, social graphs), always use Adjacency Lists O(V+E). Switch to Edge List for Kruskal/Bellman-Ford and Matrix for Floyd-Warshall."
    >
      <RuleBanner
        rules={[
          { title: "Adjacency Matrix -> O(1) Lookup", detail: "Requires O(V^2) RAM. Instant mat[u][v] check, but scanning neighbors takes O(V) even for sparse graphs." },
          { title: "Adjacency List -> O(V + E) RAM", detail: "Undirected graphs store 2*E linked nodes. Optimal for BFS, DFS, Dijkstra, Prim." },
          { title: "Edge List -> O(E) Flat Array", detail: "Pure struct Edge{u,v,w}[]. Directly feeds Kruskal sort and Bellman-Ford edge loops." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Table2 className="w-6 h-6 text-cyan-400" /> Synchronized Matrix ↔ Graph ↔ Adj List Studio
          </h2>
          <button
            type="button"
            onClick={() => setIsDirected((d) => !d)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/70 border border-purple-500 text-purple-200 text-xs font-bold cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            {isDirected ? "Mode: Directed (Asymmetric)" : "Mode: Undirected (Symmetric)"}
          </button>
        </div>

        <p className="text-xs text-slate-400">
          Click any non-diagonal cell in the <strong>Adjacency Matrix</strong> below to add/remove an edge and watch the SVG Graph, Adjacency List, and Edge List update together!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6">
            <StudyGraphSvg nodes={NODES} edges={edges} isDirected={isDirected} />
          </div>

          <div className="lg:col-span-6 space-y-4">
            {/* Clickable Matrix */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4">
              <div className="text-xs font-mono text-cyan-300 font-bold mb-2">
                Adjacency Matrix (Click cell to toggle edge):
              </div>
              <table className="w-full text-center font-mono text-xs border-collapse">
                <thead>
                  <tr>
                    <th className="p-1.5 border border-slate-800 text-slate-500">\</th>
                    {NODES.map((n) => (
                      <th key={n.id} className="p-1.5 border border-slate-800 text-cyan-300">{n.id}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {NODES.map((r, ri) => (
                    <tr key={r.id}>
                      <th className="p-1.5 border border-slate-800 text-cyan-300">{r.id}</th>
                      {NODES.map((c, ci) => (
                        <td key={c.id} className="border border-slate-800 p-0">
                          <button
                            type="button"
                            disabled={ri === ci}
                            onClick={() => toggleCell(ri, ci)}
                            className={`w-full py-2 font-bold transition ${
                              ri === ci
                                ? "text-slate-700 cursor-not-allowed"
                                : matrix[ri][ci] > 0
                                ? "bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/70 cursor-pointer"
                                : "text-slate-500 hover:bg-slate-900 cursor-pointer"
                            }`}
                          >
                            {matrix[ri][ci] || "0"}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Live Adjacency List */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1.5 font-mono text-xs">
              <div className="text-amber-300 font-bold mb-1">Resulting Adjacency List (O(V + E)):</div>
              {adjList.map((row) => (
                <div key={row.node} className="text-slate-300">
                  <span className="text-cyan-300 font-bold">[{row.node}]</span> →{" "}
                  {row.neighbors.length > 0 ? `${row.neighbors.join(" → ")} → NULL` : "NULL"}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sparse vs Dense Visual Representation Selector */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-bold text-emerald-300">Sparse Graph → Adjacency List O(V + E)</h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300">|E| = 4 ≈ |V|</span>
          </div>
          <StudyGraphSvg
            nodes={[
              { id: "A", x: 140, y: 155 },
              { id: "B", x: 280, y: 80 },
              { id: "C", x: 280, y: 230 },
              { id: "D", x: 430, y: 155 },
              { id: "E", x: 540, y: 155 },
            ]}
            edges={[
              { id: "s1", from: "A", to: "B" },
              { id: "s2", from: "A", to: "C" },
              { id: "s3", from: "B", to: "D" },
              { id: "s4", from: "D", to: "E" },
            ]}
            showWeights={false}
            height={190}
          />
          <p className="text-xs text-slate-300">Only 4 edges across 5 nodes: an Adjacency Matrix wastes 17 zero cells out of 25, while Adjacency Lists store strictly existing neighbors.</p>
        </div>

        <div className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm sm:text-base font-bold text-amber-300">Dense K4 Mesh → Matrix / Edge List</h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 border border-amber-700 text-amber-300">|E| = 6 (100% Full)</span>
          </div>
          <StudyGraphSvg
            nodes={NODES}
            edges={[
              { id: "d1", from: "A", to: "B", weight: 2 },
              { id: "d2", from: "B", to: "C", weight: 3 },
              { id: "d3", from: "C", to: "D", weight: 4 },
              { id: "d4", from: "D", to: "A", weight: 1 },
              { id: "d5", from: "A", to: "C", weight: 7 },
              { id: "d6", from: "B", to: "D", weight: 6 },
            ]}
            height={190}
          />
          <p className="text-xs text-slate-300">Every vertex connects to every other vertex (`adj[u][v]` filled): O(1) Matrix edge checks &amp; Floyd-Warshall thrive with minimal pointer overhead.</p>
        </div>
      </section>
    </GraphTopicLayout>
  );
}
