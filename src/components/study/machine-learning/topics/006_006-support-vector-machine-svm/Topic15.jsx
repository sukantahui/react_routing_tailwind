import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic15_files/worked_ex1_identify_support_vectors_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import questions from "./topic15_files/topic15_questions.js";

const topicData = {
  "topicIndex": 15,
  "title": "Worked Example 1: Identifying support vectors",
  "badgeCategory": "Step-by-Step Derivation • KKT Margins, Free vs. Bounded SVs",
  "heroSummary": "Master exact hand calculations identifying **Support Vectors**, verifying **functional margin `y_i(w^T x_i + b)`**, computing **exact perpendicular distance `2 / ||w||`**, and distinguishing **free gutter SVs (`0 < alpha_i < C`)**, **soft slackers (`alpha_i = C`)**, and **ignored interiors (`alpha_i = 0`)**.",
  "kpis": [
    {
      "label": "Step 1 Check",
      "value": "Evaluate w^T x_i + b",
      "sub": "Compute raw algebraic score per row"
    },
    {
      "label": "Step 2 Margin",
      "value": "gamma_i = y_i * f_i",
      "sub": "Compare against exact threshold 1.0"
    },
    {
      "label": "SV Identifier",
      "value": "gamma_i <= 1.0 (alpha>0)",
      "sub": "Exact curb (=1) or corridor/wrong (<1)"
    },
    {
      "label": "Slack Formula",
      "value": "xi_i = max(0, 1 - y_i f_i)",
      "sub": "Measures curb trespass cleanly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Worked Ex 1 Setup: 6 Points & Canonical Hyperplane Audit",
      "body": "Given Positive (`y = +1`) points **`A(1, 1), B(0.5, 1.5), C(0.2, 0.2)`** and Negative (`y = -1`) points **`D(3, 3), E(2.5, 3.5), F(5, 5)`**. Let us prove whether **`w = (-0.5, -0.5), b = +2.0`** marks the maximum-margin street, identify exact **Support Vectors**, and compute **street width**!",
      "bulletPoints": [
        "Compute `||w|| = sqrt((-0.5)^2 + (-0.5)^2) = sqrt(0.5) = 0.7071` (`so Width = 2 / 0.7071 = 2.8284`).",
        "Evaluate `f(x) = -0.5 x_1 - 0.5 x_2 + 2.0` on every point `A..F` cleanly.",
        "Check `y_i * f(x_i)`: **`A: +1*(+1) = 1.0` (SV)**, **`B: +1*(+1) = 1.0` (SV)**, **`C: +1*(+1.8) = 1.8` (Non-SV)**, **`D: -1*(-1) = 1.0` (SV)**, **`E: -1*(-1) = 1.0` (SV)**, **`F: -1*(-3) = 3.0` (Non-SV)**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Proving Optimality via Dual Force Equilibrium `Σ alpha_i y_i = 0`",
      "body": "Touching `±1` curbs alone isn't enough unless opposing Support Vectors **balance torque (`Σ alpha_i y_i = 0`) and reconstruct `w = Σ alpha_i y_i x_i`**! Here setting `alpha_A = alpha_B = 0.125` (`+1`) and `alpha_D = alpha_E = 0.125` (`-1`) balances sum = `0` AND produces `0.125(1,1)+0.125(0.5,1.5)-0.125(3,3)-0.125(2.5,3.5)` cleanly -> **`(-0.5, -0.5) == w`** exact!",
      "bulletPoints": [
        "Points `C(0.2, 0.2)` (`margin +1.8 > 1`) & `F(5, 5)` (`margin +3.0 > 1`) hold strictly **`alpha_C = alpha_F = 0`**!",
        "Deleting `C` and `F` changes **ZERO weights, ZERO bias, ZERO street width**.",
        "Even check `0.5 ||w||^2 = 0.25 == 0.5 sum(alpha) = 0.5 * (0.50) = 0.25` (**Strong Duality Exact!**)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Case 1B: Adding One Soft-Margin Outlier Point `G(2.4, 2.4, y=+1)`",
      "body": "Now trace what changes if `G(2.4, 2.4)` (`y = +1`) lands past the centerline under `w = (-0.5, -0.5), b = 2.0`: compute `f(G) = -0.5(2.4) - 0.5(2.4) + 2.0 = -0.40`. Its functional margin `y_G * f(G) = -0.40 < 1` -> slack **`xi_G = 1 - (-0.40) = 1.40 > 1` (`misclassified SV with alpha_G = C!`)**.",
      "bulletPoints": [
        "All 3 statuses coexist cleanly: `Non-SV (y f > 1, alpha=0)`, `Free Curb SV (y f = 1, 0<alpha<C)`, `Soft Slacker SV (y f < 1, alpha=C)`.",
        "Notice Geometric Penetration Distance past dividing line for `G`: `|-0.40| / 0.7071 = 0.566` units into `-1` half-space!",
        "Never use slacker `G` (`alpha_G = C`) inside `b = y_s - w^T x_s` (`it shifts b wrongly by 1.4`!)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Exam & Interview Checklist for Manual SV Problems",
      "body": "Whenever an exam hands you `(w, b)` plus a small table of labeled coordinates `x_i`, execute these exact **4 verification steps** cleanly before declaring any point a Support Vector.",
      "bulletPoints": [
        "Step 1: Verify sign conventions (`classes MUST be +1 and -1, convert 0 -> -1 first!`).",
        "Step 2: Compute `m_i = y_i * (w^T x_i + b)` (`and geometric = m_i / ||w||`).",
        "Step 3: Flag `m_i == 1.0` (`Exact Hard/Free SV`), `m_i < 1.0` (`Soft Slacker SV with xi = 1 - m_i`), `m_i > 1.0` (`Non-SV, alpha=0`).",
        "Step 4: Confirm at least one `+1` SV and `-1` SV exist balancing opposite sides cleanly!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Pinning a Ruler Against Three Doorposts (`Balance Equilibrium`)",
      "text": "Touch two positive knuckles (`A, B`) at `+1` and two negative knuckles (`D, E`) at `-1`: neither wall can tilt clockwise or counter-clockwise cleanly because `0.25` unit push from `A+B` equals exact `0.25` push back from `D+E`!"
    },
    {
      "title": "Rescaling Check First (`Beware Non-Canonical Weights!`)",
      "text": "Wait—what if an exam hands you `w = (-2, -2), b = 8` on the SAME points (`where min |w^T x + b| equals 4.0, NOT 1.0`)? Always divide `(w, b)` by **`min_i |w^T x_i + b|`** FIRST so tightest boundary points normalize cleanly to **`±1.0`**!"
    }
  ],
  "comparisonTable": {
    "title": "Complete Worked Table for Example 1 (`w = (-0.5, -0.5), b = 2.0, ||w|| = 0.7071`)",
    "headers": [
      "Point `(x_1, x_2)`",
      "Label `y_i`",
      "Score `f(x_i)`",
      "Func Margin `y_i f_i`",
      "Geom Dist `m / ||w||`",
      "Classification & Status"
    ],
    "rows": [
      [
        "**`A (1.0, 1.0)`**",
        "`+1`",
        "`+1.0`",
        "**`1.00`**",
        "`1.414`",
        "**Support Vector** (`+1 Curb, alpha>0`)"
      ],
      [
        "**`B (0.5, 1.5)`**",
        "`+1`",
        "`+1.0`",
        "**`1.00`**",
        "`1.414`",
        "**Support Vector** (`+1 Curb, alpha>0`)"
      ],
      [
        "`C (0.2, 0.2)`",
        "`+1`",
        "`+1.8`",
        "`1.80 > 1`",
        "`2.546`",
        "**Non-SV** (`Safe interior, alpha=0`)"
      ],
      [
        "**`D (3.0, 3.0)`**",
        "`-1`",
        "`-1.0`",
        "**`1.00`**",
        "`1.414`",
        "**Support Vector** (`-1 Curb, alpha>0`)"
      ],
      [
        "**`E (2.5, 3.5)`**",
        "`-1`",
        "`-1.0`",
        "**`1.00`**",
        "`1.414`",
        "**Support Vector** (`-1 Curb, alpha>0`)"
      ],
      [
        "`F (5.0, 5.0)`",
        "`-1`",
        "`-3.0`",
        "`3.00 > 1`",
        "`4.243`",
        "**Non-SV** (`Safe interior, alpha=0`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Canonical Normalization",
      "definition": "Dividing raw `(w, b)` by `min_i y_i(w^T x_i + b)` so tightest valid gutter sits at `±1.0`.",
      "relevance": "Prerequisite before testing y_i f_i == 1!"
    },
    {
      "term": "Primal Weight Reconstruction",
      "definition": "Checking `sum_{i in SV} alpha_i y_i x_i == w*` manually to verify dual multipliers.",
      "relevance": "Guarantees dual alphas define exact plane."
    },
    {
      "term": "Dual Force Check (`Σ α y = 0`)",
      "definition": "Verifying positive SV alphas sum identically to negative SV alphas (`equal and opposite forces`).",
      "relevance": "Fastest 2-second arithmetic bug trap!"
    },
    {
      "term": "Support Span Width",
      "definition": "Perpendicular distance `(2 / ||w||)` between `+1` SV line and `-1` SV line (`2.828` above).",
      "relevance": "Directly quantifies safety clearance."
    },
    {
      "term": "Redundant Collinear SV",
      "definition": "Extra point `B(0.5, 1.5)` lying right on the same curb line as `A(1, 1)`, sharing total `0.25` load.",
      "relevance": "Alphas divide flexibly along parallel curbs while w stays unique."
    },
    {
      "term": "Boundary Audit Row",
      "definition": "Any sample scoring `y_i f_i <= 1.0` inside Soft-Margin audit tables.",
      "relevance": "Flags curb anchors & misclassified candidates cleanly."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Step-by-Step Support Vector Verification Equations",
      "equation": "1) Normalize: s = min_i |w_raw^T x_i + b_raw| -> w = w_raw/s, b = b_raw/s   |   2) SV iff y_i(w^T x_i + b) <= 1.0",
      "note": "Always confirm whether `(w_raw, b_raw)` is already canonical (`s == 1`) before flagging `== 1`!"
    },
    {
      "name": "Exact Dual Balance Verification on Worked Ex 1",
      "equation": "w = 0.125*(1,1) + 0.125*(0.5,1.5) - 0.125*(3,3) - 0.125*(2.5,3.5) = (-0.5, -0.5)   |   0.5||w||^2 = 0.25 == 0.5*sum(alpha)",
      "note": "Strong duality matches `0.25 == 0.25` identically!"
    }
  ],
  "caseStudies": [
    {
      "domain": "University Exam Classic Normalization Trap (`Non-Canonical (w, b)`)",
      "title": "Suppose Examiner Prints `w = (-1, -1), b = +4` (`Scaled 2x`)!",
      "detail": "At `A(1, 1)`, raw score `-1 - 1 + 4 = +2.0` (`NOT 1.0`!). Students who check `f(x) == 1` blindly claim ZERO points are Support Vectors! Dividing cleanly by `s = min |f| = 2.0` yields canonical **`(-0.5, -0.5), b = +2.0`** immediately flagging `A, B, D, E` cleanly!",
      "outcome": "Always normalize `min |w^T x + b| -> 1` before naming Support Vectors from custom `(w, b)`!"
    },
    {
      "domain": "Geometric Midpoint Bridge Shortcut (`2–3 Simple Dots`)",
      "title": "Deriving `w, b` Visually Between Closest Points `(1, 2)` and `(3, 4)`",
      "detail": "Closest opposing bridge vector `v = x^+ - x^- = (-2, -2)`, midpoint `m = (2, 3)`. Hyperplane normal follows `v` (`w ~ (-2, -2)`) passing straight through `m`: `-2(x_1 - 2) - 2(x_2 - 3) = 0 -> -2x_1 - 2x_2 + 10 = 0`, normalized at `(1, 2)` (`score = 4`) cleanly to `w = (-0.5, -0.5), b = +2.5`!",
      "outcome": "Solves small 2D Support Vector exam questions effortlessly without writing QP code."
    }
  ],
  "pitfalls": [
    "Forgetting to convert class labels **`{0, 1}` into `{-1, +1}`** cleanly before checking `y_i * (w^T x_i + b)`!",
    "Checking `w^T x + b == 1` blindly without first checking if provided `(w, b)` is **canonically scaled (`min |f| = 1`)**!",
    "Thinking every point on `|f(x)| = 1` automatically has **`alpha_i > 0`** (`actually valid convex dual weight split could assign 0 to a linearly redundant corner if non-unique, though at least 1 opposing pair stays > 0`)."
  ],
  "bestPractices": [
    "First compute **`f_i = w^T x_i + b`** for every row in a clean table (`plus y_i * f_i`).",
    "Check **Strong Duality (`0.5 ||w||^2 == 0.5 sum alpha_i`)** whenever verifying custom alphas.",
    "Double check `sum(alpha * y) == 0`—catches 95% of sign mistakes instantly!"
  ],
  "hintPrompt": "Given `x1 = (0, 0) [y=-1]`, `x2 = (2, 2) [y=+1]`, and `x3 = (5, 5) [y=+1]`, what is the closest bridge vector `x2 - x1` and midpoint `m`? Derive canonical `(w, b)`, street width `2/||w||`, and identify which of `{x1, x2, x3}` are Support Vectors!",
  "diagnosticQuestions": [
    {
      "id": "svm15_q1",
      "scenario": "An exam provides canonical hyperplane w = (-0.5, -0.5), b = 2.0 and point P = (0.2, 0.2) labeled y = +1. Is P a Support Vector?",
      "options": [
        {
          "label": "A",
          "text": "Yes, because f(P) > 0"
        },
        {
          "label": "B",
          "text": "No, because y * f(P) = +1 * (-0.1 - 0.1 + 2.0) = +1.80 > 1.0 (lies safely beyond the curb, alpha_P = 0)"
        },
        {
          "label": "C",
          "text": "Yes, because P sits closest to the origin"
        },
        {
          "label": "D",
          "text": "No, because P is misclassified"
        }
      ],
      "correct": "B",
      "explanation": "Functional margin is +1.80 > 1.0, placing P safely outside the +-1 margin street (non-SV, alpha_P = 0)."
    },
    {
      "id": "svm15_q2",
      "scenario": "You are given unnormalized separator w_raw = (2, 0), b_raw = -4 on x1=(3, 1) [y=+1] and x2=(1, 4) [y=-1]. What is the true canonical margin street width?",
      "options": [
        {
          "label": "A",
          "text": "2 / ||w_raw|| = 1.0 unit"
        },
        {
          "label": "B",
          "text": "Normalize by min |f| = 2 first -> w_can = (1, 0), so street width = 2 / 1 = 2.0 units!"
        },
        {
          "label": "C",
          "text": "4.0 units"
        },
        {
          "label": "D",
          "text": "0.5 units"
        }
      ],
      "correct": "B",
      "explanation": "At (3,1), f=+2; at (1,4), f=-2. Dividing by 2 pins curbs to +-1 with w_can=(1,0), giving exact physical gap |3 - 1| = 2.0."
    }
  ],
  "labFileName": "worked_ex1_identify_support_vectors_lab.py",
  "teacherNote": "Walk students step-by-step through **`Table 15` (`A..F`)** AND the **Non-Canonical Normalization Trap (`w_raw = (-1, -1), b_raw = 4`)**! Checking whether `min |w^T x + b| == 1` FIRST saves countless exam marks."
};

export default function Topic15() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
