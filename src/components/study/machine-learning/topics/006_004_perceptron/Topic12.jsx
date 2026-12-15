import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic12_files/worked_example_1_perceptron_classification_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const topicData = {
  "topicIndex": 12,
  "title": "Worked Example 1: Perceptron classification",
  "badgeCategory": "Walkthrough • Step-by-Step Inference Table: z = Σ(wᵢxᵢ) + b, Boundary & Prediction",
  "heroSummary": "Execute **Worked Example 1** step by step by hand and in NumPy: given trained parameters **`w = [0.6, -0.8, 0.5], b = -0.3`**, compute each weighted term `w_i x_i`, verify exact sum `z = w·x + b`, apply Heaviside (`{0, 1}`) & Bipolar (`{-1, +1}`) steps, and calculate exact Euclidean margin distance `|z| / ||w||_2`!",
  "kpis": [
    {
      "label": "Given Weights",
      "value": "[0.6, -0.8, 0.5]",
      "sub": "3 tabular input features"
    },
    {
      "label": "Given Bias",
      "value": "b = -0.3",
      "sub": "Threshold theta = +0.3"
    },
    {
      "label": "Norm ||w||₂",
      "value": "sqrt(1.25) = 1.118",
      "sub": "0.36 + 0.64 + 0.25 = 1.25"
    },
    {
      "label": "Verification",
      "value": "4 Test Vectors",
      "sub": "Positive, Negative, Zero-Hit, Scale"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Setup: Complete Inference Audit Across 4 Test Samples",
      "body": "Given fixed trained Perceptron weights **`w = [0.6, -0.8, 0.5]`** and **`b = -0.3`** (`Notice ||w||_2^2 = 0.6^2 + (-0.8)^2 + 0.5^2 = 0.36 + 0.64 + 0.25 = 1.25`, `||w||_2 = 1.118`), let's classify four unseen samples `S1 = [2.0, 0.5, 1.0]`, `S2 = [1.0, 2.0, 1.0]`, `S3 = [1.0, 1.0, 1.0]`, and `S4 = [0.0, 0.0, 0.0]`.",
      "bulletPoints": [
        "S1: `0.6(2.0) + (-0.8)(0.5) + 0.5(1.0) - 0.3 = 1.2 - 0.4 + 0.5 - 0.3 = +1.0 >= 0` -> **Class 1 (`+1`)**!",
        "S2: `0.6(1.0) + (-0.8)(2.0) + 0.5(1.0) - 0.3 = 0.6 - 1.6 + 0.5 - 0.3 = -0.8 < 0` -> **Class 0 (`-1`)**!",
        "S3: `0.6(1.0) + (-0.8)(1.0) + 0.5(1.0) - 0.3 = 0.6 - 0.8 + 0.5 - 0.3 = 0.0 >= 0` -> **Exact Boundary Hit -> Class 1 (`+1`)**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Showing Every Intermediate Product Prevents Exam Sign Errors",
      "body": "Writing out **Term-by-Term (`w_1 x_1`, `w_2 x_2`, `w_3 x_3`, `+ b`)** makes opposing negative terms (`like -0.8 * 0.5 = -0.4`) crystal clear and separates arithmetic mistakes cleanly from activation sign rules (`>= 0`).",
      "bulletPoints": [
        "Always keep track of bias sign (`+ (-0.3)`, NOT `- (-0.3)`!).",
        "Double-check boundary ties (`S3` evaluating strictly to `0.0 -> 1` under closed `z >= 0`).",
        "Remember `S4 = [0, 0, 0]` always predicts directly from `sign(b) = sign(-0.3) -> 0`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Computing Euclidean Distance Confidence for Each Sample",
      "body": "Raw score `z(S1) = +1.0` tells side (`1`), while dividing by **`||w||_2 = sqrt(1.25) = 1.1180`** gives real perpendicular boundary distance: **`d(S1) = +1.0 / 1.1180 = +0.894 units`**, `d(S2) = -0.8 / 1.1180 = -0.716 units`, `d(S3) = 0.0 units`!",
      "bulletPoints": [
        "S3 sits literally `0.000` units flush on the hyperplane!",
        "S1 lies `0.894` units safely inside the positive half-space (`higher margin than S2's 0.716`).",
        "Matrix batch computation runs identically across all 4 rows at once: `Z = X @ w + b`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Applying Inference Verification in Real Pipelines",
      "body": "Run this identical manual sanity check whenever deploying exported neural weights (`coef_`, `intercept_`) from Python into embedded C/SQL/edge inference engines to guarantee zero column-order or bias-sign bugs!",
      "bulletPoints": [
        "Verify feature column order matches training vector `[x1, x2, x3]` identically.",
        "Cross-check boundary ties (`z == 0`) match your downstream rule (`>= 0` vs `> 0`).",
        "Assert shape equivalence between scalar dot loop and vectorized `X @ w + b`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Grocery Checkout Ledger (`Qty × Price + Coupon Offset`)",
      "text": "Compute `w_1 x_1 + w_2 x_2 + w_3 x_3` cleanly line-by-line just like receipt items, add bias `-0.3` as a coupon deduction, and check whether final balance `z` reaches `0`!"
    },
    {
      "title": "Exact Plumb Line from Point to Wall",
      "text": "After finding receipt net `z`, dividing by ruler norm `||w||` converts arbitrary currency units cleanly into actual **perpendicular distance** from the separating wall."
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 1 Complete Trace Table (`w=[0.6, -0.8, 0.5], b=-0.3`)",
    "headers": [
      "Sample ID",
      "Input `[x₁, x₂, x₃]`",
      "Products `[wᵢxᵢ] + b`",
      "Net Score `z`",
      "Step `{0,1}` / Bip",
      "Signed Dist `z / ||w||`"
    ],
    "rows": [
      [
        "**S1**",
        "`[2.0, 0.5, 1.0]`",
        "`1.2 - 0.4 + 0.5 - 0.3`",
        "**`+1.0`**",
        "`1` / `+1`",
        "`+0.894`"
      ],
      [
        "**S2**",
        "`[1.0, 2.0, 1.0]`",
        "`0.6 - 1.6 + 0.5 - 0.3`",
        "**`-0.8`**",
        "`0` / `-1`",
        "`-0.716`"
      ],
      [
        "**S3**",
        "`[1.0, 1.0, 1.0]`",
        "`0.6 - 0.8 + 0.5 - 0.3`",
        "**`0.0`** (Hit!)",
        "`1` / `+1`",
        "`0.000`"
      ],
      [
        "**S4**",
        "`[0.0, 0.0, 0.0]`",
        "`0.0 + 0.0 + 0.0 - 0.3`",
        "**`-0.3`**",
        "`0` / `-1`",
        "`-0.268`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Forward Pass",
      "definition": "Computing pre-activation `z = w·x + b` followed by activation `ŷ = φ(z)` cleanly.",
      "relevance": "Inference step of Perceptron."
    },
    {
      "term": "Term-by-Term Accumulation",
      "definition": "Evaluating each `w_i * x_i` explicitly before summing with bias `b`.",
      "relevance": "Stops sign bugs in hand calculations."
    },
    {
      "term": "Weight L2 Norm (`||w||`)",
      "definition": "Euclidean vector length `sqrt(sum w_i^2)` normalizing raw logit `z` into distance.",
      "relevance": "True geometric margin scale."
    },
    {
      "term": "Exact Hyperplane Hit",
      "definition": "Coordinate yielding `z = 0.0` (`sits flush on separating plane`).",
      "relevance": "Evaluates closed step tie convention."
    },
    {
      "term": "Origin Score (`z(0)`) ",
      "definition": "Output score at all-zero input vector, strictly equal to bias `b`.",
      "relevance": "Fast sanity check on sign of `b`."
    },
    {
      "term": "Batch Dot (`X @ w + b`)",
      "definition": "Vectorized NumPy matrix-vector product computing predictions for all rows simultaneously.",
      "relevance": "Fast production inference."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Batch Vectorized Perceptron Inference",
      "equation": "Z = X @ w + b   |   y_hat_01 = (Z >= 0.0).astype(int)   |   dist = Z / sqrt(sum(w^2))",
      "note": "Single vectorized pass over matrix `X` of shape `(m x d)`."
    },
    {
      "name": "Homogeneous Matrix Equivalence",
      "equation": "w_aug = [b, 0.6, -0.8, 0.5]  dot  [1, x1, x2, x3] == Z",
      "note": "Checking `w_aug @ X_aug.T == X @ w + b` proves consistency."
    }
  ],
  "caseStudies": [
    {
      "domain": "S3 Exact Boundary Point Perturbation",
      "title": "Why `z = 0.0` Flip-Flops on Microscopic Float Jitter",
      "detail": "Notice `S3 = [1, 1, 1]` hits `z = 0.000`. Subtracting even `1e-6` from `x1` flips `S3` cleanly from `1` down to `0`—illustrating zero margin stability on exact boundary touches!",
      "outcome": "Zero-margin points are maximally brittle to sensor noise."
    },
    {
      "domain": "Inhibitory Override Seen in S2",
      "title": "Negative Feature Weight `-0.8` Flips Prediction Despite Active Positive Signals",
      "detail": "Even though `x1` and `x3` contribute `+1.1` total positive drive, high `x2 = 2.0` multiplied by `-0.8` subtracts `-1.6`, tipping net score negative (`-0.8 -> Class 0`).",
      "outcome": "Transparent additive audit trail for stakeholder explainability."
    }
  ],
  "pitfalls": [
    "Subtracting bias `b` instead of adding it (`computing w·x - (-0.3) = +0.3` wrongly!). Always write `+ (-0.3)` explicitly unless using threshold notation `>= theta`.",
    "Dividing raw `z` by sum of weights `(0.6 - 0.8 + 0.5 = 0.3)` instead of **Euclidean norm `sqrt(sum(w_i^2))`** when finding geometric distance!",
    "Forgetting `S3` (`z = 0.0`) counts as **`1`** under closed step convention `z >= 0`."
  ],
  "bestPractices": [
    "Always build a neat tabular column layout: `[x_i | w_i x_i | + b -> z | step | dist]`.",
    "Check `S4 = [0, 0, 0]` (`must always equal b`) as a fast arithmetic verification step.",
    "Verify `||w||_2 = sqrt(0.36 + 0.64 + 0.25) = sqrt(1.25)` rather than Manhattan L1 sum."
  ],
  "hintPrompt": "Check: If feature vector `S5 = [1.0, 0.0, 0.0]` is tested on `w = [0.6, -0.8, 0.5], b = -0.3`, what are `z`, `ŷ`, and signed boundary distance `z / ||w||`?",
  "diagnosticQuestions": [
    {
      "id": "perc12_q1",
      "scenario": "Using `w = [0.6, -0.8, 0.5], b = -0.3`, evaluate new test point `S5 = [1.0, 0.5, 0.2]` (`find z and ŷ`).",
      "options": [
        {
          "label": "A",
          "text": "`z = 0.6 - 0.4 + 0.1 - 0.3 = 0.0` -> Boundary hit **`ŷ = 1`** (`>= 0`)"
        },
        {
          "label": "B",
          "text": "`z = +0.6` -> `ŷ = 1`"
        },
        {
          "label": "C",
          "text": "`z = -0.4` -> `ŷ = 0`"
        },
        {
          "label": "D",
          "text": "`z = +0.3` -> `ŷ = 1`"
        }
      ],
      "correct": "A",
      "explanation": "`0.6(1) + (-0.8)(0.5) + 0.5(0.2) - 0.3 = 0.6 - 0.4 + 0.1 - 0.3 = 0.0 -> ŷ = 1`!"
    },
    {
      "id": "perc12_q2",
      "scenario": "What would happen to Worked Example 1's **predictions `{S1, S2, S3, S4}`** if `(w, b)` multiplied by `2.0` (`w=[1.2, -1.6, 1.0], b=-0.6`)?",
      "options": [
        {
          "label": "A",
          "text": "Every `z` doubles cleanly (`+2.0, -1.6, 0.0, -0.6`), while ALL four class predictions `[1, 0, 1, 0]` and geometric distances stay **100% identical**!"
        },
        {
          "label": "B",
          "text": "`S3` shifts from `0.0` to `+0.3`"
        },
        {
          "label": "C",
          "text": "Euclidean distance doubles from `0.894` to `1.788`"
        },
        {
          "label": "D",
          "text": "`S2` flips from `0` to `1`"
        }
      ],
      "correct": "A",
      "explanation": "Positive scalar multiplication `c = 2` leaves half-spaces, `z = 0` boundary, and normalized ratio `(2z) / (2||w||)` invariant."
    }
  ],
  "labFileName": "worked_example_1_perceptron_classification_lab.py",
  "teacherNote": "Use Worked Example 1's clean arithmetic (`[0.6, -0.8, 0.5]` gives `||w||^2 = 1.25`!) to teach **term-by-term tabular forward inference + exact zero boundary hit + Euclidean margin distance** all inside one concise problem."
};

export default function Topic12() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
