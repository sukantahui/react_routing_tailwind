import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic7_files/student_performance_prediction_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import { questions } from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Student performance prediction",
  "badgeCategory": "Case Study • Formative Telemetry, Dual Targets (Regression + Risk Triage) & Ethics",
  "heroSummary": "Student Performance Prediction forecasts end-semester exam scores (**Regression MAE/RMSE**) or pass/fail risk (**Classification Recall@K / F2**) using strictly early-semester engagement logs—avoiding post-cutoff test leaks and demotivating deterministic labels.",
  "kpis": [
    {
      "label": "Dual Framing",
      "value": "Score OR At-Risk",
      "sub": "MAE vs Recall@Top-K"
    },
    {
      "label": "Signal Cutoff",
      "value": "Week 4 Logs",
      "sub": "No midterm final leak"
    },
    {
      "label": "Split Rule",
      "value": "Student Group + Year",
      "sub": "Prevent cross-batch skew"
    },
    {
      "label": "Fairness Guard",
      "value": "Zero Socio-Proxies",
      "sub": "Use study behaviors only"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Inputs Predict Academic Outcomes Legitimately & Early?",
      "body": "Actionable predictors focus on **LMS submission punctuality**, **weekly lab attendance**, **formative Week 1–3 quizzes**, and **spaced study regularity** rather than static demographic categories.",
      "bulletPoints": [
        "Submission timeliness (`avg_days_before_deadline`)",
        "Quiz momentum slope (`Quiz 3 minus Quiz 1`)",
        "Attendance consistency across core labs"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Predicting Final Marks Without Intervention Framing Adds Zero Value",
      "body": "Telling a teacher in December that a student gets `39/100` accomplishes nothing; predicting elevated risk in **Week 4** with exact missed topic tags unlocks targeted tutorial intervention!",
      "bulletPoints": [
        "Regression RMSE (`±6.5 marks`) quantifies raw score spread",
        "Triage F2 / Recall@Top-20% prioritizes scarce TA mentoring slots",
        "Separate grader harshness normalization per department section"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Standardized Section Features & Temporal Holdouts Work",
      "body": "Normalize internal quiz scores cleanly relative to section cohorts, split strictly across academic batches (`Train 2023–24 -> Validate 2025`), and audit permutation drivers for clear mentor explanations."
    },
    {
      "tag": "WHEN",
      "heading": "When Pass-Fail Triage Outperforms Fine-Grained Score Regression",
      "body": "Mentors rarely care whether a strong student earns 86 vs 89; actionable triage concentrates sharply around passing boundaries (`< 45 marks`), favoring calibrated binary risk probabilities."
    }
  ],
  "metaphors": [
    {
      "title": "Navigation Course Correction vs Wreckage Autopsy",
      "text": "Early quiz and attendance slopes act like crosswind gauges mid-flight—allowing pilots to adjust altitude early instead of calculating exact impact speed afterward."
    },
    {
      "title": "Effort Signals, Not Fixed Talent Labels",
      "text": "Focusing exclusively on modifiable study habits keeps the door open for student turnaround."
    }
  ],
  "comparisonTable": {
    "title": "Regression Score Forecast vs Early-Risk Triage Framing",
    "headers": [
      "Framing Choice",
      "Target Variable",
      "Primary Metric",
      "Institutional Action"
    ],
    "rows": [
      [
        "Regression Forecast",
        "Expected Final % (`0–100`)",
        "MAE & RMSE (`in marks`)",
        "Estimate distinction & scholarship bands"
      ],
      [
        "At-Risk Classification",
        "`Final < 45%` (`1=At Risk`)",
        "PR-AUC, F2, Recall@Top-K",
        "Assign peer/faculty bridge counseling"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Formative Telemetry",
      "definition": "Weekly low-stakes lab submissions, attendance, and quiz checks collected before summative finals.",
      "relevance": "Provides early modifiable signal."
    },
    {
      "term": "Cohort Standardization",
      "definition": "Z-scoring assignments within instructor sections so generous vs strict graders stay comparable.",
      "relevance": "Eliminates instructor bias artifacts."
    },
    {
      "term": "Deadline Buffer Metric",
      "definition": "Hours remaining before deadline when assignment upload finishes.",
      "relevance": "Captures procrastination & burnout early."
    },
    {
      "term": "Outcome Determinism",
      "definition": "Risk that automated low predictions lower teacher expectation and student confidence.",
      "relevance": "Requires constructive mentor framing."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Section-Normalized Score Feature",
      "equation": "z_quiz = (score - mu_section) / std_section",
      "note": "Removes variance across strict vs lenient teaching assistants cleanly."
    },
    {
      "name": "Weighted Composite Readiness (Regression / Risk)",
      "equation": "Score_hat = b0 + w1*Attendance + w2*Lab_Timeliness + w3*Quiz_Avg",
      "note": "Transparent weights clarify how +10% attendance lifts expected marks cleanly."
    }
  ],
  "caseStudies": [
    {
      "domain": "B.Tech / BCA Programming Track (Barrackpore)",
      "title": "Week-3 Lab Punctuality Beat Demographics in Final Pass Prediction",
      "detail": "Compared purely socio-demographic intake features against Week 1–3 coding lab submission timestamps & attendance.",
      "outcome": "Behavioral features alone hit `0.85 CV PR-AUC` while eliminating socio-economic profiling completely."
    },
    {
      "domain": "High School Board Prep Coaching",
      "title": "MAE Regression Error Band Guided Weekly Revision Pace",
      "detail": "Predicted Physics/Math board mock totals with Ridge Regression (`MAE = 4.8 marks`).",
      "outcome": "Highlighted bottom-2 chapter topics dynamically for weekend remedial worksheets."
    }
  ],
  "pitfalls": [
    "Training on final attendance percentage measured AFTER end-of-semester lock (`future leak!`).",
    "Feeding parental occupation, caste, or residence ZIP as predictive features.",
    "Evaluating MAE on the same students across Fall/Spring semesters via naive random split."
  ],
  "bestPractices": [
    "Freeze feature window strictly at Week 4–5 for actionable tutoring.",
    "Expose top behavioral bottlenecks (`3 late labs, 62% attendance`) rather than raw red numbers.",
    "Verify calibration & TPR across male/female and rural/urban school cohorts."
  ],
  "hintPrompt": "Switch the Case Study Studio below to `Student Performance Early-Warning` and compare `High` vs `Borderline` SHAP drivers!",
  "diagnosticQuestions": [
    {
      "id": "t7_d1",
      "scenario": "An analyst achieves 98% accuracy predicting semester failure by including `eligible_for_endsem_hallticket` (`issued 3 days before finals if attendance >= 75%`). What error invalidates this?",
      "options": [
        {
          "label": "A",
          "text": "Administrative deterministic rule / future cutoff leakage after intervention window closed"
        },
        {
          "label": "B",
          "text": "Over-scaling numeric scores"
        },
        {
          "label": "C",
          "text": "Insufficient random seed tuning"
        },
        {
          "label": "D",
          "text": "Too few polynomial features"
        }
      ],
      "correct": "A",
      "explanation": "Hall-ticket disqualification is the outcome itself—available far too late to save a student."
    },
    {
      "id": "t7_d2",
      "scenario": "Why standardize early quiz marks per course section (`z_quiz`)?",
      "options": [
        {
          "label": "A",
          "text": "Adjusts for differences in exam difficulty and instructor grading strictness across batches"
        },
        {
          "label": "B",
          "text": "Turns classification directly into clustering"
        },
        {
          "label": "C",
          "text": "Eliminates missing values automatically"
        },
        {
          "label": "D",
          "text": "Increases tree depth indefinitely"
        }
      ],
      "correct": "A",
      "explanation": "Section z-scoring preserves relative student mastery fairly across instructors."
    }
  ],
  "labFileName": "student_performance_prediction_lab.py",
  "teacherNote": "Measure effort, attendance, and lab cadence strictly inside early actionable weeks—and never turn a protective mentoring model into an exclusionary gate."
};

export default function Topic7() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
