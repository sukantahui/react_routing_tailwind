import React, { useState, useMemo } from "react";
import clsx from "clsx";

// ---------- Mode 1: Interactive 2x2 Confusion Matrix & Live Threshold Tuner ----------
const THRESHOLD_COHORT = [
  { name: "Sachin",   p: 0.94, actual: 1 },
  { name: "Mahima",   p: 0.88, actual: 1 },
  { name: "Susmita",  p: 0.81, actual: 1 },
  { name: "Rohan",    p: 0.74, actual: 0 },
  { name: "Abhronila",p: 0.68, actual: 1 },
  { name: "Swadeep",  p: 0.59, actual: 1 },
  { name: "Karan",    p: 0.52, actual: 0 },
  { name: "Tuhina",   p: 0.43, actual: 1 },
  { name: "Debangshu",p: 0.31, actual: 0 },
  { name: "Ananya",   p: 0.24, actual: 0 },
  { name: "Pratik",   p: 0.16, actual: 0 },
  { name: "Megha",    p: 0.08, actual: 0 }
];

function ConfusionMatrixStudio() {
  const [tp, setTp] = useState(42);
  const [fp, setFp] = useState(8);
  const [fn, setFn] = useState(10);
  const [tn, setTn] = useState(40);
  const [useCohortThreshold, setUseCohortThreshold] = useState(false);
  const [threshold, setThreshold] = useState(0.50);

  const counts = useMemo(() => {
    if (!useCohortThreshold) return { tp, fp, fn, tn };
    let cTp = 0, cFp = 0, cFn = 0, cTn = 0;
    for (const s of THRESHOLD_COHORT) {
      const pred = s.p >= threshold ? 1 : 0;
      if (s.actual === 1 && pred === 1) cTp++;
      else if (s.actual === 0 && pred === 1) cFp++;
      else if (s.actual === 1 && pred === 0) cFn++;
      else cTn++;
    }
    return { tp: cTp, fp: cFp, fn: cFn, tn: cTn };
  }, [useCohortThreshold, threshold, tp, fp, fn, tn]);

  const metrics = useMemo(() => {
    const N = counts.tp + counts.fp + counts.fn + counts.tn;
    const acc = N > 0 ? (counts.tp + counts.tn) / N : 0;
    const prec = counts.tp + counts.fp > 0 ? counts.tp / (counts.tp + counts.fp) : 0;
    const rec = counts.tp + counts.fn > 0 ? counts.tp / (counts.tp + counts.fn) : 0;
    const spec = counts.tn + counts.fp > 0 ? counts.tn / (counts.tn + counts.fp) : 0;
    const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;
    return { N, acc, prec, rec, spec, f1 };
  }, [counts]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Interactive 2×2 Confusion Matrix (N = {metrics.N})
          </span>
          <button
            onClick={() => setUseCohortThreshold((v) => !v)}
            className="px-2.5 py-1 rounded-lg font-semibold bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 cursor-pointer hover:bg-indigo-600/40"
          >
            {useCohortThreshold ? "Mode: Probability Threshold τ (12 students)" : "Mode: Direct Quadrant Counts (Switch to τ)"}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center border border-slate-800 rounded-xl overflow-hidden font-mono text-xs">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="p-2.5 border border-slate-800">Actual \ Predicted</th>
                <th className="p-2.5 border border-slate-800 text-emerald-300">Pred Positive (1)</th>
                <th className="p-2.5 border border-slate-800 text-slate-300">Pred Negative (0)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2.5 border border-slate-800 font-bold text-cyan-300">Actual Positive (1)</td>
                <td className="p-3 border border-slate-800 bg-emerald-950/35">
                  <div className="text-[10px] text-emerald-300 font-bold">TP (True Positive)</div>
                  <div className="text-lg font-extrabold text-white">{counts.tp}</div>
                </td>
                <td className="p-3 border border-slate-800 bg-rose-950/35">
                  <div className="text-[10px] text-rose-300 font-bold">FN (Type II Miss)</div>
                  <div className="text-lg font-extrabold text-white">{counts.fn}</div>
                </td>
              </tr>
              <tr>
                <td className="p-2.5 border border-slate-800 font-bold text-amber-300">Actual Negative (0)</td>
                <td className="p-3 border border-slate-800 bg-amber-950/30">
                  <div className="text-[10px] text-amber-300 font-bold">FP (Type I False Alarm)</div>
                  <div className="text-lg font-extrabold text-white">{counts.fp}</div>
                </td>
                <td className="p-3 border border-slate-800 bg-slate-900/60">
                  <div className="text-[10px] text-sky-300 font-bold">TN (True Negative)</div>
                  <div className="text-lg font-extrabold text-white">{counts.tn}</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 font-mono">
          {[
            { label: "Accuracy", val: metrics.acc, color: "text-white" },
            { label: "Precision", val: metrics.prec, color: "text-amber-300" },
            { label: "Recall / Sens", val: metrics.rec, color: "text-emerald-300" },
            { label: "Specificity", val: metrics.spec, color: "text-cyan-300" },
            { label: "F1-Score", val: metrics.f1, color: "text-indigo-300" }
          ].map((m) => (
            <div key={m.label} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center">
              <div className="text-[10px] text-slate-400">{m.label}</div>
              <div className={clsx("text-sm font-bold", m.color)}>{(m.val * 100).toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        {useCohortThreshold ? (
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="font-semibold text-cyan-300">Decision Cutoff Threshold τ</span>
              <span className="font-mono font-bold text-white">τ = {threshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.10"
              max="0.95"
              step="0.05"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300 space-y-1">
              <div>• Raising τ makes alerts stricter -> Precision rises, Recall drops.</div>
              <div>• Lowering τ catches more positives -> Recall rises, False Positives climb!</div>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            <div className="font-semibold text-slate-300">Adjust Matrix Quadrant Counts</div>
            {[
              { label: "TP (Correct Positive Hit)", val: tp, set: setTp, accent: "accent-emerald-400" },
              { label: "FP (False Alarm / Type I Error)", val: fp, set: setFp, accent: "accent-amber-400" },
              { label: "FN (Missed Positive / Type II Error)", val: fn, set: setFn, accent: "accent-rose-400" },
              { label: "TN (Correct Rejection)", val: tn, set: setTn, accent: "accent-sky-400" }
            ].map((q) => (
              <div key={q.label}>
                <div className="flex justify-between text-[11px]">
                  <span>{q.label}</span>
                  <span className="font-mono font-bold text-white">{q.val}</span>
                </div>
                <input type="range" min="0" max="100" step="1" value={q.val} onChange={(e) => q.set(Number(e.target.value))} className={`w-full ${q.accent}`} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Mode 2: Accuracy Paradox, Harmonic F1 vs Arithmetic Mean ----------
function MetricsF1ParadoxStudio() {
  const [precision, setPrecision] = useState(0.90);
  const [recall, setRecall] = useState(0.20);
  const [minorityPct, setMinorityPct] = useState(2);

  const calc = useMemo(() => {
    const arithMean = (precision + recall) / 2;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const beta = 0.5;
    const f05 = precision + recall > 0 ? ((1 + beta ** 2) * precision * recall) / ((beta ** 2) * precision + recall) : 0;
    const f2 = precision + recall > 0 ? (5 * precision * recall) / (4 * precision + recall) : 0;
    const dummyAcc = 100 - minorityPct;
    return { arithMean, f1, f05, f2, dummyAcc };
  }, [precision, recall, minorityPct]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Harmonic F1-Score vs Arithmetic Mean &amp; Imbalance Paradox
          </span>
          <span className="px-2.5 py-1 rounded-lg font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
            F1 = {(calc.f1 * 100).toFixed(1)}% vs AM = {(calc.arithMean * 100).toFixed(1)}%
          </span>
        </div>

        {/* SVG Bar comparison */}
        <svg viewBox="0 0 430 140" className="w-full h-36 bg-slate-900/70 rounded-xl border border-slate-800">
          {[
            { label: "Precision", val: precision, y: 18, color: "#fbbf24" },
            { label: "Recall", val: recall, y: 46, color: "#34d399" },
            { label: "Arithmetic Mean", val: calc.arithMean, y: 74, color: "#94a3b8" },
            { label: "Harmonic F1-Score", val: calc.f1, y: 102, color: "#6366f1" }
          ].map((b) => (
            <g key={b.label}>
              <text x="12" y={b.y + 13} fill="#cbd5e1" fontSize="10" fontFamily="monospace">{b.label}</text>
              <rect x="130" y={b.y} width={Math.max(4, b.val * 235)} height="18" rx="4" fill={b.color} />
              <text x={138 + b.val * 235} y={b.y + 13} fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                {(b.val * 100).toFixed(1)}%
              </text>
            </g>
          ))}
        </svg>

        <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">F0.5 (Precision Weighted)</div>
            <div className="text-sm font-bold text-amber-300">{(calc.f05 * 100).toFixed(2)}%</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">F2 (Recall Weighted)</div>
            <div className="text-sm font-bold text-emerald-300">{(calc.f2 * 100).toFixed(2)}%</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between"><span>Precision = TP/(TP+FP)</span><span className="font-mono text-amber-300 font-bold">{(precision * 100).toFixed(0)}%</span></div>
          <input type="range" min="0.02" max="1.00" step="0.02" value={precision} onChange={(e) => setPrecision(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Recall = TP/(TP+FN)</span><span className="font-mono text-emerald-300 font-bold">{(recall * 100).toFixed(0)}%</span></div>
          <input type="range" min="0.02" max="1.00" step="0.02" value={recall} onChange={(e) => setRecall(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Positive Minority Prevalence</span><span className="font-mono text-rose-300 font-bold">{minorityPct}% Positive</span></div>
          <input type="range" min="1" max="50" step="1" value={minorityPct} onChange={(e) => setMinorityPct(Number(e.target.value))} className="w-full accent-rose-400" />
        </div>
        <div className="p-2.5 rounded-xl bg-rose-950/25 border border-rose-500/30 text-[11px] text-rose-200">
          Accuracy Paradox Proof: Even a broken all-negative classifier scores <strong>{calc.dummyAcc}% Accuracy</strong> on {minorityPct}% minority data while catching <strong>0% Recall</strong> (`F1 = 0.0%`)!
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Sensitivity vs Specificity & Prevalence PPV Studio ----------
function SensitivitySpecificityStudio() {
  const [sensitivity, setSensitivity] = useState(0.92);
  const [specificity, setSpecificity] = useState(0.90);
  const [prevalence, setPrevalence] = useState(0.05);

  const stats = useMemo(() => {
    const N = 1000;
    const pos = Math.round(N * prevalence);
    const neg = N - pos;
    const tp = pos * sensitivity;
    const fn = pos - tp;
    const tn = neg * specificity;
    const fp = neg - tn;
    const fpr = 1 - specificity;
    const ppv = tp + fp > 0 ? tp / (tp + fp) : 0;
    const npv = tn + fn > 0 ? tn / (tn + fn) : 0;
    return { pos, neg, tp, fn, tn, fp, fpr, ppv, npv };
  }, [sensitivity, specificity, prevalence]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Clinical Screening Simulator (1,000 Patients Breakdown)
          </span>
          <span className="px-2.5 py-1 rounded-lg font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            Precision (PPV) = {(stats.ppv * 100).toFixed(1)}%
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono">
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40">
            <div className="text-[10px] text-emerald-300">TP (Detected Sick)</div>
            <div className="text-base font-bold text-white">{stats.tp.toFixed(1)}</div>
          </div>
          <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40">
            <div className="text-[10px] text-rose-300">FN (Missed Sick)</div>
            <div className="text-base font-bold text-white">{stats.fn.toFixed(1)}</div>
          </div>
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40">
            <div className="text-[10px] text-amber-300">FP (False Alarm)</div>
            <div className="text-base font-bold text-white">{stats.fp.toFixed(1)}</div>
          </div>
          <div className="p-3 rounded-xl bg-sky-950/30 border border-sky-500/40">
            <div className="text-[10px] text-sky-300">TN (True Healthy)</div>
            <div className="text-base font-bold text-white">{stats.tn.toFixed(1)}</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] flex flex-wrap justify-between gap-2">
          <span>FPR (1 − Spec) = <strong className="text-amber-300">{(stats.fpr * 100).toFixed(1)}%</strong></span>
          <span>PPV (Precision) = <strong className="text-emerald-300">{(stats.ppv * 100).toFixed(1)}%</strong></span>
          <span>NPV = <strong className="text-cyan-300">{(stats.npv * 100).toFixed(1)}%</strong></span>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2.5">
        <div>
          <div className="flex justify-between"><span>Sensitivity (TPR = TP/(TP+FN))</span><span className="font-mono text-emerald-300 font-bold">{(sensitivity * 100).toFixed(0)}%</span></div>
          <input type="range" min="0.50" max="0.99" step="0.01" value={sensitivity} onChange={(e) => setSensitivity(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Specificity (TNR = TN/(TN+FP))</span><span className="font-mono text-cyan-300 font-bold">{(specificity * 100).toFixed(0)}%</span></div>
          <input type="range" min="0.50" max="0.99" step="0.01" value={specificity} onChange={(e) => setSpecificity(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Disease Prevalence P(Positive)</span><span className="font-mono text-rose-300 font-bold">{(prevalence * 100).toFixed(0)}%</span></div>
          <input type="range" min="0.01" max="0.50" step="0.01" value={prevalence} onChange={(e) => setPrevalence(Number(e.target.value))} className="w-full accent-rose-400" />
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Comparing Classification Models (LogReg vs KNN) & Business Cost ----------
function ModelComparisonStudio() {
  const [fpCost, setFpCost] = useState(500);
  const [fnCost, setFnCost] = useState(2500);

  const models = useMemo(() => {
    const raw = [
      { name: "Logistic Regression", tp: 42, fp: 6, fn: 8, tn: 44, trainMs: "12 ms", inferMs: "0.05 ms" },
      { name: "KNN (K = 5, Scaled)", tp: 45, fp: 9, fn: 5, tn: 41, trainMs: "1 ms", inferMs: "8.40 ms" },
      { name: "KNN (K = 1, Unscaled)", tp: 31, fp: 18, fn: 19, tn: 32, trainMs: "1 ms", inferMs: "8.20 ms" }
    ];
    return raw.map((m) => {
      const N = m.tp + m.fp + m.fn + m.tn;
      const acc = (m.tp + m.tn) / N;
      const prec = m.tp / (m.tp + m.fp);
      const rec = m.tp / (m.tp + m.fn);
      const f1 = (2 * prec * rec) / (prec + rec);
      const totalCost = m.fp * fpCost + m.fn * fnCost;
      return { ...m, acc, prec, rec, f1, totalCost };
    });
  }, [fpCost, fnCost]);

  const lowestCost = Math.min(...models.map((m) => m.totalCost));

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
        <div>
          <div className="flex justify-between"><span>Cost of 1 False Positive (₹)</span><span className="font-mono text-amber-300 font-bold">₹{fpCost}</span></div>
          <input type="range" min="100" max="5000" step="100" value={fpCost} onChange={(e) => setFpCost(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Cost of 1 False Negative (₹)</span><span className="font-mono text-rose-300 font-bold">₹{fnCost}</span></div>
          <input type="range" min="100" max="10000" step="100" value={fnCost} onChange={(e) => setFnCost(Number(e.target.value))} className="w-full accent-rose-400" />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950">
        <table className="w-full text-left font-mono text-[11px]">
          <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="p-2.5">Model (N=100 Test)</th>
              <th className="p-2.5">Accuracy</th>
              <th className="p-2.5">Precision</th>
              <th className="p-2.5">Recall</th>
              <th className="p-2.5">F1-Score</th>
              <th className="p-2.5">Total Cost (₹)</th>
              <th className="p-2.5">Query Latency</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {models.map((m) => {
              const best = m.totalCost === lowestCost;
              return (
                <tr key={m.name} className={clsx(best && "bg-emerald-950/25")}>
                  <td className="p-2.5 font-bold text-white">
                    {m.name} {best && <span className="ml-1 text-[10px] text-emerald-400">★ Best Cost</span>}
                  </td>
                  <td className="p-2.5">{(m.acc * 100).toFixed(1)}%</td>
                  <td className="p-2.5 text-amber-300">{(m.prec * 100).toFixed(1)}%</td>
                  <td className="p-2.5 text-emerald-300">{(m.rec * 100).toFixed(1)}%</td>
                  <td className="p-2.5 text-indigo-300">{(m.f1 * 100).toFixed(1)}%</td>
                  <td className="p-2.5 font-bold text-cyan-300">₹{m.totalCost.toLocaleString("en-IN")}</td>
                  <td className="p-2.5 text-slate-400">{m.inferMs}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Mode 5: Step-by-Step Worked Examples Interactive Explorer ----------
const WORKED_DATA = {
  construct: {
    title: "Worked Example 1: Constructing Confusion Matrix from 12 Predictions",
    yTrue: [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    yPred: [1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0],
    note: "Positive=6 (TP=5, FN=1); Negative=6 (FP=1, TN=5). Notice Accuracy=(5+5)/12=83.3%."
  },
  exam: {
    title: "Worked Examples 2–5: Full Metric Audit (TP=40, FP=10, FN=5, TN=45)",
    tp: 40, fp: 10, fn: 5, tn: 45,
    note: "Accuracy = 85/100 = 85.0% | Precision = 40/50 = 80.0% | Recall = 40/45 = 88.9% | F1 = 2×0.80×0.889/(1.689) = 84.2%."
  }
};

function WorkedEvaluatorStudio() {
  const [tab, setTab] = useState("exam");
  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setTab("construct")} className={clsx("px-3 py-1.5 rounded-lg border font-bold cursor-pointer", tab === "construct" ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700")}>
          Worked 1: Raw Arrays → Matrix
        </button>
        <button onClick={() => setTab("exam")} className={clsx("px-3 py-1.5 rounded-lg border font-bold cursor-pointer", tab === "exam" ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 border-slate-700")}>
          Worked 2–5: Acc / Prec / Rec / F1
        </button>
      </div>

      {tab === "construct" ? (
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono">
          <div className="text-cyan-300 font-bold">{WORKED_DATA.construct.title}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
            <div>y_actual = {JSON.stringify(WORKED_DATA.construct.yTrue)}</div>
            <div>y_pred   = {JSON.stringify(WORKED_DATA.construct.yPred)}</div>
          </div>
          <div className="text-emerald-300">{WORKED_DATA.construct.note}</div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 font-mono">
          <div className="text-cyan-300 font-bold">{WORKED_DATA.exam.title}</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center pt-1">
            <div className="p-2 rounded bg-slate-900 border border-slate-800">Acc: <strong className="text-white">85.0%</strong></div>
            <div className="p-2 rounded bg-slate-900 border border-slate-800">Prec: <strong className="text-amber-300">80.0%</strong></div>
            <div className="p-2 rounded bg-slate-900 border border-slate-800">Rec: <strong className="text-emerald-300">88.9%</strong></div>
            <div className="p-2 rounded bg-slate-900 border border-slate-800">F1: <strong className="text-indigo-300">84.2%</strong></div>
          </div>
          <div className="text-slate-300 text-[11px]">{WORKED_DATA.exam.note}</div>
        </div>
      )}
    </div>
  );
}

export default function ClsEvalInteractiveStudio({ mode = "confusion" }) {
  if (mode === "metrics") return <MetricsF1ParadoxStudio />;
  if (mode === "sensitivity") return <SensitivitySpecificityStudio />;
  if (mode === "compare") return <ModelComparisonStudio />;
  if (mode === "worked") return <WorkedEvaluatorStudio />;
  return <ConfusionMatrixStudio />;
}
