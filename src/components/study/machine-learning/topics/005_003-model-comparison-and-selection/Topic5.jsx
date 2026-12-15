import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic5_files/comparing_classification_models_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import { questions } from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Comparing classification models",
  "badgeCategory": "Discrete & Probabilistic • Logistic, KNN, Naive Bayes, CART & Ensembles",
  "heroSummary": "Comparing Classification models requires evaluating BOTH **discrimination** (`F1, PR-AUC, ROC-AUC`) AND **probability calibration** (`Log-Loss, Brier Score`) plus **decision threshold tuning** across balanced and skewed targets—pairing proper `StandardScaler` Pipelines for Logistic/KNN/SVM against native Decision Trees & Random Forests.",
  "kpis": [
    {
      "label": "Ranking Check",
      "value": "ROC-AUC & PR-AUC",
      "sub": "Threshold-independent"
    },
    {
      "label": "Calibration Check",
      "value": "Log-Loss / Brier",
      "sub": "Honest predict_proba odds"
    },
    {
      "label": "Operational Check",
      "value": "Tuned Cutoff F1/F2",
      "sub": "Not stuck at default 0.5"
    },
    {
      "label": "Boundary Check",
      "value": "Linear vs Curved",
      "sub": "Match geometry cleanly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "How Do Core Classification Families Compare Structurally?",
      "body": "**Logistic Regression** outputs smooth calibrated linear log-odds (`blazing speed, ideal linear baseline`). **Naive Bayes** learns independent feature likelihoods (`ultra-fast on sparse high-dim text/tiny N, yet overconfident correlated odds`). **KNN** traces arbitrary curved clusters (`slow O(N) query`). **Decision Trees (`CART`) / Ensembles** slice orthogonal business rules natively (`requiring pruning or bagging`)."
    },
    {
      "heading": "Why Must You Compare `predict_proba` Alongside Discrete `.predict()` Labels?",
      "body": "Default `.predict()` freezes the decision cutoff arbitrarily at **`0.50`**! Two models might tie identically at `88%` accuracy at `0.50`, yet Model A separates risk smoothly (`AUC 0.94, low Log-Loss`) across thresholds `[0.15..0.85]` while Model B clumps poorly (`AUC 0.78`)!"
    },
    {
      "heading": "How Do Naive Bayes & Unpruned Trees Distort `Log-Loss` Compared to Logistic Regression?",
      "body": "Naive Bayes multiplies conditional probabilities assuming conditional independence (`pushing logits near 0.001 / 0.999!`); Unpruned Trees emit singleton `0.0 / 1.0` leaves (`exploding Test Log-Loss!`). Logistic Regression naturally optimizes **Cross-Entropy (`Log-Loss`)** directly—frequently winning probability calibration cleanly."
    },
    {
      "heading": "When Do Threshold Optimizations (`tau`) Change Which Classifier Ranks #1?",
      "body": "On a `12%` imbalanced target, an un-tuned Logistic model defaulting to cutoff `0.50` might emit `F1 = 0.42`, seemingly losing badly to a weighted tree (`0.71`)—UNTIL threshold tuning on Validation OOF (`tau = 0.24`) reveals Logistic actually scores **`0.75 F1`** cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎚️",
      "title": "Separating Engine Quality (`AUC`) From Braking Threshold (`tau`)",
      "text": "Comparing classifiers strictly at hardcoded `0.50` threshold is like judging cars solely in 3rd gear (`adjust tau on OOF per candidate before declaring losers!`)."
    },
    {
      "icon": "🌡️",
      "title": "Weather Forecast Odds vs Binary Umbrella Call",
      "text": "A classifier reporting `'80% rain'` that actually rains 80% of those days (`low Log-Loss / Brier`) beats one shrieking `'100%'` or `'0%'` blindly (`high Log-Loss`)."
    },
    {
      "icon": "📐",
      "title": "Diagonal Plane vs Orthogonal Grid vs Voronoi Mesh",
      "text": "Logistic draws crisp slanted dividing lines; CART packs tidy vertical/horizontal boxes; KNN molds flexibly around organic curved islands."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Classifier Family",
      "Scaling Needed?",
      "Probability Calibration Quality",
      "Best Fit Data Pattern"
    ],
    "rows": [
      [
        "Logistic Regression (L2)",
        "**Yes** (`StandardScaler`)",
        "**Excellent** (Directly minimizes Log-Loss!)",
        "Additive log-odds, high-dimensional text/sparse, low latency"
      ],
      [
        "Gaussian / Multinomial Naive Bayes",
        "Optional / Positives for Mult.",
        "Poor (Extreme `0.0 / 1.0` overconfidence)",
        "Ultra-fast text classification & tiny `N` priors"
      ],
      [
        "K-Nearest Neighbors (`k > 5`)",
        "**Strictly Yes** (`Distance!`)",
        "Moderate (Rough quantized step `c/k`)",
        "Low-dimensional (`p < 15`) organic curved clusters"
      ],
      [
        "Pruned CART / Random Forest",
        "No (`keeps INR units readable!`)",
        "CART: coarse (`min_leaf >= 15` needed); RF: Good",
        "Tabular business rules, nonlinear crosses, mixed scales"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Cutoff Threshold (`tau`)",
      "definition": "Probability cutoff (`pred = p >= tau`) tuned per model strictly on Validation / OOF to maximize F1, F2, or Net Profit.",
      "relevance": "Fairly tunes imbalanced classifiers before comparison!"
    },
    {
      "term": "Platt Scaling / Isotonic Calibration",
      "definition": "Post-hoc monotonic wrapper (`CalibratedClassifierCV`) fixing extreme overconfident probabilities cleanly inside CV.",
      "relevance": "Rescues Naive Bayes, SVMs (`hinge` margins), and uncalibrated Trees."
    },
    {
      "term": "Threshold-Free Ranking (`ROC-AUC / PR-AUC`)",
      "definition": "Evaluates full continuous probability ordering across ALL possible thresholds simultaneously.",
      "relevance": "Unbiased architecture metric prior to operational threshold tuning."
    },
    {
      "term": "Multi-Metric Confusion Comparison",
      "definition": "Printing `[Acc, Balanced_Acc, Prec, Rec, F1, PR-AUC, Log-Loss]` side-by-side per classifier.",
      "relevance": "Prevents overlooking calibration or minority class collapse."
    }
  ],
  "studioMode": "leaderboard",
  "formulas": [
    {
      "name": "Binary Log-Loss (Calibration Judge)",
      "equation": "LogLoss = -(1/N) * Sum [ y_i * log(p_i) + (1 - y_i) * log(1 - p_i) ]   (Lower = Better!)",
      "notes": "Clip `p_i` away from exact `0/1` (`1e-15`); single confident wrong guess spikes loss sharply!"
    },
    {
      "name": "Brier Probability Score",
      "equation": "Brier = (1/N) * Sum ( p_i - y_i )^2   (Equals MSE directly on probabilities!)",
      "notes": "Bounded neatly in `[0, 1]`; `0.25` matches constant 50/50 guessing."
    },
    {
      "name": "Optimal Expected-Cost Cutoff (`Bayes Rule`)",
      "equation": "tau* = Cost_FP / ( Cost_FP + Cost_FN )   (Exact Bayes rule for calibrated probabilities!)",
      "notes": "If missing cancer (`FN = 9,000`) costs 9x False Alarm (`FP = 1,000`), threshold drops straight to `1000 / 10000 = 0.10`!"
    },
    {
      "name": "Calibration Reliability Check",
      "equation": "For bin B_m (e.g. p in [0.7, 0.8]):  Mean(y_true in B_m) ≈ Mean(p_hat in B_m)",
      "notes": "Verified via `CalibrationDisplay.from_estimator`."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Loan Underwriting Compare",
      "title": "Cutoff Calibration Flipped Winner From Tree (`0.50`) -> Logistic (`tau=0.28`)",
      "detail": "On 15% defaults, hardcoded `0.50` favored balanced-weighted Tree (`0.69 F1` vs Logistic `0.51`); tuning OOF cutoff properly saw Logistic reach `0.76 F1` (`higher AUC too!`)."
    },
    {
      "location": "Chennai Medical Insurance Pricing",
      "title": "Naive Bayes Lost Badly on Log-Loss (`0.94`) Despite Matching Accuracy (`84%`)",
      "detail": "Correlated clinical vitals double-counted inside Naive Bayes pushed probabilities near `0.9999`, failing Brier/Log-Loss calibration audits cleanly against Logistic (`0.36 Log-Loss`)."
    },
    {
      "location": "Bengaluru Support Ticket Triage",
      "title": "Multinomial Naive Bayes Beat Heavy Trees on Sparse `TF-IDF` Text",
      "detail": "Across 18,000 sparse word counts (`p >> N`), calibrated Naive Bayes & Linear `LogisticRegression(C=1)` ran 400x faster and beat CART easily (`+12% Macro-F1`)."
    },
    {
      "location": "Siliguri Fraud Detection Latency Trade",
      "title": "KNN Removed Despite Winning `ROC-AUC = 0.93` Due to `18ms` Query Scan",
      "detail": "Storing 120k reference points slowed live checkout scoring past 5ms SLA; compact tuned `RandomForest` (`0.925 AUC, 1.4ms`) shipped seamlessly."
    }
  ],
  "pitfalls": [
    "Comparing classifiers solely at hardcoded `0.50` threshold on imbalanced class ratios (`0.50` starves minority probabilities!).",
    "Calling `roc_auc_score(y, clf.predict(X))` (`discrete labels`) instead of `clf.predict_proba(X)[:, 1]`!",
    "Omitting `StandardScaler` inside `LogisticRegression` / `KNN` / `SVC` comparison Pipelines.",
    "Passing uncalibrated Naive Bayes or SVC decision margins into Expected-Loss `p * Amount` financial formulas without `CalibratedClassifierCV`!"
  ],
  "bestPractices": [
    "Compare across **BOTH threshold-free (`PR-AUC / ROC-AUC`), threshold-optimal (`OOF-tuned F1 / Cost`), AND calibration (`Log-Loss / Brier`)** metrics cleanly.",
    "Always benchmark **`Dummy` -> `Scaled Logistic` -> `GaussianNB` -> `Scaled KNN` -> `Pruned CART` -> `Random Forest / GBDT`** across identical Stratified 5-Fold splits.",
    "Tune decision cutoff `tau` strictly on CV OOF predictions per classifier (`for fair imbalanced F1 comparison!`), checking `calibrator` if needed.",
    "Log prediction latency (`ms / 1k rows`) cleanly beside CV accuracy."
  ],
  "hintPrompt": "Inside the Live Classifier Leaderboard Studio below, toggle `Rank by Imbalanced CV F1` -> `Rank by ROC-AUC` -> `Rank by Lowest Latency (ms)` and check why Logistic shines under ultra-low latency while Random Forest dominates F1!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "On a `10%` minority default problem (`False Negative = Rs 9,000`, `False Positive = Rs 1,000`), a **well-calibrated** Logistic classifier emits probability `p_default = 0.25`. Should you reject or accept default risk (`apply Bayes cutoff tau*`)?",
      "options": [
        {
          "label": "A",
          "text": "**Flag as Default Risk!** Exact Bayes threshold `tau* = 1000 / (1000 + 9000) = 0.10` (`expected default loss 0.25 * 9000 = Rs 2,250 >> Rs 1,000 alert cost!`)."
        },
        {
          "label": "B",
          "text": "Always wait until `p_default >= 0.50` regardless of financial payouts."
        },
        {
          "label": "C",
          "text": "Wait until `p_default >= 0.90` (`9000 / 10000`)."
        },
        {
          "label": "D",
          "text": "Compare against `R²` first."
        }
      ],
      "correct": "A",
      "explanation": "Calibrated probabilities enable exact expected-cost cutoff optimality (`Cost_FP / (Cost_FP + Cost_FN)`)."
    },
    {
      "id": 2,
      "scenario": "Why did **`Logistic Regression`** score significantly BETTER (`lower`) **Test Log-Loss** than **Gaussian Naive Bayes** on correlated health measurements (`BMI` & `Waist_cm`), even when hard `0.5` Accuracy tied?",
      "options": [
        {
          "label": "A",
          "text": "Naive Bayes assumes conditional independence (`multiplying correlated evidence twice`), forcing extreme overconfident `0.99 / 0.01` probabilities that Log-Loss punishes severely—whereas Logistic weights correlation cleanly!"
        },
        {
          "label": "B",
          "text": "Because Naive Bayes ignores negative continuous values."
        },
        {
          "label": "C",
          "text": "Because Logistic Regression maximizes Log-Loss intentionally (`higher worse`)."
        },
        {
          "label": "D",
          "text": "Because KNN sets Log-Loss to 0."
        }
      ],
      "correct": "A",
      "explanation": "Logistic directly minimizes Cross-Entropy (`Log-Loss`) accounting for covariance, preventing Naive Bayes double-counting extremes."
    }
  ],
  "labFileName": "comparing_classification_models_lab.py",
  "teacherNote": "Judging classifiers fairly means judging them across **3 lenses**: 1) **Ranking (`PR-AUC / ROC-AUC`)**, 2) **Honest Calibration (`Log-Loss`)**, and 3) **Operational Cutoff & Latency (`OOF-tuned F1 / ms`)**! Never discard an imbalanced model strictly because `0.50` defaulted poorly."
};

export default function Topic5() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
