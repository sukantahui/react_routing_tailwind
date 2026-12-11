import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic13_files/worked_example_2_house_price_prediction_from_area_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Worked Example 2: House price prediction from area",
  "badgeCategory": "Worked Case Study 2 • Real Estate (₹ Lakhs)",
  "heroSummary": "A complete property valuation case study predicting apartment prices (in ₹ Lakhs) from built-up carpet area (sq ft) across Barrackpore and New Town flats — illuminating rate-per-sq-ft slopes, out-of-range zero intercepts, and scaling invariance.",
  "kpis": [
    {
      "label": "Predictor X",
      "value": "Area (sq ft)",
      "sub": "Range: 650 – 2,100 sq ft"
    },
    {
      "label": "Target Y",
      "value": "Flat Price (₹L)",
      "sub": "₹35L to ₹118L span"
    },
    {
      "label": "Slope Units",
      "value": "₹L / sq ft",
      "sub": "×100 gives rate per 100 sq ft"
    },
    {
      "label": "Intercept Check",
      "value": "Anchor at X=0",
      "sub": "0 sq ft flat unrealistic!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does House Price SLR Reveal?",
      "body": "Realtors quote flats using 'base registration/amenity cost + per-sq-ft rate'. Fitting Price on Area uncovers the empirical market rate per sq ft (slope b1) directly from actual closing deeds."
    },
    {
      "heading": "Why Does Slope Look Tiny (e.g., 0.056) Yet Represent Huge Value?",
      "body": "Because 1 sq ft is tiny compared to a whole apartment! Multiply b1 = 0.0562 ₹L/sq ft by 1,00,000 ₹/L to see it actually equals ₹5,620 per sq ft!"
    },
    {
      "heading": "How Should Buyers Interpret a Negative or Weird b0 Here?",
      "body": "Training flats span 650 to 2,100 sq ft. Extrapolating backward to X = 0 sq ft often gives a slightly negative or low b0 because builders price micro-studios vs larger 3-BHK units with fixed parking/club charges mixed in."
    },
    {
      "heading": "When Do Neighborhood Factors Require Going Beyond SLR?",
      "body": "An identical 1,200 sq ft flat costs differently in Barrackpore Station Road vs Salt Lake Sector III; location neighborhood spreads vertically into residuals unless modeled separately."
    }
  ],
  "metaphors": [
    {
      "icon": "🏢",
      "title": "Market Rate Per Sq Ft Board",
      "text": "Slope b1 literally estimates the neighborhood's implied ₹/sq ft builder rate straight from historic sale deeds."
    },
    {
      "icon": "📐",
      "title": "Unit Zoom Lens (sq ft vs 100 sq ft)",
      "text": "Measuring area in hundreds of sq ft turns 0.0562 ₹L/sq ft into a crisp ₹5.62 Lakhs per 100 sq ft without changing a single prediction."
    },
    {
      "icon": "📍",
      "title": "Micro-Market Bubble Effect",
      "text": "Mixing two distinct localities inside one scatter cloud creates two parallel diagonal bands — reminding analysts to stratify by neighborhood."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Flat Area (sq ft)",
      "Closing Price (₹ Lakhs)",
      "OLS Estimate ŷ (₹L)",
      "Deviation (e = Y - ŷ)"
    ],
    "rows": [
      [
        "650 sq ft",
        "₹34.5 L",
        "₹35.1 L",
        "-₹0.6 L"
      ],
      [
        "950 sq ft",
        "₹52.0 L",
        "₹51.8 L",
        "+₹0.2 L"
      ],
      [
        "1,250 sq ft",
        "₹69.0 L",
        "₹68.5 L",
        "+₹0.5 L"
      ],
      [
        "1,600 sq ft",
        "₹87.5 L",
        "₹88.0 L",
        "-₹0.5 L"
      ],
      [
        "2,100 sq ft",
        "₹116.5 L",
        "₹115.8 L",
        "+₹0.7 L"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Per-Sq-Ft Marginal Rate (b1)",
      "definition": "Incremental expected apartment price in ₹ for every +1 sq ft of built-up area.",
      "relevance": "Key valuation metric quoted across Indian real estate portals."
    },
    {
      "term": "Predictor Unit Scaling (Area / 100)",
      "definition": "Dividing Area by 100 or 1,000 before fitting so slope reads cleanly in Lakhs per 100 sq ft.",
      "relevance": "Makes model tables readable and eliminates tiny 0.005 decimals."
    },
    {
      "term": "Spatial Confounding (Location)",
      "definition": "Metro proximity, floor number, and builder brand omitted from 1-variable SLR.",
      "relevance": "Explains typical ±₹3–6L residual errors around a pure area-based valuation."
    },
    {
      "term": "Homoscedasticity Check on Price",
      "definition": "Testing whether a ₹1.2 Cr luxury flat varies more in rupees than a ₹30L flat.",
      "relevance": "Real estate often prefers log(Price) for uniform percentage error across price tiers."
    }
  ],
  "studioMode": "worked_case_slr",
  "formulas": [
    {
      "name": "Converting Slope to Standard Real-Estate Units (₹ per sq ft)",
      "equation": "Rate (₹/sq ft) = b1 (₹Lakhs/sq ft) × 1,00,000",
      "notes": "Example: b1 = 0.0558 ₹L/sq ft equals exactly ₹5,580 per sq ft."
    },
    {
      "name": "Valuation Forecast & Percentage Residual",
      "equation": "Pct_Error_i = [ (y_i - ŷ_i) / ŷ_i ] × 100%",
      "notes": "Helps bargain hunters check if a listed flat sits 8% below fair model market price."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Chiriamore Housing Market",
      "title": "Spotting a Bargain Resale Flat via Negative Residual",
      "detail": "Trained on recent deeds yielding Rate ≈ ₹4,650/sq ft, Tuhina evaluated a 1,100 sq ft resale flat listed at ₹47.5L when model benchmark stood at ₹52.0L (-₹4.5L negative residual), prompting a title/condition check."
    },
    {
      "location": "New Town Action Area I",
      "title": "Handling Out-of-Sample Mansion Extrapolation",
      "detail": "Evaluating a 4,500 sq ft duplex with a 650–2,100 sq ft model triggers an extrapolation flag because super-luxury properties carry non-linear terrace/amenity premiums."
    }
  ],
  "pitfalls": [
    "Assuming b0 equals 'land registration fee' literally when X = 0 sq ft does not exist.",
    "Combining commercial shops and residential apartments into a single SLR line.",
    "Forgetting to check whether sq ft means 'Carpet Area' vs 'Super Built-Up Area' consistently across rows!"
  ],
  "bestPractices": [
    "Rescale Area in 100s or 1,000s of sq ft in presentation tables so slope b1 reads cleanly.",
    "Filter by uniform locality and property type (2BHK/3BHK residential) before trusting a 1-feature SLR fit.",
    "Always inspect Residuals vs Area to check whether ultra-large flats diverge upward."
  ],
  "hintPrompt": "Suppose Flat Price(₹ Lakhs) = -1.2 + 0.0558 × Area(sq ft). Does b0 = -1.2 mean sellers pay you ₹1.2 Lakhs for an empty plot, or what does it actually signify?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You obtain Price(₹ Lakhs) = 2.40 + 0.054 × Area(sq ft). Express the marginal price rate in ₹ per sq ft.",
      "options": [
        {
          "label": "A",
          "text": "₹5,400 per sq ft"
        },
        {
          "label": "B",
          "text": "₹540 per sq ft"
        },
        {
          "label": "C",
          "text": "₹2,400 per sq ft"
        },
        {
          "label": "D",
          "text": "₹54,000 per sq ft"
        }
      ],
      "correct": "A",
      "explanation": "0.054 × 1,00,000 = ₹5,400 per sq ft."
    },
    {
      "id": 2,
      "scenario": "Why might real estate analysts prefer modeling log(Price) or checking residuals as Area climbs from 600 to 3,500 sq ft?",
      "options": [
        {
          "label": "A",
          "text": "Rupee error spread typically grows proportionally with property value (heteroscedasticity)"
        },
        {
          "label": "B",
          "text": "Large flats have zero area variance"
        },
        {
          "label": "C",
          "text": "OLS fails whenever prices exceed ₹1 Crore"
        },
        {
          "label": "D",
          "text": "Area has negative correlation with Price"
        }
      ],
      "correct": "A",
      "explanation": "Percentage error (±5%) means much larger absolute ₹ variation on expensive flats than compact ones."
    }
  ],
  "labFileName": "worked_example_2_house_price_prediction_from_area_lab.py",
  "teacherNote": "Converting `0.0558 ₹L/sq ft` into `₹5,580/sq ft` is a real-world eye opener for students — emphasize unit hygiene in every numerical problem."
};

export default function Topic13() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
