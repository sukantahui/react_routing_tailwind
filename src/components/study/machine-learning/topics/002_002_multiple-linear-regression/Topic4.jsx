import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic4_files/interpreting_coefficients_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Interpreting coefficients",
  "badgeCategory": "Inference • Ceteris Paribus & Hypothesis Tests",
  "heroSummary": "Interpreting a Multiple Linear Regression coefficient requires the disciplined qualifier 'holding all other predictors fixed' (Ceteris Paribus) — alongside checking joint impossibility traps (you cannot vary X₁ while fixing X₁²!), individual t-tests vs global F-tests, and dummy reference baselines.",
  "kpis": [
    {
      "label": "Core Qualifier",
      "value": "Ceteris Paribus",
      "sub": "All other X held constant"
    },
    {
      "label": "Dummy Slope",
      "value": "Shift vs Reference",
      "sub": "Diff from baseline level"
    },
    {
      "label": "Individual Test",
      "value": "t_j = b_j / SE(b_j)",
      "sub": "df = n - p - 1"
    },
    {
      "label": "Joint Test",
      "value": "Global F-Stat",
      "sub": "Tests all slopes = 0"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Ceteris Paribus Rule?",
      "body": "Latin for 'other things being equal', Ceteris Paribus requires saying: 'Holding Area fixed, each additional Bedroom is associated on average with +₹3.6 Lakhs higher price.' Without fixing Area, you accidentally mix larger square footage into bedroom value!"
    },
    {
      "heading": "Why Can Mathematical Terms Violate Naive 'Hold Fixed' Phrasing?",
      "body": "In Price = b0 + b1·Area + b2·Area², you CANNOT vary Area while holding Area² fixed! Similarly, in interaction models Y = b0 + b1·X₁ + b2·X₂ + b3·(X₁·X₂), b1 alone only applies when X₂ = 0!"
    },
    {
      "heading": "How Do We Judge Joint vs Individual Significance?",
      "body": "Use the global F-test (df₁ = p, df₂ = n - p - 1) to ask 'Does the model as a whole beat guessing ȳ?', then examine individual t-tests (t_j = b_j / SE(b_j)) to see which specific features add unique incremental evidence."
    },
    {
      "heading": "When Do We Re-Center Predictors Before Interpreting Intercept b0?",
      "body": "Always when (0, 0, ..., 0) is absurd (e.g., 0 sq ft, 0 bedrooms, ₹0 income). Subtracting representative baselines (say Area - 1000, BHK - 2) makes b0 equal the expected price of a real standard 1000-sq-ft 2BHK flat!"
    }
  ],
  "metaphors": [
    {
      "icon": "🔬",
      "title": "Controlled Lab Dial ('Hold All Else Steady')",
      "text": "To weigh the effect of sugar inside tea, you keep water temperature, tea leaf grams, and milk constant — Ceteris Paribus is statistical lab control."
    },
    {
      "icon": "🔗",
      "title": "Locked Bike Pedals (Polynomial / Interaction Trap)",
      "text": "You cannot press the left pedal down while freezing the right pedal! Never interpret b1 in a polynomial (X + X²) as if X changes while X² freezes."
    },
    {
      "icon": "🏟️",
      "title": "Team Trophy (Global F) vs MVP Awards (Individual t)",
      "text": "Global F asks whether the team won overall (is R² > 0 beyond luck?); t-stats ask which individual player contributed irreplaceable unique goals."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Term Type in Equation",
      "Wrong Interpretation",
      "Accurate Ceteris Paribus Interpretation"
    ],
    "rows": [
      [
        "Continuous X_j (additive)",
        "'X_j raises Y by b_j overall.'",
        "'Holding remaining X's constant, +1 unit in X_j associates on average with b_j change in Y.'"
      ],
      [
        "Dummy Indicator D ∈ {0,1}",
        "'Salt Lake costs b_SL Lakhs.'",
        "'At equal Area & BHK, Salt Lake flats average b_SL Lakhs more/less than the omitted baseline zone.'"
      ],
      [
        "Interaction (X₁ · D)",
        "'b1 is the effect of X₁ everywhere.'",
        "'Slope wrt X₁ equals b1 when D=0, and shifts to (b1 + b3) when D=1.'"
      ],
      [
        "Polynomial (b1·X + b2·X²)",
        "'Holding X² fixed, +1 X shifts Y by b1.'",
        "'Total marginal slope varies with X via calculus derivative: ∂ŷ/∂X = b1 + 2·b2·X.'"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Ceteris Paribus",
      "definition": "Interpretation holding all remaining included covariates strictly fixed.",
      "relevance": "Defines partial effect b_j vs unadjusted simple relationship."
    },
    {
      "term": "Global F-Statistic",
      "definition": "ANOVA ratio MSR / MSE testing H0: β1 = β2 = ... = β_p = 0 simultaneously.",
      "relevance": "Distinguishes genuine multi-feature signal from random noise chance across p features."
    },
    {
      "term": "Partial t-Statistic (t_j)",
      "definition": "b_j / SE(b_j) testing whether removing feature X_j hurts the model given all other predictors are already present.",
      "relevance": "Note: failing to reject H0: β_j = 0 means X_j adds little *new* info beyond existing variables — not necessarily zero relationship alone!"
    },
    {
      "term": "Polynomial Marginal Derivative",
      "definition": "Total rate of change ∂ŷ/∂X = b1 + 2·b2·X when both X and X² appear.",
      "relevance": "Avoids impossible split interpretation between a variable and its own square."
    }
  ],
  "studioMode": "ceteris_paribus",
  "formulas": [
    {
      "name": "Global Model F-Test via R²",
      "equation": "F = [ R² / p ] / [ (1 - R²) / (n - p - 1) ]",
      "notes": "Unlike SLR where F = t², in MLR F tests all p features jointly while individual t_j tests single additions!"
    },
    {
      "name": "Exact Marginal Slope With Quadratic or Interaction Terms",
      "equation": "∂ŷ/∂X₁ = b₁ + 2·b₂·X₁  (quadratic)   |   ∂ŷ/∂X₁ = b₁ + b₃·X₂  (interaction)",
      "notes": "Always evaluate partial derivatives wrt the variable itself rather than freezing X₁² or X₁·X₂."
    }
  ],
  "caseStudies": [
    {
      "location": "New Town vs Barrackpore Housing Valuation",
      "title": "Interpreting Categorical Zone Dummies Properly",
      "detail": "With Barrackpore as baseline, `Is_NewTown = +₹9.4L` does NOT mean an empty plot in New Town costs ₹9.4L — it means comparing two flats of EQUAL Area and EQUAL BHK, New Town commands ₹9.4L higher price than Barrackpore."
    },
    {
      "location": "Kolkata Retail Marketing Desk",
      "title": "Significant Global F Yet Insignificant Individual TV vs Radio t-stats",
      "detail": "When a brand always split TV and Radio budgets 50/50 identically every month, Global F = 94 (p < 0.0001) proved combined media works strongly, even though neither individual t-stat passed 2 due to overlap!"
    }
  ],
  "pitfalls": [
    "Saying 'holding X² fixed, changing X shifts Y by b1' inside polynomial models.",
    "Dropping a feature solely because its p-value > 0.05 without realizing collinearity inflated SE(b_j).",
    "Assuming Ceteris Paribus holds fixed *unmeasured* variables not actually included inside the model!"
  ],
  "bestPractices": [
    "State clearly WHICH variables are being held constant — MLR only holds *included* features constant, not omitted confounders!",
    "Always name the omitted reference level explicitly when stating dummy variable shifts.",
    "For models with interactions or polynomials, evaluate and report concrete numerical examples (e.g., marginal slope at average X₂)."
  ],
  "hintPrompt": "In Salary = 2.0 + 0.50·Exp + 0.80·Is_Masters + 0.25·(Exp · Is_Masters), what is the expected yearly raise for a B.Tech graduate (Is_Masters = 0) vs an M.Tech graduate (Is_Masters = 1)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You fit Price(₹L) = 1.5 + 0.048·Area(sqft) + 3.4·Bedrooms + 8.5·Is_SaltLake (omitted baseline: Barrackpore). Interpret +8.5 cleanly.",
      "options": [
        {
          "label": "A",
          "text": "Comparing flats with equal Area and Bedrooms, Salt Lake flats sell on average for ₹8.5L more than Barrackpore flats"
        },
        {
          "label": "B",
          "text": "Flats in Salt Lake always sell for ₹8.5L total"
        },
        {
          "label": "C",
          "text": "Each bedroom in Salt Lake adds ₹8.5L"
        },
        {
          "label": "D",
          "text": "Area slope jumps to 8.5 in Salt Lake"
        }
      ],
      "correct": "A",
      "explanation": "Additive dummy coefficients represent expected vertical tier difference relative to the reference category holding numeric features fixed."
    },
    {
      "id": 2,
      "scenario": "In y = b0 + b1·Speed + b2·Speed², why is 'holding Speed² fixed, +1 km/h increases y by b1' nonsense?",
      "options": [
        {
          "label": "A",
          "text": "Changing Speed automatically changes Speed², so true marginal effect is ∂ŷ/∂Speed = b1 + 2·b2·Speed"
        },
        {
          "label": "B",
          "text": "Speed² cannot enter linear models"
        },
        {
          "label": "C",
          "text": "Intercept b0 must be zero in quadratics"
        },
        {
          "label": "D",
          "text": "b1 always equals 0"
        }
      ],
      "correct": "A",
      "explanation": "Functional derivatives link X and X²; marginal effect varies cleanly across Speed as b1 + 2·b2·Speed."
    }
  ],
  "labFileName": "interpreting_coefficients_lab.py",
  "teacherNote": "Explicitly remind students: MLR only controls for predictors IN the regression equation (`What you put in, you control for`); omitted confounders stay uncontrolled!"
};

export default function Topic4() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
