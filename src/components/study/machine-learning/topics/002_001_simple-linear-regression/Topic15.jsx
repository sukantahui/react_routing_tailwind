import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic15_files/worked_example_4_marks_prediction_from_study_hours_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import questions from "./topic15_files/topic15_questions.js";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Worked Example 4: Marks prediction from study hours",
  "badgeCategory": "Worked Case Study 4 • Academic Analytics",
  "heroSummary": "Academic cohort modeling at Barrackpore predicts semester exam marks (0–100 scale) from weekly self-study hours across Mamata, Susmita, Abhronila, Debangshu, Swadeep, Tuhina, and Mahima — highlighting bounded 0–100 output caps, residual diagnostics, and baseline marks.",
  "kpis": [
    {
      "label": "Predictor X",
      "value": "Weekly Hours",
      "sub": "Range: 1.5 to 10.5 hrs/wk"
    },
    {
      "label": "Target Y",
      "value": "Exam Marks",
      "sub": "Strict domain cap [0, 100]"
    },
    {
      "label": "Baseline Score",
      "value": "b0 (0 hrs)",
      "sub": "Prior class attendance floor"
    },
    {
      "label": "Saturation Trap",
      "value": "Max 100 Cap",
      "sub": "Extrapolation >100 fails!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Study Hours vs Marks Pedagogically Essential?",
      "body": "Marks are strictly bounded between 0 and 100! Unlike unbounded flat prices, predicting exam marks exposes directly why an unconstrained straight line eventually breaks the 100-mark ceiling when study hours climb."
    },
    {
      "heading": "Why Is Baseline Intercept b0 Plausible Here?",
      "body": "Students who attend lectures regularly without extra home self-study (X = 0 home hours) still absorb foundational concepts worth ~25–30 marks in an exam."
    },
    {
      "heading": "How Do Student Residuals Guide Coaching Mentors?",
      "body": "Large negative residuals (actual far below line despite high hours) reveal inefficient cramming or exam anxiety; positive residuals highlight prior fluency or strong conceptual study."
    },
    {
      "heading": "When Must Bounded Targets Transition to Non-Linear S-Curves?",
      "body": "Near the 90–100 ceiling, gaining an extra 1 mark requires disproportionately more hours than climbing from 40 to 50 — motivating logistic/sigmoid scaling or clamped bounds."
    }
  ],
  "metaphors": [
    {
      "icon": "🎓",
      "title": "Lecture Osmosis Floor (b0) + Focused Practice Gain (b1)",
      "text": "Classroom presence provides the baseline floor b0; every disciplined weekly self-study hour adds b1 marks cleanly up until ceiling saturation."
    },
    {
      "icon": "🚧",
      "title": "Hard Ceiling at 100 Marks",
      "text": "No straight sloped line can stay inside [0, 100] forever — once Hours cross ~11–12/week, predictions punch cleanly past 100, waving a bright extrapolation warning flag."
    },
    {
      "icon": "🩺",
      "title": "Study Efficiency Detector (Residual)",
      "text": "Two students both study 7 hours: positive residual scores 84 (high efficiency), negative residual scores 65 (needs strategy coaching, not just more hours)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Student",
      "Weekly Study (X, hrs)",
      "Actual Marks (Y)",
      "OLS Pred ŷ",
      "Residual e = Y - ŷ"
    ],
    "rows": [
      [
        "Debangshu",
        "1.5 hrs",
        "37",
        "36.2",
        "+0.8"
      ],
      [
        "Swadeep",
        "3.0 hrs",
        "45",
        "46.4",
        "-1.4"
      ],
      [
        "Mamata",
        "4.5 hrs",
        "57",
        "56.6",
        "+0.4"
      ],
      [
        "Susmita",
        "6.0 hrs",
        "68",
        "66.8",
        "+1.2"
      ],
      [
        "Abhronila",
        "7.5 hrs",
        "76",
        "77.0",
        "-1.0"
      ],
      [
        "Tuhina",
        "9.0 hrs",
        "88",
        "87.2",
        "+0.8"
      ],
      [
        "Mahima",
        "10.5 hrs",
        "96",
        "97.4",
        "-1.4"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bounded Target Variable ([0, 100])",
      "definition": "Response restricted naturally within finite minimum and maximum limits.",
      "relevance": "Unconstrained OLS lines exceed bounds under upward extrapolation."
    },
    {
      "term": "Ceiling Effect",
      "definition": "Compression of gains near maximum test score 100 as top performers have little vertical headroom left.",
      "relevance": "Often bends true E[Y|X] concave near top hours."
    },
    {
      "term": "Study Efficiency Residual",
      "definition": "Signed gap e_i = Actual - Expected_for_hours.",
      "relevance": "Separates raw time-on-desk from active learning quality."
    },
    {
      "term": "Zero-Hour Baseline (b0)",
      "definition": "Predicted mark (~26) attributable purely to in-class lectures when self-study hours = 0.",
      "relevance": "Demonstrates physically plausible near-origin intercept."
    }
  ],
  "studioMode": "worked_case_slr",
  "formulas": [
    {
      "name": "Cohort Exam Marks Equation",
      "equation": "Marks_hat = 26.0 + 6.80 · Weekly_Hours",
      "notes": "Valid inside observed [1.5, 10.5] hrs; crosses 100 marks at Hours > (100 - 26)/6.8 = 10.88 hrs."
    },
    {
      "name": "Theoretical Upper Ceiling Threshold",
      "equation": "x_ceiling = (100 - b0) / b1",
      "notes": "Marks the exact hour count above which an unbounded line violates the 100-mark exam cap."
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Barrackpore Batch",
      "title": "Diagnosing Quality vs Quantity via Residuals",
      "detail": "Sukanta Hui noticed Swadeep studied 3 hrs and scored 45 (-1.4 residual) while Susmita studied 6 hrs and scored 68 (+1.2). When Tuhina targeted 12 hrs/week, Python computed x_ceiling = 10.88 hrs and flagged impossible score >100!"
    },
    {
      "location": "West Bengal Board Mock Benchmark",
      "title": "Self-Reported Hours Measurement Error",
      "detail": "When students casually round self-study time (say phone-distracted hours counted as study), noisy X slightly flattens estimated slope b1."
    }
  ],
  "pitfalls": [
    "Reporting a predicted mark of '108 / 100' blindly without enforcing domain bounds or flagging extrapolation.",
    "Treating raw hours as causal without checking passive distraction vs active problem-solving quality.",
    "Mixing two different exams (e.g. a 70-mark theory paper and a 100-mark combined paper) in one target column."
  ],
  "bestPractices": [
    "Compute and display the model's exact domain threshold x_ceiling = (100 - b0) / b1 inside exam forecasting tools.",
    "Clamp/flag out-of-range forecasts visibly rather than silently clipping 115 down to 100 without warning.",
    "Check student residuals constructively to identify study-technique bottlenecks."
  ],
  "hintPrompt": "Given Marks_hat = 26.0 + 6.80 · Weekly_Hours, at what exact study hours does the straight line cross 100 marks? What happens for anyone studying 13 hours/week?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If Marks_hat = 26.0 + 6.80 × Weekly_Hours, find the maximum study hours before the straight line exceeds 100 marks.",
      "options": [
        {
          "label": "A",
          "text": "10.88 hours/week"
        },
        {
          "label": "B",
          "text": "14.71 hours/week"
        },
        {
          "label": "C",
          "text": "6.80 hours/week"
        },
        {
          "label": "D",
          "text": "74.0 hours/week"
        }
      ],
      "correct": "A",
      "explanation": "Set 26.0 + 6.80·x = 100 -> 6.80·x = 74 -> x = 74 / 6.80 ≈ 10.88 hours/week."
    },
    {
      "id": 2,
      "scenario": "Suppose a student studies 6 hours and scores 55 when the model predicts 66.8. What does residual -11.8 suggest?",
      "options": [
        {
          "label": "A",
          "text": "Actual score sits 11.8 marks below peers with similar hours — inspect study quality or topic gaps"
        },
        {
          "label": "B",
          "text": "The model must have divided S_xx by 0"
        },
        {
          "label": "C",
          "text": "The student studied 11.8 hours too much"
        },
        {
          "label": "D",
          "text": "The slope is negative"
        }
      ],
      "correct": "A",
      "explanation": "Negative residual e = 55 - 66.8 = -11.8 marks shows actual performance fell below peer expectation for 6 hours."
    }
  ],
  "labFileName": "worked_example_4_marks_prediction_from_study_hours_lab.py",
  "teacherNote": "Students immediately connect with this dataset! Have them solve `x_ceiling = (100 - b0) / b1` to see concretely where linear assumptions collide with real-world bounds."
};

export default function Topic15() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
