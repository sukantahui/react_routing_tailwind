import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic12_files/linear_kernel_vs_small_gamma_rbf_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const topicData = {
  "topicIndex": 12,
  "title": "Linear kernel",
  "badgeCategory": "Canonical Baseline • K(x, z) = x^T z & Primal Equivalence",
  "heroSummary": "The **Linear Kernel (`K(x, z) = x^T z`)** performs NO nonlinear feature lifting—matching raw input dot products directly (`phi(x) = x`) to yield a **flat hyperplane** that dominates sparse NLP, high-D (`P >> N`) bioinformatics, and fast large-scale baselines!",
  "kpis": [
    {
      "label": "Kernel Formula",
      "value": "K(x, z) = x^T z",
      "sub": "Direct Euclidean inner product"
    },
    {
      "label": "Hyperparameters",
      "value": "ONLY C (Zero gamma!)",
      "sub": "Simplest possible search grid"
    },
    {
      "label": "Equivalent Map",
      "value": "phi(x) = x (dim P)",
      "sub": "No distortion or lifting"
    },
    {
      "label": "Runtime Upgrade",
      "value": "Use LinearSVC (O(N))",
      "sub": "Over SVC(linear) O(N^2)!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Identity Feature Map (`phi(x) = x`) Inside Kernel Notation",
      "body": "Setting **`K(x, z) = x^T z`** simply plugs raw vectors straight into the dual SVM framework without warping coordinates. Every learned boundary stays strictly affine (`w^T x + b = 0`), collapsing cleanly into `w = Σ alpha_i y_i x_i` with **only ONE hyperparameter (`C`)** to tune!",
      "bulletPoints": [
        "Zero `gamma`, zero `degree`, zero `coef0` hyperparameters (`far lower search-overfitting risk!`).",
        "Exposes explicit feature slopes **`clf.coef_`** directly after training (`unlike RBF/Poly!`).",
        "Serves cleanly as the **mandatory sanity baseline** before ever justifying curved kernels."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Linear Kernel Still Rules High-Dimensional & Sparse Problems",
      "body": "In **`30,000`-dimensional TF-IDF document classification** or **`15,000`-gene expression assays**, classes sit far enough apart across hundreds of additive cues that flat linear hyperplanes hit **peak generalization accuracy cleanly**—whereas forcing `RBF` kernels searches useless curvy pockets and overfits!",
      "bulletPoints": [
        "`P >> N` (`e.g. 150 samples x 20,000 genes`): Linear kernel excels cleanly (`fast 150x150 Gram`!).",
        "Outperforms RBF severely in speed & memory (`O(P)` collapsed dot vs maintaining thousands of SVs).",
        "In **`scikit-learn`**, recall `SVC(kernel='linear')` still computes `O(N^2)` SMO dual (`good when P >> N`), while **`LinearSVC`** solves Primal `O(N*P)` (`100x faster when N >> P`!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Choosing `SVC(kernel='linear')` vs. `LinearSVC` vs. Pre-Scaled Cosine",
      "body": "If **`N > 10,000`** (`many samples, tabular/TF-IDF`), always pick **`LinearSVC` (`O(N)`)**. If **`P >> N`** with small rows (`N = 100, P = 50,000`) or you want exact dual SVs & Platt `probability=True`, **`SVC(kernel='linear')`** fits effortlessly!",
      "bulletPoints": [
        "For raw text TF-IDF vectors, **`TfidfVectorizer`** automatically L2-normalizes each row (`||x|| = 1`) -> making Linear Kernel mathematically identical to **Cosine Similarity Kernel**!",
        "For tabular numbers (`Age, Income`), always prepend `StandardScaler()` first.",
        "Sweep log-grid `C in [0.001, 0.01, 0.1, 1, 10, 100]` (`no extra gamma loop needed!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Linear Kernel Succeeds vs. Fails (`Signal to Upgrade`)",
      "body": "Stick with **Linear Kernel** whenever validation accuracy matches or sits within ~1% of `RBF` (`favor simplicity + speed`), and ONLY upgrade to `Poly` or `RBF` when **BOTH Train AND Validation error remain visibly high (`clear curved underfitting`)**!",
      "bulletPoints": [
        "High Train + High Val under Linear (`e.g. 54% / 52%`) -> curved boundary -> try `Poly / RBF`!",
        "`99% Train / 78% Val` under Linear -> **NOT** fixed by jumping to `RBF` (`already high variance! Shrink C down instead!`).",
        "Always report Linear SVM baseline metrics cleanly before proposing fancy RBF pipelines."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Straight Ruler Baseline Before Reaching for French Curves",
      "text": "Even a master draftsman draws with a **plain straightedge (`Linear Kernel`)** first (`fast, crisp, one tool`). Only if points blatantly form a circle or S-bend do they pull out curvy splines (`Poly/RBF`)."
    },
    {
      "title": "One Hyperparameter (`C`) vs. Multiplying Search Grids",
      "text": "Linear needs **1 dial (`C`: ~7 trials)**; RBF multiplies **`7 x 7 = 49`** combinations (`faster iteration, less lucky hyperparameter over-searching on tiny test folds!`)."
    }
  ],
  "comparisonTable": {
    "title": "Linear Kernel (`SVC(linear)` & `LinearSVC`) vs. Non-Linear Kernels",
    "headers": [
      "Dimension",
      "Linear Kernel (`x^T z`)",
      "Polynomial (`(γ x^T z + r)^d`)",
      "RBF (`exp(-γ ||x-z||^2)`)"
    ],
    "rows": [
      [
        "Boundary Geometry",
        "**Flat Hyperplane**",
        "Smooth global polynomial curves",
        "Localized radial pockets / contours"
      ],
      [
        "Tunable Hyperparameters",
        "**1 (`C` only)**",
        "3–4 (`C, degree, gamma, coef0`)",
        "2 (`C, gamma`)"
      ],
      [
        "Feature Importance (`coef_`)?",
        "**YES (`Direct weights w_j`)**",
        "No (implicit lifted space)",
        "No (`infinite-D RKHS`)"
      ],
      [
        "High-D Text (`P=50k`) Peak Fit",
        "**Dominant & Fast**",
        "Prone to wild poly scale explosion",
        "Slow & unneeded; often matches linear!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Linear Kernel (`x^T z`)",
      "definition": "Standard dot-product kernel performing zero nonlinear transformation (`phi(x) = x`).",
      "relevance": "Fastest & most interpretable SVM kernel."
    },
    {
      "term": "Cosine Normalization (`||x||=1`)",
      "definition": "Scaling each input vector to unit Euclidean length before computing linear dot products.",
      "relevance": "Bounds linear kernel strictly inside [-1, +1]."
    },
    {
      "term": "Single-Param Search (`C`)",
      "definition": "Grid search tuning exclusively regularization trade-off `C` without extra kernel parameters.",
      "relevance": "Fastest CV cycle, minimal grid snooping."
    },
    {
      "term": "Keerthi-Lin Equivalence Theorem",
      "definition": "Proves Linear Kernel IS a special limiting case of tuned RBF (`as C -> C_hat / 2*gamma and gamma -> 0`)!",
      "relevance": "Explains why well-tuned RBF rarely loses to Linear in pure accuracy (though Linear wins speed!)."
    },
    {
      "term": "Primal Speed Advantage",
      "definition": "Evaluating `w^T x + b` in `O(P)` time instead of storing all Support Vectors.",
      "relevance": "Reason Linear ships cleanly in low-latency systems."
    },
    {
      "term": "Underfit Diagnostic (`55% / 54%`) ",
      "definition": "High error on BOTH train and val under best `C` signaling curved nonlinear class structure.",
      "relevance": "Clear quantitative trigger to upgrade kernel!"
    }
  ],
  "studioMode": "kernel",
  "formulas": [
    {
      "name": "Linear Kernel & Prediction Expansion",
      "equation": "K_lin(x, z) = x^T z     ==>     f(x) = sum_{i in SV} alpha_i y_i (x_i^T x) + b = (sum alpha_i y_i x_i)^T x + b = w^T x + b",
      "note": "Notice exact collapse back into elementary linear hyperplane!"
    },
    {
      "name": "Keerthi & Lin (2003) Limit (`Small gamma RBF -> Linear`)",
      "equation": "exp(-gamma ||x - z||^2)  ≈  1 - gamma ||x||^2 - gamma ||z||^2 + 2 gamma (x^T z)   as gamma -> 0+",
      "note": "Explains why if `RBF` tunes `gamma -> very small` + huge `C`, it converges identically toward a **Linear SVM**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Genomics Microarray Cancer Classification (`N = 72 Patients, P = 7,129 Genes`)",
      "title": "Why `SVC(kernel='linear')` Dominated Golub Leukemia Benchmark",
      "detail": "With only `72` rows and `7,129` gene expressions, tuning 2D `(C, gamma)` grids over RBF risked overfitting CV folds (`plus 72x72 Linear Gram took 2ms`). Single-knob `SVC(kernel='linear', C=0.1)` separated AML vs ALL cleanly!",
      "outcome": "`97.1%` Leave-One-Out accuracy with exact top biomarker genes extracted straight from `coef_[0]`."
    },
    {
      "domain": "Detecting Linear Kernel Ceiling vs. `RBF` Upgrade",
      "title": "Diagnosing `98%` RBF vs `62%` Linear Gap on Sensor GPS Loops",
      "detail": "Running `LinearSVC` across `[0.01..1000]` peaked completely flat at `62.1%` train / `60.8%` val accuracy—textbook High Bias! Switching cleanly to `SVC(kernel='rbf')` broke through curved spatial tracks instantly.",
      "outcome": "Validation jumped `60.8% -> 96.4%`, proving true non-linear geometry existed."
    }
  ],
  "pitfalls": [
    "Thinking **`SVC(kernel='linear')`** skips matrix scaling needs (`NO! Dot product x^T z scales with column magnitudes just like RBF`!).",
    "Calling `SVC(kernel='linear')` on `100,000` tabular rows instead of **`LinearSVC()`** (`minutes wasted vs < 1 second`).",
    "Assuming **Overfitting (`99% Train / 75% Val`)** under Linear means 'switch to RBF' (`RBF has EVEN MORE flexibility! Overfit linear data needs SMALLER C or feature pruning FIRST!`)."
  ],
  "bestPractices": [
    "Treat **Linear Kernel** as Step 1 baseline in EVERY tabular & text classification project!",
    "Use **`LinearSVC`** for `N > P` (`many rows`), **`SVC(kernel='linear')`** cleanly for `P >> N` (`microarrays, few documents`).",
    "Check **Keerthi-Lin check**: if grid-searched RBF keeps picking smallest `gamma` + huge `C`, your underlying task IS fundamentally **Linear**—ship Linear cleanly!"
  ],
  "hintPrompt": "Your `GridSearchCV` for `SVC(kernel='rbf')` picks boundary extreme **`gamma = 1e-4, C = 1000`**, tying `LinearSVC(C=0.2)` identically at `94.1%`. Using Keerthi & Lin's theorem, what is the data telling you, and which model should deploy?",
  "diagnosticQuestions": [
    {
      "id": "svm12_q1",
      "scenario": "You have N = 90 patient samples and P = 20,000 gene expression features (`P >> N`). Why does Linear Kernel outperform RBF practically here?",
      "options": [
        {
          "label": "A",
          "text": "In P = 20,000 dimensions, data easily separates linearly while having only 1 knob C minimizes overfitting & exposes gene weights coef_"
        },
        {
          "label": "B",
          "text": "RBF refuses inputs with more than 100 columns"
        },
        {
          "label": "C",
          "text": "Linear Kernel uses quadratic polynomial features internally"
        },
        {
          "label": "D",
          "text": "Linear Kernel does not depend on labels y"
        }
      ],
      "correct": "A",
      "explanation": "P >> N data separates cleanly with flat L2-regularized planes; skipping gamma avoids overfitting 90 samples while returning interpretable gene weights."
    },
    {
      "id": "svm12_q2",
      "scenario": "If RBF grid search consistently selects tiny gamma (1e-4) and large C (1000), what does Keerthi & Lin's limit tell you cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Data has extreme concentric spirals"
        },
        {
          "label": "B",
          "text": "The optimal boundary behaves essentially LINEARLY — switching to LinearSVC achieves matching accuracy vastly faster!"
        },
        {
          "label": "C",
          "text": "StandardScaler was inverted"
        },
        {
          "label": "D",
          "text": "Polynomial degree 10 is needed"
        }
      ],
      "correct": "B",
      "explanation": "As gamma -> 0+, RBF's first-order Taylor term matches the Linear dot product x^T z directly."
    }
  ],
  "labFileName": "linear_kernel_vs_small_gamma_rbf_lab.py",
  "teacherNote": "Teach the **Two Diagnostic Signals** explicitly: **(1) Linear `Train ~55%, Val ~54%` (`High Bias`) -> Upgrade to RBF/Poly!** **(2) Linear `Train ~99%, Val ~75%` (`High Variance`) -> NEVER jump to RBF; lower `C` or regularize Linear first!** Also spotlight Keerthi & Lin's `gamma -> 0+ => Linear` insight."
};

export default function Topic12() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
