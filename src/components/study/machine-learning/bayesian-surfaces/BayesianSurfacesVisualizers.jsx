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

function GaussianCurveSvg({ priorMu, priorSd, likeMu, likeSd, postMu, postSd }) {
  const W = 380;
  const H = 190;
  const toX = (theta) => 35 + ((theta + 4) / 8) * (W - 60);
  const gauss = (x, mu, sd) =>
    Math.exp(-0.5 * Math.pow((x - mu) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI));

  const xs = Array.from({ length: 81 }, (_, i) => -4 + (i * 8) / 80);
  const maxVal = Math.max(
    ...xs.map((x) => Math.max(gauss(x, priorMu, priorSd), gauss(x, likeMu, likeSd), gauss(x, postMu, postSd))),
    0.5
  );
  const toY = (val) => H - 30 - (val / maxVal) * (H - 52);

  const pathFor = (mu, sd) =>
    xs
      .map((x, idx) => `${idx === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(gauss(x, mu, sd)).toFixed(1)}`)
      .join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="35" y1={H - 30} x2={W - 20} y2={H - 30} stroke="#334155" strokeWidth="1.5" />
      <line x1={toX(0)} y1="18" x2={toX(0)} y2={H - 30} stroke="#1e293b" strokeDasharray="3 3" strokeWidth="1" />
      <path d={pathFor(priorMu, priorSd)} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 4" />
      <path d={pathFor(likeMu, likeSd)} fill="none" stroke="#f59e0b" strokeWidth="2.2" />
      <path d={pathFor(postMu, postSd)} fill="none" stroke="#22d3ee" strokeWidth="3" />
      <text x="42" y="20" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
        Gray Dashed: Prior | Amber: Likelihood | Cyan: Posterior
      </text>
      <text x={toX(postMu)} y={H - 12} textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">
        Posterior Mean = {postMu.toFixed(2)} (SD {postSd.toFixed(2)})
      </text>
    </svg>
  );
}

