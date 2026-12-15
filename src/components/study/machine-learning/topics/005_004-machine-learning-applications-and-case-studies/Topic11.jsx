import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic11_files/loan_approval_prediction_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import { questions } from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Loan approval prediction",
  "badgeCategory": "Credit Underwriting • Debt-to-Income, Expected Profit PD*, Monotonic Rules & Fair Lending",
  "heroSummary": "Loan Approval Prediction bridges **Probability of Default (PD)** scoring with **Unit-Economics Credit Thresholds (`PD < Margin/(Margin+LGD)`)**, mandatory **Regulatory Reason Codes**, and strict **Equal Opportunity / Four-Fifths Fair Lending checks**.",
  "kpis": [
    {
      "label": "Decision Rule",
      "value": "Bayes PD* Cutoff",
      "sub": "Margin / (Margin + LGD)"
    },
    {
      "label": "Audit Gate",
      "value": "Reason Codes",
      "sub": "Legal adverse explanation"
    },
    {
      "label": "Sanity Check",
      "value": "Monotonic Risk",
      "sub": "Higher DTI -> never lower PD"
    },
    {
      "label": "Fairness Floor",
      "value": "DI >= 0.80",
      "sub": "Audit proxy columns!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Components Comprise a Compliant Loan Underwriting ML System?",
      "body": "Unlike binary toys guessing `'Y/N'`, credit scoring maps verified application ratios (`DTI, Credit Utilization, Bureau History, Verified Income`) to calibrated **Default Probability (PD)**, driving profit cutoffs (`Approve / Manual Underwrite / Decline`) plus human-readable denial reasons.",
      "bulletPoints": [
        "Debt-to-Income (`DTI = Monthly_EMI / Monthly_Income`) dominates stability",
        "Three-tier decisions (`Auto-Approve / Docs Verify / Decline`)",
        "Monotonic sanity ensures intuitive directional behavior"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive 0.50 Cutoffs, Post-Disbursal Leaks & Biased Proxies Fail Banks",
      "body": "Writing off one defaulted principal (`₹2,00,000`) wipes out profit from **10+ repaid loans (`₹20,000` interest each)**—making `0.50` default acceptance catastrophic (`break-even sits ~9%–16%`)! Furthermore, dropping Gender/Caste alone fails if correlated PIN codes leak identical bias.",
      "bulletPoints": [
        "`Reject Inference`: bank logs miss repayment truth on past rejected applicants",
        "Zero post-approval variables (`loan_disbursal_branch`, `first_emi_bounce`) inside X",
        "Calibration audit ensures PD matches empirical default cohorts across risk deciles"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Scorecards, Monotonic Trees & Adverse-Action Logs Integrate",
      "body": "Train regularized Logistic / Monotonic GBDT cleanly on point-in-time application features inside an Imputer+Scaler Pipeline, certify calibrated profit & Disparate Impact (`DI >= 0.80`) on temporal holdouts, and emit top-3 contributing negative risk features on every denial."
    },
    {
      "tag": "WHEN",
      "heading": "When Manual Human Credit Committees Should Retain Authority",
      "body": "Unusual self-employed cash-flow structures, natural disaster relief restructuring, or borderline `PD ≈ PD*` thin-file applicants deserve human underwriting review rather than rigid blind cutoffs."
    }
  ],
  "metaphors": [
    {
      "title": "Umbrella Underwriter Pricing Asymmetric Storms",
      "text": "Earning ₹15k premium while risking ₹150k payout demands rejecting risk strictly past `15/(15+150) ≈ 9%` default probability—never flipping a `50%` coin!"
    },
    {
      "title": "Open-Book Denial Letter Mandate",
      "text": "Applicants refused credit hold a legal right to hear specific addressable drivers (`'Credit Utilization 91% + 2 past 60-day delays'`), never `'Computer Vector 42 Says No'`."
    }
  ],
  "comparisonTable": {
    "title": "Naive Credit Classifier vs Production Lending System",
    "headers": [
      "Dimension",
      "Naive Tutorial Script",
      "Production Bank Underwriting"
    ],
    "rows": [
      [
        "Decision Threshold",
        "Fixed `p >= 0.50` (`catastrophic losses!`)",
        "Economics cutoff `PD* = Margin / (Margin + LGD)`"
      ],
      [
        "Target Framing",
        "Unweighted 0/1 Accuracy",
        "Expected Portfolio Profit, KS, PR-AUC, & Brier Calibration"
      ],
      [
        "Compliance",
        "Black-box score ignoring reasons",
        "Top-3 Adverse-Action Codes + Four-Fifths DI Audit"
      ],
      [
        "Missing Bureau History",
        "Impute global median (`hides no-history!`)",
        "Explicit `is_thin_file` tier -> Manual Income Docs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Debt-to-Income (DTI)",
      "definition": "Ratio of monthly fixed EMI/debt obligations divided by verified gross/net monthly income.",
      "relevance": "Top universal default driver."
    },
    {
      "term": "Disparate Impact (Four-Fifths)",
      "definition": "Ratio `Approval_Rate(Unprivileged) / Approval_Rate(Privileged)` expected >= 0.80 cleanly.",
      "relevance": "Baseline regulatory fairness screen."
    },
    {
      "term": "Weight of Evidence (WoE)",
      "definition": "Classic banking log-odds encoding `ln(% Non-Events / % Events)` stabilizing linear scorecards.",
      "relevance": "Transparent audit standard across banks."
    },
    {
      "term": "KS Statistic",
      "definition": "Maximum vertical gap between Cumulative True Default and Non-Default CDFs (`0.35–0.55` strong credit separation).",
      "relevance": "Classic consumer banking validation check."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Break-Even Default Approval Limit (PD*)",
      "equation": "PD* = Margin / (Margin + LGD)",
      "note": "Decline any application whose calibrated PD >= PD* (or route borderline to collateral/docs check)."
    },
    {
      "name": "Four-Fifths Fair Lending Screen",
      "equation": "DI = P(Approved | Group B) / P(Approved | Group A) >= 0.80",
      "note": "Violations require proxy-feature audit & threshold calibration review."
    }
  ],
  "caseStudies": [
    {
      "domain": "NBFC Two-Wheeler Finance (Eastern India)",
      "title": "Switching From 0.50 Accuracy Cutoff to Bayes PD* Prevented Write-Offs",
      "detail": "Calibrated DTI + Bureau Utilization Logistic model across 18,000 originations verified temporally (`2023 -> 2024`).",
      "outcome": "Adjusting cutoff from 0.50 down to 0.14 cut net write-offs 41% while funding profitable safe thin-files via utility-bill verification."
    },
    {
      "domain": "Consumer Micro-Credit Card",
      "title": "Eliminating Segregated Pin-Code Proxy Leakage Raised DI From 0.64 -> 0.89",
      "detail": "Pin-code feature implicitly mirrored neighborhood income stratification while adding negligible AUC (`+0.004`).",
      "outcome": "Dropping residential ZIP restored Four-Fifths compliance without hurting credit profit."
    }
  ],
  "pitfalls": [
    "Deploying `0.50` classification threshold on loans where default costs 8x interest earned.",
    "Including post-disbursal `bounce_count` or `first_repayment_status` inside origination features.",
    "Training on historical approved loans without acknowledging Rejected population blind spots."
  ],
  "bestPractices": [
    "Enforce origination snapshot strictly prior to approval vote (`zero EMI/disbursal logs`).",
    "Check monotonic risk response (`higher DTI / late payments must raise PD`).",
    "Emit automated Reason Codes & monitor Four-Fifths Disparate Impact quarterly."
  ],
  "hintPrompt": "Select `Loan Approval Risk (Credit PD Scoring)` in the Live Case Studio below—drag cutoff τ from `0.50` down to Bayes `τ*=0.09` and see how borderline `PD=0.14` flips safely to review/decline!",
  "diagnosticQuestions": [
    {
      "id": "t11_d1",
      "scenario": "If a loan yields ₹10,000 net interest profit (`FP miss`) and defaults cost ₹90,000 (`FN loss`), approving a borderline borrower with calibrated `PD = 0.18` leads to what expected outcome?",
      "options": [
        {
          "label": "A",
          "text": "Expected LOSS of `-₹8,000` (`0.82*10k - 0.18*90k`); Decline/Review because `0.18 > PD* (0.10)`!"
        },
        {
          "label": "B",
          "text": "Approve automatically because `0.18 < 0.50` default cutoff"
        },
        {
          "label": "C",
          "text": "Expected profit of `+₹18,000`"
        },
        {
          "label": "D",
          "text": "Zero expected variance"
        }
      ],
      "correct": "A",
      "explanation": "At `PD=0.18`, expected return is `8,200 - 16,200 = -8,000`. Break-even limit `PD* = 10/(10+90) = 0.10`!"
    },
    {
      "id": "t11_d2",
      "scenario": "Why might dropping `Gender` cleanly from training data STILL fail Equal Lending / Disparate Impact audits?",
      "options": [
        {
          "label": "A",
          "text": "Correlated proxy variables (`Title, Occupation Code, Segregated Neighborhood PIN`) preserve nearly identical group signals"
        },
        {
          "label": "B",
          "text": "Because Logistic Regression re-inserts random gender bits"
        },
        {
          "label": "C",
          "text": "Because StandardScaler drops minority classes"
        },
        {
          "label": "D",
          "text": "Because AUC ignores negative classes"
        }
      ],
      "correct": "A",
      "explanation": "Fairness Through Unawareness misses redundant proxy features unless disparate impact is directly audited."
    }
  ],
  "labFileName": "loan_approval_prediction_lab.py",
  "teacherNote": "Credit scoring carries real legal & financial consequences: compute calibrated `PD* = Margin/(Margin+LGD)`, verify monotonic risk intuition, emit plain Adverse-Action Reason Codes, and test proxy fairness proactively."
};

export default function Topic11() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
