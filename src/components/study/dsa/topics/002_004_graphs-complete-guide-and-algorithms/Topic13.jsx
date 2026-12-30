import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART3 } from "./graphCurriculumDataPart3";
import { Network } from "lucide-react";

const NODES = [
  { id: "0", label: "0", x: 115, y: 155 },
  { id: "1", label: "1", x: 245, y: 75 },
  { id: "2", label: "2", x: 245, y: 235 },
  { id: "3", label: "3", x: 425, y: 155 },
  { id: "4", label: "4", x: 545, y: 155 },
];

const EDGES_ORIG = [
  { id: "0-2", from: "0", to: "2" },
  { id: "2-1", from: "2", to: "1" },
  { id: "1-0", from: "1", to: "0" },
  { id: "0-3", from: "0", to: "3" },
  { id: "3-4", from: "3", to: "4" },
];

const EDGES_TRANS = [
  { id: "2-0", from: "2", to: "0" },
  { id: "1-2", from: "1", to: "2" },
  { id: "0-1", from: "0", to: "1" },
  { id: "3-0", from: "3", to: "0" },
  { id: "4-3", from: "4", to: "3" },
];

const PHASES = [
  {
    id: "pass1",
    label: "1. Pass 1 DFS on Original G",
    title: "Phase 1: Record DFS Finish Times into Stack",
    explanation: "DFS explores 0 -> 2 -> 1 (finishes 1, 2), then 0 -> 3 -> 4 (finishes 4, 3, 0). Bottom-to-Top Finish Stack = [1, 2, 4, 3, 0]. Notice Sink nodes settle at the bottom and Source SCC node 0 sits on TOP!",
    edges: EDGES_ORIG,
    nodeStates: { "0": "done", "1": "done", "2": "done", "3": "active", "4": "active" },
    edgeStates: { "0-2": "tree", "2-1": "tree", "1-0": "relaxed", "0-3": "conflict", "3-4": "active" },
    badges: { "0": "fin#5", "1": "fin#1", "2": "fin#2", "3": "fin#4", "4": "fin#3" },
  },
  {
    id: "transpose",
    label: "2. Transpose Graph G^T",
    title: "Phase 2: Reverse ALL Directed Edges (Form G^T)",
    explanation: "Mutual cycles (0-2-1) simply reverse loop orientation and STAY mutually reachable! Crucially, one-way exit bridge 0 -> 3 flips to 3 -> 0 so 0 is now TRAPPED inside {0, 1, 2}!",
    edges: EDGES_TRANS,
    nodeStates: { "0": "frontier", "1": "frontier", "2": "frontier", "3": "teamB", "4": "idle" },
    edgeStates: { "2-0": "tree", "1-2": "tree", "0-1": "tree", "3-0": "conflict", "4-3": "rejected" },
    badges: { "0": "rev", "1": "rev", "2": "rev", "3": "blocked", "4": "blocked" },
  },
  {
    id: "pass2",
    label: "3. Pass 2 SCC Extraction & Meta-DAG",
    title: "Phase 3: Pop Finish Stack on G^T -> Exact Condensation DAG!",
    explanation: "Pop 0 on G^T -> discovers SCC #1 = {0, 1, 2}. Pop 3 -> SCC #2 = {3} (4->3 cannot enter from 3!). Pop 4 -> SCC #3 = {4}. Collapsed Meta-Graph is strictly acyclic: SCC#1 -> SCC#2 -> SCC#3!",
    edges: EDGES_ORIG,
    nodeStates: { "0": "done", "1": "done", "2": "done", "3": "active", "4": "teamA" },
    edgeStates: { "0-2": "tree", "2-1": "tree", "1-0": "tree", "0-3": "conflict", "3-4": "conflict" },
    badges: { "0": "SCC #1", "1": "SCC #1", "2": "SCC #1", "3": "SCC #2", "4": "SCC #3" },
  },
];

export default function Topic13() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const data = TOPIC_DATA_PART3[13];
  const st = useMemo(() => PHASES[phaseIdx], [phaseIdx]);

  return (
    <GraphTopicLayout
      topicNumber={13}
      badgeText="KOSARAJU 2-PASS · TARJAN IN-STACK · CONDENSATION DAG"
      title="Strongly Connected Components"
      highlightWord="(Kosaraju & Tarjan)"
      subtitle="Partition any directed network into maximal mutually-reachable clusters (SCCs) in linear O(V + E) time and collapse them into a cycle-free Condensation DAG."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 13 Mastery Check (8 Questions)"
      faqSubtitle="Test why Transpose G^T isolates SCCs, Tarjan's inStack check, and Condensation DAG properties"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic13_SCC_Kosaraju_Tarjan.txt"
      teacherTopic="Strongly Connected Components"
      mentorAdvice="Toggle through Phases 1 -> 2 -> 3 below! Watch the bridge arrow `0 -> 3` reverse to `3 -> 0` in G^T so Pass 2 cleanly seals SCC #1 = {0, 1, 2}."
    >
      <RuleBanner
        rules={[
          { title: "Kosaraju Finish + Transpose", detail: "Pass 1 pushes exit times; reversing edges to G^T traps Pass-2 DFS inside one SCC per pop." },
          { title: "Tarjan Single-Pass Rule", detail: "In Tarjan SCC, update low[u] on visited v ONLY if `inStack[v]` is true (ignore popped Cross-Edges!)." },
          { title: "Condensation Graph Is a DAG", detail: "Collapsing each SCC into one super-node ALWAYS eliminates all directed cycles." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Network className="w-6 h-6 text-emerald-400" /> Interactive Kosaraju 3-Phase Visualizer
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {PHASES.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPhaseIdx(i)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  phaseIdx === i ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-slate-950 border-slate-800 text-slate-300"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1">
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={NODES}
          edges={st.edges}
          isDirected={true}
          showWeights={false}
          nodeStates={st.nodeStates}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />
      </section>
    </GraphTopicLayout>
  );
}
