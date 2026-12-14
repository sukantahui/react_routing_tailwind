import React, { useState } from "react";
import clsx from "clsx";

// ---------- Mode 1: Interactive SVG Complexity Curve (Underfit -> Sweet Spot -> Overfit) ----------
const POLY_PROFILES = [
  { deg: 1, label: "Deg 1 (Linear Line)", trainErr: 22.4, testErr: 23.1, accTr: 74, accTe: 73, regime: "Underfitting (High Bias)", tone: "amber", path: "M 20,130 L 340,65" },
  { deg: 2, label: "Deg 2 (Gentle Curve)", trainErr: 12.0, testErr: 12.6, accTr: 84, accTe: 83, regime: "Mild Bias", tone: "cyan", path: "M 20,145 Q 180,35 340,95" },
  { deg: 3, label: "Deg 3 (True Signal)", trainErr: 5.8, testErr: 6.4, accTr: 91, accTe: 90, regime: "Sweet Spot Generalization!", tone: "emerald", path: "M 20,140 C 110,15 210,145 340,42" },
  { deg: 5, label: "Deg 5 (Flexible)", trainErr: 4.1, testErr: 9.8, accTr: 94, accTe: 85, regime: "Early Overfitting", tone: "cyan", path: "M 20,145 C 85,5 155,130 220,90 C 275,55 305,110 340,35" },
  { deg: 9, label: "Deg 9 (Interpolator)", trainErr: 0.4, testErr: 28.9, accTr: 100, accTe: 68, regime: "Severe Overfitting (High Variance)", tone: "rose", path: "M 20,152 L 55,40 L 95,125 L 140,22 L 180,145 L 225,52 L 265,135 L 305,28 L 340,120" }
];

const PTS = [
  [30, 134], [62, 62], [95, 110], [135, 36], [178, 128], [220, 68], [262, 108], [302, 46], [332, 92]
];

