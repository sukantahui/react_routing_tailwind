import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic0_files/real_world_machine_learning_workflow_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import { questions } from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Real-world Machine Learning workflow",
  "badgeCategory": "End-to-End Lifecycle • Framing, Leakage Audit, Baselines, Deployment & Drift",
  "heroSummary": "Production Machine Learning spends less than 15% of its engineering time calling `.fit()`—the decisive 85% governs **business problem framing**, **observation-point leakage prevention**, **paired CV pipelines**, **Bayes cost thresholding**, and **shadow drift monitoring**.",
  "kpis": [
    {
      "label": "Stage 1",
      "value": "Problem Framing",
      "sub": "Target + asymmetric cost"
    },
    {
      "label": "Stage 2",
      "value": "Leakage Audit",
      "sub": "Seal future & X_test"
    },
    {
      "label": "Stage 3",
      "value": "Baseline -> Pipeline",
      "sub": "beat naive heuristic cleanly"
    },
    {
      "label": "Stage 4",
      "value": "Shadow + PSI Monitor",
      "sub": "track drift post-launch"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Separates Kaggle Notebooks from Real-World ML Workflows?",
      "body": "Competitions hand clean static CSVs with pre-chosen metrics. Production ML must invent the label timestamp (`observation cutoff`), enforce group/time splits, keep preprocessing atomic in Pipelines, align thresholds to rupee loss, and monitor distribution shift.",
      "bulletPoints": [
        "Strict observation cutoff: zero post-event columns inside X",
        "Entity/time split hygiene preventing duplicate user leakage",
        "Reproducible inference bundle (`Pipeline + threshold tau*`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Do 80% of Real ML Projects Fail Before Reaching Users?",
      "body": "Teams optimize ROC-AUC offline without asking whether inference latency meets SLA (`<15ms`), whether rejected applicants create selection bias, or whether feature pipelines match live production microservices.",
      "bulletPoints": [
        "Training-serving skew when SQL offline joins differ from API payloads",
        "Optimizing balanced Accuracy on 1.5% prevalence events",
        "Zero fallback circuit breaker when upstream schemas break"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the 6-Phase Engineering Lifecycle Flows Deterministically",
      "body": "Define KPI + Naive heuristic -> Lock temporal/group Test holdout -> Clean & wrap preprocessing inside Pipeline -> Benchmark Logistic/Tree/GBDT across shared CV -> Tune cutoff tau* on OOF probabilities -> Shadow test -> Canary release + PSI monitoring."
    },
    {
      "tag": "WHEN",
      "heading": "When Simple Rules Outperform Machine Learning Completely",
      "body": "If sample size N < 300, relationships reduce cleanly to 3 transparent thresholds, or labeled feedback takes >12 months without ground truth, deploy deterministic business rules and collect clean telemetry first."
    }
  ],
  "metaphors": [
    {
      "title": "Clinical Trial Protocol Before Writing Code",
      "text": "Just as drug trials lock patient cohorts and primary endpoints before analyzing bloodwork, sealed X_test and exact business cost ratios lock before tuning models."
    },
    {
      "title": "Shipping an Engine, Not a Blueprint",
      "text": "Saving raw weights without the exact Imputer, Scaler, and OneHotEncoder is like mailing pistons without the gearbox—raw JSON API requests crash instantly."
    }
  ],
  "comparisonTable": {
    "title": "Academic Notebook vs Production ML Workflow",
    "headers": [
      "Dimension",
      "Classroom CSV Workflow",
      "Production ML System"
    ],
    "rows": [
      [
        "Splitting",
        "Random `train_test_split`",
        "Time-ordered or Entity-Group Split"
      ],
      [
        "Preprocessing",
        "`scaler.fit_transform(X_all)` leak",
        "Atomic `Pipeline` fit strictly per train fold"
      ],
      [
        "Success Metric",
        "Raw Accuracy / default 0.50 cutoff",
        "Bayes Net Profit `tau*` & PR-AUC / WAPE"
      ],
      [
        "Deployment",
        "One-off script `.predict()`",
        "Serialized Pipeline + Shadow mode + PSI monitor"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Training-Serving Skew",
      "definition": "Discrepancy between offline feature generation and online API runtime transformations.",
      "relevance": "Primary silent cause of live accuracy collapse."
    },
    {
      "term": "Observation Point Cutoff",
      "definition": "Timestamp frozen prior to outcome when every model input must legally exist.",
      "relevance": "Eliminates future leakage cleanly."
    },
    {
      "term": "Shadow Deployment",
      "definition": "Scoring live production traffic silently without showing users predictions while auditing parity & latency.",
      "relevance": "Proves runtime stability risk-free."
    },
    {
      "term": "Data Contract",
      "definition": "Schema null-rate and range guarantee between upstream producers and ML inference APIs.",
      "relevance": "Prevents silent NaN explosions."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Bayes Cost-Optimal Cutoff",
      "equation": "tau* = Cost_FP / (Cost_FP + Cost_FN)",
      "note": "Replaces naive 0.50 with business loss minimization on calibrated probabilities."
    },
    {
      "name": "Population Stability Index (PSI)",
      "equation": "PSI = sum( (Live_i - Train_i) * ln(Live_i / Train_i) )",
      "note": "PSI < 0.10 stable; 0.10..0.25 moderate drift; > 0.25 triggers retraining audit."
    }
  ],
  "caseStudies": [
    {
      "domain": "Hospital Discharge Operations",
      "title": "Catching 30-Day Readmission Leakage Before Go-Live",
      "detail": "Offline CV initially scored 0.94 AUC until engineering audited timestamp logs and uncovered `discharge_summary_hospice_code` entered after clinical decision.",
      "outcome": "Removing post-cutoff columns dropped honest AUC to 0.79—deploying safely rather than failing in wards."
    },
    {
      "domain": "FinTech API Refactor",
      "title": "Unifying Python Offline Scalers Into Atomic Artifact",
      "detail": "Monthly income standardization previously used stale mean constants baked in Java.",
      "outcome": "Replacing manual math with serialized Pipeline eliminated training-serving skew (+11% live Precision)."
    }
  ],
  "pitfalls": [
    "Scaling/imputing full CSV prior to temporal holdout split.",
    "Deploying uncalibrated scores straight into 0.50 thresholds.",
    "Skipping simple SQL/threshold baselines before building deep ensembles."
  ],
  "bestPractices": [
    "Lock time-respecting X_test on Day 1 and open it exactly once.",
    "Verify `pipeline.predict_proba(raw_row_dict)` end-to-end inside CI unit tests.",
    "Maintain rolling PSI alerts and manual circuit-breaker fallback."
  ],
  "hintPrompt": "In Live Production ML Studio below, toggle `Finance` vs `Healthcare` vs `Marketing` and click Stage 2 -> Stage 4 to inspect how traps and cutoffs shift per industry!",
  "diagnosticQuestions": [
    {
      "id": "t0_d1",
      "scenario": "An analyst scales X_all with StandardScaler, runs random K-Fold on daily hospital logs, and reports 0.96 AUC. What TWO workflow errors occurred?",
      "options": [
        {
          "label": "A",
          "text": "Scaler leakage + random fold shuffling over temporal logs"
        },
        {
          "label": "B",
          "text": "Using Logistic Regression instead of K-Means"
        },
        {
          "label": "C",
          "text": "Forgetting 100 folds"
        },
        {
          "label": "D",
          "text": "Encoding binary labels as 0/1"
        }
      ],
      "correct": "A",
      "explanation": "Pre-scaling leaks global stats and random splits leak future clinical episodes into training."
    },
    {
      "id": "t0_d2",
      "scenario": "Live API latency suddenly stays <5ms yet live conversion drops sharply while feature `income_inr` PSI jumps to 0.34. What happened?",
      "options": [
        {
          "label": "A",
          "text": "Covariate / population drift past training range"
        },
        {
          "label": "B",
          "text": "Python version updated cleanly"
        },
        {
          "label": "C",
          "text": "Batch size increased offline"
        },
        {
          "label": "D",
          "text": "Over-stratified test holdout"
        }
      ],
      "correct": "A",
      "explanation": "PSI > 0.25 signals severe input distribution shift requiring retraining or recalibration."
    }
  ],
  "labFileName": "real_world_machine_learning_workflow_lab.py",
  "teacherNote": "Production mastery starts with restraint: always build the fastest naive baseline, freeze your observation cutoff timestamp, pack transforms inside a single serialized Pipeline, and monitor live PSI drift."
};

export default function Topic0() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
