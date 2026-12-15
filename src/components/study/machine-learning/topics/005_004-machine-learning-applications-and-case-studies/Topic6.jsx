import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic6_files/customer_churn_prediction_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import { questions } from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Customer churn prediction",
  "badgeCategory": "Case Study • Retention Modeling, Observation Windows, PR-AUC & Winback ROI",
  "heroSummary": "Customer Churn Prediction identifies subscribers likely to cancel **30 days ahead**—requiring clean **observation/prediction windows**, **survival/usage-trend slopes**, **retention offer cost optimization**, and avoiding **`cancel_ticket` target leakage**.",
  "kpis": [
    {
      "label": "Horizon",
      "value": "T+30 Day Alert",
      "sub": "Act before cancellation click"
    },
    {
      "label": "Strongest Signal",
      "value": "Usage Delta Slope",
      "sub": "-30% drop beats raw total!"
    },
    {
      "label": "Top Leak",
      "value": "Retention/Refund Log",
      "sub": "Happens AFTER quit intent"
    },
    {
      "label": "Decision",
      "value": "Retention ROI Curve",
      "sub": "Offer vs Save Margin"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Defines a Clean Churn Prediction Problem?",
      "body": "Churn defines clear behavioral windows: **Observation Window (`t-90d .. t`)** extracts contract tenure, usage decline velocity, and billing failures; **Prediction Window (`t .. t+30d`)** labels cancellation.",
      "bulletPoints": [
        "Contractual Churn (`Telco / SaaS non-renewal`)",
        "Non-Contractual Churn (`D2C silent inactivity > 60d`)",
        "Usage velocity features (`calls_last_14d / calls_prev_14d`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Post-Cancel Leaks & Blind Discounting Wreck Churn Projects",
      "body": "Including `'account_suspension_fee'` or `'exit_survey_sent'` flags predicts churn AFTER the customer already left (`99% CV AUC, 0% live usefulness`). Also, bribing low-LTV chronic abusers burns margin!",
      "bulletPoints": [
        "Strict temporal cutoff `feature_ts <= t_snapshot`",
        "Combine `P(Churn)` with `Customer Value (LTV)` and `Offer Uplift`",
        "Evaluate `PR-AUC`, `Lift@Top-Decile`, and calibrated `Log-Loss`"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Logistic/GBDT Pipelines & Dynamic Cutoffs Ship Safely",
      "body": "Compute rolling trend slopes over past 14/30 days, wrap imputers & scalers inside Pipeline split cleanly by `Customer_ID` and month, then route top net-expected-save deciles to proactive outreach."
    },
    {
      "tag": "WHEN",
      "heading": "When High-Churn Customers Should NOT Receive Retention Offers",
      "body": "If saving an unprofitable discount-hunter costs ₹500 while their residual LTV sits at ₹200—or if they churn regardless of coupon (`Lost Cause`)—let them exit gracefully."
    }
  ],
  "metaphors": [
    {
      "title": "Declining Pulse vs Flatline Monitor",
      "text": "Total lifetime minutes look high on a 3-year user who stopped logging in last fortnight—only the **trend drop ratio** catches silent detachment early."
    },
    {
      "title": "Saving VIP Value, Not Chasing Every Exit",
      "text": "Spend retention budget proportional to remaining Lifetime Value × Uplift probability."
    }
  ],
  "comparisonTable": {
    "title": "Churn Feature Engineering: Leaky vs Valid Early Signals",
    "headers": [
      "Candidate Signal",
      "Temporal Status",
      "Decision"
    ],
    "rows": [
      [
        "`usage_ratio_14d_vs_60d`",
        "Valid Pre-Cutoff Slope",
        "Keep (High Predictive Signal!)"
      ],
      [
        "`unresolved_billing_tickets_30d`",
        "Valid Friction Driver",
        "Keep & expose as call script reason"
      ],
      [
        "`auto_pay_mandate_revoked_post_t`",
        "Future / Quit Trigger",
        "REJECT — Target Leakage!"
      ],
      [
        "`final_retention_discount_applied`",
        "Post-Decision Outcome",
        "REJECT — Target Leakage!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Usage Velocity / Delta",
      "definition": "Ratio or difference between recent 14-day engagement and prior 60-day baseline.",
      "relevance": "Detects silent cooling ahead of expiry."
    },
    {
      "term": "Decile Lift",
      "definition": "Churn concentration in Top 10% risk scores divided by global churn base rate.",
      "relevance": "Standard retention team KPI."
    },
    {
      "term": "Observation Gap (Buffer)",
      "definition": "Short freeze (`e.g. 7 days`) between snapshot features and label window to verify early actionability.",
      "relevance": "Guarantees ops team time to call."
    },
    {
      "term": "Involuntary Churn",
      "definition": "Cancellations triggered by expired credit cards/failed UPI mandates rather than dissatisfaction.",
      "relevance": "Solved by retry billing, not coupons!"
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Expected Net Retention Value",
      "equation": "Save_Value = P(Churn) * Save_Prob * LTV - Campaign_Cost",
      "note": "Outreach strictly profitable whenever expected saved LTV exceeds offer + contact expense."
    },
    {
      "name": "Top-Decile Churn Lift",
      "equation": "Lift@10% = Churn_Rate(Top_10%_Scores) / Churn_Rate(Overall)",
      "note": "E.g., 4.2x Lift means top decile isolates over 40% of total churners!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Fiber Broadband ISP (Kolkata Metro)",
      "title": "Separating Involuntary UPI Auto-Pay Failures From Service Churn",
      "detail": "Discovered 32% of monthly cancels stemmed from expired card mandates rather than network slowdowns.",
      "outcome": "Routing payment failures to SMS update links + speed issues to proactive technician visits lifted saved margin +26%."
    },
    {
      "domain": "EdTech Annual Subscription",
      "title": "14-Day Engagement Slope Triggered Renewal Coaching",
      "detail": "Trained calibrated Logistic model across 12 monthly snapshots strictly respecting Customer_ID splits.",
      "outcome": "Top 15% outreach lift hit 3.8x vs random baseline."
    }
  ],
  "pitfalls": [
    "Training on one customer across overlapping January/February snapshots randomly across Train & Test.",
    "Mixing involuntary card expiry churners blindly with price-sensitive competitors.",
    "Offering automatic discounts to low-risk subscribers (`trains customers to threaten cancel!`)."
  ],
  "bestPractices": [
    "Split strictly by `Customer_ID` and future month (`Train Jan-Aug -> Test Sep-Oct`).",
    "Insert a 7–14 day action buffer gap between snapshot cutoff and churn event.",
    "Separate Voluntary vs Involuntary churn pipelines completely."
  ],
  "hintPrompt": "Select `Telecom Churn (Logistic + Cost Cutoff)` in the Studio below and toggle `High Risk` vs `Borderline` while testing Bayes cutoff τ*!",
  "diagnosticQuestions": [
    {
      "id": "t6_d1",
      "scenario": "Why insert a 7-day buffer gap between `Observation Snapshot t` and `Prediction Window` in monthly churn modeling?",
      "options": [
        {
          "label": "A",
          "text": "Prevents last-second cancel clicks from masquerading as early warnings and gives retention ops time to intervene"
        },
        {
          "label": "B",
          "text": "Shrinks CSV disk size cleanly"
        },
        {
          "label": "C",
          "text": "Improves K-Means cluster inertia"
        },
        {
          "label": "D",
          "text": "Forces Decision Trees to use entropy"
        }
      ],
      "correct": "A",
      "explanation": "Without an actionable buffer, models detect same-day intent too late for outreach."
    },
    {
      "id": "t6_d2",
      "scenario": "With overall monthly churn at 8%, the top 10% scored subscribers show 36% actual churn. What is Decile Lift@10%?",
      "options": [
        {
          "label": "A",
          "text": "4.5x (`36% / 8%`)"
        },
        {
          "label": "B",
          "text": "0.22x"
        },
        {
          "label": "C",
          "text": "28%"
        },
        {
          "label": "D",
          "text": "3.6x"
        }
      ],
      "correct": "A",
      "explanation": "Lift@10% = Top-Decile Rate / Base Rate = 0.36 / 0.08 = 4.5x concentration."
    }
  ],
  "labFileName": "customer_churn_prediction_lab.py",
  "teacherNote": "Distinguish Involuntary card-failure churn from Voluntary dissatisfaction, compute clean 14-day engagement drop ratios, and prioritize retention calls by Saved LTV minus Coupon Cost!"
};

export default function Topic6() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
