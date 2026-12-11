import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic14_files/worked_example_3_sales_prediction_from_advertising_expenditure_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Worked Example 3: Sales prediction from advertising expenditure",
  "badgeCategory": "Worked Case Study 3 • Marketing ROI (₹)",
  "heroSummary": "Marketing ROI modeling predicts monthly store revenue (₹ Lakhs) from digital/print advertising budget (₹ Thousands). Learn how slope b1 reveals marginal return per ₹1,000 ad spend, why intercept captures organic brand sales, and when ad saturation bends straight lines.",
  "kpis": [
    {
      "label": "Predictor X",
      "value": "Ad Spend (₹k)",
      "sub": "Range: ₹10k to ₹75k"
    },
    {
      "label": "Target Y",
      "value": "Sales (₹ Lakhs)",
      "sub": "Baseline organic + lifted"
    },
    {
      "label": "ROI Slope",
      "value": "ΔSales / ΔAd",
      "sub": "Marginal Return on Ad Spend"
    },
    {
      "label": "Zero-Ad Meaning",
      "value": "Organic Sales",
      "sub": "Real intercept b0 at X=0!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Advertising vs Sales Unique Among Worked Cases?",
      "body": "Unlike 0 sq ft flats, ₹0 advertising expenditure CAN genuinely happen — meaning intercept b0 carries real physical meaning as baseline organic/walk-in revenue when campaigns pause!"
    },
    {
      "heading": "Why Do Marketing Teams Track Marginal ROI Slope b1?",
      "body": "Before raising next quarter's budget, founders ask: 'If we spend ₹10,000 more on ads, how much extra sales revenue returns?' Converting slope to common units gives Marginal Return on Ad Spend (ROAS)."
    },
    {
      "heading": "How Do Unit Conversions Unlock True ROAS?",
      "body": "If X is in ₹ Thousands (₹1k) and Y is in ₹ Lakhs (₹1,00,000), a slope of b1 = 0.042 ₹L/₹k equals 0.042 × 100 = 4.20 Rupees of gross revenue returned per Rupee of advertising!"
    },
    {
      "heading": "When Does Straight-Line Sales Forecasting Diminish?",
      "body": "Once market reach saturates at very high budgets, diminishing marginal returns bend the true curve concave (logarithmic/sqrt response) — exposing upward bias if straight SLR is extrapolated recklessly."
    }
  ],
  "metaphors": [
    {
      "icon": "🏪",
      "title": "Organic Walk-Ins (b0) + Megaphone Lift (b1·X)",
      "text": "Even without switching on paid ads (X = 0), loyal repeat customers visit your Kolkata shop (b0). Paid ads bring incremental footfall proportional to b1."
    },
    {
      "icon": "🌱",
      "title": "Watering Until Soil Saturates",
      "text": "Moderate irrigation lifts crop growth linearly; flooding double the water eventually plateaus — marketing budgets face saturation just like farmland."
    },
    {
      "icon": "💱",
      "title": "Currency Scale Translator",
      "text": "Watch mixed units (₹ Thousands on X vs ₹ Lakhs on Y) carefully so you never claim ₹0.04 return when true return is ₹4.00!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Month",
      "Ad Spend (X, ₹k)",
      "Sales (Y, ₹L)",
      "OLS Pred ŷ (₹L)",
      "Residual e (₹L)"
    ],
    "rows": [
      [
        "Jan",
        "₹12k",
        "₹5.6L",
        "₹5.51L",
        "+₹0.09L"
      ],
      [
        "Feb",
        "₹22k",
        "₹6.1L",
        "₹6.18L",
        "-₹0.08L"
      ],
      [
        "Mar",
        "₹35k",
        "₹7.1L",
        "₹7.05L",
        "+₹0.05L"
      ],
      [
        "Apr",
        "₹50k",
        "₹8.0L",
        "₹8.06L",
        "-₹0.06L"
      ],
      [
        "May",
        "₹65k",
        "₹9.1L",
        "₹9.06L",
        "+₹0.04L"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Organic Baseline Intercept (b0)",
      "definition": "Predicted sales revenue occurring purely from brand awareness / walk-in traffic at zero ad spend.",
      "relevance": "Unlike House Price, b0 here is actionable and financially meaningful."
    },
    {
      "term": "Marginal ROAS (Return on Ad Spend)",
      "definition": "Incremental rupees of sales generated per ₹1 extra spent on ads (same-unit slope b1).",
      "relevance": "Must exceed 1 / Gross_Margin_Fraction for extra ads to remain net profitable!"
    },
    {
      "term": "Diminishing Returns Curve",
      "definition": "Concave slowdown where each additional ₹10k ad spend generates smaller incremental sales lift.",
      "relevance": "Flagged cleanly when Residuals vs Fitted show inverted-U (negative at both ends, positive in middle)."
    },
    {
      "term": "Carryover / Lagged Effect",
      "definition": "Last month's festival campaign boosting this month's sales independently of this month's spend.",
      "relevance": "Shows up as positive autocorrelation in monthly residual order."
    }
  ],
  "studioMode": "worked_case_slr",
  "formulas": [
    {
      "name": "Same-Unit Marginal ROAS Conversion",
      "equation": "ROAS = b1 (₹Lakhs / ₹Thousands) × (100,000 / 1,000) = 100 · b1",
      "notes": "Example: b1 = 0.067 ₹L/₹k means ₹6.70 gross sales per ₹1 additional ad rupee."
    },
    {
      "name": "Break-Even Gross Margin Rule",
      "equation": "Profitable Extra Spend  <==>  ROAS × Gross_Margin% > 1",
      "notes": "With 25% gross margin, you need ROAS > 4.0 just to break even on incremental ads!"
    }
  ],
  "caseStudies": [
    {
      "location": "Esplanade & Gariahat Apparel Retail Chain",
      "title": "Separating Durga Puja Seasonal Spike from True Ad Lift",
      "detail": "October Puja sales jumped even with moderate ads while ads also rose in October — reminding analysts not to credit seasonal festival shopping solely to ad slope b1."
    },
    {
      "location": "Siliguri E-Commerce Brand",
      "title": "Detecting Saturation Above ₹80k/Month",
      "detail": "Within ₹10k–₹65k, sales climbed steadily at ~₹6.70 per ad rupee. Checking residuals on higher ₹120k pilot months showed diminishing returns flattening below the straight line."
    }
  ],
  "pitfalls": [
    "Confusing gross revenue ROAS with net profit — ₹3 revenue lift per ₹1 ad spend LOSES money if product margin is only 20%!",
    "Mixing seasonal festival spikes (Durga Puja / Diwali) without controlling for month seasonality.",
    "Extrapolating linear ad lifts forever as if ₹1 Crore/day buys proportional billions."
  ],
  "bestPractices": [
    "Always unify X and Y units (or convert via exact ratio) before quoting Return on Ad Spend.",
    "Inspect residuals chronologically (Month 1, 2, 3...) to catch festive seasonality or carryover correlation.",
    "Pair linear SLR inside normal operating budgets with curvature checks (sqrt(Ad) or log(Ad)) before scaling budget drastically."
  ],
  "hintPrompt": "Suppose Sales(₹ Lakhs) = 4.70 + 0.067 × AdSpend(₹ Thousands). If a store wants ₹8.72 Lakhs revenue next month, how much Ad Budget is projected — and is that inside [12k, 65k]?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Given Sales_hat(₹L) = 4.70 + 0.067 × AdSpend(₹k), what does the intercept ₹4.70 Lakhs mean practically?",
      "options": [
        {
          "label": "A",
          "text": "Estimated organic baseline monthly sales around ₹4.70L even near ₹0 advertising spend"
        },
        {
          "label": "B",
          "text": "Every campaign loses ₹4.70L upfront"
        },
        {
          "label": "C",
          "text": "Ad spend cannot fall below ₹4.70L"
        },
        {
          "label": "D",
          "text": "Marginal return is 4.70%"
        }
      ],
      "correct": "A",
      "explanation": "Unlike zero-area apartments, zero ad spend is realistic here, so b0 captures organic baseline store sales."
    },
    {
      "id": 2,
      "scenario": "If b1 = 0.067 when Y is in ₹ Lakhs and X is in ₹ Thousands, compute Marginal ROAS in ₹ sales per ₹1 ad rupee.",
      "options": [
        {
          "label": "A",
          "text": "₹6.70 sales per ₹1 ad spend"
        },
        {
          "label": "B",
          "text": "₹0.067 sales per ₹1 ad spend"
        },
        {
          "label": "C",
          "text": "₹670 sales per ₹1 ad spend"
        },
        {
          "label": "D",
          "text": "₹0.67 sales per ₹1 ad spend"
        }
      ],
      "correct": "A",
      "explanation": "1 Lakh / 1 Thousand = 100, so 0.067 × 100 = ₹6.70 revenue per ₹1 ad spend."
    }
  ],
  "labFileName": "worked_example_3_sales_prediction_from_advertising_expenditure_lab.py",
  "teacherNote": "Comparing Case 2 (meaningless X=0 house area) against Case 3 (meaningful X=0 organic sales) teaches students WHY domain context — never blind algebra — governs intercept interpretation."
};

export default function Topic14() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
