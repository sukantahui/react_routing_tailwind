import React, { useState } from "react";
import { Link } from "react-router-dom";
import { GraphTopicLayout, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART2 } from "./graphCurriculumDataPart2";
import { GRAPH_ALGORITHM_LIST } from "../../../../graph-algorithms/graphAlgorithmsData";
import { CheckCircle2, Eye, EyeOff, PenTool, Sparkles, Table2, Network } from "lucide-react";

const DRILLS = [
  {
    q: "Drill 1 (Handshaking Lemma): A simple undirected 3-regular (cubic) graph has 6 vertices where EVERY vertex has degree 3. How many edges exist?",
    ans: "Sum of degrees = 6 × 3 = 18. Since sum(deg) = 2|E|, total edges |E| = 18 / 2 = 9 edges! Notice the hexagonal prism visual on the right.",
    graph: {
      isDirected: false,
      showWeights: false,
      nodes: [
        { id: "A", x: 240, y: 65 },
        { id: "B", x: 400, y: 65 },
        { id: "C", x: 495, y: 155 },
        { id: "D", x: 400, y: 245 },
        { id: "E", x: 240, y: 245 },
        { id: "F", x: 145, y: 155 },
      ],
      edges: [
        { id: "h1", from: "A", to: "B" },
        { id: "h2", from: "B", to: "C" },
        { id: "h3", from: "C", to: "D" },
        { id: "h4", from: "D", to: "E" },
        { id: "h5", from: "E", to: "F" },
        { id: "h6", from: "F", to: "A" },
        { id: "h7", from: "A", to: "D" },
        { id: "h8", from: "B", to: "E" },
        { id: "h9", from: "C", to: "F" },
      ],
      badges: { A: "d=3", B: "d=3", C: "d=3", D: "d=3", E: "d=3", F: "d=3" },
      nodeStates: { A: "frontier", B: "frontier", C: "frontier", D: "frontier", E: "frontier", F: "frontier" },
      edgeStates: {},
    },
  },
  {
    q: "Drill 2 (Dijkstra Trap): Edges S->A (w=5), S->B (w=2), A->B (w=-4). Why does Dijkstra pick wrong shortest path to B?",
    ans: "Dijkstra pops B first with dist=2 and locks B permanently. Even though S->A->B costs 5 + (-4) = 1 < 2, closed node B is never revisited! Bellman-Ford computes dist[B] = 1 correctly.",
    graph: {
      isDirected: true,
      showWeights: true,
      nodes: [
        { id: "S", x: 115, y: 155 },
        { id: "A", x: 345, y: 75 },
        { id: "B", x: 345, y: 235 },
      ],
      edges: [
        { id: "d1", from: "S", to: "A", weight: 5 },
        { id: "d2", from: "S", to: "B", weight: 2 },
        { id: "d3", from: "A", to: "B", weight: -4 },
      ],
      nodeStates: { S: "done", A: "active", B: "conflict" },
      edgeStates: { d1: "tree", d3: "relaxed", d2: "conflict" },
      badges: { S: "0", A: "5", B: "2✗ / 1✓" },
    },
  },
  {
    q: "Drill 3 (Kruskal Cycle Guard): Given sorted undirected edges (A-B:1), (B-C:2), (A-C:3), (C-D:4), which edge is REJECTED and what is the MST total cost?",
    ans: "Edge (A-C:3) in red dashed is REJECTED because find(A) == find(C) after merging A-B and B-C! Accepted edges: (A-B:1), (B-C:2), (C-D:4) -> Total MST Cost = 7.",
    graph: {
      isDirected: false,
      showWeights: true,
      nodes: [
        { id: "A", x: 125, y: 95 },
        { id: "B", x: 300, y: 95 },
        { id: "C", x: 300, y: 225 },
        { id: "D", x: 495, y: 225 },
      ],
      edges: [
        { id: "k1", from: "A", to: "B", weight: 1 },
        { id: "k2", from: "B", to: "C", weight: 2 },
        { id: "k3", from: "A", to: "C", weight: 3 },
        { id: "k4", from: "C", to: "D", weight: 4 },
      ],
      nodeStates: { A: "done", B: "done", C: "done", D: "done" },
      edgeStates: { k1: "tree", k2: "tree", k3: "rejected", k4: "tree" },
      badges: { A: "r=A", B: "r=A", C: "r=A", D: "r=A" },
    },
  },
  {
    q: "Drill 4 (Kahn's DAG Failure): A 4-node directed graph yields topological sequence [A] before the Queue empties because {B, C, D} stay locked at in-degree 1. What is proven?",
    ans: "Scheduled count 1 < V (4), proving vertices {B, C, D} sit inside a Directed Cycle (B -> C -> D -> B) — so the graph is NOT a DAG!",
    graph: {
      isDirected: true,
      showWeights: false,
      nodes: [
        { id: "A", x: 115, y: 155 },
        { id: "B", x: 295, y: 80 },
        { id: "C", x: 495, y: 80 },
        { id: "D", x: 395, y: 235 },
      ],
      edges: [
        { id: "t1", from: "A", to: "B" },
        { id: "t2", from: "B", to: "C" },
        { id: "t3", from: "C", to: "D" },
        { id: "t4", from: "D", to: "B" },
      ],
      nodeStates: { A: "done", B: "conflict", C: "conflict", D: "conflict" },
      edgeStates: { t1: "tree", t2: "active", t3: "active", t4: "conflict" },
      badges: { A: "done", B: "in=1", C: "in=1", D: "in=1" },
    },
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

      {/* Visual Topology Decision Gallery */}
      <section className="rounded-3xl bg-slate-900/80 border border-indigo-500/30 p-6 space-y-4 shadow-xl">
        <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Network className="w-5 h-5 text-cyan-400" /> Visual Problem-to-Algorithm Selector
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              title: "Unweighted Maze → BFS",
              note: "Hop rings O(V+E)",
              isDirected: false,
              showWeights: false,
              nodes: [{ id: "S", x: 110, y: 155 }, { id: "A", x: 320, y: 80 }, { id: "B", x: 320, y: 230 }, { id: "T", x: 525, y: 155 }],
              edges: [{ id: "1", from: "S", to: "A" }, { id: "2", from: "S", to: "B" }, { id: "3", from: "A", to: "T" }, { id: "4", from: "B", to: "T" }],
              nodeStates: { S: "done", A: "frontier", B: "frontier", T: "active" },
              edgeStates: { 1: "tree", 3: "tree" },
            },
            {
              title: "Schedule Order → Kahn DAG",
              note: "Zero cycles O(V+E)",
              isDirected: true,
              showWeights: false,
              nodes: [{ id: "A", x: 120, y: 155 }, { id: "B", x: 320, y: 80 }, { id: "C", x: 320, y: 230 }, { id: "D", x: 520, y: 155 }],
              edges: [{ id: "1", from: "A", to: "B" }, { id: "2", from: "A", to: "C" }, { id: "3", from: "B", to: "D" }, { id: "4", from: "C", to: "D" }],
              nodeStates: { A: "done", B: "active", C: "frontier", D: "idle" },
              edgeStates: { 1: "tree", 2: "tree" },
            },
            {
              title: "Negative Edge → Bellman-Ford",
              note: "V−1 passes O(V·E)",
              isDirected: true,
              showWeights: true,
              nodes: [{ id: "S", x: 115, y: 155 }, { id: "A", x: 345, y: 75 }, { id: "B", x: 345, y: 235 }],
              edges: [{ id: "1", from: "S", to: "A", weight: 5 }, { id: "2", from: "S", to: "B", weight: 2 }, { id: "3", from: "A", to: "B", weight: -4 }],
              nodeStates: { S: "done", A: "done", B: "done" },
              edgeStates: { 1: "tree", 3: "relaxed", 2: "rejected" },
            },
            {
              title: "Min Wire Grid → Kruskal MST",
              note: "V−1 edges O(E log E)",
              isDirected: false,
              showWeights: true,
              nodes: [{ id: "A", x: 150, y: 85 }, { id: "B", x: 480, y: 85 }, { id: "C", x: 480, y: 225 }, { id: "D", x: 150, y: 225 }],
              edges: [{ id: "1", from: "A", to: "B", weight: 1 }, { id: "2", from: "B", to: "C", weight: 2 }, { id: "3", from: "C", to: "D", weight: 3 }, { id: "4", from: "A", to: "C", weight: 7 }],
              nodeStates: { A: "done", B: "done", C: "done", D: "done" },
              edgeStates: { 1: "tree", 2: "tree", 3: "tree", 4: "rejected" },
            },
          ].map((card, i) => (
            <div key={i} className="rounded-2xl bg-slate-950 border border-slate-800 p-3 space-y-2">
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-bold text-cyan-300">{card.title}</span>
                <span className="text-[10px] font-mono text-emerald-300">{card.note}</span>
              </div>
              <StudyGraphSvg
                nodes={card.nodes}
                edges={card.edges}
                isDirected={card.isDirected}
                showWeights={card.showWeights}
                nodeStates={card.nodeStates}
                edgeStates={card.edgeStates}
                height={140}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Worked Pen & Paper Drills */}
      <section className="bg-gradient-to-br from-slate-900 to-amber-950/20 border border-amber-500/30 rounded-3xl p-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
          <PenTool className="w-6 h-6 text-amber-400" /> Pen &amp; Paper Exam Drills (With Visual Graphs &amp; Proofs)
        </h2>

        <div className="space-y-4">
          {DRILLS.map((d, idx) => {
            const isOpen = !!openDrills[idx];
            return (
              <div key={idx} className="rounded-2xl bg-slate-950 border border-slate-800 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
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

                <div className="lg:col-span-5">
                  <StudyGraphSvg
                    nodes={d.graph.nodes}
                    edges={d.graph.edges}
                    isDirected={d.graph.isDirected}
                    showWeights={d.graph.showWeights}
                    nodeStates={d.graph.nodeStates}
                    edgeStates={d.graph.edgeStates}
                    badges={d.graph.badges}
                    height={175}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </GraphTopicLayout>
  );
}
