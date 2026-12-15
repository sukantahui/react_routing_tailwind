import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic11_files/result_interpretation_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import { questions } from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Result interpretation",
  "badgeCategory": "Stage 12 • Validation Permutation, Local Attribution, Error Taxonomy & Causal Caution",
  "heroSummary": "Result Interpretation converts test numbers into **actionable human understanding**: ranking **Held-Out Validation Permutation Drops**, printing **Row-Level Additive Drivers (`SHAP / w*z`)**, clustering **Why Top-20 Errors Failed**, and enforcing **Correlation != Causation** discipline!",
  "kpis": [
    {
      "label": "Global",
      "value": "Val Permutation",
      "sub": "Never trust Train MDI!"
    },
    {
      "label": "Local",
      "value": "Row SHAP / w*z",
      "sub": "Why Applicant #72 flagged"
    },
    {
      "label": "Caution",
      "value": "Collinear Twins",
      "sub": "Cluster correlated axes!"
    },
    {
      "label": "Deep Dive",
      "value": "Error Taxonomy",
      "sub": "Tag misses -> v2 roadmap"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Multi-Scale Questions Must Result Interpretation Answer?",
      "body": "After evaluation passes, stakeholders ask three crisp questions: 1) **Which signals drive predictions overall?** (`Validation Permutation / Global SHAP`); 2) **Why did THIS specific student/borrower trigger an alert?** (`Local Contribution + Recourse`); 3) **Where & why does the model fail (`Error Taxonomy`)?**",
      "bulletPoints": [
        "Held-out Permutation catches useless spurious ID columns missed by Tree Gini",
        "Categorize Top-20 mistakes (`dirty input`, `missing domain variable`, `inherent label ambiguity`)",
        "Verify counterfactual domain logic (`higher DTI lifts risk, higher attendance lowers fail chance`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Interpretations (`Train Gini` & Causal Confusion) Mislead Executives",
      "body": "Showing `'Our top tree feature is Customer_Row_ID!'` via Training MDI or advising hospitals `'Order more blood tests because Blood_Test_Ordered has high SHAP!'` produces embarrassing product blunders unless correlation & held-out validation checks run systematically.",
      "bulletPoints": [
        "Collinear twins split permutation importance downward 50/50 unless grouped",
        "Observation proxies predict outcomes cleanly without causing them!",
        "Inspecting error clusters (`missing info on freelancers`) reveals highest-ROI v2 data fixes"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Systematic Error Taxonomy & Driver Audit Runs",
      "body": "Rank Validation Permutation Importance -> Verify weight signs & PDP/ICE sanity curves -> Print 3 real Test Case attributions (`TP high risk`, `FP false alarm`, `FN surprise miss`) -> Label error root causes cleanly into actionable v2 upgrades!"
    },
    {
      "tag": "WHEN",
      "heading": "When Simpler Coefficients Outweigh Fancy Post-Hoc Surrogates",
      "body": "For Logistic/Ridge/Depth-3 Tree winners, exact native model math (`w_j * z_{i,j}`) explains predictions with 100% fidelity—skipping unnecessary post-hoc LIME variance completely."
    }
  ],
  "metaphors": [
    {
      "title": "Post-Game Film Review Categorizing Why Plays Failed",
      "text": "Knowing you lost 3 games (`Evaluation`) helps little; watching game film (`Error Taxonomy: 4 misses from late blitz, 2 from dropped passes`) tells coaches precisely what to drill tomorrow!"
    },
    {
      "title": "Symptom Gauge vs Root Cause Valve",
      "text": "High engine temperature gauge correlates cleanly with engine failure (`strong SHAP`), yet disconnecting the gauge doesn't cool the engine (`Correlation != Cause`)!"
    }
  ],
  "comparisonTable": {
    "title": "Interpretation Artifacts for Technical vs Business Readers",
    "headers": [
      "Artifact",
      "Shows What",
      "Key Caveat to State Openly"
    ],
    "rows": [
      [
        "Val Permutation Drop",
        "Metric crash when shuffling column `j` on Validation",
        "Under-scores tightly collinear feature twins unless grouped"
      ],
      [
        "Local SHAP / `w*z` Bar",
        "Individual pushes above/below dataset prior baseline",
        "Explains `f(x)` predictions ONLY — NOT causal experimentation!"
      ],
      [
        "ICE + PDP Curve",
        "Marginal sensitivity across feature range per user vs mean",
        "ICE spots opposing subgroups masked cleanly by mean PDP"
      ],
      [
        "Top-20 Error Taxonomy",
        "Labeled clusters of real misses (`data typo vs edge niche`)",
        "Most direct source of genuine v2 engineering wins"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Error Taxonomy",
      "definition": "Manual qualitative categorization of top validation/test mistakes (`noise, label ambiguity, missing feature, edge cohort`).",
      "relevance": "Directs focused v2 improvements."
    },
    {
      "term": "Fidelity Gap",
      "definition": "Discrepancy between approximate surrogate explainer predictions and the actual complex model.",
      "relevance": "Zero on glassbox linear/shallow trees."
    },
    {
      "term": "Spurious Shortcut",
      "definition": "Model relying cleanly on dataset artifacts (`hospital watermark, date format`) unrelated to true causal physics.",
      "relevance": "Exposed via interpretation + OOD checks."
    },
    {
      "term": "Actionable Recourse",
      "definition": "Realistic minimal change in mutable inputs flipping an adverse outcome cleanly (`e.g. cut debt ratio <35%`).",
      "relevance": "Empowers customer dispute resolution."
    }
  ],
  "studioMode": "communication",
  "formulas": [
    {
      "name": "Local Additive Verification Equation",
      "equation": "LogOdds(x_i) = Base_b0 + sum_{j=1..p} Phi_{i,j}   (exact zero remainder!)",
      "note": "Verifies local attributions reconcile completely with actual predicted logit!"
    },
    {
      "name": "Collinear Group Permutation",
      "equation": "Imp_Group(S) = Metric(X_val) - Metric(X_val with ALL cols in S shuffled)",
      "note": "Restores true shared importance whenever redundant features exist."
    }
  ],
  "caseStudies": [
    {
      "domain": "Churn Case Error Taxonomy",
      "title": "Top-20 Misses Revealed Undetected Involuntary Expired Cards",
      "detail": "Inspecting False Negatives (`predicted safe 0.12 yet cancelled`) showed half held valid usage slopes right until monthly auto-pay card expired!",
      "outcome": "Adding `days_until_card_expiry` lifted recall cleanly on future cohorts."
    },
    {
      "domain": "Medical Diagnosis Shortcut Catch",
      "title": "Attribution Overlay Highlighted ICU Timestamp Footer Over Lung Texture",
      "detail": "Visual explanation map exposed text-date artifact correlation prior to clinical trial launch.",
      "outcome": "Cropped metadata cleanly restoring real anatomical generalization."
    }
  ],
  "pitfalls": [
    "Presenting Training MDI `feature_importances_` cleanly on noisy ID features.",
    "Writing causal recommendations (`'Raising feature X causes +20% outcome'`) strictly from observational SHAP weights.",
    "Never reading actual misclassified rows (`treating errors strictly as aggregate summary counts`)."
  ],
  "bestPractices": [
    "Always pair Validation Permutation drops with Local Attribution examples + Qualitative Error Taxonomy.",
    "Cluster collinear twins before interpreting importance weights.",
    "Verify every top global driver makes intuitive physical/domain sense (`or uncover leaks immediately!`)."
  ],
  "hintPrompt": "Select `Engineering Code Review` vs `Executive Brief` inside Communication Studio and run Topic 11's pure-NumPy Local Attribution & Error Taxonomy Audit script!",
  "diagnosticQuestions": [
    {
      "id": "mp11_d1",
      "scenario": "Inspecting your Top-10 worst validation residuals reveals 6 out of 10 missed customers experienced `Failed Payment Gateway Retries` right before canceling cleanly despite high engagement. What does Result Interpretation unlock?",
      "options": [
        {
          "label": "A",
          "text": "**Error Taxonomy Discovery**: uncover missing `card_expiry / payment_fail_flag` domain feature -> engineer in v2 (`far higher gain than tweaking hyperparameters!`)"
        },
        {
          "label": "B",
          "text": "Delete those 6 rows directly from X_test"
        },
        {
          "label": "C",
          "text": "Increase GridSearch iterations 10x on existing columns"
        },
        {
          "label": "D",
          "text": "Switch K-Means to K=8"
        }
      ],
      "correct": "A",
      "explanation": "Systematic qualitative error grouping reveals missing real-world signals that blind hyperparameter sweeps never invent."
    },
    {
      "id": "mp11_d2",
      "scenario": "Executives read `SHAP(+1.4)` on `Support_Ticket_Count` and propose `'Block users from opening support tickets to lower churn!'` What critical interpretation principle prevents this blunder?",
      "options": [
        {
          "label": "A",
          "text": "**Correlation != Causation**: support tickets measure *existing customer frustration* cleanly (`hiding the thermometer breaks feedback while accelerating churn!`)"
        },
        {
          "label": "B",
          "text": "SHAP weights apply solely to K-Means"
        },
        {
          "label": "C",
          "text": "Support tickets need `log1p` transforms"
        },
        {
          "label": "D",
          "text": "Permutation importance cancels ticket importance"
        }
      ],
      "correct": "A",
      "explanation": "Predictive indicator features reflect latent dissatisfaction rather than serving as naive causal levers."
    }
  ],
  "labFileName": "result_interpretation_lab.py",
  "teacherNote": "Numbers tell *how well* you scored; Interpretation explains *why* and *what breaks*! Always inspect Held-out Permutation, verify Domain Polarity, walk 3 real row attributions, and group Top-20 error root causes cleanly."
};

export default function Topic11() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
