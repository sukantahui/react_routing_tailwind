import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART3 } from "./graphCurriculumDataPart3";
import { Route } from "lucide-react";

const PRESETS = {
  euler_circuit: {
    label: "Even Degrees (Euler Circuit)",
    nodes: [
      { id: "0", label: "0", x: 140, y: 95 },
      { id: "1", label: "1", x: 320, y: 155 },
      { id: "2", label: "2", x: 140, y: 220 },
      { id: "3", label: "3", x: 500, y: 95 },
      { id: "4", label: "4", x: 500, y: 220 },
    ],
    edges: [
      { id: "0-1", from: "0", to: "1" },
      { id: "1-2", from: "1", to: "2" },
      { id: "2-0", from: "2", to: "0" },
      { id: "1-3", from: "1", to: "3" },
      { id: "3-4", from: "3", to: "4" },
      { id: "4-1", from: "4", to: "1" },
    ],
    verdict: "EULERIAN CIRCUIT EXISTS!",
    detail: "Odd-Degree Vertices = 0 (Degrees: 0->2, 1->4, 2->2, 3->2, 4->2). Hierholzer Circuit: 0 -> 1 -> 3 -> 4 -> 1 -> 2 -> 0 (note vertex 1 repeats safely!).",
    statusKey: "done",
  },
  euler_path: {
    label: "House Envelope (Euler Path)",
    nodes: [
      { id: "A", label: "A", x: 320, y: 55 },
      { id: "B", label: "B", x: 205, y: 135 },
      { id: "C", label: "C", x: 435, y: 135 },
      { id: "D", label: "D", x: 205, y: 255 },
      { id: "E", label: "E", x: 435, y: 255 },
    ],
    edges: [
      { id: "A-B", from: "A", to: "B" },
      { id: "A-C", from: "A", to: "C" },
      { id: "B-C", from: "B", to: "C" },
      { id: "B-D", from: "B", to: "D" },
      { id: "C-E", from: "C", to: "E" },
      { id: "D-E", from: "D", to: "E" },
      { id: "B-E", from: "B", to: "E" },
      { id: "C-D", from: "C", to: "D" },
    ],
    verdict: "OPEN EULERIAN PATH ONLY (No Circuit!)",
    detail: "Exactly 2 Odd-Degree Vertices: D(deg=3) and E(deg=3)! Every valid one-stroke drawing MUST start at D and finish at E (or vice versa).",
    statusKey: "active",
  },
  konigsberg: {
    label: "4 Odd Nodes (Impossible)",
    nodes: [
      { id: "0", label: "0", x: 320, y: 65 },
      { id: "1", label: "1", x: 165, y: 165 },
      { id: "2", label: "2", x: 475, y: 165 },
      { id: "3", label: "3", x: 320, y: 255 },
    ],
    edges: [
      { id: "0-1", from: "0", to: "1" },
      { id: "0-2", from: "0", to: "2" },
      { id: "0-3", from: "0", to: "3" },
      { id: "1-3", from: "1", to: "3" },
      { id: "2-3", from: "2", to: "3" },
      { id: "1-2", from: "1", to: "2" },
    ],
    verdict: "NO EULERIAN WALK POSSIBLE!",
    detail: "Four vertices have ODD degree = 3 (K4 complete graph: 0, 1, 2, 3 all have degree 3 > 2 odd vertices)! Yet it trivially has a Hamiltonian Cycle 0-1-3-2-0!",
    statusKey: "conflict",
  },
};

export default function Topic14() {
  const [presetKey, setPresetKey] = useState("euler_circuit");
  const data = TOPIC_DATA_PART3[14];
  const preset = PRESETS[presetKey];

  const { badges, nodeStates } = useMemo(() => {
    const deg = {};
    preset.nodes.forEach((n) => { deg[n.id] = 0; });
    preset.edges.forEach((e) => { deg[e.from]++; deg[e.to]++; });
    const b = {};
    const ns = {};
    preset.nodes.forEach((n) => {
      const isOdd = deg[n.id] % 2 === 1;
      b[n.id] = `deg=${deg[n.id]} ${isOdd ? "(ODD)" : ""}`;
      ns[n.id] = isOdd ? "conflict" : "done";
    });
    return { badges: b, nodeStates: ns };
  }, [preset]);

  return (
    <GraphTopicLayout
      topicNumber={14}
      badgeText="EULERIAN O(V+E) HIERHOLZER · PARITY RULES · HAMILTONIAN NP-COMPLETE"
      title="Eulerian Paths & Circuits"
      highlightWord="vs Hamiltonian Paths"
      subtitle="Master Euler's 1736 degree-parity theorem (visit every EDGE once in O(V+E) via Hierholzer's splicing) and contrast it cleanly with NP-Complete Hamiltonian vertex tours."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 14 Mastery Check (8 Questions)"
      faqSubtitle="Test undirected & directed parity criteria, Hierholzer sub-loop splicing, and Euler vs Hamilton"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic14_Eulerian_vs_Hamiltonian.txt"
      teacherTopic="Eulerian vs Hamiltonian Paths"
      mentorAdvice="Notice K4 (Preset 3): all 4 vertices have odd degree 3, so it is IMPOSSIBLE to draw every edge once (no Eulerian walk), yet visiting every vertex once (Hamiltonian Cycle) is trivial!"
    >
      <RuleBanner
        rules={[
          { title: "Euler = Edges; Hamilton = Vertices", detail: "Eulerian traverses EVERY EDGE once (vertices may repeat); Hamiltonian visits EVERY VERTEX once." },
          { title: "Undirected Parity Count", detail: "0 odd-degree vertices => Circuit; 2 odd-degree vertices => Open Path; >2 odd => IMPOSSIBLE." },
          { title: "Directed In/Out Balance", detail: "Circuit needs `in[v] == out[v]` everywhere; Path allows 1 start (`out-in=+1`) & 1 end (`in-out=+1`)." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Route className="w-6 h-6 text-amber-400" /> Interactive Degree-Parity &amp; Hierholzer Inspector
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {Object.entries(PRESETS).map(([k, p]) => (
              <button
                key={k}
                type="button"
                onClick={() => setPresetKey(k)}
                className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  presetKey === k ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-slate-950 border-slate-800 text-slate-300"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1">
          <div className="font-bold text-white text-sm">{preset.verdict}</div>
          <p className="text-xs sm:text-sm text-slate-200">{preset.detail}</p>
        </div>

        <StudyGraphSvg
          nodes={preset.nodes}
          edges={preset.edges}
          isDirected={false}
          showWeights={false}
          nodeStates={nodeStates}
          badges={badges}
        />
      </section>
    </GraphTopicLayout>
  );
}
