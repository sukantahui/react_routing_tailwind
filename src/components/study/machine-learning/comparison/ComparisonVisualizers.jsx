import React, { useState } from "react";
import clsx from "clsx";

// ---------- Mode 1: Interactive Multi-Model Leaderboard (Classification & Baseline Lift) ----------
const CLF_LEADERBOARD = [
  { name: "Dummy Majority Baseline", cvF1: 0.00, acc: 86.0, auc: 0.50, latencyMs: 0.01, note: "Floor check: predicts majority only (0.00 minority F1!)" },
  { name: "Logistic Regression (Scaled, C=1.0)", cvF1: 0.78, acc: 91.5, auc: 0.89, latencyMs: 0.04, note: "Blazing fast, smooth probabilities, slight linear ceiling" },
  { name: "Tuned KNN (Scaled, k=11)", cvF1: 0.82, acc: 92.8, auc: 0.91, latencyMs: 14.5, note: "Captures curved pockets cleanly yet slow O(N) inference!" },
  { name: "Tuned Random Forest (depth=6, 100 trees)", cvF1: 0.87, acc: 94.9, auc: 0.95, latencyMs: 2.10, note: "Champion: highest F1 & ROC-AUC with sub-3ms inference!" }
];

function ModelLeaderboardStudio() {
  const [sortBy, setSortBy] = useState("cvF1"); // cvF1 | auc | latencyMs

  const sorted = [...CLF_LEADERBOARD].sort((a, b) =>
    sortBy === "latencyMs" ? a.latencyMs - b.latencyMs : b[sortBy] - a[sortBy]
  );

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "cvF1", label: "Rank by Imbalanced CV F1 (Recommended)" },
            { id: "auc", label: "Rank by ROC-AUC" },
            { id: "latencyMs", label: "Rank by Lowest Latency (ms)" }
          ].map((b) => (
            <button
              key={b.id}
              onClick={() => setSortBy(b.id)}
              className={clsx(
                "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
                sortBy === b.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
              )}
            >
              {b.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-mono text-cyan-300">
          All candidates scored on identical 5-Fold Stratified CV!
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-900/90 text-indigo-300 border-b border-slate-800">
              <th className="p-3">Rank &amp; Model</th>
              <th className="p-3">Minority F1</th>
              <th className="p-3">Accuracy</th>
              <th className="p-3">ROC-AUC</th>
              <th className="p-3">Latency</th>
              <th className="p-3">Engineering Readout</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 font-mono">
            {sorted.map((m, idx) => (
              <tr key={m.name} className={clsx(idx === 0 ? "bg-emerald-950/25" : "hover:bg-slate-900/60")}>
                <td className="p-3 font-sans font-bold text-white">
                  <span className="inline-block w-5 text-cyan-400">#{idx + 1}</span> {m.name}
                </td>
                <td className={clsx("p-3 font-bold", m.cvF1 >= 0.85 ? "text-emerald-400" : m.cvF1 === 0 ? "text-rose-400" : "text-cyan-300")}>
                  {m.cvF1.toFixed(2)}
                </td>
                <td className="p-3 text-slate-300">{m.acc.toFixed(1)}%</td>
                <td className="p-3 text-indigo-300">{m.auc.toFixed(2)}</td>
                <td className="p-3 text-amber-300">{m.latencyMs.toFixed(2)} ms</td>
                <td className="p-3 font-sans text-slate-300">{m.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Mode 2: Evaluation Metric Selector & Parameter vs Hyperparameter Matrix ----------
const METRIC_CASES = {
  fraud: {
    label: "1% Rare Credit Fraud",
    winnerMetric: "PR-AUC & F1 / Recall (Minority)",
    trapMetric: "Raw Accuracy (Dummy already scores 99.0%!)",
    why: "With 99% legitimate txns, Accuracy hides catching zero frauds cleanly; PR-AUC focuses directly on Precision vs Recall of rare Positives!"
  },
  outliers: {
    label: "Luxury Housing Prices (With 3x Outliers)",
    winnerMetric: "MAE alongside RMSE (or Huber Loss)",
    trapMetric: "RMSE Alone or R² Alone",
    why: "Squaring 3% mansion outliers blows up RMSE disproportionately; pairing MAE (`typical rupee error`) with RMSE reveals tail stability!"
  },
  medical: {
    label: "Cancer Triage Screening (FN Very Costly)",
    winnerMetric: "Recall / F2-Score + Tuned Cutoff",
    trapMetric: "Precision-Only (`predicting 1 patient safe-miss disaster`)",
    why: "Missing sick patients (`False Negative`) threatens lives vs low-cost secondary verification test (`False Positive`)."
  },
  balanced: {
    label: "Balanced Spam Filter + Confidence Ranking",
    winnerMetric: "ROC-AUC + Log-Loss + Accuracy",
    trapMetric: "Single Hard 0.50 Cutoff Only",
    why: "ROC-AUC checks global ranking across all thresholds while Log-Loss guarantees honest probability calibration."
  }
};

function MetricsSelectorStudio() {
  const [key, setKey] = useState("fraud");
  const cur = METRIC_CASES[key];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(METRIC_CASES).map(([k, obj]) => (
          <button
            key={k}
            onClick={() => setKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              key === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {obj.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-emerald-950/25 border border-emerald-700/40 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider font-bold text-emerald-300">
            Recommended Evaluation Metric
          </div>
          <div className="text-base font-extrabold text-white">{cur.winnerMetric}</div>
          <p className="text-slate-300 leading-relaxed pt-1">{cur.why}</p>
        </div>
        <div className="p-4 rounded-2xl bg-rose-950/25 border border-rose-700/40 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider font-bold text-rose-300">
            Misleading Metric Trap to Avoid
          </div>
          <div className="text-base font-extrabold text-rose-200">{cur.trapMetric}</div>
          <p className="text-slate-300 leading-relaxed pt-1">
            Selecting winners on misaligned metrics picks models that fail business SLAs in deployment!
          </p>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Grid Search vs Random Search (Bergstra-Bengio SVG Comparison) ----------
const GRID_DOTS = [
  [45, 30], [105, 30], [165, 30],
  [45, 75], [105, 75], [165, 75],
  [45, 120], [105, 120], [165, 120]
];
const RAND_DOTS = [
  [32, 22], [58, 92], [75, 48],
  [92, 118], [112, 28], [130, 82],
  [146, 56], [162, 124], [182, 39]
];

function HyperparamSearchStudio() {
  const [strategy, setStrategy] = useState("random");
  const isGrid = strategy === "grid";

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setStrategy("grid")}
          className={clsx(
            "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
            isGrid ? "bg-amber-600 text-white border-amber-400" : "bg-slate-900 border-slate-700 text-slate-300"
          )}
        >
          Grid Search (3 × 3 = 9 Trials)
        </button>
        <button
          onClick={() => setStrategy("random")}
          className={clsx(
            "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
            !isGrid ? "bg-emerald-600 text-white border-emerald-400" : "bg-slate-900 border-slate-700 text-slate-300"
          )}
        >
          Random Search (9 Distinct Trials)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-slate-950 border border-slate-800">
        <div className="md:col-span-5 p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] text-slate-400 font-semibold mb-1">
            X-Axis = Critical Param (`alpha` / `lr`) · Y-Axis = Unimportant Param
          </div>
          <svg viewBox="0 0 210 145" className="w-full h-36">
            <rect x="15" y="10" width="180" height="122" fill="#0f172a" stroke="#334155" />
            {/* Sweet spot horizontal corridor along x ≈ 125..155 */}
            <rect x="122" y="10" width="28" height="122" fill="rgba(16,185,129,0.16)" />
            <text x="124" y="23" fill="#34d399" fontSize="8">Optimal Zone</text>
            {(isGrid ? GRID_DOTS : RAND_DOTS).map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="5"
                fill={cx >= 122 && cx <= 150 ? "#10b981" : isGrid ? "#f59e0b" : "#38bdf8"}
              />
            ))}
          </svg>
        </div>

        <div className="md:col-span-7 space-y-3 font-mono">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-[11px] font-sans text-slate-400">Unique Critical Values Tested</div>
              <div className={clsx("text-xl font-extrabold", isGrid ? "text-amber-300" : "text-emerald-400")}>
                {isGrid ? "Only 3 / 9!" : "9 / 9 Unique!"}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-[11px] font-sans text-slate-400">Hits Optimal X Zone?</div>
              <div className={clsx("text-xl font-extrabold", isGrid ? "text-rose-400" : "text-emerald-400")}>
                {isGrid ? "0 Hits (Missed!)" : "2 Hits (Found!)"}
              </div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-sans text-slate-200 leading-relaxed">
            {isGrid
              ? "Grid Search wasted 9 fits testing merely 3 distinct values along the critical horizontal parameter, completely hopping past the optimal corridor!"
              : "Random Search uses the exact same 9-fit compute budget to explore 9 distinct critical parameter values cleanly, hitting the optimal zone smoothly!"}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Production Decision Matrix (CV + Variance + SLA Selection) ----------
const DEPLOY_PROFILES = {
  compliance: {
    label: "Bank Credit Approval (Strict Explainability)",
    winner: "Tuned Decision Tree (max_depth=3) / Logistic Regression",
    runnerUp: "XGBoost (Higher AUC, harder adverse-action audit)",
    cvStats: "CV AUC: 0.87 ± 0.014 | Latency: 0.04 ms | Audit: Crisp IF-THEN Rules",
    reason: "Banking compliance requires per-applicant adverse-action threshold reasons; +0.02 AUC from a 400-tree ensemble fails regulatory interpretability."
  },
  realtime: {
    label: "Ad-Click Engine (< 0.5ms Latency SLA)",
    winner: "Scaled Logistic Regression / Linear Hashing",
    runnerUp: "Random Forest (200 trees exceeds 0.5ms SLA)",
    cvStats: "CV AUC: 0.85 ± 0.008 | Latency: 0.03 ms | Audit: Linear Weights",
    reason: "At 50,000 QPS, sub-millisecond dot-product inference wins cleanly over heavier tree/KNN models."
  },
  accuracy: {
    label: "Offline Fraud Batch Audit (Peak Precision/AUC)",
    winner: "Tuned Gradient Boosting / Random Forest",
    runnerUp: "Single Depth-4 Decision Tree",
    cvStats: "CV PR-AUC: 0.91 ± 0.015 | Latency: 4.5 ms | Audit: SHAP + OOF",
    reason: "Nightly batch scoring faces zero sub-millisecond bottleneck, letting ensemble models extract maximum nonlinear signal safely."
  }
};

function FinalDecisionStudio() {
  const [pKey, setPKey] = useState("compliance");
  const cur = DEPLOY_PROFILES[pKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(DEPLOY_PROFILES).map(([k, obj]) => (
          <button
            key={k}
            onClick={() => setPKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              pKey === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {obj.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <div>
            <div className="text-[11px] uppercase tracking-wider font-bold text-emerald-400">
              Selected Production Winner
            </div>
            <div className="text-lg font-extrabold text-white">{cur.winner}</div>
          </div>
          <div className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-cyan-300">
            {cur.cvStats}
          </div>
        </div>
        <p className="text-slate-300 leading-relaxed">{cur.reason}</p>
        <div className="text-[11px] text-amber-300 font-semibold">
          Why Runner-Up Lost: {cur.runnerUp}
        </div>
      </div>
    </div>
  );
}

export default function ComparisonInteractiveStudio({ mode = "leaderboard" }) {
  if (mode === "metrics") return <MetricsSelectorStudio />;
  if (mode === "tuning") return <HyperparamSearchStudio />;
  if (mode === "decision") return <FinalDecisionStudio />;
  return <ModelLeaderboardStudio />;
}
