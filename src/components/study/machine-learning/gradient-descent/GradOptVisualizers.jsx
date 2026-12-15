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

function LandscapeSvg({ shapeKey }) {
  const W = 380;
  const H = 195;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="36" y1="168" x2="352" y2="168" stroke="#334155" strokeWidth="1.5" />
      <line x1="36" y1="22" x2="36" y2="168" stroke="#334155" strokeWidth="1.5" />

      {shapeKey === "convex" && (
        <>
          <path d="M 62 42 Q 190 250 322 42" fill="none" stroke="#22d3ee" strokeWidth="3" />
          <circle cx="192" cy="146" r="6" fill="#34d399" stroke="#fff" strokeWidth="1.5" />
          <text x="192" y="20" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
            Strictly Convex Bowl: 1 Unique Global Minimum!
          </text>
        </>
      )}
      {shapeKey === "nonconvex" && (
        <>
          <path d="M 55 48 C 95 155, 130 148, 165 92 C 195 48, 225 170, 268 152 C 300 138, 322 68, 340 42" fill="none" stroke="#f59e0b" strokeWidth="3" />
          <circle cx="112" cy="126" r="5.5" fill="#fbbf24" />
          <circle cx="255" cy="153" r="6" fill="#34d399" stroke="#fff" strokeWidth="1.5" />
          <text x="192" y="20" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">
            Non-Convex Landscape: Local Trap vs Global Valley
          </text>
        </>
      )}
      {shapeKey === "ravine" && (
        <>
          <ellipse cx="195" cy="96" rx="125" ry="28" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
          <ellipse cx="195" cy="96" rx="85" ry="18" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
          <ellipse cx="195" cy="96" rx="45" ry="10" fill="none" stroke="#34d399" strokeWidth="2" />
          <polyline points="85,78 105,112 128,80 152,108 176,88 195,96" fill="none" stroke="#f43f5e" strokeWidth="2.2" />
          <text x="192" y="20" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily="monospace">
            Ill-Conditioned Ravine (High kappa): GD Zig-Zags!
          </text>
        </>
      )}
    </svg>
  );
}

function LrSweepSvg({ eta }) {
  const W = 380;
  const H = 195;
  // Quadratic loss J(w) = 0.5 * (w - 1)^2 on w in [-4, +6], L=1 -> unstable at eta >= 2.0
  const toX = (w) => 42 + ((w + 4.0) / 10.0) * 304;
  const toY = (val) => 162 - Math.min(13.0, val) * 10.0;
  const ws = Array.from({ length: 81 }, (_, i) => -4 + (i * 10) / 80);
  const curve = ws.map((w, i) => `${i === 0 ? "M" : "L"}${toX(w).toFixed(1)},${toY(0.5 * (w - 1) ** 2).toFixed(1)}`).join(" ");

  const traj = [5.0];
  let cur = 5.0;
  for (let s = 0; s < 5; s++) {
    cur = cur - eta * (cur - 1.0);
    traj.push(Math.max(-3.9, Math.min(5.9, cur)));
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <path d={curve} fill="none" stroke="#334155" strokeWidth="2.4" />
      <circle cx={toX(1.0)} cy={toY(0.0)} r="5" fill="#34d399" />
      {traj.slice(0, -1).map((wVal, idx) => {
        const wNext = traj[idx + 1];
        return (
          <line
            key={`seg-${idx}`}
            x1={toX(wVal)}
            y1={toY(0.5 * (wVal - 1) ** 2)}
            x2={toX(wNext)}
            y2={toY(0.5 * (wNext - 1) ** 2)}
            stroke={eta >= 2.0 ? "#f43f5e" : eta > 1.0 ? "#f59e0b" : "#22d3ee"}
            strokeWidth="2.2"
          />
        );
      })}
      {traj.map((wVal, idx) => (
        <circle
          key={`pt-${idx}`}
          cx={toX(wVal)}
          cy={toY(0.5 * (wVal - 1) ** 2)}
          r={idx === 0 ? 5 : 4}
          fill={idx === 0 ? "#a855f7" : eta >= 2.0 ? "#f43f5e" : "#22d3ee"}
        />
      ))}
      <text x={W / 2} y="18" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
        5 Steps on J(w) = 0.5(w-1)^2 (Start w0=5, eta={eta.toFixed(2)})
      </text>
      <text x={W / 2} y="182" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="monospace">
        Target Optimum w* = +1.0 | w5 = {cur.toFixed(2)}
      </text>
    </svg>
  );
}

