import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic7_files/effect_of_feature_scaling_on_knn_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Effect of feature scaling on KNN",
  "badgeCategory": "Critical Preprocessing • Z-Score & Min-Max",
  "heroSummary": "Feature scaling is optional in Decision Trees, helpful in Logistic Regression, and strictly MANDATORY in KNN! Discover mathematically how unscaled columns in Rupees (₹30,000–₹1,20,000) crush small-scale features like Age (18–65) by 1,000,000× inside Euclidean sums, completely warping nearest neighbors.",
  "kpis": [
    {
      "label": "Unscaled Trap",
      "value": "Largest Unit Wins",
      "sub": "Rupees erase Age/Hours signal"
    },
    {
      "label": "StandardScaler",
      "value": "(x - μ) / σ",
      "sub": "Zero mean, unit variance (σ=1)"
    },
    {
      "label": "MinMaxScaler",
      "value": "(x - min)/(max-min)",
      "sub": "Bounded strictly in [0, 1]"
    },
    {
      "label": "Zero Leakage Rule",
      "value": "Fit Train Only!",
      "sub": "Apply frozen transform to Test"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Happens Inside Euclidean Distance Without Scaling?",
      "body": "Because Euclidean adds raw squared gaps `(a_1 - b_1)² + (a_2 - b_2)²`, a salary gap of ₹10,000 squares to `100,000,000`, whereas an age gap of 30 years squares to only `900` — salary contributes 99.999% of total distance while Age vanishes!"
    },
    {
      "heading": "Why Are Decision Trees Immune While KNN Breaks Completely?",
      "body": "Decision Trees inspect one single axis column at a time (`Income > 50k` or `Age > 30`), never mixing column units together; KNN combines ALL coordinates simultaneously inside a single distance formula!"
    },
    {
      "heading": "How Do StandardScaler and MinMaxScaler Restore Fairness?",
      "body": "`StandardScaler` shifts every feature to mean=0 and standard deviation=1 (`Z-score`), putting +1 SD jump across Income equal to +1 SD jump across Age. `MinMaxScaler` squeezes every column proportionally onto `[0, 1]` bounds."
    },
    {
      "heading": "When Should You Prefer StandardScaler, MinMaxScaler, or RobustScaler?",
      "body": "Choose `MinMaxScaler` on cleanly bounded ranges or image/sensor grids (matches binary 0/1 flags nicely); choose `StandardScaler` by default on normally distributed tabular features; choose `RobustScaler` (`median` + `IQR`) whenever severe salary outliers exist!"
    }
  ],
  "metaphors": [
    {
      "icon": "🐘",
      "title": "Weighing Elephants in Milligrams vs Ants in Kilograms",
      "text": "Mixing grams (150 g apple vs 180 g) alongside sweetness (7.0 vs 4.0) lets weight dominate 99% of squared distance until normalized into dimensionless scores!"
    },
    {
      "icon": "⚖️",
      "title": "Putting All Jury Members on Equal Microphones",
      "text": "Scaling adjusts volume knobs so ₹ income doesn't shout through a stadium megaphone while Age whispers quietly."
    },
    {
      "icon": "🔒",
      "title": "Same Ruler From Training Room to Exam Hall",
      "text": "Compute `mean` and `std` ONLY on Training records, freeze those numbers, and divide incoming Test points by that identical ruler!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Scaler",
      "Formula",
      "Output Range",
      "Outlier Sensitivity",
      "Best Scenario"
    ],
    "rows": [
      [
        "StandardScaler",
        "(x - μ) / σ",
        "Unbounded, std = 1.0",
        "Moderate (μ, σ pull slightly)",
        "Default tabular KNN baseline"
      ],
      [
        "MinMaxScaler",
        "(x - min) / (max - min)",
        "Strictly [0.0, 1.0]",
        "HIGH (1 outlier crushes normal rows near 0!)",
        "Clean bounded data + 0/1 dummies"
      ],
      [
        "RobustScaler",
        "(x - median) / IQR",
        "Centered at 0 (IQR=1)",
        "LOW (ignores top/bottom 25% extremes)",
        "Heavy-tailed salaries / Rupee spikes"
      ],
      [
        "No Scaling (Broken)",
        "Raw values",
        "Mixed native units",
        "Disastrous unit bias!",
        "Strictly identical-unit GPS lat/lon only!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Z-Score Standardization",
      "definition": "Transforming column x -> (x - μ)/σ so 68% of typical entries lie within [-1, +1] regardless of original rupee/cm/year units.",
      "relevance": "Primary scaling transform for balanced KNN metrics."
    },
    {
      "term": "Min-Max Compression Trap",
      "definition": "Defect when one ₹10 Crore millionaire outlier stretches `max - min` so every normal salary falls between 0.001 and 0.005!",
      "relevance": "Why `StandardScaler` or `RobustScaler` beats `MinMaxScaler` on skewed income data."
    },
    {
      "term": "Scale-Invariant Model",
      "definition": "Algorithms (Decision Trees, Random Forests, Naive Bayes) whose predictions stay unaffected by multiplying individual columns by constants.",
      "relevance": "Crucial contrast separating Trees from Distance/Margin models (KNN, SVM, PCA)."
    },
    {
      "term": "Scaling Leakage",
      "definition": "Computing μ and σ across combined `train + test` before splitting — leaks future test distribution extremes into training coordinates.",
      "relevance": "Always fit scaler strictly inside `X_train`!"
    }
  ],
  "studioMode": "feature_scaling_trap",
  "formulas": [
    {
      "name": "Z-Score vs Min-Max Equations",
      "equation": "z_j = (x_j - μ_train,j) / σ_train,j    |    m_j = (x_j - min_j) / (max_j - min_j)",
      "notes": "Notice if `σ_j == 0` (constant column across train), drop that zero-variance column cleanly before scaling!"
    },
    {
      "name": "Unscaled Unit Dominance Proof",
      "equation": "ΔInc = ₹10,000 => ΔInc² = 10⁸   vs   ΔAge = 30 yrs => ΔAge² = 900  (Ratio 111,111 : 1)",
      "notes": "Shows numerically why Age gets 111,000× ignored unless scaled first!"
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake Fintech Starter-Plan Selector",
      "title": "Unscaled Rupees Picked a 58-Year-Old Neighbor Over a 26-Year-Old Twin!",
      "detail": "Query Customer (Age 25, ₹40,000): Unscaled Euclidean chose Customer B (Age 58, ₹40,000) because ₹0 income gap hid a 33-year age mismatch! Applying StandardScaler restored true match Customer C (Age 26, ₹45,000) immediately."
    },
    {
      "location": "Barrackpore Tuition Performance KNN",
      "title": "Fixing `MinMaxScaler` Outlier Compression via `RobustScaler`",
      "detail": "One scholarship family reported ₹4,50,000/mo income, squeezing all normal ₹25k–₹75k families into `[0.04, 0.14]` under MinMaxScaler. Switching to RobustScaler restored test F1 cleanly by +9%."
    }
  ],
  "pitfalls": [
    "Using `MinMaxScaler` on heavy-outlier financial columns where 1 extreme value squashes normal spacing.",
    "Calling `scaler.fit_transform(X_test)` instead of `scaler.transform(X_test)` — zeroing singletons and shifting test cohorts!",
    "Applying scaling to ALL columns together without removing ID numbers (`Customer_ID`) first."
  ],
  "bestPractices": [
    "Always scale mixed-unit numeric columns BEFORE computing Euclidean, Manhattan, or Chebyshev distances.",
    "Inspect `StandardScaler` vs `RobustScaler` inside Cross-Validation when numeric outliers appear.",
    "Leave target variable `y` UN-SCALED cleanly in Classification (`0/1` discrete class IDs must stay intact!)."
  ],
  "hintPrompt": "Verify quickly: Under raw units between Query `(Age=25, Income=₹40,000)`, Applicant A `(Age=25, Income=₹30,000)`, and Applicant B `(Age=58, Income=₹40,000)`, which applicant looks closer unscaled vs StandardScaled?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For Query Q=(Age 25, ₹40k), A=(Age 25, ₹30k) vs B=(Age 58, ₹40k). Which has smaller UNSCALED Euclidean distance to Q?",
      "options": [
        {
          "label": "A",
          "text": "B (d = 33.0) looks dramatically closer than A (d = 10,000.0) solely due to Rupee units!"
        },
        {
          "label": "B",
          "text": "A (d = 10) looks closer than B"
        },
        {
          "label": "C",
          "text": "Exact tie"
        },
        {
          "label": "D",
          "text": "Age dominates raw distance"
        }
      ],
      "correct": "A",
      "explanation": "Unscaled distance(Q, B) = |58-25| = 33; distance(Q, A) = |40000-30000| = 10,000! Units completely hid Age!"
    },
    {
      "id": 2,
      "scenario": "After splitting `train_test_split`, you call `scaler = StandardScaler()`. Which methods run on `X_train` vs `X_test`?",
      "options": [
        {
          "label": "A",
          "text": "`scaler.fit_transform(X_train)` and `scaler.transform(X_test)`"
        },
        {
          "label": "B",
          "text": "`fit_transform` on both independently"
        },
        {
          "label": "C",
          "text": "`fit_transform` on full X before split"
        },
        {
          "label": "D",
          "text": "Transform labels `y_train` too"
        }
      ],
      "correct": "A",
      "explanation": "Fit mean/std strictly from `X_train`, then reuse those frozen parameters cleanly to transform `X_test`."
    }
  ],
  "labFileName": "effect_of_feature_scaling_on_knn_lab.py",
  "teacherNote": "Always check this classic exam proof: Query (Age 25, ₹40k) looks `d=33` close to a 58-year-old with ₹40k and `d=10,000` far from a 25-year-old earning ₹30k unscaled! StandardScaler cures it immediately."
};

export default function Topic7() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
