import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic3_files/simple_linear_regression_model_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Simple linear regression model",
  "badgeCategory": "Parametric Model • Theoretical Formulation",
  "heroSummary": "The Simple Linear Regression (SLR) model expresses a continuous response Y as a linear function of a single scalar predictor X plus an additive random error term: Y = β0 + β1·X + ε. Knowing the theoretical assumptions separates sound modeling from blind calculation.",
  "kpis": [
    {
      "label": "Population Form",
      "value": "Y = β0 + β1X + ε",
      "sub": "True unknown parameters"
    },
    {
      "label": "Predictor Count",
      "value": "p = 1",
      "sub": "Strictly single input X"
    },
    {
      "label": "LINE Assumptions",
      "value": "4 Pillars",
      "sub": "Linearity, Indep, Normality, Equal Var"
    },
    {
      "label": "Model Class",
      "value": "Parametric",
      "sub": "Linear in parameters β0, β1"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Defines the SLR Model?",
      "body": "SLR posits a true population straight-line trend β0 + β1·X disturbed by random zero-mean shocks ε. Sample data lets us estimate unknown population constants (β0, β1) using sample statistics (b0, b1)."
    },
    {
      "heading": "Why Does 'Linear' Mean Linear in Parameters?",
      "body": "SLR is 'linear' because β0 and β1 enter with power 1 and no products between parameters. Note that transforming X first (e.g., X² or log X) still counts as linear in parameters if written β0 + β1·Z!"
    },
    {
      "heading": "How Do the LINE Assumptions Govern Behavior?",
      "body": "Linearity (correct functional form), Independence (errors uncorrelated across rows), Normality (ε ~ N(0, σ²) for inference), and Equal variance / Homoscedasticity (constant σ² across all X)."
    },
    {
      "heading": "When Does Simple Linear Regression Shine?",
      "body": "As a fast, transparent, interpretable baseline model when a scatter plot reveals one dominant straight-line driver with roughly steady vertical scatter."
    }
  ],
  "metaphors": [
    {
      "icon": "🎼",
      "title": "True Melody (β0 + β1X) vs Hall Static (ε)",
      "text": "The population parameters represent the clean studio score; sample observations record that score with classroom chatter layered over it."
    },
    {
      "icon": "🔭",
      "title": "Estimating Population from Sample",
      "text": "Just as checking 30 mango crates estimates the orchard's yield rate, fitting 30 students' rows estimates β0 and β1 using b0 and b1."
    },
    {
      "icon": "🧱",
      "title": "Four Corner Pillars (LINE)",
      "text": "Linearity, Independence, Normality, Equal variance support hypothesis testing and reliable prediction bands."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Concept",
      "Population Model (True Unknown)",
      "Sample Fitted Model (Estimated)"
    ],
    "rows": [
      [
        "Equation",
        "Y = β0 + β1·X + ε",
        "ŷ = b0 + b1·X  (or  β̂0 + β̂1·X)"
      ],
      [
        "Intercept Symbol",
        "β0 (fixed unknown truth)",
        "b0 (computed from sample data)"
      ],
      [
        "Slope Symbol",
        "β1 (fixed unknown truth)",
        "b1 (computed from sample data)"
      ],
      [
        "Error Term",
        "ε_i (unobserved true noise)",
        "e_i = y_i - ŷ_i (observed residual)"
      ],
      [
        "Mean of Noise",
        "E[ε_i | X] = 0",
        "Sample mean ē = 0 (always with intercept!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Population Parameters (β0, β1)",
      "definition": "True underlying intercept and slope governing the entire population process.",
      "relevance": "Sample estimates (b0, b1) vary slightly from sample to sample around (β0, β1)."
    },
    {
      "term": "Homoscedasticity",
      "definition": "Constant variance of noise ε across all values of predictor X: Var(ε | X) = σ².",
      "relevance": "Required for Gauss-Markov optimality (BLUE) and uniform confidence band width."
    },
    {
      "term": "Parametric Efficiency",
      "definition": "Distilling millions of rows into just two learned scalars (b0, b1).",
      "relevance": "Gives O(1) prediction speed and immunity to overfitting on small datasets."
    },
    {
      "term": "Gauss-Markov Theorem",
      "definition": "Proof that under Linearity, Zero Mean, Independence, and Constant Variance, OLS is the Best Linear Unbiased Estimator (BLUE).",
      "relevance": "Explains why OLS remains the gold standard linear estimator without even requiring Normality for point estimation."
    }
  ],
  "studioMode": "slope_intercept_ols",
  "formulas": [
    {
      "name": "Theoretical Population Model",
      "equation": "Y_i = β0 + β1·X_i + ε_i,   ε_i ~ i.i.d. N(0, σ²)",
      "notes": "Separates deterministic conditional mean β0 + β1·X_i from zero-mean constant-variance error."
    },
    {
      "name": "Variance of Slope Estimator b1",
      "equation": "Var(b1) = σ² / Σ(x_i - x̄)²",
      "notes": "Wider spread in X (larger S_xx) shrinks standard error of slope, making slope estimation sharper!"
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake Sector V IT Survey",
      "title": "Sampling 40 Engineers vs True Population Trend",
      "detail": "Even if all 5,000 engineers follow a true rule Salary = β0 + β1·Exp + ε, a random sample of 40 gives sample estimates (b0, b1). Collecting more diverse experience levels shrinks Var(b1)."
    },
    {
      "location": "Krishnanagar Clay Craft Pricing",
      "title": "Linearity Check Before Fitting",
      "detail": "Sculpture price grows linearly with height (cm) inside medium sizes (15–45 cm), verifying SLR validity inside that domain."
    }
  ],
  "pitfalls": [
    "Confusing population parameters (β0, β1) and true noise ε with sample estimates (b0, b1) and residuals e_i.",
    "Applying straight-line SLR directly to clear exponential or U-shaped curves without checking linearity.",
    "Assuming Normality is needed just to compute b0 and b1 (OLS needs Normality mainly for t/F tests and prediction intervals)."
  ],
  "bestPractices": [
    "Inspect scatter plots and residual plots systematically against the 4 LINE conditions.",
    "Check whether sampling covers a wide range of X to minimize slope uncertainty Var(b1).",
    "Always distinguish sample statistic b1 from true parameter β1 in academic writeups."
  ],
  "hintPrompt": "Notice Var(b1) = σ² / Σ(x_i - x̄)². To estimate how strongly hours affect marks with high precision, should Susmita sample students all studying ~5 hours, or spread evenly from 1 to 10 hours?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Which equation correctly expresses the true theoretical Simple Linear Regression population model?",
      "options": [
        {
          "label": "A",
          "text": "Y = β0 + β1·X + ε"
        },
        {
          "label": "B",
          "text": "Y = β0 + β1·X (with zero error always)"
        },
        {
          "label": "C",
          "text": "Y = β0 + β1·X1 + β2·X2 + ε"
        },
        {
          "label": "D",
          "text": "Y = β0 · (X ^ β1)"
        }
      ],
      "correct": "A",
      "explanation": "The theoretical population SLR model contains intercept β0, single slope β1·X, and additive stochastic error ε."
    },
    {
      "id": 2,
      "scenario": "What does the 'E' in the LINE assumptions of Simple Linear Regression stand for?",
      "options": [
        {
          "label": "A",
          "text": "Equal variance (Homoscedasticity) of errors across all X"
        },
        {
          "label": "B",
          "text": "Equal sample sizes in train and test sets"
        },
        {
          "label": "C",
          "text": "Exponential growth of residuals"
        },
        {
          "label": "D",
          "text": "Exact collinearity between predictors"
        }
      ],
      "correct": "A",
      "explanation": "LINE stands for Linearity, Independence, Normality, and Equal variance (Homoscedasticity)."
    }
  ],
  "labFileName": "simple_linear_regression_model_lab.py",
  "teacherNote": "Have students compare two simulated sample draws from the SAME population β0 + β1X + ε in Python: seeing b0 and b1 wiggle slightly teaches sampling variability concretely."
};

export default function Topic3() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
