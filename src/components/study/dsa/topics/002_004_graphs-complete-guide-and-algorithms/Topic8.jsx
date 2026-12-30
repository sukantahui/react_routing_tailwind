import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART2 } from "./graphCurriculumDataPart2";
import { GRAPH_PRESETS } from "../../../../graph-algorithms/graphPresets";
import { generateAlgorithmSteps } from "../../../../graph-algorithms/graphStepGenerators";
import { GitMerge, SkipBack, SkipForward } from "lucide-react";

export default function Topic8() {
  const [algo, setAlgo] = useState("kruskal");
  const [stepIdx, setStepIdx] = useState(0);
  const preset = GRAPH_PRESETS.weighted_roads;
  const data = TOPIC_DATA_PART2[8];

  const steps = useMemo(
    () => generateAlgorithmSteps(algo, preset.nodes, preset.edges, false, "S"),
    [algo, preset]
  );
  const st = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <GraphTopicLayout
      topicNumber={8}
      badgeText="MINIMUM SPANNING TREE · KRUSKAL (DSU) · PRIM (CUT HEAP)"
      title="Minimum Spanning Trees:"
      highlightWord="Kruskal & Prim"
      subtitle="Connect all V vertices into one cycle-free backbone of minimum total edge weight using V - 1 safe edges — contrasting Union-Find edge sorting vs Cut-Property tree growth."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 8 Mastery Check (8 Questions)"
      faqSubtitle="Verify V - 1 edge rules, Union-Find cycle guards, and Prim vs Dijkstra differences"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic8_MST.txt"
      teacherTopic="Kruskal & Prim Minimum Spanning Trees"
      mentorAdvice="On an exam, students lose marks by confusing Prim's check (w < key[v]) with Dijkstra's check (dist[u] + w < dist[v]). MST cares ONLY about the bridging edge weight, never total distance from root!"
    >
      <RuleBanner
        rules={[
          { title: "Undirected + V - 1 Edges", detail: "MST applies strictly to undirected graphs and always terminates with V - 1 spanning edges." },
          { title: "Kruskal Cycle Guard", detail: "Accept sorted edge (u, v) ONLY if find(u) != find(v); identical DSU roots close a cycle." },
          { title: "Prim Single-Edge Cut", detail: "Compare edge weight w directly against key[v] — NOT cumulative root distance!" },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <GitMerge className="w-6 h-6 text-emerald-400" /> Interactive Kruskal (DSU) vs Prim MST Lab
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => { setAlgo("kruskal"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${algo === "kruskal" ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              Kruskal (Edge Sort + DSU)
            </button>
            <button
              type="button"
              onClick={() => { setAlgo("prim"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${algo === "prim" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              Prim (Cut Min-Heap from S)
            </button>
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
          nodes={preset.nodes}
          edges={preset.edges}
          isDirected={false}
          nodeStates={Object.fromEntries(Object.entries(st.nodeStates).map(([k, v]) => [k, v === "visited" ? "done" : v]))}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs flex flex-wrap justify-between gap-2">
          <div>
            <span className="text-amber-300 font-bold">{st.auxTitle}: </span>
            <span className="text-slate-200">{st.auxItems.slice(0, 6).join(" | ")}</span>
          </div>
          {st.resultOrder?.length > 0 && (
            <div className="text-emerald-300 font-bold">Selected MST: {st.resultOrder.join(", ")}</div>
          )}
        </div>
      </section>

      {/* Prim Cut-Edge vs Dijkstra Path Visual Contrast */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-emerald-300">
            Prim MST Goal: Min Total Wire (S—A + A—B = 2 + 4 = 6)
          </h3>
          <StudyGraphSvg
            nodes={[
              { id: "S", x: 115, y: 155 },
              { id: "A", x: 345, y: 75 },
              { id: "B", x: 345, y: 235 },
            ]}
            edges={[
              { id: "sa", from: "S", to: "A", weight: 2 },
              { id: "ab", from: "A", to: "B", weight: 4 },
              { id: "sb", from: "S", to: "B", weight: 5 },
            ]}
            isDirected={false}
            nodeStates={{ S: "done", A: "done", B: "done" }}
            edgeStates={{ sa: "tree", ab: "tree", sb: "rejected" }}
            badges={{ S: "key=0", A: "key=2", B: "key=4✓" }}
            height={195}
          />
          <p className="text-xs text-slate-300">Prim compares single-edge cut weights (`4 &lt; 5`), choosing <code className="text-emerald-300">A—B (4)</code> so total spanning cable is minimized to <strong>6</strong>.</p>
        </div>

        <div className="rounded-3xl bg-slate-900/80 border border-amber-500/30 p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-amber-300">
            Dijkstra SSSP Goal: Min Root Path (S—B = 5 &lt; 2+4 = 6)
          </h3>
          <StudyGraphSvg
            nodes={[
              { id: "S", x: 115, y: 155 },
              { id: "A", x: 345, y: 75 },
              { id: "B", x: 345, y: 235 },
            ]}
            edges={[
              { id: "sa", from: "S", to: "A", weight: 2 },
              { id: "ab", from: "A", to: "B", weight: 4 },
              { id: "sb", from: "S", to: "B", weight: 5 },
            ]}
            isDirected={false}
            nodeStates={{ S: "done", A: "done", B: "done" }}
            edgeStates={{ sa: "tree", sb: "relaxed", ab: "rejected" }}
            badges={{ S: "d=0", A: "d=2", B: "d=5✓" }}
            height={195}
          />
          <p className="text-xs text-slate-300">Dijkstra minimizes cumulative distance from <code className="text-cyan-300">S</code> (`5 &lt; 2+4`), choosing direct <code className="text-amber-300">S—B (5)</code> even though total wires = 7!</p>
        </div>
      </section>
    </GraphTopicLayout>
  );
}
