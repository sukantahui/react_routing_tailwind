import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic11_files/interpreting_regression_coefficients_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Interpreting regression coefficients",
  "badgeCategory": "Communication • Causal vs Associative Rigor",
  "heroSummary": "Calculating numbers in Python is only half the job; translating b0, b1, t-stats, and R² into crisp, scientifically honest domain statements — never confusing statistical association with causation — defines strong data science communication.",
  "kpis": [
    {
      "label": "Slope Template",
      "value": "On average, +1 X...",
      "sub": "Associated with b1 change in Y"
    },
    {
      "label": "Intercept Check",
      "value": "Domain Plausibility",
      "sub": "Does X = 0 actually exist?"
    },
    {
      "label": "t-Statistic",
      "value": "b1 / SE(b1)",
      "sub": "Signal-to-uncertainty ratio"
    },
    {
      "label": "Causal Caution",
      "value": "r ≠ Causation",
      "sub": "Watch omitted confounders!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes a Coefficient Interpretation Accurate?",
      "body": "Always include four elements: (1) 'On average / expected' (never deterministic guarantee for a single person), (2) unit change in X, (3) exact direction and units of Y, and (4) associative phrasing ('is associated with') unless data comes from a randomized experiment."
    },
    {
      "heading": "Why Is Overclaiming Causality Hazardous?",
      "body": "In Kolkata, ice cream sales correlate strongly with AC repairs (both driven by May summer heat). Acting on 'eating ice cream breaks air conditioners' leads to disastrous business policy!"
    },
    {
      "heading": "How Do You Judge Coefficient Reliability?",
      "body": "Inspect SE(b1), the t-statistic t = b1 / SE(b1), and the p-value or 95% Confidence Interval [b1 ± t*·SE(b1)]. If the 95% CI spans zero (e.g. [-0.4, +1.8]), the trend could simply be random sampling luck."
    },
    {
      "heading": "When Should You Reframe Intercept or Rescale Predictors?",
      "body": "Whenever X is never zero (e.g., SqFt = 0 or Year = 0), replace raw interpretation with a centered statement at x̄, or rescale tiny decimal coefficients by ×100 or ×1,000 for executive clarity."
    }
  ],
  "metaphors": [
    {
      "icon": "🕵️",
      "title": "Confounder Behind Two Shadows",
      "text": "Two shadows move together on the wall (X and Y correlate cleanly), yet neither shadow pushes the other — a hidden person walking (Summer Heat Z) moves both!"
    },
    {
      "icon": "📢",
      "title": "Signal vs Static Ratio (t-stat)",
      "text": "Slope b1 is the speaker's volume; SE(b1) is background noise. Only when t = b1 / SE(b1) exceeds roughly 2 do we trust the signal rises cleanly above classroom noise."
    },
    {
      "icon": "🏷️",
      "title": "'On Average' Guardrail",
      "text": "No insurance actuary promises EVERY 30-year-old lives an identical lifespan; coefficients describe cohort averages, not ironclad individual promises."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Interpretation Statement",
      "Verdict",
      "Correction / Reason"
    ],
    "rows": [
      [
        "'Adding 1 study hour CAUSES every student to gain 7.2 marks.'",
        "Incorrect (Too deterministic & causal)",
        "'Each additional weekly hour is ASSOCIATED with an AVERAGE gain of 7.2 marks.'"
      ],
      [
        "'b0 = -₹8.5L proves a 0 sq ft plot pays the buyer ₹8.5L.'",
        "Incorrect (Out-of-range b0)",
        "'X=0 lies far outside observed flats (700–2200 sq ft), so b0 is merely a mathematical anchor.'"
      ],
      [
        "'Slope = 0.004 is negligible.'",
        "Misleading (Ignoring units!)",
        "'If X is in ₹ and Y in ₹, 0.004 per ₹1 is +₹4,000 sales per ₹1,000,000!'"
      ],
      [
        "'t = 6.4 (p < 0.001), 95% CI [5.1, 9.3]'",
        "Rigorous & Complete",
        "Shows magnitude, uncertainty interval, and strong statistical evidence against H0: β1=0."
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Confounding Variable (Lurking Z)",
      "definition": "Omitted third factor driving both predictor X and target Y simultaneously.",
      "relevance": "Creates spurious regression slopes that vanish once Z is controlled."
    },
    {
      "term": "Standard Error of Slope SE(b1)",
      "definition": "Estimated standard deviation of sample slope b1 across hypothetical repeated samples.",
      "relevance": "Measures precision; divides b1 to form the significance t-statistic."
    },
    {
      "term": "95% Slope Confidence Interval",
      "definition": "Plausible range [b1 - t*·SE(b1), b1 + t*·SE(b1)] for true population slope β1.",
      "relevance": "Far more informative than a bare yes/no p-value because it conveys effect size and precision together."
    },
    {
      "term": "Statistical vs Practical Significance",
      "definition": "With n = 100,000 rows, a tiny useless slope like +0.02 marks/hour can score p < 0.0001 yet have zero real-world value.",
      "relevance": "Always judge coefficient magnitude in business/human units alongside p-values."
    }
  ],
  "studioMode": "prediction_extrapolation",
  "formulas": [
    {
      "name": "Standard Error & t-Statistic for Slope b1",
      "equation": "SE(b1) = s_e / sqrt(S_xx)   |   t = b1 / SE(b1)   (df = n - 2)",
      "notes": "Large |t| (typically |t| > 2 for moderate n) rejects the flat-line null β1 = 0."
    },
    {
      "name": "Elasticity at the Mean (Economics Interpretation)",
      "equation": "Elasticity = b1 · (x̄ / ȳ)",
      "notes": "Translates raw slope into dimensionless '% change in Y per 1% increase in X'!"
    }
  ],
  "caseStudies": [
    {
      "location": "Digha Beach Seasonality Study",
      "title": "Spurious Slope: Ice-Cream Sales vs Drowning Incidents",
      "detail": "Monthly summer tourism drives BOTH cold-drink vendor revenue (X) and coastal rescue calls (Y) higher. Fitting Y on X yields a large positive slope b1 — pure lurking-variable confounding by temperature and crowd size."
    },
    {
      "location": "Coder & AccoTax Placement Audit",
      "title": "Practical Significance vs Tiny p-value Trap",
      "detail": "In a huge state-wide dataset, shoe size correlated trivially with typing speed at p < 0.01 purely because age drove both; Sukanta Hui reminded students that practical effect size and domain validity always outrank tiny p-values."
    }
  ],
  "pitfalls": [
    "Using causal verbs ('causes', 'increases', 'forces') on observational surveys without randomization.",
    "Omitting measurement units or saying 'X goes up by 1%' when raw slope measures '+1 unit', not '+1%'.",
    "Treating p < 0.05 as proof of a large or practically important slope."
  ],
  "bestPractices": [
    "Use the standard phrase: 'Each +1 [X unit] is associated with an average [increase/decrease] of |b1| [Y units] inside [x_min, x_max].'",
    "Always pair slope b1 with SE(b1) and R² or RMSE when presenting results.",
    "Check whether a plausible confounder Z could explain the observed slope before recommending interventions."
  ],
  "hintPrompt": "Given Salary(₹ Lakhs) = 2.8 + 0.72 × Experience(Years) with SE(b1) = 0.09 across n = 22 engineers: compute t = b1 / SE(b1). Would you conclude experience has a statistically strong linear association with salary?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Which sentence best interprets a regression fit Price(₹ Lakhs) = 8.4 + 0.052 × Area(sq ft) trained on Kolkata flats from 650 to 1,900 sq ft?",
      "options": [
        {
          "label": "A",
          "text": "Within 650–1,900 sq ft, each additional 100 sq ft of area is associated on average with ₹5.2 Lakhs higher flat price; b0 is a mathematical anchor since 0 sq ft is outside data."
        },
        {
          "label": "B",
          "text": "Buying 100 extra sq ft guarantees exactly ₹5.2 Lakhs profit, and empty 0 sq ft land costs ₹8.4 Lakhs."
        },
        {
          "label": "C",
          "text": "Area explains 5.2% of flat price variance."
        },
        {
          "label": "D",
          "text": "Adding 1 sq ft multiplies flat price by 0.052."
        }
      ],
      "correct": "A",
      "explanation": "Option A scales cleanly (+100 sq ft -> +₹5.2L), includes 'on average', frames associatively, and handles out-of-range b0 properly."
    },
    {
      "id": 2,
      "scenario": "If b1 = 0.45 and its 95% confidence interval is [-0.15, +1.05], what should an analyst report?",
      "options": [
        {
          "label": "A",
          "text": "Zero falls inside the 95% interval, so there is insufficient statistical evidence that true slope β1 differs from 0."
        },
        {
          "label": "B",
          "text": "True slope is definitely 0.45."
        },
        {
          "label": "C",
          "text": "Model R² must be negative."
        },
        {
          "label": "D",
          "text": "The slope is proven strictly positive."
        }
      ],
      "correct": "A",
      "explanation": "Whenever 0 lies inside the 95% CI for β1, a flat zero-slope line cannot be ruled out at α = 0.05."
    }
  ],
  "labFileName": "interpreting_regression_coefficients_lab.py",
  "teacherNote": "Make 'Always state units + On average + Associated with' a classroom mantra; penalizing missing units early trains crisp industry communication habits."
};

export default function Topic11() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
