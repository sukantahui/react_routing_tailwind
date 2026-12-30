/* eslint-disable react-refresh/only-export-components */
// Shared SVG renderer, interactive navigation, and clean chapter layout helpers
// for DSA Segment 2 Module 4: Complete Graph Theory & Algorithms Mastery

import React, { useId } from "react";
import { Link } from "react-router-dom";
import Teacher from "../../../../../common/TeacherSukantaHui";
import FAQTemplate from "../../../../../common/FAQTemplate";
import PlainTextPrint from "../../../../../common/PlainTextPrint";
import EditableCCodeBlock from "../../../../../common/EditableCCodeBlock";
import { GRAPH_RICH_LESSONS } from "./graphRichLessons";
import { Compass, Sparkles, Terminal, BookOpen, ShieldCheck, Table2 } from "lucide-react";

export const GRAPH_CHAPTERS = [
  { idx: 0, label: "0: Foundations & Types" },
  { idx: 1, label: "1: Matrix, Adj List & Edge List" },
  { idx: 2, label: "2: BFS Traversal & Levels" },
  { idx: 3, label: "3: DFS & Edge Types" },
  { idx: 4, label: "4: Cycles & Bipartite" },
  { idx: 5, label: "5: DAG & Topological Sort" },
  { idx: 6, label: "6: Dijkstra vs Bellman-Ford" },
  { idx: 7, label: "7: Floyd-Warshall APSP" },
  { idx: 8, label: "8: Kruskal & Prim MST" },
  { idx: 9, label: "9: Exam Lab & Decision Matrix" },
  { idx: 10, label: "10: Components & Flood Fill" },
  { idx: 11, label: "11: DAG Shortest & Longest Path" },
  { idx: 12, label: "12: Tarjan Bridges & Cut Nodes" },
  { idx: 13, label: "13: SCC (Kosaraju & Tarjan)" },
  { idx: 14, label: "14: Eulerian vs Hamiltonian" },
  { idx: 15, label: "15: Max-Flow & Min-Cut" },
];

