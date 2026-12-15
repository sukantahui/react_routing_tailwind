import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic18_files/worked_example_2_customer_churn_case_study_lab.py?raw";
import noteText from "./topic18_files/topic18_note.txt?raw";
import { questions } from "./topic18_files/topic18_questions.js";

const TOPIC_DATA = {
  "topicIndex": 18,
  "title": "Worked Example 2: Customer churn case study",
  "badgeCategory": "Worked Case Study 2 • Retention Revenue Model, Usage Slope, Lift@10% & Bayes ROI Cutoff",
  "heroSummary": "Execute Worked Example 2 end-to-end: transforming raw telecom/SaaS monthly logs into **14-day vs 60-day Usage Drop Ratios**, splitting cleanly by **Customer_ID + Future Month**, tuning **Logistic vs Non-Linear Stump/Tree Pipeline** via PR-AUC & **Decile Lift**, and routing **Net-Positive LTV Winbacks**!",
  "kpis": [
    {
      "label": "Feature Star",
      "value": "Usage Slope Ratio",
      "sub": "Drops early before expiry"
    },
    {
      "label": "Leak Shield",
      "value": "7-Day Gap + ID Split",
      "sub": "Zero post-cancel overlap"
    },
    {
      "label": "Core Metric",
      "value": "PR-AUC + Lift@10%",
      "sub": "Ranks top churn deciles"
    },
    {
      "label": "ROI Rule",
      "value": "tau* = C_FP/(C_FP+C_FN)",
      "sub": "Maximizes Rupee Net Save"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Complete Pipeline Runs in Worked Example 2?",
      "body": "Starting from skewed churn (`~14%`), we engineer pre-cutoff behavioral velocity (`usage_last14 / usage_prior60`), split cleanly by untouched future snapshot cohort, compare **Baseline (`0 tickets + flat usage`)** vs **Scaled Logistic Regression**, optimize **Bayes Net Rupee Profit cutoff**, and verify **Top-Decile Lift**!",
      "bulletPoints": [
        "Involuntary payment failures split out before discretionary winback scoring",
        "LTV varies across accounts (`priority = P(Churn)*Save_Rate*LTV - Offer_Cost`)",
        "Emits exact retention script hint (`e.g. Unresolved Billing Tickets = 3`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Lifetime Totals Miss Sudden Chilling Subscribers",
      "body": "Long-tenured VIPs carry huge cumulative login counts even after falling silent this month! Velocity ratios (`recent / prior`) plus billing ticket surges catch quiet departures cleanly weeks ahead."
    },
    {
      "tag": "HOW",
      "heading": "How 5-Fold CV PR-AUC & Bayes Offer ROI Optimize Real Profit",
      "body": "Benchmark candidates on 5-Fold Stratified CV -> tune cutoff `tau*` maximizing **Net Retained Margin (`Saved_LTV - Offer_Cost`)** on OOF probabilities -> refit on Train Pool -> certify once on Future Month Holdout checking Decile Lift & Profit!"
    },
    {
      "tag": "WHEN",
      "heading": "When High-Churn Customers Still Shouldn't Receive Price Discounts",
      "body": "Whenever customer LTV < Offer Cost OR Uplift tests show coupon fails to move `Lost Causes`, swap pricey price cuts for zero-cost onboarding help or skip contact."
    }
  ],
  "metaphors": [
    {
      "title": "Customer Flight Thermometer Checking Rate-of-Change",
      "text": "Total altitude tells you a plane flew nicely until now; vertical drop velocity (`ft/min`) tells pilots to pull up right now!"
    },
    {
      "title": "Precision Retention Investment Portfolio",
      "text": "Invest ₹350 calling/voucher budget strictly where `P(Churn) * Save_Prob * LTV > ₹350`—earning positive ROI on every outreach tranche."
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 2 Churn Strategy Profit Comparison",
    "headers": [
      "Outreach Policy",
      "Customers Called",
      "Net Retained Profit (vs Calling Zero)",
      "Why"
    ],
    "rows": [
      [
        "No Outreach (Do Nothing)",
        "0",
        "₹0 Baseline",
        "Loses full preventable churn revenue"
      ],
      [
        "Blind Blanket Offer (Call All)",
        "100%",
        "Negative / Low Margin",
        "Pays costly offers to ~85% non-churners!"
      ],
      [
        "Naive `0.50` Cutoff Only",
        "~6% flagged",
        "Positive yet Sub-Optimal",
        "Misses borderline `P=0.25..0.45` high-LTV VIPs!"
      ],
      [
        "Bayes / LTV-Aware Cutoff (`tau*`)",
        "Top ROI Bracket",
        "Highest Net Profit + High Lift!",
        "Targets high-risk × high-margin accounts cleanly"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Usage Velocity Ratio",
      "definition": "Normalized ratio comparing recent engagement window against user's own historical rolling baseline.",
      "relevance": "Detects personal slowdown instantly."
    },
    {
      "term": "Net Retained Value",
      "definition": "Expected saved LTV from successful intervention minus campaign + discount outlay.",
      "relevance": "Unifies ML score with finance P&L."
    },
    {
      "term": "Decile Lift Chart",
      "definition": "Bar chart displaying churn rate per predicted probability decile (`top 10%` down to `bottom 10%`).",
      "relevance": "Verifies ranking calibration across tiers."
    },
    {
      "term": "Temporal Holdout Cohort",
      "definition": "Evaluating future calendar month (`Oct`) purely on pipelines learned on past snapshots (`Jan–Aug`).",
      "relevance": "Guarantees resilience to seasonal churn shift."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Customer-Specific Profit Breakeven",
      "equation": "Reach_Out_i  iff  P_hat_i * Save_Rate * LTV_i  >  Offer_Cost",
      "note": "Adapts decision cutoff dynamically to individual account value rather than one rigid scalar!"
    },
    {
      "name": "Behavioral Velocity Slope",
      "equation": "Velocity_i = (Usage_14d + 1) / (Usage_Prior_60d_Avg14 + 1)",
      "note": "Laplace `+1` smooths zero division cleanly on brand-new low-activity users."
    }
  ],
  "caseStudies": [
    {
      "domain": "Worked Case Outcome",
      "title": "Dynamic LTV-Aware Cutoffs Beat Flat 0.50 & Blanket Promos by +40% Net Profit",
      "detail": "Trained Scaled Logistic on `{Usage_Slope, Tickets_30d, Tenure_Months}` with strict future-month holdout (`n=180`).",
      "outcome": "Delivered `> 2.5x` Top-Decile Lift and strictly higher net rupee savings vs flat 0.50 cutoff."
    },
    {
      "domain": "Retention Agent Script Automation",
      "title": "Dynamic Reason Codes Guided Empathy Calls",
      "detail": "CRM popped exact reason (`Billing Tickets=4` vs `Usage Drop -60%`) directly inside agent dialer UI.",
      "outcome": "Technical support fixes replaced generic discounts smoothly cleanly raising save rates."
    }
  ],
  "pitfalls": [
    "Training on raw `Customer_ID` rows randomly across overlapping months (`temporal + entity leak`).",
    "Calling zero-profit low-LTV subscribers simply because `P(Churn) = 0.88`.",
    "Evaluating solely on flat Accuracy when 85%+ stay cleanly (`Dummy baseline trap`)."
  ],
  "bestPractices": [
    "Engineer smoothed engagement velocity ratios (`+1` denominator smoothing).",
    "Evaluate PR-AUC, Decile Lift@10–20%, and Rupee Net Retained Value.",
    "Maintain permanent 10% randomized uncontacted control slice to prove live campaign uplift."
  ],
  "hintPrompt": "Select `Telecom Churn (Logistic + Cost Cutoff)` in Case Studio or inspect Topic 18's Worked Example 2 lab proving LTV-aware ROI dominance over blanket and 0.50 policies!",
  "diagnosticQuestions": [
    {
      "id": "t18_d1",
      "scenario": "Customer 1 has `P(Churn)=0.30, LTV=₹12,000`; Customer 2 has `P(Churn)=0.70, LTV=₹800` (`Save_Rate=0.40, Offer_Cost=₹400`). Which generates POSITIVE expected net retention profit?",
      "options": [
        {
          "label": "A",
          "text": "Strictly Customer 1 (`0.30*0.40*12000 - 400 = +₹1,040`); Customer 2 LOSES `-₹176` (`0.70*0.40*800 - 400`)!"
        },
        {
          "label": "B",
          "text": "Strictly Customer 2 because `0.70 > 0.50`"
        },
        {
          "label": "C",
          "text": "Both earn equal net value"
        },
        {
          "label": "D",
          "text": "Neither should be scored"
        }
      ],
      "correct": "A",
      "explanation": "Account-value-aware ROI beats blind probability thresholds every single time!"
    },
    {
      "id": "t18_d2",
      "scenario": "Why add `+1` smoothing inside `Velocity = (Usage_14d + 1) / (Baseline_Avg + 1)`?",
      "options": [
        {
          "label": "A",
          "text": "Prevents zero-division explosions when newly dormant customers hit `0` prior baseline activity"
        },
        {
          "label": "B",
          "text": "Converts discrete counts into One-Hot flags"
        },
        {
          "label": "C",
          "text": "Multiplies Logistic weights automatically"
        },
        {
          "label": "D",
          "text": "Eliminates need for StandardScaler"
        }
      ],
      "correct": "A",
      "explanation": "Additive Laplace smoothing stabilizes division ratios across sparse/zero baseline activity."
    }
  ],
  "labFileName": "worked_example_2_customer_churn_case_study_lab.py",
  "teacherNote": "Worked Example 2 proves a vital truth of applied ML: predictive probability is only half the product—multiplying calibrated `P(Churn)` by `Save_Rate * LTV - Offer_Cost` creates real commercial profit!"
};

export default function Topic18() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
