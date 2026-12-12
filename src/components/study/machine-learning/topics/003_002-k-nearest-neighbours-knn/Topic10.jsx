import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic10_files/worked_example_2_student_classification_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 2: Student classification",
  "badgeCategory": "Worked Example • Academic Advising & Risk",
  "heroSummary": "Apply Standardized KNN Classification to Coder & AccoTax student outcome prediction (`Safe` vs `At-Risk`) using Daily Study Hours and Attendance %. Inspect how KNN identifies real peer role models via `.kneighbors()`, compare Uniform K=3 vs Distance Weighting, and verify Z-score math by hand.",
  "kpis": [
    {
      "label": "Student Features",
      "value": "Hours + Attend%",
      "sub": "Hours [2–8], Attendance [55–95%]"
    },
    {
      "label": "Target Labels",
      "value": "Safe vs At-Risk",
      "sub": "Actionable early warning triage"
    },
    {
      "label": "Scale Protection",
      "value": "Z-Score Normalized",
      "sub": "Prevents Attend% crushing Hours"
    },
    {
      "label": "Transparency",
      "value": "Peer Twin Lookup",
      "sub": "Matches closest past classmates"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Worked Example 2?",
      "body": "Given 5 historical learner benchmarks in Barrackpore (`Swadeep`, `Debangshu`, `Tuhina`, `Mahima`, `Abhronila`), predict whether a new student `(4.8 Study Hours, 74% Attendance)` falls into `Safe` or `At-Risk` using standardized Euclidean KNN (K=3)."
    },
    {
      "heading": "Why Compare Logistic Regression vs KNN Here?",
      "body": "While Logistic Regression fits a single diagonal equation line, KNN cites real twin mentors ('Your study rhythm resembles Abhronila & Tuhina closely, and slightly trails Mahima!') — intuitive coaching feedback!"
    },
    {
      "heading": "How Do We Execute Every Arithmetic Step Cleanly?",
      "body": "Compute training means `(μ_hrs = 5.0, μ_att = 75.4%)` and standard deviations `(σ_hrs ≈ 2.00, σ_att ≈ 13.57%)`, transform all 5 training benchmarks + new Query into `(z_hrs, z_att)`, compute L₂ distances, sort top-3, and tally votes!"
    },
    {
      "heading": "When Should Educators Intervene Based on Vote Margins?",
      "body": "Even when K=3 votes `Safe` cleanly `(2 Safe vs 1 At-Risk)`, knowing probability sits at `66.7%` (one neighbor was At-Risk!) lets teachers check weak spots proactively."
    }
  ],
  "metaphors": [
    {
      "icon": "👥",
      "title": "Peer Twin Comparison Table",
      "text": "Instead of showing abstract logit decimals `-0.14`, KNN points straight to actual historical batchmates sharing matching study habits!"
    },
    {
      "icon": "📏",
      "title": "Hours vs Percentage Equalizer",
      "text": "Dividing Hours by `2.00` SD and Attendance by `13.57%` SD ensures 1 SD improvement (~2 hrs OR ~13.6% attendance) weighs equally!"
    },
    {
      "icon": "🛟",
      "title": "2–1 Borderline Alert Signal",
      "text": "Predicting Safe 2–1 means one close twin struggled — reason enough for Sukanta Hui to assign 1 extra weekly doubt session."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Learner",
      "Hours",
      "Attend%",
      "Z-Score (z_h, z_a)",
      "Outcome Label"
    ],
    "rows": [
      [
        "Swadeep",
        "2.0 hrs",
        "55%",
        "(-1.50, -1.50)",
        "At-Risk"
      ],
      [
        "Debangshu",
        "3.5 hrs",
        "65%",
        "(-0.75, -0.77)",
        "At-Risk"
      ],
      [
        "Tuhina",
        "5.5 hrs",
        "80%",
        "(+0.25, +0.34)",
        "Safe"
      ],
      [
        "Abhronila",
        "6.5 hrs",
        "85%",
        "(+0.75, +0.71)",
        "Safe"
      ],
      [
        "Mahima",
        "7.5 hrs",
        "92%",
        "(+1.25, +1.22)",
        "Safe"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Z-Score Peer Coordinates",
      "definition": "Dimensionless signed standard deviations from class average `(x - μ)/σ` placing Hours and Attendance on identical scale.",
      "relevance": "Prevents Attendance (55–92) from crushing Study Hours (2–7.5)."
    },
    {
      "term": "Case-Based Explanation",
      "definition": "Human-friendly rationale identifying the exact K historical training tuples closest to the query.",
      "relevance": "Builds student and teacher trust immediately."
    },
    {
      "term": "Split-Border Sensitivity",
      "definition": "Queries landing near `z ≈ 0` whose 3 nearest neighbors straddle opposite labels `(2 vs 1)`.",
      "relevance": "Highlighted cleanly by `.predict_proba()` fraction `2/3 = 66.7%`."
    },
    {
      "term": "Frozen Cohort Stats",
      "definition": "Training `(μ_hrs, σ_hrs, μ_att, σ_att)` preserved unmodified whenever scoring fresh midterm queries.",
      "relevance": "Prevents Z-score drift across incoming evaluations."
    }
  ],
  "studioMode": "knn_worked_numericals",
  "formulas": [
    {
      "name": "Z-Score Transformation From 5-Student Cohort",
      "equation": "μ_hrs = 5.0, σ_hrs = 2.00   |   μ_att = 75.4%, σ_att ≈ 13.57%",
      "notes": "Verify σ_hrs = √((9 + 2.25 + 0.25 + 2.25 + 6.25)/5) = √4.00 = exact 2.00 hrs!"
    },
    {
      "name": "Query Student (4.8 hrs, 74%) Evaluation",
      "equation": "z_q = ((4.8 - 5.0)/2.00, (74 - 75.4)/13.57) = (-0.100, -0.103)",
      "notes": "Distances: Tuhina 0.565, Debangshu 0.931, Abhronila 1.175 -> Top 3 = [Tuhina(Safe), Debangshu(At-Risk), Abhronila(Safe)] => SAFE (2–1)!"
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax, Barrackpore",
      "title": "Peer Role-Model Advisory Card",
      "detail": "For Query Student `(4.8 hrs, 74% -> Safe 2–1)`, advisor output notes: closest neighbor is Tuhina `(5.5 hrs, 80% Safe)`, while Debangshu `(3.5 hrs, 65% At-Risk)` sits 0.93 SD behind — advising +0.7 hrs/day to gain safety margin!"
    },
    {
      "location": "Shyamnagar Weekend Lab Batch",
      "title": "Checking Unscaled Attendance Error",
      "detail": "Unscaled, a student `(7.5 hrs, 66%)` with high study hours matched `Debangshu (3.5 hrs, 65% -> At-Risk)` solely because `66% - 65% = 1%` hid a massive 4-hour daily effort difference! Z-score fixed it cleanly."
    }
  ],
  "pitfalls": [
    "Checking Attendance % raw (`55..92`, variance 184) against Hours (`2..7.5`, variance 4) without dividing by standard deviation.",
    "Setting `K = 5` on a 5-student training table — reduces to constant global majority (`3 Safe vs 2 At-Risk`) for EVERY possible query!",
    "Applying Z-score using sample `N-1` std on training rows while dividing test query by `N` std inconsistently — use exact consistent `(mean, std)` saved during `.fit()`!"
  ],
  "bestPractices": [
    "Keep `K <= N // 2` (`K = 3` cleanly for `N = 5`) so neighborhoods stay genuinely local.",
    "Report vote breakdown `(2 Safe, 1 At-Risk -> P(Safe) = 66.7%)` rather than hiding borderline uncertainty.",
    "Verify manual Z-score arithmetic by inspecting `.kneighbors()` in `worked_example_2_student_classification_lab.py`."
  ],
  "hintPrompt": "Verify quickly: Look at Debangshu `(z = -0.75, -0.77)` and Tuhina `(z = +0.25, +0.34)` around Query `(-0.10, -0.10)`. If a student slightly lowers study hours to `4.0 hrs` and `70%` (`z = -0.50, -0.40`), notice how distances flip immediately toward Debangshu!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "With Cohort stats (μ_hrs=5.0, σ_hrs=2.0, μ_att=75.4, σ_att=13.57), what are the Z-scores for Student Q=(3.0 hrs, 61.83%)?",
      "options": [
        {
          "label": "A",
          "text": "(-1.00, -1.00)"
        },
        {
          "label": "B",
          "text": "(+1.00, +1.00)"
        },
        {
          "label": "C",
          "text": "(-2.00, -13.57)"
        },
        {
          "label": "D",
          "text": "(0.00, 0.00)"
        }
      ],
      "correct": "A",
      "explanation": "(3.0 - 5.0)/2.0 = -1.00; (61.83 - 75.4)/13.57 = -1.00."
    },
    {
      "id": 2,
      "scenario": "Why does setting K = 5 on our 5-student training dataset defeat KNN completely?",
      "options": [
        {
          "label": "A",
          "text": "Every query consults all 5 students equally, blindly predicting the constant global majority (Safe 3 vs 2) regardless of input!"
        },
        {
          "label": "B",
          "text": "Python crashes when K equals N"
        },
        {
          "label": "C",
          "text": "Distances sum to zero"
        },
        {
          "label": "D",
          "text": "Votes tie 2.5 vs 2.5"
        }
      ],
      "correct": "A",
      "explanation": "When K == N under uniform voting, local proximity disappears completely into ZeroR global majority."
    }
  ],
  "labFileName": "worked_example_2_student_classification_lab.py",
  "teacherNote": "Notice one subtle bonus fact in this worked example: KNeighborsRegressor cannot extrapolate marks above the highest historical training student, whereas KNeighborsClassifier handles extreme safe scores effortlessly!"
};

export default function Topic10() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
