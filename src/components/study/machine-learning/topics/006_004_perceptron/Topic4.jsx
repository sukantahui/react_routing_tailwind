import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic4_files/bias_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "Bias",
  "badgeCategory": "Geometry • Affine Translation b = -θ, Origin Shift & Threshold Tuning",
  "heroSummary": "Without a learnable **Bias (`b`)**, every linear boundary `w·x = 0` is welded rigidly through the **origin `(0, 0)`**! Adding scalar bias `b` translates the separating hyperplane across feature space (`distance from origin = |b| / ||w||`), acting as the negative firing threshold `b = -θ` needed for gates like `AND` and `OR`.",
  "kpis": [
    {
      "label": "Geometric Effect",
      "value": "Translates Plane",
      "sub": "Shifts away from origin (0,0)"
    },
    {
      "label": "Origin Distance",
      "value": "|b| / ||w||₂",
      "sub": "0 whenever b = 0 strictly!"
    },
    {
      "label": "Threshold Link",
      "value": "b = -θ",
      "sub": "Fires iff w·x >= θ = -b"
    },
    {
      "label": "Update Rule",
      "value": "b += η · (y - ŷ)",
      "sub": "Treats virtual input x₀ = 1"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Does Bias `b` Geometrically Control?",
      "body": "While weights `w` tilt/rotate the hyperplane angle, **Bias `b` shifts the plane parallel to itself** away from the origin `(0, 0)`. Specifically, origin `(0, 0)` evaluates strictly to **`z(0) = w·0 + b = b`**, placing the origin at Euclidean distance **`|b| / ||w||_2`** from the decision surface!",
      "bulletPoints": [
        "`b = 0`: Hyperplane ALWAYS passes strictly through `(0, 0)` (`homogeneous plane`).",
        "Increasing `b` moves the plane opposite to `+w` (`expanding Class 1 region`).",
        "Decreasing `b` shifts boundary along `+w` (`making Class 1 firing stricter`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Perceptron Cannot Even Learn Simple 1D `x >= 2` Without Bias!",
      "body": "Suppose 1D data labels `x <= 1.5 -> 0` and `x >= 2.5 -> 1`. With NO bias (`b = 0`), model `w*x >= 0` can ONLY cut at `x = 0`, misclassifying `[0.5, 1.0, 1.5]` permanently! Setting `w = 1, b = -2.0` shifts the cut cleanly to `x = +2.0` (`100% accuracy`).",
      "bulletPoints": [
        "`AND` (`w=[1,1], b=-1.5`) and `OR` (`w=[1,1], b=-0.5`) require distinct biases even with identical `w=[1,1]`!",
        "Origin `(0,0)` fails completely in `AND/OR/NAND` whenever `b` is locked at `0`.",
        "Zero bias drops degrees of freedom from affine space (`d+1`) to origin subspaces."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Bias in Code: Explicit `b` vs. Augmented Trick (`x_0 = 1`)",
      "body": "In numerical libraries you meet two equivalent patterns: **(1) Explicit parameter**: `z = X @ w + b`, updating `b += eta * e`; **(2) Augmented vector**: prepend column `1` onto `X` so `w_0` automatically represents `b`, updating `w_aug += eta * e * x_aug` uniformly.",
      "bulletPoints": [
        "Mathematically 100% identical down to floating-point digits.",
        "Notice: Weight regularization (`L2 penalty`) in ML usually does **NOT** penalize bias `b`!",
        "Update step `Δb = η * (y - ŷ)` acts independently of input norms `||x||`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Bias Tuning Shifts Precision vs. Recall Instantly",
      "body": "Even AFTER fixing learned feature weights `w`, sliding scalar bias `b` **up (`more positive`)** increases positive predictions (**higher Recall / more alarms**); sliding `b` **down (`more negative`)** tightens acceptance (**higher Precision / fewer false positives**).",
      "bulletPoints": [
        "Raising `b` translates decision cutoff aggressively toward negative points.",
        "Lowering `b` requires stronger weighted evidence `w·x` before firing `1`.",
        "Explains why `AND` (`b=-1.5`) differs from `OR` (`b=-0.5`) along identical `[1, 1]`!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Height Bar on an Amusement Ride",
      "text": "Even if all height rulers share the exact same scale (`w`), raising or lowering the safety gate bar height (`-b`) directly shifts who qualifies (`OR = low bar -0.5`, `AND = strict high bar -1.5`)."
    },
    {
      "title": "Intercept on a Graph Line (`y = mx + c`)",
      "text": "Just as `c` slides line `y = mx + c` vertically up/down without twisting slope `m`, Perceptron bias `b` translates `w·x + b = 0` without rotating `w`!"
    }
  ],
  "comparisonTable": {
    "title": "Same Weights `w = [1, 1]`, Different Biases `b`: Complete Gate Flip!",
    "headers": [
      "Weights `w`",
      "Bias `b`",
      "Firing Rule `x_1 + x_2 + b >= 0`",
      "Origin `(0,0)` Output",
      "Resulting Logic Gate"
    ],
    "rows": [
      [
        "`[+1, +1]`",
        "`-1.5`",
        "`x_1 + x_2 >= 1.5` (needs BOTH 1)",
        "`-1.5 -> 0`",
        "**AND Gate**"
      ],
      [
        "`[+1, +1]`",
        "`-0.5`",
        "`x_1 + x_2 >= 0.5` (needs >=1 active)",
        "`-0.5 -> 0`",
        "**OR Gate**"
      ],
      [
        "`[+1, +1]`",
        "`+0.5`",
        "`x_1 + x_2 >= -0.5` (ALWAYS >= 0)",
        "`+0.5 -> 1`",
        "Always-1 Tautology (`on {0,1}^2`)"
      ],
      [
        "`[+1, +1]`",
        "`0.0`",
        "`x_1 + x_2 >= 0` (through origin)",
        "`0.0 -> 1` (`tie >=0`)",
        "Fails AND & OR at `(0,0)`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bias (`b`)",
      "definition": "Additive scalar intercept shifting hyperplane parallel away from origin (`-b = threshold θ`).",
      "relevance": "Removes origin lock constraint."
    },
    {
      "term": "Firing Threshold (`θ`)",
      "definition": "Cutoff required for weighted sum `sum(w_i x_i) >= θ` before firing (`b = -θ`).",
      "relevance": "Classical neuro-logic notation."
    },
    {
      "term": "Homogeneous Hyperplane",
      "definition": "Zero-bias subspace `w·x = 0` constrained to pass through `(0, 0)`.",
      "relevance": "Demonstrates why `b` is essential."
    },
    {
      "term": "Parallel Translation",
      "definition": "Shifting boundary line along `w` without rotating slope by altering `b` alone.",
      "relevance": "Precision-recall threshold tuning."
    },
    {
      "term": "Intercept Shift",
      "definition": "2D `x_2`-axis intercept `-b / w_2` governed linearly by `b`.",
      "relevance": "Visual plane graphing."
    },
    {
      "term": "Bias Regularization Exclusion",
      "definition": "Standard practice omitting `b^2` from L2 penalty so model never fights global offset.",
      "relevance": "Prevents artificial origin pull."
    }
  ],
  "studioMode": "gate",
  "formulas": [
    {
      "name": "Signed Origin Distance Controlled by b",
      "equation": "signed_dist(origin) = b / ||w||_2   |   Plane Shift Vector = (-b / ||w||^2) * w",
      "note": "Changing `b` shifts the hyperplane strictly along direction `-w`!"
    },
    {
      "name": "Exact Bias Equivalence",
      "equation": "b = -theta   ==>   (w^T x >= theta) <==> (w^T x + b >= 0)",
      "note": "High positive threshold `θ = +1.5` means negative bias `b = -1.5`."
    }
  ],
  "caseStudies": [
    {
      "domain": "1D Threshold Shift (`x >= 3.0`)",
      "title": "Separating `[0, 1, 2]` vs `[4, 5, 6]` in 1D",
      "detail": "Without bias (`b = 0`), `w*x >= 0` can only split at `x = 0`, getting `[0, 1, 2]` wrong! Adding `b = -3.0` (`w = 1`) moves boundary cleanly to `x = 3.0` (`100%` accuracy).",
      "outcome": "Proves single bias unlocks arbitrary off-origin cuts."
    },
    {
      "domain": "Spam Filter Aggressiveness Dial",
      "title": "Adjusting Bias `b` Without Retraining Weights",
      "detail": "Shifting learned spam Perceptron bias `b <- b - 0.5` raises `w·x >= 0.5` cutoff, drastically reducing false-positive spam flags on important client emails.",
      "outcome": "Immediate post-training sensitivity adjustment."
    }
  ],
  "pitfalls": [
    "Thinking `b = +1.5` corresponds to firing threshold `theta = +1.5`—opposite sign! `b = -theta` (`b = +1.5` means tiny threshold `-1.5`, firing easily!).",
    "Adding `L2` penalty `lambda * b^2` to bias alongside weights, pulling decision hyperplanes artificially back toward the origin.",
    "Forgetting `b += eta * e` update step when writing custom Perceptron loops (`weights move, plane pivots around origin, never converges off-origin!`)."
  ],
  "bestPractices": [
    "Keep `fit_intercept=True` enabled cleanly by default unless data is guaranteed symmetric around the origin.",
    "Always verify sign conversion `b = -theta` when translating textbook threshold exercises (`>= theta`) into code (`+ b >= 0`).",
    "Check origin score `z(0, 0) = b`: if `b < 0`, `(0, 0)` predicts Class `0`; if `b >= 0`, `(0, 0)` predicts Class `1`!"
  ],
  "hintPrompt": "With fixed `w = [1, 1]`, can changing ONLY bias `b` turn `AND` directly into `OR`? Check `b = -1.5` vs `b = -0.5` in the Gate Studio!",
  "diagnosticQuestions": [
    {
      "id": "perc4_q1",
      "scenario": "If you disable bias (`fit_intercept=False`, forcing `b = 0`) on 1D dataset `x = [1, 2, 4, 5]` with labels `[0, 0, 1, 1]`, what accuracy can a 1D Perceptron achieve?",
      "options": [
        {
          "label": "A",
          "text": "At most 50% (cannot cut between 2 and 4; forced to cut strictly at `x = 0`)"
        },
        {
          "label": "B",
          "text": "100% cleanly (`w = 3` cuts at `x = 3`)"
        },
        {
          "label": "C",
          "text": "75% always"
        },
        {
          "label": "D",
          "text": "0% regardless of weights"
        }
      ],
      "correct": "A",
      "explanation": "With `b = 0`, `w*x` has identical sign across ALL strictly positive `x > 0`, making `{1, 2}` vs `{4, 5}` impossible to split!"
    },
    {
      "id": "perc4_q2",
      "scenario": "Holding `w = [2, 3]` fixed, increasing bias `b` from `-10` up to `+10` moves the decision boundary:",
      "options": [
        {
          "label": "A",
          "text": "Parallel to itself (`no slope change`), classifying MORE points as Class 1"
        },
        {
          "label": "B",
          "text": "Rotates the slope by 90 degrees"
        },
        {
          "label": "C",
          "text": "Turns the linear line into a parabola"
        },
        {
          "label": "D",
          "text": "Forces all predictions toward Class 0"
        }
      ],
      "correct": "A",
      "explanation": "Larger `b` boosts `z = w·x + b` everywhere identically, translating the boundary parallel to expand the `z >= 0` region."
    }
  ],
  "labFileName": "bias_lab.py",
  "teacherNote": "Show students side-by-side how `[w1, w2] = [1, 1]` stays IDENTICAL for **both AND (`b=-1.5`) and OR (`b=-0.5`)**! Nothing makes the geometric sliding role of bias `b = -θ` click faster."
};

export default function Topic4() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
