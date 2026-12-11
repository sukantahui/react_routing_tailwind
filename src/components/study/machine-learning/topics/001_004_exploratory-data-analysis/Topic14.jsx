import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic14_files/worked_example_1_eda_of_student_performance_data_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Worked Example 1: EDA of student performance data",
  "badgeCategory": "End-to-End Case Study 1",
  "heroSummary": "Walk through a complete real-world Exploratory Data Analysis on the West Bengal Student Performance dataset (Attendance, Weekly Study Hours, Internal Marks, Commute Time, Campus, and Final Score) — from schema audit and sentinel removal to correlation ranking and subgroup discovery.",
  "kpis": [
    {
      "label": "Cohort Size",
      "value": "N = 12 Learners",
      "sub": "5 WB Campuses"
    },
    {
      "label": "Top Predictor",
      "value": "r(StudyHrs, Score) ≈ +0.97",
      "sub": "Strong Linear Signal"
    },
    {
      "label": "Anomalies Caught",
      "value": "1 Null · 1 Typo (108)",
      "sub": "Cleaned before modeling"
    },
    {
      "label": "Target Check",
      "value": "Score [52..96]",
      "sub": "Left-skewed high pass"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Are We Solving?",
      "body": "Predicting end-semester student percentage and identifying at-risk learners early at Barrackpore & Kolkata centres from measurable pre-exam habits."
    },
    {
      "heading": "Why Full EDA First?",
      "body": "Raw gradebooks mix attendance nulls, impossible `108/100` clerical entry typos, duplicate rows, and irrelevant commute noise that spoil linear predictions."
    },
    {
      "heading": "How Does the Workflow Progress?",
      "body": "(1) Audit rows/nulls/bounds -> (2) Compute Mean vs Median & IQR per metric -> (3) Rank feature correlations against Final Score -> (4) Compare Campuses with Grouped Summaries."
    },
    {
      "heading": "When Are Actions Taken?",
      "body": "Drop irrelevant zero-signal columns after testing non-linear scatter, impute attendance safely on Train split only, and flag early intervention cohorts (<75% attendance)."
    }
  ],
  "metaphors": [
    {
      "icon": "📋",
      "title": "Principal's Mid-Term Audit",
      "text": "Before awarding merit ranks at Barrackpore Academy, Sukanta Sir audits missing test registers, fixes clerical '108' typos, and separates morning vs evening track trends."
    },
    {
      "icon": "🧭",
      "title": "Signal vs Noise Compass",
      "text": "Weekly Study Hours points straight toward Score (`r = +0.97`), while Pincode/Commute spins randomly (`r ≈ -0.15`)."
    },
    {
      "icon": "🔎",
      "title": "Cohort Stratification",
      "text": "Grouping pass rates by campus uncovers which batch needs extra Saturday mock practice."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Attribute",
      "Raw Anomaly Caught",
      "EDA Action Taken",
      "Correlation vs Final Score"
    ],
    "rows": [
      [
        "Study Hours / Week",
        "1 missing None value",
        "Impute with Training Median (17.5 hrs)",
        "+0.97 (Strong Primary Signal)"
      ],
      [
        "Internal Marks (0-100)",
        "1 entry recorded as 108",
        "Flag >100 domain violation -> set NaN / fix",
        "+0.94 (Strong Signal)"
      ],
      [
        "Attendance %",
        "Valid [62%..98%]",
        "Check threshold <75% risk band",
        "+0.89 (Strong Linear Predictor)"
      ],
      [
        "Commute Time (mins)",
        "Wide [10..65 mins]",
        "Verify scatter shows weak noise -> prune/check",
        "-0.18 (Low Signal)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Audit Trail",
      "definition": "Explicit log documenting every cleaned cell (`108 -> NaN`), duplicate drop, and imputation median.",
      "relevance": "Ensures reproducible ML preprocessing."
    },
    {
      "term": "Feature Ranking",
      "definition": "Ordering candidate predictors by `|Pearson r|` and Mutual Information against target `y`.",
      "relevance": "Prioritizes highest-signal variables cleanly."
    },
    {
      "term": "Target Range Validation",
      "definition": "Verifying outcome `y` satisfies strict mathematical limits `[0, 100]`.",
      "relevance": "Prevents corrupted regression targets."
    },
    {
      "term": "Threshold Risk Segment",
      "definition": "Discretizing attendance (`<75%`) to quantify exact pass-rate drop across cohorts.",
      "relevance": "Translates EDA into educator action."
    }
  ],
  "studioMode": "worked_case_eda",
  "formulas": [
    {
      "name": "OLS Benchmark Feature Signal Check",
      "equation": "Score_hat ~= b0 + b1 * StudyHours   |   R^2 = r(StudyHours, Score)^2",
      "notes": "Univariate EDA reveals StudyHours alone explains over 90% of clean score variance!"
    },
    {
      "name": "Bounded Target Assertion",
      "equation": "assert all(0 <= score <= 100 for score in clean_scores)",
      "notes": "Automated sanity guard catching clerical 108 or -1 entries immediately."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore & Ichapur Batch",
      "title": "Early Dropout Prediction Signal",
      "detail": "EDA showed learners below 72% attendance averaged 58 marks vs 86 marks above 85% attendance — triggering early parent outreach."
    },
    {
      "location": "Jadavpur vs Salt Lake Mock Series",
      "title": "Catching Duplicate Roll Entries",
      "detail": "Deduplicating 2 repeated import rows corrected inflated cohort variance before training Ridge Regression."
    }
  ],
  "pitfalls": [
    "Leaving the impossible score `108` inside the regression target, biasing predictions above 100.",
    "Using `Mock_Paper_Score` or `Final_Certificate_Issued` (post-outcome leakage) when predicting pre-exam risk.",
    "Comparing campus averages without inspecting group sample counts N."
  ],
  "bestPractices": [
    "Run schema + range bounds (`0 <= score <= 100`) before computing summary means.",
    "Inspect correlation ranking + scatter pairs across Study Hours, Attendance, and Final Score.",
    "Log median imputation values solely from the Training split."
  ],
  "hintPrompt": "Why did `Internal Marks = 108` slip past a naive null check (`df.isna().sum()`), yet fail instantly during min/max domain EDA?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "While auditing Student Data, you find `Attendance = 82%`, `StudyHours = None`, and `Score = 108`. What failed in naive `.isna()` checks?",
      "options": [
        {
          "label": "A",
          "text": "108 is non-null, so only min/max domain bound checking (`<= 100`) catches the clerical error"
        },
        {
          "label": "B",
          "text": "Python treats numbers above 100 as NaN automatically"
        }
      ],
      "correct": "A",
      "explanation": "Null checks never catch out-of-range valid numbers like 108."
    },
    {
      "id": 2,
      "scenario": "Which column shows strongest linear feature-selection priority if r(StudyHours, Score)=+0.96 vs r(Commute, Score)=-0.12?",
      "options": [
        {
          "label": "A",
          "text": "StudyHours (+0.96)"
        },
        {
          "label": "B",
          "text": "Commute (-0.12)"
        }
      ],
      "correct": "A",
      "explanation": "Larger |r| denotes stronger linear predictive relationship."
    }
  ],
  "labFileName": "worked_example_1_eda_of_student_performance_data_lab.py",
  "teacherNote": "Worked Example 1 mirrors every real student-analytics project at Coder & AccoTax: fix out-of-range typos (`108`), handle missing weekly hours safely on train only, and watch how cleanly Study Hours predicts performance! — Sukanta Hui"
};

export default function Topic14() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
