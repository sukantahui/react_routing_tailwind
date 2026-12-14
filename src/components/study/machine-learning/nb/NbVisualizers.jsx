import React, { useState, useMemo } from "react";
import clsx from "clsx";

// ---------- Mode 1: Bayes' Theorem Probability Tree & Base-Rate Studio ----------
function BayesTheoremStudio() {
  const [prior, setPrior] = useState(0.05); // P(H): base rate e.g. 5% disease or spam
  const [sensitivity, setSensitivity] = useState(0.92); // P(E|H)
  const [fpr, setFpr] = useState(0.08); // P(E|not H)

  const calc = useMemo(() => {
    const pNotH = 1 - prior;
    const truePos = prior * sensitivity;
    const falsePos = pNotH * fpr;
    const pEvidence = truePos + falsePos;
    const posterior = pEvidence > 0 ? truePos / pEvidence : 0;
    const bayesFactor = fpr > 0 ? sensitivity / fpr : Infinity;
    return { pNotH, truePos, falsePos, pEvidence, posterior, bayesFactor };
  }, [prior, sensitivity, fpr]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Bayes&apos; Theorem Updating Visual (Prior × Likelihood / Evidence)
          </span>
          <span className="px-2.5 py-1 rounded-lg font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            P(H | E) = {(calc.posterior * 100).toFixed(2)}%
          </span>
        </div>

        {/* SVG Proportional Unit-Square + Tree Flow */}
        <svg viewBox="0 0 460 220" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          {/* Population Box (Unit Square Split Vertically by Prior) */}
          <text x="16" y="18" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Unit Population Space (1,000 cases shown proportionally)
          </text>
          {(() => {
            const boxX = 20;
            const boxY = 28;
            const boxW = 190;
            const boxH = 160;
            const splitX = boxX + Math.max(12, Math.min(boxW - 12, prior * boxW));
            const hPosH = sensitivity * boxH;
            const nhPosH = fpr * boxH;
            return (
              <g>
                {/* H background (Fn region) */}
                <rect x={boxX} y={boxY} width={splitX - boxX} height={boxH} fill="#1e293b" stroke="#475569" strokeWidth="1" />
                {/* H True Positive area */}
                <rect x={boxX} y={boxY + (boxH - hPosH)} width={splitX - boxX} height={hPosH} fill="#10b981" fillOpacity="0.65" />
                {/* Not H background */}
                <rect x={splitX} y={boxY} width={boxX + boxW - splitX} height={boxH} fill="#0f172a" stroke="#475569" strokeWidth="1" />
                {/* Not H False Positive area */}
                <rect x={splitX} y={boxY + (boxH - nhPosH)} width={boxX + boxW - splitX} height={nhPosH} fill="#f43f5e" fillOpacity="0.55" />

                <text x={boxX + 4} y={boxY + boxH + 14} fill="#34d399" fontSize="9" fontFamily="monospace">
                  H: {(prior * 100).toFixed(1)}%
                </text>
                <text x={splitX + 4} y={boxY + boxH + 14} fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  ¬H: {(calc.pNotH * 100).toFixed(1)}%
                </text>
              </g>
            );
          })()}

          {/* Animated Flow Arrows & Probability Breakdown */}
          <line x1="218" y1="75" x2="256" y2="75" stroke="#34d399" strokeWidth="2" strokeDasharray="5 3">
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.4s" repeatCount="indefinite" />
          </line>
          <line x1="218" y1="140" x2="256" y2="140" stroke="#fb7185" strokeWidth="2" strokeDasharray="5 3">
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.4s" repeatCount="indefinite" />
          </line>

          {/* Right breakdown cards inside SVG */}
          <rect x="260" y="32" width="185" height="54" rx="8" fill="#064e3b" fillOpacity="0.45" stroke="#10b981" strokeOpacity="0.6" />
          <text x="270" y="50" fill="#6ee7b7" fontSize="10" fontWeight="bold">True Evidence Hits P(H∩E)</text>
          <text x="270" y="66" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
            {prior.toFixed(2)} × {sensitivity.toFixed(2)} = {calc.truePos.toFixed(4)}
          </text>
          <text x="270" y="80" fill="#a7f3d0" fontSize="9" fontFamily="monospace">
            ≈ {Math.round(calc.truePos * 1000)} / 1000 people
          </text>

          <rect x="260" y="96" width="185" height="54" rx="8" fill="#4c0519" fillOpacity="0.45" stroke="#f43f5e" strokeOpacity="0.6" />
          <text x="270" y="114" fill="#fda4af" fontSize="10" fontWeight="bold">False Alarms P(¬H∩E)</text>
          <text x="270" y="130" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
            {calc.pNotH.toFixed(2)} × {fpr.toFixed(2)} = {calc.falsePos.toFixed(4)}
          </text>
          <text x="270" y="144" fill="#fecdd3" fontSize="9" fontFamily="monospace">
            ≈ {Math.round(calc.falsePos * 1000)} / 1000 people
          </text>

          <rect x="260" y="160" width="185" height="44" rx="8" fill="#1e1b4b" stroke="#6366f1" strokeOpacity="0.7" />
          <text x="270" y="177" fill="#a5b4fc" fontSize="9" fontWeight="bold">
            POSTERIOR P(H|E) = TP / (TP + FP)
          </text>
          <text x="270" y="194" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
            {calc.truePos.toFixed(4)} / {calc.pEvidence.toFixed(4)} = {(calc.posterior * 100).toFixed(2)}%
          </text>
        </svg>

        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300 font-mono">
          💡 Notice the <strong>Base-Rate Fallacy</strong>: even with {(sensitivity * 100).toFixed(0)}% test sensitivity, a rare base prior ({(prior * 100).toFixed(1)}%) keeps false positives competitive with true positives!
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between">
            <span>Prior Base Rate P(H)</span>
            <span className="font-mono text-emerald-300 font-bold">{(prior * 100).toFixed(1)}%</span>
          </div>
          <input type="range" min="0.01" max="0.80" step="0.01" value={prior} onChange={(e) => setPrior(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
        <div>
          <div className="flex justify-between">
            <span>Likelihood / Sensitivity P(E | H)</span>
            <span className="font-mono text-cyan-300 font-bold">{(sensitivity * 100).toFixed(0)}%</span>
          </div>
          <input type="range" min="0.10" max="0.99" step="0.01" value={sensitivity} onChange={(e) => setSensitivity(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between">
            <span>False Positive Rate P(E | ¬H)</span>
            <span className="font-mono text-rose-300 font-bold">{(fpr * 100).toFixed(0)}%</span>
          </div>
          <input type="range" min="0.01" max="0.50" step="0.01" value={fpr} onChange={(e) => setFpr(Number(e.target.value))} className="w-full accent-rose-400" />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 text-[11px]">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Marginal P(E)</div>
            <div className="font-mono font-bold text-indigo-300 text-sm">{calc.pEvidence.toFixed(4)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Likelihood Ratio (LR+)</div>
            <div className="font-mono font-bold text-amber-300 text-sm">{calc.bayesFactor.toFixed(2)}×</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {[
            { label: "Medical Rare (1%)", p: 0.01, s: 0.95, f: 0.05 },
            { label: "Spam Filter (30%)", p: 0.30, s: 0.85, f: 0.04 },
            { label: "Balanced 50/50", p: 0.50, s: 0.80, f: 0.20 }
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                setPrior(preset.p);
                setSensitivity(preset.s);
                setFpr(preset.f);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-indigo-600/30 border border-slate-700 text-[11px] font-semibold text-slate-200 cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Conditional Probability & Contingency Table Studio ----------
function ConditionalTableStudio() {
  // Interactive counts for Event A (Pass Exam) vs Event B (Attended Mock Revision)
  const [tp, setTp] = useState(42); // A & B
  const [fn, setFn] = useState(8);  // A & not B
  const [fp, setFp] = useState(10); // not A & B
  const [tn, setTn] = useState(40); // not A & not B

  const m = useMemo(() => {
    const N = tp + fn + fp + tn;
    const rowA = tp + fn;
    const rowNotA = fp + tn;
    const colB = tp + fp;
    const colNotB = fn + tn;
    const pJoint = N > 0 ? tp / N : 0;
    const pA = N > 0 ? rowA / N : 0;
    const pB = N > 0 ? colB / N : 0;
    const pAgivenB = colB > 0 ? tp / colB : 0;
    const pBgivenA = rowA > 0 ? tp / rowA : 0;
    const ratioLift = pA > 0 ? pAgivenB / pA : 0;
    return { N, rowA, rowNotA, colB, colNotB, pJoint, pA, pB, pAgivenB, pBgivenA, ratioLift };
  }, [tp, fn, fp, tn]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Interactive 2×2 Contingency Matrix (Barrackpore Cohort)
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-cyan-300">
            Total N = {m.N} students
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center border border-slate-800 rounded-xl overflow-hidden font-mono text-xs">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="p-2.5 border border-slate-800">Event Space</th>
                <th className="p-2.5 border border-slate-800 text-cyan-300">B = Attended Revision</th>
                <th className="p-2.5 border border-slate-800 text-slate-400">¬B = Skipped Revision</th>
                <th className="p-2.5 border border-slate-800 text-indigo-300">Row Marginal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2.5 border border-slate-800 font-bold text-emerald-300">A = Passed</td>
                <td className="p-2.5 border border-slate-800 bg-emerald-950/30 font-bold text-white">{tp}</td>
                <td className="p-2.5 border border-slate-800">{fn}</td>
                <td className="p-2.5 border border-slate-800 text-indigo-300">{m.rowA} (P(A)={(m.pA).toFixed(2)})</td>
              </tr>
              <tr>
                <td className="p-2.5 border border-slate-800 font-bold text-rose-300">¬A = Failed</td>
                <td className="p-2.5 border border-slate-800">{fp}</td>
                <td className="p-2.5 border border-slate-800">{tn}</td>
                <td className="p-2.5 border border-slate-800 text-slate-400">{m.rowNotA}</td>
              </tr>
              <tr className="bg-slate-900/70">
                <td className="p-2.5 border border-slate-800 text-indigo-300 font-bold">Col Marginal</td>
                <td className="p-2.5 border border-slate-800 text-cyan-300">{m.colB} (P(B)={(m.pB).toFixed(2)})</td>
                <td className="p-2.5 border border-slate-800 text-slate-400">{m.colNotB}</td>
                <td className="p-2.5 border border-slate-800 font-bold text-white">{m.N}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400 text-[11px]">Joint P(A ∩ B)</div>
            <div className="font-mono font-bold text-white text-sm">{tp}/{m.N} = {m.pJoint.toFixed(3)}</div>
          </div>
          <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/40">
            <div className="text-cyan-300 text-[11px]">Forward P(A | B)</div>
            <div className="font-mono font-bold text-cyan-200 text-sm">{tp}/{m.colB} = {m.pAgivenB.toFixed(3)}</div>
          </div>
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40">
            <div className="text-amber-300 text-[11px]">Reverse P(B | A)</div>
            <div className="font-mono font-bold text-amber-200 text-sm">{tp}/{m.rowA} = {m.pBgivenA.toFixed(3)}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2.5">
        <div className="text-slate-300 font-semibold">Adjust Cell Counts (Click & Drag)</div>
        {[
          { label: "A ∩ B (Passed & Revised)", val: tp, set: setTp, accent: "accent-emerald-400" },
          { label: "A ∩ ¬B (Passed & Skipped)", val: fn, set: setFn, accent: "accent-indigo-400" },
          { label: "¬A ∩ B (Failed & Revised)", val: fp, set: setFp, accent: "accent-rose-400" },
          { label: "¬A ∩ ¬B (Failed & Skipped)", val: tn, set: setTn, accent: "accent-slate-400" }
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-[11px]">
              <span>{item.label}</span>
              <span className="font-mono font-bold text-white">{item.val}</span>
            </div>
            <input type="range" min="1" max="80" step="1" value={item.val} onChange={(e) => item.set(Number(e.target.value))} className={`w-full ${item.accent}`} />
          </div>
        ))}
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
          Asymmetry Proof: <strong>P(A|B) = {(m.pAgivenB * 100).toFixed(1)}%</strong> restricts denominator to column B ({m.colB}), whereas <strong>P(B|A) = {(m.pBgivenA * 100).toFixed(1)}%</strong> restricts to row A ({m.rowA}). Lift = {m.ratioLift.toFixed(2)}×.
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Conditional Independence & Laplace Smoothing Studio ----------
function IndependenceSmoothingStudio() {
  const [alpha, setAlpha] = useState(1.0); // Laplace smoothing parameter
  const [nFeatures, setNFeatures] = useState(4);
  const [zeroCountToggle, setZeroCountToggle] = useState(true);

  const countsClassYes = useMemo(() => ({ total: 9, vocab: 4, w1: 4, w2: zeroCountToggle ? 0 : 2, w3: 5 }), [zeroCountToggle]);
  const countsClassNo = useMemo(() => ({ total: 5, vocab: 4, w1: 2, w2: 2, w3: 1 }), []);

  const smoothed = useMemo(() => {
    const calcP = (count, total, k) => (count + alpha) / (total + alpha * k);
    const pYes1 = calcP(countsClassYes.w1, countsClassYes.total, countsClassYes.vocab);
    const pYes2 = calcP(countsClassYes.w2, countsClassYes.total, countsClassYes.vocab);
    const pYes3 = calcP(countsClassYes.w3, countsClassYes.total, countsClassYes.vocab);
    const priorYes = countsClassYes.total / (countsClassYes.total + countsClassNo.total);
    const scoreYes = priorYes * pYes1 * pYes2 * pYes3;

    const pNo1 = calcP(countsClassNo.w1, countsClassNo.total, countsClassNo.vocab);
    const pNo2 = calcP(countsClassNo.w2, countsClassNo.total, countsClassNo.vocab);
    const pNo3 = calcP(countsClassNo.w3, countsClassNo.total, countsClassNo.vocab);
    const priorNo = countsClassNo.total / (countsClassYes.total + countsClassNo.total);
    const scoreNo = priorNo * pNo1 * pNo2 * pNo3;

    const sumScores = scoreYes + scoreNo;
    const postYes = sumScores > 0 ? scoreYes / sumScores : 0;
    const postNo = sumScores > 0 ? scoreNo / sumScores : 0;

    return {
      pYes1,
      pYes2,
      pYes3,
      scoreYes,
      scoreNo,
      postYes,
      postNo,
      fullJointParams: Math.pow(2, nFeatures) - 1,
      naiveParams: nFeatures
    };
  }, [alpha, countsClassYes, countsClassNo, nFeatures]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Zero-Frequency Collapse vs Laplace Smoothing (α)
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-mono font-bold border", smoothed.scoreYes === 0 ? "bg-rose-500/20 text-rose-300 border-rose-500/40" : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40")}>
            {smoothed.scoreYes === 0 ? "ZERO COLLAPSE (0.0000)!" : `Posterior(Yes) = ${(smoothed.postYes * 100).toFixed(1)}%`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="text-emerald-400 font-bold">Class = YES (n=9, V=4)</div>
            <div>P(x₁|Yes) = ({countsClassYes.w1}+{alpha.toFixed(1)})/(9+{(4 * alpha).toFixed(1)}) = {smoothed.pYes1.toFixed(3)}</div>
            <div className={clsx(smoothed.pYes2 === 0 && "text-rose-400 font-bold")}>
              P(x₂|Yes) = ({countsClassYes.w2}+{alpha.toFixed(1)})/(9+{(4 * alpha).toFixed(1)}) = {smoothed.pYes2.toFixed(3)}
            </div>
            <div>P(x₃|Yes) = ({countsClassYes.w3}+{alpha.toFixed(1)})/(9+{(4 * alpha).toFixed(1)}) = {smoothed.pYes3.toFixed(3)}</div>
            <div className="pt-1 border-t border-slate-800 text-cyan-300">
              Unnorm Score(Yes) = {smoothed.scoreYes.toFixed(5)}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="text-amber-300 font-bold">Parameter Scaling (d={nFeatures} Binary)</div>
            <div>Full Joint Table: <strong>2^{nFeatures} - 1 = {smoothed.fullJointParams}</strong> params per class</div>
            <div>Naive Independence: <strong>{smoothed.naiveParams}</strong> params per class</div>
            <div className="pt-1 border-t border-slate-800 text-emerald-300">
              Compression Saved: {((1 - smoothed.naiveParams / Math.max(1, smoothed.fullJointParams)) * 100).toFixed(1)}% fewer parameters!
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between">
            <span>Laplace / Lidstone Smoothing α</span>
            <span className="font-mono text-cyan-300 font-bold">α = {alpha.toFixed(1)}</span>
          </div>
          <input type="range" min="0" max="3" step="0.5" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between">
            <span>Binary Feature Count d</span>
            <span className="font-mono text-indigo-300 font-bold">d = {nFeatures}</span>
          </div>
          <input type="range" min="2" max="15" step="1" value={nFeatures} onChange={(e) => setNFeatures(Number(e.target.value))} className="w-full accent-indigo-400" />
        </div>
        <button
          onClick={() => setZeroCountToggle((prev) => !prev)}
          className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 font-semibold text-slate-200 cursor-pointer"
        >
          Toggle Count(x₂ | Yes): Currently {zeroCountToggle ? "0 (Unseen Feature!)" : "2 (Observed)"}
        </button>
      </div>
    </div>
  );
}

// ---------- Mode 4: Prior, Likelihood, Posterior & Log-Sum Underflow Studio ----------
function PosteriorLogStudio() {
  const [priorC1, setPriorC1] = useState(0.40);
  const [likeC1, setLikeC1] = useState(0.25);
  const [likeC0, setLikeC0] = useState(0.10);
  const [repeatFeatures, setRepeatFeatures] = useState(5);

  const stats = useMemo(() => {
    const priorC0 = 1 - priorC1;
    const raw1 = priorC1 * Math.pow(likeC1, repeatFeatures);
    const raw0 = priorC0 * Math.pow(likeC0, repeatFeatures);
    const log1 = Math.log(priorC1) + repeatFeatures * Math.log(likeC1);
    const log0 = Math.log(priorC0) + repeatFeatures * Math.log(likeC0);
    const maxLog = Math.max(log1, log0);
    const exp1 = Math.exp(log1 - maxLog);
    const exp0 = Math.exp(log0 - maxLog);
    const post1 = exp1 / (exp1 + exp0);
    const post0 = 1 - post1;
    return { priorC0, raw1, raw0, log1, log0, post1, post0 };
  }, [priorC1, likeC1, likeC0, repeatFeatures]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Prior × Likelihood → Log-Probability Score → Normalized Posterior
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-mono font-bold border", stats.post1 >= 0.5 ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-amber-500/20 text-amber-300 border-amber-500/40")}>
            Winner: Class {stats.post1 >= 0.5 ? "1" : "0"} ({(Math.max(stats.post1, stats.post0) * 100).toFixed(2)}%)
          </span>
        </div>

        {/* SVG Posterior Horizontal Probability Bar */}
        <svg viewBox="0 0 420 90" className="w-full h-24 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="14" y="20" fill="#94a3b8" fontSize="10" fontFamily="monospace">Normalized Posterior Probability Split</text>
          <rect x="14" y="30" width={Math.max(4, stats.post1 * 392)} height="26" rx="4" fill="#10b981" />
          <rect x={14 + stats.post1 * 392} y="30" width={Math.max(4, stats.post0 * 392)} height="26" rx="4" fill="#f59e0b" />
          <text x="16" y="74" fill="#34d399" fontSize="10" fontFamily="monospace">P(C1|X) = {(stats.post1 * 100).toFixed(2)}%</text>
          <text x="275" y="74" fill="#fbbf24" fontSize="10" fontFamily="monospace">P(C0|X) = {(stats.post0 * 100).toFixed(2)}%</text>
        </svg>

        <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="text-emerald-400 font-bold">Class 1 Metrics</div>
            <div>Raw Product: {stats.raw1.toExponential(3)}</div>
            <div>Log Score: {stats.log1.toFixed(3)}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="text-amber-300 font-bold">Class 0 Metrics</div>
            <div>Raw Product: {stats.raw0.toExponential(3)}</div>
            <div>Log Score: {stats.log0.toFixed(3)}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2.5">
        <div>
          <div className="flex justify-between"><span>Class 1 Prior P(C₁)</span><span className="font-mono text-emerald-300 font-bold">{priorC1.toFixed(2)}</span></div>
          <input type="range" min="0.05" max="0.95" step="0.05" value={priorC1} onChange={(e) => setPriorC1(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Per-Feature P(x_i | C₁)</span><span className="font-mono text-cyan-300 font-bold">{likeC1.toFixed(2)}</span></div>
          <input type="range" min="0.02" max="0.90" step="0.02" value={likeC1} onChange={(e) => setLikeC1(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Per-Feature P(x_i | C₀)</span><span className="font-mono text-amber-300 font-bold">{likeC0.toFixed(2)}</span></div>
          <input type="range" min="0.02" max="0.90" step="0.02" value={likeC0} onChange={(e) => setLikeC0(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Feature Chain Length d</span><span className="font-mono text-indigo-300 font-bold">{repeatFeatures} terms</span></div>
          <input type="range" min="1" max="120" step="1" value={repeatFeatures} onChange={(e) => setRepeatFeatures(Number(e.target.value))} className="w-full accent-indigo-400" />
        </div>
        {repeatFeatures > 45 && (
          <div className="p-2 rounded-lg bg-rose-950/30 border border-rose-500/40 text-[11px] text-rose-300">
            Notice raw product approaches IEEE-754 underflow while log-sum stays clean and stable!
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Mode 5: Text & Spam Bag-of-Words Interactive Classifier ----------
const SPAM_VOCAB = {
  free: { spam: 8, ham: 1 },
  offer: { spam: 7, ham: 2 },
  urgent: { spam: 6, ham: 2 },
  prize: { spam: 9, ham: 0 },
  lottery: { spam: 8, ham: 0 },
  lecture: { spam: 0, ham: 9 },
  barrackpore: { spam: 1, ham: 7 },
  notes: { spam: 1, ham: 8 },
  python: { spam: 0, ham: 10 },
  exam: { spam: 2, ham: 8 }
};

function TextSpamStudio() {
  const [selectedTokens, setSelectedTokens] = useState(["free", "prize", "lecture"]);
  const [alpha, setAlpha] = useState(1.0);

  const toggleToken = (tok) => {
    setSelectedTokens((prev) =>
      prev.includes(tok) ? prev.filter((t) => t !== tok) : [...prev, tok]
    );
  };

  const result = useMemo(() => {
    const tokens = Object.keys(SPAM_VOCAB);
    const V = tokens.length;
    const totalSpamWords = tokens.reduce((acc, t) => acc + SPAM_VOCAB[t].spam, 0);
    const totalHamWords = tokens.reduce((acc, t) => acc + SPAM_VOCAB[t].ham, 0);
    const priorSpam = 0.40;
    const priorHam = 0.60;

    let logSpam = Math.log(priorSpam);
    let logHam = Math.log(priorHam);

    const breakdown = selectedTokens.map((t) => {
      const cSpam = SPAM_VOCAB[t].spam;
      const cHam = SPAM_VOCAB[t].ham;
      const pSpam = (cSpam + alpha) / (totalSpamWords + alpha * V);
      const pHam = (cHam + alpha) / (totalHamWords + alpha * V);
      const logOdds = pSpam > 0 && pHam > 0 ? Math.log(pSpam / pHam) : cSpam > cHam ? 10 : -10;
      logSpam += pSpam > 0 ? Math.log(pSpam) : -999;
      logHam += pHam > 0 ? Math.log(pHam) : -999;
      return { token: t, cSpam, cHam, pSpam, pHam, logOdds };
    });

    const m = Math.max(logSpam, logHam);
    const eSpam = Math.exp(logSpam - m);
    const eHam = Math.exp(logHam - m);
    const postSpam = eSpam / (eSpam + eHam);

    return { breakdown, postSpam, postHam: 1 - postSpam, totalSpamWords, totalHamWords, V };
  }, [selectedTokens, alpha]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Multinomial Bag-of-Words Email Spam Filter
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-mono font-bold border", result.postSpam >= 0.5 ? "bg-rose-500/20 text-rose-300 border-rose-500/40" : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40")}>
            {result.postSpam >= 0.5 ? "CLASSIFIED: SPAM" : "CLASSIFIED: HAM (SAFE)"} ({(Math.max(result.postSpam, result.postHam) * 100).toFixed(1)}%)
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {Object.keys(SPAM_VOCAB).map((tok) => {
            const active = selectedTokens.includes(tok);
            return (
              <button
                key={tok}
                onClick={() => toggleToken(tok)}
                className={clsx(
                  "px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer transition-all",
                  active ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                )}
              >
                {active ? "✓ " : "+ "}
                {tok}
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-2">Token</th>
                <th className="p-2">P(w|Spam)</th>
                <th className="p-2">P(w|Ham)</th>
                <th className="p-2">Log-Odds</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {result.breakdown.map((b) => (
                <tr key={b.token}>
                  <td className="p-2 font-bold text-white">{b.token}</td>
                  <td className="p-2 text-rose-300">{b.pSpam.toFixed(4)}</td>
                  <td className="p-2 text-emerald-300">{b.pHam.toFixed(4)}</td>
                  <td className={clsx("p-2 font-bold", b.logOdds >= 0 ? "text-rose-400" : "text-emerald-400")}>
                    {b.logOdds >= 0 ? `+${b.logOdds.toFixed(2)} (Spam)` : `${b.logOdds.toFixed(2)} (Ham)`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between">
            <span>Laplace α (V = {result.V})</span>
            <span className="font-mono text-cyan-300 font-bold">α = {alpha.toFixed(1)}</span>
          </div>
          <input type="range" min="0" max="3" step="0.5" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1">
          <div className="flex justify-between text-rose-300">
            <span>P(Spam | Message)</span>
            <strong>{(result.postSpam * 100).toFixed(2)}%</strong>
          </div>
          <div className="flex justify-between text-emerald-300">
            <span>P(Ham | Message)</span>
            <strong>{(result.postHam * 100).toFixed(2)}%</strong>
          </div>
          <div className="text-[10px] text-slate-400 pt-1">
            Corpus totals: N_spam={result.totalSpamWords}, N_ham={result.totalHamWords}, Priors: 0.40 / 0.60
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 6: Step-by-Step Worked Examples & Variant Explorer ----------
function WorkedVariantStudio() {
  const [scenario, setScenario] = useState("cricket");
  const [outlook, setOutlook] = useState("Sunny");
  const [humidity, setHumidity] = useState("High");
  const [attendance, setAttendance] = useState("Regular");
  const [practice, setPractice] = useState("High");

  const cricketCalc = useMemo(() => {
    // Classic 14-day Weather dataset priors: Yes=9/14, No=5/14
    const pYes = 9 / 14;
    const pNo = 5 / 14;
    const outTable = {
      Sunny: { Yes: 2 / 9, No: 3 / 5 },
      Overcast: { Yes: 4 / 9, No: 0 / 5 },
      Rain: { Yes: 3 / 9, No: 2 / 5 }
    };
    const humTable = {
      High: { Yes: 3 / 9, No: 4 / 5 },
      Normal: { Yes: 6 / 9, No: 1 / 5 }
    };
    const scoreYes = pYes * outTable[outlook].Yes * humTable[humidity].Yes;
    const scoreNo = pNo * outTable[outlook].No * humTable[humidity].No;
    const sum = scoreYes + scoreNo;
    return {
      scoreYes,
      scoreNo,
      postYes: sum > 0 ? scoreYes / sum : 0,
      postNo: sum > 0 ? scoreNo / sum : 0,
      pOutY: outTable[outlook].Yes,
      pOutN: outTable[outlook].No,
      pHumY: humTable[humidity].Yes,
      pHumN: humTable[humidity].No
    };
  }, [outlook, humidity]);

  const studentCalc = useMemo(() => {
    // 10 students in Barrackpore: Distinction=6/10, Merit=4/10
    const pD = 0.6;
    const pM = 0.4;
    const attTable = { Regular: { D: 5 / 6, M: 1 / 4 }, Irregular: { D: 1 / 6, M: 3 / 4 } };
    const pracTable = { High: { D: 5 / 6, M: 1 / 4 }, Low: { D: 1 / 6, M: 3 / 4 } };
    const sD = pD * attTable[attendance].D * pracTable[practice].D;
    const sM = pM * attTable[attendance].M * pracTable[practice].M;
    const sum = sD + sM;
    return { sD, sM, postD: sD / sum, postM: sM / sum };
  }, [attendance, practice]);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setScenario("cricket")}
          className={clsx("px-3 py-1.5 rounded-lg font-bold border cursor-pointer", scenario === "cricket" ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700")}
        >
          1. Categorical Weather (Play = Yes / No)
        </button>
        <button
          onClick={() => setScenario("student")}
          className={clsx("px-3 py-1.5 rounded-lg font-bold border cursor-pointer", scenario === "student" ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700")}
        >
          2. Student Grade Prediction (Distinction / Merit)
        </button>
      </div>

      {scenario === "cricket" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className="space-y-3">
            <div>
              <div className="text-slate-400 mb-1">Outlook Feature</div>
              <div className="flex gap-2">
                {["Sunny", "Overcast", "Rain"].map((v) => (
                  <button key={v} onClick={() => setOutlook(v)} className={clsx("px-3 py-1.5 rounded-lg border cursor-pointer", outlook === v ? "bg-cyan-600 text-white border-cyan-400" : "bg-slate-900 border-slate-700")}>{v}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-slate-400 mb-1">Humidity Feature</div>
              <div className="flex gap-2">
                {["High", "Normal"].map((v) => (
                  <button key={v} onClick={() => setHumidity(v)} className={clsx("px-3 py-1.5 rounded-lg border cursor-pointer", humidity === v ? "bg-emerald-600 text-white border-emerald-400" : "bg-slate-900 border-slate-700")}>{v}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1.5">
            <div className="text-emerald-300 font-bold">Yes: (9/14) × {cricketCalc.pOutY.toFixed(3)} × {cricketCalc.pHumY.toFixed(3)} = {cricketCalc.scoreYes.toFixed(4)}</div>
            <div className="text-rose-300 font-bold">No:  (5/14) × {cricketCalc.pOutN.toFixed(3)} × {cricketCalc.pHumN.toFixed(3)} = {cricketCalc.scoreNo.toFixed(4)}</div>
            <div className="pt-1.5 border-t border-slate-800 text-cyan-300 font-bold">
              Normalized: Play=Yes {(cricketCalc.postYes * 100).toFixed(1)}% vs No {(cricketCalc.postNo * 100).toFixed(1)}%
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className="space-y-3">
            <div>
              <div className="text-slate-400 mb-1">Attendance</div>
              <div className="flex gap-2">
                {["Regular", "Irregular"].map((v) => (
                  <button key={v} onClick={() => setAttendance(v)} className={clsx("px-3 py-1.5 rounded-lg border cursor-pointer", attendance === v ? "bg-cyan-600 text-white border-cyan-400" : "bg-slate-900 border-slate-700")}>{v}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-slate-400 mb-1">Coding Practice</div>
              <div className="flex gap-2">
                {["High", "Low"].map((v) => (
                  <button key={v} onClick={() => setPractice(v)} className={clsx("px-3 py-1.5 rounded-lg border cursor-pointer", practice === v ? "bg-emerald-600 text-white border-emerald-400" : "bg-slate-900 border-slate-700")}>{v}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1.5">
            <div className="text-emerald-300 font-bold">Distinction Score = {studentCalc.sD.toFixed(4)}</div>
            <div className="text-amber-300 font-bold">Merit Score       = {studentCalc.sM.toFixed(4)}</div>
            <div className="pt-1.5 border-t border-slate-800 text-cyan-300 font-bold">
              Predicted: {studentCalc.postD >= studentCalc.postM ? "Distinction" : "Merit"} ({(Math.max(studentCalc.postD, studentCalc.postM) * 100).toFixed(1)}%)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NbInteractiveStudio({ mode = "bayes" }) {
  if (mode === "conditional") return <ConditionalTableStudio />;
  if (mode === "independence") return <IndependenceSmoothingStudio />;
  if (mode === "posterior") return <PosteriorLogStudio />;
  if (mode === "textspam") return <TextSpamStudio />;
  if (mode === "worked") return <WorkedVariantStudio />;
  return <BayesTheoremStudio />;
}
