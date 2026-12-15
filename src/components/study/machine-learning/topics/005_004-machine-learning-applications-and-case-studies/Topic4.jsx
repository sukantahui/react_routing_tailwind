import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic4_files/ml_applications_in_marketing_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import { questions } from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "ML applications in marketing",
  "badgeCategory": "Growth & CRM Analytics • Uplift Modeling, Customer LTV, Propensity & ROI",
  "heroSummary": "Marketing ML moves beyond naive purchase propensity (`paying coupons to people already buying!`) toward **Uplift / Incremental ROI**, **Customer Lifetime Value (CLV)**, **RFM Clustering**, and **Ad Attribution** tested via randomized Holdout Control cohorts.",
  "kpis": [
    {
      "label": "Golden Goal",
      "value": "Incremental Uplift",
      "sub": "P(Buy|Treat) - P(Buy|Ctrl)"
    },
    {
      "label": "Cost Trap",
      "value": "Sure Things",
      "sub": "Don't discount natural buyers!"
    },
    {
      "label": "Key Metric",
      "value": "Qini AUC / ROI@K",
      "sub": "Control-adjusted profit"
    },
    {
      "label": "Verification",
      "value": "A/B Holdout 10%",
      "sub": "Proves causal campaign lift"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Separates Propensity Scoring From Incremental Uplift Modeling?",
      "body": "Propensity predicts who converts overall (`P(Y=1|X)`). Uplift estimates the **causal net change** triggered by a campaign/discount: separating **Persuadables** (who convert *only* with coupon) from **Sure Things** (buy anyway -> wasted discount!) and **Sleeping Dogs** (unsubscribing when emailed!).",
      "bulletPoints": [
        "Persuadables: Positive uplift (`target exclusively!`)",
        "Sure Things: Convert without coupon (`save discount budget!`)",
        "Lost Causes / Sleeping Dogs: Never waste spend or annoy!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Targeting Top Purchase Propensity Scores Burns Margin",
      "body": "Sending 20%-off vouchers strictly to highest-propensity shoppers hands margin away to loyal buyers who would pay full price organically!",
      "bulletPoints": [
        "Randomized A/B treatment-vs-control training data unlocks causal uplift",
        "Evaluate incremental net profit `(Margin - CouponCost) * Uplift`",
        "Avoid post-click leakage in Lookalike & Conversion predictors"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How T-Learner / Two-Model Uplift & CLV Models Work Together",
      "body": "Train Model_T on randomly treated shoppers and Model_C on randomly withheld controls; score Uplift `τ(x) = P_T(x) - P_C(x)`, ranking segments by Qini ROI curves under fixed marketing budget."
    },
    {
      "tag": "WHEN",
      "heading": "When Simple RFM Segments Beat Complex Uplift Ensembles",
      "body": "Before an organization collects randomized A/B treatment/control logs, clean RFM (`Recency, Frequency, Monetary`) K-Means clusters + descriptive funnel rules provide immediate value without false causal claims."
    }
  ],
  "metaphors": [
    {
      "title": "Watering Plants Only When They Need Rain",
      "text": "Pouring fertilizer on lush healthy crops wastes supply (Sure Things), drowning dead roots (Lost Causes) does nothing; Uplift targets parched Persuadables!"
    },
    {
      "title": "Control Holdout as the Reality Mirror",
      "text": "Without leaving 10% un-emailed control shoppers cleanly aside, seasonal sales spikes falsely look like email genius."
    }
  ],
  "comparisonTable": {
    "title": "The Four Customer Uplift Quadrants",
    "headers": [
      "Segment",
      "Control Conv",
      "Treated Conv",
      "Optimal Action"
    ],
    "rows": [
      [
        "Persuadables",
        "Low (10%)",
        "High (48%)",
        "Send Campaign / Offer (+38% Lift!)"
      ],
      [
        "Sure Things",
        "High (85%)",
        "High (86%)",
        "Do NOT Discount (Save Margin!)"
      ],
      [
        "Lost Causes",
        "Low (2%)",
        "Low (3%)",
        "Do NOT Spend Ad Budget"
      ],
      [
        "Sleeping Dogs",
        "Medium (25%)",
        "Low (12%)",
        "Suppress Contact (Negative Lift!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Incremental Uplift",
      "definition": "Causal probability difference between treated outcome and untreated counterfactual baseline.",
      "relevance": "Stops giving coupons to organic buyers."
    },
    {
      "term": "Two-Model (T-Learner)",
      "definition": "Fitting separate outcome predictors for Treatment and Control cohorts and subtracting predictions.",
      "relevance": "Simple baseline uplift estimator."
    },
    {
      "term": "Qini Curve",
      "definition": "Cumulative incremental conversions achieved when targeting top-ranked uplift deciles.",
      "relevance": "Primary uplift ranking benchmark."
    },
    {
      "term": "Sleeping Dogs",
      "definition": "Customers alienated into churning or unsubscribing by unsolicited outreach.",
      "relevance": "Targeting them destroys net revenue."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Individual Treatment Uplift (T-Learner)",
      "equation": "Uplift(x) = P(Buy | x, Treated=1) - P(Buy | x, Control=0)",
      "note": "Targets Persuadables cleanly whenever Margin * Uplift(x) > Coupon_Cost."
    },
    {
      "name": "Expected Net Campaign ROI",
      "equation": "Net_Gain = sum_{targeted} [ Uplift_i * Margin - P_T,i * Discount_Cost ]",
      "note": "Subtracts discount leakage lost on Sure Things inside campaign."
    }
  ],
  "caseStudies": [
    {
      "domain": "D2C Fashion Brand (Bengaluru/Kolkata)",
      "title": "Stopping 25%-Off Voucher Waste on Loyal Buyers",
      "detail": "Replaced Purchase Propensity model with Two-Model Uplift over 50k randomized A/B mailer history.",
      "outcome": "Cut coupon spend 42% while preserving identical net sales (+18% net margin gain)."
    },
    {
      "domain": "SaaS B2B Trial Conversion",
      "title": "Suppressing Sleeping-Dog Spam Unsubscribes",
      "detail": "Uplift audit spotted power trial users unsubscribing after aggressive daily sales calls.",
      "outcome": "Switching calls solely to mid-funnel stalled teams lifted conversion +11%."
    }
  ],
  "pitfalls": [
    "Training uplift models on biased historical coupons sent exclusively to VIPs (`no random control`).",
    "Claiming ML impact without a live un-emailed control group.",
    "Ignoring channel fatigue caps (`too many emails weekly`)."
  ],
  "bestPractices": [
    "Always log clean randomized 10% Control holdout tags permanently.",
    "Optimize Net Margin after coupon/ad spend, never raw gross revenue alone.",
    "Combine Churn Risk with Uplift before dispatching costly discounts."
  ],
  "hintPrompt": "In Studio mode above (`Marketing Churn & Uplift`), examine why targeting high churn or high propensity blindly destroys budget without Uplift Control tracking!",
  "diagnosticQuestions": [
    {
      "id": "t4_d1",
      "scenario": "Customer Group X converts at 82% WITHOUT a ₹200 discount and 84% WITH a ₹200 discount (gross margin ₹500). Should ML send the voucher?",
      "options": [
        {
          "label": "A",
          "text": "NO — Sure Thing! Expected net margin drops sharply (`₹500*0.82=410` vs `₹300*0.84=252`)"
        },
        {
          "label": "B",
          "text": "YES — 84% is high propensity accuracy"
        },
        {
          "label": "C",
          "text": "YES — increase voucher to ₹400"
        },
        {
          "label": "D",
          "text": "Only on Decision Trees"
        }
      ],
      "correct": "A",
      "explanation": "Giving discounts to Sure Things subsidizes organic purchases (`+2% lift cost ₹200 per buyer`)."
    },
    {
      "id": "t4_d2",
      "scenario": "Why is randomized Treatment vs Control training essential for Uplift modeling?",
      "options": [
        {
          "label": "A",
          "text": "Eliminates selection confounding so `P_T - P_C` measures true causal offer effect"
        },
        {
          "label": "B",
          "text": "Speeds up OneHotEncoding"
        },
        {
          "label": "C",
          "text": "Forces K-Means clusters into 4 quadrants"
        },
        {
          "label": "D",
          "text": "Removes need for Cross-Validation"
        }
      ],
      "correct": "A",
      "explanation": "Without randomization, historical targeting bias confounds customer traits with campaign treatment."
    }
  ],
  "labFileName": "ml_applications_in_marketing_lab.py",
  "teacherNote": "Great marketing ML never bribes people who already planned to buy today—always test against a true Control group and measure net incremental rupee profit!"
};

export default function Topic4() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
