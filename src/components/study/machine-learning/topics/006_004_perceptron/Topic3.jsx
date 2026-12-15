import React from "react";
import PerceptronTopicShell from "../../perceptron/PerceptronTopicShell";
import labCode from "./topic3_files/weights_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Weights",
  "badgeCategory": "Geometry • Normal Vector w ⊥ Hyperplane, Magnitude ||w|| & Sign Semantics",
  "heroSummary": "The weight vector **`w = [w_1, w_2, ..., w_d]^T`** acts geometrically as the **normal (perpendicular) vector** to the Perceptron's separating hyperplane: the **direction** of `w` sets boundary tilt and positive half-space orientation, while **sign (`+`/`-`)** determines feature excitation vs. inhibition!",
  "kpis": [
    {
      "label": "Geometric Role",
      "value": "w ⊥ Boundary",
      "sub": "Always perpendicular to plane"
    },
    {
      "label": "Orientation",
      "value": "w Points to +1",
      "sub": "Half-space where w·x+b >= 0"
    },
    {
      "label": "Angle Sensitivity",
      "value": "Tilts Plane",
      "sub": "w1/w2 sets 2D slope (-w1/w2)"
    },
    {
      "label": "Zero Weight",
      "value": "w_j = 0",
      "sub": "Boundary parallel to axis x_j"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Do the Components of Weight Vector `w` Mean?",
      "body": "Each scalar `w_j` multiplies input feature `x_j`. In 2D (`w_1 x_1 + w_2 x_2 + b = 0`), rearranging gives **`x_2 = -(w_1 / w_2) x_1 - (b / w_2)`**: weight ratio `-w_1 / w_2` directly fixes line slope, while `(w_1, w_2)` points strictly **orthogonal (`90°`)** out toward the Class `1` side!",
      "bulletPoints": [
        "`w` points directly into the positive (`ŷ = 1`) region.",
        "Any vector `Δx = p_2 - p_1` lying inside the boundary satisfies `w · Δx = 0` (`perpendicular!`).",
        "Larger `|w_j|` relative to other weights tilts boundary away from `x_j` (making `x_j` decisive)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Is Weight Orthogonality (`w ⊥ Boundary`) So Powerful?",
      "body": "Because `w` stands strictly perpendicular to the decision plane, computing shortest signed Euclidean distance from ANY point `x` to the boundary takes just ONE division: **`dist = (w · x + b) / ||w||_2`**!",
      "bulletPoints": [
        "Positive distance `(w·x + b) / ||w||` places `x` safely inside Class `1`.",
        "Scaling `(w, b)` by `c > 0` scales raw logits `z` yet leaves geometric distance invariant!",
        "Directly yields Margin definitions used in Novikoff's theorem & SVMs."
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Initial Weights vs. Converged Weights Behave",
      "body": "For a single-layer Perceptron (convex linearly separable task), initializing `w = 0` is **completely valid and standard** (`zero symmetry-breaking traps only hurt deep multi-layer nets!`). Starting from `w = 0`, each mistake adds `η * e * x`, progressively steering `w` orthogonal to the class gap.",
      "bulletPoints": [
        "`w = 0` is fine for single-layer Perceptrons (updates immediately break `0` differently per feature).",
        "Wait: `w_0 = 0` predicts `z = 0 >= 0 -> 1` on the very first unseen point!",
        "Never use all-zero initialization on **multi-layer** MLPs (`causes symmetric hidden gradient collapse`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Weight Magnitudes Need Regularization or Inspection",
      "body": "Notice that if `w_j = 0`, the boundary sits completely **parallel** to axis `x_j` (ignoring `x_j` altogether). When features are standardized, sorting **`|w_j|`** cleanly ranks which attributes dominate decisions—and **Weight Decay (`L2`)** stops unbounded growth.",
      "bulletPoints": [
        "Compare `|w_j|` fairly ONLY when features share standardized scales!",
        "`||w||` grows during aggressive learning rates, though scale doesn't change hard step decisions.",
        "Use Averaged Perceptron / Voted Perceptron weights to stabilize noisy late updates."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Compass Needle Pointing Orthogonal to a Coastline",
      "text": "Draw a straight shoreline on a map (`decision boundary`). Stick an arrow `w` straight out from the beach (`90°`) into the sunny ocean (`Class 1`): tilt the arrow, and the entire coastline rotates rigidly with it!"
    },
    {
      "title": "Jury Chair Credibility Weights",
      "text": "A positive `w_1 = +4.0` shouts YES evidence loudly; `w_2 = -2.0` argues NO; `w_3 = 0.0` sleeps silently through the entire trial!"
    }
  ],
  "comparisonTable": {
    "title": "Geometric Effect of Modifying Weight Vector `w`",
    "headers": [
      "Weight Change",
      "2D Line Slope `-w_1 / w_2`",
      "Signed Distance `(w·x+b)/||w||`",
      "Step Prediction Impact"
    ],
    "rows": [
      [
        "Multiply `(w, b)` by `+5`",
        "Identical slope & intercept",
        "Identical geometric distance",
        "Zero change (`sign(5z) == sign(z)`)"
      ],
      [
        "Multiply `(w, b)` by `-1`",
        "Identical line location",
        "Negates signed distance",
        "Flips `0 <-> 1` half-spaces cleanly"
      ],
      [
        "Set `w_2 = 0` (`w_1 != 0`)",
        "Vertical line `x_1 = -b / w_1`",
        "Depends strictly on `x_1` only",
        "Feature `x_2` ignored completely"
      ],
      [
        "Flip sign `w_1 -> -w_1`",
        "Mirrors line slope (`+w_1 / w_2`)",
        "Rotates normal vector horizontally",
        "Reverses impact of `x_1`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Normal Vector (`w`)",
      "definition": "Vector perpendicular (`w·u = 0`) to every direction tangent inside the separating plane.",
      "relevance": "Sets plane orientation uniquely."
    },
    {
      "term": "Weight Decay / L2",
      "definition": "Penalty shrinking `||w||^2` to prevent exploding weight norms (`used in regularized variants`).",
      "relevance": "Promotes smoother margin generalizations."
    },
    {
      "term": "Euclidean Distance to Plane",
      "definition": "Signed orthogonal distance `(w·x + b) / ||w||_2`.",
      "relevance": "Measures true geometric margin."
    },
    {
      "term": "Slope (`2D`)",
      "definition": "Linear slope `m = -w_1 / w_2` along `x_1 - x_2` axes.",
      "relevance": "Lets students sketch `w·x+b=0` quickly."
    },
    {
      "term": "Zero Initialization",
      "definition": "Initializing `w = [0,...,0], b = 0` prior to Epoch 1 (`valid for single-layer only!`).",
      "relevance": "Deterministic clean baseline."
    },
    {
      "term": "Symmetry Breaking Trap",
      "definition": "Deadlock in multi-layer nets when hidden weights initialize identically (`must stay random in MLPs`).",
      "relevance": "Distinguishes 1-layer vs MLP init."
    }
  ],
  "studioMode": "gate",
  "formulas": [
    {
      "name": "Orthogonality Proof Along Hyperplane",
      "equation": "w·x_A + b = 0  and  w·x_B + b = 0  ==>  w·(x_A - x_B) = 0  (w perp Plane!)",
      "note": "Subtracting two on-boundary points proves `w` is perpendicular to every displacement on the boundary."
    },
    {
      "name": "2D Intercept-Slope Conversion",
      "equation": "x_2 = -(w_1 / w_2) x_1 - (b / w_2)   |   Vertical Line if w_2 = 0: x_1 = -b / w_1",
      "note": "Quick mental graphing formula for any 2-feature Perceptron."
    }
  ],
  "caseStudies": [
    {
      "domain": "Geometry Proof on `AND` Boundary",
      "title": "Sketching `1*x_1 + 1*x_2 - 1.5 = 0` & Normal Vector `(1, 1)`",
      "detail": "Line connects intercepts `(1.5, 0)` and `(0, 1.5)` with slope `-1`, while normal vector `w = (1, 1)` points diagonally toward `(1, 1)` (`z = +0.5 -> Class 1`).",
      "outcome": "Visual confirmation that `w` points directly toward the `+1` quadrant."
    },
    {
      "domain": "Feature Ablation via `w_j -> 0`",
      "title": "Vertical Threshold Rule `x_1 >= 0.7` (`w = [1, 0], b = -0.7`)",
      "detail": "Setting `w_2 = 0` draws a purely vertical cutoff at `x_1 = 0.7`, proving single-feature decision stumps are a special case of weighted Perceptrons.",
      "outcome": "Links linear Perceptrons directly to single-axis threshold stumps."
    }
  ],
  "pitfalls": [
    "Thinking larger raw `|w_j|` ALWAYS means more importance even when `x_j` has tiny units (`e.g. grams vs tons`)—normalize first!",
    "Dividing by `w_2 = 0` blindly when plotting `x_2 = -(w_1/w_2) x_1 - b/w_2` (`check for vertical boundary cleanly`).",
    "Using zero-initialization blindly when upgrading from 1 Perceptron to a multi-layer MLP (`MLPs need Xavier/He random init!`)."
  ],
  "bestPractices": [
    "Sketch normal arrow `(w_1, w_2)` starting from the boundary line to immediately visualize which side becomes Class `1` (`head`) vs. Class `0` (`tail`).",
    "Standardize inputs before ranking feature importance via `|w_j|`.",
    "Use positive-scale check `(w*x + b)/||w||` whenever measuring geometric confidence/distance rather than raw unnormalized `z`."
  ],
  "hintPrompt": "If `w = [2, -1], b = 0`, at which slope does `2x₁ - x₂ = 0` run in `(x₁, x₂)` plane, and does point `(0, 3)` sit on the `+1` (`head of w`) or `0` (`tail of w`) side?",
  "diagnosticQuestions": [
    {
      "id": "perc3_q1",
      "scenario": "Given Perceptron line `3*x_1 + 4*x_2 - 12 = 0`, what is the exact shortest Euclidean distance from origin `(0, 0)` to this boundary line?",
      "options": [
        {
          "label": "A",
          "text": "`2.4` (`|-12| / sqrt(3^2 + 4^2) = 12 / 5`)"
        },
        {
          "label": "B",
          "text": "`12.0`"
        },
        {
          "label": "C",
          "text": "`3.0`"
        },
        {
          "label": "D",
          "text": "`0.75`"
        }
      ],
      "correct": "A",
      "explanation": "Perpendicular distance equals `|w·0 + b| / ||w|| = 12 / sqrt(9 + 16) = 12 / 5 = 2.4`."
    },
    {
      "id": "perc3_q2",
      "scenario": "Which coordinate condition makes a 2D Perceptron's decision line strictly horizontal (`parallel to x_1 axis`)?",
      "options": [
        {
          "label": "A",
          "text": "`w_1 = 0` and `w_2 != 0`"
        },
        {
          "label": "B",
          "text": "`w_2 = 0` and `w_1 != 0`"
        },
        {
          "label": "C",
          "text": "`b = 0`"
        },
        {
          "label": "D",
          "text": "`w_1 = w_2`"
        }
      ],
      "correct": "A",
      "explanation": "`w_1 = 0` gives `w_2 * x_2 + b = 0 -> x_2 = -b / w_2`, a constant horizontal line parallel to `x_1`!"
    }
  ],
  "labFileName": "weights_lab.py",
  "teacherNote": "Memorize two formulas cleanly for exams: **(1) `w ⊥ Boundary` pointing toward Class `1`** and **(2) Shortest Euclidean distance `= |w·x + b| / ||w||_2`**. Everything about margin, slope, and feature orientation follows immediately!"
};

export default function Topic3() {
  return (
    <PerceptronTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