function DecisionRiskSvg({ priorC1, lossFp, lossFn }) {
  const W = 380;
  const H = 190;
  const toX = (x) => 35 + ((x + 4) / 8) * (W - 60);
  const gauss = (x, mu, sd) =>
    Math.exp(-0.5 * Math.pow((x - mu) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI));

  const xs = Array.from({ length: 81 }, (_, i) => -4 + (i * 8) / 80);
  const c0Vals = xs.map((x) => (1 - priorC1) * gauss(x, -1.0, 1.0) * lossFp);
  const c1Vals = xs.map((x) => priorC1 * gauss(x, 1.1, 1.0) * lossFn);
  const maxY = Math.max(...c0Vals, ...c1Vals, 0.25);
  const toY = (v) => H - 30 - (v / maxY) * (H - 54);

  // Solve exact intersection numerically for marker
  let threshX = 0;
  let bestDiff = Infinity;
  for (let x = -3.8; x <= 3.8; x += 0.02) {
    const r0 = (1 - priorC1) * gauss(x, -1.0, 1.0) * lossFp;
    const r1 = priorC1 * gauss(x, 1.1, 1.0) * lossFn;
    if (Math.abs(r0 - r1) < bestDiff) {
      bestDiff = Math.abs(r0 - r1);
      threshX = x;
    }
  }

  const p0 = xs.map((x, i) => `${i === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(c0Vals[i]).toFixed(1)}`).join(" ");
  const p1 = xs.map((x, i) => `${i === 0 ? "M" : "L"}${toX(x).toFixed(1)},${toY(c1Vals[i]).toFixed(1)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="35" y1={H - 30} x2={W - 20} y2={H - 30} stroke="#334155" strokeWidth="1.5" />
      <rect x={toX(threshX)} y="24" width={Math.max(4, W - 25 - toX(threshX))} height={H - 54} fill="rgba(34,211,238,0.08)" />
      <line x1={toX(threshX)} y1="22" x2={toX(threshX)} y2={H - 30} stroke="#34d399" strokeWidth="2.2" strokeDasharray="4 3" />
      <path d={p0} fill="none" stroke="#f59e0b" strokeWidth="2.3" />
      <path d={p1} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
      <text x="40" y="18" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
        Amber: L_FP * P(C0)p(x|C0) | Blue: L_FN * P(C1)p(x|C1)
      </text>
      <text x={toX(threshX)} y={H - 12} textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
        Optimal Threshold x* = {threshX.toFixed(2)}
      </text>
    </svg>
  );
}

function SurfaceGeometrySvg({ modeKey }) {
  const W = 380;
  const H = 195;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto bg-slate-950/90 rounded-2xl border border-slate-800 p-2">
      <line x1="40" y1="168" x2="355" y2="168" stroke="#334155" strokeWidth="1.5" />
      <line x1="40" y1="16" x2="40" y2="168" stroke="#334155" strokeWidth="1.5" />
      {/* Sample points */}
      {[
        [95, 130], [118, 108], [140, 140], [160, 120], [82, 92]
      ].map(([x, y], i) => (
        <circle key={`a-${i}`} cx={x} cy={y} r="5.5" fill="#f59e0b" fillOpacity="0.88" />
      ))}
      {[
        [245, 58], [272, 74], [295, 48], [262, 102], [312, 85]
      ].map(([x, y], i) => (
        <rect key={`b-${i}`} x={x - 5} y={y - 5} width="10" height="10" rx="2" fill="#22d3ee" fillOpacity="0.9" />
      ))}

      {modeKey === "linear_lda" && (
        <>
          <line x1="130" y1="162" x2="265" y2="20" stroke="#34d399" strokeWidth="3" />
          <line x1="196" y1="92" x2="238" y2="132" stroke="#a855f7" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="150" y="20" fill="#34d399" fontSize="10" fontFamily="monospace">
            g(x) = w^T x + b = 0 (Hyperplane)
          </text>
        </>
      )}
      {modeKey === "qda_ellipse" && (
        <>
          <ellipse cx="122" cy="118" rx="68" ry="42" fill="rgba(245,158,11,0.12)" stroke="#34d399" strokeWidth="2.8" />
          <text x="150" y="22" fill="#34d399" fontSize="9.5" fontFamily="monospace">
            QDA Ellipse: x^T A x + b^T x + c = 0
          </text>
        </>
      )}
      {modeKey === "nonlinear_xor" && (
        <>
          <circle cx="285" cy="130" r="5.5" fill="#f59e0b" />
          <rect x="85" y="42" width="10" height="10" rx="2" fill="#22d3ee" />
          <path d="M 62 152 Q 185 110 218 22 M 170 165 Q 245 78 340 46" fill="none" stroke="#34d399" strokeWidth="2.6" strokeDasharray="5 3" />
          <text x="175" y="20" fill="#34d399" fontSize="10" fontFamily="monospace">
            Curved Dual-Fold Boundary (MLP / RBF)
          </text>
        </>
      )}
      {modeKey === "multiclass_voronoi" && (
        <>
          <circle cx="192" cy="100" r="4" fill="#e2e8f0" />
          <line x1="192" y1="100" x2="95" y2="20" stroke="#34d399" strokeWidth="2.4" />
          <line x1="192" y1="100" x2="340" y2="122" stroke="#34d399" strokeWidth="2.4" />
          <line x1="192" y1="100" x2="145" y2="168" stroke="#34d399" strokeWidth="2.4" />
          <text x="58" y="34" fill="#cbd5e1" fontSize="10" fontFamily="monospace">Region C1</text>
          <text x="275" y="34" fill="#22d3ee" fontSize="10" fontFamily="monospace">Region C2</text>
          <text x="245" y="155" fill="#f59e0b" fontSize="10" fontFamily="monospace">Region C3</text>
        </>
      )}
      <text x="295" y="184" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">Feature x_1</text>
      <text x="48" y="26" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">x_2</text>
    </svg>
  );
}

export default function BayesianSurfacesInteractiveStudio({ mode = "bayes_update" }) {
  const [bayesStage, setBayesStage] = useState("post_medium");
  const [likeSample, setLikeSample] = useState("peak_aligned");
  const [riskScenario, setRiskScenario] = useState("cancer_asymmetric");
  const [surfaceKind, setSurfaceKind] = useState("linear_lda");

  const bayesConfigs = useMemo(() => ({
    prior_only: {
      label: "1. Diffuse Prior (N = 0 Seen)",
      priorMu: 0.0, priorSd: 1.4, likeMu: 1.6, likeSd: 1.4, postMu: 0.0, postSd: 1.4,
      verdict: "Zero Likelihood Observations -> Posterior equals Prior",
      math: "tau_post = tau_0 = 0.51 | High Epistemic Uncertainty",
      takeaway: "With **zero training points (`N = 0`)**, predictions stay centered completely at prior belief (`theta_0 = 0.0`) with maximum spread (`SD = 1.40`)."
    },
    post_small: {
      label: "2. Weak Data Pull (N = 3 Samples)",
      priorMu: 0.0, priorSd: 1.4, likeMu: 1.6, likeSd: 0.9, postMu: 1.13, postSd: 0.76,
      verdict: "Shrinkage Compromise Between Prior & Sparse Likelihood",
      math: "mu_post = 1.13 | Precision adds cleanly: 1/var_post = 1/var_0 + 1/var_data",
      takeaway: "Notice why Bayesian learning resists tiny-sample noise: naive `MLE` leaps straight to `1.60`, whereas the **Prior tames it back cleanly to `1.13`**!"
    },
    post_medium: {
      label: "3. Abundant Data Dominance (N = 40 Samples)",
      priorMu: 0.0, priorSd: 1.4, likeMu: 1.6, likeSd: 0.35, postMu: 1.51, postSd: 0.34,
      verdict: "Data Precision Overwhelms Prior Belief Automatically",
      math: "mu_post = 1.51 | Posterior collapses narrowly around MLE",
      takeaway: "As **`N` grows (`tau_data >> tau_0`)**, the Posterior tightens sharply around the Likelihood peak—matching asymptotic frequentist MLE while preserving exact credible bounds!"
    },
    sequential: {
      label: "4. Sequential Batch-by-Batch Update",
      priorMu: 1.13, priorSd: 0.76, likeMu: 1.85, likeSd: 0.48, postMu: 1.64, postSd: 0.41,
      verdict: "Yesterday's Posterior Becomes Today's Exact Prior!",
      math: "P(theta | D1, D2) proportional to P(D2 | theta) * P(theta | D1)",
      takeaway: "Streaming Bayesian models never re-scan old terabytes: **multiplying Batch 2's Likelihood onto Batch 1's Posterior** yields the exact global batch answer!"
    }
  }), []);

  const likeConfigs = useMemo(() => ({
    peak_aligned: {
      label: "Sharp Likelihood Peak (Large N)",
      priorMu: 0.0, priorSd: 1.5, likeMu: 1.5, likeSd: 0.32, postMu: 1.43, postSd: 0.31,
      verdict: "Log-Likelihood Sum Pinpoints Parameter With High Curvature",
      math: "ell(theta) = sum log P(x_i | theta) -> Steep curvature = High Fisher Info",
      takeaway: "**Likelihood `L(theta | D) = P(D | theta)`** varies `theta` while holding data fixed. Large independent datasets sharpen its peak exponentially!"
    },
    flat_ident: {
      label: "Flat Ridge Likelihood (Collinear / Small N)",
      priorMu: 0.0, priorSd: 0.9, likeMu: 1.5, likeSd: 1.8, postMu: 0.30, postSd: 0.80,
      verdict: "MLE Fails On Flat Ridges — Prior Breaks Ambiguity Cleanly",
      math: "Prior stabilizes singular curvature | Matches L2 Ridge shrinkage!",
      takeaway: "Warning: **Likelihood does NOT integrate to `1.0` over `theta`**! When Likelihood stays wide/flat (`underdetermined`), the Prior anchors well-posed weights cleanly."
    },
    outlier_pull: {
      label: "MLE Outlier Fragility vs Regularized Bayes",
      priorMu: 0.2, priorSd: 0.7, likeMu: 2.3, likeSd: 1.25, postMu: 0.70, postSd: 0.61,
      verdict: "Outlier Likelihood Pull Tamed by Informative Prior",
      math: "mu_MAP = (tau_0 mu_0 + tau_L mu_L) / (tau_0 + tau_L)",
      takeaway: "Point-estimate **`MLE` treats noisy rare bursts (`mean = 2.3`) as absolute truth**, whereas Bayesian updating weights reliability by inverse variance!"
    }
  }), []);

  const riskConfigs = useMemo(() => ({
    symmetric_balanced: {
      label: "Standard 0-1 Symmetric Loss (50% Cutoff)",
      priorC1: 0.50, lossFp: 1.0, lossFn: 1.0,
      verdict: "Assign Class C1 whenever P(C1 | x) > 0.50 (Neutral Split)",
      rule: "Symmetric Matrix L(FP) = L(FN) = 1.0 + Equal Priors P(C0)=P(C1)=0.50",
      insight: "Under balanced Priors and symmetric `0-1` misclassification costs, the optimal Bayes decision threshold rests cleanly halfway at **`x* = +0.05`** (`P = 0.50`)."
    },
    cancer_asymmetric: {
      label: "Medical Cancer Screening (FN = 10x Worse)",
      priorC1: 0.15, lossFp: 1.0, lossFn: 10.0,
      verdict: "Trigger Biopsy even when P(Cancer | x) is only 9.1%!",
      rule: "Treat C1 if P(C1 | x) > L_FP / (L_FP + L_FN) = 1 / 11 = 0.0909",
      insight: "Even with a **low disease Prior (`0.15`)**, high False-Negative harm (`L_FN = 10`) pulls the dashed green boundary leftward so borderline patients never go unchecked!"
    },
    spam_conservative: {
      label: "Spam Filter Protection (FP = 5x Worse)",
      priorC1: 0.45, lossFp: 5.0, lossFn: 1.0,
      verdict: "Block Only Above P(Spam | x) > 83.3% (Protect Good Mail!)",
      rule: "Block if P(Spam | x) > 5 / (5 + 1) = 0.8333",
      insight: "Because deleting a real job-offer (`False Positive`) costs **5x more** than letting one spam email pass, the Bayes boundary shifts sharply right (`high confidence needed`!)."
    },
    rare_prior_shift: {
      label: "Rare Fraud Prior Shift (P = 0.04, Symmetric Loss)",
      priorC1: 0.04, lossFp: 1.0, lossFn: 1.0,
      verdict: "Base-Rate Dominance Pushes Cutoff Right Despite Symmetric Loss",
      rule: "P(C0) * p(x|C0) = P(C1) * p(x|C1) -> Requires strong likelihood ratio!",
      insight: "When a class occurs **only `4%` of the time**, symmetric `50%` posterior classification demands overwhelming likelihood evidence (`Bayes factor >= 24`)!"
    }
  }), []);

  const surfaceConfigs = useMemo(() => ({
    linear_lda: {
      label: "Linear Hyperplane (Shared-Sigma LDA / LogReg)",
      eq: "g(x) = w^T x + b = 0   |   Normal vector w points straight toward Class C1!",
      geometry: "Flat `(D - 1)`-dimensional sheet: a line in 2D, plane in 3D",
      condition: "Exact Bayes optimal surface whenever Gaussian class covariances match (`Sigma_1 = Sigma_2 = Sigma`)!"
    },
    qda_ellipse: {
      label: "Curved Quadratic Surface (QDA: Sigma_1 != Sigma_2)",
      eq: "g(x) = -0.5 x^T (Sigma_1^-1 - Sigma_2^-1) x + b^T x + c = 0",
      geometry: "Closed ellipse (`bounded orange cluster`), parabola, or hyperbola!",
      condition: "Triggered naturally when one class has much tighter spread (`smaller covariance`) inside a broader background class."
    },
    nonlinear_xor: {
      label: "Dual-Fold Non-Linear Boundary (MLP / RBF Kernel)",
      eq: "g(x) = sum_m v_m phi_m(w_m^T x + c_m) + b_0 = 0",
      geometry: "Disconnected or S-curved regions impossible for any single straight line",
      condition: "Required for XOR quadrants, concentric rings, and multi-modal clusters where no linear projection separates classes."
    },
    multiclass_voronoi: {
      label: "K-Class Piecewise Voronoi Tessellation (Softmax / Argmax)",
      eq: "R_k = { x in R^D : g_k(x) >= g_j(x) for all j != k }",
      geometry: "Linear interfaces meeting at exact `g_1 = g_2 = g_3` triple-junction points",
      condition: "Produces strictly **convex polygonal cells** when all `g_k(x)` are linear (`Multi-class Logistic / Softmax`)!"
    }
  }), []);

  const curBayes = bayesConfigs[bayesStage];
  const curLike = likeConfigs[likeSample];
  const curRisk = riskConfigs[riskScenario];
  const curSurf = surfaceConfigs[surfaceKind];

  return (
    <div className="bg-slate-900/90 border border-cyan-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Interactive Visual Laboratory
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
            Live Bayesian Inference, Risk Thresholds &amp; Decision Surface Studio
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          Studio Mode: {mode}
        </span>
      </div>

      {mode === "bayes_update" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(bayesConfigs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setBayesStage(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  bayesStage === k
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
              <GaussianCurveSvg {...curBayes} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Bayesian Update Regime</div>
                <div className="text-base font-bold text-emerald-300 mt-1">{curBayes.verdict}</div>
                <div className="text-xs font-mono text-cyan-300 mt-2">{curBayes.math}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <StudioRichText text={curBayes.takeaway} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "likelihood_sweep" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(likeConfigs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setLikeSample(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  likeSample === k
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
              <GaussianCurveSvg {...curLike} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Likelihood Geometry Audit</div>
                <div className="text-base font-bold text-amber-300 mt-1">{curLike.verdict}</div>
                <div className="text-xs font-mono text-cyan-300 mt-2">{curLike.math}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <StudioRichText text={curLike.takeaway} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "decision_risk" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(riskConfigs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setRiskScenario(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  riskScenario === k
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
              <DecisionRiskSvg priorC1={curRisk.priorC1} lossFp={curRisk.lossFp} lossFn={curRisk.lossFn} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Minimum Expected Risk Action</div>
                <div className="text-base font-bold text-emerald-300 mt-1">{curRisk.verdict}</div>
                <div className="text-xs font-mono text-cyan-300 mt-2">{curRisk.rule}</div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <StudioRichText text={curRisk.insight} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "surface_explorer" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {Object.entries(surfaceConfigs).map(([k, cfg]) => (
              <button
                key={k}
                onClick={() => setSurfaceKind(k)}
                className={clsx(
                  "px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border",
                  surfaceKind === k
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
              <SurfaceGeometrySvg modeKey={surfaceKind} />
            </div>
            <div className="lg:col-span-7 space-y-3">
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Discriminant Locus g(x) = 0</div>
                <div className="text-xs sm:text-sm font-mono text-cyan-300 mt-1">{curSurf.eq}</div>
                <div className="text-sm font-bold text-emerald-300 mt-2"><StudioRichText text={curSurf.geometry} /></div>
              </div>
              <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <StudioRichText text={curSurf.condition} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
