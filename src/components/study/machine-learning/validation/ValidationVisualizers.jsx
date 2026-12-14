import React, { useState } from "react";
import clsx from "clsx";

// ---------- Mode 1: 3-Way Partitioning & Leakage Guard Sandbox ----------
function SplitAndLeakageStudio() {
  const [trainPct, setTrainPct] = useState(60);
  const [valPct, setValPct] = useState(20);
  const [mode, setMode] = useState("clean"); // clean | leaky

  const testPct = Math.max(10, 100 - trainPct - valPct);
  const effectiveTrain = 100 - testPct - valPct;

  const isClean = mode === "clean";
  const metrics = isClean
    ? {
        reportedScore: "87.4%",
        trueProdScore: "86.9%",
        optimismGap: "+0.5% (Honest)",
        verdict: "Trustworthy Estimate: Test partition stayed untouched during tuning; CV/Val guided depth & C.",
        tone: "emerald"
      }
    : {
        reportedScore: "92.8%",
        trueProdScore: "83.1%",
        optimismGap: "+9.7% (Inflated!)",
        verdict: "Test-Set Overfitting Trap: Sweeping 25 models directly against X_test memorized test quirks!",
        tone: "rose"
      };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMode("clean")}
          className={clsx(
            "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
            isClean ? "bg-emerald-600 text-white border-emerald-400" : "bg-slate-900 border-slate-700 text-slate-300"
          )}
        >
          Strict Train / Val / Locked Test Split
        </button>
        <button
          onClick={() => setMode("leaky")}
          className={clsx(
            "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
            !isClean ? "bg-rose-600 text-white border-rose-400" : "bg-slate-900 border-slate-700 text-slate-300"
          )}
        >
          Tuning Repeatedly on X_test (Leaky)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        <div className="flex justify-between items-center text-[11px] uppercase tracking-wider text-slate-400 font-bold">
          <span>Dataset Budget Allocation (N = 1,000 Rows)</span>
          <span className="font-mono text-cyan-300">
            {effectiveTrain}% Train · {valPct}% Val · {testPct}% Locked Test
          </span>
        </div>

        <div className="w-full h-7 rounded-xl overflow-hidden flex font-mono font-bold text-[11px] border border-slate-800">
          <div
            className="bg-indigo-600/80 flex items-center justify-center text-white transition-all"
            style={{ width: `${effectiveTrain}%` }}
          >
            Train ({effectiveTrain * 10})
          </div>
          <div
            className="bg-amber-600/85 flex items-center justify-center text-slate-950 transition-all"
            style={{ width: `${valPct}%` }}
          >
            Val ({valPct * 10})
          </div>
          <div
            className={clsx(
              "flex items-center justify-center transition-all",
              isClean ? "bg-emerald-600/85 text-white" : "bg-rose-600/85 text-white"
            )}
            style={{ width: `${testPct}%` }}
          >
            Test ({testPct * 10})
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-300 font-semibold">Train Split %</span>
              <span className="font-mono text-indigo-300 font-bold">{effectiveTrain}%</span>
            </div>
            <input
              type="range"
              min={50}
              max={75}
              step={5}
              value={trainPct}
              onChange={(e) => {
                const v = Number(e.target.value);
                setTrainPct(v);
                if (v + valPct > 90) setValPct(90 - v);
              }}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-300 font-semibold">Validation Split %</span>
              <span className="font-mono text-amber-300 font-bold">{valPct}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={Math.min(35, 90 - trainPct)}
              step={5}
              value={valPct}
              onChange={(e) => setValPct(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 font-mono">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Reported Evaluation Accuracy</div>
            <div className="text-lg font-extrabold text-cyan-300">{metrics.reportedScore}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">True Production Monday Score</div>
            <div className={clsx("text-lg font-extrabold", isClean ? "text-emerald-400" : "text-rose-400")}>
              {metrics.trueProdScore}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Selection Optimism Bias</div>
            <div className={clsx("text-sm font-extrabold pt-1", isClean ? "text-emerald-300" : "text-rose-300")}>
              {metrics.optimismGap}
            </div>
          </div>
        </div>

        <div
          className={clsx(
            "p-3 rounded-xl border text-xs",
            isClean
              ? "bg-emerald-950/30 border-emerald-700/40 text-emerald-200"
              : "bg-rose-950/30 border-rose-700/40 text-rose-200"
          )}
        >
          {metrics.verdict}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Generalization & Train-vs-Test Divergence Curve ----------
const COMPLEXITY_TABLE = [
  { c: 1, train: 64.0, val: 62.8, regime: "Underfitting (High Bias)", tone: "amber" },
  { c: 2, train: 75.5, val: 74.2, regime: "Improving Fit", tone: "amber" },
  { c: 3, train: 83.0, val: 81.9, regime: "Approaching Sweet Spot", tone: "cyan" },
  { c: 4, train: 88.2, val: 86.7, regime: "Optimal Generalization!", tone: "emerald" },
  { c: 5, train: 91.0, val: 87.3, regime: "Peak Generalization Sweet Spot!", tone: "emerald" },
  { c: 6, train: 94.2, val: 85.4, regime: "Mild Variance Creeping In", tone: "cyan" },
  { c: 7, train: 96.8, val: 82.1, regime: "Overfitting Emerging", tone: "rose" },
  { c: 8, train: 98.4, val: 78.6, regime: "Clear High-Variance Overfit", tone: "rose" },
  { c: 9, train: 99.5, val: 74.8, regime: "Memorizing Noise Outliers", tone: "rose" },
  { c: 10, train: 100.0, val: 71.2, regime: "Extreme Memorization (Zero Robustness)", tone: "rose" }
];

function GeneralizationCurveStudio() {
  const [idx, setIdx] = useState(4);
  const cur = COMPLEXITY_TABLE[idx];
  const gap = (cur.train - cur.val).toFixed(1);

  return (
    <div className="space-y-4 text-xs">
      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-slate-300 font-semibold">
              Model Capacity / Complexity Level (Polynomial Degree / Max Tree Depth)
            </span>
            <span className="font-mono text-cyan-300 font-bold">Level {cur.c}</span>
          </div>
          <input
            type="range"
            min={0}
            max={9}
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Training Accuracy</div>
            <div className="text-xl font-extrabold text-indigo-300">{cur.train.toFixed(1)}%</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Validation / Unseen Acc</div>
            <div className={clsx("text-xl font-extrabold", cur.tone === "emerald" ? "text-emerald-400" : cur.tone === "rose" ? "text-rose-400" : "text-amber-300")}>
              {cur.val.toFixed(1)}%
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Generalization Gap</div>
            <div className="text-xl font-extrabold text-cyan-300">{gap}%</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Diagnostic State</div>
            <div className="text-xs font-sans font-bold text-white pt-1">{cur.regime}</div>
          </div>
        </div>

        {/* Visual complexity bar strip across all 10 levels */}
        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] text-slate-400 font-semibold">
            Train (Indigo) vs Unseen Validation (Emerald) Across Complexity 1 → 10
          </div>
          <div className="grid grid-cols-10 gap-1.5 items-end h-28 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
            {COMPLEXITY_TABLE.map((pt, i) => (
              <button
                key={pt.c}
                onClick={() => setIdx(i)}
                className={clsx(
                  "flex flex-col justify-end gap-0.5 h-full p-1 rounded-lg border transition cursor-pointer",
                  i === idx ? "border-cyan-400 bg-slate-800" : "border-transparent hover:bg-slate-800/40"
                )}
              >
                <div className="flex gap-0.5 items-end justify-center w-full h-full">
                  <div className="w-2 bg-indigo-500 rounded-t" style={{ height: `${Math.max(15, (pt.train - 55) * 2.1)}%` }} />
                  <div className="w-2 bg-emerald-400 rounded-t" style={{ height: `${Math.max(15, (pt.val - 55) * 2.1)}%` }} />
                </div>
                <div className="text-[10px] font-mono text-center text-slate-400">c{pt.c}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Interactive K-Fold Cross-Validation Rotator ----------
const FOLD_SCORES = {
  3: [86.1, 88.4, 85.9],
  5: [87.2, 85.8, 89.4, 86.5, 88.1],
  10: [88.0, 86.5, 90.0, 84.5, 89.0, 87.5, 88.5, 85.0, 87.0, 89.5]
};

function KFoldRotatorStudio() {
  const [k, setK] = useState(5);
  const [activeFold, setActiveFold] = useState(0);

  const scores = FOLD_SCORES[k];
  const currentFold = activeFold % k;
  const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
  const std = Math.sqrt(scores.reduce((s, v) => s + (v - mean) ** 2, 0) / scores.length);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {[3, 5, 10].map((val) => (
            <button
              key={val}
              onClick={() => {
                setK(val);
                setActiveFold(0);
              }}
              className={clsx(
                "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
                k === val ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700 text-slate-300"
              )}
            >
              {val}-Fold CV ({val}x Fit Budget)
            </button>
          ))}
        </div>
        <button
          onClick={() => setActiveFold((f) => (f + 1) % k)}
          className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
        >
          Advance to Fold {((currentFold + 1) % k) + 1} →
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${k}, minmax(0, 1fr))` }}>
          {scores.map((sc, i) => {
            const isVal = i === currentFold;
            return (
              <button
                key={i}
                onClick={() => setActiveFold(i)}
                className={clsx(
                  "p-2.5 rounded-xl border text-center font-mono transition cursor-pointer",
                  isVal
                    ? "bg-amber-500/25 border-amber-400 text-amber-200 font-extrabold shadow"
                    : "bg-indigo-950/50 border-indigo-800/60 text-indigo-200 hover:border-indigo-500"
                )}
              >
                <div className="text-[10px] uppercase">{isVal ? "VAL" : "Train"}</div>
                <div className="font-bold">F{i + 1}</div>
                <div className="text-[11px] text-cyan-300 pt-0.5">{sc.toFixed(1)}%</div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Active Validation Slice</div>
            <div className="text-lg font-extrabold text-amber-300">
              Fold {currentFold + 1} ({scores[currentFold].toFixed(1)}%)
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Mean CV Score ± Std</div>
            <div className="text-lg font-extrabold text-emerald-400">
              {mean.toFixed(2)}% ± {std.toFixed(2)}%
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] font-sans text-slate-400">Train Share Per Iteration</div>
            <div className="text-lg font-extrabold text-indigo-300">
              {(((k - 1) / k) * 100).toFixed(0)}% ({k - 1}/{k} Folds)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: CV Strategy & Limitations Tradeoff Advisor ----------
const CV_SCENARIOS = {
  timeseries: {
    label: "Daily Sales Time-Series",
    badCv: "Random KFold shuffles next Tuesday's revenue into Fold 1 Train to predict last Friday -> Severe Future Leakage!",
    goodCv: "TimeSeriesSplit (Walk-Forward Expanding Window)",
    costNote: "100% chronological order preserved; strictly train on Past -> validate on Future."
  },
  grouped: {
    label: "Multi-Scan Patient Medical Records",
    badCv: "Standard KFold puts Patient #42's Monday scan in Train and Tuesday scan in Val -> Model memorizes patient anatomy!",
    goodCv: "StratifiedGroupKFold / GroupKFold(groups=patient_id)",
    costNote: "All visits for one patient stay entirely inside Train OR entirely inside Validation."
  },
  massive: {
    label: "10M Row Deep Neural Network",
    badCv: "10-Fold CV multiplies 14-hour GPU training by 10x -> 6 full days per hyperparameter step!",
    goodCv: "Clean Single Stratified Holdout (e.g., 90% Train / 5% Val / 5% Test)",
    costNote: "At millions of rows, single large validation holdout variance is tiny without needing K=10."
  },
  imbalanced: {
    label: "2% Fraud Skewed Dataset (500 Rows)",
    badCv: "Plain unstratified KFold leaves 0 or 1 fraud sample in Fold 4, breaking F1 / ROC-AUC stability!",
    goodCv: "RepeatedStratifiedKFold (5 folds × 3 repeats)",
    costNote: "Locks identical 2% fraud class ratio inside every single fold across repeats."
  }
};

function CvLimitationsStudio() {
  const [scenarioKey, setScenarioKey] = useState("timeseries");
  const cur = CV_SCENARIOS[scenarioKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(CV_SCENARIOS).map(([key, obj]) => (
          <button
            key={key}
            onClick={() => setScenarioKey(key)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              scenarioKey === key
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300"
            )}
          >
            {obj.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-rose-950/25 border border-rose-700/40 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider font-bold text-rose-300">
            Why Naive Random K-Fold Fails Here
          </div>
          <p className="text-slate-200 leading-relaxed">{cur.badCv}</p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-950/25 border border-emerald-700/40 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider font-bold text-emerald-300">
            Production Fix
          </div>
          <div className="font-mono font-bold text-cyan-300 text-sm">{cur.goodCv}</div>
          <p className="text-slate-300 leading-relaxed">{cur.costNote}</p>
        </div>
      </div>
    </div>
  );
}

export default function ValidationInteractiveStudio({ mode = "split3" }) {
  if (mode === "generalization") return <GeneralizationCurveStudio />;
  if (mode === "kfold") return <KFoldRotatorStudio />;
  if (mode === "tradeoffs") return <CvLimitationsStudio />;
  return <SplitAndLeakageStudio />;
}
