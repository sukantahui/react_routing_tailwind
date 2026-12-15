import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic5_files/maximum_margin_primal_dual_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "Maximum-margin classification",
  "badgeCategory": "Optimization • Primal-Dual Convex Formulation",
  "heroSummary": "**Maximum-Margin Classification** transforms the heuristic search for a separating line into a **strictly convex quadratic program (`min 0.5 ||w||^2` subject to `y_i(w^T x_i + b) >= 1`)**—guaranteeing the unique centerline maximizing geometric safety clearance `2 / ||w||` across unseen test perturbations.",
  "kpis": [
    {
      "label": "Primal Objective",
      "value": "min 0.5 ||w||^2",
      "sub": "Maximizes street width 2/||w||"
    },
    {
      "label": "Dual Objective",
      "value": "max Σα_i - 0.5 α^T Q α",
      "sub": "Gram matrix Q_ij = y_i y_j (x_i . x_j)"
    },
    {
      "label": "Duality Property",
      "value": "Zero Gap (Slater)",
      "sub": "Primal min == Dual max exact!"
    },
    {
      "label": "VC Capacity Guard",
      "value": "O(R^2 / gamma^2)",
      "sub": "Margin caps error independent of P!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Unique Global Optimum Over All Separating Hyperplanes",
      "body": "Given linearly separable data, infinitely many hyperplanes score `100%` training accuracy. **Maximum-Margin Classification** selects the **single unique plane** minimizing `(1/2)||w||^2`—mathematically guaranteed never to trap in suboptimal slopes or initialization jitter.",
      "bulletPoints": [
        "Minimizing `0.5 ||w||^2` strictly shrinks `||w||`, maximizing perpendicular street clearance `2 / ||w||`.",
        "Convex quadratic bowl intersected with linear half-spaces (`polyhedron`) has one global argmin.",
        "Strong Lagrangian duality links primal `w` effortlessly to dual `alpha_i` inner products!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Widening the Margin Cuts Test Error Across All Dimensions",
      "body": "Vapnik's Margin Bound proves that inside a bounding ball of radius `R`, any hyperplane achieving geometric margin **`gamma = 1 / ||w||`** exhibits effective **VC dimension <= `min(R^2 / gamma^2, P) + 1`**—showing generalization depends on margin width, NOT ambient feature count!",
      "bulletPoints": [
        "A wider empty buffer absorbs sensor jitter up to thickness `gamma` with ZERO prediction flips.",
        "High-dimensional spaces (`P = 20,000`) stay immune to overfitting as long as margin stays comfortably wide!",
        "Contrasts starkly with unregularized Perceptron (`stops on razor-thin boundary edges`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Deriving the Wolfe Dual Problem Step-by-Step",
      "body": "Form the **Lagrangian** `L(w, b, alpha) = 0.5 ||w||^2 - Σ alpha_i [y_i(w^T x_i + b) - 1]`. Setting `∂L/∂w = 0` gives **`w = Σ alpha_i y_i x_i`**, and `∂L/∂b = 0` enforces **`Σ alpha_i y_i = 0`**. Substituting both back eliminates `(w, b)` completely into pure dot products **`x_i^T x_j`**!",
      "bulletPoints": [
        "Primal variables: `w` (`dim P`) + `b` (`1`) with `N` inequality constraints.",
        "Dual variables: `alpha` (`dim N`) subject cleanly to `alpha_i >= 0` & `Σ alpha_i y_i = 0`.",
        "Crucial breakthrough: features ONLY appear as pairwise scalar products **`x_i^T x_j`** -> ready for kernels!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Maximum-Margin Principle Across Clean vs. Noisy Data",
      "body": "True **hard maximum-margin** succeeds cleanly only when classes stay separated without errors; in real noisy datasets, preserve the exact max-margin objective (`0.5 ||w||^2`) cleanly blended with **soft slack `C Σ xi_i`**!",
      "bulletPoints": [
        "Never run hard-margin max-margin blind on uncleaned real CSVs (`one bad label makes QP infeasible`).",
        "Scale inputs cleanly first (`Euclidean distance ||x||_2 assumes normalized feature units`).",
        "Cross-validate **`C`** (`never maximize geometric margin unconditionally via tiny C=1e-6 or model underfits!`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Inflating an Expanding Cushion Inside a Narrow Alley",
      "text": "Imagine pumping air into an elastic mattress lying sideways between two opposing crowds (`+1` and `-1`). It expands uniformly until pinned tight on both sides by the nearest shoes (**Support Vectors**), finding exact centered equilibrium automatically!"
    },
    {
      "title": "Dual View as Comparing Pairwise Similarities (`x_i · x_j`)",
      "text": "Primal builds a geometric plane directly in coordinate axes; Dual forgets absolute axes entirely and only asks how similar every pair of border residents looks (`Gram Matrix K`), letting curved kernels plug right in!"
    }
  ],
  "comparisonTable": {
    "title": "Primal vs. Dual Maximum-Margin Formulation",
    "headers": [
      "Aspect",
      "Primal Optimization (`w, b`)",
      "Wolfe Dual Optimization (`alpha`)"
    ],
    "rows": [
      [
        "Unknowns Solved",
        "`P + 1` weights `(w, b)`",
        "`N` multipliers `(alpha_1..alpha_N)`"
      ],
      [
        "Complexity Scaling",
        "Linear **`O(N * P)`** (`fast for massive N, linear!`)",
        "**`O(N^2..N^3)`** (`fast when P >> N, tiny N!` )"
      ],
      [
        "Kernel Support?",
        "Explicit feature map only",
        "**Native Kernel Trick `K(x_i, x_j)`!**"
      ],
      [
        "Sparsity Property",
        "Dense `w` typically across features",
        "**Sparse `alpha` (`only SVs > 0`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Wolfe Dual",
      "definition": "Equivalent maximization problem obtained after substituting zero-gradient KKT conditions into Lagrangian.",
      "relevance": "Reveals pairwise `x_i . x_j` kernel hook."
    },
    {
      "term": "Gram Matrix (`G` / `Q`)",
      "definition": "`N x N` symmetric PSD matrix `G_ij = x_i^T x_j` (`or Q_ij = y_i y_j K_ij`).",
      "relevance": "Positive semidefiniteness keeps dual concave!"
    },
    {
      "term": "Strong Duality",
      "definition": "Exact zero gap between Primal minimum `0.5 ||w*||^2` and Dual maximum `D(alpha*)`.",
      "relevance": "Guarantees dual optimal recovers true primal!"
    },
    {
      "term": "Slater's Condition",
      "definition": "Convex constraint qualification (`existence of strictly feasible interior point`) guaranteeing strong duality.",
      "relevance": "Satisfied trivially for separable linear SVM."
    },
    {
      "term": "Positive Semidefinite (PSD)",
      "definition": "Matrix `Q` satisfying `v^T Q v >= 0` for all `v` (`all eigenvalues >= 0`).",
      "relevance": "Ensures dual maximization is concave (`no traps`)."
    },
    {
      "term": "Effective VC Dimension",
      "definition": "Complexity bound `<= R^2 / gamma^2 + 1` governed by margin `gamma`, independent of raw dim `P`.",
      "relevance": "Why max-margin generalizes cleanly in 10k+ dims."
    }
  ],
  "studioMode": "margin",
  "formulas": [
    {
      "name": "Primal & Wolfe Dual Maximum-Margin Equivalence",
      "equation": "Primal: min 0.5 ||w||^2   s.t. y_i(w^T x_i + b) >= 1    <===>    Dual: max sum(alpha_i) - 0.5 sum_{i,j} alpha_i alpha_j y_i y_j (x_i . x_j)",
      "note": "Subject to dual feasibility: `alpha_i >= 0` and `sum(alpha_i * y_i) = 0`."
    },
    {
      "name": "Optimal Dual Objective Value == Optimal Weight Norm Squared",
      "equation": "Primal_Opt = 0.5 ||w*||^2   ==   Dual_Opt = 0.5 sum_{i in SV} alpha_i*",
      "note": "Notice! Because `w^T w = sum alpha_i`, the optimal objective equals HALF the sum of active alphas (`||w*||^2 = sum alpha_i*`)!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Choosing Primal vs. Dual Solver Under Scale",
      "title": "200k Rows x 50 Cols vs. 400 Rows x 25k Cols",
      "detail": "At `N=200,000, P=50`, Dual needs a `200k x 200k` matrix (`160 GB RAM!`), whereas Primal (`dual=False` in `LinearSVC`) solves cleanly in `O(N*P)` seconds! Conversely at `N=400, P=25,000`, Dual needs a tiny `400 x 400` Gram matrix!",
      "outcome": "`scikit-learn` defaults `dual='auto'` cleanly using `N > P -> Primal` (`N < P -> Dual`)."
    },
    {
      "domain": "Perceptron vs. Max-Margin Stability Experiment",
      "title": "Adding Gaussian Noise `N(0, 0.25)` at Test Time",
      "detail": "Both Perceptron and Max-Margin SVM scored `100.0%` on separable training data. Under small test sensor jitter, Perceptron tumbled to `88.4%` while Maximum-Margin stayed rock-solid at `98.6%`.",
      "outcome": "Widest margin delivers dramatic test stability gains despite identical train accuracy."
    }
  ],
  "pitfalls": [
    "Thinking Dual SVM is ALWAYS faster than Primal SVM (`at N=100,000, P=20, Primal blows away Dual 1000x faster!`).",
    "Forgetting minus sign in dual objective (`max sum alpha - 0.5 alpha^T Q alpha`, or equivalently minimizing `0.5 alpha^T Q alpha - sum alpha`).",
    "Breaking `alpha_i >= 0` constraints during naive dual gradient ascent without projecting back cleanly onto `>= 0`."
  ],
  "bestPractices": [
    "Solve Primal (`LinearSVC(dual=False)`) whenever `N > P` and linear kernel suffices.",
    "Solve Dual (`SVC`) whenever `P >> N` or curved **kernels (`poly, rbf`)** are needed.",
    "Verify Strong Duality (`Primal == Dual` to `1e-5`) when testing custom QP solvers."
  ],
  "hintPrompt": "In the dual identity **`||w*||^2 = sum_{i in SV} alpha_i*`**, if an optimal SVM finds `alpha_1 = 0.4` (`y=+1`) and `alpha_2 = 0.4` (`y=-1`), what MUST optimal street width `2 / ||w*||` equal instantly without even touching `X`?",
  "diagnosticQuestions": [
    {
      "id": "svm5_q1",
      "scenario": "If optimal hard-margin dual weights sum to sum(alpha_i) = 0.5, what is the exact total margin width 2 / ||w*||?",
      "options": [
        {
          "label": "A",
          "text": "2 / sqrt(0.5) = 2 * sqrt(2) ~ 2.828"
        },
        {
          "label": "B",
          "text": "2 / 0.5 = 4.0"
        },
        {
          "label": "C",
          "text": "0.5 / 2 = 0.25"
        },
        {
          "label": "D",
          "text": "Cannot determine without knowing P"
        }
      ],
      "correct": "A",
      "explanation": "By strong duality on canonical hard-margin SVM, ||w*||^2 = sum(alpha_i*) = 0.5, so ||w*|| = sqrt(0.5) and margin width = 2 / sqrt(0.5) = 2.828."
    },
    {
      "id": "svm5_q2",
      "scenario": "You have N = 150,000 rows and P = 30 normalized numerical features needing a linear separator. Should you optimize Primal or Dual?",
      "options": [
        {
          "label": "A",
          "text": "Dual, because 30 is small"
        },
        {
          "label": "B",
          "text": "Primal, because optimizing 31 variables scales O(N*P) without building a 150k x 150k matrix!"
        },
        {
          "label": "C",
          "text": "Dual with RBF kernel"
        },
        {
          "label": "D",
          "text": "Both consume identical memory"
        }
      ],
      "correct": "B",
      "explanation": "Dual scales quadratically with N (150k x 150k = massive); Primal scales linearly in N across 31 variables cleanly."
    }
  ],
  "labFileName": "maximum_margin_primal_dual_lab.py",
  "teacherNote": "Show the beauty of **Strong Duality Identity `||w*||^2 = Σ alpha_i*`**! Students love plugging dual alphas straight in (`alpha = [0.25, 0.25] -> sum=0.5 -> ||w|| = sqrt(0.5)`) and checking the Primal vs Dual values agree identically to 6 decimals."
};

export default function Topic5() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
