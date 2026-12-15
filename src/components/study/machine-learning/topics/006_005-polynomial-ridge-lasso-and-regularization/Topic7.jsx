import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic7_files/l2_regularization_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const topicData = {
  "topicIndex": 7,
  "title": "L2 regularization",
  "badgeCategory": "Geometry • Euclidean Sphere Constraint ||w||₂² ≤ t, Smooth Decay & Gradient Form",
  "heroSummary": "**L2 Regularization** (`sum w_j^2`) adds a **smooth differentiable Euclidean norm penalty** directly onto model parameters (`used in Ridge Regression, LogisticRegression default, SVM margin 0.5||w||², and Neural Network Weight Decay!`). Geometrically, constraining `||w||_2^2 <= t` restricts solutions onto a **round hypersphere**, explaining smooth proportional shrinkage without hard corner zeros.",
  "kpis": [
    {
      "label": "Penalty Norm",
      "value": "||w||₂² = Σ w_j²",
      "sub": "Squared Euclidean length"
    },
    {
      "label": "Constraint Shape",
      "value": "Smooth Circle/Sphere",
      "sub": "No sharp axis corners"
    },
    {
      "label": "Differentiable?",
      "value": "Smooth Everywhere",
      "sub": "Exact grad = 2λw_j"
    },
    {
      "label": "DL Update Name",
      "value": "Weight Decay",
      "sub": "w ← (1 - 2ηλ)w - η·g"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Lagrange Equivalence: Unconstrained Penalty vs. Hypersphere Ball",
      "body": "Optimizing unconstrained **`Loss(w) + λ ||w||_2^2`** is mathematically dual/equivalent (`for matching λ <-> t`) to constrained optimization **`minimize Loss(w) subject to w_1^2 + w_2^2 <= t`**! In 2D, the feasible region is a **perfect smooth circular disk (`no sharp corners on coordinate axes!`)**.",
      "bulletPoints": [
        "Shrinks penalty budget `t` smaller as `λ` grows larger.",
        "Contours of convex MSE (`ellipses`) expand outward from OLS center until touching the circular ball tangentially!",
        "Because circles have zero sharp corners along axes, tangent contact almost NEVER happens at exact `w_j = 0`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Smooth Differentiability & Proportional Decay Matter Across ML",
      "body": "Notice **`d/dw_j (λ w_j^2) = 2 λ w_j`** (`completely smooth at 0, unlike |w_j|!`)—so as `w_j` gets small (`say 0.01`), its L2 shrinkage force `2 λ * 0.01` ALSO fades down tiny! Conversely, giant exploding coefficients (`w_j = 100`) feel massive quadratic push `100^2 = 10,000` pulling extreme outliers in line fastest!",
      "bulletPoints": [
        "Huge weights get crushed **quadratically harder** (`10 -> 100`, `100 -> 10,000`).",
        "Tiny weights near zero feel almost **zero push (`2λ * 0.001 ~ 0`)** -> never hit exact zero!",
        "Makes loss **strongly convex**, accelerating iterative gradient convergence cleanly (`better Hessian conditioning`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "L2 Regularization as **Weight Decay** in Gradient Descent & Neural Nets",
      "body": "At each gradient step with learning rate `η`: `w_new = w - η * (grad_Loss + 2 λ w) = (1 - 2 η λ) w - η grad_Loss`. Notice multiplicative decay factor **`(1 - 2 η λ) < 1`** passively shrinks every weight slightly toward `0` every iteration unless actively reinforced by real predictive gradient!",
      "bulletPoints": [
        "Idle useless weights (`grad_Loss = 0`) decay exponentially `(1 - 2 η λ)^t -> 0+`!",
        "Wait subtlety for **AdamW (`Deep Learning`)**: standard coupled L2 inside adaptive Adam divides by RMS gradient norm `sqrt(v)`, distorting shrinkage—`AdamW` decouples weight decay `(1 - η λ) w` cleanly!",
        "Always omit `bias` and `LayerNorm/BatchNorm` scale weights from L2 decay."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where L2 Regularization Shows Up Beyond Ridge Regression",
      "body": "L2 is the universal **default stabilizer across nearly all of ML**: `Ridge` (`squared loss + L2`), `LogisticRegression` (`cross-entropy + L2` default!), `Support Vector Machines` (`hinge loss + 0.5 ||w||_2^2` margin width!), and Deep MLPs / Transformers (`AdamW weight decay`).",
      "bulletPoints": [
        "Default safeguard against weight blowup whenever features correlate or datasets stay small/noisy.",
        "Directly maximizes margin `1 / ||w||_2` inside SVMs (`margin maximization == L2 minimization`!).",
        "Avoid when strict interpretable **0-selection** across 10,000 noise genes is needed (`pick L1 Lasso instead!`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Touch a Smooth Bowling Ball With a Cardboard Plane (`No Axis Corners`)",
      "text": "Roll an elliptical bowl gently into a smooth round sphere (`L2 circle`): the tangent contact point rests cleanly at an arbitrary oblique angle `(0.42, 0.91)`, practically never landing dead-on `(0, 1)` or `(1, 0)`!"
    },
    {
      "title": "Progressive Tax Bracket (`Quadratic Cost`)",
      "text": "A weight of `1` pays `$1` penalty; a noisy giant weight of `50` pays **`$2,500` penalty!** L2 ruthlessly tames runaway large weights while leaving modest small weights barely taxed."
    }
  ],
  "comparisonTable": {
    "title": "L2 Gradient Physics Across Parameter Magnitudes (`λ = 1.0`)",
    "headers": [
      "Current Weight `|w_j|`",
      "L2 Penalty `w_j^2`",
      "Gradient Pull `2λ |w_j|`",
      "Physical Effect"
    ],
    "rows": [
      [
        "**`100.0`** (Exploding noise)",
        "`10,000.0`",
        "**`200.0`** (Massive)",
        "Crushes huge runaway weights immediately"
      ],
      [
        "**`2.0`** (Moderate signal)",
        "`4.0`",
        "`4.0`",
        "Smooth balanced moderation"
      ],
      [
        "**`0.05`** (Weak residual)",
        "`0.0025`",
        "**`0.10`** (`near 0`)",
        "Vanishes gently -> **hovers tiny, never snaps to exact `0`!**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "L2 Norm (`||w||₂`) ",
      "definition": "Euclidean length `sqrt(sum w_j^2)`; L2 regularization typically uses its smooth square `||w||_2^2`.",
      "relevance": "Smooth differentiable penalty."
    },
    {
      "term": "Strong Convexity",
      "definition": "Curvature condition (`Hessian >= 2λI > 0`) guaranteeing unique minimum & exponential GD speed.",
      "relevance": "Accelerates optimization stability."
    },
    {
      "term": "Weight Decay",
      "definition": "Multiplicative shrinkage `(1 - 2ηλ)w` per step equivalent to L2 loss under vanilla SGD.",
      "relevance": "Standard DL regularizer."
    },
    {
      "term": "Hypersphere Ball Constraint",
      "definition": "Dual geometric shape `{ w : sum w_j^2 <= t }` bounded smoothly without corners.",
      "relevance": "Explains dense non-zero outputs."
    },
    {
      "term": "Rotational Invariance",
      "definition": "Rotating coordinates `Q x` (`orthogonal Q`) leaves `||Q w||_2 == ||w||_2` 100% invariant.",
      "relevance": "Matches isotropic PCA symmetries."
    },
    {
      "term": "Gaussian Prior (`MAP`)",
      "definition": "Probabilistic Bayesian equivalence: L2 penalty = zero-mean normal prior `N(0, sigma^2 I)`.",
      "relevance": "Connects optimization to probability."
    }
  ],
  "studioMode": "shrinkage",
  "formulas": [
    {
      "name": "Constrained Dual View of L2 Regularization",
      "equation": "min_w SSE(w)  subject to  ||w||_2^2 <= t   <==>   min_w SSE(w) + lambda * ||w||_2^2",
      "note": "Smaller budget `t` corresponds monotonically to larger penalty multiplier `lambda`."
    },
    {
      "name": "L2 Regularized Weight Decay Gradient Step",
      "equation": "w_{t+1} = w_t * (1 - 2*eta*lambda) - eta * grad_MSE(w_t)",
      "note": "Proves L2 penalty scales `w_t` by `< 1` prior to stepping along negative data gradient."
    }
  ],
  "caseStudies": [
    {
      "domain": "SVM Maximum Margin = L2 Norm Minimization!",
      "title": "Why Maximizing Classification Margin Minimizes `0.5 ||w||_2^2`",
      "detail": "In SVMs, corridor margin equals `2 / ||w||_2`; maximizing margin `1 / ||w||` is algebraically identical to minimizing `0.5 ||w||_2^2` (`pure L2 regularization`!).",
      "outcome": "Unifies Ridge, Logistic L2, and SVM max-margin under one geometric principle."
    },
    {
      "domain": "Idle Feature Exponential Weight Decay Simulation",
      "title": "Watching a Dead Feature Shrink `(1 - 2ηλ)^t` Without Reaching Zero",
      "detail": "Starting from `w = 4.0` with zero data gradient (`useless feature`), after `20` GD steps (`η=0.05, λ=1`), `w` decays `4.0 * 0.9^20 = 0.486`—shrinking cleanly yet never turning exact `0.000` cleanly like L1.",
      "outcome": "Crystal-clear physical distinction between smooth exponential L2 decay vs exact finite-time L1 snap."
    }
  ],
  "pitfalls": [
    "Thinking `L2` norm `||w||_2` (`with square root!`) is differentiated cleanly at `0` (`no! ||w||_2^2 SQUARED is what's smooth at zero—unsquared ||w||_2 has a cone tip at 0!`).",
    "Forgetting `StandardScaler` before applying L2 decay across features of different scales.",
    "Applying L2 weight decay to biases or BatchNorm/LayerNorm gamma parameters in deep nets (`harms shift flexibility`)."
  ],
  "bestPractices": [
    "Always write L2 penalty cleanly as **squared norm `||w||_2^2`** so derivatives stay smooth (`2 λ w`) everywhere including zero.",
    "Prefer L2 default whenever starting a new linear, logistic, or neural baseline (`prevents infinite weights on separable classes!`).",
    "Standardize inputs (`StandardScaler`) first so `L2` isotropic rotation invariance works fairly on balanced axes."
  ],
  "hintPrompt": "Why does **Logistic Regression** on linearly separable classes (`no L2 penalty, λ = 0`) blow `||w||` cleanly toward **infinity (`∞`)** while adding tiny **L2 (`C = 1.0`)** keeps `w` finite and well-behaved?",
  "diagnosticQuestions": [
    {
      "id": "reg7_q1",
      "scenario": "Why does `L2` regularization (`min Loss + λ sum w_j^2`) practically NEVER force weak weights to **exact zero (`0.000`)**?",
      "options": [
        {
          "label": "A",
          "text": "Its gradient `2 λ w_j` shrinks proportionally toward `0` as `|w_j|` gets small (`plus its smooth round sphere boundary has zero axis corners`)"
        },
        {
          "label": "B",
          "text": "Python floats round small L2 weights up to `1.0`"
        },
        {
          "label": "C",
          "text": "`w_j^2` diverges to infinity at `w_j = 0`"
        },
        {
          "label": "D",
          "text": "L2 regularization sets `w_0 = 0` instead"
        }
      ],
      "correct": "A",
      "explanation": "Both the fading derivative `2λw -> 0` near zero and the cornerless hypersphere geometry yield dense tiny weights instead of hard sparsity."
    },
    {
      "id": "reg7_q2",
      "scenario": "Under standard SGD (`learning rate η`), adding `λ ||w||_2^2` to Loss alters the parameter update `w <- w - η grad` directly into:",
      "options": [
        {
          "label": "A",
          "text": "**`w <- (1 - 2 η λ) w - η grad_Loss`** (`Weight Decay` shrinkage step!)"
        },
        {
          "label": "B",
          "text": "`w <- w - 2 η λ * sign(w) - η grad_Loss` (`that's L1!`)"
        },
        {
          "label": "C",
          "text": "`w <- (1 + 2 η λ) w - η grad_Loss`"
        },
        {
          "label": "D",
          "text": "`w <- w / (1 - η grad_Loss)`"
        }
      ],
      "correct": "A",
      "explanation": "Derivative of `λ w^2` equals `2λw`, creating multiplicative shrinkage `(1 - 2ηλ)` at every step."
    }
  ],
  "labFileName": "l2_regularization_lab.py",
  "teacherNote": "Make sure students catch BOTH subtle details: **(1) It is `||w||_2^2` SQUARED (`smooth derivative 2λw`, NOT `sqrt(w^2)`!)** and **(2) In SGD, L2 is literally multiplicative Weight Decay `(1 - 2ηλ)w`!**"
};

export default function Topic7() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
