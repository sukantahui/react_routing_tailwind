import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic8_files/worked_example_1_simple_train_validation_test_workflow_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import { questions } from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Worked Example 1: Simple train-validation-test workflow",
  "badgeCategory": "End-to-End Walkthrough • 60 / 20 / 20 Diabetes Screening Pipeline",
  "heroSummary": "A complete step-by-step walkthrough building and tuning a clinical screening classifier cleanly using a 3-way Stratified Train (60%) / Validation (20%) / Locked Test (20%) workflow—including leak-free Pipeline scaling, hyperparameter sweeping strictly on Validation, threshold adjustment, and single-shot final Test certification!",
  "kpis": [
    {
      "label": "Stage 1: Split",
      "value": "60 / 20 / 20",
      "sub": "Stratified & locked early"
    },
    {
      "label": "Stage 2: Fit & Tune",
      "value": "5 Candidate Ks",
      "sub": "Evaluated strictly on X_val"
    },
    {
      "label": "Stage 3: Cutoff",
      "value": "Tune on Val Only",
      "sub": "Optimize Recall vs Precision"
    },
    {
      "label": "Stage 4: Certify",
      "value": "Touch Test ONCE",
      "sub": "Zero post-test backtracking"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Are We Solving in Worked Example 1?",
      "body": "Predicting Positive Diabetes Risk (`0/1`) from `[Glucose, BMI, Age, BP]` across `N = 500` patient clinic records—ensuring we compare candidate KNN neighborhoods (`k = 1, 3, 7, 15, 29`) cleanly WITHOUT ever leaking test statistics or tuning onto the final exam set!"
    },
    {
      "heading": "Why Must Z-Score Standardization Fit Strictly on X_train (60%)?",
      "body": "Glucose sits around `120–180` while BMI sits around `22–38`; unscaled Euclidean distances ignore BMI! Fitting `mean, std` ONLY on `X_train` (`300 patients`) and transforming `X_val` and `X_test` guarantees zero distributional peeking."
    },
    {
      "heading": "How Do All 4 Stages Execute Chronologically?",
      "body": "1) Split 20% `X_test` (`100 rows`) -> lock vault. 2) Split remaining 80% (`400 rows`) using `0.25` into `300 Train` & `100 Val`. 3) Fit Scaler on `Train` -> sweep `k` strictly comparing `Val` scores (`pick winner k=15`). 4) Refit frozen winner on `Train+Val` (`optional`) -> score sealed `X_test` ONCE!"
    },
    {
      "heading": "When Is Simple 3-Way Holdout Ideal vs Calling 5-Fold CV?",
      "body": "Worked Example 1 demonstrates the foundational clean 3-way pipeline (`especially clear for notebooks, neural training with validation checkpoints, and medium-to-large datasets`); Worked Example 2 shows how to upgrade Stage 2–3 cleanly into 5-Fold CV on smaller tables."
    }
  ],
  "metaphors": [
    {
      "icon": "🗝️",
      "title": "Vault Key Stays Sealed Until Step 5",
      "text": "You never check `X_test` between `k=1`, `k=3`, `k=7`, `k=15`; only after writing down 'Selected Winner: k=15' do you unlock `X_test` once!"
    },
    {
      "icon": "⚖️",
      "title": "Train-Only Calibration Ruler",
      "text": "Measure `mean_train` and `std_train` using strictly the 300 Training patients; apply that exact ruler identically to Validation & Test."
    },
    {
      "icon": "🎓",
      "title": "Refitting Train + Val After Picking Winner",
      "text": "Once `k=15` wins cleanly on Validation, feeding `Train + Val` (`400 rows`) into the final `k=15` model before scoring `X_test` uses 33% extra clean labeled examples safely!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Workflow Phase",
      "Active Partitions",
      "Allowed Operations",
      "Forbidden Actions"
    ],
    "rows": [
      [
        "Phase 1: Partition",
        "All N=500 -> 300/100/100",
        "`stratify=y, random_state=42`, deduplicate upfront",
        "Fitting Scalers/Imputers/SMOTE before splitting!"
      ],
      [
        "Phase 2: Train",
        "300 Train Rows",
        "Fit `Scaler`, `.fit()` models for `k in [1,3,7,15,29]`",
        "Peeking at `X_val` or `X_test` stats inside fit"
      ],
      [
        "Phase 3: Tune",
        "100 Validation Rows",
        "Score each candidate `k` cleanly; pick best `k=15` & threshold",
        "Evaluating `k=1..29` on `X_test` to see which looks luckier"
      ],
      [
        "Phase 4: Certify",
        "100 Locked Test Rows",
        "Refit winner (`300 or 400 rows`), evaluate `X_test` ONCE",
        "Going back to change `k` again because `X_test` dropped 1%"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Two-Stage Stratified Split",
      "definition": "Carving 20% Test first, then `0.25` of remaining 80% for 20% Validation (`0.60 / 0.20 / 0.20`).",
      "relevance": "Clean algebraic recipe ensuring identical target balance across all three subsets."
    },
    {
      "term": "Train+Val Refit Step",
      "definition": "Refitting winning hyperparameters + Pipeline on merged `(Train + Val)` strictly after selection closes and before final Test scoring.",
      "relevance": "Donates 20% more training observations to final weights without leaking Test."
    },
    {
      "term": "Zero-Backtracking Rule",
      "definition": "Discipline forbidding hyperparameter re-tuning after reading final `X_test` accuracy.",
      "relevance": "Preserves Test status as a truly unseen final exam."
    },
    {
      "term": "Single-Pass Test Report",
      "definition": "Reporting `Accuracy`, `Precision`, `Recall`, `F1`, and `Confusion Matrix` once from sealed `X_test`.",
      "relevance": "Prevents cherry-picking one flattering scalar."
    }
  ],
  "studioMode": "split3",
  "formulas": [
    {
      "name": "3-Way Split Counts (`N=500`)",
      "equation": "N_train = 300 (60%)  |  N_val = 100 (20%)  |  N_test = 100 (20%)",
      "notes": "Verify `len(tr) + len(va) + len(te) == N` cleanly via Python assertion!"
    },
    {
      "name": "Train-Only Standardization Rule",
      "equation": "z_val = (X_val - mu_train) / sd_train   ;   z_test = (X_test - mu_train) / sd_train",
      "notes": "Same rule applies to `Train+Val` refit: compute new `mu_trva, sd_trva` strictly on `Train+Val`, never touching `Test`."
    },
    {
      "name": "Generalization Parity Check",
      "equation": "Check: | Score_val(winner) - Score_test(winner) | <= 2 * SE_test",
      "notes": "Confirms Val winner transferred genuinely onto sealed `X_test`!"
    },
    {
      "name": "Clinical Recall Priority Metric",
      "equation": "F1 = 2 * Prec * Rec / (Prec + Rec)   (watch False Negatives!)",
      "notes": "Missing sick diabetic patients carries higher cost than benign re-check alerts."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Diagnostic Clinic Walkthrough",
      "title": "Why `k=1` Fooled Training (`100%`) Yet Failed Validation (`68%`)",
      "detail": "Sweeping `k=[1,3,7,15,29]` showed `k=1` memorizing noise (`100% Train / 68% Val`), while `k=15` maximized `Validation = 82.0%` cleanly and delivered `Test = 81.0%`!"
    },
    {
      "location": "Scaling Leak Spot-Check",
      "title": "Measuring Exact Impact of Pre-Split vs Train-Only Scaler",
      "detail": "Computing mean/std strictly inside `Train` avoided leaking extreme glucose patients inside `X_test` into standardization boundaries."
    },
    {
      "location": "Threshold Alignment (`0.50 -> 0.40`)",
      "title": "Tuning Cutoff on Validation Boosted Clinical Recall",
      "detail": "Lowered decision threshold on Validation from `0.50` to `0.40`, raising Validation Recall `74% -> 88%` cleanly before confirming `86%` Recall once on sealed `X_test`."
    },
    {
      "location": "Refit Verification Check",
      "title": "Comparing `300-Row Fit` vs `400-Row Train+Val Refit` on Sealed Test",
      "detail": "Refitting frozen `k=15` pipeline across `Train+Val` slightly improved smooth KNN density stability on final `X_test`."
    }
  ],
  "pitfalls": [
    "Re-splitting randomly (`new seed`) between `k=7` and `k=15` experiments (`compares unequal datasets!`).",
    "Transforming `X_test` using `X_test`'s OWN `mean` and `std` (`silently shifts coordinates completely!`).",
    "Inspecting `X_test` for every `k` value to secretly pick whichever `k` scored highest on `X_test`.",
    "Forgetting to merge `Train + Val` safely OR mistakenly accidentally including `Test` in the refit!"
  ],
  "bestPractices": [
    "Assert disjoint split index intersections: `assert len(set(tr) & set(va)) == 0 and len(set(va) & set(te)) == 0`.",
    "Keep all tuning iterations strictly inside `(Train, Val)` with zero references to `X_test` in the tuning loop.",
    "Document chosen model + threshold clearly BEFORE calling `.predict(X_test)`.",
    "Output full Test Precision, Recall, F1, and Confusion Matrix counts alongside Accuracy."
  ],
  "hintPrompt": "Inside the 3-way partition simulator below (`60 / 20 / 20`), verify how keeping Test locked preserves true Monday score vs how Test-peeking inflates reported optimism by nearly +10%!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "During Worked Example 1, why MUST `X_test` stay completely outside the `for k in [1, 3, 7, 15, 29]` loop?",
      "options": [
        {
          "label": "A",
          "text": "So `X_test` isn't touched during model selection; only the winning `k` selected on `X_val` gets audited once on `X_test`!"
        },
        {
          "label": "B",
          "text": "Because KNN crashes if `k` changes more than 3 times on `X_test`."
        },
        {
          "label": "C",
          "text": "Because `X_test` only contains target labels without features."
        },
        {
          "label": "D",
          "text": "Because `k=1` deletes `X_test` rows automatically."
        }
      ],
      "correct": "A",
      "explanation": "Keeping the hyperparameter loop strictly inside Train/Val guarantees Test stays an unbiased final exam."
    },
    {
      "id": 2,
      "scenario": "If you refit winning `k=15` across `X_train + X_val` (`400 rows`), how should normalization `mu, sd` be recalculated?",
      "options": [
        {
          "label": "A",
          "text": "Fit fresh `mu_trva, sd_trva` strictly across the `400` merged `Train+Val` rows and `.transform(X_test)` cleanly—never peek inside `X_test`!"
        },
        {
          "label": "B",
          "text": "Fit on all `500` rows including `X_test`."
        },
        {
          "label": "C",
          "text": "Skip scaling completely during final refit."
        },
        {
          "label": "D",
          "text": "Standardize strictly on `X_test`'s own mean."
        }
      ],
      "correct": "A",
      "explanation": "When training set expands to `Train+Val`, the Pipeline fits preprocessing identically on `Train+Val` before scoring `Test`."
    }
  ],
  "labFileName": "worked_example_1_simple_train_validation_test_workflow_lab.py",
  "teacherNote": "Run this exact 4-phase script flow (`Partition -> Fit on Train -> Select on Val -> Audit ONCE on Sealed Test`) cleanly in every ML project until it becomes effortless muscle memory!"
};

export default function Topic8() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
