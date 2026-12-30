import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART1 } from "./graphCurriculumDataPart1";
import { GRAPH_PRESETS } from "../../../../graph-algorithms/graphPresets";
import { generateAlgorithmSteps } from "../../../../graph-algorithms/graphStepGenerators";
import { GitBranch, SkipBack, SkipForward, RotateCcw } from "lucide-react";

export default function Topic3() {
  const [stepIdx, setStepIdx] = useState(0);
  const preset = GRAPH_PRESETS.course_dag;
  const data = TOPIC_DATA_PART1[3];

  const steps = useMemo(
    () => generateAlgorithmSteps("dfs", preset.nodes, preset.edges, true, "A"),
    [preset]
  );
  const st = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <GraphTopicLayout
      topicNumber={3}
      badgeText="CALL STACK · DISCOVERY/FINISH TIMESTAMPS · EDGE TYPES"
      title="Depth-First Search (DFS)"
      highlightWord="& Edge Classification"
      subtitle="DFS plunges deep along one branch before backtracking via a LIFO Call Stack, revealing Tree, Back (Cycle!), Forward, and Cross edges."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 3 Mastery Check (8 Questions)"
      faqSubtitle="Master Stack DFS, Discovery/Finish intervals, and Directed Edge classification"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic3_DFS.txt"
      teacherTopic="Depth-First Search & Edge Classification"
      mentorAdvice="Remember the 4 directed edge types by target color: White = Tree Edge, Gray (on active stack) = Back Edge (CYCLE!), Black with disc[u]<disc[v] = Forward, Black with disc[u]>disc[v] = Cross."
    >
      <RuleBanner
        rules={[
          { title: "LIFO Stack Exploration", detail: "Always continues down the deepest unvisited neighbor before backtracking." },
          { title: "Not Shortest Path", detail: "DFS reaches targets via first valid branch, ignoring shorter paths on sibling branches." },
          { title: "Parenthesis Intervals", detail: "Discovery/Finish pairs [d[u], f[u]] form strictly nested or disjoint call-return intervals." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-cyan-400" /> Interactive DFS Stack &amp; Branch Tracer
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <button type="button" onClick={() => setStepIdx(0)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= steps.length - 1} onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">Step {stepIdx + 1}/{steps.length}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-indigo-950/40 border border-indigo-500/30 p-4 space-y-1">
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
            <span className="text-amber-300 font-bold">LIFO Stack: </span>
            <span className="text-white">[{st.auxItems.join(", ")}]</span>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
            <span className="text-emerald-300 font-bold">DFS Order: </span>
            <span className="text-white">{st.resultOrder.join(" → ") || "(none yet)"}</span>
          </div>
        </div>
      </section>

      {/* All 4 DFS Edge Classifications Visual Diagram */}
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-white">
            Visual Map: All 4 DFS Directed Edge Types at a Glance
          </h3>
          <span className="text-xs font-mono text-amber-300">Green=Tree · Red=Back (Cycle!) · Cyan=Forward · Amber Dashed=Cross</span>
        </div>
        <StudyGraphSvg
          nodes={[
            { id: "A", x: 115, y: 155 },
            { id: "B", x: 280, y: 75 },
            { id: "C", x: 460, y: 75 },
            { id: "D", x: 280, y: 235 },
            { id: "E", x: 485, y: 235 },
          ]}
          edges={[
            { id: "t1", from: "A", to: "B" },
            { id: "t2", from: "B", to: "C" },
            { id: "back", from: "C", to: "A" },
            { id: "fwd", from: "A", to: "C" },
            { id: "t3", from: "A", to: "D" },
            { id: "crs", from: "D", to: "E" },
            { id: "crs2", from: "B", to: "E" },
          ]}
          isDirected={true}
          showWeights={false}
          nodeStates={{ A: "done", B: "active", C: "conflict", D: "done", E: "frontier" }}
          edgeStates={{ t1: "tree", t2: "tree", t3: "tree", back: "conflict", fwd: "relaxed", crs: "active", crs2: "tree" }}
          badges={{ A: "1/10", B: "2/7", C: "3/4", D: "8/9", E: "5/6" }}
          height={230}
        />
      </section>
    </GraphTopicLayout>
  );
}