export function GraphModuleNav({ current }) {
  return (
    <div className="space-y-3 pt-2">
      <div className="flex flex-wrap gap-1.5">
        {GRAPH_CHAPTERS.map((ch) =>
          ch.idx === current ? (
            <span
              key={ch.idx}
              className="px-2.5 py-1.5 rounded-xl bg-cyan-600 text-white text-xs font-bold shadow"
            >
              {ch.label}
            </span>
          ) : (
            <Link
              key={ch.idx}
              to={`/dsa/topic/002_004_graphs-complete-guide-and-algorithms/${ch.idx}`}
              className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium transition"
            >
              {ch.label}
            </Link>
          )
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          to="/tools/graph-algorithm-visualizer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-400/40 text-cyan-200 hover:text-white text-xs font-bold transition"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          Open Full Interactive Graph Algorithm Visualizer &amp; Rule Studio →
        </Link>
      </div>
    </div>
  );
}

const NODE_COLORS = {
  idle: { fill: "#0f172a", stroke: "#475569", text: "#e2e8f0" },
  frontier: { fill: "#083344", stroke: "#22d3ee", text: "#cffafe" },
  active: { fill: "#451a03", stroke: "#fbbf24", text: "#fef3c7" },
  done: { fill: "#064e3b", stroke: "#34d399", text: "#d1fae5" },
  conflict: { fill: "#881337", stroke: "#fb7185", text: "#ffe4e6" },
  teamA: { fill: "#0c4a6e", stroke: "#38bdf8", text: "#e0f2fe" },
  teamB: { fill: "#78350f", stroke: "#f59e0b", text: "#fef3c7" },
};

const EDGE_COLORS = {
  idle: { stroke: "#475569", width: 2.2, dash: undefined, opacity: 0.85 },
  active: { stroke: "#fbbf24", width: 3.6, dash: "6 4", opacity: 1 },
  tree: { stroke: "#10b981", width: 4.2, dash: undefined, opacity: 1 },
  relaxed: { stroke: "#22d3ee", width: 3.8, dash: undefined, opacity: 1 },
  rejected: { stroke: "#64748b", width: 1.5, dash: "4 4", opacity: 0.45 },
  conflict: { stroke: "#f43f5e", width: 4.2, dash: undefined, opacity: 1 },
};

export function StudyGraphSvg({
  nodes = [],
  edges = [],
  isDirected = false,
  nodeStates = {},
  edgeStates = {},
  badges = {},
  showWeights = true,
  onEdgeClick,
  onNodeClick,
  height = 290,
}) {
  const uid = useId().replace(/:/g, "");
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden">
      <svg viewBox="0 0 640 310" style={{ height }} className="w-full select-none">
        <defs>
          {Object.entries(EDGE_COLORS).map(([k, v]) => (
            <marker
              key={k}
              id={`sg-arrow-${uid}-${k}`}
              markerWidth="8"
              markerHeight="8"
              refX="23"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 8 3.5, 0 7" fill={v.stroke} />
            </marker>
          ))}
        </defs>

        <pattern id={`sg-grid-${uid}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1e293b" strokeWidth="0.6" opacity="0.5" />
        </pattern>
        <rect width="640" height="310" fill={`url(#sg-grid-${uid})`} />

        {edges.map((e, idx) => {
          const u = nodeMap[e.from];
          const v = nodeMap[e.to];
          if (!u || !v) return null;

          const eid = e.id || `${e.from}-${e.to}-${idx}`;
          const stKey = edgeStates[eid] || edgeStates[`${e.from}->${e.to}`] || "idle";
          const st = EDGE_COLORS[stKey] || EDGE_COLORS.idle;
          const edgeDirected = e.directed !== undefined ? e.directed : isDirected;

          let pathD = "";
          let lx = u.x;
          let ly = u.y;

          if (e.from === e.to) {
            // Draw self-loop arc cleanly above the vertex
            pathD = `M ${u.x - 10} ${u.y - 16} C ${u.x - 32} ${u.y - 62}, ${u.x + 32} ${u.y - 62}, ${u.x + 10} ${u.y - 16}`;
            lx = u.x;
            ly = u.y - 52;
          } else {
            const hasReverse =
              edgeDirected &&
              edges.some((other) => other.from === e.to && other.to === e.from && other !== e);
            const dx = v.x - u.x;
            const dy = v.y - u.y;
            const dist = Math.hypot(dx, dy) || 1;
            const nx = -dy / dist;
            const ny = dx / dist;
            const off = typeof e.curve === "number" ? e.curve : hasReverse ? 20 : 0;
            const cx = (u.x + v.x) / 2 + nx * off;
            const cy = (u.y + v.y) / 2 + ny * off;
            pathD = off !== 0 ? `M ${u.x} ${u.y} Q ${cx} ${cy} ${v.x} ${v.y}` : `M ${u.x} ${u.y} L ${v.x} ${v.y}`;
            lx = off !== 0 ? (u.x + 2 * cx + v.x) / 4 : (u.x + v.x) / 2;
            ly = off !== 0 ? (u.y + 2 * cy + v.y) / 4 : (u.y + v.y) / 2;
          }

          return (
            <g
              key={eid}
              onClick={() => onEdgeClick?.(e)}
              className={onEdgeClick ? "cursor-pointer" : undefined}
            >
              <path
                d={pathD}
                fill="none"
                stroke={st.stroke}
                strokeWidth={st.width}
                strokeDasharray={st.dash}
                opacity={st.opacity}
                markerEnd={edgeDirected && e.from !== e.to ? `url(#sg-arrow-${uid}-${stKey})` : undefined}
              />
              {showWeights && e.weight !== undefined && (() => {
                const wStr = String(e.weight);
                const pillW = Math.max(26, wStr.length * 7 + 8);
                return (
                  <g transform={`translate(${lx}, ${ly})`}>
                    <rect
                      x={-pillW / 2}
                      y="-9"
                      width={pillW}
                      height="18"
                      rx="5"
                      fill={Number(e.weight) < 0 ? "#4c0519" : "#0f172a"}
                      stroke={st.stroke}
                      strokeWidth="1.1"
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={Number(e.weight) < 0 ? "#fda4af" : "#f8fafc"}
                      fontSize="10.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {e.weight}
                    </text>
                  </g>
                );
              })()}
            </g>
          );
        })}

        {nodes.map((n) => {
          const stKey = nodeStates[n.id] || "idle";
          const st = NODE_COLORS[stKey] || NODE_COLORS.idle;
          const b = badges[n.id];

          return (
            <g
              key={n.id}
              transform={`translate(${n.x}, ${n.y})`}
              onClick={() => onNodeClick?.(n)}
              className={onNodeClick ? "cursor-pointer" : undefined}
            >
              <circle r="19" fill={st.fill} stroke={st.stroke} strokeWidth="2.6" />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fill={st.text}
                fontSize="13.5"
                fontWeight="800"
                fontFamily="monospace"
              >
                {n.label || n.id}
              </text>
              {b !== undefined && (
                <g transform="translate(0, -29)">
                  <rect
                    x="-27"
                    y="-9"
                    width="54"
                    height="16"
                    rx="5"
                    fill="#020617"
                    stroke={st.stroke}
                    strokeWidth="1"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#f8fafc"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {b}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function GraphTopicLayout({
  topicNumber,
  badgeText,
  title,
  highlightWord,
  subtitle,
  children,
  codeTitle,
  cCode,
  faqTitle,
  faqSubtitle,
  questions,
  noteTitle,
  noteText,
  noteFileName,
  teacherTopic,
  mentorAdvice,
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-10 space-y-10">
      <header className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/50 border border-cyan-500/30 p-6 sm:p-9 shadow-2xl space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-bold">
            SEGMENT 2 · GRAPH MASTERY · TOPIC {topicNumber}
          </span>
          <span className="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/40 text-indigo-300 font-bold">
            {badgeText}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          {title} {highlightWord && <span className="text-cyan-400">{highlightWord}</span>}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">{subtitle}</p>

        <GraphModuleNav current={topicNumber} />
      </header>

      <main className="max-w-6xl mx-auto space-y-10">
        {children}

        {GRAPH_RICH_LESSONS[topicNumber] && (() => {
          const lesson = GRAPH_RICH_LESSONS[topicNumber];
          return (
            <section className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-950/35 border border-indigo-500/30 p-6 space-y-2 shadow-xl">
                  <h3 className="text-base sm:text-lg font-extrabold text-indigo-300 flex items-center gap-2">
                    <BookOpen className="w-5 h-5" /> {lesson.analogyTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{lesson.analogy}</p>
                </div>

                <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-emerald-950/35 border border-emerald-500/30 p-6 space-y-2 shadow-xl">
                  <h3 className="text-base sm:text-lg font-extrabold text-emerald-300 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5" /> {lesson.whyRuleTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{lesson.whyRule}</p>
                </div>
              </div>

              <div className="rounded-3xl bg-slate-900/85 border border-cyan-500/30 p-6 space-y-3 shadow-xl overflow-x-auto">
                <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                  <Table2 className="w-5 h-5 text-cyan-400" /> {lesson.traceTitle}
                </h3>
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-cyan-300 border-b border-slate-800">
                      {lesson.traceCols.map((col, idx) => (
                        <th key={idx} className="p-2.5 whitespace-nowrap">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {lesson.traceRows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-slate-800/80 text-slate-200 hover:bg-slate-950/60">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`p-2.5 ${cIdx === 0 ? "font-mono font-bold text-amber-300 whitespace-nowrap" : ""}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })()}
      </main>

      {cCode && (
        <section className="max-w-6xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-cyan-400 flex items-center gap-2">
            <Terminal className="w-5 h-5" /> {codeTitle}
          </h2>
          <EditableCCodeBlock code={cCode} initialCode={cCode} title={codeTitle} />
        </section>
      )}

      {questions?.length > 0 && (
        <section className="max-w-6xl mx-auto">
          <FAQTemplate title={faqTitle} subtitle={faqSubtitle} questions={questions} />
        </section>
      )}

      {noteText && (
        <section className="max-w-6xl mx-auto">
          <PlainTextPrint
            content={noteText}
            title={noteTitle}
            downloadFileName={noteFileName}
          />
        </section>
      )}

      <section className="max-w-6xl mx-auto">
        <Teacher topicName={teacherTopic} mentorAdvice={mentorAdvice} />
      </section>
    </div>
  );
}

export function RuleBanner({ rules = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {rules.map((r, i) => (
        <div
          key={i}
          className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-1.5"
        >
          <div className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>RULE {i + 1}: {r.title}</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{r.detail}</p>
        </div>
      ))}
    </div>
  );
}
