import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic2_files/ml_applications_in_finance_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import { questions } from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "ML applications in finance",
  "badgeCategory": "FinTech & Banking • Credit PD Scoring, Fraud, Expected Loss & Regulation",
  "heroSummary": "Finance ML runs on **Expected Rupee Loss (`PD × LGD × EAD`)**, **sub-millisecond Fraud Detection (`0.2%` extreme imbalance)**, and strict regulatory explainability (`Adverse-Action Reason Codes` + `Disparate Impact` compliance).",
  "kpis": [
    {
      "label": "Core Equation",
      "value": "EL = PD × LGD × EAD",
      "sub": "Calibrated PD required!"
    },
    {
      "label": "Fraud Skew",
      "value": "0.1% – 0.5%",
      "sub": "PR-AUC beats 99.8% Acc!"
    },
    {
      "label": "Compliance",
      "value": "Reason Codes",
      "sub": "No black-box rejections"
    },
    {
      "label": "Trap",
      "value": "Reject Inference",
      "sub": "Never saw rejected defaults"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Makes Financial ML Distinct From Standard Tabular ML?",
      "body": "Unlike equal-cost classification, rejecting safe borrowers costs interest (`Cost_FP`) while funding one default costs full principal minus recovery (`LGD × EAD`, ~10x bigger!). Plus real-time fraud scoring needs `< 15ms` inference.",
      "bulletPoints": [
        "Credit Underwriting: Calibrated Probability of Default (PD)",
        "Real-Time Card Fraud: Streaming features + extreme skew (`1 in 500`)",
        "Algorithmic Markets: Strict non-stationary lookahead prohibition"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Fraud Accuracy & Uncalibrated Probabilities Lose Money",
      "body": "On `0.2%` credit-card fraud, a constant `0` baseline scores `99.8%` Accuracy while bleeding crores! Meanwhile, multiplying uncalibrated Random Forest votes into `PD × Loan_Amount` distorts interest pricing completely.",
      "bulletPoints": [
        "Evaluate Fraud via PR-AUC & Value-Weighted Recall",
        "Evaluate Credit via Log-Loss/Brier + Expected Net Profit",
        "Respect delayed default observation windows (`90+ DPD`)"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Scorecards, GBDT & Velocity Pipelines Coexist Safely",
      "body": "Card gateways score rolling velocity (`txns_10min`, `distance_km_last_txn`) in real time, pairing Logistic / Monotonic GBDT models with human fraud ops queues and regulatory audit logs."
    },
    {
      "tag": "WHEN",
      "heading": "When Reject Inference Bias Corrupts Retraining",
      "body": "Banks only observe actual defaults among **previously approved applicants**. Blindly retraining on approved accounts ignores rejected segments—requiring controlled exploration or bureau track inference."
    }
  ],
  "metaphors": [
    {
      "title": "Insurance Actuary Pricing Per-Rupee Risk",
      "text": "A bank doesn't guess 'Good vs Bad'—it estimates exact default probabilities `p` so `Profit(1-p) - Loss(p) > 0` across loan tiers."
    },
    {
      "title": "Airport Baggage Scanner Speed + Audit Trail",
      "text": "Transactions clear in milliseconds while flagged loans immediately generate legal, human-readable adverse-action explanations."
    }
  ],
  "comparisonTable": {
    "title": "Financial ML Application Comparison",
    "headers": [
      "Domain Problem",
      "Skew / Scale",
      "Primary Metric",
      "Regulatory / Latency Guard"
    ],
    "rows": [
      [
        "Card Transaction Fraud",
        "0.1%–0.5% Fraud",
        "PR-AUC & ₹ Net Saved",
        "< 15ms SLA + step-up OTP"
      ],
      [
        "Personal Loan Credit PD",
        "3%–12% Default",
        "ROC-AUC, Brier, Profit",
        "ECOA/RBI Reason Codes + DI >= 0.8"
      ],
      [
        "ATM Cash Demand Forecast",
        "Continuous Skew",
        "WAPE & Asymmetric Pinball",
        "TimeSeriesSplit + holiday flags"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Expected Loss (EL)",
      "definition": "PD (Probability of Default) × LGD (Loss Given Default) × EAD (Exposure At Default).",
      "relevance": "Prices interest rates and approval cutoffs."
    },
    {
      "term": "Reject Inference",
      "definition": "Bias correction problem because unpaid default outcomes are missing on previously declined loans.",
      "relevance": "Stops selection bias in credit retrains."
    },
    {
      "term": "Adverse-Action Code",
      "definition": "Mandatory plain explanation listing top negative factors driving a credit denial.",
      "relevance": "Required under banking consumer law."
    },
    {
      "term": "Monotonic Constraint",
      "definition": "Enforcing that higher DTI or past delinquencies never paradoxically decrease predicted risk.",
      "relevance": "Ensures intuitive, auditable credit decisions."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Expected Rupee Loan Utility",
      "equation": "E[Profit] = (1 - PD) * Interest_Income - PD * (LGD * Principal)",
      "note": "Approve strictly when E[Profit] > 0 -> break-even PD* = Margin / (Margin + LGD)."
    },
    {
      "name": "Fraud Rolling Velocity",
      "equation": "Velocity_1h = Count(txns in [t - 3600s, t]) per Card_Hash",
      "note": "Strict backward window avoids future transaction lookahead leakage."
    }
  ],
  "caseStudies": [
    {
      "domain": "MSME Digital Lending (Kolkata)",
      "title": "Replacing Flat 0.50 Cutoff with Loan-Size Utility",
      "detail": "Flat 0.50 cutoff rejected ₹1L low-loss short working-capital loans while funding ₹15L risky loans near 0.45 PD.",
      "outcome": "Switching to break-even PD* = Margin / (Margin + LGD) boosted portfolio return +21%."
    },
    {
      "domain": "UPI Payment Switch",
      "title": "Velocity + Device Change Features Cut False OTP Declines",
      "detail": "Replaced brittle static ₹10k rule with Logistic + Monotonic feature scoring in 4ms.",
      "outcome": "Caught 84% fraud value while dropping false declines on genuine merchants by 38%."
    }
  ],
  "pitfalls": [
    "Celebrating 99.8% raw accuracy on 0.2% credit-card fraud.",
    "Allowing future repayment or collection calls columns into underwriting X.",
    "Dropping gender yet keeping spouse/surname or segregated neighborhood proxies."
  ],
  "bestPractices": [
    "Evaluate Expected Rupee Profit curves alongside PR-AUC and Brier Score.",
    "Use strictly backward sliding windows for streaming velocity features.",
    "Test Disparate Impact and monotonic sanity before production release."
  ],
  "hintPrompt": "Select `Finance (Credit & Fraud Scoring)` in the Studio above and note why Reject Inference and Expected Loss break flat Accuracy rules!",
  "diagnosticQuestions": [
    {
      "id": "t2_d1",
      "scenario": "A ₹1,00,000 loan earns ₹12,000 net interest margin if repaid, and loses LGD = ₹60,000 if defaulted. What is maximum acceptable default probability PD*?",
      "options": [
        {
          "label": "A",
          "text": "12 / (12 + 60) = 16.7%"
        },
        {
          "label": "B",
          "text": "50.0% default threshold"
        },
        {
          "label": "C",
          "text": "60 / (12 + 60) = 83.3%"
        },
        {
          "label": "D",
          "text": "100 / 12 = 8.33"
        }
      ],
      "correct": "A",
      "explanation": "Expected profit (1-p)*12k - p*60k = 0 gives p* = 12 / (12 + 60) = 0.167."
    },
    {
      "id": "t2_d2",
      "scenario": "Why are algorithmic trading backtests using random K-Fold invalid?",
      "options": [
        {
          "label": "A",
          "text": "Random folds leak tomorrow's prices/volatility regimes into today's training"
        },
        {
          "label": "B",
          "text": "Stocks don't support floating numbers"
        },
        {
          "label": "C",
          "text": "CV takes too few iterations"
        },
        {
          "label": "D",
          "text": "ROC-AUC isn't defined on returns"
        }
      ],
      "correct": "A",
      "explanation": "Financial series require strict walk-forward (`Expanding Window / Purged TimeSeriesSplit`) validation."
    }
  ],
  "labFileName": "ml_applications_in_finance_lab.py",
  "teacherNote": "Financial ML isn't about highest abstract AUC—it's about calibrated Expected Loss, zero future timestamp leaks, and legally defensible adverse-action reason codes."
};

export default function Topic2() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
