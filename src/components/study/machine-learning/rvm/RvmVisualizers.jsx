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

// 1. ARD Alpha-Pruning Lifecycle Explorer ("ard")
const ARD_STAGES = [
  {
    id: "iter0",
    label: "Iter 0: Full Dense Basis (10 Candidates)",
    activeVectors: 10,
    prunedCount: 0,
    svmCount: 9,
    bars: [
      { id: "x1 (Core +1 Prototype)", w: 1.45, alpha: "1.0", status: "Active" },
      { id: "x2 (Borderline +1)", w: 0.62, alpha: "1.0", status: "Active" },
      { id: "x3 (Redundant Interior)", w: 0.41, alpha: "1.0", status: "Active" },
      { id: "x4 (Noisy Fringe)", w: 0.38, alpha: "1.0", status: "Active" },
      { id: "x5 (Core -1 Prototype)", w: -1.52, alpha: "1.0", status: "Active" },
      { id: "x6 (Borderline -1)", w: -0.55, alpha: "1.0", status: "Active" }
    ],
    diagnosis:
      "At initialization (`alpha_i = 1.0` everywhere), RVM places one Gaussian basis centered on ALL `N = 10` training rows cleanly — zero pruning yet!"
  },
  {
    id: "iter5",
    label: "Iter 5: Marginal Likelihood Evidence Update",
    activeVectors: 6,
    prunedCount: 4,
    svmCount: 9,
    bars: [
      { id: "x1 (Core +1 Prototype)", w: 2.18, alpha: "0.24", status: "Retained" },
      { id: "x2 (Borderline +1)", w: 0.14, alpha: "42.5", status: "Shrinking" },
      { id: "x3 (Redundant Interior)", w: 0.01, alpha: "1840", status: "Pruned" },
      { id: "x4 (Noisy Fringe)", w: 0.0, alpha: "1e9", status: "Pruned" },
      { id: "x5 (Core -1 Prototype)", w: -2.25, alpha: "0.21", status: "Retained" },
      { id: "x6 (Borderline -1)", w: -0.09, alpha: "88.0", status: "Shrinking" }
    ],
    diagnosis:
      "Type-II Evidence Maximization rewards removing redundant bases (`Occam factor`): `alpha_3, alpha_4` spike sharply toward infinity, snapping weights to zero!"
  },
  {
    id: "converged",
    label: "Converged: Ultra-Sparse Prototypes Only (2–3 RVs!)",
    activeVectors: 2,
    prunedCount: 8,
    svmCount: 9,
    bars: [
      { id: "x1 (Core +1 Prototype)", w: 3.12, alpha: "0.10", status: "Relevance Vector" },
      { id: "x2 (Borderline +1)", w: 0.0, alpha: "inf", status: "Pruned (w=0)" },
      { id: "x3 (Redundant Interior)", w: 0.0, alpha: "inf", status: "Pruned (w=0)" },
      { id: "x4 (Noisy Fringe)", w: 0.0, alpha: "inf", status: "Pruned (w=0)" },
      { id: "x5 (Core -1 Prototype)", w: -3.05, alpha: "0.11", status: "Relevance Vector" },
      { id: "x6 (Borderline -1)", w: 0.0, alpha: "inf", status: "Pruned (w=0)" }
    ],
    diagnosis:
      "Notice the magic! Whereas SVM kept **9 borderline Support Vectors** along the margin edge, RVM discarded the noisy edges (`alpha -> inf`) and preserved strictly **2 prototypical cluster anchors** (`4.5x` faster test inference!)."
  }
];

