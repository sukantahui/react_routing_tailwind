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
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/70 text-cyan-300 font-mono text-[0.88em]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

// 1. Margin & Support Vector Explorer (Linearly Separable Street Geometry)
const MARGIN_PRESETS = [
  {
    id: "narrow",
    label: "Arbitrary Separator (Thin Street)",
    w: [-0.9, -0.3],
    b: 2.35,
    normW: 0.949,
    marginWidth: 0.42,
    svCount: 1,
    diagnosis:
      "Separates training dots, yet passes dangerously close to positive point (1.5, 2.0) — high test sensitivity to small measurement jitter!"
  },
  {
    id: "near",
    label: "Steep Diagonal Line (Suboptimal)",
    w: [-0.35, -0.95],
    b: 2.85,
    normW: 1.012,
    marginWidth: 0.78,
    svCount: 2,
    diagnosis:
      "Better separation than the flat slanted line, yet the lower margin gutter leaves empty room above (-1) class — objective ||w|| can still be lowered!"
  },
  {
    id: "optimal",
    label: "Optimal Maximum-Margin SVM",
    w: [-0.5, -0.5],
    b: 2.0,
    normW: 0.707,
    marginWidth: 2.828,
    svCount: 3,
    diagnosis:
      "Optimal street maximizes 2 / ||w|| = 2.828! Anchored strictly on 3 Support Vectors at w^T x + b = ±1; all interior points remain irrelevant (alpha_i = 0)."
  },
  {
    id: "invariant",
    label: "Drop Non-SV Interior Points",
    w: [-0.5, -0.5],
    b: 2.0,
    normW: 0.707,
    marginWidth: 2.828,
    svCount: 3,
    hideNonSV: true,
    diagnosis:
      "Notice! Moving or removing non-support interior points (0.4, 0.5) and (3.6, 3.5) produces the IDENTICAL hyperplane w = (-0.5, -0.5), b = 2.0."
  }
];

const MARGIN_POINTS = [
  { id: "p1", x: 1.0, y: 1.0, cls: 1, sv: true },
  { id: "p2", x: 0.5, y: 1.5, cls: 1, sv: true },
  { id: "p3", x: 0.35, y: 0.5, cls: 1, sv: false },
  { id: "p4", x: 0.8, y: 0.4, cls: 1, sv: false },
  { id: "n1", x: 3.0, y: 3.0, cls: -1, sv: true },
  { id: "n2", x: 3.5, y: 2.5, cls: -1, sv: false },
  { id: "n3", x: 3.7, y: 3.5, cls: -1, sv: false },
  { id: "n4", x: 2.9, y: 3.8, cls: -1, sv: false }
];

// 2. Soft-Margin & C Parameter Trade-off Explorer
const SOFT_PRESETS = [
  {
    id: "hard",
    label: "Hard Margin (C -> infinity)",
    wNorm: "2.45",
    width: "0.82",
    svs: "4",
    slackSum: "0.00 (Contorted!)",
    regime: "High Variance / Outlier Dominated",
    linePts: [
      [40, 178],
      [270, 52]
    ],
    gutterOffset: 14,
    showViolators: false,
    note:
      "Forcing zero margin violations drags the entire boundary crooked just to rescue one mislabeled noisy dot `(1.9, 1.3)`!"
  },
  {
    id: "high",
    label: "Strict C = 100.0",
    wNorm: "1.42",
    width: "1.41",
    svs: "5",
    slackSum: "0.62",
    regime: "Low Bias · Tight Street",
    linePts: [
      [35, 198],
      [265, 32]
    ],
    gutterOffset: 24,
    showViolators: true,
    note:
      "Penalizes every unit of slack `xi_i` heavily (`100 * xi_i`). Narrower street keeps most borderline points strictly outside."
  },
  {
    id: "balanced",
    label: "Balanced C = 1.0 (CV Pick)",
    wNorm: "0.78",
    width: "2.56",
    svs: "7",
    slackSum: "2.15",
    regime: "Optimal Generalization Sweet Spot",
    linePts: [
      [25, 206],
      [255, 22]
    ],
    gutterOffset: 42,
    showViolators: true,
    note:
      "Sacrifices 1–2 noisy overlap dots (`xi_i > 1`) via hinge slack to double street width `2 / ||w||` across healthy test clusters!"
  },
  {
    id: "wide",
    label: "Soft C = 0.05",
    wNorm: "0.34",
    width: "5.88",
    svs: "11",
    slackSum: "6.40",
    regime: "High Bias / Wide Regularized Street",
    linePts: [
      [20, 185],
      [260, 48]
    ],
    gutterOffset: 64,
    showViolators: true,
    note:
      "Tiny `C` allows sweeping margin overlaps cleanly — smooth heavily regularized boundary, risking underfitting true bends if too extreme."
  }
];

