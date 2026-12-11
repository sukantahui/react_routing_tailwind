import React, { useState, useMemo } from "react";
import clsx from "clsx";

function computeOLS(points) {
  const n = points.length;
  const mx = points.reduce((a, p) => a + p.x, 0) / n;
  const my = points.reduce((a, p) => a + p.y, 0) / n;
  let num = 0, den = 0, ssTot = 0;
  for (const p of points) {
    num += (p.x - mx) * (p.y - my);
    den += (p.x - mx) ** 2;
    ssTot += (p.y - my) ** 2;
  }
  const b1 = den === 0 ? 0 : num / den;
  const b0 = my - b1 * mx;
  let sse = 0;
  for (const p of points) {
    const err = p.y - (b0 + b1 * p.x);
    sse += err * err;
  }
  const mse = sse / n;
  const r2 = ssTot === 0 ? 1 : 1 - sse / ssTot;
  return { mx, my, b1, b0, sse, mse, rmse: Math.sqrt(mse), r2 };
}

// ---------------------------------------------------------------------------
// 1. REGRESSION VS CLASSIFICATION & X/Y ROLES STUDIO (Topics 0, 1, 2)
// ---------------------------------------------------------------------------
function RegVsClassStudio({ topicIndex }) {
  const [taskMode, setTaskMode] = useState(topicIndex === 1 ? "classify" : "regress");
  const pts = [
    { x: 4, y: 48, pass: 0 },
    { x: 7, y: 56, pass: 0 },
    { x: 10, y: 63, pass: 0 },
    { x: 13, y: 71, pass: 1 },
    { x: 16, y: 79, pass: 1 },
    { x: 19, y: 86, pass: 1 },
    { x: 22, y: 93, pass: 1 }
  ];

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h4 className="text-base font-bold text-white">Continuous Regression Line vs Discrete Classification Boundary</h4>
          <p className="text-xs text-slate-400">Compare continuous target modeling (y in R) against threshold decision boundaries (y in &#123;0, 1&#125;).</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setTaskMode("regress")}
            className={clsx("px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer", taskMode === "regress" ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700")}
          >
            Regression (Continuous Marks)
          </button>
          <button
            onClick={() => setTaskMode("classify")}
            className={clsx("px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer", taskMode === "classify" ? "bg-emerald-600 text-white border-emerald-400" : "bg-slate-900 text-slate-300 border-slate-700")}
          >
            Classification (Pass vs Fail)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
        <div className="lg:col-span-2 bg-slate-900/70 p-3 rounded-xl border border-slate-800">
          <svg viewBox="0 0 440 190" className="w-full h-44">
            <line x1="40" y1="160" x2="410" y2="160" stroke="#475569" strokeWidth="1.5" />
            <line x1="40" y1="20" x2="40" y2="160" stroke="#475569" strokeWidth="1.5" />
            {taskMode === "regress" ? (
              <line x1="55" y1="142" x2="390" y2="28" stroke="#38bdf8" strokeWidth="2.5" />
            ) : (
              <line x1="215" y1="20" x2="215" y2="160" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 3" />
            )}
            {pts.map((p, idx) => {
              const sx = 45 + (p.x / 24) * 350;
              const sy = taskMode === "regress" ? 155 - ((p.y - 40) / 60) * 125 : p.pass ? 55 : 130;
              return (
                <circle
                  key={idx}
                  cx={sx}
                  cy={sy}
                  r="5.5"
                  fill={taskMode === "classify" ? (p.pass ? "#10b981" : "#f43f5e") : "#38bdf8"}
                />
              );
            })}
            <text x="225" y="180" textAnchor="middle" fill="#94a3b8" fontSize="10">
              Independent Predictor X (Study Hours / Week)
            </text>
          </svg>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="font-bold text-cyan-300">
              {taskMode === "regress" ? "Target y: Continuous Marks (48..93)" : "Target y: Discrete {0: Fail, 1: Pass}"}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {taskMode === "regress"
                ? "Simple Linear Regression fits y_hat = b0 + b1*X directly through points to minimize vertical squared errors (MSE)."
                : "Classification splits the feature space across a boundary (X >= 11.5 hrs -> Pass) optimizing Cross-Entropy / Accuracy."}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
            Independent Feature <code className="text-indigo-300">X</code> sits on horizontal axis; Dependent Target <code className="text-cyan-300">y</code> sits on vertical axis.
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. INTERACTIVE SLOPE, INTERCEPT & OLS SQUARES STUDIO (Topics 3,4,5,6,8,10)
// ---------------------------------------------------------------------------
function SlopeInterceptOlsStudio() {
  const samplePts = useMemo(() => [
    { x: 2, y: 38, label: "Susmita" },
    { x: 4, y: 49, label: "Swadeep" },
    { x: 6, y: 55, label: "Debangshu" },
    { x: 8, y: 69, label: "Mahima" },
    { x: 10, y: 76, label: "Mamata" },
    { x: 12, y: 89, label: "Abhronila" }
  ], []);

  const optimal = useMemo(() => computeOLS(samplePts), [samplePts]);
  const [b1, setB1] = useState(4.0);
  const [b0, setB0] = useState(32.0);
  const [showSquares, setShowSquares] = useState(true);

  const metrics = useMemo(() => {
    let sse = 0, sumRes = 0, ssTot = 0;
    const my = optimal.my;
    const rows = samplePts.map((p) => {
      const pred = b0 + b1 * p.x;
      const e = p.y - pred;
      sse += e * e;
      sumRes += e;
      ssTot += (p.y - my) ** 2;
      return { ...p, pred, e };
    });
    const r2 = 1 - sse / ssTot;
    return { rows, sse, mse: sse / samplePts.length, sumRes, r2 };
  }, [samplePts, b0, b1, optimal.my]);

  const toX = (x) => 40 + (x / 13) * 380;
  const toY = (y) => 175 - ((y - 20) / 85) * 145;

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-base font-bold text-white">Interactive Slope (b₁), Intercept (b₀) &amp; OLS Squared Residuals Studio</h4>
          <p className="text-xs text-slate-400">Adjust slope and intercept sliders to watch residual error boxes shrink toward minimum SSE.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowSquares((v) => !v)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold cursor-pointer"
          >
            {showSquares ? "Hide Residual Squares" : "Show Residual Squares"}
          </button>
          <button
            onClick={() => { setB1(Number(optimal.b1.toFixed(2))); setB0(Number(optimal.b0.toFixed(2))); }}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
          >
            Snap to Exact OLS (b₁={optimal.b1.toFixed(2)}, b₀={optimal.b0.toFixed(2)})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1 text-xs">
          <div className="flex justify-between font-mono">
            <span className="text-slate-300">Slope (b₁):</span>
            <span className="text-cyan-400 font-bold">{b1.toFixed(2)}</span>
          </div>
          <input type="range" min="0.5" max="8.5" step="0.05" value={b1} onChange={(e) => setB1(Number(e.target.value))} className="w-full accent-cyan-500 cursor-pointer" />
        </div>
        <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1 text-xs">
          <div className="flex justify-between font-mono">
            <span className="text-slate-300">Intercept (b₀):</span>
            <span className="text-indigo-400 font-bold">{b0.toFixed(2)}</span>
          </div>
          <input type="range" min="5" max="55" step="0.25" value={b0} onChange={(e) => setB0(Number(e.target.value))} className="w-full accent-indigo-500 cursor-pointer" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Equation y_hat</div>
          <div className="text-sm font-mono font-bold text-white">{b0.toFixed(1)} + {b1.toFixed(2)}x</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Sum of Sq Errors (SSE)</div>
          <div className="text-base font-mono font-bold text-rose-400">{metrics.sse.toFixed(1)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">R² Variance Explained</div>
          <div className={clsx("text-base font-mono font-bold", metrics.r2 > 0.9 ? "text-emerald-400" : "text-amber-400")}>{(metrics.r2 * 100).toFixed(1)}%</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Sum of Residuals ∑eᵢ</div>
          <div className="text-base font-mono font-bold text-cyan-300">{metrics.sumRes >= 0 ? `+${metrics.sumRes.toFixed(1)}` : metrics.sumRes.toFixed(1)}</div>
        </div>
      </div>

      <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
        <svg viewBox="0 0 460 195" className="w-full h-48">
          <line x1="40" y1="175" x2="430" y2="175" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="20" x2="40" y2="175" stroke="#475569" strokeWidth="1.5" />
          {/* Fitted Line */}
          <line x1={toX(0)} y1={toY(b0)} x2={toX(13)} y2={toY(b0 + b1 * 13)} stroke="#10b981" strokeWidth="2.5" />
          {/* Points & Residual Bars / Squares */}
          {metrics.rows.map((r) => {
            const sx = toX(r.x);
            const syAct = toY(r.y);
            const syPred = toY(r.pred);
            const h = Math.abs(syAct - syPred);
            const yTop = Math.min(syAct, syPred);
            return (
              <g key={r.x}>
                {showSquares && h > 1 && (
                  <rect x={sx} y={yTop} width={Math.min(h, 45)} height={h} fill="#f43f5e" fillOpacity="0.18" stroke="#f43f5e" strokeWidth="1" />
                )}
                <line x1={sx} y1={syAct} x2={sx} y2={syPred} stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
                <circle cx={sx} cy={syAct} r="5" fill="#38bdf8" />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. PREDICTION, INTERPOLATION & EXTRAPOLATION LAB (Topics 7, 11)
// ---------------------------------------------------------------------------
function PredictionExtrapolationStudio() {
  const [xNew, setXNew] = useState(6.0);
  // Salary (₹ LPA) = 2.8 + 1.45 * Experience (yrs); Training domain [1..10 yrs]
  const yPred = 2.8 + 1.45 * xNew;
  const isExtrapolating = xNew < 1.0 || xNew > 10.0;

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <h4 className="text-base font-bold text-white">Interactive Prediction Scope: Interpolation vs Extrapolation</h4>
      <p className="text-xs text-slate-400">
        Fitted Model: <code className="text-cyan-300 font-mono">Salary_LPA = 2.80 + 1.45 * Experience_Years</code> (Trained on Experience in [1..10 yrs]).
      </p>

      <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-1.5 text-xs">
        <div className="flex justify-between font-mono">
          <span className="text-slate-300">Input Years of Experience (X_new):</span>
          <span className={clsx("font-bold", isExtrapolating ? "text-amber-400" : "text-emerald-400")}>{xNew.toFixed(1)} yrs</span>
        </div>
        <input type="range" min="-2.0" max="22.0" step="0.5" value={xNew} onChange={(e) => setXNew(Number(e.target.value))} className="w-full accent-indigo-500 cursor-pointer" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Predicted Package (ŷ)</div>
          <div className="text-xl font-mono font-bold text-cyan-300">₹{yPred.toFixed(2)} LPA</div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Regime Classification</div>
          <div className={clsx("text-sm font-bold mt-1", isExtrapolating ? "text-rose-400" : "text-emerald-400")}>
            {isExtrapolating ? "⚠ EXTRAPOLATION ZONE" : "✓ SAFE INTERPOLATION"}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
          {xNew < 0
            ? "Negative experience is physically invalid!"
            : xNew > 10
            ? "Beyond 10 yrs, tech salaries plateau or branch into leadership — straight-line extrapolation becomes unreliable."
            : "Inside observed training support [1, 10] — reliable prediction bounds."}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. RESIDUAL DIAGNOSTICS STUDIO (Topic 9)
// ---------------------------------------------------------------------------
function ResidualsDiagnosticsStudio() {
  const [scenario, setScenario] = useState("healthy");
  const patterns = {
    healthy: { title: "Healthy Homoscedastic Band", desc: "Residuals scatter symmetrically around e = 0 with uniform spread — linear equation fits faithfully.", pts: [[-1.2], [1.4], [-0.8], [0.9], [-1.5], [1.1], [-0.4], [0.7]] },
    curved: { title: "U-Shaped Non-Linear Bias", desc: "Positive at edges, negative in middle -> straight line misses curvature! Fix with X² feature.", pts: [[6.2], [2.4], [-1.8], [-4.5], [-4.8], [-1.5], [2.8], [6.0]] },
    fan: { title: "Heteroscedastic Cone Spread", desc: "Errors grow wider as X increases -> unequal variance across X! Fix with log1p(Y).", pts: [[0.5], [-0.7], [1.6], [-2.1], [4.2], [-4.8], [7.5], [-8.0]] }
  };
  const active = patterns[scenario];

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap gap-2">
        {Object.entries(patterns).map(([k, v]) => (
          <button
            key={k}
            onClick={() => setScenario(k)}
            className={clsx("px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer", scenario === k ? "bg-indigo-600 text-white border-indigo-400" : "bg-slate-900 text-slate-300 border-slate-700")}
          >
            {v.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
        <div className="lg:col-span-2 bg-slate-900/70 p-3 rounded-xl border border-slate-800">
          <svg viewBox="0 0 420 170" className="w-full h-40">
            <line x1="35" y1="85" x2="395" y2="85" stroke="#10b981" strokeWidth="2" strokeDasharray="4 3" />
            <text x="55" y="78" fill="#10b981" fontSize="9">Zero Residual Line (e = 0)</text>
            {active.pts.map(([e], i) => {
              const x = 55 + i * 45;
              const y = 85 - e * 8.5;
              return (
                <g key={i}>
                  <line x1={x} y1="85" x2={x} y2={y} stroke="#f43f5e" strokeWidth="1.5" />
                  <circle cx={x} cy={y} r="4.5" fill="#38bdf8" />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
          <div className="font-bold text-white">{active.title}</div>
          <p className="text-slate-300 leading-relaxed">{active.desc}</p>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. WORKED CASES 1-4 STUDIO (Topics 12, 13, 14, 15)
// ---------------------------------------------------------------------------
function WorkedSlrDashboard({ topicIndex }) {
  const configs = {
    12: {
      title: "Worked Example 1: IT Salary (₹ LPA) vs Experience (Years)",
      xLabel: "Experience (Years)",
      yLabel: "Salary (₹ LPA)",
      unit: "₹",
      suffix: " LPA",
      pts: [{ x: 1, y: 4.0 }, { x: 2, y: 5.5 }, { x: 4, y: 8.6 }, { x: 6, y: 11.4 }, { x: 8, y: 14.5 }, { x: 10, y: 17.2 }],
      defaultX: 5.0
    },
    13: {
      title: "Worked Example 2: Barrackpore House Price (₹ Lakhs) vs Area (sq.ft.)",
      xLabel: "Area (sq.ft.)",
      yLabel: "Price (₹ Lakhs)",
      unit: "₹",
      suffix: " Lakhs",
      pts: [{ x: 750, y: 31 }, { x: 950, y: 40 }, { x: 1150, y: 49 }, { x: 1350, y: 58 }, { x: 1600, y: 70 }, { x: 1850, y: 82 }],
      defaultX: 1250
    },
    14: {
      title: "Worked Example 3: Monthly Retail Sales (₹ Lakhs) vs Ad Spend (₹ Thousands)",
      xLabel: "Ad Spend (₹ '000)",
      yLabel: "Sales (₹ Lakhs)",
      unit: "₹",
      suffix: " Lakhs",
      pts: [{ x: 10, y: 18 }, { x: 20, y: 31 }, { x: 30, y: 44 }, { x: 40, y: 58 }, { x: 50, y: 71 }, { x: 60, y: 86 }],
      defaultX: 35
    },
    15: {
      title: "Worked Example 4: Exam Marks (%) vs Weekly Study Hours",
      xLabel: "Study Hours / Week",
      yLabel: "Exam Marks (%)",
      unit: "",
      suffix: "%",
      pts: [{ x: 6, y: 51 }, { x: 10, y: 61 }, { x: 14, y: 72 }, { x: 18, y: 81 }, { x: 22, y: 89 }, { x: 26, y: 95 }],
      defaultX: 16
    }
  };

  const cfg = configs[topicIndex] || configs[12];
  const ols = useMemo(() => computeOLS(cfg.pts), [cfg.pts]);
  const [xInput, setXInput] = useState(cfg.defaultX);
  const pred = ols.b0 + ols.b1 * xInput;

  const minX = cfg.pts[0].x;
  const maxX = cfg.pts[cfg.pts.length - 1].x;

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <h4 className="text-base font-bold text-white">{cfg.title}</h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Fitted Slope (b₁)</div>
          <div className="text-base font-mono font-bold text-cyan-300">{ols.b1.toFixed(4)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">Intercept (b₀)</div>
          <div className="text-base font-mono font-bold text-indigo-300">{ols.b0.toFixed(2)}</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">R² Fit Accuracy</div>
          <div className="text-base font-mono font-bold text-emerald-400">{(ols.r2 * 100).toFixed(2)}%</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-slate-400">RMSE Error</div>
          <div className="text-base font-mono font-bold text-amber-300">{cfg.unit}{ols.rmse.toFixed(2)}{cfg.suffix}</div>
        </div>
      </div>

      <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
        <div className="flex justify-between font-mono">
          <span className="text-slate-300">Query {cfg.xLabel}:</span>
          <span className="text-emerald-400 font-bold">
            X = {xInput} {"=>"} Predicted {cfg.yLabel} = {cfg.unit}{pred.toFixed(2)}{cfg.suffix}
          </span>
        </div>
        <input
          type="range"
          min={minX}
          max={maxX}
          step={(maxX - minX) / 20}
          value={xInput}
          onChange={(e) => setXInput(Number(e.target.value))}
          className="w-full accent-emerald-500 cursor-pointer"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="p-2.5">{cfg.xLabel}</th>
              <th className="p-2.5">Actual {cfg.yLabel}</th>
              <th className="p-2.5">Predicted ŷ</th>
              <th className="p-2.5">Residual (y - ŷ)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {cfg.pts.map((p) => {
              const yhat = ols.b0 + ols.b1 * p.x;
              const err = p.y - yhat;
              return (
                <tr key={p.x}>
                  <td className="p-2 font-mono">{p.x}</td>
                  <td className="p-2 font-mono text-white">{cfg.unit}{p.y}{cfg.suffix}</td>
                  <td className="p-2 font-mono text-cyan-300">{cfg.unit}{yhat.toFixed(2)}{cfg.suffix}</td>
                  <td className="p-2 font-mono text-emerald-400">{err >= 0 ? `+${err.toFixed(2)}` : err.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. NUMERICAL & PRACTICE WORKBENCH (Topics 16, 17)
// ---------------------------------------------------------------------------
function SlrPracticeWorkbench() {
  const [picked, setPicked] = useState({});
  const drills = [
    { id: 1, prompt: "Given x_bar = 5, y_bar = 20, and OLS slope b₁ = 3.0. What is exact intercept b₀?", opts: ["b₀ = 5", "b₀ = 15", "b₀ = -5"], ans: 0 },
    { id: 2, prompt: "For observed y = 84 and fitted y_hat = 79, what is residual e = y - y_hat?", opts: ["-5 (over-predicted)", "+5 (under-predicted)", "0"], ans: 1 },
    { id: 3, prompt: "For ANY fitted OLS line with an intercept b₀, what does sum(y_i - y_hat_i) equal?", opts: ["N * MSE", "Always 0", "Always 1"], ans: 1 }
  ];

  return (
    <div className="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
      <h4 className="text-base font-bold text-white">Interactive SLR Numerical Verification Bench</h4>
      {drills.map((d) => (
        <div key={d.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
          <div className="font-semibold text-white">{d.id}. {d.prompt}</div>
          <div className="flex flex-wrap gap-2">
            {d.opts.map((opt, idx) => {
              const sel = picked[d.id] === idx;
              const ok = sel && idx === d.ans;
              return (
                <button
                  key={opt}
                  onClick={() => setPicked((p) => ({ ...p, [d.id]: idx }))}
                  className={clsx(
                    "px-3 py-1.5 rounded-lg border cursor-pointer",
                    !sel ? "bg-slate-950 text-slate-300 border-slate-700" : ok ? "bg-emerald-600/30 text-emerald-300 border-emerald-500" : "bg-rose-600/30 text-rose-300 border-rose-500"
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SlrInteractiveStudio({ mode, topicIndex }) {
  switch (mode) {
    case "reg_vs_class":
      return <RegVsClassStudio topicIndex={topicIndex} />;
    case "prediction_extrapolation":
      return <PredictionExtrapolationStudio />;
    case "residuals_diagnostics":
      return <ResidualsDiagnosticsStudio />;
    case "worked_case_slr":
      return <WorkedSlrDashboard topicIndex={topicIndex} />;
    case "numerical_practice_slr":
      return <SlrPracticeWorkbench />;
    case "slope_intercept_ols":
    default:
      return <SlopeInterceptOlsStudio />;
  }
}
