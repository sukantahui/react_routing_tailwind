import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic4_files/minimum_and_maximum_values_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Minimum and maximum values",
  "badgeCategory": "Bounds & Normalization",
  "heroSummary": "Minimum and Maximum extrema define the observed domain support `[min(X), max(X)]` of a dataset — serving simultaneously as the fastest domain-sanity validation guard, outlier indicator, and basis for Min-Max `[0, 1]` scaling.",
  "kpis": [
    {
      "label": "Domain Support",
      "value": "[min(X), max(X)]",
      "sub": "Observed extrema"
    },
    {
      "label": "Sanity Check",
      "value": "Physical Bounds",
      "sub": "Age >= 0, Pct <= 100"
    },
    {
      "label": "Min-Max Scale",
      "value": "(x - min)/(max - min)",
      "sub": "Maps to [0, 1]"
    },
    {
      "label": "Vulnerability",
      "value": "Single Extreme Point",
      "sub": "0% Robustness"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Min and Max?",
      "body": "Order statistics x_(1) and x_(N): the smallest and largest values present in a numeric or ordered sequence."
    },
    {
      "heading": "Why Inspect Bounds Early?",
      "body": "Impossible extrema like age = -5, test score = 140/100, or salary = ₹99,99,99,999 reveal data corruption immediately."
    },
    {
      "heading": "How Are Extrema Used in ML?",
      "body": "They guide boundary validation, clipping/Winsorization rules, and MinMaxScaler transformations mapping features to [0, 1]."
    },
    {
      "heading": "When Are Min/Max Fragile?",
      "body": "When test instances arrive outside training [min, max] or when a single typo stretches MinMaxScaler and crushes valid values into [0.00, 0.01]."
    }
  ],
  "metaphors": [
    {
      "icon": "🌉",
      "title": "Howrah Bridge Clearance Signs",
      "text": "Height and weight limit signs verify whether any vehicle violates physical capacity before crossing."
    },
    {
      "icon": "🌡️",
      "title": "Daily Weather Station High/Low",
      "text": "Kolkata records daily Min 19°C and Max 34°C; reading -40°C immediately signals a broken sensor rather than snow."
    },
    {
      "icon": "📏",
      "title": "Elastic Ruler Stretching",
      "text": "Min-Max scaling stretches 0..1 to span the lowest and highest points—so one rogue typo shrinks every valid student mark into a tiny corner."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Technique",
      "Relies On",
      "Maps Output To",
      "Behaviour Under One 100x Outlier"
    ],
    "rows": [
      [
        "Domain Bound Audit",
        "min(X), max(X)",
        "Pass / Flag list",
        "Immediately flags corrupted value"
      ],
      [
        "MinMaxScaler",
        "(x - min)/(max - min)",
        "[0, 1] on train",
        "Catastrophic compression of normal points"
      ],
      [
        "Winsorization / Clipping",
        "P1 / P99 quantiles",
        "[P1, P99] capped",
        "Preserves order while bounding extremes"
      ],
      [
        "RobustScaler",
        "Median & IQR",
        "Centered around 0",
        "Largely unaffected by min/max spikes"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Order Statistics",
      "definition": "Values obtained by sorting a dataset ascending: x_(1) is Min and x_(N) is Max.",
      "relevance": "Foundation of quantiles, range, and rank-based metrics."
    },
    {
      "term": "Min-Max Normalization",
      "definition": "Rescaling every feature linearly via (x - min) / (max - min) to bound training values in [0, 1].",
      "relevance": "Popular for neural network pixels [0, 255] -> [0, 1], dangerous if outliers exist."
    },
    {
      "term": "Out-of-Bounds Inference",
      "definition": "Unseen test samples exceeding training max or falling below training min, pushing MinMaxScaler outside [0, 1].",
      "relevance": "Requires clipping or checking boundary assumptions."
    },
    {
      "term": "Winsorization",
      "definition": "Capping values below low percentile (e.g. 1st) and above high percentile (e.g. 99th) to those thresholds.",
      "relevance": "Tames extreme max/min artifacts without deleting records."
    }
  ],
  "studioMode": "spread_dispersion",
  "formulas": [
    {
      "name": "Min-Max Feature Scaling",
      "equation": "x_scaled = (x - X_train_min) / (X_train_max - X_train_min)",
      "notes": "Fit ONLY on X_train! If X_train_max == X_train_min, denominator becomes 0."
    },
    {
      "name": "Argmin & Argmax Tracking",
      "equation": "i_min = argmin_i(x_i)   |   i_max = argmax_i(x_i)",
      "notes": "Identifies exact row records (e.g. which student or sensor generated the extreme reading)."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Sensor Telemetry",
      "title": "Catching 9999 Thermometer Glitches",
      "detail": "Inspecting min=-999 and max=9999 exposed placeholder fault codes mixed into temperature logs before hourly forecasting."
    },
    {
      "location": "Barrackpore Exam Portal",
      "title": "Detecting Percentage Entry Overflow",
      "detail": "Max=870 revealed students accidentally typed raw 870/1000 marks instead of 87.0 percentage."
    }
  ],
  "pitfalls": [
    "Using MinMaxScaler before checking for outliers — one extreme spike squashes 99% of data into 0.00–0.02.",
    "Fitting MinMaxScaler on combined train+test min/max (leaking test extrema).",
    "Assuming test data cannot exceed `[train_min, train_max]` in live production."
  ],
  "bestPractices": [
    "Assert physical/business constraints (`assert min >= 0`, `assert max <= 100`) directly inside EDA tests.",
    "Inspect `idxmin()` and `idxmax()` rows individually to distinguish errors from valid rare highs.",
    "Prefer quantile clipping (P1/P99) or RobustScaler when min/max show extreme tails."
  ],
  "hintPrompt": "Why can `MinMaxScaler.transform(X_test)` legitimately output 1.25 or -0.10 on unseen data even though training outputs lie strictly inside [0, 1]?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Training feature `area` spans [600, 2400]. A test villa measures 3000 sq.ft. What does MinMaxScaler return?",
      "options": [
        {
          "label": "A",
          "text": "1.33 (values > train max exceed 1.0)"
        },
        {
          "label": "B",
          "text": "Automatically clipped to 1.0 by default"
        }
      ],
      "correct": "A",
      "explanation": "(3000 - 600) / (2400 - 600) = 2400 / 1800 = 1.333 unless clip=True is specified."
    },
    {
      "id": 2,
      "scenario": "What happens in Min-Max scaling if `col.min() == col.max()`?",
      "options": [
        {
          "label": "A",
          "text": "Denominator is zero (constant column carries zero signal)"
        },
        {
          "label": "B",
          "text": "Column automatically scales to 0.5"
        }
      ],
      "correct": "A",
      "explanation": "Constant features must be removed before division by (max - min)."
    }
  ],
  "labFileName": "minimum_and_maximum_values_lab.py",
  "teacherNote": "Before scaling anything, print `min` and `max`! A negative age or a 9999 placeholder takes two seconds to spot with `.min()` and `.max()` and saves hours of debugging nonsensical models. — Sukanta Hui"
};

export default function Topic4() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
