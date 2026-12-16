import React from "react";

/**
 * Renders interactive graphical data representations (SVG bar/water charts,
 * spiral walk grids, transpose->rotate stages, border-flagged matrices,
 * interval number lines, Pascal triangle, directed graphs, and array cells)
 * synchronized cleanly with active dryRunStep.
 */
export default function GraphicalDataView({ problem, dryRunStep = 0 }) {
  const slug = problem.slug;
  const args = problem.testCases?.[0]?.args || [];
  const stepRow = problem.dryRun?.steps?.[dryRunStep] || [];
  const cols = problem.dryRun?.columns || [];

  const BAR_SLUGS = new Set([
    "best-time-to-buy-and-sell-stock",
    "container-with-most-water",
    "trapping-rain-water",
    "daily-temperatures",
    "largest-rectangle-in-histogram",
    "candy-distribution",
    "peak-index-mountain",
    "find-peak-element",
    "online-stock-span",
    "buildings-with-ocean-view",
    "visible-people-in-queue",
    "sum-of-subarray-minimums",
    "final-prices-discount-shop",
    "max-chunks-to-make-sorted-ii",
    "best-time-stock-cooldown",
    "best-time-stock-with-fee",
    "min-cost-climbing-stairs",
    "house-robber",
    "house-robber-circle-ii",
    "longest-increasing-subsequence",
  ]);

  const renderVisualBody = () => {
    // 1. Vertical Bar Charts (bars, trapped water, candy distribution, mountain peaks)
    if (BAR_SLUGS.has(slug) && Array.isArray(args[0])) {
      const vals = args[0].slice(0, 14);
      const maxVal = Math.max(1, ...vals);
      const barW = 28;
      const gap = 8;
      const svgW = Math.max(260, vals.length * (barW + gap) + 20);
      const svgH = 134;

      const trapped = slug === "trapping-rain-water"
        ? vals.map((h, i) => {
            const lm = Math.max(...vals.slice(0, i + 1));
            const rm = Math.max(...vals.slice(i));
            return Math.max(0, Math.min(lm, rm) - h);
          })
        : null;

      let candies = null;
      if (slug === "candy-distribution") {
        candies = new Array(vals.length).fill(1);
        for (let i = 1; i < vals.length; i++) if (vals[i] > vals[i - 1]) candies[i] = candies[i - 1] + 1;
        for (let i = vals.length - 2; i >= 0; i--) {
          if (vals[i] > vals[i + 1]) candies[i] = Math.max(candies[i], candies[i + 1] + 1);
        }
      }

      let oceanVisible = null;
      if (slug === "buildings-with-ocean-view") {
        oceanVisible = new Set();
        let maxR = -Infinity;
        for (let i = vals.length - 1; i >= 0; i--) {
          if (vals[i] > maxR) {
            oceanVisible.add(i);
            maxR = vals[i];
          }
        }
      }

      return (
        <div className="overflow-x-auto space-y-1.5">
          {slug === "buildings-with-ocean-view" && (
            <div className="flex items-center justify-between text-[10px] font-mono text-sky-300 px-1">
              <span>← Blocked views dimmed · Clear views lit</span>
              <span>Ocean →</span>
            </div>
          )}
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full max-w-full h-36 bg-slate-950/90 rounded-xl border border-slate-800/90 p-2">
            {vals.map((v, i) => {
              const h = Math.max(6, Math.round((Math.max(0, v) / maxVal) * 78));
              const x = 12 + i * (barW + gap);
              const y = 104 - h;
              const waterH = trapped ? Math.round((trapped[i] / maxVal) * 78) : 0;
              const barFill =
                slug === "buildings-with-ocean-view"
                  ? oceanVisible.has(i)
                    ? "#06b6d4"
                    : "#334155"
                  : slug === "best-time-to-buy-and-sell-stock"
                  ? "#10b981"
                  : slug === "candy-distribution"
                  ? "#f59e0b"
                  : "#6366f1";
              return (
                <g key={i}>
                  {waterH > 0 && (
                    <rect
                      x={x}
                      y={y - waterH}
                      width={barW}
                      height={waterH}
                      rx={3}
                      fill="rgba(56, 189, 248, 0.38)"
                      stroke="rgba(56, 189, 248, 0.75)"
                      strokeWidth="1"
                    />
                  )}
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx={4}
                    fill={barFill}
                    fillOpacity="0.85"
                  />
                  <text x={x + barW / 2} y={y - (waterH > 0 ? waterH : 0) - 5} textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                    {candies ? `${v} (${candies[i]}c)` : v}
                  </text>
                  <text x={x + barW / 2} y={120} textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">
                    [{i}]
                  </text>
                </g>
              );
            })}
            {arrowXs.map((ax, aIdx) => (
              <g key={`arrow-${aIdx}`}>
                <line
                  x1={mapX(ax)}
                  y1={4}
                  x2={mapX(ax)}
                  y2={svgH - 14}
                  stroke="#f43f5e"
                  strokeWidth="1.6"
                  strokeDasharray="4 2"
                />
                <text x={mapX(ax)} y={svgH - 4} textAnchor="middle" fill="#fda4af" fontSize="8.5" fontFamily="monospace">
                  ↑ x={ax}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    }

    // 2. Spiral Matrix — Interactive Clockwise Layer Highlighter!
    if (slug === "spiral-matrix" && Array.isArray(args[0]) && Array.isArray(args[0][0])) {
      const grid = args[0];
      // Map each cell in 3x3 grid to which spiral step visits it + order number
      const stepBuckets = {
        "0,0": { step: 0, order: 1, dir: "→" },
        "0,1": { step: 0, order: 2, dir: "→" },
        "0,2": { step: 0, order: 3, dir: "↓" },
        "1,2": { step: 1, order: 4, dir: "↓" },
        "2,2": { step: 1, order: 5, dir: "←" },
        "2,1": { step: 2, order: 6, dir: "←" },
        "2,0": { step: 2, order: 7, dir: "↑" },
        "1,0": { step: 3, order: 8, dir: "→" },
        "1,1": { step: 4, order: 9, dir: "●" },
      };
      const stepColors = [
        "bg-emerald-600/35 border-emerald-400 text-emerald-100",
        "bg-sky-600/35 border-sky-400 text-sky-100",
        "bg-amber-600/35 border-amber-400 text-amber-100",
        "bg-rose-600/35 border-rose-400 text-rose-100",
        "bg-cyan-500/40 border-cyan-300 text-white",
      ];

      return (
        <div className="p-3 bg-slate-950/90 rounded-xl border border-slate-800 space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono">
            {[
              { s: 0, lbl: "1. Top →", cls: "text-emerald-300" },
              { s: 1, lbl: "2. Right ↓", cls: "text-sky-300" },
              { s: 2, lbl: "3. Bottom ←", cls: "text-amber-300" },
              { s: 3, lbl: "4. Left ↑", cls: "text-rose-300" },
              { s: 4, lbl: "5. Center ●", cls: "text-cyan-300" },
            ].map((b) => (
              <span
                key={b.s}
                className={`px-2 py-0.5 rounded border ${
                  dryRunStep === b.s
                    ? "bg-slate-800 border-indigo-400 font-bold " + b.cls
                    : "bg-slate-900/60 border-slate-800 text-slate-500"
                }`}
              >
                {b.lbl}
              </span>
            ))}
          </div>

          <div className="flex justify-center">
            <div className="inline-grid gap-1.5" style={{ gridTemplateColumns: `repeat(${grid[0].length}, 56px)` }}>
              {grid.map((row, r) =>
                row.map((val, c) => {
                  const meta = stepBuckets[`${r},${c}`] || { step: 0, order: "", dir: "" };
                  const isActive = meta.step === dryRunStep;
                  const isVisited = meta.step < dryRunStep;
                  const cls = isActive
                    ? `${stepColors[meta.step]} ring-2 ring-white/60 scale-[1.03]`
                    : isVisited
                    ? "bg-indigo-950/50 border-indigo-500/40 text-indigo-200"
                    : "bg-slate-900 border-slate-800 text-slate-400";
                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`h-12 rounded-lg border flex flex-col items-center justify-center font-mono transition ${cls}`}
                    >
                      <div className="text-sm font-extrabold leading-none">{val}</div>
                      <div className="text-[9.5px] opacity-80 mt-0.5">
                        #{meta.order} {meta.dir}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      );
    }

    // 3. Rotate Image 90° — Shows Step-Synced Original -> Transpose -> Reversed Rows
    if (slug === "rotate-image-90") {
      const stages = [
        { title: "0. Input", m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] },
        { title: "1. Transpose", m: [[1, 4, 7], [2, 5, 8], [3, 6, 9]] },
        { title: "2. 90° CW", m: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
      ];
      return (
        <div className="grid grid-cols-3 gap-2 p-2.5 bg-slate-950/90 rounded-xl border border-slate-800 overflow-x-auto">
          {stages.map((st, sIdx) => {
            const active = dryRunStep === sIdx;
            return (
              <div
                key={sIdx}
                className={`rounded-lg p-2 border flex flex-col items-center gap-1.5 ${
                  active ? "bg-indigo-950/40 border-indigo-400" : "bg-slate-900/50 border-slate-800 opacity-80"
                }`}
              >
                <div className={`text-[10px] font-mono font-bold ${active ? "text-cyan-300" : "text-slate-400"}`}>
                  {st.title}
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {st.m.map((row, r) =>
                    row.map((cell, c) => (
                      <span
                        key={`${r}-${c}`}
                        className={`w-6 h-6 rounded border flex items-center justify-center font-mono text-[11px] font-bold ${
                          sIdx === 1 && r === c
                            ? "bg-amber-500/25 border-amber-400 text-amber-200"
                            : active
                            ? "bg-indigo-600/25 border-indigo-400/60 text-white"
                            : "bg-slate-900 border-slate-700 text-slate-300"
                        }`}
                      >
                        {cell}
                      </span>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    // 4. Interval Number-Line Timeline: Merge, Insert, Non-Overlapping, Balloons, Video Stitching
    if (
      slug === "merge-intervals" ||
      slug === "insert-interval" ||
      slug === "non-overlapping-intervals" ||
      slug === "min-arrows-burst-balloons" ||
      slug === "video-stitching-clips"
    ) {
      const list = Array.isArray(args[0]) ? args[0].slice(0, 8) : [];
      const extra = slug === "insert-interval" && Array.isArray(args[1]) ? [args[1]] : [];
      const allPts = [...list, ...extra].flat().filter((x) => Number.isFinite(x));
      const maxX = Math.max(10, ...allPts);
      const minX = Math.min(0, ...allPts);
      const span = Math.max(1, maxX - minX);
      const mapX = (v) => 20 + ((v - minX) / span) * 365;
      const rows = list.length + extra.length;
      const svgH = Math.max(96, rows * 20 + 30);

      // Compute optimal balloon arrow shots for Problem + Solution display
      const arrowXs = [];
      if (slug === "min-arrows-burst-balloons" && list.length > 0) {
        const sortedB = [...list].sort((a, b) => a[1] - b[1]);
        let ax = sortedB[0][1];
        arrowXs.push(ax);
        for (let k = 1; k < sortedB.length; k++) {
          if (sortedB[k][0] > ax) {
            ax = sortedB[k][1];
            arrowXs.push(ax);
          }
        }
      }

      return (
        <div className="overflow-x-auto">
          <svg viewBox={`0 0 420 ${svgH}`} className="w-full h-auto bg-slate-950/90 rounded-xl border border-slate-800/90 p-2">
            <line x1="20" y1={svgH - 18} x2="395" y2={svgH - 18} stroke="#334155" strokeWidth="1.5" />
            {list.map(([s, e], idx) => {
              const x1 = mapX(s), x2 = Math.max(x1 + 6, mapX(e));
              const y = 12 + idx * 18;
              return (
                <g key={idx}>
                  <rect x={x1} y={y} width={x2 - x1} height={11} rx={5} fill="#6366f1" fillOpacity="0.85" />
                  <text x={x2 + 5} y={y + 9} fill="#cbd5e1" fontSize="9" fontFamily="monospace">
                    [{s},{e}]
                  </text>
                </g>
              );
            })}
            {extra.map(([s, e], idx) => {
              const x1 = mapX(s), x2 = Math.max(x1 + 6, mapX(e));
              const y = 12 + (list.length + idx) * 18;
              return (
                <g key={`new-${idx}`}>
                  <rect x={x1} y={y} width={x2 - x1} height={11} rx={5} fill="#10b981" fillOpacity="0.9" stroke="#34d399" />
                  <text x={x2 + 5} y={y + 9} fill="#6ee7b7" fontSize="9" fontFamily="monospace">
                    NEW [{s},{e}]
                  </text>
                </g>
              );
            })}
            {arrowXs.map((ax, aIdx) => (
              <g key={`arrow-${aIdx}`}>
                <line
                  x1={mapX(ax)}
                  y1={4}
                  x2={mapX(ax)}
                  y2={svgH - 14}
                  stroke="#f43f5e"
                  strokeWidth="1.6"
                  strokeDasharray="4 2"
                />
                <text x={mapX(ax)} y={svgH - 4} textAnchor="middle" fill="#fda4af" fontSize="8.5" fontFamily="monospace">
                  ↑ x={ax}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );
    }

    // 5. Directed Graph & Cycle Visuals: Floyd Cycle & Course Schedule
    if (slug === "course-schedule-topological-sort" || slug === "find-duplicate-floyd-cycle") {
      const isFloyd = slug === "find-duplicate-floyd-cycle";
      const nodes = isFloyd ? [0, 1, 2, 3, 4] : [0, 1];
      const edges = isFloyd ? [[0, 1], [1, 3], [3, 2], [2, 4], [4, 2]] : [[0, 1]];
      const coords = isFloyd
        ? { 0: [45, 55], 1: [120, 55], 3: [195, 55], 2: [275, 32], 4: [350, 78] }
        : { 0: [120, 55], 1: [290, 55] };

      return (
        <svg viewBox="0 0 410 112" className="w-full h-28 bg-slate-950/90 rounded-xl border border-slate-800/90">
          <defs>
            <marker id="cnatArrow" markerWidth="6" markerHeight="6" refX="14" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#38bdf8" />
            </marker>
          </defs>
          {edges.map(([u, v], i) => {
            const [x1, y1] = coords[u] || [40, 55];
            const [x2, y2] = coords[v] || [140, 55];
            const isBack = u > v;
            return isBack ? (
              <path
                key={i}
                d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${y1 + 35} ${x2} ${y2}`}
                fill="none"
                stroke="#f43f5e"
                strokeWidth="1.8"
                strokeDasharray="4 2"
                markerEnd="url(#cnatArrow)"
              />
            ) : (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#38bdf8" strokeWidth="1.8" markerEnd="url(#cnatArrow)" />
            );
          })}
          {nodes.map((id) => {
            const [cx, cy] = coords[id] || [50, 55];
            const isDup = slug === "find-duplicate-floyd-cycle" && id === 2;
            return (
              <g key={id}>
                <circle cx={cx} cy={cy} r={14} fill={isDup ? "#f43f5e" : "#1e293b"} stroke={isDup ? "#fda4af" : "#6366f1"} strokeWidth="2" />
                <text x={cx} y={cy + 3.5} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  {id}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    // 6. Pascal's Triangle
    if (slug === "pascals-triangle") {
      const tri = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]].slice(0, Math.min(5, Number(args[0]) || 4));
      return (
        <div className="flex flex-col items-center gap-1.5 py-2.5 bg-slate-950/90 rounded-xl border border-slate-800">
          {tri.map((row, rIdx) => (
            <div key={rIdx} className="flex gap-1.5">
              {row.map((val, cIdx) => (
                <span
                  key={cIdx}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold border ${
                    cIdx === 0 || cIdx === row.length - 1
                      ? "bg-indigo-600/25 border-indigo-400/50 text-indigo-200"
                      : "bg-emerald-600/25 border-emerald-400/50 text-emerald-200"
                  }`}
                >
                  {val}
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    }

    // 7. Set Matrix Zeroes, Number of Islands & Search 2D Matrix
    if ((slug === "number-of-islands" || slug === "set-matrix-zeroes" || slug === "search-2d-matrix") && Array.isArray(args[0]) && Array.isArray(args[0][0])) {
      const grid = args[0];
      return (
        <div className="flex flex-col items-center gap-1.5 py-2.5 bg-slate-950/90 rounded-xl border border-slate-800 overflow-x-auto">
          <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${grid[0].length}, minmax(30px, 1fr))` }}>
            {grid.map((row, r) =>
              row.map((cell, c) => {
                const isIsland = slug === "number-of-islands";
                const isZeroMod = slug === "set-matrix-zeroes";
                const isZeroCell = isZeroMod && Number(cell) === 0;
                const isRay = isZeroMod && (r === 1 || c === 1) && dryRunStep >= 1;
                const isHeaderFlag = isZeroMod && ((r === 0 && c === 1) || (r === 1 && c === 0));
                const isTarget = slug === "search-2d-matrix" && Number(cell) === args[1];
                const cls = isIsland
                  ? cell === "1"
                    ? "bg-emerald-600/35 border-emerald-400 text-emerald-200"
                    : "bg-sky-950/50 border-sky-800/60 text-sky-400"
                  : isTarget
                  ? "bg-emerald-600/35 border-emerald-400 text-emerald-200 ring-1 ring-emerald-300"
                  : isZeroCell || isRay
                  ? "bg-rose-600/30 border-rose-400 text-rose-200"
                  : isHeaderFlag
                  ? "bg-amber-600/25 border-amber-400 text-amber-200"
                  : "bg-slate-900 border-slate-700 text-slate-200";
                return (
                  <div key={`${r}-${c}`} className={`w-8 h-8 rounded-md border flex items-center justify-center font-mono text-xs font-bold ${cls}`}>
                    {isZeroMod && isRay ? "0" : String(cell)}
                  </div>
                );
              })
            )}
          </div>
          {slug === "set-matrix-zeroes" && (
            <div className="text-[10px] font-mono text-slate-400">
              Row 0 &amp; Col 0 store markers -&gt; interior wipes zeroed cleanly
            </div>
          )}
        </div>
      );
    }

    // 8. Two Sorted Arrays (Median of Two Sorted Arrays)
    if (slug === "median-of-two-sorted-arrays" && Array.isArray(args[0]) && Array.isArray(args[1])) {
      return (
        <div className="space-y-2 p-3 bg-slate-950/90 rounded-xl border border-slate-800">
          {[
            { label: "nums1", arr: args[0], tone: "border-indigo-500/50 bg-indigo-950/40 text-indigo-200" },
            { label: "nums2", arr: args[1], tone: "border-cyan-500/50 bg-cyan-950/40 text-cyan-200" },
          ].map((row, rIdx) => (
            <div key={rIdx} className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono text-slate-400 w-12">{row.label}:</span>
              {row.arr.map((v, i) => (
                <span key={i} className={`px-2.5 py-1 rounded-lg border font-mono text-xs font-bold ${row.tone}`}>
                  {v}
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    }

    // 8B. Rotting Oranges BFS Grid & Maximal Binary Matrix Histogram
    if ((slug === "rotting-oranges-bfs-queue" || slug === "maximal-rectangle-binary-matrix") && Array.isArray(args[0]) && Array.isArray(args[0][0])) {
      const grid = args[0];
      const isRot = slug === "rotting-oranges-bfs-queue";
      return (
        <div className="flex flex-col items-center gap-2 py-2.5 px-3 bg-slate-950/90 rounded-xl border border-slate-800 overflow-x-auto">
          <div className="text-[10px] font-mono text-slate-400">
            {isRot ? "2 = Rotten Source · 1 = Fresh Orange · 0 = Empty" : "1 = Active Land Bar · 0 = Height Reset"}
          </div>
          <div className="inline-grid gap-1.5" style={{ gridTemplateColumns: `repeat(${grid[0].length}, minmax(30px, 1fr))` }}>
            {grid.map((row, r) =>
              row.map((cell, c) => {
                const val = String(cell);
                const cls = isRot
                  ? val === "2"
                    ? "bg-rose-600/35 border-rose-400 text-rose-200 ring-1 ring-rose-400/50"
                    : val === "1"
                    ? "bg-amber-500/25 border-amber-400 text-amber-200"
                    : "bg-slate-900 border-slate-800 text-slate-600"
                  : val === "1"
                  ? "bg-emerald-600/35 border-emerald-400 text-emerald-100"
                  : "bg-slate-900 border-slate-800 text-slate-600";
                return (
                  <div key={`${r}-${c}`} className={`w-8 h-8 rounded-md border flex items-center justify-center font-mono text-xs font-bold ${cls}`}>
                    {val}
                  </div>
                );
              })
            )}
          </div>
        </div>
      );
    }

    // 8C. Asteroid Collision Trajectory Strip
    if (slug === "asteroid-collision" && Array.isArray(args[0])) {
      return (
        <div className="p-3 bg-slate-950/90 rounded-xl border border-slate-800 flex flex-wrap items-center justify-center gap-2">
          {args[0].map((v, i) => {
            const right = v > 0;
            return (
              <div
                key={i}
                className={`px-2.5 py-1.5 rounded-xl border font-mono text-xs font-bold flex items-center gap-1 ${
                  right
                    ? "bg-cyan-600/25 border-cyan-400/60 text-cyan-200"
                    : "bg-rose-600/25 border-rose-400/60 text-rose-200"
                }`}
              >
                <span>{Math.abs(v)}</span>
                <span className="text-[11px]">{right ? "→" : "←"}</span>
              </div>
            );
          })}
        </div>
      );
    }

    // 8D. DP & Greedy Visualizers (Unique Paths, Weighted/Falling/Dungeon Grids, Triangle DP, Jumps, Gas Station, Paint House)
    if (slug === "unique-paths-grid" && Number.isInteger(args[0]) && Number.isInteger(args[1])) {
      const m = Math.min(4, args[0]), n = Math.min(7, args[1]);
      const grid = Array.from({ length: m }, (_, r) =>
        Array.from({ length: n }, (_, c) => (r === 0 || c === 0 ? 1 : 0))
      );
      for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) grid[r][c] = grid[r - 1][c] + grid[r][c - 1];
      return (
        <div className="flex flex-col items-center gap-1.5 py-2.5 bg-slate-950/90 rounded-xl border border-slate-800 overflow-x-auto">
          <div className="text-[10px] font-mono text-cyan-300">Solution DP Matrix (Path Counts Top-Left → Bottom-Right)</div>
          <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, minmax(34px, 1fr))` }}>
            {grid.map((row, r) =>
              row.map((val, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`h-8 rounded-md border flex items-center justify-center font-mono text-xs font-bold ${
                    r === m - 1 && c === n - 1
                      ? "bg-emerald-600/35 border-emerald-400 text-emerald-100"
                      : r === 0 || c === 0
                      ? "bg-indigo-950/50 border-indigo-500/40 text-indigo-200"
                      : "bg-slate-900 border-slate-700 text-cyan-200"
                  }`}
                >
                  {val}
                </div>
              ))
            )}
          </div>
        </div>
      );
    }

    if (
      (slug === "unique-paths-with-obstacles" ||
        slug === "minimum-path-sum-grid" ||
        slug === "minimum-falling-path-sum" ||
        slug === "maximal-square-area" ||
        slug === "dungeon-game-reverse-dp") &&
      Array.isArray(args[0]) &&
      Array.isArray(args[0][0])
    ) {
      const grid = args[0];
      const R = grid.length, C = grid[0].length;
      let dpGrid = null;
      if (slug === "minimum-path-sum-grid") {
        dpGrid = grid.map((r) => [...r]);
        for (let c = 1; c < C; c++) dpGrid[0][c] += dpGrid[0][c - 1];
        for (let r = 1; r < R; r++) {
          dpGrid[r][0] += dpGrid[r - 1][0];
          for (let c = 1; c < C; c++) dpGrid[r][c] += Math.min(dpGrid[r - 1][c], dpGrid[r][c - 1]);
        }
      } else if (slug === "dungeon-game-reverse-dp") {
        dpGrid = Array.from({ length: R }, () => new Array(C).fill(1));
        for (let r = R - 1; r >= 0; r--) {
          for (let c = C - 1; c >= 0; c--) {
            const nxt = r === R - 1 && c === C - 1 ? 1 : Math.min(r + 1 < R ? dpGrid[r + 1][c] : Infinity, c + 1 < C ? dpGrid[r][c + 1] : Infinity);
            dpGrid[r][c] = Math.max(1, nxt - grid[r][c]);
          }
        }
      }
      return (
        <div className="flex flex-col items-center gap-2 py-2.5 px-3 bg-slate-950/90 rounded-xl border border-slate-800 overflow-x-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="space-y-1 text-center">
              <div className="text-[10px] font-mono text-slate-400">Problem Input Grid</div>
              <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${C}, minmax(34px, 1fr))` }}>
                {grid.map((row, r) =>
                  row.map((val, c) => {
                    const isObs = slug === "unique-paths-with-obstacles" && val === 1;
                    const isNeg = slug === "dungeon-game-reverse-dp" && val < 0;
                    const isOne = slug === "maximal-square-area" && String(val) === "1";
                    const cls = isObs || isNeg
                      ? "bg-rose-600/30 border-rose-400 text-rose-200"
                      : isOne || (slug === "dungeon-game-reverse-dp" && val > 0)
                      ? "bg-emerald-600/25 border-emerald-400/60 text-emerald-200"
                      : "bg-slate-900 border-slate-700 text-slate-200";
                    return (
                      <div key={`${r}-${c}`} className={`h-8 px-1.5 rounded-md border flex items-center justify-center font-mono text-xs font-bold ${cls}`}>
                        {val}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
            {dpGrid && (
              <div className="space-y-1 text-center">
                <div className="text-[10px] font-mono text-cyan-300">
                  {slug === "dungeon-game-reverse-dp" ? "Solution Reverse Min-HP DP" : "Solution Path-Sum DP"}
                </div>
                <div className="inline-grid gap-1" style={{ gridTemplateColumns: `repeat(${C}, minmax(34px, 1fr))` }}>
                  {dpGrid.map((row, r) =>
                    row.map((val, c) => (
                      <div key={`dp-${r}-${c}`} className="h-8 px-1.5 rounded-md border bg-indigo-950/50 border-indigo-400/60 text-cyan-200 flex items-center justify-center font-mono text-xs font-bold">
                        {val}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (slug === "triangle-minimum-path-sum" && Array.isArray(args[0])) {
      const tri = args[0].slice(0, 5);
      return (
        <div className="flex flex-col items-center gap-1.5 py-2.5 bg-slate-950/90 rounded-xl border border-slate-800">
          <div className="text-[10px] font-mono text-amber-300">Triangle Hierarchy (Bottom-Up Collapse DP)</div>
          {tri.map((row, r) => (
            <div key={r} className="flex gap-1.5">
              {row.map((v, c) => (
                <span key={c} className="w-8 h-7 rounded-lg bg-indigo-600/25 border border-indigo-400/50 text-indigo-100 flex items-center justify-center font-mono text-xs font-bold">
                  {v}
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    }

    if ((slug === "jump-game-reach-end" || slug === "jump-game-ii-min-jumps") && Array.isArray(args[0])) {
      const arr = args[0].slice(0, 10);
      return (
        <div className="p-3 bg-slate-950/90 rounded-xl border border-slate-800 space-y-2 overflow-x-auto">
          <div className="text-[10px] font-mono text-cyan-300">Jump Horizon Reach ([i → i + nums[i]])</div>
          <div className="flex flex-wrap gap-2">
            {arr.map((jump, idx) => {
              const dest = Math.min(arr.length - 1, idx + jump);
              return (
                <div key={idx} className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 flex flex-col items-center font-mono">
                  <span className="text-xs font-bold text-white">{jump}</span>
                  <span className="text-[9.5px] text-emerald-300">→ [{dest}]</span>
                  <span className="text-[9px] text-slate-500">idx {idx}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (slug === "gas-station-circuit" && Array.isArray(args[0]) && Array.isArray(args[1])) {
      const gas = args[0].slice(0, 8), cost = args[1].slice(0, 8);
      return (
        <div className="p-3 bg-slate-950/90 rounded-xl border border-slate-800 space-y-1.5 overflow-x-auto">
          <div className="text-[10px] font-mono text-slate-400">Circular Route Net Fuel Delta (gas[i] - cost[i])</div>
          <div className="flex flex-wrap gap-2">
            {gas.map((g, i) => {
              const net = g - cost[i];
              return (
                <div key={i} className={`rounded-lg border px-2.5 py-1.5 font-mono text-center ${net >= 0 ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-200" : "bg-rose-950/40 border-rose-500/50 text-rose-200"}`}>
                  <div className="text-xs font-bold">{net >= 0 ? `+${net}` : net}</div>
                  <div className="text-[9px] text-slate-400">{g}-{cost[i]} @#{i}</div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (slug === "paint-house-min-cost" && Array.isArray(args[0])) {
      const colors = ["bg-rose-600/25 border-rose-400 text-rose-200", "bg-sky-600/25 border-sky-400 text-sky-200", "bg-emerald-600/25 border-emerald-400 text-emerald-200"];
      const labels = ["Red", "Blue", "Green"];
      return (
        <div className="p-3 bg-slate-950/90 rounded-xl border border-slate-800 space-y-1.5">
          <div className="text-[10px] font-mono text-slate-400">House Painting Cost Matrix (R · B · G)</div>
          <div className="space-y-1.5">
            {args[0].slice(0, 5).map((row, hIdx) => (
              <div key={hIdx} className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-slate-400 w-14">House {hIdx}:</span>
                {row.map((val, cIdx) => (
                  <span key={cIdx} className={`px-2.5 py-1 rounded-md border font-mono text-xs font-bold ${colors[cIdx]}`}>
                    {labels[cIdx]} {val}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 9. Default Indexed Array / Char Tiles
    const rawPrimary = Array.isArray(args[0])
      ? args[0]
      : typeof args[0] === "string"
      ? args[0].split("").slice(0, 16)
      : Array.isArray(args[1])
      ? args[1]
      : null;

    if (rawPrimary && rawPrimary.length > 0) {
      return (
        <div className="p-3 bg-slate-950/90 rounded-xl border border-slate-800 overflow-x-auto">
          <div className="flex flex-wrap gap-1.5">
            {rawPrimary.slice(0, 16).map((item, idx) => {
              let tone = "bg-slate-900 border-slate-700 text-slate-100";
              if (slug === "sort-colors-dutch-national-flag") {
                tone =
                  item === 0
                    ? "bg-rose-600/30 border-rose-400 text-rose-200"
                    : item === 1
                    ? "bg-slate-200/15 border-slate-300 text-white"
                    : "bg-sky-600/30 border-sky-400 text-sky-200";
              } else if (slug === "contiguous-binary-array-zero-one" || slug === "longest-ones-flip-k" || slug === "binary-subarrays-sum-goal") {
                tone =
                  item === 1
                    ? "bg-emerald-600/25 border-emerald-500/60 text-emerald-200"
                    : "bg-amber-600/20 border-amber-500/50 text-amber-200";
              }
              const display = Array.isArray(item) ? JSON.stringify(item) : String(item);
              return (
                <div key={idx} className="flex flex-col items-center gap-0.5">
                  <div className={`min-w-[32px] px-2 py-1 rounded-lg border font-mono text-xs font-bold text-center ${tone}`}>
                    {display}
                  </div>
                  <span className="text-[9.5px] font-mono text-slate-500">[{idx}]</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return null;
  };

  // Extract live stack / queue / dp / greedy state banner
  const liveStructureIdx =
    problem.moduleSlug?.startsWith("011_003") || problem.moduleSlug?.startsWith("011_004")
      ? cols.findIndex((c) => /stack|queue|deque|ring|buf|view|dp|hold|rest|cash|farthest|removed|arrows|best/i.test(String(c)))
      : -1;
  const liveStructureVal = liveStructureIdx >= 0 ? stepRow[liveStructureIdx] : null;
  const isQueueCol = liveStructureIdx >= 0 && /queue|deque|ring|buf/i.test(String(cols[liveStructureIdx]));
  const isDpMod = problem.moduleSlug?.startsWith("011_004");

  return (
    <div className="rounded-xl bg-slate-950/70 border border-slate-800/90 p-3 space-y-2.5">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="text-indigo-300 font-bold uppercase tracking-wider">
          Graphical Data &amp; Live Step Snapshot
        </span>
        <span className="text-slate-400">Step {dryRunStep + 1} State View</span>
      </div>

      {renderVisualBody()}

      {liveStructureVal && (
        <div className="rounded-lg bg-slate-900/90 border border-indigo-500/35 px-3 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-300 font-bold">
            {isDpMod
              ? `Live Solution DP / Greedy State (${cols[liveStructureIdx]})`
              : isQueueCol
              ? "FIFO Queue / Deque (Front → Rear)"
              : "LIFO Stack (Bottom → Top)"}
          </span>
          <span className="text-xs font-mono font-bold text-emerald-300">{liveStructureVal}</span>
        </div>
      )}

      {stepRow.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-1">
          {stepRow.map((val, idx) => (
            <div key={idx} className="rounded-lg bg-indigo-950/35 border border-indigo-500/30 px-2.5 py-1.5">
              <div className="text-[10px] font-mono text-slate-400 truncate">{cols[idx] || `Field ${idx + 1}`}</div>
              <div className="text-xs font-mono font-bold text-cyan-200 truncate" title={val}>
                {val}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
