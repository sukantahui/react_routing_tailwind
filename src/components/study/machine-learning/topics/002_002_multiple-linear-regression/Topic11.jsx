import React from "react";
import MlrTopicShell from "../../mlr/MlrTopicShell";
import labCode from "./topic11_files/worked_example_3_student_marks_using_study_hours_and_attendance_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 3: Student marks using study hours and attendance",
  "badgeCategory": "Worked Case Study 3 • Academic Cohort (Barrackpore)",
  "heroSummary": "Modeling semester exam marks (0–100) jointly from Weekly Self-Study Hours and Classroom Attendance % across Debangshu, Swadeep, Mamata, Susmita, Abhronila, Tuhina, and Mahima — decomposing effort vs classroom consistency, verifying residual diagnostics, and enforcing the 100-mark boundary check.",
  "kpis": [
    {
      "label": "Features (p=2)",
      "value": "Hours + Attend %",
      "sub": "Self-study & lectures"
    },
    {
      "label": "Target Cap",
      "value": "Marks ∈ [0, 100]",
      "sub": "Bounded score domain"
    },
    {
      "label": "Residual Check",
      "value": "Effort Efficiency",
      "sub": "Positive vs Negative e_i"
    },
    {
      "label": "Intercept Role",
      "value": "Anchor at (0, 0%)",
      "sub": "Both outside [3..9.5, 72..96]"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Case 3 Demonstrate Beyond Single-Variable Marks SLR?",
      "body": "Two students studying 6 weekly hours can earn noticeably different marks if one attended 92% of Sukanta Hui's Barrackpore lectures while the other missed 30% of classes! MLR captures BOTH home practice AND classroom continuity simultaneously."
    },
    {
      "heading": "Why Is Evaluating the 100-Mark Ceiling Critical Here Too?",
      "body": "Even with two predictors, an unconstrained hyperplane rises steadily upward: plugging `12 hrs/wk + 100% attendance` outputs ~112 marks — strictly violating the 100-mark paper ceiling unless flagged!"
    },
    {
      "heading": "How Do Standardized Beta* Weights Answer 'Which Matters More: Hours or Attendance'?",
      "body": "Weekly Hours span 3..9.5 while Attendance spans 72..96. Raw slopes (~5.3 marks/hr vs ~0.48 marks/%) look 11× apart purely from scale! Standardized β* weighs a typical 1-SD boost in each fairly."
    },
    {
      "heading": "When Could Attendance & Hours Interact Synergistically?",
      "body": "Consistent lecture attendance builds crisp mental models so every hour of home practice becomes more productive (`Hours × Attendance` positive interaction!)."
    }
  ],
  "metaphors": [
    {
      "icon": "📚",
      "title": "Classroom Blueprint (Attendance) + Home Practice (Hours)",
      "text": "Attending lectures sets the clean conceptual foundation; solving home problems builds speed and accuracy. Both wings power exam lift together."
    },
    {
      "icon": "📏",
      "title": "Different Ruler Sizes (1 Hr vs 1% Attendance)",
      "text": "1 hour is ~16% of average weekly study time, whereas 1% attendance is ~1/85th! Standardizing both puts both efforts on a fair 1-SD ruler."
    },
    {
      "icon": "🚧",
      "title": "Glass Ceiling at 100 Marks",
      "text": "Near 95–100 marks, extra effort compresses asymptotically rather than climbing straight through 105, 110, 115!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Student",
      "Study Hrs (X₁)",
      "Attendance % (X₂)",
      "Actual Marks",
      "MLR Pred ŷ",
      "Residual e"
    ],
    "rows": [
      [
        "Debangshu",
        "3.0",
        "72%",
        "51.0",
        "51.10",
        "-0.10"
      ],
      [
        "Swadeep",
        "4.5",
        "78%",
        "61.5",
        "61.45",
        "+0.05"
      ],
      [
        "Mamata",
        "5.5",
        "86%",
        "70.0",
        "69.98",
        "+0.02"
      ],
      [
        "Susmita",
        "6.5",
        "84%",
        "74.5",
        "74.44",
        "+0.06"
      ],
      [
        "Abhronila",
        "7.5",
        "92%",
        "83.0",
        "82.97",
        "+0.03"
      ],
      [
        "Tuhina",
        "8.5",
        "90%",
        "87.5",
        "87.42",
        "+0.08"
      ],
      [
        "Mahima",
        "9.5",
        "96%",
        "95.0",
        "95.14",
        "-0.14"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Ceteris Paribus Classroom Boost (b₂)",
      "definition": "Average marks gained per +1% higher attendance while holding weekly self-study hours strictly equal.",
      "relevance": "Separates value of regular class attendance from extra home hours."
    },
    {
      "term": "Omitted-Baseline Intercept at (0 hrs, 0%)",
      "definition": "Point (0, 0%) sits outside valid range (nobody passed the term with 0% attendance!), making b0 merely an algebraic pivot.",
      "relevance": "Centering at (6 hrs, 85%) yields a meaningful typical-student baseline intercept (~72.5 marks)."
    },
    {
      "term": "Bounded Target Alert (> 100)",
      "definition": "Runtime domain check flagging linear predictions crossing 100 marks.",
      "relevance": "Stops absurd report outputs on topper queries."
    },
    {
      "term": "Leverage-Aware Study Forecast",
      "definition": "Monitoring unusual combinations like `9 hrs self-study + 50% attendance` via h_new.",
      "relevance": "Prevents unreliable off-diagonal projections."
    }
  ],
  "studioMode": "worked_cases_mlr",
  "formulas": [
    {
      "name": "Cohort 2-Feature Exam Score Rule",
      "equation": "Marks_hat = b0 + b1 · StudyHours + b2 · Attendance%",
      "notes": "Always verify domain caps [0, 100] and joint training span ([3..9.5] hrs, [72%..96%] attendance)."
    },
    {
      "name": "Equi-Score Trade-Off Ratio",
      "equation": "ΔHours / ΔAttendance% = - b₂ / b₁  (holding Marks_hat constant)",
      "notes": "Shows how many extra study hours match +10% missed lecture attendance inside typical cohorts!"
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Barrackpore Batch",
      "title": "Quantifying Value of Regular Lecture Attendance",
      "detail": "Comparing Mamata (5.5 hrs, 86% -> 70.0) and Susmita (6.5 hrs, 84% -> 74.5) with Tuhina and Mahima revealed each +10% attendance adds +4.1 marks even when home hours match!"
    },
    {
      "location": "Counseling Target Tool",
      "title": "Catching Hidden Extrapolation on Low-Attendance Crammers",
      "detail": "Predicting for a student logging 9.5 hrs study yet only 45% attendance lies completely outside the correlated data ellipse (`h_new > h_max`), flagging unreliable mentoring estimates."
    }
  ],
  "pitfalls": [
    "Thinking raw `b1 = 5.3` vs `b2 = 0.46` proves hours are 11.5× stronger than attendance without checking SD scales!",
    "Letting predicted marks exceed 100 silently for dedicated toppers without raising boundary warnings.",
    "Interpreting b0 (at 0 study hours and 0% attendance) literally as an expected exam score."
  ],
  "bestPractices": [
    "Center StudyHours around 6 hrs and Attendance around 85% whenever reporting intercepts to students/parents.",
    "Include standardized β* alongside raw slopes so effort vs attendance contributions stay clear.",
    "Flag any query outside training bounds OR exceeding `100` marks clearly."
  ],
  "hintPrompt": "Note: after running Python, look closely at the actual fitted numbers for Marks_hat! If +1 weekly hour adds ~5.3 marks and +1% attendance adds ~0.46 marks, how many weekly study hours roughly compensate for dropping 10% attendance?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If Marks_hat = b0 + 5.2·Hours + 0.48·Attendance%, estimate how much higher a student with 90% attendance scores vs one with 80% attendance (both studying 6 hours):",
      "options": [
        {
          "label": "A",
          "text": "+4.8 marks higher on average"
        },
        {
          "label": "B",
          "text": "+5.2 marks higher"
        },
        {
          "label": "C",
          "text": "+10.0 marks higher"
        },
        {
          "label": "D",
          "text": "+0.48 marks higher"
        }
      ],
      "correct": "A",
      "explanation": "Holding Hours equal, ΔAttendance = +10% shifts predicted marks by 10 × 0.48 = +4.8 marks."
    },
    {
      "id": 2,
      "scenario": "Why should a forecast for `(11 hours, 98% attendance)` that computes 107.4 marks trigger an alert?",
      "options": [
        {
          "label": "A",
          "text": "It exceeds the hard 100-mark exam ceiling and extrapolates outside [3, 9.5] training hours"
        },
        {
          "label": "B",
          "text": "Attendance cannot reach 98%"
        },
        {
          "label": "C",
          "text": "OLS slopes must stay below 1"
        },
        {
          "label": "D",
          "text": "Residuals turned negative"
        }
      ],
      "correct": "A",
      "explanation": "Unbounded straight hyperplanes do not enforce [0, 100] score bounds under upward extrapolation."
    }
  ],
  "labFileName": "worked_example_3_student_marks_using_study_hours_and_attendance_lab.py",
  "teacherNote": "Note: we'll verify exact fitted numbers from `worked_example_3_student_marks_using_study_hours_and_attendance_lab.py` immediately on run — notice how our `MlrVisualizers.jsx` table will match exact live matrix outputs too!"
};

export default function Topic11() {
  return (
    <MlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
