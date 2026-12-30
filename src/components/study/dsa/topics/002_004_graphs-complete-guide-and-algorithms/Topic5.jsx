import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART2 } from "./graphCurriculumDataPart2";
import { GRAPH_PRESETS } from "../../../../graph-algorithms/graphPresets";
import { generateAlgorithmSteps } from "../../../../graph-algorithms/graphStepGenerators";
import { ListOrdered, SkipBack, SkipForward, RotateCcw } from "lucide-react";

const CYCLIC_DEADLOCK = {
  nodes: [
    { id: "A", x: 115, y: 155 },
    { id: "B", x: 295, y: 80 },
    { id: "C", x: 495, y: 80 },
    { id: "D", x: 400, y: 235 },
    { id: "E", x: 195, y: 235 },
  ],
  edges: [
    { id: "e1", from: "A", to: "B" },
    { id: "e2", from: "B", to: "C" },
    { id: "e3", from: "C", to: "D" },
    { id: "e4", from: "D", to: "B" },
    { id: "e5", from: "A", to: "E" },
  ],
};

export default function Topic5() {
  const [mode, setMode] = useState("dag");
  const [stepIdx, setStepIdx] = useState(0);
  const preset = mode === "dag" ? GRAPH_PRESETS.course_dag : CYCLIC_DEADLOCK;
  const data = TOPIC_DATA_PART2[5];

  const steps = useMemo(
    () => generateAlgorithmSteps("topological_sort", preset.nodes, preset.edges, true, "A"),
    [preset]
  );
  const st = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <GraphTopicLayout
      topicNumber={5}
      badgeText="DAG ONLY · KAHN'S IN-DEGREE=0 RULE · DFS POST-ORDER"
      title="Directed Acyclic Graphs &"
      highlightWord="Topological Sort"
      subtitle="Schedule dependent build targets, courses, or formula cells so every prerequisite u -> v finishes before v begins in linear O(V + E) time."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 5 Mastery Check (8 Questions)"
      faqSubtitle="Test DAG preconditions, Kahn's in-degree logic, and DFS post-order stacks"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic5_TopologicalSort.txt"
      teacherTopic="Topological Sort & DAGs"
      mentorAdvice="Remember: ONLY Directed Acyclic Graphs (DAGs) have a topological sort! If Kahn's Queue empties before scheduling all V nodes, those unscheduled vertices contain a cycle."
    >
      <RuleBanner
        rules={[
          { title: "Strict DAG Precondition", detail: "Graph must be Directed AND Acyclic. Any cycle makes dependency scheduling impossible." },
          { title: "inDegree == 0 Trigger", detail: "Enqueue v ONLY when all incoming edges have resolved (`inDegree[v]` hits 0)." },
          { title: "Cycle Proof Rule", detail: "If scheduled count < V when the Queue empties, remaining nodes form a directed cycle." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <ListOrdered className="w-6 h-6 text-cyan-400" /> Interactive Kahn&apos;s In-Degree Scheduler
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button type="button" onClick={() => { setMode("dag"); setStepIdx(0); }} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === "dag" ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}>Valid Course DAG</button>
            <button type="button" onClick={() => { setMode("cyclic"); setStepIdx(0); }} className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === "cyclic" ? "bg-rose-500 text-white border-rose-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}>Cycle Deadlock Graph</button>
            <button type="button" onClick={() => setStepIdx(0)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= steps.length - 1} onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">{stepIdx + 1}/{steps.length}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-cyan-950/40 border border-cyan-500/30 p-4 space-y-1">
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={preset.nodes}
          edges={preset.edges}
          isDirected={true}
          showWeights={false}
          nodeStates={Object.fromEntries(Object.entries(st.nodeStates).map(([k, v]) => [k, v === "visited" ? "done" : v]))}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
            <span className="text-amber-300 font-bold">Ready Queue (in=0): </span>
            <span className="text-white">[{st.auxItems.join(", ")}]</span>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
            <span className="text-emerald-300 font-bold">Topo Order: </span>
            <span className="text-white">{st.resultOrder.join(" → ") || "(none yet)"}</span>
          </div>
        </div>
      </section>
    </GraphTopicLayout>
  );
}