function ComplexityCurveStudio() {
  const [idx, setIdx] = useState(2);
  const cur = POLY_PROFILES[idx];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {POLY_PROFILES.map((p, i) => (
          <button
            key={p.deg}
            onClick={() => setIdx(i)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              idx === i
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:text-white"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-slate-950 border border-slate-800">
        <div className="lg:col-span-6 p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-semibold mb-1">
            Fitted Hypothesis Curve Across Noisy Training Points
          </div>
          <svg viewBox="0 0 360 170" className="w-full h-40">
            <line x1="15" y1="155" x2="348" y2="155" stroke="#334155" strokeWidth="1.5" />
            <line x1="15" y1="12" x2="15" y2="155" stroke="#334155" strokeWidth="1.5" />
            <path
              d={cur.path}
              fill="none"
              stroke={cur.tone === "emerald" ? "#10b981" : cur.tone === "rose" ? "#f43f5e" : "#f59e0b"}
              strokeWidth="3"
              strokeLinecap="round"
            />
            {PTS.map(([cx, cy], k) => (
              <circle key={k} cx={cx} cy={cy} r="4.5" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.5" />
            ))}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3 font-mono">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-[11px] font-sans text-slate-400">Train Acc / MSE</div>
              <div className="text-lg font-extrabold text-indigo-300">{cur.accTr}% / {cur.trainErr}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-[11px] font-sans text-slate-400">Unseen Test Acc / MSE</div>
              <div className={clsx("text-lg font-extrabold", cur.tone === "emerald" ? "text-emerald-400" : cur.tone === "rose" ? "text-rose-400" : "text-amber-300")}>
                {cur.accTe}% / {cur.testErr}
              </div>
            </div>
          </div>
          <div className={clsx(
            "p-3 rounded-xl border font-sans text-xs font-bold",
            cur.tone === "emerald"
              ? "bg-emerald-950/30 border-emerald-700/50 text-emerald-200"
              : cur.tone === "rose"
              ? "bg-rose-950/30 border-rose-700/50 text-rose-200"
              : "bg-amber-950/30 border-amber-700/50 text-amber-200"
          )}>
            Regime Diagnosis: {cur.regime} (Gap: {cur.accTr - cur.accTe}%)
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Bullseye Target Bias vs Variance Matrix ----------
const DART_QUADRANTS = {
  sweet: {
    label: "Low Bias + Low Variance (Target)",
    biasSq: 4,
    varVal: 6,
    noise: 8,
    summary: "Ideal model: tight predictions centered directly on true target signal.",
    dots: [[98, 76], [104, 82], [95, 84], [102, 74], [100, 80], [97, 79]]
  },
  bias: {
    label: "High Bias + Low Variance (Underfit)",
    biasSq: 52,
    varVal: 7,
    noise: 8,
    summary: "Rigid hypothesis (e.g. Linear line on curved trend): consistently misses target cleanly in one direction.",
    dots: [[148, 36], [154, 42], [145, 44], [152, 34], [150, 40], [147, 39]]
  },
  variance: {
    label: "Low Bias + High Variance (Overfit)",
    biasSq: 6,
    varVal: 58,
    noise: 8,
    summary: "Unregularized complex model: right on average yet wildly scattered across training subsets!",
    dots: [[52, 38], [156, 122], [64, 134], [144, 34], [115, 138], [60, 72]]
  },
  worst: {
    label: "High Bias + High Variance",
    biasSq: 48,
    varVal: 46,
    noise: 8,
    summary: "Worst case: wrong functional form AND noisy high-variance predictors combined!",
    dots: [[138, 22], [175, 58], [122, 68], [166, 20], [148, 90], [182, 42]]
  }
};

function BiasVarianceTargetStudio() {
  const [qKey, setQKey] = useState("sweet");
  const cur = DART_QUADRANTS[qKey];
  const total = cur.biasSq + cur.varVal + cur.noise;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(DART_QUADRANTS).map(([k, obj]) => (
          <button
            key={k}
            onClick={() => setQKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              qKey === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {obj.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-slate-950 border border-slate-800">
        <div className="md:col-span-5 flex justify-center p-2 rounded-xl bg-slate-900 border border-slate-800">
          <svg viewBox="0 0 200 160" className="w-52 h-40">
            <circle cx="100" cy="80" r="64" fill="none" stroke="#334155" strokeWidth="2" />
            <circle cx="100" cy="80" r="42" fill="none" stroke="#475569" strokeWidth="2" />
            <circle cx="100" cy="80" r="20" fill="rgba(16,185,129,0.18)" stroke="#10b981" strokeWidth="2" />
            <circle cx="100" cy="80" r="4" fill="#10b981" />
            {cur.dots.map(([dx, dy], i) => (
              <circle key={i} cx={dx} cy={dy} r="4" fill="#f43f5e" stroke="#fff" strokeWidth="1" />
            ))}
          </svg>
        </div>

        <div className="md:col-span-7 space-y-3">
          <div className="space-y-2 font-mono">
            {[
              { name: "Bias² Error Component", val: cur.biasSq, color: "bg-amber-500" },
              { name: "Variance Error Component", val: cur.varVal, color: "bg-rose-500" },
              { name: "Irreducible Noise (σ²)", val: cur.noise, color: "bg-slate-500" }
            ].map((bar) => (
              <div key={bar.name} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-300 font-sans font-semibold">{bar.name}</span>
                  <span className="text-cyan-300 font-bold">{bar.val} units</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
                  <div className={clsx("h-full", bar.color)} style={{ width: `${Math.min(100, bar.val * 1.4)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200">
            <span className="font-bold text-cyan-300 mr-2">Total Expected Test Error = {total} |</span>
            {cur.summary}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Regularization Penalty Slider & Remediation Advisor ----------
const REG_LEVELS = [
  { lam: "0.00", trainAcc: "99.5%", testAcc: "71.0%", norm: "14.8", state: "Zero Regularization -> Extreme Noise Weights & Overfitting" },
  { lam: "0.05", trainAcc: "93.2%", testAcc: "83.5%", norm: "7.2", state: "Light Penalty -> Trimming Largest Noise Weights" },
  { lam: "0.50", trainAcc: "89.4%", testAcc: "88.2%", norm: "3.1", state: "Optimal Regularization Sweet Spot (Cleanest Unseen Generalization!)" },
  { lam: "5.00", trainAcc: "79.0%", testAcc: "78.1%", norm: "0.9", state: "Excess Regularization -> Weights Shrunk Too Hard -> Underfitting!" },
  { lam: "50.0", trainAcc: "61.0%", testAcc: "60.5%", norm: "0.1", state: "Collapsed Null Hypothesis -> Severe High Bias!" }
];

function RegularizationRemedyStudio() {
  const [idx, setIdx] = useState(2);
  const cur = REG_LEVELS[idx];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {REG_LEVELS.map((r, i) => (
          <button
            key={r.lam}
            onClick={() => setIdx(i)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              idx === i ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            λ = {r.lam}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Train Accuracy</div>
            <div className="text-lg font-extrabold text-indigo-300">{cur.trainAcc}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Unseen Test Accuracy</div>
            <div className={clsx("text-lg font-extrabold", idx === 2 ? "text-emerald-400" : idx <= 1 ? "text-rose-400" : "text-amber-300")}>
              {cur.testAcc}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Weight L2 Norm ||w||₂</div>
            <div className="text-lg font-extrabold text-cyan-300">{cur.norm}</div>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-indigo-800/40 font-sans text-slate-200">
          {cur.state}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Decision Tree Depth & Leaf-Support Inspector ----------
const DEPTH_SERIES = [
  { d: "max_depth = 1", leaves: 2, rowsPerLeaf: "100.0", trainAcc: "66.0%", testAcc: "64.5%", status: "Underfit Stump: Splits strictly on 1 variable only." },
  { d: "max_depth = 3", leaves: 7, rowsPerLeaf: "28.6", trainAcc: "88.5%", testAcc: "87.0%", status: "Balanced Generalization: Tight 1.5% gap, ~29 rows per leaf rule!" },
  { d: "max_depth = 5", leaves: 18, rowsPerLeaf: "11.1", trainAcc: "94.0%", testAcc: "84.5%", status: "Mild Overfit: Small tails memorizing minor label noise." },
  { d: "max_depth = None", leaves: 62, rowsPerLeaf: "3.2", trainAcc: "100.0%", testAcc: "71.5%", status: "Severe Overfitting: Tiny 3-row leaves memorize outliers!" }
];

function TreeDepthInspectorStudio() {
  const [idx, setIdx] = useState(1);
  const cur = DEPTH_SERIES[idx];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {DEPTH_SERIES.map((item, i) => (
          <button
            key={item.d}
            onClick={() => setIdx(i)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              idx === i ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {item.d}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Train Accuracy</div>
            <div className="text-lg font-extrabold text-indigo-300">{cur.trainAcc}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Test Accuracy</div>
            <div className={clsx("text-lg font-extrabold", idx === 1 ? "text-emerald-400" : idx >= 2 ? "text-rose-400" : "text-amber-300")}>
              {cur.testAcc}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Leaf Nodes</div>
            <div className="text-lg font-extrabold text-cyan-300">{cur.leaves}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Avg Rows / Leaf</div>
            <div className="text-lg font-extrabold text-amber-300">{cur.rowsPerLeaf}</div>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-sans text-slate-200">
          {cur.status}
        </div>
      </div>
    </div>
  );
}

export default function OverfitInteractiveStudio({ mode = "complexity" }) {
  if (mode === "biasvar") return <BiasVarianceTargetStudio />;
  if (mode === "regularization") return <RegularizationRemedyStudio />;
  if (mode === "treeDepth") return <TreeDepthInspectorStudio />;
  return <ComplexityCurveStudio />;
}
