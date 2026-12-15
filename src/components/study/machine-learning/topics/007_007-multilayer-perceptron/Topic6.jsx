import React from "react";
import MLPTopicShell from "../../mlp/MLPTopicShell";
import labCode from "./topic6_files/mlp_loss_logsumexp_bce_l2_lab.py?raw";
import noteText from "./topic6_files/topic6_notes.txt?raw";
import questions from "./topic6_files/topic6_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Loss calculation",
  "badgeCategory": "Scalar Quality Signal • MSE vs Huber, Binary BCE, Softmax CE + L2 Frobenius Regularization",
  "heroSummary": "**MLP Loss Calculation** compresses high-dimensional forward predictions `y_hat` and targets `y` down into **one scalar training score `J(theta)`**—choosing strictly between **MSE / Huber** (`Regression`), **Binary Log-Loss (`BCE`)**, and **Multi-Class Softmax Cross-Entropy (`-ln p_true`)** plus **L2 Frobenius Weight Decay** & **Label Smoothing**!",
  "kpis": [
    {
      "label": "Regression Scalar",
      "value": "MSE / Huber",
      "sub": "Penalizes continuous errors; Huber clips outliers!"
    },
    {
      "label": "Binary Log-Loss",
      "value": "-mean(y ln p + (1-y) ln(1-p))",
      "sub": "Strongly punishes confident wrong probabilities!"
    },
    {
      "label": "Multi-Class CE",
      "value": "-mean ln(p_true_class)",
      "sub": "Fused LogSumExp stops exp()/log(0) NaN crashes!"
    },
    {
      "label": "Full MLP Objective",
      "value": "L_data + (lam/2) sum||W||^2",
      "sub": "Penalizes Weight matrices ONLY — zero bias decay!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Computing Batch Data Loss + Weight Penalty Safely Into Single Scalar `J`",
      "body": "After Forward Propagation outputs batch logits `Z^(L)` (`shape (B, K)`), Loss Calculation executes **3 sequential steps**: **(1) Data Fidelity Loss `L_data`** (`MSE/Huber` on linear `y_hat` or numerically stable `LogSumExp Cross-Entropy` directly on raw logits `Z^(L)`!); **(2) Complexity Penalty `L_reg = (lambda / 2) * sum_{l=1}^L ||W^(l)||_F^2`** (`summing squared matrix entries across weight matrices only, excluding biases b!` ); **(3) Total Objective `J = L_data + L_reg`**!",
      "bulletPoints": [
        "Notice **`sum_{k} y_k * ln(p_k)` simplifies identically to `-ln(p_true_class)`** for crisp integer class indices `y_idx` (`0..K-1`)—saving O(K) useless multiplications by zero!",
        "Normalize `L_data` strictly by **`1 / B` (`mean`, NOT `sum`)** so gradients stay batch-size invariant."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive `log(softmax(z))` Crashes With `NaN` vs. Fused LogSumExp Safety",
      "body": "Suppose confident MLP logits hit `z = [120, -40, 0]`: naive `exp(120)` overflows Float16 (`max 65,504!`), or confident wrong prediction `p = 1e-40` underflows to exact `0.0` in float32, turning `-ln(0.0)` straight into **`+Inf -> NaN`**! **Fused LogSumExp (`logsumexp(z) = M + ln sum exp(z - M)` where `M = max(z)`)** computes exact Cross-Entropy directly from raw logits **`L = logsumexp(z) - z_{true}`** with **ZERO possibility of overflow OR `log(0)` crash!**",
      "bulletPoints": [
        "**Confident Error Asymmetry**: predicting `p = 0.01` when `y = 1` scores tiny `0.98` MSE vs massive **`4.605`** Cross-Entropy (`driving steep urgent gradient `-0.99` directly down to correct mistake!` ).",
        "Adding **Label Smoothing (`0.9` on true class, `0.1/(K-1)` elsewhere)** stops MLP logits growing toward `+Infinity` over late epochs (`reduces overconfidence & improves calibration!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Combining Multi-Class Cross-Entropy With L2 Frobenius Weight Decay & Class Weights",
      "body": "On imbalanced MLP classifiers (`95% Class 0, 5% Class 1`), weight Cross-Entropy loss inversely to class frequency (**`w_c * (-ln p_c)`**), OR tune post-hoc thresholds! Track **`L_data` and `L_reg` separately** in logs (`so regularization penalty drop doesn't trick you into thinking predictive fit improved!`), summing total gradients cleanly: **`dW^(l) += lambda * W^(l)`**!",
      "bulletPoints": [
        "Verify **`CE(random uniform p=1/K) == ln(K)`** as automated test assertion before epoch 1.",
        "With `L2` active on weights only (`not biases!`), `dJ/db` receives zero regularization penalty."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Selecting Exact MLP Loss Functions Across Real Problem Variations",
      "body": "Pick **(1) Smooth MSE (`Clean Continuous`)** or **Huber (`Noisy Sensor Outliers`)**, **(2) Fused `BCEWithLogitsLoss`** (`Binary or Non-Exclusive Multi-Label Tags`), **(3) Fused `CrossEntropyLoss` + optional Label Smoothing `0.05..0.10`** (`1-of-K Multi-Class`)! Never normalize probabilities twice into fused logit losses!",
      "bulletPoints": [
        "Keep **`reduction='mean'`** across batches cleanly; sum gradients divided by K only during manual Gradient Accumulation.",
        "Inspect `loss = NaN`? Check extreme logits before logsumexp OR excessive LR > 2/L immediately."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Judge's Scorecard With Strict Overconfidence Penalty (`Log-Loss` vs Gentle `MSE`)",
      "text": "Guessing `1%` rain when a hurricane strikes barely fines you `0.98` under squared error—yet **Log-Loss (`-ln 0.01 = 4.61`)** fines extreme arrogant blunders steeply toward `+Infinity`, forcing MLPs to calibrate probabilities honestly!"
    }
  ],
  "comparisonTable": {
    "title": "MLP Loss Function Calculation & Numerical Stability Reference",
    "headers": [
      "Loss Function",
      "Exact Formula",
      "Numeric Stabilization Trick",
      "Best Task Fit"
    ],
    "rows": [
      [
        "**Mean Squared Error**",
        "`(1/B) sum (y_hat - y)^2`",
        "Standardize target `y` if `|y| > 10^4`",
        "Clean continuous regression"
      ],
      [
        "**Huber (`Smooth L1`)**",
        "`0.5 e^2` (`|e|<=d`), `d(|e|-0.5d)` (`>d`)",
        "Bounded gradient +/-`delta` vs outliers!",
        "Noisy real-world regression (`prices/sensors`)"
      ],
      [
        "**Fused Binary BCE**",
        "`max(z,0) - z*y + ln(1 + e^-|z|)`",
        "**Zero overflow/log(0) for ALL `z`!**",
        "**Binary & Multi-Label MLP heads**"
      ],
      [
        "**Fused Multi-Class CE**",
        "`logsumexp(z) - z_{y_true}`",
        "**Subtract `M = max(z)` before `exp()`!**",
        "**1-of-K Classification MLPs**"
      ],
      [
        "**+ L2 Weight Decay**",
        "`+ (lam / 2) * sum ||W^(l)||_F^2`",
        "Apply strictly to weights `W`, skip biases `b`!",
        "Universal overfit prevention across deep MLPs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Fused LogSumExp CE",
      "definition": "Computing Cross-Entropy directly from raw logits via M + ln sum exp(z - M) - z_y without forming intermediate Softmax probabilities.",
      "relevance": "Completely eliminates exp() overflow and log(0) underflow crashes."
    },
    {
      "term": "Frobenius Norm Squared (||W||_F^2)",
      "definition": "Sum of squared values across every entry inside dense weight matrix W^(l).",
      "relevance": "Exact L2 complexity penalty term applied uniformly across MLP layers."
    },
    {
      "term": "Label Smoothing",
      "definition": "Softening hard [0, 1, 0] targets slightly (e.g. [0.05, 0.90, 0.05]) to cap extreme infinite logit growth.",
      "relevance": "Improves test probability calibration and resists label noise overfitting."
    },
    {
      "term": "Reduction='mean'",
      "definition": "Averaging sample losses across batch B so effective step gradients stay independent of batch size.",
      "relevance": "Prevents silent LR scaling shifts whenever changing batch size B."
    }
  ],
  "studioMode": "loss",
  "formulas": [
    {
      "name": "Overflow-Proof Binary & Multi-Class Logit Cross-Entropy Equations",
      "equation": "Stable BCE(z, y) = max(z, 0) - z * y + ln(1 + exp(-|z|))   |   Stable CE(z, y_idx) = max(z) + ln sum_k exp(z_k - max(z)) - z[y_idx]",
      "note": "Look carefully at `-|z|`: inside **`exp(-|z|)`**, the exponent is **ALWAYS `<= 0`** (`work cleanly even at z = +50,000 or -50,000!` )!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Naive Softmax `NaN` Crash at Extreme Logits (`z = +/- 2000`) vs. Fused LogSumExp Safety",
      "title": "Watching Naive `-ln(softmax(z))` Blow to `NaN` Instantly While Fused LogSumExp Remains Exact!",
      "detail": "Evaluating confident logits `z = [2000.0, -2000.0, 0.0]` (`y = 0` or `y = 1`): naive `exp(2000)` produces immediate **`Inf -> Inf / Inf -> NaN`!** Even clipped `p = 1e-18` rounds `0.0 -> Inf`. Evaluating exact algebraic identity **`max(z) + ln sum exp(z - max(z)) - z_y`** produces rock-solid exact **`0.0` (on `y=0`)** and exact **`4000.0` (on `y=1`)** with ZERO overflow!",
      "outcome": "Proves why frameworks strictly implement fused LogSumExp CE & `BCEWithLogitsLoss`."
    }
  ],
  "pitfalls": [
    "Passing **`Softmax(z)` outputs directly into `CrossEntropyLoss` (`double-normalization bug`)**.",
    "Evaluating naive `-y*np.log(p)` without `1e-15` epsilon OR fused logit form (`sudden NaN crash as soon as 1 confidence hits 1.0!` ).",
    "Using **`reduction='sum'`** without adjusting learning rate `eta` cleanly by batch size `1/B`."
  ],
  "bestPractices": [
    "Always compute classification training losses directly from **raw Output logits `Z`** using fused LogSumExp / `max(z,0)-zy+ln(1+e^-|z|)` identities.",
    "Apply L2 Weight Decay strictly onto **weight matrices `W`** while skipping biases `b`.",
    "Consider **`label_smoothing=0.05..0.10`** on noisy multi-class MLP labels."
  ],
  "hintPrompt": "Check stable Binary Cross-Entropy formula **`BCE(z, y) = max(z, 0) - z * y + ln(1 + exp(-|z|))`** when `z = +1,000` (`strong confident YES!`) and ground truth `y = 0` (`completely wrong!`). Notice why **`exp(-|1000|) ~ 0`**, leaving exact exact gradient-ready loss **`1,000.0`** without ANY float overflow!",
  "diagnosticQuestions": [
    {
      "id": "mlp6_q1",
      "scenario": "Why does `Fused CrossEntropyLoss` take raw unbounded Output Logits Z^(L) rather than Softmax probabilities P?",
      "options": [
        {
          "label": "A",
          "text": "Because Logits ignore true labels"
        },
        {
          "label": "B",
          "text": "Evaluating `M + ln sum exp(Z - M) - Z[y]` directly via LogSumExp eliminates exp() overflow and log(0) NaN crashes completely!"
        },
        {
          "label": "C",
          "text": "Because Softmax runs slower on negative biases"
        },
        {
          "label": "D",
          "text": "Because Cross-Entropy only works on MSE targets"
        }
      ],
      "correct": "B",
      "explanation": "Log-Sum-Exp cancellation avoids intermediate catastrophic exponentiation/log errors."
    },
    {
      "id": "mlp6_q2",
      "scenario": "With L2 Frobenius weight decay lambda = 0.01 added across MLP weight matrices (W1, W2), how does bias gradient dJ/db change?",
      "options": [
        {
          "label": "A",
          "text": "Increases by lambda * b"
        },
        {
          "label": "B",
          "text": "Unchanged (0 decay term)! Regularization excludes biases so baseline offsets shift cleanly unbiased!"
        },
        {
          "label": "C",
          "text": "Multiplied by ||W||_F^2"
        },
        {
          "label": "D",
          "text": "Drops to zero permanently"
        }
      ],
      "correct": "B",
      "explanation": "Only W matrices participate in ||W||_F^2 shrinkage; biases adapt purely to data residuals."
    }
  ],
  "teacherNote": "Verify ALL numeric loss & regularization properties inside `Topic 6 Lab`: **(1) Fused LogSumExp Safety at Extreme `z = [2000, -2000, 0]` (`exact 0.0 and 4000.0`, zero NaN!)**, **(2) Fused Stable Binary BCE `max(z,0) - zy + ln(1+e^-|z|)` matching standard BCE to `1e-13`**, AND **(3) Frobenius L2 Objective `DataLoss + 0.5*lam*sum||W||^2`!**"
};

export default function Topic6() {
  return (
    <MLPTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="mlp_loss_logsumexp_bce_l2_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
