import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic6_files/correlation_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Correlation",
  "badgeCategory": "Bivariate Linear Association",
  "heroSummary": "Correlation measures the strength and direction of association between pairs of features or feature-target pairs via Covariance, Pearson's r [-1, +1] (linear), and Spearman's rho (monotonic rank) — while guarding strictly against confounding, outliers, and non-linear traps.",
  "kpis": [
    {
      "label": "Pearson r Bounds",
      "value": "-1.0 <= r <= +1.0",
      "sub": "Linear strength & sign"
    },
    {
      "label": "r = 0 Trap",
      "value": "Non-Linear Blindness",
      "sub": "Parabolas yield r ≈ 0"
    },
    {
      "label": "Monotonic Alt",
      "value": "Spearman rho (ρ)",
      "sub": "Rank-based correlation"
    },
    {
      "label": "Multicollinearity",
      "value": "|r(X_i, X_j)| > 0.85",
      "sub": "Unstable regression weights"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Correlation?",
      "body": "A normalized dimensionless metric in [-1, +1] quantifying how strongly two variables co-vary linearly (Pearson) or monotonically (Spearman)."
    },
    {
      "heading": "Why Is Correlation Crucial in EDA?",
      "body": "It spots strong predictive features (`|r(X_j, y)|`), exposes redundant correlated predictors (multicollinearity), and alerts to target leakage (`r ≈ 0.99`)."
    },
    {
      "heading": "How Is Pearson r Computed?",
      "body": "Divide sample covariance Cov(X, Y) by the product of sample standard deviations s_x * s_y, removing unit dependence."
    },
    {
      "heading": "When Does Pearson r Mislead?",
      "body": "On curved non-linear relationships (y = x² gives r = 0), under extreme leverage outliers, and when conflating Correlation with Causation."
    }
  ],
  "metaphors": [
    {
      "icon": "☀️",
      "title": "Ice Cream Sales vs Drowning (Causation Trap)",
      "text": "Both rise together in May–June Kolkata summer (`r = +0.88`), yet ice cream does NOT cause drowning — Summer heat is the hidden confounding variable!"
    },
    {
      "icon": "📐",
      "title": "Standardized Covariance Ruler",
      "text": "Raw covariance depends on units (₹ × km = messy); Pearson `r` normalizes by std devs so Barrackpore prices in ₹ and $ yield identical `r`."
    },
    {
      "icon": "🧲",
      "title": "Paired Linear Pull",
      "text": "r = +1 means every upward step on X matches an exact proportional upward step on Y; r = -1 means exact inverse mirror movement."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric",
      "Measures",
      "Scale",
      "Outlier Sensitivity",
      "Best When"
    ],
    "rows": [
      [
        "Covariance Cov(X,Y)",
        "Unnormalized linear co-movement",
        "(-inf, +inf) in X*Y units",
        "High",
        "Building covariance matrices for PCA"
      ],
      [
        "Pearson r",
        "Normalized linear relationship",
        "[-1, +1] unitless",
        "High (1 leverage point shifts r)",
        "Continuous linear bivariate signals"
      ],
      [
        "Spearman rho (ρ)",
        "Pearson applied to rank orders",
        "[-1, +1] unitless",
        "Low (robust to monotonic skew)",
        "Curved monotonic or ordinal relationships"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Multicollinearity",
      "definition": "Two or more input features are strongly correlated with each other (|r| > 0.85).",
      "relevance": "Causes unstable linear regression coefficients and inflated standard errors."
    },
    {
      "term": "Confounding Variable",
      "definition": "An unobserved third factor driving both X and Y simultaneously.",
      "relevance": "Creates high correlation without any direct causal link."
    },
    {
      "term": "Rank Correlation (Spearman)",
      "definition": "Correlation computed on rank positions rather than raw values.",
      "relevance": "Captures curved monotonic growth such as exponential compound interest."
    },
    {
      "term": "Spurious Correlation",
      "definition": "Coincidental or indirect co-movement between unrelated variables.",
      "relevance": "Warns against treating high r blindly as causal mechanism."
    }
  ],
  "studioMode": "correlation_scatter",
  "formulas": [
    {
      "name": "Sample Covariance & Pearson r",
      "equation": "r = sum((x_i - x_bar)(y_i - y_bar)) / sqrt( sum((x_i - x_bar)^2) * sum((y_i - y_bar)^2) )",
      "notes": "Dimensionless in [-1, +1]. Dividing by std devs makes r invariant to positive linear rescaling."
    },
    {
      "name": "Coefficient of Determination (Simple OLS)",
      "equation": "R^2 = r^2   (for Simple Linear Regression)",
      "notes": "If r = +0.80, then r² = 0.64 means X linearly explains 64% of target variance."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Metro Commute vs Study",
      "title": "Negative Linear Correlation (r = -0.86)",
      "detail": "Students commuting 90+ mins daily had less evening practice hours, establishing clear negative slope before regression."
    },
    {
      "location": "Barrackpore Exam Stress vs Score Curve",
      "title": "Zero Pearson r on Inverted-U Curve",
      "detail": "Moderate focus boosts marks while extreme anxiety drops marks; plotting scatter exposed curvature missed by r = 0.03."
    }
  ],
  "pitfalls": [
    "Assuming r = 0 means two variables are statistically independent (ignores non-linear patterns!).",
    "Claiming X causes Y solely from high `r(X, Y)` without ruling out confounders.",
    "Applying Pearson `r` blindly to categorical integer IDs or skewed data dominated by 1 extreme leverage point."
  ],
  "bestPractices": [
    "Always pair `df.corr()` heatmaps with scatter plots to verify linearity and spot outliers.",
    "Compare Pearson `r` against Spearman `rho`; large divergence flags outliers or monotonic curves.",
    "Audit high `|r(X_i, X_j)| > 0.85` pairs to prune redundant features or switch to Ridge regularization."
  ],
  "hintPrompt": "Why can adding ONE extreme coordinate point `(100, 100)` turn a dataset of `r = 0.0` random points into `r = +0.92`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Points follow exact curve `y = x²` for `x ∈ {-3, -2, -1, 0, 1, 2, 3}`. What is Pearson `r(x, y)`?",
      "options": [
        {
          "label": "A",
          "text": "+1.00 (exact deterministic relationship)"
        },
        {
          "label": "B",
          "text": "0.00 (symmetric positive & negative slopes cancel linear covariance)"
        }
      ],
      "correct": "B",
      "explanation": "Symmetry around x=0 makes sum(x * x²) = 0, so Pearson r = 0 despite exact y = x² predictability."
    },
    {
      "id": 2,
      "scenario": "Features `area_sqft` and `area_sqm` both appear in X. How does this show up in `df.corr()`?",
      "options": [
        {
          "label": "A",
          "text": "r = +1.00 multicollinearity pair"
        },
        {
          "label": "B",
          "text": "r = 0.00 uncorrelated pair"
        }
      ],
      "correct": "A",
      "explanation": "Exact linear unit conversions produce r = +1.00 collinearity."
    }
  ],
  "labFileName": "correlation_lab.py",
  "teacherNote": "Two commandments of Correlation EDA: (1) Plot the scatter before trusting `r` (remember Anscombe!), and (2) Never confuse a high `r` with causation! — Sukanta Hui"
};

export default function Topic6() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
