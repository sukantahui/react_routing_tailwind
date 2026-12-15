import React, { useState, useMemo } from "react";
import clsx from "clsx";

function StudioRichText({ text }) {
  if (typeof text !== "string" || (!text.includes("**") && !text.includes("`"))) {
    return text;
  }
  const renderCode = (str, keyPrefix) => {
    if (!str.includes("`")) return str;
    return str.split(/(`[^`]+`)/g).map((seg, j) =>
      seg.startsWith("`") && seg.endsWith("`") && seg.length > 2 ? (
        <code
          key={`${keyPrefix}-${j}`}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-800/90 border border-slate-700/70 text-cyan-300 font-mono text-[0.88em]"
        >
          {seg.slice(1, -1)}
        </code>
      ) : (
        seg
      )
    );
  };
  return text.split(/(\*\*.*?\*\*)/g).map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-white">
          {renderCode(tok.slice(2, -2), `b-${i}`)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{renderCode(tok, `t-${i}`)}</React.Fragment>;
  });
}

function LinearPlaneSvg({ variant }) {
  const W = 380;
  const H = 195;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="42" y1="168" x2="352" y2="168" stroke="#334155" strokeWidth="1.5" />
      <line x1="42" y1="22" x2="42" y2="168" stroke="#334155" strokeWidth="1.5" />
      {/* Negative samples (-1) amber circles */}
      {[[82, 130], [105, 112], [130, 145], [75, 95]].map(([x, y], i) => (
        <circle key={`n-${i}`} cx={x} cy={y} r="6" fill="#f59e0b" />
      ))}
      {/* Positive samples (+1) cyan squares */}
      {[[255, 62], [285, 82], [310, 48], [242, 42]].map(([x, y], i) => (
        <rect key={`p-${i}`} x={x - 5.5} y={y - 5.5} width="11" height="11" rx="2" fill="#22d3ee" />
      ))}

      {variant === "tight_split" && (
        <>
          <line x1="158" y1="162" x2="215" y2="26" stroke="#f43f5e" strokeWidth="2.8" />
          <text x="54" y="18" fill="#fda4af" fontSize="9.5" fontFamily="monospace">
            Weak Margin Line: Tiny Noise Perturbation Flips Labels!
          </text>
        </>
      )}
      {variant === "max_margin" && (
        <>
          <line x1="128" y1="162" x2="258" y2="26" stroke="#34d399" strokeWidth="3" />
          <line x1="100" y1="162" x2="230" y2="26" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="156" y1="162" x2="286" y2="26" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="193" y1="94" x2="230" y2="130" stroke="#a855f7" strokeWidth="2.2" />
          <text x="58" y="18" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
            Max-Margin Plane (w^T x + b = 0) | Normal w Points (+1)
          </text>
        </>
      )}
      {variant === "bias_shift" && (
        <>
          <line x1="145" y1="162" x2="275" y2="26" stroke="#38bdf8" strokeWidth="2.8" />
          <line x1="128" y1="162" x2="258" y2="26" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="58" y="18" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            Parallel Shift via Bias b (-b / ||w||_2 Offset)
          </text>
        </>
      )}
      <text x="322" y="184" fill="#94a3b8" fontSize="9" fontFamily="monospace">x_1</text>
      <text x="20" y="30" fill="#94a3b8" fontSize="9" fontFamily="monospace">x_2</text>
    </svg>
  );
}

function MarginCorridorSvg({ mScore }) {
  const W = 380;
  const H = 195;
  // Map signed score y*f(x) in [-1.5, +2.5] horizontally onto [45, 345]
  const toX = (m) => 45 + ((m + 1.5) / 4.0) * 300;
  const xZero = toX(0);
  const xOne = toX(1.0);
  const xSample = toX(mScore);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <rect x={xZero} y="38" width={xOne - xZero} height="105" fill="rgba(245,158,11,0.12)" />
      <rect x={xOne} y="38" width={345 - xOne} height="105" fill="rgba(52,211,153,0.10)" />
      <rect x="45" y="38" width={xZero - 45} height="105" fill="rgba(244,63,94,0.12)" />

      <line x1={xZero} y1="32" x2={xZero} y2="152" stroke="#f43f5e" strokeWidth="2.2" />
      <line x1={xOne} y1="32" x2={xOne} y2="152" stroke="#34d399" strokeWidth="2.2" strokeDasharray="4 3" />
      <line x1="40" y1="95" x2="352" y2="95" stroke="#475569" strokeWidth="1.5" />

      <circle cx={xSample} cy="95" r="8" fill={mScore >= 1 ? "#34d399" : mScore >= 0 ? "#f59e0b" : "#f43f5e"} stroke="#fff" strokeWidth="2" />

      <text x={xZero - 6} y="24" textAnchor="end" fill="#fda4af" fontSize="9.5" fontFamily="monospace">y*f = 0 (Boundary)</text>
      <text x={xOne + 6} y="24" textAnchor="start" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">y*f = +1 (Street)</text>
      <text x={W / 2} y="168" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">
        Point m = {mScore >= 0 ? "+" : ""}{mScore.toFixed(1)} | Hinge Loss = {Math.max(0, 1 - mScore).toFixed(2)}
      </text>
    </svg>
  );
}

function HingeCurveSvg({ lossKey }) {
  const W = 380;
  const H = 195;
  const toX = (m) => 42 + ((m + 2.0) / 4.0) * 308;
  const toY = (v) => 165 - Math.min(3.1, v) * 42;
  const ms = Array.from({ length: 81 }, (_, i) => -2.0 + (i * 4.0) / 80);

  const pZeroOne = ms.map((m, i) => `${i === 0 ? "M" : "L"}${toX(m).toFixed(1)},${toY(m < 0 ? 1 : 0).toFixed(1)}`).join(" ");
  const pHinge = ms.map((m, i) => `${i === 0 ? "M" : "L"}${toX(m).toFixed(1)},${toY(Math.max(0, 1 - m)).toFixed(1)}`).join(" ");
  const pLog = ms.map((m, i) => `${i === 0 ? "M" : "L"}${toX(m).toFixed(1)},${toY(Math.log(1 + Math.exp(-m)) / Math.log(2)).toFixed(1)}`).join(" ");
  const pSqHinge = ms.map((m, i) => `${i === 0 ? "M" : "L"}${toX(m).toFixed(1)},${toY(Math.pow(Math.max(0, 1 - m), 2)).toFixed(1)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="42" y1="165" x2="352" y2="165" stroke="#334155" strokeWidth="1.5" />
      <line x1={toX(0)} y1="24" x2={toX(0)} y2="165" stroke="#1e293b" strokeDasharray="3 3" />
      <line x1={toX(1)} y1="24" x2={toX(1)} y2="165" stroke="#34d399" strokeDasharray="3 3" strokeOpacity="0.45" />

      <path d={pZeroOne} fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="4 4" />
      {lossKey === "hinge" && <path d={pHinge} fill="none" stroke="#22d3ee" strokeWidth="3" />}
      {lossKey === "logistic" && <path d={pLog} fill="none" stroke="#f59e0b" strokeWidth="3" />}
      {lossKey === "sq_hinge" && <path d={pSqHinge} fill="none" stroke="#a855f7" strokeWidth="3" />}
      {lossKey === "all" && (
        <>
          <path d={pSqHinge} fill="none" stroke="#a855f7" strokeWidth="2.2" />
          <path d={pLog} fill="none" stroke="#f59e0b" strokeWidth="2.2" />
          <path d={pHinge} fill="none" stroke="#22d3ee" strokeWidth="3" />
        </>
      )}

      <text x="44" y="18" fill="#cbd5e1" fontSize="9.2" fontFamily="monospace">
        Gray: 0-1 Step | Cyan: Hinge | Amber: Log | Purple: Sq-Hinge
      </text>
      <text x={toX(1)} y="182" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">m = +1 (Exact 0 Hinge!)</text>
      <text x={toX(-1.5)} y="182" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">Margin m = y * f(x)</text>
    </svg>
  );
}

export default function HingeLinearInteractiveStudio({ mode = "hinge_curve" }) {
  const [planeKey, setPlaneKey] = useState("max_margin");
  const [marginKey, setMarginKey] = useState("violator");
  const [lossKey, setLossKey] = useState("all");
  const [cRegKey, setCRegKey] = useState("balanced");

  const planeSpecs = useMemo(() => ({
    tight_split: {
      label: "Arbitrary Separating Line",
      verdict: "0 Training Errors, Yet Fragile Tiny Clearance",
      detail: "Infinite hyperplanes split separable clouds cleanly; Perceptron stops right at ANY tight borderline slice (`vulnerable to test noise!`)."
    },
    max_margin: {
      label: "Max-Margin Separating Hyperplane",
      verdict: "Widest Street Corridor: 2 / ||w||_2 Clearance!",
      detail: "Normal **`w`** points orthogonally toward `+1` samples while dashed parallel gutters **`w^T x + b = +-1`** lock onto boundary support points!"
    },
    bias_shift: {
      label: "Bias Intercept Translation (b Shift)",
      verdict: "Moves Boundary Parallel Without Rotating w",
      detail: "Adjusting scalar **`b`** slides `w^T x + b = 0` cleanly along `w` (`exact origin offset = -b / ||w||_2`), adapting directly to base-rate skew!"
    }
  }), []);

  const marginSpecs = useMemo(() => ({
    safe_far: {
      label: "Safe Core Point (m = +2.0)",
      score: 2.0,
      status: "Outside Margin Corridor -> ZERO Hinge Loss (0.00)",
      subgrad: "dL/df = 0.0 -> Weight updates ignore this sample cleanly (Non-Support Vector!)"
    },
    on_gutter: {
      label: "Exact Gutter Support (m = +1.0)",
      score: 1.0,
      status: "Sitting Directly On Street Edge y*f(x) = +1.0 -> Loss = 0.00",
      subgrad: "Exact hinge elbow kink (`Support Vector threshold`: zero slack, anchors street!)"
    },
    violator: {
      label: "Correct Side Yet Inside Margin (m = +0.4)",
      score: 0.4,
      status: "Correct Prediction Sign (+0.4 > 0), Yet Penalized! Loss = 0.60",
      subgrad: "Hinge STILL demands more safety clearance! Pushes `w` outward (`Support Vector`!)."
    },
    wrong_side: {
      label: "Misclassified Error (m = -1.2)",
      score: -1.2,
      status: "Wrong Side of Boundary! Linearly Grows -> Loss = 2.20",
      subgrad: "Bounded gradient `1.0` (`far safer against outliers than exponential or MSE penalties!`)"
    }
  }), []);

  const lossSpecs = useMemo(() => ({
    all: {
      label: "Compare All 4 Margin Losses",
      title: "Convex Upper Bounds Replacing Non-Differentiable 0-1 Error",
      note: "**Hinge `max(0, 1 - m)`** hits exact **`0.0` once `m >= 1` (`sparse SVs!`)**, whereas **Logistic Loss `log2(1 + e^-m)`** stays strictly `> 0` everywhere (`never ignores well-classified points completely`)."
    },
    hinge: {
      label: "Standard Linear Hinge max(0, 1 - m)",
      title: "Piecewise-Linear Max-Margin Engine of Linear SVM",
      note: "Slope `-1` cleanly for all `m < 1`, exact **`0.0` loss and `0.0` gradient** for all confident safe points `m > 1`!"
    },
    logistic: {
      label: "Smooth Logistic Loss ln(1 + e^-m)",
      title: "Smooth Non-Sparse Log-Odds Cross-Entropy Equivalent",
      note: "Differentiable everywhere cleanly, yet exponentially decaying tail **`e^-m > 0`** keeps nudging weights gently even on confident `m = +3.0` core points!"
    },
    sq_hinge: {
      label: "Squared Hinge max(0, 1 - m)^2",
      title: "Smooth L2-Hinge Gradient Emphasizing Severe Outliers",
      note: "Differentiable everywhere cleanly (`even right at hinge elbow m = 1!`) with linear restoring slope `-2(1 - m)`, penalizing deep wrong errors quadratically."
    }
  }), []);

  const cSpecs = useMemo(() => ({
    small_c: {
      label: "Small C = 0.1 (Strong Regularizer -> Wide Soft Street)",
      obj: "min 0.5 ||w||^2 + 0.1 * sum max(0, 1 - y_i f_i)",
      behavior: "Accepts minor margin violations cheerfully to keep ||w|| tiny -> WIDE geometric margin, smooth low variance!"
    },
    balanced: {
      label: "Balanced C = 1.0 (Hinge + L2 Equilibrium)",
      obj: "min 0.5 ||w||^2 + 1.0 * sum max(0, 1 - y_i f_i)   <=>   (1/N)*sum Hinge + (1 / 2N)*||w||^2",
      behavior: "Balances street width against boundary margin violations cleanly; sparse subset with `y_i f_i <= 1` becomes exact Support Vectors!"
    },
    huge_c: {
      label: "Huge C = 100.0 (Weak Regularizer -> Narrow Rigid Margin)",
      obj: "min 0.5 ||w||^2 + 100.0 * sum max(0, 1 - y_i f_i)",
      behavior: "Zero tolerance for hinge loss tilts ||w|| huge to force separation -> NARROW street corridor prone to noise overfitting!"
    }
  }), []);

  const curPlane = planeSpecs[planeKey];
  const curM = marginSpecs[marginKey];
  const curL = lossSpecs[lossKey];
  const curC = cSpecs[cRegKey];

  return (
    <div className="bg-slate-900/90 border border-cyan-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Interactive Visual Laboratory
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
            Live Hyperplane Margin, Hinge Loss &amp; SVM Regularization Studio
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          Studio Mode: {mode}
        </span>
      </div>

      {mode === "linear_plane" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(planeSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setPlaneKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  planeKey === k
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5">
              <LinearPlaneSvg variant={planeKey} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Geometric Property</div>
                <div className="text-base font-bold text-emerald-300 mt-1">{curPlane.verdict}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <StudioRichText text={curPlane.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "margin_corridor" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(marginSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setMarginKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  marginKey === k
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5">
              <MarginCorridorSvg mScore={curM.score} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Functional Margin Diagnosis</div>
                <div className="text-sm sm:text-base font-bold text-amber-300 mt-1">{curM.status}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-cyan-300">
                <StudioRichText text={curM.subgrad} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "hinge_curve" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(lossSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setLossKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  lossKey === k
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5">
              <HingeCurveSvg lossKey={lossKey} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Loss Convexity &amp; Sparsity</div>
                <div className="text-sm sm:text-base font-bold text-emerald-300 mt-1">{curL.title}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <StudioRichText text={curL.note} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "svm_primal" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(cSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setCRegKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  cRegKey === k
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">Exact Unconstrained Primal SVM Formula</div>
            <div className="text-xs sm:text-sm font-mono text-cyan-300">{curC.obj}</div>
            <div className="text-xs sm:text-sm text-slate-300 pt-1">
              <StudioRichText text={curC.behavior} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
