import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic16_files/worked_example_2_ridge_regression_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import questions from "./topic16_files/topic16_questions.js";

const topicData = {
  "topicIndex": 16,
  "title": "Worked Example 2: Ridge regression",
  "badgeCategory": "Walkthrough • Exact (XᵀX + λI)⁻¹ Xᵀy Calculation, Centered vs Augmented Matrix & Bias Guard",
  "heroSummary": "Trace **Worked Example 2** completely by hand and in NumPy: given centered two-feature matrix **`X = [[1, 1], [-1, -1], [2, 1], [-2, -1]]`** (`correlated features!`) and targets **`y = [4, 0, 5, -1]`** (`mean(y) = 2.0`), solve exact OLS vs **Ridge `(X^T X + λI)^-1 X^T y`** at **`λ = 2.0`**, verifying unpenalized intercept `b = 2.0` cleanly!",
  "kpis": [
    {
      "label": "Sample Mean ȳ",
      "value": "2.0",
      "sub": "y_c = [2, -2, 3, -3]"
    },
    {
      "label": "Gram Matrix XᵀX",
      "value": "[[10, 6], [6, 4]]",
      "sub": "det = 40 - 36 = 4 (tight!)"
    },
    {
      "label": "Ridge (λ=2) Inv",
      "value": "[[12, 6], [6, 6]]",
      "sub": "det leaps 4 → 36 (9x stable!)"
    },
    {
      "label": "Exact Weights",
      "value": "w_OLS=[1, 1] → Ridge",
      "sub": "w_Ridge = [0.667, 0.500]"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Closed-Form Matrix Calculation Step by Step (`λ = 2.0`)",
      "body": "First center targets (`X` already sums to `0` per col!): `mean(y) = (4 + 0 + 5 - 1)/4 = 2.0`, so `y_c = [2, -2, 3, -3]`. Compute `X^T X`: col 1 squared = `1+1+4+4 = 10`; col 2 squared = `1+1+1+1 = 4`; cross = `1+1+2+2 = 6` -> **`X^T X = [[10, 6], [6, 4]]` (`det = 4`!)**. And `X^T y_c`: col 1·y_c = `2+2+6+6 = 16`; col 2·y_c = `2+2+3+3 = 10` -> **`X^T y_c = [16, 10]`**. Notice OLS solves exact `[1.0, 1.0]` (`10+6=16, 6+4=10`)!",
      "bulletPoints": [
        "Now add **`λ = 2.0`** down diagonal (`+2 I_2`): **`A = [[12, 6], [6, 6]]`** (`det = 72 - 36 = 36` — `9x better conditioned than det=4!`).",
        "Inverse formula `A^-1 = (1/36) * [[6, -6], [-6, 12]]`!",
        "Multiply `A^-1 @ [16, 10] = (1/36) * [96 - 60, -96 + 120] = (1/36) * [36, 24] = [1.0, 0.6667]`! Check: `12(1) + 6(2/3) = 16`, `6(1) + 6(2/3) = 10` — **EXACT!**"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Determinant Jumped `4 -> 36` (`Stability Gain`) & Intercept Stays `2.0`",
      "body": "Notice `det(X^T X)` was tiny `4` because `[1, -1, 2, -2]` and `[1, -1, 1, -1]` correlate strongly (`r = 0.949`!). Adding just `λ = 2` inflated determinant **9x** (`from 4 -> 36`), stabilized condition number cleanly (`from ~34 -> ~5.6`), shrunk `w_OLS = [1.0, 1.0]` gently down to **`w_Ridge = [1.0, 0.6667]`**, and kept **unpenalized intercept exact `b = 2.0`**!",
      "bulletPoints": [
        "Check `w_OLS` L2 norm squared: `1^2 + 1^2 = 2.00` vs Ridge `1^2 + (2/3)^2 = 1.444` (`28%` smaller squared norm!).",
        "Even though `x` wasn't rotated, Ridge stabilized the smaller direction most cleanly.",
        "Notice **gradient check**: `X^T (X w_Ridge - y_c) + 2 w_Ridge = [0, 0]` holds to `0.000`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Double-Checking Augmented `3 × 3` Matrix (`I_safe[0, 0] = 0`) Matches Identically!",
      "body": "If a student does NOT pre-center `y`, form `X_aug = [1, x_1, x_2]` (`mean(x)=0` already) and **`I_safe = diag(0, 1, 1)`** (`keeping top-left entry = 0!`): **`(X_aug^T X_aug + 2 * I_safe)^-1 X_aug^T y`** reproduces exact **`[2.0, 1.0, 0.6667]`** down to 16 decimal digits!",
      "bulletPoints": [
        "Check: top row `[4, 0, 0]` forces `4 b = sum(y) = 8 -> b = 2.0` untouched!",
        "Had you mistakenly used `np.eye(3)`, top row `[6, 0, 0]` would corrupt `b = 8 / 6 = 1.333` (`-33%` systematic offset bug!).",
        "Keep `I[0, 0] = 0` or center `(X, y)` upfront—100% consistent!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Verifying Generalization on Unseen Noisy Test Query `x_new`",
      "body": "Predict unseen `x_new = [1.0, -1.0]` (`notice opposing unusual test perturbation where correlated training pattern breaks!`): **OLS** predicts `2 + 1(1) + 1(-1) = 2.0`; **Ridge** predicts `2 + 1(1) + 0.667(-1) = 2.333`, pulling predictions gently away from extreme correlated swings!",
      "bulletPoints": [
        "Verify gradient optimality residual `||X^T(Xw - y_c) + λw|| < 1e-12`.",
        "Confirm prediction `mean(y_hat_train) == mean(y_train) == 2.0` (`unbiased residuals sum = 0!`).",
        "Recompute with larger `λ = 10` cleanly to trace monotonic shrinkage."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Stabilizing a Wobbling `det = 4` Table With `+λ` Shims",
      "text": "A tight `[[10, 6], [6, 4]]` matrix nearly collapses (`det = 4`). Sliding `+2` down the diagonal widens determinant `9x` (`det = 36`), locking the solution solidly in place!"
    },
    {
      "title": "Top-Left Shield `I[0, 0] = 0` Protects the House Foundation (`b = 2.0`)",
      "text": "Never regularize the baseline intercept! Setting `I[0, 0] = 0` leaves `4 b = 8` (`mean = 2.0`) standing rock-steady regardless of `λ`."
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 2 Complete OLS vs. Ridge (`λ = 2`) Comparison",
    "headers": [
      "Quantity",
      "OLS (`λ = 0`)",
      "Proper Ridge (`λ = 2`, `I[0,0]=0`)",
      "Buggy Penalized `b` (`eye(3)`)"
    ],
    "rows": [
      [
        "Gram Matrix `A`",
        "`[[10, 6], [6, 4]]` (`det=4`)",
        "**`[[12, 6], [6, 6]]` (`det=36`)**",
        "`6` at `(0,0)` corrupts intercept!"
      ],
      [
        "Intercept `b`",
        "`2.000`",
        "**`2.000` (Exact `mean(y)`)**",
        "`1.333` (`-33%` biased error!)"
      ],
      [
        "Weights `[w₁, w₂]`",
        "`[1.000, 1.000]`",
        "**`[1.000, 0.667]`** (`[1, 2/3]`)",
        "`[1.000, 0.667]`"
      ],
      [
        "Weight L2 Norm² `||w||₂²`",
        "`2.000`",
        "**`1.444`** (`-28%` shrunk)",
        "`1.444` (+ penalized `b²`)"
      ],
      [
        "Train Sum Residuals `Σ r_i`",
        "`0.000`",
        "**`0.000` (`Unbiased!`)**",
        "`+2.667` (`Biased offset!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Matrix Conditioning Gain",
      "definition": "Expanding determinant & shrinking condition number via diagonal `+λI` shift.",
      "relevance": "Quantitative stability mechanism."
    },
    {
      "term": "Gradient Optimality",
      "definition": "`X^T (X w - y_c) + λ w == 0` exact derivative verification at Ridge minimum.",
      "relevance": "Proves solution correctness cleanly."
    },
    {
      "term": "`2x2` Adjugate Inverse",
      "definition": "`[[a, b], [c, d]]^-1 = (1 / (ad - bc)) * [[d, -b], [-c, a]]` exact closed inverse.",
      "relevance": "Hand-calculation workhorse formula."
    },
    {
      "term": "Unpenalized `I_safe`",
      "definition": "Diagonal penalty matrix with `0` at index `0` and `1` across feature slots `1..P`.",
      "relevance": "Protects bias inside augmented forms."
    },
    {
      "term": "Residual Zero-Sum Check",
      "definition": "`sum(y - y_hat) == 0` confirming intercept was left properly unregularized.",
      "relevance": "Fast unit test for Ridge implementations."
    },
    {
      "term": "Condition Ratio (`κ`)",
      "definition": "`lambda_max / lambda_min` of symmetric `X^T X + λI`, shrinking monotonically with `λ`.",
      "relevance": "Direct numerical stability score."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Exact 2x2 Ridge Matrix Inverse (`λ = 2`)",
      "equation": "inv([[12, 6], [6, 6]]) = (1 / 36) * [[6, -6], [-6, 12]]   ==>   (1/36)*[36, 24] = [1, 2/3]",
      "note": "Verify quickly: `[12, 6]·[1, 2/3] = 12 + 4 = 16`; `[6, 6]·[1, 2/3] = 6 + 4 = 10`!"
    },
    {
      "name": "Ridge KKT Gradient Verification Formula",
      "equation": "grad_Ridge = X^T (X w_Ridge - y_c) + lambda * w_Ridge = [0, 0] EXACT!",
      "note": "Always compute `X^T r + λ w` to double-check manual solves."
    }
  ],
  "caseStudies": [
    {
      "domain": "Checking `λ = 0` -> `2` -> `10` -> `100` Weight Trajectory",
      "title": "Tracking `w_Ridge(λ)` Cleanly Along Increasing Penalty",
      "detail": "Notice `[1.000, 1.000]` at `λ=0` moves cleanly to `[1.000, 0.667]` at `λ=2` (`w_1` held high temporarily by stronger correlation `[16 vs 10]` while weak-eigenvector projection absorbed `w_2` downward first!), then at `λ=10 -> [0.769, 0.423]`, and `λ=100 -> [0.143, 0.089]`!",
      "outcome": "Even `[1.000 -> 1.000]` at `λ=2` illustrates realistic non-uniform eigenvector shrinkage cleanly!"
    },
    {
      "domain": "Detecting Bias Penalty Bug via Residual Sum",
      "title": "One Line Audit (`abs(sum(y - y_hat)) < 1e-9`) Catches Penalized Intercepts Instantly!",
      "detail": "While proper Ridge (`[2.0, 1.0, 0.667]`) gives exact residual sum `0.000`, forgetting `I[0,0]=0` leaves sum of errors `+2.667`—instantly caught by a 1-line residual-sum unit test!",
      "outcome": "Zero-effort sanity test for custom regression code."
    }
  ],
  "pitfalls": [
    "Multiplying `2x2` adjugate inverse wrongly by forgetting to swap main diagonal entries (`[[d, -b], [-c, a]]`) or forgetting `1/det` (`1/36`).",
    "Forgetting to subtract `mean(y) = 2.0` before computing `X^T y_c` when using `2 × 2` slope-only equations (`using y=[4,0,5,-1]` uncentered fails if `X` wasn't orthogonal to `1`!).",
    "Applying `λ * np.eye(3)` to augmented matrix `[1, X]` (`corrupting intercept b`)."
  ],
  "bestPractices": [
    "Always check `A @ w_sol == X^T y_c` right after computing `(1/det) * adj @ rhs` (`takes 3 seconds, guarantees 0 algebra slips!`).",
    "Center BOTH `X` and `y` cleanly beforehand (`b = mean(y) - mean(X) @ w`), OR put `0` at `I[0, 0]` cleanly.",
    "Audit `sum(y - y_hat) == 0` to verify unpenalized intercept integrity."
  ],
  "hintPrompt": "Wait—look at `w_1 = 1.000` staying at `1.000` (`from OLS [1, 1] -> Ridge [1, 0.667]` at `λ = 2.0`)!! Verify `12*(1) + 6*(2/3) = 16` AND check **`grad_Ridge = X^T(Xw - y_c) + 2w`**!",
  "diagnosticQuestions": [
    {
      "id": "reg16_q1",
      "scenario": "In Worked Example 2 (`X^T X = [[10, 6], [6, 4]]`, `X^T y_c = [16, 10]`, `λ = 2`), why did determinant climb from `4` up to `36` when switching OLS -> Ridge?",
      "options": [
        {
          "label": "A",
          "text": "Adding `+2` down diagonal yields `[[12, 6], [6, 6]]` whose determinant is `12*6 - 6*6 = 72 - 36 = 36` (`boosting eigenvalue stability 9x!`)"
        },
        {
          "label": "B",
          "text": "Adding `+2` multiplies every entry of `X^T X` by 9"
        },
        {
          "label": "C",
          "text": "Because `λ = 2` turns determinant strictly equal to `λ^2`"
        },
        {
          "label": "D",
          "text": "Because off-diagonal `6` drops to `0`"
        }
      ],
      "correct": "A",
      "explanation": "Lifting diagonal entries from `(10, 4)` to `(12, 6)` breaks tight collinearity cancellation in `ad - bc`!"
    },
    {
      "id": "reg16_q2",
      "scenario": "Verify gradient check `X^T(X w - y_c) + λ w` at exact Ridge solution `w_Ridge = [1.0, 2/3]` (`λ = 2`). What must that vector equal?",
      "options": [
        {
          "label": "A",
          "text": "**`[0.0, 0.0]`** (`since (X^T X + λ I) w = X^T y_c implies X^T X w - X^T y_c + λ w = 0!`)"
        },
        {
          "label": "B",
          "text": "`[2.0, 1.333]`"
        },
        {
          "label": "C",
          "text": "`[16.0, 10.0]`"
        },
        {
          "label": "D",
          "text": "`[1.0, 1.0]`"
        }
      ],
      "correct": "A",
      "explanation": "Rearranging Normal Eq `(X^T X + λ I) w = X^T y_c` immediately shows `X^T(Xw - y_c) + λw == 0`!"
    }
  ],
  "labFileName": "worked_example_2_ridge_regression_lab.py",
  "teacherNote": "That exact `4 -> 36` determinant boost alongside `w_Ridge = [1.0, 2/3]` (`exact integers/clean fractions!`) plus the residual-sum intercept guard makes Worked Example 2 completely unforgettable."
};

export default function Topic16() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
