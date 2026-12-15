import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic8_files/rvm_limitations_ood_paradox_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const topicData = {
  "topicIndex": 8,
  "title": "Limitations of RVM",
  "badgeCategory": "Engineering Constraints • Training Cost, Non-Convexity & OOD Nuance",
  "heroSummary": "Every advantage carries a price: **RVM** trades **SVM's fast convex QP guarantee** cleanly for **(1) heavy `O(N^3)` / `O(M^3)` training cost (`fails massive N`)**, **(2) non-convex Marginal Likelihood local maxima (`initialization sensitivity`)**, **(3) Laplace logistic approximation skew**, and **(4) Bishop's far-OOD confidence collapse**!",
  "kpis": [
    {
      "label": "Bottleneck #1",
      "value": "O(N^3) Training",
      "sub": "Dense EM matrix inversion limit"
    },
    {
      "label": "Bottleneck #2",
      "value": "Non-Convex EM",
      "sub": "Multiple local evidence maxima!"
    },
    {
      "label": "Bottleneck #3",
      "value": "Far-OOD Confidence",
      "sub": "Variance shrinks far outside RBFs"
    },
    {
      "label": "Bottleneck #4",
      "value": "No KKT Global Margin",
      "sub": "Slightly less uniform border buffer"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Four Structural Trade-Offs Restricting RVM Outside Small/Medium Data",
      "body": "Before deploying **RVM**, examine its exact engineering weaknesses honestly: **(1) Heavy training complexity (`O(N^3)` in dense Tipping EM vs SVM `O(N)` `LinearSVC`)**; **(2) Non-convex hyperparameter landscape `log p(t | alpha)`**; **(3) Heavy `O(K^3 M^3)` multi-class scaling**; and **(4) Overconfident regression intervals far away from local RBF support** (`Bishop Ch. 7`)!",
      "bulletPoints": [
        "Batch EM inverts an `N x N` Hessian/covariance matrix on early iterations -> crashes RAM past `N ~ 8,000` (`4 GB+ per dense matrix`!).",
        "Unlike SVM's strictly convex QP (`single global w*`), different initial `alpha` or row orderings can land in slightly different local RV subsets.",
        "Joint `K`-class Softmax RVM explodes cubic complexity cleanly by `K^3`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Understanding Bishop's Out-of-Distribution (`OOD`) Variance Paradox",
      "body": "Wait—Topic 1 noted that RVM widens uncertainty inside data gaps between prototypes! Yet check what happens **`100` miles OUTSIDE all data** (`x_new = +100`) when using local RBF bumps `exp(-gamma ||x - x_rv||^2)`: EVERY basis decays cleanly to **`0.0`**, collapsing **`phi(x_new)^T Sigma phi(x_new) -> Sigma_00`** (`claiming surprisingly narrow low uncertainty far into complete unknowns!`).",
      "bulletPoints": [
        "**Inside sparse gaps** (`between RVs`): `Sigma` swells appropriately -> honest warning!",
        "**Far outside local RBF range** (`phi_k -> 0` everywhere): predictive variance paradoxically shrinks down (`opposite of a Gaussian Process!`!).",
        "Never trust raw RBF-RVM variance alone for far-horizon **Bayesian Optimization**."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Mitigating Each RVM Bottleneck Cleanly in Practice",
      "body": "Smart engineering mitigates several gaps: switch dense `O(N^3)` EM cleanly to **Tipping & Faul (2003) Sequential SBL** (`starting at M=1`, keeping cost `O(N * M^2)` instead of `N^3`); run **`2–3` restarts** tracking peak Marginal Likelihood to skip poor local optima; and swap multi-class Softmax cleanly for **`K` One-vs-Rest binary RVMs**!",
      "bulletPoints": [
        "Exceeding `N > 5,000` rows -> skip RVM cleanly and use **`LinearSVC`**, **`RBFSampler`**, or **`LightGBM`**!",
        "Need strict far-OOD exploration error bars -> use exact or sparse **Gaussian Processes (`GP`)** cleanly instead.",
        "Need guaranteed deterministic reproducibility (`regulated finance`) -> pick **convex SVM / Logistic Regression**!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Clear Red-Light Criteria Saying 'Do NOT Pick RVM Here!'",
      "body": "Reject **RVM** immediately when facing: **(1) Huge row counts (`N > 10,000`)**, **(2) Many mutually exclusive classes (`K > 15` joint)**, **(3) Wide raw sparse TF-IDF matrices (`P = 50,000` text)**, or **(4) Global Bayesian Optimization requiring strict OOD variance escalation**!",
      "bulletPoints": [
        "Huge `N` text/tabular -> `LinearSVC` (`seconds vs hours!`).",
        "Strict global optimization (`BO`) -> `GaussianProcessRegressor`.",
        "Zero-variance compliance audits -> deterministic convex `LogisticRegression / LinearSVC`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Precision Watchmaker (`RVM`) vs. Mass-Production Assembly Line (`LinearSVC`)",
      "text": "A master Swiss watchmaker (`RVM`) crafts an ultra-light, whisper-quiet pocket timepiece (`6` Relevance Vectors) in **two hours**. A factory press (`LinearSVC`) stamps **50,000 reliable quartz watches (`N = 500k`)** cleanly in **two seconds**—pick the right shop for the scale!"
    },
    {
      "title": "Streetlight Beam Collapse Far Outside Town (`Bishop OOD Warning`)",
      "text": "Inside town (`between RBF prototypes`), RVM measures gap shadows accurately. Walk 50 miles out into zero-RBF desert (`all phi_k = 0`) and RVM forgets how far away the nearest streetlight stands—reporting calm low variance (`unlike Gaussian Process, which knows prior darkness everywhere!`)."
    }
  ],
  "comparisonTable": {
    "title": "Root Cause & Workaround Map for All 4 Major RVM Limitations",
    "headers": [
      "Limitation",
      "Mathematical Cause",
      "Impact in Practice",
      "Best Alternative / Fix"
    ],
    "rows": [
      [
        "**Slow Large-`N` Training (`O(N^3)`)**",
        "Initial dense covariance inversion `(beta Phi^T Phi + A)^-1`",
        "Prohibitive RAM & runtime above `N ~ 5k–10k`",
        "Use Tipping-Faul Sequential SBL, or switch to **`LinearSVC / RBFSampler`**"
      ],
      [
        "**Non-Convex Local Optima**",
        "Marginal Likelihood `log|C| + t^T C^-1 t` is non-convex in `alpha`",
        "Restarts / row orders may select slightly different RVs",
        "Track best Evidence across restarts, or use **Convex SVM**"
      ],
      [
        "**Far-OOD Overconfidence (`Bishop`)**",
        "Local RBF features vanish (`phi(x) -> 0`) far away, shrinking `phi^T Sigma phi`",
        "Understates uncertainty far outside training domain",
        "Use **Gaussian Process (`GPR`)** or add global polynomial bases"
      ],
      [
        "**Heavy `K`-Class Softmax Cost**",
        "Coupled Hessian expands `(K*M) x (K*M)` -> `O(K^3 M^3)`",
        "Painfully slow for multi-class `K >= 10` problems",
        "Decompose cleanly into **`K` independent One-vs-Rest RVMs**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Cubic Training Bottleneck (`O(N^3)`)",
      "definition": "Matrix inversion scaling limiting dense EM RVM strictly to small/medium sample counts.",
      "relevance": "Primary reason SVM/LinearSVC handle big data better."
    },
    {
      "term": "Non-Convex Marginal Surface",
      "definition": "Multiple local peaks in `log p(t | alpha)` across positive precision hyper-space.",
      "relevance": "Lack of SVM's guaranteed global uniqueness."
    },
    {
      "term": "Bishop Far-OOD Paradox",
      "definition": "Epistemic variance shrinking back toward bias variance far outside localized RBF prototype ranges.",
      "relevance": "Classic PRML Sec 7.2 limitation vs GPs."
    },
    {
      "term": "Laplace Skew Error",
      "definition": "Approximating skewed non-Gaussian classification posteriors by a single symmetric Gaussian ellipse.",
      "relevance": "Can misestimate extreme tail probabilities slightly."
    },
    {
      "term": "Marginal Pruning Sensitivity",
      "definition": "Aggressive early `alpha -> inf` thresholds permanently dropping weak bases before interactions stabilize.",
      "relevance": "Requires careful threshold tuning (`1e8+`)."
    },
    {
      "term": "Multi-Class `K^3` Explosion",
      "definition": "Coupled Softmax Hessian growing `K` times per axis cleanly, multiplying inversion time by `K^3`.",
      "relevance": "Use binary OvR decompositions cleanly instead."
    }
  ],
  "studioMode": "compare",
  "formulas": [
    {
      "name": "Dense RVM Training Memory & Compute Scaling (`vs Sequential SBL`)",
      "equation": "Dense EM Step 0: O(N^2) RAM & O(N^3) FLOPs     |     Sequential SBL: O(N * M^2) FLOPs  (where active M << N)",
      "note": "For `N = 20,000`: `N^3 = 8 * 10^12` operations (`crashes!`), whereas `LinearSVC` takes `O(20k * P)` (`milliseconds!`)."
    },
    {
      "name": "Bishop Far-OOD Predictive Variance Collapse Proof (`RBF RVM`)",
      "equation": "As ||x* - x_rv|| -> infinity:   phi_RBF(x*) -> [1, 0, ..., 0]^T   ==>   sigma*^2(x*) -> beta^-1 + Sigma_00  (SHRINKING!)",
      "note": "Note how `Gaussian Process` retains `k(x*, x*) = 1.0` minus `k* K^-1 k* -> 0`, yielding FULL max prior uncertainty cleanly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Testing Far-OOD Behavior (`x = +12.0` vs Covered `x in [-3, 3]`)",
      "title": "Seeing RVM Error Bars Shrink Outside Data While Between-Cluster Gaps Swell",
      "detail": "Our `Topic 8 Lab` explicitly constructs an RBF RVM (`without constant bias dominance` or contrasting with/without `1` col!) and measures variance inside gap `x = 0.0` vs far OOD `x = +12.0` against an exact **Gaussian Process (`GPR`)**, proving numerically why `GP` wins Bayesian Optimization!",
      "outcome": "Reproduces Tipping vs Bishop textbook comparison cleanly in 40 lines of NumPy."
    },
    {
      "domain": "Scaling Failure Audit on `50,000`-Row Fraud Tabular Dataset",
      "title": "Why Switching Back to `LinearSVC` / `LightGBM` Was Strictly Right",
      "detail": "Attempting batch RVM EM on `50,000` rows triggered an immediate **`20 GB` MemoryError** attempting to allocate `Phi (50k x 50k)` before step 1 even executed. Pivoting to `LinearSVC` finished cleanly in `1.4 seconds` (`95.1%` ROC-AUC).",
      "outcome": "Always respect `O(N^3)` dense kernel bounds upfront."
    }
  ],
  "pitfalls": [
    "Deploying naive batch **`50,000 x 50,000`** RVM EM matrices (`triggers immediate RAM OOM crash!`).",
    "Using RBF **RVM** blindly as the surrogate inside **Bayesian Optimization (`Expected Improvement`)** where far-OOD confidence collapse kills exploration (`use exact GP instead!`).",
    "Assuming **`mu` weights** from two different RVM initializations will match identically (`non-convex local optima can pick swapped twin RVs cleanly`)."
  ],
  "bestPractices": [
    "Enforce a crisp **`N <= 3,000–5,000` ceiling** for dense kernel RVMs (`unless using low-rank / Tipping-Faul sparse dictionaries`).",
    "Choose **Gaussian Processes (`GPR`)** over RVM whenever **far-outside OOD uncertainty guarantees** outweigh runtime inference speed.",
    "Choose **SVM (`LIBLINEAR / LIBSVM`)** whenever **global convex reproducibility** or **large `N > 10,000` speed** takes priority."
  ],
  "hintPrompt": "Check Bishop's Critique algebraically: For an unbiased local RBF RVM (`no constant 1 column, phi_j(x) = exp(-gamma ||x - x_j||^2)`), evaluate **`sigma*^2(x_new) = beta^-1 + phi(x_new)^T Sigma phi(x_new)`** at **`x_new = +1000.0`**! Does predictive variance approach infinite prior uncertainty or collapse straight down to sensor noise **`beta^-1`**?",
  "diagnosticQuestions": [
    {
      "id": "rvm8_q1",
      "scenario": "Which fundamental computational bottleneck stops Tipping's dense EM RVM from scaling to N = 100,000 training rows?",
      "options": [
        {
          "label": "A",
          "text": "Evaluating test queries takes O(N^3) time"
        },
        {
          "label": "B",
          "text": "Training initially requires O(N^2) Gram memory & O(N^3) Hessian/covariance matrix inversions"
        },
        {
          "label": "C",
          "text": "RVM must solve 100,000 CV folds over C"
        },
        {
          "label": "D",
          "text": "RVM forbids continuous target values"
        }
      ],
      "correct": "B",
      "explanation": "Initializing dense N x N kernel basis and inverting M x M matrices (O(N^3)) hits strict memory & compute walls at scale."
    },
    {
      "id": "rvm8_q2",
      "scenario": "What happens mathematically to an RBF RVM's epistemic predictive variance `phi(x*)^T Sigma phi(x*)` very far away (`x* = 500`) from all training vectors?",
      "options": [
        {
          "label": "A",
          "text": "It explodes cleanly to infinity to signal high ignorance"
        },
        {
          "label": "B",
          "text": "Because localized RBF basis functions decay to 0.0 far out, epistemic variance collapses paradoxically toward zero (Bishop's OOD critique!)"
        },
        {
          "label": "C",
          "text": "It matches Gaussian Process max prior variance identically"
        },
        {
          "label": "D",
          "text": "Noise precision beta flips negative"
        }
      ],
      "correct": "B",
      "explanation": "With phi(x*) -> 0 vector far from observed RVs, phi^T Sigma phi -> 0, making RVM falsely confident far out-of-distribution (unlike GPs)."
    }
  ],
  "labFileName": "rvm_limitations_ood_paradox_lab.py",
  "teacherNote": "Running **`Topic 8 Lab`** live cleanly cements **Bishop's OOD Paradox** forever: inside the data gap **`x = 0.0`**, RVM's epistemic std jumps up nicely; way outside at **`x = 12.0`**, **RVM drops flat back to tiny noise floor `0.10` while Exact Gaussian Process jumps up faithfully to `~1.0`!**"
};

export default function Topic8() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
