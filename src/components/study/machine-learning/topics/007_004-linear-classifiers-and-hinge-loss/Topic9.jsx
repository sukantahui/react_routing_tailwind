import React from "react";
import HingeLinearTopicShell from "../../hinge-linear/HingeLinearTopicShell";
import labCode from "./topic9_files/numerical_exercises_hinge_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const topicData = {
  "topicIndex": 9,
  "title": "Numerical Exercises",
  "badgeCategory": "Capstone Practice • Hinge Vectors, Subgradients, L2 Margins & Cost Drills",
  "heroSummary": "Solve **6 comprehensive Numerical Exercises** uniting linear decision boundaries, functional vs. geometric clearances, Hinge vs. Squared Hinge vs. Logistic calculations, subgradient parameter steps, and **`C <-> lambda` Primal-Dual translations**—with exact automated verification inside **`numerical_exercises_hinge_lab.py`**!",
  "kpis": [
    {
      "label": "Exercise Set",
      "value": "6 Graded Problems",
      "sub": "Full arithmetic + margin drills"
    },
    {
      "label": "Lab Check",
      "value": "100% Pure-NumPy",
      "sub": "Zero rounding ambiguity"
    },
    {
      "label": "Skills Verified",
      "value": "Loss + Grad + Width",
      "sub": "Matches exam & coding interviews"
    },
    {
      "label": "Master Quiz Next",
      "value": "Topic 10 Exam",
      "sub": "110-Q Short Questions Bank!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "EXERCISES 1-2",
      "heading": "Hyperplane Margin & Exact Hinge Evaluation Drills (`N1` & `N2`)",
      "body": "**Exercise N1**: Given hyperplane **`4x_1 - 3x_2 - 12 = 0`**, find: `(a)` normal vector & length `||w||_2`, `(b)` perpendicular Origin distance, `(c)` full `+1/-1` street width, and `(d)` Geometric Margin of point **`(7, 2)` labeled `+1`**. **Exercise N2**: Compute total Hinge Loss AND Squared Hinge Loss over 3 points evaluated against `f(x)`: **`(f=+1.5, y=+1)`, `(f=-0.2, y=+1)`, `(f=-0.4, y=-1)`**!",
      "bulletPoints": [
        "**N1 Solution**: `w=[4,-3]`, `||w||=5`, Origin dist = `|-12|/5 = 2.40`, Street = `2/5 = 0.40`, `f(7,2) = 28 - 6 - 12 = +10` -> **`Geom = +10 / 5 = +2.00 units`**!",
        "**N2 Solution**: Margins `m = [+1.5, -0.2, +0.4]` -> **Hinges = `[0.0, 1.2, 0.6]` (`Sum = 1.80`)**; **Squared Hinges = `[0.0, 1.44, 0.36]` (`Sum = 1.80` exact tie coincidence here!)**!"
      ]
    },
    {
      "tag": "EXERCISES 3-4",
      "heading": "Subgradient Descent Update & Primal SVM Cost Drills (`N3` & `N4`)",
      "body": "**Exercise N3**: Weights sit at **`w = [0.5, -1.0], b = 0.0`**, penalty **`C = 3.0`**. Two samples arrive: `A = ([2, 1], +1)` and `B = ([0, -2], -1)`. Compute Hinge Losses, Primal Cost `J`, exact **`(dJ/dw, dJ/db)`**, and new weights after step **`lr = 0.05`**. **Exercise N4**: On **`N = 400`** rows, convert **`LinearSVC(C = 0.25)`** cleanly into exact **`lambda`** for `(1/N) sum Hinge + (lambda/2) ||w||^2`!",
      "bulletPoints": [
        "**N3 Solution**: `A`: `f = 1 - 1 = 0 -> m=0 -> L_A = 1.0` (`Active!`); `B`: `f = 0 + 2 = +2 -> m = -2 -> L_B = 3.0` (`Active!`); `J = 0.5(1.25) + 3*(4.0) = 12.625`; `dJ/dw = [0.5,-1] - 3([2,1] - [0,-2]) = [-5.5, -10.0]` (`Wait: check B -(-1)[0,-2] = +[0,-2] -> dw = [0.5,-1] + 3([-2,-1]+[0,-2]) = [-5.5, -10.0]`); `w_new = [0.775, -0.50]` (`db = 0`)!",
        "**N4 Solution**: `lambda = 1 / (N * C) = 1 / (400 * 0.25) = 1 / 100 = 0.010`!"
      ]
    },
    {
      "tag": "EXERCISES 5-6",
      "heading": "Counterfactual Edit & Loss Comparison Drills (`N5` & `N6`)",
      "body": "**Exercise N5**: Point **`Q = (1, 1)`** sits misclassified (`f = -2`) against **`w = [1, 2], b = -5`** (`||w||^2 = 5`). Compute exact shortest counterfactual edit **`x_perp`** placing `Q` right onto `f = 0`! **Exercise N6**: Verify **Logistic Log-Loss `ln(1 + e^-m)`** vs **Hinge `max(0, 1 - m)`** at **`m = +2.0` vs `m = 0.0` vs `m = -2.0`**, confirming Hinge == `0` at `+2.0` while Logistic remains `+0.1269`!",
      "bulletPoints": [
        "**N5 Solution**: `f(1,1) = 1 + 2 - 5 = -2`; **`x_perp = (1, 1) - (-2/5)*[1, 2] = (1.40, 1.80)`** (`check: 1.4 + 2(1.8) - 5 = 5 - 5 = 0.00`!).",
        "**N6 Solution**: At `m = [-2, 0, +2]`: **Hinge = `[3.00, 1.00, 0.00]`** vs **Logistic = `[2.1269, 0.6931, 0.1269]`**!"
      ]
    },
    {
      "tag": "EXAM CHECKLIST",
      "heading": "Golden Self-Checks Before Submitting Margin & Hinge Calculations",
      "body": "Guard against four common exam slip-ups: **(1) Check `y in {-1, +1}` before writing `m = y * f`**; **(2) Exclude inactive points (`m >= 1`) cleanly from subgradients**; **(3) Remember `dJ/dw = w - C sum y_i x_i` (`+ w`, `- C*y*x`)**; **(4) Plug `x_perp` back into `w^T x + b` to guarantee `0.000`**!",
      "bulletPoints": [
        "Verify every digit cleanly by running `numerical_exercises_hinge_lab.py`.",
        "Proceed onward smoothly to **Topic 10: Short Questions (`110`-Q Master Exam)**!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Five Fast Arithmetic Guardrails for Margin & Hinge Exams",
      "text": "Guard 1: *Divide scores by `||w||_2` for meters.* Guard 2: *Check sign `-y_i * x_i` twice when `y = -1`.* Guard 3: *Ignore ALL `m >= 1` samples in derivatives.* Guard 4: *Remember `lambda = 1 / (N * C)`.* Guard 5: *Test counterfactual `w^T x_perp + b == 0`!*"
    }
  ],
  "comparisonTable": {
    "title": "Numerical Exercises N1–N6 Reference Verification Key",
    "headers": [
      "Exercise",
      "Core Computation",
      "Key Check Step",
      "Verified Exact Result"
    ],
    "rows": [
      [
        "**N1: 4x1-3x2-12=0**",
        "Norm, Origin, Street & `(7,2)`",
        "`||w||=5`, `f(7,2)=+10`",
        "Origin `2.40`, Street `0.40`, Geom `+2.00`"
      ],
      [
        "**N2: Hinge vs Sq**",
        "`m=[+1.5, -0.2, +0.4]`",
        "`[0, 1.2, 0.6]` vs `^2`",
        "Hinge Sum **`1.80`**; Sq Hinge Sum **`1.80`**"
      ],
      [
        "**N3: Step w=[0.5,-1]**",
        "Active `{A, B}`, `C=3, lr=0.05`",
        "`dw=[-5.5, -10.0]`",
        "`J=12.625`, `w_new=[0.775, -0.50]`"
      ],
      [
        "**N4: C=0.25, N=400**",
        "SVM `C` -> L2 `lambda`",
        "`1 / (N * C)`",
        "Exact **`lambda = 0.010`**"
      ],
      [
        "**N5: Q=(1,1) Counter**",
        "Proj on `x1+2x2-5=0`",
        "`(1,1) - (-2/5)[1,2]`",
        "**`(1.40, 1.80)`** (`dist = 0.894`)"
      ],
      [
        "**N6: Hinge vs Log**",
        "`m = [-2, 0, +2]`",
        "`max(0,1-m)` vs `ln(1+e^-m)`",
        "`[3, 1, 0]` vs `[2.127, 0.693, 0.127]`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Empirical Normalization Factor (1 / N)",
      "definition": "Sample mean denominator converting summed SVM C into per-sample L2 lambda = 1 / (N * C).",
      "relevance": "Essential for Exercise N4 framework conversions."
    },
    {
      "term": "Hinge Zero Coincidence",
      "definition": "Both Linear Hinge and Squared Hinge share exact zero point at m >= +1.0 and equal 1.0 at m = 0.",
      "relevance": "Appears neatly in Exercise N2 sum parity."
    },
    {
      "term": "Projection Residual",
      "definition": "Scalar f(x) / ||w||^2 scaling vector w cleanly to step directly onto f(x_perp) = 0.",
      "relevance": "Formula powering Exercise N5 counterfactual edits."
    },
    {
      "term": "Binary Entropy Floor ln(2)",
      "definition": "Logistic Log-Loss value at margin boundary m = 0 (`ln(1 + e^0) = ln(2) = 0.6931`).",
      "relevance": "Classic benchmark anchor in Exercise N6."
    }
  ],
  "studioMode": "svm_primal",
  "formulas": [
    {
      "name": "Exercise N3 Gradient Direction & Magnitude Formula",
      "equation": "A: ([2,1], +1) -> -(+1)[2,1] = [-2, -1]   |   B: ([0,-2], -1) -> -(-1)[0,-2] = [0, -2]\ndJ/dw = [0.5, -1.0] + 3.0 * ([-2,-1] + [0,-2]) = [0.5, -1.0] + [-6.0, -9.0] = [-5.5, -10.0]",
      "note": "After **`w_new = w - 0.05 * dJ/dw = [0.775, -0.50]`**, re-check **`J` plunges steeply from `12.625 -> 6.088`**!"
    },
    {
      "name": "Exercise N5 Counterfactual Orthogonality Formula",
      "equation": "x_perp = (1, 1) - [ (-2) / (1^2 + 2^2) ] * [1, 2] = (1, 1) + [0.4, 0.8] = (1.40, 1.80)",
      "note": "Euclidean edit length = `||[0.4, 0.8]||_2 = sqrt(0.80) = 0.8944 == 2 / sqrt(5)`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Checking `N3` Convergence Drop Step (`12.625 -> 6.088`)",
      "title": "Tracing Exact Hinge Recovery on Both `A` and `B` After `lr = 0.05`",
      "detail": "At updated `w_new = [0.775, -0.50]`, `b = 0`: `A` score jumps from `0.00 -> 2(0.775) - 0.50 = +1.05` (**COMPLETELY CLEARED `L_A = 0.00`!**), while `B` drops from `+2.0 -> (-0.5)(-2) = +1.0` (`m_B` cuts loss **`3.0 -> 2.0`**)! One step erased `A`'s violation completely and cut `J` by **over `51%`**!",
      "outcome": "Proves Exercise N3 algebra cleanly end-to-end."
    }
  ],
  "pitfalls": [
    "Multiplying **`(0.5||w||^2 + C sum Hinge)`** by wrong L2 scale when answering **N4 (`remember BOTH N and C sit in denominator: 1 / (N*C)`)**.",
    "Writing `w_new = w + lr * dJ/dw` (`WRONG SIGN! Minimization always SUBTRACTS gradient: w - lr * dJ/dw`!).",
    "Forgetting **`ln(2) = 0.6931`** cleanly as Logistic Loss's exact height at `m = 0` (`vs Hinge 1.000`!)."
  ],
  "bestPractices": [
    "Re-evaluate `J(w_new)` right after performing any manual gradient update—a genuine decrease immediately confirms sign accuracy!",
    "Cross-check counterfactual `w^T x_perp + b` directly for `0.000` before finalizing geometry answers.",
    "Run `numerical_exercises_hinge_lab.py` to check all 6 exercises cleanly before launching **Topic 10 Master Assessment**!"
  ],
  "hintPrompt": "In **Exercise N2**, how is it possible that **`Hinge Sum == 1.80`** and **`Squared Hinge Sum == 1.80`** tied EXACTLY across `[+1.5, -0.2, +0.4]` even though `1.2^2 = 1.44 > 1.2` on point 2?",
  "diagnosticQuestions": [
    {
      "id": "hl9_q1",
      "scenario": "In Exercise N4, you train LinearSVC(C = 0.25) on N = 400 rows. What L2 lambda equals that exact tradeoff inside `(1/N) sum Hinge + (lambda/2) ||w||^2`?",
      "options": [
        {
          "label": "A",
          "text": "0.010 (from 1 / (400 * 0.25))"
        },
        {
          "label": "B",
          "text": "100.0"
        },
        {
          "label": "C",
          "text": "4.0"
        },
        {
          "label": "D",
          "text": "0.25"
        }
      ],
      "correct": "A",
      "explanation": "Dividing 0.5 ||w||^2 + C sum Hinge by (N * C) puts lambda = 1 / (400 * 0.25) = 0.010."
    },
    {
      "id": "hl9_q2",
      "scenario": "In Exercise N5, find closest boundary point x_perp on x_1 + 2x_2 - 5 = 0 from Q = (1, 1) (where f = -2).",
      "options": [
        {
          "label": "A",
          "text": "(1.40, 1.80)"
        },
        {
          "label": "B",
          "text": "(3.00, 1.00)"
        },
        {
          "label": "C",
          "text": "(0.00, 2.50)"
        },
        {
          "label": "D",
          "text": "(2.00, 1.50)"
        }
      ],
      "correct": "A",
      "explanation": "(1, 1) - (-2 / 5)*[1, 2] = (1.40, 1.80), satisfying 1.40 + 2*(1.80) - 5 = 0.00."
    }
  ],
  "teacherNote": "All **6 Numerical Exercises (`N1–N6`)** are verified numerically cleanly inside `Topic 9 Lab` (`numerical_exercises_hinge_lab.py`)—complete every exercise manually first, run the NumPy auto-verifier, then launch **Topic 10 (`110`-Q Short Questions Assessment)**!"
};

export default function Topic9() {
  return (
    <HingeLinearTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="numerical_exercises_hinge_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
