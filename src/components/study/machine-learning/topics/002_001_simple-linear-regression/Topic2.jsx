import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic2_files/dependent_and_independent_variables_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Dependent and independent variables",
  "badgeCategory": "Variables & Roles • Feature vs Target",
  "heroSummary": "Every supervised regression model distinguishes between the Independent Variable X (predictor/explanatory input you observe or control) and the Dependent Variable Y (response/outcome being predicted). Swapping their roles produces a completely different mathematical line.",
  "kpis": [
    {
      "label": "X Notation",
      "value": "Independent",
      "sub": "Predictor / Feature / Regressors"
    },
    {
      "label": "Y Notation",
      "value": "Dependent",
      "sub": "Response / Target / Outcome"
    },
    {
      "label": "Directional Rule",
      "value": "X → Y",
      "sub": "Line of Y on X minimizes vertical errors"
    },
    {
      "label": "Asymmetry",
      "value": "b_yx ≠ 1/b_xy",
      "sub": "Regression is NOT symmetric"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are X and Y?",
      "body": "The independent variable X represents known explanatory input plotted on the horizontal axis; the dependent variable Y represents the unknown quantity on the vertical axis whose average value responds to X."
    },
    {
      "heading": "Why Does Direction Matter?",
      "body": "Unlike correlation r(X, Y) = r(Y, X), OLS minimizes vertical errors (y_i - ŷ_i)² in Y. Regressing Price on Area gives a distinct line from regressing Area on Price unless correlation is ±1."
    },
    {
      "heading": "How Do You Identify Each in Word Problems?",
      "body": "Read the problem prompt carefully: in 'Predict Y from X' or 'Effect of X on Y', whatever is being predicted/estimated is always Y, and whatever is supplied beforehand is X."
    },
    {
      "heading": "When Can Variable Roles Reverse?",
      "body": "Depending on the engineering question, the same columns swap roles: a builder predicts Construction Cost (Y) from Floor Area (X), while a buyer on a fixed budget predicts Affordable Floor Area (Y) from Budget (X)."
    }
  ],
  "metaphors": [
    {
      "icon": "🎚️",
      "title": "Gas Stove Knob (X) vs Flame Height (Y)",
      "text": "You turn the regulator knob (independent control X), and the burner flame (dependent response Y) changes accordingly."
    },
    {
      "icon": "💧",
      "title": "Fertilizer Dose (X) vs Paddy Yield (Y)",
      "text": "In Nadia district agriculture trials, fertilizer kg/bigha is chosen by farmers (X) and harvest quintals respond (Y)."
    },
    {
      "icon": "🔁",
      "title": "One-Way Mirror",
      "text": "Correlation lets both variables look equally at each other; regression points errors vertically toward Y alone."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Terminology",
      "Variable X",
      "Variable Y"
    ],
    "rows": [
      [
        "Classical Statistics",
        "Independent / Explanatory Variable",
        "Dependent / Response Variable"
      ],
      [
        "Machine Learning",
        "Input Feature / Attribute",
        "Target / Label / Output"
      ],
      [
        "Econometrics",
        "Regressor / Exogenous Variable",
        "Regressand / Endogenous Variable"
      ],
      [
        "Scatter Plot Axis",
        "Horizontal Axis (Abscissa)",
        "Vertical Axis (Ordinate)"
      ],
      [
        "OLS Error Measured Along",
        "Assumed fixed/known accurately",
        "Vertical deviation (y_i - ŷ_i)²"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Predictor / Feature (X)",
      "definition": "Known numerical attribute supplied to the equation at inference time.",
      "relevance": "Must be measurable BEFORE Y occurs so leakage does not ruin deployment."
    },
    {
      "term": "Response / Target (Y)",
      "definition": "Unknown continuous variable we want to estimate or forecast.",
      "relevance": "Defines both residual error direction and output units."
    },
    {
      "term": "Regression of Y on X",
      "definition": "Standard equation predicting Y from X by minimizing horizontal-free vertical residuals.",
      "relevance": "Always differs algebraically from inverting the regression of X on Y unless r² = 1."
    },
    {
      "term": "Target Leakage",
      "definition": "Accidentally placing a post-outcome measurement inside X during training.",
      "relevance": "Produces fake 99% accuracy offline that fails completely on unseen future inputs."
    }
  ],
  "studioMode": "reg_vs_class",
  "formulas": [
    {
      "name": "Slope of Y on X vs Slope of X on Y",
      "equation": "b_yx = Cov(X,Y) / Var(X)   |   b_xy = Cov(X,Y) / Var(Y)",
      "notes": "Notice denominators differ! Multiplying them gives b_yx · b_xy = r², never 1 (unless |r| = 1)."
    },
    {
      "name": "Asymmetry Check",
      "equation": "r² = b_yx · b_xy   ≤   1",
      "notes": "Proves why simply inverting y = b0 + b1·x algebraically does NOT yield the OLS line of X on Y."
    }
  ],
  "caseStudies": [
    {
      "location": "Haldia Port Logistics",
      "title": "Fuel Burn (Y) from Cargo Weight (X)",
      "detail": "Cargo weight in tonnes is weighed at loading (X) to forecast diesel consumption (Y) before the trip. Using end-of-trip fuel receipt as X to predict cargo would violate operational time ordering."
    },
    {
      "location": "Barrackpore Coaching Batch",
      "title": "Exam Score (Y) from Mock Attendance (X)",
      "detail": "Abhronila models final marks (Y) using mock attendance percentage (X). Checking both b_yx and b_xy confirms why swapping axes gives two distinct lines intersecting only at (x̄, ȳ)."
    }
  ],
  "pitfalls": [
    "Reversing X and Y axes when reading 'Predict A from B' (here A is Y and B is X).",
    "Inverting y = b0 + b1·x to solve for x instead of refitting OLS of X on Y.",
    "Including variables recorded AFTER target Y happens (data leakage)."
  ],
  "bestPractices": [
    "Verify temporal availability: predictor X must always be known prior to predicting Y.",
    "Label scatter axes explicitly with variable names and measurement units.",
    "Check domain logic: ask 'which variable is observed/controlled first, and which responds?'"
  ],
  "hintPrompt": "If correlation r = 0.8 between Height (cm) and Weight (kg), and b_yx = 0.9 kg/cm, what must b_xy (slope of Height on Weight) equal? Remember b_yx · b_xy = r²!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A prompt reads: 'Build a linear regression model to forecast monthly ice-cream sales (₹) from average afternoon temperature (°C).' Identify X and Y.",
      "options": [
        {
          "label": "A",
          "text": "X = Temperature (°C), Y = Monthly Sales (₹)"
        },
        {
          "label": "B",
          "text": "X = Monthly Sales (₹), Y = Temperature (°C)"
        },
        {
          "label": "C",
          "text": "Both are Dependent variables"
        },
        {
          "label": "D",
          "text": "Choice of X and Y does not change OLS residuals"
        }
      ],
      "correct": "A",
      "explanation": "The variable being forecasted (Sales in ₹) is Dependent Y; the explanatory variable (Temperature) is Independent X."
    },
    {
      "id": 2,
      "scenario": "Why does solving y = 10 + 2x for x (x = -5 + 0.5y) usually give a DIFFERENT slope from OLS regression of X on Y?",
      "options": [
        {
          "label": "A",
          "text": "OLS of Y on X minimizes vertical errors in Y, while X on Y minimizes horizontal errors in X"
        },
        {
          "label": "B",
          "text": "Because OLS requires positive intercepts"
        },
        {
          "label": "C",
          "text": "Algebraic inversion only fails when mean is zero"
        },
        {
          "label": "D",
          "text": "Slope signs flip when reversing variables"
        }
      ],
      "correct": "A",
      "explanation": "Only when |r| = 1 (all points collinear) do vertical and horizontal error minimizations yield identical algebraic lines."
    }
  ],
  "labFileName": "dependent_and_independent_variables_lab.py",
  "teacherNote": "Have students physically trace vertical segments (y - ŷ) vs horizontal segments (x - x̂) on the board: seeing the difference makes b_yx · b_xy = r² unforgettable."
};

export default function Topic2() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
