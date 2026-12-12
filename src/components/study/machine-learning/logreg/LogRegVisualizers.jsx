import React, { useState, useMemo } from "react";
import clsx from "clsx";

function sigmoid(z) {
  if (z >= 35) return 1 - 1e-15;
  if (z <= -35) return 1e-15;
  return 1 / (1 + Math.exp(-z));
}

// ---------- Mode 1: Classification vs Linear Regression ----------
function ClassificationVsLinearStudio() {
  const [includeOutlier, setIncludeOutlier] = useState(false);
  const [showLinearLine, setShowLinearLine] = useState(true);

  const pts = useMemo(() => {
    const base = [
      { x: 1.5, y: 0 },
      { x: 2.2, y: 0 },
      { x: 3.0, y: 0 },
      { x: 3.8, y: 0 },
      { x: 5.4, y: 1 },
      { x: 6.2, y: 1 },
      { x: 7.0, y: 1 },
      { x: 8.2, y: 1 }
    ];
    return includeOutlier ? [...base, { x: 19.5, y: 1, outlier: true }] : base;
  }, [includeOutlier]);

  // OLS fit on (x, y)
  const ols = useMemo(() => {
    const n = pts.length;
    const mx = pts.reduce((s, p) => s + p.x, 0) / n;
    const my = pts.reduce((s, p) => s + p.y, 0) / n;
    let num = 0;
    let den = 0;
    for (const p of pts) {
      num += (p.x - mx) * (p.y - my);
      den += (p.x - mx) * (p.x - mx);
    }
    const m = den ? num / den : 0.1;
    const c = my - m * mx;
    const thresholdX = m !== 0 ? (0.5 - c) / m : 4.5;
    return { m, c, thresholdX };
  }, [pts]);

  // Fixed robust logistic curve for this separable cluster (b = -6.9, w = 1.5)
  const logW = 1.6;
  const logB = -7.36; // x* = 4.6

  const toSvgX = (x) => 42 + (x / (includeOutlier ? 21 : 10)) * 355;
  const toSvgY = (y) => 170 - y * 125;

  const sigPath = useMemo(() => {
    const maxX = includeOutlier ? 20.5 : 9.8;
    const steps = 60;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const xv = (i / steps) * maxX;
      const pv = sigmoid(logW * xv + logB);
      return `${i === 0 ? "M" : "L"} ${toSvgX(xv).toFixed(1)} ${toSvgY(pv).toFixed(1)}`;
    }).join(" ");
  }, [includeOutlier]);

  const linearY0 = ols.c;
  const linearXMax = includeOutlier ? 20.5 : 9.8;
  const linearYMax = ols.m * linearXMax + ols.c;
  const misclassifiedByOls = pts.filter((p) => (ols.m * p.x + ols.c >= 0.5 ? 1 : 0) !== p.y).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            OLS Straight Line Failure vs Sigmoid S-Curve
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setIncludeOutlier((v) => !v)}
              className={clsx(
                "px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer",
                includeOutlier
                  ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                  : "bg-slate-800 text-slate-300 border-slate-700"
              )}
            >
              {includeOutlier ? "Remove Outlier (x=19.5)" : "Inject High-X Outlier (x=19.5)"}
            </button>
            <button
              onClick={() => setShowLinearLine((v) => !v)}
              className={clsx(
                "px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer",
                showLinearLine
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  : "bg-slate-800 text-slate-400 border-slate-700"
              )}
            >
              {showLinearLine ? "Hide OLS Line" : "Show OLS Line"}
            </button>
          </div>
        </div>

        <svg viewBox="0 0 420 210" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="42" y1={toSvgY(0)} x2="402" y2={toSvgY(0)} stroke="#475569" strokeWidth="1" />
          <line x1="42" y1={toSvgY(0.5)} x2="402" y2={toSvgY(0.5)} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1" />
          <line x1="42" y1={toSvgY(1)} x2="402" y2={toSvgY(1)} stroke="#475569" strokeWidth="1" />
          <text x="10" y={toSvgY(1) + 4} fill="#34d399" fontSize="10" fontFamily="monospace">y=1</text>
          <text x="8" y={toSvgY(0.5) + 4} fill="#94a3b8" fontSize="10" fontFamily="monospace">0.5</text>
          <text x="10" y={toSvgY(0) + 4} fill="#f43f5e" fontSize="10" fontFamily="monospace">y=0</text>

          {showLinearLine && (
            <line
              x1={toSvgX(0)}
              y1={toSvgY(linearY0)}
              x2={toSvgX(linearXMax)}
              y2={toSvgY(linearYMax)}
              stroke="#fbbf24"
              strokeWidth="2"
              strokeDasharray="6 3"
            />
          )}

          <path d={sigPath} fill="none" stroke="#38bdf8" strokeWidth="2.8" />

          <line
            x1={toSvgX(4.6)}
            y1="28"
            x2={toSvgX(4.6)}
            y2="184"
            stroke="#38bdf8"
            strokeWidth="1.2"
            strokeDasharray="2 3"
          />

          {pts.map((p, idx) => (
            <circle
              key={idx}
              cx={toSvgX(p.x)}
              cy={toSvgY(p.y)}
              r={p.outlier ? 6.5 : 5}
              fill={p.y === 1 ? "#34d399" : "#f43f5e"}
              stroke={p.outlier ? "#fde047" : "#0f172a"}
              strokeWidth={p.outlier ? 2 : 1.5}
            />
          ))}
        </svg>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
        <div className="font-bold text-cyan-300 uppercase tracking-wider">Why Linear Regression Breaks</div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">OLS Threshold (ŷ = 0.5)</div>
            <div className="text-base font-bold font-mono text-amber-300">x = {ols.thresholdX.toFixed(2)}</div>
            <div className="text-[11px] text-rose-300">Misclassified: {misclassifiedByOls} / {pts.length}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-slate-400">Sigmoid Boundary</div>
            <div className="text-base font-bold font-mono text-cyan-300">x = 4.60</div>
            <div className="text-[11px] text-emerald-300">Misclassified: 0 / {pts.length}</div>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 text-slate-300 leading-relaxed">
          <div>• <strong className="text-amber-300">Unbounded Outputs:</strong> Straight line outputs extend below 0 and above 1 (nonsense probabilities!).</div>
          <div>• <strong className="text-rose-300">Outlier Leverage:</strong> Notice how adding one confident Class-1 student at <code>x = 19.5</code> tilts the flat OLS line rightward, flipping borderline Class-1 points into Class-0 errors.</div>
          <div>• <strong className="text-cyan-300">Sigmoid Saturation:</strong> Logistic Regression bounds predictions cleanly in <code>(0, 1)</code> and saturates calmly for extreme inputs.</div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Multiclass OvR & Softmax ----------
