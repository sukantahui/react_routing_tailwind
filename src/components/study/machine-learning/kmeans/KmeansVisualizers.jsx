import React, { useState, useMemo } from "react";
import clsx from "clsx";

// ---------- Dataset for K=2 & K=3 Interactive Stepper ----------
const POINTS_3C = [
  { id: "A", x: 1.5, y: 2.0 },
  { id: "B", x: 2.2, y: 1.4 },
  { id: "C", x: 2.0, y: 2.8 },
  { id: "D", x: 1.0, y: 1.2 },
  { id: "E", x: 5.0, y: 7.5 },
  { id: "F", x: 5.8, y: 8.2 },
  { id: "G", x: 6.2, y: 6.8 },
  { id: "H", x: 4.8, y: 8.4 },
  { id: "I", x: 8.2, y: 2.5 },
  { id: "J", x: 8.8, y: 1.8 },
  { id: "K", x: 7.6, y: 1.6 },
  { id: "L", x: 9.0, y: 3.0 }
];

const CLUSTER_COLORS = ["#38bdf8", "#34d399", "#fbbf24"];
const CLUSTER_NAMES = ["Cluster C1", "Cluster C2", "Cluster C3"];

function runKmeansTrace(k = 3, badInit = false) {
  let centroids =
    k === 2
      ? badInit
        ? [{ x: 1.6, y: 1.8 }, { x: 1.8, y: 2.1 }]
        : [{ x: 1.5, y: 2.0 }, { x: 8.5, y: 2.0 }]
      : badInit
      ? [{ x: 1.5, y: 2.0 }, { x: 2.0, y: 2.6 }, { x: 5.0, y: 7.5 }]
      : [{ x: 1.5, y: 2.0 }, { x: 5.0, y: 7.5 }, { x: 8.2, y: 2.5 }];

  const steps = [];
  const assignPoints = (cents) =>
    POINTS_3C.map((p) => {
      let bestIdx = 0;
      let bestDist2 = Infinity;
      cents.forEach((c, idx) => {
        const d2 = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
        if (d2 < bestDist2) {
          bestDist2 = d2;
          bestIdx = idx;
        }
      });
      return { ...p, cIdx: bestIdx, d2: bestDist2 };
    });

  let assigned = assignPoints(centroids);
  let wcss = assigned.reduce((s, p) => s + p.d2, 0);
  steps.push({ phase: "Iter 0 (Init + Assign)", centroids: centroids.map((c) => ({ ...c })), points: assigned, wcss });

  for (let it = 1; it <= 5; it++) {
    const nextCentroids = centroids.map((c, idx) => {
      const members = assigned.filter((p) => p.cIdx === idx);
      if (members.length === 0) return { ...c };
      return {
        x: members.reduce((s, m) => s + m.x, 0) / members.length,
        y: members.reduce((s, m) => s + m.y, 0) / members.length
      };
    });
    const moved = nextCentroids.some((c, i) => Math.hypot(c.x - centroids[i].x, c.y - centroids[i].y) > 1e-4);
    centroids = nextCentroids;
    assigned = assignPoints(centroids);
    wcss = assigned.reduce((s, p) => s + p.d2, 0);
    steps.push({
      phase: moved ? `Iter ${it} (Update → Re-Assign)` : `Iter ${it} (Converged!)`,
      centroids: centroids.map((c) => ({ ...c })),
      points: assigned,
      wcss
    });
    if (!moved) break;
  }
  return steps;
}

