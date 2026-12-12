import React, { useState, useMemo } from "react";
import clsx from "clsx";

// ---------- Dataset for Neighborhood & K Studios ----------
const NEIGHBOR_POINTS = [
  { id: "P1", x: 2.0, y: 2.5, cls: 0, label: "Fail" },
  { id: "P2", x: 2.8, y: 3.8, cls: 0, label: "Fail" },
  { id: "P3", x: 3.4, y: 2.2, cls: 0, label: "Fail" },
  { id: "P4", x: 4.1, y: 4.5, cls: 0, label: "Fail" },
  { id: "P5", x: 5.5, y: 4.0, cls: 1, label: "Pass", noisyCandidate: true },
  { id: "P6", x: 6.2, y: 6.4, cls: 1, label: "Pass" },
  { id: "P7", x: 7.4, y: 5.8, cls: 1, label: "Pass" },
  { id: "P8", x: 8.1, y: 7.6, cls: 1, label: "Pass" },
  { id: "P9", x: 8.8, y: 6.8, cls: 1, label: "Pass" },
  { id: "P10", x: 4.5, y: 6.2, cls: 0, label: "Fail" }
];

// ---------- Mode 1: Lazy Neighborhood & Instance-Based Studio ----------
function KnnOverviewStudio() {
  const [qx, setQx] = useState(5.0);
  const [qy, setQy] = useState(5.2);
  const [k, setK] = useState(3);

  const ranked = useMemo(() => {
    return NEIGHBOR_POINTS.map((p) => ({
      ...p,
      dist: Math.hypot(p.x - qx, p.y - qy)
    })).sort((a, b) => a.dist - b.dist);
  }, [qx, qy]);

  const topK = ranked.slice(0, k);
  const votes1 = topK.filter((p) => p.cls === 1).length;
  const votes0 = topK.length - votes1;
  const pred = votes1 >= votes0 ? 1 : 0;
  const radius = topK[topK.length - 1]?.dist || 1;

  const toSvgX = (x) => 36 + (x / 10) * 356;
  const toSvgY = (y) => 190 - (y / 10) * 165;
  const rSvg = (radius / 10) * 356;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Live K-Nearest Neighborhood Search (Lazy Memorized Instances)
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-bold border", pred === 1 ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-rose-500/20 text-rose-300 border-rose-500/40")}>
            Prediction: {pred === 1 ? "Pass (1)" : "Fail (0)"} ({votes1} vs {votes0})
          </span>
        </div>

        <svg viewBox="0 0 412 212" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="36" y1="190" x2="395" y2="190" stroke="#475569" strokeWidth="1" />
          <line x1="36" y1="20" x2="36" y2="190" stroke="#475569" strokeWidth="1" />
          <circle cx={toSvgX(qx)} cy={toSvgY(qy)} r={Math.max(8, rSvg)} fill="#38bdf818" stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.3" />
          {topK.map((n) => (
            <line key={n.id} x1={toSvgX(qx)} y1={toSvgY(qy)} x2={toSvgX(n.x)} y2={toSvgY(n.y)} stroke="#fbbf24" strokeWidth="1.5" />
          ))}
          {ranked.map((p, idx) => {
            const inside = idx < k;
            return (
              <g key={p.id}>
                <circle
                  cx={toSvgX(p.x)}
                  cy={toSvgY(p.y)}
                  r={inside ? 6.5 : 5}
                  fill={p.cls === 1 ? "#34d399" : "#f43f5e"}
                  stroke={inside ? "#fde047" : "#0f172a"}
                  strokeWidth={inside ? 2 : 1.2}
                />
                <text x={toSvgX(p.x) + 7} y={toSvgY(p.y) + 3} fill="#94a3b8" fontSize="9" fontFamily="monospace">{p.id}</text>
              </g>
            );
          })}
          <polygon
            points={`${toSvgX(qx)},${toSvgY(qy) - 7} ${toSvgX(qx) - 6},${toSvgY(qy) + 5} ${toSvgX(qx) + 6},${toSvgY(qy) + 5}`}
            fill="#22d3ee"
            stroke="#0f172a"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between"><span>Query X₁</span><span className="font-mono text-cyan-300 font-bold">{qx.toFixed(1)}</span></div>
          <input type="range" min="1.5" max="8.8" step="0.2" value={qx} onChange={(e) => setQx(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Query X₂</span><span className="font-mono text-emerald-300 font-bold">{qy.toFixed(1)}</span></div>
          <input type="range" min="1.5" max="8.5" step="0.2" value={qy} onChange={(e) => setQy(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Neighbors K</span><span className="font-mono text-amber-300 font-bold">K = {k}</span></div>
          <input type="range" min="1" max="7" step="2" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div className="max-h-36 overflow-y-auto rounded-xl border border-slate-800 bg-slate-900 p-2 space-y-1 font-mono text-[11px]">
          {topK.map((n, i) => (
            <div key={n.id} className="flex justify-between">
              <span>#{i + 1} {n.id} ({n.label})</span>
              <span className="text-cyan-300">d = {n.dist.toFixed(3)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Distance Geometry (Euclidean vs Manhattan vs Chebyshev) ----------
function DistanceMetricsStudio() {
  const [px, setPx] = useState(2);
  const [py, setPy] = useState(2);
  const [qx, setQx] = useState(6);
  const [qy, setQy] = useState(5);

  const dx = Math.abs(qx - px);
  const dy = Math.abs(qy - py);
  const euclidean = Math.hypot(dx, dy);
  const manhattan = dx + dy;
  const chebyshev = Math.max(dx, dy);
  const minkowski3 = Math.pow(Math.pow(dx, 3) + Math.pow(dy, 3), 1 / 3);

  const toSvgX = (x) => 36 + (x / 10) * 356;
  const toSvgY = (y) => 188 - (y / 10) * 162;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="font-bold uppercase tracking-wider text-indigo-300">
          Euclidean Hypotenuse vs Manhattan Grid Path
        </div>
        <svg viewBox="0 0 412 206" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="36" y1="188" x2="395" y2="188" stroke="#475569" strokeWidth="1" />
          <line x1="36" y1="20" x2="36" y2="188" stroke="#475569" strokeWidth="1" />
          {/* Manhattan L-path */}
          <polyline
            points={`${toSvgX(px)},${toSvgY(py)} ${toSvgX(qx)},${toSvgY(py)} ${toSvgX(qx)},${toSvgY(qy)}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.2"
            strokeDasharray="5 3"
          />
          {/* Euclidean diagonal */}
          <line x1={toSvgX(px)} y1={toSvgY(py)} x2={toSvgX(qx)} y2={toSvgY(qy)} stroke="#38bdf8" strokeWidth="2.8" />
          <circle cx={toSvgX(px)} cy={toSvgY(py)} r="6" fill="#34d399" />
          <circle cx={toSvgX(qx)} cy={toSvgY(qy)} r="6" fill="#f43f5e" />
          <text x={toSvgX(px) + 8} y={toSvgY(py) + 12} fill="#34d399" fontSize="10" fontFamily="monospace">P({px},{py})</text>
          <text x={toSvgX(qx) - 36} y={toSvgY(qy) - 8} fill="#f43f5e" fontSize="10" fontFamily="monospace">Q({qx},{qy})</text>
        </svg>
      </div>

      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between"><span>Point P x₁</span><span className="font-mono text-emerald-300">{px}</span></div>
            <input type="range" min="1" max="8" step="1" value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>Point P y₁</span><span className="font-mono text-emerald-300">{py}</span></div>
            <input type="range" min="1" max="8" step="1" value={py} onChange={(e) => setPy(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>Point Q x₂</span><span className="font-mono text-rose-300">{qx}</span></div>
            <input type="range" min="1" max="9" step="1" value={qx} onChange={(e) => setQx(Number(e.target.value))} className="w-full accent-rose-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>Point Q y₂</span><span className="font-mono text-rose-300">{qy}</span></div>
            <input type="range" min="1" max="9" step="1" value={qy} onChange={(e) => setQy(Number(e.target.value))} className="w-full accent-rose-400" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 font-mono pt-1">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/40">
            <div className="text-[11px] text-slate-400">Euclidean L₂ (p=2)</div>
            <div className="text-base font-bold text-cyan-300">{euclidean.toFixed(3)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-amber-500/40">
            <div className="text-[11px] text-slate-400">Manhattan L₁ (p=1)</div>
            <div className="text-base font-bold text-amber-300">{manhattan.toFixed(3)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">Chebyshev L∞</div>
            <div className="text-base font-bold text-emerald-300">{chebyshev.toFixed(3)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">Minkowski (p=3)</div>
            <div className="text-base font-bold text-indigo-300">{minkowski3.toFixed(3)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Choosing K & Bias-Variance Tradeoff ----------
const NOISE_COHORT = [
  { id: "N1", dist: 0.45, cls: 0, note: "Lonely Noisy Class-0 Island" },
  { id: "N2", dist: 0.72, cls: 1, note: "Pass Peer" },
  { id: "N3", dist: 0.85, cls: 1, note: "Pass Peer" },
  { id: "N4", dist: 1.05, cls: 1, note: "Pass Peer" },
  { id: "N5", dist: 1.25, cls: 0, note: "Outer Fail Cluster" },
  { id: "N6", dist: 1.55, cls: 0, note: "Outer Fail Cluster" },
  { id: "N7", dist: 1.80, cls: 0, note: "Outer Fail Cluster" },
  { id: "N8", dist: 2.10, cls: 0, note: "Outer Fail Cluster" },
  { id: "N9", dist: 2.40, cls: 0, note: "Outer Fail Cluster" }
];

function KSelectionStudio() {
  const [kVal, setKVal] = useState(3);

  const selected = NOISE_COHORT.slice(0, kVal);
  const c1 = selected.filter((n) => n.cls === 1).length;
  const c0 = selected.length - c1;
  const regime =
    kVal === 1
      ? "High Variance (Overfitting!): Surrenders to single closest outlier N1!"
      : kVal <= 5
      ? "Balanced Sweet Spot: Captures authentic local Pass majority smoothly."
      : "High Bias (Underfitting!): Pulls distant unrelated Fail points into vote!";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-bold uppercase tracking-wider text-indigo-300">K Bias–Variance Sweep</span>
          <span className="font-mono text-sm font-bold text-cyan-300">K = {kVal}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[1, 3, 5, 7, 9].map((kv) => (
            <button
              key={kv}
              onClick={() => setKVal(kv)}
              className={clsx(
                "px-3 py-1.5 rounded-lg font-mono font-bold cursor-pointer border",
                kVal === kv ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-800 text-slate-300 border-slate-700"
              )}
            >
              K = {kv}
            </button>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex justify-between font-bold">
            <span className="text-emerald-300">Class 1 Votes: {c1}</span>
            <span className="text-rose-300">Class 0 Votes: {c0}</span>
          </div>
          <div className="text-slate-200 font-semibold">{regime}</div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
        <div className="font-bold uppercase tracking-wider text-cyan-300">Sorted Distances Around Query X</div>
        <div className="space-y-1.5 font-mono text-[11px]">
          {NOISE_COHORT.map((n, idx) => {
            const active = idx < kVal;
            return (
              <div
                key={n.id}
                className={clsx(
                  "flex justify-between px-2.5 py-1.5 rounded-lg border",
                  active ? "bg-indigo-950/50 border-indigo-500/50 text-white" : "bg-slate-900/40 border-slate-800 text-slate-500"
                )}
              >
                <span>#{idx + 1} {n.id} • Class {n.cls} ({n.note})</span>
                <span>d={n.dist.toFixed(2)} {active ? "✔" : ""}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Voting Tie-Break & Distance Weighting ----------
const VOTE_NEIGHBORS = [
  { id: "V1", cls: 1, label: "Approved", dist: 0.40 },
  { id: "V2", cls: 1, label: "Approved", dist: 0.60 },
  { id: "V3", cls: 0, label: "Rejected", dist: 2.10 },
  { id: "V4", cls: 0, label: "Rejected", dist: 2.50 }
];

function VotingWeightStudio() {
  const [weighting, setWeighting] = useState("uniform");
  const [closeBoost, setCloseBoost] = useState(0.4);

  const items = VOTE_NEIGHBORS.map((v, idx) => ({
    ...v,
    dist: idx === 0 ? closeBoost : v.dist
  }));

  const u1 = items.filter((v) => v.cls === 1).length;
  const u0 = items.filter((v) => v.cls === 0).length;
  const w1 = items.filter((v) => v.cls === 1).reduce((s, v) => s + 1 / Math.max(0.05, v.dist), 0);
  const w0 = items.filter((v) => v.cls === 0).reduce((s, v) => s + 1 / Math.max(0.05, v.dist), 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
        <div className="font-bold uppercase tracking-wider text-indigo-300">
          Uniform Majority vs Distance-Weighted (1/d) Tie-Breaker (K = 4)
        </div>
        <div className="flex gap-2">
          {[
            { id: "uniform", label: "Uniform Votes (Equal 1.0)" },
            { id: "distance", label: "Inverse Distance (1 / d)" }
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setWeighting(m.id)}
              className={clsx(
                "px-3 py-1.5 rounded-lg font-semibold border cursor-pointer",
                weighting === m.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-800 text-slate-300 border-slate-700"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div>
          <div className="flex justify-between"><span>Closest Neighbor V1 Distance</span><span className="font-mono text-cyan-300">d = {closeBoost.toFixed(2)}</span></div>
          <input type="range" min="0.15" max="1.20" step="0.05" value={closeBoost} onChange={(e) => setCloseBoost(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1">
          {weighting === "uniform" ? (
            <>
              <div className="text-amber-300 font-bold">TIE ALERT! Approved = {u1} votes vs Rejected = {u0} votes</div>
              <div className="text-slate-400">Because K=4 is even in binary voting, Uniform mode stalls in a 2–2 deadlock!</div>
            </>
          ) : (
            <>
              <div className="text-emerald-300 font-bold">CLEAN WINNER: Approved ({w1.toFixed(2)}) vs Rejected ({w0.toFixed(2)})</div>
              <div className="text-slate-400">Weighting by 1/d rewards V1 ({(1 / closeBoost).toFixed(2)} pts) over distant d=2.50 ({(1 / 2.5).toFixed(2)} pts)!</div>
            </>
          )}
        </div>
      </div>

      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 font-mono text-[11px]">
        <div className="text-xs font-sans font-bold uppercase tracking-wider text-cyan-300">Neighbor Vote Ledger</div>
        {items.map((v) => (
          <div key={v.id} className="flex justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <span>{v.id} • {v.label} (d = {v.dist.toFixed(2)})</span>
            <span className={v.cls === 1 ? "text-emerald-300" : "text-rose-300"}>
              Vote Weight: {weighting === "uniform" ? "1.00" : (1 / v.dist).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Mode 5: Feature Scaling Disaster vs StandardScaler ----------
const SCALING_ROWS = [
  { id: "A (Same Age, Modest Pay)", age: 25, inc: 30000, cls: "Starter Plan" },
  { id: "B (Different Age, Exact ₹40k)", age: 58, inc: 40000, cls: "Senior Plan" },
  { id: "C (Same Age, Slight Raise)", age: 26, inc: 45000, cls: "Starter Plan" }
];
const SCALING_QUERY = { age: 25, inc: 40000 };

function FeatureScalingStudio() {
  const [mode, setMode] = useState("unscaled");

  const stats = useMemo(() => {
    const ages = [...SCALING_ROWS.map((r) => r.age), SCALING_QUERY.age];
    const incs = [...SCALING_ROWS.map((r) => r.inc), SCALING_QUERY.inc];
    const minA = Math.min(...ages), maxA = Math.max(...ages);
    const minI = Math.min(...incs), maxI = Math.max(...incs);
    const meanA = ages.reduce((s, v) => s + v, 0) / ages.length;
    const meanI = incs.reduce((s, v) => s + v, 0) / incs.length;
    const stdA = Math.sqrt(ages.reduce((s, v) => s + (v - meanA) ** 2, 0) / ages.length) || 1;
    const stdI = Math.sqrt(incs.reduce((s, v) => s + (v - meanI) ** 2, 0) / incs.length) || 1;

    const tx = (age, inc) => {
      if (mode === "unscaled") return [age, inc];
      if (mode === "minmax") return [(age - minA) / (maxA - minA), (inc - minI) / (maxI - minI)];
      return [(age - meanA) / stdA, (inc - meanI) / stdI];
    };

    const [qa, qi] = tx(SCALING_QUERY.age, SCALING_QUERY.inc);
    return SCALING_ROWS.map((r) => {
      const [ra, ri] = tx(r.age, r.inc);
      const dAge = (ra - qa) ** 2;
      const dInc = (ri - qi) ** 2;
      const dist = Math.sqrt(dAge + dInc);
      return { ...r, dAge, dInc, dist };
    }).sort((a, b) => a.dist - b.dist);
  }, [mode]);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-indigo-300 font-bold uppercase tracking-wider">
          Query Customer: Age = 25, Income = ₹40,000
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "unscaled", label: "Unscaled Raw (Broken!)" },
            { id: "minmax", label: "Min-Max [0, 1]" },
            { id: "standard", label: "StandardScaler (Z-Score)" }
          ].map((b) => (
            <button
              key={b.id}
              onClick={() => setMode(b.id)}
              className={clsx(
                "px-3 py-1.5 rounded-lg font-semibold border cursor-pointer",
                mode === b.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-800 text-slate-300 border-slate-700"
              )}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
        {stats.map((row, idx) => (
          <div key={row.id} className={clsx("p-3.5 rounded-xl border space-y-1", idx === 0 ? "bg-emerald-950/30 border-emerald-500/50" : "bg-slate-950 border-slate-800")}>
            <div className="font-sans font-bold text-white flex justify-between">
              <span>Rank #{idx + 1}</span>
              <span className={idx === 0 ? "text-emerald-300" : "text-slate-400"}>{row.cls}</span>
            </div>
            <div className="text-slate-300">{row.id}</div>
            <div className="text-[11px] text-slate-400">Age={row.age}, Income=₹{row.inc.toLocaleString("en-IN")}</div>
            <div className="text-cyan-300 font-bold pt-1">Distance = {row.dist.toFixed(3)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Mode 6: Curse of Dimensionality & Query Cost ----------
function CurseComplexityStudio() {
  const [dims, setDims] = useState(10);
  const [nRows, setNRows] = useState(50000);

  const edgeNeeded = Math.pow(0.10, 1 / dims);
  const ops = nRows * dims;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
        <div className="font-bold uppercase tracking-wider text-indigo-300">
          Curse of Dimensionality &amp; Brute-Force Inference Cost O(N·d)
        </div>
        <div>
          <div className="flex justify-between"><span>Feature Dimensions (d)</span><span className="font-mono text-cyan-300 font-bold">{dims}D</span></div>
          <input type="range" min="1" max="50" value={dims} onChange={(e) => setDims(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Stored Training Samples (N)</span><span className="font-mono text-emerald-300 font-bold">{nRows.toLocaleString()}</span></div>
          <input type="range" min="1000" max="500000" step="5000" value={nRows} onChange={(e) => setNRows(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
      </div>

      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 grid grid-cols-2 gap-3 font-mono">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] text-slate-400">Cube Edge For 10% Volume</div>
          <div className="text-lg font-bold text-rose-300 mt-1">{(edgeNeeded * 100).toFixed(1)}%</div>
          <div className="text-[10px] text-slate-500 mt-1">Spans almost entire space!</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] text-slate-400">Scalar Ops / Single Query</div>
          <div className="text-lg font-bold text-amber-300 mt-1">{ops.toLocaleString()}</div>
          <div className="text-[10px] text-slate-500 mt-1">O(N·d) vs Logistic O(d)={dims}</div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 7: Worked Examples & Numerical Drills ----------
const FRUIT_DATA = [
  { id: "F1", x1: 150, x2: 7.0, label: "Apple" },
  { id: "F2", x1: 170, x2: 7.5, label: "Apple" },
  { id: "F3", x1: 130, x2: 4.0, label: "Orange" },
  { id: "F4", x1: 140, x2: 3.5, label: "Orange" },
  { id: "F5", x1: 120, x2: 8.5, label: "Mango" },
  { id: "F6", x1: 125, x2: 9.0, label: "Mango" }
];

const STUDENT_DATA = [
  { id: "Swadeep", x1: 2.0, x2: 55, label: "At-Risk" },
  { id: "Debangshu", x1: 3.5, x2: 65, label: "At-Risk" },
  { id: "Tuhina", x1: 5.5, x2: 80, label: "Safe" },
  { id: "Mahima", x1: 7.5, x2: 92, label: "Safe" },
  { id: "Abhronila", x1: 6.5, x2: 85, label: "Safe" }
];

function KnnWorkedStudio({ topicIndex = 9 }) {
  const [tab, setTab] = useState(topicIndex === 10 ? "student" : "fruit");
  const [qx1, setQx1] = useState(topicIndex === 10 ? 4.8 : 155);
  const [qx2, setQx2] = useState(topicIndex === 10 ? 74 : 7.2);
  const [k, setK] = useState(3);

  const cfg = tab === "fruit"
    ? { title: "Worked Ex 1: Fruit Weight (g) & Sweetness (1–10)", rows: FRUIT_DATA, l1: "Weight (g)", min1: 110, max1: 185, s1: 5, l2: "Sweetness", min2: 2, max2: 10, s2: 0.5 }
    : { title: "Worked Ex 2: Student Hours & Attendance %", rows: STUDENT_DATA, l1: "Study Hours", min1: 1, max1: 9, s1: 0.5, l2: "Attendance %", min2: 50, max2: 98, s2: 2 };

  // Standardized Euclidean calculation cleanly
  const ranked = useMemo(() => {
    const x1s = cfg.rows.map((r) => r.x1);
    const x2s = cfg.rows.map((r) => r.x2);
    const r1 = Math.max(...x1s) - Math.min(...x1s) || 1;
    const r2 = Math.max(...x2s) - Math.min(...x2s) || 1;
    return cfg.rows.map((r) => ({
      ...r,
      rawD: Math.hypot(r.x1 - qx1, r.x2 - qx2),
      scaledD: Math.hypot((r.x1 - qx1) / r1, (r.x2 - qx2) / r2)
    })).sort((a, b) => a.scaledD - b.scaledD);
  }, [cfg, qx1, qx2]);

  const topK = ranked.slice(0, k);
  const tally = topK.reduce((acc, r) => ({ ...acc, [r.label]: (acc[r.label] || 0) + 1 }), {});
  const winner = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "fruit", label: "Worked Ex 1: Fruit Classifier", def1: 155, def2: 7.2 },
          { id: "student", label: "Worked Ex 2: Student Pass/Risk", def1: 4.8, def2: 74 }
        ].map((b) => (
          <button
            key={b.id}
            onClick={() => { setTab(b.id); setQx1(b.def1); setQx2(b.def2); }}
            className={clsx("px-3 py-1.5 rounded-lg font-semibold border cursor-pointer", tab === b.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-800 text-slate-300 border-slate-700")}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
          <div className="font-bold text-indigo-300">{cfg.title}</div>
          <div>
            <div className="flex justify-between"><span>{cfg.l1}</span><span className="font-mono text-cyan-300">{qx1}</span></div>
            <input type="range" min={cfg.min1} max={cfg.max1} step={cfg.s1} value={Math.min(cfg.max1, Math.max(cfg.min1, qx1))} onChange={(e) => setQx1(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>{cfg.l2}</span><span className="font-mono text-emerald-300">{qx2}</span></div>
            <input type="range" min={cfg.min2} max={cfg.max2} step={cfg.s2} value={Math.min(cfg.max2, Math.max(cfg.min2, qx2))} onChange={(e) => setQx2(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>K Neighbors</span><span className="font-mono text-amber-300">K = {k}</span></div>
            <input type="range" min="1" max="5" step="2" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 font-mono text-emerald-300 font-bold">
            Predicted Class: {winner}
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5 font-mono text-[11px]">
          <div className="font-sans text-xs font-bold text-cyan-300 uppercase">Sorted Normalized Distances (Closest K Highlighted)</div>
          {ranked.map((r, i) => (
            <div key={r.id} className={clsx("flex justify-between p-2 rounded-lg border", i < k ? "bg-indigo-950/40 border-indigo-500/50 text-white" : "bg-slate-900/50 border-slate-800 text-slate-400")}>
              <span>#{i + 1} {r.id} ({r.x1}, {r.x2}) → {r.label}</span>
              <span>d_scaled = {r.scaledD.toFixed(3)} {i < k ? "✔" : ""}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function KnnInteractiveStudio({ mode = "knn_overview", topicIndex = 0 }) {
  switch (mode) {
    case "knn_overview":
      return <KnnOverviewStudio />;
    case "distance_metrics":
      return <DistanceMetricsStudio />;
    case "k_selection_bias_variance":
      return <KSelectionStudio />;
    case "voting_tiebreak":
      return <VotingWeightStudio />;
    case "feature_scaling_trap":
      return <FeatureScalingStudio />;
    case "pros_cons_complexity":
      return <CurseComplexityStudio />;
    case "knn_worked_numericals":
      return <KnnWorkedStudio topicIndex={topicIndex} />;
    default:
      return <KnnOverviewStudio />;
  }
}
