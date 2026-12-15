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

function ArchitectureSvg({ archKey }) {
  const W = 380;
  const H = 195;
  const cols =
    archKey === "one_hid"
      ? [
          { x: 75, ys: [55, 98, 141], c: "#38bdf8", label: "In (3)" },
          { x: 190, ys: [38, 78, 118, 158], c: "#a855f7", label: "Hid (4)" },
          { x: 305, ys: [72, 124], c: "#34d399", label: "Out (2)" }
        ]
      : [
          { x: 52, ys: [58, 98, 138], c: "#38bdf8", label: "In (3)" },
          { x: 142, ys: [38, 78, 118, 158], c: "#a855f7", label: "H1 (4)" },
          { x: 236, ys: [55, 98, 141], c: "#22d3ee", label: "H2 (3)" },
          { x: 326, ys: [72, 124], c: "#34d399", label: "Out (2)" }
        ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      {cols.slice(0, -1).map((col, cIdx) => {
        const next = cols[cIdx + 1];
        return col.ys.map((y1, i) =>
          next.ys.map((y2, j) => (
            <line
              key={`e-${cIdx}-${i}-${j}`}
              x1={col.x}
              y1={y1}
              x2={next.x}
              y2={y2}
              stroke="#334155"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
          ))
        );
      })}
      {archKey === "residual" && (
        <>
          <path d="M 142 30 Q 190 8 236 46" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="190" y="16" textAnchor="middle" fill="#fcd34d" fontSize="8.5" fontFamily="monospace">
            Residual Skip +x
          </text>
        </>
      )}
      {cols.map((col, cIdx) => (
        <g key={`col-${cIdx}`}>
          {col.ys.map((cy, idx) => (
            <circle key={`n-${cIdx}-${idx}`} cx={col.x} cy={cy} r="10" fill="#0f172a" stroke={col.c} strokeWidth="2.2" />
          ))}
          <text x={col.x} y="183" textAnchor="middle" fill={col.c} fontSize="9.5" fontFamily="monospace">
            {col.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function PolytopeSvg({ polyKey }) {
  const W = 380;
  const H = 195;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      {/* XOR corners */}
      <circle cx="120" cy="145" r="7" fill="#38bdf8" />
      <circle cx="260" cy="45" r="7" fill="#38bdf8" />
      <circle cx="120" cy="45" r="7" fill="#f43f5e" />
      <circle cx="260" cy="145" r="7" fill="#f43f5e" />

      {polyKey === "single" && (
        <>
          <line x1="75" y1="30" x2="305" y2="160" stroke="#f59e0b" strokeWidth="2.6" strokeDasharray="5 4" />
          <text x={W / 2} y="20" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">
            1 Neuron = 1 Line Cut: Max 75% on Diagonal XOR!
          </text>
        </>
      )}
      {polyKey === "two_relu" && (
        <>
          <line x1="65" y1="115" x2="215" y2="20" stroke="#22d3ee" strokeWidth="2.5" />
          <line x1="165" y1="175" x2="315" y2="80" stroke="#a855f7" strokeWidth="2.5" />
          <text x={W / 2} y="182" textAnchor="middle" fill="#34d399" fontSize="9.5" fontFamily="monospace">
            2 Hidden ReLUs Carve Twin Parallel Hyperplanes -> 100% XOR!
          </text>
        </>
      )}
      {polyKey === "wide_ring" && (
        <>
          <polygon
            points="190,28 272,56 300,98 272,142 190,166 108,142 80,98 108,56"
            fill="#10b981"
            fillOpacity="0.14"
            stroke="#34d399"
            strokeWidth="2.4"
          />
          <text x={W / 2} y="20" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
            8 Hidden ReLUs Assemble Curved 8-Sided Polytope Boundary!
          </text>
        </>
      )}
    </svg>
  );
}

function LossSvg({ lossKey }) {
  const W = 380;
  const H = 195;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="45" y1="155" x2="345" y2="155" stroke="#475569" strokeWidth="1.4" />
      <line x1="45" y1="25" x2="45" y2="155" stroke="#475569" strokeWidth="1.4" />

      {lossKey === "mse" && (
        <>
          <path d="M 65 40 Q 195 260 325 40" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="195" cy="150" r="5" fill="#34d399" />
          <text x={W / 2} y="22" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            Regression MSE / Huber: Continuous Error Bowl
          </text>
          <text x={W / 2} y="178" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
            Linear Output Head (No Sigmoid Clamping!)
          </text>
        </>
      )}
      {lossKey === "bce" && (
        <>
          <path d="M 62 32 C 95 95, 165 135, 325 152" fill="none" stroke="#a855f7" strokeWidth="3" />
          <circle cx="290" cy="148" r="5" fill="#34d399" />
          <text x={W / 2} y="22" textAnchor="middle" fill="#d8b4fe" fontSize="9.5" fontFamily="monospace">
            Binary Cross-Entropy (y=1): Blows Up -> +Inf as p -> 0!
          </text>
          <text x={W / 2} y="178" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">
            dL/dz = (p_hat - y) Cancels Sigmoid Flat Tails Cleanly!
          </text>
        </>
      )}
      {lossKey === "ce" && (
        <>
          <rect x="82" y="130" width="46" height="25" rx="4" fill="#334155" />
          <rect x="167" y="48" width="46" height="107" rx="4" fill="#22d3ee" />
          <rect x="252" y="116" width="46" height="39" rx="4" fill="#334155" />
          <text x="190" y="42" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">
            True Class p=0.69 -> CE=0.37
          </text>
          <text x={W / 2} y="22" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontFamily="monospace">
            Multi-Class Softmax Cross-Entropy: -ln(p_true)
          </text>
          <text x={W / 2} y="178" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
            Regularized J = DataLoss + (lambda / 2) * ||W||_F^2
          </text>
        </>
      )}
    </svg>
  );
}

export default function MLPInteractiveStudio({ mode = "architecture" }) {
  const [archKey, setArchKey] = useState("two_hid");
  const [polyKey, setPolyKey] = useState("two_relu");
  const [fwdStage, setFwdStage] = useState(2);
  const [lossKey, setLossKey] = useState("ce");

  const archSpecs = useMemo(
    () => ({
      one_hid: {
        label: "1-Hidden MLP (3 -> 4 -> 2)",
        verdict: "Depth = 2 Parameterized Layers (`4*3+4 + 2*4+2 = 26 Total Params`)",
        detail: "Universal approximator for moderate curves: `Input (3)` enters `Hidden (4)` with ReLU, feeding `Output (2)`. Zero-weight Input is omitted from depth!"
      },
      two_hid: {
        label: "2-Hidden Deep MLP (3 -> 4 -> 3 -> 2)",
        verdict: "Depth = 3 Parameterized Layers (`16 + 15 + 8 = 39 Total Params`)",
        detail: "Adds compositional hidden stage `H2`: transforms edges/cuts from `H1` into compound abstractions before linear classification readout."
      },
      residual: {
        label: "Residual Deep MLP Block (x + F(x))",
        verdict: "Skip Highway Prevents Deep Vanishing Gradients Across 10–50+ Layers",
        detail: "Adding an identity bypass (`h_out = h + ReLU(W2 ReLU(W1 h))`) lets gradients propagate unhindered to early layers in deep tabular/Transformer MLPs."
      }
    }),
    []
  );

  const polySpecs = useMemo(
    () => ({
      single: {
        label: "0 Hidden / 1 Neuron (Single Linear Cut)",
        verdict: "Capped at 1 Flat Hyperplane -> Fails Non-Linear XOR (`<= 75%`)",
        detail: "No matter which threshold or monotonic activation you attach to ONE neuron, opposite XOR diagonals `[(0,0),(1,1)]` vs `[(0,1),(1,0)]` cannot fit one line."
      },
      two_relu: {
        label: "2 Hidden ReLU Neurons (Dual Cut -> XOR)",
        verdict: "Twin Intersecting Hyperplanes Isolate Diagonal Region at `100%` Accuracy!",
        detail: "Each hidden unit splits a corner (`h1 = ReLU(x1+x2-0.5)` fires >=1; `h2 = ReLU(x1+x2-1.5)` fires ONLY at `[1,1]`), letting output `h1 - 2*h2` solve XOR!"
      },
      wide_ring: {
        label: "8+ Hidden Neurons (Closed Curved Polytope)",
        verdict: "Assembles Bounded Closed Polygon / Smooth Concentric Boundaries!",
        detail: "Combining `H = 8..32` ReLU creases wraps cleanly around circles, moons, and arbitrary non-convex manifolds (`piecewise linear polytopes`!)."
      }
    }),
    []
  );

  const fwdStages = useMemo(
    () => [
      {
        stage: "Stage 0: Input x = [1.0, -1.0]",
        title: "Worked Example 1 (`2 -> 2 (ReLU) -> 2 (Softmax)`): Input Vector Entry",
        math: "`x = [1.0, -1.0]` | `W^(1)_row = [[1.0, 0.5], [-1.0, 1.0]]`, `b^(1) = [0.0, 0.5]`",
        note: "Note columns of `W^(1)_row`: Unit 1 has weights `[1.0, -1.0]`, Unit 2 has `[0.5, 1.0]`!"
      },
      {
        stage: "Stage 1: Hidden Sum z^(1)",
        title: "Hidden Layer Weighted Sums `z^(1) = x @ W^(1)_row + b^(1)`",
        math: "`z_1^(1) = 1(1) + (-1)(-1) + 0.0 = +2.00`  |  `z_2^(1) = 0.5(1) + 1(-1) + 0.5 = 0.00`!",
        note: "Hidden Unit 1 excites strongly (`+2.00`), while Unit 2 lands cleanly on boundary `0.00`."
      },
      {
        stage: "Stage 2: ReLU & Output Logits z^(2)",
        title: "ReLU `a^(1) = [2.00, 0.00]` -> Output Layer `W^(2)_row = [[1.0, -0.5], [2.0, 1.0]], b^(2) = [0.0, 1.0]`",
        math: "`z_1^(2) = 1.0*(2.0) + 2.0*(0.0) + 0.0 = +2.00`  |  `z_2^(2) = -0.5*(2.0) + 1.0*(0.0) + 1.0 = 0.00`!",
        note: "Output logits `[+2.00, 0.00]` enter final Multi-Class Softmax decoder."
      },
      {
        stage: "Stage 3: Softmax & Cross-Entropy",
        title: "Final Multi-Class Probabilities `p_hat = Softmax([2.0, 0.0])`",
        math: "`p_hat = [e^2 / (e^2 + 1), 1 / (e^2 + 1)] = [0.8808, 0.1192]` -> **Predict Class 0 (`88.1%`)!** (`If truth y=0, CE = -ln(0.8808) = 0.1269`)",
        note: "Matches `Topic 8 Lab` (`Worked Example 1`) to 10^-14 precision!"
      }
    ],
    []
  );

  const lossSpecs = useMemo(
    () => ({
      mse: {
        label: "Continuous Loss (MSE / Huber)",
        verdict: "Penalizes Prediction Magnitude Distance `(y_hat - y)^2` Smoothly",
        detail: "Use with Identity Linear output (`no Sigmoid!`). Switch to **Huber** whenever sensor outliers inject quadratic MSE spikes."
      },
      bce: {
        label: "Binary Cross-Entropy (BCEWithLogits)",
        verdict: "Confident Wrong Errors Explode `-ln(p) -> +Inf` With Clean Gradient `(p - y)`!",
        detail: "Avoids Sigmoid + MSE gradient vanishing cleanly; always use numerically safe fused `BCEWithLogits` during training."
      },
      ce: {
        label: "Multi-Class Softmax CE + L2 Regularization",
        verdict: "Total Cost `J = -mean ln(p_true) + (lambda / 2) * sum ||W||_F^2`",
        detail: "Combines negative log-likelihood on winning ground-truth class with Frobenius weight decay (`excluding biases!`) to beat overfitting."
      }
    }),
    []
  );

  const curArch = archSpecs[archKey];
  const curPoly = polySpecs[polyKey];
  const curFwd = fwdStages[fwdStage];
  const curLoss = lossSpecs[lossKey];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Interactive Multilayer Perceptron Studio
          </span>
          <h3 className="text-xl font-bold text-white mt-0.5">
            Live MLP Depth, Non-Linear Polytopes, Multi-Layer Forward Trace &amp; Loss Objectives
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
          Studio Mode: {mode}
        </span>
      </div>

      {mode === "architecture" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(archSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setArchKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  archKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><ArchitectureSvg archKey={archKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Topology Depth &amp; Weight Budget</div>
                <div className="text-base font-bold text-emerald-300 mt-1"><StudioRichText text={curArch.verdict} /></div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curArch.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "polytope" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(polySpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setPolyKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  polyKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><PolytopeSvg polyKey={polyKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Non-Linear Boundary Expressivity</div>
                <div className="text-base font-bold text-cyan-300 mt-1"><StudioRichText text={curPoly.verdict} /></div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curPoly.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "forward" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {fwdStages.map((st, idx) => (
              <button
                key={idx}
                onClick={() => setFwdStage(idx)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  fwdStage === idx ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {st.stage}
              </button>
            ))}
          </div>
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="text-sm font-bold text-white"><StudioRichText text={curFwd.title} /></div>
            <div className="text-xs sm:text-sm text-slate-200 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800">
              <StudioRichText text={curFwd.math} />
            </div>
            <p className="text-xs sm:text-sm text-emerald-300"><StudioRichText text={curFwd.note} /></p>
          </div>
        </div>
      )}

      {mode === "loss" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(lossSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setLossKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  lossKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><LossSvg lossKey={lossKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Loss &amp; Regularization Contract</div>
                <div className="text-base font-bold text-emerald-300 mt-1"><StudioRichText text={curLoss.verdict} /></div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curLoss.detail} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
