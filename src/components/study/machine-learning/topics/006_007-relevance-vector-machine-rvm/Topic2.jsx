import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic2_files/sparse_bayesian_ard_evidence_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Sparse Bayesian learning",
  "badgeCategory": "Core Engine • ARD Priors, Occam Factor & Type-II EM",
  "heroSummary": "**Sparse Bayesian Learning (`SBL`)** induces extreme sparsity cleanly WITHOUT arbitrary `L1` penalty tuning by giving every weight an **independent ARD precision `alpha_i`** (`equivalent to a sharp Student-t prior`) and maximizing **Type-II Marginal Likelihood `p(t | alpha)`**!",
  "kpis": [
    {
      "label": "ARD Weight Prior",
      "value": "w_i ~ N(0, alpha_i^-1)",
      "sub": "Private precision per basis i"
    },
    {
      "label": "Effective Prior",
      "value": "Student-t Peaked!",
      "sub": "Infinite spike at 0 + heavy tails"
    },
    {
      "label": "Type-II Update",
      "value": "alpha_i = gamma_i / mu_i^2",
      "sub": "MacKay EM pruning rule"
    },
    {
      "label": "Complexity Tax",
      "value": "-0.5 log |C|",
      "sub": "Automatic Bayesian Occam's Razor"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Private Hyperprior Precision `alpha_i` Drives Redundant Bases to Infinity",
      "body": "Unlike Bayesian Ridge Regression (`sharing ONE scalar alpha across all M weights`), **Sparse Bayesian Learning** gives EVERY basis column `Phi[:, i]` its own independent precision parameter **`alpha_i`**. Maximizing Marginal Likelihood `log p(t | alpha)` finds equilibrium where useless basis weights satisfy **`alpha_i -> infinity`** (`zeroing w_i` identically!), keeping only genuine drivers!",
      "bulletPoints": [
        "Equivalently, integrating Gaussian `N(w_i | 0, alpha_i^-1)` over Gamma hyperprior yields an **axis-aligned Student-t distribution** centered cleanly at `0`!",
        "Sharp spike along coordinate axes acts far stronger than L2 spheres (`even sharper near 0 than L1 diamonds!`).",
        "Completely **automatic**: zero `L1 alpha` cross-validation required!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "How Marginal Likelihood `log p(t | alpha)` Encodes Bayesian Occam's Razor",
      "body": "Look at the exact closed-form Gaussian Log Marginal Likelihood: **`L(alpha) = -0.5 [ N log(2 pi) + log |C| + t^T C^-1 t ]`**, where `C = beta^-1 I + Phi A^-1 Phi^T`! Notice two competing forces: **`t^T C^-1 t`** drops when fitting data tightly, while **`log |C|`** acts directly as a **Determinant Volume Penalty (`Occam Factor`)** punishing overly flexible active basis widths!",
      "bulletPoints": [
        "Whenever two basis vectors correlate strongly, keeping BOTH inflates volume `log |C|` cleanly without improving `t^T C^-1 t` -> `log p(t | alpha)` rises strictly when pruning one to `alpha -> infinity`!",
        "Explains mathematically **why** SBL beats SVM sparsity even on heavy overlapping clouds!",
        "Never needs holdout validation sets simply to prune redundant prototypes."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Tipping-MacKay EM vs. Tipping-Faul Sequential Addition",
      "body": "Two classic algorithms optimize `L(alpha)`: **(1) Classic EM** (`start dense M=N, invert (A + beta Phi^T Phi)` at `O(M^3)` while pruning `alpha_i > 1e9`), or **(2) Tipping & Faul (2003) Fast Sequential SBL** (`start EMPTY 1 vector, compute closed-form marginal improvement delta_i = q_i^2 - s_i analytically, add/re-estimate/delete 1 basis at a time!`).",
      "bulletPoints": [
        "In Tipping-Faul: define **Sparsity factor `s_i`** & **Quality factor `q_i`** (`via Woodbury identity`).",
        "Basis `i` warrants retention **iff `q_i^2 > s_i`** (`strict analytic signal-to-noise threshold`!).",
        "Fast sequential SBL stays cleanly **`O(M^3)`** where active `M << N` (`often < 20` vectors)!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Using SBL Across Kernels (`RVM`) & Arbitrary Wide Dictionaries",
      "body": "Deploy **Sparse Bayesian Learning (`SBL`)** cleanly in compressed sensing (`signal recovery`), EEG channel pruning, gene sparse regression (`ARDRegression`), and compact **Relevance Vector Machines** where `N <= 5,000` (`or explicit dictionary M <= 3,000`).",
      "bulletPoints": [
        "Works identically over **non-kernel arbitrary basis dictionaries (`Fourier, Wavelets, Custom Tabular`)**!",
        "Expect non-convex EM sensitivity (`local optima`): run 2–3 scale initializations if stability matters.",
        "Switch to **ElasticNet / Lasso (`convex`)** if strict reproducibility / global uniqueness at `P = 100,000` outweighs Bayesian error bars."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Paying Rent per Spotlight (`log |C|` Occam Tax)",
      "text": "Putting 100 bright spotlights on stage (`small alpha_i` everywhere) improves lighting minimally while costing massive electricity (`determinant volume penalty log |C|`). The theater manager (**Evidence Maximizer**) unplugs overlapping bulbs (`alpha_i -> infinity`) cleanly until strictly 4 bright spotlights illuminate the entire stage!"
    },
    {
      "title": "Pinning Crossed Pencils Along Exact Axes (`Student-t Needle Star`)",
      "text": "A uniform Ridge Gaussian looks like a round beach ball (`equal shrink everywhere`). Multiplying independent Student-t marginals forms a **4-pointed needle star hugging the coordinate axes tightly**—pulling minor noisy weights straight to zero while leaving huge true signal tips completely unshrunk (`even less shrinkage bias than L1 Lasso!`)!"
    }
  ],
  "comparisonTable": {
    "title": "Sparsity Priors Compared: Ridge L2 vs. Lasso L1 vs. Sparse Bayesian ARD",
    "headers": [
      "Property",
      "Bayesian Ridge (L2)",
      "Lasso (Laplace L1)",
      "Sparse Bayesian ARD (RVM)"
    ],
    "rows": [
      [
        "Effective Prior",
        "Isotropic Gaussian `N(0, α^-1 I)`",
        "Double-Exp Laplace `exp(-λ |w|)`",
        "**Independent Gaussian + Gamma (`Student-t` star)**"
      ],
      [
        "Induces Exact `w_i = 0`?",
        "**No** (dense tiny weights)",
        "Yes (`diamond corners`)",
        "**YES (`extreme sparsity`, `alpha_i -> inf`)**"
      ],
      [
        "Bias on Huge True Weights",
        "Uniform shrinkage bias",
        "**Constant shift shrinkage (`-λ`)**",
        "**Nearly ZERO shrinkage bias on strong anchors!**"
      ],
      [
        "Convexity?",
        "Strictly Convex",
        "Convex",
        "**Non-Convex (`Type-II EM local maxima`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sparse Bayesian Learning (SBL)",
      "definition": "Hierarchical Bayesian framework pairing data likelihood with independent ARD priors to prune weights via Marginal Likelihood.",
      "relevance": "Mathematical foundation behind RVM & ARD."
    },
    {
      "term": "Occam Determinant `log |C|`",
      "definition": "Natural complexity penalty term inside Marginal Likelihood punishing broad multi-parameter volume.",
      "relevance": "Enforces simplicity automatically without CV."
    },
    {
      "term": "Student-t Marginal Prior",
      "definition": "Heavy-tailed needle-peaked prior resulting from integrating Gaussian weights over Gamma hyperpriors.",
      "relevance": "Explains extreme zero-snapping + unbiased large weights."
    },
    {
      "term": "MacKay Effective DOF (`gamma_i`)",
      "definition": "`gamma_i = 1 - alpha_i * Sigma_ii` in `[0, 1]` measuring how tightly data determines weight `w_i` vs prior.",
      "relevance": "Drives MacKay EM alpha updates."
    },
    {
      "term": "Sparsity & Quality (`s_i, q_i`)",
      "definition": "Fast Sequential SBL analytical factors (`q_i^2 > s_i` iff basis `i` improves log marginal likelihood!).",
      "relevance": "Powers fast Tipping-Faul incremental optimization."
    },
    {
      "term": "Non-Convex Evidence Surface",
      "definition": "Presence of multiple local maxima in `log p(t | alpha)` across `N`-dimensional precision space.",
      "relevance": "Main optimization trade-off vs convex Lasso/SVM."
    }
  ],
  "studioMode": "ard",
  "formulas": [
    {
      "name": "Gaussian Log Marginal Likelihood Objective `L(alpha)`",
      "equation": "log p(t | alpha, beta) = -0.5 * [ N * log(2*pi) + log|C| + t^T C^-1 t ],   where C = beta^-1 I + Phi A^-1 Phi^T",
      "note": "Note **`-0.5 log |C|`** automatically penalizes adding extra active bases cleanly!"
    },
    {
      "name": "MacKay EM Hyperparameter Update & Fast Sequential Criterion",
      "equation": "EM Update: alpha_i^new = gamma_i / mu_i^2  (gamma_i = 1 - alpha_i * Sigma_ii)   |   Fast SBL Keep Iff: q_i^2 > s_i",
      "note": "When `mu_i -> 0` faster than `gamma_i`, `alpha_i^new` rockets toward infinity (`basis pruned cleanly!`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "EEG Brain-Computer Interface (`64 Scalp Channels`)",
      "title": "Recovering True Motor Cortex Sources Cleanly via SBL vs. Lasso",
      "detail": "While Lasso selected `14` smeared correlated electrodes and shrank real voltage peaks downward (`bias -λ`), **Sparse Bayesian Learning (`ARDRegression`)** cleanly pruned `58` redundant electrodes to **`alpha -> 1e10`** and left strictly **`6`** unbiased active brain foci!",
      "outcome": "`3x` cleaner sparse signal reconstruction without CV tuning `alpha`."
    },
    {
      "domain": "Explaining Fast Tipping-Faul vs Dense Initialization",
      "title": "Accelerating `N = 2,000` Fit From `18 Seconds` Down to `0.35 Seconds`",
      "detail": "Initializing `2,000 x 2,000` inverse `A` took `O(N^3)` per initial iteration. Using Tipping & Faul's sequential active-set algorithm (`growing M from 1 -> 18` via `q_i^2 > s_i`) skipped `99%` of useless full-matrix inversions!",
      "outcome": "`50x` training speedup reaching identical sparse model evidence."
    }
  ],
  "pitfalls": [
    "Thinking **`Lasso` (`L1`)** and **`ARD SBL` (`Student-t`)** shrink strong active weights identically (`Lasso biases big weights inward by -λ; ARD's heavy Student-t tails let strong weights sit virtually UNSHRUNK!`).",
    "Forgetting to **prune bases cleanly once `alpha_i > 1e9`** (`keeping huge 1e12 diagonals inside unclipped inv(A) triggers IEEE floating-point condition errors!`).",
    "Evaluating `gamma_i = 1 - alpha_i * Sigma_ii` in **plain naive EM** without clipping numerical noise near `0.0`."
  ],
  "bestPractices": [
    "Always drop columns permanently from active `Phi` (`or mask them cleanly`) once `alpha_i > 1e8` (`vastly improves speed + stability!`).",
    "Use **`ARDRegression()`** cleanly for sparse Bayesian linear modeling on tabular inputs (`builtin inside scikit-learn!`).",
    "Test **`q_i^2 - s_i`** sequential updates whenever scaling SBL above `N = 500` rows."
  ],
  "hintPrompt": "Suppose weight `w_j` has tiny posterior mean **`mu_j = 0.01`** while **`gamma_j = 0.25`** (`old alpha_j = 100`). Compute **`alpha_j^new = gamma_j / mu_j^2`**—did `alpha_j` explode upward (`toward pruning`) or drop downward (`toward keeping`)? Check **`w_k` with `mu_k = 2.0, gamma_k = 0.99`** right beside it!",
  "diagnosticQuestions": [
    {
      "id": "rvm2_q1",
      "scenario": "Inside Sparse Bayesian Learning's Gaussian Log Marginal Likelihood `-0.5 [ N log(2pi) + log|C| + t^T C^-1 t ]`, what role does `log |C|` serve?",
      "options": [
        {
          "label": "A",
          "text": "Acts strictly as the Bayesian Occam Factor penalizing unnecessary active basis complexity"
        },
        {
          "label": "B",
          "text": "Forces every weight w_i equal to zero identically"
        },
        {
          "label": "C",
          "text": "Measures training misclassification counts"
        },
        {
          "label": "D",
          "text": "Enforces Mercer PSD symmetry"
        }
      ],
      "correct": "A",
      "explanation": "Adding extra uncertain dimensions inflates determinant volume |C|, imposing a natural complexity penalty against redundant predictors."
    },
    {
      "id": "rvm2_q2",
      "scenario": "Why does SBL shrink strong active weights MUCH LESS than Lasso L1 penalty?",
      "options": [
        {
          "label": "A",
          "text": "SBL uses Gaussian priors + Gamma hyperpriors which yield heavy-tailed Student-t marginals (zero bias on extreme strong tails)"
        },
        {
          "label": "B",
          "text": "Lasso sets penalty alpha to infinity"
        },
        {
          "label": "C",
          "text": "SBL never puts priors on w_i"
        },
        {
          "label": "D",
          "text": "SBL converts all targets strictly to {-1, +1}"
        }
      ],
      "correct": "A",
      "explanation": "Student-t tails flatten rapidly away from zero, leaving large relevant amplitudes virtually unshrunk while clamping tiny noisy weights sharply to zero."
    }
  ],
  "labFileName": "sparse_bayesian_ard_evidence_lab.py",
  "teacherNote": "Contrast **L1 Lasso (`uniform diamond shrink`)** vs **Bayesian ARD (`Student-t needle star`)** cleanly! Highlight Tipping's `alpha_i^new = gamma_i / mu_i^2`: plug in `(mu=0.01, gamma=0.25) -> 2,500` (`explodes!`) vs `(mu=2.0, gamma=0.99) -> 0.25` (`shrinks/keeps cleanly!`)!"
};

export default function Topic2() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
