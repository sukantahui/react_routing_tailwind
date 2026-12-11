import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic3_files/variance_and_standard_deviation_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Variance and standard deviation",
  "badgeCategory": "Dispersion & Spread",
  "heroSummary": "Variance (σ², s²) and Standard Deviation (σ, s) quantify how tightly observations cluster around the Mean, powering feature standardization (Z-score), outlier flagging, Gaussian modeling, and loss stability.",
  "kpis": [
    {
      "label": "Variance Unit",
      "value": "Squared Units (x²)",
      "sub": "Mean squared deviation"
    },
    {
      "label": "Std Dev Unit",
      "value": "Original Unit (σ)",
      "sub": "Square root of Variance"
    },
    {
      "label": "Sample Divisor",
      "value": "N - 1 (Bessel)",
      "sub": "Unbiased sample estimate"
    },
    {
      "label": "Z-Score Scale",
      "value": "z = (x - μ) / σ",
      "sub": "Mean 0, Std 1"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are They?",
      "body": "Variance averages squared distances from the mean; Standard Deviation takes its square root to restore the original measurement units (e.g., Marks or ₹)."
    },
    {
      "heading": "Why Square Deviations?",
      "body": "Raw deviations (x_i - x̄) sum identically to zero; squaring eliminates signs, amplifies extreme errors smoothly, and keeps functions differentiable."
    },
    {
      "heading": "How Do σ² and s² Differ?",
      "body": "Population variance divides by N; Sample variance divides by (N - 1) (Bessel's correction) to eliminate downward bias when estimating from samples."
    },
    {
      "heading": "When to Use Std Dev?",
      "body": "For roughly symmetric distributions, feature scaling (StandardScaler), PCA variance ranking, and anomaly z-score checks."
    }
  ],
  "metaphors": [
    {
      "icon": "🎯",
      "title": "Archery Grouping Consistency",
      "text": "Two archers both average bullseye center, yet one lands all arrows inside a 2 cm ring (low σ) while the other scatters edge-to-edge (high σ)."
    },
    {
      "icon": "⚡",
      "title": "Electricity Voltage Fluctuation",
      "text": "Nominal 230V mean sounds safe, but a ±40V std dev fries lab computers in Ichapur faster than a steady ±2V supply."
    },
    {
      "icon": "🚌",
      "title": "BT Road Commute Reliability",
      "text": "Mean travel Barrackpore-to-Kolkata is 45 mins; low std dev (±5 mins) guarantees on-time arrival compared to high std dev (±25 mins)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Statistic",
      "Formula",
      "Units",
      "Python Default (`statistics` vs `numpy`)"
    ],
    "rows": [
      [
        "Population Variance (σ²)",
        "(1/N) * sum((x_i - μ)²)",
        "Squared units",
        "`np.var(x, ddof=0)` / `statistics.pvariance`"
      ],
      [
        "Sample Variance (s²)",
        "(1/(N-1)) * sum((x_i - x̄)²)",
        "Squared units",
        "`np.var(x, ddof=1)` / `statistics.variance` / `pd.Series.var()`"
      ],
      [
        "Population Std Dev (σ)",
        "sqrt(σ²)",
        "Original units",
        "`np.std(x, ddof=0)` / `statistics.pstdev`"
      ],
      [
        "Sample Std Dev (s)",
        "sqrt(s²)",
        "Original units",
        "`np.std(x, ddof=1)` / `statistics.stdev` / `pd.Series.std()`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bessel's Correction",
      "definition": "Dividing sample sum of squares by (N - 1) instead of N because sample mean x̄ slightly underestimates true deviations.",
      "relevance": "Produces an unbiased variance estimator s²; aligns Pandas with statistics.variance()."
    },
    {
      "term": "Standard Score (Z-score)",
      "definition": "Number of standard deviations a data point sits away from the mean: z = (x - μ) / σ.",
      "relevance": "Core formula behind StandardScaler and ±3σ outlier alerts."
    },
    {
      "term": "Degrees of Freedom (ddof)",
      "definition": "Number of independent deviations free to vary after estimating 1 constraint (the sample mean).",
      "relevance": "NumPy defaults to ddof=0 whereas Pandas defaults to ddof=1!"
    },
    {
      "term": "Sum of Squares (SS)",
      "definition": "Numerator sum((x_i - x̄)²), capturing total squared variability prior to averaging.",
      "relevance": "Appears identically in ANOVA, MSE, and R² definitions."
    }
  ],
  "studioMode": "spread_dispersion",
  "formulas": [
    {
      "name": "Sample Variance (Unbiased)",
      "equation": "s^2 = [ sum_{i=1}^N (x_i - x_bar)^2 ] / (N - 1)",
      "notes": "Pandas .var() uses ddof=1 by default; NumPy .var() uses ddof=0 unless ddof=1 is passed!"
    },
    {
      "name": "Standardization (Z-Score)",
      "equation": "z_i = (x_i - mu) / sigma",
      "notes": "Transforms features of mixed units (₹, km, %) onto comparable scale with mean 0 and variance 1."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Batch A vs Batch B",
      "title": "Mean Equality Masking Skill Gap",
      "detail": "Both batches averaged 72.0 marks, yet Batch A (s = 3.8) was cohesive while Batch B (s = 19.4) needed split remedial mentoring."
    },
    {
      "location": "Kolkata FinTech Model Scaling",
      "title": "Preventing Distance Bias in KNN",
      "detail": "Standardizing Income (σ = ₹3,50,000) and Age (σ = 8.4 yrs) stopped raw Rupee scale from dominating Euclidean distances."
    }
  ],
  "pitfalls": [
    "Mixing up NumPy's `ddof=0` default with Pandas' `ddof=1` default across small N samples.",
    "Comparing Variance across features with different units (e.g. meters vs cm) — squaring turns 100x scaling into 10,000x variance!",
    "Using StandardScaler when outliers inflate σ massively instead of RobustScaler (Median/IQR)."
  ],
  "bestPractices": [
    "Always state `ddof=1` explicitly when estimating variance/std from training samples in NumPy.",
    "Use Std Dev (same units as data) for reporting; use Variance for algebraic/ANOVA derivations.",
    "Drop zero-variance features (std == 0) before fitting scaling pipelines."
  ],
  "hintPrompt": "Why does `np.std(data)` differ slightly from `pd.Series(data).std()` on a 5-element array unless you pass `ddof=1` to NumPy?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You pass feature X (std = 0) into StandardScaler `(x - mean) / std`. What mathematical bug happens without a guard?",
      "options": [
        {
          "label": "A",
          "text": "Division by zero (or NaN) because a constant column has zero spread"
        },
        {
          "label": "B",
          "text": "Std scales automatically to 1.0 safely"
        }
      ],
      "correct": "A",
      "explanation": "StandardScaler handles 0 std by mapping to 0, but naive `(x-mean)/std` yields NaN/Inf."
    },
    {
      "id": 2,
      "scenario": "Why divide by (N - 1) instead of N for sample variance?",
      "options": [
        {
          "label": "A",
          "text": "Sample residuals around x̄ are slightly smaller than around true μ; N-1 removes downward bias"
        },
        {
          "label": "B",
          "text": "Because Python arrays are 0-indexed"
        }
      ],
      "correct": "A",
      "explanation": "Estimating μ from the sample consumes 1 degree of freedom (Bessel's correction)."
    }
  ],
  "labFileName": "variance_and_standard_deviation_lab.py",
  "teacherNote": "Always watch `ddof=0` (NumPy default) vs `ddof=1` (Pandas default)! On small class samples, checking that subtle flag saves exam marks and production bugs alike. — Sukanta Hui"
};

export default function Topic3() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
