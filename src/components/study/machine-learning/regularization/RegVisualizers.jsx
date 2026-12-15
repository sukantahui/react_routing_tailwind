import React, { useState } from "react";
import clsx from "clsx";

function StudioRichText({ text }) {
  if (typeof text !== "string" || (!text.includes("**") && !text.includes("`"))) {
    return text;
  }
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/70 text-cyan-300 font-mono text-[0.9em]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

// ---------- Mode 1: Interactive Polynomial Degree & Bias-Variance Studio ----------
const POLY_PRESETS = [
  {
    deg: 1,
    label: "Degree 1 (Linear Underfit)",
    trainMse: "0.214",
    testMse: "0.238",
    normW: "1.42",
    diagnosis: "High Bias / Underfitting — straight line cannot follow U/wave curvature.",
    path: "M 20 140 L 230 62",
    color: "#f59e0b"
  },
  {
    deg: 2,
    label: "Degree 2 (Quadratic Match)",
    trainMse: "0.028",
    testMse: "0.034",
    normW: "3.15",
    diagnosis: "Clean Sweet Spot on parabolic curve (`Low Bias + Low Variance`).",
    path: "M 20 156 Q 125 22 230 156",
    color: "#10b981"
  },
  {
    deg: 3,
    label: "Degree 3 (Smooth Cubic)",
    trainMse: "0.019",
    testMse: "0.039",
    normW: "6.40",
    diagnosis: "Tracks subtle asymmetry gracefully with manageable coefficient norm.",
    path: "M 20 158 C 85 38, 165 32, 230 150",
    color: "#38bdf8"
  },
  {
    deg: 9,
    label: "Degree 9 (Overfit Oscillation)",
    trainMse: "0.000",
    testMse: "1.842",
    normW: "4,920.5",
    diagnosis: "Extreme Variance / Runge Overfit — memorizes training jitter and spikes wildly between points!",
    path: "M 20 155 C 45 25, 65 182, 90 52 C 115 168, 138 18, 162 155 C 185 28, 208 175, 230 150",
    color: "#f43f5e"
  }
];

const POLY_PTS = [
  { x: 25, y: 150 },
  { x: 60, y: 98 },
  { x: 95, y: 74 },
  { x: 125, y: 66 },
  { x: 155, y: 76 },
  { x: 192, y: 108 },
  { x: 225, y: 150 }
];

function PolyDegreeStudio() {
  const [idx, setIdx] = useState(1);
  const cur = POLY_PRESETS[idx];
  const [nFeat, setNFeat] = useState(3);
  const [featDeg, setFeatDeg] = useState(2);

  // Combinatorial count (including bias? nCk(n + d, d) - 1 excluding constant 1)
  function comb(n, k) {
    let res = 1;
    for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i;
    return Math.round(res);
  }
  const polyDimNoBias = comb(nFeat + featDeg, featDeg) - 1;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {POLY_PRESETS.map((p, i) => (
          <button
            key={p.deg}
            onClick={() => setIdx(i)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              idx === i
                ? "bg-indigo-600 border-indigo-400 text-white"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <svg viewBox="0 0 250 195" className="w-full h-48">
            <rect x="4" y="4" width="242" height="187" rx="10" fill="#0f172a" stroke="#1e293b" />
            <path d={cur.path} fill="none" stroke={cur.color} strokeWidth="2.5" />
            {POLY_PTS.map((pt, pIdx) => (
              <circle key={pIdx} cx={pt.x} cy={pt.y} r="4.5" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.5" />
            ))}
          </svg>
        </div>

        <div className="md:col-span-6 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 font-bold uppercase">Train MSE</div>
              <div className="text-base font-extrabold text-white mt-0.5">{cur.trainMse}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 font-bold uppercase">Test MSE</div>
              <div
                className={clsx(
                  "text-base font-extrabold mt-0.5",
                  cur.deg === 9 ? "text-rose-400" : cur.deg === 1 ? "text-amber-300" : "text-emerald-400"
                )}
              >
                {cur.testMse}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] text-slate-400 font-bold uppercase">Norm ||w||₂</div>
              <div className="text-base font-extrabold text-cyan-300 mt-0.5">{cur.normW}</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 leading-relaxed">
            <StudioRichText text={cur.diagnosis} />
          </div>

          <div className="p-3 rounded-xl bg-slate-950/90 border border-indigo-500/30 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-bold text-indigo-300">Feature Explosion Counter C(n+d, d) − 1:</span>
              <span className="font-mono text-emerald-300 font-bold">{polyDimNoBias} features</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px]">
              <label className="flex items-center gap-1.5">
                <span className="text-slate-400">Raw Inputs n={nFeat}</span>
                <input
                  type="range"
                  min="1"
                  max="8"
                  value={nFeat}
                  onChange={(e) => setNFeat(Number(e.target.value))}
                  className="w-20 accent-indigo-500 cursor-pointer"
                />
              </label>
              <label className="flex items-center gap-1.5">
                <span className="text-slate-400">Degree d={featDeg}</span>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={featDeg}
                  onChange={(e) => setFeatDeg(Number(e.target.value))}
                  className="w-20 accent-cyan-500 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Interactive Lambda (λ) Ridge L2 vs Lasso L1 Shrinkage Studio ----------
const LAMBDA_GRID = [0.0, 0.5, 1.5, 4.0, 10.0];
const BASE_OLS = [
  { name: "w1 (True Signal)", ols: 4.5 },
  { name: "w2 (Medium)", ols: 2.2 },
  { name: "w3 (Weak)", ols: 0.9 },
  { name: "w4 (Pure Noise)", ols: 0.35 }
];

function ShrinkageLambdaStudio() {
  const [lamIdx, setLamIdx] = useState(2);
  const lam = LAMBDA_GRID[lamIdx];

  // Orthogonal normal-feature closed forms (X^T X = I): Ridge = ols / (1 + lam), Lasso = soft_thresh(ols, lam / 2)
  const rows = BASE_OLS.map((f) => {
    const wRidge = f.ols / (1.0 + lam);
    const thresh = lam * 0.32;
    const wLasso = f.ols > thresh ? f.ols - thresh : 0.0;
    return { ...f, wRidge, wLasso };
  });

  const zeroCount = rows.filter((r) => r.wLasso === 0.0).length;

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-bold text-slate-300 mr-1">Regularization λ:</span>
          {LAMBDA_GRID.map((val, i) => (
            <button
              key={val}
              onClick={() => setLamIdx(i)}
              className={clsx(
                "px-3 py-1.5 rounded-lg border font-bold font-mono cursor-pointer transition",
                lamIdx === i
                  ? "bg-indigo-600 text-white border-indigo-400"
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
              )}
            >
              λ = {val.toFixed(1)}
            </button>
          ))}
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-bold">
          Lasso Exact Zeros: {zeroCount}/4
        </span>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
        {rows.map((r) => (
          <div key={r.name} className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span className="font-bold text-white">{r.name} (OLS={r.ols.toFixed(2)})</span>
              <span className="font-mono text-slate-300">
                Ridge={r.wRidge.toFixed(2)} &nbsp;|&nbsp; Lasso=
                <span className={r.wLasso === 0 ? "text-rose-400 font-bold" : "text-emerald-300 font-bold"}>
                  {r.wLasso.toFixed(2)} {r.wLasso === 0 ? "(ZEROED!)" : ""}
                </span>
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-2.5 rounded-full bg-slate-900 overflow-hidden">
                <div
                  className="h-full bg-sky-400 rounded-full transition-all"
                  style={{ width: `${Math.min(100, (r.wRidge / 4.5) * 100)}%` }}
                />
              </div>
              <div className="h-2.5 rounded-full bg-slate-900 overflow-hidden">
                <div
                  className="h-full bg-emerald-400 rounded-full transition-all"
                  style={{ width: `${Math.min(100, (r.wLasso / 4.5) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        ))}
        <div className="text-[11px] text-slate-400 pt-1">
          Sky bars = **Ridge L2** (shrinks smoothly, NEVER reaches exact 0 for finite λ) &nbsp;·&nbsp; Emerald bars = **Lasso L1** (snaps weak coefficients cleanly to 0.00!).
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Ridge vs Lasso vs ElasticNet Geometry Comparison ----------
const REG_CASES = {
  sparse: {
    label: "1. 500 Features with Only 8 Relevant Signals (Sparse Truth)",
    ridge: "Keeps all 500 weights weakly non-zero (`w_j ~= 0.01`), diluting interpretability and retaining background noise variance.",
    lasso: "WINS — L1 diamond corners snap ~492 irrelevant coefficients cleanly to exact `0.0`, performing automatic feature selection!",
    winner: "Lasso (L1)"
  },
  collinear: {
    label: "2. Tightly Correlated Predictors (x₁ ≈ x₂)",
    ridge: "WINS — L2 sphere groups correlated variables cleanly, assigning symmetric shared weights `w_1 ≈ w_2 ≈ half` with minimal variance!",
    lasso: "UNSTABLE — Arbitrarily picks x₁ and zeros x₂ (`or flips between samples`). Use **ElasticNet (`L1 + L2`)** to group while pruning!",
    winner: "Ridge (L2) / ElasticNet"
  },
  overfit_poly: {
    label: "3. Degree-12 Polynomial Fit (`||w|| = 10,000` Oscillations)",
    ridge: "WINS for smooth curves — Tames exploding alternating +/- polynomial weights uniformly (`Condition Number fix`), producing a calm curve cleanly!",
    lasso: "Drops some polynomial powers arbitrarily (`can leave abrupt piecewise-degree gaps if collinear monomials exist`).",
    winner: "Ridge (L2)"
  }
};

function RidgeVsLassoStudio() {
  const [rKey, setRKey] = useState("sparse");
  const cur = REG_CASES[rKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(REG_CASES).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setRKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              rKey === k
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
          <div className="text-[11px] uppercase font-bold text-sky-300">Ridge Regression (L2 Penalty)</div>
          <p className="text-slate-200 leading-relaxed">
            <StudioRichText text={cur.ridge} />
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
          <div className="text-[11px] uppercase font-bold text-emerald-300">Lasso Regression (L1 Penalty)</div>
          <p className="text-slate-200 leading-relaxed">
            <StudioRichText text={cur.lasso} />
          </p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-700/40 font-bold text-emerald-300">
        Best Penalty on This Structure: {cur.winner}
      </div>
    </div>
  );
}

// ---------- Mode 4: Worked Examples & Numerical Walkthroughs ----------
const WORKED_REG_DRILLS = {
  poly_ex: {
    label: "Worked Ex 1: Degree-2 Design Matrix Φ",
    setup: "x = [-2, 0, 2], y = [5, 1, 5]. Fit y = w_0 + w_1 x + w_2 x^2 (`true quadratic 1 + x^2`).",
    trace:
      "Construct `Φ = [[1, -2, 4], [1, 0, 0], [1, 2, 4]]`. Notice `(Φ^T Φ) = [[3, 0, 8], [0, 8, 0], [8, 0, 32]]` and `Φ^T y = [11, 0, 40]` -> Solving gives **`w_0 = 1.0, w_1 = 0.0, w_2 = 1.0`** (`0.000` MSE exact fit!).",
    takeaway: "Polynomial Regression stays **100% linear in parameters w**, even though the curve `1 + x²` bends parabolically in x!"
  },
  ridge_ex: {
    label: "Worked Ex 2: Closed-Form Ridge (XᵀX + λI)⁻¹ Xᵀy",
    setup: "Zero-mean centered 1D x = [-1, 1], y = [-2, 2] (`so X^T X = 2, X^T y = 4, w_OLS = 2.0`). Apply λ = 2.0.",
    trace:
      "Standard formula **`w_Ridge = (X^T X + λ I)^(-1) X^T y`** gives `(2 + 2)^(-1) * 4 = 4 / 4 = 1.0` (`shrunk strictly halfway from 2.0 down to 1.0!`). Never apply `λ` to unregularized intercept row `w_0`!",
    takeaway: "Adding `+λ` directly down the diagonal guarantees `(XᵀX + λI)` is ALWAYS strictly invertible even when columns tie (`multicollinear`)!"
  },
  lasso_ex: {
    label: "Worked Ex 3: Soft-Thresholding Lasso Cutoff",
    setup: "Orthogonal 1D feature (`sum x_i^2 = 1`), OLS correlation `rho = sum(x_i y_i) = 1.2`, penalty `min (1/2n)*SSE + alpha*|w|`.",
    trace:
      "Soft-threshold operator **`S(rho, lam) = sign(rho) * max(0, |rho| - lam)`**: if `lam = 0.5 -> w_Lasso = 1.2 - 0.5 = 0.70`; if **`lam >= 1.2` (`exceeds correlation magnitude!`) -> `w_Lasso = 0.000` EXACTLY!**",
    takeaway: "Whenever penalty `λ` exceeds absolute correlation `|Xᵀy|`, Lasso zeroes that weight identically—something Ridge NEVER does!"
  }
};

function WorkedRegStudio() {
  const [wKey, setWKey] = useState("poly_ex");
  const cur = WORKED_REG_DRILLS[wKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(WORKED_REG_DRILLS).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setWKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              wKey === k
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
            )}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
        <div className="font-mono text-cyan-300 font-semibold">
          <StudioRichText text={cur.setup} />
        </div>
        <p className="text-slate-200 leading-relaxed">
          <StudioRichText text={cur.trace} />
        </p>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300 font-semibold">
          Key Takeaway: <StudioRichText text={cur.takeaway} />
        </div>
      </div>
    </div>
  );
}

export default function RegInteractiveStudio({ mode = "poly" }) {
  if (mode === "shrinkage") return <ShrinkageLambdaStudio />;
  if (mode === "comparison") return <RidgeVsLassoStudio />;
  if (mode === "worked") return <WorkedRegStudio />;
  return <PolyDegreeStudio />;
}
