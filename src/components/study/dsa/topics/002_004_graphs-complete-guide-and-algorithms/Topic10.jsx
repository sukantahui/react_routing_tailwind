import React, { useMemo, useState } from "react";
import { GraphTopicLayout, RuleBanner, StudyGraphSvg } from "./graphShared";
import { TOPIC_DATA_PART3 } from "./graphCurriculumDataPart3";
import { Grid, RotateCcw } from "lucide-react";

const INITIAL_GRID = [
  [1, 1, 0, 0, 0, 1],
  [1, 0, 0, 1, 1, 0],
  [0, 0, 1, 0, 1, 0],
  [1, 0, 0, 1, 1, 0],
];

const PALETTE = [
  "bg-cyan-500/80 border-cyan-300 text-slate-950",
  "bg-emerald-500/80 border-emerald-300 text-slate-950",
  "bg-amber-400/90 border-amber-200 text-slate-950",
  "bg-violet-400/85 border-violet-200 text-slate-950",
  "bg-rose-400/85 border-rose-200 text-slate-950",
];

export default function Topic10() {
  const [grid, setGrid] = useState(INITIAL_GRID);
  const [connectivity, setConnectivity] = useState(4); // 4 | 8
  const data = TOPIC_DATA_PART3[10];

  const { compMap, components } = useMemo(() => {
    const R = grid.length;
    const C = grid[0].length;
    const map = Array.from({ length: R }, () => Array(C).fill(0));
    const dirs4 = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const dirs8 = [...dirs4, [-1, -1], [-1, 1], [1, -1], [1, 1]];
    const dirs = connectivity === 8 ? dirs8 : dirs4;

    let id = 0;
    const summary = [];
    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (grid[r][c] === 1 && map[r][c] === 0) {
          id++;
          let count = 0;
          const q = [[r, c]];
          map[r][c] = id;
          while (q.length > 0) {
            const [cr, cc] = q.shift();
            count++;
            for (const [dr, dc] of dirs) {
              const nr = cr + dr;
              const nc = cc + dc;
              if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1 && map[nr][nc] === 0) {
                map[nr][nc] = id;
                q.push([nr, nc]);
              }
            }
          }
          summary.push({ id, cells: count, start: `(${r},${c})` });
        }
      }
    }
    return { compMap: map, components: summary };
  }, [grid, connectivity]);

  const toggleCell = (r, c) => {
    setGrid((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((v, ci) => (ci === c ? (v === 1 ? 0 : 1) : v)) : row
      )
    );
  };

  return (
    <GraphTopicLayout
      topicNumber={10}
      badgeText="CONNECTED COMPONENTS · FLOOD FILL · IMPLICIT GRID GRAPHS"
      title="Connected Components,"
      highlightWord="Flood Fill & Implicit Grids"
      subtitle="Master outer component driver loops, O(1)-neighbor (dr, dc) implicit grid modeling without Adjacency Matrices, and Multi-Source BFS waves in linear O(R × C) time."
      codeTitle={data.codeTitle}
      cCode={data.cCode}
      faqTitle="Topic 10 Mastery Check (8 Questions)"
      faqSubtitle="Test outer driver loops, implicit grid memory savings, and 4-way vs 8-way islands"
      questions={data.questions}
      noteTitle={data.noteTitle}
      noteText={data.noteText}
      noteFileName="Graph_Topic10_ConnectedComponents_FloodFill.txt"
      teacherTopic="Connected Components & Flood Fill"
      mentorAdvice="Always click any cell below and switch between 4-Way and 8-Way connectivity! Notice how diagonally adjacent cells merge islands under 8-Way but stay split under 4-Way."
    >
      <RuleBanner
        rules={[
          { title: "Outer Driver Loop", detail: "Single bfs(0) misses islands! Wrap traversal in `for(i=0..V-1) if(!vis[i]) comp++`." },
          { title: "No Adjacency Matrix on Grids", detail: "Compute `nr = r + dr[d]`, `nc = c + dc[d]` dynamically in O(1) extra space." },
          { title: "4-Way vs 8-Way & Multi-Source", detail: "Enqueuing ALL simultaneous starting sources at t=0 solves nearest-source grids in 1 BFS pass." },
        ]}
      />

      <section className="bg-slate-900/80 border border-cyan-500/30 rounded-3xl p-6 space-y-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Grid className="w-6 h-6 text-cyan-400" /> Interactive Flood-Fill &amp; Island Counter Lab
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setConnectivity(4)}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                connectivity === 4 ? "bg-cyan-500 text-slate-950 border-cyan-400" : "bg-slate-950 border-slate-800 text-slate-300"
              }`}
            >
              4-Directional (N/S/E/W)
            </button>
            <button
              type="button"
              onClick={() => setConnectivity(8)}
              className={`px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
                connectivity === 8 ? "bg-emerald-500 text-slate-950 border-emerald-400" : "bg-slate-950 border-slate-800 text-slate-300"
              }`}
            >
              8-Directional (+ Diagonals)
            </button>
            <button
              type="button"
              onClick={() => setGrid(INITIAL_GRID)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold cursor-pointer inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Grid
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          Click any cell to toggle between <strong className="text-cyan-300">Land (1)</strong> and <strong className="text-slate-300">Water (0)</strong>. Flood Fill colors each discovered Connected Component immediately:
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 flex flex-col items-center gap-2">
            {grid.map((row, r) => (
              <div key={r} className="flex gap-2">
                {row.map((val, c) => {
                  const cid = compMap[r][c];
                  const cls =
                    val === 0
                      ? "bg-slate-900 border-slate-800 text-slate-600"
                      : PALETTE[(cid - 1) % PALETTE.length];
                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      onClick={() => toggleCell(r, c)}
                      className={`w-12 h-12 rounded-xl border-2 font-mono text-xs font-extrabold transition cursor-pointer flex flex-col items-center justify-center ${cls}`}
                    >
                      <span>{val === 1 ? `C#${cid}` : "0"}</span>
                      <span className="text-[9px] opacity-75">({r},{c})</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-white">Discovered Islands ({connectivity}-Way)</span>
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold">
                Total = {components.length}
              </span>
            </div>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {components.length === 0 ? (
                <p className="text-xs text-slate-500">All water (0 connected land components).</p>
              ) : (
                components.map((cp) => (
                  <div key={cp.id} className="flex items-center justify-between rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs font-mono">
                    <span className="text-cyan-300 font-bold">Component #{cp.id}</span>
                    <span className="text-slate-400">seed {cp.start}</span>
                    <span className="text-emerald-300 font-bold">{cp.cells} cells</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Graphical View: Disjoint Connected Components Discovered by Outer Driver Loop */}
      <section className="rounded-3xl bg-slate-900/80 border border-emerald-500/30 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-bold text-white">
            Visual Graph Model: 3 Disjoint Connected Components Discovered by Outer Loop
          </h3>
          <span className="text-xs font-mono text-emerald-300">for (v = 0..V-1) if (!vis[v]) &#123; comp++; bfs(v); &#125;</span>
        </div>
        <StudyGraphSvg
          nodes={[
            { id: "A", x: 100, y: 100 },
            { id: "B", x: 185, y: 215 },
            { id: "C", x: 310, y: 85 },
            { id: "D", x: 405, y: 195 },
            { id: "E", x: 295, y: 240 },
            { id: "F", x: 540, y: 155 },
          ]}
          edges={[
            { id: "g1", from: "A", to: "B" },
            { id: "g2", from: "C", to: "D" },
            { id: "g3", from: "D", to: "E" },
            { id: "g4", from: "C", to: "E" },
          ]}
          showWeights={false}
          nodeStates={{ A: "done", B: "done", C: "frontier", D: "frontier", E: "frontier", F: "active" }}
          edgeStates={{ g1: "tree", g2: "relaxed", g3: "relaxed", g4: "relaxed" }}
          badges={{ A: "C#1", B: "C#1", C: "C#2", D: "C#2", E: "C#2", F: "C#3 (iso)" }}
          height={215}
        />
      </section>
    </GraphTopicLayout>
  );
}
