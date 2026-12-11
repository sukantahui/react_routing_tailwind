import React, { useState, useMemo } from "react";
import clsx from "clsx";

function fitMultipleTwoFeature(rows) {
  // Exact 3x3 Gaussian elimination solving X^T X beta = X^T y for [1, x1, x2]
  const n = rows.length;
  const xtx = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
  ];
  const xty = [0, 0, 0];

  for (const r of rows) {
    const v = [1, r.x1, r.x2];
    for (let i = 0; i < 3; i++) {
      xty[i] += v[i] * r.y;
      for (let j = 0; j < 3; j++) {
        xtx[i][j] += v[i] * v[j];
      }
    }
  }

  const a = xtx.map((row, idx) => [...row, xty[idx]]);
  for (let col = 0; col < 3; col++) {
    let pivot = col;
    for (let r = col + 1; r < 3; r++) {
      if (Math.abs(a[r][col]) > Math.abs(a[pivot][col])) pivot = r;
    }
    [a[col], a[pivot]] = [a[pivot], a[col]];
    const div = a[col][col] || 1e-9;
    for (let j = col; j < 4; j++) a[col][j] /= div;
    for (let r = 0; r < 3; r++) {
      if (r === col) continue;
      const factor = a[r][col];
      for (let j = col; j < 4; j++) a[r][j] -= factor * a[col][j];
    }
  }

  const [b0, b1, b2] = [a[0][3], a[1][3], a[2][3]];
  const my = rows.reduce((s, r) => s + r.y, 0) / n;
  let sse = 0;
  let tss = 0;
  const evaluated = rows.map((r) => {
    const yh = b0 + b1 * r.x1 + b2 * r.x2;
    const e = r.y - yh;
    sse += e * e;
    tss += (r.y - my) ** 2;
    return { ...r, yh, e };
  });
  const r2 = 1 - sse / (tss || 1e-9);
  const adjR2 = 1 - ((1 - r2) * (n - 1)) / Math.max(1, n - 3);
  const rmse = Math.sqrt(sse / n);
  return { b0, b1, b2, sse, tss, r2, adjR2, rmse, evaluated };
}

function fitSimpleOneFeature(rows) {
  const n = rows.length;
  const mx = rows.reduce((s, r) => s + r.x1, 0) / n;
  const my = rows.reduce((s, r) => s + r.y, 0) / n;
  const sxx = rows.reduce((s, r) => s + (r.x1 - mx) ** 2, 0);
  const syy = rows.reduce((s, r) => s + (r.y - my) ** 2, 0);
  const sxy = rows.reduce((s, r) => s + (r.x1 - mx) * (r.y - my), 0);
  const b1 = sxy / (sxx || 1e-9);
  const b0 = my - b1 * mx;
  const sse = rows.reduce((s, r) => s + (r.y - (b0 + b1 * r.x1)) ** 2, 0);
  const r2 = 1 - sse / (syy || 1e-9);
  return { b0, b1, sse, rmse: Math.sqrt(sse / n), r2 };
}

const HOUSE_ROWS = [
  { label: "Dum Dum 2BHK", x1: 850, x2: 2, y: 42.0 },
  { label: "Barrackpore 2BHK", x1: 980, x2: 2, y: 47.5 },
  { label: "Sodepur 3BHK", x1: 1180, x2: 3, y: 59.0 },
  { label: "New Town 2BHK", x1: 1120, x2: 2, y: 53.5 },
  { label: "Salt Lake 3BHK", x1: 1380, x2: 3, y: 69.0 },
  { label: "Rajarhat 4BHK", x1: 1620, x2: 4, y: 84.5 },
  { label: "Ballygunge 3BHK", x1: 1480, x2: 3, y: 73.5 },
  { label: "Gariahat 4BHK", x1: 1750, x2: 4, y: 90.0 }
];

const AD_ROWS = [
  { label: "Jan", x1: 20, x2: 12, y: 8.4 },
  { label: "Feb", x1: 28, x2: 15, y: 10.6 },
  { label: "Mar", x1: 35, x2: 20, y: 13.0 },
  { label: "Apr", x1: 42, x2: 18, y: 13.8 },
  { label: "May", x1: 50, x2: 25, y: 16.9 },
  { label: "Jun", x1: 58, x2: 30, y: 19.6 },
  { label: "Jul", x1: 64, x2: 24, y: 19.1 },
  { label: "Aug", x1: 72, x2: 34, y: 23.0 }
];