// 3. Kernel Decision Boundary Explorer
const KERNEL_PRESETS = [
  {
    id: "linear",
    label: "Linear Kernel K(x,z) = x.z",
    formula: "K(x, z) = x^T z",
    dim: "Same 2D Input Space (R^2)",
    accuracy: "52% (Linear Underfit)",
    caption:
      "No straight hyperplane in raw 2D coordinates `(x_1, x_2)` can surround an inner `+1` bullseye encircled completely by `-1` outer samples!"
  },
  {
    id: "poly",
    label: "Poly Kernel (d=2, gamma=1, r=1)",
    formula: "K(x, z) = (gamma x^T z + r)^2",
    dim: "6D Implicit Quadratic Space (1, sqrt(2)x1, sqrt(2)x2, x1^2, sqrt(2)x1x2, x2^2)",
    accuracy: "100% (Elliptic Ring Boundary)",
    caption:
      "In lifted feature `(x_1^2, x_2^2)`, radius `r^2 = x_1^2 + x_2^2` becomes linearly separable cleanly by a flat slicing plane `w_1 z_1 + w_2 z_2 + b = 0`!"
  },
  {
    id: "rbf_smooth",
    label: "RBF / Gaussian (gamma = 0.35)",
    formula: "K(x, z) = exp(-0.35 ||x - z||^2)",
    dim: "Infinite-Dimensional RKHS via Taylor Expansion",
    accuracy: "98% Smooth Circular Boundary",
    caption:
      "Moderate `gamma` lets nearby support vectors radiate smooth overlapping Gaussian bumps that wrap non-convex clusters effortlessly!"
  },
  {
    id: "rbf_overfit",
    label: "RBF Extreme (gamma = 18.0 Overfit)",
    formula: "K(x, z) = exp(-18.0 ||x - z||^2)",
    dim: "Infinite-Dim Narrow Localized Delta Spikes",
    accuracy: "100% Train / 68% Test (Tiny Islands!)",
    caption:
      "Huge `gamma` shrinks Gaussian bell influence radius `~ 1/sqrt(gamma)` so tightly that SVM memorizes individual support dots as brittle micro-islands!"
  }
];

