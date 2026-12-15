import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic9_files/worked_example_1_comparing_logistic_regression_and_knn_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import { questions } from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Worked Example 1: Comparing Logistic Regression and KNN",
  "badgeCategory": "End-to-End Walkthrough • Parametric Linear vs Non-Parametric Local KNN",
  "heroSummary": "Compare **Scaled Logistic Regression (L2)** directly against **Scaled K-Nearest Neighbors (KNN)** across identical Stratified 5-Fold CV splits (`after exposing how omitting StandardScaler breaks KNN cleanly!`): inspect linear vs curved geometry, probability calibration (`Log-Loss`), O(d) vs O(N) inference latency, and locked Test certification!",
  "kpis": [
    {
      "label": "Contender A",
      "value": "Logistic (L2)",
      "sub": "0.02 ms/batch, Top Log-Loss"
    },
    {
      "label": "Contender B",
      "value": "KNN (Tuned k)",
      "sub": "Curved pockets, slower O(N)"
    },
    {
      "label": "Scaling Impact",
      "value": "+18% KNN Jump",
      "sub": "Unscaled ruins distance!"
    },
    {
      "label": "Final Judge",
      "value": "Sealed X_test (1x)",
      "sub": "Zero fold-leakage fair race"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Exact Comparison Does Worked Example 1 Execute Step-by-Step?",
      "body": "Evaluating customer subscription / triage outcomes across `[Tenure_Months, Monthly_Fee_INR (100..5000), Support_Calls]` where `Monthly_Fee_INR` carries 1,000x larger raw variance than `Support_Calls`: we compare **Unscaled KNN (`broken trap!`)**, **Fold-Scaled Logistic Regression (`C` tuned via CV)**, and **Fold-Scaled KNN (`k in [3, 7, 13, 21]` tuned via CV)** cleanly across shared folds!"
    },
    {
      "heading": "Why Must Both `StandardScaler` Fits Live Inside the 5-Fold CV Loop?",
      "body": "Computing `mean, std` once on `X_all` leaks Validation fold scales. Fitting `mu, sd` cleanly per training fold ensures both **Logistic** (`smooth gradient conditioning`) and **KNN** (`equal Euclidean feature weighting`) remain strictly leak-free."
    },
    {
      "heading": "How Do Accuracy, Log-Loss Calibration, and Inference Speed Contrast Between Logistic and KNN?",
      "body": "Logistic excels in **probability calibration (`low Log-Loss`), blazing `O(d)` prediction speed, and coefficient interpretability**. Tuned KNN captures **curved non-linear zones** without explicit feature engineering yet scales slowly **`O(N_train * d)`** per query AND degrades cleanly as noisy dimensions `p` increase!"
    },
    {
      "heading": "When Should You Pick Logistic vs KNN After Checking Worked Example 1's Table?",
      "body": "Pick **KNN** strictly when `N_train` stays moderate (`< 50k`), dimensionality stays low (`< 15` scaled continuous signals), non-linear pockets boost CV F1 significantly (`e.g. +5%`), AND latency SLA permits KD-tree/index scan; pick **Logistic** whenever scales vary wildly across wide dimensions, probabilities feed Expected-Value math, or `<1ms` speed rules!"
    }
  ],
  "metaphors": [
    {
      "icon": "📏",
      "title": "Equalizing Ruler Scales Before Measuring Distance",
      "text": "Without `StandardScaler`, comparing `MonthlyFee (₹5,000)` beside `SupportCalls (0..6)` makes KNN effectively 1D—blind to `SupportCalls` completely!"
    },
    {
      "icon": "⚡",
      "title": "Formula Card (`Logistic`) vs Filing Cabinet Lookup (`KNN`)",
      "text": "Logistic memorizes a tiny 4-number formula card (`0.02 ms`), whereas KNN hauls the entire 1,000-row patient binder to every doctor visit (`O(N)` memory & query cost)."
    },
    {
      "icon": "🎯",
      "title": "Smooth Gradient Odds vs Coarse Neighbor Fraction",
      "text": "At `k=11`, KNN can only emit 12 discrete probabilities (`0/11, 1/11, ..., 11/11`) while Logistic emits smooth calibrated continuum odds."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Comparison Criterion",
      "Scaled Logistic Regression",
      "Scaled KNN (`k=11`)",
      "Unscaled KNN (Trap!)"
    ],
    "rows": [
      [
        "5-Fold CV Accuracy / F1",
        "Strong (`clean linear fit + low bias/var`)",
        "**Higher ONLY if true boundary strongly curved!**",
        "Collapses (`dominated solely by ₹5,000 fee column!`)"
      ],
      [
        "Probability Calibration (`Log-Loss`)",
        "**Lowest / Cleanest** (Directly minimizes Cross-Entropy)",
        "Coarse step fractions (`c / k`), higher Log-Loss on tails",
        "Severe miscalibration"
      ],
      [
        "Training vs Inference Time",
        "Moderate Fit (`Gradient`), **Ultra-fast `O(d)` Infer**",
        "Instant `0ms` Fit, **Slow `O(N * d)` Infer**",
        "Equally slow inference"
      ],
      [
        "Behavior With 30 Extra Noise Features",
        "Resists cleanly via `L2` shrinkage",
        "**Degrades heavily** (Curse of Dimensionality wrecks Euclidean distances!)",
        "Broken entirely"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Curse of Dimensionality (`KNN Hazard`)",
      "definition": "In `p >= 25` dimensions, all pairwise Euclidean distances converge near equal constants (`nearest neighbor barely closer than farthest!`), crushing KNN cleanly!",
      "relevance": "Key reason L2 Logistic beats KNN easily on wide tables."
    },
    {
      "term": "Eager vs Lazy Learner",
      "definition": "Logistic is **Eager** (`learns compact w weights upfront, discards X_train`); KNN is **Lazy** (`skips fit computation, stores all X_train vectors forever for inference!`).",
      "relevance": "Determines memory footprint & API response latency directly."
    },
    {
      "term": "Fair Preprocessing Airlock",
      "definition": "Scaling separately inside each model's Pipeline (`identical CV splits`) so neither Logistic nor KNN inherits scale distortion or validation leakage.",
      "relevance": "Mandatory benchmark hygiene."
    },
    {
      "term": "Probabilistic Granularity (`1 / k`)",
      "definition": "Uniform KNN votes strictly quantize `predict_proba` into multiples of `1/k` (`or inverse-distance weights`).",
      "relevance": "Explains coarser Log-Loss unless `k` is sizable or distance-weighted."
    }
  ],
  "studioMode": "leaderboard",
  "formulas": [
    {
      "name": "Scaled Euclidean Distance (`KNN`)",
      "equation": "d_Z(x, q) = sqrt( Sum_{j=1..p} ( (x_j - q_j) / sd_j )^2 )   (Unscaled skips / sd_j -> large units hijack!)",
      "notes": "Proves why omitting `StandardScaler` turns KNN blind to small-unit features!"
    },
    {
      "name": "Logistic Probability Model",
      "equation": "P(y = 1 | x) = sigmoid( b + w^T Z ) = 1 / ( 1 + exp(-(b + w^T Z)) )",
      "notes": "Predicts via compact O(d) dot product cleanly independent of training sample count `N`!"
    },
    {
      "name": "Inference Complexity Contrast",
      "equation": "Logistic Infer: O(d) per query   vs   Brute KNN Infer: O(N_train * d) per query",
      "notes": "At `N_train = 500,000`, Logistic predicts `~100,000x` faster!"
    },
    {
      "name": "KNN Variance Reduction Scaling",
      "equation": "Neighbor Error Variance ~ sigma^2 / k   (Sweep k in [3, 7, 13, 21, 35] strictly inside CV!)",
      "notes": "Small `k` (`1–3`) overfits; oversized `k` underfits."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Broadband Retention (`Worked Ex 1`)",
      "title": "Scaling Lifted KNN From `64% -> 89%`, While Logistic Won Inference SLA",
      "detail": "Monthly Charge (`Rs 400..3000`) dominated unscaled KNN (`64%`); adding `StandardScaler` lifted `KNN (k=13)` cleanly to `89.2%` vs `Logistic 87.8%`—allowing informed latency trade-off decision!"
    },
    {
      "location": "Chennai High-Dim Sensor Churn (`p = 45` Cols)",
      "title": "L2 Logistic (`C=0.5`) Destroyed KNN (`k=15`) by `+14%` F1",
      "detail": "35 weak sensors flattened Euclidean distances (`curse of dimensionality`), letting L2 Logistic down-weight noise cleanly (`88% vs 74%`)."
    },
    {
      "location": "Probabilistic Risk Underwriting",
      "title": "Logistic Beat KNN on `Log-Loss` Despite Identical `88%` Accuracy",
      "detail": "Coarse `k=9` fractions (`0.000, 0.111, ...`) penalized wrong neighbor votes harshly on `Log-Loss` (`0.41 vs Logistic 0.29`)."
    },
    {
      "location": "2D Curved Anomaly Boundary",
      "title": "KNN Outperformed Plain Logistic When Boundary Formed Closed Island",
      "detail": "Ring-shaped clusters gave Scaled KNN decisive `+19%` CV win unless quadratic squares were engineered into Logistic manually."
    }
  ],
  "pitfalls": [
    "Benchmarking raw UNSCALED `KNN` (`or Logistic` with tiny `max_iter`) and wrongly blaming algorithm quality.",
    "Forgetting `KNN` MUST keep 100% of `X_train` loaded in production RAM forever (`breaks edge deployments!`).",
    "Ignoring `Curse of Dimensionality` by feeding 50+ sparse/one-hot columns directly into Euclidean KNN.",
    "Picking KNN over Logistic blindly for `+0.4%` CV edge when production calls require `< 1ms` scoring on large `N`."
  ],
  "bestPractices": [
    "Always pair BOTH `LogisticRegression` AND `KNeighborsClassifier` with `StandardScaler()` strictly inside CV Pipelines.",
    "Tune `C` (`Logistic`) and `k` (`KNN`) independently on identical 5-Fold CV splits before crowning family winners.",
    "Report **CV Accuracy/F1, Log-Loss Calibration, AND Prediction Query Time (`ms`)** side-by-side cleanly.",
    "Test final chosen champion strictly ONCE on sealed `X_test`."
  ],
  "hintPrompt": "Inside the Leaderboard Studio below, examine `Logistic Regression (0.04 ms)` directly beside `Tuned KNN (14.5 ms)`—and note how Latency vs Accuracy shifts rank #1 immediately!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Worked Example 1 (`Features: MonthlyFee_INR [300..4500], SupportCalls [0..8]`), omitting `StandardScaler` dropped `KNN` from `89%` down to `64%`. Why cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Because a single `₹1,000` difference (`sqrt(1000^2)`) completely swamps maximum `SupportCalls` spread (`8^2 = 64`), turning KNN blind to `SupportCalls` until `StandardScaler` gives both variance `1.0`!"
        },
        {
          "label": "B",
          "text": "Because `KNN` crashes on integers `< 10` without float conversion."
        },
        {
          "label": "C",
          "text": "Because `LogisticRegression` deletes `MonthlyFee_INR` internally."
        },
        {
          "label": "D",
          "text": "Because `StandardScaler` turns KNN into a Decision Tree."
        }
      ],
      "correct": "A",
      "explanation": "Unweighted Euclidean distances are completely dictated by whichever column happens to have largest numeric scale."
    },
    {
      "id": 2,
      "scenario": "When comparing `Logistic Regression (0.02 ms infer)` vs `KNN (15 ms infer)` on a dataset where **`40` noisy columns** are later appended, which degrades vastly worse and why?",
      "options": [
        {
          "label": "A",
          "text": "**KNN** degrades severely due to the **Curse of Dimensionality** (`40` random axes dominate pairwise Euclidean distances evenly), whereas **L2 Logistic Regression** shrinks irrelevant weights cleanly near zero!"
        },
        {
          "label": "B",
          "text": "**Logistic Regression** collapses while **KNN** improves infinitely."
        },
        {
          "label": "C",
          "text": "Both stay identically immune up to `10,000` random features."
        },
        {
          "label": "D",
          "text": "KNN gets `10x` faster at inference with 40 extra columns."
        }
      ],
      "correct": "A",
      "explanation": "Euclidean nearest-neighbor sparsity breaks quickly in noisy high dimensions (`unlike L1/L2 linear shrinkage`)."
    }
  ],
  "labFileName": "worked_example_1_comparing_logistic_regression_and_knn_lab.py",
  "teacherNote": "Worked Example 1 contrasts ML's two clearest opposites: **Eager Parametric Smoothness (`Logistic`)** vs **Lazy Non-Parametric Locality (`KNN`)**! Benchmark them cleanly with per-fold `StandardScaler`, inspect Log-Loss + query milliseconds alongside Accuracy, and always tune `C` and `k` on CV."
};

export default function Topic9() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
