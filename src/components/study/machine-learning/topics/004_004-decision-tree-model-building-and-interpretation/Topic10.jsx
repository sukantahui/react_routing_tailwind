import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic10_files/worked_example_2_loan_approval_model_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import { questions } from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 2: Loan approval model",
  "badgeCategory": "End-to-End Build 2 • Fintech Loan Underwriting (₹, CIBIL, Encoding & Risk Cutoff)",
  "heroSummary": "End-to-end banking loan classifier handling mixed numeric (`CIBIL, MonthlyIncome_INR, RequestedLoan_INR`) + One-Hot categorical (`EmploymentType`) features, derived `Loan_to_Income` ratio, cost-adjusted probability threshold tuning (`tau = 0.70`), and automated Adverse Action Notices!",
  "kpis": [
    {
      "label": "Features",
      "value": "CIBIL, Inc, Loan, Emp",
      "sub": "Numeric + OneHot + Ratio"
    },
    {
      "label": "Engineered Ratio",
      "value": "Loan / AnnualIncome",
      "sub": "Fixes affordability diagonal"
    },
    {
      "label": "Risk Cutoff",
      "value": "P(Repay) >= 0.70",
      "sub": "Protects ₹ principal loss!"
    },
    {
      "label": "Audit Output",
      "value": "Reason Code Trace",
      "sub": "Regulatory compliance log"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Bank Credit Modeling Harder Than Classroom Data?",
      "body": "Three real challenges: (1) Mixed numeric Rupees + categorical `Employment` strings, (2) Tilted affordability ratios (`Loan <= 4 * AnnualIncome`), and (3) Severe asymmetric error costs (`1 bad default wipes profit from 10 safe loans!`)."
    },
    {
      "heading": "Why Keep One-Hot Columns Un-Dropped (`no drop='first'`) & Unscaled Rupees?",
      "body": "Banks audit trees visually: `MonthlyIncome_INR <= 34,500` and `Emp_Salaried > 0.5` explain cleanly whereas standardized `z = -0.41` and inverted `not Salaried & not Business` flags confuse reviewers!"
    },
    {
      "heading": "How Does Shifting Decision Threshold `tau = 0.50 -> 0.70` Protect Capital?",
      "body": "Instead of accepting borderline `[58% Repay, 42% Default]` secured leaves under default `0.50`, `predict_proba[:, Repay] >= 0.70` routes uncertain loans into Decline/Manual Review cleanly—raising **Safe Approval Precision** sharply!"
    },
    {
      "heading": "When Should Credit Rules Emit Explicit Adverse Action Reasons?",
      "body": "Every single time an applicant evaluates to `DECLINE`, walk their exact traversed branch edges and emit plain-English thresholds missed (`e.g. CIBIL=640 <= 695 AND Collateral == No`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🏦",
      "title": "Risk Precision Over Volume",
      "text": "In banking, turning away one marginal 55%-odds borrower saves ₹3 Lakh principal—higher `tau = 0.70` protects the vault!"
    },
    {
      "icon": "📏",
      "title": "Affordability Ratio Meter (`Loan / AnnualIncome`)",
      "text": "Borrowing ₹5 Lakh on a ₹20k/mo income (`2.08x Annual`) looks dangerous cleanly inside one axis cut (`Ratio > 1.5`)!"
    },
    {
      "icon": "📝",
      "title": "Instant SMS Reason Generator",
      "text": "Customer hears transparent facts (`Collateral required below 695 CIBIL`) instead of cryptic 'Algorithm Declined'."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Credit Metric / Step",
      "Default `tau = 0.50` Cutoff",
      "Conservative `tau = 0.70` Cutoff"
    ],
    "rows": [
      [
        "Approval Requirement",
        "Majority vote (`> 50% Repay`)",
        "Strong safety (`>= 70% Repay`)"
      ],
      [
        "Safe Approval Precision",
        "Good (`may allow 55% risky tiers`)",
        "**Very High** (`blocks marginal risky leaves!` )"
      ],
      [
        "Adverse Notice Fidelity",
        "Exact path conditions printed",
        "Exact path conditions + probability gap shown"
      ],
      [
        "Retraining Required?",
        "N/A",
        "**ZERO**—adjusts purely via `predict_proba` threshold!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Loan-to-Annual-Income Ratio (`LTI`)",
      "definition": "`LoanAmt_INR / (MonthlyIncome_INR * 12)` capturing multi-year repayment stretch in 1 ratio.",
      "relevance": "Compresses diagonal debt capacity straight into 1 crisp threshold!"
    },
    {
      "term": "Safe-Approval Precision",
      "definition": "`True_Safe_Approved / Total_Approved` — % of approved loans actually repaid cleanly (`critical banking KPI!`).",
      "relevance": "Raising `tau` lifts Approval Precision directly."
    },
    {
      "term": "Adverse Action Notice",
      "definition": "Statutory consumer explanation listing exact decisive inputs leading to loan denial.",
      "relevance": "Generated automatically from active decision path!"
    },
    {
      "term": "One-Hot `Emp_Type` Encoding",
      "definition": "Converts `{Salaried, SelfEmployed}` into clean `0/1` flags without fake numeric rankings.",
      "relevance": "Supports multi-category employment trees cleanly."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Engineered Loan-to-Income Ratio",
      "equation": "LTI = RequestedLoan_INR / (MonthlyIncome_INR · 12)",
      "notes": "LTI > 1.5 flags heavy borrowing leverage relative to yearly earnings."
    },
    {
      "name": "Cost-Adjusted Decision Policy",
      "equation": "Decision = APPROVE   iff   predict_proba(Repay) ≥ τ   (with τ = 0.70)",
      "notes": "Prevents borderline 55% Repay buckets draining capital."
    },
    {
      "name": "Portfolio Precision (`Safe Rate Among Approved`)",
      "equation": "Approval_Precision = Repaid_Approved / (Repaid_Approved + Defaulted_Approved)",
      "notes": "Directly tracks credit losses avoided!"
    },
    {
      "name": "Expected Margin Gain (`Benefit - Cost`)",
      "equation": "E[Profit] = P(Repay)·Interest_Margin − (1 − P(Repay))·Loss_Principal",
      "notes": "Solves optimal break-even τ* cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech Loan Engine",
      "title": "Adding `LTI = Loan / AnnualIncome` Caught Over-Leveraged High Earners",
      "detail": "An applicant earning `₹80,000/mo` asking for `₹25,00,000` (`LTI = 2.6x`) passed raw Income checks yet triggered crisp `LTI > 1.5` caution instantly!"
    },
    {
      "location": "Barrackpore Cooperative Bank",
      "title": "Raising Cutoff `tau` From `0.50` -> `0.70` Cut Defaults by Half",
      "detail": "Zero tree retraining needed—filtering `predict_proba >= 0.70` rejected marginal `58%`-repay pockets cleanly."
    },
    {
      "location": "Compliance Automation",
      "title": "Generating Exact Adverse Reasons Per Declined Application",
      "detail": "Printed active branch checks cleanly (`CIBIL=640 <= 695 AND LTI=1.8 > 1.4 -> DECLINE`)."
    },
    {
      "location": "Sentinels Check Verification",
      "title": "Verified Zero `-1` Sentinels Passed Unflagged",
      "detail": "Explicit `Has_CIBIL` check preceded tree splitting cleanly."
    }
  ],
  "pitfalls": [
    "Evaluating Loan Models purely on raw Accuracy (`missing catastrophic Approval Precision leaks!`).",
    "Ignoring requested `Loan_Amount` size (`evaluating Income alone lets ₹50,000/mo earners borrow ₹50 Lakhs!`).",
    "Using `OrdinalEncoder` blindly on unordered employment types (`Salaried=0, Business=1, Freelance=2`).",
    "Forgetting to pass `tau` tuning carefully on Validation folds instead of tuning `tau` on `X_test` directly."
  ],
  "bestPractices": [
    "Always include **`Loan_to_Income`** (`or EMI / Income`) ratio alongside CIBIL and raw Rupees.",
    "Track **Precision on Approved (`1 - Default_Rate_of_Approved`)** as core banking risk metric alongside ROC-AUC.",
    "Separate policy threshold `tau` into config (`easily tuned cleanly without retraining tree!`).",
    "Emit deterministic Local Adverse Action reason strings alongside every rejection!"
  ],
  "hintPrompt": "Notice in `worked_example_2_loan_approval_model_lab.py` how someone earning ₹75,000/mo (`looks safe on Income alone!`) requesting ₹20,00,000 (`LTI = 2.22x`) gets flagged immediately thanks to the engineered `LTI` ratio!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Applicant A earns `₹85,000/mo` with `CIBIL=740`, yet asks for a `₹30,00,000` personal loan (`2.94x` annual income!). Which engineered feature helps a shallow depth-3 loan tree catch this risk in ONE cut?",
      "options": [
        {
          "label": "A",
          "text": "**`Loan_to_Annual_Income (LTI) = Loan / (12 * MonthlyIncome)`** (turns diagonal borrowing affordability into a single clean threshold cut!)"
        },
        {
          "label": "B",
          "text": "`StandardScaler(MonthlyIncome)`"
        },
        {
          "label": "C",
          "text": "`CustomerID` parity"
        },
        {
          "label": "D",
          "text": "Dropping `LoanAmt` entirely"
        }
      ],
      "correct": "A",
      "explanation": "Ratio engineering unlocks diagonal financial leverage effortlessly in shallow trees."
    },
    {
      "id": 2,
      "scenario": "How can a bank raise its **Safe-Approval Precision** (`cutting defaults among approved loans`) using a **fitted** `DecisionTreeClassifier` WITHOUT touching `.fit()` again?",
      "options": [
        {
          "label": "A",
          "text": "Increase approval cutoff threshold `tau` on `predict_proba(X)[:, Repay] >= tau` (`e.g. 0.50 -> 0.70` cleanly rejects marginal leaves!)"
        },
        {
          "label": "B",
          "text": "Call `StandardScaler().transform(X_test)` only"
        },
        {
          "label": "C",
          "text": "Shuffle columns inside `X_test`"
        },
        {
          "label": "D",
          "text": "Set `tau = 0.10` (`approves lower odds`)"
        }
      ],
      "correct": "A",
      "explanation": "Raising `tau` requires stronger leaf repayment confidence before issuing approvals."
    }
  ],
  "labFileName": "worked_example_2_loan_approval_model_lab.py"
};

export default function Topic10() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
