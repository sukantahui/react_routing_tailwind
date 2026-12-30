import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART3 } from "./graphCurriculumDataPart3";
import { Compass, SkipBack, SkipForward, RotateCcw } from "lucide-react";

const DAG_NODES = [
  { id: "A", label: "A", x: 90, y: 155 },
  { id: "B", label: "B", x: 200, y: 75 },
  { id: "C", label: "C", x: 230, y: 235 },
  { id: "D", label: "D", x: 370, y: 75 },
  { id: "E", label: "E", x: 400, y: 235 },
  { id: "F", label: "F", x: 545, y: 155 },
];

const DAG_EDGES = [
  { id: "A-B", from: "A", to: "B", weight: 5 },
  { id: "A-C", from: "A", to: "C", weight: 3 },
  { id: "B-C", from: "B", to: "C", weight: 2 },
  { id: "B-D", from: "B", to: "D", weight: 6 },
  { id: "C-D", from: "C", to: "D", weight: 7 },
  { id: "C-E", from: "C", to: "E", weight: 4 },
  { id: "C-F", from: "C", to: "F", weight: 2 },
  { id: "D-E", from: "D", to: "E", weight: -1 },
  { id: "D-F", from: "D", to: "F", weight: 1 },
  { id: "E-F", from: "E", to: "F", weight: -2 },
];

const TOPO_ORDER = ["A", "B", "C", "D", "E", "F"];
const INF = 999999;

export default function Topic11() {
  const [mode, setMode] = useState("shortest"); // "shortest" | "longest"
  const [stepIdx, setStepIdx] = useState(0);
  const data = TOPIC_DATA_PART3[11];

  const steps = useMemo(() => {
    const isShort = mode === "shortest";
    const dist = Object.fromEntries(DAG_NODES.map((n) => [n.id, n.id === "B" ? 0 : isShort ? INF : -INF]));
    const frames = [
      {
        title: "Step 0: Initialize Source = B (Topological Order: A -> B -> C -> D -> E -> F)",
        explanation: "Set dist[B] = 0. Notice node A sits BEFORE B in topological order and stays unreachable; negative weights (-1, -2) cause ZERO harm because DAGs have no cycles.",
        active: "B",
        done: [],
        relaxedEdges: [],
        dist: { ...dist },
      },
    ];

    const doneList = [];
    for (const u of TOPO_ORDER) {
      const relaxed = [];
      for (const e of DAG_EDGES) {
        if (e.from !== u) continue;
        if (isShort) {
          if (dist[u] !== INF && dist[u] + e.weight < dist[e.to]) {
            dist[e.to] = dist[u] + e.weight;
            relaxed.push(e.id);
          }
        } else {
          if (dist[u] !== -INF && dist[u] + e.weight > dist[e.to]) {
            dist[e.to] = dist[u] + e.weight;
            relaxed.push(e.id);
          }
        }
      }
      doneList.push(u);
      frames.push({
        title: `Process u = ${u} in Topological Order (${isShort ? "Min" : "Max / Critical"})`,
        explanation:
          dist[u] === INF || dist[u] === -INF
            ? `Vertex ${u} is unreachable from source B -> skip outgoing relaxations.`
            : relaxed.length > 0
            ? `From ${u} (cost ${dist[u]}), relaxed ${relaxed.length} outgoing edge(s): ${relaxed.join(", ")}.`
            : `Inspected outgoing edges from ${u} (no better ${isShort ? "min" : "max"} distance found).`,
        active: u,
        done: [...doneList],
        relaxedEdges: relaxed,
        dist: { ...dist },
      });
    }
    return frames;
  }, [mode]);

  const st = steps[Math.min(stepIdx, steps.length - 1)];
  const nodeStates = {};
  st.done.forEach((id) => { nodeStates[id] = "done"; });
  if (st.active) nodeStates[st.active] = "active";

  const edgeStates = {};
  st.relaxedEdges.forEach((eid) => { edgeStates[eid] = "relaxed"; });

  const badges = Object.fromEntries(
    Object.entries(st.dist).map(([k, v]) => [k, v === INF ? "INF" : v === -INF ? "-INF" : `${v}`])
  );

  return (
    <GraphTopicLayout
      topicNumber={11}
      badgeText="DAG LINEAR PASS · O(V + E) · NEGATIVE WEIGHTS & CRITICAL PATH"
      title="Shortest & Longest Path in a"
      highlightWord="Directed Acyclic Graph (DAG)"
      subtitle="Beat Dijkstra and Bellman-Ford simultaneously in linear O(V + E) time via single-pass Topological Relaxation — solving both negative-edge shortest paths and PERT Critical Paths."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 11 Mastery Check (8 Questions)"
      faqSubtitle="Test why Topological Relaxation beats Bellman-Ford and computes Longest Paths without NP-Hardness"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic11_DAG_Shortest_Longest_Path.txt"
      teacherTopic="DAG Shortest & Longest Path"
      mentorAdvice="Notice on edges D->E (-1) and E->F (-2): Dijkstra fails with negative weights and Bellman-Ford pays O(VE), whereas our single O(V+E) topological sweep finishes in 1 pass!"
    >
      <RuleBanner
        rules={[
          { title: "Single Topological Sweep O(V+E)", detail: "Relaxing edges strictly in Topological Order handles BOTH positive and negative weights in 1 pass." },
          { title: "Zero-Cycle Safety", detail: "Negative weights never form negative cycles inside a DAG, so predecessors finalize before dependents." },
          { title: "Critical Path (PERT)", detail: "Longest path in general graphs is NP-Hard, yet linear O(V+E) on DAGs (negate weights or flip `>`)." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Compass className="w-6 h-6 text-cyan-400" /> Single-Pass DAG Relaxer (Source = B)
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => { setMode("shortest"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                mode === "shortest" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-slate-950 border-slate-800 text-slate-300"
              }`}
            >
              Shortest Path (Min)
            </button>
            <button
              type="button"
              onClick={() => { setMode("longest"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                mode === "longest" ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-slate-950 border-slate-800 text-slate-300"
              }`}
            >
              Longest / Critical Path (Max)
            </button>
            <button type="button" onClick={() => setStepIdx(0)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= steps.length - 1} onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">{stepIdx + 1}/{steps.length}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1">
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={DAG_NODES}
          edges={DAG_EDGES}
          isDirected={true}
          nodeStates={nodeStates}
          edgeStates={edgeStates}
          badges={badges}
        />
      </section>
    </GraphTopicLayout>
  );
}
