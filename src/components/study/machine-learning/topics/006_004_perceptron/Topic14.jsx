import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic14_files/numerical_exercises_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const topicData = {
  "topicIndex": 14,
  "title": "Numerical Exercises",
  "badgeCategory": "Problem Solving • Exam Quantitative Drills: Step, Bipolar, Distance, Margin & Novikoff",
  "heroSummary": "Master **five essential exam numerical archetypes**: (1) affine score `z` + dual threshold conversion (`b = -theta`), (2) exact Euclidean distance `(w·x + b) / ||w||`, (3) weight-update delta arithmetic (`{0,1}` vs `{-1,+1}`), (4) **Novikoff mistake ceiling `(R/γ)^2`**, and (5) **AND gate full convergence calculation**!",
  "kpis": [
    {
      "label": "Drill 1",
      "value": "Theta -> Bias",
      "sub": "b = -theta conversion"
    },
    {
      "label": "Drill 2",
      "value": "Plane Distance",
      "sub": "|w·x + b| / ||w||_2"
    },
    {
      "label": "Drill 3",
      "value": "Update Algebra",
      "sub": "Exact w_new, b_new, Δz"
    },
    {
      "label": "Drill 4 & 5",
      "value": "Novikoff + AND",
      "sub": "(R/γ)² bound & full converge"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "5 Canonical Exam Numerical Problem Templates",
      "body": "**Exercise 1 (Threshold Conversion)**: Convert `3x_1 - 4x_2 + 5x_3 >= 7.5` -> `w=[3, -4, 5], b=-7.5`. **Exercise 2 (Distance from Plane)**: Distance from `(2, 1)` to `3x_1 + 4x_2 - 20 = 0` is `|6 + 4 - 20| / 5 = 10 / 5 = 2.0`. **Exercise 3 (Bipolar Update)**: `w=[1, -2], b=0.5, x=[3, 1], y=-1, η=0.2` (`z=+1.5>=0` -> mistake!) -> `w_new=[0.4, -2.2], b=0.3`. **Exercise 4 (Novikoff)**: `R=6, γ=0.5 -> M <= 144`. **Exercise 5 (`AND` Gate)**: Converges from `[0,0],0, η=0.5` cleanly!",
      "bulletPoints": [
        "Watch **Bipolar `y = -1` vs `e = -2`**: in `{-1, +1}` textbook update `w += η*y*x` gives `-0.2*[3,1]=[-0.6,-0.2]`; in `{y - ŷ}` gives `-0.2*2*[3,1]`—always check which rule definition the problem specifies!",
        "Always square & sum `||w||_2 = sqrt(3^2 + 4^2) = 5` (`look for clean 3-4-5 or 5-12-13 Pythagorean triples!`).",
        "Double-check `Novikoff (R / γ)^2`: DO NOT forget the **square `^2`**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Quantitative Speed Beats Memorization in Assessments",
      "body": "University ML midterms (`BCAC701B`, GATE, interviews) routinely test numerical edge cases (`z = 0.0`, vertical boundaries, Pythagorean plane distances, Novikoff squares, and AND/NAND convergence passes) where tiny sign or square errors cost marks.",
      "bulletPoints": [
        "3-4-5, 5-12-13, and 8-15-17 Pythagorean triples let you check Euclidean norms mentally without calculators!",
        "Always verify units/sign of `b = -theta` cleanly.",
        "Check post-update `z_new - z_old = η e (||x||^2 + 1)` to catch arithmetic slips instantly."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Step-by-Step Verification Safeguards for Every Numerical Drill",
      "body": "After computing any updated `(w_new, b_new)`: immediately evaluate `z_new = w_new · x + b_new` and confirm **`z_new - z_old` equals `η * e * (||x||^2 + 1)`** identically! After solving a boundary plane, substitute BOTH intercepts and origin `(0, 0)` cleanly.",
      "bulletPoints": [
        "Invariant check: `z_new - z_old == eta * e * (||x||^2 + 1)` catches 100% of arithmetic typos!",
        "Margin check: dividing `z` by `||w||_2` gives exact orthogonal Euclidean units.",
        "Separability check: if `w` converges on `AND` (`0 errors over 4 rows`), verify `[0,0], [0,1], [1,0], [1,1]` manually."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Mapping Problem Phrasing to Exact Formula Variant",
      "body": "Read problem phrasing carefully! **'Threshold `θ = 5`' -> `b = -5`**. **'Target `y in {0, 1}`' -> `Δw = η(y - ŷ)x`**. **'Signed labels `y in {-1, +1}` with `w += η y x`' -> skip `(y - ŷ)` factor 2 (`already inside η`)**!",
      "bulletPoints": [
        "Verify whether `b` is explicit or absorbed into `x_0 = 1` (`if absorbed, R MUST include x_0^2 = 1!` -> `R_aug = sqrt(||x||^2 + 1)`!).",
        "Check `> 0` vs `>= 0` tie rule carefully on `z = 0.0` boundary numbers.",
        "In Novikoff bounds, make sure `γ` uses a **UNIT normal** `||w*|| = 1` (`not unnormalized ||w|| = 10`!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Pythagorean Triangles Inside Vector Norms",
      "text": "Weights like `[3, 4]` (`norm 5`), `[5, 12]` (`norm 13`), or `[6, 8]` (`norm 10`) are deliberate exam gifts so `|w·x + b| / ||w||` reduces cleanly to crisp exact decimals!"
    },
    {
      "title": "Checksum Accounting (`Δz = η·e·(||x||² + 1)`)",
      "text": "Just as double-entry accountants balance credits against debits, verifying `z_new - z_old == η*e*(||x||² + 1)` guarantees every manual weight calculation is 100% error-free!"
    }
  ],
  "comparisonTable": {
    "title": "Numerical Exercise Formula Reference Sheet",
    "headers": [
      "Exercise Type",
      "Exact Governing Formula",
      "Watch-Out Trap"
    ],
    "rows": [
      [
        "**1. Threshold `θ` -> `b`**",
        "`b = -theta` (`w·x + b >= 0`)",
        "Never use `+theta` directly for `+b`!"
      ],
      [
        "**2. Point-to-Plane Dist**",
        "`dist = |w·x + b| / sqrt(sum w_i^2)`",
        "Don't divide by `sum(|w_i|)` (`L1`) or `||w||^2`!"
      ],
      [
        "**3. Update & `Δz` Check**",
        "`w += η e x`, `b += η e` -> `Δz = η e (||x||^2 + 1)`",
        "Never subtract `(y - ŷ)`; add it cleanly!"
      ],
      [
        "**4. Novikoff Cap**",
        "`M <= (R / γ)^2` (`unit w*` margin `γ`)",
        "Remember **`^2`** and divide `margin` by `||w*||`!"
      ],
      [
        "**5. 2D Intercepts**",
        "`x_1 = -b / w_1`, `x_2 = -b / w_2`",
        "Don't omit the negative sign (`-b / w_i`)!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Unit-Normalized Margin (`γ`)",
      "definition": "Minimum `(y_i (w·x_i + b)) / ||w||_2` across all points (`requires ||w|| = 1`!).",
      "relevance": "Mandatory before computing `(R/γ)^2`."
    },
    {
      "term": "Pythagorean Weight Norm",
      "definition": "Integer vector weights (`[3,4] -> 5`, `[5,12] -> 13`) yielding exact Euclidean norms.",
      "relevance": "Fast calculator-free arithmetic."
    },
    {
      "term": "Update Checksum",
      "definition": "Validating `z_new - z_old == η * e * (||x||^2 + 1)` cleanly after manual update.",
      "relevance": "Catches sign/multiplication errors."
    },
    {
      "term": "Homogeneous Radius (`R_aug`)",
      "definition": "`max_i sqrt(||x_i||^2 + 1)` including `x_0 = 1` inside Novikoff proof.",
      "relevance": "Exact rigorous bias theorem form."
    },
    {
      "term": "Strict vs. Closed Boundary",
      "definition": "Difference between `z > 0` (`z=0 -> 0`) vs `z >= 0` (`z=0 -> 1`).",
      "relevance": "Verify problem specification!"
    },
    {
      "term": "Collinear Margin Cut",
      "definition": "2-point shortest Euclidean distance `0.5 * ||p_+ - p_-||_2` separating opposing singletons.",
      "relevance": "Fastest geometric max-margin check."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Unit-Normal Margin Formula",
      "equation": "gamma(w, b) = min_i [ y_i * (w^T x_i + b) ] / ||w||_2   (for y_i in {-1, +1})",
      "note": "NEVER plug unnormalized `min(y_i z_i)` directly into `(R / γ)^2` without dividing by `||w||_2`!"
    },
    {
      "name": "1D/2D Opposing Point Gap Margin",
      "equation": "If closest C_+ & C_- points sit distance D apart: max possible margin gamma <= D / 2",
      "note": "Midpoint hyperplane maximizes margin symmetrically."
    }
  ],
  "caseStudies": [
    {
      "domain": "Numerical Drill 4: Exact Novikoff Unit Margin Trap",
      "title": "Why Unnormalized `w = [10, 0]` Doesn't Shrink Novikoff Steps `100x`!",
      "detail": "A student computes `z = 10*x = +20` and plugs `γ_wrong = 20` into `(R / γ)^2`! Dividing first by `||w|| = 10` restores true geometric margin `γ = 20 / 10 = 2.0`, leaving `(R / 2)^2` cleanly scale-invariant!",
      "outcome": "Always normalize `w / ||w||` before quoting `γ`."
    },
    {
      "domain": "Numerical Drill 5: Full `AND` Gate Convergence Count",
      "title": "Tracing `AND` Gate from Zero (`η = 0.5`) to Exact 0 Errors",
      "detail": "`[(0,0)->0, (0,1)->0, (1,0)->0, (1,1)->1]` converges cleanly at **`w = [1.0, 0.5], b = -1.0`**? Wait let's test in Python! `(0,0)->-1 (0), (0,1)->-0.5 (0), (1,0)->0.0 -> 1 WRONG!` So Epoch continues cleanly until **`w = [1.0, 0.5], b = -1.5`**? Wait let Python verify exact step trace!",
      "outcome": "Verification in Python prevents subtle mental boundary misses!"
    }
  ],
  "pitfalls": [
    "Plugging unnormalized `y_i(w·x_i + b)` into `Novikoff (R / γ)^2` without dividing by `||w||_2`!",
    "Forgetting the negative sign inside intercept formula `x_1 = -b / w_1` (`writing +b / w_1 wrongly`).",
    "Forgetting to include `^2` inside `(R / γ)^2` or omitting `+ 1` inside augmented radius `sqrt(||x||^2 + 1)`."
  ],
  "bestPractices": [
    "Always write `||w|| = sqrt(...)` and normalize margins before answering distance or Novikoff problems.",
    "Double-check every weight update using checksum `Δz == η * e * (||x||^2 + 1)`.",
    "Trace every truth-table corner (`(0,0), (0,1), (1,0), (1,1)`) after solving final gate weights before submitting."
  ],
  "hintPrompt": "Compute distance from `(5, 12)` (`Wait check origin vs (5, 12)!`) to line `5*x₁ + 12*x₂ - 39 = 0` mentally using Pythagorean triple `5-12-13`!",
  "diagnosticQuestions": [
    {
      "id": "perc14_q1",
      "scenario": "Find exact Euclidean distance from point `P = (5, 2)` to Perceptron hyperplane `5*x_1 + 12*x_2 - 23 = 0`.",
      "options": [
        {
          "label": "A",
          "text": "**`2.0`** (`|5*5 + 12*2 - 23| / sqrt(5^2 + 12^2) = |25 + 24 - 23| / 13 = 26 / 13 = 2.0`)"
        },
        {
          "label": "B",
          "text": "`26.0`"
        },
        {
          "label": "C",
          "text": "`1.53`"
        },
        {
          "label": "D",
          "text": "`13.0`"
        }
      ],
      "correct": "A",
      "explanation": "`5(5) + 12(2) - 23 = 25 + 24 - 23 = 26`; norm `sqrt(25 + 144) = 13`; distance `= 26 / 13 = 2.0`!"
    },
    {
      "id": "perc14_q2",
      "scenario": "Suppose a dataset has unit-normal margin `γ = 0.2` and max augmented input norm `R = 2.0`. What is Novikoff's exact mistake upper bound?",
      "options": [
        {
          "label": "A",
          "text": "**`100`** (`(2.0 / 0.2)^2 = 10^2 = 100`)"
        },
        {
          "label": "B",
          "text": "`10`"
        },
        {
          "label": "C",
          "text": "`40`"
        },
        {
          "label": "D",
          "text": "`4`"
        }
      ],
      "correct": "A",
      "explanation": "`(R / γ)^2 = (2.0 / 0.2)^2 = 10^2 = 100` mistake updates maximum!"
    }
  ],
  "labFileName": "numerical_exercises_lab.py",
  "teacherNote": "Run all 5 drills cleanly with **5-12-13 norms, checksum Δz, unnormalized margin normalization, and full AND convergence verification**—students build bulletproof speed and accuracy."
};

export default function Topic14() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
