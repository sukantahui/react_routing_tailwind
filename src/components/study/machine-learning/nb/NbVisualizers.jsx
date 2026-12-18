import React, { useState, useMemo } from "react";
import clsx from "clsx";

// ---------- Mode 1: Bayes' Theorem Probability Tree, Base-Rate & Sensitivity Curve Studio ----------
function BayesTheoremStudio() {
  const [prior, setPrior] = useState(0.05);
  const [sensitivity, setSensitivity] = useState(0.92);
  const [fpr, setFpr] = useState(0.08);

  const calc = useMemo(() => {
    const pNotH = 1 - prior;
    const truePos = prior * sensitivity;
    const falsePos = pNotH * fpr;
    const pEvidence = truePos + falsePos;
    const posterior = pEvidence > 0 ? truePos / pEvidence : 0;
    const bayesFactor = fpr > 0 ? sensitivity / fpr : Infinity;

    // Curve points: Posterior P(H|E) as prior sweeps 0.01 -> 0.80
    const curvePts = [];
    for (let i = 0; i <= 24; i++) {
      const p = 0.01 + (0.79 * i) / 24;
      const tp = p * sensitivity;
      const fp = (1 - p) * fpr;
      const post = tp + fp > 0 ? tp / (tp + fp) : 0;
      const x = 36 + ((p - 0.01) / 0.79) * 390;
      const y = 104 - post * 84;
      curvePts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const markerX = 36 + ((prior - 0.01) / 0.79) * 390;
    const markerY = 104 - posterior * 84;

    return { pNotH, truePos, falsePos, pEvidence, posterior, bayesFactor, curvePts: curvePts.join(" "), markerX, markerY };
  }, [prior, sensitivity, fpr]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Bayes&apos; Theorem Area Box &amp; Base-Rate Sensitivity Curve
          </span>
          <span className="px-2.5 py-1 rounded-lg font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            P(H | E) = {(calc.posterior * 100).toFixed(2)}%
          </span>
        </div>

        {/* SVG Proportional Unit-Square + Flow */}
        <svg viewBox="0 0 460 220" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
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
                <rect x={boxX} y={boxY} width={splitX - boxX} height={boxH} fill="#1e293b" stroke="#475569" strokeWidth="1" />
                <rect x={boxX} y={boxY + (boxH - hPosH)} width={splitX - boxX} height={hPosH} fill="#10b981" fillOpacity="0.65" />
                <rect x={splitX} y={boxY} width={boxX + boxW - splitX} height={boxH} fill="#0f172a" stroke="#475569" strokeWidth="1" />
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

          <line x1="218" y1="75" x2="256" y2="75" stroke="#34d399" strokeWidth="2" strokeDasharray="5 3">
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.4s" repeatCount="indefinite" />
          </line>
          <line x1="218" y1="140" x2="256" y2="140" stroke="#fb7185" strokeWidth="2" strokeDasharray="5 3">
            <animate attributeName="stroke-dashoffset" from="16" to="0" dur="1.4s" repeatCount="indefinite" />
          </line>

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
          <text x="270" y="177" fill="#a5b4fc" fontSize="9" fontWeight="bold">POSTERIOR P(H|E) = TP / (TP + FP)</text>
          <text x="270" y="194" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
            {calc.truePos.toFixed(4)} / {calc.pEvidence.toFixed(4)} = {(calc.posterior * 100).toFixed(2)}%
          </text>
        </svg>

        {/* Live Sensitivity Plot */}
        <svg viewBox="0 0 460 124" className="w-full h-32 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="16" y="16" fill="#a5b4fc" fontSize="10" fontFamily="monospace">
            Posterior P(H | E) vs Prior Base Rate Curve (Current P(H)={(prior * 100).toFixed(0)}%)
          </text>
          <line x1="36" y1="20" x2="36" y2="104" stroke="#475569" strokeWidth="1" />
          <line x1="36" y1="104" x2="430" y2="104" stroke="#475569" strokeWidth="1" />
          <line x1="36" y1="62" x2="430" y2="62" stroke="#334155" strokeDasharray="3 3" />
          <text x="6" y="26" fill="#94a3b8" fontSize="8" fontFamily="monospace">100%</text>
          <text x="10" y="65" fill="#94a3b8" fontSize="8" fontFamily="monospace">50%</text>
          <text x="14" y="106" fill="#94a3b8" fontSize="8" fontFamily="monospace">0%</text>
          <polyline fill="none" stroke="#38bdf8" strokeWidth="2.2" points={calc.curvePts} />
          <line x1={calc.markerX} y1="20" x2={calc.markerX} y2="104" stroke="#34d399" strokeDasharray="3 3" strokeOpacity="0.6" />
          <circle cx={calc.markerX} cy={calc.markerY} r="5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
          <text x="230" y="118" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
            Prior Base Rate P(H): 1% → 80%
          </text>
        </svg>

        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300 font-mono">
          Notice the <strong>Base-Rate Fallacy</strong>: even with {(sensitivity * 100).toFixed(0)}% test sensitivity, a rare base prior ({(prior * 100).toFixed(1)}%) pulls the green dot sharply down the left side of the curve!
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

// ---------- Mode 2: Conditional Probability, Contingency Table & Marimekko Mosaic SVG Studio ----------
function ConditionalTableStudio() {
  const [tp, setTp] = useState(42);
  const [fn, setFn] = useState(8);
  const [fp, setFp] = useState(10);
  const [tn, setTn] = useState(40);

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
    const pAgivenNotB = colNotB > 0 ? fn / colNotB : 0;
    const pBgivenA = rowA > 0 ? tp / rowA : 0;
    const ratioLift = pA > 0 ? pAgivenB / pA : 0;
    return { N, rowA, rowNotA, colB, colNotB, pJoint, pA, pB, pAgivenB, pAgivenNotB, pBgivenA, ratioLift };
  }, [tp, fn, fp, tn]);

  // SVG Mosaic dimensions
  const boxW = 390;
  const boxH = 110;
  const wB = Math.max(24, Math.min(boxW - 24, m.pB * boxW));
  const wNotB = boxW - wB;
  const hTP = m.pAgivenB * boxH;
  const hFN = m.pAgivenNotB * boxH;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Interactive 2×2 Mosaic Partition &amp; Contingency Matrix
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 font-mono text-cyan-300">
            Total N = {m.N} students
          </span>
        </div>

        {/* SVG Proportional Marimekko Area Mosaic */}
        <svg viewBox="0 0 440 165" className="w-full h-44 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="20" y="18" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Proportional Probability Mosaic (Width = B vs ¬B, Height = Pass Rate | Group)
          </text>
          <g transform="translate(24, 28)">
            {/* Col B: Passed (top) + Failed (bottom) */}
            <rect x="0" y="0" width={wB} height={hTP} fill="#10b981" fillOpacity="0.72" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="0" y={hTP} width={wB} height={boxH - hTP} fill="#f43f5e" fillOpacity="0.55" stroke="#0f172a" strokeWidth="1.5" />
            {/* Col ¬B: Passed (top) + Failed (bottom) */}
            <rect x={wB} y="0" width={wNotB} height={hFN} fill="#6366f1" fillOpacity="0.65" stroke="#0f172a" strokeWidth="1.5" />
            <rect x={wB} y={hFN} width={wNotB} height={boxH - hFN} fill="#334155" stroke="#0f172a" strokeWidth="1.5" />

            <text x={wB / 2} y={Math.max(14, hTP / 2 + 4)} textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
              A∩B: {tp}
            </text>
            <text x={wB / 2} y={hTP + Math.max(14, (boxH - hTP) / 2 + 4)} textAnchor="middle" fill="#fecdd3" fontSize="9" fontFamily="monospace">
              FP: {fp}
            </text>
            <text x={wB + wNotB / 2} y={Math.max(14, hFN / 2 + 4)} textAnchor="middle" fill="#e0e7ff" fontSize="9" fontFamily="monospace">
              FN: {fn}
            </text>
            <text x={wB + wNotB / 2} y={hFN + Math.max(14, (boxH - hFN) / 2 + 4)} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
              TN: {tn}
            </text>

            <text x={wB / 2} y={boxH + 16} textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">
              B (P={(m.pB * 100).toFixed(0)}%) → P(A|B)={(m.pAgivenB * 100).toFixed(0)}%
            </text>
            <text x={wB + wNotB / 2} y={boxH + 16} textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
              ¬B ({((1 - m.pB) * 100).toFixed(0)}%)
            </text>
          </g>
        </svg>

        <div className="overflow-x-auto">
          <table className="w-full text-center border border-slate-800 rounded-xl overflow-hidden font-mono text-xs">
            <thead className="bg-slate-900 text-slate-300">
              <tr>
                <th className="p-2 border border-slate-800">Event Space</th>
                <th className="p-2 border border-slate-800 text-cyan-300">B = Attended Revision</th>
                <th className="p-2 border border-slate-800 text-slate-400">¬B = Skipped</th>
                <th className="p-2 border border-slate-800 text-indigo-300">Row Marginal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border border-slate-800 font-bold text-emerald-300">A = Passed</td>
                <td className="p-2 border border-slate-800 bg-emerald-950/30 font-bold text-white">{tp}</td>
                <td className="p-2 border border-slate-800">{fn}</td>
                <td className="p-2 border border-slate-800 text-indigo-300">{m.rowA} (P(A)={(m.pA).toFixed(2)})</td>
              </tr>
              <tr>
                <td className="p-2 border border-slate-800 font-bold text-rose-300">¬A = Failed</td>
                <td className="p-2 border border-slate-800">{fp}</td>
                <td className="p-2 border border-slate-800">{tn}</td>
                <td className="p-2 border border-slate-800 text-slate-400">{m.rowNotA}</td>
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
        <div className="text-slate-300 font-semibold">Adjust Cell Counts (Mosaic Resizes Live)</div>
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
          Asymmetry Proof: <strong>P(A|B) = {(m.pAgivenB * 100).toFixed(1)}%</strong> compares green slice height inside column B, whereas <strong>P(B|A) = {(m.pBgivenA * 100).toFixed(1)}%</strong> compares across row A. Lift = {m.ratioLift.toFixed(2)}×.
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Conditional Independence Star DAG, Scaling Curve & Laplace Smoothing Studio ----------
function IndependenceSmoothingStudio() {
  const [alpha, setAlpha] = useState(1.0);
  const [nFeatures, setNFeatures] = useState(5);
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
      pYes1, pYes2, pYes3, scoreYes, scoreNo, postYes, postNo,
      fullJointParams: Math.pow(2, nFeatures) - 1,
      naiveParams: nFeatures
    };
  }, [alpha, countsClassYes, countsClassNo, nFeatures]);

  // SVG Scaling bar widths (log scale so 2..32767 fits cleanly!)
  const maxLog = Math.log2(32768);
  const jointBarW = Math.max(8, (Math.log2(smoothed.fullJointParams + 1) / maxLog) * 260);
  const naiveBarW = Math.max(6, (Math.log2(smoothed.naiveParams + 1) / maxLog) * 260);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Complexity Scaling Chart &amp; Zero-Collapse Recovery
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-mono font-bold border", smoothed.scoreYes === 0 ? "bg-rose-500/20 text-rose-300 border-rose-500/40" : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40")}>
            {smoothed.scoreYes === 0 ? "ZERO COLLAPSE (0.0000)!" : `Posterior(Yes) = ${(smoothed.postYes * 100).toFixed(1)}%`}
          </span>
        </div>

        {/* SVG Complexity Scaling + Posterior Split Bar */}
        <svg viewBox="0 0 460 165" className="w-full h-44 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="16" y="18" fill="#a5b4fc" fontSize="10" fontFamily="monospace">
            Parameter Explosion (d = {nFeatures} Binary Features, Log₂ Bar Length)
          </text>
          <text x="16" y="42" fill="#fda4af" fontSize="10" fontFamily="monospace">Full Joint (2^{nFeatures}-1):</text>
          <rect x="148" y="31" width={jointBarW} height="15" rx="4" fill="#f43f5e" />
          <text x={154 + jointBarW} y="43" fill="#fda4af" fontSize="10" fontFamily="monospace" fontWeight="bold">
            {smoothed.fullJointParams.toLocaleString()}
          </text>

          <text x="16" y="68" fill="#6ee7b7" fontSize="10" fontFamily="monospace">Naive Bayes (d):</text>
          <rect x="148" y="57" width={naiveBarW} height="15" rx="4" fill="#10b981" />
          <text x={154 + naiveBarW} y="69" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="bold">
            {smoothed.naiveParams}
          </text>

          <line x1="16" y1="88" x2="444" y2="88" stroke="#334155" />
          <text x="16" y="106" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Laplace Posterior Effect (α = {alpha.toFixed(1)}, unseen count(x₂|Yes) = {countsClassYes.w2})
          </text>

          <rect x="16" y="116" width={Math.max(4, smoothed.postYes * 428)} height="22" rx="4" fill={smoothed.scoreYes === 0 ? "#475569" : "#10b981"} />
          <rect x={16 + smoothed.postYes * 428} y="116" width={Math.max(4, smoothed.postNo * 428)} height="22" rx="4" fill="#f59e0b" />
          <text x="18" y="153" fill={smoothed.scoreYes === 0 ? "#fb7185" : "#34d399"} fontSize="10" fontFamily="monospace" fontWeight="bold">
            {smoothed.scoreYes === 0 ? "Yes wiped out -> 0.0% (Increase α!)" : `P(Yes) = ${(smoothed.postYes * 100).toFixed(1)}%`}
          </text>
          <text x="442" y="153" textAnchor="end" fill="#fbbf24" fontSize="10" fontFamily="monospace">
            P(No) = {(smoothed.postNo * 100).toFixed(1)}%
          </text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="text-emerald-400 font-bold">Class = YES (n=9, V=4)</div>
            <div>P(x₁|Yes) = ({countsClassYes.w1}+{alpha.toFixed(1)})/(9+{(4 * alpha).toFixed(1)}) = {smoothed.pYes1.toFixed(3)}</div>
            <div className={clsx(smoothed.pYes2 === 0 && "text-rose-400 font-bold")}>
              P(x₂|Yes) = ({countsClassYes.w2}+{alpha.toFixed(1)})/(9+{(4 * alpha).toFixed(1)}) = {smoothed.pYes2.toFixed(3)}
            </div>
            <div>P(x₃|Yes) = ({countsClassYes.w3}+{alpha.toFixed(1)})/(9+{(4 * alpha).toFixed(1)}) = {smoothed.pYes3.toFixed(3)}</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="text-amber-300 font-bold">Parameter Reduction</div>
            <div>Full Joint: <strong>{smoothed.fullJointParams.toLocaleString()}</strong></div>
            <div>Naive Model: <strong>{smoothed.naiveParams}</strong></div>
            <div className="text-emerald-300 font-bold">
              Saved: {((1 - smoothed.naiveParams / Math.max(1, smoothed.fullJointParams)) * 100).toFixed(1)}% fewer params!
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

