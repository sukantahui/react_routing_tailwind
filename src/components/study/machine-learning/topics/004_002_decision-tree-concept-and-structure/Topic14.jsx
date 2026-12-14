import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic14_files/worked_example_2_loan_approval_decision_tree_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Worked Example 2: Loan approval decision tree",
  "badgeCategory": "Worked Case Study 2 • Bank Underwriting & Credit Rules (₹)",
  "heroSummary": "Auditable retail bank Loan Approval Decision Tree evaluating `CreditScore (CIBIL)`, `MonthlyIncome (INR)`, and `CollateralFlag`—learning credit risk policies directly from historical defaults, inspecting `predict_proba` cutoffs, and generating legal rejection reasons cleanly.",
  "kpis": [
    {
      "label": "Features",
      "value": "CIBIL, Income ₹, Collat",
      "sub": "300..900 vs ₹15k..₹1.5L vs 0/1"
    },
    {
      "label": "Scale Handling",
      "value": "Zero Scaler Needed!",
      "sub": "₹1,20,000 beside 0/1 flags"
    },
    {
      "label": "Root Gate",
      "value": "CIBIL >= 700?",
      "sub": "Cleanest initial risk separator"
    },
    {
      "label": "Compliance Output",
      "value": "Auditable Reason Code",
      "sub": "Legal RBI-friendly explanations"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Does Credit Underwriting Solve With Trees?",
      "body": "Banks decide Approve vs Reject quickly across thousands of monthly applicants while regulators strictly demand plain-English **Adverse Action Notice** reasons whenever credit is declined."
    },
    {
      "heading": "Why Must Unscaled `₹ Income` Stay Readable?",
      "body": "Thresholds like `MonthlyIncome <= ₹34,000` allow credit officers to verify underwriting fairness immediately against bank policy slabs without converting standard deviations!"
    },
    {
      "heading": "How Do Trees Combine Credit Score With Collateral Fallback?",
      "body": "Even when `CreditScore < 700` (sub-prime branch!), Internal Node `Collateral == 1` (`Property/Gold pledged!`) rescues safe secured loans while rejecting unsecured high-risk borrowers!"
    },
    {
      "heading": "When Should Banks Adjust Approval Cutoff Below Default `0.50`?",
      "body": "When defaulting costs ₹5,00,000 principal loss vs ₹15,000 lost interest margin! Banks often demand `P(Approve/Repaid) >= 0.75` rather than naive `0.50` coin-flip vote!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏦",
      "title": "Senior Loan Officer Checklist",
      "text": "First glance checks CIBIL (`>= 700?`); safe CIBIL checks steady Rupee Salary (`>= ₹35k?`); shaky CIBIL checks `'Do they have Gold/FD Collateral?'`!"
    },
    {
      "icon": "⚖️",
      "title": "Cost-Asymmetric Approval Bar",
      "text": "Approving one bad ₹5L default wipes out profit from 25 good loans—so leaf probability cutoffs lean conservative (`P(Repay) >= 0.70`)!"
    },
    {
      "icon": "🧾",
      "title": "Printed Rejection Reason Code",
      "text": "Walking exact failed branches prints verbatim notice: `'Declined due to CIBIL=640 (<700) and No Collateral'`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Applicant Path",
      "Branch Conditions",
      "Outcome / Empirical P(Repay)",
      "Policy Note"
    ],
    "rows": [
      [
        "Path 1 (Prime Auto-Approve)",
        "`CIBIL >= 700 AND Income >= ₹35,000`",
        "`APPROVE` (`94% Repay`)",
        "Fast straight-through digital sanction!"
      ],
      [
        "Path 2 (Low-Income Prime)",
        "`CIBIL >= 700 AND Income < ₹35,000`",
        "`REJECT / CAP` (`28% Repay`)",
        "Affordability EMI stress limit"
      ],
      [
        "Path 3 (Secured Rescue)",
        "`CIBIL < 700 AND Collateral == Yes`",
        "`APPROVE (Secured)` (`82% Repay`)",
        "Gold/Property lien covers credit dip!"
      ],
      [
        "Path 4 (High Default Risk)",
        "`CIBIL < 700 AND Collateral == No`",
        "`REJECT` (`12% Repay`)",
        "Unsecured sub-prime — high default risk"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Adverse Action Notice",
      "definition": "Legally mandated explanation specifying exact feature gaps causing credit rejection.",
      "relevance": "Decision tree paths generate verbatim reason codes!"
    },
    {
      "term": "Boolean Flag Split (`<= 0.5`)",
      "definition": "Standard CART numeric cutoff cleanly dividing binary `0` (`No Collateral`) vs `1` (`Yes Collateral`).",
      "relevance": "Requires no special categorical handler."
    },
    {
      "term": "Asymmetric Misclassification Cost",
      "definition": "False Approval (`False Positive`) loss drastically outweighs False Rejection (`False Negative`) missed profit.",
      "relevance": "Adjust leaf probability cutoff or `class_weight`!"
    },
    {
      "term": "Disparate Impact Audit",
      "definition": "Checking Root & Internal trees contain ZERO protected bias proxies (`stripping age/gender/caste columns cleanly`).",
      "relevance": "Responsible AI standard in banking."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Boolean Flag Threshold Equivalence",
      "equation": "Collateral ≤ 0.5  ⇔  Collateral == 0 (No)   |   Collateral > 0.5  ⇔  Collateral == 1 (Yes)",
      "notes": "Clean binary midpoint separation."
    },
    {
      "name": "Expected Profit Criterion at Leaf L",
      "equation": "Approve Leaf L  iff   P(Repay | L) · Gain_Interest − (1 − P(Repay | L)) · Loss_Principal > 0",
      "notes": "Example: ₹20k profit vs ₹2L default demands P(Repay) > 200/220 = **90.9%**!!"
    },
    {
      "name": "Weighted Gini Under Class Imbalance",
      "equation": "Adjust class_weight={0: 3.0, 1: 1.0} if defaults cost 3x more than rejected good loans!",
      "notes": "Shifts CART splits dynamically toward safer approvals."
    },
    {
      "name": "Debt-to-Income Ratio Feature Tip",
      "equation": "EMI_Load = Loan_EMI / MonthlyIncome_INR",
      "notes": "Derived domain ratios compress diagonal income-vs-loan stairs cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Micro-Finance Desk",
      "title": "Adding Derived `EMI / Income` Fixed Staircase Errors",
      "detail": "Raw `LoanAmt` & `MonthlyIncome` needed a 6-step staircase along diagonal affordability; supplying `EMI_Ratio` resolved affordability in 1 clean split!"
    },
    {
      "location": "Barrackpore Cooperative Bank",
      "title": "Switching Leaf Threshold From `0.50` to `0.75` Saved ₹18L",
      "detail": "Inspecting `predict_proba` rejected a risky `[55% Repay, 45% Default]` borderline bucket (`previously auto-approved under 0.50!`)."
    },
    {
      "location": "Compliance Audit Trial",
      "title": "Automatic Reason Extraction on Declined Apps",
      "detail": "Printed exact unsatisfied branch thresholds directly onto SMS feedback cleanly."
    },
    {
      "location": "Missing Credit Score (`CIBIL = -1` New-to-Credit)",
      "title": "Handling Special Sentinel Codes Safely!",
      "detail": "`New-to-credit` applicants logged as `-1` accidentally fell `< 700` into default rejection until separated as a `'No History'` segment!"
    }
  ],
  "pitfalls": [
    "Leaving special sentinel codes like `-1` (`No Credit History`) untouched inside numerical `CreditScore` (`dumps fresh grads together with severe defaulters!`).",
    "Using naive `0.50` majority vote when defaulting costs `10x` interest profit (`use Expected Value cutoff`!).",
    "Allowing proxy PII columns (`Pincode`, `Surname`) to enter credit trees cleanly without fairness checks.",
    "Encoding `3` unordered employment statuses (`Salaried=1, Self=2, Farmer=3`) as one ordinal column (`use One-Hot encoding instead!`)."
  ],
  "bestPractices": [
    "Engineer clean financial ratios (`Debt_to_Income`) beforehand—trees handle vertical/horizontal ratio cuts brilliantly whereas raw diagonal combinations take deep stairs!",
    "Pair binary CART predictions with exact cost-adjusted probability cutoffs (`predict_proba`).",
    "Separate `-1 / None` new-to-credit applicants via an explicit binary flag `Has_CIBIL_History` first.",
    "Always log the exact Root-to-Leaf rule reason alongside every credit decision for auditability."
  ],
  "hintPrompt": "Check `Worked Ex 2`! Look closely at what happens to a borrower with mediocre `CIBIL = 660` yet `Collateral = 1` (`Yes`): Collateral rescues approval safely via an alternative `PASS` leaf!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A loan leaf holds `[75% Safe Repay, 25% Default]`. Defaulting loses `₹2,00,000` while Safe Repayment earns `₹25,000` profit. Should the bank approve that leaf (`under 0.50 vs Expected Profit rule`)?",
      "options": [
        {
          "label": "A",
          "text": "**REJECT**! Expected return = `(0.75 * 25,000) - (0.25 * 200,000) = 18,750 - 50,000 = -₹31,250 negative loss!` (`Requires P(Repay) > 88.9%`)"
        },
        {
          "label": "B",
          "text": "**APPROVE** strictly (`since 75% > 50%`!)"
        },
        {
          "label": "C",
          "text": "Double `max_depth` immediately"
        },
        {
          "label": "D",
          "text": "Scale Income via StandardScaler first"
        }
      ],
      "correct": "A",
      "explanation": "Cost-sensitive expected profit overrides blind 50% majority classification cleanly!"
    },
    {
      "id": 2,
      "scenario": "Why should a bank engineer `DTI = Monthly_EMI / Monthly_Income` as an explicit feature before training a shallow `Credit Decision Tree`?",
      "options": [
        {
          "label": "A",
          "text": "Converts a tilted diagonal affordability ratio (`EMI <= 0.4 * Income`) into ONE crisp axis-aligned split instead of noisy jagged stairs!"
        },
        {
          "label": "B",
          "text": "CART crashes without division features"
        },
        {
          "label": "C",
          "text": "Removes need for labels `y`"
        },
        {
          "label": "D",
          "text": "Forces Root to always select Income"
        }
      ],
      "correct": "A",
      "explanation": "Ratio features help axis-aligned trees represent diagonal trade-offs in 1 split!"
    }
  ],
  "labFileName": "worked_example_2_loan_approval_decision_tree_lab.py",
  "teacherNote": "Focus carefully on Worked Example 2: Loan approval decision tree (Worked Case Study 2 • Bank Underwriting & Credit Rules (₹)). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic14 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic14;
