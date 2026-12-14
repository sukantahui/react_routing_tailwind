import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic1_files/preparing_training_data_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import { questions } from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Preparing training data",
  "badgeCategory": "Data Engineering • Missing Values, Categoricals & Leakage Guards",
  "heroSummary": "Decision Trees spare us Z-score scaling, yet clean Data Preparation remains decisive: stripping IDs & future leaks, safely encoding nominal categories (`One-Hot`) vs ordered ranks (`Ordinal`), handling sentinel `-1` codes & `NaN`s, and preserving strict train-only statistics.",
  "kpis": [
    {
      "label": "Feature Scaling",
      "value": "Skip StandardScaler",
      "sub": "Preserve human ₹ / Age units"
    },
    {
      "label": "Nominal Text",
      "value": "OneHotEncoder",
      "sub": "Never fake 0 < 1 < 2 rank!"
    },
    {
      "label": "Missing Values",
      "value": "SimpleImputer(Train)",
      "sub": "Or native sklearn >=1.3"
    },
    {
      "label": "Cardinal Sins",
      "value": "Zero IDs / Future Leaks",
      "sub": "Drop RollNo & post-targets"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Needs Cleaning Specifically Before Fitting Decision Trees?",
      "body": "Four essentials: (1) Strip non-predictive IDs (`RollNo, Phone`), (2) Eliminate future target leakage (`FinalScore` predicting `Pass`), (3) Convert string categories safely (`OneHotEncoder` for unordered cities/jobs; `OrdinalEncoder` strictly for ordered `Low < Med < High`), and (4) Fix sentinel values (`CIBIL = -1` / `Age = 999`) + missing `NaN`s!"
    },
    {
      "heading": "Why Is Blind `LabelEncoder` / Arbitrary `{0, 1, 2}` Integer Coding Harmful on Unordered Strings in CART?",
      "body": "Coding `City: {Barrackpore: 0, Howrah: 1, Kolkata: 2}` forces binary CART `City <= 0.5` or `City <= 1.5`, making it IMPOSSIBLE to group `{Barrackpore, Kolkata}` (`0` & `2`) together against `Howrah` (`1`) in 1 split! `OneHotEncoder` empowers isolating ANY subset cleanly!"
    },
    {
      "heading": "How Should Sentinel Missing Placeholders (`-1`, `-999`, `9999`) Be Handled?",
      "body": "Putting `-1` (`No Credit History`) inside numeric `CIBIL (300..900)` mixes fresh youth straight into sub-prime defaulters (`<= 692`)! Replace sentinels with `np.nan`, add an explicit binary `Missing_Flag = 1`, and impute cleanly!"
    },
    {
      "heading": "When SHOULD You Actually Transform Continuous Features for Trees?",
      "body": "NOT via scaling—instead via **domain ratios & differences** (`EMI / MonthlyIncome`, `SpendPerVisit = Spend / Visits`) which convert diagonal linear interactions into single orthogonal splits!"
    }
  ],
  "metaphors": [
    {
      "icon": "🚦",
      "title": "Fake Alphabetical Numbers (`0 < 1 < 2` Trap)",
      "text": "Numbering `[Apple=0, Mango=1, Banana=2]` tricks numeric thresholds into slicing `'before Mango'`—useless alphabetical geometry unless One-Hot separated!"
    },
    {
      "icon": "🚩",
      "title": "Missingness Flag (`Has_History`) Saves `-1` Collisions",
      "text": "Replacing `CIBIL = -1` with `[Has_CIBIL = 0, CIBIL = train_median]` cleanly isolates new-to-credit youth at Depth 0/1 without corrupting numeric scores!"
    },
    {
      "icon": "📐",
      "title": "Ratio Engineering Builds Shortcuts Across Stairs",
      "text": "Giving `DTI = EMI / Income` directly saves CART 5 zig-zag staircase splits trying to trace `EMI <= 0.4 * Income` diagonally!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Column Type",
      "Wrong Prep Approach",
      "Correct CART Prep Approach"
    ],
    "rows": [
      [
        "Nominal Strings (`City`)",
        "Map blindly `{0, 1, 2}` via `Ordinal/LabelEncoder`",
        "`OneHotEncoder(handle_unknown='ignore')` (unless true natural order!)"
      ],
      [
        "True Ordinal (`Low, Med, High`)",
        "Forget rank order -> inflate dimensionality",
        "`OrdinalEncoder(categories=[['Low','Med','High']])` preserves crisp order cleanly!"
      ],
      [
        "Numeric INR / Age",
        "Blindly apply `StandardScaler()` losing readable labels",
        "Keep native INR/Years! (`Engineer domain ratios like EMI/Income instead`)"
      ],
      [
        "Sentinels (`-1` for missing)",
        "Leave `-1` untouched inside `CreditScore`",
        "Convert `-1 -> np.nan` + `MissingIndicator` + `SimpleImputer` on train!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Ordinal vs Nominal Trap",
      "definition": "Ordering naturally rank-free labels (`Kolkata=2 > Howrah=1 > Bkp=0`) creates artificial numeric adjacency inside CART `<= t` cuts.",
      "relevance": "One-hot unlocks arbitrary subset splits in sklearn."
    },
    {
      "term": "Missingness Indicator (`MissingIndicator`)",
      "definition": "Explicit `0/1` binary column recording whether a value was missing BEFORE imputing median.",
      "relevance": "Crucial whenever missingness ITSELF carries strong signal (`e.g. skipped optional income check!`)."
    },
    {
      "term": "Sentinel Poisoning",
      "definition": "Legacy database codes like `999` or `-1` pretending to be genuine numbers while actually encoding `'N/A'`.",
      "relevance": "Always audit `.describe()` min/max & histograms before fitting!"
    },
    {
      "term": "High-Cardinality Sparsity",
      "definition": "One-hot encoding `2,000` raw PinCodes explodes `2,000` ultra-sparse flags; group rare tails into `'Other'` or target-encode carefully via CV.",
      "relevance": "Prevents wide slow sparse overfitting."
    }
  ],
  "studioMode": "pipeline",
  "formulas": [
    {
      "name": "Safe Sentinel + Impute Decomposition",
      "equation": "Raw x = -1  ⇒  [ Is_Missing = 1,  x_clean = median_train ]",
      "notes": "Lets CART split Missingness cleanly first, while numeric thresholds stay pure!"
    },
    {
      "name": "Oblique Ratio Compression",
      "equation": "Feature_ratio = Loan_EMI / MonthlyIncome_INR   (replaces diagonal staircase!)",
      "notes": "Dramatically reduces shallow tree bias on ratio laws."
    },
    {
      "name": "Ordinal Encoding Preservation",
      "equation": "{'Basic': 0, 'Standard': 1, 'Premium': 2}  ⇒  allows single split Grade <= 0.5 vs <= 1.5",
      "notes": "Saves splits cleanly when strict natural ordering genuinely holds."
    },
    {
      "name": "Cardinality Grouping Rule",
      "equation": "Keep Top-K categories + map count < threshold -> 'Rare_Other'",
      "notes": "Caps One-Hot blowup cleanly."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Cooperative Bank",
      "title": "Curing `-1` Sentinel Destruction on Fresh Graduates",
      "detail": "`CIBIL = -1` silently pushed 180 debt-free college toppers straight into high-default `< 650` rejections! Adding `Has_Credit_History` flag + median fill fixed recall immediately."
    },
    {
      "location": "Kolkata Apparel Multi-Branch",
      "title": "Why True Ordinal `{S, M, L, XL}` Beat One-Hot cleanly",
      "detail": "Preserving true ordered sizes `{0,1,2,3}` allowed `Size <= 1.5` (`S/M` vs `L/XL`) in just 1 split instead of 4 redundant flags."
    },
    {
      "location": "Shyamnagar Retail Fraud Desk",
      "title": "Missingness Itself Was Strongest Predictor!",
      "detail": "`Missing_Phone_Verified == 1` won Depth 1 (`92%` fraud correlation!)—pure median imputation WITHOUT a missing flag would have buried that signal silently!"
    },
    {
      "location": "Diagonal Profit Feature Win",
      "title": "Adding `GrossProfit = Price - Cost` Cut Depth From 7 to 2",
      "detail": "Allowed shallow Depth-2 Margin rule instead of jagged 2D Price-vs-Cost stairs."
    }
  ],
  "pitfalls": [
    "Using `LabelEncoder()` on nominal feature columns `X` (`LabelEncoder` is meant ONLY for 1D targets `y`; use `OneHotEncoder` or `OrdinalEncoder` on `X`!).",
    "Running `SimpleImputer` without `add_indicator=True` when missingness itself signals risk (`e.g. blank Tax ID`).",
    "Forgetting `handle_unknown='ignore'` inside `OneHotEncoder` cleanly.",
    "Dropping duplicate/correlated features lazily without realizing `50/50` split ties scramble importance reports."
  ],
  "bestPractices": [
    "Always inspect `df.describe()` & `df.isna().sum()` first to spot hidden `-1 / 999` sentinels and missing rates.",
    "Keep continuous INR/Years unscaled; reserve `OrdinalEncoder` strictly for truly ordered concepts (`Small < Med < Large`).",
    "Enable `SimpleImputer(strategy='median', add_indicator=True)` when `NaN` carries domain meaning!",
    "Engineer clean ratios (`Spend / Visits`, `EMI / Income`) to fix diagonal staircase boundaries in shallow trees."
  ],
  "hintPrompt": "Check why `Preparing Training Data` for Decision Trees cares way more about **Encoding + Sentinels + Ratios** than `StandardScaler`—remember trees stay blind to numeric multipliers while collapsing catastrophically on wrong `-1` sentinels!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Database extracts store `'No Credit History'` numerically inside `CIBIL` as **`-1`** (`alongside valid scores 300..900`). What fails if fed straight into `DecisionTreeClassifier`?",
      "options": [
        {
          "label": "A",
          "text": "`-1` sits artificially below bad default scores (`300..550`), lumping debt-free youths inside worst sub-prime rejection branches (`convert -1 to NaN + MissingIndicator!`)!"
        },
        {
          "label": "B",
          "text": "`DecisionTreeClassifier` rejects negative numbers automatically"
        },
        {
          "label": "C",
          "text": "`StandardScaler` fixes `-1` automatically"
        },
        {
          "label": "D",
          "text": "CART puts `-1` into its own pure Root leaf cleanly regardless"
        }
      ],
      "correct": "A",
      "explanation": "Sentinel integers distort ordered threshold comparisons; separate missingness cleanly as its own flag!"
    },
    {
      "id": 2,
      "scenario": "You have unordered `PaymentMode ∈ {'UPI', 'Card', 'Cash'}`. Coding them `{0, 1, 2}` vs One-Hot `[3 cols]` hurts CART how?",
      "options": [
        {
          "label": "A",
          "text": "Integer `{0, 1, 2}` prevents isolating `Card (1)` vs `{UPI (0), Cash (2)}` cleanly in ONE binary cut (`requires 2 cuts around 0.5 & 1.5!`); One-Hot isolates ANY mode in 1 cut!"
        },
        {
          "label": "B",
          "text": "Integer `{0, 1, 2}` crashes `sklearn` syntax"
        },
        {
          "label": "C",
          "text": "One-Hot lowers training speed 100x"
        },
        {
          "label": "D",
          "text": "Trees require `StandardScaler` on integers"
        }
      ],
      "correct": "A",
      "explanation": "Nominal sets shouldn't invent fake intermediate numeric betweenness."
    }
  ],
  "labFileName": "preparing_training_data_lab.py"
};

export default function Topic1() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
