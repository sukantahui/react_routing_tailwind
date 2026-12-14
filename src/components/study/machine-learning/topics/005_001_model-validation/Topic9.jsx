import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic9_files/worked_example_2_five_fold_cross_validation_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import { questions } from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Worked Example 2: Five-fold cross-validation",
  "badgeCategory": "End-to-End Walkthrough • 5-Fold Grid Search + Locked Test Certification",
  "heroSummary": "Worked Example 2 upgrades our workflow into the industrial tabular gold standard: reserve a locked 20% `X_test`, execute Stratified 5-Fold Cross-Validation inside the 80% `Train_Pool` with fold-isolated scaling (`Pipeline` semantics) across Ridge L2 penalties `[0.001..100]`, inspect `Mean ± Std`, refit the winner cleanly, and audit `X_test` ONCE!",
  "kpis": [
    {
      "label": "Outer Vault",
      "value": "80% CV / 20% Test",
      "sub": "Test sealed until end"
    },
    {
      "label": "Inner Loop",
      "value": "Stratified 5-Fold",
      "sub": "100% OOF tuning coverage"
    },
    {
      "label": "Leak Shield",
      "value": "Per-Fold Scaler",
      "sub": "Fit strictly on 4 train folds"
    },
    {
      "label": "Decision Rule",
      "value": "Max CV + Tight Std",
      "sub": "Beats random split noise"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Does Worked Example 2 Demonstrate End-to-End?",
      "body": "Tuning L2 Logistic Regression regularization (`lam in [0.001, 0.01, 0.1, 1.0, 10.0, 50.0]`) on a moderate noisy dataset (`N=350`, containing 8 real features + 12 pure distractor noise features)—where a tiny single validation split would wobble wildly!"
    },
    {
      "heading": "Why Must Standardization Run Fresh Inside Every Single Fold (`5x` per `lam`)?",
      "body": "If `StandardScaler` computed global `mu, sd` over the 80% pool BEFORE partitioning the 5 folds, each validation fold's mean & variance would peek into the 4 training folds. Fitting `mu, sd` strictly inside each `(K-1)` fold guarantees genuine out-of-sample evaluation!"
    },
    {
      "heading": "How Does Manual Pure-NumPy 5-Fold Grid Search Map Directly to `GridSearchCV`?",
      "body": "Looping `for lam in grid: for fold in 0..4: fit_scaler(tr) -> fit_model(tr) -> score(va)` IS the exact mathematical algorithm executed by `GridSearchCV(Pipeline([('scaler', StandardScaler()), ('clf', LogisticRegression())]), param_grid, cv=StratifiedKFold(5))`!"
    },
    {
      "heading": "When Do We Refit Winner Across All 5 Folds (`80% Pool`) and Unlock `X_test`?",
      "body": "Immediately AFTER selecting the highest CV Mean penalty (`say lam = 1.0`, `CV = 85.4% ± 2.3%`). Refit ONE clean scaler + Ridge logistic model across ALL 280 `Train_Pool` rows using `lam = 1.0`, then evaluate ONCE on the 70 sealed `X_test` records!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏭",
      "title": "Five-Station Stress Assembly Line",
      "text": "Every candidate regularization knob (`lam`) passes identically across 5 independent fold tracks with isolated clean scaling before averaging scores."
    },
    {
      "icon": "📏",
      "title": "Fresh Ruler Built Inside Each Fold",
      "text": "Fold 1 never borrows Fold 5's `StandardScaler` ruler—each training complement calibrates its own standardization rule fresh!"
    },
    {
      "icon": "🏆",
      "title": "Champion Gets Full 80% Fuel Before Final Exam",
      "text": "Once 5-Fold judges crown `lam = 1.0`, retrain it using all 100% of `Train_Pool` (`280 rows`) before stepping into the locked `X_test` (`70 rows`) exam!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Worked Example Stage",
      "Active Data Rows (N=350)",
      "Num Fits",
      "Key Output Artifact"
    ],
    "rows": [
      [
        "Step 1: Outer Split",
        "280 Train_Pool / 70 Sealed Test",
        "0",
        "Disjoint `train_pool` & locked `test` indices"
      ],
      [
        "Step 2: 5-Fold Grid Loop",
        "Each fold: 224 Train / 56 Val",
        "6 lams × 5 folds = 30 fits",
        "`Mean ± Std` score table across 6 penalties"
      ],
      [
        "Step 3: Selection",
        "Compare 6 CV rows",
        "0",
        "Picked best regularized `lam` cleanly without Test"
      ],
      [
        "Step 4: Final Refit & Audit",
        "Refit all 280 -> Score 70 Test",
        "1 final refit",
        "Sealed Test Acc, ROC-AUC/F1 & Train-Test parity check"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Per-Fold Preprocessing Isolation",
      "definition": "Recomputing normalization `mu, sd` inside each of the K training complements strictly excluding the Kth validation fold.",
      "relevance": "Exact mechanism powering scikit-learn `Pipeline` inside `cross_val_score` & `GridSearchCV`."
    },
    {
      "term": "Total Grid Fit Budget (`|G| * K + 1`)",
      "definition": "Total estimator fits needed across candidate grid size `|G|`, `K` CV folds, plus 1 final refit on `Train_Pool`.",
      "relevance": "Predicts exact wall-clock cost (`6 * 5 + 1 = 31` fits here)."
    },
    {
      "term": "Best-Estimator Refit (`refit=True`)",
      "definition": "Automatically retraining the CV-winning configuration across 100% of `X_train_pool` immediately after CV completes.",
      "relevance": "Produces the single production artifact scored on sealed `X_test`."
    },
    {
      "term": "Fold Standard Error Check",
      "definition": "Using fold `± Std` to detect ties cleanly so excess complexity isn't picked on tiny random CV noise.",
      "relevance": "Operationalizes Occam's Razor cleanly inside automated CV loops."
    }
  ],
  "studioMode": "kfold",
  "formulas": [
    {
      "name": "5-Fold CV Mean Objective Score",
      "equation": "CV_5(lam) = (1/5) * Sum_{k=1..5} Acc( y_val_k, Model(X_val_k; lam, scaler_tr_k) )",
      "notes": "Notices every term includes fold-specific `scaler_tr_k` fitted strictly on complement folds."
    },
    {
      "name": "L2 Regularized Logistic Gradient",
      "equation": "grad = (1/N_tr) * X^T (p - y) + lam * w_weights   (unpenalized intercept!)",
      "notes": "Intercept stays unpenalized cleanly across folds."
    },
    {
      "name": "GridSearchCV Fit Formula",
      "equation": "Fits = 6 penalties * 5 folds + 1 refit = 31 total model trains",
      "notes": "Deterministic and auditable compute budget."
    },
    {
      "name": "Sealed Parity Target",
      "equation": "| Acc_test(refit) - CV_5(winner) | <= 2 * Std_CV",
      "notes": "Confirms 5-Fold score genuinely predicted real unseen Test generalization!"
    }
  ],
  "caseStudies": [
    {
      "location": "Bengaluru SaaS Churn Model",
      "title": "5-Fold CV Picked Strong `lam=0.5` Over Unregularized `lam=0.001`",
      "detail": "With 12 pure distractor noise features present, `lam=0.001` hit `91%` training accuracy yet dropped to `76% ± 4%` CV; `lam=0.5` rose cleanly to `84.5% ± 2.1%` CV and matched `84.3%` on `X_test`!"
    },
    {
      "location": "Scaler-Leak Comparison Audit",
      "title": "Why Calling `StandardScaler` Outside vs Inside Fold Matters",
      "detail": "Even though subtle on smooth dense data, outliers/text `TF-IDF` IDF weights placed outside CV leak heavily—practicing fold-isolated scaling builds bulletproof habits."
    },
    {
      "location": "Automated Nightly Retrain Script",
      "title": "Using `GridSearchCV(..., refit=True)` in CI/CD",
      "detail": "31 fits ran in 0.4s per night, keeping `X_test` (last 30 days) untouched as final release gate."
    },
    {
      "location": "Student Lab Bench Audit",
      "title": "Inspecting Fold-by-Fold Logs Caught Bad Target Shuffle",
      "detail": "Printing `[F1..F5]` raw accuracies exposed unsorted rows immediately when Fold 5 showed 30% lower accuracy until `Stratified` splitting turned on."
    }
  ],
  "pitfalls": [
    "Re-using weights `w` from Fold `k` as initial warm-start inside Fold `k+1` (`causes cross-fold contamination!`).",
    "Forgetting to keep intercept `w[0]` unregularized inside custom NumPy L2 gradient implementations.",
    "Fitting `StandardScaler` once across `Train_Pool` outside the 5-Fold loop.",
    "Evaluating `grid.score(X_test, y_test)` INSIDE the `lam` selection loop."
  ],
  "bestPractices": [
    "Always reset weights cleanly (`w = zeros(...)`) at the start of every single CV fold iteration.",
    "Print the entire `[Mean ± Std]` CV leaderboard table (`all candidates`) rather than only printing the winner blindly.",
    "Refit the selected candidate on 100% of `Train_Pool` (`excluding sealed X_test`) prior to single-pass Test scoring.",
    "Compare `CV Mean ± Std` right beside final `Sealed Test Score` to audit selection bias!"
  ],
  "hintPrompt": "Inside the 5-Fold Rotator simulator below, click `Advance to Fold` across F1 -> F5 (`5-Fold CV (5x Fit Budget)`), observing each validation fraction (`20%` Val / `80%` Train) and real-time `Mean ± Std`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Worked Example 2 (`6` values of L2 `lam` across `5` Stratified folds + `refit=True` on `Train_Pool`), how many total logistic fits run?",
      "options": [
        {
          "label": "A",
          "text": "`31` total model fits (`6 * 5 = 30` inside CV + `1` final refit on `Train_Pool`)"
        },
        {
          "label": "B",
          "text": "`6` total fits (`one per penalty`)"
        },
        {
          "label": "C",
          "text": "`5` total fits (`one per fold`)"
        },
        {
          "label": "D",
          "text": "`11` total fits"
        }
      ],
      "correct": "A",
      "explanation": "Every candidate in the grid trains K independent fold models, followed by 1 final full-pool refit."
    },
    {
      "id": 2,
      "scenario": "Suppose during `lam = 0.001` vs `lam = 0.50`, `CV_Mean` jumps from `76.1% ± 4.2%` to `84.8% ± 1.9%`. What happened cleanly inside the model?",
      "options": [
        {
          "label": "A",
          "text": "Stronger L2 penalty shrunk weights on the 12 irrelevant distractor columns toward zero, cutting variance and stabilizing ALL 5 folds (`Std halved`!)."
        },
        {
          "label": "B",
          "text": "The dataset size automatically doubled during Fold 3."
        },
        {
          "label": "C",
          "text": "Validation accuracy always climbs as `lam -> infinity`."
        },
        {
          "label": "D",
          "text": "StandardScaler leaked `y_test` cleanly."
        }
      ],
      "correct": "A",
      "explanation": "Regularization suppresses variance caused by noisy predictors, yielding higher CV score AND tighter fold stability."
    }
  ],
  "labFileName": "worked_example_2_five_fold_cross_validation_lab.py",
  "teacherNote": "Worked Example 2 IS the exact daily engine inside scikit-learn's `GridSearchCV(Pipeline(...), cv=5)`! Writing those 25 lines in pure NumPy guarantees you understand every fit happening under the hood."
};

export default function Topic9() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
