import React, { useState, useMemo } from "react";
import clsx from "clsx";

const BASE_ERRORS = [
  { label: "Row 1", actual: 42, pred: 40 },
  { label: "Row 2", actual: 50, pred: 53 },
  { label: "Row 3", actual: 58, pred: 56 },
  { label: "Row 4", actual: 65, pred: 67 },
  { label: "Row 5", actual: 72, pred: 70 },
  { label: "Row 6", actual: 80, pred: 82 },
  { label: "Row 7", actual: 88, pred: 85 },
  { label: "Row 8", actual: 95, pred: 95 }
];

function computeErrorStats(rows) {
  const n = rows.length;
  const actuals = rows.map((r) => r.actual);
  const meanY = actuals.reduce((s, v) => s + v, 0) / n;
  const errs = rows.map((r) => r.actual - r.pred);
  const absErrs = errs.map((e) => Math.abs(e));
  const sqErrs = errs.map((e) => e * e);
  const sumAbs = absErrs.reduce((s, v) => s + v, 0);
  const sse = sqErrs.reduce((s, v) => s + v, 0);
  const tss = rows.reduce((s, r) => s + (r.actual - meanY) ** 2, 0);
  const mae = sumAbs / n;
  const mse = sse / n;
  const rmse = Math.sqrt(mse);
  const r2 = 1 - sse / (tss || 1e-9);
  return { n, errs, absErrs, sqErrs, sumAbs, sse, tss, mae, mse, rmse, r2 };
}