// ---------- Mode 1: Interactive K-Means Assign/Update/Converge Stepper ----------
function KmeansStepperStudio() {
  const [k, setK] = useState(3);
  const [badInit, setBadInit] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  const trace = useMemo(() => runKmeansTrace(k, badInit), [k, badInit]);
  const safeIdx = Math.min(stepIdx, trace.length - 1);
  const current = trace[safeIdx];

  const toX = (x) => 34 + (x / 10) * 356;
  const toY = (y) => 195 - (y / 10) * 168;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            {current.phase}
          </span>
          <span className="px-2.5 py-1 rounded-lg font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
            WCSS (Inertia) = {current.wcss.toFixed(2)}
          </span>
        </div>

        <svg viewBox="0 0 412 215" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="34" y1="195" x2="395" y2="195" stroke="#475569" strokeWidth="1" />
          <line x1="34" y1="20" x2="34" y2="195" stroke="#475569" strokeWidth="1" />

          {/* Dotted assignment lines from points to active centroid */}
          {current.points.map((p) => {
            const c = current.centroids[p.cIdx];
            return (
              <line
                key={`line-${p.id}`}
                x1={toX(p.x)}
                y1={toY(p.y)}
                x2={toX(c.x)}
                y2={toY(c.y)}
                stroke={CLUSTER_COLORS[p.cIdx]}
                strokeOpacity="0.45"
                strokeDasharray="3 3"
                strokeWidth="1.2"
              />
            );
          })}

          {/* Data points */}
          {current.points.map((p) => (
            <g key={p.id}>
              <circle cx={toX(p.x)} cy={toY(p.y)} r="5.5" fill={CLUSTER_COLORS[p.cIdx]} stroke="#0f172a" strokeWidth="1.4" />
              <text x={toX(p.x) + 7} y={toY(p.y) + 3} fill="#cbd5e1" fontSize="9" fontFamily="monospace">{p.id}</text>
            </g>
          ))}

          {/* Centroid crosses */}
          {current.centroids.map((c, idx) => (
            <g key={`c-${idx}`}>
              <circle cx={toX(c.x)} cy={toY(c.y)} r="9" fill="none" stroke={CLUSTER_COLORS[idx]} strokeWidth="2" />
              <line x1={toX(c.x) - 5} y1={toY(c.y)} x2={toX(c.x) + 5} y2={toY(c.y)} stroke="#ffffff" strokeWidth="2" />
              <line x1={toX(c.x)} y1={toY(c.y) - 5} x2={toX(c.x)} y2={toY(c.y) + 5} stroke="#ffffff" strokeWidth="2" />
              <text x={toX(c.x) + 11} y={toY(c.y) - 4} fill={CLUSTER_COLORS[idx]} fontSize="9" fontWeight="bold" fontFamily="monospace">
                μ{idx + 1}({c.x.toFixed(1)},{c.y.toFixed(1)})
              </text>
            </g>
          ))}
        </svg>

        <div className="flex flex-wrap gap-2">
          {trace.map((st, idx) => (
            <button
              key={st.phase}
              onClick={() => setStepIdx(idx)}
              className={clsx(
                "px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer transition-all",
                safeIdx === idx ? "bg-indigo-600 text-white border-indigo-400 font-bold" : "bg-slate-900 text-slate-400 border-slate-700 hover:text-white"
              )}
            >
              Step {idx}: {idx === 0 ? "Init" : idx === trace.length - 1 ? "Done" : `It ${idx}`}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex gap-2">
          {[2, 3].map((val) => (
            <button
              key={val}
              onClick={() => {
                setK(val);
                setStepIdx(0);
              }}
              className={clsx("flex-1 py-1.5 rounded-lg border font-bold cursor-pointer", k === val ? "bg-cyan-600 text-white border-cyan-400" : "bg-slate-900 text-slate-300 border-slate-700")}
            >
              Set K = {val} Clusters
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            setBadInit((v) => !v);
            setStepIdx(0);
          }}
          className={clsx("w-full py-2 px-3 rounded-xl border font-semibold cursor-pointer", badInit ? "bg-rose-950/40 text-rose-300 border-rose-500/40" : "bg-emerald-950/30 text-emerald-300 border-emerald-500/40")}
        >
          Init Mode: {badInit ? "Poor Close Seeds (Watch Convergence/Drift!)" : "Spread Seeds (K-Means++ Style)"}
        </button>

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1 text-[11px]">
          <div className="text-slate-400 font-bold">Active Centroid Coordinates:</div>
          {current.centroids.map((c, idx) => (
            <div key={idx} className="flex justify-between">
              <span style={{ color: CLUSTER_COLORS[idx] }}>{CLUSTER_NAMES[idx]} ({current.points.filter((p) => p.cIdx === idx).length} pts)</span>
              <span className="text-white">({c.x.toFixed(2)}, {c.y.toFixed(2)})</span>
            </div>
          ))}
        </div>

        <div className="p-2.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-[11px] text-amber-200">
          Notice WCSS drops monotonically every step until centroids stabilize cleanly!
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Elbow Method & Silhouette K Selection Studio ----------
const ELBOW_SERIES = [
  { k: 1, wcss: 268.4, sil: 0.00, note: "Zero segmentation: one giant centroid forces massive intra-cluster variance." },
  { k: 2, wcss: 112.6, sil: 0.56, note: "Huge initial drop (-155.8): merges upper & lower right clusters roughly." },
  { k: 3, wcss: 18.4,  sil: 0.78, note: "SHARP ELBOW AT K=3 (-94.2 drop) + Peak Silhouette (0.78)! Ideal natural clusters." },
  { k: 4, wcss: 14.1,  sil: 0.59, note: "Diminishing returns (-4.3): artificially splits a tight cohesive group in two." },
  { k: 5, wcss: 10.8,  sil: 0.44, note: "Over-fragmentation (-3.3): Silhouette drops sharply as centroids crowd neighbors." },
  { k: 6, wcss: 8.2,   sil: 0.36, note: "Tiny marginal gain (-2.6) — excessive K overfits noise." }
];

function ElbowStudio() {
  const [selectedK, setSelectedK] = useState(3);
  const active = ELBOW_SERIES.find((d) => d.k === selectedK);

  const toX = (kVal) => 46 + ((kVal - 1) / 5) * 340;
  const toY = (w) => 175 - (w / 280) * 145;

  const polylinePts = ELBOW_SERIES.map((d) => `${toX(d.k)},${toY(d.wcss)}`).join(" ");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Elbow Curve (WCSS vs K) &amp; Silhouette Score Audit
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono font-bold">
            Selected K = {selectedK} (Sil = {active.sil.toFixed(2)})
          </span>
        </div>

        <svg viewBox="0 0 412 200" className="w-full h-52 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="46" y1="175" x2="395" y2="175" stroke="#475569" strokeWidth="1" />
          <line x1="46" y1="22" x2="46" y2="175" stroke="#475569" strokeWidth="1" />
          <polyline fill="none" stroke="#38bdf8" strokeWidth="2.5" points={polylinePts} />
          {ELBOW_SERIES.map((d) => {
            const isSel = d.k === selectedK;
            return (
              <g key={d.k} className="cursor-pointer" onClick={() => setSelectedK(d.k)}>
                <circle cx={toX(d.k)} cy={toY(d.wcss)} r={isSel ? 7 : 4.5} fill={d.k === 3 ? "#34d399" : isSel ? "#fbbf24" : "#38bdf8"} stroke="#0f172a" strokeWidth="1.5" />
                <text x={toX(d.k) - 6} y="192" fill="#cbd5e1" fontSize="10" fontFamily="monospace">K={d.k}</text>
              </g>
            );
          })}
          <text x="12" y="25" fill="#94a3b8" fontSize="9" fontFamily="monospace">WCSS</text>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {ELBOW_SERIES.map((d) => (
            <button
              key={d.k}
              onClick={() => setSelectedK(d.k)}
              className={clsx("py-2 rounded-lg border font-mono font-bold cursor-pointer", selectedK === d.k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700")}
            >
              K = {d.k} {d.k === 3 ? "★" : ""}
            </button>
          ))}
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 font-mono">
          <div className="flex justify-between"><span>WCSS (Inertia):</span><strong className="text-cyan-300">{active.wcss.toFixed(1)}</strong></div>
          <div className="flex justify-between"><span>Mean Silhouette:</span><strong className="text-emerald-300">{active.sil.toFixed(2)}</strong></div>
        </div>
        <p className="text-slate-300 leading-relaxed">{active.note}</p>
      </div>
    </div>
  );
}

// ---------- Mode 3: Similarity, Euclidean Distance & Feature Scaling Studio ----------
function ScalingDistanceStudio() {
  const [scaled, setScaled] = useState(false);

  const rawCustomers = [
    { name: "Rohan",   income: 25000, visits: 2 },
    { name: "Mahima",  income: 26000, visits: 12 },
    { name: "Debangshu", income: 85000, visits: 3 }
  ];

  // Raw: |Rohan - Mahima| dominated by 1000 INR income difference vs 10 visits!
  const dRawRM = Math.hypot(26000 - 25000, 12 - 2);
  const dRawRD = Math.hypot(85000 - 25000, 3 - 2);

  // Min-Max scaled to [0, 1] across income [25k..85k] & visits [2..12]
  const sc = rawCustomers.map((c) => ({
    ...c,
    ix: (c.income - 25000) / (85000 - 25000),
    vx: (c.visits - 2) / (12 - 2)
  }));
  const dScRM = Math.hypot(sc[1].ix - sc[0].ix, sc[1].vx - sc[0].vx);
  const dScRD = Math.hypot(sc[2].ix - sc[0].ix, sc[2].vx - sc[0].vx);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap justify-between items-center gap-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
        <div>
          <div className="font-bold text-indigo-300 uppercase tracking-wider">Feature Scale Distortion Check (Barrackpore Retail)</div>
          <div className="text-slate-400">Rohan (₹25k, 2 visits), Mahima (₹26k, 12 visits), Debangshu (₹85k, 3 visits)</div>
        </div>
        <button
          onClick={() => setScaled((s) => !s)}
          className={clsx("px-3.5 py-2 rounded-xl font-bold border cursor-pointer", scaled ? "bg-emerald-600 text-white border-emerald-400" : "bg-rose-600 text-white border-rose-400")}
        >
          {scaled ? "Scaled [0, 1] Active (Balanced!)" : "Raw Unscaled Units (Income Hijacks!)"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-cyan-300 font-bold">Distance (Rohan vs Mahima — 10 visits gap!)</div>
          <div className="text-lg font-extrabold text-white">{scaled ? dScRM.toFixed(3) : `${dRawRM.toFixed(1)} units`}</div>
          <p className="text-[11px] font-sans text-slate-300">
            {scaled
              ? "In normalized space [0,1], 10 visits creates distance 1.000—clearly separating frequent shopper Mahima from infrequent Rohan!"
              : "Notice ΔVisits=10 only adds 10²=100 vs ΔIncome=1,000 adding 1,000,000—completely erasing visit frequency!"}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-amber-300 font-bold">Distance (Rohan vs Debangshu — ₹60k income gap!)</div>
          <div className="text-lg font-extrabold text-white">{scaled ? dScRD.toFixed(3) : `${dRawRD.toFixed(1)} units`}</div>
          <p className="text-[11px] font-sans text-slate-300">
            {scaled
              ? "Both features now carry equal maximum range `1.000`, letting K-Means discover true two-dimensional clusters!"
              : "Without `StandardScaler` / `MinMaxScaler`, K-Means reduces blindly to slicing a 1D Income line."}
          </p>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Worked Examples Verifier (Customer / Student / Product / K=2 / K=3) ----------
const WORKED_KMEANS = {
  customer: {
    title: "Worked Ex 1: Customer Segmentation (K=3, Barrackpore E-Commerce)",
    summary: "Clusters Spend(₹) & Frequency -> Cluster 0: 'Budget Occasional' (₹1.8k, 2/mo), Cluster 1: 'VIP Frequent' (₹14.5k, 11/mo), Cluster 2: 'Big-Ticket Rare' (₹22.0k, 1.5/mo)."
  },
  student: {
    title: "Worked Ex 2: Student Grouping (K=3, Mock Score vs Practice Hrs)",
    summary: "C0: Top Performers (86%, 7.5 hrs) -> Advanced Projects | C1: Steady Learners (68%, 4.2 hrs) -> Revision Drills | C2: At-Risk (44%, 1.5 hrs) -> Foundation Bootcamp."
  },
  k2: {
    title: "Worked Ex 4: Hand Trace K=2 on {2, 4, 10, 12, 3, 20, 30, 11, 25}",
    summary: "Init m1=2, m2=4 -> Iter 1 C1={2,3} (mean 2.5), C2={4,10,12,20,30,11,25} (mean 16) -> Converges at Iter 4: C1={2,3,4,10,11,12} (mean 7.0), C2={20,25,30} (mean 25.0)!"
  },
  k3: {
    title: "Worked Ex 5: 2D Hand Trace K=3 on 6 Points (A..F)",
    summary: "Starts seeds A(1,1), C(4,4), E(8,2) -> Assigns all 6 points via squared Euclidean -> Updates means -> Zero point switches on Iter 2 -> Converged!"
  }
};

function WorkedKmeansStudio() {
  const [tab, setTab] = useState("k2");
  const cur = WORKED_KMEANS[tab];
  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "customer", label: "Ex 1: Customer Segments" },
          { id: "student", label: "Ex 2: Student Groups" },
          { id: "k2", label: "Ex 4: Exact 1D K=2 Trace" },
          { id: "k3", label: "Ex 5: Exact 2D K=3 Trace" }
        ].map((b) => (
          <button
            key={b.id}
            onClick={() => setTab(b.id)}
            className={clsx("px-3 py-1.5 rounded-lg border font-bold cursor-pointer", tab === b.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700")}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
        <div className="font-bold text-cyan-300 font-mono">{cur.title}</div>
        <p className="text-slate-300 leading-relaxed">{cur.summary}</p>
      </div>
    </div>
  );
}

export default function KmeansInteractiveStudio({ mode = "stepper" }) {
  if (mode === "elbow") return <ElbowStudio />;
  if (mode === "distance") return <ScalingDistanceStudio />;
  if (mode === "worked") return <WorkedKmeansStudio />;
  return <KmeansStepperStudio />;
}
