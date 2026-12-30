import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART2 } from "./graphCurriculumDataPart2";
import { Grid } from "lucide-react";

const INF = 999;
const FW_NODES = [
  { id: "0", label: "0", x: 160, y: 80 },
  { id: "1", label: "1", x: 480, y: 80 },
  { id: "2", label: "2", x: 480, y: 230 },
  { id: "3", label: "3", x: 160, y: 230 },
];
const FW_EDGES = [
  { id: "0-1", from: "0", to: "1", weight: 5 },
  { id: "0-3", from: "0", to: "3", weight: 10 },
  { id: "1-2", from: "1", to: "2", weight: 3 },
  { id: "2-3", from: "2", to: "3", weight: 1 },
  { id: "3-0", from: "3", to: "0", weight: 2 },
];
const INITIAL_MAT = [
  [0, 5, INF, 10],
  [INF, 0, 3, INF],
  [INF, INF, 0, 1],
  [2, INF, INF, 0],
];

export default function Topic7() {
  const [pivotK, setPivotK] = useState(-1); // -1 = initial, 0..3 = after pivot k
  const data = TOPIC_DATA_PART2[7];

  const { matrix, updatedCells } = useMemo(() => {
    const m = INITIAL_MAT.map((r) => [...r]);
    let changed = new Set();
    for (let k = 0; k <= pivotK; k++) {
      const stepChanged = new Set();
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          if (m[i][k] < INF && m[k][j] < INF && m[i][k] + m[k][j] < m[i][j]) {
            m[i][j] = m[i][k] + m[k][j];
            stepChanged.add(`${i}-${j}`);
          }
        }
      }
      if (k === pivotK) changed = stepChanged;
    }
    return { matrix: m, updatedCells: changed };
  }, [pivotK]);

  const nodeStates = pivotK >= 0 ? { [String(pivotK)]: "active" } : {};
  const edgeStates = {};
  if (pivotK >= 0) {
    FW_EDGES.forEach((e) => {
      if (e.from === String(pivotK) || e.to === String(pivotK)) {
        edgeStates[e.id] = "active";
      }
    });
  }
  const badges = Object.fromEntries(
    FW_NODES.map((n, idx) => [n.id, matrix[0][idx] >= INF ? "d0=∞" : `d0=${matrix[0][idx]}`])
  );

  return (
    <GraphTopicLayout
      topicNumber={7}
      badgeText="ALL-PAIRS SHORTEST PATH · O(V³) TIME · DP PIVOT MATRIX"
      title="Floyd-Warshall"
      highlightWord="All-Pairs Shortest Paths"
      subtitle="Compute minimum distance between EVERY pair (i, j) via progressive intermediate pivot vertices k = 0, 1, ..., V - 1 in clean O(V³) DP matrix form."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 7 Mastery Check (8 Questions)"
      faqSubtitle="Test why pivot loop k MUST be outermost and how diagonal negatives detect cycles"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic7_FloydWarshall.txt"
      teacherTopic="Floyd-Warshall All-Pairs Shortest Paths"
      mentorAdvice="The #1 interview & GATE question on Floyd-Warshall is loop order: k MUST stay the outermost loop! And dist[i][i] < 0 at the end immediately reveals a negative cycle."
    >
      <RuleBanner
        rules={[
          { title: "Outer Pivot Rule (k Outer)", detail: "Loop k = 0..V-1 MUST wrap i and j so {0..k-1} intermediate subpaths are finalized first." },
          { title: "Diagonal Cycle Rule", detail: "Diagonal starts at 0. After completion, any dist[i][i] < 0 proves a negative-weight cycle." },
          { title: "INF Overflow Guard", detail: "Always verify dist[i][k] < INF && dist[k][j] < INF before adding." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Grid className="w-6 h-6 text-cyan-400" /> Interactive Pivot k Matrix Evolution
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { k: -1, label: "Initial Matrix" },
              { k: 0, label: "Pivot k = 0" },
              { k: 1, label: "Pivot k = 1" },
              { k: 2, label: "Pivot k = 2" },
              { k: 3, label: "Pivot k = 3" },
            ].map((item) => (
              <button
                key={item.k}
                type="button"
                onClick={() => setPivotK(item.k)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  pivotK === item.k ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-slate-950 border-slate-800 text-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6">
            <StudyGraphSvg nodes={FW_NODES} edges={FW_EDGES} isDirected={true} nodeStates={nodeStates} edgeStates={edgeStates} badges={badges} />
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-3">
            <div className="text-xs font-mono text-amber-300 font-bold">
              {pivotK < 0
                ? "Direct Edge Matrix (No Intermediate Pivots)"
                : `Updated via Intermediate Vertex k = ${pivotK} (dist[i][${pivotK}] + dist[${pivotK}][j])`}
            </div>
            <table className="w-full text-center font-mono text-xs border-collapse">
              <thead>
                <tr>
                  <th className="p-2 border border-slate-800 text-slate-500">i \ j</th>
                  {FW_NODES.map((n) => <th key={n.id} className="p-2 border border-slate-800 text-cyan-300">{n.id}</th>)}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row, i) => (
                  <tr key={i}>
                    <th className="p-2 border border-slate-800 text-cyan-300">{i}</th>
                    {row.map((val, j) => {
                      const isUp = updatedCells.has(`${i}-${j}`);
                      return (
                        <td
                          key={j}
                          className={`p-2 border border-slate-800 font-bold ${
                            isUp ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400" : val >= INF ? "text-slate-600" : "text-slate-200"
                          }`}
                        >
                          {val >= INF ? "∞" : val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[11px] text-slate-400">
              Highlighted cells improved during Pivot k = {pivotK >= 0 ? pivotK : "—"}. Notice `0 → 3` shrinks from `10` down to `5 + 3 + 1 = 9` once pivots 1 and 2 unlock!
            </p>
          </div>
        </div>
      </section>
    </GraphTopicLayout>
  );
}