function MulticlassOvrStudio() {
  const [mockScore, setMockScore] = useState(64);
  const [attendance, setAttendance] = useState(76);

  // Linear class logits trained conceptually for Fail / Pass / Distinction
  const zFail = 4.2 - 0.06 * mockScore - 0.03 * attendance;
  const zPass = -1.2 + 0.025 * mockScore + 0.015 * attendance;
  const zDist = -7.8 + 0.078 * mockScore + 0.042 * attendance;

  const maxZ = Math.max(zFail, zPass, zDist);
  const expF = Math.exp(zFail - maxZ);
  const expP = Math.exp(zPass - maxZ);
  const expD = Math.exp(zDist - maxZ);
  const sumExp = expF + expP + expD;

  const probs = [
    { name: "Fail (Class 0)", z: zFail, ovr: sigmoid(zFail), soft: expF / sumExp, color: "#f43f5e" },
    { name: "Pass (Class 1)", z: zPass, ovr: sigmoid(zPass), soft: expP / sumExp, color: "#fbbf24" },
    { name: "Distinction (Class 2)", z: zDist, ovr: sigmoid(zDist), soft: expD / sumExp, color: "#34d399" }
  ];

  const winner = probs.reduce((best, cur) => (cur.soft > best.soft ? cur : best), probs[0]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
          Student Stream Probe: Adjust Features (X₁, X₂)
        </div>
        <div className="space-y-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300">Mock Test Score (X₁)</span>
              <span className="font-mono font-bold text-cyan-300">{mockScore}%</span>
            </div>
            <input type="range" min="20" max="98" value={mockScore} onChange={(e) => setMockScore(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300">Attendance Rate (X₂)</span>
              <span className="font-mono font-bold text-emerald-300">{attendance}%</span>
            </div>
            <input type="range" min="30" max="99" value={attendance} onChange={(e) => setAttendance(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Softmax argmax Prediction:</span>
            <span className="px-2.5 py-1 rounded-lg font-bold text-white" style={{ backgroundColor: `${winner.color}33`, border: `1px solid ${winner.color}` }}>
              {winner.name}
            </span>
          </div>
          <div className="text-[11px] text-slate-400">
            OvR trains 3 independent binary classifiers (sum ≠ 1), whereas Softmax normalizes all 3 exponentials so probabilities strictly sum to <strong>1.000</strong>.
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
        <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
          Live Class Probabilities: OvR Sigmoid vs Softmax
        </div>
        {probs.map((c) => (
          <div key={c.name} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="flex justify-between font-semibold text-white">
              <span>{c.name}</span>
              <span className="font-mono text-cyan-300">
                z={c.z.toFixed(2)} • Softmax={(c.soft * 100).toFixed(1)}% • OvR={(c.ovr * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full transition-all duration-300 rounded-full" style={{ width: `${(c.soft * 100).toFixed(1)}%`, backgroundColor: c.color }} />
            </div>
          </div>
        ))}
        <div className="text-[11px] font-mono text-slate-400 flex justify-between pt-1">
          <span>Sum of OvR Scores: {probs.reduce((s, c) => s + c.ovr, 0).toFixed(3)} (Unnormalized)</span>
          <span className="text-emerald-300">Sum of Softmax: {probs.reduce((s, c) => s + c.soft, 0).toFixed(3)}</span>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Interactive Sigmoid Studio ----------
function SigmoidStudio() {
  const [w, setW] = useState(1.4);
  const [b, setB] = useState(0.0);
  const [xProbe, setXProbe] = useState(1.2);

  const zVal = w * xProbe + b;
  const pVal = sigmoid(zVal);
  const deriv = pVal * (1 - pVal);
  const xStar = Math.abs(w) > 0.05 ? -b / w : null;

  const toSvgX = (x) => 36 + ((x + 6) / 12) * 356;
  const toSvgY = (y) => 176 - y * 140;

  const curvePath = useMemo(() => {
    const steps = 80;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const xv = -6 + (i / steps) * 12;
      const yv = sigmoid(w * xv + b);
      return `${i === 0 ? "M" : "L"} ${toSvgX(xv).toFixed(1)} ${toSvgY(yv).toFixed(1)}`;
    }).join(" ");
  }, [w, b]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
          Interactive Sigmoid Curve: σ(w·x + b)
        </div>
        <svg viewBox="0 0 416 205" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="36" y1={toSvgY(0)} x2="392" y2={toSvgY(0)} stroke="#475569" strokeWidth="1" />
          <line x1="36" y1={toSvgY(0.5)} x2="392" y2={toSvgY(0.5)} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1" />
          <line x1="36" y1={toSvgY(1)} x2="392" y2={toSvgY(1)} stroke="#475569" strokeWidth="1" />
          <line x1={toSvgX(0)} y1="22" x2={toSvgX(0)} y2="188" stroke="#334155" strokeWidth="1" />
          <text x="10" y={toSvgY(1) + 4} fill="#34d399" fontSize="10" fontFamily="monospace">1.0</text>
          <text x="10" y={toSvgY(0.5) + 4} fill="#fbbf24" fontSize="10" fontFamily="monospace">0.5</text>
          <text x="10" y={toSvgY(0) + 4} fill="#f43f5e" fontSize="10" fontFamily="monospace">0.0</text>

          {xStar !== null && xStar >= -6 && xStar <= 6 && (
            <line x1={toSvgX(xStar)} y1="24" x2={toSvgX(xStar)} y2="182" stroke="#fbbf24" strokeDasharray="3 3" strokeWidth="1.3" />
          )}

          <path d={curvePath} fill="none" stroke="#38bdf8" strokeWidth="3" />
          <circle cx={toSvgX(xProbe)} cy={toSvgY(pVal)} r="6" fill="#22d3ee" stroke="#0f172a" strokeWidth="2" />
        </svg>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
        <div className="space-y-2">
          <div>
            <div className="flex justify-between"><span>Weight Slope (w)</span><span className="font-mono text-cyan-300 font-bold">{w.toFixed(1)}</span></div>
            <input type="range" min="-3.5" max="3.5" step="0.1" value={w} onChange={(e) => setW(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>Intercept Shift (b)</span><span className="font-mono text-amber-300 font-bold">{b.toFixed(1)}</span></div>
            <input type="range" min="-5" max="5" step="0.2" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>Test Input Probe (x)</span><span className="font-mono text-emerald-300 font-bold">{xProbe.toFixed(1)}</span></div>
            <input type="range" min="-5.5" max="5.5" step="0.1" value={xProbe} onChange={(e) => setXProbe(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">Logit z = w·x+b</div>
            <div className="text-sm font-bold text-white">{zVal.toFixed(3)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">Probability σ(z)</div>
            <div className="text-sm font-bold text-cyan-300">{pVal.toFixed(4)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">Gradient σ(1-σ)</div>
            <div className="text-sm font-bold text-emerald-300">{deriv.toFixed(4)}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">50% Point (-b/w)</div>
            <div className="text-sm font-bold text-amber-300">{xStar !== null ? xStar.toFixed(2) : "Flat"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 4: Probability, Odds & Log-Odds ----------
function ProbabilityOddsStudio() {
  const [prob, setProb] = useState(0.75);
  const odds = prob / (1 - prob);
  const logit = Math.log(odds);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4 text-xs">
        <div className="font-bold uppercase tracking-wider text-indigo-300">
          Probability ↔ Odds ↔ Log-Odds Translator
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-300">Predicted Positive Probability (p)</span>
            <span className="font-mono font-bold text-cyan-300">{(prob * 100).toFixed(0)}% (p = {prob.toFixed(2)})</span>
          </div>
          <input type="range" min="0.02" max="0.98" step="0.01" value={prob} onChange={(e) => setProb(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>

        <div className="flex flex-wrap gap-2">
          {[0.1, 0.25, 0.5, 0.75, 0.9].map((preset) => (
            <button key={preset} onClick={() => setProb(preset)} className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono cursor-pointer border border-slate-700">
              p = {preset}
            </button>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-slate-300 leading-relaxed">
          <div>• At <strong>p = 0.50</strong>: Odds = <code>1.00</code> (even 1:1), Log-Odds = <code>0.000</code>.</div>
          <div>• At <strong>p = 0.75</strong>: Odds = <code>3.00</code> (3 times likelier to succeed than fail), Log-Odds = <code>+1.099</code>.</div>
          <div>• Every unit jump in weight <code>w_j</code> multiplies Odds by <code>e^(w_j)</code>!</div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 grid grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Success P(Y=1)</div>
          <div className="text-xl font-bold text-emerald-300 mt-1">{prob.toFixed(3)}</div>
          <div className="text-[11px] text-slate-500 mt-1">Bounded ∈ (0, 1)</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Failure P(Y=0) = 1-p</div>
          <div className="text-xl font-bold text-rose-300 mt-1">{(1 - prob).toFixed(3)}</div>
          <div className="text-[11px] text-slate-500 mt-1">Complement event</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Odds = p / (1 - p)</div>
          <div className="text-xl font-bold text-amber-300 mt-1">{odds.toFixed(3)}</div>
          <div className="text-[11px] text-slate-500 mt-1">Range ∈ (0, +∞)</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Logit ln(p / (1-p))</div>
          <div className="text-xl font-bold text-cyan-300 mt-1">{logit >= 0 ? `+${logit.toFixed(3)}` : logit.toFixed(3)}</div>
          <div className="text-[11px] text-slate-500 mt-1">Range ∈ (-∞, +∞)</div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 5: Threshold & Confusion Matrix Tradeoff ----------
const THRESHOLD_COHORT = [
  { id: "C01", p: 0.14, actual: 0 },
  { id: "C02", p: 0.23, actual: 0 },
  { id: "C03", p: 0.34, actual: 1 },
  { id: "C04", p: 0.42, actual: 0 },
  { id: "C05", p: 0.48, actual: 1 },
  { id: "C06", p: 0.56, actual: 0 },
  { id: "C07", p: 0.64, actual: 1 },
  { id: "C08", p: 0.72, actual: 1 },
  { id: "C09", p: 0.84, actual: 1 },
  { id: "C10", p: 0.92, actual: 1 }
];

function ThresholdConfusionStudio() {
  const [tau, setTau] = useState(0.5);

  const evalData = useMemo(() => {
    let tp = 0, fp = 0, tn = 0, fn = 0;
    const rows = THRESHOLD_COHORT.map((item) => {
      const pred = item.p >= tau ? 1 : 0;
      let tag = "TN";
      if (pred === 1 && item.actual === 1) { tp++; tag = "TP"; }
      else if (pred === 1 && item.actual === 0) { fp++; tag = "FP"; }
      else if (pred === 0 && item.actual === 0) { tn++; tag = "TN"; }
      else { fn++; tag = "FN"; }
      return { ...item, pred, tag };
    });
    const acc = (tp + tn) / rows.length;
    const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
    const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;
    return { rows, tp, fp, tn, fn, acc, prec, rec, f1 };
  }, [tau]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-bold uppercase tracking-wider text-indigo-300">Decision Threshold (τ) Tuner</span>
            <span className="font-mono text-sm font-bold text-cyan-300">τ = {tau.toFixed(2)}</span>
          </div>
          <input type="range" min="0.10" max="0.90" step="0.02" value={tau} onChange={(e) => setTau(Number(e.target.value))} className="w-full accent-cyan-400" />
          <div className="flex flex-wrap gap-2">
            {[
              { label: "Cancer / Fraud (τ=0.30)", val: 0.30 },
              { label: "Standard (τ=0.50)", val: 0.50 },
              { label: "Strict Loan (τ=0.75)", val: 0.75 }
            ].map((b) => (
              <button key={b.val} onClick={() => setTau(b.val)} className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 cursor-pointer">
                {b.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-2 pt-2 font-mono text-center">
            <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40"><div className="text-[10px] text-emerald-300">TP</div><div className="text-lg font-bold text-white">{evalData.tp}</div></div>
            <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/40"><div className="text-[10px] text-amber-300">FP</div><div className="text-lg font-bold text-white">{evalData.fp}</div></div>
            <div className="p-2.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40"><div className="text-[10px] text-cyan-300">TN</div><div className="text-lg font-bold text-white">{evalData.tn}</div></div>
            <div className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/40"><div className="text-[10px] text-rose-300">FN</div><div className="text-lg font-bold text-white">{evalData.fn}</div></div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
          <div className="grid grid-cols-4 gap-2 font-mono text-center">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800"><div className="text-[10px] text-slate-400">Accuracy</div><div className="text-sm font-bold text-white">{(evalData.acc * 100).toFixed(0)}%</div></div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800"><div className="text-[10px] text-slate-400">Precision</div><div className="text-sm font-bold text-cyan-300">{(evalData.prec * 100).toFixed(0)}%</div></div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800"><div className="text-[10px] text-slate-400">Recall</div><div className="text-sm font-bold text-emerald-300">{(evalData.rec * 100).toFixed(0)}%</div></div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800"><div className="text-[10px] text-slate-400">F1 Score</div><div className="text-sm font-bold text-amber-300">{(evalData.f1 * 100).toFixed(0)}%</div></div>
          </div>
          <div className="grid grid-cols-5 gap-1.5 font-mono text-[11px]">
            {evalData.rows.map((r) => (
              <div key={r.id} className={clsx("p-2 rounded-lg border text-center", r.tag === "TP" || r.tag === "TN" ? "bg-emerald-950/20 border-emerald-500/30" : "bg-rose-950/20 border-rose-500/30")}>
                <div className="text-slate-400">{r.id} ({r.p.toFixed(2)})</div>
                <div className="font-bold text-white">y={r.actual}→{r.pred} [{r.tag}]</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 6: 2D Linear Decision Boundary ----------
const BOUNDARY_PTS = [
  { x1: 2.0, x2: 3.0, y: 0 },
  { x1: 3.0, x2: 4.0, y: 0 },
  { x1: 4.0, x2: 2.5, y: 0 },
  { x1: 4.5, x2: 5.0, y: 0 },
  { x1: 6.0, x2: 6.5, y: 1 },
  { x1: 7.5, x2: 5.5, y: 1 },
  { x1: 8.0, x2: 8.0, y: 1 },
  { x1: 9.0, x2: 7.0, y: 1 }
];

function DecisionBoundaryStudio() {
  const [w1, setW1] = useState(0.9);
  const [w2, setW2] = useState(0.8);
  const [b, setB] = useState(-8.8);

  const toSvgX = (x) => 38 + (x / 10) * 352;
  const toSvgY = (y) => 185 - (y / 10) * 155;

  // Line endpoints where w1*x1 + w2*x2 + b = 0 -> x2 = -(w1*x1 + b)/w2
  const x2At0 = Math.abs(w2) > 0.05 ? -(w1 * 0 + b) / w2 : 5;
  const x2At10 = Math.abs(w2) > 0.05 ? -(w1 * 10 + b) / w2 : 5;

  const correct = BOUNDARY_PTS.filter((pt) => {
    const z = w1 * pt.x1 + w2 * pt.x2 + b;
    return (z >= 0 ? 1 : 0) === pt.y;
  }).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex justify-between">
          <span className="font-bold uppercase tracking-wider text-indigo-300">2D Decision Hyperplane: w₁x₁ + w₂x₂ + b = 0</span>
          <span className="font-mono text-emerald-300 font-bold">Accuracy: {correct} / {BOUNDARY_PTS.length}</span>
        </div>
        <svg viewBox="0 0 410 210" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="38" y1="185" x2="390" y2="185" stroke="#475569" strokeWidth="1" />
          <line x1="38" y1="30" x2="38" y2="185" stroke="#475569" strokeWidth="1" />
          <line x1={toSvgX(0)} y1={toSvgY(x2At0)} x2={toSvgX(10)} y2={toSvgY(x2At10)} stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 3" />
          {BOUNDARY_PTS.map((pt, i) => {
            const pred = w1 * pt.x1 + w2 * pt.x2 + b >= 0 ? 1 : 0;
            const ok = pred === pt.y;
            return (
              <circle
                key={i}
                cx={toSvgX(pt.x1)}
                cy={toSvgY(pt.x2)}
                r="6"
                fill={pt.y === 1 ? "#34d399" : "#f43f5e"}
                stroke={ok ? "#0f172a" : "#fde047"}
                strokeWidth={ok ? 1.5 : 2.5}
              />
            );
          })}
          <text x="200" y="202" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">Study Hours (x₁)</text>
          <text x="14" y="108" fill="#94a3b8" fontSize="10" fontFamily="monospace">x₂</text>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between"><span>Weight w₁ (x₁ slope)</span><span className="font-mono text-cyan-300">{w1.toFixed(1)}</span></div>
          <input type="range" min="0.1" max="2.0" step="0.1" value={w1} onChange={(e) => setW1(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Weight w₂ (x₂ slope)</span><span className="font-mono text-emerald-300">{w2.toFixed(1)}</span></div>
          <input type="range" min="0.1" max="2.0" step="0.1" value={w2} onChange={(e) => setW2(Number(e.target.value))} className="w-full accent-emerald-400" />
        </div>
        <div>
          <div className="flex justify-between"><span>Bias b (Boundary Intercept)</span><span className="font-mono text-amber-300">{b.toFixed(1)}</span></div>
          <input type="range" min="-18" max="-1" step="0.2" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] text-slate-300">
          Boundary Equation:<br />
          <span className="text-cyan-300">{w1.toFixed(1)}·x₁ + {w2.toFixed(1)}·x₂ + ({b.toFixed(1)}) = 0</span>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 7: Binary Cross-Entropy & Gradient Descent ----------
function LogLossGdStudio() {
  const [epoch, setEpoch] = useState(12);
  const loss = 0.6931 * Math.exp(-0.08 * epoch) + 0.11;
  const wEstimate = 1.8 * (1 - Math.exp(-0.085 * epoch));

  const toSvgX = (p) => 38 + p * 355;
  const toSvgY = (l) => 182 - Math.min(4.2, l) * 38;

  const y1Curve = useMemo(() => {
    return Array.from({ length: 45 }, (_, i) => {
      const p = 0.02 + (i / 44) * 0.96;
      const l = -Math.log(p);
      return `${i === 0 ? "M" : "L"} ${toSvgX(p).toFixed(1)} ${toSvgY(l).toFixed(1)}`;
    }).join(" ");
  }, []);

  const y0Curve = useMemo(() => {
    return Array.from({ length: 45 }, (_, i) => {
      const p = 0.02 + (i / 44) * 0.96;
      const l = -Math.log(1 - p);
      return `${i === 0 ? "M" : "L"} ${toSvgX(p).toFixed(1)} ${toSvgY(l).toFixed(1)}`;
    }).join(" ");
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
      <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="font-bold uppercase tracking-wider text-indigo-300">
          Convex Binary Cross-Entropy (Log Loss) Curves
        </div>
        <svg viewBox="0 0 412 205" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
          <line x1="38" y1="182" x2="395" y2="182" stroke="#475569" strokeWidth="1" />
          <line x1="38" y1="20" x2="38" y2="182" stroke="#475569" strokeWidth="1" />
          <path d={y1Curve} fill="none" stroke="#34d399" strokeWidth="2.5" />
          <path d={y0Curve} fill="none" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="72" y="38" fill="#34d399" fontSize="10" fontFamily="monospace">-ln(p) when y=1</text>
          <text x="248" y="38" fill="#f43f5e" fontSize="10" fontFamily="monospace">-ln(1-p) when y=0</text>
          <text x="216" y="198" fill="#94a3b8" fontSize="10" textAnchor="middle" fontFamily="monospace">Predicted Probability p ∈ (0, 1)</text>
        </svg>
      </div>

      <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div>
          <div className="flex justify-between"><span>Gradient Descent Epoch (t)</span><span className="font-mono font-bold text-cyan-300">{epoch} / 40</span></div>
          <input type="range" min="0" max="40" value={epoch} onChange={(e) => setEpoch(Number(e.target.value))} className="w-full accent-cyan-400" />
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">Binary Log Loss J(w)</div>
            <div className="text-base font-bold text-rose-300">{loss.toFixed(4)}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-[11px] text-slate-400">Learned Weight w₁</div>
            <div className="text-base font-bold text-emerald-300">{wEstimate.toFixed(3)}</div>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 leading-relaxed">
          Notice how Log Loss grows rapidly toward infinity when a wrong prediction is overly confident (e.g., predicting <code>p=0.01</code> when true <code>y=1</code>), ensuring clean gradient updates: <code>w ← w - η · (1/N) Xᵀ(p - y)</code>.
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 8: Worked Examples & Practice Sandbox ----------
function WorkedExamplesStudio({ topicIndex = 10 }) {
  const defaultTab = topicIndex === 11 ? "loan" : topicIndex === 12 ? "churn" : topicIndex === 13 ? "practice" : "pass_fail";
  const [scenario, setScenario] = useState(defaultTab);
  const [x1, setX1] = useState(6.0);
  const [x2, setX2] = useState(80);
  const [tau, setTau] = useState(0.5);

  const presets = {
    pass_fail: {
      title: "Student Pass/Fail (Hours & Attendance)",
      f1Label: "Daily Study Hours (X₁)", f1Min: 1, f1Max: 12, f1Step: 0.5,
      f2Label: "Attendance % (X₂)", f2Min: 40, f2Max: 100, f2Step: 2,
      w1: 0.85, w2: 0.04, b: -6.8, posLabel: "PASS (1)", negLabel: "FAIL (0)"
    },
    loan: {
      title: "Bank Loan Approval (Monthly Income ₹k & CIBIL)",
      f1Label: "Monthly Income ₹k (X₁)", f1Min: 20, f1Max: 150, f1Step: 5,
      f2Label: "Credit Score (CIBIL / 10) (X₂)", f2Min: 50, f2Max: 90, f2Step: 1,
      w1: 0.045, w2: 0.08, b: -8.2, posLabel: "APPROVE (1)", negLabel: "REJECT (0)"
    },
    churn: {
      title: "Telecom Churn Risk (Monthly Complaints & Tenure⁻¹)",
      f1Label: "Support Tickets (X₁)", f1Min: 0, f1Max: 10, f1Step: 1,
      f2Label: "Bill Hike % (X₂)", f2Min: 0, f2Max: 50, f2Step: 2,
      w1: 0.72, w2: 0.06, b: -3.2, posLabel: "CHURN RISK (1)", negLabel: "RETAINED (0)"
    },
    practice: {
      title: "Numerical Practice Sandbox (z = 0.6·X₁ + 0.05·X₂ - 5.5)",
      f1Label: "Feature X₁", f1Min: 0, f1Max: 12, f1Step: 0.5,
      f2Label: "Feature X₂", f2Min: 20, f2Max: 100, f2Step: 2,
      w1: 0.6, w2: 0.05, b: -5.5, posLabel: "CLASS 1", negLabel: "CLASS 0"
    }
  };

  const cfg = presets[scenario];
  const clampedX1 = Math.min(cfg.f1Max, Math.max(cfg.f1Min, x1));
  const clampedX2 = Math.min(cfg.f2Max, Math.max(cfg.f2Min, x2));
  const z = cfg.w1 * clampedX1 + cfg.w2 * clampedX2 + cfg.b;
  const prob = sigmoid(z);
  const pred = prob >= tau ? 1 : 0;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "pass_fail", label: "Example 1: Pass/Fail" },
          { id: "loan", label: "Example 2: Loan Approval" },
          { id: "churn", label: "Example 3: Churn Risk" },
          { id: "practice", label: "Practice Sandbox" }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setScenario(t.id);
              if (t.id === "loan") { setX1(65); setX2(75); }
              else if (t.id === "churn") { setX1(4); setX2(18); }
              else { setX1(6); setX2(78); }
            }}
            className={clsx(
              "px-3 py-1.5 rounded-lg font-semibold cursor-pointer border",
              scenario === t.id ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-800 text-slate-300 border-slate-700"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
          <div className="font-bold text-indigo-300">{cfg.title}</div>
          <div>
            <div className="flex justify-between"><span>{cfg.f1Label}</span><span className="font-mono text-cyan-300 font-bold">{clampedX1}</span></div>
            <input type="range" min={cfg.f1Min} max={cfg.f1Max} step={cfg.f1Step} value={clampedX1} onChange={(e) => setX1(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>{cfg.f2Label}</span><span className="font-mono text-emerald-300 font-bold">{clampedX2}</span></div>
            <input type="range" min={cfg.f2Min} max={cfg.f2Max} step={cfg.f2Step} value={clampedX2} onChange={(e) => setX2(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <div>
            <div className="flex justify-between"><span>Classification Threshold (τ)</span><span className="font-mono text-amber-300 font-bold">{tau.toFixed(2)}</span></div>
            <input type="range" min="0.2" max="0.8" step="0.05" value={tau} onChange={(e) => setTau(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
        </div>

        <div className="lg:col-span-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2.5 font-mono">
          <div className="text-slate-400">Step 1 — Linear Combination (Logit z):</div>
          <div className="p-2 rounded bg-slate-900 text-cyan-300">
            z = ({cfg.w1})·{clampedX1} + ({cfg.w2})·{clampedX2} + ({cfg.b}) = {z.toFixed(4)}
          </div>
          <div className="text-slate-400">Step 2 — Sigmoid Transformation σ(z):</div>
          <div className="p-2 rounded bg-slate-900 text-emerald-300">
            p = 1 / (1 + e^({(-z).toFixed(4)})) = {prob.toFixed(4)} ({(prob * 100).toFixed(1)}%)
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-slate-300">Step 3 — Class Decision (p ≥ {tau.toFixed(2)}):</span>
            <span className={clsx("px-3 py-1 rounded-lg font-bold", pred === 1 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-rose-500/20 text-rose-300 border border-rose-500/40")}>
              {pred === 1 ? cfg.posLabel : cfg.negLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LogRegInteractiveStudio({ mode = "classification_vs_regression", topicIndex = 0 }) {
  switch (mode) {
    case "classification_vs_regression":
      return <ClassificationVsLinearStudio />;
    case "multiclass_ovr":
      return <MulticlassOvrStudio />;
    case "sigmoid_curve":
      return <SigmoidStudio />;
    case "probability_odds":
      return <ProbabilityOddsStudio />;
    case "threshold_confusion":
      return <ThresholdConfusionStudio />;
    case "decision_boundary":
      return <DecisionBoundaryStudio />;
    case "log_loss_gd":
      return <LogLossGdStudio />;
    case "worked_examples_practice":
      return <WorkedExamplesStudio topicIndex={topicIndex} />;
    default:
      return <SigmoidStudio />;
  }
}
