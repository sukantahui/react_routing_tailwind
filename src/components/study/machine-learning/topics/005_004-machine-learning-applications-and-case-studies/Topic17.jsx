import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic17_files/worked_example_1_student_performance_case_study_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import { questions } from "./topic17_files/topic17_questions.js";

const TOPIC_DATA = {
  "topicIndex": 17,
  "title": "Worked Example 1: Student performance case study",
  "badgeCategory": "Worked Case Study 1 • End-to-End Education Risk Pipeline, 5-Fold CV, F2 & Fairness Check",
  "heroSummary": "Walk step-by-step through a complete **Student Performance Case Study**: framing Week-4 behavioral logs -> sealing Batch-2025 test holdout -> benchmarking Baseline vs Logistic vs Stump inside Pipelines -> optimizing F2 counselor cutoff -> certifying zero socio-demographic proxy bias!",
  "kpis": [
    {
      "label": "Phase 1",
      "value": "Week-4 Snapshot",
      "sub": "Zero post-midterm leaks"
    },
    {
      "label": "Phase 2",
      "value": "Compare 3 Models",
      "sub": "Rule vs LogReg vs Stump"
    },
    {
      "label": "Phase 3",
      "value": "Bayes F2 Cutoff",
      "sub": "Catches missed at-risk students"
    },
    {
      "label": "Phase 4",
      "value": "Cohort Holdout + DI",
      "sub": "Certify fair pass on 2025!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Complete Pipeline Phases Run in Worked Example 1?",
      "body": "We predict end-semester failure (`Final < 50`, ~18% minority rate) using strictly Week-4 behavioral logs (`Attendance, Lab_Punctuality, Quiz1`) across `N=360` learners from Batch 2024 (Train/CV) and Batch 2025 (Sealed Chronological Certification).",
      "bulletPoints": [
        "Naive baseline floor: rule `Attendance < 70%`",
        "Tuned candidates scored across 5-Fold Stratified CV",
        "Group parity (`Rural vs Metro`) verified before counselor release"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Logistic Regression + Threshold Tuning Beats Raw Dummy & Complex Trees Here",
      "body": "Three monotonic behavioral inputs sum smoothly (`logistic weights`), giving teachers exact human reasons (`'62% Attendance + 2 late labs'`) alongside calibrated probabilities matching finite TA counseling capacity."
    },
    {
      "tag": "HOW",
      "heading": "How Step-by-Step CV Selection, 1-SE Check & Test Certification Execute",
      "body": "1) Lock Batch 2025 (`n=120`) upfront; 2) Compare `Rule` vs `Scaled Logistic (C tuned)` inside 5-Fold CV on **PR-AUC / F2**; 3) Pick Bayes triage threshold `tau*` (`C_FP=100, C_FN=900 -> 0.10..0.25`); 4) Refit across full Batch 2024 -> Certify ONCE on Batch 2025 (`checking subgroup TPR parity`)!"
    },
    {
      "tag": "WHEN",
      "heading": "When Worked Example 1 Switches From Binary Triage to Score Regression",
      "body": "When faculty scholarship committees need continuous GPA/Marks (`MAE`) estimates instead of pass/fail alerts, simply switch target `y` to numeric score and evaluate `RMSE + MAE`."
    }
  ],
  "metaphors": [
    {
      "title": "Worked Example Blueprint From Raw CSV to Faculty Desk",
      "text": "Notice zero magic skipped: baseline check, leakage guard, Pipeline scaling, F2 threshold tuning, final holdout certification, and rural/urban subgroup audit all execute sequentially!"
    },
    {
      "title": "Mentor-Ready Explanations Over Silent Flags",
      "text": "Printing `'Low Week-4 Lab Submit (-1.2) + Attendance (-0.8)'` turns probabilities immediately into helpful tutoring conversation!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 1 Benchmark Summary (5-Fold CV -> Batch 2025)",
    "headers": [
      "Candidate",
      "CV F2-Score",
      "Batch 2025 Test Recall",
      "Interpretability & Speed"
    ],
    "rows": [
      [
        "Simple Rule (`Att < 70%`)",
        "0.56 ± 0.04",
        "0.52",
        "1 static line (misses strong attenders skipping labs!)"
      ],
      [
        "Unscaled Decision Stump",
        "0.66 ± 0.05",
        "0.64",
        "Single axis threshold only"
      ],
      [
        "Scaled Logistic (`C=1.0`, `tau=0.25`)",
        "0.79 ± 0.03 (Winner!)",
        "0.81 (Disparate Impact >= 0.85)",
        "Instant additive weights + full mentor clarity"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Chronological Batch Certification",
      "definition": "Validating models fitted on historical academic year cohorts directly against newly arrived incoming freshmen.",
      "relevance": "Catches cohort policy shift honestly."
    },
    {
      "term": "Subgroup TPR Parity",
      "definition": "Checking that Rural vs Metro at-risk learners receive equally high early-warning Recall (`|TPR_R - TPR_M|` small).",
      "relevance": "Stops mentoring gaps."
    },
    {
      "term": "Counselor Threshold Tuning",
      "definition": "Adjusting classification cutoff `tau*` downward cleanly to maximize F2 / match weekly advisor slots.",
      "relevance": "Replaces blind 0.50 rule."
    },
    {
      "term": "Driver Attribution Readout",
      "definition": "Listing standardized feature `w_j * z_j` pushing individual risk upward for advisor check-ins.",
      "relevance": "Builds faculty & student trust."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Case 1 Calibrated Risk Equation",
      "equation": "P(At_Risk) = sigmoid( b + w_att*z_att + w_lab*z_lab + w_q1*z_q1 )",
      "note": "Negative weights (`w < 0`) verify higher attendance/labs strictly reduce failure probability!"
    },
    {
      "name": "Weekly Triage Capacity Check",
      "equation": "Flag_List = { i : P_hat_i >= tau_capacity }  evaluated by Recall & F2",
      "note": "Matches alert count cleanly against human mentoring schedule."
    }
  ],
  "caseStudies": [
    {
      "domain": "Worked Case Outcome",
      "title": "Batch 2024 -> 2025 Early Warning Passed DI >= 0.85 Without Demographic Inputs",
      "detail": "Trained strictly on `{Attendance, Lab_Rate, Quiz1}` inside z-scored CV pipeline.",
      "outcome": "Achieved 81%+ Test Recall at F2=0.79 while maintaining near-equal rural/metro sensitivity."
    },
    {
      "domain": "Advisor Workflow Integration",
      "title": "Human Override Option Protected Edge Cases (`Medical Leave`)",
      "detail": "Added quick `'Excused Medical Absence'` tag so mentors suppress automated alerts sympathetically.",
      "outcome": "96% faculty satisfaction across pilot department."
    }
  ],
  "pitfalls": [
    "Leaking Batch 2025 rows into `mean/std` standardization before temporal split.",
    "Deploying default `0.50` threshold when only ~18% of class fails (`drops Recall harshly!`).",
    "Forgetting to audit `Rural vs Metro` Equal Opportunity TPR parity before sign-off."
  ],
  "bestPractices": [
    "Execute exact sequence: Temporal Split -> Naive Rule Baseline -> 5-Fold Scaled CV -> Lower F2 Cutoff -> Refit -> Single Batch Holdout Test + Subgroup Audit.",
    "Always inspect negative sign sanity on academic inputs.",
    "Output specific behavior drivers alongside score flags."
  ],
  "hintPrompt": "Open `Worked Example 1` Python lab below (`Topic 17`) and inspect how 5-Fold Scaled Logistic beats the Naive Attendance rule cleanly AND verifies Rural vs Metro TPR parity!",
  "diagnosticQuestions": [
    {
      "id": "t17_d1",
      "scenario": "In Worked Example 1, why did lowering threshold from `0.50` down to `0.25` boost F2-Score dramatically?",
      "options": [
        {
          "label": "A",
          "text": "Missing an at-risk student (`FN`) hurts far more than a supportive counselor check-in (`FP`), and ~18% prevalence sits well below 0.50!"
        },
        {
          "label": "B",
          "text": "Because lowering threshold changes `w` coefficients"
        },
        {
          "label": "C",
          "text": "Because Logistic Regression requires cutoffs under 0.30"
        },
        {
          "label": "D",
          "text": "To reduce test-set sample count"
        }
      ],
      "correct": "A",
      "explanation": "Recall-heavy F2 + minority class prevalence favor lower threshold `tau*` catching genuinely struggling learners early."
    },
    {
      "id": "t17_d2",
      "scenario": "Why verify `|TPR_Rural - TPR_Metro|` at the end of Worked Example 1 even though Rural/Metro wasn't passed as a feature column?",
      "options": [
        {
          "label": "A",
          "text": "Unseen internet/commute variations can skew behavior curves, so direct Equal Opportunity slice checks ensure neither cohort gets overlooked"
        },
        {
          "label": "B",
          "text": "Because StandardScaler splits strings by location"
        },
        {
          "label": "C",
          "text": "To re-tune hyperparameters directly on Batch 2025"
        },
        {
          "label": "D",
          "text": "To inflate Training Accuracy"
        }
      ],
      "correct": "A",
      "explanation": "Indirect proxy or infrastructure differences require post-hoc subgroup recall auditing."
    }
  ],
  "labFileName": "worked_example_1_student_performance_case_study_lab.py",
  "teacherNote": "Notice how every single Module 5 discipline snaps together cleanly inside Worked Example 1: strict Batch Holdout, Naive Baseline, 5-Fold Pipeline CV, Cost Cutoff Tuning, and Subgroup Fairness verification!"
};

export default function Topic17() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
