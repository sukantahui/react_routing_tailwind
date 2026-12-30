import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART3 } from "./graphCurriculumDataPart3";
import { ShieldAlert, SkipBack, SkipForward, RotateCcw } from "lucide-react";

const NODES = [
  { id: "0", label: "0", x: 95, y: 100 },
  { id: "1", label: "1", x: 220, y: 155 },
  { id: "2", label: "2", x: 95, y: 215 },
  { id: "3", label: "3", x: 365, y: 155 },
  { id: "4", label: "4", x: 485, y: 80 },
  { id: "5", label: "5", x: 485, y: 230 },
  { id: "6", label: "6", x: 585, y: 230 },
];

const EDGES = [
  { id: "0-1", from: "0", to: "1" },
  { id: "1-2", from: "1", to: "2" },
  { id: "2-0", from: "2", to: "0" },
  { id: "1-3", from: "1", to: "3" },
  { id: "3-4", from: "3", to: "4" },
  { id: "4-5", from: "4", to: "5" },
  { id: "5-3", from: "5", to: "3" },
  { id: "5-6", from: "5", to: "6" },
];

const FRAMES = [
  {
    title: "Step 1: Enter 0 -> 1 -> 2, Discover Back-Edge 2 — 0",
    explanation: "DFS enters 0 (tin=1), 1 (tin=2), 2 (tin=3). Seeing visited ancestor 0 via back-edge 2—0 drops low[2] = min(3, tin[0]) = 1! Rewinding pulls low[1] = 1.",
    nodeStates: { "0": "done", "1": "active", "2": "done" },
    edgeStates: { "0-1": "tree", "1-2": "tree", "2-0": "relaxed" },
    badges: { "0": "1/1", "1": "2/1", "2": "3/1" },
  },
  {
    title: "Step 2: Cross Critical Edge 1 — 3 -> Explore Triangle 3—4—5",
    explanation: "From 1, DFS crosses 1—3 into {3(t=4), 4(t=5), 5(t=6)}. Leaf branch 5—6 opens 6 (t=7, low=7).",
    nodeStates: { "0": "done", "1": "done", "2": "done", "3": "done", "4": "done", "5": "active", "6": "active" },
    edgeStates: { "0-1": "tree", "1-2": "tree", "2-0": "relaxed", "1-3": "active", "3-4": "tree", "4-5": "tree", "5-3": "relaxed", "5-6": "active" },
    badges: { "0": "1/1", "1": "2/1", "2": "3/1", "3": "4/4", "4": "5/4", "5": "6/4", "6": "7/7" },
  },
  {
    title: "Step 3: Tarjan Bridge & Articulation Verdict Verified!",
    explanation: "Check low[6]=7 > tin[5]=6 => BRIDGE 5—6! Check low[3]=4 > tin[1]=2 => BRIDGE 1—3! Non-root Articulation Points (low[v] >= tin[u]): Vertices 1, 3, and 5!",
    nodeStates: { "0": "done", "1": "conflict", "2": "done", "3": "conflict", "4": "done", "5": "conflict", "6": "frontier" },
    edgeStates: { "0-1": "tree", "1-2": "tree", "2-0": "relaxed", "1-3": "conflict", "3-4": "tree", "4-5": "tree", "5-3": "relaxed", "5-6": "conflict" },
    badges: { "0": "1/1", "1": "AP 2/1", "2": "3/1", "3": "AP 4/4", "4": "5/4", "5": "AP 6/4", "6": "7/7" },
  },
];

export default function Topic12() {
  const [stepIdx, setStepIdx] = useState(0);
  const data = TOPIC_DATA_PART3[12];
  const st = useMemo(() => FRAMES[Math.min(stepIdx, FRAMES.length - 1)], [stepIdx]);

  return (
    <GraphTopicLayout
      topicNumber={12}
      badgeText="TARJAN LOW-LINK · BRIDGES low[v] > tin[u] · CUT VERTICES low[v] >= tin[u]"
      title="Tarjan's Bridges &"
      highlightWord="Articulation Points"
      subtitle="Identify single-point-of-failure edges (Bridges) and vertices (Articulation Points) in a single O(V + E) DFS pass using discovery timestamps tin[] and lowest reachable ancestors low[]."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 12 Mastery Check (8 Questions)"
      faqSubtitle="Test strict > vs >= rules, root children > 1, and tin[v] back-edge updates"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic12_Tarjan_Bridges_AP.txt"
      teacherTopic="Tarjan Bridges & Articulation Points"
      mentorAdvice="Red highlight shows discovered Bridges (1—3, 5—6) and Articulation Points (1, 3, 5). Notice triangle back-edges (2—0 and 5—3) protect every edge inside both triangles from becoming a Bridge!"
    >
      <RuleBanner
        rules={[
          { title: "Bridge Formula: low[v] > tin[u]", detail: "Strict `>`: subtree v has ZERO bypasses reaching u or higher. Cutting u—v splits the graph." },
          { title: "Articulation Point: low[v] >= tin[u]", detail: "For non-root u, `==` counts too! Deleting u destroys both edge u—v and any return to u." },
          { title: "Root Special Rule", detail: "Root (`parent == -1`) is an Articulation Point ONLY if its DFS tree has `children > 1`." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-rose-400" /> Interactive Tarjan tin/low Trace (Badges: tin/low)
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <button type="button" onClick={() => setStepIdx(0)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= FRAMES.length - 1} onClick={() => setStepIdx((i) => Math.min(FRAMES.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">{stepIdx + 1}/{FRAMES.length}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-rose-950/30 border border-rose-500/30 p-4 space-y-1">
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={NODES}
          edges={EDGES}
          isDirected={false}
          showWeights={false}
          nodeStates={st.nodeStates}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />
      </section>
    </GraphTopicLayout>
  );
}
