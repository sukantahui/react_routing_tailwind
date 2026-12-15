import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic6_files/train_test_split_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import { questions } from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Train-test split",
  "badgeCategory": "Stage 7 • Stratified, GroupKFold, TimeSeriesSplit, Sealed Test & Zero-Leak Splitting",
  "heroSummary": "Splitting isn't a blind 80/20 coin flip: match split geometry to real deployment (`Stratified` for skewed classes, **`GroupKFold` for patient/student/customer entities**, **`TimeSeriesSplit` for calendar/forecasting**) and keep `X_test` strictly locked away until final single-shot certification!",
  "kpis": [
    {
      "label": "Skewed Cls",
      "value": "Stratified Split",
      "sub": "Same minority % every fold"
    },
    {
      "label": "Repeated Entities",
      "value": "GroupKFold",
      "sub": "1 Student/Patient stays whole"
    },
    {
      "label": "Chronological",
      "value": "Time / Cohort Split",
      "sub": "Train <= T < Test always!"
    },
    {
      "label": "Lock Protocol",
      "value": "Test Runs ONCE",
      "sub": "Zero tuning feedback on X_test"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Split Topology Matches Each Real-World Data Structure?",
      "body": "Before training any model, map dependency patterns across rows: 1) Independent rows with rare positive class (`3% fraud`) -> **Stratified Split**; 2) Repeated measurements per user (`visits, quizzes, monthly bills`) -> **Group Split (`GroupKFold`)**; 3) Sequential calendar trends (`house sales, daily demand, Batch 2024->2025`) -> **Temporal Split**.",
      "bulletPoints": [
        "Never use random 80/20 on Time Series (`leaks tomorrow's spikes into yesterday!`)",
        "Never split same Patient_ID or Customer_ID randomly across Train & Test",
        "Always split 3 logical zones cleanly: Train Folds / Validation / Sealed Holdout Test"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive `train_test_split(..., shuffle=True)` Creates Illusory Mini Projects",
      "body": "Shuffling repeated daily/user snapshots randomly scatters nearly identical Monday/Tuesday rows of the same user across both Train and Test—turning generalization tests into **pure ID memorization** (`98% CV -> 58% live on brand-new 2026 users!`).",
      "bulletPoints": [
        "Test set must mirror **exact future unseen deployment population** cleanly",
        "Re-using `X_test` across 15 hyperparameter tweaks turns Test quietly into Validation!",
        "Always fix `random_state` cleanly for deterministic team reproducibility"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Leakage-Free Three-Zone Protocol (`Train / CV / Sealed Test`) Flows",
      "body": "Step 1: Partition Sealed `X_test` upfront respecting Time/Group keys; Step 2: Inside `Train_Pool` (`80%`), tune all scaling, selection, & hyperparameters strictly via shared `5-Fold CV`; Step 3: Lock winning Pipeline -> Refit across 100% `Train_Pool` -> Score **ONCE** on `X_test`!"
    },
    {
      "tag": "WHEN",
      "heading": "When Small Datasets (`N < 1,000`) Demand K-Fold CV Over Single Fixed Validation Split",
      "body": "On small tables (`300 students` or `450 homes`), a single 20% split leaves only `~60` samples (`huge ±8% noise luck!`). Keep a sealed test set (or nested CV), and perform ALL tuning over 5–10 CV folds so `SE = Std / sqrt(K)` guides steady selection."
    }
  ],
  "metaphors": [
    {
      "title": "Bank Vault Until Final Certification Exam",
      "text": "You train across 5 practice mock exams (`CV Folds`), choose your study strategy cleanly, and open the Sealed Exam Paper (`X_test`) **strictly once** at final graduation!"
    },
    {
      "title": "One Patient Belongs Together, Never Split Left-Arm vs Right-Arm",
      "text": "`GroupKFold` keeps all records belonging to one person strictly on ONE side of every fold boundary so models predict *unseen people*, not memorized habits."
    }
  ],
  "comparisonTable": {
    "title": "Choosing the Right Split Topology",
    "headers": [
      "Dataset Dependency",
      "Broken Naive Split",
      "Correct Production Split"
    ],
    "rows": [
      [
        "IID Imbalanced Tabular (`5% Pos`)",
        "Unstratified random split (`folds get 1% vs 9%`)",
        "`StratifiedShuffleSplit` + `StratifiedKFold`"
      ],
      [
        "Repeated Rows (`Student_ID / Patient_ID`)",
        "Standard random `KFold` (`memorizes identity!`)",
        "`GroupShuffleSplit` + `StratifiedGroupKFold`"
      ],
      [
        "Calendar Series (`Sales / Credit / Houses`)",
        "Random split (`future 2025 leaks into 2024`)",
        "Strict Temporal Cutoff (`<= T_split < Test`) / `TimeSeriesSplit`"
      ],
      [
        "Multi-Hospital / Multi-City Transfer",
        "Mixed-city pooled random test",
        "Leave-One-Site-Out / External Holdout Certification"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Three-Way Holdout (Train/Val-CV/Test)",
      "definition": "Separating parameter tuning validation (`CV`) strictly from final untouched certification holdout (`X_test`).",
      "relevance": "Eliminates hyperparameter overfitting to Test."
    },
    {
      "term": "Group Overlap Leakage",
      "definition": "Entity IDs (`Customer/Patient/Student`) appearing simultaneously inside Train & Test partitions.",
      "relevance": "Caught via `assert len(set(id_tr) & set(id_te)) == 0`."
    },
    {
      "term": "Lookahead Temporal Leak",
      "definition": "Future timestamps entering training folds when series rows shuffle randomly.",
      "relevance": "Caught via `assert max(date_tr) < min(date_te)`."
    },
    {
      "term": "Nested Cross-Validation",
      "definition": "Outer CV loop measuring unbiased tuned model accuracy across Inner CV tuning loops cleanly on small datasets.",
      "relevance": "Eliminates tuning optimism cleanly."
    }
  ],
  "studioMode": "modeling",
  "formulas": [
    {
      "name": "Zero-Overlap Split Integrity Assertions",
      "equation": "Assert( set(Group_Train) ∩ set(Group_Test) == ∅  AND  max(Date_Train) < min(Date_Test) )",
      "note": "Two Python lines catching 95% of real-world split bugs immediately!"
    },
    {
      "name": "Standard Error of K-Fold CV",
      "equation": "SE = Std_folds(Score_1 .. Score_K) / sqrt(K)",
      "note": "Quantifies validation uncertainty across folds (`1-SE` parsimony benchmark)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical EHR Audit",
      "title": "Switching From Random Split to `GroupKFold(Patient_ID)` Unmasked 19% Overfit",
      "detail": "Naive 80/20 row split put Tuesday's vitals in Train and Wednesday's vitals of exact same ICU patient in Test (`96% AUC`).",
      "outcome": "Enforcing `set(patient_tr) & set(patient_te) == empty` exposed genuine unseen-patient AUC (`77%`)."
    },
    {
      "domain": "Retail Demand Mini Project",
      "title": "Expanding-Window `TimeSeriesSplit` Corrected Festival Leakage",
      "detail": "Random split previously allowed November Diwali peak trends to help guess October baselines backwards.",
      "outcome": "Walk-forward folds aligned offline WAPE accurately with true November live deployment."
    }
  ],
  "pitfalls": [
    "Tweak hyperparameters `10 times`, re-check `X_test` every tweak, then brag about `'unseen test accuracy'`!",
    "Forgetting `assert len(set(id_tr) & set(id_te)) == 0` on multi-row entity logs.",
    "Applying `train_test_split` *after* scaling, oversampling (`SMOTE`), or selecting features."
  ],
  "bestPractices": [
    "Split FIRST cleanly respecting Time and Group keys before ANY fit/transform step.",
    "Keep `X_test` completely untouched inside CV tuning loops (`certify strictly once`).",
    "Run explicit Python unit assertions checking Zero ID Intersection & Strict Time Ordering!"
  ],
  "hintPrompt": "Toggle between `Broken Workflow (Leaky)` and `Disciplined Workflow (Clean)` in the Modeling Studio below and run Topic 6's pure-NumPy Group-Split Leak Check script!",
  "diagnosticQuestions": [
    {
      "id": "mp6_d1",
      "scenario": "A student dataset tracks 3 semesters (`Fall, Spring, Summer`) per `Student_ID`. Which assertion catches Entity Split Leakage immediately after `train_test_split`?",
      "options": [
        {
          "label": "A",
          "text": "`assert len(set(train_ids).intersection(set(test_ids))) == 0`"
        },
        {
          "label": "B",
          "text": "`assert len(X_train) > len(X_test)`"
        },
        {
          "label": "C",
          "text": "`assert X_train.mean() == X_test.mean()`"
        },
        {
          "label": "D",
          "text": "`assert y_train.sum() > 0`"
        }
      ],
      "correct": "A",
      "explanation": "An empty intersection guarantees zero learners appear in both Train and Validation/Test simultaneously."
    },
    {
      "id": "mp6_d2",
      "scenario": "You fit Model A (`84% test`), tweak `max_depth` 12 times while staring at `test_score`, and report `89% unseen test`. What went wrong?",
      "options": [
        {
          "label": "A",
          "text": "**Test-Set Contamination (`Adaptive Overfitting`)**: using `X_test` for model tuning turned Test quietly into Validation!"
        },
        {
          "label": "B",
          "text": "Trees failed Gini purity"
        },
        {
          "label": "C",
          "text": "Insufficient random seed shuffling"
        },
        {
          "label": "D",
          "text": "Too few features selected"
        }
      ],
      "correct": "A",
      "explanation": "Tune solely on CV/Validation splits so final certification on Sealed X_test runs once cleanly."
    }
  ],
  "labFileName": "train_test_split_lab.py",
  "teacherNote": "Match your split strategy cleanly to reality: `Stratified` for imbalanced independent rows, `Group` whenever entities repeat, `Temporal` whenever calendar trends roll forward—and verify zero ID overlap via assert!"
};

export default function Topic6() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
