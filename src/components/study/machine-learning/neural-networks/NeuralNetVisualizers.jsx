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
          {renderCode(tok.slice(2, -2), `sb-${i}`)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{renderCode(tok, `st-${i}`)}</React.Fragment>;
  });
}

function NeuronSvg({ spec }) {
  const W = 380;
  const H = 195;
  const relu = Math.max(0, spec.z);
  const sig = 1 / (1 + Math.exp(-spec.z));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      {/* Edges from x1, x2, bias */}
      <line x1="65" y1="55" x2="175" y2="98" stroke={spec.w1 >= 0 ? "#22d3ee" : "#f43f5e"} strokeWidth="2.4" />
      <line x1="65" y1="140" x2="175" y2="98" stroke={spec.w2 >= 0 ? "#22d3ee" : "#f43f5e"} strokeWidth="2.4" />
      <line x1="175" y1="36" x2="175" y2="76" stroke="#a855f7" strokeWidth="2" strokeDasharray="3 2" />
      <line x1="198" y1="98" x2="270" y2="98" stroke="#f59e0b" strokeWidth="2.4" />
      <line x1="306" y1="98" x2="352" y2="98" stroke="#34d399" strokeWidth="2.6" />

      {/* Input nodes */}
      <circle cx="52" cy="55" r="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <text x="52" y="59" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">
        x1={spec.x1}
      </text>
      <circle cx="52" cy="140" r="16" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <text x="52" y="144" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="monospace">
        x2={spec.x2}
      </text>

      {/* Weight labels safely away from edges */}
      <text x="112" y="64" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">
        w1={spec.w1}
      </text>
      <text x="112" y="136" textAnchor="middle" fill={spec.w2 >= 0 ? "#67e8f9" : "#fda4af"} fontSize="9" fontFamily="monospace">
        w2={spec.w2}
      </text>
      <text x="175" y="27" textAnchor="middle" fill="#d8b4fe" fontSize="9.5" fontFamily="monospace">
        bias b={spec.b}
      </text>

      {/* Summation junction */}
      <circle cx="182" cy="98" r="22" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.2" />
      <text x="182" y="95" textAnchor="middle" fill="#c7d2fe" fontSize="8.5" fontFamily="monospace">
        Sum z
      </text>
      <text x="182" y="106" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">
        {spec.z.toFixed(2)}
      </text>

      {/* Activation block */}
      <rect x="268" y="76" width="42" height="44" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
      <text x="289" y="95" textAnchor="middle" fill="#a7f3d0" fontSize="8.5" fontFamily="monospace">
        f(z)
      </text>
      <text x="289" y="108" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace">
        {sig.toFixed(2)}
      </text>

      <text x="352" y="84" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">
        a_out
      </text>
      <text x={W / 2} y="182" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
        ReLU={relu.toFixed(2)} | Sigmoid={sig.toFixed(3)}
      </text>
    </svg>
  );
}

function LayersSvg({ focusLayer }) {
  const W = 380;
  const H = 195;
  const inYs = [52, 98, 144];
  const hidYs = [38, 78, 118, 158];
  const outYs = [72, 124];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      {/* Connections In -> Hidden */}
      {inYs.map((iy, i) =>
        hidYs.map((hy, j) => (
          <line
            key={`ih-${i}-${j}`}
            x1="78"
            y1={iy}
            x2="178"
            y2={hy}
            stroke={focusLayer === "hidden" ? "#22d3ee" : "#334155"}
            strokeOpacity={focusLayer === "hidden" ? 0.55 : 0.45}
            strokeWidth="1.2"
          />
        ))
      )}
      {/* Connections Hidden -> Output */}
      {hidYs.map((hy, i) =>
        outYs.map((oy, j) => (
          <line
            key={`ho-${i}-${j}`}
            x1="202"
            y1={hy}
            x2="300"
            y2={oy}
            stroke={focusLayer === "output" ? "#34d399" : "#334155"}
            strokeOpacity={focusLayer === "output" ? 0.65 : 0.45}
            strokeWidth="1.3"
          />
        ))
      )}

      {/* Input nodes */}
      {inYs.map((cy, idx) => (
        <circle
          key={`in-${idx}`}
          cx="68"
          cy={cy}
          r="11"
          fill="#0f172a"
          stroke={focusLayer === "input" ? "#38bdf8" : "#475569"}
          strokeWidth={focusLayer === "input" ? "2.6" : "1.5"}
        />
      ))}
      {/* Hidden nodes */}
      {hidYs.map((cy, idx) => (
        <circle
          key={`hid-${idx}`}
          cx="190"
          cy={cy}
          r="11"
          fill="#0f172a"
          stroke={focusLayer === "hidden" ? "#a855f7" : "#475569"}
          strokeWidth={focusLayer === "hidden" ? "2.6" : "1.5"}
        />
      ))}
      {/* Output nodes */}
      {outYs.map((cy, idx) => (
        <circle
          key={`out-${idx}`}
          cx="312"
          cy={cy}
          r="12"
          fill="#0f172a"
          stroke={focusLayer === "output" ? "#34d399" : "#475569"}
          strokeWidth={focusLayer === "output" ? "2.6" : "1.5"}
        />
      ))}

      <text x="68" y="182" textAnchor="middle" fill={focusLayer === "input" ? "#7dd3fc" : "#94a3b8"} fontSize="9.5" fontFamily="monospace">
        Input (3)
      </text>
      <text x="190" y="182" textAnchor="middle" fill={focusLayer === "hidden" ? "#d8b4fe" : "#94a3b8"} fontSize="9.5" fontFamily="monospace">
        Hidden (4)
      </text>
      <text x="312" y="182" textAnchor="middle" fill={focusLayer === "output" ? "#6ee7b7" : "#94a3b8"} fontSize="9.5" fontFamily="monospace">
        Output (2)
      </text>
    </svg>
  );
}

