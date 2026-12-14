import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic5_files/k_fold_cross_validation_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import { questions } from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "K-fold cross-validation",
  "badgeCategory": "Algorithmic Mechanics • Partitioning, Choosing K, Stratified & Variants",
  "heroSummary": "K-Fold Cross-Validation splits the training pool into K approximately equal contiguous/shuffled folds (`commonly K=5 or K=10`), runs K independent train-on-(K-1)-validate-on-1 iterations, and averages fold metrics—with critical specialized flavors (`StratifiedKFold`, `GroupKFold`, `RepeatedKFold`, `LOOCV`) matching distinct dataset hazards.",
  "kpis": [
    {
      "label": "Standard Choice",
      "value": "K = 5 or K = 10",
      "sub": "Classic bias-variance spot"
    },
    {
      "label": "Train Share / Fold",
      "value": "(K - 1) / K",
      "sub": "80% at K=5; 90% at K=10"
    },
    {
      "label": "Imbalance Guard",
      "value": "StratifiedKFold",
      "sub": "Locks class share per fold"
    },
    {
      "label": "Entity Guard",
      "value": "GroupKFold",
      "sub": "No patient/user split leaks"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Step-by-Step K-Fold CV Algorithm?",
      "body": "1) Shuffle indices cleanly (`unless time-ordered`). 2) Partition rows into K roughly equal subsets F_1..F_K (`size ~ N/K`). 3) For k = 1..K: assemble Train = U_{j!=k} F_j and Val = F_k -> fit preprocessing + model strictly on Train -> record score S_k on F_k. 4) Report Mean(S) ± Std(S)."
    },
    {
      "heading": "Why Are K = 5 and K = 10 Universal Industry Standards?",
      "body": "With K=2, each model sees only 50% of data (High Bias pessimism!). With K=N (`LOOCV`), each fit sees 99.9% of data yet costs N runs AND builds nearly identical models with high variance. K=5 (80% train/fold) and K=10 (90% train/fold) cleanly balance compute, low bias, and low variance!"
    },
    {
      "heading": "How Do Stratified, Group, and Repeated K-Fold Differ?",
      "body": "StratifiedKFold locks class counts identically across folds (mandatory for classification). GroupKFold ensures shared entities (`PatientID`, `SessionID`) stay together in ONE fold. RepeatedKFold runs multiple shuffled K-Fold passes to calm noisy small samples."
    },
    {
      "heading": "When Should You Prefer K=5 Over K=10 (or Vice Versa)?",
      "body": "Pick K=5 for faster grid tuning, large tabular/boosting pipelines (`5x compute`), or moderate rare-class fractions (`needs enough minority samples per fold!`); pick K=10 when datasets are modest (`N=150–1,000`) and squeezing maximum 90%-train fidelity per fold helps."
    }
  ],
  "metaphors": [
    {
      "icon": "🍕",
      "title": "Five Equal Pizza Slices",
      "text": "Slice the training pool cleanly into 5 equal wedges: bake with 4 slices, taste-test 1 remaining wedge—repeat 5 times so every slice proves equally fresh!"
    },
    {
      "icon": "🏥",
      "title": "Family Grouping Guard (`GroupKFold`)",
      "text": "If identical twin siblings sit inside Folds 1 and 2, guessing sibling height cheats—keep an entire family/patient inside ONE fold!"
    },
    {
      "icon": "🎚️",
      "title": "Bias-Variance Dial on K",
      "text": "Small K=2 starves training size (underestimates real full-data score); huge K=N creates slow overlapping fits (higher variance across test drops); K=5..10 hits sweet middle!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Value of K / Variant",
      "Train Fraction / Fold",
      "Compute Cost",
      "Key Statistical Profile"
    ],
    "rows": [
      [
        "K = 2",
        "50% train / 50% val",
        "2x fits (Fastest)",
        "Pessimistic bias (half dataset missing per fit)"
      ],
      [
        "K = 5 (Recommended Default)",
        "80% train / 20% val",
        "5x fits",
        "Clean compute/variance balance; strong minority count per fold"
      ],
      [
        "K = 10",
        "90% train / 10% val",
        "10x fits",
        "Low pessimistic bias; slightly more overlap across folds"
      ],
      [
        "LOOCV (`K = N`)",
        "`(N-1)/N` train",
        "N fits (Slowest)",
        "Nearly unbiased mean yet surprisingly high variance across correlated runs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "StratifiedKFold",
      "definition": "Variants partitioning each fold strictly proportionally to target class counts.",
      "relevance": "Eliminates lucky/zero-minority folds automatically on imbalanced classification."
    },
    {
      "term": "GroupKFold / StratifiedGroupKFold",
      "definition": "Ensures non-overlapping group keys (`user_id`, `patient_id`) never appear across both Train and Val splits.",
      "relevance": "Stops patient/entity memorization leakage dead in its tracks."
    },
    {
      "term": "LOOCV (Leave-One-Out CV)",
      "definition": "Special case `K = N` holding out single individual row per iteration.",
      "relevance": "Useful mostly on ultra-tiny `N < 35` analytical tasks or shortcut Ridge hat-matrix math."
    },
    {
      "term": "Pessimistic Training Bias in Small K",
      "definition": "Trained fold models using only 50% (`K=2`) of rows score lower than a full 100% dataset model.",
      "relevance": "Reason `K >= 5` (`80%+ train`) stays heavily favored."
    }
  ],
  "studioMode": "kfold",
  "formulas": [
    {
      "name": "Samples Per Validation Fold",
      "equation": "|Fold_k| = floor(N / K)  (or ceil(N / K) for first (N mod K) folds)",
      "notes": "Handles non-divisible `N` seamlessly without dropping trailing rows."
    },
    {
      "name": "LOOCV Fast Closed-Form Ridge Shortcut",
      "equation": "LOO_MSE = (1 / N) * Sum_{i=1..N} ( (y_i - y_hat_i) / (1 - H_ii) )^2",
      "notes": "Hat-matrix diagonal `H_ii` computes exact LOOCV in ONE linear matrix pass!"
    },
    {
      "name": "Stratified Minority Floor Condition",
      "equation": "K <= count(minority_class)   (otherwise at least 1 fold gets 0 positives!)",
      "notes": "If only 4 frauds exist in training pool, `K=10` guarantees 6 folds contain zero frauds!"
    },
    {
      "name": "Fold Correlation Effect on Variance",
      "equation": "Train_Overlap(K=5) = 75% (3/4 of 80%) vs Train_Overlap(K=10) = 88.9% (8/9)",
      "notes": "Higher K increases similarity among fold training sets."
    }
  ],
  "caseStudies": [
    {
      "location": "AIIMS-Style Radiology Pipeline",
      "title": "Patient Leakage Caught Switching KFold -> GroupKFold",
      "detail": "Each patient had 6 MRI slices (`N=600` slices / `100` patients); plain 5-Fold scored `97%` by recognizing patient skull geometry! `GroupKFold(groups=patient_id)` revealed true unseen `79%`."
    },
    {
      "location": "Kolkata Fraud Detection Sprint",
      "title": "Adjusting K From 10 Down to 5 Due to Rare Fraud Counts",
      "detail": "Training slice contained only 7 fraud incidents; `StratifiedKFold(10)` threw warnings about empty positive folds, while `K=5` cleanly placed 1–2 positives inside every fold."
    },
    {
      "location": "Steel Plant Chemical Assay (`N=32`)",
      "title": "LOOCV Evaluated Linear Alloy Strength Predictor",
      "detail": "With merely 32 expensive lab melts, `LeaveOneOut()` maximized 31-sample training size per fold (`N-1`) without forcing a 25-row bias penalty."
    },
    {
      "location": "Tabular Hyperparameter Search",
      "title": "K=5 Speedup Saved 2 Hours per Tuning Run",
      "detail": "Dropping from K=10 (`1000 fits`) to K=5 (`500 fits`) cut tuning runtime strictly in half with virtually identical winning hyperparameters."
    }
  ],
  "pitfalls": [
    "Passing plain `KFold(shuffle=False)` onto an unshuffled class-sorted dataset (`0,0,...1,1`).",
    "Choosing `K = 10` when minority class holds only `6` total positive samples.",
    "Using plain `StratifiedKFold` on multi-visit longitudinal users (`leaks identical customer profiles across Train & Val`).",
    "Assuming `K = N` (`LOOCV`) always produces lowest variance—overlapping training sets can actually raise variance!"
  ],
  "bestPractices": [
    "Default safely to **`StratifiedKFold(n_splits=5, shuffle=True, random_state=42)`** for classification.",
    "Default to **`KFold(n_splits=5, shuffle=True, random_state=42)`** for independent tabular regression.",
    "Always inspect ID columns (`UserID`, `PatientID`, `StoreID`) to enforce **`GroupKFold`** when rows repeat per entity.",
    "Inspect `RepeatedStratifiedKFold(n_splits=5, n_repeats=3)` on small `< 500` row unstable classification datasets."
  ],
  "hintPrompt": "Click between `3-Fold CV`, `5-Fold CV`, and `10-Fold CV` in the rotator simulator below—compare how Fold Train Share climbs from 67% -> 80% -> 90% and step through individual folds!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A hospital collects 4 X-ray images per patient across 80 patients (`320 total rows`) to predict pneumonia. Which CV splitter avoids leaking patient identity cleanly?",
      "options": [
        {
          "label": "A",
          "text": "`StratifiedGroupKFold(n_splits=5)` using `groups=patient_id`"
        },
        {
          "label": "B",
          "text": "`KFold(n_splits=5, shuffle=True)` ignoring `patient_id`"
        },
        {
          "label": "C",
          "text": "`LeaveOneOut()` over individual images"
        },
        {
          "label": "D",
          "text": "`TimeSeriesSplit(n_splits=5)` sorted by patient weight"
        }
      ],
      "correct": "A",
      "explanation": "Group-aware splitting keeps all 4 images of any patient strictly inside either Train or Validation, never across both."
    },
    {
      "id": 2,
      "scenario": "With `K = 5` on `1,000` training samples, how many samples sit inside each fold's training set vs validation set per iteration?",
      "options": [
        {
          "label": "A",
          "text": "800 samples in Train / 200 samples in Validation"
        },
        {
          "label": "B",
          "text": "200 samples in Train / 800 samples in Validation"
        },
        {
          "label": "C",
          "text": "500 samples in Train / 500 samples in Validation"
        },
        {
          "label": "D",
          "text": "999 samples in Train / 1 sample in Validation"
        }
      ],
      "correct": "A",
      "explanation": "4 of 5 folds train (`80% = 800`) and 1 of 5 folds validates (`20% = 200`)."
    }
  ],
  "labFileName": "k_fold_cross_validation_lab.py",
  "teacherNote": "Choosing K=5 or K=10 is the engineering sweet spot—just NEVER ignore the data structure rule: IID Classification -> StratifiedKFold; Repeated Entities -> GroupKFold; Ordered Time -> TimeSeriesSplit!"
};

export default function Topic5() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
