import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic5_files/slope_and_intercept_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Slope and intercept",
  "badgeCategory": "Parameters • Rate & Baseline",
  "heroSummary": "Every Simple Linear Regression line reduces complex bivariate behavior into two intuitive numbers: slope b1 (expected change in Y per 1-unit increase in X) and intercept b0 (baseline predicted Y when X equals 0).",
  "kpis": [
    {
      "label": "Slope (b1)",
      "value": "Δŷ / Δx",
      "sub": "Marginal rate of change"
    },
    {
      "label": "Sign of b1",
      "value": "+ / 0 / -",
      "sub": "Direct, Flat, or Inverse trend"
    },
    {
      "label": "Intercept (b0)",
      "value": "ŷ at X = 0",
      "sub": "Baseline starting elevation"
    },
    {
      "label": "Scale Formula",
      "value": "b1 = r·(s_y/s_x)",
      "sub": "Correlation times dispersion ratio"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Slope and Intercept?",
      "body": "Slope b1 measures tilt — how many units Y shifts on average for every +1 unit increase in X. Intercept b0 sets vertical height — the line's baseline crossing on the vertical axis where X = 0."
    },
    {
      "heading": "Why Do Both Parameters Matter?",
      "body": "Decision makers rely on b1 for marginal policy decisions ('Does 1 extra study hour add 5 marks or 10?') and b0 for fixed baseline budgeting ('What fixed cost applies even at low output?')."
    },
    {
      "heading": "How Do Signs and Magnitudes Behave?",
      "body": "b1 > 0 indicates positive association, b1 < 0 indicates inverse association (e.g., laptop resale price dropping per year of age), and b1 = 0 means X gives zero linear lift."
    },
    {
      "heading": "When Is Intercept Physical vs Purely Mathematical?",
      "body": "If X = 0 falls inside the realistic domain (e.g., ₹0 ad spend on baseline store walk-ins), b0 has literal meaning. If X = 0 is impossible (e.g., 0 sq ft flat or 0 cm student height), b0 acts purely as a geometric anchor."
    }
  ],
  "metaphors": [
    {
      "icon": "🚕",
      "title": "Kolkata Taxi Fare (₹50 + ₹18/km)",
      "text": "Step inside the cab (0 km traveled): the meter starts at ₹50 (intercept b0). Each extra kilometre adds ₹18 (slope b1)."
    },
    {
      "icon": "🏔️",
      "title": "Hill Slope Grade",
      "text": "Intercept is the trailhead elevation above sea level; slope is how steeply you climb per horizontal metre forward."
    },
    {
      "icon": "⚙️",
      "title": "Fixed Overhead + Marginal Cost",
      "text": "Factories pay fixed rent b0 even before producing unit 1, plus variable raw material cost b1 per unit produced."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "Slope (b1)",
      "Intercept (b0)"
    ],
    "rows": [
      [
        "Geometric Meaning",
        "Tilt / gradient of line",
        "Vertical y-axis crossing at x = 0"
      ],
      [
        "Formula",
        "Σ(x-x̄)(y-ȳ) / Σ(x-x̄)²",
        "ȳ - b1·x̄"
      ],
      [
        "Units",
        "Units of Y per 1 unit of X",
        "Same units as Y"
      ],
      [
        "Effect of Adding +k to all Y",
        "Unchanged (0 change)",
        "Shifts by +k"
      ],
      [
        "Effect of Multiplying X by c",
        "Divided by c (b1 / c)",
        "Unchanged!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Marginal Effect (b1)",
      "definition": "Incremental expected change in Y resulting from a single-unit step in X.",
      "relevance": "Key managerial metric linking effort, spend, or size directly to outcomes."
    },
    {
      "term": "Unit Sensitivity",
      "definition": "How changing measurement units (grams to kg, months to years) transforms slope magnitude.",
      "relevance": "Prevents misreading tiny decimal slopes as weak when X simply uses small units like ₹1."
    },
    {
      "term": "Zero-Crossing Artifact",
      "definition": "Extrapolated negative or nonsensical b0 arising solely because X = 0 sits far outside observed data.",
      "relevance": "Centering X around x̄ gives a meaningful centered intercept at the typical sample value."
    },
    {
      "term": "Flat Line / Null Slope",
      "definition": "Condition b1 = 0 where Cov(X, Y) = 0.",
      "relevance": "Represents the statistical null hypothesis H0: β1 = 0 (X has no linear predictive power)."
    }
  ],
  "studioMode": "slope_intercept_ols",
  "formulas": [
    {
      "name": "Correlation-Standard Deviation Identity",
      "equation": "b1 = r · (s_y / s_x)",
      "notes": "Proves slope depends on BOTH correlation strength r AND unit scales (s_y / s_x)."
    },
    {
      "name": "Slope Under Predictor Rescaling (X' = c·X)",
      "equation": "b1' = b1 / c",
      "notes": "Converting experience from years to months (×12) divides the slope per month by 12, leaving predictions identical."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Electricity Tariff Modeling",
      "title": "Fixed Charge (b0) vs Per-Unit Energy Charge (b1)",
      "detail": "Modeling household bills yields Bill = ₹145 + ₹7.40 × kWh. Even with minimal appliance use, meter/fixed rental contributes b0 ≈ ₹145."
    },
    {
      "location": "Used Scooter Valuation (Kolkata)",
      "title": "Negative Slope Due to Annual Depreciation",
      "detail": "Resale price follows Price = ₹78,000 - ₹7,200 × Age_Years, cleanly quantifying depreciation of ₹7,200 per year."
    }
  ],
  "pitfalls": [
    "Thinking a numerically tiny slope like b1 = 0.008 implies zero importance when X is measured in ₹ instead of ₹ Lakhs!",
    "Interpreting a negative b0 (e.g., Price = -₹4L + ₹5,200 × SqFt) literally as 'the seller pays you ₹4L for zero square feet'.",
    "Comparing raw slopes across variables with completely different units without standardizing."
  ],
  "bestPractices": [
    "Scale predictor units sensibly (use ₹ Lakhs or Thousands instead of single ₹ for ad spend) so b1 reads cleanly.",
    "Always pair slope b1 with explicit units: e.g., '+0.78 Lakhs per Year' instead of just '+0.78'.",
    "Check whether centering X at x̄ clarifies intercept meaning for stakeholder dashboards."
  ],
  "hintPrompt": "Suppose Salary(₹ Lakhs) = 3.2 + 0.85 × Experience(Years). If we measure Experience in MONTHS instead of Years, what are the new b0 and b1?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A house price equation in Salt Lake is Price(₹ Lakhs) = 12.5 + 0.068 × Area(sq ft). How much extra price corresponds to +100 sq ft?",
      "options": [
        {
          "label": "A",
          "text": "₹6.8 Lakhs"
        },
        {
          "label": "B",
          "text": "₹19.3 Lakhs"
        },
        {
          "label": "C",
          "text": "₹0.068 Lakhs"
        },
        {
          "label": "D",
          "text": "₹12.5 Lakhs"
        }
      ],
      "correct": "A",
      "explanation": "Each 1 sq ft adds 0.068 Lakhs, so +100 sq ft adds 100 × 0.068 = ₹6.8 Lakhs."
    },
    {
      "id": 2,
      "scenario": "If s_x = 4, s_y = 20, and Pearson r = -0.75, what is the OLS slope b1?",
      "options": [
        {
          "label": "A",
          "text": "-3.75"
        },
        {
          "label": "B",
          "text": "+3.75"
        },
        {
          "label": "C",
          "text": "-0.15"
        },
        {
          "label": "D",
          "text": "-15.0"
        }
      ],
      "correct": "A",
      "explanation": "Using b1 = r · (s_y / s_x) = -0.75 × (20 / 4) = -0.75 × 5 = -3.75."
    }
  ],
  "labFileName": "slope_and_intercept_lab.py",
  "teacherNote": "Use the taxi fare metaphor and ask students what happens when you add ₹20 fuel surcharge to every ride: slope stays ₹18/km while intercept climbs by ₹20!"
};

export default function Topic5() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
