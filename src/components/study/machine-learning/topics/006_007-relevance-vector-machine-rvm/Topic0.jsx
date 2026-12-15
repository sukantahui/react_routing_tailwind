import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic0_files/rvm_concept_ard_intro_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Relevance Vector Machine concept",
  "badgeCategory": "Foundations • Sparse Bayesian Kernel Learning",
  "heroSummary": "**Relevance Vector Machine (RVM)**, introduced by Michael Tipping (2001), shares SVM's identical kernel sum functional form `y(x) = sum w_i K(x, x_i) + w_0`—yet learns weights inside a **Sparse Bayesian ARD framework**, achieving **ultra-sparse prototypical vectors**, **calibrated posterior probabilities**, and **zero `C` tuning**!",
  "kpis": [
    {
      "label": "Creator & Year",
      "value": "M. Tipping (2001)",
      "sub": "Sparse Bayesian Learning paradigm"
    },
    {
      "label": "Sparsity Engine",
      "value": "ARD Priors alpha_i",
      "sub": "Independent Gaussian prior per w_i"
    },
    {
      "label": "Native Outputs",
      "value": "P(y=1|x) + sigma(x)",
      "sub": "Calibrated probabilities & uncertainty"
    },
    {
      "label": "Kernel Rule",
      "value": "No Mercer Needed!",
      "sub": "Accepts any arbitrary basis matrix Phi"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Bayesian Sibling to SVM — Sharing Form, Replacing Engine!",
      "body": "Look at an SVM predictor: `y(x) = Σ w_i K(x, x_i) + b`. **RVM** keeps the exact same kernel basis architecture over training inputs, yet swaps out Vapnik's deterministic QP margin optimization for **Hierarchical Bayesian Inference (`Automatic Relevance Determination`)**, attaching an independent precision hyperparameter **`alpha_i`** to every individual weight `w_i`!",
      "bulletPoints": [
        "Maximizing **Marginal Likelihood (`Type-II ML / Evidence`)** drives redundant `alpha_i -> infinity`!",
        "Whenever `alpha_i -> infinity`, posterior distribution over `w_i` collapses sharply to **`w_i = 0`** (`pruned cleanly!`).",
        "Surviving non-zero training exemplars (`often 5x–15x fewer than SVM!`) are called **Relevance Vectors**."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Three Famous SVM Limitations RVM Was Built to Solve",
      "body": "Despite its immense success, classic **SVM** carries structural compromises: **(1)** deterministic outputs (`no genuine uncertainty / probabilities without post-hoc Platt scaling`), **(2)** Support Vector count grows roughly linearly with dataset size `N` (`bloating inference latency`), and **(3)** strict **Mercer PSD kernel constraints** + sensitive `C` / `epsilon` grid search!",
      "bulletPoints": [
        "RVM outputs smooth calibrated posterior distributions natively from Bayesian weight uncertainty.",
        "Eliminates cross-validation over `C` (`or SVR epsilon`) cleanly—`noise variance` learns automatically from data!",
        "Retains **far fewer vectors** (`prototypical centers instead of all messy boundary dots`), cutting inference latency dramatically."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Hierarchical Model: Likelihood -> Gaussian Weight Priors -> Evidence",
      "body": "Place zero-mean Gaussian priors over every basis weight **`p(w | alpha) = Π N(w_i | 0, alpha_i^-1)`**. Instead of tuning `N` precisions manually (`impossible by CV!`), maximize the marginalized log **Model Evidence `p(t | alpha, beta)`** iteratively (`EM or Tipping-Faul Sequential Addition`)!",
      "bulletPoints": [
        "Step 1 (`E-like Posterior`): compute exact Gaussian weight mean `mu` & covariance `Sigma` (`analytic in Regression, Laplace approx in Classification`).",
        "Step 2 (`M-like Hyper-Update`): update `alpha_i^new = gamma_i / mu_i^2` (`pruning basis i once alpha_i > 1e9`).",
        "Predict unseen `x*` cleanly by integrating out full weight covariance `Sigma`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When RVM Excels vs. When Classic SVM Still Rules",
      "body": "Choose **RVM** on **small-to-medium datasets (`N <= ~3,000`)** where **compact edge prediction latency**, **non-Mercer domain bases**, or **principled uncertainty error bars** are vital; choose **SVM (`LIBSVM / LinearSVC`)** for **`N > 10,000`** rows or guaranteed **single global convex solutions**!",
      "bulletPoints": [
        "Ideal: embedded IoT / microcontroller edge scoring where storing only 6 vectors instead of 90 matters.",
        "Ideal: safety-critical medical triage / scientific curves needing `± sigma(x*)` epistemic error bounds.",
        "Avoid default batch EM RVM on `N = 50,000` (`O(N^3)` initial matrix inversions blow up vs SVM's `O(N)` `LinearSVC`!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Tightening Individual Rubber Bands (`alpha_i`) Until Idle Wires Snap to Zero",
      "text": "Think of every weight `w_i` tethered toward zero by its **own personal rubber band tension `alpha_i`**. Evidence maximization loosens tension on **useful cluster prototypes** while ratcheting useless redundant wires to **`infinity`**, snapping non-essential vectors cleanly to `0.000`!"
    },
    {
      "title": "Lighthouse Beacons (`RVM`) vs. Border Police (`SVM`)",
      "text": "**SVM** lines officers directly up and down the contested fence edge (`Support Vectors`). **RVM** instead parks just **2 or 3 central lighthouse towers (`Relevance Vectors`)** deep inside each town's core—guiding ships cleanly across both probability contours using 80% fewer staff!"
    }
  ],
  "comparisonTable": {
    "title": "Conceptual Overview: RVM vs. SVM Foundations",
    "headers": [
      "Dimension",
      "Relevance Vector Machine (RVM)",
      "Support Vector Machine (SVM)"
    ],
    "rows": [
      [
        "Inference Paradigm",
        "**Bayesian Probabilistic (Posterior)**",
        "Frequentist Deterministic (Margin Geometry)"
      ],
      [
        "Sparsity Mechanism",
        "**ARD Marginal Likelihood (`alpha_i -> inf`)**",
        "KKT Complementary Slackness (`y f >= 1`)"
      ],
      [
        "Kept Vector Role",
        "**Prototypical Cluster Anchors (`Very Few`)**",
        "Boundary Guard Points (`Can Be Many`)"
      ],
      [
        "Probability & Error Bars",
        "**Native Posterior Mean + Variance!**",
        "Requires Post-Hoc Platt Scaling (`SVC prob=True`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Relevance Vector Machine (RVM)",
      "definition": "Bayesian kernel model pairing SVM functional form with independent ARD Gaussian priors for extreme sparsity & calibrated uncertainty.",
      "relevance": "Tipping (2001) Bayesian counterpart to SVM."
    },
    {
      "term": "Automatic Relevance Determination (ARD)",
      "definition": "Bayesian prior assigning each individual basis weight `w_i` its own precision `alpha_i`, pruning irrelevant terms cleanly.",
      "relevance": "Drives 85–97% of bases strictly to 0."
    },
    {
      "term": "Relevance Vectors",
      "definition": "The sparse subset of training inputs whose basis functions survive ARD pruning (`finite alpha_i, w_i != 0`).",
      "relevance": "Represent prototypical data exemplars."
    },
    {
      "term": "Type-II Maximum Likelihood",
      "definition": "Optimizing hyperparameters `(alpha, beta)` by maximizing Marginal Likelihood after integrating weights `w` out.",
      "relevance": "Automatically embeds Occam's Razor penalty."
    },
    {
      "term": "Laplace Approximation",
      "definition": "Fitting a Gaussian `N(mu_MAP, Sigma)` around the mode of the sigmoid log-posterior for non-Gaussian binary RVM.",
      "relevance": "Enables closed-form analytical updates in Classification."
    },
    {
      "term": "Epistemic Uncertainty (`sigma*`)",
      "definition": "Predictive output standard deviation widening honestly wherever queries venture away from observed training prototypes.",
      "relevance": "Flags out-of-distribution unknowns reliably."
    }
  ],
  "studioMode": "ard",
  "formulas": [
    {
      "name": "RVM Kernel Linear Model & Independent ARD Prior",
      "equation": "y(x; w) = sum_{i=1..N} w_i K(x, x_i) + w_0     |     p(w | alpha) = prod_{i=0..N} N(w_i | 0, alpha_i^-1)",
      "note": "Unlike uniform Ridge (`one global alpha`), every single weight `w_i` owns its private precision `alpha_i`!"
    },
    {
      "name": "Bayesian Occam Marginal Likelihood Integration",
      "equation": "p(t | alpha, beta) = integral p(t | w, beta) * p(w | alpha) dw",
      "note": "Integrating weights out yields balanced fit-vs-complexity determinant `|C|` (`Bayesian Occam's Razor`) without cross-validation!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Wearable Edge ECG Arrhythmia Classifier (`Limited Flash RAM`)",
      "title": "Cutting Stored Runtime Templates from `180` SVs Down to `14` RVs",
      "detail": "Deploying an RBF SVM (`N = 1,200`) onto a tiny wearable microcontroller demanded storing `180` float vectors (`15%` SVs). Switching identically configured RBF kernel into **RVM** pruned redundant boundary pulses cleanly down to **`14` Relevance Vectors (`1.2%`)** with identical `96.8%` F1 AND calibrated `P(arrhythmia | beat)` scores!",
      "outcome": "`12.8x` faster battery inference + built-in clinical probability flagging."
    },
    {
      "domain": "Solar Output Forecasting (`Uncertainty Interval Dispatch`)",
      "title": "Generating Honest Error Bars on Cloudy vs. Clear Days",
      "detail": "RVM Regression predicted hourly rooftop power using just `9` prototypical days out of `400` (`4x` fewer than SVR `epsilon`-tube), while widening predictive error band `±2 sigma(x*)` smoothly across rare monsoon conditions.",
      "outcome": "Grid dispatchers priced reserve storage safely using native Bayesian error bounds."
    }
  ],
  "pitfalls": [
    "Expecting RVM to scale to `100,000` training rows cleanly via Tipping's dense EM (`initial O(N^3)` covariance matrix inversion explodes memory/time!`).",
    "Thinking **Relevance Vectors** sit on class borders like **Support Vectors** (`EXACT OPPOSITE! RVs typically sit deep inside dense prototypical cores while boundary noise gets pruned!`).",
    "Forgetting RVM's `alpha` Marginal Likelihood surface is **NON-CONVEX**, meaning different initializations can settle into different sparse subsets."
  ],
  "bestPractices": [
    "Always standardize numeric input columns (`StandardScaler`) cleanly before building kernel design matrices `Phi`.",
    "Compare RVM cleanly against SVM on small/medium datasets (`N < 3,000`) when **tiny runtime footprint** or **uncertainty quantification** holds primary value.",
    "Prune columns aggressively once `alpha_i > 1e8..1e10` during training (`shrinking M x M inverse cleanly from O(N^3) down to O(M^3)`!)."
  ],
  "hintPrompt": "Suppose an `N = 200` dataset produces **`38` Support Vectors** under RBF SVM vs **`6` Relevance Vectors** under RBF RVM with identical `96%` test accuracy. Where visually do those `6` Relevance Vectors tend to sit compared to the `38` Support Vectors?",
  "diagnosticQuestions": [
    {
      "id": "rvm0_q1",
      "scenario": "How does RVM enforce extreme model sparsity without relying on Support Vector margin slackness?",
      "options": [
        {
          "label": "A",
          "text": "Each weight w_i has an independent Gaussian ARD prior precision alpha_i driven toward infinity by Evidence Maximization"
        },
        {
          "label": "B",
          "text": "RVM drops all samples whose functional margin exceeds 1.0 using KKT QP"
        },
        {
          "label": "C",
          "text": "RVM applies Lasso L1 coordinate soft-thresholding strictly"
        },
        {
          "label": "D",
          "text": "RVM trains 50 bagged random decision trees first"
        }
      ],
      "correct": "A",
      "explanation": "Automatic Relevance Determination (ARD) places a private alpha_i prior per weight; maximizing marginal likelihood drives redundant alphas to infinity, pruning w_i -> 0."
    },
    {
      "id": "rvm0_q2",
      "scenario": "Why does RVM NOT require cross-validation search over SVM hyperparameters C or SVR epsilon?",
      "options": [
        {
          "label": "A",
          "text": "RVM sets every weight identically to 1.0"
        },
        {
          "label": "B",
          "text": "Type-II Maximum Likelihood optimizes noise variance and per-weight precisions automatically via Marginal Likelihood Occam's Razor"
        },
        {
          "label": "C",
          "text": "RVM always maximizes Hard-Margin clearance 2/||w||"
        },
        {
          "label": "D",
          "text": "RVM only fits 1-dimensional linear lines"
        }
      ],
      "correct": "B",
      "explanation": "Integrating weights w out analytically yields an Occam Marginal Likelihood balancing fit against complexity automatically."
    }
  ],
  "labFileName": "rvm_concept_ard_intro_lab.py",
  "teacherNote": "Open Module `006_007` by drawing **SVM vs RVM** cleanly side-by-side: identical kernel sum `y(x) = Σ w_i K(x, x_i) + b`, totally opposite training machinery (**Vapnik Convex Margin Police on border** vs. **Tipping Sparse Bayesian Lighthouses in cores**)."
};

export default function Topic0() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
