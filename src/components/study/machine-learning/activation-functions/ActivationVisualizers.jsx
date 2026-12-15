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

function ActivationCurveSvg({ fnKey }) {
  const W = 380;
  const H = 200;
  const xMin = -4;
  const xMax = 4;
  const toX = (z) => 38 + ((z - xMin) / (xMax - xMin)) * (W - 62);
  const toY = (y) => 104 - (y / 1.5) * 68;

  const evalFn = (z) => {
    if (fnKey === "step") return z >= 0 ? 1 : 0;
    if (fnKey === "sigmoid") return 1 / (1 + Math.exp(-z));
    if (fnKey === "tanh") return Math.tanh(z);
    if (fnKey === "relu") return Math.min(1.55, Math.max(0, z));
    return z >= 0 ? Math.min(1.55, z) : 0.12 * z;
  };
  const evalDeriv = (z) => {
    if (fnKey === "step") return 0;
    if (fnKey === "sigmoid") {
      const s = 1 / (1 + Math.exp(-z));
      return s * (1 - s);
    }
    if (fnKey === "tanh") {
      const t = Math.tanh(z);
      return 1 - t * t;
    }
    if (fnKey === "relu") return z > 0 ? 1 : 0;
    return z > 0 ? 1 : 0.12;
  };

  const zs = Array.from({ length: 81 }, (_, i) => xMin + (i * (xMax - xMin)) / 80);
  const fPath = zs.map((z, i) => `${i === 0 ? "M" : "L"}${toX(z).toFixed(1)},${toY(evalFn(z)).toFixed(1)}`).join(" ");
  const dPath = zs.map((z, i) => `${i === 0 ? "M" : "L"}${toX(z).toFixed(1)},${toY(evalDeriv(z)).toFixed(1)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="38" y1={toY(0)} x2={W - 22} y2={toY(0)} stroke="#334155" strokeWidth="1.5" />
      <line x1={toX(0)} y1="22" x2={toX(0)} y2={H - 22} stroke="#334155" strokeWidth="1.5" />
      <line x1="38" y1={toY(1)} x2={W - 22} y2={toY(1)} stroke="#1e293b" strokeDasharray="3 3" strokeWidth="1" />
      <line x1="38" y1={toY(-1)} x2={W - 22} y2={toY(-1)} stroke="#1e293b" strokeDasharray="3 3" strokeWidth="1" />
      <path d={dPath} fill="none" stroke="#f59e0b" strokeWidth="2.1" strokeDasharray="5 3" />
      <path d={fPath} fill="none" stroke="#22d3ee" strokeWidth="3" />
      <text x="42" y="16" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
        Cyan Solid: f(z) | Amber Dashed: Derivative f&apos;(z)
      </text>
      <text x="18" y={toY(1) + 3} fill="#94a3b8" fontSize="9" fontFamily="monospace">+1</text>
      <text x="14" y={toY(-1) + 3} fill="#94a3b8" fontSize="9" fontFamily="monospace">-1</text>
      <text x={toX(3.7)} y={toY(0) - 5} fill="#94a3b8" fontSize="9" fontFamily="monospace">z</text>
    </svg>
  );
}

function CollapseSvg({ modeKey }) {
  const W = 380;
  const H = 190;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="50" y1="165" x2="340" y2="165" stroke="#334155" strokeWidth="1.5" />
      <line x1="50" y1="22" x2="50" y2="165" stroke="#334155" strokeWidth="1.5" />
      {/* XOR corners: (+1,+1) & (-1,-1) amber; (-1,+1) & (+1,-1) cyan */}
      <circle cx="120" cy="130" r="7" fill="#f59e0b" />
      <circle cx="270" cy="52" r="7" fill="#f59e0b" />
      <rect x="113" y="45" width="14" height="14" rx="2.5" fill="#22d3ee" />
      <rect x="263" y="123" width="14" height="14" rx="2.5" fill="#22d3ee" />

      {modeKey === "linear_collapse" ? (
        <>
          <line x1="90" y1="158" x2="300" y2="28" stroke="#f43f5e" strokeWidth="2.8" />
          <text x="72" y="18" fill="#fda4af" fontSize="9.5" fontFamily="monospace">
            No Activation: 10 Layers = 1 Straight Line (50% Error!)
          </text>
        </>
      ) : (
        <>
          <line x1="88" y1="95" x2="215" y2="28" stroke="#34d399" strokeWidth="2.6" strokeDasharray="5 3" />
          <line x1="175" y1="158" x2="310" y2="85" stroke="#34d399" strokeWidth="2.6" strokeDasharray="5 3" />
          <text x="68" y="18" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
            With ReLU / Tanh: Dual Hyperplanes Slice XOR 100%!
          </text>
        </>
      )}
    </svg>
  );
}

function SoftmaxBarsSvg({ preset }) {
  const W = 380;
  const H = 190;
  const logits = preset.logits;
  const temp = preset.temp;
  const m = Math.max(...logits);
  const exps = logits.map((z) => Math.exp((z - m) / temp));
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / sum);
  const labels = ["Class Cat", "Class Dog", "Class Fox"];
  const colors = ["#22d3ee", "#818cf8", "#f59e0b"];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <text x="20" y="18" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
        Softmax Probabilities (Sum = {probs.reduce((a, b) => a + b, 0).toFixed(2)}) | Temp T={temp.toFixed(1)}
      </text>
      {probs.map((p, i) => {
        const y = 38 + i * 48;
        const bw = Math.max(6, p * 230);
        return (
          <g key={i}>
            <text x="18" y={y + 18} fill="#94a3b8" fontSize="10" fontFamily="monospace">
              {labels[i]} (z={logits[i].toFixed(1)})
            </text>
            <rect x="145" y={y + 4} width="215" height="22" rx="6" fill="#0f172a" stroke="#1e293b" />
            <rect x="145" y={y + 4} width={bw} height="22" rx="6" fill={colors[i]} fillOpacity="0.88" />
            <text x="364" y={y + 19} textAnchor="end" fill="#f8fafc" fontSize="10" fontFamily="monospace">
              {(p * 100).toFixed(1)}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function ActivationInteractiveStudio({ mode = "curves" }) {
  const [curveKey, setCurveKey] = useState("relu");
  const [collapseKey, setCollapseKey] = useState("linear_collapse");
  const [softmaxKey, setSoftmaxKey] = useState("baseline");
  const [layerRole, setLayerRole] = useState("hidden_mlp");

  const curveSpecs = useMemo(() => ({
    step: {
      label: "Step (Heaviside)",
      range: "{0, 1} Discrete",
      deriv: "0 almost everywhere (undefined at z = 0)",
      verdict: "Blocks Backpropagation Completely!",
      note: "Used only in 1957 Perceptron threshold logic; flat zero derivative freezes gradient descent updates completely."
    },
    sigmoid: {
      label: "Sigmoid sigma(z)",
      range: "(0, 1) Open",
      deriv: "Max f'(0) = 0.25 (vanishes when |z| > 4)",
      verdict: "Great Binary Probability Output; Weak Deep Hidden Unit",
      note: "**Non-zero-centered `(mean > 0)`** zig-zags gradients, and max `0.25` multiplier shrinks 10-layer gradients below `0.25^10 = 9.5e-7`!"
    },
    tanh: {
      label: "Tanh(z)",
      range: "(-1, +1) Zero-Centered",
      deriv: "Max f'(0) = 1.00 (still saturates at extremes)",
      verdict: "Stronger Hidden Flow Than Sigmoid; Key in LSTM/GRU Gates",
      note: "**Zero-centered output** cures zig-zagging weight updates (`max slope 1.0`), though extreme `|z| > 4` still triggers saturation!"
    },
    relu: {
      label: "ReLU max(0, z)",
      range: "[0, +infinity)",
      deriv: "Exact 1 for z > 0, 0 for z <= 0 (Never saturates > 0!)",
      verdict: "Default Hidden Workhorse (Watch Dying ReLU if bias << 0)",
      note: "**Constant slope `1.0` on positive active units** cures deep vanishing gradients (`plus ultra-fast comparison compute`)!"
    },
    leaky: {
      label: "Leaky ReLU (alpha=0.1)",
      range: "(-infinity, +infinity)",
      deriv: "1 for z > 0, tiny alpha (e.g. 0.01/0.1) for z <= 0",
      verdict: "Prevents Permanent Dead Neurons Cleanly",
      note: "Preserves a small positive gradient flow inside negative regions (`never drops permanently to zero`)."
    }
  }), []);

  const collapseSpecs = useMemo(() => ({
    linear_collapse: {
      label: "Pure Linear Stack (No Activation)",
      equation: "h_1 = W_1 x,  h_2 = W_2(W_1 x) = W_eq x   ==>   Exact 1-Layer Linear Collapsing!",
      verdict: "Deadlock: 100 Linear Layers Hold Only 1 Hyperplane Capacity",
      note: "Because matrix multiplication is associative, removing non-linearities reduces ANY deep stack directly back into single-layer linear regression (`50%` XOR ceiling!)."
    },
    nonlinear_bent: {
      label: "Non-Linear ReLU / Tanh Activated Stack",
      equation: "h_1 = max(0, W_1 x + b_1)  ==>  Hinge folds warp feature space!",
      verdict: "Unlock: Hidden Units Fold Space Linearly Across Regions",
      note: "Every ReLU neuron adds a crease fold in input space—allowing just 2 hidden neurons to carve XOR quadrants `100%` accurately!"
    }
  }), []);

  const softmaxSpecs = useMemo(() => ({
    baseline: {
      label: "Standard Logits z = [2.0, 1.0, 0.1]",
      logits: [2.0, 1.0, 0.1],
      temp: 1.0,
      verdict: "Balanced Mutually Exclusive Probabilities: [65.9%, 24.2%, 9.9%]",
      note: "**Exponentiating gaps** amplifies top logit `2.0` (`65.9%`) cleanly while guaranteeing positive probabilities summing strictly to `1.000`."
    },
    shifted: {
      label: "Shift-Invariance Proof: z + 1000",
      logits: [1002.0, 1001.0, 1000.1],
      temp: 1.0,
      verdict: "Identical [65.9%, 24.2%, 9.9%] — Never Run exp(1002) Without Subtracting max(z)!",
      note: "`softmax(z + c) == softmax(z)` identically! Always subtract **`max(z)` first** so `exp(1002)` never overflows float64 (`inf/inf = NaN`!)."
    },
    sharp_low_t: {
      label: "Low Temperature (T = 0.4 -> Confident)",
      logits: [2.0, 1.0, 0.1],
      temp: 0.4,
      verdict: "Approaches Hard Winner Argmax: [91.5%, 7.5%, 0.8%]",
      note: "Lowering **`T < 1`** magnifies logit differences, concentrating nearly all probability mass onto the top class."
    },
    soft_high_t: {
      label: "High Temperature (T = 3.0 -> Uniform/Soft)",
      logits: [2.0, 1.0, 0.1],
      temp: 3.0,
      verdict: "Flattens Toward Uniform 33%: [44.2%, 31.7%, 23.5%]",
      note: "Raising **`T > 1`** smooths aggressive confidence spikes—commonly used for **Knowledge Distillation** & **Calibration**!"
    }
  }), []);

  const selectionSpecs = useMemo(() => ({
    hidden_mlp: {
      label: "Hidden Layers (Tabular / CNN)",
      recommended: "ReLU (or GELU / Leaky ReLU / Swish)",
      loss: "Depends purely on final output head",
      avoid: "Sigmoid in deep hidden stacks (0.25^L vanishing gradients!)",
      why: "Keeps forward activations sparse and preserves constant derivative `1.0` for active units during deep backpropagation."
    },
    output_binary: {
      label: "Output: Binary (0 or 1)",
      recommended: "Sigmoid (single scalar output unit in (0, 1))",
      loss: "Binary Cross-Entropy (BCE / Log-Loss)",
      avoid: "Raw Threshold Step (non-differentiable!) or MSE on probabilities",
      why: "Pairs `sigma(z)` cleanly with BCE so `(p - y)` gradient cancels saturation slowdown neatly (`BCEWithLogitsLoss`)."
    },
    output_multiclass: {
      label: "Output: K Mutually Exclusive Classes",
      recommended: "Softmax vector across K output logits",
      loss: "Categorical Cross-Entropy (Log-Loss)",
      avoid: "Independent Sigmoids per class (outputs won't sum to 1.0!)",
      why: "Forces K competing probabilities into one unit-sum simplex distribution where raising one class lowers competitors."
    },
    output_multilabel: {
      label: "Output: Multi-Label Tags (Not Exclusive)",
      recommended: "Independent Sigmoid per tag node",
      loss: "Sum of K Binary Cross-Entropy losses",
      avoid: "Softmax (falsely suppresses simultaneous true labels like 'Sunny + Beach'!)",
      why: "An image can contain BOTH a dog AND a ball simultaneously (`P(dog)=0.95, P(ball)=0.92` without forcing sum = 1!)."
    },
    output_regression: {
      label: "Output: Unbounded Real Value (y in R)",
      recommended: "Linear / Identity (f(z) = z directly)",
      loss: "MSE / Huber / MAE loss",
      avoid: "Sigmoid or ReLU output (clips housing prices or negative temperatures!)",
      why: "Leaving the final output node unactivated permits predictions across `(-inf, +inf)` cleanly."
    }
  }), []);

  const curCurve = curveSpecs[curveKey];
  const curCol = collapseSpecs[collapseKey];
  const curSm = softmaxSpecs[softmaxKey];
  const curSel = selectionSpecs[layerRole];

  return (
    <div className="bg-slate-900/90 border border-cyan-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Interactive Visual Laboratory
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
            Live Activation Curves, Derivative Gradients &amp; Softmax Studio
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          Studio Mode: {mode}
        </span>
      </div>

      {mode === "curves" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(curveSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setCurveKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  curveKey === k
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
              <ActivationCurveSvg fnKey={curveKey} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400">Output Range</div>
                  <div className="text-sm font-bold text-cyan-300 mt-1">{curCurve.range}</div>
                </div>
                <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400">Derivative Profile</div>
                  <div className="text-xs sm:text-sm font-bold text-amber-300 mt-1">{curCurve.deriv}</div>
                </div>
              </div>
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-sm font-bold text-emerald-300">{curCurve.verdict}</div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                  <StudioRichText text={curCurve.note} />
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "linearity_collapse" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(collapseSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setCollapseKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  collapseKey === k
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
              <CollapseSvg modeKey={collapseKey} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-xs font-mono text-cyan-300">{curCol.equation}</div>
                <div className="text-sm font-bold text-emerald-300 mt-2">{curCol.verdict}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curCol.note} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "softmax" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(softmaxSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setSoftmaxKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  softmaxKey === k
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
              <SoftmaxBarsSvg preset={curSm} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Simplex Distribution Result</div>
                <div className="text-sm sm:text-base font-bold text-emerald-300 mt-1">{curSm.verdict}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curSm.note} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "selection" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(selectionSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setLayerRole(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  layerRole === k
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Recommended Activation</div>
              <div className="text-sm font-bold text-cyan-300 mt-1">{curSel.recommended}</div>
            </div>
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Matched Loss Function</div>
              <div className="text-sm font-bold text-emerald-300 mt-1">{curSel.loss}</div>
            </div>
            <div className="bg-rose-950/25 border border-rose-500/30 rounded-2xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-rose-300">Common Mistake To Avoid</div>
              <div className="text-xs sm:text-sm text-rose-200 mt-1">{curSel.avoid}</div>
            </div>
            <div className="bg-emerald-950/25 border border-emerald-500/30 rounded-2xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-emerald-300">Engineering Rationale</div>
              <div className="text-xs sm:text-sm text-slate-200 mt-1">
                <StudioRichText text={curSel.why} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
