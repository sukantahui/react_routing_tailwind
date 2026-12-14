import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic9_files/worked_example_1_complete_student_prediction_model_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import { questions } from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Worked Example 1: Complete student prediction model",
  "badgeCategory": "End-to-End Build 1 • Barrackpore Student Success Pipeline (N=120)",
  "heroSummary": "Full production build from raw student cohort table (`N=120` across Barrackpore batches with `Attendance%, MockScore%, LabsDone, NoisePinCode`) -> leak-free stratified split -> depth tuning -> `87%+` Test Accuracy -> rule simplification -> Permutation Importance exposing `NoisePinCode == 0.0` cleanly!",
  "kpis": [
    {
      "label": "Dataset Size",
      "value": "N=120 Students (4 cols)",
      "sub": "Includes 1 deliberate noise col"
    },
    {
      "label": "Split Strategy",
      "value": "Stratified 75% / 25%",
      "sub": "90 Train / 30 Untouched Test"
    },
    {
      "label": "Tuned Sweet Spot",
      "value": "max_depth=3, leaf=5",
      "sub": "~5 crisp mentor rules!"
    },
    {
      "label": "Perm Verification",
      "value": "PinCode Drop ≈ 0.00",
      "sub": "Exposes irrelevant predictor!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Stage 1–2: Clean & Stratified Train/Test Separation (`90 / 30`)",
      "body": "Drop `StudentRollNo`, keep `Attendance%, MockScore%, LabsDone` unscaled (`human readable!`), intentionally inject `NoisePinCode (700120..700130)` to verify overfitting & attribution checks, and stratify `90` train vs `30` held-out test records."
    },
    {
      "heading": "Stage 3: Sweep `max_depth = 1..8` (`min_samples_leaf=5`) to Lock Sweet Spot",
      "body": "Observe `d=1` misses `MockScore/Labs` (`~73%`), `d=3` hits clean generalization peak (`~87%–90%` with `< 4%` train-test gap and `5` clean leaves!), while unconstrained `d=8, leaf=1` absorbs `NoisePinCode` splits."
    },
    {
      "heading": "Stage 4: Extract Readable Rules + Confusion Matrix Audit",
      "body": "Print Confusion Matrix (`TP, FP, FN, TN` + Recall on `'At-Risk FAIL'` students so no struggling learner gets missed silently!) alongside plain mentor rules (`Att <= 74% -> Immediate Attendance Alert`)."
    },
    {
      "heading": "Stage 5: Audit Feature Attribution via Test Permutation Shuffling",
      "body": "Confirm `Attendance%` and `MockScore%` carry strong positive Test Accuracy drops while `NoisePinCode` drops `~0.00` (`dropping NoisePinCode cleanly from final production export!`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🎓",
      "title": "Full Lifecycle Dry-Run on Real Classroom Data",
      "text": "Every single principle from Topics 0–8 snaps into action inside one cohesive 120-student workflow!"
    },
    {
      "icon": "🕵️",
      "title": "Planting a Canary Noise Column (`NoisePinCode`)",
      "text": "Testing pipelines with one known dummy column verifies whether your depth caps + Permutation tests genuinely reject fake patterns!"
    },
    {
      "icon": "📋",
      "title": "Focusing on `'FAIL'` Recall First",
      "text": "In academic early warning, missing a struggling student (`False Negative on FAIL`) hurts far more than giving 1 extra revision call (`False Positive`)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Pipeline Stage",
      "Exact Engineering Action",
      "Verified Observation"
    ],
    "rows": [
      [
        "1. Prep & Canary Check",
        "Strip `RollNo`; retain `Att, Mock, Labs, PinCode` unscaled",
        "Native thresholds stay readable (`Att <= 74.5%`)"
      ],
      [
        "2. Fit Constrained Model",
        "Train `max_depth=3, min_samples_leaf=5` on `n=90`",
        "Builds ~5–6 leaves (`Avg ~15 students/leaf`)"
      ],
      [
        "3. Unseen Test Eval",
        "Score `n=30` test (`Confusion Matrix + F1`)",
        "High unseen accuracy + balanced PASS/FAIL recall"
      ],
      [
        "4. Attribution & Prune",
        "Run Test Permutation Importance -> drop `PinCode`",
        "`PinCode` exposed cleanly near `0.00` drop!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Canary / Shadow Noise Feature",
      "definition": "Inserting a synthetic random column (`NoisePinCode`) during validation to audit whether a model or MDI tracker is memorizing noise.",
      "relevance": "Practical self-audit trick in ML engineering!"
    },
    {
      "term": "Early-Warning Recall (`FAIL` Class)",
      "definition": "`TP_fail / (TP_fail + FN_fail)` measuring what % of truly struggling learners received timely mentor alerts.",
      "relevance": "Right operational KPI for student intervention!"
    },
    {
      "term": "Confusion Matrix (`2x2`)",
      "definition": "`[[TN, FP], [FN, TP]]` breaking errors explicitly into missed alerts vs false alarms.",
      "relevance": "Far richer than bare accuracy `%`."
    },
    {
      "term": "Rule Simplification Pass",
      "definition": "Formatting learned tree thresholds into crisp advisor cards per semester.",
      "relevance": "Immediate real classroom impact."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Stratified 75/25 Split Sizes",
      "equation": "N = 120   ⇒   N_train = 90  (preserving % PASS),   N_test = 30",
      "notes": "Unseen test stays strictly isolated until final benchmark!"
    },
    {
      "name": "Academic Risk Recall Metric (`FAIL = 0`)",
      "equation": "Recall(FAIL) = True_FAIL_Caught / Actual_Total_FAIL",
      "notes": "Ensure model actually catches struggling attendees early!"
    },
    {
      "name": "Healthy Leaf Density Target",
      "equation": "90 train / 5 leaves = 18.0 samples / leaf   (statistically solid!)",
      "notes": "Zero micro-leaf `n=1` fragments."
    },
    {
      "name": "Canary Noise Test Criterion",
      "equation": "Perm_Drop(NoisePinCode) ≤ 0.01  ⇒  Pruning & feature pipeline healthy!",
      "notes": "If PinCode ever drops test score > 0, check leakage/overfit."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Center",
      "title": "Dropping Unnecessary `PinCode` Simplified Advising Rules",
      "detail": "Once Permutation Importance scored `NoisePinCode` at `0.000`, removing it eliminated spurious location splits forever."
    },
    {
      "location": "Mid-Term Early Intervention",
      "title": "Catching `8/9` At-Risk Learners Early",
      "detail": "Inspecting Confusion Matrix on Test (`Recall_FAIL ~ 89%`) verified practical counseling readiness."
    },
    {
      "location": "Comparing `d=3` vs Unconstrained `d=10` on Same `90` Rows",
      "title": "Why Unconstrained Absorbed `NoisePinCode` Into 4 Leaves!",
      "detail": "`d=10, leaf=1` hit `100%` train by splitting PinCodes inside `[Mock 45..52]` ambiguity while losing Test accuracy!"
    },
    {
      "location": "Unscaled Threshold Advantage",
      "title": "Direct Parent Communication From Raw `Attendance <= 74.5%`",
      "detail": "Zero z-score translation headaches for non-technical mentors."
    }
  ],
  "pitfalls": [
    "Celebrating `100%` train accuracy when unconstrained `d=10` fits `NoisePinCode` cleanly.",
    "Checking overall Accuracy ONLY instead of verifying `FAIL` Recall inside Confusion Matrix.",
    "Forgetting `stratify=y` on modest `N = 120` cohorts (`one unlucky split leaves too few FAILs in Test!`).",
    "Running Permutation Importance on `X_train` (`lets memorized NoisePinCode pretend importance!`)."
  ],
  "bestPractices": [
    "Test your pipelines using a synthetic Shadow Noise column during development audits.",
    "Print BOTH Confusion Matrix (`PASS` & `FAIL` breakdown) AND ASCII rule paths.",
    "Enforce `min_samples_leaf >= 5` on `~100`-row classroom datasets.",
    "Prune out zero-permutation-drop columns and refit final clean production tree!"
  ],
  "hintPrompt": "Run `worked_example_1_complete_student_prediction_model_lab.py`! Watch it train a complete 120-student pipeline, compare `d=3, leaf=5` against `d=10, leaf=1`, print Confusion Matrix & clean ASCII Rules, and expose `NoisePinCode` with Permutation Importance!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why did Worked Example 1 deliberately inject a synthetic `NoisePinCode` column into `X` (`canary check`)?",
      "options": [
        {
          "label": "A",
          "text": "To verify cleanly whether regularization (`max_depth=3, leaf=5`) & **Test Permutation Importance** properly detect and reject irrelevant noise features!"
        },
        {
          "label": "B",
          "text": "Because Decision Trees require at least 4 features"
        },
        {
          "label": "C",
          "text": "To improve Test Accuracy artificially"
        },
        {
          "label": "D",
          "text": "PinCodes always predict Python coding exam marks cleanly"
        }
      ],
      "correct": "A",
      "explanation": "Shadow noise columns provide concrete empirical sanity checks against overfit pipelines."
    },
    {
      "id": 2,
      "scenario": "Among 30 held-out test students, `1` actual FAIL is predicted PASS (`FN`), while `8` actual FAILs are caught (`TP=8`) and `1` PASS gets an extra study check (`FP=1`). Compute `FAIL` Recall:",
      "options": [
        {
          "label": "A",
          "text": "`8 / (8 + 1) = 88.9%` (`caught 8 out of 9 truly at-risk students!`)"
        },
        {
          "label": "B",
          "text": "`8 / (8 + 1 + 20)`"
        },
        {
          "label": "C",
          "text": "`1 / 9 = 11.1%`"
        },
        {
          "label": "D",
          "text": "`93.3%`"
        }
      ],
      "correct": "A",
      "explanation": "Recall for class `FAIL` equals `Caught FAIL / Total Actual FAIL`."
    }
  ],
  "labFileName": "worked_example_1_complete_student_prediction_model_lab.py"
};

export default function Topic9() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
