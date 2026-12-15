import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic4_files/rvm_classification_laplace_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "RVM for classification",
  "badgeCategory": "Binary Posteriors • Logistic Sigmoid + Laplace Gaussian Approximation",
  "heroSummary": "**RVM Classification** pairs linear-in-kernel logits `y(x; w) = w^T phi(x)` with the Bernoulli **Logistic Sigmoid `sigma(y)`**, approximating the non-conjugate weight posterior cleanly via **Laplace Newton-Raphson (`IRLS`)** to yield ultra-sparse calibrated probabilities **`P(t = 1 | x*)`**!",
  "kpis": [
    {
      "label": "Likelihood Model",
      "value": "Bernoulli(sigma(y_i))",
      "sub": "Target labels t_i in {0, 1}"
    },
    {
      "label": "Posterior Method",
      "value": "Laplace IRLS Mode",
      "sub": "Gaussian fit N(w_MP, Sigma)"
    },
    {
      "label": "Hessian Weights",
      "value": "B = diag(y_i (1 - y_i))",
      "sub": "Sigmoid curvature weighting"
    },
    {
      "label": "Probability Output",
      "value": "Calibrated P(t=1|x*)",
      "sub": "Integrates posterior spread s*^2!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Swapping Gaussian MSE Likelihood for Bernoulli Logistic Posteriors",
      "body": "Unlike RVM Regression (`Gaussian x Gaussian = analytic exact posterior`), **Binary RVM Classification (`targets t_i in {0, 1}`)** passes `y_i = phi(x_i)^T w` through `sigma(y_i) = 1 / (1 + e^-y_i)`. Multiplying `N` logistic likelihoods against Gaussian prior `N(0, A^-1)` creates a non-analytic normalization integral—solved cleanly by **Laplace's Quadratic Taylor Approximation**!",
      "bulletPoints": [
        "Uses **`t in {0, 1}`** strictly (`unlike SVM's {-1, +1}`!).",
        "Finds posterior mode **`w_MP`** quickly via **Newton-Raphson / Iteratively Reweighted Least Squares (`IRLS`)** since penalized log-posterior is **strictly concave in `w` for fixed `alpha`!**",
        "Extracts exact local curvature **Hessian `H = Phi^T B Phi + A`** -> posterior covariance **`Sigma = H^-1`**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "True Calibrated Class Risk Out-of-the-Box (`Without Platt Guessing`)",
      "body": "Because `SVM` optimizes Hinge distances without any probabilistic likelihood, turning SVM outputs into probabilities needs an ad-hoc 5-fold sigmoid curve (`Platt scaling`). **RVM Classification** computes true posterior variance **`s*^2 = phi(x*)^T Sigma phi(x*)`** natively, softening confident boundary outliers via **`kappa(s*^2)`** cleanly!",
      "bulletPoints": [
        "Confident core region (`near RVs`): tight `s*^2`, crisp decisive probability `0.97` or `0.03`.",
        "Uncertain border zone (`or sparse data gap`): wider `s*^2` shrinks prediction conservatively toward **`0.50`**!",
        "Retains **`5x–15x` fewer vectors** than `SVC(probability=True)` while beating Brier Score calibration."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Three-Line Alternating Laplace EM Loop",
      "body": "Hold current precisions `alpha` -> **(1) Run ~8 Newton IRLS steps** finding `w_MP` (`with diagonal variance B_ii = y_hat_i(1 - y_hat_i)`) and `Sigma = (Phi^T B Phi + A)^-1`; **(2)** Update `gamma_i = 1 - alpha_i * Sigma_ii` and **`alpha_i^new = gamma_i / w_MP_i^2`** (`pruning alpha_i > 1e8`!); **(3)** Predict test probability using MacKay's probit integral **`sigma(kappa(s*^2) * w_MP^T phi(x*))`**!",
      "bulletPoints": [
        "No `beta` noise precision parameter exists in Binary RVM (`Bernoulli variance y(1-y)` determines noise automatically!).",
        "Inner Newton loop guarantees global step convergence cleanly (`positive definite Hessian A + Phi^T B Phi`).",
        "Notice multi-class extension uses softmax likelihood (`or K-class One-vs-Rest RVM probabilities`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Best Scenarios for RVM Classification vs. Logistic / SVM",
      "body": "Deploy **RVM Classification** on clean **medium binary risk problems (`N <= ~3,000`)** needing **ultra-compact non-linear probabilities** (`medical diagnosis, edge fault detection, credit triage`); stick with **L2 Logistic Regression** for linear probabilities at huge scale, or **SVM** for pure crisp large-scale separation!",
      "bulletPoints": [
        "Avoid naive `N x N` dense Laplace RVM cleanly past `N = 5,000` (`unless using Tipping-Faul sequential mode`).",
        "Verify probability calibration directly using **Log-Loss** and **Brier Score**.",
        "Check `w_0` bias magnitude cleanly against `OOD` fallback behavior."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Tracing Smooth Logistic Elevation Over Two Hills (`Instead of Sharp Fences`)",
      "text": "SVM erects stiff vertical walls & curbs (`0 or 1` flips). **RVM Classification** stretches a smooth topological membrane pinned ONLY at **`2–5` central stakes** (`Relevance Vectors`)—giving smooth probability height `0.01 -> 0.50 -> 0.99` continuously everywhere!"
    },
    {
      "title": "Laplace Fitting a Cozy Gaussian Hat Over the Log-Posterior Peak",
      "text": "Even though the exact sigmoid posterior shape tilts slightly non-Gaussian, fitting one crisp bell curve **centered squarely on `w_MP`** with matching curvature (`Sigma = H^-1`) captures uncertainty faithfully in milliseconds!"
    }
  ],
  "comparisonTable": {
    "title": "Probabilistic Classifiers: Logistic Regression vs. SVC+Platt vs. RVM Classification",
    "headers": [
      "Classifier",
      "Decision Boundary",
      "Probability Mechanism",
      "Sparsity / Prototypes"
    ],
    "rows": [
      [
        "**Logistic Regression**",
        "Flat Hyperplane (`or explicit basis`)",
        "Native Sigmoid MLE/MAP (`ignores Sigma uncertainty`)",
        "Dense in `N`, dense in features"
      ],
      [
        "**SVM (`probability=True`)**",
        "Non-linear Margin (`RBF/Poly`)",
        "**Post-Hoc 5-fold Platt Sigmoid** (`empirical fit`)",
        "Borderline SVs (`many: 15-45%`)"
      ],
      [
        "**RVM Classification**",
        "**Ultra-Sparse Non-linear** (`any kernel!`)",
        "**Native Laplace Posterior + `kappa(s^2)` Variance Integration!**",
        "**Very Few Core RVs (`2-10%`)!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "RVM Classification",
      "definition": "Sparse Bayesian binary classification linking ARD weights `w` to targets `{0, 1}` via Bernoulli logistic sigmoid.",
      "relevance": "Outputs sparse calibrated probabilities."
    },
    {
      "term": "Laplace Approximation",
      "definition": "Second-order Taylor approximation modeling unimodal non-Gaussian posteriors as `N(w_MP, H^-1)`.",
      "relevance": "Turns logistic log-posterior analytic cleanly."
    },
    {
      "term": "IRLS (Iteratively Reweighted LS)",
      "definition": "Newton-Raphson root finder solving concave logistic posterior `w_MP` via weighted Hessian `Phi^T B Phi + A`.",
      "relevance": "Converges quadratically in ~5-10 steps."
    },
    {
      "term": "Curvature Matrix `B`",
      "definition": "Diagonal matrix `diag(y_i(1 - y_i))` measuring local Bernoulli likelihood sensitivity at every sample.",
      "relevance": "Maximum curvature sits at uncertain p=0.5."
    },
    {
      "term": "Probit Integral `kappa(s^2)`",
      "definition": "MacKay damping factor `(1 + pi * s^2 / 8)^-0.5` tempering sharp logits wherever weight covariance `s^2` widens.",
      "relevance": "Prevents overconfident probabilities cleanly!"
    },
    {
      "term": "Targets `{0, 1}`",
      "definition": "Bernoulli binary encoding expected by logistic RVM (`contrast strictly with SVM {-1, +1}`).",
      "relevance": "Required for log-likelihood p^t (1-p)^(1-t)."
    }
  ],
  "studioMode": "prob",
  "formulas": [
    {
      "name": "Bernoulli Log-Posterior Mode Objective & Laplace Hessian",
      "equation": "log p(w | t, alpha) = sum [ t_i log y_i + (1 - t_i) log(1 - y_i) ] - 0.5 w^T A w    |    H = Phi^T B Phi + A,   Sigma = H^-1",
      "note": "Here **`y_i = sigma(phi_i^T w)`** and **`B_ii = y_i (1 - y_i)`** (`zero extra beta noise term needed!`)."
    },
    {
      "name": "MacKay Integrated Predictive Class Probability `P(t* = 1 | x*)`",
      "equation": "P(t* = 1 | x*, alpha) ≈ sigma( kappa(s*^2) * mu_a ),   mu_a = phi*^T w_MP,   s*^2 = phi*^T Sigma phi*,   kappa = (1 + pi*s*^2/8)^-0.5",
      "note": "Integrates Gaussian logit variance `s*^2` cleanly against logistic step (`always softer than raw plug-in sigma(mu_a)`!)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Acute Sepsis ICU Triage (`P = 18 Vitals, N = 850 Admissions`)",
      "title": "Outperforming `SVC(probability=True)` on Brier Calibration + Speed",
      "detail": "While RBF `SVC` (`C=5`) retained **`312` Support Vectors (`36.7%`)** and produced jumpy 5-fold Platt sigmoid artifacts near `0.85`, Laplace **RVM Classification** preserved strictly **`19` Relevance Vectors (`2.2%`)** while slashing Brier Score cleanly (`0.088 -> 0.069`).",
      "outcome": "`16x` smaller bedside model with trustworthy sepsis risk calibration."
    },
    {
      "domain": "Handling Noisy Label Overlaps Without Expanding Vectors",
      "title": "Curving Across `15%` Overlapping Biological Classes",
      "detail": "At `15%` irreducible label noise, IRLS curvature diagonal **`B_ii = y(1-y)`** naturally rises (`~0.25`) across uncertain zones, keeping variance honest while pruning redundant overlapping boundary candidates!",
      "outcome": "Smooth decision boundary anchored strictly by clean cluster centers."
    }
  ],
  "pitfalls": [
    "Passing **`{-1, +1}` SVM target labels** straight into Bernoulli log-likelihood (`t * log(y) + (1-t) * log(1-y)` explodes on `t=-1` — ALWAYS use **`{0, 1}`** for RVM Classification!).",
    "Forgetting **`beta` does NOT exist in RVM Classification** (`Bernoulli variance y(1-y)` has zero separate Gaussian noise hyperparameter!).",
    "Using raw plug-in **`sigma(w_MP^T phi*)`** without MacKay **`kappa(s*^2)`** variance tempering (`loses posterior uncertainty softening!` )."
  ],
  "bestPractices": [
    "Strictly encode binary classification targets **`t in {0, 1}`** for logistic RVM (`unlike {-1, +1} in SVM`).",
    "Add tiny diagonal stabilizer (`1e-8 * I`) inside Hessian `H = Phi^T B Phi + A` during IRLS steps for numerical perfection.",
    "Compare **Log-Loss & Brier Score** (`not just accuracy`) against `SVC(probability=True)` cleanly."
  ],
  "hintPrompt": "Notice **`B_ii = y_hat_i * (1 - y_hat_i)`** inside Laplace IRLS! If sample `i` sits confidently at `y_hat_i = 0.999`, what equals `B_ii` (`~0.001`) vs uncertain borderline point **`y_hat_j = 0.50`** (`B_jj = 0.25`)? What happens to `y_hat*(1 - y_hat)` when logits grow huge (`separable data`)?",
  "diagnosticQuestions": [
    {
      "id": "rvm4_q1",
      "scenario": "Why does RVM Classification require Laplace Approximation whereas RVM Regression solves posterior N(mu, Sigma) analytically?",
      "options": [
        {
          "label": "A",
          "text": "Regression sets all weights to 0"
        },
        {
          "label": "B",
          "text": "Bernoulli Logistic likelihoods multiplied by Gaussian priors are non-conjugate with no closed-form integral, requiring a Gaussian Taylor approx around w_MP"
        },
        {
          "label": "C",
          "text": "RVM Classification runs without priors"
        },
        {
          "label": "D",
          "text": "Logistic sigmoid has negative variance"
        }
      ],
      "correct": "B",
      "explanation": "Unlike conjugate Gaussian-Gaussian regression, logistic sigmoids yield non-Gaussian posteriors approximated cleanly via Laplace's Hessian."
    },
    {
      "id": "rvm4_q2",
      "scenario": "How does MacKay's predictive integral factor `kappa(s*^2) = (1 + pi * s*^2 / 8)^-0.5` affect class probabilities as posterior uncertainty s*^2 increases?",
      "options": [
        {
          "label": "A",
          "text": "Pulls extreme probabilities conservatively closer toward 0.50 uncertainty instead of overconfident 0/1 extremes"
        },
        {
          "label": "B",
          "text": "Forces probabilities closer to 0.0 and 1.0 sharply"
        },
        {
          "label": "C",
          "text": "Multiplies predictions by target noise beta"
        },
        {
          "label": "D",
          "text": "Converts continuous outputs back into {-1, +1} signs"
        }
      ],
      "correct": "A",
      "explanation": "Larger logit variance s*^2 shrinks kappa < 1, damping logits toward 0 and softening sigma(kappa * mu) cleanly toward 0.5."
    }
  ],
  "labFileName": "rvm_classification_laplace_lab.py",
  "teacherNote": "Highlight two crucial differences between **RVM Classification** and **RVM Regression**: **(1)** labels use **`{0, 1}`** (`not SVM {-1, +1}`), **(2)** no **`beta`** noise scalar exists (`Bernoulli B_ii = y(1-y)` replaces `beta`), and **(3)** **Laplace IRLS** finds `w_MP` & `Sigma = H^-1` before applying Tipping's exact same `alpha_i^new = gamma_i / w_i^2` pruning!"
};

export default function Topic4() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