function BatchesSvg({ variant }) {
  const W = 380;
  const H = 195;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <ellipse cx="255" cy="98" rx="95" ry="62" fill="none" stroke="#1e293b" strokeWidth="1.5" />
      <ellipse cx="255" cy="98" rx="60" ry="38" fill="none" stroke="#334155" strokeWidth="1.5" />
      <ellipse cx="255" cy="98" rx="28" ry="18" fill="none" stroke="#34d399" strokeOpacity="0.6" strokeWidth="1.8" />
      <circle cx="255" cy="98" r="5" fill="#34d399" />

      {variant === "batch" && (
        <>
          <polyline points="72,145 125,130 175,116 218,105 245,100 255,98" fill="none" stroke="#22d3ee" strokeWidth="3" />
          <text x={W / 2} y="18" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">
            Full Batch GD: Smooth Direct Trajectory (1 Step / Epoch)
          </text>
        </>
      )}
      {variant === "sgd" && (
        <>
          <polyline points="72,145 102,115 95,140 140,95 162,130 198,82 212,115 245,92 268,106 248,96" fill="none" stroke="#f59e0b" strokeWidth="2.4" />
          <text x={W / 2} y="18" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">
            Stochastic GD (B=1): Noisy Fast Orbit Around Min
          </text>
        </>
      )}
      {variant === "minibatch" && (
        <>
          <polyline points="72,145 112,126 146,120 185,106 218,102 246,97 254,99" fill="none" stroke="#a855f7" strokeWidth="2.8" />
          <text x={W / 2} y="18" textAnchor="middle" fill="#d8b4fe" fontSize="9.5" fontFamily="monospace">
            Mini-Batch GD (B=64): Smooth + Vectorized GPU Sweet Spot
          </text>
        </>
      )}
    </svg>
  );
}