function PredictionSvg({ headKey }) {
  const W = 380;
  const H = 195;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="40" y1="150" x2="345" y2="150" stroke="#475569" strokeWidth="1.5" />
      <line x1="40" y1="30" x2="40" y2="150" stroke="#475569" strokeWidth="1.5" />

      {headKey === "regression" && (
        <>
          <line x1="55" y1="130" x2="325" y2="45" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="240" cy="72" r="5" fill="#f59e0b" />
          <text x={W / 2} y="20" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">
            Linear Output Head: Unbounded y_hat = w^T h + b = +42.8
          </text>
          <text x={W / 2} y="176" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">
            Continuous Range (-Inf, +Inf) | MSE / Huber Loss
          </text>
        </>
      )}

      {headKey === "binary" && (
        <>
          <path d="M 55 142 C 130 140, 160 120, 192 90 C 224 60, 254 40, 330 38" fill="none" stroke="#a855f7" strokeWidth="3" />
          <line x1="40" y1="90" x2="340" y2="90" stroke="#475569" strokeDasharray="4 4" strokeWidth="1.2" />
          <circle cx="238" cy="52" r="5.5" fill="#34d399" />
          <text x={W / 2} y="20" textAnchor="middle" fill="#d8b4fe" fontSize="9.5" fontFamily="monospace">
            Sigmoid Head: p = 0.858 &gt;= 0.50 =&gt; Predict Class 1
          </text>
          <text x={W / 2} y="176" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="monospace">
            Bounded Probability (0, 1) | Binary Cross-Entropy
          </text>
        </>
      )}

      {headKey === "multiclass" && (
        <>
          {/* 3 probability bars */}
          <rect x="85" y="122" width="48" height="28" rx="4" fill="#334155" />
          <rect x="166" y="48" width="48" height="102" rx="4" fill="#34d399" />
          <rect x="247" y="106" width="48" height="44" rx="4" fill="#334155" />
          <text x="109" y="116" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
            0.14
          </text>
          <text x="190" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
            0.66*
          </text>
          <text x="271" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
            0.20
          </text>
          <text x={W / 2} y="20" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
            Softmax Sum = 1.00 | argmax = Class B
          </text>
          <text x={W / 2} y="176" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            Mutually Exclusive Probabilities | Softmax CE
          </text>
        </>
      )}
    </svg>
  );
}