const MARKS_ROWS = [
  { label: "Debangshu", x1: 3.0, x2: 72, y: 51.0 },
  { label: "Swadeep", x1: 4.5, x2: 78, y: 61.5 },
  { label: "Mamata", x1: 5.5, x2: 86, y: 70.0 },
  { label: "Susmita", x1: 6.5, x2: 84, y: 74.5 },
  { label: "Abhronila", x1: 7.5, x2: 92, y: 83.0 },
  { label: "Tuhina", x1: 8.5, x2: 90, y: 87.5 },
  { label: "Mahima", x1: 9.5, x2: 96, y: 95.0 }
];

export default function MlrInteractiveStudio({ mode = "hyperplane_intro", topicIndex = 0 }) {
  const [x1Input, setX1Input] = useState(1250);
  const [x2Input, setX2Input] = useState(3);
  const [includeX2, setIncludeX2] = useState(true);
  const [sliceRoom, setSliceRoom] = useState(3);
  const [rho12, setRho12] = useState(0.25);
  const [selectedCase, setSelectedCase] = useState(() => (topicIndex === 10 ? "ads" : topicIndex === 11 ? "marks" : "house"));
  const [featureFlags, setFeatureFlags] = useState({ f1: true, f2: true, noise3: false, noise4: false });

  const slrFit = useMemo(() => fitSimpleOneFeature(HOUSE_ROWS), []);
  const mlrFit = useMemo(() => fitMultipleTwoFeature(HOUSE_ROWS), []);

  // Active case stats for worked cases mode
  const caseCfg = useMemo(() => {
    if (selectedCase === "ads") {
      return {
        title: "Multi-Channel Ad Budget -> Monthly Sales (₹ Lakhs)",
        rows: AD_ROWS,
        x1Name: "YouTube Ads (₹k)",
        x2Name: "Instagram Ads (₹k)",
        yUnit: "₹L",
        x1Default: 45,
        x2Default: 22
      };
    }
    if (selectedCase === "marks") {
      return {
        title: "Barrackpore Cohort: Study Hours & Attendance % -> Exam Marks",
        rows: MARKS_ROWS,
        x1Name: "Study Hours / wk",
        x2Name: "Attendance (%)",
        yUnit: "marks",
        x1Default: 6.0,
        x2Default: 88
      };
    }
    return {
      title: "Kolkata Flats: Carpet Area & Bedrooms -> Price (₹ Lakhs)",
      rows: HOUSE_ROWS,
      x1Name: "Area (sq ft)",
      x2Name: "Bedrooms (BHK)",
      yUnit: "₹L",
      x1Default: 1250,
      x2Default: 3
    };
  }, [selectedCase]);

  const activeCaseFit = useMemo(() => fitMultipleTwoFeature(caseCfg.rows), [caseCfg]);
  const activeCaseSlr = useMemo(() => fitSimpleOneFeature(caseCfg.rows), [caseCfg]);

  // Multicollinearity VIF calculations
  const vifStats = useMemo(() => {
    const r2_12 = rho12 * rho12;
    const vif = 1 / Math.max(0.01, 1 - r2_12);
    const seInflation = Math.sqrt(vif);
    const condNum = (1 + rho12) / Math.max(0.01, 1 - rho12);
    const risk = vif >= 10 ? "SEVERE" : vif >= 5 ? "MODERATE" : "HEALTHY";
    return { r2_12, vif, seInflation, condNum, risk };
  }, [rho12]);

  // Feature Selection R^2 vs Adjusted R^2 simulation (n = 20 samples)
  const fsStats = useMemo(() => {
    const n = 20;
    let p = 0;
    let sseBase = 1000;
    if (featureFlags.f1) {
      p += 1;
      sseBase -= 640;
    }
    if (featureFlags.f2) {
      p += 1;
      sseBase -= 240;
    }
    if (featureFlags.noise3) {
      p += 1;
      sseBase -= 6;
    }
    if (featureFlags.noise4) {
      p += 1;
      sseBase -= 4;
    }
    const r2 = Math.max(0, 1 - sseBase / 1000);
    const adjR2 = p === 0 ? 0 : 1 - ((1 - r2) * (n - 1)) / (n - p - 1);
    const aicApprox = n * Math.log(sseBase / n) + 2 * (p + 1);
    return { n, p, sseBase, r2, adjR2, aicApprox };
  }, [featureFlags]);

  // 1) Hyperplane Intro / Prediction Matrix
  if (mode === "hyperplane_intro" || mode === "training_prediction_matrix") {
    const predMlr = mlrFit.b0 + mlrFit.b1 * x1Input + mlrFit.b2 * x2Input;
    const predSlr = slrFit.b0 + slrFit.b1 * x1Input;
    const displayPred = includeX2 ? predMlr : predSlr;
    const inHullX1 = x1Input >= 850 && x1Input <= 1750;
    const inHullX2 = x2Input >= 2 && x2Input <= 4;

    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 bg-slate-950/90 p-4 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                2-Feature Contour Plane (Area X₁ × Bedrooms X₂ → Price ₹L)
              </div>
              <button
                onClick={() => setIncludeX2((v) => !v)}
                className={clsx(
                  "px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border transition-colors",
                  includeX2
                    ? "bg-cyan-600/20 text-cyan-300 border-cyan-500/40"
                    : "bg-amber-600/20 text-amber-300 border-amber-500/40"
                )}
              >
                {includeX2 ? "Mode: Multiple Regression (X1 + X2)" : "Mode: Simple Regression (X1 only)"}
              </button>
            </div>

            <svg viewBox="0 0 420 230" className="w-full h-56 bg-slate-900/70 rounded-xl border border-slate-800">
              {/* Parallel BHK slices showing Price vs Area */}
              <line x1="45" y1="200" x2="395" y2="200" stroke="#475569" strokeWidth="1.5" />
              <line x1="45" y1="20" x2="45" y2="200" stroke="#475569" strokeWidth="1.5" />
              {[2, 3, 4].map((bhk, idx) => {
                const colors = ["#38bdf8", "#a855f7", "#34d399"];
                const xStart = 800;
                const xEnd = 1800;
                const y1 = includeX2 ? mlrFit.b0 + mlrFit.b1 * xStart + mlrFit.b2 * bhk : slrFit.b0 + slrFit.b1 * xStart;
                const y2 = includeX2 ? mlrFit.b0 + mlrFit.b1 * xEnd + mlrFit.b2 * bhk : slrFit.b0 + slrFit.b1 * xEnd;
                const sx1 = 45 + ((xStart - 750) / 1150) * 340;
                const sx2 = 45 + ((xEnd - 750) / 1150) * 340;
                const sy1 = 200 - ((y1 - 30) / 70) * 170;
                const sy2 = 200 - ((y2 - 30) / 70) * 170;
                if (!includeX2 && idx > 0) return null;
                return (
                  <g key={bhk}>
                    <line
                      x1={sx1}
                      y1={sy1}
                      x2={sx2}
                      y2={sy2}
                      stroke={includeX2 ? colors[idx] : "#fbbf24"}
                      strokeWidth="2.5"
                      strokeDasharray={bhk === x2Input ? undefined : "4 3"}
                    />
                    {includeX2 && (
                      <text x={sx2 - 38} y={sy2 - 4} fill={colors[idx]} fontSize="9" fontFamily="monospace">
                        {bhk}BHK
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Scatter Points */}
              {HOUSE_ROWS.map((r) => {
                const cx = 45 + ((r.x1 - 750) / 1150) * 340;
                const cy = 200 - ((r.y - 30) / 70) * 170;
                const col = r.x2 === 2 ? "#38bdf8" : r.x2 === 3 ? "#a855f7" : "#34d399";
                return <circle key={r.label} cx={cx} cy={cy} r="4.5" fill={col} stroke="#0f172a" strokeWidth="1" />;
              })}

              {/* Live Query Dot */}
              <circle
                cx={Math.max(48, Math.min(390, 45 + ((x1Input - 750) / 1150) * 340))}
                cy={Math.max(22, Math.min(198, 200 - ((displayPred - 30) / 70) * 170))}
                r="6.5"
                fill="#f43f5e"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text x="52" y="18" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Y: Price ₹30L..₹100L | X₁: 750..1900 sq ft (Red dot = Live Prediction)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4 bg-slate-950/90 p-4 rounded-2xl border border-slate-800">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Predictor X₁ (Area sq ft)</span>
                <span className="font-mono text-cyan-300 font-bold">{x1Input} sq ft</span>
              </div>
              <input
                type="range"
                min="650"
                max="2100"
                step="50"
                value={x1Input}
                onChange={(e) => setX1Input(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Predictor X₂ (Bedrooms)</span>
                <span className="font-mono text-purple-300 font-bold">{x2Input} BHK</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={x2Input}
                onChange={(e) => setX2Input(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs">
              <div className="text-slate-400">Fitted Model Formula:</div>
              <div className="font-mono text-indigo-300 text-[11px]">
                {includeX2
                  ? `Price_hat = ${mlrFit.b0.toFixed(2)} + ${mlrFit.b1.toFixed(4)}·Area + ${mlrFit.b2.toFixed(2)}·BHK`
                  : `Price_hat = ${slrFit.b0.toFixed(2)} + ${slrFit.b1.toFixed(4)}·Area`}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="text-slate-300 font-semibold">Predicted Price:</span>
                <span className="text-lg font-extrabold text-emerald-300 font-mono">₹{displayPred.toFixed(2)} Lakhs</span>
              </div>
              <div className="text-[11px] text-slate-400">
                R² = {includeX2 ? mlrFit.r2.toFixed(4) : slrFit.r2.toFixed(4)} | RMSE = ₹
                {(includeX2 ? mlrFit.rmse : slrFit.rmse).toFixed(2)}L
                {(!inHullX1 || !inHullX2) && (
                  <span className="ml-2 text-rose-400 font-semibold">• Joint Extrapolation Warning</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2) Ceteris Paribus Partial Slope Explorer
  if (mode === "ceteris_paribus") {
    const baseSlicePrice = mlrFit.b0 + mlrFit.b1 * 1200 + mlrFit.b2 * sliceRoom;
    const plusRoomPrice = mlrFit.b0 + mlrFit.b1 * 1200 + mlrFit.b2 * (sliceRoom + 1);
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Ceteris Paribus ("Holding Area Fixed") Control
            </div>
            <div className="text-xs text-slate-300">
              Compare how bedroom coefficient <code className="text-purple-300">b₂ = ₹{mlrFit.b2.toFixed(2)}L/bedroom</code> acts
              ONLY after holding Carpet Area constant at 1,200 sq ft vs SLR marginal comparison!
            </div>
            <div className="flex gap-2">
              {[2, 3, 4].map((r) => (
                <button
                  key={r}
                  onClick={() => setSliceRoom(r)}
                  className={clsx(
                    "px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border",
                    sliceRoom === r
                      ? "bg-purple-600 text-white border-purple-400"
                      : "bg-slate-900 text-slate-300 border-slate-700"
                  )}
                >
                  Hold at {r} BHK
                </button>
              ))}
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs font-mono">
              <div>At Area = 1,200 sq ft, {sliceRoom} BHK: <span className="text-cyan-300">₹{baseSlicePrice.toFixed(2)}L</span></div>
              <div>At Area = 1,200 sq ft, {sliceRoom + 1} BHK: <span className="text-emerald-300">₹{plusRoomPrice.toFixed(2)}L</span></div>
              <div className="pt-1 text-amber-300">
                Pure Partial Step Δŷ = ₹{(plusRoomPrice - baseSlicePrice).toFixed(2)}L (exact b₂!)
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="font-bold text-indigo-300 uppercase tracking-wider">Simple vs Partial Coefficient Shift</div>
            <div className="space-y-1.5 text-slate-300">
              <div>
                • <strong>Omitted-Bedroom Simple Slope (Y ~ Area):</strong>{" "}
                <span className="font-mono text-amber-300">₹{(slrFit.b1 * 100000).toFixed(0)} / sq ft</span>
              </div>
              <div>
                • <strong>Controlled Multiple Slope (Y ~ Area + BHK):</strong>{" "}
                <span className="font-mono text-emerald-300">₹{(mlrFit.b1 * 100000).toFixed(0)} / sq ft</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed pt-2 border-t border-slate-800">
              Notice how the naive Simple slope on Area looked larger because bigger apartments also tended to include extra bedrooms! Adding Bedrooms strips out the shared room premium from Area's partial slope b₁.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 3) Multicollinearity & VIF Instability Studio
  if (mode === "multicollinearity_vif") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-950 p-5 rounded-2xl border border-slate-800">
          <div className="md:col-span-6 space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-semibold">Correlation ρ(X₁, X₂) between Predictors</span>
              <span className="font-mono text-cyan-300 font-bold">{rho12.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="0.98"
              step="0.02"
              value={rho12}
              onChange={(e) => setRho12(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400 text-[11px]">VIF = 1/(1 - R₁₂²)</div>
                <div className="text-base font-bold text-amber-300">{vifStats.vif.toFixed(2)}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400 text-[11px]">SE Multiplier √VIF</div>
                <div className="text-base font-bold text-rose-300">{vifStats.seInflation.toFixed(2)}×</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Variance Inflation Risk Meter</span>
              <span
                className={clsx(
                  "px-2 py-0.5 rounded font-bold text-[11px]",
                  vifStats.risk === "SEVERE"
                    ? "bg-rose-500/20 text-rose-300"
                    : vifStats.risk === "MODERATE"
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-emerald-500/20 text-emerald-300"
                )}
              >
                {vifStats.risk} (Cond ≈ {vifStats.condNum.toFixed(1)})
              </span>
            </div>
            <div className="h-4 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
              <div
                className={clsx(
                  "h-full transition-all duration-200",
                  vifStats.risk === "SEVERE" ? "bg-rose-500" : vifStats.risk === "MODERATE" ? "bg-amber-500" : "bg-emerald-500"
                )}
                style={{ width: `${Math.min(100, (vifStats.vif / 20) * 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              When ρ₁₂ pushes past 0.90, VIF crosses 5–10: coefficient standard errors blow up and individual signs can flip erratically even while overall R² stays high!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 4) Feature Selection R^2 vs Adjusted R^2 Studio
  if (mode === "feature_selection_adjr2") {
    const items = [
      { key: "f1", label: "Signal X₁ (True Driver)", desc: "Explains ~64% variance" },
      { key: "f2", label: "Signal X₂ (True Driver)", desc: "Adds +24% variance" },
      { key: "noise3", label: "Useless Random Col X₃", desc: "Tiny lucky fit (+0.6%)" },
      { key: "noise4", label: "Useless Random Col X₄", desc: "Tiny lucky fit (+0.4%)" }
    ];
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-950 p-5 rounded-2xl border border-slate-800">
        <div className="md:col-span-6 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
            Toggle Candidate Features (n = 20 sample)
          </div>
          {items.map((it) => (
            <label
              key={it.key}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer text-xs"
            >
              <div>
                <div className="font-semibold text-slate-200">{it.label}</div>
                <div className="text-[11px] text-slate-400">{it.desc}</div>
              </div>
              <input
                type="checkbox"
                checked={featureFlags[it.key]}
                onChange={(e) => setFeatureFlags((prev) => ({ ...prev, [it.key]: e.target.checked }))}
                className="accent-indigo-500 h-4 w-4"
              />
            </label>
          ))}
        </div>

        <div className="md:col-span-6 flex flex-col justify-between p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-xs font-mono">
          <div className="text-slate-400">Active Predictors p = {fsStats.p} / 4</div>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-amber-300">Raw R² (always rises):</span>
              <span className="font-bold">{fsStats.r2.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-300">Adjusted R² (penalizes fluff):</span>
              <span className="font-bold">{fsStats.adjR2.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-300">AIC (lower = better):</span>
              <span className="font-bold">{fsStats.aicApprox.toFixed(2)}</span>
            </div>
          </div>
          <p className="font-sans text-[11px] text-slate-400 leading-relaxed pt-2 border-t border-slate-800">
            Check the two true drivers first, then tick a random noise column: raw R² creeps upward falsely, while Adjusted R² drops and AIC rises — catching the bloat immediately!
          </p>
        </div>
      </div>
    );
  }

  // 5) Worked Cases Explorer (Topics 9-12)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "house", label: "Case 1: House Price (Area + BHK)" },
          { id: "ads", label: "Case 2: Sales (YouTube + Insta)" },
          { id: "marks", label: "Case 3: Marks (Hours + Attend %)" }
        ].map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCase(c.id)}
            className={clsx(
              "px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer border transition-colors",
              selectedCase === c.id
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-bold text-cyan-300">{caseCfg.title}</div>
          <div className="text-xs font-mono text-emerald-300">
            Multiple R² = {activeCaseFit.r2.toFixed(4)} (Adj R² = {activeCaseFit.adjR2.toFixed(4)}) vs SLR R² = {activeCaseSlr.r2.toFixed(4)}
          </div>
        </div>
        <div className="text-xs font-mono p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-indigo-300">
          ŷ = {activeCaseFit.b0.toFixed(3)} + ({activeCaseFit.b1.toFixed(4)})·{caseCfg.x1Name} + ({activeCaseFit.b2.toFixed(4)})·{caseCfg.x2Name}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono text-slate-300">
            <thead className="text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-2">Row</th>
                <th className="p-2">{caseCfg.x1Name}</th>
                <th className="p-2">{caseCfg.x2Name}</th>
                <th className="p-2">Actual ({caseCfg.yUnit})</th>
                <th className="p-2">Pred ŷ</th>
                <th className="p-2">Residual e</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {activeCaseFit.evaluated.map((r) => (
                <tr key={r.label}>
                  <td className="p-2 font-sans text-slate-200">{r.label}</td>
                  <td className="p-2">{r.x1}</td>
                  <td className="p-2">{r.x2}</td>
                  <td className="p-2">{r.y.toFixed(1)}</td>
                  <td className="p-2 text-cyan-300">{r.yh.toFixed(2)}</td>
                  <td className={clsx("p-2", r.e >= 0 ? "text-emerald-400" : "text-amber-300")}>
                    {r.e >= 0 ? `+${r.e.toFixed(2)}` : r.e.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
