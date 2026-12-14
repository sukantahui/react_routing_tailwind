import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic3_files/good_generalization_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import { questions } from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Good generalization",
  "badgeCategory": "Balanced Equilibrium • Optimal Complexity & Production Stability",
  "heroSummary": "Good Generalization sits right at the balanced sweet spot between rigid Underfitting and erratic Overfitting—achieving strong predictive scores across BOTH Training and held-out Test data, narrow fold-to-fold CV variance (± Std), and calibrated confidence across unseen samples.",
  "kpis": [
    {
      "label": "Score Parity",
      "value": "High & Tight",
      "sub": "90% Train ~ 89% Test"
    },
    {
      "label": "Error Floor",
      "value": "Near Bayes Limit",
      "sub": "Signal learned, noise ignored"
    },
    {
      "label": "CV Stability",
      "value": "Narrow ± Std",
      "sub": "Consistent across folds"
    },
    {
      "label": "Deployment State",
      "value": "Calibrated & Simple",
      "sub": "Occam-optimal capacity"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Defines Good Generalization in Practice?",
      "body": "Not merely a small Train-Test gap (remember `60% vs 59%` is terrible!), NOR merely high training precision (`99.9% vs 72%`). Good generalization demands **high unseen Test/CV performance** (`close to problem ceiling`) paired with a **tight generalization gap** and **low variance**."
    },
    {
      "heading": "Why Is 'Zero Error' Almost Never the Goal of Good Generalization?",
      "body": "Real-world measurements contain irreducible randomness (`sigma^2`) and unmeasured shocks. Aiming for `0%` training error forces the learner to bend past true signal into fitting pure noise, **worsening** real unseen accuracy below Bayes optimal!"
    },
    {
      "heading": "How Do All Good Generalization Habits Interlock?",
      "body": "1) Match hypothesis class to geometry (`Deg 3 / tuned CART / GBDT`); 2) Protect partitions (`leak-free Pipeline + sealed Test`); 3) Regularize gently until CV peaks cleanly; 4) Apply Occam's Razor inside 1 SE across candidate ties!"
    },
    {
      "heading": "When Do We Certify Good Generalization Ready for Production?",
      "body": "When 5-Fold Stratified CV shows strong stable `Mean ± Std`, Out-Of-Time / Sealed `X_test` matches CV within sampling bounds, probability calibration (`Log-Loss / Brier`) is verified, and baseline/edge-case tests pass cleanly."
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "Goldilocks Tension Between Rigid and Twitchy",
      "text": "Not too stiff (`Deg 1 misses the wave`), not too twitchy (`Deg 9 chases every raindrop`), just right (`Deg 3 traces true wave crest cleanly`)."
    },
    {
      "icon": "🧭",
      "title": "All-Weather Hiking Boots",
      "text": "Good generalization doesn't mean shiny showroom soles on carpet (`Train`); it means steady traction across unexpected gravel, rain, and hill slopes (`Test`)!"
    },
    {
      "icon": "🎼",
      "title": "Catching the Melody Above Static Hiss",
      "text": "An audio filter achieving Good Generalization plays the song's exact melody cleanly across speakers without echoing tape static."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "Underfit Model",
      "Good Generalization (Sweet Spot)",
      "Overfit Model"
    ],
    "rows": [
      [
        "Training Accuracy",
        "Low (`65%`)",
        "**Strong** (`~89%–92%`)",
        "Suspiciously Near-Perfect (`99.9%`)"
      ],
      [
        "Unseen Test Accuracy",
        "Low (`64%`)",
        "**Peaks Highest** (`~88%–90%`)",
        "Drops Sharply (`68%–75%`)"
      ],
      [
        "CV Fold `± Std`",
        "Small (`±1%` consistently low)",
        "**Small** (`±1.5%` consistently strong!)",
        "Wide & Unstable (`±6%–10%`)"
      ],
      [
        "Weights / Leaves",
        "Too tiny (`1–2 leaves`)",
        "**Compact, bounded, interpretable**",
        "Exploding norms / `100+` micro-leaves"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bayes Optimal Classifier",
      "definition": "Theoretical best predictor given true joint distribution `P(X, y)`; sets absolute minimum achievable error rate (`Bayes noise floor`).",
      "relevance": "Good generalization targets approaching the Bayes floor without memorization."
    },
    {
      "term": "Sweet-Spot Horizon",
      "definition": "Exact complexity/regularization zone minimizing total `Bias^2 + Variance` on validation/CV.",
      "relevance": "Target of every Validation Curve search."
    },
    {
      "term": "Calibrated Probabilities",
      "definition": "When model predicts `p = 0.80` across 100 unseen test instances, roughly `~80` actually turn out Positive.",
      "relevance": "Signature of well-generalized probabilistic classifiers vs overconfident `0/1` overfits."
    },
    {
      "term": "Out-Of-Time Stability",
      "definition": "Consistent metrics preserved when testing on newest chronological quarters after training strictly on prior history.",
      "relevance": "Proves generalization holds temporally too."
    }
  ],
  "studioMode": "complexity",
  "formulas": [
    {
      "name": "Balanced Sweet-Spot Condition",
      "equation": "d/d(Capacity) [ Bias(Capacity)^2 + Variance(Capacity) ] = 0",
      "notes": "Achieved empirically where marginal bias reduction equals marginal variance rise!"
    },
    {
      "name": "Triple Release Gate Rule",
      "equation": "(Test_Score >> Baseline)  AND  (|Train - Test| < eps)  AND  (Fold_Std small)",
      "notes": "Requires ALL THREE simultaneously—never ship on gap alone!"
    },
    {
      "name": "Bayes Floor Target",
      "equation": "Error_test(f_hat)  ->  Error_Bayes = E_x[ min( P(y=1|x), P(y=0|x) ) ]",
      "notes": "Even a perfect oracle errs whenever overlapping feature populations share classes."
    },
    {
      "name": "Healthy Calibration Check (ECE / Brier)",
      "equation": "Brier = (1 / N_test) * Sum (p_hat_i - y_i)^2  (minimized cleanly near sweet spot)",
      "notes": "Severely overfit trees/nets suffer spiked Log-Loss and Brier scores."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Credit Card Approval Engine",
      "title": "Stopping Right at Bayes Noise Overlap (`88.5%` Ceiling)",
      "detail": "At identical CIBIL + Income profiles, ~11% random life shocks cause unavoidable overlap; tuning CART to `depth=4, min_samples_leaf=20` matched `88.2%` Test (`Train 89.4%`) cleanly with crisp rules!"
    },
    {
      "location": "Siliguri Tea Grade Predictor",
      "title": "Ridge `alpha=0.5` Outperformed Both OLS & Constant Mean",
      "detail": "OLS (`alpha=0`) overfit 14 spectral bands (`Test R2=0.61`), `alpha=100` underfit (`0.42`), while balanced `alpha=0.5` hit `Test R2=0.87` cleanly!"
    },
    {
      "location": "Chennai Medical Screening",
      "title": "Brier Probability Calibration Verified Sweet Spot",
      "detail": "Among three tied ~87% Accuracy trees, the `min_samples_leaf=15` model achieved lowest Test Log-Loss (`0.31 vs 0.68`) thanks to calibrated probabilities."
    },
    {
      "location": "Automated GitHub PR ML Gate",
      "title": "Shipping Strictly Models Passing Triple Gate Check",
      "detail": "Model passed CI ONLY when `Dummy lift > 20%`, `Train - CV gap <= 4%`, AND `Sealed Test AUC >= 0.88`."
    }
  ],
  "pitfalls": [
    "Chasing an impossible 100% accuracy target when genuine irreducible class overlap (`Bayes floor ~10%`) exists.",
    "Equating small Train-Test gap (`62% vs 61%`) with Good Generalization!",
    "Reporting Accuracy only while overlooking terribly calibrated extreme `predict_proba` outputs.",
    "Validating strictly on shuffled IID splits without checking newest chronological time slice (`OOT`)."
  ],
  "bestPractices": [
    "Identify realistic upper capability ceiling first (`human domain expert / flexible tuned baseline`).",
    "Look for broad flat validation peaks (`where nearby neighbors alpha=0.3, 0.5, 1.0 all score stably`) rather than chasing narrow lucky spikes.",
    "Audit BOTH discrimination (`Accuracy / F1 / ROC-AUC`) AND calibration (`Log-Loss / Brier`) on unseen splits.",
    "Prefer simpler interpretable models whenever within `1 SE` of top CV score."
  ],
  "hintPrompt": "Inside the SVG studio below, select `Deg 3 (True Signal)` (`Train 91% / Test 90%`, Gap `1%`) and compare its smooth wave trace directly against both `Deg 1` and `Deg 9`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Which model report demonstrates **Good Generalization** best on a tough credit problem whose Bayes limit is ~90%?",
      "options": [
        {
          "label": "A",
          "text": "`Train AUC = 0.895`, `5-Fold CV AUC = 0.884 ± 0.012`, `Locked Test AUC = 0.882`"
        },
        {
          "label": "B",
          "text": "`Train AUC = 0.999`, `5-Fold CV AUC = 0.710 ± 0.075`, `Locked Test AUC = 0.695`"
        },
        {
          "label": "C",
          "text": "`Train AUC = 0.580`, `5-Fold CV AUC = 0.575 ± 0.010`, `Locked Test AUC = 0.572`"
        },
        {
          "label": "D",
          "text": "`Train AUC = 0.999` (`Val & Test omitted to preserve rows`)"
        }
      ],
      "correct": "A",
      "explanation": "High score approaching the 0.90 domain limit paired with tiny Train-CV-Test gap and narrow ±0.012 fold std confirms robust generalization."
    },
    {
      "id": 2,
      "scenario": "Why is it impossible even for an infinitely smart ML algorithm to reach `100%` Test Accuracy when identical input feature vectors `x` naturally belong `85%` to Pass and `15%` to Fail due to unmeasured factors?",
      "options": [
        {
          "label": "A",
          "text": "Because the **Bayes Error Floor** (`15% irreducible noise`) sets the mathematical ceiling; trying to separate identical `x` points forces noise memorization!"
        },
        {
          "label": "B",
          "text": "Because NumPy floating-point arrays only store 85% precision."
        },
        {
          "label": "C",
          "text": "Because `StandardScaler` forces 15% misclassification."
        },
        {
          "label": "D",
          "text": "Because Decision Trees stop splitting automatically at `85%`."
        }
      ],
      "correct": "A",
      "explanation": "Stochastic class overlap cannot be separated without memorizing training indices; predicting `85%` probability cleanly IS optimal."
    }
  ],
  "labFileName": "good_generalization_lab.py",
  "teacherNote": "Perfection on noisy training data is an illusion—**Good Generalization** means getting as close to the natural Bayes ceiling as true features permit while keeping predictions calm, calibrated, and repeatable on unseen data!"
};

export default function Topic3() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
