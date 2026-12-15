import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic6_files/sparsity_krr_svr_rvm_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Sparsity concept",
  "badgeCategory": "Compression Theory • L1 Diamonds vs. KKT Margins vs. Bayesian ARD",
  "heroSummary": "**Sparsity** means representing a complex predictor using only a **tiny fraction of non-zero parameters or training vectors** (`w_i = 0` or `alpha_i = 0`)—cutting RAM/CPU latency, boosting robustness (`Occam's Razor`), and separating **SVM sample sparsity**, **Lasso feature sparsity**, and **RVM's extreme Bayesian pruning**!",
  "kpis": [
    {
      "label": "Feature Sparsity",
      "value": "Lasso / L1-SVM",
      "sub": "Drops irrelevant input columns w_j=0"
    },
    {
      "label": "Sample Sparsity (SVM)",
      "value": "alpha_i = 0 (KKT)",
      "sub": "Drops comfortable margins > 1"
    },
    {
      "label": "Extreme Sparsity (RVM)",
      "value": "alpha_i -> inf (ARD)",
      "sub": "Student-t axis needles keep ~2-10%"
    },
    {
      "label": "Payoff",
      "value": "Fast + Compact + Clean",
      "sub": "Slashes memory & inference latency"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Distinct Flavors of Sparsity Across Machine Learning",
      "body": "Calling a model 'sparse' hides an essential question: **Sparse in WHAT (`columns vs rows`) and WHY (`convex kink vs KKT vs Bayes`)**? Look closely at the three great sparsity engines in Segment 6: **Lasso (`Module 006_005`)** zeros *input features `w_j`*, **SVM (`006_006`)** zeros *non-margin training rows `alpha_i`*, and **RVM (`006_007`)** zeros *arbitrary kernel prototypes `alpha_i -> inf`* far more aggressively!",
      "bulletPoints": [
        "**Feature Sparsity (`L1 Lasso`)**: keeps `5` features out of `500` columns (`column compression`).",
        "**Dual Margin Sparsity (`SVM`)**: keeps `25%` boundary Support Vectors out of `N` rows (`row compression`).",
        "**Hierarchical Bayesian Sparsity (`RVM`)**: keeps `3%` prototypical Relevance Vectors (`ultra-dense compression!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Sparse Models Beat Dense Models in Engineering & Interpretability",
      "body": "Dense kernel methods (`Kernel Ridge Regression`, `Gaussian Processes`) store **every single `N` training row forever** (`100%` dense -> `O(N)` per test call!). Sparse models unlock **tiny flash footprints**, **microsecond real-time scoring**, **denoised variance control**, and **clear human auditability (`Look strictly at these 5 prototype drivers!`)**.",
      "bulletPoints": [
        "**Storage reduction (`10x–50x`)**: ship compact JSON/weights cleanly to browsers, phones, and IoT sensors.",
        "**Latency gain (`O(#Active)` instead of `O(N)`)**: critical for high-throughput recommendation / streaming loops.",
        "**Generalization guard**: pruning nuisance bases lowers effective parameter volume cleanly (`Occam Factor`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Geometry of Why L2 Fails Sparsity While L1, Hinge & ARD Succeed",
      "body": "Why can't **L2 Ridge / KRR** zero weights? Smooth quadratic circle `||w||_2^2` meets loss contours tangentially off-axis (`tiny w = 0.002`, never exact `0.000`). Sparsity ALWAYS needs either a **non-smooth corner (`L1 Diamond` / `Hinge kink at 1`)** OR a **sharp concave/hyperprior needle (`Bayesian Student-t / ARD`)**!",
      "bulletPoints": [
        "L1 Diamond corner: MSE ellipses snap cleanly onto sharp axis corners (`w_j = 0`).",
        "Hinge flat floor: zero gradient past `y*f >= 1` (`alpha_i = 0` cleanly).",
        "Bayesian Student-t needle star: infinite spike at zero + flat determinant reward `log |C|` cleanly prunes redundant prototypes."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Beware Extreme Over-Pruning (`Underfitting When Too Sparse`)",
      "body": "Sparsity isn't free magic (`if you crush 100 weights down to 1 weight blindly, you underfit wildly!`): validate sparsity trade-offs carefully across **predictive error, calibration, and active parameter count (`Pareto Frontier`)**.",
      "bulletPoints": [
        "Too sparse (`huge L1 alpha` or overly wide kernel width): High Bias (`loses real curve details`).",
        "Dense redundant (`L2 Ridge, KRR`): High storage/latency (`100%` rows kept needlessly`).",
        "Sweet spot: **Pareto elbow (`minimal vectors retaining >= 99% peak validation accuracy`)**!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Packing a Carry-On Backpack (`Dense GP` vs. `SVM` vs. `RVM`)",
      "text": "**Kernel Ridge / GP** packs **every single shirt in your closet (`100%` of `N` training rows)**. **SVM** leaves home shirts behind yet packs **every controversial outfit near the border (`25–40%` SVs)**. **RVM** packs strictly **3 iconic capsules (`3%` RVs)** covering the entire trip effortlessly!"
    },
    {
      "title": "Why Round Balloons Roll Off Axes While Sharp Stars Catch Zeroes",
      "text": "Round L2 contours kiss loss surfaces at tilted arbitrary angles (`zero probability of hitting exact 0.0`). Sharp L1 diamond vertices and needle-like **Student-t ARD priors** poke cleanly right onto coordinate zeros!"
    }
  ],
  "comparisonTable": {
    "title": "Sparsity Spectrum Across Core Kernel & Regression Families",
    "headers": [
      "Algorithm",
      "Zeroing Target",
      "Mechanism",
      "Typical Sparsity Rate",
      "Bias on Retained Weights?"
    ],
    "rows": [
      [
        "**Kernel Ridge / GPR**",
        "None (`0%` Zeroed)",
        "Smooth L2 / Dense Gram",
        "`0%` Zeroed (`100%` kept!)",
        "Uniform L2 shrinkage"
      ],
      [
        "**Lasso (`L1`)**",
        "**Input Features (`w_j`)**",
        "L1 Diamond Kink + Soft Threshold",
        "`30% – 90%` Cols Zeroed",
        "**Yes (`shifts big weights by -λ`)**"
      ],
      [
        "**SVM (`RBF`)**",
        "**Training Samples (`alpha_i`)**",
        "Hinge Flat Tail (`y f >= 1`)",
        "`55% – 85%` Rows Zeroed",
        "Bounded by C (`margin forces`)"
      ],
      [
        "**RVM (`Bayesian ARD`)**",
        "**Basis Vectors (`w_i`)**",
        "Private `alpha_i -> inf` + `log |C|`",
        "**`90% – 98%` Zeroed!**",
        "**Minimal (`heavy Student-t tails`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sample Sparsity",
      "definition": "Fraction of training rows carrying zero dual coefficient (`alpha_i = 0`) at inference.",
      "relevance": "Powers fast kernel evaluation in SVM & RVM."
    },
    {
      "term": "Feature Sparsity",
      "definition": "Fraction of input attributes receiving exact `w_j = 0.0` weight (`Lasso, L1 LinearSVC`).",
      "relevance": "Eliminates useless CSV sensor columns."
    },
    {
      "term": "Dense Kernel (`KRR / GP`)",
      "definition": "Non-sparse quadratic estimators storing ALL `N` non-zero dual weights permanently.",
      "relevance": "Baseline contrast showing why SVM/RVM matter."
    },
    {
      "term": "Occam's Razor Sparsity",
      "definition": "Selecting the simplest concise representation explaining data cleanly without overfitting.",
      "relevance": "Drives test robustness & low variance."
    },
    {
      "term": "Pareto Sparsity Frontier",
      "definition": "Trade-off curve plotting Validation Metric vs `% Retained Vectors / Features` cleanly across models.",
      "relevance": "Identifies optimal compression elbow."
    },
    {
      "term": "Shrinkage Bias vs. Pruning",
      "definition": "Lasso pulls large non-zero weights inward linearly, whereas ARD prunes small weights cleanly with near-zero large-tail drag.",
      "relevance": "Key theoretical advantage of SBL/RVM."
    }
  ],
  "studioMode": "ard",
  "formulas": [
    {
      "name": "Compression & Prediction Speedup Law (`RVM vs GP/KRR vs SVM`)",
      "equation": "Inference FLOPs Ratio = M_active / N     |     Sparsity Ratio = 1 - (M_active / N)",
      "note": "Dropping `M_active` from `1,000` (`KRR`) -> `250` (`SVM`) -> `20` (`RVM`) yields `98%` FLOP reduction!"
    },
    {
      "name": "Comparing L2 vs L1 vs Student-t Penalty Geometry",
      "equation": "L2: sum(w_i^2)  [No Zeros]    <    L1: sum|w_i|  [Convex Sparse, Biased]    <    ARD: sum log(|w_i| + eps)  [Super-Sparse, Unbiased!]",
      "note": "Notice Student-t behaves near zero like **log-concave needle (`sharper than L1!`)** cleanly preserving strong tails!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing KRR, SVR, and RVM on Identical `N = 120` Sensor Curves",
      "title": "Pareto Frontier Audit (`100%` vs `45%` vs `7%` Vectors Retained)",
      "detail": "Trained identically scaled RBF kernels (`gamma = 0.3`) on a noisy temperature calibration curve (`N = 120`): **Kernel Ridge** kept **`120/120` (`0% sparse`, `RMSE 0.041`)**, **SVR** kept **`54/120` (`55% sparse`, `RMSE 0.042`)**, and **RVM** kept **`8/120` (`93.3% sparse`, `RMSE 0.039`)**!",
      "outcome": "RVM achieved BEST accuracy AND **15x fewer runtime dots than KRR (`6.7x` vs SVR)**."
    },
    {
      "domain": "Understanding Why Dense Models Fail High-Throughput Streaming",
      "title": "Why Real-Time Ad Scoring Drops `100%` Dense GP/KRR",
      "detail": "Scoring 50,000 requests/sec cannot scan 10,000 stored kernel distances per query (`500 million exp() calls/sec`!). Pruning via **Sparse RVM** (`20` RVs) cuts compute cleanly by `500x`!",
      "outcome": "Sparsity unlocks kernel expressiveness inside strict latency SLAs."
    }
  ],
  "pitfalls": [
    "Thinking **`Lasso` (`feature sparsity`)** and **`SVM/RVM` (`sample sparsity`)** compress the same axis (`Lasso drops features/columns w_j; Kernel SVM/RVM drop training rows/exemplars!` — unless Linear/ARDRegression runs on columns directly).",
    "Assuming **L2 Kernel Ridge Regression** ever produces exact zero dual weights (`never! Smooth L2 keeps all 100% rows active`).",
    "Chasing `99%` sparsity blindly even after validation accuracy tanks (`over-pruning causes severe High Bias!`)."
  ],
  "bestPractices": [
    "Plot **Active Parameters (`M_active`) vs Validation Score** across **KRR (`dense`)**, **SVM (`margin`)**, and **RVM (`ARD`)** cleanly.",
    "Clarify explicitly in architecture reviews whether your bottleneck demands **Feature Sparsity** (`fewer columns`) or **Sample Sparsity** (`fewer prototypes`).",
    "Always pair sparse kernel pruning with standardized input scaling cleanly."
  ],
  "hintPrompt": "Rank **`Kernel Ridge Regression (KRR)`**, **`SVM`**, and **`RVM`** strictly from **DENSEST (`most retained training rows`)** to **SPARSEST (`fewest retained rows`)** on a noisy `N = 500` non-linear regression curve, explaining briefly WHY each achieves that level!",
  "diagnosticQuestions": [
    {
      "id": "rvm6_q1",
      "scenario": "Rank Kernel Ridge Regression (KRR), Soft RBF SVM, and RVM from MOST retained vectors (densest) to FEWEST retained vectors (sparsest) on noisy overlapping data:",
      "options": [
        {
          "label": "A",
          "text": "RVM (densest) > SVM > KRR (sparsest)"
        },
        {
          "label": "B",
          "text": "KRR (100% dense, N vectors) > SVM (margin/slack vectors) > RVM (fewest prototype vectors!)"
        },
        {
          "label": "C",
          "text": "SVM (100% dense) > KRR > RVM"
        },
        {
          "label": "D",
          "text": "All three retain identical 50% vectors"
        }
      ],
      "correct": "B",
      "explanation": "L2 KRR retains all 100% N dual weights; Hinge SVM drops comfortable non-SVs safely outside >=1; ARD RVM prunes even borderline clutter to ~2-10%."
    },
    {
      "id": "rvm6_q2",
      "scenario": "Which fundamental distinction separates standard Lasso (`L1`) sparsity from Kernel `RVM` sparsity?",
      "options": [
        {
          "label": "A",
          "text": "Lasso zeroes input features (columns w_j) uniformly via convex L1 diamonds; Kernel RVM zeroes redundant training samples (rows) via private Student-t ARD priors"
        },
        {
          "label": "B",
          "text": "Lasso is non-convex while RVM is strictly convex"
        },
        {
          "label": "C",
          "text": "Lasso deletes training samples automatically"
        },
        {
          "label": "D",
          "text": "RVM adds L2 weight penalty evenly without ever setting weights to 0"
        }
      ],
      "correct": "A",
      "explanation": "Lasso achieves convex feature selection; Kernel RVM achieves extreme sample-prototype compression without strong-signal bias."
    }
  ],
  "labFileName": "sparsity_krr_svr_rvm_lab.py",
  "teacherNote": "Compare the **3 Sparsity Mechanisms** directly on one 3-column table (`KRR = 0% sparse`, `SVM = Hinge KKT sample sparsity`, `RVM = ARD Bayesian extreme sample sparsity`, plus `Lasso = L1 feature sparsity`). Running `sparsity_comparison_lab.py` proves `KRR=100% -> SVR~50% -> RVM~10%` right before their eyes!"
};

export default function Topic6() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
