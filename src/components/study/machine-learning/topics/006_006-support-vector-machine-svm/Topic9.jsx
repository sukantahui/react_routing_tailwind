import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic9_files/linear_svm_primal_speed_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const topicData = {
  "topicIndex": 9,
  "title": "Linear SVM",
  "badgeCategory": "Primal Speed • Sparse Text, High-D & Linear Separators",
  "heroSummary": "**Linear SVM** (`SVC(kernel='linear')` or primal `LinearSVC`) fits a single flat hyperplane `w^T x + b = 0` directly in coordinate space—collapsing training into one `P`-dimensional vector `w` for **microsecond inference (`O(P)`)** and effortless scaling to hundreds of thousands of rows!",
  "kpis": [
    {
      "label": "Decision Form",
      "value": "w^T x + b = 0",
      "sub": "Single merged P-D normal vector"
    },
    {
      "label": "Primal Time (`LinearSVC`)",
      "value": "O(N * P) fast!",
      "sub": "LIBLINEAR coordinate descent"
    },
    {
      "label": "Test Inference Speed",
      "value": "O(P) / O(nnz)",
      "sub": "No SV loop needed at prediction!"
    },
    {
      "label": "Best Native Domain",
      "value": "High-D Sparse / Text",
      "sub": "TF-IDF 50k+ dims, N >> P tabular"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "One Collapsed Weight Vector — Zero Runtime Gram Overhead",
      "body": "Because Linear Kernel `K(x, z) = x^T z` maps identically inside raw coordinates, all dual Support Vectors merge permanently once training finishes into **one weight vector `w = Σ alpha_i y_i x_i`** (`O(P)` floats!). Test predictions never store or touch support vectors again!",
      "bulletPoints": [
        "**`LinearSVC` (`LIBLINEAR` primal coordinate descent)**: scales **`O(N * P)`** (`seconds on 500k rows!`).",
        "**`SVC(kernel='linear')` (`LIBSVM` SMO dual)**: scales **`O(N^2 * P)`** (`slow above 20k rows`!).",
        "Supports **interpretable feature weights `w_j`** showing exact positive/negative directional pull."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Linear SVM Frequently Beats Nonlinear Kernels in High-D (`P > 1,000`)",
      "body": "By **Cover's Theorem**, as feature dimension climbs (`10,000` unigrams/bigrams in NLP or `20,000` genes), almost every problem becomes **nearly linearly separable** automatically! Adding an `RBF` kernel on `50,000` TF-IDF columns wastes massive memory for zero gain—while risking severe overfitting.",
      "bulletPoints": [
        "Massive parameter efficiency: Linear needs `P` scalars vs. RBF keeping thousands of `SV` prototypes.",
        "L2 margin regularization (`0.5 ||w||^2`) inherently tames collinear word pairs (`Ridge-style shrinkage`).",
        "Optional **`L1` penalty in `LinearSVC(penalty='l1', dual=False)`** yields ultra-sparse linear text weights (`0.000`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Comparing `LinearSVC`, `SVC(kernel='linear')` & `SGDClassifier`",
      "body": "Reach for **`LinearSVC`** (`default penalty='l2', loss='squared_hinge', dual='auto'`) on tabular/text datasets above `10,000` rows; switch `loss='hinge'` (`or SVC(kernel='linear')`) when strict L1-Hinge outlier robustness is preferred; use **`SGDClassifier(loss='hinge')`** for streaming out-of-core millions!",
      "bulletPoints": [
        "Notice **`LinearSVC` penalizes intercept `b`** slightly inside `LIBLINEAR` if uncentered—scaling/centering `X` eliminates this discrepancy cleanly!",
        "Always tune **`C`** across `[0.001, 0.01, 0.1, 1, 10]` inside `Pipeline(StandardScaler(), LinearSVC())`.",
        "Inspect top `argsort(coef_[0])` positive & negative weights to interpret domain drivers directly!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Linear SVM First (`Before Paying Kernel Costs`)",
      "body": "Always benchmark **Linear SVM** first as a strong, fast convex baseline! Move to `RBF` or `Poly` kernels ONLY when validation error proves genuine non-linear boundary curvature (`AND N < 50k`)!",
      "bulletPoints": [
        "First choice: TF-IDF NLP (`spam, toxicity, ticket routing`), sparse clickstream features, huge `N` logs.",
        "Second choice fallback: low-D curved clusters (`moons, concentric spheres, spatial circles`) -> upgrade to `RBF`!",
        "Combine with **`CalibratedClassifierCV`** whenever downstream apps demand calibrated `[0, 1]` probabilities."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "One Summarized Master Formula vs. Carrying Every Reference Photo",
      "text": "A **Kernel RBF SVM** carries hundreds of snapshot **Support Vector photos** in its backpack to compare every new guest at runtime. **Linear SVM** distills every border lesson during training into **one crisp weighted checklist `w`**—zero photos left to carry!"
    },
    {
      "title": "High-Dimensional Origami (`Easy Flat Cut in 10,000-D`)",
      "text": "Untangling 50 tangled knots in 2D needs curved scissors. Throwing those same points into 20,000 dimensions lifts them effortlessly onto separate flat heights (`linear cut` suffices!)."
    }
  ],
  "comparisonTable": {
    "title": "`LinearSVC` vs. `SVC(kernel='linear')` vs. `SGDClassifier(loss='hinge')`",
    "headers": [
      "Solver / Class",
      "Underlying Engine",
      "Scaling vs Rows `N`",
      "Default Loss",
      "Best Use Case"
    ],
    "rows": [
      [
        "**`LinearSVC`**",
        "`LIBLINEAR` Coord Descent",
        "**`O(N)` (`Very Fast`)**",
        "`squared_hinge` (`l2`)",
        "Medium-to-Large linear (`10k–1M` rows, text TF-IDF)"
      ],
      [
        "**`SVC(kernel='linear')`**",
        "`LIBSVM` Dual SMO",
        "`O(N^2..N^3)` (`Slow >20k`)",
        "`hinge` (`exact L1`)",
        "Small clean sets needing exact dual SVs or `probability=True`"
      ],
      [
        "**`SGDClassifier(loss='hinge')`**",
        "Stochastic Subgradient",
        "**`O(epochs * N)` (`Streaming`)**",
        "`hinge` (`alpha=1/(N*C)`)",
        "Giant datasets `> 1M` rows / `partial_fit` online streaming!"
      ],
      [
        "**`LogisticRegression`**",
        "`LBFGS / SAGA`",
        "`O(N)` (`Very Fast`)",
        "Log-Loss (`smooth prob`)",
        "When calibrated `[0,1]` probabilities are natively required!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Linear SVM",
      "definition": "Hyperplane SVM separating features directly in input space (`no non-linear kernel mapping`).",
      "relevance": "Fastest linear max-margin classifier."
    },
    {
      "term": "Primal Weight Merging",
      "definition": "Computing explicit single vector `w = Σ alpha_i y_i x_i` so runtime takes `O(P)` instead of `O(#SV * P)`.",
      "relevance": "Microsecond test predictions."
    },
    {
      "term": "LIBLINEAR",
      "definition": "C++ coordinate-descent solver powering `LinearSVC` with `O(N)` scaling on sparse matrices.",
      "relevance": "Industry workhorse for linear NLP."
    },
    {
      "term": "Feature Coefficient (`w_j`)",
      "definition": "Signed importance weight on normalized column `j` showing tilt toward `+1` (`>0`) vs `-1` (`<0`).",
      "relevance": "Enables direct human model auditability!"
    },
    {
      "term": "TF-IDF + LinearSVM",
      "definition": "Classic NLP baseline applying L2-regularized Hinge directly on normalized bag-of-words sparse vectors.",
      "relevance": "Fast, accurate, zero GPU needed."
    },
    {
      "term": "`CalibratedClassifierCV`",
      "definition": "Cross-validated sigmoid (`Platt`) or isotonic wrapper turning raw LinearSVC margins into probabilities.",
      "relevance": "Adds calibrated probs to LinearSVC cleanly."
    }
  ],
  "studioMode": "soft",
  "formulas": [
    {
      "name": "Linear SVM Inference vs. Dual Training Collapse",
      "equation": "Train Dual -> w = sum_{i in SV} alpha_i y_i x_i    ==>    Predict Test -> sign(w^T x_new + b)  in O(P)",
      "note": "Notice inference speed no longer depends on `N` or `#SV` at all!"
    },
    {
      "name": "`LinearSVC` (`Squared Hinge`) vs. `SVC` (`Standard Hinge`) Loss",
      "equation": "Standard: C * max(0, 1 - y_i f_i)   vs.   LinearSVC Default: C * max(0, 1 - y_i f_i)^2",
      "note": "Pass `loss='hinge'` inside `LinearSVC` if outliers dominate squared error residuals."
    }
  ],
  "caseStudies": [
    {
      "domain": "Customer Support Ticket Auto-Triage (`300k Tickets, 40k Sparse Terms`)",
      "title": "`LinearSVC` vs `SVC(kernel='rbf')` Wall-Clock Benchmark",
      "detail": "Running `SVC(kernel='rbf')` timed out after 45 minutes computing dense Gram kernels across 300k tickets. Replacing with `TfidfVectorizer` + `LinearSVC(C=0.5)` solved the entire dataset cleanly via `LIBLINEAR`!",
      "outcome": "Finished in `2.8 seconds` at `94.2%` macro-F1 — matching heavy GPU baselines for a fraction of cost."
    },
    {
      "domain": "Interpretability Audit on Churn Prediction Features",
      "title": "Ranking Top Drivers via Standardized `clf.coef_[0]`",
      "detail": "Because inputs passed through `StandardScaler()` prior to `LinearSVC`, sorting `coef_[0]` identified `+1.42 * support_escalations` and `-1.18 * annual_contract_flag` cleanly for business action.",
      "outcome": "Turned binary classifier directly into actionable product retention insights."
    }
  ],
  "pitfalls": [
    "Calling `SVC(kernel='linear')` on `150,000` rows instead of `LinearSVC` (`wasting 1000x compute time in SMO quadratic dual`!).",
    "Calling `clf.predict_proba()` directly on `LinearSVC` (`raises AttributeError! Wrap inside CalibratedClassifierCV or use decision_function`!).",
    "Comparing raw unscaled `coef_[0]` magnitudes to rank feature importance (`only valid AFTER StandardScaler()`!)."
  ],
  "bestPractices": [
    "Default to **`LinearSVC`** for high-dimensional or large-`N` linear tasks (`N > 10,000` or sparse NLP).",
    "Always benchmark Linear SVM FIRST; upgrade to RBF Kernel only if CV metrics justify non-linear bending!",
    "Check both L2-regularized (`default`) and L1-regularized (`penalty='l1', dual=False`) `LinearSVC` when sparse feature selection is desired."
  ],
  "hintPrompt": "Suppose your `LinearSVC` runs on `20,000` TF-IDF columns and stores `1` model vector (`w, b`), while `SVC(kernel='rbf')` retains `4,500` Support Vectors. Compare exact memory footprint and per-query dot-product latency at test time!",
  "diagnosticQuestions": [
    {
      "id": "svm9_q1",
      "scenario": "You are classifying 250,000 support emails across a 30,000-word sparse TF-IDF matrix. Which scikit-learn SVM estimator runs in seconds?",
      "options": [
        {
          "label": "A",
          "text": "SVC(kernel='rbf', probability=True)"
        },
        {
          "label": "B",
          "text": "LinearSVC(C=0.5) using LIBLINEAR primal/sparse solver"
        },
        {
          "label": "C",
          "text": "SVC(kernel='poly', degree=4)"
        },
        {
          "label": "D",
          "text": "SVC(kernel='linear') with SMO dual matrix"
        }
      ],
      "correct": "B",
      "explanation": "LinearSVC exploits sparse LIBLINEAR coordinate descent scaling O(N * nnz), avoiding quadratic O(N^2) dual Gram loops."
    },
    {
      "id": "svm9_q2",
      "scenario": "Why can Linear SVM classify test queries in O(P) time completely independent of how many Support Vectors existed during training?",
      "options": [
        {
          "label": "A",
          "text": "Because linear dot products factor outside the summation: sum alpha_i y_i (x_i . x) = (sum alpha_i y_i x_i) . x = w . x"
        },
        {
          "label": "B",
          "text": "Linear SVM randomly deletes Support Vectors"
        },
        {
          "label": "C",
          "text": "Linear SVM uses PCA compression at prediction"
        },
        {
          "label": "D",
          "text": "Intercept b replaces all weights w"
        }
      ],
      "correct": "A",
      "explanation": "Linearity of the inner product merges all active SVs once into explicit vector w = sum(alpha_i y_i x_i)."
    }
  ],
  "labFileName": "linear_svm_primal_speed_lab.py",
  "teacherNote": "Point out the practical **`scikit-learn` trap** cleanly: `LinearSVC` and `SVC(kernel='linear')` optimize slightly different details (`LIBLINEAR squared hinge + penalized intercept` vs `LIBSVM exact L1 hinge + unpenalized b`), AND `LinearSVC` screams past `SVC` at `N > 20,000`!"
};

export default function Topic9() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
