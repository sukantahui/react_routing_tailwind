import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART3 } from "./graphCurriculumDataPart3";
import { GitCommitHorizontal, SkipBack, SkipForward, RotateCcw } from "lucide-react";

const FLOW_NODES = [
  { id: "S", label: "S (0)", x: 85, y: 155 },
  { id: "1", label: "1", x: 235, y: 75 },
  { id: "2", label: "2", x: 235, y: 235 },
  { id: "3", label: "3", x: 415, y: 75 },
  { id: "4", label: "4", x: 415, y: 235 },
  { id: "T", label: "T (5)", x: 555, y: 155 },
];

const STEPS = [
  {
    title: "Initial Network: 0 Flow Pushed (Capacities Displayed)",
    explanation: "All forward edges start empty (`0/cap`). Edmonds-Karp always uses BFS to find the FEWEST-HOP path with positive remaining residual capacity.",
    nodeStates: { S: "active", T: "frontier" },
    edgeStates: {},
    weights: { "S-1": "0/16", "S-2": "0/13", "1-3": "0/12", "2-1": "0/4", "2-4": "0/14", "3-2": "0/9", "4-3": "0/7", "3-T": "0/20", "4-T": "0/4" },
    badges: { S: "0 pushed", T: "Max=0" },
  },
  {
    title: "BFS Pass 1: Augment Along Shortest Hop Path S -> 1 -> 3 -> T (+12)",
    explanation: "Minimum remaining capacity along S->1(16), 1->3(12), 3->T(20) is bottleneck = 12! Pipe 1->3 hits 12/12 (FULL) and creates reverse residual edge 3->1 (cap 12).",
    nodeStates: { S: "done", "1": "done", "3": "done", T: "done" },
    edgeStates: { "S-1": "relaxed", "1-3": "relaxed", "3-T": "relaxed" },
    weights: { "S-1": "12/16", "S-2": "0/13", "1-3": "12/12", "2-1": "0/4", "2-4": "0/14", "3-2": "0/9", "4-3": "0/7", "3-T": "12/20", "4-T": "0/4" },
    badges: { S: "+12", "1": "in=12", "3": "in=12", T: "Flow=12" },
  },
  {
    title: "BFS Pass 2: Augment Along S -> 2 -> 4 -> T (+4)",
    explanation: "Pipe 1->3 is saturated, so BFS finds S->2(13) -> 4(14) -> T(4). Bottleneck = +4! Total Flow rises from 12 to 16; pipe 4->T is now FULL (4/4).",
    nodeStates: { S: "done", "2": "done", "4": "done", T: "done" },
    edgeStates: { "S-2": "relaxed", "2-4": "relaxed", "4-T": "relaxed", "1-3": "conflict" },
    weights: { "S-1": "12/16", "S-2": "4/13", "1-3": "12/12", "2-1": "0/4", "2-4": "4/14", "3-2": "0/9", "4-3": "0/7", "3-T": "12/20", "4-T": "4/4" },
    badges: { S: "+4", "2": "out=4", "4": "out=4", T: "Flow=16" },
  },
  {
    title: "BFS Pass 3: Augment Along S -> 2 -> 4 -> 3 -> T (+7) -> MAX-FLOW = MIN-CUT = 23!",
    explanation: "BFS routes through 4->3 (cap 7) to finish at 3->T! Bottleneck = min(9, 10, 7, 8) = +7. Now BFS from S stops at {S, 1, 2, 4} vs {3, T}: Cut Edges (1->3: 12) + (4->3: 7) + (4->T: 4) = 23!",
    nodeStates: { S: "teamA", "1": "teamA", "2": "teamA", "4": "teamA", "3": "conflict", T: "conflict" },
    edgeStates: { "S-2": "relaxed", "2-4": "relaxed", "4-3": "conflict", "3-T": "relaxed", "1-3": "conflict", "4-T": "conflict" },
    weights: { "S-1": "12/16", "S-2": "11/13", "1-3": "12/12", "2-1": "0/4", "2-4": "11/14", "3-2": "0/9", "4-3": "7/7", "3-T": "19/20", "4-T": "4/4" },
    badges: { S: "Cut S", "1": "Cut S", "2": "Cut S", "4": "Cut S", "3": "Cut T", T: "MAX=23" },
  },
];

const BASE_EDGES = [
  { id: "S-1", from: "S", to: "1" },
  { id: "S-2", from: "S", to: "2" },
  { id: "1-3", from: "1", to: "3" },
  { id: "2-1", from: "2", to: "1" },
  { id: "2-4", from: "2", to: "4" },
  { id: "3-2", from: "3", to: "2" },
  { id: "4-3", from: "4", to: "3" },
  { id: "3-T", from: "3", to: "T" },
  { id: "4-T", from: "4", to: "T" },
];

export default function Topic15() {
  const [stepIdx, setStepIdx] = useState(0);
  const data = TOPIC_DATA_PART3[15];
  const st = STEPS[Math.min(stepIdx, STEPS.length - 1)];

  const edgesWithFlow = useMemo(
    () => BASE_EDGES.map((e) => ({ ...e, weight: st.weights[e.id] })),
    [st]
  );

  return (
    <GraphTopicLayout
      topicNumber={15}
      badgeText="MAX-FLOW · EDMONDS-KARP O(V E²) · RESIDUAL EDGES · MIN-CUT THEOREM"
      title="Network Max-Flow &"
      highlightWord="Max-Flow Min-Cut Theorem"
      subtitle="Route maximum capacity from Source S to Sink T using BFS augmenting paths (Edmonds-Karp), reverse residual flow cancellation, and exact S-T Minimum Cut verification."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 15 Mastery Check (8 Questions)"
      faqSubtitle="Test reverse residual cancellation edges, Edmonds-Karp BFS O(V E²), and Min-Cut boundaries"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic15_MaxFlow_MinCut.txt"
      teacherTopic="Network Max-Flow & Min-Cut"
      mentorAdvice="On Step 4 (Final Pass), look at the red Min-Cut boundary edges: 1->3 (12/12), 4->3 (7/7), and 4->T (4/4). Notice every S-Side to T-Side pipe is 100% saturated and sums to 12 + 7 + 4 = 23!"
    >
      <RuleBanner
        rules={[
          { title: "Reverse Residual Edge Mandatory", detail: "`rGraph[v][u] += bottleneck` lets later paths refund/reroute trapped early flow decisions." },
          { title: "Edmonds-Karp Uses BFS", detail: "Picking fewest-hop augmenting paths via BFS guarantees O(V * E²) polynomial runtime." },
          { title: "Max-Flow == Min-Cut", detail: "When BFS cannot reach T, saturated edges from reachable set S_cut to unreachable set T_cut sum to Max-Flow." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <GitCommitHorizontal className="w-6 h-6 text-cyan-400" /> Interactive Edmonds-Karp Flow &amp; Min-Cut Lab
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <button type="button" onClick={() => setStepIdx(0)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= STEPS.length - 1} onClick={() => setStepIdx((i) => Math.min(STEPS.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">{stepIdx + 1}/{STEPS.length}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1">
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={FLOW_NODES}
          edges={edgesWithFlow}
          isDirected={true}
          nodeStates={st.nodeStates}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />
      </section>
    </GraphTopicLayout>
  );
}
