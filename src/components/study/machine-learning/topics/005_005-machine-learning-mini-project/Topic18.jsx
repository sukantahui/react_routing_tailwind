import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic18_files/example_project_4_loan_approval_prediction_lab.py?raw";
import noteText from "./topic18_files/topic18_note.txt?raw";
import { questions } from "./topic18_files/topic18_questions.js";

const TOPIC_DATA = {
  "topicIndex": 18,
  "title": "Example Project 4: Loan Approval Prediction",
  "badgeCategory": "Complete Capstone 4 • Origination Cutoff, Bayes PD*, Monotonic Reasons & Fair Lending DI",
  "heroSummary": "Execute Complete Capstone Project 4 (**Loan Approval Prediction**) cleanly end-to-end: sealing future originations upfront (`excluding disbursal/EMI bounce leaks`), tuning Scaled Monotonic Logistic inside 5-Fold CV, beating flat `0.50` rules via **`PD* = Margin/(Margin+LGD)`**, printing **Adverse-Action Reason Codes**, and passing **Four-Fifths `DI >= 0.80` Fairness & PSI Monitor**!",
  "kpis": [
    {
      "label": "Cost Cutoff",
      "value": "Bayes PD* = 0.12",
      "sub": "Margin / (Margin + LGD)"
    },
    {
      "label": "Compliance",
      "value": "Monotonic + Reasons",
      "sub": "Top-3 adverse codes printed"
    },
    {
      "label": "Equity Screen",
      "value": "DI >= 0.80 & ΔTPR",
      "sub": "Passes Four-Fifths audit!"
    },
    {
      "label": "Release Check",
      "value": "Sealed Holdout + PSI",
      "sub": "Ready for canary launch"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Complete Production Controls Execute in Example Project 4?",
      "body": "Charter: Underwrite personal credit applications cleanly (`zero post-origination columns`), scoring calibrated Default Probabilities (`PD`). Compare **Rule Baseline (`DTI >= 0.45`)** vs **Flat `0.50` Cutoff Logistic** vs **Bayes `PD* = 0.12` Scaled Monotonic Logistic**, verifying Net Portfolio Rupee Profit, Adverse-Action Reason Codes, **Disparate Impact >= 0.80**, and Baseline **Score PSI**!",
      "bulletPoints": [
        "Strict monotonicity check: higher DTI, delinquencies, & utilization strictly raise PD",
        "Explicit thin-file / zero-history awareness (`never global mean disguise`)",
        "Full single-shot certification on Sealed Future Applications (`n=150`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Accuracy + Flat 0.50 Thresholds Bankrupt Retail Lenders",
      "body": "Because writing off ₹88,000 defaulted principal takes **8 repaid loans (`₹12,000` margin each)** to recover! Accepting borrowers cleanly up to `50%` risk (`0.50`) causes severe portfolio write-offs while Bayes `PD* = 12/(12+88) = 0.12` turns portfolio return decisively positive!"
    },
    {
      "tag": "HOW",
      "heading": "How Economics, Fairness & Interpretability Unify Inside One Script",
      "body": "1) Seal Future Originations upfront; 2) Tune Scaled L2 Logistic inside 5-Fold CV maximizing Expected Portfolio Profit at `PD*`; 3) Confirm positive monotonic risk signs; 4) Refit 100% Train Pool -> Score ONCE on Future Holdout verifying Profit > Flat 0.50, `DI >= 0.80`, Reason Codes, & Score PSI!"
    },
    {
      "tag": "WHEN",
      "heading": "When Borderline Loans Near `PD*` Route to Verification Instead of Hard Rejection",
      "body": "Create a 3-Tier policy (`< 0.08 Auto-Approve`, `0.08..0.18 Verified Payslip Review`, `> 0.18 Auto-Decline + Reason Codes`), unlocking safe revenue on thin-file earners."
    }
  ],
  "metaphors": [
    {
      "title": "Credit Risk Underwriting as Asymmetric Safety Engineering",
      "text": "One bridge collapse costs 10x daily toll profits (`LGD >> Margin`)—Bayes `PD* = Margin/(Margin+LGD)` locks structural profitability without human guesswork."
    },
    {
      "title": "Open-Book Denial Receipt Mandatory on Every Refusal",
      "text": "Printing exact top drivers (`'High Utilization (+0.96), DTI (+0.55)'`) fulfills legal transparency and lets borrowers improve creditworthiness fairly."
    }
  ],
  "comparisonTable": {
    "title": "Example Project 4 Underwriting Benchmark (Sealed Future Holdout)",
    "headers": [
      "Underwriting Policy",
      "Portfolio Net Profit",
      "Risk Control",
      "Compliance & Fairness"
    ],
    "rows": [
      [
        "Flat `PD < 0.50` Naive Cutoff",
        "Severe Loss (`high defaults!`)",
        "Funds 20%–45% risky defaults!",
        "Passes wrong loans (`write-off bleed`)"
      ],
      [
        "Simple Heuristic (`DTI < 0.45`)",
        "Modest / Low Profit",
        "Misses Utilization & Delinquency combo",
        "Incomplete risk check"
      ],
      [
        "**Scaled LogReg (`Bayes PD* = 0.12`)**",
        "**Maximum Net Rupee Profit!**",
        "**Declines expected-loss loans (`p >= 0.12`)**",
        "**Monotonic + Reason Codes + `DI >= 0.80` OK!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Origination Snapshot Cutoff",
      "definition": "Freezing predictor inputs cleanly prior to underwriting credit check (`excluding approved APR, disbursal, & bounce counts`).",
      "relevance": "Stops future repayment leakage."
    },
    {
      "term": "Break-Even PD*",
      "definition": "Exact threshold `Margin / (Margin + LGD)` where expected loan profit hits zero.",
      "relevance": "Optimal economic approval limit."
    },
    {
      "term": "Adverse-Action Reason Codes",
      "definition": "Ordered top negative `w_j * z_j` factors printed plainly for every denied application.",
      "relevance": "Satisfies lending transparency laws."
    },
    {
      "term": "Four-Fifths Parity (`DI`)",
      "definition": "`Approval(Group B) / Approval(Group A) >= 0.80` screened directly at final production cutoff `PD*`.",
      "relevance": "Guards against disparate exclusion."
    }
  ],
  "studioMode": "showcase",
  "formulas": [
    {
      "name": "Portfolio Expected Value Threshold",
      "equation": "Approve iff PD_hat < Margin / (Margin + LGD)   (here 12k / (12k + 88k) = 0.12)",
      "note": "Converts calibrated default risk directly into maximum net portfolio earnings."
    },
    {
      "name": "Full Production Credit Gate",
      "equation": "Ship iff Profit(PD*) > Profit(0.50)  AND  all(w > 0)  AND  DI(at PD*) >= 0.80  AND  PSI < 0.25",
      "note": "Checks profit, monotonic domain logic, fairness parity, and stability simultaneously!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Project 4 Showcase Walkthrough",
      "title": "Bayes `PD* = 0.12` Turned Deep Portfolio Losses Into Clean Net Profit + DI=0.89",
      "detail": "Trained monotonic L2 Logistic across 350 historical loans, verified 5-Fold profit CV vs DTI rule, and certified on 150 sealed future originations.",
      "outcome": "Emitted plain Reason Codes cleanly on rejections while passing Four-Fifths DI and Score PSI monitors."
    },
    {
      "domain": "Reject Inference Caveat",
      "title": "Candid Scope Note Highlighted Unobserved Past Declines",
      "detail": "Report Section 6 transparently disclosed historical labels reflect approved borrowers only (`recommending controlled low-line pilot tests cleanly`).",
      "outcome": "Demonstrated senior banking validation rigor in final defense."
    }
  ],
  "pitfalls": [
    "Accepting default `0.50` threshold (`funds expected-negative defaults wildly!`).",
    "Leaving `first_emi_bounced` or `collection_calls` inside credit scoring columns.",
    "Dropping protected traits cleanly yet keeping redlined residential PIN codes without running Four-Fifths `DI` check!"
  ],
  "bestPractices": [
    "Audit origination snapshot strictly, derive `PD* = Margin/(Margin+LGD)`, confirm monotonic signs (`w > 0`).",
    "Emit automated Adverse-Action Reason Codes alongside Three-Tier Manual Docs Verification.",
    "Test Disparate Impact (`DI >= 0.80`) AT deployment cutoff `PD*` + monitor monthly Score PSI."
  ],
  "hintPrompt": "Select `Project 4: Loan Approval PD*` inside Showcase Studio and execute `example_project_4_loan_approval_prediction_lab.py` certifying Profit, Monotonic Signs, Reason Codes, `DI >= 0.80`, & PSI!",
  "diagnosticQuestions": [
    {
      "id": "mp18_d1",
      "scenario": "Why did flat `PD < 0.50` generate massive net losses in Example Project 4 while `PD < 0.12` yielded strong positive profits (`Margin = ₹12k, LGD = ₹88k`)?",
      "options": [
        {
          "label": "A",
          "text": "Any loan between `0.12` and `0.49` has negative expected rupee value (`e.g. at 0.30: 0.70*12k - 0.30*88k = -₹18,000 loss per approved loan!`); cutting at `0.12` blocks losses cleanly!"
        },
        {
          "label": "B",
          "text": "Because Logistic probabilities break above 0.25"
        },
        {
          "label": "C",
          "text": "Because 0.50 excludes all good borrowers"
        },
        {
          "label": "D",
          "text": "Because `LGD` adds profit on defaults"
        }
      ],
      "correct": "A",
      "explanation": "Every loan above break-even `PD* = Margin/(Margin+LGD) = 0.12` carries negative mathematical expectation."
    },
    {
      "id": "mp18_d2",
      "scenario": "Why MUST `DI = Approval_B / Approval_A` be tested specifically AT the deployed threshold `PD* = 0.12` rather than strictly at default `0.50`?",
      "options": [
        {
          "label": "A",
          "text": "Group selection rates shift unevenly as cutoff drops from `0.50` to `0.12` (`fairness MUST verify at actual operating policy!`)"
        },
        {
          "label": "B",
          "text": "Because DI only checks thresholds under 0.20"
        },
        {
          "label": "C",
          "text": "Because 0.50 deletes Group A"
        },
        {
          "label": "D",
          "text": "To re-tune Logistic slopes on Test"
        }
      ],
      "correct": "A",
      "explanation": "Policy compliance governs the exact live cutoff used in production decisions."
    }
  ],
  "labFileName": "example_project_4_loan_approval_prediction_lab.py",
  "teacherNote": "Example Project 4 stands as a textbook production underwriting model: economic cutoff `PD*`, verified monotonic risk drivers, human Adverse-Action Reason Codes, Four-Fifths DI fairness >= 0.80, and PSI stability verified end-to-end!"
};

export default function Topic18() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