// 2. Probabilistic Classification & Regression Predictive Uncertainty Explorer ("prob")
const PROB_PRESETS = [
  {
    id: "cls",
    label: "RVM Classification: Calibrated Posterior P(y=1|x)",
    badge: "Laplace Approximation + Logistic Sigmoid",
    metrics: [
      { label: "Output Type", val: "P(y=1|x) in (0,1)", color: "text-emerald-400" },
      { label: "Uncertain Query Zone", val: "P ~ 0.50 (Soft)", color: "text-amber-300" },
      { label: "Active Prototypes", val: "3 Relevance Vectors", color: "text-cyan-300" }
    ],
    summary:
      "Unlike SVM's deterministic margin signs (`needs post-hoc Platt CV`), RVM integrates Laplace Gaussian posterior variance natively so `P(y=1|x)` reflects BOTH distance from prototype centers AND local epistemic uncertainty!"
  },
  {
    id: "reg",
    label: "RVM Regression: Mean y(x*) ± Error Bars sigma(x*)",
    badge: "Full Gaussian Predictive Distribution N(mu*, sigma*^2)",
    metrics: [
      { label: "Near Training Cluster", val: "Tight (±0.15 std)", color: "text-emerald-400" },
      { label: "Inside Empty Gap", val: "Widens Smoothly", color: "text-amber-300" },
      { label: "Basis Count Retained", val: "4 of 40 Rows", color: "text-cyan-300" }
    ],
    summary:
      "Whereas SVR outputs strictly one flat point prediction `y_hat` inside an `epsilon`-tube, **RVM Regression** yields full error bars `mu(x*) ± 2 sigma(x*)` — shrinking tightly near data and expanding cleanly in unexplored voids!"
  },
  {
    id: "oob",
    label: "Out-of-Distribution (`x_new = +12.0` Far Away)",
    badge: "Epistemic Humility vs. Overconfident Walls",
    metrics: [
      { label: "RBF Kernel Sum", val: "Decays -> 0.0", color: "text-cyan-300" },
      { label: "Posterior Weight Var", val: "Dominates sigma*^2", color: "text-rose-300" },
      { label: "Calibrated Outcome", val: "Honest ~0.50 Uncertainty", color: "text-emerald-400" }
    ],
    summary:
      "Far outside observed clusters, RVM honestly signals high predictive variance (`preventing blind 99.9% overconfident extrapolations`!)."
  }
];

// 3. RVM vs SVM Head-to-Head Explorer ("compare")
const COMPARE_AXES = [
  {
    id: "sparsity",
    label: "Sparsity & Inference Speed",
    rvm: "Ultra-sparse (`typically 2%–10%` of N)! Retains prototypical cluster anchors (`far fewer vectors than SVM`), cutting edge-device inference latency 5x–15x.",
    svm: "Moderate sparsity (`typically 15%–45%` of N). Support Vector count grows linearly with data size `N` whenever class boundaries overlap noisily.",
    winner: "RVM (Noticeably Fewer Stored Vectors & Faster Test Predictions!)"
  },
  {
    id: "probs",
    label: "Probabilities & Error Bars",
    rvm: "Natively Bayesian! Directly yields calibrated class probabilities `P(y=1|x)` and regression predictive variance error bars `sigma*(x)` cleanly from posterior Covariance.",
    svm: "Purely deterministic boundary distances `w^T x + b` (`no error bars natively`; requires post-hoc cross-validated Platt Scaling `probability=True`).",
    winner: "RVM (True Posterior Uncertainty Quantification Out-of-the-Box!)"
  },
  {
    id: "kernels",
    label: "Mercer Kernel & CV Tuning",
    rvm: "Accepts **ANY arbitrary basis matrix Phi** (`no Mercer Positive-Semidefiniteness required!`), and learns hyperparameter precision & noise `sigma^2` **automatically without tuning `C` or `epsilon`!**",
    svm: "Strictly requires **Mercer Symmetric PSD kernels** (`else dual QP breaks!`) AND relies heavily on CV grid search over `(C, gamma)` or `(C, epsilon)`.",
    winner: "RVM (Arbitrary Non-Mercer Bases + Automatic Marginal-Likelihood C-Free Tuning!)"
  },
  {
    id: "training",
    label: "Training Speed & Convexity Trade-Off",
    rvm: "Expectation-Maximization / Sequential sparse updates take **`O(M^3)` (`or O(N^3)` worst-case matrix inversions initially)** and are **non-convex in `alpha`** (`sensitive to local marginal maxima`!).",
    svm: "Strictly **convex quadratic programming (`SMO / LIBLINEAR`)** with guaranteed single global optimum and fast `O(N)` scaling via `LinearSVC`!",
    winner: "SVM Wins Training Reliability & Massive Scale (`Single Global Convex Optimum!`)."
  }
];

