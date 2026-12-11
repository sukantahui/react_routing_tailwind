import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic0_files/concept_of_multiple_regression_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Concept of multiple regression",
  "badgeCategory": "Multivariate Foundations • Hyperplane Modeling",
  "heroSummary": "Real outcomes rarely depend on a single cause: flat prices respond to area, bedrooms, and metro distance simultaneously, while exam marks depend on both study hours and attendance. Multiple Linear Regression (MLR) generalizes the straight 2D line into a flat multi-dimensional plane (hyperplane) capturing joint effects cleanly.",
  "kpis": [
    {
      "label": "Predictor Count",
      "value": "p ≥ 2 features",
      "sub": "Joint X₁, X₂, ..., X_p"
    },
    {
      "label": "Geometric Object",
      "value": "Plane / Hyperplane",
      "sub": "Generalizes 2D line"
    },
    {
      "label": "Core Advantage",
      "value": "Controls Confounders",
      "sub": "Separates overlapping signals"
    },
    {
      "label": "Parameters",
      "value": "p + 1 weights",
      "sub": "b0 + b1..bp"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Multiple Linear Regression?",
      "body": "Multiple Linear Regression models a single continuous response Y using two or more explanatory inputs X₁, X₂, ..., X_p jointly via Y = β0 + β1·X₁ + β2·X₂ + ... + β_p·X_p + ε."
    },
    {
      "heading": "Why Does One Feature Often Fail?",
      "body": "In Kolkata, two 1,200 sq ft flats sell at ₹55L and ₹72L because one sits 200m from Dum Dum Metro while the other sits far from transit. Leaving Metro Distance out dumps systematic error straight into residuals; MLR reduces error by bringing those drivers inside the model."
    },
    {
      "heading": "How Does Geometry Expand From Line to Plane?",
      "body": "With p = 1 feature (X₁), OLS fits a 1D straight line in 2D space. With p = 2 features (X₁, X₂), OLS fits a flat tilted 2D plane in 3D space. With p ≥ 3 features, it fits a p-dimensional hyperplane minimizing Σ(y_i - ŷ_i)²."
    },
    {
      "heading": "When Is Multiple Linear Regression Needed?",
      "body": "Whenever residuals from Simple Linear Regression retain structure linked to another measurable attribute, or when business policy needs the isolated effect of X₁ while holding other features X₂, X₃ constant."
    }
  ],
  "metaphors": [
    {
      "icon": "🪁",
      "title": "Tightly Stretched Flat Sheet (2D Plane)",
      "text": "Simple regression strings one taut wire across a room (line); multiple regression stretches a flat glass sheet tilted cleanly across two walls (X₁ and X₂ axes) minimizing vertical string drops."
    },
    {
      "icon": "🎛️",
      "title": "Multi-Slider Sound Equalizer",
      "text": "Instead of adjusting overall volume with a single dial, MLR tunes Bass (X₁), Mid (X₂), and Treble (X₃) simultaneously to match the studio reference track."
    },
    {
      "icon": "🩺",
      "title": "Separating Symptoms From Causes",
      "text": "Looking solely at Study Hours leaves Attendance hidden inside noise; bringing both inputs together shows each factor's net contribution independently."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension",
      "Simple Linear Regression (SLR)",
      "Multiple Linear Regression (MLR)"
    ],
    "rows": [
      [
        "Number of Predictors",
        "Strictly 1 (X)",
        "2 or more (X₁, X₂, ..., X_p)"
      ],
      [
        "Geometric Shape",
        "1D straight line in 2D",
        "2D plane (p=2) or hyperplane (p>=3)"
      ],
      [
        "Total Parameters Fitted",
        "2 (b0, b1)",
        "p + 1 (b0, b1, ..., bp)"
      ],
      [
        "Risk of Omitted Confounding",
        "High — ignores companion drivers",
        "Reduced — controls measured confounders"
      ],
      [
        "Coefficient Meaning",
        "Total marginal slope of X",
        "Partial slope holding other X's fixed"
      ],
      [
        "Model Comparison Metric",
        "R², RMSE",
        "Adjusted R², Test RMSE, AIC/BIC, VIF"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hyperplane",
      "definition": "Flat (p)-dimensional affine subspace minimizing vertical squared residuals across p predictors.",
      "relevance": "Direct higher-dimensional generalization of the 2D regression line."
    },
    {
      "term": "Omitted Variable Reduction",
      "definition": "Moving systematic error variance out of residual ε into explicit explanatory predictors X₂, X₃.",
      "relevance": "Shrinks prediction RMSE and cleans up omitted bias."
    },
    {
      "term": "Multivariate vs Multiple Regression",
      "definition": "Multiple regression predicts ONE continuous target Y from MANY X's; Multivariate regression predicts MULTIPLE targets (Y₁, Y₂) simultaneously.",
      "relevance": "Crucial terminology distinction tested frequently in viva exams."
    },
    {
      "term": "Parsimony Principle",
      "definition": "Preferring the simplest feature subset that achieves high predictive accuracy without noisy redundant variables.",
      "relevance": "Prevents overfitting when p grows large relative to n."
    }
  ],
  "studioMode": "hyperplane_intro",
  "formulas": [
    {
      "name": "Multiple Linear Regression Objective",
      "equation": "min_{b0..bp}  Σ_{i=1..n} [ y_i - (b0 + b1·x_{i1} + ... + bp·x_{ip}) ]²",
      "notes": "Identical OLS squared-error principle extended across all p+1 weights simultaneously."
    },
    {
      "name": "Residual Variance Degrees of Freedom",
      "equation": "s_e² = SSE / (n - p - 1)",
      "notes": "Notice denominator shifts from (n - 2) in SLR to (n - p - 1) because p slopes + 1 intercept are fitted!"
    }
  ],
  "caseStudies": [
    {
      "location": "New Town & Barrackpore Property Desk",
      "title": "Why Adding Bedrooms (BHK) Shrinks Valuation Error",
      "detail": "At an identical 1,200 sq ft, a thoughtfully partitioned 3 BHK commands roughly ₹4–5L more than a cramped 2 BHK. Moving from SLR (Area only) to MLR (Area + BHK) cut sample valuation RMSE by over 35%."
    },
    {
      "location": "Coder & AccoTax Placement Benchmarking",
      "title": "Combining Coding Lab Score + Attendance %",
      "detail": "Sukanta Hui showed Mamata and Debangshu how combining project hours AND mock attendance dropped mark prediction error below 1.2 marks compared to 4.5 marks using hours alone."
    }
  ],
  "pitfalls": [
    "Calling Multiple Linear Regression 'Multivariate Regression' when predicting only ONE target Y.",
    "Adding 15 noisy columns on a tiny 20-row dataset (p approaching n leads to severe overfitting).",
    "Assuming each coefficient stays identical to its standalone Simple Linear Regression slope!"
  ],
  "bestPractices": [
    "Always benchmark Multiple Regression RMSE against the simpler 1-feature SLR baseline first.",
    "Maintain adequate sample-to-feature ratio (typically n >= 10·p to 15·p for stable estimates).",
    "Check both Added Value (Adjusted R² / Test RMSE drop) and Collinearity (VIF) whenever adding predictors."
  ],
  "hintPrompt": "Suppose you have n = 10 training flats and throw p = 9 random independent noise features plus an intercept (10 parameters total) into OLS. What happens to training R², and what happens on unseen test flats?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "How many total parameters (weights including intercept) are learned when fitting Multiple Linear Regression with p = 4 predictors?",
      "options": [
        {
          "label": "A",
          "text": "5 parameters (b0, b1, b2, b3, b4)"
        },
        {
          "label": "B",
          "text": "4 parameters (b1, b2, b3, b4)"
        },
        {
          "label": "C",
          "text": "8 parameters"
        },
        {
          "label": "D",
          "text": "2 parameters"
        }
      ],
      "correct": "A",
      "explanation": "Every MLR fit estimates p feature slopes plus 1 intercept b0 = p + 1 parameters."
    },
    {
      "id": 2,
      "scenario": "What distinguishes 'Multiple Regression' from 'Multivariate Regression' in statistical terminology?",
      "options": [
        {
          "label": "A",
          "text": "Multiple regression has many predictors X predicting 1 target Y; Multivariate predicts >= 2 target Y variables together"
        },
        {
          "label": "B",
          "text": "Multiple regression uses nonlinear splines"
        },
        {
          "label": "C",
          "text": "Multivariate regression uses 1 predictor X"
        },
        {
          "label": "D",
          "text": "They are forbidden together"
        }
      ],
      "correct": "A",
      "explanation": "Count refers to inputs ('multiple predictors') vs outputs ('multivariate responses')."
    }
  ],
  "labFileName": "concept_of_multiple_regression_lab.py",
  "teacherNote": "Clarify the classic viva trap early: Multiple Linear Regression = Many X's, ONE Y. Multivariate Regression = Multiple Y's!"
};

export default function Topic0() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
