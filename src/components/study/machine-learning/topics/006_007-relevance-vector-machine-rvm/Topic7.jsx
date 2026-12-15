import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic7_files/rvm_advantages_nonmercer_demo_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const topicData = {
  "topicIndex": 7,
  "title": "Advantages of RVM",
  "badgeCategory": "Strengths • Sparsity, Probabilities, Unconstrained Kernels & Auto Tuning",
  "heroSummary": "**Relevance Vector Machines (`RVMs`)** directly address four historic bottlenecks of Support Vector Machines—delivering **ultra-sparse prototypical inference (`5x–15x` faster predictions)**, **calibrated probabilities & error bars**, **freedom from manual `C` / `epsilon` tuning**, and **unrestricted non-Mercer kernels**!",
  "kpis": [
    {
      "label": "Advantage #1",
      "value": "Calibrated Posterior",
      "sub": "Native P(y|x) & variance error bars"
    },
    {
      "label": "Advantage #2",
      "value": "5x – 15x Sparser",
      "sub": "Prototypical RVs beat SVM SV bloat"
    },
    {
      "label": "Advantage #3",
      "value": "Zero C / Eps Tuning",
      "sub": "Marginal Likelihood learns noise & reg"
    },
    {
      "label": "Advantage #4",
      "value": "No Mercer PSD Rule",
      "sub": "Any custom/asymmetric basis works!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Four Pillar Advantages Distinguishing RVM in Tipping's Design",
      "body": "Every architectural choice inside Tipping (2001) targeted concrete SVM pain points cleanly: **(1) Probabilistic Uncertainty**, **(2) Extreme Prototype Compression**, **(3) Elimination of Nuisance Hyperparameters `C` & `epsilon`**, and **(4) Kernel Basis Freedom** without Mercer Positive-Semidefiniteness restrictions!",
      "bulletPoints": [
        "True Bayesian `P(y=1|x)` and continuous `± 2 sigma*(x)` regression intervals out of the box.",
        "`2%–10%` prototype counts instead of SVM's linearly growing `15%–45%` boundary clutter.",
        "Eliminates multi-dimensional grid search over regularization **`C`** & regression tube **`epsilon`** cleanly."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Eliminating Mercer Restrictions Unlocks Domain Engineering",
      "body": "In real bioinformatics, text analytics, and industrial vision, natural domain similarity functions (`e.g. asymmetric KL divergences, dynamic time-warping DTW alignments, negative-sigmoid correlations, or mixed rectangular dictionaries`) frequently **violate Mercer PSD symmetry**! SVM dual solvers crash or lose convexity there—**RVM** handles EVERY `Phi` seamlessly cleanly because `Phi^T B Phi + A` stays Positive Definite for **ANY matrix `Phi`**!",
      "bulletPoints": [
        "Works smoothly on **non-square dictionaries `Phi` (`N x M` with `M != N`)** (`e.g. custom wavelet + polynomial pools`).",
        "Supports asymmetric time-series similarities like DTW (`Dynamic Time Warping`) natively.",
        "Lets engineers blend heterogeneous domain descriptors without PSD math checks!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Quantifying Gains in Embedded, Medical & Active-Learning Benchmarks",
      "body": "Benchmark gains concretely whenever defending RVM choices: track **Model Footprint (`Bytes / # Vectors`)**, **Inference Latency (`ms per query`)**, **Log-Loss / Brier Calibration**, AND **CV Setup Time saved (`no C * epsilon nested loops`)**!",
      "bulletPoints": [
        "Edge Inference: cutting `200` SVs down to `12` RVs trims runtime power & RAM `~16x`!",
        "Active Learning: querying high `phi(x*)^T Sigma phi(x*)` cuts costly wet-lab labeling expenses.",
        "Clinical Safety: probability calibration warns human reviewers automatically on borderline cases (`P ~ 0.50`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When These Advantages Outweigh RVM's Heavier Training Cost",
      "body": "RVM delivers unmatched net ROI whenever **inference runs millions of times on constrained edge hardware (`wearables, drones, embedded controllers`)** OR **small/medium high-value data (`N = 100..3,000`)** demands calibrated probabilities and heterogeneous non-Mercer bases!",
      "bulletPoints": [
        "Train once offline (`seconds on workstation`), deploy ultra-lightweight 10-RV JSON to 1,000,000 devices!",
        "Scientific experiments (`material design, bio-assays`) needing uncertainty bands cleanly without tuning `epsilon`.",
        "Contrast clearly against Topic 8 (`Limitations`) so engineering choices stay rigorously balanced."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Swiss Army Plug (`Any Kernel Accepted!`) vs. Strict Mercer Voltage Adapter",
      "text": "**SVM Dual QP** requires strictly verified symmetric PSD Mercer outlets (`else short-circuits non-convex!`). **RVM** acts like a universal power converter: plug **DTW scores, asymmetric string rules, wavelets, or non-square basis pools** straight into `Phi` seamlessly!"
    },
    {
      "title": "Built-In Auto-Calibration Instead of Clunky Aftermarket Add-Ons",
      "text": "Getting calibrated probabilities + compact speed in SVM demands fitting `SVC` + 5-fold Platt scaling + manual `(C, eps, gamma)` grid search across hundreds of boundary SVs. RVM delivers **calibrated probs, noise variance, AND `10x` fewer vectors** natively in ONE Bayesian engine!"
    }
  ],
  "comparisonTable": {
    "title": "Concrete Pain Points Solved Directly by RVM",
    "headers": [
      "Classic SVM Bottleneck",
      "How RVM Resolves It Directly",
      "Practical Payoff"
    ],
    "rows": [
      [
        "Deterministic Margin Score Only (`no uncertainty`)",
        "Gaussian weight posterior `N(mu, Sigma)` + Laplace/Conjugate prediction",
        "**True `P(y|x)` + `±2 sigma*(x)` intervals**"
      ],
      [
        "Bloated `# Support Vectors` on noisy data (`O(N)`)",
        "Type-II Evidence `log |C|` prunes redundant edges cleanly (`alpha -> inf`)",
        "**`5x–15x` fewer stored prototypes & faster inference**"
      ],
      [
        "Manual CV grid tuning for **`C`** & **`epsilon`**",
        "Marginal Likelihood optimizes precision `alpha_i` & noise `beta` automatically",
        "**Saves CV tuning passes (`except basis width gamma`)**"
      ],
      [
        "Strict **Mercer PSD (`K = K^T, eig >= 0`)** restriction",
        "Treats kernel columns as linear basis `Phi` (`Phi^T B Phi + A` ALWAYS PD!)",
        "**Handles arbitrary non-PSD / asymmetric / mixed bases!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Non-Mercer Basis Freedom",
      "definition": "Ability to pass asymmetric, indefinite (`negative eigenvalues`), or rectangular `N x M` matrices straight into RVM.",
      "relevance": "Unlocks DTW, Sigmoid, & mixed bases safely."
    },
    {
      "term": "Hyperparameter Self-Tuning",
      "definition": "Automatic estimation of weight precisions `alpha` and observation noise variance `1/beta` via Evidence Maximization.",
      "relevance": "Eliminates brittle C and epsilon grids."
    },
    {
      "term": "Ultra-Compact Edge Model",
      "definition": "Shipping `< 15` Relevance Vectors instead of hundreds of Support Vectors to edge/embedded chips.",
      "relevance": "Maximizes battery & microsecond throughput."
    },
    {
      "term": "Native Brier Calibration",
      "definition": "Probabilistic reliability derived analytically from posterior covariance `Sigma` without ad-hoc Platt fits.",
      "relevance": "Crucial in risk/triage pipelines."
    },
    {
      "term": "Prototypical Explanation",
      "definition": "Explaining model behavior using a small handful of clean canonical training centroids (`RVs`).",
      "relevance": "Intuitive human inspection vs noisy edge SVs."
    },
    {
      "term": "Reduced CV Leakage Risk",
      "definition": "Skipping CV search over `C, epsilon` shrinks multiple-testing hyperparameter overfitting on tiny datasets.",
      "relevance": "Frees data from nested grid splits."
    }
  ],
  "studioMode": "compare",
  "formulas": [
    {
      "name": "Proof Why Non-Mercer Basis `Phi` Always Yields Valid Positive-Definite Posterior",
      "equation": "For ANY N x M matrix Phi (even asymmetric/indefinite!):   v^T (Phi^T B Phi + A) v = || B^(1/2) Phi v ||_2^2 + v^T A v > 0",
      "note": "As long as diagonal precisions `alpha_i > 0` and likelihood curvatures `B_ii >= 0`, inverse **`Sigma`** ALWAYS exists safely!"
    },
    {
      "name": "Hyperparameter Search Reduction Count (`SVR vs RVM Regression`)",
      "equation": "SVR Grid: |C| * |eps| * |gamma|  (e.g. 7 * 5 * 7 = 245 * 5 folds = 1,225 fits!)   vs   RVM: |gamma| only (~7 fits!)",
      "note": "Marginal Likelihood automates `alpha` (`C` analog) and `beta` (`epsilon` noise analog) cleanly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "ECG & Time-Series Gesture Recognition via **DTW (Dynamic Time Warping)**",
      "title": "Running Indefinite Non-Mercer DTW Similarity Directly Inside RVM!",
      "detail": "DTW elasticity distance **`exp(-gamma DTW(x, z)^2)`** is notoriously **non-Mercer (`negative Gram eigenvalues!`)**, causing `SVC(kernel='precomputed')` dual solvers to fail or stall non-convexly. Feeding that exact DTW basis cleanly into **RVM Classification** ran smoothly and retained strictly `11` prototypical gestures!",
      "outcome": "`97.4%` gesture accuracy with native uncertainty scoring impossible in strict QP SVM."
    },
    {
      "domain": "Tiny Environmental Sensor Node (`ESP32 Battery Budget`)",
      "title": "Cutting Prediction Energy Consumption 14x via 1-Tick RV Scoring",
      "detail": "Deploying `SVC(rbf)` (`140` SVs, `12` dims) onto ESP32 consumed too much SRAM and wake-up battery ms. Identical accuracy **RVM (`10` RVs)** reduced SRAM arrays & math loops cleanly by **`14x`**, doubling battery intervals.",
      "outcome": "Field hardware shipped comfortably within tiny flash & latency envelopes."
    }
  ],
  "pitfalls": [
    "Claiming RVM needs **ZERO hyperparameters at all** (`careful! Basis width gamma / length-scale STILL needs choosing or gradient tuning cleanly in RBF RVM!` Only `C` and `epsilon` vanish!).",
    "Claiming RVM is **always faster to TRAIN than SVM** (`EXACT OPPOSITE! RVM is faster at TEST/INFERENCE time due to sparsity, while typically SLOWER at TRAINING time than SMO/LIBLINEAR!` ).",
    "Claiming non-Mercer kernels make **RVM optimization globally convex** (`training stays non-convex wrt alpha regardless of Mercer!` Only inner regression/IRLS weights solve cleanly!)."
  ],
  "bestPractices": [
    "State the **Train vs Test Speed Asymmetry** clearly: **RVM = Slower Train, Much Faster Test (`#RV << #SV`)**!",
    "Highlight **Non-Mercer Compatibility (`Phi^T B Phi + A` ALWAYS PD!)** cleanly as a superpower for DTW / domain kernels.",
    "Benchmark **`SVC(probability=True)`** vs **`RVM`** on BOTH **Brier Log-Loss** AND **Inference Latency** (`not raw train time!`)."
  ],
  "hintPrompt": "Suppose your manager complains: 'GridSearchCV over `(C, epsilon, gamma)` on our `N = 400` sensor dataset took 1,200 cross-validation fits, the model stores 180 Support Vectors on our tiny drone chip, and our DTW similarity kernel crashed LIBSVM (`non-PSD error`)!' Which 3 **Advantages of RVM** cure ALL 3 problems in one move?",
  "diagnosticQuestions": [
    {
      "id": "rvm7_q1",
      "scenario": "Why can RVM smoothly use a non-Mercer asymmetric or indefinite similarity matrix Phi while Dual SVM QP fails?",
      "options": [
        {
          "label": "A",
          "text": "RVM transforms non-Mercer matrices via Cholesky into Euclidean distance"
        },
        {
          "label": "B",
          "text": "RVM treats Phi columns as standard Bayesian linear regressors whose Hessian (Phi^T B Phi + A) remains strictly Positive Definite for ANY arbitrary matrix Phi!"
        },
        {
          "label": "C",
          "text": "RVM drops negative rows automatically before solving"
        },
        {
          "label": "D",
          "text": "RVM replaces all kernels with Linear x^T z"
        }
      ],
      "correct": "B",
      "explanation": "Phi^T B Phi is guaranteed PSD for any rectangular matrix Phi regardless of whether Phi itself is symmetric or PSD."
    },
    {
      "id": "rvm7_q2",
      "scenario": "Wait — which statement accurately summarizes RVM's speed advantage vs SVM?",
      "options": [
        {
          "label": "A",
          "text": "RVM is MUCH FASTER at inference/prediction time (`5x-15x fewer Relevance Vectors`), though usually slower at training time (`O(M^3)`)"
        },
        {
          "label": "B",
          "text": "RVM trains faster than LinearSVC on 500k rows"
        },
        {
          "label": "C",
          "text": "SVM predicts faster because Support Vectors ignore kernel math"
        },
        {
          "label": "D",
          "text": "Both take identical inference and training times"
        }
      ],
      "correct": "A",
      "explanation": "Extreme RV compression slashes test-time dot/kernel calls, trading heavier Bayesian training iterations upfront."
    }
  ],
  "labFileName": "rvm_advantages_nonmercer_demo_lab.py",
  "teacherNote": "Two classic exam misconceptions to prevent immediately: **(1)** `RVM is faster at PREDICTION, NOT training!` and **(2)** `RVM removes C & epsilon, NOT kernel width gamma!` Make sure every student distinguishes those cleanly."
};

export default function Topic7() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
