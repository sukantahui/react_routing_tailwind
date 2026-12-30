import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART2 } from "./graphCurriculumDataPart2";
import { GRAPH_PRESETS } from "../../../../graph-algorithms/graphPresets";
import { generateAlgorithmSteps } from "../../../../graph-algorithms/graphStepGenerators";
import { Route, SkipBack, SkipForward } from "lucide-react";

export default function Topic6() {
  const [algo, setAlgo] = useState("dijkstra"); // 'dijkstra' | 'bellman_ford'
  const [presetKey, setPresetKey] = useState("weighted_roads");
  const [stepIdx, setStepIdx] = useState(0);
  const data = TOPIC_DATA_PART2[6];

  const preset = GRAPH_PRESETS[presetKey];
  const steps = useMemo(
    () => generateAlgorithmSteps(algo, preset.nodes, preset.edges, preset.isDirected, preset.nodes[0].id),
    [algo, preset]
  );
  const st = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <GraphTopicLayout
      topicNumber={6}
      badgeText="SHORTEST PATHS · DIJKSTRA O((V+E) log V) · BELLMAN-FORD O(V·E)"
      title="Single-Source Shortest Paths:"
      highlightWord="Dijkstra vs Bellman-Ford"
      subtitle="Master when greedy Min-Heap relaxation succeeds (all weights >= 0) versus when full V - 1 edge passes are mandatory (negative weights & cycle detection)."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 6 Mastery Check (8 Questions)"
      faqSubtitle="Test edge relaxation rules, negative weight failure, and Pass V cycle checks"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic6_ShortestPaths.txt"
      teacherTopic="Dijkstra vs Bellman-Ford"
      mentorAdvice="Try picking Dijkstra with the Negative Edge Graph below to see the exact Rule Violation! Then switch to Bellman-Ford or Negative-Cycle Trap to watch Pass V catch the loop."
    >
      <RuleBanner
        rules={[
          { title: "Dijkstra Non-Negative Rule", detail: "Edge weights MUST satisfy w >= 0 so greedy Min-Heap finalization remains valid." },
          { title: "Bellman-Ford V - 1 Passes", detail: "Relaxes every edge V - 1 times, propagating negative-edge savings across all hops." },
          { title: "Pass V Negative-Cycle Rule", detail: "If pass V still lowers any dist[v], a reachable negative-weight cycle exists!" },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Route className="w-6 h-6 text-amber-400" /> Dijkstra vs Bellman-Ford Rule Comparison Lab
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => { setAlgo("dijkstra"); setPresetKey("weighted_roads"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${algo === "dijkstra" ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              Dijkstra (w &gt;= 0)
            </button>
            <button
              type="button"
              onClick={() => { setAlgo("bellman_ford"); setPresetKey("negative_bellman"); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${algo === "bellman_ford" ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-slate-950 border-slate-800 text-slate-300"}`}
            >
              Bellman-Ford (w &lt; 0)
            </button>
            <select
              value={presetKey}
              onChange={(e) => { setPresetKey(e.target.value); setStepIdx(0); }}
              className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 font-semibold"
            >
              <option value="weighted_roads">Weighted Roads (All &gt;= 0)</option>
              <option value="negative_bellman">Negative Edge Graph (-4)</option>
              <option value="negative_cycle_trap">Negative Cycle Trap (-3 loop)</option>
            </select>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= steps.length - 1} onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">{stepIdx + 1}/{steps.length}</span>
          </div>
        </div>

        <div className={`rounded-2xl p-4 border ${st.ruleStatus === "violation" ? "bg-rose-950/50 border-rose-500/50" : "bg-slate-950 border-slate-800"}`}>
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200 mt-0.5">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={preset.nodes}
          edges={preset.edges}
          isDirected={preset.isDirected}
          nodeStates={Object.fromEntries(Object.entries(st.nodeStates).map(([k, v]) => [k, v === "visited" ? "done" : v]))}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs flex flex-wrap gap-2">
          <span className="text-amber-300 font-bold">{st.auxTitle}:</span>
          {st.auxItems.map((it, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-200">{it}</span>
          ))}
        </div>
      </section>

      {/* Side-by-Side Visual Trap: Why Dijkstra Fails & Bellman-Ford Succeeds */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl bg-slate-900/80 border border-rose-500/30 p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-rose-300">
            Dijkstra Negative Trap (Greedy Lock Wrongly Returns dist[B] = 2)
          </h3>
          <StudyGraphSvg
            nodes={[
              { id: "S", x: 115, y: 155 },
              { id: "A", x: 345, y: 75 },
              { id: "B", x: 345, y: 235 },
            ]}
            edges={[
              { id: "sa", from: "S", to: "A", weight: 5 },
              { id: "sb", from: "S", to: "B", weight: 2 },
              { id: "ab", from: "A", to: "B", weight: -4 },
            ]}
            isDirected={true}
            nodeStates={{ S: "done", A: "active", B: "conflict" }}
            edgeStates={{ sb: "tree", sa: "active", ab: "conflict" }}
            badges={{ S: "0", A: "5", B: "2✗" }}
            height={195}
          />
          <p className="text-xs text-slate-300">Dijkstra pops smallest <code className="text-rose-300">B=2</code> and permanently locks <code className="text-rose-300">B</code>, ignoring the cheaper negative path <code className="text-cyan-300">S→A→B = 1</code>!</p>
        </div>

        <div className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-emerald-300">
            Bellman-Ford V−1 Relaxation Fix (Exact dist[B] = 1 via S → A → B)
          </h3>
          <StudyGraphSvg
            nodes={[
              { id: "S", x: 115, y: 155 },
              { id: "A", x: 345, y: 75 },
              { id: "B", x: 345, y: 235 },
            ]}
            edges={[
              { id: "sa", from: "S", to: "A", weight: 5 },
              { id: "sb", from: "S", to: "B", weight: 2 },
              { id: "ab", from: "A", to: "B", weight: -4 },
            ]}
            isDirected={true}
            nodeStates={{ S: "done", A: "done", B: "done" }}
            edgeStates={{ sa: "tree", ab: "relaxed", sb: "rejected" }}
            badges={{ S: "0", A: "5", B: "1✓" }}
            height={195}
          />
          <p className="text-xs text-slate-300">Full edge relaxation updates <code className="text-emerald-300">dist[B] = min(2, 5 + (-4)) = 1</code> cleanly across all <code className="text-cyan-300">V - 1</code> passes.</p>
        </div>
      </section>
    </GraphTopicLayout>
  );
}