export default function NeuralNetInteractiveStudio({ mode = "neuron" }) {
  const [neuronKey, setNeuronKey] = useState("worked");
  const [layerKey, setLayerKey] = useState("hidden");
  const [forwardStage, setForwardStage] = useState(1);
  const [headKey, setHeadKey] = useState("binary");

  const neuronSpecs = useMemo(
    () => ({
      active: {
        label: "Active Gate (z = +1.70 -> Fires)",
        x1: 2.0,
        x2: 1.0,
        w1: 0.6,
        w2: 0.3,
        b: 0.2,
        z: 1.7,
        verdict: "Strong Positive Excitation (`ReLU = 1.70, Sigmoid = 0.846`)",
        detail: "Weighted dot product `2*(0.6) + 1*(0.3) = 1.50`, shifted by `+0.20` bias yields `z = +1.70` cleanly above firing threshold!"
      },
      suppressed: {
        label: "Suppressed Gate (z = -0.80 -> Zeroed by ReLU)",
        x1: 2.0,
        x2: 3.0,
        w1: 0.2,
        w2: -0.5,
        b: 0.3,
        z: -0.8,
        verdict: "Inhibitory Negative Weight (`w_2 = -0.5`) Suppresses Output!",
        detail: "Notice how `w_2*x_2 = -1.50` overrides excitatory `w_1*x_1 + b = +0.70`, pulling `z = -0.80` -> `ReLU(z) = 0.00` (clean sparsity!)."
      },
      worked: {
        label: "Worked Example 1: x=[2, 3], w=[0.5, -0.4], b=0.7",
        x1: 2.0,
        x2: 3.0,
        w1: 0.5,
        w2: -0.4,
        b: 0.7,
        z: 0.5,
        verdict: "Exact Pre-Activation `z = +0.50` -> `ReLU = 0.50`, `Sigmoid = 0.622`",
        detail: "Trace: `0.5*(2) + (-0.4)*(3) + 0.7 = 1.00 - 1.20 + 0.70 = +0.50`! Changing bias `b = -0.5` would flip `z = -0.70` cleanly!"
      }
    }),
    []
  );

  const layerSpecs = useMemo(
    () => ({
      input: {
        label: "Input Layer (D = 3 Features, 0 Params)",
        verdict: "Pure Data Entry Port (`D` Standardized Features, Zero Weights/Bias!)",
        detail: "Input nodes perform NO learned multiplication or nonlinear activation—they pass standardized feature tensor `X in R^(B x 3)` forward into Layer 1 (`Weights = 0`)."
      },
      hidden: {
        label: "Hidden Layer (H = 4 Neurons, Latent Features)",
        verdict: "Nonlinear Feature Extractor (`W^(1): 4x3 = 12 weights + 4 biases = 16 params`)",
        detail: "Each hidden neuron builds a distinct linear hyperplane rotated into nonlinear space via `ReLU(W^(1)x + b^(1))`—enabling curved / XOR boundaries impossible for linear models!"
      },
      output: {
        label: "Output Layer (K = 2 Heads, Task Predictions)",
        verdict: "Task Readout Layer (`W^(2): 2x4 = 8 weights + 2 biases = 10 params`)",
        detail: "Combines 4 hidden representations (`Total network = 16 + 10 = 26 params!`) into final target predictions matching task type (`Identity / Sigmoid / Softmax`)."
      }
    }),
    []
  );

  const forwardStages = useMemo(
    () => [
      {
        stage: "Stage 0: Input Tensor x",
        title: "Raw Standardized Input Features `[x_1, x_2] = [1.0, 2.0]`",
        math: "`x = [1.0, 2.0]^T` (`shape (2,)`) | `W^(1) = [[1.0, -0.5], [0.5, 1.0]]`, `b^(1) = [-0.2, -3.0]`",
        note: "Input matrix enters Hidden Layer 1 concurrently in one vectorized BLAS pass."
      },
      {
        stage: "Stage 1: Hidden Linear Sum z^(1)",
        title: "Affine Matrix Multiplication `z^(1) = W^(1) x + b^(1)`",
        math: "`z_1^(1) = 1.0(1) - 0.5(2) - 0.2 = -0.20`  |  `z_2^(1) = 0.5(1) + 1.0(2) - 3.0 = -0.50`? Wait—let's shift `b_1 = +0.5`: `z_1^(1) = +0.50`, `z_2^(1) = 0.5(1)+1.0(2)-3.0 = -0.50`!",
        note: "Neuron 1 sits positive (`+0.50`) while Neuron 2 sits negative (`-0.50`)—ready to split selectively at ReLU!"
      },
      {
        stage: "Stage 2: Hidden ReLU a^(1)",
        title: "Element-Wise Nonlinear Gate `a^(1) = ReLU(z^(1))`",
        math: "`a^(1) = [max(0, +0.50), max(0, -0.50)] = [0.50, 0.00]`!",
        note: "Without ReLU clamping Neuron 2 to `0.00`, stacking layers would collapse identically into single linear matrix multiplication!"
      },
      {
        stage: "Stage 3: Output Head y_hat",
        title: "Output Weighted Sum & Sigmoid Prediction (`w^(2) = [2.0, -1.0], b^(2) = 0.0`)",
        math: "`z^(2) = 2.0*(0.50) + (-1.0)*(0.00) + 0.0 = +1.00`  =>  `y_hat = sigma(1.00) = 0.7311` (`Predict Class 1!`)!",
        note: "End-to-end forward pass maps `x = [1.0, 2.0]` cleanly through learned hidden feature `[0.50, 0.00]` to calibrated probability `73.1%`!"
      }
    ],
    []
  );

  const cleanForwardStages = useMemo(
    () => [
      {
        stage: "Stage 0: Input Tensor x",
        title: "Standardized Feature Input `x = [1.0, 2.0]^T`",
        math: "`x = [1.0, 2.0]^T` | `W^(1) = [[1.0, -0.5], [0.5, 1.0]]`, `b^(1) = [0.5, -3.0]`",
        note: "Features enter Layer 1 simultaneously for matrix-vector computation `W^(1) @ x + b^(1)`."
      },
      {
        stage: "Stage 1: Hidden Sum z^(1)",
        title: "Hidden Linear Transformation `z^(1) = W^(1) x + b^(1)`",
        math: "`z_1^(1) = 1.0(1) - 0.5(2) + 0.5 = +0.50`  |  `z_2^(1) = 0.5(1) + 1.0(2) - 3.0 = -0.50`",
        note: "Hidden unit 1 produces positive logit `+0.50` while unit 2 produces inhibitory `-0.50`."
      },
      {
        stage: "Stage 2: ReLU Activation a^(1)",
        title: "Non-Linear Feature Gate `a^(1) = max(0, z^(1))`",
        math: "`a^(1) = [max(0, +0.50), max(0, -0.50)] = [0.50, 0.00]`",
        note: "Nonlinearity bends linear hyperplanes—preserving active unit 1 (`0.50`) and silencing unit 2 (`0.00`)."
      },
      {
        stage: "Stage 3: Prediction y_hat",
        title: "Final Readout `y_hat = sigma(w^(2) . a^(1) + b^(2))`",
        math: "`w^(2) = [2.0, -1.0], b^(2) = 0.0` => `z^(2) = 2.0*(0.50) = +1.00` => `y_hat = sigma(1.0) = 0.7311`!",
        note: "Output Sigmoid produces calibrated class probability `73.11% >= 0.50`, classifying input cleanly as Class 1."
      }
    ],
    []
  );

  const headSpecs = useMemo(
    () => ({
      regression: {
        label: "Regression Head (Identity Linear)",
        verdict: "Unbounded Continuous Output (`g(z) = z`) — Houses, Prices, Temps",
        detail: "Never wrap Regression outputs inside Sigmoid or ReLU when targets can exceed `[0, 1]` or go negative (`Sigmoid clamps > 1.0 predictions impossibly!` )."
      },
      binary: {
        label: "Binary Classification Head (Sigmoid + 0.5 Threshold)",
        verdict: "Single Probability `p = sigma(z) in (0, 1)` (`Class 1 iff z >= 0`!)",
        detail: "Notice `p >= 0.5` is strictly equivalent to raw logit `z >= 0` (`threshold can tune cleanly for precision/recall ROC tradeoffs!` )."
      },
      multiclass: {
        label: "Multi-Class Classification Head (3-Class Softmax)",
        verdict: "Normalized Probability Simplex `sum p_k = 1.00` (`e^{z_k} / sum e^{z_j}`)",
        detail: "Assigns probability to every mutually exclusive class cleanly (`argmax p_k == argmax z_k`) and pairs natively with Cross-Entropy loss."
      }
    }),
    []
  );

  const curNeuron = neuronSpecs[neuronKey];
  const curLayer = layerSpecs[layerKey];
  const curFwd = cleanForwardStages[forwardStage];
  const curHead = headSpecs[headKey];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Interactive Neural Anatomy &amp; Forward Pass Studio
          </span>
          <h3 className="text-xl font-bold text-white mt-0.5">
            Live Artificial Neuron, Layer Topology, Forward Propagation &amp; Prediction Heads
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
          Studio Mode: {mode}
        </span>
      </div>

      {mode === "neuron" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(neuronSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setNeuronKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  neuronKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><NeuronSvg spec={curNeuron} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Single Neuron Activation State</div>
                <div className="text-base font-bold text-emerald-300 mt-1">
                  <StudioRichText text={curNeuron.verdict} />
                </div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curNeuron.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "layers" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(layerSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setLayerKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  layerKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><LayersSvg focusLayer={layerKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Layer Function &amp; Parameter Budget</div>
                <div className="text-base font-bold text-cyan-300 mt-1">
                  <StudioRichText text={curLayer.verdict} />
                </div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curLayer.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "forward" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {cleanForwardStages.map((st, idx) => (
              <button
                key={idx}
                onClick={() => setForwardStage(idx)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  forwardStage === idx ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {st.stage}
              </button>
            ))}
          </div>
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="text-sm font-bold text-white">
              <StudioRichText text={curFwd.title} />
            </div>
            <div className="text-xs sm:text-sm text-slate-200 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800">
              <StudioRichText text={curFwd.math} />
            </div>
            <p className="text-xs sm:text-sm text-emerald-300">
              <StudioRichText text={curFwd.note} />
            </p>
          </div>
        </div>
      )}

      {mode === "prediction" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(headSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setHeadKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  headKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><PredictionSvg headKey={headKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Output Head Task Alignment</div>
                <div className="text-base font-bold text-emerald-300 mt-1">
                  <StudioRichText text={curHead.verdict} />
                </div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curHead.detail} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
