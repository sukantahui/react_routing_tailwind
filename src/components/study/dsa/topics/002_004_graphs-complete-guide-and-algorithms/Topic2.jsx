import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART1 } from "./graphCurriculumDataPart1";
import { GRAPH_PRESETS } from "../../../../graph-algorithms/graphPresets";
import { generateAlgorithmSteps } from "../../../../graph-algorithms/graphStepGenerators";
import { Network, SkipBack, SkipForward, RotateCcw } from "lucide-react";

export default function Topic2() {
  const [startId, setStartId] = useState("A");
  const [stepIdx, setStepIdx] = useState(0);
  const preset = GRAPH_PRESETS.unweighted_network;
  const data = TOPIC_DATA_PART1[2];

  const steps = useMemo(
    () => generateAlgorithmSteps("bfs", preset.nodes, preset.edges, false, startId),
    [preset, startId]
  );
  const st = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <GraphTopicLayout
      topicNumber={2}
      badgeText="FIFO QUEUE · CONCENTRIC LEVELS · UNWEIGHTED SHORTEST PATH"
      title="Breadth-First Search (BFS)"
      highlightWord="& Level-Order Paths"
      subtitle="BFS visits all neighbors at distance 1 before distance 2, forming a shortest-hop tree over any unweighted graph in O(V + E) time."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 2 Mastery Check (8 Questions)"
      faqSubtitle="Verify Queue mechanics, Enqueue-visiting rule, and BFS hop optimality"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic2_BFS.txt"
      teacherTopic="Breadth-First Search (BFS)"
      mentorAdvice="Always mark visited[v] = true THE INSTANT you push v into the Queue. Marking it on dequeue causes multiple parents to enqueue duplicate copies of v!"
    >
      <RuleBanner
        rules={[
          { title: "Mark Visited on Enqueue", detail: "Prevents diamond graphs (A->B, A->C, B->D, C->D) from pushing D twice into the Queue." },
          { title: "Unweighted Shortest Path", detail: "The first discovery level L=k is mathematically guaranteed minimum edge hops from Start." },
          { title: "Equal Edge Weights Only", detail: "Never use plain BFS for weighted roads — weights must be equal (use Dijkstra when weights differ)." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Network className="w-6 h-6 text-cyan-400" /> Interactive BFS Level &amp; Queue Tracer
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={startId}
              onChange={(e) => { setStartId(e.target.value); setStepIdx(0); }}
              className="px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-cyan-300 font-mono font-bold"
            >
              {preset.nodes.map((n) => <option key={n.id} value={n.id}>Start: {n.id}</option>)}
            </select>
            <button type="button" onClick={() => setStepIdx(0)} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 cursor-pointer"><RotateCcw className="w-4 h-4" /></button>
            <button type="button" disabled={stepIdx <= 0} onClick={() => setStepIdx((i) => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1"><SkipBack className="w-3.5 h-3.5" /> Prev</button>
            <button type="button" disabled={stepIdx >= steps.length - 1} onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 disabled:opacity-40 font-bold cursor-pointer inline-flex items-center gap-1">Next <SkipForward className="w-3.5 h-3.5" /></button>
            <span className="font-mono text-cyan-300 font-bold">Step {stepIdx + 1}/{steps.length}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-cyan-950/40 border border-cyan-500/30 p-4 space-y-1">
          <div className="font-bold text-white text-sm">{st.title}</div>
          <p className="text-xs sm:text-sm text-slate-200">{st.explanation}</p>
        </div>

        <StudyGraphSvg
          nodes={preset.nodes}
          edges={preset.edges}
          isDirected={false}
          showWeights={false}
          nodeStates={Object.fromEntries(Object.entries(st.nodeStates).map(([k, v]) => [k, v === "visited" ? "done" : v]))}
          edgeStates={st.edgeStates}
          badges={st.badges}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
            <span className="text-amber-300 font-bold">FIFO Queue: </span>
            <span className="text-white">[{st.auxItems.join(", ")}]</span>
          </div>
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3">
            <span className="text-emerald-300 font-bold">Visit Order: </span>
            <span className="text-white">{st.resultOrder.join(" → ") || "(none yet)"}</span>
          </div>
        </div>
      </section>
    </GraphTopicLayout>
  );
}
