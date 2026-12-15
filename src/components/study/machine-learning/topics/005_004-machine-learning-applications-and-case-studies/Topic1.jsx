import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic1_files/ml_applications_in_education_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import { questions } from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "ML applications in education",
  "badgeCategory": "EdTech & Academic Analytics • Early-Warning, Adaptive Tutoring & Placement",
  "heroSummary": "Education ML transforms passive marksheets into timely **Student Early-Warning Alerts**, **Knowledge Tracing adaptive practice**, and **Fair Placement Readiness models**—where explainability for teachers and strict anti-profiling ethics trump opaque accuracy.",
  "kpis": [
    {
      "label": "Primary Goal",
      "value": "Early Intervention",
      "sub": "Catch risk Weeks 3–5!"
    },
    {
      "label": "Top Trap",
      "value": "Future Exam Leaks",
      "sub": "Midterm marks after cutoff"
    },
    {
      "label": "Key Metric",
      "value": "Recall@Top-K Slots",
      "sub": "Counselor capacity cap"
    },
    {
      "label": "Ethics Mandate",
      "value": "No Determinism",
      "sub": "Support, never label permanently"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Core ML Tasks Power Modern Educational Institutions?",
      "body": "Key applications span early-warning dropout/fail triage, Personalized Knowledge Tracing (`estimating skill mastery probability`), automated short-answer feedback, and cohort timetabling.",
      "bulletPoints": [
        "Early-Warning Triage: flag disengaged students by Week 4",
        "Adaptive Mastery: recommend prerequisites dynamically",
        "Capacity-Aware Ranking: prioritize finite mentor office hours"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive Accuracy & Final-Exam Leaks Ruin EdTech Models",
      "body": "An early-warning model predicting final failure using Week-12 test scores wins 95% accuracy yet fails students—counselors needed signals in Week 4! Plus socio-economic proxies must never lower academic expectations.",
      "bulletPoints": [
        "Zero post-intervention features (no remedial attendance inside X)",
        "Respect Student_ID grouping across repeated quizzes/semesters",
        "Deliver actionable human reasons (`3 missed labs`), not silent red flags"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Capacity-Constrained Recall@K & Interpretable Models Align",
      "body": "Mentors can realistically meet top `K=15%` flagged students per week. Ranking via Logistic Regression or shallow Trees paired with Recall@K optimizes real advisor throughput."
    },
    {
      "tag": "WHEN",
      "heading": "When Historical Grading Bias Requires Human Audit",
      "body": "If different departments curve marks or attendance harshly, models trained across pooled campuses confuse instructor grading strictness with true student ability."
    }
  ],
  "metaphors": [
    {
      "title": "Smoke Detector in Week 3 vs Fire Report After Finals",
      "text": "Predicting failure after midterm drop deadlines pass only measures ashes; valuable EdTech forecasts act early enough to reverse outcomes."
    },
    {
      "title": "Diagnostic Thermometer, Not a Permanent Verdict",
      "text": "Scores highlight missed lab streaks to invite mentoring support—never to bar a learner from opportunity."
    }
  ],
  "comparisonTable": {
    "title": "Education ML Use-Case Alignment Matrix",
    "headers": [
      "Application",
      "Inputs Before Cutoff",
      "Primary Metric",
      "Human Action"
    ],
    "rows": [
      [
        "Week-4 Early Warning",
        "LMS logins, Lab 1-3 submits, Quiz 1",
        "Recall@Top-K & PR-AUC",
        "1-on-1 faculty bridge session"
      ],
      [
        "Adaptive Practice",
        "Item attempt correctness sequence",
        "AUC & Brier Score",
        "Serve scaffolded next problem"
      ],
      [
        "Placement Readiness",
        "Mock scores, Coding tests, Projects",
        "Rank Correlation / F1",
        "Targeted interview bootcamp"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Recall@K",
      "definition": "Fraction of truly at-risk students captured inside top K advisor counseling capacity slots.",
      "relevance": "Matches limited faculty bandwidth."
    },
    {
      "term": "Knowledge Tracing",
      "definition": "Sequential modeling estimating hidden student mastery after each practice attempt.",
      "relevance": "Powers adaptive learning difficulty."
    },
    {
      "term": "Self-Fulfilling Prophecy",
      "definition": "Risk where negative model labels reduce teacher support and create expected failure.",
      "relevance": "Requires supportive framing."
    },
    {
      "term": "Temporal Cohort Split",
      "definition": "Training on Batch 2024 and certifying on incoming Batch 2025.",
      "relevance": "Prevents grading-policy drift surprises."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Advisor Capacity Recall@K",
      "equation": "Recall@K = (True_At_Risk in Top K) / Total_At_Risk",
      "note": "Directly scores value when faculty can mentor only K students weekly."
    },
    {
      "name": "Bayesian Skill Update (Concept)",
      "equation": "P(Mastered | Correct) ∝ P(Correct | Mastered) * P(Mastered)",
      "note": "Updates mastery confidence after each quiz item minus slip/guess noise."
    }
  ],
  "caseStudies": [
    {
      "domain": "University Engineering Freshman Track",
      "title": "Week-4 Attendance + Lab Cadence Triage",
      "detail": "Trained Logistic model across 2022-24 incoming batches using strictly first-month LMS logs and Lab 1-3 completeness.",
      "outcome": "Top-15% cohort captured 74% of subsequent semester withdrawals, lifting retention +9% via bridge tutoring."
    },
    {
      "domain": "Coding Bootcamp Adaptive Modules",
      "title": "Preventing Concept Gap Cascade Before Loops/Arrays",
      "detail": "Tracked debugging retry intervals cleanly across Topic assignments.",
      "outcome": "Triggered bite-sized syntax drills automatically, halving mid-module dropout."
    }
  ],
  "pitfalls": [
    "Including remedial attendance or final exam proxies inside early prediction.",
    "Splitting multiple quizzes of the same learner randomly across Train/Val.",
    "Using family income or home PIN code proxies that encode unfair socio-economic bias."
  ],
  "bestPractices": [
    "Audit purely behavioral academic signals (`submissions, quiz trends, lab hours`).",
    "Use GroupKFold on Student_ID and Temporal Cohort Holdouts (`2024 -> 2025`).",
    "Pair scores with transparent advisor explanations."
  ],
  "hintPrompt": "In Studio mode above (`Education Early-Warning`), examine why post-midterm leakage kills utility even when offline accuracy looks terrific!",
  "diagnosticQuestions": [
    {
      "id": "t1_d1",
      "scenario": "Advisors can counsel at most Top-30 learners weekly out of 250. Which metric optimizes impact cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Recall@30 / Precision@30 ranking quality"
        },
        {
          "label": "B",
          "text": "Unweighted overall Accuracy at 0.50 cutoff"
        },
        {
          "label": "C",
          "text": "R-squared on student roll numbers"
        },
        {
          "label": "D",
          "text": "Cluster Silhouette Score"
        }
      ],
      "correct": "A",
      "explanation": "Fixed advisor slots make Top-K ranking sensitivity the true capacity bottleneck."
    },
    {
      "id": "t1_d2",
      "scenario": "Why validate 2025 freshmen strictly on models trained through 2024?",
      "options": [
        {
          "label": "A",
          "text": "Captures curriculum updates and cohort shift honestly"
        },
        {
          "label": "B",
          "text": "Because Python runs faster on 2025 CSVs"
        },
        {
          "label": "C",
          "text": "To reduce sample size artificially"
        },
        {
          "label": "D",
          "text": "To avoid Label Encoding targets"
        }
      ],
      "correct": "A",
      "explanation": "Cohort-over-cohort temporal validation verifies robustness against new grading rubrics and syllabus shifts."
    }
  ],
  "labFileName": "ml_applications_in_education_lab.py",
  "teacherNote": "Never let an educational algorithm become a static stamp—demand early observation cutoffs, counselor-friendly explanations, and behavioral signals strictly within student control."
};

export default function Topic1() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
