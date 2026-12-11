import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic1_files/multiple_independent_variables_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Multiple independent variables",
  "badgeCategory": "Design Matrix • Feature Space & Encoding",
  "heroSummary": "Expanding from a single column x to a Design Matrix X = [1, X₁, X₂, ..., X_p] lets regression mix continuous metrics, discrete counts, polynomial basis features, and binary categorical dummy flags — provided categoricals use k-1 encoding to avoid the Dummy Variable Trap.",
  "kpis": [
    {
      "label": "Design Matrix X",
      "value": "n × (p + 1)",
      "sub": "Intercept 1s + p feature columns"
    },
    {
      "label": "Feature Types",
      "value": "Num + Dummy",
      "sub": "Continuous, discrete, one-hot"
    },
    {
      "label": "Dummy Rule",
      "value": "k - 1 Columns",
      "sub": "Avoids Dummy Variable Trap"
    },
    {
      "label": "Scale Sensitivity",
      "value": "Coefficients Vary",
      "sub": "Predictions stay invariant"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Belongs Inside Independent Variables X₁..X_p?",
      "body": "Predictors can include continuous measurements (Area sq ft, Ad Spend ₹), integer counts (Bedrooms, Past Projects), transformed basis features (Area²), interactions (Hours × Attendance), and binary 0/1 indicator columns for categories like Locality."
    },
    {
      "heading": "Why Must Categories Avoid Raw Integer Label Encoding (0, 1, 2)?",
      "body": "Encoding Kolkata Zones as {0:'Howrah', 1:'Salt Lake', 2:'New Town'} tells the plane New Town is worth twice Salt Lake! Instead, use binary dummy (one-hot) indicators shifting baseline levels cleanly per zone."
    },
    {
      "heading": "How Does the Dummy Variable Trap Occur?",
      "body": "If a categorical variable has 3 levels and you keep ALL 3 binary columns (D₁, D₂, D₃) PLUS the intercept column of 1s, then D₁ + D₂ + D₃ = 1 identically everywhere — creating exact multicollinearity and singular X^T X!"
    },
    {
      "heading": "When Do You Include Interaction Terms (X₁ · X₂)?",
      "body": "Whenever the marginal impact of X₁ changes depending on X₂ (e.g., extra bedrooms add ₹5L in Salt Lake vs ₹2.5L in outer suburbs), multiply them as a new predictor column X₃ = X₁ · X₂."
    }
  ],
  "metaphors": [
    {
      "icon": "🧱",
      "title": "Design Matrix Bricks (n × (p+1))",
      "text": "Stacking row after row creates a neat ledger grid: column 0 is an all-1 pillar holding up baseline b0, and columns 1..p hold each predictor."
    },
    {
      "icon": "🎛️",
      "title": "Light Switches With One 'Default Off' Room",
      "text": "With 3 neighborhoods, keeping 2 switches handles everything: both switches OFF = baseline zone; Flip Switch A = Zone A shift; Flip Switch B = Zone B shift. Adding a 3rd switch creates redundancy!"
    },
    {
      "icon": "🔗",
      "title": "Synergy Wire (X₁ × X₂)",
      "text": "Coffee and Sugar separately give modest boost, but multiplying them captures synergy when having BOTH together multiplies satisfaction."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Feature Type",
      "Example",
      "How Entered in MLR Design Matrix X"
    ],
    "rows": [
      [
        "Continuous",
        "Area (sq ft), Ad Spend (₹k)",
        "Entered directly or z-standardized"
      ],
      [
        "Discrete Count",
        "Number of Bedrooms (2, 3, 4)",
        "Entered numerically if approximately linear per bedroom"
      ],
      [
        "Nominal Category (k levels)",
        "City Tier: {Barrackpore, Salt Lake, New Town}",
        "k - 1 binary {0, 1} dummy flags (`drop_first=True`)"
      ],
      [
        "Polynomial Curvature",
        "Speed + Speed²",
        "Two columns [X₁, X₁²] in X (still linear in β!)"
      ],
      [
        "Interaction Effect",
        "Hours × Coaching_Flag",
        "Product column X₁·X₂ altering slope across groups"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Design Matrix (X)",
      "definition": "Matrix of dimensions n × (p + 1) whose first column is all 1s followed by p predictor columns.",
      "relevance": "Canonical algebraic data layout powering OLS matrix math."
    },
    {
      "term": "Reference Category (Baseline Level)",
      "definition": "The single dropped categorical level whose dummy indicator is omitted (all remaining dummies = 0).",
      "relevance": "Absorbed directly into intercept b0; other dummy slopes measure difference relative to this baseline."
    },
    {
      "term": "Dummy Variable Trap",
      "definition": "Exact linear dependence created by keeping all k one-hot indicators alongside an intercept column of 1s.",
      "relevance": "Triggers singular matrix errors unless `drop_first=True` or intercept is omitted."
    },
    {
      "term": "Interaction Feature (X₁ · X₂)",
      "definition": "Product of two predictors allowing the slope of X₁ to vary linearly with X₂.",
      "relevance": "Breaks rigid 'parallel planes' restriction when synergies exist."
    }
  ],
  "studioMode": "hyperplane_intro",
  "formulas": [
    {
      "name": "One-Hot Reference Encoding Identity (k = 3 levels)",
      "equation": "D_SaltLake + D_NewTown + D_Barrackpore = 1   =>   Drop 1 column!",
      "notes": "With Barrackpore as reference (0, 0), Salt Lake flat shifts prediction by +b_SaltLake; New Town shifts by +b_NewTown."
    },
    {
      "name": "Interaction Model Slope Expansion",
      "equation": "ŷ = b0 + b1·X₁ + b2·D + b3·(X₁·D)   =>   Slope(D=1) = b1 + b3",
      "notes": "Group D=0 sees slope b1; group D=1 sees shifted slope b1 + b3!"
    }
  ],
  "caseStudies": [
    {
      "location": "North 24 Parganas Housing Index",
      "title": "Encoding 3 Zones Safely Without the Dummy Trap",
      "detail": "Abhronila kept `Area_sqft` + `Is_SaltLake` + `Is_NewTown` (with Barrackpore as reference baseline) cleanly using `k - 1 = 2` dummies, yielding full-rank matrix inversion and clean zone differentials (+₹14.5L Salt Lake, +₹11.2L New Town)."
    },
    {
      "location": "Student Marks Interaction Study",
      "title": "Modeling Coaching Support × Study Hours",
      "detail": "Including `Hours × Attended_Mock` revealed each self-study hour yielded +7.4 marks when paired with mock reviews vs +5.2 marks without mock feedback."
    }
  ],
  "pitfalls": [
    "Leaving all k one-hot columns in OLS with an intercept (`Dummy Variable Trap`)!",
    "Label-encoding nominal categories as 0, 1, 2 inside linear regression instead of dummy flags.",
    "Passing unaligned feature units to distance-based regularizers (Ridge/Lasso) without standardizing predictors."
  ],
  "bestPractices": [
    "Always pass `drop_first=True` when generating dummy variables for OLS regression.",
    "Name dummy columns explicitly as `Is_Category` (e.g., `Is_Metro_Near`) so 0 vs 1 interpretation stays effortless.",
    "Inspect matrix rank / determinant or VIF before fitting to catch accidental duplicate/redundant columns (like storing BOTH Area in sq ft AND Area in sq metres)."
  ],
  "hintPrompt": "Suppose someone stores BOTH `Price_in_INR`? No — suppose they store BOTH `Total_Area_sqft` AND `Total_Area_sqm` (= 0.0929 × sqft) as X₁ and X₂ in MLR. What happens to X^T X?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A realtor wants to include a 4-city category {'Barrackpore', 'Kolkata', 'Howrah', 'Siliguri'} inside an OLS equation with an intercept b0. How many dummy columns should be kept?",
      "options": [
        {
          "label": "A",
          "text": "3 dummy columns (k - 1), leaving 1 city as the omitted reference baseline"
        },
        {
          "label": "B",
          "text": "4 dummy columns plus intercept"
        },
        {
          "label": "C",
          "text": "1 integer column {1, 2, 3, 4}"
        },
        {
          "label": "D",
          "text": "8 columns"
        }
      ],
      "correct": "A",
      "explanation": "Keeping k - 1 = 3 dummies prevents exact linear identity D₁+D₂+D₃+D₄ = 1 against the all-1 intercept column."
    },
    {
      "id": 2,
      "scenario": "Why does adding X₃ = Area_sqft × Is_Metro_Near allow different price-per-sq-ft slopes near vs far from Metro stations?",
      "options": [
        {
          "label": "A",
          "text": "When Is_Metro_Near = 1, effective Area slope becomes (b1 + b3) instead of b1"
        },
        {
          "label": "B",
          "text": "It deletes non-metro points"
        },
        {
          "label": "C",
          "text": "It turns OLS into classification"
        },
        {
          "label": "D",
          "text": "It enforces intercept equal to zero"
        }
      ],
      "correct": "A",
      "explanation": "Interaction terms multiply the categorical switch with continuous X₁, shifting slope dynamically between subgroups."
    }
  ],
  "labFileName": "multiple_independent_variables_lab.py",
  "teacherNote": "Demonstrate the Dummy Variable Trap concretely in Python by creating X with all 3 locality columns + intercept 1: watching `det(X^T X) = 0` turns abstract linear algebra into instant intuition."
};

export default function Topic1() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