// 4. Worked Walkthrough Explorer ("worked")
const WORKED_RVM = [
  {
    id: "w1",
    label: "Worked Ex 1: ARD Weight Pruning Step",
    heading: "Worked Ex 1: Computing One EM Type-II Precision Update (`alpha_j^new`)",
    steps: [
      "Suppose after computing Laplace posterior covariance `Sigma` and mean weights `mu`, candidate basis `j = 2` sits redundant: **`mu_2 = 0.05`**, **`alpha_2^old = 10.0`**, and posterior diagonal variance **`Sigma_22 = 0.095`**.",
      "Compute MacKay effective well-determinedness parameter **`gamma_2 = 1 - alpha_2^old * Sigma_22 = 1 - 10.0 * 0.095 = 0.05`** (`tiny < 1 means data scarcely informs w_2!`).",
      "Evaluate Type-II Evidence precision update: **`alpha_2^new = gamma_2 / (mu_2)^2 = 0.05 / (0.05)^2 = 0.05 / 0.0025 = 20.0`** (`doubles cleanly toward infinity!`).",
      "Across subsequent EM cycles as `mu_2 -> 0`, **`alpha_2 -> infinity`** (`> threshold 1e9`) -> prune column `Phi[:, 2]` permanently (`w_2 = 0.0`, freeing both RAM and compute!)."
    ],
    takeaway:
      "MacKay's update acts like an automatic evolutionary filter: useful anchors keep `gamma_j ~ 1` (`moderate alpha`), while overlapping duplicates double `alpha -> infinity` until deleted!"
  },
  {
    id: "w2",
    label: "Worked Ex 2: Conceptual RVM Classification",
    heading: "Worked Ex 2: Evaluating Predictive Probability `P(y = 1 | x_new)`",
    steps: [
      "After pruning `N = 20` training points cleanly down to strictly **2 Relevance Vectors**: `x_A = (+2, +2)` (`w_A = +3.0`) and `x_B = (-2, -2)` (`w_B = -3.0`) plus bias `w_0 = 0.0` (`using RBF gamma = 0.25`).",
      "Given unseen query **`x_new = (1, 2)`**: compute similarity strictly to those 2 RVs (`skipping the 18 pruned points completely!`): `K_A = exp(-0.25 * ((1-2)^2 + (2-2)^2)) = exp(-0.25) = 0.7788`; `K_B = exp(-0.25 * (9 + 16)) = exp(-6.25) = 0.0019`.",
      "Compute logit activation: **`a(x_new) = 3.0*(0.7788) - 3.0*(0.0019) + 0 = +2.3307`**.",
      "Map through sigmoid **`sigma(2.3307) = 1 / (1 + exp(-2.3307)) = 0.9114` (`91.1%` Class `+1` probability**, softening slightly further when integrating Laplace variance!)."
    ],
    takeaway:
      "Notice RVM retains central cluster exemplars (`(2, 2)` and `(-2, -2)`), computing calibrated `91.1%` in 2 kernel calls instead of 8+!"
  },
  {
    id: "w3",
    label: "Comparison Drill: 100-Pt Overlapping Two-Moons",
    heading: "Comparison Exercise: Why SVM Kept 28 SVs Where RVM Kept 5 RVs",
    steps: [
      "On `100` noisy Two-Moons points (`25%` overlap along curved crescent cusp), soft **RBF SVM** promotes almost every single borderline overlapping dot to `alpha_i = C` (`28 Support Vectors`!).",
      "**RVM Classifier (`Tipping 2001`)** prunes redundant borderline duplicates because two overlapping Gaussian kernels share near-collinear shapes, driving `alpha -> infinity` on `95` rows!",
      "Retaining strictly **5 strategically placed Relevance Vectors** (`scoring identical ~96% CV accuracy`) yields **`5.6x` faster inference** AND smooth calibrated probabilities `[0.04 .. 0.98]` without grid-searching `C`!",
      "Trade-off check: RVM fitting took **`0.42s`** (`O(M^3)` Cholesky inversions) vs **`0.006s`** for LIBSVM (`plus RVM requires random restart checks against EM local maxima`)."
    ],
    takeaway:
      "Deploy **SVM** when training scale & guaranteed convex optimum rule; choose **RVM** when ultra-compact edge inference + calibrated uncertainty justify heavier EM fitting!"
  }
];

