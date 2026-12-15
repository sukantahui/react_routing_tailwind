import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic6_files/weight_update_simultaneous_l2_clip_lab.py?raw";
import noteText from "./topic6_files/topic6_notes.txt?raw";
import questions from "./topic6_files/topic6_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Weight update",
  "badgeCategory": "Iterative Parameter Mechanics • Vectorized Rule, Bias Split & Regularized Step",
  "heroSummary": "The **Weight Update Equation `w^(t+1) = w^(t) - eta * grad_w J`** is the atomic heartbeat of every neural network, linear model, and classifier—simultaneously nudging **every weight `w_j` and scalar bias `b` independently** proportional to its own coordinate partial derivative, minus **L2 weight decay `(1 - eta * lambda)`**!",
  "kpis": [
    {
      "label": "Atomic Vector Step",
      "value": "w <- w - eta * g",
      "sub": "Exact coordinate-wise parallel update"
    },
    {
      "label": "Bias Update Separation",
      "value": "b <- b - eta * g_b",
      "sub": "Mean residual error — NEVER decayed by L2!"
    },
    {
      "label": "Synchronous Rule",
      "value": "Freeze w^(t) First!",
      "sub": "Compute ALL gradients BEFORE overwriting w"
    },
    {
      "label": "With L2 Decay",
      "value": "(1 - eta*lam)w - eta*g",
      "sub": "Shrinks large weights smoothly per step"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Exact Anatomy of Updating Weights `w` vs. Intercept Bias `b`",
      "body": "At iteration `t`, we hold current parameter vector `w^(t) in R^D` and bias scalar `b^(t) in R`. Computing partial derivatives yields `grad_w J` (`shape (D,)`) and `dJ/db` (`scalar`). **Weights multiply inputs `x_j`** (`scale-sensitive`), whereas **bias shifts baseline height uniformly**! Thus `w` receives optional L2 weight decay penalty `+ lambda * w`, while `b` receives pure error gradient only.",
      "bulletPoints": [
        "**Vectorized Update (`Matrix BLAS`)**: updates `D = 1,000,000` parameters simultaneously in single SIMD hardware sweep!",
        "**Sign Invariance Check**: Positive `dJ/dw_j > 0` decreases `w_j`; Negative `dJ/dw_j < 0` increases `w_j`."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Simultaneous (`Synchronous`) Parameter Updating Prevents Gradient Corruption",
      "body": "A notorious implementation bug updates **`w_1 <- w_1 - eta * dJ/dw_1`**, then recomputes **`dJ/dw_2` using ALREADY-MODIFIED `w_1` (`Gauss-Seidel coordinate asymmetry!`)**! True Gradient Descent MUST evaluate the **ENTIRE gradient vector `grad J(w^(t))` at frozen `w^(t)`** before applying simultaneous update across every coordinate.",
      "bulletPoints": [
        "Updating `w_1` mid-evaluation changes predictions `y_hat` cleanly—corrupting `dJ/dw_2`'s directional alignment!",
        "Temporary buffer `grad = compute_grad(w)` guarantees exact geometric steepest-descent trajectory."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Modern Parameter Updates: Weight Decay, Gradient Clipping & Layer-Wise Scaling",
      "body": "In real optimization loops (`PyTorch / NumPy engines`), a clean weight update executes **4 disciplined guards**: **(1) Forward pass & loss `J`**, **(2) Backprop gradient vector `g`**, **(3) Norm Gradient Clipping `if ||g|| > C: g *= C / ||g||`** (`saves RNNs/Transformers from exploding cliffs!`), and **(4) Parameter Update `w <- w * (1 - eta*wd) - eta * g`** (`AdamW decoupled weight decay!`).",
      "bulletPoints": [
        "**L2 Regularization (`lambda ||w||^2 / 2`)**: adds `+lambda * w` to gradient -> identically shrinks weights `(1 - eta * lambda) w`!",
        "**Gradient Clipping (`max_norm = 1.0`)**: caps step length without flipping gradient direction!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Verifying Your Weight Update Numerically Using Update Ratios & Finite Differences",
      "body": "Always sanity-check new model architectures by tracking **Karpathy's Update-to-Weight Ratio `||eta * grad|| / ||w||`** across layers—healthy training sits cleanly near **`1e-3` (`0.1%` relative weight adjustment per step!)**. Ratios near `1e-1` signify imminent instability; `1e-6` flags vanished gradients!",
      "bulletPoints": [
        "Zero gradients (`||g|| == 0`) or **`NaN` checks** trigger immediate early diagnostics before hours of wasted GPU compute.",
        "Inspect Bias gradient separately when predictions show systematic positive/negative offset."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Synchronized Rowing Team Pulling Oars on Exact Count (`Simultaneous Update`)",
      "text": "If oarsman 1 rows before oarsmen 2–8 measure river drift (`sequential stale update`), the boat twists off-course. Freezing pose `w^(t)`, measuring EVERY partial slope together, then pulling simultaneously keeps true steepest descent!"
    },
    {
      "title": "Gentle Spring Pulling Large Weights Back Toward Zero (`Weight Decay`)",
      "text": "Without L2 decay, redundant feature weights can drift huge in flat directions. Multiplying `(1 - eta * lambda)` at every update acts like gentle air resistance gently pulling idle weights back toward zero."
    }
  ],
  "comparisonTable": {
    "title": "Weight Update Variants Across Regularizers & Optimizers",
    "headers": [
      "Update Rule Variant",
      "Mathematical Expression",
      "Geometric Effect on `w`",
      "Typical Trap if Misused"
    ],
    "rows": [
      [
        "**Vanilla Simultaneous GD**",
        "`w <- w - eta * grad J(w)`",
        "Exact steepest negative slope step",
        "Large redundant weights unconstrained"
      ],
      [
        "**L2 Regularized / Weight Decay**",
        "`w <- (1 - eta*lam)w - eta*grad L`",
        "Exponential decay toward `0` + loss step",
        "Applying decay to bias `b` hurts baseline fit!"
      ],
      [
        "**Norm-Clipped Update**",
        "`g_c = g * min(1, C/||g||); w <- w - eta*g_c`",
        "Caps max Euclidean jump <= `eta*C`",
        "Threshold `C` too small freezes normal learning"
      ],
      [
        "**Buggy Sequential (`Broken!`)**",
        "Update `w_1`, recompute `y_hat`, update `w_2`",
        "Warped Coordinate Descent (`!= -grad J`!)",
        "Diverges unpredictably from steepest path"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Simultaneous Update",
      "definition": "Evaluating all partial derivatives at frozen w^(t), b^(t) before mutating any parameter.",
      "relevance": "Required so step direction genuinely equals -grad J(w^(t))."
    },
    {
      "term": "Weight Decay",
      "definition": "Multiplying w by (1 - eta*lambda) during weight updates, equivalent to L2 penalty for vanilla SGD.",
      "relevance": "Prevents exploding parameter magnitudes and overfit memorization."
    },
    {
      "term": "Gradient Clipping",
      "definition": "Rescaling gradient vector g whenever ||g||_2 exceeds threshold C.",
      "relevance": "Essential safety valve against exploding gradients in deep nets."
    },
    {
      "term": "Update-to-Weight Ratio",
      "definition": "Scalar diagnostic ||eta * grad|| / ||w|| tracking relative parameter change per iteration.",
      "relevance": "Healthy values around ~1e-3 flag balanced learning rates."
    }
  ],
  "studioMode": "descent",
  "formulas": [
    {
      "name": "Linear / Logistic Simultaneous Parameter & Bias Updates (with L2 on w only)",
      "equation": "w^(t+1) = (1 - eta * lambda) * w^(t) - eta * grad_w L(w^(t), b^(t))   |   b^(t+1) = b^(t) - eta * dL/db",
      "note": "Never regularize intercept `b` (`lambda` multiplies `w` only) so shifting target labels by `+100` shifts `b` cleanly without penalty!"
    },
    {
      "name": "Global L2 Norm Gradient Clipping Safety Rule",
      "equation": "if ||g||_2 > C:   g_clipped = g * (C / ||g||_2)   else:   g_clipped = g",
      "note": "Preserves exact unit descent direction `-g / ||g||` while guaranteeing single step size never exceeds `eta * C`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Numerical Bug Hunt (`Simultaneous vs. Broken Sequential Weight Update`)",
      "title": "Catching Silent Direction Drift When Updating `w_0` Before Recomputing `dJ/dw_1`",
      "detail": "On exact quadratic `J(w0, w1) = (2*w0 + 3*w1 - 5)^2`, evaluating gradients synchronously from `w^(0) = [0, 0]` points cleanly along **`[2, 3]`**! Mutating `w_0` BEFORE computing `g_1` changes residual `(2*w0_new + 3*w1 - 5)`—producing **warped coordinate path**, differing immediately on Step 1!",
      "outcome": "Quantifies why frozen parameter snapshots are mandatory."
    }
  ],
  "pitfalls": [
    "Mutating **`w_0` in place** inside a loop before evaluating partial derivatives for `w_1, w_2, ..., b`!",
    "Applying **L2 Weight Decay to bias `b`** (`biases only shift global mean prediction and shouldn't be shrunk toward zero!`).",
    "Adding **`+ eta * grad` instead of `- eta * grad`** (`Gradient ASCENT drives loss monotonically UP to NaN!`)."
  ],
  "bestPractices": [
    "Compute entire vector `[grad_w, grad_b]` first into temporaries, THEN apply parameter updates simultaneously.",
    "Exclude biases and Normalization `gamma/beta` parameters from Weight Decay (`wd = 0.0`).",
    "Track update ratio `||eta * grad|| / ||w||` during first 50 iterations to confirm `~1e-3` healthy movement."
  ],
  "hintPrompt": "You initialize `w_0 = 2.0, b = 1.0`, compute gradients `dJ/dw_0 = -4.0` and `dJ/db = +2.0`, use `eta = 0.1`, and apply L2 decay `lambda = 0.5` ONLY on `w_0`. Compute `w_0^(1)` and `b^(1)` carefully!",
  "diagnosticQuestions": [
    {
      "id": "gd6_q1",
      "scenario": "Why should bias parameter b generally NOT receive L2 weight decay during weight updates?",
      "options": [
        {
          "label": "A",
          "text": "Because b has no gradient"
        },
        {
          "label": "B",
          "text": "Because bias controls only baseline vertical offset independent of input feature scaling, so decaying b toward 0 adds systematic underfitting bias!"
        },
        {
          "label": "C",
          "text": "Because Python floats cannot store negative biases"
        },
        {
          "label": "D",
          "text": "Because weight decay multiplies gradients by zero"
        }
      ],
      "correct": "B",
      "explanation": "Regularizing w suppresses sensitivity to noisy features, while bias merely shifts the overall baseline prediction."
    },
    {
      "id": "gd6_q2",
      "scenario": "Given w = [3.0, -4.0], grad = [5.0, -10.0], eta = 0.2, without decay, what is w_new?",
      "options": [
        {
          "label": "A",
          "text": "[2.0, -2.0]"
        },
        {
          "label": "B",
          "text": "[4.0, -6.0]"
        },
        {
          "label": "C",
          "text": "[2.0, -6.0]"
        },
        {
          "label": "D",
          "text": "[-2.0, +6.0]"
        }
      ],
      "correct": "A",
      "explanation": "w_new = [3.0 - 0.2*(5.0), -4.0 - 0.2*(-10.0)] = [3.0 - 1.0, -4.0 + 2.0] = [2.0, -2.0]."
    }
  ],
  "teacherNote": "Verify BOTH **Vectorized L2 Weight Decay (`w <- (1-eta*lam)w - eta*g` vs bias `b <- b - eta*g_b`)** AND **Norm Gradient Clipping (`||g|| <= C`) + Synchronous Update Isolation** cleanly in `Topic 6 Lab`!"
};

export default function Topic6() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="weight_update_simultaneous_l2_clip_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
