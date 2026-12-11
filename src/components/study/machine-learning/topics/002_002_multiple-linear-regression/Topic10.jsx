import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic10_files/worked_example_2_sales_using_multiple_advertising_channels_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 2: Sales using multiple advertising channels",
  "badgeCategory": "Worked Case Study 2 • Multi-Channel Marketing ROI (₹)",
  "heroSummary": "Multi-channel attribution in retail marketing predicts monthly revenue (₹ Lakhs) jointly across YouTube Ads, Instagram Reels, and Print Newspapers (₹ Thousands). Discover how OLS reveals which channel drives real net return once overlapping campaign flights are separated!",
  "kpis": [
    {
      "label": "Channels (p=3)",
      "value": "YT + Insta + Print",
      "sub": "Joint campaign attribution"
    },
    {
      "label": "Zero-Ad Intercept",
      "value": "Organic Sales",
      "sub": "Baseline b0 (meaningful!)"
    },
    {
      "label": "Key Discovery",
      "value": "Print Drops to ~0!",
      "sub": "Spurious SLR exposed"
    },
    {
      "label": "Budget Action",
      "value": "Channel Reallocation",
      "sub": "Compare marginal ROAS_j"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Does Case 2 Solve?",
      "body": "Founders run YouTube, Instagram, and Print ads simultaneously every month. When sales climb, every agency claims credit! Multiple Linear Regression estimates the isolated marginal ROAS of each channel while controlling for simultaneous spend in the other channels."
    },
    {
      "heading": "Why Can Print Ads Look Great in SLR Yet Collapse to ~0 in MLR?",
      "body": "If management always buys Print ads in the SAME high-budget months when YouTube & Instagram scale up, simple regression gives Print a fake positive slope! Controlling for digital spend in MLR exposes Print's near-zero partial lift immediately."
    },
    {
      "heading": "How Do We Compare Channel ROI Fairly Across b₁, b₂, b₃?",
      "body": "Keep all 3 channel budgets in identical units (₹ Thousands) targeting Sales (₹ Lakhs): multiplying each partial b_j by 100 gives identical Rupee-for-Rupee ROAS_j across YouTube, Instagram, and Print directly!"
    },
    {
      "heading": "When Should Marketing Check Collinearity Before Firing Print?",
      "body": "Inspect VIF across all 3 channels! If YouTube and Print correlated at r = 0.98 identically, Print's insignificant t-stat could stem from overlap rather than certainty; A/B holdout tests break the tie cleanly."
    }
  ],
  "metaphors": [
    {
      "icon": "⚽",
      "title": "Who Really Scored the Goal? (Attribution)",
      "text": "When three teammates sprint forward together every match, raw team-goal correlation credits all three equally; MLR checks matches where each ran independently to award true assist credit."
    },
    {
      "icon": "📻",
      "title": "Channel-by-Channel ROAS Meter",
      "text": "Think of b₁ = +₹3.20/₹1 (YouTube), b₂ = +₹5.80/₹1 (Instagram), b₃ = +₹0.15/₹1 (Print) — shifting ₹10k from Print into Instagram yields dramatic revenue gain on the same fixed total budget!"
    },
    {
      "icon": "🛑",
      "title": "Budget Synergy vs Saturation Ceiling",
      "text": "Adding `YouTube × Instagram` tests whether seeing both video and social ads amplifies total conversion faster than each alone."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Channel (₹k Spend)",
      "Standalone SLR Slope",
      "Controlled MLR Partial Slope",
      "Implied ROAS (₹/₹1) & Action"
    ],
    "rows": [
      [
        "YouTube Ads (X₁)",
        "+0.28 ₹L/₹k",
        "+0.18 ₹L/₹k (strong t)",
        "₹18.0 / ₹1 — Keep & Scale"
      ],
      [
        "Instagram Reels (X₂)",
        "+0.62 ₹L/₹k",
        "+0.31 ₹L/₹k (strong t)",
        "₹31.0 / ₹1 — Top Priority"
      ],
      [
        "Print Newspaper (X₃)",
        "+0.24 ₹L/₹k (misleading!)",
        "+0.01 ₹L/₹k (near zero t!)",
        "₹1.0 / ₹1 — Cut or A/B Verify"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Marketing Mix Modeling (MMM)",
      "definition": "Industry name for applying multiple regression across ad channels, price promos, and seasonality to attribute sales lift.",
      "relevance": "Directly deploys Topic 10's exact math inside modern consumer-goods and e-commerce teams."
    },
    {
      "term": "Spurious Channel Credit",
      "definition": "Print looking profitable in 1-variable SLR solely because it rode along during high-digital festival budgets.",
      "relevance": "Eliminated once digital channels enter MLR alongside Print."
    },
    {
      "term": "Marginal ROAS_j",
      "definition": "Isolated gross sales rupee lift generated per extra ₹1 placed into channel j while holding other channel spends fixed.",
      "relevance": "Drives zero-sum budget reallocation from weak channels to high-ROAS channels."
    },
    {
      "term": "Parsimonious Re-fit (Drop Noise Channel)",
      "definition": "Comparing 3-channel model vs leaner 2-channel model (YT + Insta) using Adjusted R² and BIC.",
      "relevance": "Frequently improves Adjusted R² and shrinks parameter SEs."
    }
  ],
  "studioMode": "worked_cases_mlr",
  "formulas": [
    {
      "name": "3-Channel Retail Marketing Model",
      "equation": "Sales_hat(₹L) = b0 + b1·YouTube(₹k) + b2·Insta(₹k) + b3·Print(₹k)",
      "notes": "Same-unit ROAS_j = 100 · b_j whenever Sales is in ₹ Lakhs and AdSpend is in ₹ Thousands."
    },
    {
      "name": "Budget Reallocation Net Lift (Fixed Total Spend)",
      "equation": "ΔSales ≈ (b₂ - b₃) · ΔBudget",
      "notes": "Moving ₹10k from Channel 3 to Channel 2 changes expected revenue by 10·(b2 - b3) cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata D2C Ethnic Wear Brand",
      "title": "Reallocating ₹20k/Month From Print Into Instagram Reels",
      "detail": "In standalone SLR, Newspaper ads showed a seductive positive correlation (+0.24 ₹L/₹k). Fitting 3-channel MLR dropped Print partial weight near zero (~0.01), letting the founder shift ₹20k cleanly to high-ROAS Instagram Reels."
    },
    {
      "location": "Siliguri Electronics Showroom",
      "title": "Testing Adjusted R² Before & After Dropping Print",
      "detail": "Dropping weak Print boosted Adjusted R² while leaving model RMSE virtually unchanged — confirming simpler 2-channel tracking suffices."
    }
  ],
  "pitfalls": [
    "Allocating marketing budgets off separate 1-variable SLR fits per channel (double-counting shared seasonal variance!).",
    "Forgetting to check gross product margin: even ROAS = 3.0 loses cash if product margin sits at 25%!",
    "Missing interaction synergy (`YouTube × Insta`) when cross-platform retargeting multiplies effectiveness."
  ],
  "bestPractices": [
    "Put all ad channels into ONE uniform currency scale (₹ Thousands) so b1, b2, b3 compare directly.",
    "Compare 3-channel vs 2-channel Adjusted R² and VIF before deleting a channel completely.",
    "Validate major budget shifts with controlled regional holdout tests where correlation between channels is intentionally broken."
  ],
  "hintPrompt": "If Sales(₹L) = 2.0 + 0.18·YT(₹k) + 0.31·Insta(₹k) + 0.01·Print(₹k) on a 30% gross-margin brand: which channel yields POSITIVE net profit per ₹1 spent if ROAS_j = 100·b_j? Wait: check if Print's 100×0.01 = ₹1.00 × 0.30 = ₹0.30 covers ₹1 spent!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why did Newspaper Print have slope +0.24 in standalone SLR (`Sales ~ Print`) yet fall to +0.01 in MLR (`Sales ~ YT + Insta + Print`)?",
      "options": [
        {
          "label": "A",
          "text": "Print spend moved alongside YouTube/Insta spend, so SLR Print falsely absorbed digital revenue lift that MLR strips away cleanly"
        },
        {
          "label": "B",
          "text": "Print causes customers to leave the store"
        },
        {
          "label": "C",
          "text": "Multiple regression averages slopes to zero"
        },
        {
          "label": "D",
          "text": "Print spend was entered in negative numbers"
        }
      ],
      "correct": "A",
      "explanation": "Controlling for digital channels exposes Print's omitted-variable illusion immediately."
    },
    {
      "id": 2,
      "scenario": "Given Sales(₹L) = 2.5 + 0.16·YT(₹k) + 0.28·Insta(₹k), shifting ₹15k FROM YouTube INTO Instagram keeping total budget unchanged changes expected monthly revenue by:",
      "options": [
        {
          "label": "A",
          "text": "15 × (0.28 - 0.16) = +₹1.80 Lakhs/month"
        },
        {
          "label": "B",
          "text": "15 × (0.28 + 0.16) = +₹6.60 Lakhs/month"
        },
        {
          "label": "C",
          "text": "+₹0.12 Lakhs"
        },
        {
          "label": "D",
          "text": "Zero change because total spend is fixed"
        }
      ],
      "correct": "A",
      "explanation": "-15(0.16) + 15(0.28) = +15(0.12) = +₹1.80 Lakhs higher expected revenue on identical total spend!"
    }
  ],
  "labFileName": "worked_example_2_sales_using_multiple_advertising_channels_lab.py",
  "teacherNote": "This Marketing Mix example is based directly on the classic ISLR Advertising case adapted to Indian digital channels (YouTube, Instagram, Print in ₹): contrast SLR illusion vs MLR attribution clearly!"
};

export default function Topic10() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