// 4. Worked Numerical Walkthrough Explorer
const WORKED_PRESETS = [
  {
    id: "w1",
    label: "Worked Ex 1: Identify Support Vectors",
    heading: "Worked Ex 1: Exact Support Vectors on 2D Toy Set",
    steps: [
      "Given Positive points `x_1 = (1, 1)`, `x_2 = (0.5, 1.5)` (`y = +1`) and Negative points `x_3 = (3, 3)`, `x_4 = (4, 4)` (`y = -1`).",
      "Test candidate weight vector `w = (-0.5, -0.5)` and bias `b = +2.0` (`||w|| = sqrt(0.5) = 0.7071`).",
      "Evaluate functional margin `y_i (w^T x_i + b)`: for `x_1`: `+1 * (-0.5 - 0.5 + 2) = +1.0` -> **SUPPORT VECTOR!** For `x_2`: `+1 * (-0.25 - 0.75 + 2) = +1.0` -> **SUPPORT VECTOR!**",
      "For `x_3`: `-1 * (-1.5 - 1.5 + 2) = -1 * (-1) = +1.0` -> **SUPPORT VECTOR!** For `x_4`: `-1 * (-2 - 2 + 2) = +2.0 > 1` -> **Interior (`alpha_4 = 0`, NOT a Support Vector!).**"
    ],
    takeaway:
      "Margin street width is `M = 2 / ||w|| = 2 / 0.7071 = 2.828` units; deleting `x_4 = (4, 4)` changes ZERO learned weights!"
  },
  {
    id: "w2",
    label: "Worked Ex 2: Dual alphas -> Weight & Bias",
    heading: "Worked Ex 2: Reconstructing `w`, `b`, and Classifying `x_new`",
    steps: [
      "Suppose dual solver outputs `alpha_1 = 0.25` for `x_1 = (1, 1), y_1 = +1` and `alpha_3 = 0.25` for `x_3 = (3, 3), y_3 = -1` (all other `alpha_j = 0`). Check dual balance: `alpha_1 y_1 + alpha_3 y_3 = 0.25 - 0.25 = 0` exact!",
      "Recover primal vector: `w = alpha_1 y_1 x_1 + alpha_3 y_3 x_3 = 0.25(1, 1) - 0.25(3, 3) = (-0.5, -0.5)`!",
      "Recover bias from KKT active condition on `x_1`: `y_1(w^T x_1 + b) = 1 => -1.0 + b = +1.0 => b = +2.0`.",
      "Classify unseen query `x_new = (1.5, 1.8)`: `score = -0.5(1.5) - 0.5(1.8) + 2.0 = -1.65 + 2.0 = +0.35 > 0 => Predict y_hat = +1` (inside positive gutter zone since `0 < 0.35 < 1`)."
    ],
    takeaway:
      "At test time, SVM only dots `x_new` against active Support Vectors (`SVs`) — never touching non-SV training rows!"
  },
  {
    id: "w3",
    label: "Worked Ex 3: RBF Kernel & Hinge Slack",
    heading: "Worked Ex 3: Computing RBF Similarity & Hinge Loss `xi_i`",
    steps: [
      "Compute RBF kernel `K(x, z) = exp(-gamma ||x - z||^2)` between support vector `x = (1, 2)` and query `z = (2, 1)` with `gamma = 0.5`: `||x - z||^2 = (1 - 2)^2 + (2 - 1)^2 = 1 + 1 = 2`.",
      "Substitute cleanly: `K(x, z) = exp(-0.5 * 2) = exp(-1) = 0.3679` (moderate similarity -> decays toward `0` as distance grows).",
      "Compute Hinge slack `xi_i = max(0, 1 - y_i (w^T x_i + b))` when `y_i = +1` yet raw margin `w^T x_i + b = -0.4`: `xi_i = max(0, 1 - 1*(-0.4)) = 1.4 > 1` (misclassified side violation).",
      "Total Soft-Margin objective contribution for this point with `C = 10`: `10 * 1.4 = 14.0` added penalty to `0.5 ||w||^2`."
    ],
    takeaway:
      "Zero hinge penalty iff `y_i(w^T x_i + b) >= 1`; points inside street incur `0 < xi_i < 1`, misclassified points incur `xi_i > 1`."
  }
];

