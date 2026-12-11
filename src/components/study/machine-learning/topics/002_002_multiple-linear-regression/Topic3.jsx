import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic3_files/feature_coefficients_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Feature coefficients",
  "badgeCategory": "Partial Slopes • Net Effect & Adjustment",
  "heroSummary": "Each weight b_j inside Multiple Linear Regression is a partial regression coefficient: it measures the net change in Y per unit change in X_j AFTER stripping away linear overlap shared with every other predictor in the model.",
  "kpis": [
    {
      "label": "Slope Symbol",
      "value": "b_j (or β̂_j)",
      "sub": "Partial slope for feature j"
    },
    {
      "label": "Mathematical Def",
      "value": "∂ŷ / ∂x_j",
      "sub": "Partial derivative wrt X_j"
    },
    {
      "label": "Variance Formula",
      "value": "σ²/(S_jj·(1-R_j²))",
      "sub": "Grows with predictor overlap"
    },
    {
      "label": "Raw vs Standardized",
      "value": "b_j vs β*_j",
      "sub": "Original units vs SD scale"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Feature Coefficients (b₁, ..., b_p)?",
      "body": "Unlike standalone Simple Regression slopes, feature coefficient b_j is a partial weight capturing the unique linear association between X_j and Y after statistically subtracting everything the remaining predictors already explain."
    },
    {
      "heading": "Why Do Feature Coefficients Shift When Another Predictor Enters?",
      "body": "Suppose Area (X₁) and Bedrooms (X₂) correlate positively. In a 1-feature fit Y ~ Area, Area greedily absorbs credit for BOTH floor size AND the extra bedrooms larger flats have! Adding X₂ strips bedroom credit away from b₁."
    },
    {
      "heading": "How Does Frisch-Waugh-Lovell Reveal Partial Slopes Intuitively?",
      "body": "To find pure b₁ in Y ~ X₁ + X₂: (Step 1) Regress X₁ on X₂ and save leftover unique Area residuals x₁_tilde. (Step 2) Regress Y on X₂ and save leftover Price residuals y_tilde. (Step 3) Regress y_tilde on x₁_tilde — the resulting simple slope IS exact b₁!"
    },
    {
      "heading": "When Should You Compare Standardized Coefficients (Beta*)?",
      "body": "If X₁ is Area in sq ft (500..2000, b₁ = 0.05) and X₂ is Metro_KM (0.2..5, b₂ = -1.8), comparing raw 0.05 vs 1.8 misleads! Standardizing all X and Y to mean 0, SD 1 produces unitless β*_j showing true 1-SD impact hierarchy."
    }
  ],
  "metaphors": [
    {
      "icon": "🎭",
      "title": "Credit Assignment Between Two Co-Stars",
      "text": "When one actor takes the stage alone (SLR), applause goes 100% to them. When both actors play together (MLR), audience applause splits cleanly into each co-star's partial credit."
    },
    {
      "icon": "🧼",
      "title": "Washing Out Shared Overlap (FWL Residualization)",
      "text": "First wash away any X₁ variation already predictable from X₂; what remains is X₁'s pure original contribution."
    },
    {
      "icon": "⚖️",
      "title": "Leveling Scales with Z-Scores (Beta*)",
      "text": "Comparing milligrams of spice to kilograms of rice by raw slope per unit makes zero sense until both convert to '1 standard deviation shift'."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Coefficient Type",
      "Notation",
      "Formula / Meaning",
      "Best Used For"
    ],
    "rows": [
      [
        "Simple / Marginal Slope",
        "b_SLR",
        "Cov(X_j, Y) / Var(X_j)",
        "Standalone bivariate trend without controlling other features"
      ],
      [
        "Partial Unstandardized Coeff",
        "b_j",
        "j-th entry of (X^T X)^{-1} X^T y",
        "Real-world prediction and exact ₹/unit interpretation"
      ],
      [
        "Standardized Coefficient",
        "β*_j",
        "b_j · (s_{X_j} / s_Y)",
        "Comparing relative importance across predictors in different units"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Partial Regression Coefficient (b_j)",
      "definition": "Expected change in Y per +1 unit increase in X_j when all other included predictors stay fixed.",
      "relevance": "Foundational distinction separating controlled regression from simple correlation."
    },
    {
      "term": "Frisch-Waugh-Lovell (FWL) Theorem",
      "definition": "Exact equivalence proving b_j equals SLR slope of Y-residuals on X_j-residuals after partialling out remaining features.",
      "relevance": "Provides crystal-clear operational intuition for 'controlling for X₂'."
    },
    {
      "term": "Standardized Beta (β*_j)",
      "definition": "Coefficient obtained after converting Y and every X_j into z-scores (mean 0, SD 1): β*_j = b_j·(s_{X_j}/s_Y).",
      "relevance": "Allows apples-to-apples importance ranking between e.g. SqFt and Bedrooms (caution: still sensitive to collinearity!)."
    },
    {
      "term": "Zero Partial Coefficient",
      "definition": "Condition b_j ≈ 0 despite strong standalone correlation with Y.",
      "relevance": "Signals feature X_j adds zero incremental information once X₂ is already known (e.g., spurious confounder)."
    }
  ],
  "studioMode": "ceteris_paribus",
  "formulas": [
    {
      "name": "Frisch-Waugh-Lovell Partial Slope",
      "equation": "b₁ = Cov(x₁_tilde, y_tilde) / Var(x₁_tilde)",
      "notes": "Where x₁_tilde and y_tilde are residuals after regressing X₁ and Y separately on X₂."
    },
    {
      "name": "Converting Raw Slope to Standardized Beta*",
      "equation": "β*_j = b_j · (s_{X_j} / s_Y)",
      "notes": "Measures how many standard deviations Y moves for a +1 SD shift in X_j (holding others fixed)."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Flat Pricing (Area vs Bedrooms)",
      "title": "Watching Naive Area Slope Drop Once Bedrooms Controls Overlap",
      "detail": "In Topic 0's 8 flats, naive SLR slope on Area alone was ₹5,650/sq ft; once Bedrooms entered MLR, Area slope settled to its true isolated partial rate (~₹4,820/sq ft) while Bedrooms picked up ~₹3.6L per extra room!"
    },
    {
      "location": "Barrackpore Tuition Study",
      "title": "Ranking Study Hours vs Attendance via Standardized Beta*",
      "detail": "Comparing 1.5 raw marks/attendance% against 6.0 raw marks/study-hour looked unbalanced until standardized β* showed Hours (β* ≈ 0.72) and Attendance (β* ≈ 0.30) clearly."
    }
  ],
  "pitfalls": [
    "Thinking raw larger |b_j| always means feature j is more important (ignoring vastly different feature units!).",
    "Assuming a sign flip from positive simple r to negative partial b_j is a software bug rather than suppression / confounding control!",
    "Using standardized β* across highly collinear predictors to pick 'the most important feature' — collinearity makes individual splits arbitrary."
  ],
  "bestPractices": [
    "Always compute Standardized Beta* (or compare effect across 1-IQR / 1-SD changes) when ranking feature importance across mixed units.",
    "Trace before-and-after slope shifts (`b1_SLR` vs `b1_MLR`) whenever adding a new variable to spot confounding.",
    "Do NOT drop b0 when checking standardized β*: centered z-scored predictors automatically yield b0* = 0."
  ],
  "hintPrompt": "Suppose Ice Cream Sales correlate positively with Drowning Deaths in SLR (`b1 > 0`). When Summer Temperature enters the Multiple Regression, what happens to the Ice Cream partial slope `b1`?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why can Study Hours have a smaller raw coefficient (b₁ = 5.2) than Exam_Mock_Score (b₂ = 0.85)? Wait — compare Area (b₁ = 0.05 ₹L/sqft) vs Bedrooms (b₂ = 3.6 ₹L/room). Which has larger impact across a typical 1-SD shift if s_Area = 300 sqft and s_BHK = 0.8 rooms?",
      "options": [
        {
          "label": "A",
          "text": "Area: 0.05×300 = ₹15.0L per 1-SD vs Bedrooms: 3.6×0.8 = ₹2.88L per 1-SD (Area dominates despite tiny raw b₁!)"
        },
        {
          "label": "B",
          "text": "Bedrooms dominates 72× because 3.6 / 0.05 = 72"
        },
        {
          "label": "C",
          "text": "Cannot compare without dropping b0"
        },
        {
          "label": "D",
          "text": "Raw slopes already prove Area doesn't matter"
        }
      ],
      "correct": "A",
      "explanation": "Multiplying raw slope b_j by predictor spread s_{Xj} reveals true real-world contribution per typical sample variation."
    },
    {
      "id": 2,
      "scenario": "According to the Frisch-Waugh-Lovell Theorem, how can you compute partial coefficient b₁ of Y ~ X₁ + X₂ using purely 1-variable Simple Regressions?",
      "options": [
        {
          "label": "A",
          "text": "Regress residualized Y (after removing X₂) onto residualized X₁ (after removing X₂)"
        },
        {
          "label": "B",
          "text": "Divide SLR slope of X₁ by SLR slope of X₂"
        },
        {
          "label": "C",
          "text": "Average the two SLR slopes"
        },
        {
          "label": "D",
          "text": "Multiply X₁ and X₂ first"
        }
      ],
      "correct": "A",
      "explanation": "Partialling out X₂ from both Y and X₁ isolates the exact orthogonal signal captured by b₁ in full OLS."
    }
  ],
  "labFileName": "feature_coefficients_lab.py",
  "teacherNote": "Run the FWL 3-step Python proof right in class — watching a 1-line SLR on residualized columns hit the EXACT 12-decimal partial coefficient b₁ from 3×3 matrix OLS is magic for understanding!"
};

export default function Topic3() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
