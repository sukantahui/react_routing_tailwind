import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic4_files/exploratory_data_analysis_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import { questions } from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Exploratory Data Analysis",
  "badgeCategory": "Stage 5 • Train-Only EDA, Distribution Skew, Subgroup Coverage & Leak Detection",
  "heroSummary": "Exploratory Data Analysis (`EDA`) in a disciplined Mini Project runs **strictly on Training Data AFTER sealing `X_test`**: exposing skewed target tails (`log1p needed?`), imbalanced labels (`accuracy trap!`), hidden suspicious `0.99` Target Leaks, and subgroup representation gaps!",
  "kpis": [
    {
      "label": "Golden Rule",
      "value": "Train-Only EDA",
      "sub": "Never peek at Sealed X_test!"
    },
    {
      "label": "Check 1",
      "value": "Shape & Balance",
      "sub": "Skew > 1.5? Imbalance?"
    },
    {
      "label": "Check 2",
      "value": "Cohort Coverage",
      "sub": "Subgroups & nulls per slice"
    },
    {
      "label": "Check 3",
      "value": "Leak Alarm",
      "sub": "|r| > 0.92 triggers audit!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Questions Must Exploratory Data Analysis Answer Before Modeling?",
      "body": "Skip generating 40 decorative unlabelled scatterplots! Purposeful EDA explicitly tests: 1) **Target Distribution (`skewed revenue/price -> log1p` or rare `3% positives -> PR-AUC`)**; 2) **Univariate Anomaly Scan (`spikes, zero clustering`)**; 3) **Bivariate & Collinear Checks (`|r| > 0.90` pairs & `> 0.95` leak traps!)**; 4) **Subgroup Null/Count Parity**.",
      "bulletPoints": [
        "Compute Skewness & Quantiles (`P5, Median, P95, Max`) on every numeric column",
        "Inspect correlation / mutual information strictly inside `Train_Pool`",
        "Produce clear Actionable Modeling Decisions per insight (`'Price skew=3.4 -> use log1p!'`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Peeking Into `X_test` During EDA Silently Corrupts Mini Projects",
      "body": "When an analyst plots distributions over the FULL CSV, inspects Test-row outliers, decides `cap at 85` or picks top 4 correlated features based on full-dataset graphs, **feature discovery leaks Test information** (`optimistic bias`)!",
      "bulletPoints": [
        "Seal `X_test` FIRST cleanly, THEN run thorough visual/numeric EDA strictly on `Train_Pool`",
        "EDA catches suspicious features (`r = 0.98 with Target`) proving Target Leakage early",
        "Identifies Simpson's Paradox before pooling conflicting locations blindly"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the 4-Check Train-Only EDA Audit Script Executes Fast",
      "body": "Check class proportions & continuous skewness -> Scan `(min, P50, P99, max)` & null % across groups -> Rank Train Pearson/Spearman vs Target flagging `|r| > 0.92` (`verify timestamp!`) -> Log concrete Action List (`transforms, splits, drop leaks`)."
    },
    {
      "tag": "WHEN",
      "heading": "When Visual Plots (`Hist/Box/Residual`) Reveal What Mean Tables Conceal",
      "body": "Datasaurus/Anscombe quartets prove vastly distinct distributions share identical Mean and SD! Histograms spot **bimodal mixes (`2 clinics merged`)**, **discrete staircase pricing**, and **U-shaped non-linearities** (`tree wins over linear!`) immediately."
    }
  ],
  "metaphors": [
    {
      "title": "Scout Surveying Strictly Your Own Practice Field, Never the Sealed Exam Paper",
      "text": "Training EDA studies wind, turf, and slope patterns inside `Train_Pool`; peeking at `X_test` beforehand invalidates final test honesty!"
    },
    {
      "title": "Suspiciously High Correlation = Metal Detector Beeping on Leak Coins",
      "text": "When a credit feature correlates `0.97` with default while standard DTI correlates `0.35`, suspect future post-event leakage immediately—never celebrate blindly!"
    }
  ],
  "comparisonTable": {
    "title": "Decorative Notebook EDA vs Action-Driven Engineering EDA",
    "headers": [
      "EDA Activity",
      "Decorative Filler",
      "Action-Driven Engineering EDA"
    ],
    "rows": [
      [
        "Scope",
        "Runs over full CSV (`leaks Test patterns!`)",
        "Runs strictly on `Train_Pool` post-split"
      ],
      [
        "Histograms",
        "20 random plots with zero written notes",
        "Flags `skew > 1.5 -> apply log1p` & bimodal splits explicitly"
      ],
      [
        "Correlation Matrix",
        "Giant 25×25 unlabeled color grid",
        "Identifies redundant pairs (`|r| > 0.90`) + suspicious target leaks (`>0.92`)"
      ],
      [
        "Group Slice",
        "Ignored completely until crisis",
        "Audits `(Group x Null %)` and `Target Rate` parity upfront"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Train-Only EDA",
      "definition": "Restricting all summary visualizations, correlation checks, and feature ideas strictly to Training partitions.",
      "relevance": "Keeps final test holdouts 100% pure."
    },
    {
      "term": "Distribution Skewness",
      "definition": "Asymmetry measure (`>1.0` heavy right tail) warning raw OLS/K-Means needs `log1p` compression.",
      "relevance": "Guides clean pre-modeling transforms."
    },
    {
      "term": "Simpson's Paradox",
      "definition": "Global aggregated correlation inverting sign once disaggregated by subgroup (`department / metro vs rural`).",
      "relevance": "Requires stratified subgroup checks."
    },
    {
      "term": "Leakage Correlation Alarm",
      "definition": "Predictor showing unrealistically strong `|r| > 0.92` vs Target requiring immediate timestamp verification.",
      "relevance": "Catches target leaks before fitting!"
    }
  ],
  "studioMode": "scoping",
  "formulas": [
    {
      "name": "Sample Skewness Decision Trigger",
      "equation": "Skew = E[((X - mu)/sd)^3]   (If |Skew| > 1.5 on positive money/counts -> test log1p!)",
      "note": "Converts abstract distribution shapes into concrete pipeline transformations cleanly."
    },
    {
      "name": "Bivariate Linear & Rank Correlation",
      "equation": "Check BOTH Pearson r (linear) AND Spearman rho (monotonic non-linear)",
      "note": "Exposes curved monotonic signals (`age^2 / exponential price`) missed by linear Pearson alone!"
    }
  ],
  "caseStudies": [
    {
      "domain": "House Price Capstone EDA",
      "title": "Train-Only EDA Flagged `Skew = 2.9` + Suspicious `r = 0.99` Stamp Duty",
      "detail": "EDA Correlation Audit ranked features against Closing Price—spotlighting `Stamp_Duty (r=0.992)` as clear leakage alongside `Area` skew.",
      "outcome": "Dropped leaked fee column cleanly and selected `log1p(Price)` right before baseline fit."
    },
    {
      "domain": "Hospital Vitals EDA",
      "title": "Bimodal Histogram Uncovered °C vs °F Mixed Temperature Columns",
      "detail": "Summary `mean = 62` looked weird until a histogram split neatly into `37°C` cluster and `98°F` cluster!",
      "outcome": "Unified all sensors `< 45` from Celsius to Fahrenheit cleanly before modeling."
    }
  ],
  "pitfalls": [
    "Plotting giant unreadable `30×30` correlation heatmaps with zero actionable conclusions.",
    "Inspecting `X_test` scatterplots to decide outlier clipping thresholds.",
    "Checking purely linear Pearson `r` and dropping strong U-shaped/exponential non-linear variables prematurely."
  ],
  "bestPractices": [
    "Seal `X_test` first cleanly, then dedicate Train-Only EDA to **Decision Logging (`Chart -> Action Takeaway`)**.",
    "Inspect BOTH Pearson AND Spearman correlations plus Target-Leak suspects.",
    "Verify group distribution balance and differential missingness per subgroup slice."
  ],
  "hintPrompt": "Select `4. Train-Only EDA` inside the Scoping Studio checklist and run Topic 4's pure-NumPy EDA Audit detecting Skew, Binary Imbalance, Redundant Twins, & `r > 0.95` Target Leaks!",
  "diagnosticQuestions": [
    {
      "id": "mp4_d1",
      "scenario": "Why MUST visual/numeric EDA execute strictly on `Train_Pool` AFTER sealing `X_test`?",
      "options": [
        {
          "label": "A",
          "text": "Preventing human engineers from tuning transforms, polynomial features, and pruning rules to fit Test holdout quirks"
        },
        {
          "label": "B",
          "text": "Because matplotlib crashes on full DataFrames"
        },
        {
          "label": "C",
          "text": "To reduce CPU usage by 20% only"
        },
        {
          "label": "D",
          "text": "Because X_test contains missing columns"
        }
      ],
      "correct": "A",
      "explanation": "Engineers looking at X_test leak information indirectly through every design & feature choice (`researcher degree of freedom bias`)."
    },
    {
      "id": "mp4_d2",
      "scenario": "Train EDA prints a histogram peaking cleanly near `37` AND another spike near `98.6` for `Body_Temp`. What real data flaw did EDA catch?",
      "options": [
        {
          "label": "A",
          "text": "Mixed Measurement Units (`Celsius + Fahrenheit` merged unstandardized across wards!)"
        },
        {
          "label": "B",
          "text": "Over-regularization of Ridge"
        },
        {
          "label": "C",
          "text": "Insufficient random forests"
        },
        {
          "label": "D",
          "text": "Zero-variance feature"
        }
      ],
      "correct": "A",
      "explanation": "Bimodal gaps reveal distinct physical units or merged disparate sources instantly."
    }
  ],
  "labFileName": "exploratory_data_analysis_lab.py",
  "teacherNote": "Never plot charts purely for slide decoration! Run EDA strictly on `Train_Pool`, let every chart justify a concrete modeling decision (`log1p`, `PR-AUC`, `drop leak`), and watch for bimodal unit surprises."
};

export default function Topic4() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
