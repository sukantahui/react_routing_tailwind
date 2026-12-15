import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic1_files/baseline_model_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import { questions } from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Baseline model",
  "badgeCategory": "Sanity Anchors • Zero-Effort Benchmarks Before Complex ML",
  "heroSummary": "A Baseline Model is the simplest, fastest, zero-magic benchmark (`DummyClassifier`, `Mean Regressor`, domain rule-of-thumb, or basic scaled `Logistic / Ridge`) establishing your honest floor score—exposing imbalanced accuracy mirages (`95% trivial guesses!`), verifying pipeline bugs cleanly, and justifying whether complex ensembles earn their maintenance cost!",
  "kpis": [
    {
      "label": "Tier 0 Baseline",
      "value": "Dummy / Heuristic",
      "sub": "Majority class / Mean(y)"
    },
    {
      "label": "Tier 1 Baseline",
      "value": "Scaled Linear/Tree",
      "sub": "Fast interpretable anchor"
    },
    {
      "label": "Imbalance Check",
      "value": "Defeats 95% Trap",
      "sub": "Exposes zero-recall fraud"
    },
    {
      "label": "Engineering ROI",
      "value": "Proves Added Lift",
      "sub": "Score - Baseline"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Baseline Model in Applied ML?",
      "body": "Before touching XGBoost, Neural Nets, or giant hyperparameter grids, you build TWO crisp baselines: **Tier 0 (`Dummy` / Business Heuristic)**—predicting constant class mode, `y_train` mean/median, or 1 obvious domain rule (`if CIBIL < 620 -> Reject`)—followed closely by **Tier 1 (`Fast Scaled Linear / Logistic / Stump`)**."
    },
    {
      "heading": "Why Is Building a Baseline First Crucial Even on Advanced Projects?",
      "body": "Without a baseline, `89%` accuracy looks thrilling—until `DummyClassifier(strategy='most_frequent')` prints **`90.0%`**, revealing your fancy Neural Net actually performed **worse** than guessing 'Normal' for every patient! Baselines also verify pipeline shapes, loss polarity, and target encoding on Day 1 in seconds."
    },
    {
      "heading": "How Do Baselines Differ for Classification, Regression, and Time-Series?",
      "body": "Classification: `DummyClassifier(most_frequent / stratified)` (`~ROC-AUC 0.50`, `Minority F1 0.00`). Regression: `DummyRegressor(mean / median)` (`~exact R² = 0.00!`). Time-Series: **Naive Persistence (`ŷ_{t+1} = y_t`)** or seasonal naive (`y_{t-7}`) (`often surprisingly tough to beat!`)."
    },
    {
      "heading": "When Can Tier-1 Baselines Literally BECOME Your Shipped Production Model?",
      "body": "Frequently! When Tier-1 `StandardScaler + LogisticRegression` hits `88.4%` (`0.03ms`) and a massive 500-tree ensemble hits `88.9%` (`+0.5%`), disciplined teams ship the blazing-fast, rock-solid interpretable Logistic baseline cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "⚓",
      "title": "Zero-Mark Starting Anchor on a Ruler",
      "text": "Saying 'our boat moved +15 meters' means nothing unless you dropped the anchor baseline cleanly (`Tier 0 = constant guess; Tier 1 = plain Linear`)."
    },
    {
      "icon": "🕰️",
      "title": "Persistence Weather Rule ('Tomorrow = Today')",
      "text": "Before bragging about a deep atmospheric forecast network, confirm it cleanly beats simply predicting tomorrow's temperature equals today's (`Naive Persistence Baseline`)!"
    },
    {
      "icon": "🚨",
      "title": "Smoke-Test Alarm for Broken Pipelines",
      "text": "If `Dummy` beats your `Random Forest` cleanly, something broke badly in label polarity, missing merges, or misaligned scaling (`caught in 3 seconds on Day 1!`)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Task Domain",
      "Tier 0 Baseline (`Zero Learning`)",
      "Tier 1 Baseline (`Clean Parametric`)",
      "Key Sanity Insight"
    ],
    "rows": [
      [
        "Balanced / Imbalanced Classification",
        "`DummyClassifier(most_frequent)` & `'stratified'`",
        "Scaled `LogisticRegression` / Depth-2 Tree",
        "Checks `Dummy AUC = 0.50` & exposes skewed 95% accuracy traps"
      ],
      [
        "Tabular Regression",
        "`DummyRegressor(mean / median)`",
        "Scaled `Ridge` Regression",
        "Equals exact `R² = 0.0`; measures `MAE/RMSE` standard deviation floor"
      ],
      [
        "Time-Series Forecasting",
        "**Naive Persistence (`y_hat_t = y_{t-1}`)** / Seasonal Lag",
        "Ridge on Lags `[t-1, t-7, rolling_mean]`",
        "Many heavy deep models shockingly FAIL to beat simple `y_{t-1}`!"
      ],
      [
        "Domain Business Rules",
        "Current legacy threshold (`CIBIL >= 700`)",
        "Trained ML tree incorporating extra behavior ratios",
        "Directly quantifies business ROI of replacing legacy rules with ML!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Dummy Estimator (`scikit-learn`)",
      "definition": "Establishes pure random/constant target-only benchmarks (`most_frequent, stratified, mean, median`) completely ignoring features `X`.",
      "relevance": "Provides zero-signal floor (`never celebrate beating it marginally unless Bayes limits near`)."
    },
    {
      "term": "Naive Persistence (`Last-Value Baseline`)",
      "definition": "Forecasting next time step identically equal to most recent observed step (`ŷ_t = y_{t-1}`).",
      "relevance": "Brutally tough minimum benchmark for financial/sensor forecasting."
    },
    {
      "term": "Business Heuristic Baseline",
      "definition": "Existing manual if-else policy currently running in production prior to ML adoption (`e.g. legacy bank cutoff`).",
      "relevance": "Must beat existing company logic cleanly before justifying ML infra cost!"
    },
    {
      "term": "Lift Above Baseline (`Skill Score`)",
      "definition": "Proportional improvement over baseline (`1 - Error_model / Error_baseline` or `RER`).",
      "relevance": "Standardizes comparison fairness across datasets of varying difficulty."
    }
  ],
  "studioMode": "leaderboard",
  "formulas": [
    {
      "name": "Dummy Mean Regressor R² Identity",
      "equation": "y_hat_dummy = mean(y_train)   =>   Train R² == 0.00  &  Test R² ≈ 0.00 (SE_RMSE ≈ std(y_test))",
      "notes": "Proves why baseline Test RMSE equals exact dataset target standard deviation!"
    },
    {
      "name": "Dummy Most-Frequent Accuracy Trap",
      "equation": "Acc_dummy = max_c ( count(y == c) / N )   (e.g. 96% on 4% fraud!)",
      "notes": "Meanwhile Minority Recall = 0.00, Precision = Undefined, ROC-AUC = 0.50!"
    },
    {
      "name": "Forecasting Skill Score (vs Persistence)",
      "equation": "MASE = MAE_model / MAE_naive_persistence   (< 1.0 strictly beats naive lag; > 1.0 loses!)",
      "notes": "Mean Absolute Scaled Error (`MASE < 1`) is gold standard across sales forecasting!"
    },
    {
      "name": "Business Rule Lift Threshold",
      "equation": "Deploy ML iff:  CV_Value(ML) - CV_Value(Legacy_Rule) > Infra_Cost_Margin",
      "notes": "Prevents maintaining complex cloud pipelines just for `+0.1%` over simple SQL thresholds."
    }
  ],
  "caseStudies": [
    {
      "location": "Mumbai Algo-Stock Project Audit",
      "title": "LSTM Scored 0.98 R² Only by Copying `Price_{t-1}` (`MASE = 1.04` Failure!)",
      "detail": "Comparing against Naive Persistence (`y_{t-1}`) immediately revealed the LSTM had merely learned 1-day lag identity (`worse than doing nothing!`)."
    },
    {
      "location": "Kolkata Fraud Team Onboarding",
      "title": "Saved Intern From Celebrating `97.5%` Accuracy (`Dummy Was 97.5% Too!`)",
      "detail": "Adding `DummyClassifier` exposed `0.00` Fraud Recall immediately (`97.5% = guessing all Legit!`); switching evaluation to Minority PR-AUC & F1 launched real progress."
    },
    {
      "location": "Siliguri Cold-Storage Sensors",
      "title": "Tier-1 Ridge Regression Matched GBDT Within `0.2°C`",
      "detail": "Building Tier-1 Linear baseline first hit `RMSE 0.9°C`; later tuning XGBoost hit `0.85°C` (`team proudly shipped lean Ridge baseline in 2 days!`)."
    },
    {
      "location": "Bank Legacy Rule Comparison",
      "title": "ML Model Demonstrated `+18%` Default Capture Over `CIBIL < 680` Rule",
      "detail": "Quantifying exact uplift above the bank's legacy manual heuristic secured production sign-off rapidly."
    }
  ],
  "pitfalls": [
    "Jumping straight into deep/complex architectures on Day 1 without building a 3-line Dummy + Linear baseline first.",
    "Omitting `Naive Persistence` on Time-Series (`where high correlation makes lagged copying give deceptive 0.95+ R2!`).",
    "Forgetting to check BOTH `Minority Recall/F1` AND `Accuracy` on Dummy (`missing the 95% accuracy illusion!`).",
    "Comparing ML against NO existing company business rule heuristic."
  ],
  "bestPractices": [
    "Write Tier-0 (`Dummy` / `Persistence`) and Tier-1 (`Scaled Logistic / Ridge`) scripts FIRST inside every new ML repo.",
    "Assert baseline pipeline runs cleanly end-to-end (`reading features -> Pipeline -> CV -> confusion matrix / MASE`) BEFORE feature complexity grows.",
    "Benchmark every complex model cleanly in terms of **Relative Error Reduction (`RER`)** & **MASE** above Tier 0 / Tier 1 baselines.",
    "Never reject shipping a Tier-1 baseline whenever complex ensembles add tiny gain (`< 1%`) at steep cost!"
  ],
  "hintPrompt": "Inside the Model Leaderboard Studio below, inspect Row `Dummy Majority Baseline` (`86.0%` Accuracy, `0.00` Minority F1, `0.50` ROC-AUC!)—seeing why baselines expose accuracy illusions instantaneously!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You train a fancy Neural Net on a `94% Legit / 6% Fraud` credit dataset obtaining `Accuracy = 94.2%`, `ROC-AUC = 0.52`, `Fraud F1 = 0.05`. Checking `DummyClassifier(most_frequent)` gives `94.0%` Accuracy. What does the baseline expose instantly?",
      "options": [
        {
          "label": "A",
          "text": "Your Neural Net learned **practically zero fraud discrimination** (`barely matching trivial all-Legit guesses!`), hidden solely because Accuracy ignores 6% minority errors!"
        },
        {
          "label": "B",
          "text": "Your Neural Net achieved solid 94% mastery ready for fraud blocking."
        },
        {
          "label": "C",
          "text": "`DummyClassifier` leaked `X_test` fraud distributions."
        },
        {
          "label": "D",
          "text": "Must switch `StandardScaler` off to drop baseline below 50%."
        }
      ],
      "correct": "A",
      "explanation": "Baseline accuracy instantly strips away majority-class illusions, highlighting useless near-random AUC (`0.52`)."
    },
    {
      "id": 2,
      "scenario": "In daily stock/weather forecasting, what is the standard **Naive Persistence Baseline** (`MASE` denominator)?",
      "options": [
        {
          "label": "A",
          "text": "Forecasting tomorrow identically equal to today's actual observed value (`ŷ_{t+1} = y_t`), checking `MAE_model / MAE_persistence < 1.0`!"
        },
        {
          "label": "B",
          "text": "Predicting global historical 10-year average `mean(y_train)` for every future day."
        },
        {
          "label": "C",
          "text": "Random coin flipping `±5%`."
        },
        {
          "label": "D",
          "text": "Fitting a 10-layer Transformer."
        }
      ],
      "correct": "A",
      "explanation": "Because nearby time steps correlate tightly, beating persistence (`MASE < 1`) proves actual dynamic forecasting skill beyond flat lagging."
    }
  ],
  "labFileName": "baseline_model_lab.py",
  "teacherNote": "Always build your Baseline on **Day 1 in the first 15 minutes**! A clean baseline protects you against fake 95% accuracy illusions, validates your entire data loader pipeline, and gives you an honest scoreboard from minute one."
};

export default function Topic1() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
