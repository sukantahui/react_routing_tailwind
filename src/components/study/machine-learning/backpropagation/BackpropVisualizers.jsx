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

function FlowSvg({ stageKey }) {
  const W = 380;
  const H = 195;
  const isFwd = stageKey === "forward";
  const isErr = stageKey === "error";
  const isBwd = stageKey === "backward";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      {/* Nodes: x -> z1 -> a1 -> z2 -> L */}
      {[
        { x: 48, lbl: "Input x" },
        { x: 122, lbl: "H1 (Z1,A1)" },
        { x: 205, lbl: "Out Z2" },
        { x: 295, lbl: "Loss L" }
      ].map((nd, idx) => (
        <g key={idx}>
          <rect
            x={nd.x - 30}
            y="62"
            width="60"
            height="34"
            rx="8"
            fill="#0f172a"
            stroke={idx === 3 && isErr ? "#f43f5e" : isFwd ? "#38bdf8" : "#334155"}
            strokeWidth={idx === 3 && isErr ? "2.5" : "1.8"}
          />
          <text x={nd.x} y="83" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontFamily="monospace">
            {nd.lbl}
          </text>
        </g>
      ))}

      {/* Forward Arrows (Top) */}
      <line x1="78" y1="72" x2="92" y2="72" stroke={isFwd ? "#22d3ee" : "#475569"} strokeWidth="2.4" />
      <line x1="152" y1="72" x2="175" y2="72" stroke={isFwd ? "#22d3ee" : "#475569"} strokeWidth="2.4" />
      <line x1="235" y1="72" x2="265" y2="72" stroke={isFwd ? "#22d3ee" : "#475569"} strokeWidth="2.4" />
      <text x={W / 2} y="32" textAnchor="middle" fill={isFwd ? "#67e8f9" : "#64748b"} fontSize="9.5" fontFamily="monospace">
        Forward Pass -&gt; Computes Predictions &amp; Caches (A, Z)
      </text>

      {/* Reverse Error Propagation Arrows (Bottom) */}
      <path
        d="M 295 104 L 295 138 L 205 138 L 205 104"
        fill="none"
        stroke={isErr || isBwd ? "#f59e0b" : "#334155"}
        strokeWidth={isErr || isBwd ? "2.6" : "1.5"}
      />
      <path
        d="M 205 138 L 122 138 L 122 104"
        fill="none"
        stroke={isBwd ? "#f43f5e" : "#334155"}
        strokeWidth={isBwd ? "2.6" : "1.5"}
      />
      <text x={W / 2} y="166" textAnchor="middle" fill={isBwd ? "#fda4af" : isErr ? "#fcd34d" : "#64748b"} fontSize="9.5" fontFamily="monospace">
        {isFwd
          ? "Stage 1: Cache Z^(1), A^(1) Right-Along Forward Belt"
          : isErr
          ? "Stage 2: Compute Terminal Blame delta^(L) = y_hat - y"
          : "Stage 3: Propagate delta^(1) = (delta^(2) @ W2.T) * f'(Z1)"}
      </text>
    </svg>
  );
}

function CycleSvg({ cycleIdx }) {
  const W = 380;
  const H = 195;
  const boxes = [
    { x: 98, y: 52, t: "1. ZeroGrad + Fwd", col: "#38bdf8" },
    { x: 282, y: 52, t: "2. Loss Eval L", col: "#a855f7" },
    { x: 282, y: 138, t: "3. Reverse Backprop", col: "#f43f5e" },
    { x: 98, y: 138, t: "4. Sync Weight Step", col: "#34d399" }
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="168" y1="52" x2="212" y2="52" stroke="#475569" strokeWidth="2.2" />
      <line x1="282" y1="74" x2="282" y2="116" stroke="#475569" strokeWidth="2.2" />
      <line x1="212" y1="138" x2="168" y2="138" stroke="#475569" strokeWidth="2.2" />
      <line x1="98" y1="116" x2="98" y2="74" stroke="#475569" strokeWidth="2.2" />

      {boxes.map((b, idx) => (
        <g key={idx}>
          <rect
            x={b.x - 72}
            y={b.y - 20}
            width="144"
            height="40"
            rx="10"
            fill="#0f172a"
            stroke={cycleIdx === idx ? b.col : "#334155"}
            strokeWidth={cycleIdx === idx ? "2.8" : "1.5"}
          />
          <text x={b.x} y={b.y + 4} textAnchor="middle" fill={cycleIdx === idx ? "#ffffff" : "#94a3b8"} fontSize="9.5" fontFamily="monospace">
            {b.t}
          </text>
        </g>
      ))}
      <text x={W / 2} y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
        Epoch Cycle: Freeze Weights Forward -&gt; Accumulate Reverse -&gt; Mutate Together
      </text>
    </svg>
  );
}

