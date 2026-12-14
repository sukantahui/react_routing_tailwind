import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic3_files/validation_dataset_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import { questions } from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Validation dataset",
  "badgeCategory": "Data Partitioning • Why 3 Splits Beat 2 Splits",
  "heroSummary": "A dedicated Validation Dataset breaks the deadlock between fitting model weights and auditing final generalization: Training fits parameters, Validation steers hyperparameter search (`k, max_depth, alpha, threshold`), and the sealed Test Dataset reports zero-leakage out-of-sample truth.",
  "kpis": [
    {
      "label": "3-Way Split",
      "value": "Train / Val / Test",
      "sub": "Classic 60 / 20 / 20"
    },
    {
      "label": "Val Purpose",
      "value": "Tune & Select",
      "sub": "Compare models cleanly"
    },
    {
      "label": "Test Purpose",
      "value": "One Final Audit",
      "sub": "Zero tuning feedback!"
    },
    {
      "label": "Large Data Split",
      "value": "96% / 2% / 2%",
      "sub": "On 1M+ massive datasets"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Validation Dataset (Dev Set)?",
      "body": "An isolated middle partition distinct from BOTH Training data (used to fit weights) and Test data (used strictly once at the very end). In Deep Learning / large tabular pipelines, it is often called the Development ('Dev') set."
    },
    {
      "heading": "Why Do Two Splits (Train / Test Only) Fail Once You Tune Knobs?",
      "body": "If you have only Train and Test, and you try 50 combinations of (max_depth, learning_rate, polynomial degree) picking the winner with highest Test Accuracy, your choice IS tuned to Test noise—corrupting Test neutrality!"
    },
    {
      "heading": "How Do Split Proportions Adapt to Dataset Size?",
      "body": "Small/Medium (`N = 1,000–20,000`): classic `60% / 20% / 20%` or `Train + CV / 20% Test`. Massive (`N = 1,000,000+`): even `1%–2%` gives `10,000–20,000` Validation and Test rows (`~96% / 2% / 2%`!), leaving maximum fuel for Training."
    },
    {
      "heading": "When Should Validation Replace Fixed Holdout With K-Fold CV?",
      "body": "Whenever dataset size is modest (`N < 10,000`), sacrificing a fixed 20% single Validation slice wastes signal and creates noisy tuning rankings—K-Fold Cross-Validation over `X_train_full` solves both cleanly while still keeping `X_test` locked!"
    }
  ],
  "metaphors": [
    {
      "icon": "🍳",
      "title": "Taste-Testing Chef vs Food Critic",
      "text": "The kitchen cooks dishes (`Train`), you taste and adjust salt across 10 trials (`Validation`), and ONLY the final approved plate goes out to the Critic (`Test`)!"
    },
    {
      "icon": "🏎️",
      "title": "Practice Track vs Championship Race Day",
      "text": "Adjust tire pressure and downforce across practice laps (`Val`), then clock one official clean Championship lap (`Test`)."
    },
    {
      "icon": "🔒",
      "title": "Sealed Vault Envelope",
      "text": "Opening the sealed final exam every night to check which study method scored highest ruins its validity—keep `Test` sealed until finish!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Split Design",
      "Pros",
      "Cons / Hidden Danger",
      "Best Fit Size"
    ],
    "rows": [
      [
        "2-Way (Train / Test Only)",
        "Simple to script for zero-tuning baselines",
        "Tuning hyperparameters directly on Test causes selection leakage!",
        "Only single un-tuned model check"
      ],
      [
        "3-Way (60 / 20 / 20 Holdout)",
        "Fast single evaluation per candidate model; honors sealed Test",
        "Reduces training pool; single 20% Val can still wiggle on N < 2,000",
        "Deep Learning / N >= 20,000"
      ],
      [
        "80% CV-Pool + 20% Locked Test",
        "K-Fold over 80% reduces Val noise AND keeps Test sealed",
        "K times slower compute per hyperparameter tuple",
        "Tabular ML N = 100..50,000"
      ],
      [
        "98% / 1% / 1% Big-Data Split",
        "Maximizes massive training scale while Val/Test each exceed 10,000 rows",
        "Requires large total volume (`N >= 1M`) for stable 1% slices",
        "Large-scale Vision/NLP/Click logs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Dev / Holdout Validation Set",
      "definition": "Dedicated intermediate partition steering hyperparameter optimization, early stopping, and feature selection.",
      "relevance": "Shields the final Test set from repeated human/grid peeking."
    },
    {
      "term": "Data Snooping / Selection Bias",
      "definition": "Choosing the luckiest hyperparameter winner directly off a single evaluation partition.",
      "relevance": "Even random noise models look artificially good after 100 picks on the same Val/Test split!"
    },
    {
      "term": "Early Stopping Monitor",
      "definition": "Halting neural network or gradient-boosting epochs the moment loss on the Validation dataset stops decreasing.",
      "relevance": "Key continuous use of Validation data during iterative training."
    },
    {
      "term": "Same-Distribution Rule",
      "definition": "Validation and Test partitions MUST reflect identical production target distribution (`e.g. both Q4 traffic, not random vs shifted`).",
      "relevance": "Optimizing hyperparameters on mismatched Val leads tuning astray!"
    }
  ],
  "studioMode": "split3",
  "formulas": [
    {
      "name": "3-Way Split Budget",
      "equation": "N = N_train + N_val + N_test   (Partitions mutually disjoint)",
      "notes": "No record or entity group ever crosses boundary lines between partitions."
    },
    {
      "name": "Two-Call Stratified Split Pattern",
      "equation": "train_val, test = split(X, y, test_size=0.20);  train, val = split(train_val, y_tv, test_size=0.25)",
      "notes": "0.25 of remaining 0.80 yields exact 60% / 20% / 20% split ratios!"
    },
    {
      "name": "Multiple-Comparison Selection Optimism",
      "equation": "E[ max_{m=1..M} Acc_val(m) ]  >  E[ True_Acc(m_best) ]",
      "notes": "Trying M = 100 hyperparameter combinations guarantees lucky inflation on Val—confirm ONCE on Test!"
    },
    {
      "name": "Big-Data Sample Floor",
      "equation": "N_val >= 10,000  and  N_test >= 10,000   =>   +/-0.8% CI at 95%",
      "notes": "Percentages matter less than absolute sample count once datasets surpass millions."
    }
  ],
  "caseStudies": [
    {
      "location": "Hyderabad Speech Tagging Engine",
      "title": "98% / 1% / 1% Split Over 1.2M Clips",
      "detail": "At 1.2M audio clips, sticking rigidly to 60/20/20 would waste 480k training recordings unnecessarily; switching to 98/1/1 left 12k stable Val + 12k Test clips while lifting training fluency."
    },
    {
      "location": "Kolkata FinTech Probability Calibration",
      "title": "Fitting Calibrator on Validation Data Safely",
      "detail": "Platt / Isotonic probability calibration MUST fit on a clean Validation slice rather than Training predictions—preventing overconfident calibration leakage!"
    },
    {
      "location": "Pune Autonomous Vision Startup",
      "title": "Val & Test Drawn From Identical Night-Rain Cameras",
      "detail": "Previously Val used sunny stock photos while Test held rainy camera feeds; realigning Val with rainy footage aligned hyperparameter wins with production instantly."
    },
    {
      "location": "University ML Competition Audit",
      "title": "Why Kaggle Private Leaderboard Drops Shock Teams",
      "detail": "Teams over-tuning 800 submissions against a fixed public validation leaderboard drifted upward on public Val noise and dropped spots on Private Test!"
    }
  ],
  "pitfalls": [
    "Reusing `X_test` repeatedly across 20 tuning rounds without keeping a separate Validation split.",
    "Passing `test_size=0.20` twice and accidentally getting `64% / 16% / 20%` without noticing.",
    "Drawing Validation from synthetic oversampled SMOTE data instead of realistic unaugmented distributions!",
    "Fitting early stopping directly on `X_test` instead of `X_val`."
  ],
  "bestPractices": [
    "Split into clean **Train / Val / Test** (`or CV-Train + Test`) on raw deduplicated data FIRST before any augmentation or SMOTE.",
    "Use `test_size=0.25` on an 80% intermediate slice (`0.25 * 0.80 = 0.20`) to verify exact 60/20/20 arithmetic.",
    "Keep `Validation` and `Test` reflecting identical production class skew and domain timing.",
    "When training final deployment weights after picking best hyperparameters on Val/CV, refit cleanly on `Train + Val` (`while reporting final evaluation honestly on Test beforehand!`)."
  ],
  "hintPrompt": "Adjust Train Split % and Validation Split % sliders inside the simulator below (`e.g. 60% / 20% / 20%`), then flip to Leaky Test-Tuning to watch Optimism Bias jump!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You hold 1,000 samples and split off 20% (`200 rows`) as Test. What `test_size` fraction must you pass into the second `train_test_split` on the remaining 800 rows to get exact 60% Train / 20% Val / 20% Test?",
      "options": [
        {
          "label": "A",
          "text": "`test_size = 0.25` (since 25% of 800 = 200 rows = 20% overall)"
        },
        {
          "label": "B",
          "text": "`test_size = 0.20` (yielding 160 rows = 16% overall)"
        },
        {
          "label": "C",
          "text": "`test_size = 0.60`"
        },
        {
          "label": "D",
          "text": "`test_size = 0.50`"
        }
      ],
      "correct": "A",
      "explanation": "200 / 800 = 0.25, leaving exactly 600 Train / 200 Val / 200 Test."
    },
    {
      "id": 2,
      "scenario": "After tuning 35 models on `X_val` and confirming strong accuracy once on `X_test`, why is fitting the final shipped weights on `Train + Val` (`or Full CV pool`) good practice before production?",
      "options": [
        {
          "label": "A",
          "text": "Because hyperparameters are already frozen—giving the final deployed model 20% extra labeled training examples improves live generalization safely!"
        },
        {
          "label": "B",
          "text": "Because scikit-learn deletes `X_val` rows automatically after tuning."
        },
        {
          "label": "C",
          "text": "Strictly only if you re-tune `max_depth` again afterward."
        },
        {
          "label": "D",
          "text": "Never do this unless `StandardScaler` is removed."
        }
      ],
      "correct": "A",
      "explanation": "Once hyperparameters are locked cleanly and final Test audit is recorded, refitting with the frozen pipeline adds extra labeled signal."
    }
  ],
  "labFileName": "validation_dataset_lab.py",
  "teacherNote": "Think of Validation as your honest coach during practice (`tweak freely`), and Test as the sealed Olympics finish tape (`measure ONCE`). Confusing the two turns optimism into production heartbreak!"
};

export default function Topic3() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
