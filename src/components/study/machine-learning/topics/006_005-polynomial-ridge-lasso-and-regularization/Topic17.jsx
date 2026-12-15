import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic17_files/worked_example_3_lasso_regression_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import questions from "./topic17_files/topic17_questions.js";

const topicData = {
  "topicIndex": 17,
  "title": "Worked Example 3: Lasso regression",
  "badgeCategory": "Walkthrough • Coordinate Descent Exact Pass, Soft-Threshold Zeroing & alpha_max",
  "heroSummary": "Execute **Worked Example 3** step by step by hand and in NumPy: take standardized orthogonal design `X` (`sum x_j^2 / n = 1, x_1 · x_2 = 0`), compute correlations `rho = [1.80, 0.40, -1.20]` (`feat 2 has weak correlation!`), find exact **`alpha_max = 1.80`**, trace Coordinate Descent updates cleanly at **`alpha = 0.60`**, and watch Feature 2 snap strictly to **`0.000`**!",
  "kpis": [
    {
      "label": "Correlations ρ",
      "value": "[1.8, 0.4, -1.2]",
      "sub": "Standardized orthogonal cols"
    },
    {
      "label": "All-Zero α_max",
      "value": "1.80",
      "sub": "max |ρ_j| cuts all to 0.0"
    },
    {
      "label": "Penalty α",
      "value": "0.60",
      "sub": "Snaps |0.40| <= 0.60 to ZERO!"
    },
    {
      "label": "Exact Lasso w",
      "value": "[1.20, 0.00, -0.60]",
      "sub": "Converges in 1 pass (ortho!)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Lasso Evaluation via 1D Soft-Thresholding (`α = 0.60`)",
      "body": "Assume `n = 4` centered orthogonal features (`col_j^T col_j / 4 = 1.0`, `col_i^T col_j = 0`): correlations **`rho = (X^T y_c) / 4 = [+1.80, +0.40, -1.20]`** (`unpenalized OLS = [1.80, 0.40, -1.20]`). Applying `Lasso` at **`alpha = 0.60`**: apply **`w_j = sign(rho_j) * max(0, |rho_j| - alpha)`** cleanly to each coordinate -> **`w_1 = +1.80 - 0.60 = +1.20`**, **`w_2 = max(0, 0.40 - 0.60) = 0.000 EXACT!`**, **`w_3 = -(1.20 - 0.60) = -0.60`**!",
      "bulletPoints": [
        "Notice **`alpha_max = max(|1.80|, |0.40|, |-1.20|) = 1.80`** (`any alpha >= 1.80 sets ALL 3 weights to 0.0`).",
        "Because columns are orthogonal (`X^T X = n I`), **1 single pass** of Coordinate Descent solves exact global optimum!",
        "Verify KKT optimality: on `w_2 = 0.0`, gradient magnitude `|-rho_2| = 0.40 <= 0.60`; on `w_1 = +1.20`, gradient `+alpha = +0.60`; on `w_3 = -0.60`, gradient `-alpha = -0.60`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Now Trace Non-Orthogonal Coordinate Descent (`Correlated Features x_1 · x_2 != 0`)!",
      "body": "Wait: What happens when predictors `x_1` and `x_2` **ARE correlated** (`not orthogonal`)? Setting `w_2 = 0` inside Cycle 1 uses stale `w_1 = 0`, then once `w_1` jumps to `+1.2`, updating `w_2` checks **partial residual `r_{-2} = y_c - x_1 * w_1`!** Because `w_1` soaked up shared correlation, `rho_2` drops sharply—causing Coordinate Descent to cycle until every coordinate satisfies exact KKT simultaneously!",
      "bulletPoints": [
        "Orthogonal (`X^T X = n I`): exact solution in **1 sweep** (`independent coordinates!`).",
        "Correlated (`x_1 · x_2 != 0`): partial residual subtracts rival's contribution dynamically across `5–50` Coordinate Descent sweeps!",
        "Explains BOTH exact zeroing on orthogonal exams AND cyclic partial-residual coupling in real data."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Checking KKT Subgradient Optimality on Any Hand Solution",
      "body": "How can you verify 100% mathematically that a candidate Lasso vector `w*` (`from Coordinate Descent`) truly minimizes `(1/2n) ||y_c - X w||^2 + α sum |w_j|`? Compute residual gradient **`g = X^T (X w* - y_c) / n`**: (1) For every **`w_j* > 0`**, MUST satisfy **`g_j == -alpha`**; (2) For **`w_j* < 0`**, MUST satisfy **`g_j == +alpha`**; (3) For **`w_j* == 0.0`**, MUST satisfy **`|g_j| <= alpha`**!",
      "bulletPoints": [
        "Notice signs carefully (`if gradient of data loss is +X^T(Xw - y)/n, adding subgrad α*sign(w) = 0 -> g_j = -α*sign(w_j)!`).",
        "So positive `w_1 > 0` requires `g_1 = -0.60`; negative `w_3 < 0` requires `g_3 = +0.60`; zero `w_2 == 0` requires `-0.60 <= g_2 <= +0.60`!",
        "Universal exact optimality certificate across BOTH orthogonal AND correlated matrices!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Tracing Exact Breakpoints Along the Penalty Sweep (`0.0 -> 0.4 -> 1.2 -> 1.8`)",
      "body": "Starting from `α = 1.80` (`0 active`) and lowering `α`: **`1.20 < α < 1.80` (`1 active: x_1 only!`)**; **`0.40 < α < 1.20` (`2 active: x_1, x_3!`)**; **`α < 0.40` (`all 3 active!`)**. Every breakpoint matches exact feature entry correlation cleanly!",
      "bulletPoints": [
        "Compare Ridge at `λ = 0.60 * n` on exact same orthogonal correlations: Ridge yields `[1.125, 0.250, -0.750]` (`still holds weak x_2 = +0.250 != 0!`).",
        "Lasso cleanly removed `x_2` (`0.000`), keeping the sparse subset `[x_1, x_3]`!",
        "Intercept stays unpenalized cleanly (`b = mean(y)`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Height Gate Turning Away Anyone Under `0.60m` (`Soft-Thresholding`)",
      "text": "At gate bar `α = 0.60`: `w₁ (+1.80)` clears cleanly shrinking to `+1.20`; `w₃ (-1.20)` clears on negative side shrinking to `-0.60`; short `w₂ (+0.40)` can't jump `0.60` and gets dropped straight to `0.000`!"
    },
    {
      "title": "Partial Residual Sharing (`You First, Then See What's Left for Me`)",
      "text": "When `x₁` and `x₂` correlate in Coordinate Descent, `x₁` claims correlation first—leaving strictly the **leftover unexplained residual `r_{-2}`** for `x₂` to fight over on the next coordinate pass!"
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 3 Lasso Path Across Thresholds vs. Ridge (`ρ = [1.80, 0.40, -1.20]`)",
    "headers": [
      "Penalty Strength",
      "`w₁` (`ρ=+1.8`)",
      "`w₂` (`ρ=+0.4`)",
      "`w₃` (`ρ=-1.2`)",
      "Active Features Kept"
    ],
    "rows": [
      [
        "OLS (`α = 0.0`)",
        "`+1.80`",
        "`+0.40`",
        "`-1.20`",
        "**`3/3`**"
      ],
      [
        "Lasso **`α = 0.20`**",
        "`+1.60`",
        "`+0.20`",
        "`-1.00`",
        "**`3/3`** (`weak w₂ barely survives`)"
      ],
      [
        "Lasso **`α = 0.60`**",
        "`+1.20`",
        "**`0.000`** (Killed!)",
        "`-0.60`",
        "**`2/3`** (`feature 2 pruned!`)"
      ],
      [
        "Lasso **`α = 1.40`**",
        "`+0.40`",
        "**`0.000`**",
        "**`0.000`**",
        "**`1/3`** (`only strongest x₁`)"
      ],
      [
        "Lasso **`α >= 1.80`**",
        "**`0.000`**",
        "**`0.000`**",
        "**`0.000`**",
        "**`0/3`** (`alpha_max cutoff!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Orthogonal Basis Design",
      "definition": "`X^T X = n I` (`Hadamard / ±1 orthogonal design`) decouples Coordinate Descent into exact closed 1-pass solves!",
      "relevance": "Makes exact hand Lasso crystal clear."
    },
    {
      "term": "Partial Residual (`r_{-j}`)",
      "definition": "`y_c - sum_{k != j} x_k w_k` — unexplained target residual remaining strictly for feature `j`.",
      "relevance": "Drives cyclic Coordinate Descent."
    },
    {
      "term": "KKT Sign Equality",
      "definition": "`g_j = -α * sign(w_j)` for non-zeros and `|g_j| <= α` for exact zeros cleanly.",
      "relevance": "Exact optimality certificate."
    },
    {
      "term": "Hadamard Matrix",
      "definition": "Orthogonal `±1` design matrix (`e.g. 4x4 Walsh patterns`) giving exact `X^T X = 4 I_4`.",
      "relevance": "Generates real orthogonal test data!"
    },
    {
      "term": "Entry Breakpoint",
      "definition": "Critical penalty `alpha` at which a variable transitions cleanly from `0.0` into non-zero active set.",
      "relevance": "Defines piecewise linear Lasso paths."
    },
    {
      "term": "Shrinkage Differential",
      "definition": "`|w_OLS - w_Lasso| == alpha` identically across every surviving orthogonal feature (`whereas Ridge shrinks proportionally!`).",
      "relevance": "Distinguishes additive vs multiplicative shrinkage."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Exact Worked Example 3 Hadamard Orthogonal Matrix",
      "equation": "X = [[1,1,1], [1,-1,-1], [-1,1,-1], [-1,-1,1]]   ==>   X^T X = 4 * I_3,  mean(cols) = 0",
      "note": "Constructing real targets `y_c = X @ [1.8, 0.4, -1.2]` guarantees exact orthogonal correlations `[1.8, 0.4, -1.2]`!"
    },
    {
      "name": "Lasso KKT Optimality Certificate (`Data Grad g = X^T(Xw - y_c)/n`)",
      "equation": "w_j > 0 => g_j = -alpha   |   w_j < 0 => g_j = +alpha   |   w_j == 0 => |g_j| <= alpha",
      "note": "Check `[1.2, 0.0, -0.6]` on `α = 0.6`: `g = [(1.2-1.8), (0-0.4), (-0.6+1.2)] = [-0.6, -0.4, +0.6]` — **100% Exact KKT!**"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact 4×3 Hadamard Matrix Construction (`Zero-Mean Orthogonal Columns`)",
      "title": "Testing Hand Calculations Directly on Real NumPy Matrix `[1,1,1] ... [-1,-1,1]`",
      "detail": "Notice every column of `X_had` has exact `2` ones and `2` minus-ones (`mean = 0.0, std = 1.0`) AND pairwise dot products equal `0.0`! Running full Coordinate Descent recovers `[1.20, 0.00, -0.60]` identically on Sweep 1!",
      "outcome": "Zero mismatch between paper Soft-Thresholding and full matrix Coordinate Descent."
    },
    {
      "domain": "Coupled Correlated Sweep (`x_1 · x_2 = +0.5 n`) Trace",
      "title": "Watching Non-Orthogonal Coordinate Descent Converge in ~6 Sweeps",
      "detail": "Adding nonzero dot `x_1 · x_2 = 0.5 n` changes Sweep 1 from `[1.2, 0.0, -0.6]` smoothly across Cycles `1 -> 2 -> 6` until `max|g_zeros| <= α` KKT equilibrium holds globally!",
      "outcome": "Illustrates exact transition from orthogonal 1-step to coupled iterative Coordinate Descent."
    }
  ],
  "pitfalls": [
    "Thinking Lasso's exact solution ALWAYS drops correlations symmetrically in 1 pass even when features correlate (`1 pass holds ONLY when X^T X = n I orthogonal!`).",
    "Forgetting to negate sign inside KKT check (`d/dw (0.5*(w-1.8)^2 + 0.6|w|) = (w - 1.8) + 0.6*sign(w) = 0 -> w - 1.8 = -0.6`, NOT `+0.6`!).",
    "Comparing `α = 0.60` without checking whether data variance/sum was divided by `n` (`Lasso uses (1/2n)*SSE, NOT unnormalized SSE!`)."
  ],
  "bestPractices": [
    "Always check KKT conditions **`g_active == -α * sign(w)` & `|g_zero| <= α`** right after running a Coordinate Descent pass!",
    "Use `SoftThreshold(rho_j, α)` cleanly on orthogonal problems and cyclic partial residuals `r_{-j}` on correlated tables.",
    "Double-check `alpha_max = max |X_j^T y_c| / n` to set natural upper limits for any sweep."
  ],
  "hintPrompt": "Check **KKT check on `w_3 = -0.60`** (`negative weight!`) at `α = 0.60`: `g_3 = (-0.60) - (-1.20) = +0.60 == +α`! Verify why negative weight carries `+α` gradient balance cleanly.",
  "diagnosticQuestions": [
    {
      "id": "reg17_q1",
      "scenario": "Continuing Worked Example 3 (`orthogonal standardized rho = [1.80, 0.40, -1.20]`), if you raise Lasso penalty from `α = 0.60` up to **`α = 1.30`**, what exact weights survive?",
      "options": [
        {
          "label": "A",
          "text": "**`[+0.50, 0.00, 0.00]`** (`since |0.40| <= 1.30 AND |-1.20| <= 1.30 both drop to 0.0, leaving 1.80 - 1.30 = +0.50!`)"
        },
        {
          "label": "B",
          "text": "`[+0.50, 0.00, +0.10]`"
        },
        {
          "label": "C",
          "text": "`[+1.80, 0.00, 0.00]`"
        },
        {
          "label": "D",
          "text": "`[0.00, 0.00, 0.00]`"
        }
      ],
      "correct": "A",
      "explanation": "Soft-thresholding kills BOTH `0.40` and `-1.20` (`<= 1.30`), shifting `+1.80` down cleanly to `1.80 - 1.30 = +0.50`."
    },
    {
      "id": "reg17_q2",
      "scenario": "If you check KKT optimality on a correlated Lasso solution `w` at `α = 0.5` and find feature 4 has `w_4 == 0.0` yet gradient `|g_4| = 0.72 > 0.50`, what does that mean?",
      "options": [
        {
          "label": "A",
          "text": "Coordinate Descent has NOT converged yet—feature 4 violates `|g_4| <= 0.50` and will wake up non-zero cleanly on the next sweep!"
        },
        {
          "label": "B",
          "text": "Feature 4 is permanently locked at zero forever"
        },
        {
          "label": "C",
          "text": "Alpha automatically doubles to `1.0`"
        },
        {
          "label": "D",
          "text": "Lasso became strictly non-convex"
        }
      ],
      "correct": "A",
      "explanation": "Violating `|g_j| <= α` means `w_j = 0` isn't optimal—Coordinate Descent wakes `w_j` up immediately to reduce loss!"
    }
  ],
  "labFileName": "worked_example_3_lasso_regression_lab.py",
  "teacherNote": "Using the **4×3 Hadamard ±1 Matrix** turns Worked Example 3 from abstract algebra into an exact concrete NumPy run whose Coordinate Descent converges in 1 sweep AND validates every KKT inequality down to `1e-15`!"
};

export default function Topic17() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
