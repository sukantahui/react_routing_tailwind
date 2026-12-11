import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic0_files/meaning_of_regression_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Meaning of regression",
  "badgeCategory": "Supervised Learning • Continuous Modeling",
  "heroSummary": "Regression is the statistical and machine learning framework for modeling how the expected value of a continuous outcome variable Y changes as one or more input predictors X vary, enabling quantified forecasting and structural insight.",
  "kpis": [
    {
      "label": "Target Nature",
      "value": "Continuous",
      "sub": "Real-valued numbers (₹, marks, kg)"
    },
    {
      "label": "Core Question",
      "value": "E[Y | X = x]",
      "sub": "Conditional expected outcome"
    },
    {
      "label": "Originator",
      "value": "Galton (1886)",
      "sub": "Regression toward the mean"
    },
    {
      "label": "Primary Output",
      "value": "Point + Trend",
      "sub": "Slope & baseline estimation"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What is Regression?",
      "body": "Regression estimates a functional mapping f(X) that approximates a continuous response Y plus irreducible noise ε. Rather than sorting inputs into discrete labels, it outputs a numerical quantity on an ordered scale."
    },
    {
      "heading": "Why Do We Need Regression?",
      "body": "Decision makers rarely want only 'high' or 'low'. A Salt Lake HR lead asks 'What salary offer in ₹ matches 5 years experience?' and a Hooghly retailer asks 'How many ₹ in sales follow ₹40,000 ad spend?' Regression answers 'how much'."
    },
    {
      "heading": "How Does Regression Work?",
      "body": "Given paired historical observations (x_1, y_1), ..., (x_n, y_n), regression selects parameters (such as slope and intercept) that minimize aggregate prediction error across all records."
    },
    {
      "heading": "When Should You Use Regression?",
      "body": "Apply regression whenever the target variable Y lies on an interval or ratio scale (price, electricity load, exam score, delivery time) and historical paired inputs show a measurable empirical relationship."
    }
  ],
  "metaphors": [
    {
      "icon": "🧭",
      "title": "Compass Needle Through Fog",
      "text": "Individual data points wobble because of unmeasured day-to-day noise; the regression curve extracts the steady magnetic direction underneath."
    },
    {
      "icon": "📏",
      "title": "Tailor's Measuring Tape",
      "text": "Classification tells whether a shirt is Medium or Large; regression gives the exact chest measurement in centimetres for a custom fit."
    },
    {
      "icon": "⛵",
      "title": "Hooghly River Current vs Ripples",
      "text": "Surface ripples are random residuals ε, whereas the downstream river current f(X) governs average boat speed."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Aspect",
      "Simple Average (Baseline)",
      "Correlation (r)",
      "Regression Modeling (f(X))"
    ],
    "rows": [
      [
        "Uses Input X?",
        "No — predicts overall mean ȳ",
        "Symmetric between X and Y",
        "Yes — directional X → Y"
      ],
      [
        "Predicts Exact Value?",
        "Same constant for every case",
        "No — unitless strength only (-1 to +1)",
        "Yes — outputs Y in original units"
      ],
      [
        "Answers 'How much Y per unit X'?",
        "No",
        "No",
        "Yes — via slope coefficient"
      ],
      [
        "Typical Example",
        "Mean salary across all staff",
        "Link between hours & marks (r=0.91)",
        "Marks = 24.5 + 8.4 × Hours"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Conditional Expectation E[Y | X]",
      "definition": "The average value of response Y among all cases sharing a specific predictor value X = x.",
      "relevance": "Formalizes the ideal smooth trend line regression attempts to recover."
    },
    {
      "term": "Regression Toward the Mean",
      "definition": "Francis Galton's finding that extreme parent heights tend to produce children closer to the population average.",
      "relevance": "Gave the entire field of statistical regression its historical name."
    },
    {
      "term": "Deterministic Signal f(X)",
      "definition": "The systematic mathematical rule capturing how X shifts Y before random disturbance is added.",
      "relevance": "Separates learnable pattern from sample-specific fluctuations."
    },
    {
      "term": "Stochastic Error Term (ε)",
      "definition": "Unobserved variation caused by omitted factors, measurement rounding, or natural randomness.",
      "relevance": "Explains why real points scatter around the regression line instead of sitting on it."
    }
  ],
  "studioMode": "reg_vs_class",
  "formulas": [
    {
      "name": "General Signal-Plus-Noise Model",
      "equation": "Y = f(X) + ε",
      "notes": "Every observed target combines a structured signal f(X) with random noise ε having E[ε | X] = 0."
    },
    {
      "name": "Naive Mean Baseline vs Regression Gain",
      "equation": "TSS = Σ(y_i - ȳ)²  →  SSE = Σ(y_i - ŷ_i)²",
      "notes": "Regression earns its keep by reducing total squared variance TSS down to residual squared error SSE."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Analytics (Sukanta Hui)",
      "title": "Estimating Expected Test Marks from Weekly Study Hours",
      "detail": "Students Mamata, Mahima, Susmita, Abhronila, and Swadeep logged 2 to 9 weekly self-study hours. Rather than labeling students 'Pass/Fail', Sukanta Hui modeled exact expected scores (38 to 91 marks) to target remedial sessions."
    },
    {
      "location": "Howrah & Kolkata Retail Billing",
      "title": "Forecasting Daily Electricity Bill (₹) from Machine Runtime",
      "detail": "A small printing unit predicts monthly WBSEDCL billing in ₹ directly from press operating hours, replacing rough guesses with quantified rupee projections."
    }
  ],
  "pitfalls": [
    "Assuming regression automatically establishes cause-and-effect rather than statistical association.",
    "Feeding encoded ID numbers (like Roll No. 101, 102) as continuous regression targets.",
    "Evaluating a continuous regression model with classification accuracy instead of error metrics."
  ],
  "bestPractices": [
    "Plot Y against X first so you visually confirm whether a trend exists before fitting equations.",
    "Always state target units (₹, marks, sq ft, lakhs) alongside every model summary.",
    "Compare your model error against the simple mean-prediction baseline ȳ."
  ],
  "hintPrompt": "Suppose an IT recruiter only tells Debangshu his skill score is 'Good'. Why is regression more actionable if HR instead estimates expected starting salary = ₹4.2L + ₹0.65L × Project_Score?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Tuhina wants to predict the exact closing market price (in ₹) of used laptops from their age in months. What task is this?",
      "options": [
        {
          "label": "A",
          "text": "Regression, because price in ₹ is a continuous numerical quantity"
        },
        {
          "label": "B",
          "text": "Binary classification, because laptops are either expensive or cheap"
        },
        {
          "label": "C",
          "text": "Clustering, because no target column exists"
        },
        {
          "label": "D",
          "text": "Dimensionality reduction"
        }
      ],
      "correct": "A",
      "explanation": "Price in ₹ varies continuously on an ordered ratio scale, making regression the exact supervised formulation."
    },
    {
      "id": 2,
      "scenario": "Why do two students studying 6 hours a week sometimes score 74 and 79 marks rather than an identical number?",
      "options": [
        {
          "label": "A",
          "text": "The random disturbance term ε captures differences beyond study hours"
        },
        {
          "label": "B",
          "text": "Regression equations are invalid unless every point lies on the line"
        },
        {
          "label": "C",
          "text": "Continuous targets cannot have repeat X values"
        },
        {
          "label": "D",
          "text": "The intercept changes randomly for each student"
        }
      ],
      "correct": "A",
      "explanation": "Regression estimates the conditional expectation E[Y | X]; individual instances vary around that trend due to ε."
    }
  ],
  "labFileName": "meaning_of_regression_lab.py",
  "teacherNote": "Encourage learners in class to ask two questions for every dataset: 'What exact unit is Y measured in?' and 'Does knowing X genuinely reduce uncertainty compared to guessing the class average ȳ?'"
};

export default function Topic0() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