export default function BackpropInteractiveStudio({ mode = "chain" }) {
  const [flowKey, setFlowKey] = useState("backward");
  const [chainIdx, setChainIdx] = useState(2);
  const [updKey, setUpdKey] = useState("worked2");
  const [cycleIdx, setCycleIdx] = useState(2);

  const flowSpecs = useMemo(
    () => ({
      forward: {
        label: "Forward Sweep (Compute & Cache A, Z)",
        verdict: "Computes Predictions While Saving Intermediate Tensors `(Z^(l), A^(l-1))`",
        detail: "Without forward-cached inputs `A^(l-1)` and pre-activations `Z^(l)`, Backprop couldn't compute local ReLU slopes `Z > 0` or input factors `A^(l-1).T @ dZ^(l)`!"
      },
      error: {
        label: "Terminal Training Error (delta^(L) = dL/dZ^(L))",
        verdict: "Output Residual `y_hat - y` Sparks Reverse Credit Assignment",
        detail: "Whether MSE, Binary BCE, or Softmax CE, terminal logit gradient simplifies identically to signed residual `(prediction - truth) / B`."
      },
      backward: {
        label: "Reverse Error Propagation (Chain Rule Back to L1)",
        verdict: "Shares Upstream Signal `dZ^(l) = (dZ^(l+1) @ W^(l+1).T) * f'(Z^(l))`!",
        detail: "Crucial Reverse-Mode efficiency: computing Layer 2 error FIRST reuses it cleanly across ALL earlier layers `1` via one transpose multiply—`O(1)` passes instead of `O(P)`!"
      }
    }),
    []
  );

  const chainStages = useMemo(
    () => [
      {
        stage: "Step 0: Forward 1-1-1 Pass",
        title: "Worked Example 1 (`x=2.0 -> w1=0.5, b1=0 -> ReLU -> w2=1.5, b2=0.5`, Target `y=1.0`)",
        math: "`z1 = 0.5*(2) + 0 = 1.0` -> `a1 = ReLU(1.0) = 1.0` -> `y_hat = z2 = 1.5*(1) + 0.5 = 2.0` -> **Loss `L = 0.5*(2.0 - 1.0)^2 = +0.5000`!**",
        note: "Forward values `(x=2, z1=1, a1=1, y_hat=2)` are frozen into memory cache."
      },
      {
        stage: "Step 1: Output Error & L2 Grads",
        title: "Terminal Error `delta2 = dL/dz2` -> `dL/dw2, dL/db2`",
        math: "`delta2 = y_hat - y = 2.0 - 1.0 = +1.0`  |  **`dL/dw2 = delta2 * a1 = +1.0`**  |  **`dL/db2 = delta2 * 1 = +1.0`**!",
        note: "Positive gradients tell optimizer to lower `w2` and `b2` so prediction `2.0` drops toward `1.0`."
      },
      {
        stage: "Step 2: Hidden Blame (Chain Rule)",
        title: "Propagate Error Backward Across `w2` & ReLU Gate",
        math: "`dL/da1 = delta2 * w2 = 1.0 * 1.5 = +1.5`  =>  **`delta1 = dL/dz1 = dL/da1 * ReLU'(1.0) = 1.5 * 1.0 = +1.5`**!",
        note: "If `z1 <= 0`, `ReLU'(z1) == 0` would block all backward error (`Dead ReLU`). Here `z1 = +1.0 > 0` passes `1.5`!"
      },
      {
        stage: "Step 3: Layer 1 Parameter Gradients",
        title: "Multiply Local Sensitivity `delta1 = +1.5` by Cached Inputs",
        math: "**`dL/dw1 = delta1 * x = 1.5 * 2.0 = +3.00`**  |  **`dL/db1 = delta1 * 1 = +1.50`**!",
        note: "Matches Centered Finite-Difference Check `< 1e-11` (`Worked Example 1 & Topic 8 Lab`!)."
      }
    ],
    []
  );

  const updSpecs = useMemo(
    () => ({
      worked2: {
        label: "Worked Example 2 Sync Update (eta = 0.1)",
        verdict: "Simultaneous Update Plunges Loss `0.5000 -> 0.03125` (`-93.75%` in 1 Step!)",
        detail: "`w2 = 1.5 - 0.1*(1.0) = 1.40`, `b2 = 0.5 - 0.1*(1.0) = 0.40`, `w1 = 0.5 - 0.1*(3.0) = 0.20`, `b1 = 0 - 0.1*(1.5) = -0.15` => new `y_hat(2) = 1.4*(0.25) + 0.4 = 0.75`!"
      },
      frozen: {
        label: "Frozen Snapshot Rule (Avoid In-Place Mutations)",
        verdict: "NEVER Overwrite `w2` Before Propagating `delta2 * w2` to Layer 1!",
        detail: "Overwriting `w2` prematurely inside Layer 2 before finishing backward pass corrupts `delta1 = delta2 * w2_stale` (`breaks true chain rule!`). Always finish full backward pass first!"
      },
      decay: {
        label: "Weight vs Bias Update Laws (Skip L2 on Bias)",
        verdict: "`W <- (1 - eta*lam) W - eta * dW`   vs   `b <- b - eta * db`",
        detail: "Weights shrink smoothly via L2 penalty (`+ lam*W` gradient), whereas biases receive strictly `db = sum(delta, axis=0) / B` without shrinkage toward 0."
      }
    }),
    []
  );

  const cycleSpecs = [
    {
      label: "1. Zero Grad + Forward Pass",
      detail: "Clear previous batch accumulators (`zero_grad()`), sweep batch `X` through layers saving `(A^(l-1), Z^(l))` cleanly."
    },
    {
      label: "2. Compute Scalar Training Loss",
      detail: "Evaluate mean empirical loss (`MSE / BCEWithLogits / LogSumExp CE`) plus L2 Frobenius weight regularization."
    },
    {
      label: "3. Reverse Chain-Rule Backprop",
      detail: "Compute `delta^(L) -> dW^(L), db^(L) -> delta^(L-1) -> ... -> dW^(1), db^(1)` in reverse topological order (`with Gradient Clipping if ||g|| > C`!)."
    },
    {
      label: "4. Synchronous Step & Audit",
      detail: "Update ALL weights & biases together using SGD/Momentum/AdamW while checking Validation Loss & Finite-Diff assertions."
    }
  ];

  const curFlow = flowSpecs[flowKey];
  const curChain = chainStages[chainIdx];
  const curUpd = updSpecs[updKey];
  const curCyc = cycleSpecs[cycleIdx];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Interactive Backpropagation &amp; Chain-Rule Engine Studio
          </span>
          <h3 className="text-xl font-bold text-white mt-0.5">
            Reverse Credit Assignment, Worked 1-1-1 Calculus, Sync Weight Updates &amp; Training Cycle
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
          Studio Mode: {mode}
        </span>
      </div>

      {mode === "flow" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(flowSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setFlowKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  flowKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><FlowSvg stageKey={flowKey} /></div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Graph Execution Phase</div>
                <div className="text-base font-bold text-emerald-300 mt-1"><StudioRichText text={curFlow.verdict} /></div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300">
                <StudioRichText text={curFlow.detail} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "chain" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {chainStages.map((st, idx) => (
              <button
                key={idx}
                onClick={() => setChainIdx(idx)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  chainIdx === idx ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {st.stage}
              </button>
            ))}
          </div>
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="text-sm font-bold text-white"><StudioRichText text={curChain.title} /></div>
            <div className="text-xs sm:text-sm text-slate-200 bg-slate-900/90 p-3.5 rounded-xl border border-slate-800">
              <StudioRichText text={curChain.math} />
            </div>
            <p className="text-xs sm:text-sm text-emerald-300"><StudioRichText text={curChain.note} /></p>
          </div>
        </div>
      )}

      {mode === "update" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(updSpecs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setUpdKey(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  updKey === k ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="text-base font-bold text-cyan-300"><StudioRichText text={curUpd.verdict} /></div>
            <p className="text-xs sm:text-sm text-slate-300"><StudioRichText text={curUpd.detail} /></p>
          </div>
        </div>
      )}

      {mode === "cycle" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {cycleSpecs.map((cfg, idx) => (
              <button
                key={idx}
                onClick={() => setCycleIdx(idx)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  cycleIdx === idx ? "bg-indigo-600 text-white border-indigo-400 shadow-lg" : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600"
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-5"><CycleSvg cycleIdx={cycleIdx} /></div>
            <div className="lg:col-span-7 bg-slate-950/85 border border-slate-800 rounded-2xl p-5 space-y-2">
              <div className="text-sm font-bold text-white">{curCyc.label}</div>
              <p className="text-xs sm:text-sm text-slate-300"><StudioRichText text={curCyc.detail} /></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