export default function RvmInteractiveStudio({ mode = "ard" }) {
  const [ardId, setArdId] = useState("converged");
  const [probId, setProbId] = useState("cls");
  const [cmpId, setCmpId] = useState("sparsity");
  const [workedId, setWorkedId] = useState("w1");

  const activeArd = ARD_STAGES.find((s) => s.id === ardId) || ARD_STAGES[2];
  const activeProb = PROB_PRESETS.find((p) => p.id === probId) || PROB_PRESETS[0];
  const activeCmp = COMPARE_AXES.find((c) => c.id === cmpId) || COMPARE_AXES[0];
  const activeWorked = WORKED_RVM.find((w) => w.id === workedId) || WORKED_RVM[0];

  return (
    <div className="space-y-5">
      {mode === "ard" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {ARD_STAGES.map((st) => (
              <button
                key={st.id}
                onClick={() => setArdId(st.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  ardId === st.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Retained RVM Vectors</div>
              <div className="text-lg font-extrabold text-emerald-400 mt-0.5">{activeArd.activeVectors} / 10</div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Pruned (`alpha -&gt; inf`)</div>
              <div className="text-lg font-extrabold text-rose-400 mt-0.5">{activeArd.prunedCount} Zeroed</div>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">Equivalent SVM SVs</div>
              <div className="text-lg font-extrabold text-cyan-300 mt-0.5">{activeArd.svmCount} Vectors</div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2.5">
            {activeArd.bars.map((b) => {
              const pct = Math.min(100, (Math.abs(b.w) / 3.2) * 100);
              const isPruned = b.status.toLowerCase().includes("pruned");
              return (
                <div key={b.id} className="space-y-1 text-xs">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className={clsx("font-bold", isPruned ? "text-slate-500 line-through" : "text-slate-200")}>
                      {b.id}
                    </span>
                    <span className="font-mono text-[11px]">
                      <span className="text-cyan-300">w = {b.w.toFixed(2)}</span>
                      {" | "}
                      <span className={isPruned ? "text-rose-400 font-bold" : "text-amber-300"}>
                        alpha = {b.alpha}
                      </span>
                      {" · "}
                      <span className={isPruned ? "text-rose-400" : "text-emerald-400"}>{b.status}</span>
                    </span>
                  </div>
                  <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div
                      className={clsx(
                        "h-full rounded-full transition-all duration-300",
                        isPruned ? "bg-rose-500/40" : "bg-emerald-500"
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
            <StudioRichText text={activeArd.diagnosis} />
          </div>
        </div>
      )}

      {mode === "prob" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {PROB_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setProbId(p.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  probId === p.id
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
                {activeProb.id === "cls" && (
                  <>
                    {/* Sigmoid posterior probability transition bands */}
                    <path d="M 35 190 C 120 185, 160 55, 265 45" fill="none" stroke="#22d3ee" strokeWidth="2.8" />
                    <line x1="35" y1="118" x2="265" y2="118" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />
                    <circle cx="85" cy="182" r="8" fill="none" stroke="#34d399" strokeWidth="2" />
                    <circle cx="85" cy="182" r="4.5" fill="#fbbf24" />
                    <circle cx="215" cy="52" r="8" fill="none" stroke="#34d399" strokeWidth="2" />
                    <circle cx="215" cy="52" r="4.5" fill="#22d3ee" />
                    <text x="30" y="38" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                      P(y=1|x) Smooth Sigmoid | 2 Prototypes
                    </text>
                  </>
                )}
                {activeProb.id === "reg" && (
                  <>
                    {/* Regression epistemic error band widening in data gaps */}
                    <path
                      d="M 30 95 Q 90 120, 150 65 Q 210 115, 270 50 L 270 165 Q 210 155, 150 150 Q 90 155, 30 175 Z"
                      fill="rgba(34,211,238,0.12)"
                      stroke="#22d3ee"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                    <path d="M 30 135 Q 90 138, 150 108 Q 210 135, 270 108" fill="none" stroke="#34d399" strokeWidth="2.6" />
                    {[
                      [42, 132],
                      [88, 138],
                      [198, 132],
                      [242, 114]
                    ].map(([cx, cy], idx) => (
                      <g key={idx}>
                        <circle cx={cx} cy={cy} r="7.5" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
                        <circle cx={cx} cy={cy} r="4" fill="#22d3ee" />
                      </g>
                    ))}
                    <text x="30" y="38" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                      mu*(x) + Band sigma*(x): Tight at RVs!
                    </text>
                  </>
                )}
                {activeProb.id === "oob" && (
                  <>
                    {/* Out of distribution widening tail */}
                    <path
                      d="M 30 110 L 140 112 Q 210 60, 270 30 L 270 205 Q 210 170, 140 128 L 30 130 Z"
                      fill="rgba(244,63,94,0.16)"
                      stroke="#f43f5e"
                      strokeWidth="1.5"
                    />
                    <line x1="30" y1="120" x2="270" y2="120" stroke="#34d399" strokeWidth="2.5" />
                    <circle cx="85" cy="120" r="8" fill="none" stroke="#34d399" strokeWidth="2" />
                    <circle cx="85" cy="120" r="4.5" fill="#22d3ee" />
                    <text x="28" y="38" fill="#fda4af" fontSize="9.5" fontFamily="monospace">
                      Far Out-of-Sample -&gt; Variance Explodes Honestly!
                    </text>
                  </>
                )}
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 bg-slate-950 border border-indigo-500/30 rounded-xl px-3.5 py-2">
                {activeProb.badge}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeProb.metrics.map((m) => (
                  <div key={m.label} className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <div className="text-[10px] text-slate-400 uppercase font-semibold">{m.label}</div>
                    <div className={clsx("text-xs font-extrabold mt-1", m.color)}>{m.val}</div>
                  </div>
                ))}
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeProb.summary} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "compare" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {COMPARE_AXES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCmpId(c.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  cmpId === c.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 border border-emerald-500/30 rounded-xl p-4 space-y-1.5">
              <div className="text-xs font-bold uppercase text-emerald-400">Relevance Vector Machine (RVM)</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeCmp.rvm} />
              </p>
            </div>
            <div className="bg-slate-950 border border-cyan-500/30 rounded-xl p-4 space-y-1.5">
              <div className="text-xs font-bold uppercase text-cyan-400">Support Vector Machine (SVM)</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <StudioRichText text={activeCmp.svm} />
              </p>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-950 border border-indigo-500/30 text-xs font-semibold text-indigo-300">
            Structural Verdict: <StudioRichText text={activeCmp.winner} />
          </div>
        </div>
      )}

      {mode === "worked" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {WORKED_RVM.map((w) => (
              <button
                key={w.id}
                onClick={() => setWorkedId(w.id)}
                className={clsx(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  workedId === w.id
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-lg"
                    : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
                )}
              >
                {w.label}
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
