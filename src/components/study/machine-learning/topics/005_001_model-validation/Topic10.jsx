import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic10_files/practice_problems_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import { questions } from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Practice Problems",
  "badgeCategory": "Applied Problem Set • Coding Drills, Bug Audits & Quantitative Scenarios",
  "heroSummary": "Master real Model Validation debugging through five intensive applied challenges: computing exact fit counts and split fractions, catching upstream `StandardScaler`/`SelectKBest` leakage bugs in Python code, diagnosing `Train vs CV` gaps, choosing `GroupKFold` vs `TimeSeriesSplit`, and passing programmatic NumPy verification assertions!",
  "kpis": [
    {
      "label": "Problem 1",
      "value": "Leakage Audit",
      "sub": "Catch pre-split scaling & rank"
    },
    {
      "label": "Problem 2",
      "value": "Split Arithmetic",
      "sub": "Exact 60/20/20 & fit budgets"
    },
    {
      "label": "Problem 3",
      "value": "Splitter Selection",
      "sub": "Group vs Time vs Stratified"
    },
    {
      "label": "Problem 4",
      "value": "Gap Diagnosis",
      "sub": "Bias vs Variance vs Leak flags"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Skills Do These Practice Problems Sharpen?",
      "body": "University exams (`BCAC701B`), ML take-home coding interviews, and production PR reviews constantly test whether you can SPOT validation bugs by sight—calculating split arithmetic, computing CV fit counts, diagnosing `(Train 99% vs Val 65%)`, and auditing leaky sklearn code snippets."
    },
    {
      "heading": "Why Practice Fixing Leaky Code Snippets Line-by-Line?",
      "body": "Standard tutorials show clean green scripts, whereas real bugs sneak in quietly (`X_s = scaler.fit_transform(X); X_tr, X_te = split(X_s)`). Reading & executing broken vs fixed pairs wires immediate automatic reflex alarms!"
    },
    {
      "heading": "How Should You Tackle the Lab & Concept Scenarios?",
      "body": "Read each prompt, predict exact output or identify the buggy line BEFORE clicking Reveal/Verify or running `practice_problems_lab.py`. Verify every quantitative calculation (`exact row counts, CV Mean ± Std, Grid fit counts`) cleanly!"
    },
    {
      "heading": "When Have You Mastered Model Validation?",
      "body": "When you instinctively refuse to read `X_test` early, wrap EVERY scaler/imputer/selector inside `Pipeline`, match CV splitters cleanly to time/group structure, and interpret `Mean ± Std` + `Train vs Test` gaps accurately."
    }
  ],
  "metaphors": [
    {
      "icon": "🕵️",
      "title": "Code-Review Detective Drill",
      "text": "Train your eye like a senior ML reviewer spotting subtle leakage (`fit_transform(X_all)`, unshuffled sorted labels, missing `GroupKFold`) within 5 seconds of reading a pull request!"
    },
    {
      "icon": "🧮",
      "title": "Quick Mental Arithmetic Checkpoints",
      "text": "Know immediately: `80% remaining * 0.25 = 20% overall Val`; `10 grid * 5 folds + 1 = 51 fits`; `Train=65% / Test=64% = Bias`."
    },
    {
      "icon": "🏋️",
      "title": "Automated Unit-Test Sparring",
      "text": "Running assertions inside `practice_problems_lab.py` verifies split disjointness, CV variance reduction, and leakage delta mathematically!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Buggy Interview Snippet",
      "Hidden Bug Name",
      "Exact Fixed Replacement"
    ],
    "rows": [
      [
        "`X_s = SelectKBest(5).fit_transform(X, y); cross_val_score(dt, X_s, y, cv=5)`",
        "Feature-Selection Target Leakage",
        "`cross_val_score(Pipeline([('sel', SelectKBest(5)), ('clf', dt)]), X, y, cv=5)`"
      ],
      [
        "`train_val, te = split(X, test_size=0.2); tr, va = split(train_val, test_size=0.2)`",
        "Miscalculated 64/16/20 Split Ratios",
        "Pass `test_size=0.25` in step 2 (`0.25 * 0.80 = 0.20` -> exact 60/20/20!)"
      ],
      [
        "`cross_val_score(rf, X_hospital, y, cv=5)` (`multiple rows per PatientID`)",
        "Entity Identity Group Leakage",
        "`cross_val_score(rf, X_hospital, y, groups=patient_id, cv=StratifiedGroupKFold(5))`"
      ],
      [
        "`GridSearchCV(pipe, params, cv=KFold(5, shuffle=True))` on Daily Stock Prices",
        "Temporal Future Look-Ahead Leakage",
        "`GridSearchCV(pipe, params, cv=TimeSeriesSplit(n_splits=5))`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Leakage Inflation Delta",
      "definition": "Measured artificial accuracy boost caused by fitting feature selection/scaling globally on `X_all` before CV splits.",
      "relevance": "Can fabricate 25%+ bogus accuracy on pure random Gaussian noise (`proven in our lab!`)"
    },
    {
      "term": "Disjoint Index Verification",
      "definition": "Programmatic set-intersection assertion verifying zero overlapping row/group IDs across Train, Val, and Test.",
      "relevance": "Zero-cost regression test guarding data loaders."
    },
    {
      "term": "Splitter-Structure Matrix",
      "definition": "Mapping: IID Reg -> `KFold`, IID Cls -> `StratifiedKFold`, Repeated IDs -> `GroupKFold`, Sequential Time -> `TimeSeriesSplit`.",
      "relevance": "Instant cheat-sheet preventing 90% of structural split errors."
    },
    {
      "term": "Compute Formula `(G * K + refit)`",
      "definition": "Total estimator fits performed inside `GridSearchCV`.",
      "relevance": "Prevents surprising 10-hour hangs on cloud compute."
    }
  ],
  "studioMode": "tradeoffs",
  "formulas": [
    {
      "name": "Pure-Noise SelectKBest Leakage Proof",
      "equation": "Top_k(corr(X_all, y_all))  =>  artificial CV accuracy ~75% even on 0-signal pure noise!",
      "notes": "Tested live inside Problem 1 of `practice_problems_lab.py` right below!"
    },
    {
      "name": "Exact Second Split Fraction (`Val%` from remaining `1 - Test%`)",
      "equation": "second_test_size = target_val_frac / (1.0 - target_test_frac)",
      "notes": "Example: Want `70 / 15 / 15`? `0.15 / (1 - 0.15) = 0.17647`!"
    },
    {
      "name": "Nested CV Total Estimator Fits",
      "equation": "Fits_nested = K_outer * (|Grid| * K_inner + 1)",
      "notes": "Example: `5 outer * (10 grid * 4 inner + 1) = 205` total fits!"
    },
    {
      "name": "Stratified Minimum Class Constraint",
      "equation": "K_max <= min_c ( count(y == c) )   and   N_minority_in_test >= 1",
      "notes": "Guarantees zero completely positive-empty splits."
    }
  ],
  "caseStudies": [
    {
      "location": "Practice Drill 1 (`Pure Random Noise Simulation`)",
      "title": "Proving Feature-Selection Leakage Fabricates Fake 78% Signal From Zero Signal",
      "detail": "On 500 pure independent Gaussian features with random coin-toss `y`, picking top 10 correlations on `X_all` fooled naive 5-Fold CV to ~78%, while inside-fold selection honestly exposed 50% coin-flip truth!"
    },
    {
      "location": "Practice Drill 2 (`Exact 70 / 15 / 15 Arithmetic`)",
      "title": "Fixing Off-By-3% Split Proportions cleanly",
      "detail": "Using `0.15 / 0.85 = 0.1765` on the 85% pool produces exact `[140 Train, 30 Val, 30 Test]` counts for `N=200`."
    },
    {
      "location": "Practice Drill 3 (`Compute Budget Math`)",
      "title": "Tuning 4 Depths × 3 Leaf Caps × 2 Criteria in `5-Fold CV`",
      "detail": "`4 * 3 * 2 = 24` combinations × `5` folds + `1` refit = exact `121` total tree fits."
    },
    {
      "location": "Practice Drill 4 (`Multi-Modal Diagnostics`)",
      "title": "Matching 4 Broken Training Curves to Remedies",
      "detail": "Fast classification of `Bias`, `Variance`, `Upstream Leak`, and `Tiny-Split Variance`."
    }
  ],
  "pitfalls": [
    "Checking `StandardScaler` leaks inside CV (`usually subtle 0.2%`) and falsely assuming `SelectKBest` / `TargetEncoder` / `SMOTE` leaks are equally small (`they fabricate 25%–40% fake lift!`).",
    "Multiplying nested CV loops blindly (`10 * 50 * 10 = 5,000` slow fits) without calculating fit counts upfront.",
    "Passing nested `test_size=0.15` twice thinking you got `70 / 15 / 15` (`actually gives 72.25 / 12.75 / 15!`).",
    "Forgetting to check whether multiple timestamps or multiple visits per Customer ID invalidate shuffling."
  ],
  "bestPractices": [
    "Always compute `(target_val_frac / (1 - target_test_frac))` when building two-call 3-way splits.",
    "Calculate `|Grid| * K + 1` upfront before launching long CV loops (`or time 1 fit * 25`).",
    "Run pure-noise negative-control sanity checks (`shuffle y randomly -> CV MUST drop to ~baseline chance!`) if you ever suspect a hidden leak—any non-random CV accuracy on shuffled `y` proves severe pipeline leakage cleanly!",
    "Execute `practice_problems_lab.py` and verify every assertion executes cleanly with zero errors."
  ],
  "hintPrompt": "Review all 4 scenarios inside the Tradeoffs Studio AND read Problem 1 in `practice_problems_lab.py`—watching pure-noise `SelectKBest` fake 78% accuracy proves why fold-isolated Pipelines are non-negotiable!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You pass 100 rows and 200 pure random Gaussian noise features + random 50/50 coin-toss labels `y`. If you run `SelectKBest(k=5)` BEFORE 5-Fold CV vs INSIDE `Pipeline`, what will `cross_val_score` report respectively?",
      "options": [
        {
          "label": "A",
          "text": "Before CV: ~75%+ artificial leaky score! Inside Pipeline: ~50% honest random-chance accuracy!"
        },
        {
          "label": "B",
          "text": "Both report exact 50% because Gaussian features hold zero signal."
        },
        {
          "label": "C",
          "text": "Inside Pipeline jumps to 90% while Before CV drops to 20%."
        },
        {
          "label": "D",
          "text": "Both throw a ZeroDivisionError."
        }
      ],
      "correct": "A",
      "explanation": "Pre-selecting the 5 luckiest columns using ALL `y` rows overfits target leakage across folds; inside Pipeline, each training fold's lucky picks stay unaligned with the validation fold!"
    },
    {
      "id": 2,
      "scenario": "How many total model fits run inside Nested Cross-Validation (`outer_cv=5`, `inner_cv=4`, tuning `3` values of `C` × `3` values of `gamma`)—assuming `GridSearchCV(refit=True)` inside each outer fold?",
      "options": [
        {
          "label": "A",
          "text": "`5 * ((9 * 4) + 1) = 185` total model fits"
        },
        {
          "label": "B",
          "text": "`5 + 4 + 9 = 18` fits"
        },
        {
          "label": "C",
          "text": "`9 * 4 = 36` fits"
        },
        {
          "label": "D",
          "text": "`5 * 9 = 45` fits"
        }
      ],
      "correct": "A",
      "explanation": "Each of the 5 outer folds runs a 9-config × 4-fold inner search (36 inner fits) + 1 refit on the outer train fold (37 fits) -> 5 * 37 = 185!"
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Bookmark that Negative-Control Random-Y test! Whenever you build a complex feature pipeline and get suspiciously strong results, run 5-Fold CV with randomly scrambled `y`: if your pipeline still beats 50%/baseline chance, you caught hidden upstream/CV leakage red-handed!"
};

export default function Topic10() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
