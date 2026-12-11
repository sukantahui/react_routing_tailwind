import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic9_files/worked_example_1_house_price_using_area_and_bedrooms_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Worked Example 1: House price using area and bedrooms",
  "badgeCategory": "Worked Case Study 1 • Real Estate (₹ Lakhs)",
  "heroSummary": "Complete 3-parameter Multiple Linear Regression walk-through pricing Kolkata apartments (₹ Lakhs) jointly from Built-up Area (sq ft) and Bedroom count (BHK) — stepping from 3×3 matrix Normal Equations through Ceteris Paribus price decomposition, VIF check, and Hidden Extrapolation alerts.",
  "kpis": [
    {
      "label": "Features (p=2)",
      "value": "Area & BHK",
      "sub": "1250 sqft + 3 BHK example"
    },
    {
      "label": "SLR vs MLR",
      "value": "RMSE Cut >50%",
      "sub": "Adding BHK shrinks error"
    },
    {
      "label": "Partial Rates",
      "value": "₹/sqft + ₹/BHK",
      "sub": "Ceteris paribus separation"
    },
    {
      "label": "Hull Alert",
      "value": "880 sqft 4BHK",
      "sub": "Flags off-diagonal query"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Does Case 1 Solve?",
      "body": "Two 1,200 sq ft apartments rarely sell for identical prices if one offers a functional 3-BHK layout while the other is a spacious 2-BHK. Fitting Price ~ Area + Bedrooms separates pure space pricing (₹/sq ft) from bedroom utility premiums (₹/room)."
    },
    {
      "heading": "Why Does the Area Slope Drop When Bedrooms Enters?",
      "body": "In SLR (Area only), larger flats ALSO have more bedrooms, inflating Area's raw slope (~₹5,477/sqft). Holding Bedrooms fixed inside MLR isolates pure Area valuation (~₹4,540/sqft) plus ~₹3.80L per extra bedroom!"
    },
    {
      "heading": "How Do You Verify This 2-Feature Fit Step-by-Step?",
      "body": "Build X = [1, Area, BHK] across 8 Kolkata flats, form the symmetric 3×3 X^T X and 3×1 X^T y matrices, solve (b0, b1, b2), verify X^T e = 0 and centroid match, check VIF(Area, BHK), and score a 1,300 sq ft 3-BHK query."
    },
    {
      "heading": "When Do Area + Bedrooms Still Miss Real Market Drivers?",
      "body": "Within identical locality tiers, RMSE drops cleanly to ~₹0.53L; across disparate cities or luxury towers, floor height, metro distance, and building age enter residuals and call for additional predictors."
    }
  ],
  "metaphors": [
    {
      "icon": "🏠",
      "title": "Space Price + Partition Room Bonus",
      "text": "Builders charge both for raw concrete slab floor space (b1 · Area) AND internal partition/plumbing/utility value of each bedroom unit (b2 · BHK)."
    },
    {
      "icon": "🔎",
      "title": "Removing Double-Counted Credit",
      "text": "Simple regression on Area quietly billed you twice (once for sq ft, once for hidden extra rooms); MLR bills each line item cleanly once."
    },
    {
      "icon": "🚧",
      "title": "Architect's Feasibility Check (h_new)",
      "text": "No sensible builder squeezes 4 bedrooms inside 800 sq ft — leverage checks warn instantly against impossible combo queries!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Flat Example",
      "Area (X₁)",
      "Bedrooms (X₂)",
      "Actual (₹L)",
      "MLR Pred ŷ (₹L)",
      "Residual e"
    ],
    "rows": [
      [
        "Dum Dum 2BHK",
        "850 sq ft",
        "2",
        "₹42.0 L",
        "₹41.35 L",
        "+₹0.65 L"
      ],
      [
        "Sodepur 3BHK",
        "1,180 sq ft",
        "3",
        "₹59.0 L",
        "₹60.13 L",
        "-₹1.13 L"
      ],
      [
        "Salt Lake 3BHK",
        "1,380 sq ft",
        "3",
        "₹69.0 L",
        "₹69.21 L",
        "-₹0.21 L"
      ],
      [
        "Rajarhat 4BHK",
        "1,620 sq ft",
        "4",
        "₹84.5 L",
        "₹83.90 L",
        "+₹0.60 L"
      ],
      [
        "Gariahat 4BHK",
        "1,750 sq ft",
        "4",
        "₹90.0 L",
        "₹89.81 L",
        "+₹0.19 L"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Partial Space Rate (b₁)",
      "definition": "Incremental flat value in ₹ Lakhs per +1 sq ft holding BHK fixed (b₁ ≈ 0.0454 ₹L = ₹4,540/sqft).",
      "relevance": "Fair space premium separate from bedroom layout count."
    },
    {
      "term": "Bedroom Utility Premium (b₂)",
      "definition": "Incremental expected price (~₹3.80 Lakhs) per additional bedroom holding total carpet area fixed.",
      "relevance": "Captures functional floor-plan partitioning value."
    },
    {
      "term": "Adjusted R² Gain",
      "definition": "Verifying Adjusted R² jumped meaningfully (from ~0.9936 SLR to ~0.9985 MLR) rather than raw R² trickery.",
      "relevance": "Confirms Bedroom count earned its degree of freedom."
    },
    {
      "term": "Collinearity Check (Area vs BHK)",
      "definition": "Checking VIF between Area and Bedrooms (~1 / (1 - r²)) so slope stability stays sound.",
      "relevance": "In realistic cohorts r ≈ 0.90 gives VIF ≈ 5.3 — noticeable overlap, still manageable on clean data."
    }
  ],
  "studioMode": "worked_cases_mlr",
  "formulas": [
    {
      "name": "Fitted Kolkata 2-Feature Housing Equation",
      "equation": "Price_hat (₹L) = -4.836 + 0.04540 · Area(sqft) + 3.799 · Bedrooms",
      "notes": "Notice negative b0 (-₹4.84L) sits far outside real flats [850..1750 sqft, 2..4 BHK]; interpret strictly inside domain!"
    },
    {
      "name": "Centroid Verification Check",
      "equation": "ȳ = -4.836 + 0.04540(1295) + 3.799(2.875) = 64.875 ₹L",
      "notes": "Matches sample average closing price ₹64.875 Lakhs identically."
    }
  ],
  "caseStudies": [
    {
      "location": "North Kolkata & New Town Housing Registry",
      "title": "Comparing 2BHK vs 3BHK Inside Identical 1,150 sq ft Footprints",
      "detail": "At fixed 1,150 sq ft, the model prices a 2BHK at ₹54.97L and a 3BHK at ₹58.77L — cleanly quantifying the ₹3.80L functional bedroom partitioning premium."
    },
    {
      "location": "Barrackpore Buyer Advisory",
      "title": "Checking Out-of-Range Hidden Query (850 sq ft, 4 BHK)",
      "detail": "Even though 850 sq ft and 4 BHK appear separately in training bounds, their unusual combo lies outside the training diagonal, pushing query leverage far past training h_max."
    }
  ],
  "pitfalls": [
    "Thinking +₹3.80L per Bedroom applies *even when you knock down walls to add a bigger total flat size* — no, +₹3.80L holds Area constant! Adding a room PLUS +300 sq ft adds 3.80 + 300×0.0454 = +₹17.42L total!",
    "Interpreting intercept b0 = -₹4.84L literally for a 0 sq ft 0-BHK flat.",
    "Combining Area + Bedrooms WITHOUT checking VIF when sample correlation exceeds 0.98."
  ],
  "bestPractices": [
    "Re-state Ceteris Paribus explicitly: clearly separate 'Adding 1 room inside fixed Area' from 'Adding 1 room + extra Area'.",
    "Check Adjusted R² and Test RMSE before and after adding Bedrooms to verify genuine lift.",
    "Inspect query leverage h_new before quoting prices on unusual Room-to-Area combinations."
  ],
  "hintPrompt": "Using Price(₹L) = -4.84 + 0.0454·Area + 3.80·BHK: How much more does a 1,500 sq ft 3BHK cost vs a 1,200 sq ft 2BHK? (Hint: BOTH Area +300 AND BHK +1 changed!)",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "With Price(₹L) = -4.84 + 0.0454·Area + 3.80·BHK, compare two apartments BOTH having 1,200 sq ft (one 2BHK, one 3BHK):",
      "options": [
        {
          "label": "A",
          "text": "The 3BHK is predicted ₹3.80 Lakhs higher on average, holding 1,200 sq ft constant"
        },
        {
          "label": "B",
          "text": "Both must have identical price since Area matches"
        },
        {
          "label": "C",
          "text": "3BHK costs ₹4.84L less"
        },
        {
          "label": "D",
          "text": "Difference is 0.0454 × 3.80"
        }
      ],
      "correct": "A",
      "explanation": "Holding Area constant at 1,200, stepping Bedrooms by +1 shifts predicted price solely by +b2 = +₹3.80 Lakhs."
    },
    {
      "id": 2,
      "scenario": "Why did Area's slope decrease from ₹5,477/sqft (SLR) to ₹4,540/sqft (MLR) once Bedrooms entered?",
      "options": [
        {
          "label": "A",
          "text": "Area and Bedrooms correlate positively, so SLR Area previously absorbed bedroom value that MLR now separates out cleanly"
        },
        {
          "label": "B",
          "text": "Adding bedrooms broke matrix inversion"
        },
        {
          "label": "C",
          "text": "Houses got smaller in MLR"
        },
        {
          "label": "D",
          "text": "Residuals doubled in MLR"
        }
      ],
      "correct": "A",
      "explanation": "Controlling for positive covariate Bedrooms eliminates omitted-variable upward credit from Area's slope."
    }
  ],
  "labFileName": "worked_example_1_house_price_using_area_and_bedrooms_lab.py",
  "teacherNote": "Highlight the exact arithmetic of changing BOTH variables (`+300 sq ft` AND `+1 BHK`) vs changing ONE (`+1 BHK at fixed sq ft`) — students ace exam word problems once they see that distinction clearly."
};

export default function Topic9() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
