import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic10_files/worked_example_1_student_pass_fail_prediction_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 1: Student pass/fail prediction",
  "badgeCategory": "Worked Example • Educational Analytics",
  "heroSummary": "Walk step-by-step through a complete hand-calculated and Python-verified Logistic Regression case study predicting Semester Exam Pass (1) vs Fail (0) for Barrackpore students using Study Hours (X₁) and Attendance % (X₂).",
  "kpis": [
    {
      "label": "Features Used",
      "value": "Hours + Attend%",
      "sub": "X₁ ∈ [1,12], X₂ ∈ [40,100]"
    },
    {
      "label": "Fitted Equation",
      "value": "0.85X₁ + 0.04X₂ - 6.8",
      "sub": "Positive weight on both inputs"
    },
    {
      "label": "Odds Ratio (Hour)",
      "value": "e^0.85 ≈ 2.34×",
      "sub": "+1 study hr raises pass odds 2.34×"
    },
    {
      "label": "Boundary Cutoff",
      "value": "τ = 0.50 (z = 0)",
      "sub": "Tradeoff line: 0.85X₁ + 0.04X₂ = 6.8"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Problem Statement?",
      "body": "Given historical exam records from Coder & AccoTax Barrackpore, predict whether a candidate will PASS (Y=1) or FAIL (Y=0) using Daily Study Hours (X₁) and Attendance Percentage (X₂), modeled cleanly by z = 0.85·X₁ + 0.04·X₂ - 6.8."
    },
    {
      "heading": "Why Combine Study Hours and Attendance Instead of Hours Alone?",
      "body": "Students with steady classroom attendance retain lab patterns smoothly even on moderate self-study hours, whereas weak attendance hurts understanding — two inputs construct a balanced diagonal trade-off boundary."
    },
    {
      "heading": "How Do We Execute Every Step by Hand & Verify in Python?",
      "body": "1) Plug (X₁, X₂) into z = 0.85X₁ + 0.04X₂ - 6.8. 2) Evaluate e^(-z). 3) Compute p = 1 / (1 + e^(-z)). 4) Compute Odds = p/(1-p). 5) Compare p >= 0.50 (or custom academic alert cutoff τ=0.60)."
    },
    {
      "heading": "When Should Educators Act on Borderline Probabilities?",
      "body": "Whenever a student scores 0.35 <= p < 0.65 (gray intervention zone), Sukanta Hui schedules weekly lab doubt-clearing clinics 3 weeks before finals rather than waiting for post-exam results."
    }
  ],
  "metaphors": [
    {
      "icon": "📚",
      "title": "Dual Fuel Tank (Hours + Attendance)",
      "text": "Strong Attendance (90%) tops up z by +3.6 points; Daily Hours adds +0.85 per hour — together they must clear the 6.8 hurdle to fly above 50%!"
    },
    {
      "icon": "🎯",
      "title": "Exact +1 Hour Boost Multiplier",
      "text": "With weight 0.85, adding just one extra focused hour daily multiplies Pass Odds by e^0.85 ≈ 2.34 times regardless of starting point!"
    },
    {
      "icon": "🛟",
      "title": "Early Warning Buoy (τ = 0.60)",
      "text": "Raising Pass comfort bar to τ = 0.60 catches 'barely passing 52%' learners early before random exam-day mistakes drag them down."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Student",
      "Hours (X₁)",
      "Attend (X₂)",
      "Logit z",
      "P(Pass)",
      "Decision (τ=0.50)"
    ],
    "rows": [
      [
        "Swadeep (Shyamnagar)",
        "2.0 hrs",
        "60%",
        "1.70 + 2.40 - 6.80 = -2.70",
        "6.3%",
        "FAIL (0) — Urgent Help"
      ],
      [
        "Debangshu (Chandan Pukur)",
        "4.0 hrs",
        "75%",
        "3.40 + 3.00 - 6.80 = -0.40",
        "40.1%",
        "FAIL (0) — Borderline"
      ],
      [
        "Tuhina (Ichapur)",
        "5.0 hrs",
        "80%",
        "4.25 + 3.20 - 6.80 = +0.65",
        "65.7%",
        "PASS (1) — Solid Margin"
      ],
      [
        "Mahima (Barrackpore)",
        "7.0 hrs",
        "92%",
        "5.95 + 3.68 - 6.80 = +2.83",
        "94.4%",
        "PASS (1) — Confident"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Margin Tradeoff Rate (-w₁ / w₂)",
      "definition": "At -0.85/0.04 = -21.25, each +1 study hour substitutes cleanly for ~21.25% attendance along the boundary line!",
      "relevance": "Connects raw weights to practical academic advising."
    },
    {
      "term": "Gray Intervention Band",
      "definition": "Students scoring near p ∈ [0.35, 0.65] whose outcomes are sensitive to tiny pre-exam habits.",
      "relevance": "Maximizes mentoring ROI."
    },
    {
      "term": "Boundary Solve Check",
      "definition": "Setting z=0 gives X₁ = (6.8 - 0.04 X₂)/0.85 to compute exact minimum study hours at any fixed attendance.",
      "relevance": "Personalized target planner for every student!"
    },
    {
      "term": "Binary Confusion Tally",
      "definition": "Comparing threshold decisions against actual final exam results across the semester cohort.",
      "relevance": "Verifies real prediction calibration."
    }
  ],
  "studioMode": "worked_examples_practice",
  "formulas": [
    {
      "name": "Student Pass/Fail Model Specification",
      "equation": "z = 0.85·Hours + 0.04·Attendance - 6.80   |   P(Pass) = 1 / (1 + e^(-z))",
      "notes": "Minimum hours for 50% chance at 80% attendance: (6.8 - 3.2) / 0.85 = 4.24 hrs/day!"
    },
    {
      "name": "Odds Ratio Impact of +10% Attendance",
      "equation": "OR(+10% Attend) = e^(10 × 0.04) = e^0.40 ≈ 1.492× (+49% higher odds)",
      "notes": "Consistent class attendance boosts pass odds nearly 50% per 10-point jump."
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Evening Batch",
      "title": "Personalized Study Plan From Boundary Algebra",
      "detail": "Debangshu (4 hrs, 75% attend -> P=40.1%) solved `z >= +0.405` (target P=60%) -> needed just +0.95 extra study hours per day to cross from 40% to 60%!"
    },
    {
      "location": "Ichapur Mock Exam Tracker",
      "title": "Tracking Model Accuracy vs Cohort Reality",
      "detail": "Across 40 students, the 2-feature boundary correctly flagged 36 of 40 outcomes (90% Accuracy) using zero complex deep networks."
    }
  ],
  "pitfalls": [
    "Forgetting percentage units: plugging `0.80` instead of `80` when weight `0.04` was trained on `0–100` percentages!",
    "Stopping at `z = +0.65` and calling it `65%` probability directly — pure coincidence here! Compute `σ(0.65) = 0.657`, whereas `z = +2.83` gives `94.4%`, NOT `283%`!",
    "Treating predictions near p = 0.51 as guaranteed safe passes instead of offering study support."
  ],
  "bestPractices": [
    "Always verify feature scale conventions (percentage 0–100 vs decimal 0–1) inside model docstrings.",
    "Show students concrete improvement steps by solving `z_target - z_current` back into extra study hours.",
    "Report both probability % and hard decision flag at chosen alert cutoff."
  ],
  "hintPrompt": "Calculate by hand right now: For a student studying X₁ = 5.0 hours with X₂ = 80% attendance under z = 0.85·X₁ + 0.04·X₂ - 6.8, verify z = +0.65. Roughly where does σ(+0.65) lie relative to σ(0)=0.50 and σ(1)=0.73?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Using z = 0.85·Hours + 0.04·Attend - 6.8, what is logit z for a student with Hours = 6.0 and Attendance = 85%?",
      "options": [
        {
          "label": "A",
          "text": "z = +1.70 (Pass Probability ≈ 84.6%)"
        },
        {
          "label": "B",
          "text": "z = -1.70"
        },
        {
          "label": "C",
          "text": "z = +0.50"
        },
        {
          "label": "D",
          "text": "z = +8.50"
        }
      ],
      "correct": "A",
      "explanation": "z = 0.85(6) + 0.04(85) - 6.8 = 5.10 + 3.40 - 6.80 = +1.70; σ(1.70) = 1/(1+e^-1.70) ≈ 0.8455."
    },
    {
      "id": 2,
      "scenario": "If a student currently sits at 80% attendance (contribution 3.20), how many daily Study Hours X₁ place them exactly on the 50% boundary (z = 0)?",
      "options": [
        {
          "label": "A",
          "text": "4.24 hours (since (6.8 - 3.2)/0.85 = 3.6/0.85)"
        },
        {
          "label": "B",
          "text": "8.00 hours"
        },
        {
          "label": "C",
          "text": "1.50 hours"
        },
        {
          "label": "D",
          "text": "6.80 hours"
        }
      ],
      "correct": "A",
      "explanation": "0.85·X₁ + 3.20 - 6.80 = 0  =>  X₁ = 3.60 / 0.85 ≈ 4.235 hours."
    }
  ],
  "labFileName": "worked_example_1_student_pass_fail_prediction_lab.py",
  "teacherNote": "Solve these student tables once by hand with `e^-0.40 ≈ 0.67` and `e^-0.65 ≈ 0.522` — once you feel how raw points flow through Sigmoid into Odds, every credit & clinical formula becomes second nature!"
};

export default function Topic10() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
