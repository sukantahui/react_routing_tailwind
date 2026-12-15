import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic3_files/choosing_suitable_evaluation_metrics_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import { questions } from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Choosing suitable evaluation metrics",
  "badgeCategory": "Metric Alignment • Precision/Recall, PR-AUC, F-Beta, RMSE/MAE & Log-Loss",
  "heroSummary": "Selecting the wrong evaluation metric crowns the wrong champion model! Match metrics strictly to business cost asymmetries and class balance: Precision/Recall/PR-AUC for rare positives (`1% fraud/disease`), Cost-Weighted F2 when misses kill, `ROC-AUC + Log-Loss` for calibrated ranking, and `MAE + RMSE` when regression targets harbor outliers.",
  "kpis": [
    {
      "label": "Skewed Positives",
      "value": "PR-AUC & F1",
      "sub": "Beats misleading Accuracy"
    },
    {
      "label": "Costly Misses (FN)",
      "value": "Recall / F2",
      "sub": "Weights missed cases 2x+"
    },
    {
      "label": "Costly Alarms (FP)",
      "value": "Precision / F0.5",
      "sub": "Spam / VIP auto-block guard"
    },
    {
      "label": "Outlier Target",
      "value": "MAE + Huber",
      "sub": "Complements tail-heavy RMSE"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Is Metric Selection Just as Important as Choosing the Algorithm?",
      "body": "When optimizing `GridSearchCV(scoring=...)`, your model tuner ruthlessly maximizes whatever formula you supply! Passing `'accuracy'` on `98/2` fraud optimizes majority precision cleanly while missing `85%` of real frauds; passing `'recall'` alone predicts Positive on everything (`100% false-alarm overload!`)."
    },
    {
      "heading": "How Do Accuracy, ROC-AUC, PR-AUC, F1, and Log-Loss Differ in Behavior?",
      "body": "**Accuracy**: threshold-fixed, breaks on class skew. **ROC-AUC**: threshold-free TPR vs FPR ranking (`yet looks deceptively optimistic ~0.95 on 99/1 skew because huge True Negatives inflate small FPR!`). **PR-AUC**: Precision vs Recall (`completely ignores True Negatives, laser-focused on rare positive retrieval!`). **Log-Loss**: judges calibrated probability confidence directly."
    },
    {
      "heading": "How Should Regression Choose Between MSE/RMSE, MAE, MAPE, and R²?",
      "body": "**RMSE**: natural target units, punishes large outlier misses quadratically (`critical in flight safety / inventory stockouts`). **MAE**: median-typical rupee/hour miss (`robust to extreme luxury typos!`). **MAPE**: percentage error (`BREAKS with division by zero when y=0!`). **R²**: baseline-normalized fraction of variance explained."
    },
    {
      "heading": "When Do Business Costs Demand Custom Thresholding (`F_beta` or Expected Profit)?",
      "body": "Whenever `False Positive` (`Rs 50 SMS alert`) and `False Negative` (`Rs 40,000 fraud chargeback`) differ dramatically in monetary cost—define explicit **Expected Cost / F-Beta** (`beta=2` prioritizes Recall; `beta=0.5` prioritizes Precision) directly on OOF / Validation!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Precision (Clean Aim) vs Recall (Wide Net)",
      "text": "**Precision**: out of everyone flagged suspicious, how many genuinely cheated (`low false alarms`)? **Recall**: out of all actual cheats, how many did we catch (`low misses`)?"
    },
    {
      "icon": "🧯",
      "title": "Fire Alarm (`Recall`) vs Spam Filter (`Precision`)",
      "text": "Smoke detectors tolerate occasional burnt-toast false alarms (`prioritize Recall/F2!`); corporate email filters must NEVER bury a job offer (`prioritize Precision/F0.5!`)."
    },
    {
      "icon": "⚖️",
      "title": "Why PR-AUC Beats ROC-AUC on 1-in-1,000 Needles",
      "text": "ROC-AUC divides False Positives by `999` negatives (`tiny denominator illusion!`); PR-AUC divides True Positives by `TP + FP` (`immediately shows if 9 out of 10 alarms are junk!`)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Problem Setting",
      "Best Metric Choice",
      "Avoid / Trap Metric",
      "Key Reason"
    ],
    "rows": [
      [
        "Rare Positive Screening (`1%–5%` Fraud / Fault)",
        "**PR-AUC** (`average_precision`), `F1`, minority `Recall`",
        "Raw `Accuracy` & blind `ROC-AUC`",
        "Accuracy hits `99%` doing nothing; ROC FPR stays flat over huge TN pool"
      ],
      [
        "Medical Disease Detection (`Misses Very Costly`)",
        "**`F2` Score + Recall @ Target Precision**",
        "`Precision`-only or un-tuned `0.5` cutoff",
        "False Negatives risk lives (`weight Recall higher` via `beta=2` & cutoff!)"
      ],
      [
        "Autoblock Spam / Legal Sanctions (`FP Very Costly`)",
        "**`Precision` / `F0.5` Score + Calibrated Prob**",
        "`Recall`-only",
        "Blocking clean CEOs causes massive disruption"
      ],
      [
        "Continuous Target With Luxury/Typo Outliers",
        "**`MAE` + `RMSE` side-by-side (`or Huber`)**",
        "`MAPE` when zeros exist; `R2` alone",
        "Squares blow up `RMSE`; `MAPE` divides by zero at `y=0`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Precision vs Recall (`TP, FP, FN`)",
      "definition": "`Precision = TP / (TP + FP)` (accuracy of positive flags); `Recall = TP / (TP + FN)` (completeness catching positives).",
      "relevance": "Core inverse trade-off adjusted smoothly via decision threshold `tau`."
    },
    {
      "term": "PR-AUC (`average_precision_score`)",
      "definition": "Area under Precision–Recall curve (`baseline equals positive class base rate p, e.g. 0.02`, NOT `0.50`!).",
      "relevance": "Gold standard ranking metric on heavily skewed minority classes."
    },
    {
      "term": "F_beta Score (`F1, F2, F0.5`)",
      "definition": "`(1 + beta^2) * P * R / (beta^2 * P + R)`: harmonic trade balancing Precision & Recall cleanly (`beta=2` emphasizes Recall 2x; `beta=0.5` favors Precision).",
      "relevance": "Aligns single tuning criterion with asymmetric FP/FN costs cleanly."
    },
    {
      "term": "Log-Loss (`Binary Cross-Entropy`)",
      "definition": "`-mean( y log(p) + (1-y) log(1-p) )` measuring how closely predicted probabilities match empirical frequencies (`penalizes confident mistakes sharply!`).",
      "relevance": "Mandatory whenever downstream rules multiply `p * loan_amount` (`Expected Loss`)."
    }
  ],
  "studioMode": "metrics",
  "formulas": [
    {
      "name": "Harmonic F1 vs General F-Beta",
      "equation": "F_beta = (1 + beta^2) * (Prec * Rec) / ( (beta^2 * Prec) + Rec )   (F1: beta=1; F2: beta=2)",
      "notes": "Harmonic mean punishes extreme imbalances (`Prec=1.0, Rec=0.01 -> F1 = 0.02`, unlike arithmetic average `0.505`!)."
    },
    {
      "name": "Business Cost Objective Function",
      "equation": "Expected_Cost = FP * Cost_FalseAlarm  +  FN * Cost_MissedFraud",
      "notes": "Directly evaluate across thresholds `tau in [0.05..0.95]` on Validation OOF!"
    },
    {
      "name": "ROC vs PR Baselines",
      "equation": "Random ROC-AUC = 0.50 ALWAYS   |   Random PR-AUC = Positive_Rate p  (e.g. 0.02!)",
      "notes": "Never confuse `PR-AUC = 0.45` on a `2%` fraud dataset (`22.5x random!`) as failing below `0.50`!"
    },
    {
      "name": "MAPE Division Trap vs SMAPE",
      "equation": "MAPE = mean(|y - y_hat| / |y|) * 100%  (crashes / inf when y=0! Use WAPE = Sum|e| / Sum|y|!)",
      "notes": "Weighted Absolute Percentage Error (`WAPE`) handles sporadic `0`-unit store SKU days safely!"
    }
  ],
  "caseStudies": [
    {
      "location": "Bengaluru Fintech Payments",
      "title": "Model A (`ROC-AUC 0.96, PR-AUC 0.14`) Lost to Model B (`ROC-AUC 0.94, PR-AUC 0.52`)",
      "detail": "At 0.5% fraud skew, Model A threw thousands of False Alarms across clean users (`14% precision`), while Model B cleanly achieved `52% PR-AUC` (`catching real criminals accurately!`)."
    },
    {
      "location": "Kolkata Supply Chain Forecast",
      "title": "Zero-Sales Tuesday SKU Crashed MAPE to Infinity",
      "detail": "Switching team metric from per-day `MAPE` to volume-weighted **`WAPE = Sum |err| / Sum y`** fixed infinite daily percentage alerts cleanly."
    },
    {
      "location": "Medical Cancer Pre-Screen",
      "title": "Swapping Threshold From `0.50 -> 0.18` Using `F2-Score` Saved Lives",
      "detail": "Maximizing `F2` over CV OOF lifted cancer Recall from `68% -> 94%` while sending manageable confirmatory screenings."
    },
    {
      "location": "Insurance Claim Pricing",
      "title": "Switching Selection to `Log-Loss / Brier` Stopped Overpriced Extreme Bids",
      "detail": "Accuracy-only ranking ignored bad calibration; switching `GridSearchCV(scoring='neg_log_loss')` aligned `predict_proba` with actual payout odds."
    }
  ],
  "pitfalls": [
    "Checking `Accuracy` alone on datasets exceeding `80/20` class imbalance.",
    "Celebrating `ROC-AUC = 0.95` blindly on `0.5%` ultra-rare positives without checking **`PR-AUC` & `Precision @ Recall=80%`**.",
    "Using `MAPE` on retail SKUs or targets that hit `0` (`explodes percentages to inf!`).",
    "Tuning `GridSearchCV(scoring='accuracy')` when your real objective minimizes asymmetric false-negative costs (`pass make_scorer(fbeta_score, beta=2)` or custom profit scorer!)."
  ],
  "bestPractices": [
    "Define ONE crisp **Single Primary Optimizing Metric** aligned with business ROI (`PR-AUC`, `F2`, `WAPE`, or `neg_log_loss`) alongside **2–3 Guardrail Metrics** (`Recall floor, Precision floor, Inference latency`).",
    "Use **Weighted `WAPE` (`Sum |e| / Sum |y|`)** instead of raw `MAPE` whenever target can hit `0` or near-zero.",
    "Report **`RMSE` + `MAE` + `R²`** together in Regression comparisons to inspect both typical accuracy & tail sensitivity.",
    "Always decouple probability **model ranking (`Log-Loss / PR-AUC`)** from final **cutoff threshold optimization (`tau` via OOF business cost!)**."
  ],
  "hintPrompt": "Inside Topic 3's Metrics Selector Studio below, click through all 4 scenarios (`1% Credit Fraud`, `Luxury Outliers`, `Medical Screening`, `Balanced Spam`) to lock in exact metric selections & traps!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "On a `1%` fraud dataset (`990` Legit, `10` Fraud), Model A catches `9/10` frauds alongside `80` False Positives (`Prec = 9/89 = 10%`, `Acc = 91.9%`, `ROC-AUC = 0.95`). Model B catches `8/10` frauds alongside only **`8` False Positives** (`Prec = 8/16 = 50%`, `Acc = 99.0%`, `PR-AUC` triple Model A!). Why did `ROC-AUC` nearly fail to flag Model A's massive `10x` false-alarm flood?",
      "options": [
        {
          "label": "A",
          "text": "Because ROC-AUC puts `990` True Negatives inside the `FPR = FP / (FP + TN)` denominator (`80/990 = 8% vs 8/990 = 0.8%`), diluting a `10x` false-alarm flood that **`PR-AUC` (`Precision = TP/(TP+FP)`) catches instantly (`10% vs 50%`)**!"
        },
        {
          "label": "B",
          "text": "Because ROC-AUC ignores True Positives mathematically."
        },
        {
          "label": "C",
          "text": "Because Model A actually beat Model B in business precision."
        },
        {
          "label": "D",
          "text": "Because PR-AUC baseline starts at `0.50` always."
        }
      ],
      "correct": "A",
      "explanation": "True Negatives dominate `ROC` FPR denominators under rare-positive skew; Precision skips TN completely, exposing false-alarm ratios directly."
    },
    {
      "id": 2,
      "scenario": "Why does Harmonic Mean **`F1`** strictly refuse to flatter a model scoring **`Precision = 1.00, Recall = 0.02`** (`unlike Arithmetic Average = 0.51`)?",
      "options": [
        {
          "label": "A",
          "text": "`2 * 1.00 * 0.02 / (1.00 + 0.02) = 0.039` (`harmonic mean pulls tightly toward whichever of Precision or Recall sits lowest, enforcing balanced performance!`)"
        },
        {
          "label": "B",
          "text": "Because F1 automatically divides by `accuracy_score`."
        },
        {
          "label": "C",
          "text": "Because F1 strictly checks `Recall` and ignores `Precision`."
        },
        {
          "label": "D",
          "text": "Because `0.02` turns negative inside F1."
        }
      ],
      "correct": "A",
      "explanation": "Harmonic mean strongly penalizes trivial high-precision/zero-recall or zero-precision/all-recall hacks."
    }
  ],
  "labFileName": "choosing_suitable_evaluation_metrics_lab.py",
  "teacherNote": "Metric choice is policy design translated into math! Ask yourself ONE sharp question on every new project: *If Model X achieves 10/10 on my chosen metric, will my users & business actually be thrilled, OR did a blind spot slip past?*"
};

export default function Topic3() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
