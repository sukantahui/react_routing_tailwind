import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic17_files/practice_problems_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import questions from "./topic17_files/topic17_questions.js";

const TOPIC_DATA = {
  "topicIndex": 17,
  "title": "Practice Problems",
  "badgeCategory": "Challenge Sets • Multi-Scenario Verification",
  "heroSummary": "Capstone self-practice workbook mixing real West Bengal domain challenges: debugging broken fits, checking residual heteroscedasticity, transforming curved data via log/sqrt predictors, and cross-checking 5 multi-concept problems in Python.",
  "kpis": [
    {
      "label": "Problem Sets",
      "value": "5 Challenges",
      "sub": "Diagnostic + Transform + Debug"
    },
    {
      "label": "Skills Tested",
      "value": "End-to-End",
      "sub": "Modeling -> Audit -> Fix"
    },
    {
      "label": "Linearization",
      "value": "log(X) / X²",
      "sub": "Linear in parameters trick"
    },
    {
      "label": "Readiness Goal",
      "value": "Exam + Project",
      "sub": "Bridge into Topic 18 Quiz"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Distinguishes Practice Problems from Numerical Drills?",
      "body": "Practice problems combine calculation WITH judgment calls: spotting when an outlier ruined an OLS slope, choosing between y ~ x and y ~ ln(x), checking train-vs-test RMSE, and catching conceptual paradoxes."
    },
    {
      "heading": "Why Is Linearizing Curved Data an Essential Skill?",
      "body": "Often real data bends gently (like electricity use vs AC tonnage or stopping distance vs speed²). Applying z = x² or z = ln(x) lets Simple Linear Regression solve curved physics and economics accurately!"
    },
    {
      "heading": "How Do You Audit a Colleague's Suspect Regression Output?",
      "body": "Check 5 vital signs: (1) Σe_i = 0, (2) centroid match, (3) test R² vs train R², (4) scatter + residual shape, and (5) high-leverage point sensitivity (`with` vs `without` suspect row)."
    },
    {
      "heading": "When Should You Switch from SLR to Multiple Linear Regression?",
      "body": "Whenever residuals correlate strongly with an obvious missing second factor (e.g., Flat Price residuals correlate with Floor Number or Metro Distance) and train/test RMSE stays unacceptably wide."
    }
  ],
  "metaphors": [
    {
      "icon": "🔧",
      "title": "Diagnostic Garage Checklist",
      "text": "Mechanics never stop at reading dashboard warning lights (R²); they open the hood (residuals, leverage sensitivity, non-linear transforms) to fix root causes."
    },
    {
      "icon": "👓",
      "title": "Feature Lens Transform (X² or ln X)",
      "text": "Wearing logarithmic or quadratic glasses bends a curved hill into a straight ramp that Simple Linear Regression climbs cleanly!"
    },
    {
      "icon": "🛡️",
      "title": "Leave-One-Out Robustness Check",
      "text": "Dropping one extreme point and seeing the slope flip from +2.5 to -0.8 warns immediately that your trend rested on one fragile observation."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Challenge Scenario",
      "Symptom Observed",
      "Correct Remedy"
    ],
    "rows": [
      [
        "Braking Distance vs Speed",
        "Residuals curve strongly in U-shape on y ~ x",
        "Transform predictor: fit Distance ~ Speed² (physics v²!)"
      ],
      [
        "Single Typo Data Entry",
        "One extreme corner row inflates slope 3×",
        "Run leave-one-out check; audit source log & fix/clean typo"
      ],
      [
        "Negative Extrapolated Bill",
        "Model trained on 200–800 kWh predicts -₹40 at 10 kWh",
        "Restrict to interpolation range or verify tariff intercept"
      ],
      [
        "Negative Test R²",
        "Model fits training points well but bombs test split",
        "Spot overfitting / regime shift or missing key predictors"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Linearization (Basis Transform)",
      "definition": "Transforming predictor X → g(X) (like X², sqrt(X), ln(X)) before fitting y = b0 + b1·g(X).",
      "relevance": "Retains exact closed-form SLR machinery while modeling smooth curves."
    },
    {
      "term": "Leave-One-Out Sensitivity Check",
      "definition": "Refitting (b0, b1) after omitting one suspicious extreme point to gauge stability.",
      "relevance": "Core safeguard against misleading high-leverage correlations."
    },
    {
      "term": "Out-of-Sample Test R²",
      "definition": "1 - SSE_test / Σ(y_test - ȳ_train)² (or ȳ_test) on held-out unseen records.",
      "relevance": "Can turn negative when linear trend breaks down out of sample."
    },
    {
      "term": "Bridge to Multiple Regression",
      "definition": "Extending ŷ = b0 + b1·X1 to ŷ = b0 + b1·X1 + b2·X2 + ... when one predictor leaves structured residual variance.",
      "relevance": "Natural next module (`002_002_multiple-linear-regression`) after mastering SLR."
    }
  ],
  "studioMode": "numerical_practice_slr",
  "formulas": [
    {
      "name": "Physics-Informed Quadratic Basis in SLR",
      "equation": "ŷ = b0 + b1 · (X²)     [still strictly 2-parameter linear in (b0, b1)!]",
      "notes": "Slashes braking-distance SSE dramatically compared to raw Distance ~ Speed."
    },
    {
      "name": "Percentage / Power Law Linearization",
      "equation": "ln(Y) = b0 + b1 · ln(X)   =>   Y ≈ e^{b0} · X^{b1}",
      "notes": "Lets straight-line OLS estimate power laws cleanly in log-log coordinates!"
    }
  ],
  "caseStudies": [
    {
      "location": "Howrah Highway Safety Lab",
      "title": "Linearizing Braking Distance (Speed²) in SLR",
      "detail": "At speeds 20–100 km/h, straight Distance ~ Speed left clear U-residuals (RMSE 5.8 m). Fitting Distance ~ Speed² dropped RMSE under 0.6 m using identical 2-parameter OLS!"
    },
    {
      "location": "Barrackpore Tuition Performance Challenge",
      "title": "Leave-One-Out Audit on Suspected Data Corruption",
      "detail": "Removing one corrupted row (Exp=15 yrs, Salary=₹2.1L instead of ₹12.1L) flipped a near-flat broken slope back to true ₹0.82L/year market progression."
    }
  ],
  "pitfalls": [
    "Thinking 'Simple Linear Regression can ONLY ever model straight X vs Y plots' and missing trivial g(X) transforms like X² or ln(X).",
    "Automatically deleting every unusual point without verifying whether it is a data-entry typo vs a genuine high-value observation.",
    "Evaluating model RMSE on transformed ln(Y) directly against raw-₹ RMSE without back-transforming!"
  ],
  "bestPractices": [
    "Test physics/domain transforms (X², sqrt(X), ln(X)) whenever residual plots show smooth monotone curves.",
    "Run leave-one-out checks on extreme max(X)/min(X) boundary observations.",
    "Always inspect out-of-sample test RMSE alongside training metrics before certifying any model."
  ],
  "hintPrompt": "Suppose kinetic braking distance follows E_k = ½mv² ∝ Speed². Why does fitting Distance = b0 + b1·(Speed²) STILL count as Linear Regression while cutting U-shaped residuals to nearly zero?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You fit y ~ x on curved physical data and observe negative residuals at x=50 and positive residuals at x=20 and x=100 (U-shape). Which SLR fix works without leaving linear regression?",
      "options": [
        {
          "label": "A",
          "text": "Transform predictor z = x² (or ln x depending on curve direction) and fit y ~ z"
        },
        {
          "label": "B",
          "text": "Lower the learning rate of Gradient Descent"
        },
        {
          "label": "C",
          "text": "Drop the intercept b0"
        },
        {
          "label": "D",
          "text": "Double sample weight on middle points"
        }
      ],
      "correct": "A",
      "explanation": "A U-shaped residual against X indicates missing curvature; replacing or adding basis transforms linearizes the curve cleanly."
    },
    {
      "id": 2,
      "scenario": "Leaving out ONE observation caused slope b1 to jump from +0.15 to +0.92. What did you just uncover?",
      "options": [
        {
          "label": "A",
          "text": "That single point is a high-leverage influential point (likely outlier or regime shift) dominating the fit"
        },
        {
          "label": "B",
          "text": "OLS formulas break on even sample sizes"
        },
        {
          "label": "C",
          "text": "R² must have exceeded 1.0"
        },
        {
          "label": "D",
          "text": "The residual sum wasn't zero"
        }
      ],
      "correct": "A",
      "explanation": "Wild parameter swings when removing a single row reveal high-Cook's-Distance leverage dominance needing domain inspection."
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Challenge students to complete all 5 practice scenarios in `practice_problems_lab.py` before unlocking the 180-question Topic 18 Master Quiz!"
};

export default function Topic17() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
