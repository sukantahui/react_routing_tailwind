import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic11_files/worked_example_3_small_student_classification_problem_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Worked Example 3: Small student classification problem",
  "badgeCategory": "Worked Derivation • Gaussian + Categorical Student Placement & Grade Problem",
  "heroSummary": "Solve a realistic small student classification dataset from Coder & AccoTax (Barrackpore) in full detail—comparing both a Discrete/Categorical Student Study Habit formulation (8 students -> Pass/Distinction) AND a Continuous Gaussian Naive Bayes example (Study Hours & Mock Score -> Placed vs Not Placed).",
  "kpis": [
    {
      "label": "Cohort A (Categorical)",
      "value": "10 Student Profiles",
      "sub": "Attendance & Lab Practice"
    },
    {
      "label": "Cohort B (Gaussian)",
      "value": "Continuous Marks & Hours",
      "sub": "Per-class μ and σ² PDF"
    },
    {
      "label": "Target Labels",
      "value": "Distinction vs Merit",
      "sub": "6/10 vs 4/10 priors"
    },
    {
      "label": "Practical Skill",
      "value": "Mixed Data Readiness",
      "sub": "Categorical & Gaussian mastery"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Worked Example 3 Cover?",
      "body": "Part A solves a small 10-student Categorical classification table (`[Attendance: Regular/Irregular, Practice: High/Low] -> Result: Distinction/Merit`). Part B demonstrates Continuous Gaussian Naive Bayes on 8 campus-placement students using numeric `[StudyHours, MockScore] -> Placed (Yes/No)`."
    },
    {
      "heading": "Why Practice Both Discrete AND Gaussian Hand Problems on Students?",
      "body": "Many students master Categorical Play Cricket tables yet freeze when an exam hands them decimal numbers like `StudyHours = 5.5, MockScore = 76` requiring sample Mean (μ), sample Variance (σ²), and the Gaussian PDF formula!"
    },
    {
      "heading": "How Do We Execute Gaussian Naive Bayes Step-by-Step by Hand?",
      "body": "1) Split training rows into Class Yes and Class No. 2) Compute Priors P(Yes), P(No). 3) For each numeric column inside each class, calculate Mean μ_k and Variance σ²_k = Σ(x − μ_k)² / N_k (or N_k − 1, check exam convention). 4) Plug query x* into Gaussian PDF f(x*|μ_k, σ²_k). 5) Multiply Prior × f(x₁|k) × f(x₂|k) and normalize!"
    },
    {
      "heading": "When Should Continuous Columns Be Discretized vs Kept Gaussian?",
      "body": "Use GaussianNB when numeric columns look roughly unimodal/bell-shaped (marks, hours); discretize into clean buckets (`<60`, `60-79`, `>=80`) only if distributions are heavily multi-modal or skewed and you wish to use CategoricalNB."
    }
  ],
  "metaphors": [
    {
      "icon": "🎓",
      "title": "Barrackpore Mock Test Bell Curves",
      "text": "Placed students cluster around Mock Score μ=82 ± 5; Unplaced students cluster around μ=58 ± 6. Querying 76 evaluates how tall each bell sits above 76!"
    },
    {
      "icon": "📏",
      "title": "Check N_k vs (N_k − 1) Variance Convention",
      "text": "Scikit-learn uses population/MLE `ddof=0` (divide by N_k), whereas some textbooks use `ddof=1` (divide by N_k − 1). Check both cleanly—rank usually agrees!"
    },
    {
      "icon": "⚖️",
      "title": "Don't Bin Continuous Marks Unnecessarily",
      "text": "Turning `79.9%` into 'Medium' and `80.0%` into 'High' drops crisp proximity—keep continuous test scores smooth inside GaussianNB whenever normal."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Student Feature Mode",
      "Likelihood Engine",
      "Parameters Per Class",
      "Worked Prediction Sample"
    ],
    "rows": [
      [
        "Part A: Attendance & Practice",
        "CategoricalNB",
        "P(Regular|C), P(High|C)",
        "(Regular, Low) -> Merit? Let's calculate!"
      ],
      [
        "Part B: Hours & Mock Score",
        "GaussianNB",
        "μ_hours, σ²_hours, μ_score, σ²_score",
        "(Hours=5.5, Score=76) -> Compare bell densities!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Per-Class Mean `μ_{i,k}`",
      "definition": "Arithmetic average of continuous feature i strictly across rows belonging to Class k.",
      "relevance": "Center peak of Gaussian bell curve for Class k."
    },
    {
      "term": "Per-Class Variance `σ²_{i,k}`",
      "definition": "Average squared spread around `μ_{i,k}` inside Class k (`theta_` and `var_` in sklearn).",
      "relevance": "Controls width & peak height of the bell curve."
    },
    {
      "term": "MLE vs Bessel Variance (`N` vs `N-1`)",
      "definition": "Dividing squared deviations by `N_k` (Sklearn `ddof=0`) vs `N_k - 1` (sample statistics textbooks).",
      "relevance": "Both work smoothly; state formula clearly on exam sheets!"
    },
    {
      "term": "Binning / Discretization",
      "definition": "Partitioning continuous scores into discrete buckets (Low/Med/High).",
      "relevance": "Allows CategoricalNB when distributions are strongly non-Gaussian."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Class Feature Mean & Variance",
      "equation": "μ_{j,k} = (1/N_k) Σ_{y=k} x_{i,j} ,   σ²_{j,k} = (1/N_k) Σ_{y=k} (x_{i,j} − μ_{j,k})²",
      "notes": "Matches `GaussianNB.theta_` and `GaussianNB.var_` (plus `var_smoothing`)."
    },
    {
      "name": "Gaussian Joint Score",
      "equation": "U(C_k) = P(C_k) · ∏_{j=1..d} [ 1/√(2π σ²_{j,k}) · exp( −(x_j − μ_{j,k})² / (2 σ²_{j,k}) ) ]",
      "notes": "Can safely multiply directly for small d=2..5, or sum logs for stability."
    },
    {
      "name": "Part A Categorical Score (Regular, Low)",
      "equation": "U(Dist) = 0.6 × (5/6) × (1/6) = 0.0833   |   U(Merit) = 0.4 × (1/4) × (3/4) = 0.0750",
      "notes": "Regular attendance pulls Distinction ahead narrowly (52.6% vs 47.4%)!"
    },
    {
      "name": "Normalizing Part A Scores",
      "equation": "P(Dist | Regular, Low) = 0.0833 / (0.0833 + 0.0750) = 52.63%",
      "notes": "Close borderline student case—only 5.2% margin!"
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax (Barrackpore)",
      "title": "Part A: Predicting Student Grade Tier (N=10)",
      "detail": "Tuhina and Swadeep compare borderline student `(Regular, Low Practice)`: U(Dist)=0.0833 vs U(Merit)=0.0750 -> Distinction 52.6% vs Merit 47.4%, flagging for extra lab mentorship!"
    },
    {
      "location": "Jadavpur Placement Bootcamp",
      "title": "Part B: GaussianNB Campus Placement Screener",
      "detail": "4 Placed (`μ_score=84, σ²=16`) vs 4 Unplaced (`μ_score=60, σ²=25`) evaluates query `(Hours=6.0, Mock=76)` cleanly via Gaussian PDFs."
    },
    {
      "location": "Shyamnagar Tuition Assessment",
      "title": "Why Boundary Student Probabilities Guide Mentorship",
      "detail": "Instead of hard labels, a 52.6% marginal score alerts instructors that consistent practice boosts Distinction odds past 92%."
    },
    {
      "location": "Naihati Polytechnic Portal",
      "title": "Discretizing Noisy Attendance % Into Tiers",
      "detail": "Because Attendance clusters non-normally near 50% and 95%, binning into Regular (>=75%) vs Irregular beats naive bell curves."
    }
  ],
  "pitfalls": [
    "Computing global mean `μ` and global variance `σ²` across the whole table instead of SEPARATELY inside Class 1 and Class 0!",
    "Forgetting the square root inside `(1 / √(2π σ²))` or accidentally forgetting `2` in denominator `2σ²` of the exponent!",
    "Dividing by `σ` instead of `σ²` inside the exponent `(x-μ)² / (2σ²)`.",
    "Passing categorical string labels (`'Regular'`) straight into `GaussianNB` without encoding or separating continuous/discrete features."
  ],
  "bestPractices": [
    "Compute `μ` and `σ²` inside neatly separated tables: one block for Class Yes, one block for Class No.",
    "Keep `σ²` squared clearly labeled alongside `σ = √σ²` so you never confuse variance and standard deviation!",
    "Check quick intuition: if query `x` sits 1 SD from Yes's mean and 3 SD from No's mean, Yes should dominate heavily!",
    "Verify `sum(posteriors) = 1.0` after normalizing Gaussian densities."
  ],
  "hintPrompt": "Why does `U(Dist) = 0.0833` vs `U(Merit) = 0.0750` for student `(Regular Attendance, Low Practice)` teach students the danger of skipping practical coding labs even with 100% class attendance?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For Part A Student Cohort (`P(Dist)=0.6`, `P(Merit)=0.4`, `P(Regular|Dist)=5/6`, `P(Low|Dist)=1/6`, `P(Regular|Merit)=1/4`, `P(Low|Merit)=3/4`), compute exact P(Dist | Regular, Low).",
      "options": [
        {
          "label": "A",
          "text": "0.0833 / (0.0833 + 0.0750) = 52.63% (Borderline Distinction)"
        },
        {
          "label": "B",
          "text": "83.3% because attendance is Regular"
        },
        {
          "label": "C",
          "text": "75.0% Merit"
        },
        {
          "label": "D",
          "text": "50.0% tie"
        }
      ],
      "correct": "A",
      "explanation": "U(Dist) = 0.6 × (5/6) × (1/6) = 1/12 ≈ 0.0833; U(Merit) = 0.4 × (1/4) × (3/4) = 0.0750; 0.0833/0.1583 = 52.63%."
    },
    {
      "id": 2,
      "scenario": "When computing `GaussianNB` for continuous `MockScore`, where do `μ` and `σ²` come from?",
      "options": [
        {
          "label": "A",
          "text": "Computed separately from training rows belonging to EACH target class independently"
        },
        {
          "label": "B",
          "text": "Computed once globally across the entire mixed dataset"
        },
        {
          "label": "C",
          "text": "Learned via Gradient Descent epochs"
        },
        {
          "label": "D",
          "text": "Always fixed at μ=0, σ²=1"
        }
      ],
      "correct": "A",
      "explanation": "GaussianNB stores one `(μ_{j,k}, σ²_{j,k})` bell curve per feature `j` and class `k`!"
    }
  ],
  "labFileName": "worked_example_3_small_student_classification_problem_lab.py",
  "teacherNote": "Remind students: ALWAYS calculate `μ` and `σ²` separately inside Class=Yes and Class=No—calculating a single global column mean is the #1 bug beginners commit on `GaussianNB` exams!"
};

export default function Topic11() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
