import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GraphTopicLayout } from "./graphShared";
import { TOPIC_DATA_PART2 } from "./graphCurriculumDataPart2";
import { GRAPH_ALGORITHM_LIST } from "../../../../graph-algorithms/graphAlgorithmsData";
import { CheckCircle2, Eye, EyeOff, PenTool, Sparkles, Table2 } from "lucide-react";

const DRILLS = [
  {
    q: "Drill 1 (Handshaking Lemma): A simple undirected graph has 12 vertices and total edge weight isn't relevant — every vertex has degree 3. How many edges does it have?",
    ans: "Sum of degrees = 12 × 3 = 36. Since sum(deg) = 2|E|, |E| = 36 / 2 = 18 edges.",
  },
  {
    q: "Drill 2 (Dijkstra Trap): Edges S->A (w=5), S->B (w=2), A->B (w=-4). Why does Dijkstra pick wrong shortest path to B?",
    ans: "Dijkstra pops B first with dist=2 and locks B permanently. Even though S->A->B costs 5 + (-4) = 1 < 2, closed node B is never revisited! Bellman-Ford computes dist[B] = 1 correctly.",
  },
  {
    q: "Drill 3 (Kruskal Cycle Guard): Given sorted undirected edges (A-B:1), (B-C:2), (A-C:3), (C-D:4), which edge is REJECTED and what is the MST total cost?",
    ans: "Edge (A-C:3) is REJECTED because find(A) == find(C) after merging A-B and B-C! Accepted edges: (A-B:1), (B-C:2), (C-D:4) -> Total MST Cost = 7.",
  },
  {
    q: "Drill 4 (Kahn's DAG Failure): A 4-node directed graph yields topological sequence [A, B] before the Queue empties. What is proven?",
    ans: "Scheduled count 2 < V (4), proving the remaining 2 vertices sit inside or depend upon a Directed Cycle — the graph is NOT a DAG!",
  },
];

export default function Topic9() {
  const [openDrills, setOpenDrills] = useState({});
  const data = TOPIC_DATA_PART2[9];

  return (
    <GraphTopicLayout
      topicNumber={9}
      badgeText="DECISION MATRIX · PEN-AND-PAPER LAB · ALL RULES SUMMARY"
      title="Graph Exam Lab &"
      highlightWord="Complete Decision Matrix"
      subtitle="Lock in your intuition with side-by-side rules across all 8 graph algorithms, worked pen-and-paper exam drills, and direct access to the interactive Graph Algorithm Studio."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 9 Grand Synthesis (8 Questions)"
      faqSubtitle="Choose the optimal graph algorithm and data structure under constraints"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic9_DecisionMatrix.txt"
      teacherTopic="Graph Algorithms Decision Matrix"
      mentorAdvice="Always start by listing (1) Directed vs Undirected, (2) Negative Weights Present?, and (3) Single-Source Shortest Path vs All-Pairs vs Minimum Spanning Tree — that picks the exact optimal algorithm every time!"
    >
      {/* Complete Comparison Table */}
      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-4 shadow-2xl overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Table2 className="w-6 h-6 text-cyan-400" /> Master 8-Algorithm Rules &amp; Complexity Sheet
          </h2>
          <Link
            to="/tools/graph-algorithm-visualizer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs"
          >
            <Sparkles className="w-4 h-4" /> Launch Interactive Visualizer Tool
          </Link>
        </div>

        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
              <th className="p-3">Algorithm</th>
              <th className="p-3">Category</th>
              <th className="p-3">Direction Rule</th>
              <th className="p-3">Negative Weights</th>
              <th className="p-3">Data Structure</th>
              <th className="p-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {GRAPH_ALGORITHM_LIST.map((a) => (
              <tr key={a.id} className="border-b border-slate-800/80 text-slate-300 hover:bg-slate-950/60">
                <td className="p-3 font-bold text-white">{a.name}</td>
                <td className="p-3">{a.category}</td>
                <td className="p-3 text-cyan-200">{a.requirements.directedSupport}</td>
                <td className="p-3 text-amber-300">{a.requirements.negativeWeights}</td>
                <td className="p-3 font-mono">{a.complexity.structure}</td>
                <td className="p-3 font-mono text-emerald-300">{a.badge}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Worked Pen & Paper Drills */}
      <section className="bg-gradient-to-br from-slate-900 to-amber-950/20 border border-amber-500/30 rounded-3xl p-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <PenTool className="w-6 h-6 text-amber-400" /> Pen &amp; Paper Exam Drills (With Verified Proofs)
        </h2>

        <div className="space-y-3">
          {DRILLS.map((d, idx) => {
            const isOpen = !!openDrills[idx];
            return (
              <div key={idx} className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-xs sm:text-sm text-slate-200 font-semibold">{d.q}</p>
                  <button
                    type="button"
                    onClick={() => setOpenDrills((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold shrink-0 cursor-pointer"
                  >
                    {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {isOpen ? "Hide Solution" : "Show Solution"}
                  </button>
                </div>
                {isOpen && (
                  <div className="rounded-xl bg-emerald-950/30 border border-emerald-500/30 p-3 text-xs text-emerald-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{d.ans}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </GraphTopicLayout>
  );
}