export default function GradOptInteractiveStudio({ mode = "lr_sweep" }) {
  const [shapeKey, setShapeKey] = useState("ravine");
  const [lrPreset, setLrPreset] = useState("optimal");
  const [batchKey, setBatchKey] = useState("minibatch");
  const [stepIdx, setStepIdx] = useState(2);

  const landscapeSpecs = useMemo(() => ({
    convex: {
      label: "Strictly Convex Bowl (OLS / L2-LogReg)",
      verdict: "Global Optimum Guaranteed Regardless of Starting w_0",
      detail: "Any gradient zero point (`grad J == 0`) sits cleanly at the **one unique global minimum**. No local traps exist!"
    },
    nonconvex: {
      label: "Non-Convex Landscape (Deep Neural Nets)",
      verdict: "Multiple Local Valleys & High-Dim Saddle Plateaus",
      detail: "First-order `grad = 0` marks **local minima, maxima, or saddle points** (`requiring momentum / Adam / noise to escape saddles!` )."
    },
    ravine: {
      label: "Unscaled Feature Ravine (High Condition Number kappa)",
      verdict: "Diagonal Zig-Zagping Across Steep Walls!",
      detail: "When `x_1 in [0, 1]` vs `x_2 in [0, 1000]`, unscaled GD oscillates wildly across narrow steep walls—cured instantaneously by **Feature Standardization** or **Momentum**!"
    }
  }), []);

  const lrSpecs = useMemo(() => ({
    tiny: { label: "Tiny eta = 0.08 (Crawl)", eta: 0.08, verdict: "Safe Yet Painfully Slow Convergence", detail: "At `eta = 0.08`, step 5 reaches only `w_5 = 3.64` (`still far from w* = 1.0!`), wasting epochs needlessly." },
    optimal: { label: "Optimal eta = 0.65 (Fast Clean)", eta: 0.65, verdict: "Smooth Geometric Collapse Directly Onto w*", detail: "Each step cuts distance by `(1 - 0.65) = 0.35x` cleanly -> `w_5 = 1.02` within 5 steps (`eta = 1/L = 1.0` hits `1.000` in ONE step!)." },
    overshoot: { label: "Damped Oscillation eta = 1.65", eta: 1.65, verdict: "Crosses Over Optimum Alternately (-1)^t", detail: "Notice **`1 < eta < 2/L`**: hops back and forth across `w* = 1.0` (`-0.65x` shrinkage per bounce), oscillating before eventually settling." },
    diverge: { label: "Exploding eta = 2.20 (> 2/L!)", eta: 2.20, verdict: "Divergent Explosion Out of Control!", detail: "Violation **`eta >= 2 / L`**: error multiplies `-1.20x` wider every iteration (`5.0 -> -3.8 -> +6.76...`), sending loss rapidly toward **`NaN / inf`**!" }
  }), []);

  const batchSpecs = useMemo(() => ({
    batch: { label: "Full Batch GD (B = N)", verdict: "Exact Gradient Direction | Zero GPU/Memory Scalability", detail: "Scans **100% of N rows BEFORE taking 1 step**: smooth guaranteed monotonic convex drop, yet stalls completely on million-row deep datasets." },
    sgd: { label: "Stochastic GD (B = 1)", verdict: "Noisy 1-Sample Step | Escapes Shallow Traps, High Variance", detail: "Updates weights after **every single sample**: immediate progress without scanning `N` rows, yet jitter bounces endlessly near minimum unless learning rate decays." },
    minibatch: { label: "Mini-Batch GD (B = 32..256)", verdict: "Industry Standard: Variance drops 1/sqrt(B) + Matrix SIMD!", detail: "Exploits parallel GPU tensor cores cleanly while shrinking variance `B`-fold compared to pure `B = 1` SGD!" }
  }), []);

  // Live trace on J(w) = 0.5 * (w - 1)^2 with eta = 0.4, w0 = 5.0
  const descentSteps = useMemo(() => {
    const arr = [];
    let w = 5.0;
    const eta = 0.4;
    for (let t = 0; t <= 4; t++) {
      const grad = w - 1.0;
      const loss = 0.5 * grad * grad;
      arr.push({ t, w, loss, grad, wNext: w - eta * grad });
      w = w - eta * grad;
    }
    return arr;
  }, []);

  const curLand = landscapeSpecs[shapeKey];
  const curLr = lrSpecs[lrPreset];
  const curBatch = batchSpecs[batchKey];
  const curStep = descentSteps[stepIdx];

  return (
    <div className="bg-slate-900/90 border border-cyan-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Interactive Visual Laboratory
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
            Live Loss Landscape, Step-by-Step Descent &amp; Learning Rate Studio
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          Studio Mode: {mode}
        </span>
      </div>

      {mode === "landscape" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(landscapeSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setShapeKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  shapeKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><LandscapeSvg shapeKey={shapeKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Surface Geometry Diagnosis</div>
                <div className="text-base font-bold text-emerald-300 mt-1">{curLand.verdict}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curLand.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "descent" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {descentSteps.map((st, idx) => (
              <button
                key={idx}
                onClick={() => setStepIdx(idx)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  stepIdx === idx ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                Iteration t = {st.t} (w = {st.w.toFixed(2)})
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5">
              <div className="text-[11px] uppercase text-slate-400">Current Weight w_{curStep.t}</div>
              <div className="text-base font-bold text-cyan-300 font-mono mt-1">{curStep.w.toFixed(4)}</div>
            </div>
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5">
              <div className="text-[11px] uppercase text-slate-400">Gradient (w - 1)</div>
              <div className="text-base font-bold text-amber-300 font-mono mt-1">{curStep.grad >= 0 ? "+" : ""}{curStep.grad.toFixed(4)}</div>
            </div>
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5">
              <div className="text-[11px] uppercase text-slate-400">Loss J(w)</div>
              <div className="text-base font-bold text-rose-300 font-mono mt-1">{curStep.loss.toFixed(4)}</div>
            </div>
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5">
              <div className="text-[11px] uppercase text-slate-400">Next w (eta = 0.4)</div>
              <div className="text-base font-bold text-emerald-300 font-mono mt-1">{curStep.wNext.toFixed(4)}</div>
            </div>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
            <StudioRichText
              text={`Update Formula: \`w_${curStep.t + 1} = ${curStep.w.toFixed(3)} - 0.40 * (${curStep.grad.toFixed(3)}) = ${curStep.wNext.toFixed(3)}\` — stepping straight downhill opposite positive gradient toward minimum \`w* = 1.0\`!`}
            />
          </div>
        </div>
      )}

      {mode === "lr_sweep" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(lrSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setLrPreset(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  lrPreset === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><LrSweepSvg eta={curLr.eta} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Step Size Stability Regime</div>
                <div className="text-base font-bold text-emerald-300 mt-1">{curLr.verdict}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curLr.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "batches" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(batchSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setBatchKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  batchKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><BatchesSvg variant={batchKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Trade-Off Diagnosis</div>
                <div className="text-base font-bold text-amber-300 mt-1">{curBatch.verdict}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curBatch.detail} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
