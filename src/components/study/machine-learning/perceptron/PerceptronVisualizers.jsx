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

// ---------- Mode 1: Interactive 2-Input Perceptron Gate & Half-Space Lab ----------
const GATE_PRESETS = {
  AND: { w1: 1.0, w2: 1.0, b: -1.5, targets: [0, 0, 0, 1] },
  OR: { w1: 1.0, w2: 1.0, b: -0.5, targets: [0, 1, 1, 1] },
  NAND: { w1: -1.0, w2: -1.0, b: 1.5, targets: [1, 1, 1, 0] },
  XOR: { w1: 1.0, w2: 1.0, b: -0.5, targets: [0, 1, 1, 0] }
};

const GATE_INPUTS = [
  { label: "(0, 0)", x1: 0, x2: 0 },
  { label: "(0, 1)", x1: 0, x2: 1 },
  { label: "(1, 0)", x1: 1, x2: 0 },
  { label: "(1, 1)", x1: 1, x2: 1 }
];

function GatePerceptronStudio() {
  const [presetName, setPresetName] = useState("AND");
  const [w1, setW1] = useState(1.0);
  const [w2, setW2] = useState(1.0);
  const [b, setB] = useState(-1.5);
  const [bipolar, setBipolar] = useState(false);

  const applyPreset = (name) => {
    const p = GATE_PRESETS[name];
    setPresetName(name);
    setW1(p.w1);
    setW2(p.w2);
    setB(p.b);
  };

  const rows = GATE_INPUTS.map((pt, idx) => {
    const z = w1 * pt.x1 + w2 * pt.x2 + b;
    const rawStep = z >= 0 ? 1 : 0;
    const targetRaw = GATE_PRESETS[presetName].targets[idx];
    const pred = bipolar ? (z >= 0 ? 1 : -1) : rawStep;
    const target = bipolar ? (targetRaw === 1 ? 1 : -1) : targetRaw;
    return { ...pt, z, pred, target, match: pred === target };
  });

  const correctCount = rows.filter((r) => r.match).length;

  // Map data coordinates [-0.4 .. 1.4] onto SVG [25 .. 225]
  const toSvgX = (x) => 45 + x * 140;
  const toSvgY = (y) => 175 - y * 130;

  let lineCoords = null;
  if (Math.abs(w2) > 1e-4) {
    const xA = -0.35;
    const xB = 1.35;
    const yA = -(w1 * xA + b) / w2;
    const yB = -(w1 * xB + b) / w2;
    lineCoords = { x1: toSvgX(xA), y1: toSvgY(yA), x2: toSvgX(xB), y2: toSvgY(yB) };
  } else if (Math.abs(w1) > 1e-4) {
    const xConst = -b / w1;
    lineCoords = { x1: toSvgX(xConst), y1: 10, x2: toSvgX(xConst), y2: 205 };
  }

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(GATE_PRESETS).map((name) => (
            <button
              key={name}
              onClick={() => applyPreset(name)}
              className={clsx(
                "px-3 py-1 rounded-lg border font-bold cursor-pointer transition",
                presetName === name
                  ? "bg-indigo-600 border-indigo-400 text-white"
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
              )}
            >
              {name} Gate
            </button>
          ))}
        </div>

        <button
          onClick={() => setBipolar((v) => !v)}
          className="px-3 py-1 rounded-lg border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 font-bold cursor-pointer"
        >
          Activation: {bipolar ? "Bipolar {-1, +1}" : "Heaviside {0, 1}"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
        <label className="flex items-center gap-2">
          <span className="font-mono text-cyan-300 font-bold w-14">w1={w1.toFixed(1)}</span>
          <input
            type="range"
            min="-2.5"
            max="2.5"
            step="0.5"
            value={w1}
            onChange={(e) => setW1(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-mono text-cyan-300 font-bold w-14">w2={w2.toFixed(1)}</span>
          <input
            type="range"
            min="-2.5"
            max="2.5"
            step="0.5"
            value={w2}
            onChange={(e) => setW2(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="font-mono text-amber-300 font-bold w-14">b={b.toFixed(1)}</span>
          <input
            type="range"
            min="-3.0"
            max="3.0"
            step="0.5"
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 p-3 rounded-2xl bg-slate-950 border border-slate-800">
          <svg viewBox="0 0 250 215" className="w-full h-52">
            <rect x="4" y="4" width="242" height="207" rx="10" fill="#0f172a" stroke="#1e293b" />
            <line x1="45" y1="20" x2="45" y2="195" stroke="#334155" strokeWidth="1" />
            <line x1="25" y1="175" x2="225" y2="175" stroke="#334155" strokeWidth="1" />
            {lineCoords && (
              <line
                x1={lineCoords.x1}
                y1={lineCoords.y1}
                x2={lineCoords.x2}
                y2={lineCoords.y2}
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeDasharray="6 3"
              />
            )}
            {rows.map((r) => {
              const cx = toSvgX(r.x1);
              const cy = toSvgY(r.x2);
              const posTarget = r.target === 1;
              return (
                <g key={r.label}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill={posTarget ? "#10b981" : "#f43f5e"}
                    stroke={r.match ? "#ffffff" : "#f59e0b"}
                    strokeWidth={r.match ? "1.5" : "2.5"}
                  />
                  <text x={cx + 11} y={cy + 3} fill="#e2e8f0" fontSize="9" fontWeight="bold">
                    {r.label} → y={r.target} (ŷ={r.pred})
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="text-[11px] text-center text-slate-400 mt-1">
            Line: {w1.toFixed(1)}·x₁ + {w2.toFixed(1)}·x₂ + ({b.toFixed(1)}) = 0
          </div>
        </div>

        <div className="md:col-span-6 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] uppercase text-slate-400 font-bold">Gate Accuracy</div>
              <div className="text-base font-extrabold text-white mt-0.5">
                {correctCount}/4 Matches ({Math.round((correctCount / 4) * 100)}%)
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[10px] uppercase text-slate-400 font-bold">Linear Status</div>
              <div
                className={clsx(
                  "text-sm font-extrabold mt-0.5",
                  presetName === "XOR" ? "text-rose-400" : "text-emerald-400"
                )}
              >
                {presetName === "XOR" ? "Non-Separable (Max 3/4)" : "Linearly Separable"}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px]">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-1">(x₁, x₂)</th>
                  <th className="py-1">z = w·x+b</th>
                  <th className="py-1">Target y</th>
                  <th className="py-1">Pred ŷ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {rows.map((r) => (
                  <tr key={r.label}>
                    <td className="py-1 text-white">{r.label}</td>
                    <td className="py-1 text-cyan-300">{r.z.toFixed(2)}</td>
                    <td className="py-1 text-slate-300">{r.target}</td>
                    <td className={clsx("py-1 font-bold", r.match ? "text-emerald-400" : "text-rose-400")}>
                      {r.pred} {r.match ? "✓" : "✕"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 2: Interactive Perceptron Learning Rule Update Trace ----------
const UPDATE_STEPS = [
  {
    step: "Step 0: Zero Init",
    eta: 0.2,
    sample: "Initial State (before seeing samples)",
    w: [0.0, 0.0],
    b: 0.0,
    z: null,
    yhat: null,
    target: null,
    desc: "Start weights cleanly at **w = [0.0, 0.0]**, bias **b = 0.0**, learning rate `η = 0.2`."
  },
  {
    step: "Step 1: x=(0,0), y=0",
    eta: 0.2,
    sample: "x=(0, 0), Target y=0",
    w: [0.0, 0.0],
    b: -0.2,
    z: 0.0,
    yhat: 1,
    target: 0,
    desc: "`z = 0*0 + 0*0 + 0 = 0.0 >= 0` predicts `ŷ = 1` (Wrong vs `y = 0`, error `e = -1`!). Update `b <- 0 + 0.2*(-1) = -0.2` (`weights stay [0, 0]` since `x = [0, 0]`)."
  },
  {
    step: "Step 2: x=(1,1), y=1",
    eta: 0.2,
    sample: "x=(1, 1), Target y=1",
    w: [0.2, 0.2],
    b: 0.0,
    z: -0.2,
    yhat: 0,
    target: 1,
    desc: "`z = 0 - 0.2 = -0.2 < 0` predicts `ŷ = 0` (Wrong vs `y = 1`, error `e = +1`!). Update `w <- [0.2, 0.2]` and `b <- -0.2 + 0.2 = 0.0`."
  },
  {
    step: "Step 3: Converged OR Weights",
    eta: 0.2,
    sample: "After Epoch Convergence on OR Gate",
    w: [0.2, 0.2],
    b: -0.2,
    z: 0.2,
    yhat: 1,
    target: 1,
    desc: "With `w = [0.2, 0.2]`, `b = -0.2`: `(0,0) -> z=-0.2 (0)`, `(0,1) -> 0.0 (1)`, `(1,0) -> 0.0 (1)`, `(1,1) -> +0.2 (1)`! **Error = 0 across all 4 points — Training Halts!**"
  }
];

function WeightUpdateStudio() {
  const [stIdx, setStIdx] = useState(1);
  const cur = UPDATE_STEPS[stIdx];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {UPDATE_STEPS.map((s, i) => (
          <button
            key={s.step}
            onClick={() => setStIdx(i)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              stIdx === i
                ? "bg-indigo-600 text-white border-indigo-400"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800"
            )}
          >
            {s.step}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[11px] uppercase font-bold text-amber-300">Live Parameter Vector</div>
          <div className="font-mono text-sm text-cyan-300">
            w = [{cur.w[0].toFixed(1)}, {cur.w[1].toFixed(1)}] &nbsp;|&nbsp; b = {cur.b.toFixed(1)}
          </div>
          <div className="text-[11px] text-slate-400">Learning Rate η = {cur.eta}</div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-[11px] text-emerald-300">
            w_new = w_old + η · (y − ŷ) · x
            <br />
            b_new = b_old + η · (y − ŷ)
          </div>
        </div>

        <div className="md:col-span-7 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
          <div className="text-[11px] uppercase font-bold text-cyan-400">{cur.sample}</div>
          <p className="text-slate-200 leading-relaxed">
            <StudioRichText text={cur.desc} />
          </p>
          {cur.z !== null && (
            <div className="font-mono text-[11px] text-indigo-300 pt-1">
              Error e = (y − ŷ) = {cur.target - cur.yhat} &nbsp;→&nbsp; Rule Triggers Only When e ≠ 0!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Mode 3: Linear Separability & Minsky–Papert XOR Stress Inspector ----------
const BOUNDARY_CASES = {
  and_or: {
    label: "1. AND / OR Logic & Clean Linear Clouds",
    geometry: "Positive and negative classes occupy disjoint open half-spaces separated by margin γ > 0.",
    singleLayerResult: "CONVERGES IN FINITE UPDATES — Novikoff's Theorem guarantees convergence in at most (R / γ)² mistake steps!",
    fix: "Single-layer Perceptron reaches 100% training accuracy."
  },
  margin: {
    label: "2. Tight Narrow Margin Separation (Small γ)",
    geometry: "Classes remain linearly separable, yet points crowd razor-close around the separating line (tiny margin γ).",
    singleLayerResult: "SLOW ZIG-ZAG CONVERGENCE — Mistake upper bound (R / γ)² grows quadratically as margin γ shrinks; boundary lacks max-margin guarantee!",
    fix: "Prefer **Linear SVM / Logistic Regression with L2** when maximum margin generalization matters."
  },
  xor: {
    label: "3. Non-Linearly Separable XOR Parity",
    geometry: "(0,0)->0, (1,1)->0 sit on opposite corners from (0,1)->1, (1,0)->1.",
    singleLayerResult: "FAILS FOREVER (CYCLES INFINITELY) — No single straight line can separate diagonal pairs; Perceptron weights oscillate endlessly!",
    fix: "Stack **2+ Layers with Non-Linear Activation (MLP / ReLU / Sigmoid)** or explicit quadratic feature map `x1·x2`."
  }
};

function BoundarySeparabilityStudio() {
  const [bKey, setBKey] = useState("and_or");
  const cur = BOUNDARY_CASES[bKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(BOUNDARY_CASES).map(([k, val]) => (
          <button
            key={k}
            onClick={() => setBKey(k)}
            className={clsx(
              "px-3 py-1.5 rounded-lg border font-bold cursor-pointer transition",
              bKey === k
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
          <div className="text-[11px] uppercase font-bold text-cyan-300">Feature-Space Geometry</div>
          <p className="text-slate-200 leading-relaxed">
            <StudioRichText text={cur.geometry} />
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
          <div className="text-[11px] uppercase font-bold text-amber-300">Single-Layer Perceptron Behavior</div>
          <p className="text-slate-200 leading-relaxed">
            <StudioRichText text={cur.singleLayerResult} />
          </p>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-700/40 font-bold text-emerald-300">
        Verdict &amp; Solution: <StudioRichText text={cur.fix} />
      </div>
    </div>
  );
}

// ---------- Mode 4: Worked Examples & Numerical Computation Drills ----------
const WORKED_PERCEPTRON_DRILLS = {
  classify: {
    label: "Worked Ex 1: Weighted Sum & Threshold Classification",
    setup: "w = [0.6, -0.8], b = 0.2, x = [2.0, 1.5], Heaviside step φ(z) = 1 if z >= 0 else 0.",
    trace:
      "Compute dot product `w · x = (0.6)(2.0) + (-0.8)(1.5) = 1.2 - 1.2 = 0.0`. Add bias `z = 0.0 + 0.2 = +0.2`. Since `z = 0.2 >= 0`, Perceptron fires **ŷ = 1** (`boundary sits at 0.6x₁ - 0.8x₂ + 0.2 = 0`).",
    takeaway: "Notice `w · x = 0` alone sits on the origin hyperplane before adding bias `b` shifts it cleanly to `+0.2`!"
  },
  update: {
    label: "Worked Ex 2: Misclassification Update Δw & Δb",
    setup: "Current w = [0.5, -0.3], b = 0.1, x = [2.0, 4.0], true y = 1, η = 0.25.",
    trace:
      "`z = (0.5)(2.0) + (-0.3)(4.0) + 0.1 = 1.0 - 1.2 + 0.1 = -0.1 < 0` → `ŷ = 0` (wrong!). Error `e = y - ŷ = +1`. New weights: `w₁ = 0.5 + 0.25(1)(2.0) = 1.0`, `w₂ = -0.3 + 0.25(1)(4.0) = +0.7`, `b = 0.1 + 0.25(1) = +0.35`. Re-test same x: `z_new = 1.0(2) + 0.7(4) + 0.35 = +5.15 >= 0` → Corrected!",
    takeaway: "Positive error `e = +1` shifts `z` by `+η(||x||² + 1)` cleanly toward the positive half-space!"
  },
  bias_trick: {
    label: "Numerical Trap: Augmented Bias x₀ = 1 Convention",
    setup: "Verify `w = [b, w₁, w₂]` dotted with `x_aug = [1, x₁, x₂]` vs explicit bias.",
    trace:
      "Explicit: `z = w₁x₁ + w₂x₂ + b`. Augmented: `w_aug · x_aug = b·1 + w₁x₁ + w₂x₂` — mathematically IDENTICAL! Also note: `w_0` (`bias weight`) updates by `η · e · 1 = η · e` cleanly alongside all feature weights!",
    takeaway: "Never forget `x₀ = +1` when applying uniform vector update `w_aug += η * e * x_aug` in matrix code!"
  }
};

function WorkedPerceptronStudio() {
  const [wKey, setWKey] = useState("classify");
  const cur = WORKED_PERCEPTRON_DRILLS[wKey];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {Object.entries(WORKED_PERCEPTRON_DRILLS).map(([k, val]) => (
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

export default function PerceptronInteractiveStudio({ mode = "gate" }) {
  if (mode === "update") return <WeightUpdateStudio />;
  if (mode === "boundary") return <BoundarySeparabilityStudio />;
  if (mode === "worked") return <WorkedPerceptronStudio />;
  return <GatePerceptronStudio />;
}