export default function EvalInteractiveStudio({ mode = "error_fundamentals", topicIndex = 0 }) {
  const [outlierBump, setOutlierBump] = useState(0);
  const [useBaselineOnly, setUseBaselineOnly] = useState(false);
  const [residualPattern, setResidualPattern] = useState("healthy");
  const [polyDegree, setPolyDegree] = useState(2);
  const [scenarioGoal, setScenarioGoal] = useState("outliers");
  const [workedTab, setWorkedTab] = useState(() => {
    if (topicIndex === 10) return "mae";
    if (topicIndex === 11) return "mse";
    if (topicIndex === 12) return "rmse";
    if (topicIndex === 13) return "compare";
    return "mae";
  });

  const rowsWithSpike = useMemo(() => {
    const meanY = BASE_ERRORS.reduce((s, r) => s + r.actual, 0) / BASE_ERRORS.length;
    return BASE_ERRORS.map((r, idx) => ({
      ...r,
      actual: idx === BASE_ERRORS.length - 1 ? r.actual + outlierBump : r.actual,
      pred: useBaselineOnly ? meanY : r.pred
    }));
  }, [outlierBump, useBaselineOnly]);

  const stats = useMemo(() => computeErrorStats(rowsWithSpike), [rowsWithSpike]);

  // 1) Error fundamentals OR MAE/MSE/RMSE Outlier Sensitivity
  if (mode === "error_fundamentals" || mode === "metric_comparison") {
    const ratio = stats.rmse / Math.max(1e-9, stats.mae);
    const maxBar = Math.max(1, stats.mse, 30);

    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Row-by-Row Prediction Errors &amp; Outlier Shock Visualizer
              </div>
              <button
                onClick={() => setUseBaselineOnly((v) => !v)}
                className={clsx(
                  "px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border",
                  useBaselineOnly
                    ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                    : "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                )}
              >
                {useBaselineOnly ? "Comparing Baseline Mean ȳ" : "Comparing Fitted Regressor"}
              </button>
            </div>

            <svg viewBox="0 0 430 215" className="w-full h-52 bg-slate-900/70 rounded-xl border border-slate-800">
              <line x1="40" y1="110" x2="410" y2="110" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="8" y="114" fill="#94a3b8" fontSize="10" fontFamily="monospace">e=0</text>
              {stats.errs.map((err, i) => {
                const x = 58 + i * 44;
                const clampedH = Math.max(-92, Math.min(92, err * 2.4));
                const barY = clampedH >= 0 ? 110 - clampedH : 110;
                const col = Math.abs(err) >= 10 ? "#f43f5e" : err >= 0 ? "#34d399" : "#38bdf8";
                return (
                  <g key={i}>
                    <rect x={x} y={barY} width="24" height={Math.max(2, Math.abs(clampedH))} fill={col} rx="4" />
                    <text x={x + 12} y="202" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                      R{i + 1}
                    </text>
                    <text
                      x={x + 12}
                      y={clampedH >= 0 ? barY - 4 : barY + Math.abs(clampedH) + 11}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {err >= 0 ? `+${err.toFixed(1)}` : err.toFixed(1)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 font-semibold">Inject Row 8 Spike Error (Δ)</span>
                <span className="font-mono text-rose-300 font-bold">+{outlierBump} units</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                step="2"
                value={outlierBump}
                onChange={(e) => setOutlierBump(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400 text-[11px]">MAE = (1/n)Σ|e|</div>
                <div className="text-base font-bold text-cyan-300">{stats.mae.toFixed(2)}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400 text-[11px]">RMSE = √MSE</div>
                <div className="text-base font-bold text-amber-300">{stats.rmse.toFixed(2)}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400 text-[11px]">MSE (units²)</div>
                <div className="text-base font-bold text-rose-300">{stats.mse.toFixed(1)}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400 text-[11px]">RMSE / MAE Ratio</div>
                <div className="text-base font-bold text-emerald-300">{ratio.toFixed(2)}×</div>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px] text-slate-400">
              <div className="flex justify-between">
                <span>MAE Bar</span>
                <span>MSE Explosion Bar</span>
              </div>
              <div className="h-2 rounded bg-slate-900 overflow-hidden">
                <div className="h-full bg-cyan-400" style={{ width: `${Math.min(100, (stats.mae / maxBar) * 100)}%` }} />
              </div>
              <div className="h-2 rounded bg-slate-900 overflow-hidden">
                <div className="h-full bg-rose-500" style={{ width: `${Math.min(100, (stats.mse / maxBar) * 100)}%` }} />
              </div>
              <p className="pt-1 leading-relaxed">
                Slide Row 8 Spike up to +30: <strong className="text-slate-200">MAE</strong> grows modestly (+3.75) while{" "}
                <strong className="text-rose-300">MSE</strong> explodes quadratically (+112.5) and{" "}
                <strong className="text-amber-300">RMSE</strong> pulls cleanly above MAE!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2) Residual Analysis 4-Pattern Explorer
  if (mode === "residual_diagnostics") {
    const patterns = {
      healthy: {
        title: "Healthy Homoscedastic Band",
        verdict: "Random horizontal scatter centered around 0 -> Linear assumptions satisfied!",
        pts: [
          [55, 118], [85, 92], [115, 114], [145, 95], [175, 120], [205, 96],
          [235, 116], [265, 90], [295, 119], [325, 98], [355, 113], [385, 93]
        ]
      },
      curved: {
        title: "U-Shaped Non-Linear Pattern",
        verdict: "Negative residuals in middle, positive at extremes -> Missing curvature (add X² or log(X))!",
        pts: [
          [55, 42], [85, 65], [115, 94], [145, 128], [175, 152], [205, 166],
          [235, 163], [265, 146], [295, 124], [325, 92], [355, 60], [385, 38]
        ]
      },
      funnel: {
        title: "Funnel / Megaphone Heteroscedasticity",
        verdict: "Error spread balloons as ŷ increases -> Try log(Y) transform or Weighted Least Squares!",
        pts: [
          [55, 102], [85, 109], [115, 96], [145, 116], [175, 88], [205, 126],
          [235, 76], [265, 144], [295, 60], [325, 165], [355, 40], [385, 180]
        ]
      },
      outlier: {
        title: "Isolated Extreme Outlier Spike",
        verdict: "Single runaway point far above cloud -> Verify data typo or run Leave-One-Out leverage check!",
        pts: [
          [55, 112], [85, 99], [115, 114], [145, 103], [175, 110], [205, 98],
          [235, 111], [265, 24], [295, 107], [325, 99], [355, 115], [385, 102]
        ]
      }
    };
    const cur = patterns[residualPattern];

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "healthy", label: "1. Healthy Band" },
            { id: "curved", label: "2. U-Shape Curve" },
            { id: "funnel", label: "3. Expanding Funnel" },
            { id: "outlier", label: "4. Outlier Spike" }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setResidualPattern(btn.id)}
              className={clsx(
                "px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border",
                residualPattern === btn.id
                  ? "bg-indigo-600 text-white border-indigo-400"
                  : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
              )}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className="md:col-span-7">
            <svg viewBox="0 0 420 210" className="w-full h-52 bg-slate-900 rounded-xl border border-slate-800">
              <line x1="35" y1="105" x2="405" y2="105" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="8" y="109" fill="#94a3b8" fontSize="10" fontFamily="monospace">0</text>
              {cur.pts.map(([cx, cy], idx) => (
                <g key={idx}>
                  <line x1={cx} y1="105" x2={cx} y2={cy} stroke="#334155" strokeWidth="1" />
                  <circle cx={cx} cy={cy} r={cy === 24 ? "6.5" : "5"} fill={cy === 24 ? "#f43f5e" : "#38bdf8"} />
                </g>
              ))}
              <text x="150" y="198" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Fitted Values ŷ {"->"}
              </text>
            </svg>
          </div>
          <div className="md:col-span-5 space-y-2 text-xs">
            <div className="font-bold text-cyan-300 text-sm">{cur.title}</div>
            <p className="text-slate-300 leading-relaxed">{cur.verdict}</p>
          </div>
        </div>
      </div>
    );
  }

  // 3) Train vs Test Error U-Curve (Topic 7)
  if (mode === "train_test_overfit") {
    const curve = [
      { deg: 1, train: 8.5, test: 9.2, zone: "Underfit (High Bias)" },
      { deg: 2, train: 3.1, test: 3.4, zone: "Sweet Spot (Good Generalization)" },
      { deg: 3, train: 2.7, test: 3.5, zone: "Balanced Fit" },
      { deg: 5, train: 1.4, test: 5.9, zone: "Starting to Overfit" },
      { deg: 7, train: 0.4, test: 11.4, zone: "High Variance Overfit" },
      { deg: 9, train: 0.05, test: 21.8, zone: "Severe Memorization!" }
    ];
    const active = curve.find((c) => c.deg === polyDegree) || curve[1];

    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-950 p-5 rounded-2xl border border-slate-800 items-center">
        <div className="md:col-span-7">
          <svg viewBox="0 0 420 205" className="w-full h-48 bg-slate-900 rounded-xl border border-slate-800">
            <line x1="40" y1="175" x2="395" y2="175" stroke="#475569" strokeWidth="1.5" />
            <line x1="40" y1="20" x2="40" y2="175" stroke="#475569" strokeWidth="1.5" />
            <polyline
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              points={curve.map((c, idx) => `${60 + idx * 62},${175 - (c.train / 23) * 145}`).join(" ")}
            />
            <polyline
              fill="none"
              stroke="#f43f5e"
              strokeWidth="2.5"
              points={curve.map((c, idx) => `${60 + idx * 62},${175 - (c.test / 23) * 145}`).join(" ")}
            />
            {curve.map((c, idx) => {
              const x = 60 + idx * 62;
              const yTr = 175 - (c.train / 23) * 145;
              const yTe = 175 - (c.test / 23) * 145;
              const sel = c.deg === polyDegree;
              return (
                <g key={c.deg}>
                  <circle cx={x} cy={yTr} r={sel ? "6" : "3.5"} fill="#38bdf8" />
                  <circle cx={x} cy={yTe} r={sel ? "6" : "3.5"} fill="#f43f5e" />
                  <text x={x} y="190" textAnchor="middle" fill={sel ? "#fff" : "#94a3b8"} fontSize="9" fontFamily="monospace">
                    d={c.deg}
                  </text>
                </g>
              );
            })}
            <text x="270" y="34" fill="#f43f5e" fontSize="10" fontFamily="monospace">Red: Test Error</text>
            <text x="270" y="48" fill="#38bdf8" fontSize="10" fontFamily="monospace">Blue: Train Error</text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="font-bold text-indigo-300">Select Model Complexity (Degree d):</div>
          <div className="flex flex-wrap gap-1.5">
            {curve.map((c) => (
              <button
                key={c.deg}
                onClick={() => setPolyDegree(c.deg)}
                className={clsx(
                  "px-2.5 py-1 rounded-lg font-mono cursor-pointer border",
                  polyDegree === c.deg
                    ? "bg-indigo-600 text-white border-indigo-400"
                    : "bg-slate-900 text-slate-300 border-slate-700"
                )}
              >
                d={c.deg}
              </button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1">
            <div>Train RMSE: <span className="text-cyan-300">{active.train.toFixed(2)}</span></div>
            <div>Test RMSE : <span className="text-rose-300">{active.test.toFixed(2)}</span></div>
            <div className="text-amber-300 font-sans font-bold pt-1">{active.zone}</div>
          </div>
        </div>
      </div>
    );
  }

  // 4) Metric Chooser & R^2 Breakdown (Topics 8, 9)
  if (mode === "r2_and_metric_selector") {
    const scenarios = {
      outliers: {
        title: "Real Estate Dataset with Rare Luxury Palace Outliers",
        pick: "MAE (Mean Absolute Error) or Huber",
        why: "A single ₹15 Crore mansion error would dominate MSE/RMSE quadratically; MAE preserves typical median buyer miss cleanly."
      },
      bigmiss: {
        title: "Hospital ICU Wait Time or Power Grid Load Spike Risk",
        pick: "RMSE (Root Mean Squared Error)",
        why: "Missing a forecast by 40 minutes is far worse than four misses of 10 minutes — squaring enforces heavy safety penalty on big misses."
      },
      stakeholder: {
        title: "Executive Report Asking 'How Much Variation Is Explained?'",
        pick: "R² (plus Test RMSE in ₹)",
        why: "Dimensionless R² communicates variance explained (%) fast, while pairing Test RMSE shows real rupee error margin."
      },
      proportional: {
        title: "Forecasting Demand Across Both ₹500 Shops and ₹5,00,000 Supermarkets",
        pick: "MAPE / RMSLE (Relative % Error)",
        why: "Raw MAE in ₹ mixes tiny kiosks and giant stores; percentage error compares relative accuracy fairly across scales."
      }
    };
    const sc = scenarios[scenarioGoal];

    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-950 p-5 rounded-2xl border border-slate-800">
        <div className="md:col-span-5 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">Select Business Scenario</div>
          {[
            { id: "outliers", label: "Heavy Outliers Present" },
            { id: "bigmiss", label: "Large Errors Very Costly" },
            { id: "stakeholder", label: "Executive Explained-Variance View" },
            { id: "proportional", label: "Wildly Different Target Scales" }
          ].map((b) => (
            <button
              key={b.id}
              onClick={() => setScenarioGoal(b.id)}
              className={clsx(
                "w-full text-left px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer border",
                scenarioGoal === b.id
                  ? "bg-indigo-600 text-white border-indigo-400"
                  : "bg-slate-900 text-slate-300 border-slate-800"
              )}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="md:col-span-7 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
          <div className="text-slate-400">{sc.title}</div>
          <div className="text-base font-extrabold text-emerald-300">Recommended: {sc.pick}</div>
          <p className="text-slate-300 leading-relaxed">{sc.why}</p>
          <div className="pt-3 border-t border-slate-800">
            <div className="text-[11px] text-slate-400 mb-1">ANOVA R² Partition (Example TSS = 100 = SSR 84 + SSE 16):</div>
            <div className="h-4 w-full rounded-lg overflow-hidden flex text-[10px] font-mono font-bold">
              <div className="bg-emerald-500 text-slate-950 flex items-center justify-center" style={{ width: "84%" }}>
                Explained SSR (84%)
              </div>
              <div className="bg-rose-500 text-white flex items-center justify-center" style={{ width: "16%" }}>
                SSE
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5) Worked Calculation Ledger & Model A vs Model B Comparator (Topics 10-14)
  const calcRows = [
    { item: "Flat 1", y: 42.0, yhatA: 40.0, yhatB: 41.0 },
    { item: "Flat 2", y: 55.0, yhatA: 52.0, yhatB: 53.0 },
    { item: "Flat 3", y: 63.0, yhatA: 65.0, yhatB: 63.0 },
    { item: "Flat 4", y: 74.0, yhatA: 71.0, yhatB: 72.0 },
    { item: "Flat 5", y: 86.0, yhatA: 82.0, yhatB: 96.0 } // Model B fails badly on Flat 5!
  ];
  const evalMod = (key) => {
    const n = calcRows.length;
    const errs = calcRows.map((r) => r.y - r[key]);
    const mae = errs.reduce((s, e) => s + Math.abs(e), 0) / n;
    const mse = errs.reduce((s, e) => s + e * e, 0) / n;
    const rmse = Math.sqrt(mse);
    return { errs, mae, mse, rmse };
  };
  const mA = evalMod("yhatA");
  const mB = evalMod("yhatB");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "mae", label: "Manual MAE Table" },
          { id: "mse", label: "Manual MSE Table" },
          { id: "rmse", label: "Manual RMSE Step" },
          { id: "compare", label: "Model A vs Model B Paradox" }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setWorkedTab(t.id)}
            className={clsx(
              "px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border",
              workedTab === t.id
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-950 text-slate-300 border-slate-800"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono text-slate-300">
            <thead className="text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-2">Sample</th>
                <th className="p-2">Actual (y)</th>
                <th className="p-2">Model A (ŷA)</th>
                <th className="p-2">|e_A|</th>
                <th className="p-2">e_A²</th>
                {workedTab === "compare" && (
                  <>
                    <th className="p-2">Model B (ŷB)</th>
                    <th className="p-2">|e_B|</th>
                    <th className="p-2">e_B²</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {calcRows.map((r) => {
                const eA = r.y - r.yhatA;
                const eB = r.y - r.yhatB;
                return (
                  <tr key={r.item}>
                    <td className="p-2 font-sans text-slate-200">{r.item}</td>
                    <td className="p-2">{r.y.toFixed(1)}</td>
                    <td className="p-2 text-cyan-300">{r.yhatA.toFixed(1)}</td>
                    <td className="p-2">{Math.abs(eA).toFixed(1)}</td>
                    <td className="p-2 text-amber-300">{(eA * eA).toFixed(1)}</td>
                    {workedTab === "compare" && (
                      <>
                        <td className="p-2 text-purple-300">{r.yhatB.toFixed(1)}</td>
                        <td className="p-2">{Math.abs(eB).toFixed(1)}</td>
                        <td className="p-2 text-rose-400">{(eB * eB).toFixed(1)}</td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
          <div>
            Model A: MAE = {mA.mae.toFixed(2)} | MSE = {mA.mse.toFixed(2)} | RMSE = {mA.rmse.toFixed(2)}
          </div>
          {workedTab === "compare" && (
            <div className="text-rose-300">
              Model B: MAE = {mB.mae.toFixed(2)} (wins MAE!) | MSE = {mB.mse.toFixed(2)} | RMSE = {mB.rmse.toFixed(2)} (loses RMSE on 10-unit Flat 5 spike!)
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