// ---------- Mode 3B: Prior Probability & Base-Rate Decision Boundary Shift Studio (Topic 3) ----------
function PriorShiftStudio() {
  const [prior, setPrior] = useState(0.15);
  const [lr, setLr] = useState(5.0); // Likelihood Ratio P(E|C1) / P(E|C0)

  const calc = useMemo(() => {
    const post = (p, ratio) => (p * ratio) / (p * ratio + (1 - p));
    const currentPost = post(prior, lr);
    const neededPriorFor50 = 1 / (1 + lr);
    const pts = [];
    for (let i = 0; i <= 25; i++) {
      const p = 0.01 + (0.98 * i) / 25;
      const yVal = post(p, lr);
      const x = 36 + ((p - 0.01) / 0.98) * 390;
      const y = 134 - yVal * 105;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const curX = 36 + ((prior - 0.01) / 0.98) * 390;
    const curY = 134 - currentPost * 105;
    return { currentPost, neededPriorFor50, pts: pts.join(" "), curX, curY };
  }, [prior, lr]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Prior Base-Rate Curve &amp; Decision Threshold Shift (LR = {lr.toFixed(1)}×)
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-mono font-bold border", calc.currentPost >= 0.5 ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-amber-500/20 text-amber-300 border-amber-500/40")}>
            P(C₁|E) = {(calc.currentPost * 100).toFixed(1)}% ({calc.currentPost >= 0.5 ? "Class 1 Wins" : "Class 0 Wins"})
          </span>
        </div>

        <svg viewBox="0 0 460 165" className="w-full h-44 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="16" y="16" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Posterior P(C1|E) vs Varying Class Prior P(C1) (Dashed line = 50% Decision Threshold)
          </text>
          <line x1="36" y1="24" x2="36" y2="134" stroke="#475569" />
          <line x1="36" y1="134" x2="430" y2="134" stroke="#475569" />
          {/* 50% threshold line */}
          <line x1="36" y1="81.5" x2="430" y2="81.5" stroke="#f59e0b" strokeDasharray="4 4" strokeOpacity="0.8" />
          <text x="38" y="76" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">50% Boundary (Needs Prior ≥ {(calc.neededPriorFor50 * 100).toFixed(1)}%)</text>

          <polyline fill="none" stroke="#22d3ee" strokeWidth="2.4" points={calc.pts} />
          <line x1={calc.curX} y1="24" x2={calc.curX} y2="134" stroke="#10b981" strokeDasharray="3 3" strokeOpacity="0.6" />
          <circle cx={calc.curX} cy={calc.curY} r="5.5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
          <text x="230" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
            Prior P(C1): 1% → 99% (Blue Curve = Likelihood Ratio {lr.toFixed(1)}×)
          </text>
        </svg>

        <div className="grid grid-cols-2 gap-2.5 font-mono text-[11px]">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Prior Belief P(C₁)</div>
            <div className="text-sky-300 font-bold text-sm">{(prior * 100).toFixed(1)}%</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Updated Posterior P(C₁|E)</div>
            <div className="text-emerald-300 font-bold text-sm">{(calc.currentPost * 100).toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between">
            <span>Class 1 Prior P(C₁)</span>
            <span className="font-mono text-sky-300 font-bold">{(prior * 100).toFixed(1)}%</span>
          </div>
          <input type="range" min="0.01" max="0.95" step="0.01" value={prior} onChange={(e) => setPrior(Number(e.target.value))} className="w-full accent-sky-400" />
        </div>
        <div>
          <div className="flex justify-between">
            <span>Evidence Strength LR = P(E|C₁)/P(E|C₀)</span>
            <span className="font-mono text-cyan-300 font-bold">{lr.toFixed(1)}×</span>
          </div>
          <input type="range" min="1" max="20" step="0.5" value={lr} onChange={(e) => setLr(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "Uniform 50/50", p: 0.50, r: 4.0 },
            { label: "Rare Fraud 2%", p: 0.02, r: 10.0 },
            { label: "Heavy Prior 75%", p: 0.75, r: 2.5 },
          ].map((b) => (
            <button
              key={b.label}
              onClick={() => { setPrior(b.p); setLr(b.r); }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-indigo-600/30 border border-slate-700 text-[11px] font-semibold text-slate-200 cursor-pointer"
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4A: Gaussian & Continuous Likelihood Density Studio (Topic 4) ----------
function LikelihoodStudio() {
  const [mean0, setMean0] = useState(40);
  const [mean1, setMean1] = useState(65);
  const [sigma, setSigma] = useState(11);
  const [queryX, setQueryX] = useState(54);

  const gauss = (x, mu, s) => Math.exp(-0.5 * Math.pow((x - mu) / s, 2)) / (s * Math.sqrt(2 * Math.PI));

  const calc = useMemo(() => {
    const f0 = gauss(queryX, mean0, sigma);
    const f1 = gauss(queryX, mean1, sigma);
    const maxY = gauss(mean0, mean0, sigma);

    const buildPath = (mu) => {
      const pts = [];
      for (let x = 10; x <= 95; x += 2) {
        const px = 28 + ((x - 10) / 85) * 400;
        const val = gauss(x, mu, sigma);
        const py = 144 - (val / Math.max(0.001, maxY)) * 112;
        pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      }
      return `M ${pts.join(" L ")}`;
    };

    const qPx = 28 + ((queryX - 10) / 85) * 400;
    const qPy0 = 144 - (f0 / Math.max(0.001, maxY)) * 112;
    const qPy1 = 144 - (f1 / Math.max(0.001, maxY)) * 112;
    const post1 = (0.5 * f1) / Math.max(1e-9, 0.5 * f1 + 0.5 * f0);

    return { f0, f1, path0: buildPath(mean0), path1: buildPath(mean1), qPx, qPy0, qPy1, post1 };
  }, [mean0, mean1, sigma, queryX]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Gaussian Class-Conditional Likelihoods f(x* | C_k)
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-mono font-bold border", calc.f1 >= calc.f0 ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-cyan-500/20 text-cyan-300 border-cyan-500/40")}>
            Higher Likelihood at x*={queryX}: Class {calc.f1 >= calc.f0 ? "1" : "0"}
          </span>
        </div>

        <svg viewBox="0 0 460 175" className="w-full h-44 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="18" y="16" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Drag query feature x* across overlapping Bell Curves (Equal 50/50 Priors)
          </text>
          <line x1="28" y1="144" x2="428" y2="144" stroke="#475569" strokeWidth="1.2" />
          <path d={calc.path0} fill="none" stroke="#22d3ee" strokeWidth="2.4" />
          <path d={calc.path1} fill="none" stroke="#10b981" strokeWidth="2.4" />

          <line x1={calc.qPx} y1="26" x2={calc.qPx} y2="144" stroke="#fbbf24" strokeDasharray="4 3" strokeWidth="1.8" />
          <circle cx={calc.qPx} cy={calc.qPy0} r="4.5" fill="#22d3ee" stroke="#ffffff" />
          <circle cx={calc.qPx} cy={calc.qPy1} r="4.5" fill="#10b981" stroke="#ffffff" />
          <text x={calc.qPx} y="160" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
            x* = {queryX}
          </text>
        </svg>

        <div className="grid grid-cols-3 gap-2.5 font-mono text-[11px]">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-cyan-400">Likelihood C0</div>
            <div className="font-bold text-white">{calc.f0.toFixed(4)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-emerald-400">Likelihood C1</div>
            <div className="font-bold text-white">{calc.f1.toFixed(4)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-amber-300">P(C₁ | x*)</div>
            <div className="font-bold text-amber-200">{(calc.post1 * 100).toFixed(1)}%</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2.5">
        <div>
          <div className="flex justify-between"><span>Test Query Feature x*</span><span className="font-mono text-amber-300 font-bold">{queryX}</span></div>
          <input type="range" min="15" max="90" step="1" value={queryX} onChange={(e) => setQueryX(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Class 0 Mean μ₀</span><span className="font-mono text-cyan-300 font-bold">{mean0}</span></div>
          <input type="range" min="20" max="60" step="1" value={mean0} onChange={(e) => setMean0(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Class 1 Mean μ₁</span><span className="font-mono text-emerald-300 font-bold">{mean1}</span></div>
          <input type="range" min="45" max="85" step="1" value={mean1} onChange={(e) => setMean1(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Shared Spread σ</span><span className="font-mono text-indigo-300 font-bold">{sigma}</span></div>
          <input type="range" min="5" max="18" step="1" value={sigma} onChange={(e) => setSigma(Number(e.target.value))} className="w-full accent-indigo-400" />
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Prior, Likelihood, Posterior & Log-Sum Underflow Studio ----------
function PosteriorLogStudio() {
  const [priorC1, setPriorC1] = useState(0.40);
  const [likeC1, setLikeC1] = useState(0.25);
  const [likeC0, setLikeC0] = useState(0.10);
  const [repeatFeatures, setRepeatFeatures] = useState(12);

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

    // Curve showing log-score stability vs chain length 1..80
    const pts1 = [];
    const pts0 = [];
    for (let d = 1; d <= 80; d += 4) {
      const l1 = Math.log(priorC1) + d * Math.log(likeC1);
      const l0 = Math.log(priorC0) + d * Math.log(likeC0);
      const x = 34 + (d / 80) * 370;
      const y1 = 22 + Math.min(82, Math.abs(l1) * 0.42);
      const y0 = 22 + Math.min(82, Math.abs(l0) * 0.42);
      pts1.push(`${x.toFixed(1)},${y1.toFixed(1)}`);
      pts0.push(`${x.toFixed(1)},${y0.toFixed(1)}`);
    }
    const markerX = 34 + (Math.min(80, repeatFeatures) / 80) * 370;

    return { priorC0, raw1, raw0, log1, log0, post1, post0, pts1: pts1.join(" "), pts0: pts0.join(" "), markerX };
  }, [priorC1, likeC1, likeC0, repeatFeatures]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex justify-between items-center flex-wrap gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Normalized Posterior Meter &amp; Log-Score Linearity Graph
          </span>
          <span className={clsx("px-2.5 py-1 rounded-lg font-mono font-bold border", stats.post1 >= 0.5 ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-amber-500/20 text-amber-300 border-amber-500/40")}>
            Winner: Class {stats.post1 >= 0.5 ? "1" : "0"} ({(Math.max(stats.post1, stats.post0) * 100).toFixed(2)}%)
          </span>
        </div>

        {/* SVG Posterior Horizontal Probability Bar */}
        <svg viewBox="0 0 420 90" className="w-full h-24 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="14" y="20" fill="#94a3b8" fontSize="10" fontFamily="monospace">Normalized Posterior Probability Split (P1 + P0 = 100%)</text>
          <rect x="14" y="30" width={Math.max(4, stats.post1 * 392)} height="26" rx="4" fill="#10b981" />
          <rect x={14 + stats.post1 * 392} y="30" width={Math.max(4, stats.post0 * 392)} height="26" rx="4" fill="#f59e0b" />
          <text x="16" y="74" fill="#34d399" fontSize="10" fontFamily="monospace">P(C1|X) = {(stats.post1 * 100).toFixed(2)}%</text>
          <text x="275" y="74" fill="#fbbf24" fontSize="10" fontFamily="monospace">P(C0|X) = {(stats.post0 * 100).toFixed(2)}%</text>
        </svg>

        {/* SVG Log-Sum Underflow vs Linear Separation */}
        <svg viewBox="0 0 420 124" className="w-full h-32 bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="14" y="16" fill="#a5b4fc" fontSize="9.5" fontFamily="monospace">Log-Probability Trajectories vs Feature Chain Length d (No Underflow)</text>
          <line x1="34" y1="22" x2="34" y2="108" stroke="#475569" />
          <line x1="34" y1="108" x2="404" y2="108" stroke="#475569" />
          <polyline fill="none" stroke="#10b981" strokeWidth="2.2" points={stats.pts1} />
          <polyline fill="none" stroke="#f59e0b" strokeWidth="2.2" points={stats.pts0} />
          <line x1={stats.markerX} y1="22" x2={stats.markerX} y2="108" stroke="#38bdf8" strokeDasharray="3 3" />
          <text x="215" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
            Green = Log Score(C1) · Amber = Log Score(C0) · d = {repeatFeatures}
          </text>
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
            Raw product approaches IEEE-754 underflow while green/amber log-sums stay cleanly separated!
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Mode 4B: Interactive 5-Stage Naive Bayes Workflow Explorer (Topic 6) ----------
const WORKFLOW_STAGES = [
  { id: 0, short: "1. Split", title: "1. Stratified Corpus Partition", complexity: "O(N)", detail: "Separate labeled training rows from held-out validation samples strictly before counting tokens or fitting means." },
  { id: 1, short: "2. Priors", title: "2. Estimate Class Priors P(C_k)", complexity: "O(N)", detail: "Compute base prevalence N_k / N_total for every class C_k and convert to log P(C_k)." },
  { id: 2, short: "3. Likelihood", title: "3. Feature Likelihoods + Laplace α", complexity: "O(N · d)", detail: "Build frequency table per feature (Multinomial/Bernoulli) or μ, σ² Gaussian statistics per class." },
  { id: 3, short: "4. Log Score", title: "4. Sum Log-Likelihoods on Query x", complexity: "O(d · K)", detail: "Add log P(C_k) + Σ_i log P(x_i | C_k) for every class without floating-point underflow." },
  { id: 4, short: "5. Argmax", title: "5. MAP Prediction & Calibration", complexity: "O(K)", detail: "Pick ŷ = argmax_k score_k, optionally normalize via log-sum-exp for calibrated probabilities." },
];

function WorkflowPipelineStudio() {
  const [activeStage, setActiveStage] = useState(2);
  const current = WORKFLOW_STAGES[activeStage];

  return (
    <div className="space-y-4 text-xs">
      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Interactive Training &amp; Inference Flowchart (Click Any Stage Node)
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/40 font-mono text-cyan-300">
            Stage Time: {current.complexity}
          </span>
        </div>

        <svg viewBox="0 0 740 130" className="w-full h-36 bg-slate-900/70 rounded-xl border border-slate-800">
          {WORKFLOW_STAGES.map((st, idx) => {
            const x = 16 + idx * 144;
            const isSel = idx === activeStage;
            return (
              <g key={st.id} onClick={() => setActiveStage(idx)} className="cursor-pointer">
                <rect
                  x={x}
                  y="24"
                  width="126"
                  height="68"
                  rx="12"
                  fill={isSel ? "#1e1b4b" : "#0f172a"}
                  stroke={isSel ? "#38bdf8" : "#334155"}
                  strokeWidth={isSel ? "2.4" : "1.4"}
                />
                <text x={x + 63} y="53" textAnchor="middle" fill={isSel ? "#38bdf8" : "#e2e8f0"} fontSize="11.5" fontWeight="bold">
                  {st.short}
                </text>
                <text x={x + 63} y="73" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  {st.complexity}
                </text>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <line x1={x + 127} y1="58" x2={x + 143} y2="58" stroke="#22d3ee" strokeWidth="2" />
                )}
              </g>
            );
          })}
          <text x="370" y="116" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
            Single-pass Training Stages (1–3) → Real-time Scoring Stages (4–5)
          </text>
        </svg>

        <div className="p-4 rounded-xl bg-slate-900 border border-indigo-500/30 space-y-1">
          <div className="text-sm font-bold text-cyan-300">{current.title}</div>
          <p className="text-slate-300 text-xs leading-relaxed">{current.detail}</p>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 5: Text & Spam Bag-of-Words Interactive Classifier + Diverging Log-Odds Chart ----------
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

  const svgHeight = Math.max(115, 42 + result.breakdown.length * 24);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Multinomial Spam Filter: Diverging Token Log-Odds Graph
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

        {/* SVG Diverging Log-Odds Waterfall + Stacked Posterior Bar */}
        <svg viewBox={`0 0 460 ${svgHeight}`} className="w-full h-auto bg-slate-900/70 rounded-xl border border-slate-800">
          <text x="14" y="16" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            ← Ham Evidence (Emerald) | Zero | Spam Evidence (Rose) →
          </text>
          <line x1="250" y1="24" x2="250" y2={svgHeight - 8} stroke="#475569" strokeWidth="1.2" />
          {result.breakdown.map((b, idx) => {
            const y = 30 + idx * 24;
            const barW = Math.min(175, Math.abs(b.logOdds) * 42);
            const isSpam = b.logOdds >= 0;
            return (
              <g key={b.token}>
                <text x="14" y={y + 11} fill="#e2e8f0" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  {b.token}
                </text>
                <rect
                  x={isSpam ? 250 : 250 - barW}
                  y={y}
                  width={Math.max(4, barW)}
                  height="15"
                  rx="3"
                  fill={isSpam ? "#f43f5e" : "#10b981"}
                />
                <text
                  x={isSpam ? 256 + barW : 244 - barW}
                  y={y + 11}
                  textAnchor={isSpam ? "start" : "end"}
                  fill={isSpam ? "#fda4af" : "#6ee7b7"}
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {b.logOdds >= 0 ? `+${b.logOdds.toFixed(2)}` : b.logOdds.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Normalized Spam vs Ham Meter */}
        <svg viewBox="0 0 460 52" className="w-full h-14 bg-slate-900/70 rounded-xl border border-slate-800">
          <rect x="12" y="10" width={Math.max(4, result.postSpam * 436)} height="18" rx="4" fill="#f43f5e" />
          <rect x={12 + result.postSpam * 436} y="10" width={Math.max(4, result.postHam * 436)} height="18" rx="4" fill="#10b981" />
          <text x="14" y="42" fill="#fda4af" fontSize="10" fontFamily="monospace">Spam: {(result.postSpam * 100).toFixed(1)}%</text>
          <text x="446" y="42" textAnchor="end" fill="#6ee7b7" fontSize="10" fontFamily="monospace">Ham: {(result.postHam * 100).toFixed(1)}%</text>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between">
            <span>Laplace α (V = {result.V})</span>
            <span className="font-mono text-cyan-300 font-bold">α = {alpha.toFixed(1)}</span>
          </div>
          <input type="range" min="0" max="3" step="0.5" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="bg-slate-900 text-slate-400">
              <tr>
                <th className="p-2">Token</th>
                <th className="p-2">P(w|Spam)</th>
                <th className="p-2">P(w|Ham)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {result.breakdown.map((b) => (
                <tr key={b.token}>
                  <td className="p-2 font-bold text-white">{b.token}</td>
                  <td className="p-2 text-rose-300">{b.pSpam.toFixed(4)}</td>
                  <td className="p-2 text-emerald-300">{b.pHam.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 6: Step-by-Step Worked Examples & Dynamic Evidence Bar Chart SVG ----------
function WorkedVariantStudio({ topicIndex = 9 }) {
  const [scenario, setScenario] = useState(topicIndex === 11 ? "student" : "cricket");
  const [outlook, setOutlook] = useState("Sunny");
  const [humidity, setHumidity] = useState("High");
  const [attendance, setAttendance] = useState("Regular");
  const [practice, setPractice] = useState("High");

  const cricketCalc = useMemo(() => {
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
    const s1Y = pYes * outTable[outlook].Yes;
    const s1N = pNo * outTable[outlook].No;
    const scoreYes = s1Y * humTable[humidity].Yes;
    const scoreNo = s1N * humTable[humidity].No;
    const sum = scoreYes + scoreNo;
    return {
      pYes, pNo, s1Y, s1N, scoreYes, scoreNo,
      postYes: sum > 0 ? scoreYes / sum : 0,
      postNo: sum > 0 ? scoreNo / sum : 0,
      pOutY: outTable[outlook].Yes, pOutN: outTable[outlook].No,
      pHumY: humTable[humidity].Yes, pHumN: humTable[humidity].No
    };
  }, [outlook, humidity]);

  const studentCalc = useMemo(() => {
    const pD = 0.6;
    const pM = 0.4;
    const attTable = { Regular: { D: 5 / 6, M: 1 / 4 }, Irregular: { D: 1 / 6, M: 3 / 4 } };
    const pracTable = { High: { D: 5 / 6, M: 1 / 4 }, Low: { D: 1 / 6, M: 3 / 4 } };
    const s1D = pD * attTable[attendance].D;
    const s1M = pM * attTable[attendance].M;
    const sD = s1D * pracTable[practice].D;
    const sM = s1M * pracTable[practice].M;
    const sum = sD + sM;
    return { pD, pM, s1D, s1M, sD, sM, postD: sD / sum, postM: sM / sum };
  }, [attendance, practice]);

  const p1 = scenario === "cricket" ? cricketCalc.postYes : studentCalc.postD;
  const p0 = scenario === "cricket" ? cricketCalc.postNo : studentCalc.postM;
  const c1Name = scenario === "cricket" ? "Play = Yes" : "Distinction";
  const c0Name = scenario === "cricket" ? "Play = No" : "Merit";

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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800 items-start">
        <div className="lg:col-span-5 space-y-3">
          {scenario === "cricket" ? (
            <>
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
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1 text-[11px]">
                <div className="text-emerald-300 font-bold">Yes: (9/14)×{cricketCalc.pOutY.toFixed(3)}×{cricketCalc.pHumY.toFixed(3)} = {cricketCalc.scoreYes.toFixed(4)}</div>
                <div className="text-rose-300 font-bold">No:  (5/14)×{cricketCalc.pOutN.toFixed(3)}×{cricketCalc.pHumN.toFixed(3)} = {cricketCalc.scoreNo.toFixed(4)}</div>
              </div>
            </>
          ) : (
            <>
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
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1 text-[11px]">
                <div className="text-emerald-300 font-bold">Distinction Score = {studentCalc.sD.toFixed(4)}</div>
                <div className="text-rose-300 font-bold">Merit Score       = {studentCalc.sM.toFixed(4)}</div>
              </div>
            </>
          )}
        </div>

        {/* SVG Posterior Step Progression & Final Confidence Bar Chart */}
        <div className="lg:col-span-7">
          <svg viewBox="0 0 460 170" className="w-full h-44 bg-slate-900/70 rounded-xl border border-slate-800">
            <text x="16" y="18" fill="#a5b4fc" fontSize="10" fontFamily="monospace">
              Stepwise Probability Evolution (Prior → After Feature 1 → Final Normalized)
            </text>
            {[
              {
                label: "Prior Only",
                y: 34,
                v1: scenario === "cricket" ? cricketCalc.pYes : studentCalc.pD,
                v0: scenario === "cricket" ? cricketCalc.pNo : studentCalc.pM,
              },
              {
                label: "After Feature 1",
                y: 74,
                v1: (scenario === "cricket" ? cricketCalc.s1Y : studentCalc.s1D) /
                  Math.max(1e-9, scenario === "cricket" ? cricketCalc.s1Y + cricketCalc.s1N : studentCalc.s1D + studentCalc.s1M),
                v0: (scenario === "cricket" ? cricketCalc.s1N : studentCalc.s1M) /
                  Math.max(1e-9, scenario === "cricket" ? cricketCalc.s1Y + cricketCalc.s1N : studentCalc.s1D + studentCalc.s1M),
              },
              { label: "Final Posterior", y: 114, v1: p1, v0: p0 },
            ].map((row) => (
              <g key={row.label}>
                <text x="16" y={row.y + 13} fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">{row.label}</text>
                <rect x="115" y={row.y} width={Math.max(4, row.v1 * 320)} height="18" rx="4" fill="#10b981" />
                <rect x={115 + row.v1 * 320} y={row.y} width={Math.max(4, row.v0 * 320)} height="18" rx="4" fill="#f43f5e" />
                <text x="120" y={row.y + 13} fill="#022c22" fontSize="9" fontFamily="monospace" fontWeight="bold">
                  {(row.v1 * 100).toFixed(1)}%
                </text>
                <text x="432" y={row.y + 13} textAnchor="end" fill="#fff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                  {(row.v0 * 100).toFixed(1)}%
                </text>
              </g>
            ))}
            <text x="115" y="156" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="bold">
              ■ {c1Name} ({(p1 * 100).toFixed(1)}%)
            </text>
            <text x="275" y="156" fill="#fda4af" fontSize="10" fontFamily="monospace" fontWeight="bold">
              ■ {c0Name} ({(p0 * 100).toFixed(1)}%)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function NbInteractiveStudio({ mode = "bayes", topicIndex = 0 }) {
  if (mode === "conditional") return <ConditionalTableStudio />;
  if (mode === "independence") return <IndependenceSmoothingStudio />;
  if (mode === "prior") return <PriorShiftStudio />;
  if (mode === "likelihood") return <LikelihoodStudio />;
  if (mode === "posterior") return <PosteriorLogStudio />;
  if (mode === "workflow") return <WorkflowPipelineStudio />;
  if (mode === "textspam") return <TextSpamStudio />;
  if (mode === "worked") return <WorkedVariantStudio topicIndex={topicIndex} />;
  return <BayesTheoremStudio />;
}
