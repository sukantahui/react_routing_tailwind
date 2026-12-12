import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic11_files/worked_example_2_loan_approval_prediction_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 2: Loan approval prediction",
  "badgeCategory": "Worked Example • Banking & Credit Risk",
  "heroSummary": "Apply Logistic Regression end-to-end to Retail Banking Loan Approval: combine Monthly Income (₹ thousands) and Credit Bureau Score (CIBIL / 10), verify unit consistency, calculate default/approval Odds Ratios, and tune high-precision cutoff τ = 0.65 to guard bank capital against bad debt.",
  "kpis": [
    {
      "label": "Credit Features",
      "value": "Income ₹k + CIBIL",
      "sub": "Scaled creditworthiness indicators"
    },
    {
      "label": "Credit Equation",
      "value": "0.045X₁ + 0.08X₂ - 8.2",
      "sub": "Positive weight on Income & CIBIL"
    },
    {
      "label": "Strict Bank Cutoff",
      "value": "τ = 0.65 (Prudence)",
      "sub": "Rejects ambiguous ~52% loans"
    },
    {
      "label": "RBI Audit Advantage",
      "value": "Full Transparency",
      "sub": "Explicit factor weights per applicant"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Credit Approval Classification?",
      "body": "Commercial banks predict P(Repay Safely = 1 | Financial Profile) using applicant Income (X₁ in ₹ thousands/month) and scaled CIBIL score (X₂ = CIBIL / 10, ranging 50–90) modeled via z = 0.045·X₁ + 0.08·X₂ - 8.20."
    },
    {
      "heading": "Why Do Banks Demand Both Calibration & Explainability?",
      "body": "Banking regulators require adverse-action reasons ('Why was this loan declined?'). Logistic Regression reveals exact point deductions (e.g., low CIBIL vs insufficient monthly income) cleanly."
    },
    {
      "heading": "How Does Threshold Choice Reflect Banking Risk Appetite?",
      "body": "Because defaulting on a ₹5,00,000 personal loan destroys interest earned across 15 good borrowers, conservative banks set approval cutoff τ = 0.65 or τ = 0.75 instead of blind τ = 0.50!"
    },
    {
      "heading": "When Should Underwriting Trigger Human Verification Instead?",
      "body": "Applications scoring in the gray corridor (0.50 <= p < 0.65) route to manual collateral/salary-slip verification rather than blind automated approval or rejection."
    }
  ],
  "metaphors": [
    {
      "icon": "🏦",
      "title": "Loan Vault Two-Key Gate",
      "text": "High Salary (X₁) without reliable Credit History (low CIBIL X₂) still fails the 8.20 hurdle unless paired cleanly together."
    },
    {
      "icon": "🛡️",
      "title": "Asymmetric Loss Shield (τ = 0.65)",
      "text": "Turning away one borderline loan costs modest interest profit; approving one bad loan forfeits entire principal ₹! Raising τ protects the vault."
    },
    {
      "icon": "📋",
      "title": "Legal Reason Code Generator",
      "text": "Simply checking which term `w_j * (x_j - mean_j)` scored lowest instantly writes exact human rejection feedback."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Applicant",
      "Income X₁",
      "CIBIL (X₂=Score/10)",
      "Logit z",
      "P(Approve)",
      "Decision (τ=0.65)"
    ],
    "rows": [
      [
        "Applicant A (Naihati)",
        "₹40k/mo",
        "600 (X₂=60)",
        "1.80 + 4.80 - 8.20 = -1.60",
        "16.8%",
        "REJECT (Low Income & CIBIL)"
      ],
      [
        "Applicant B (Barrackpore)",
        "₹60k/mo",
        "720 (X₂=72)",
        "2.70 + 5.76 - 8.20 = +0.26",
        "56.5%",
        "MANUAL REVIEW (0.50–0.65)"
      ],
      [
        "Applicant C (Salt Lake)",
        "₹80k/mo",
        "780 (X₂=78)",
        "3.60 + 6.24 - 8.20 = +1.64",
        "83.8%",
        "AUTO-APPROVE (>= 0.65)"
      ],
      [
        "Applicant D (Kolkata)",
        "₹110k/mo",
        "810 (X₂=81)",
        "4.95 + 6.48 - 8.20 = +3.23",
        "96.2%",
        "AUTO-APPROVE (Prime Tier)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "CIBIL Scaling (Score / 10)",
      "definition": "Rescaling 300–900 CIBIL index cleanly down to 30–90 scale alongside ₹ thousands income to stabilize weights.",
      "relevance": "Prevents huge unit gaps inside equations."
    },
    {
      "term": "Conservative Cutoff (τ = 0.65)",
      "definition": "Elevated probability threshold protecting lenders when principal default cost dwarfs interest margin.",
      "relevance": "Minimizes costly False Approvals (FP)."
    },
    {
      "term": "Adverse Action Explainability",
      "definition": "Decomposing logit contributions w_j·x_j to inform rejected borrowers which financial factor fell short.",
      "relevance": "Mandatory financial compliance rule."
    },
    {
      "term": "Cost-Benefit Approval Ratio",
      "definition": "Comparing average net profit per good loan against average principal write-off per defaulted loan.",
      "relevance": "Determines exact bank threshold τ*."
    }
  ],
  "studioMode": "worked_examples_practice",
  "formulas": [
    {
      "name": "Loan Approval Logit Formula",
      "equation": "z = 0.045·Income(₹k) + 0.080·(CIBIL / 10) - 8.20",
      "notes": "At CIBIL=750 (X₂=75), solving z=0 requires Income = (8.2 - 6.0)/0.045 = ₹48.9k/mo for 50% odds."
    },
    {
      "name": "Income & CIBIL Odds Ratios",
      "equation": "+₹20k Income => e^(20×0.045) = e^0.90 ≈ 2.46× Odds   |   +50 CIBIL (ΔX₂=5) => e^(0.40) ≈ 1.49× Odds",
      "notes": "Translates credit underwriting weights straight into banking sensitivity rules."
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake NBFC Loan Desk",
      "title": "Three-Zone Automation Reduced Default Losses 22%",
      "detail": "Routing `0.50 <= p < 0.65` (such as Applicant B at 56.5%) to guarantor checks kept good customers while filtering risky unverified loans cleanly."
    },
    {
      "location": "Naihati Cooperative Credit",
      "title": "Catching Duplicate Feature Skew Between Salary & EMI Capacity",
      "detail": "Mahima avoided putting exact EMI ratio collinear with Income + Loan Amount until verified with L2 regularization."
    }
  ],
  "pitfalls": [
    "Using raw ₹ income like `65000` in a formula parameterized in `₹k` (`65`) — yields z ≈ +2916 and 100% fake approval for everyone!",
    "Approving everyone cleanly above τ = 0.50 even when default write-off equals 10x interest margin.",
    "Training on past approved borrowers ONLY ('Reject Inference Bias') without remembering previously rejected applicants!"
  ],
  "bestPractices": [
    "Enforce explicit unit suffix naming (`income_inr_k`, `cibil_div10`) in schemas and code.",
    "Compute Expected Profit across threshold sweep `[0.50, 0.55, 0.60, 0.65, 0.70, 0.75]` using bank net interest vs principal loss.",
    "Log top-2 lowest feature contributions on every rejected application for transparent customer service."
  ],
  "hintPrompt": "Compare Applicant B (₹60k, CIBIL 720 -> P = 56.5%). Why does a prudent bank reject or manually review Applicant B instead of auto-approving above 50%, whereas Applicant B would pass a naive default `.predict()` call?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Using z = 0.045·Income(₹k) + 0.08·(CIBIL/10) - 8.20, compute z and decision at strict bank τ=0.65 for Income=₹50k, CIBIL=700 (X₂=70).",
      "options": [
        {
          "label": "A",
          "text": "z = -0.35, P ≈ 41.3% -> REJECTED cleanly"
        },
        {
          "label": "B",
          "text": "z = +1.35, P ≈ 79.4% -> APPROVED"
        },
        {
          "label": "C",
          "text": "z = +0.10, P ≈ 52.5% -> APPROVED"
        },
        {
          "label": "D",
          "text": "z = +3.50, P ≈ 97.1% -> APPROVED"
        }
      ],
      "correct": "A",
      "explanation": "z = 0.045(50) + 0.08(70) - 8.20 = 2.25 + 5.60 - 8.20 = -0.35 -> σ(-0.35) ≈ 41.3% < 65%."
    },
    {
      "id": 2,
      "scenario": "If a bank makes ₹12,000 net profit on a repaid loan (Cost_FN / missed gain) and loses ₹48,000 principal on a defaulted loan (Cost_FP), what Bayes threshold τ* protects bank profit?",
      "options": [
        {
          "label": "A",
          "text": "τ* = 48000 / (48000 + 12000) = 0.80"
        },
        {
          "label": "B",
          "text": "τ* = 0.20"
        },
        {
          "label": "C",
          "text": "τ* = 0.50"
        },
        {
          "label": "D",
          "text": "τ* = 0.40"
        }
      ],
      "correct": "A",
      "explanation": "To require expected value p·12k - (1-p)·48k >= 0, we need p >= 48k / 60k = 0.80!"
    }
  ],
  "labFileName": "worked_example_2_loan_approval_prediction_lab.py",
  "teacherNote": "Notice how banking threshold math shifts perspective immediately: winning ₹15,000 interest vs risking ₹60,000 principal makes p = 56% a guaranteed negative-expectation loan! Expected Value turns thresholds into sharp business logic."
};

export default function Topic11() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
