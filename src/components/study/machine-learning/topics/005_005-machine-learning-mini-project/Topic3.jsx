import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic3_files/data_cleaning_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import { questions } from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Data cleaning",
  "badgeCategory": "Stage 4 • Domain Null Semantics, Outlier Policy, Deduping & Fit-on-Train Isolation",
  "heroSummary": "Effective Data Cleaning separates **Deterministic Row Repairs (`safe globally: dedup, unit typos`)** from **Statistical Fitting (`Imputers, Outlier Caps, Encoders`)**, which MUST fit strictly inside **Training Folds** to prevent validation leakage!",
  "kpis": [
    {
      "label": "Rule 1",
      "value": "Row vs Fit Split",
      "sub": "Never fit median on X_all!"
    },
    {
      "label": "Rule 2",
      "value": "Null Semantics",
      "sub": "Zero activity != Global Mean"
    },
    {
      "label": "Rule 3",
      "value": "Typo Audit",
      "sub": "Age 240, negative sqft"
    },
    {
      "label": "Rule 4",
      "value": "Missing Flag",
      "sub": "MissingIndicator keeps signal"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Belongs in Stateless Cleaning vs Stateful Fit-Transform Pipelines?",
      "body": "Distinguish cleanly between **Row-Wise Stateless Repairs** (`fixing '-5' rooms to NaN`, standardizing `'bengaluru'/'Bangalore'` typos, deduping exact copies — safe anytime!) vs **Column-Wise Stateful Parameters** (`computing Median Age = 34`, `99th percentile cap`, `StandardScaler`, `TargetEncoder` — strictly fit inside Train folds!).",
      "bulletPoints": [
        "Stateless: string lowercasing, regex formatting, domain impossibility clamps",
        "Stateful: Imputers (`mean/median/mode`), Outlier Quantile Winsorizers, Encoders",
        "Semantic Nulls: `'Garage_Area = NaN'` means `0 + has_garage=0`, NOT average house garage!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Blind `.fillna(df.median())` & Dropping All NaNs Ruin Models",
      "body": "Calling `df.dropna()` blindly can drop 40% of real poor/rural customers cleanly (`inducing Selection Bias!`) while running `df.fillna(df.mean())` prior to CV leaks held-out distribution stats AND erases meaningful `'Never Logged In'` missingness signals!",
      "bulletPoints": [
        "`Missingness IS Signal` whenever users skip optional forms or skip lab tests",
        "Blinding dropping outlier rows deletes legitimate high-value VIPs (`use Winsorize/Log1p!`)",
        "Typos like `Weight = 750 kg` (`missing decimal 75.0`) drag linear slopes off track"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Leakage-Proof Data Cleaning Workflow Executes",
      "body": "Run stateless structural formatting & deduplication first -> **Reserve Sealed `X_test`** -> Wrap `SimpleImputer(add_indicator=True)` + Quantile Clipping (`fitted on Train!`) + `OneHotEncoder(handle_unknown='ignore')` inside an atomic **`ColumnTransformer Pipeline`**!"
    },
    {
      "tag": "WHEN",
      "heading": "When Outlier Rows Should Be Corrected, Capped, or Dropped",
      "body": "Impossible sensor errors (`Age = -14` or `HeartRate = 900`) convert cleanly to `NaN` for imputation; genuine extreme valid values (`₹15Cr penthouse`) stay via **`log1p`** or Train-fitted percentile Winsorization (`1st..99th`), NEVER silently deleted from test metrics!"
    }
  ],
  "metaphors": [
    {
      "title": "Repairing Broken Watches vs Guessing Unknown Heights From Class Average",
      "text": "Fixing `'120 cm'` vs `'1.2 m'` unit confusion (`Row-Wise`) touches zero neighbor rows; calculating `'Class Average Height'` (`Stateful`) MUST look solely at Training classmates!"
    },
    {
      "title": "Blank Insurance Question Often Means 'Zero', Not 'Average'",
      "text": "If `Num_Prior_Claims = NaN` means `'None'`, filling global dataset mean falsifies clean records—read data dictionaries before imputing!"
    }
  ],
  "comparisonTable": {
    "title": "Data Cleaning Decisions: Safe vs Broken Practices",
    "headers": [
      "Cleaning Problem",
      "Broken Shortcut",
      "Leak-Free Domain Solution"
    ],
    "rows": [
      [
        "Stateful Median Impute",
        "`df['x'].fillna(df['x'].median())` globally",
        "`SimpleImputer(strategy='median', add_indicator=True)` in Pipeline"
      ],
      [
        "Structural Domain Null",
        "Global mean fill on `'Garage_Area = NaN'`",
        "Domain fill `0.0` + `has_garage = 0` boolean indicator"
      ],
      [
        "Dirty String Typos",
        "Keep `'KOLKATA'`, `'kolkata'`, `'Kol'` separate",
        "Stateless normalize `trim + lower + canonical map`"
      ],
      [
        "Test Extreme Outliers",
        "Delete outlier houses from Test set (`cheat!`)",
        "Keep Test targets intact (`compare MAE / Log1p robustness`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Stateless vs Stateful Transform",
      "definition": "Stateless maps each row independently (`strip/lower`); Stateful learns global constants across rows (`mean/median/quantile`).",
      "relevance": "Strictly Stateful steps MUST stay inside Pipeline train folds!"
    },
    {
      "term": "Informative Missingness",
      "definition": "Missing value carries strong predictive meaning (`skipped quiz, unlogged app, untested lab`).",
      "relevance": "Preserved cleanly via `MissingIndicator` (`add_indicator=True`)."
    },
    {
      "term": "Winsorization (Clipping)",
      "definition": "Capping extreme training tail values (`e.g. > 99th Train percentile`) rather than discarding rows completely.",
      "relevance": "Preserves row counts while limiting outlier leverage."
    },
    {
      "term": "Unknown Category Handling",
      "definition": "Production payloads emitting novel text categories (`'UPI_Lite'`) absent from training.",
      "relevance": "Requires `handle_unknown='ignore'` or `'Other'` bucket."
    }
  ],
  "studioMode": "scoping",
  "formulas": [
    {
      "name": "Train-Only Percentile Winsorizer",
      "equation": "x_clean = clip(x, Q_0.01(X_train), Q_0.99(X_train))",
      "note": "Thresholds fit strictly on Train_Pool and apply untouched to Validation & Test!"
    },
    {
      "name": "Indicator-Preserving Imputation",
      "equation": "x -> [ fill_median_train(x),  1_is_missing(x) ]",
      "note": "Retains both continuous numeric usability AND hidden signal of missingness!"
    }
  ],
  "caseStudies": [
    {
      "domain": "EdTech Engagement Pipeline",
      "title": "Preserving `is_missing` Raised Week-4 Risk Recall +9%",
      "detail": "Replaced blind global mean fill on missing Quiz 1 scores (`zero-attempt dropouts!`) with `median + missed_quiz1_flag`.",
      "outcome": "Model immediately caught silent non-attempters rather than smoothing them to class averages."
    },
    {
      "domain": "Mortgage Appraisal Cleaning",
      "title": "Detected Mixed Units (`Sq. Meters` vs `Sq. Feet`) via Price/Area Checks",
      "detail": "Cleaning audit uncovered 4% rural forms entered in meters instead of feet (`10.76x smaller area!`).",
      "outcome": "Converted valid domains cleanly, slicing median percentage appraisal error steeply."
    }
  ],
  "pitfalls": [
    "Calling `.fillna(median)` or IQR outlier clipping over the ENTIRE dataset before splitting.",
    "Dropping extreme legitimate high-value test rows cleanly to flatter reported RMSE (`data manipulation!`).",
    "Forgetting `'N/A'`, `'none'`, `' '` typos inside categorical columns before encoding."
  ],
  "bestPractices": [
    "Keep all statistical Imputers, Quantile Clippers, & Scalers strictly inside `Pipeline`.",
    "Verify domain validity rules (`0 <= Age <= 110`, `Price > 0`) converting impossible errors to `NaN`.",
    "Preserve `MissingIndicator` columns whenever nullness carries operational meaning."
  ],
  "hintPrompt": "Click Step `3. Semantic Cleaning` inside the Scoping Studio below and run Topic 3's pure-NumPy Leakage-Safe Imputer + Train-Only Winsorizer script!",
  "diagnosticQuestions": [
    {
      "id": "mp3_d1",
      "scenario": "Which cleaning step is SAFE to run globally BEFORE `train_test_split`, vs WHICH MUST wait strictly inside `Pipeline` on training folds?",
      "options": [
        {
          "label": "A",
          "text": "Trimming whitespace & fixing `'Kol'/'Kolkata'` typos is safe globally (stateless); computing Median imputation & 99th-percentile clipping MUST stay inside `Pipeline` (stateful)!"
        },
        {
          "label": "B",
          "text": "Median imputation is safe globally; string trimming requires Pipeline"
        },
        {
          "label": "C",
          "text": "Dropping Test rows with extreme y is standard Practice"
        },
        {
          "label": "D",
          "text": "Both must fit strictly on X_test first"
        }
      ],
      "correct": "A",
      "explanation": "Stateless single-row cleanups leak zero cross-sample stats; stateful summaries must fit strictly per Train fold."
    },
    {
      "id": "mp3_d2",
      "scenario": "If 25% of missing `Lab_1_Score` rows occur strictly among dropouts who skipped Week 1, what happens if you impute Global Class Mean without a missing flag?",
      "options": [
        {
          "label": "A",
          "text": "Disguises non-attending high-risk students identically as average scorers (`erasing strong risk signal!`)"
        },
        {
          "label": "B",
          "text": "Improves Precision to 100%"
        },
        {
          "label": "C",
          "text": "Causes Division by Zero"
        },
        {
          "label": "D",
          "text": "Speeds up KNN Euclidean distance"
        }
      ],
      "correct": "A",
      "explanation": "MissingIndicator (`add_indicator=True`) or domain-zero coding keeps non-submission risk visible."
    }
  ],
  "labFileName": "data_cleaning_lab.py",
  "teacherNote": "Clean data thoughtfully, never mechanically: separate stateless typo repairs from Train-fitted statistical imputers, keep Test targets untouched, and respect informative missingness!"
};

export default function Topic3() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
