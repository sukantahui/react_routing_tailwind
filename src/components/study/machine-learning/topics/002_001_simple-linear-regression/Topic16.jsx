import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic16_files/numerical_exercises_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import questions from "./topic16_files/topic16_questions.js";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Numerical Exercises",
  "badgeCategory": "Exam Drills • Guided Closed-Form Sets",
  "heroSummary": "Structured pen-and-paper exam drills with complete intermediate totals (x̄, ȳ, S_xx, S_xy, S_yy, b1, b0, SSE, R²). Covers direct 5-point tables, summary-statistic recovery problems, and dual-line (Y on X & X on Y) university problems.",
  "kpis": [
    {
      "label": "Exercise Types",
      "value": "3 Core Patterns",
      "sub": "Raw Table / Summary / Dual-Line"
    },
    {
      "label": "Formula Checksum",
      "value": "Σ(x-x̄) = 0",
      "sub": "Self-audit mid-table"
    },
    {
      "label": "Shortcut SSE",
      "value": "S_yy - b1·S_xy",
      "sub": "Instant error calculation"
    },
    {
      "label": "Exam Identity",
      "value": "b_yx · b_xy = r²",
      "sub": "Dual regression recovery"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are the Classic University SLR Numerical Types?",
      "body": "Type 1: Given 5–7 raw (x, y) pairs, find ŷ = b0 + b1x, R², and prediction. Type 2: Given only summary stats (n, Σx, Σy, Σx², Σy², Σxy or means & SDs & r), recover equations. Type 3: Given BOTH regression lines numerically, recover x̄, ȳ, and r!"
    },
    {
      "heading": "Why Does Practicing Type 2 and Type 3 Problems Guarantee Exam Mastery?",
      "body": "Recognizing instantly that TWO regression lines intersect at (x̄, ȳ) AND that multiplying their slopes yields r² lets you crack tricky university questions in 60 seconds flat!"
    },
    {
      "heading": "How Do You Prevent Arithmetic Errors Under Timed Exam Pressure?",
      "body": "Verify four rapid invariants before writing the final answer: (1) Σ(x - x̄) = 0, (2) b0 + b1·x̄ = ȳ, (3) sign(b1) = sign(r), and (4) 0 <= b_yx · b_xy <= 1!"
    },
    {
      "heading": "When Do You Pick Which Slope Formula?",
      "body": "Use Deviation form (S_xy / S_xx) when x̄ and ȳ are clean integers or halves; use Raw-Sum form [nΣxy - ΣxΣy] / [nΣx² - (Σx)²] when means are messy decimals or when raw sums are handed to you."
    }
  ],
  "metaphors": [
    {
      "icon": "🧩",
      "title": "Solving Two Intersecting Tracks",
      "text": "Given the line of Y on X AND the line of X on Y, solving them as simultaneous equations reveals their exact crossing hub: (x̄, ȳ)!"
    },
    {
      "icon": "🛡️",
      "title": "Three Instant Sanity Guardrails",
      "text": "If b_yx · b_xy > 1 (say 1.2 × 0.9 = 1.08), you caught your swapped-slope error BEFORE submitting the paper!"
    },
    {
      "icon": "⚡",
      "title": "One-Line SSE Shortcut",
      "text": "Instead of computing all residuals one by one when pressed for time, SSE = S_yy - b1·S_xy recovers residual sum in a single subtraction."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Exam Question Pattern",
      "Given Inputs",
      "Fastest Solution Formula"
    ],
    "rows": [
      [
        "Pattern A (Raw Pairs, round means)",
        "(x_i, y_i) list",
        "Deviation table S_xy / S_xx; check Σ(x-x̄)=0"
      ],
      [
        "Pattern B (Summary Totals)",
        "n, Σx, Σy, Σx², Σxy",
        "b1 = [nΣxy - ΣxΣy] / [nΣx² - (Σx)²]"
      ],
      [
        "Pattern C (Means, SDs & r)",
        "x̄, ȳ, s_x, s_y, r",
        "b1 = r·(s_y/s_x), b0 = ȳ - b1·x̄"
      ],
      [
        "Pattern D (Two Lines Given)",
        "8x - 10y + 66 = 0, 40x - 18y = 214",
        "Solve simultaneously for (x̄, ȳ); match slopes so |b_yx·b_xy| <= 1!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Dual-Line Slope Check (b_yx · b_xy <= 1)",
      "definition": "Product of Y-on-X slope and X-on-Y slope must lie inside [0, 1] because it equals r².",
      "relevance": "Determines unambiguously which equation is Y-on-X vs X-on-Y in Pattern D problems!"
    },
    {
      "term": "Shortcut Sum of Squares (S_xx, S_xy, S_yy)",
      "definition": "S_xx = Σx² - (Σx)²/n, S_xy = Σxy - (Σx)(Σy)/n, S_yy = Σy² - (Σy)²/n.",
      "relevance": "Turns raw summary totals cleanly into exact centered sums."
    },
    {
      "term": "Geometric Mean of Slopes (±sqrt(b_yx · b_xy))",
      "definition": "Recovers Pearson correlation r, taking the shared sign of the slopes.",
      "relevance": "Classic 4-mark university shortcut formula."
    },
    {
      "term": "Degrees-of-Freedom Noise Estimator",
      "definition": "Residual variance s_e² = SSE / (n - 2).",
      "relevance": "Always verify whether a question asks for MSE (÷ n) or s_e² (÷ n - 2)."
    }
  ],
  "studioMode": "numerical_practice_slr",
  "formulas": [
    {
      "name": "Summary Statistics → Slope & Intercept",
      "equation": "b1 = [nΣxy - ΣxΣy] / [nΣx² - (Σx)²]   |   r² = (b1·S_xy) / S_yy",
      "notes": "Notice SSR = b1 · S_xy, giving R² = b1 · S_xy / S_yy immediately!"
    },
    {
      "name": "Identifying Line of Y on X vs X on Y",
      "equation": "Check trial slopes: ONLY the assignment satisfying 0 ≤ b_yx · b_xy ≤ 1 is valid!",
      "notes": "Because r² cannot exceed 1, swapped assignment gives product > 1 and exposes itself immediately."
    }
  ],
  "caseStudies": [
    {
      "location": "Calcutta / MAKAUT University Exam Drill",
      "title": "Solving Classic Dual-Line Equations: 8x - 10y + 66 = 0 & 40x - 18y = 214",
      "detail": "Assuming Eq1 is Y-on-X (b_yx = 0.8) and Eq2 is X-on-Y (b_xy = 18/40 = 0.45): product = 0.8 × 0.45 = 0.36 <= 1 (VALID -> r = +0.6!). Solving simultaneously gives x̄ = 13, ȳ = 17."
    },
    {
      "location": "Coder & AccoTax Timed Quiz Drill",
      "title": "Verifying Hand Tables with Python Solver",
      "detail": "Students solve Exercises 1–4 manually in notebooks first, then execute `numerical_exercises_lab.py` to check every intermediate sum (Σx, Σy, S_xx, S_xy, b0, b1, R², r)."
    }
  ],
  "pitfalls": [
    "Choosing r = +0.6 vs -0.6 blindly after taking sqrt(b_yx · b_xy) — r MUST match the sign of the slopes!",
    "Rearranging 'ax + by + c = 0' carelessly into y = mx + k with wrong negative sign before dividing.",
    "Forgetting that guessing wrong assignment in Dual-Line questions produces b_yx · b_xy > 1 (e.g. 1.25 × 2.22 = 2.78 impossible!)."
  ],
  "bestPractices": [
    "Re-arrange linear equations slowly: for Y-on-X isolate y cleanly on LHS; for X-on-Y isolate x cleanly on LHS.",
    "Test b_yx · b_xy <= 1 BEFORE taking the square root for correlation r.",
    "Keep exact fractions (like 18/40 = 0.45) until final reporting to avoid compounding decimal truncation errors."
  ],
  "hintPrompt": "Two regression lines are y = 2 + 0.5x and x = 4 + 0.72y. What are r and the means (x̄, ȳ)? Quick check: is 0.5 × 0.72 <= 1?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If b_yx = -0.8 and b_xy = -0.45 for a dataset, what is Pearson correlation r?",
      "options": [
        {
          "label": "A",
          "text": "-0.60"
        },
        {
          "label": "B",
          "text": "+0.60"
        },
        {
          "label": "C",
          "text": "-0.36"
        },
        {
          "label": "D",
          "text": "+0.36"
        }
      ],
      "correct": "A",
      "explanation": "r² = (-0.8)(-0.45) = 0.36 -> |r| = 0.60; since both slopes are negative, r MUST be -0.60."
    },
    {
      "id": 2,
      "scenario": "Given summary stats n = 10, Σx = 50, Σy = 120, S_xx = 80, S_xy = 200, S_yy = 625. Find b1, b0, and R².",
      "options": [
        {
          "label": "A",
          "text": "b1 = 2.5, b0 = -0.5, R² = 0.80"
        },
        {
          "label": "B",
          "text": "b1 = 0.4, b0 = 10.0, R² = 0.80"
        },
        {
          "label": "C",
          "text": "b1 = 2.5, b0 = +0.5, R² = 0.64"
        },
        {
          "label": "D",
          "text": "b1 = 2.5, b0 = -0.5, R² = 0.90"
        }
      ],
      "correct": "A",
      "explanation": "b1 = 200/80 = 2.5; x̄=5, ȳ=12 so b0 = 12 - 2.5(5) = -0.5; R² = S_xy²/(S_xx·S_yy) = 40000/50000 = 0.80."
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "The Dual-Line MAKAUT / Calcutta University pattern (`8x - 10y + 66 = 0` & `40x - 18y = 214`) appears in exam papers year after year; include Python verification for all four numerical patterns in class."
};

export default function Topic16() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
