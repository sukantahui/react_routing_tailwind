import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic12_files/class_imbalance_basic_idea_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Class imbalance (basic idea)",
  "badgeCategory": "Skewed Datasets • Accuracy Mirage, PR-AUC, Class Weights & Safe SMOTE",
  "heroSummary": "Class Imbalance arises whenever one target class vastly outnumbers the other (95:5 or 99.9:0.1), common in UPI fraud, rare diseases, and hardware failures. Without Stratified CV, minority-aligned metrics (F1, PR-AUC, Balanced Accuracy), and leakage-free resampling (`class_weight` or Pipeline-wrapped SMOTE), standard learners collapse toward predicting majority zero blindly.",
  "kpis": [
    {
      "label": "Skew Benchmark",
      "value": "99:1 / 999:1 Ratios",
      "sub": "Real fraud/medical reality"
    },
    {
      "label": "Broken Metric",
      "value": "Raw Accuracy Fails",
      "sub": "Dummy matches 99%"
    },
    {
      "label": "Preferred Curves",
      "value": "PR-AUC & F1 / MCC",
      "sub": "Expose false positive noise"
    },
    {
      "label": "Leak Shield",
      "value": "Resample Inside Fold ONLY",
      "sub": "Never SMOTE before split!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Class Imbalance?",
      "body": "A dataset has Class Imbalance when target label frequencies skew strongly—for example `9,900` legitimate UPI swipes (`0`) vs only `100` fraud cases (`1`), giving a 99:1 imbalance ratio."
    },
    {
      "heading": "Why Do Default Classifiers & Naive Metrics Break on Skewed Data?",
      "body": "First, optimizing bare 0-1 Loss pushes classifiers to ignore sparse `1` islands inside deep majority zones (`τ=0.5` predicts mostly `0`). Second, bare Accuracy prints `99%` while catching zero frauds. Third, `ROC-AUC` can look overly optimistic (`0.94`) even when huge `FP` counts destroy Precision (`15%`)!"
    },
    {
      "heading": "How Do We Handle Imbalanced Classification Cleanly Without Leakage?",
      "body": "1) Use **Stratified** `train_test_split` & `StratifiedKFold`. 2) Evaluate with **PR-AUC (`average_precision_score`)**, **F1 / F2**, and **Balanced Accuracy**. 3) Try **`class_weight='balanced'`** and **Threshold Tuning (`τ*`)** FIRST. 4) If using **SMOTE** oversampling, run strictly inside each training fold (`imblearn.pipeline`), NEVER on test/full dataset!"
    },
    {
      "heading": "When Should You Leave Natural Ratios Alone vs Resample?",
      "body": "Keep test/validation splits untouched at REAL natural imbalance always! Only reweight (`class_weight`) or resample training folds when minority classes fail to separate—and always recalibrate output probabilities afterward if calibrated risks are needed."
    }
  ],
  "metaphors": [
    {
      "icon": "🌾",
      "title": "Never Copy Test Rice Into Training Pots! (SMOTE Leak)",
      "text": "Running `SMOTE` BEFORE splitting creates synthetic twins spanning Train AND Test—like memorizing exact exam questions ahead of time (`fake 99% test F1 -> 60% live`)!"
    },
    {
      "icon": "🔍",
      "title": "ROC-AUC vs PR-AUC Lens on 1%-Rare Events",
      "text": "ROC divides FPs by 99,000 negatives (shrinking them visually). PR-AUC compares FPs directly against the 1,000 positives—putting rare alarms under an unforgiving microscope!"
    },
    {
      "icon": "⚖️",
      "title": "Class Weight = Megaphone for Rare Students",
      "text": "Instead of cloning rare rows synthetically, `class_weight='balanced'` gives every minority error 19× louder gradient voice during training."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Imbalance Technique",
      "Where Applied",
      "Probability Calibration Impact",
      "Risk / Best Use"
    ],
    "rows": [
      [
        "`class_weight='balanced'`",
        "Training loss penalty only",
        "Shifts probabilities upward -> recalibrate if needed",
        "Fast, zero synthetic noise, ideal first choice!"
      ],
      [
        "Threshold Tuning (`τ*`)",
        "Post-training on `.predict_proba()`",
        "Keeps original honest model calibration intact!",
        "Zero retraining needed; aligns directly with Cost matrix"
      ],
      [
        "Random Undersampling",
        "Drops excess majority rows in train fold",
        "Distorts priors sharply",
        "Speeds huge N datasets; discards data if small"
      ],
      [
        "SMOTE Oversampling",
        "Synthetic k-NN minority points in train fold",
        "Shifts priors toward 50/50",
        "Must sit inside `imblearn.pipeline` CV ONLY!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Stratified Split (`stratify=y`)",
      "definition": "Ensures Train, Val, and Test sets preserve identical target percentages.",
      "relevance": "Prevents zero-positive validation folds on rare data."
    },
    {
      "term": "SMOTE (Synthetic Minority Oversampling)",
      "definition": "Synthesizes new minority examples along k-nearest minority neighbor line segments inside `X_train`.",
      "relevance": "Fatal target leakage if called before `train_test_split`!"
    },
    {
      "term": "PR-AUC (`average_precision_score`)",
      "definition": "Area under Precision-Recall curve where random guessing baseline equals positive prevalence `P(1)`.",
      "relevance": "Gold-standard ranking metric under heavy imbalance."
    },
    {
      "term": "Random-Baseline PR vs ROC",
      "definition": "Random ROC-AUC stays `0.50` always; random PR-AUC equals `prevalence` (e.g. `0.02` on 2% rare events).",
      "relevance": "Thus `PR-AUC = 0.45` on 2% fraud is an extraordinary 22.5× lift!"
    }
  ],
  "studioMode": "metrics",
  "formulas": [
    {
      "name": "Sklearn Balanced Class Weights",
      "equation": "w_k = N / (K · N_k)",
      "notes": "In 95/5 binary (`N=100, N_1=5, K=2`): `w_1 = 100/(2×5) = 10.0`, `w_0 = 100/190 ≈ 0.526`."
    },
    {
      "name": "Random-Baseline Precision-Recall Floor",
      "equation": "Random PR-AUC = N_pos / N_total = Prevalence",
      "notes": "Unlike fixed `0.50` ROC baseline, always compare `PR-AUC` against `Prevalence`!"
    },
    {
      "name": "Imbalance Ratio (IR)",
      "equation": "IR = N_majority / N_minority",
      "notes": "Mild (<4:1), Moderate (4:1–20:1), Severe (>20:1, e.g. 99:1 fraud)."
    },
    {
      "name": "Cost Weight vs Threshold Tuning Equivalence",
      "equation": "Upsampling minority by factor `r` shifts optimal `0.50` logit by `+ln(r)` cleanly!",
      "notes": "Why changing threshold `τ` achieves nearly identical trade-off without distorting training sets."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech Student Capstone Bug",
      "title": "Fake 99.4% F1 Exposed as SMOTE Leakage",
      "detail": "A student applied `SMOTE().fit_transform(X, y)` BEFORE `train_test_split()`. Evaluating on uncontaminated held-out transactions crashed F1 from `99.4%` to `64%`! Moving SMOTE inside CV restored truth."
    },
    {
      "location": "Barrackpore Clinic Screening Portal",
      "title": "Comparing `PR-AUC = 0.42` vs `ROC-AUC = 0.91`",
      "detail": "With 2% prevalence, `0.42` PR-AUC represented 21× lift over `0.02` random baseline—far more informative than checking `0.91` ROC-AUC alone."
    },
    {
      "location": "Shyamnagar Loan Default Desk",
      "title": "Threshold Tuning Preserving Calibrated Risk",
      "detail": "Instead of distorting predicted default probabilities with SMOTE, Abhronila kept `LogisticRegression` calibrated (`15%` risk stays `15%`!) and flagged `p >= 0.22`."
    },
    {
      "location": "Jadavpur Network Intrusion Dataset",
      "title": "Stratified 5-Fold Preventing Empty Fold 3",
      "detail": "Without `StratifiedKFold`, one split missed rare attack class completely; stratifying stabilized CV metrics cleanly."
    }
  ],
  "pitfalls": [
    "Calling `SMOTE` or oversampling BEFORE splitting train and test—causing catastrophic synthetic twin data leakage!",
    "Oversampling or balancing the **TEST SET** too—NEVER modify test distribution; test set MUST reflect real production skew!",
    "Evaluating skewed fraud via `ROC-AUC = 0.92` assuming Precision is high without checking PR-AUC or `FP` headcount.",
    "Passing unstratified `train_test_split(X, y)` on rare 1% targets."
  ],
  "bestPractices": [
    "Always leave `X_test, y_test` untouched at real natural class imbalance (`stratify=y`).",
    "Start with **`class_weight='balanced'`** and **threshold tuning `τ*`** on calibrated probabilities BEFORE reaching for synthetic SMOTE.",
    "If using `SMOTE`, enforce `from imblearn.pipeline import make_pipeline` inside `cross_val_score` so test folds remain zero-synthetic!",
    "Evaluate imbalanced models strictly with **Confusion Matrix + PR-AUC + F1 / F2 + Balanced Accuracy**."
  ],
  "hintPrompt": "Why must you NEVER run `SMOTE` on the Test set—even if you ran it on Training folds cleanly?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A student runs `X_res, y_res = SMOTE().fit_resample(X, y)` first, then calls `train_test_split(X_res, y_res)`, achieving `99.2%` test F1. What fatal mistake invalidated the test score?",
      "options": [
        {
          "label": "A",
          "text": "Synthetic minority interpolations mixed train and test neighborhoods together, leaking near-identical test twins into training!"
        },
        {
          "label": "B",
          "text": "SMOTE dropped accuracy below majority baseline"
        },
        {
          "label": "C",
          "text": "train_test_split requires float targets"
        },
        {
          "label": "D",
          "text": "SMOTE should only run on `X_test`"
        }
      ],
      "correct": "A",
      "explanation": "Resampling MUST happen strictly INSIDE each training fold via `imblearn.pipeline`, keeping `X_test` untouched!"
    },
    {
      "id": 2,
      "scenario": "On a `2%`-positive fraud dataset, `PR-AUC` reads `0.40` while `ROC-AUC` reads `0.90`. How does `PR-AUC = 0.40` compare against random guessing?",
      "options": [
        {
          "label": "A",
          "text": "Random guessing gets PR-AUC = 0.02 (prevalence!), so 0.40 represents a strong 20× precision-recall lift!"
        },
        {
          "label": "B",
          "text": "Worse than random guessing (0.50)"
        },
        {
          "label": "C",
          "text": "Both random baselines equal 0.50"
        },
        {
          "label": "D",
          "text": "Model is broken"
        }
      ],
      "correct": "A",
      "explanation": "Random PR-AUC baseline equals positive class fraction (`0.02`), NOT `0.50`!"
    }
  ],
  "labFileName": "class_imbalance_basic_idea_lab.py",
  "teacherNote": "Drill this golden rule into every student's head: **NEVER call `SMOTE()` before `train_test_split()`**, and **NEVER touch `X_test`!** Resample only training folds inside `imblearn.pipeline`!"
};

export default function Topic12() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
