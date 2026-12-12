import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic13_files/practice_problems_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Practice Problems",
  "badgeCategory": "Numerical & Coding Drills • Exam Mastery",
  "heroSummary": "Consolidate mastery across the entire Logistic Regression module through curated hand-calculation drills, algebra inversions (probability ↔ logit ↔ odds), confusion matrix threshold sweeps, decision boundary intercepts, and gradient update verifications.",
  "kpis": [
    {
      "label": "Drill Focus",
      "value": "Calc + Algebra + GD",
      "sub": "Full exam problem spectrum"
    },
    {
      "label": "Key Shortcut",
      "value": "σ(ln k) = k / (k+1)",
      "sub": "Exact mental fraction answers"
    },
    {
      "label": "Key Anchor",
      "value": "σ(1) ≈ 0.731, σ(2) ≈ 0.881",
      "sub": "Check slider accuracy immediately"
    },
    {
      "label": "Verification",
      "value": "Python Practice Lab",
      "sub": "Step-by-step checker script"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Kinds of Problems Appear in BCAC701B Exams & Interviews?",
      "body": "Standard assessments test five concrete calculations: (1) computing p = σ(w·x+b), (2) solving inverse boundary x* when target p = τ, (3) Probability ↔ Odds ↔ Odds-Ratio scaling, (4) threshold TP/FP/FN/Precision/Recall counts, and (5) single-step Binary Log-Loss + Gradient update."
    },
    {
      "heading": "Why Practice Both Mental Fraction Shortcuts and Python Verification?",
      "body": "Knowing exact algebraic shortcuts like σ(ln(k)) = k/(k+1) and σ(0)=0.50 catches off-by-10× calculator typos immediately before committing numerical answers in exams."
    },
    {
      "heading": "How to Approach Any Unseen Logistic Word Problem Cleanly",
      "body": "Step 1: Verify positive class (1) & units! Step 2: Compute linear z = w·x+b. Step 3: Squash via Sigmoid. Step 4: Compare against explicit threshold τ. Step 5: Compute Log Loss or Odds if asked."
    },
    {
      "heading": "When Are You Ready for the Master Quiz (Topic 14)?",
      "body": "When you can trace all 5 drill archetypes below without peeking at formulas and score 2/2 on the Scenario Diagnostic Check!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏋️",
      "title": "Cricket Net Drills Before Match Day",
      "text": "Practicing isolated logit solves, gradient updates, and threshold tallies separately guarantees effortless composure on mixed final exam papers."
    },
    {
      "icon": "🔑",
      "title": "Mental Sanity Anchor Keys",
      "text": "Remember: Odds=3 -> p=0.75; z=0 -> Loss=0.693; |z|>6 -> near 0 or 1. One glance tells you if arithmetic drifted!"
    },
    {
      "icon": "🧪",
      "title": "Self-Checking Loop",
      "text": "Every answer solves in reverse too: compute p from z, then take ln(p/(1-p)) — if it doesn't return exact z, catch the typo right away!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Problem Archetype",
      "Given Inputs",
      "Target Formula",
      "Quick Sanity Check"
    ],
    "rows": [
      [
        "1. Forward Prediction",
        "w, b, feature x, cutoff τ",
        "z = w·x+b; p = 1/(1+e^-z); p >= τ",
        "If z > 0 then p strictly > 0.50"
      ],
      [
        "2. Inverse Cutoff Solve",
        "w₁, w₂, b, target p = τ",
        "w₁x₁ + w₂x₂ + b = ln(τ/(1-τ))",
        "At τ = 0.50, RHS equals exact 0"
      ],
      [
        "3. Odds Ratio Scaling",
        "Starting p, weight w, Δx",
        "Odds_new = (p/(1-p)) · e^(w·Δx)",
        "p_new = Odds_new / (1 + Odds_new)"
      ],
      [
        "4. Single GD Step",
        "x, y, current w, lr η",
        "p = σ(w·x+b); w_new = w - η(p-y)x",
        "If y=1 & p<1, w·x nudge pushes z UP"
      ],
      [
        "5. Log-Loss Evaluation",
        "Probabilities p, true y ∈ {0,1}",
        "-(1/N) Σ [y ln(p) + (1-y) ln(1-p)]",
        "Correct 0.50 guess pays 0.6931"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Forward–Inverse Sanity Loop",
      "definition": "Checking z -> p by evaluating ln(p/(1-p)) back to z to catch arithmetic/calculator errors cleanly.",
      "relevance": "Zero-cost exam accuracy insurance."
    },
    {
      "term": "Logit Shift Equivalence",
      "definition": "Solving p = τ converts cleanly to z = ln(τ/(1-τ)), turning curved probability gates into linear algebra.",
      "relevance": "Key step in boundary & target-hour exercises."
    },
    {
      "term": "Single-Epoch Hand Gradient",
      "definition": "Computing exact parameter deltas w_new = w - η · (1/N) Σ (p - y)x on 2–4 tiny toy samples.",
      "relevance": "Standard BCAC701B university theory question!"
    },
    {
      "term": "Metric Sensitivity Check",
      "definition": "Verifying how flipping 1 borderline prediction changes TP/FP/TN/FN and Precision vs Recall simultaneously.",
      "relevance": "Ensures fluid metric mastery."
    }
  ],
  "studioMode": "worked_examples_practice",
  "formulas": [
    {
      "name": "Reverse Consistency Check",
      "equation": "z  --[1/(1+e^-z)]-->  p  --[ln(p/(1-p))]-->  z",
      "notes": "Use this round-trip check on every practice exercise."
    },
    {
      "name": "Batch Toy Gradient Step (N Samples)",
      "equation": "Δw_j = -η · (1/N) Σ (p_i - y_i) x_{i,j}   |   Δb = -η · (1/N) Σ (p_i - y_i)",
      "notes": "Remember the minus sign in front of learning rate η!"
    }
  ],
  "caseStudies": [
    {
      "location": "Coder & AccoTax Mock Exam Workshop",
      "title": "Solving 5 University Questions in Under 12 Minutes",
      "detail": "Swadeep and Mahima practiced the reverse sanity loop on 10 sample papers, cutting calculation errors down to zero across Barrackpore mock tests."
    },
    {
      "location": "Jadavpur Lab Assignment Review",
      "title": "Hand-Tracing 1 Step of Logistic Gradient Descent",
      "detail": "Susmita verified her single-step hand update on 3 toy samples directly against `practice_problems_lab.py`, matching to 6 decimal places!"
    }
  ],
  "pitfalls": [
    "Using base-10 `log10()` instead of natural logarithm `ln()` (`math.log()` in Python) inside Logit & Log Loss!",
    "Applying `+ lr * grad` instead of `- lr * grad` during hand gradient descent drills.",
    "Forgetting negative sign inside Binary Log-Loss `-(y ln p + (1-y) ln(1-p))`, accidentally outputting negative loss values!"
  ],
  "bestPractices": [
    "Keep `ln(2)≈0.693`, `ln(3)≈1.099`, `ln(4)≈1.386`, `ln(9)≈2.197` memorized for quick check-free mental approximations.",
    "Always verify Log Loss > 0 and Probability strictly inside (0, 1) before boxing your answer.",
    "Execute `practice_problems_lab.py` and try modifying weights inside the Sandbox Studio above to verify custom homework inputs."
  ],
  "hintPrompt": "Try Drill Challenge without a calculator: Suppose w = 1.0, b = 0, sample x = +2.0 has true label y = 0, and learning rate η = 0.5. Using σ(2) ≈ 0.88, what is the updated weight w_new after ONE gradient descent step?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Drill Check 1: Solve for feature x* where σ(1.5·x - 3.0) equals exactly p = 0.75 (hint: ln(3) ≈ 1.099).",
      "options": [
        {
          "label": "A",
          "text": "x* = (3.0 + 1.099) / 1.5 ≈ 2.73"
        },
        {
          "label": "B",
          "text": "x* = 2.00"
        },
        {
          "label": "C",
          "text": "x* = 0.75"
        },
        {
          "label": "D",
          "text": "x* = 1.099"
        }
      ],
      "correct": "A",
      "explanation": "Set 1.5x - 3.0 = ln(0.75/0.25) = ln(3) ≈ 1.099 => 1.5x = 4.099 => x* ≈ 2.733."
    },
    {
      "id": 2,
      "scenario": "Drill Check 2: Given single sample (x=1, y=0) with current weight w=0, b=0 (so p=0.5) and learning rate η = 0.4, compute updated w_new and b_new.",
      "options": [
        {
          "label": "A",
          "text": "w_new = -0.20, b_new = -0.20"
        },
        {
          "label": "B",
          "text": "w_new = +0.20, b_new = +0.20"
        },
        {
          "label": "C",
          "text": "w_new = 0.0, b_new = -0.40"
        },
        {
          "label": "D",
          "text": "w_new = -0.50, b_new = 0.0"
        }
      ],
      "correct": "A",
      "explanation": "err = p - y = 0.5 - 0 = +0.5. w_new = 0 - 0.4*(0.5*1) = -0.20; b_new = 0 - 0.4*(0.5) = -0.20."
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Congratulations on reaching Practice Problems! Solve Drills 1–13 on paper first, verify with Python, and you are 100% ready to dominate Topic 14's Master Assessment!"
};

export default function Topic13() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
