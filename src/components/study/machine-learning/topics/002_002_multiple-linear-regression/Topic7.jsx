import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic7_files/multicollinearity_basic_idea_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Multicollinearity (basic idea)",
  "badgeCategory": "Diagnostics • Predictor Overlap & VIF",
  "heroSummary": "Multicollinearity happens when two or more predictors move tightly together (or one is nearly predictable from the others). While overall R² and combined predictions stay intact, individual coefficients swing wildly, signs can flip unpredictably, and standard errors blow up.",
  "kpis": [
    {
      "label": "VIF Formula",
      "value": "1 / (1 - R_j²)",
      "sub": "Variance Inflation Factor"
    },
    {
      "label": "Warning Cutoff",
      "value": "VIF > 5 or 10",
      "sub": "Indicates overlapping X's"
    },
    {
      "label": "SE Inflation",
      "value": "sqrt(VIF)",
      "sub": "Widens confidence intervals"
    },
    {
      "label": "Prediction Effect",
      "value": "Still Accurate!",
      "sub": "Only individual b_j destabilizes"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Multicollinearity?",
      "body": "Multicollinearity is strong linear correlation AMONG independent predictors X₁, X₂, ..., X_p themselves (not correlation with Y!). Exact collinearity (r = ±1, e.g., Area_sqft and Area_sqm) makes X^T X singular; high collinearity (r = 0.96) makes coefficients unstable."
    },
    {
      "heading": "Why Does Multicollinearity Break Interpretation Yet Spare Predictions?",
      "body": "Imagine X₁ ≈ X₂: weights (b₁=+50, b₂=-49) and (b₁=-20, b₂=+21) both add up to b₁+b₂ = +1, yielding almost identical predictions ŷ along X₁ ≈ X₂! OLS cannot divide credit cleanly between redundant partners."
    },
    {
      "heading": "How Do You Detect Multicollinearity Formally?",
      "body": "1) Pairwise correlation matrix can miss 3-way overlap! Always compute VIF_j = 1 / (1 - R_j²) by regressing each feature X_j against all remaining predictors. VIF > 5 flags moderate overlap; VIF > 10 confirms severe multicollinearity."
    },
    {
      "heading": "When Should You Fix vs Ignore Multicollinearity?",
      "body": "If your goal is causal/business interpretation of individual weights b_j, drop redundant clones, combine them (e.g., PCA or sum), or apply Ridge Regression. If you only predict inside the same correlation manifold (excepting polynomials X+X²), predictions remain unbiased!"
    }
  ],
  "metaphors": [
    {
      "icon": "Rowing",
      "title": "Twin Oarsmen Pulling in Lockstep",
      "text": "Two rowers (X₁, X₂) always pull with identical force every stroke: spectators see the boat speed ahead cleanly (high R²), yet cannot tell which single oarsman supplied 80% vs 20% of thrust!"
    },
    {
      "icon": "🔍",
      "title": "Zoom Lens Tolerance (1 - R_j²)",
      "text": "Tolerance = 1 - R_j² is the leftover unique variance X_j owns alone. If tolerance drops to 0.05 (5%), VIF = 1/0.05 = 20 inflates variance 20-fold!"
    },
    {
      "icon": "⚖️",
      "title": "Opposing Weights Tug-of-War",
      "text": "Redundant partners often absorb giant opposite signs (+18 and -17) that cancel back cleanly to +1 inside the training corridor."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Metric / Symptom",
      "Healthy Orthogonality",
      "Severe Multicollinearity"
    ],
    "rows": [
      [
        "R_j² (X_j regressed on other X's)",
        "Near 0.00 (0–0.50)",
        "0.90 to 0.99+"
      ],
      [
        "VIF_j = 1 / (1 - R_j²)",
        "1.0 to 2.0",
        ">= 10.0 (Tolerance <= 0.10)"
      ],
      [
        "Coefficient Stability (leave 1 row out)",
        "Very steady",
        "Flips wildly / swings signs"
      ],
      [
        "Global F-Test vs Individual t-Tests",
        "Matches cleanly",
        "Huge Global F yet individual t_j look insignificant!"
      ],
      [
        "In-Distribution Forecast ŷ",
        "Accurate",
        "Often STILL accurate (if joint hull holds!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Variance Inflation Factor (VIF)",
      "definition": "Factor 1 / (1 - R_j²) by which Var(b_j) increases compared to perfectly uncorrelated predictors.",
      "relevance": "Industry-standard diagnostic capturing multi-way linear dependencies beyond simple 2×2 correlations."
    },
    {
      "term": "Tolerance",
      "definition": "Reciprocal of VIF equal to (1 - R_j²), measuring fraction of X_j variance unshared with other predictors.",
      "relevance": "Tolerance < 0.10 corresponds directly to VIF > 10."
    },
    {
      "term": "Structural vs Data-Induced Collinearity",
      "definition": "Structural = created by researcher engineering (X and X², or uncentered X₁·X₂); Data-induced = real natural correlation (Area and Bedrooms).",
      "relevance": "Mean-centering removes structural polynomial collinearity immediately, whereas natural overlap requires Ridge or domain selection."
    },
    {
      "term": "Ridge Penalty Fix (L2)",
      "definition": "Adding λI to X^T X via (X^T X + λI)^{-1} X^T y shrinks exploding opposing collinear weights back to stability.",
      "relevance": "Classic mathematical cure when you refuse to drop useful features."
    }
  ],
  "studioMode": "multicollinearity_vif",
  "formulas": [
    {
      "name": "Variance Inflation Factor & Tolerance",
      "equation": "VIF_j = 1 / (1 - R_j²) = 1 / Tolerance_j",
      "notes": "Where R_j² is R² from auxiliary regression of X_j onto all other features X_{-j}."
    },
    {
      "name": "Exact SE Inflation Formula",
      "equation": "SE(b_j) = [ s_e / sqrt(S_jj) ] · sqrt(VIF_j)",
      "notes": "A VIF of 25 makes standard error 5× wider — turning t = 6.0 down into t = 1.2!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Flat Feature Engineering Mistake",
      "title": "Including Carpet Area, Built-Up Area & Tile Count Together",
      "detail": "Built-Up Area ran almost exactly 1.25 × Carpet Area (+ tiny balcony jitter). Together, VIF jumped above 48, turning individual sq-ft coefficients absurd (+₹9,500 vs -₹3,800) until Built-Up was replaced with `Balcony_Area`."
    },
    {
      "location": "Barrackpore Tuition Study",
      "title": "Total Weekly Study vs Theory + Practical Study Hours",
      "detail": "Putting `Total_Hours = Theory + Practical` alongside both components caused exact singular X^T X; keeping ONLY Theory and Practical cured the matrix singularity cleanly."
    }
  ],
  "pitfalls": [
    "Checking ONLY a 2×2 pairwise correlation matrix: 3 predictors (X₁ + X₂ ≈ X₃) can exhibit zero extreme pairs yet VIF = 500!",
    "Assuming multicollinearity reduces model R² or makes in-distribution predictions garbage (it inflates slope *uncertainty*, not bias or R²!).",
    "Adding `Total = PartA + PartB` alongside both parts inside the same feature list."
  ],
  "bestPractices": [
    "Compute VIF_j for EVERY numeric predictor — inspect any feature crossing VIF > 5–10.",
    "Center continuous predictors (`X - x̄`) before building polynomial terms `X²` or interactions `X₁·X₂` to slash structural VIF.",
    "Resolve severe collinearity by removing redundant derivatives, engineering composite indices/ratios, PCA, or Ridge Regression."
  ],
  "hintPrompt": "Suppose an analyst runs `Y ~ X1 + X2` where Cor(X₁, X₂) = 0.98. Look at the ANOVA table: Global F = 180 (p < 0.0001) yet individual t₁ = 0.85 and t₂ = 0.90! Explain clearly why this seeming contradiction occurs.",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Regressing predictor X₃ against all remaining predictors yields R₃² = 0.90. Compute VIF₃ and the SE inflation factor:",
      "options": [
        {
          "label": "A",
          "text": "VIF₃ = 10.0; SE(b₃) widens by sqrt(10) ≈ 3.16×"
        },
        {
          "label": "B",
          "text": "VIF₃ = 1.11; SE shrinks"
        },
        {
          "label": "C",
          "text": "VIF₃ = 9.0; SE widens 9×"
        },
        {
          "label": "D",
          "text": "VIF₃ = 0.10"
        }
      ],
      "correct": "A",
      "explanation": "VIF₃ = 1 / (1 - 0.90) = 1 / 0.10 = 10.0, multiplying standard error by sqrt(10) ≈ 3.16."
    },
    {
      "id": 2,
      "scenario": "Which symptom is MOST characteristic of strong multicollinearity in an otherwise valid regression dataset?",
      "options": [
        {
          "label": "A",
          "text": "High R² and strong Global F-test paired with large SEs, small individual t-stats, and unstable flipping signs"
        },
        {
          "label": "B",
          "text": "Negative training R²"
        },
        {
          "label": "C",
          "text": "Residuals summing to 50"
        },
        {
          "label": "D",
          "text": "In-sample predictions diverging from actual targets everywhere"
        }
      ],
      "correct": "A",
      "explanation": "Combined fit stays solid along the collinear ridge while individual weight division becomes wildly ambiguous."
    }
  ],
  "labFileName": "multicollinearity_basic_idea_lab.py",
  "teacherNote": "Demo `multicollinearity_basic_idea_lab.py` comparing orthogonal predictors vs r = 0.995 correlated twins: students witness `R²` stay at 0.99 while individual slopes swing +14 and -12 instantaneously!"
};

export default function Topic7() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
