import React, { useState } from "react";
import clsx from "clsx";

function StudioRichText({ text }) {
  if (typeof text !== "string" || (!text.includes("**") && !text.includes("`"))) {
    return text;
  }
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/70 text-cyan-300 font-mono text-[0.9em]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

// ---------- Mode 1: Interactive Epsilon & MinPts Core / Border / Noise Geometry ----------
// 11 2D points in logical [0..10] coordinate space (SVG scales cleanly x24)
const SAMPLE_POINTS = [
  { id: "A", x: 2.2, y: 4.5 },
  { id: "B", x: 3.1, y: 5.0 },
  { id: "C", x: 3.4, y: 3.8 },
  { id: "D", x: 2.0, y: 3.3 },
  { id: "E", x: 4.6, y: 4.4 }, // Border bridge near cluster 1
  { id: "F", x: 7.4, y: 6.5 },
  { id: "G", x: 8.2, y: 7.1 },
  { id: "H", x: 7.8, y: 5.6 },
  { id: "I", x: 8.8, y: 6.0 },
  { id: "J", x: 5.8, y: 1.8 }, // Isolated Noise
  { id: "K", x: 1.2, y: 8.2 }  // Isolated Noise
];

function classifyPoints(eps, minPts) {
  const n = SAMPLE_POINTS.length;
  const dists = SAMPLE_POINTS.map((p) =>
    SAMPLE_POINTS.map((q) => Math.hypot(p.x - q.x, p.y - q.y))
  );
  const neigh = dists.map((row) =>
    row.map((d, idx) => (d <= eps ? idx : -1)).filter((idx) => idx >= 0)
  );
  const isCore = neigh.map((list) => list.length >= minPts);
  const roles = SAMPLE_POINTS.map((_, i) => {
    if (isCore[i]) return "Core";
    const touchesCore = neigh[i].some((j) => isCore[j]);
    return touchesCore ? "Border" : "Noise";
  });
  return { neigh, roles };
}

function CoreBorderNoiseStudio() {
  const [eps, setEps] = useState(1.6);
  const [minPts, setMinPts] = useState(3);
  const [selectedIdx, setSelectedIdx] = useState(1); // Point B

  const { neigh, roles } = classifyPoints(eps, minPts);
  const counts = {
    Core: roles.filter((r) => r === "Core").length,
    Border: roles.filter((r) => r === "Border").length,
    Noise: roles.filter((r) => r === "Noise").length
  };
  const selPt = SAMPLE_POINTS[selectedIdx];
  const selRole = roles[selectedIdx];
  const selNeighNames = neigh[selectedIdx].map((i) => SAMPLE_POINTS[i].id).join(", ");

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="font-bold text-slate-300">Epsilon Radius (ε):</span>
          <input
            type="range"
            min="0.9"
            max="3.0"
            step="0.1"
            value={eps}
            onChange={(e) => setEps(parseFloat(e.target.value))}
            className="w-32 accent-indigo-500 cursor-pointer"
          />
          <span className="font-mono font-extrabold text-cyan-300 text-sm">{eps.toFixed(1)}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-bold text-slate-300 mr-1">MinPts:</span>
          {[2, 3, 4, 5].map((m) => (
            <button
              key={m}
              onClick={() => setMinPts(m)}
              className={clsx(
                "px-2.5 py-1 rounded-md border font-mono font-bold cursor-pointer transition",
                minPts === m
                  ? "bg-indigo-600 text-white border-indigo-400"
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <svg viewBox="0 0 260 215" className="w-full h-56">
            <rect x="4" y="4" width="252" height="207" rx="10" fill="#0f172a" stroke="#1e293b" />
            {/* Selected Point Epsilon Halo */}
            <circle
              cx={selPt.x * 24 + 10}
              cy={205 - selPt.y * 20}
              r={eps * 22}
              fill="rgba(56,189,248,0.12)"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            {SAMPLE_POINTS.map((p, idx) => {
              const cx = p.x * 24 + 10;
              const cy = 205 - p.y * 20;
              const r = roles[idx];
              const fill = r === "Core" ? "#10b981" : r === "Border" ? "#f59e0b" : "#f43f5e";
              const isSel = idx === selectedIdx;
              return (
                <g
                  key={p.id}
                  onClick={() => setSelectedIdx(idx)}
                  style={{ cursor: "pointer" }}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSel ? 8 : 6}
                    fill={fill}
                    stroke={isSel ? "#ffffff" : "#0f172a"}
                    strokeWidth={isSel ? 2.2 : 1}
                  />
                  <text x={cx + 8} y={cy + 3} fill="#e2e8f0" fontSize="9" fontWeight="bold">
                    {p.id}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="text-[11px] text-slate-400 text-center pt-1">
            Click any point (A–K) to inspect its live ε-neighborhood circle &amp; neighbor count!
          </div>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-700/40">
              <div className="text-[10px] font-sans text-emerald-300">Core</div>
              <div className="text-lg font-extrabold text-emerald-400">{counts.Core}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-700/40">
              <div className="text-[10px] font-sans text-amber-300">Border</div>
              <div className="text-lg font-extrabold text-amber-400">{counts.Border}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-700/40">
              <div className="text-[10px] font-sans text-rose-300">Noise (-1)</div>
              <div className="text-lg font-extrabold text-rose-400">{counts.Noise}</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-[11px] uppercase font-bold text-indigo-300">
              Inspected Point {selPt.id} ({selPt.x.toFixed(1)}, {selPt.y.toFixed(1)})
            </div>
            <div className="text-base font-extrabold text-white">
              Status:{" "}
              <span
                className={
                  selRole === "Core"
                    ? "text-emerald-400"
                    : selRole === "Border"
                    ? "text-amber-300"
                    : "text-rose-400"
                }
              >
                {selRole}
              </span>
            </div>
            <div className="font-mono text-[11px] text-cyan-300">
              |N_ε({selPt.id})| = {neigh[selectedIdx].length} (incl. self) vs MinPts = {minPts}
            </div>
            <div className="text-slate-300">
              Neighbors inside radius ε={eps.toFixed(1)}: <span className="font-mono text-white">{selNeighNames}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: DBSCAN BFS Cluster Formation Step-by-Step ----------
const EXPANSION_STEPS = [
  {
    step: "Step 0: Unvisited",
    desc: "All points start labeled `UNVISITED`. Parameters set cleanly (`ε = 1.6, MinPts = 3`).",
    c1: [],
    c2: [],
    noise: []
  },
  {
    step: "Step 1: Seed Core B",
    desc: "Scan visits `B`: `|N_ε(B)| = 4 >= 3` -> Assign **Cluster 1** and push neighbors `[A, C, D]` into BFS expansion queue!",
    c1: ["B", "A", "C", "D"],
    c2: [],
    noise: []
  },
  {
    step: "Step 2: Chain Reach + Border E",
    desc: "Pop `C` (`Core! |N_ε(C)| >= 3`) -> its `ε`-neighborhood reaches `E` (`|N_ε(E)| = 2 < 3`, Border point!). **E joins Cluster 1 cleanly, yet NEVER expands further!**",
    c1: ["B", "A", "C", "D", "E"],
    c2: [],
    noise: []
  },
  {
    step: "Step 3: Noise + Cluster 2",
    desc: "Isolated `J` & `K` fail `MinPts` (`labeled NOISE -1`). Later `F` passes `MinPts` (`Core!`), expanding across `[F, G, H, I]` to form **Cluster 2** without knowing K upfront!",
    c1: ["B", "A", "C", "D", "E"],
    c2: ["F", "G", "H", "I"],
    noise: ["J", "K"]
  }
];

function ClusterExpansionStudio() {
  const [stIdx, setStIdx] = useState(2);
  const cur = EXPANSION_STEPS[stIdx];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {EXPANSION_STEPS.map((s, i) => (
          <button
            key={s.step}
            onClick={() => setStIdx(i)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              stIdx === i ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {s.step}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <svg viewBox="0 0 260 205" className="w-full h-48">
            <rect x="4" y="4" width="252" height="197" rx="10" fill="#0f172a" stroke="#1e293b" />
            {SAMPLE_POINTS.map((p) => {
              const cx = p.x * 24 + 10;
              const cy = 195 - p.y * 19;
              const in1 = cur.c1.includes(p.id);
              const in2 = cur.c2.includes(p.id);
              const isN = cur.noise.includes(p.id);
              const fill = in1 ? "#38bdf8" : in2 ? "#10b981" : isN ? "#f43f5e" : "#64748b";
              return (
                <g key={p.id}>
                  <circle cx={cx} cy={cy} r="6" fill={fill} />
                  <text x={cx + 8} y={cy + 3} fill="#e2e8f0" fontSize="9" fontWeight="bold">
                    {p.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-6 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
          <div className="text-[11px] uppercase font-bold text-cyan-400">{cur.step}</div>
          <p className="text-slate-200 leading-relaxed"><StudioRichText text={cur.desc} /></p>
          <div className="font-mono text-[11px] space-y-1 pt-1">
            <div className="text-sky-300">Cluster 1 ({cur.c1.length}): [{cur.c1.join(", ") || "—"}]</div>
            <div className="text-emerald-300">Cluster 2 ({cur.c2.length}): [{cur.c2.join(", ") || "—"}]</div>
            <div className="text-rose-300">Noise -1 ({cur.noise.length}): [{cur.noise.join(", ") || "—"}]</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: DBSCAN vs K-Means Shapes & Limitations ----------
const GEOMETRY_CASES = {
  moons: {
    label: "1. Non-Convex Crescents / Concentric Rings",
    kmeansResult: "FAILS — Linear Voronoi bisecting line cuts BOTH crescents right down the middle cleanly!",
    dbscanResult: "WINS — Follows dense connected ε-neighborhood chains cleanly around curved arcs without specifying K=2!",
    winner: "DBSCAN"
  },
  outliers: {
    label: "2. Extreme Outlier Contamination",
    kmeansResult: "FAILS — Far-out anomalies drag K-Means cluster centroids off-center and get forced inside nearest cluster!",
    dbscanResult: "WINS — Flags isolated sparse anomalies automatically cleanly as `-1 Noise` leaving cluster shapes pure!",
    winner: "DBSCAN"
  },
  varying: {
    label: "3. Varying-Density Clusters (Tight + Loose)",
    kmeansResult: "PASSES (if spherical) — Assigns points to nearest centroids regardless of cluster tightness gap.",
    dbscanResult: "STRUGGLES — Global fixed `(ε, MinPts)` either merges tight cluster or shreds sparse outer cluster into `-1 Noise` (`HDBSCAN fixes!`).",
    winner: "K-Means / HDBSCAN"
  }
};

function DbscanVsKmeansStudio() {
  const [gKey, setGKey] = useState("moons");
  const cur = GEOMETRY_CASES[gKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(GEOMETRY_CASES).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setGKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              gKey === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
          <div className="text-[11px] uppercase font-bold text-amber-300">K-Means Behavior (Voronoi Convex)</div>
          <p className="text-slate-200 leading-relaxed"><StudioRichText text={cur.kmeansResult} /></p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
          <div className="text-[11px] uppercase font-bold text-cyan-300">DBSCAN Behavior (Fixed Global ε, MinPts)</div>
          <p className="text-slate-200 leading-relaxed"><StudioRichText text={cur.dbscanResult} /></p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-700/40 font-bold text-emerald-300">
        Winner on This Geometry: {cur.winner}
      </div>
    </div>
  );
}

// ---------- Mode 4: Worked Examples & k-Distance Elbow Drill ----------
const WORKED_DRILLS = {
  ex1: {
    label: "Worked Ex 1: 1D/2D Neighbor Matrix Trace",
    setup: "Points on line/2D with ε = 2.0, MinPts = 3: P1(0,0), P2(1,0), P3(2,0), P4(3.5,0), P5(8,0).",
    trace:
      "N_ε(P1)={P1,P2,P3} (size 3 -> CORE!) | N_ε(P2)={P1,P2,P3} (size 3 -> CORE!) | N_ε(P3)={P1,P2,P3,P4} (size 4 -> CORE!) | N_ε(P4)={P3,P4} (size 2 < 3 yet inside P3! -> BORDER!) | N_ε(P5)={P5} (size 1 -> NOISE!).",
    takeaway: "Always include the point ITSELF when counting |N_ε(p)| >= MinPts in standard DBSCAN (Ester et al. 1996)!"
  },
  tiebreak: {
    label: "Practice Trap: Shared Border Point Order Sensitivity",
    setup: "Border point `B` sits at `dist = 1.4 <= ε` from Cluster 1 Core `C1` AND `dist = 1.5 <= ε` from Cluster 2 Core `C2`.",
    trace:
      "Standard DBSCAN assigns `B` permanently to WHICHEVER Core reaches `B` first! Reversing input scan order flips `B` cleanly from Cluster 1 -> Cluster 2 (`only Border points shift; Cores NEVER split or merge!`).",
    takeaway: "Core cluster interiors are 100% deterministic; only edge Border ties depend on scan order!"
  },
  elbow: {
    label: "k-Distance Knee Rule (Tuning ε & MinPts)",
    setup: "With d = 4 features: rule-of-thumb picks MinPts >= d + 1 (or 2*d = 8). Sort distance to (MinPts-1)-th nearest neighbor descending/ascending.",
    trace:
      "Sorted k-distance plot runs flat along dense clusters (`y ≈ 1.4`) then shoots sharply upward cleanly into sparse anomalies (`the 'Knee / Elbow'`!). Setting `ε` at that knee isolates dense shapes without eating outliers!",
    takeaway: "Always StandardScale mixed units BEFORE running k-distance knees or DBSCAN!"
  }
};

function WorkedDbscanPracticeStudio() {
  const [wKey, setWKey] = useState("ex1");
  const cur = WORKED_DRILLS[wKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(WORKED_DRILLS).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setWKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              wKey === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
        <div className="font-mono text-cyan-300 font-semibold"><StudioRichText text={cur.setup} /></div>
        <p className="text-slate-200 leading-relaxed"><StudioRichText text={cur.trace} /></p>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300 font-semibold">
          Key Takeaway: <StudioRichText text={cur.takeaway} />
        </div>
      </div>
    </div>
  );
}

export default function DensityInteractiveStudio({ mode = "geometry" }) {
  if (mode === "expansion") return <ClusterExpansionStudio />;
  if (mode === "comparison") return <DbscanVsKmeansStudio />;
  if (mode === "worked") return <WorkedDbscanPracticeStudio />;
  return <CoreBorderNoiseStudio />;
}
