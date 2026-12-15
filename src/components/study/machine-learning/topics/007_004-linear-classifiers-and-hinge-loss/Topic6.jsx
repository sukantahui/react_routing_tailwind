import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic6_files/svm_hinge_primal_dual_equiv_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Relationship between hinge loss and SVM",
  "badgeCategory": "Algebraic Equivalence • Soft-Margin QP <-> L2-Regularized Hinge Minimization",
  "heroSummary": "**Soft-Margin Support Vector Machine (`SVM`) and L2-Regularized Hinge Loss are mathematically IDENTICAL optimization problems**: solving for slack variables **`xi_i`** directly inside the constrained SVM objective collapses **`min 0.5||w||^2 + C sum xi_i`** into **unconstrained `min 0.5||w||^2 + C sum max(0, 1 - y_i(w^T x_i + b))`** (`plus exact lambda = 1 / (N*C)` conversion)!",
  "kpis": [
    {
      "label": "Constrained SVM",
      "value": "0.5||w||^2 + C sum xi",
      "sub": "Subject to y_i f_i >= 1 - xi_i, xi>=0"
    },
    {
      "label": "Unconstrained Hinge",
      "value": "Hinge + lambda||w||^2",
      "sub": "Eliminates xi_i cleanly via max(0,1-m)!"
    },
    {
      "label": "Exact Bridge",
      "value": "lambda = 1 / (N * C)",
      "sub": "Large C <=> Weak L2 Regularization!"
    },
    {
      "label": "Solver Dual/Primal",
      "value": "QP Dual vs SGD Primal",
      "sub": "Identical global convex minimum!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Two-Line Proof Turning Soft-Margin SVM Into Unconstrained Hinge Loss",
      "body": "Start with Vapnik's standard **Constrained Soft-Margin SVM**: minimize **`0.5 ||w||^2 + C sum_{i=1}^N xi_i`** subject to `xi_i >= 1 - y_i f_i` AND `xi_i >= 0`. To minimize positive cost `C * xi_i`, ANY optimal solution sets **`xi_i* = max(0, 1 - y_i f_i)`** (`the tightest legal non-negative slack!` ). Substituting `xi_i*` directly back into the objective eliminates constraints forever, leaving **`min_{w, b} 0.5 ||w||_2^2 + C sum_{i=1}^N max(0, 1 - y_i (w^T x_i + b))`**!",
      "bulletPoints": [
        "Dividing cleanly by `N * C` reveals ML's canonical Empirical Risk form: **`(1/N) sum Hinge(y_i, f_i) + [1 / (2 N C)] ||w||^2`**!",
        "Therefore **SVM hyperparameter `C`** is strictly **inverse Regularization `lambda = 1 / (N * C)`**: big `C` = tiny L2 penalty (`narrow rigid margin`); small `C` = strong L2 penalty (`wide soft street`)!",
        "Notice **`Loss` vs `Regularizer` duality**: Hinge acts as Data Fidelity Loss, while `0.5 ||w||^2` acts strictly as Margin-Maximizing Regularizer!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Having Both Forms (Primal Subgradient vs. Dual Kernel QP) Empowers ML",
      "body": "Because the unconstrained Hinge + L2 objective is **strictly convex** in `w`, **Pegasos Primal Subgradient Descent** (`O(N * D)`) and **Dual SMO Quadratic Programming** (`solving alpha_i via KKT`!) **MUST converge to the EXACT same global hyperplane `(w*, b*)`**! Choose **Primal Hinge SGD** when `N` is massive (`1M` sparse NLP rows—no `N x N` matrix!) and **Dual Kernel SVM** when `N` is moderate and nonlinear RBF kernels shine (`Module 006_006`)!",
      "bulletPoints": [
        "**Primal Advantage**: linear RAM `O(D)` cleanly beats `O(N^2)` kernel storage at `N > 50,000`!",
        "**Dual Advantage**: exposes explicit dot products `<x_i, x_j>` ready for RBF/Poly Kernel Trick & exact `alpha_i = 0` SVs!",
        "**Strictly Convex Guarantee**: zero local minima traps—starting `w = 0` vs `random` reaches the exact same global `w*`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Mapping Support Vectors Directly Onto Hinge Subgradient Multipliers (`alpha_i`)",
      "body": "Connect KKT Dual weights `0 <= alpha_i <= C` cleanly to Primal Hinge zones: **(1) Outside Margin (`y_i f_i > 1`)**: `alpha_i = 0`, `xi_i = 0` (`Hinge grad = 0`!). **(2) Exactly On Gutter (`y_i f_i = 1`)**: `0 < alpha_i < C`, `xi_i = 0` (**Free Unbounded Support Vectors!**). **(3) Inside Street or Misclassified (`y_i f_i < 1`)**: `alpha_i = C` (`box-clamped at ceiling C!`), **`xi_i = 1 - y_i f_i > 0`** (**Bounded Slack Support Vectors!**)!",
      "bulletPoints": [
        "Recall **`w* = sum_{i=1}^N alpha_i y_i x_i`**: EVERY non-zero `alpha_i` corresponds cleanly to `y_i f_i <= 1`!",
        "Notice **Dual `C` cap** matches **Primal Hinge slope `C`** identically (`neither lets extreme errors push arbitrarily hard!` )."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Selecting Dual `SVC(kernel='rbf/linear')` vs. Primal `LinearSVC / SGDClassifier(loss='hinge')`",
      "body": "Follow clean compute thresholds: **`N <= 20,000` & nonlinear features?** -> **`Dual Kernel SVC`** (`Module 006_006`). **`N > 50,000` or huge sparse text (`Linear`)?** -> **`Primal Hinge SGD (`Pegasos`)` / `LinearSVC`** (`trains 100x faster cleanly with exact same linear boundary!`). Always check `C` sweep logarithmically (`[0.01, 0.1, 1, 10, 100]`) using validation scores!",
      "bulletPoints": [
        "Notice **`SGDClassifier(loss='hinge', alpha=lam)`** corresponds cleanly to `C = 1 / (N * lam)`!",
        "Check convergence tolerance (`tol=1e-4`) and decaying step `1 / (lam * t)` when solving Primal Hinge via SGD."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Two Languages Describing the Identical Architectural Blueprint (`Primal` vs `Dual`)",
      "text": "Calling `Min 0.5 ||w||^2 + C sum max(0, 1 - y*f)` vs `Min 0.5 ||w||^2 + C sum xi_i s.t. constraints` is like writing `$10.00` vs `1,000 cents`: **exact same mathematical problem**, written in **Primal Unconstrained Language** (`perfect for SGD / PyTorch`) vs **Dual KKT Language** (`perfect for RBF kernels`)!"
    }
  ],
  "comparisonTable": {
    "title": "Primal Regularized Hinge Formulation vs. Dual Constrained SVM Formulation",
    "headers": [
      "Dimension",
      "Primal Unconstrained Hinge (`SGD / LinearSVC`)",
      "Dual Constrained QP (`SVC` / KKT)"
    ],
    "rows": [
      [
        "**Objective Formula**",
        "`min (1/N) sum max(0, 1 - y_i f_i) + lam/2 ||w||^2`",
        "`max sum alpha_i - 0.5 sum alpha_i alpha_j y_i y_j K_ij`"
      ],
      [
        "**Regularizer Link**",
        "`lambda` (stronger `lambda` = wider margin)",
        "`C = 1 / (N * lambda)` (larger `C` = narrower street)"
      ],
      [
        "**Variables Optimized**",
        "Weight vector `w in R^D`, bias `b`",
        "Dual multipliers `alpha in [0, C]^N`"
      ],
      [
        "**Kernel Support (`RBF`)**",
        "Needs explicit feature maps (`Nystroem/RFF`)",
        "**Native exact Kernel Trick `K(x_i, x_j)`**"
      ],
      [
        "**Large-N Scaling (`1M` rows)**",
        "**`O(N * D)` — blazingly fast!**",
        "`O(N^2 - N^3)` — runs out of RAM"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Primal-Dual Margin Equivalence",
      "definition": "Exact algebraic identity converting constrained soft-margin slack constraints into unconstrained L2-regularized Hinge minimization.",
      "relevance": "Unifies SVM theory cleanly with deep learning loss optimization."
    },
    {
      "term": "Inverse Regularization (C vs lambda)",
      "definition": "Parameter tradeoff C = 1 / (N * lambda) weighting slack violation costs against 0.5 ||w||^2 width.",
      "relevance": "Clarifies why decreasing C increases L2 regularization strength."
    },
    {
      "term": "Strict Convexity",
      "definition": "Objective containing strictly positive-definite 0.5 ||w||^2 guaranteeing ONE unique global optimum w*.",
      "relevance": "Guarantees Primal SGD and Dual QP converge identically."
    },
    {
      "term": "Free vs Bounded Support Vectors",
      "definition": "Exact gutter SVs holding 0 < alpha_i < C (xi_i = 0) vs inside/error SVs holding clamped alpha_i = C (xi_i > 0).",
      "relevance": "Direct KKT bridge linking dual weights back to hinge zones."
    }
  ],
  "studioMode": "svm_primal",
  "formulas": [
    {
      "name": "Constrained Soft SVM <-> Unconstrained Hinge Derivation",
      "equation": "Constraint: xi_i >= 1 - y_i f_i  &  xi_i >= 0   ==>   Optimal xi_i* = max(0, 1 - y_i f_i)\nmin_{w,b} 0.5 ||w||^2 + C sum max(0, 1 - y_i f_i)   <==>   (1/N) sum Hinge + [1 / (2 N C)] ||w||^2",
      "note": "Remember **`lambda = 1 / (N * C)`**! Doubling `C` cuts effective L2 regularization **`lambda` cleanly in HALF**!"
    },
    {
      "name": "KKT Bridge: Dual Multipliers `alpha_i` Across Margin Zones",
      "equation": "y_i f_i > 1 => alpha_i = 0   |   y_i f_i == 1 => 0 < alpha_i < C   |   y_i f_i < 1 => alpha_i = C",
      "note": "At equilibrium, **`w* = sum_i alpha_i y_i x_i`** pulls exclusively from points where Hinge gradient stays active!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Numerical Equivalence Check (`Primal Pegasos Hinge == Dual Exact QP SVM`)",
      "title": "Confirming Unconstrained Hinge + L2 Hits the Exact Same Solution as Dual QP",
      "detail": "On a noisy non-separable 2D dataset (`N = 80`, `C = 1.0`, exact **`lambda = 1 / (80 * 1.0)`**), solve BOTH: **(1) Dual Box-Constrained SMO/QP** optimizing `alpha in [0, C]^80`, AND **(2) Unconstrained Primal Hinge + `(lambda/2) ||w||^2`** via Pegasos SGD. Both arrive cleanly at the exact same hyperplane (`cosine similarity > 0.9999`, matching objective values to 4 decimal places) AND match `alpha_i == C` strictly on `y*f < 1`!",
      "outcome": "Proves numerically that SVM and Regularized Hinge Loss are exact twin faces of one coin."
    }
  ],
  "pitfalls": [
    "Thinking **Hinge Loss WITHOUT `0.5 ||w||^2` IS SVM** (`without L2 norm minimization, width 2/||w|| isn't maximized cleanly!` ).",
    "Forgetting **`C` vs `lambda` inversion (`lambda = 1 / (N*C)`): raising `C` weakens regularization (`higher variance`), while raising `lambda` strengthens regularization!**",
    "Comparing Primal `loss = (1/N) sum Hinge + lam/2 ||w||^2` against Dual without adjusting the `1 / N` normalization factor (`if C applies to SUM of hinges rather than MEAN, lambda = 1 / (N*C)`!)."
  ],
  "bestPractices": [
    "Always use **`lambda = 1 / (N * C)`** when translating sklearn `LinearSVC(C=...)` to `SGDClassifier(alpha=lambda)` (`ignoring N scales penalty wrongly by N!` ).",
    "Choose **Primal Hinge SGD** for large-`N` linear text/tabular pipelines, and **Dual Kernel SVC** for curved `N <= 15k` datasets.",
    "Verify **strict convexity** via checking objective gap `(Primal - Dual) -> 0` or running two random initializations to identical `w*`."
  ],
  "hintPrompt": "You convert a `1,000`-row **`LinearSVC(C=2.0)`** pipeline over to **`SGDClassifier(loss='hinge', penalty='l2', alpha=?)`** (`which minimizes (1/N) sum Hinge + (alpha/2) ||w||^2`). What exact value of **`alpha`** matches **`C = 2.0`** identically?",
  "diagnosticQuestions": [
    {
      "id": "hl6_q1",
      "scenario": "How does constrained Soft-Margin SVM (`min 0.5 ||w||^2 + C sum xi_i`, s.t. `y_i f_i >= 1 - xi_i`, `xi_i >= 0`) reduce to unconstrained Regularized Hinge Loss?",
      "options": [
        {
          "label": "A",
          "text": "Because minimizing positive C * xi_i strictly forces optimal slack xi_i* = max(0, 1 - y_i f_i) cleanly everywhere!"
        },
        {
          "label": "B",
          "text": "By replacing weights w with 0"
        },
        {
          "label": "C",
          "text": "Only when C = 0"
        },
        {
          "label": "D",
          "text": "By taking Sigmoid logarithms"
        }
      ],
      "correct": "A",
      "explanation": "Substituting optimal slack xi_i* eliminates constraints directly, producing min 0.5||w||^2 + C sum max(0, 1 - y_i f_i)."
    },
    {
      "id": "hl6_q2",
      "scenario": "For N = 1,000 samples with SVM penalty C = 2.0, what exact L2 weight decay lambda matches `(1/N) sum Hinge + (lambda/2) ||w||^2`?",
      "options": [
        {
          "label": "A",
          "text": "lambda = 2.0"
        },
        {
          "label": "B",
          "text": "lambda = 1 / (N * C) = 1 / (1000 * 2.0) = 0.0005"
        },
        {
          "label": "C",
          "text": "lambda = 2000.0"
        },
        {
          "label": "D",
          "text": "lambda = 1 / 2 = 0.5"
        }
      ],
      "correct": "B",
      "explanation": "Dividing 0.5 ||w||^2 + C sum Hinge by (N * C) sets L2 coefficient to exact 1 / (N * C)."
    }
  ],
  "teacherNote": "Execute `Topic 6 Lab` directly solving **Dual Kernel/QP `alpha` via projected coordinate ascent** AND **Unconstrained Primal Hinge SGD (`lambda = 1 / (N*C)`)** on the exact same `60`-point dataset, proving **Primal Objective == Dual Objective (duality gap < 1e-3)** AND **`w_primal == w_dual` identically**!"
};

export default function Topic6() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="svm_hinge_primal_dual_equiv_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
