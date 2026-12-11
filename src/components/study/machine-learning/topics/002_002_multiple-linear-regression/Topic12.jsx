import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic12_files/practice_problems_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Practice Problems",
  "badgeCategory": "Challenge Workbook • Diagnostics & Fixes",
  "heroSummary": "Mixed diagnostic engineering problems bridging theory into real debugging: spotting and curing the Dummy Variable Trap, catching collinear twin features via VIF, rejecting spurious noise features via Adjusted R² & BIC, and resolving interaction/non-linear curvature inside Multiple Regression.",
  "kpis": [
    {
      "label": "Challenges",
      "value": "4 Full Audits",
      "sub": "Trap / VIF / Selection / Curve"
    },
    {
      "label": "Core Skill",
      "value": "Model Debugging",
      "sub": "Diagnose -> Fix -> Verify"
    },
    {
      "label": "Validation",
      "value": "Held-Out RMSE",
      "sub": "Beats training metrics"
    },
    {
      "label": "Next Step",
      "value": "Topic 13 Quiz",
      "sub": "130-Q Master Assessment"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Engineering Skills Do MLR Practice Problems Test?",
      "body": "Beyond running `.fit()`, engineers must catch subtle breakage: singular X^T X from all-k dummies, unstable coefficients from duplicate columns, bloated noise models hidden behind high R², and curved interactions missed by purely additive planes."
    },
    {
      "heading": "Why Do Broken MLR Pipelines Often Still Run Silently Without Crashing?",
      "body": "Modern libraries (`lstsq`/SVD) rarely raise exceptions on collinear twins or all-k dummies — instead they silently pick arbitrary minimum-norm weights that confuse stakeholders unless YOU inspect rank, VIF, Adjusted R², and test RMSE!"
    },
    {
      "heading": "How Do You Audit Any MLR Output Systematically?",
      "body": "Run a 5-point check: (1) Design Rank & Dummy drop_first=True, (2) VIF < 5–10 across predictors, (3) Residual Plot & Normality/Variance check, (4) Adjusted R² + BIC parsimony check, and (5) Held-Out Test RMSE & Hidden Extrapolation leverage."
    },
    {
      "heading": "When Do You Choose Linear Transform/Interaction vs Tree/Ensemble Models?",
      "body": "When clean additive + low-order quadratic/interaction planes explain data well (high Adj R², clean residuals), MLR stays supreme for transparency and extrapolation clarity; move to ensembles if complex high-order thresholds dominate."
    }
  ],
  "metaphors": [
    {
      "icon": "🧰",
      "title": "Five-Point Flight Safety Inspection",
      "text": "Pilots never trust a green engine light alone — they run pre-flight checklists covering fuel, flaps, instruments, and limits before takeoff."
    },
    {
      "icon": "🩺",
      "title": "Silent Matrix Warning Signs",
      "text": "SVD keeps the plane airborne smoothly even with duplicate collinear columns, yet the dashboard weights become unreadable until VIF triage fixes root overlap."
    },
    {
      "icon": "⚖️",
      "title": "Parsimony Balance Scale",
      "text": "Every extra feature must drop held-out validation error enough to pay for its added variance — never feed noise for vanity R²."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Broken Pipeline Case",
      "Silent Symptom",
      "Diagnostic Fix"
    ],
    "rows": [
      [
        "Problem 1: All-k City Dummies",
        "Singular X^T X or arbitrary intercept shift",
        "Drop 1 reference category (`k - 1` dummies)"
      ],
      [
        "Problem 2: Twin Features (Area_sqft + Area_approx)",
        "VIF > 50, wild opposing weights (+80/-78)",
        "Drop redundant copy OR apply Ridge regularization"
      ],
      [
        "Problem 3: 6 Random Noise Columns Added",
        "Train R² climbs to 0.99 while Test RMSE jumps",
        "Trim by BIC / Adjusted R² / CV RMSE"
      ],
      [
        "Problem 4: Straight Additive Plane on Curved Data",
        "U-shaped Residuals vs Fitted plot",
        "Include centered polynomial Z² or interaction term X₁·X₂"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pre-Flight MLR Checklist",
      "definition": "Rank check -> VIF audit -> Residuals check -> Adj R²/BIC -> Test RMSE & Leverage h_new.",
      "relevance": "Eliminates silent modeling failures across real datasets."
    },
    {
      "term": "Minimum-Norm Pseudoinverse Masking",
      "definition": "SVD silently picking one arbitrary solution out of infinitely many when exact collinearity exists.",
      "relevance": "Explains why software doesn't always crash on the Dummy Trap while weights still make zero causal sense!"
    },
    {
      "term": "Interaction Improvement Test",
      "definition": "Checking whether ΔAdj R² and F-drop justify adding X₁·X₂ over an additive plane.",
      "relevance": "Confirms differing subgroup slopes formally."
    },
    {
      "term": "Test-Split Honesty",
      "definition": "Evaluating every fix on frozen unseen test points never used during scaling or feature tuning.",
      "relevance": "Gold-standard proof that your fix actually helped."
    }
  ],
  "studioMode": "worked_cases_mlr",
  "formulas": [
    {
      "name": "Comparing Nested Full vs Reduced Models (Partial F-Test)",
      "equation": "F = [ (SSE_red - SSE_full) / (p_full - p_red) ] / [ SSE_full / (n - p_full - 1) ]",
      "notes": "Tests jointly whether keeping q extra columns improves SSE beyond pure noise!"
    },
    {
      "name": "Centering Before Interaction",
      "equation": "Z₁ = X₁ - x̄₁,   Z₂ = X₂ - x̄₂   =>   Include Z₁, Z₂, Z₁·Z₂",
      "notes": "Preserves predictions identically while dropping structural interaction VIF cleanly."
    }
  ],
  "caseStudies": [
    {
      "location": "Howrah Logistics Fleet Audit",
      "title": "Curing 3-Feature Collinearity + Uncovering Route Interaction",
      "detail": "Truck_Weight + Cargo_Weight + Gross_Weight caused exact collinearity (`Gross = Truck + Cargo`). Dropping Gross fixed X^T X singularity; adding `Cargo × Hill_Grade_Flag` cut fuel prediction RMSE by 42%."
    },
    {
      "location": "Barrackpore Capstone Prep",
      "title": "Diagnosing High Train R² (0.98) With Terrible Test Error",
      "detail": "Adding 12 noise indicators to 18 rows produced fake R² = 0.98 yet bombed test data; Backward BIC cleanly recovered the true 2-feature core."
    }
  ],
  "pitfalls": [
    "Celebrating `LinearRegression().fit()` simply because Python raised no RuntimeError (SVD masks exact collinearity silently!).",
    "Adding `X₁·X₂` without checking whether domain reality makes sense or centering X₁, X₂ first.",
    "Tuning features repeatedly on the Test Set directly (overfitting test set -> use K-Fold Validation splits instead!)."
  ],
  "bestPractices": [
    "Keep a reusable diagnostic function checking matrix rank, VIFs, residual spread, Adj R², and unseen RMSE automatically.",
    "Inspect row-level predictions and residuals on extreme test cases before deploying.",
    "Complete `practice_problems_lab.py` end-to-end before entering the 130-question Topic 13 Master Assessment."
  ],
  "hintPrompt": "Why does `numpy.linalg.lstsq` NOT throw `LinAlgError` on `Total = PartA + PartB` alongside PartA and PartB, even though `(X^T X)` has determinant zero?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A colleague builds Fuel_Used ~ Truck_Empty_Kg + Cargo_Kg + Total_Loaded_Kg and sees no error from sklearn `LinearRegression`, yet weights jump erratically. Why?",
      "options": [
        {
          "label": "A",
          "text": "Total = Empty + Cargo creates exact collinearity; sklearn's SVD picks an arbitrary min-norm split silently instead of failing loudly!"
        },
        {
          "label": "B",
          "text": "Fuel must be negative"
        },
        {
          "label": "C",
          "text": "Weights always jump in regression"
        },
        {
          "label": "D",
          "text": "More predictors guarantee higher precision"
        }
      ],
      "correct": "A",
      "explanation": "SVD pseudoinverse handles rank-deficient matrices gracefully mathematically while hiding redundant feature engineering bugs."
    },
    {
      "id": 2,
      "scenario": "When adding 2 interaction/quadratic terms (`p_full = 5` vs `p_red = 3`) across n = 36 rows cuts SSE from 120 down to 60, compute the Partial F-statistic:",
      "options": [
        {
          "label": "A",
          "text": "F = [(120 - 60) / 2] / [60 / (36 - 5 - 1)] = 30 / 2 = 15.0 (strong improvement!)"
        },
        {
          "label": "B",
          "text": "F = 2.0"
        },
        {
          "label": "C",
          "text": "F = 0.5"
        },
        {
          "label": "D",
          "text": "F = 60.0"
        }
      ],
      "correct": "A",
      "explanation": "df_num = 5 - 3 = 2; df_den = 36 - 5 - 1 = 30 -> (60/2)/(60/30) = 30 / 2 = 15.0."
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Have students trace all 4 debugging fixes inside `practice_problems_lab.py` — fixing broken pipelines builds authentic ML engineering confidence!"
};

export default function Topic12() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
