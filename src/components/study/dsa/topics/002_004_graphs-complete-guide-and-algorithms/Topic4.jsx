import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART1 } from "./graphCurriculumDataPart1";
import { GRAPH_PRESETS } from "../../../../graph-algorithms/graphPresets";
import { generateAlgorithmSteps } from "../../../../graph-algorithms/graphStepGenerators";
import { ShieldAlert, SkipBack, SkipForward } from "lucide-react";

const EVEN_SQUARE = {
  nodes: [
    { id: "A", x: 190, y: 80 },
    { id: "B", x: 450, y: 80 },
    { id: "C", x: 450, y: 230 },
    { id: "D", x: 190, y: 230 },
  ],
  edges: [
    { id: "e1", from: "A", to: "B" },
    { id: "e2", from: "B", to: "C" },
    { id: "e3", from: "C", to: "D" },
    { id: "e4", from: "D", to: "A" },
  ],
};

export default function Topic4() {
  const [mode, setMode] = useState("odd_c5");
  const [stepIdx, setStepIdx] = useState(0);
  const data = TOPIC_DATA_PART1[4];

  const graph = mode === "odd_c5" ? GRAPH_PRESETS.odd_cycle_non_bipartite : EVEN_SQUARE;
  const steps = useMemo(
    () => generateAlgorithmSteps("bipartite", graph.nodes, graph.edges, false, graph.nodes[0].id),
    [graph]
  );
  const st = steps[Math.min(stepIdx, steps.length - 1)];

  const mappedNodes = Object.fromEntries(
    Object.entries(st.nodeStates).map(([k, v]) => [k, v === "colorA" ? "teamA" : v === "colorB" ? "teamB" : v])
  );

  return (
    <GraphTopicLayout
      topicNumber={4}
      badgeText="UNDIRECTED PARENT RULE · 3-COLOR DIRECTED · 2-COLORING BIPARTITE"
      title="Cycle Detection Rules &"
      highlightWord="Bipartite 2-Coloring"
      subtitle="Cycle rules differ fundamentally between Undirected and Directed graphs. Meanwhile, Bipartite 2-Coloring proves whether any odd-length cycle exists."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 4 Mastery Check (8 Questions)"
      faqSubtitle="Test parent-edge skipping, White/Gray/Black directed rules, and odd cycles"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic4_Cycles_Bipartite.txt"
      teacherTopic="Cycle Detection & Bipartite Graphs"
      mentorAdvice="Exam Trap Alert! A diamond DAG (A->B, A->C, B->D, C->D) reaches D twice — do NOT mark it cyclic! D is BLACK (finished), not GRAY (active ancestor)."
    >
      <RuleBanner
        rules={[
          { title: "Undirected Cycle Check", detail: "Skip immediate parent edge (`if (v != parent)`). Any OTHER visited neighbor closes a cycle." },
          { title: "Directed 3-Color Check", detail: "WHITE=unvisited, GRAY=on active call stack, BLACK=done. Only hitting GRAY proves a directed cycle." },
          { title: "Odd Cycle <-> Non-Bipartite", detail: "Even cycles (C4, C6) ARE bipartite! Odd cycles (C3, C5) force a same-color collision." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-rose-400" /> Even Cycle (Bipartite) vs Odd Cycle Conflict Lab
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => { setMode("odd_c5"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === "odd_c5" ? "bg-rose-500 text-white border-rose-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              Pentagon C5 (Odd Cycle)
            </button>
            <button
              type="button"
              onClick={() => { setMode("even_c4"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${mode === "even_c4" ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              Square C4 (Even Cycle)
            </button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= steps.length - 1} onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">{stepIdx + 1}/{steps.length}</span>
          </div>
        </div>

        <div className={`rounded-2xl p-4 border ${st.ruleStatus === "violation" ? "bg-rose-950/40 border-rose-500/40" : "bg-slate-950 border-slate-800"}`}>
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200 mt-0.5">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={graph.nodes}
          edges={graph.edges}
          isDirected={false}
          showWeights={false}
          nodeStates={mappedNodes}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />
      </section>
    </GraphTopicLayout>
  );
}