export default function SvmInteractiveStudio({ mode = "margin" }) {
  const [marginId, setMarginId] = useState("optimal");
  const [softId, setSoftId] = useState("balanced");
  const [kernelId, setKernelId] = useState("poly");
  const [workedId, setWorkedId] = useState("w1");

  const activeMargin = MARGIN_PRESETS.find((p) => p.id === marginId) || MARGIN_PRESETS[2];
  const activeSoft = SOFT_PRESETS.find((p) => p.id === softId) || SOFT_PRESETS[2];
  const activeKernel = KERNEL_PRESETS.find((p) => p.id === kernelId) || KERNEL_PRESETS[1];
  const activeWorked = WORKED_PRESETS.find((p) => p.id === workedId) || WORKED_PRESETS[0];

  // SVG helper mapping math [0, 4.4] x [0, 4.4] -> [24, 276] x [216, 24]
  const toSvg = (x, y) => [24 + (x / 4.4) * 252, 216 - (y / 4.4) * 192];

  const computeLineSegment = (w, b, targetVal = 0) => {
    const pts = [];
    const [w1, w2] = w;
    // Intersections with bounding box [0, 4.4] x [0, 4.4]
    if (Math.abs(w2) > 1e-6) {
      for (const x of [0, 4.4]) {
        const y = (targetVal - b - w1 * x) / w2;
        if (y >= -0.05 && y <= 4.45) pts.push([x, y]);
      }
    }
    if (Math.abs(w1) > 1e-6) {
      for (const y of [0, 4.4]) {
        const x = (targetVal - b - w2 * y) / w1;
        if (x > 0 && x < 4.4) pts.push([x, y]);
      }
    }
    if (pts.length < 2) return null;
    const pA = toSvg(pts[0][0], pts[0][1]);
    const pB = toSvg(pts[1][0], pts[1][1]);
    return { x1: pA[0], y1: pA[1], x2: pB[0], y2: pB[1] };
  };

  return (
    <div className="space-y-5">
      {mode === "margin" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {MARGIN_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setMarginId(p.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  marginId === p.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-center">
              <svg viewBox="0 0 300 240" className="w-full max-w-[300px] h-auto">
                <rect x="20" y="20" width="260" height="200" rx="10" fill="#0f172a" stroke="#1e293b" />
                {(() => {
                  const main = computeLineSegment(activeMargin.w, activeMargin.b, 0);
                  const plus = computeLineSegment(activeMargin.w, activeMargin.b, 1);
                  const minus = computeLineSegment(activeMargin.w, activeMargin.b, -1);
                  return (
                    <>
                      {plus && (
                        <line
                          {...plus}
                          stroke="#22d3ee"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          opacity="0.7"
                        />
                      )}
                      {minus && (
                        <line
                          {...minus}
                          stroke="#fbbf24"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          opacity="0.7"
                        />
                      )}
                      {main && (
                        <line
                          {...main}
                          stroke={activeMargin.id === "optimal" || activeMargin.id === "invariant" ? "#34d399" : "#f43f5e"}
                          strokeWidth="2.8"
                        />
                      )}
                    </>
                  );
                })()}
                {MARGIN_POINTS.filter((pt) => !(activeMargin.hideNonSV && !pt.sv)).map((pt) => {
                  const [cx, cy] = toSvg(pt.x, pt.y);
                  return (
                    <g key={pt.id}>
                      {pt.sv && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r="9.5"
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="2"
                          strokeDasharray="2 2"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r="5"
                        fill={pt.cls === 1 ? "#22d3ee" : "#fbbf24"}
                        stroke="#020617"
                        strokeWidth="1.5"
                      />
                    </g>
                  );
                })}
                <text x="30" y="38" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                  Cyan=+1 | Amber=-1 | Green Ring=SV
                </text>
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Margin Width (2/||w||)</div>
                  <div className="text-lg font-extrabold text-emerald-400 mt-0.5">{activeMargin.marginWidth.toFixed(3)}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Weight Norm ||w||</div>
                  <div className="text-lg font-extrabold text-cyan-300 mt-0.5">{activeMargin.normW.toFixed(3)}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Active Support Vectors</div>
                  <div className="text-lg font-extrabold text-amber-300 mt-0.5">{activeMargin.svCount}</div>
                </div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeMargin.diagnosis} />
              </div>
              <div className="text-[11px] text-slate-400">
                <StudioRichText text="Objective `min (1/2) ||w||^2` forces the separating hyperplane symmetrically between the nearest opposite-class boundary points." />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "soft" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {SOFT_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSoftId(p.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  softId === p.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-center">
              <svg viewBox="0 0 300 240" className="w-full max-w-[300px] h-auto">
                <rect x="20" y="20" width="260" height="200" rx="10" fill="#0f172a" stroke="#1e293b" />
                <line
                  x1={activeSoft.linePts[0][0]}
                  y1={activeSoft.linePts[0][1] - activeSoft.gutterOffset}
                  x2={activeSoft.linePts[1][0]}
                  y2={activeSoft.linePts[1][1] - activeSoft.gutterOffset}
                  stroke="#22d3ee"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                />
                <line
                  x1={activeSoft.linePts[0][0]}
                  y1={activeSoft.linePts[0][1] + activeSoft.gutterOffset}
                  x2={activeSoft.linePts[1][0]}
                  y2={activeSoft.linePts[1][1] + activeSoft.gutterOffset}
                  stroke="#fbbf24"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                />
                <line
                  x1={activeSoft.linePts[0][0]}
                  y1={activeSoft.linePts[0][1]}
                  x2={activeSoft.linePts[1][0]}
                  y2={activeSoft.linePts[1][1]}
                  stroke="#34d399"
                  strokeWidth="2.8"
                />
                {/* +1 cluster */}
                {[
                  [65, 78],
                  [88, 62],
                  [112, 92],
                  [72, 118],
                  [145, 74]
                ].map(([cx, cy], idx) => (
                  <circle key={`sp-${idx}`} cx={cx} cy={cy} r="5" fill="#22d3ee" stroke="#020617" strokeWidth="1.5" />
                ))}
                {/* -1 cluster */}
                {[
                  [188, 152],
                  [218, 134],
                  [235, 168],
                  [198, 184],
                  [228, 108]
                ].map(([cx, cy], idx) => (
                  <circle key={`sn-${idx}`} cx={cx} cy={cy} r="5" fill="#fbbf24" stroke="#020617" strokeWidth="1.5" />
                ))}
                {/* Noisy outlier inside opposite region */}
                <circle
                  cx={145}
                  cy={138}
                  r="9"
                  fill="none"
                  stroke={activeSoft.showViolators ? "#f43f5e" : "#34d399"}
                  strokeWidth="2"
                  strokeDasharray="2 2"
                />
                <circle cx={145} cy={138} r="5" fill="#22d3ee" stroke="#020617" strokeWidth="1.5" />
                <text x="28" y="38" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                  Street Width = {activeSoft.width} | Slack Sum = {activeSoft.slackSum}
                </text>
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Street Width</div>
                  <div className="text-base font-extrabold text-emerald-400 mt-0.5">{activeSoft.width}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Norm ||w||</div>
                  <div className="text-base font-extrabold text-cyan-300 mt-0.5">{activeSoft.wNorm}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">SV Count</div>
                  <div className="text-base font-extrabold text-amber-300 mt-0.5">{activeSoft.svs}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Slack</div>
                  <div className="text-base font-extrabold text-rose-300 mt-0.5">{activeSoft.slackSum}</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-indigo-500/30 text-xs font-bold text-indigo-300">
                Regime: {activeSoft.regime}
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeSoft.note} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "kernel" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {KERNEL_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setKernelId(p.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  kernelId === p.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-4 flex justify-center">
              <svg viewBox="0 0 300 240" className="w-full max-w-[300px] h-auto">
                <rect x="20" y="20" width="260" height="200" rx="10" fill="#0f172a" stroke="#1e293b" />
                {/* Concentric ring decision regions */}
                {activeKernel.id === "linear" && (
                  <line x1="55" y1="210" x2="245" y2="30" stroke="#f43f5e" strokeWidth="3" />
                )}
                {activeKernel.id === "poly" && (
                  <ellipse cx="150" cy="120" rx="58" ry="48" fill="rgba(34,211,238,0.1)" stroke="#34d399" strokeWidth="2.8" />
                )}
                {activeKernel.id === "rbf_smooth" && (
                  <circle cx="150" cy="120" r="52" fill="rgba(34,211,238,0.12)" stroke="#34d399" strokeWidth="2.8" />
                )}
                {activeKernel.id === "rbf_overfit" && (
                  <>
                    {[
                      [150, 120],
                      [128, 108],
                      [172, 112],
                      [142, 142],
                      [165, 138]
                    ].map(([cx, cy], idx) => (
                      <circle
                        key={`isl-${idx}`}
                        cx={cx}
                        cy={cy}
                        r="13"
                        fill="rgba(244,63,94,0.18)"
                        stroke="#f43f5e"
                        strokeWidth="1.8"
                      />
                    ))}
                  </>
                )}
                {/* Inner +1 dots */}
                {[
                  [150, 120],
                  [128, 108],
                  [172, 112],
                  [142, 142],
                  [165, 138],
                  [136, 125]
                ].map(([cx, cy], idx) => (
                  <circle key={`in-${idx}`} cx={cx} cy={cy} r="5" fill="#22d3ee" stroke="#020617" strokeWidth="1.5" />
                ))}
                {/* Outer -1 ring dots */}
                {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, idx) => {
                  const rad = (deg * Math.PI) / 180;
                  const cx = 150 + 82 * Math.cos(rad);
                  const cy = 120 + 68 * Math.sin(rad);
                  return <circle key={`out-${idx}`} cx={cx} cy={cy} r="5" fill="#fbbf24" stroke="#020617" strokeWidth="1.5" />;
                })}
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Kernel Evaluation Formula</div>
                <div className="font-mono text-sm font-bold text-cyan-300">{activeKernel.formula}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Implicit Lifted Space</div>
                  <div className="text-xs font-bold text-white mt-1">{activeKernel.dim}</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Validation Behavior</div>
                  <div className="text-xs font-bold text-emerald-400 mt-1">{activeKernel.accuracy}</div>
                </div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeKernel.caption} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "worked" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {WORKED_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setWorkedId(p.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  workedId === p.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-cyan-300">
              <StudioRichText text={activeWorked.heading} />
            </h3>
            <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside">
              {activeWorked.steps.map((s, idx) => (
                <li key={idx} className="leading-relaxed bg-slate-900/70 p-2.5 rounded-lg border border-slate-800/80">
                  <StudioRichText text={s} />
                </li>
              ))}
            </ol>
            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300">
              Key Takeaway: <StudioRichText text={activeWorked.takeaway} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
