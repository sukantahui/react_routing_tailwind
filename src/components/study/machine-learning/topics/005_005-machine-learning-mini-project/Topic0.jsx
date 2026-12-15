import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic0_files/problem_definition_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import { questions } from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Problem definition",
  "badgeCategory": "Stage 1 • Target Formulation, Cost Matrix, Baseline Floor & Non-Goals",
  "heroSummary": "Every strong Mini Project starts BEFORE opening Python: translating a vague idea ('Analyze loans / houses') into a razor-sharp **Prediction Target (`y`)**, **Observation Cutoff Timestamp (`t`)**, **Asymmetric Cost Ratio (`C_FP vs C_FN`)**, and **Simple Baseline Goal**.",
  "kpis": [
    {
      "label": "Deliverable 1",
      "value": "ML Framing",
      "sub": "Regression / Cls / Cluster"
    },
    {
      "label": "Deliverable 2",
      "value": "Cutoff Timestamp",
      "sub": "Zero future columns in X"
    },
    {
      "label": "Deliverable 3",
      "value": "Error Economics",
      "sub": "tau* = C_FP/(C_FP+C_FN)"
    },
    {
      "label": "Deliverable 4",
      "value": "Naive Baseline",
      "sub": "Floor ML must defeat"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What 4 Questions Define a Crisp ML Project Problem Statement?",
      "body": "Replace fuzzy topics like `'Customer Analytics'` with explicit engineering contracts: 1) **Exact Entity & Task Type** (`Predict continuous House Price OR classify Default=1`); 2) **When Decision Fires** (`Observation Cutoff`); 3) **Primary Success Metric** (`MAE, F2, or PR-AUC`); 4) **Heuristic Baseline Floor**.",
      "bulletPoints": [
        "Supervised Regression -> numeric rupee/score targets (`MAE / RMSE / MdAPE`)",
        "Supervised Classification -> rare defaults/churn (`PR-AUC / F2 / Bayes Profit`)",
        "Unsupervised Clustering -> unlabeled behavior personas (`Silhouette + A/B Lift`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Fuzzy Problem Framing Ruins 70% of Student Mini Projects",
      "body": "Without freezing the Observation Point upfront, students routinely leave `Stamp_Duty`, `Remedial_Attendance`, or `Cancellation_Reason` inside X (`scoring fake 99% CV!`), OR use Accuracy at `0.50` on a `10:1` asymmetric lending problem.",
      "bulletPoints": [
        "Prevents collecting irrelevant columns that never exist at inference time",
        "Aligns tuning objective directly to stakeholder cost rather than blind AUC",
        "Proves clearly in viva why you built ML instead of a 2-line Excel rule"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How to Draft a 1-Paragraph Project Charter Before Coding",
      "body": "Write: *'Given strictly features known prior to [Cutoff Event T], predict [Exact Target Y] for [User/Entity Unit] to drive [Action A], evaluated by [Primary Metric M] vs [Simple Baseline B], meeting [Latency/Fairness Constraint C].'*"
    },
    {
      "tag": "WHEN",
      "heading": "When You Should Re-Frame Classification Into Regression (or Vice Versa)",
      "body": "If teachers solely have 25 mentoring hours (`ranking triage`), frame student risk as Classification/Ranking (`Recall@25`) rather than forcing exact GPA decimals; if banks price ₹ loans directly, use Calibrated Probability -> Expected Loss."
    }
  ],
  "metaphors": [
    {
      "title": "Architectural Blueprint Before Pouring Concrete",
      "text": "You never start stacking bricks asking later if you're building a hospital or warehouse—Problem Definition locks dimensions, load tolerances, and exit doors before `import pandas` runs!"
    },
    {
      "title": "Decision-First Backward Design",
      "text": "Start from the exact button/decision triggered Monday morning (`Approve loan? Call subscriber?`), then trace strictly backward to inputs genuinely available at that millisecond."
    }
  ],
  "comparisonTable": {
    "title": "Weak vs Production-Grade Project Problem Definitions",
    "headers": [
      "Topic",
      "Vague Beginner Statement",
      "Sharp Engineering Problem Definition"
    ],
    "rows": [
      [
        "House Pricing",
        "'Do house prediction with Random Forest'",
        "Predict closing price (`expm1(y_log)`) pre-listing via historical locality comps (`MAE + MdAPE < 9%` vs Pin Median rule)"
      ],
      [
        "Student Risk",
        "'Classify pass or fail on CSV'",
        "Flag Weak-4 at-risk learners (`Final < 50%`) using pre-Week-4 LMS labs (`Recall@Top-20% >= 75%` vs `Att < 75%` rule)"
      ],
      [
        "Loan Default",
        "'Get high Accuracy on loan CSV'",
        "Score calibrated origination PD (`PD* = Margin/(Margin+LGD)`) using apply-time DTI/bureau + emitting Reason Codes"
      ],
      [
        "Customer Seg.",
        "'Run K-Means on buyers'",
        "Group active retail Customer_IDs (`net spend >= 0`, `log1p+Z`) into `3-5` stable RFM personas driving differential CRM offers"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Project Charter",
      "definition": "One-page contract locking entity grain, target formula, observation cutoff, metric, baseline, & non-goals.",
      "relevance": "Anchors entire Mini Project cleanly."
    },
    {
      "term": "Prediction Grain (Unit)",
      "definition": "Exact row entity (`1 row = 1 Applicant`, `1 House Sale`, or `1 Student-Semester`).",
      "relevance": "Determines GroupKFold keys."
    },
    {
      "term": "Observation Cutoff",
      "definition": "Point in time separating legally permitted pre-decision inputs from post-event outcomes.",
      "relevance": "Eliminates leakage by design."
    },
    {
      "term": "Success vs Guardrail Metrics",
      "definition": "Optimizing objective (`Profit / F2`) paired alongside hard gates (`Latency < 50ms`, `DI >= 0.80`).",
      "relevance": "Stops destructive single-metric gaming."
    }
  ],
  "studioMode": "scoping",
  "formulas": [
    {
      "name": "Asymmetric Binary Decision Charter",
      "equation": "Act iff P(Y=1 | X <= t_obs) >= tau* = C_FP / (C_FP + C_FN)",
      "note": "Writes cost assumptions explicitly into Stage 1 before fitting a single model."
    },
    {
      "name": "Minimum Viable ML Lift Criterion",
      "equation": "Lift = Metric(Pipeline_CV) - Metric(Naive_Rule) > SE_CV",
      "note": "ML must beat simple domain thresholds meaningfully to justify maintenance."
    }
  ],
  "caseStudies": [
    {
      "domain": "Capstone Re-Scoping Example",
      "title": "Turning 'Analyze Retail Store CSV' Into Profitable Safety-Stock Quantiles",
      "detail": "Student initially computed R² on noisy raw daily rows; re-framing around supplier 3-day lead time (`Cu = 4*Co -> q* = 0.80` WAPE) earned industry praise.",
      "outcome": "Cut simulated festival stockouts 31% clearly over 7-day moving average baseline."
    },
    {
      "domain": "Medical Clinic Triage Scoping",
      "title": "Explicit Non-Goal Blocked Unethical Automated Diagnosis Claim",
      "detail": "Charter explicitly stated `'Advisory Nurse Queue Priority Only — Not Autonomous Clinical Diagnosis'`.",
      "outcome": "Aligned evaluation cleanly on Sensitivity@PPV rather than dangerous autopilot precision."
    }
  ],
  "pitfalls": [
    "Choosing algorithms (`'Using XGBoost Project'`) in the title before knowing target `y` or data availability.",
    "Omitting a clear Baseline Heuristic (`Dummy / Rule`) so no one knows if ML helped.",
    "Failing to lock row grain (`mixing invoice item lines with customer headers cleanly crashes Group splits`)."
  ],
  "bestPractices": [
    "Write your 4-part Problem Charter (`Target, Cutoff, Primary Metric + Cost Ratio, Baseline Floor`) in Markdown README Cell #1.",
    "List forbidden leakage columns explicitly BEFORE loading CSVs.",
    "Define BOTH Success Metrics (`MAE, PR-AUC`) and Guardrail Metrics (`Latency, DI >= 0.80`)."
  ],
  "hintPrompt": "Select each of the 4 Example Tracks (`House, Student, Customer, Loan`) in the Scoping Studio below and trace how `Target`, `Top Features`, and `Must Exclude` leaks transform completely!",
  "diagnosticQuestions": [
    {
      "id": "mp0_d1",
      "scenario": "Why is naming a Mini Project `'XGBoost Loan Prediction'` considered bad Problem Definition?",
      "options": [
        {
          "label": "A",
          "text": "Commits prematurely to one model family before testing baselines, unit costs, leakage cutoffs, and interpretability constraints"
        },
        {
          "label": "B",
          "text": "Because XGBoost fails on loan CSVs"
        },
        {
          "label": "C",
          "text": "Because loan prediction requires clustering"
        },
        {
          "label": "D",
          "text": "Because problem statements forbid Python names"
        }
      ],
      "correct": "A",
      "explanation": "Define the business target, observation window, cost threshold, and baseline floor cleanly BEFORE choosing candidate estimators."
    },
    {
      "id": "mp0_d2",
      "scenario": "If invoice CSV has 5 line-item rows per shopping basket (`Order_ID`), why clarify **Prediction Grain (`Customer` vs `Order`)** at Stage 1?",
      "options": [
        {
          "label": "A",
          "text": "Mixed-grain rows double-count multi-item orders and leak targets across random train/test splits unless aggregated cleanly"
        },
        {
          "label": "B",
          "text": "Python crashes on multiple order rows"
        },
        {
          "label": "C",
          "text": "StandardScaler converts Order_ID into floats"
        },
        {
          "label": "D",
          "text": "To double dataset sample size safely"
        }
      ],
      "correct": "A",
      "explanation": "Matching table granularity (`1 row = 1 Entity Decision`) prevents pseudo-replication and group leaks."
    }
  ],
  "labFileName": "problem_definition_lab.py",
  "teacherNote": "Never start coding until your 1-paragraph Problem Charter answers: What exact entity/target? Known at what exact timestamp? Scored by what asymmetric cost/metric? Beating what simple rule?"
};

export default function Topic0() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
