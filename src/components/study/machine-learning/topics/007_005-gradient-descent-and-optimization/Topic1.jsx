import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic1_files/loss_functions_mse_mae_huber_lab.py?raw";
import noteText from "./topic1_files/topic1_notes.txt?raw";
import questions from "./topic1_files/topic1_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Loss function",
  "badgeCategory": "Per-Sample Error Signal • Regression (MSE, MAE, Huber) & Classification (BCE, CE)",
  "heroSummary": "A **Loss Function `L(y_i, y_hat_i)`** translates real-world prediction mistakes on a **single training sample `(x_i, y_i)`** into a non-negative scalar error score whose **gradient slope dictates optimization urgency**—separating **quadratic outlier-sensitive `MSE`**, **robust median-seeking `MAE`**, **hybrid smooth `Huber`**, and **calibrated `Cross-Entropy` / `Hinge`**!",
  "kpis": [
    {
      "label": "Regression MSE",
      "value": "(y - y_hat)^2",
      "sub": "Unique smooth L2 mean minimizer"
    },
    {
      "label": "Robust MAE / Huber",
      "value": "|y - y_hat| / Delta",
      "sub": "Resists outliers (gradient capped!)"
    },
    {
      "label": "Binary Classify",
      "value": "BCE Log-Loss",
      "sub": "-[y ln p + (1-y) ln(1-p)]"
    },
    {
      "label": "Rule #1",
      "value": "Differentiable Surrogate",
      "sub": "Non-negative scalar >= 0"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Mapping Single-Example Discrepancy Into Smooth Downhill Optimization Signals",
      "body": "Evaluate how badly prediction `y_hat_i` missed target `y_i` using a scalar **`L(y_i, y_hat_i) >= 0`** (`0` iff perfect!). Every distinct machine-learning loss shapes **two traits**: **(1) Optimal Point Summary** (`what statistic wins cleanly at zero noise: Mean vs Median vs Probability`!), and **(2) Error Tail Slope** (`does a `10x` wild outlier push gradient `10x` harder or stay capped at `1.0`?`).",
      "bulletPoints": [
        "**`MSE` (`Squared Error`)**: predicts **Conditional Mean `E[y | x]`** (`steep linear gradient 2*(y_hat - y)`!).",
        "**`MAE` (`Absolute L1 Error`)**: predicts **Conditional Median** (`constant +-1 slope ignores wild outliers, kink at 0!` ).",
        "**`Huber Loss` (`Smooth L1`)**: behaves like **`0.5 * e^2`** cleanly near zero (`|e| <= delta`) and **`delta*(|e| - 0.5*delta)`** linearly outside!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Loss Shape Selection Can Double Model Robustness Overnight",
      "body": "Watch what happens when **`5%` of real-estate prices contain wild `10x` typos (`$9,000,000` instead of `$900,000`)**: **MSE** squares error differences (`81,000,000x`!), yanking the entire regression line sharply upward toward corrupt rows! Swapping cleanly to **Huber Loss** keeps smooth differentiable quadratic precision near normal homes while capping typo slopes identically at `+-delta`!",
      "bulletPoints": [
        "Equivalently in classification: **Binary/Categorical Cross-Entropy** penalizes confident errors cleanly without MSE sigmoid saturation!",
        "**`0-1` Misclassification Error** lacks gradient (`flat step`), requiring convex surrogates (**BCE** or **Hinge**)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Comparing Derivative Signatures Across Regression & Classification Losses",
      "body": "Inspect **`dL / dy_hat`** directly to predict how Gradient Descent behaves on big mistakes vs small jitters: **MSE derivative `2 * e`** fades cleanly toward zero right at target (`fast exact stopping`) yet explodes on outliers; **MAE derivative `sgn(e)`** never shrinks cleanly near zero (`bounces +-eta` around minimum unless decaying `eta`); **Huber** achieves **BOTH** clean quadratic settling near `0` AND bounded constant `+-delta` outlier defense!",
      "bulletPoints": [
        "**MSE**: `dL/dy_hat = (y_hat - y)` -> grows linearly without bound on anomalies.",
        "**MAE**: `dL/dy_hat = +1 / -1` -> bounces continuously near zero if LR stays fixed.",
        "**Huber (`delta = 1.0`)**: `e` inside `|e| <= 1`, `+-1` outside (`smooth best of both!` )."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing the Right Loss Function Strictly by Problem Physics",
      "body": "Use **MSE** when target noise is clean symmetric Gaussian (`variance minimization`, physical sensors). Switch to **Huber (`delta`)** or **MAE** on skewed prices, finance, or noisy logs plagued by extreme spikes. Use **Binary/Categorical Cross-Entropy** whenever **calibrated probabilistic forecasts** matter, and **Hinge Loss** when **sparse hard-margin boundaries** take top priority.",
      "bulletPoints": [
        "**Log-Cosh (`ln(cosh(e))`)**: infinitely smooth twice-differentiable Huber cousin.",
        "Always clip predicted probabilities (`1e-12 .. 1 - 1e-12`) or use fused `logits` APIs inside Cross-Entropy so **`ln(0) = -inf` never crashes!**"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Parking Sensor Alarms: Gentle Quadratic Touch vs. Capped Siren (`Huber`)",
      "text": "**MSE** yells proportionally louder forever (`if 100ft off, 100x scream; if 1,000ft off, ear-splitting 1,000x explosion!`). **MAE** yells at constant max volume even `0.1` inch from zero (`causes jumpy twitching near target!` ). **Huber** whispers gently smoothly near zero so you park effortlessly, while capping far screams cleanly!"
    }
  ],
  "comparisonTable": {
    "title": "Regression & Classification Loss Functions: Derivatives, Targets & Outlier Defense",
    "headers": [
      "Loss Name",
      "Formula `L(y, f)`",
      "Gradient `dL / df`",
      "Converges Toward",
      "Outlier Robust?"
    ],
    "rows": [
      [
        "**`MSE` (`L2`)**",
        "`0.5 * (f - y)^2`",
        "`f - y` (linear growth!)",
        "Conditional **Mean**",
        "**Weak (`quadratic blowup`)**"
      ],
      [
        "**`MAE` (`L1`)**",
        "`|f - y|`",
        "`sgn(f - y)` (`kink at 0`)",
        "Conditional **Median**",
        "**Strong (`constant +-1`)**"
      ],
      [
        "**`Huber` (`delta`)**",
        "`0.5 e^2` (`|e|<=d`), `d(|e|-0.5d)`",
        "`clip(e, -d, +d)`",
        "Smooth **Mean-Median**",
        "**Strong + Smooth!**"
      ],
      [
        "**Binary `BCE`**",
        "`-[y ln p + (1-y) ln(1-p)]`",
        "`p - y` (with Sigmoid `f`)",
        "Calibrated **`P(y=1|x)`**",
        "Moderate (`bounded 1.0`)"
      ],
      [
        "**`Hinge` (`SVM`)**",
        "`max(0, 1 - y*f)`",
        "`0` (`yf>1`), `-y` (`yf<1`)",
        "Max-Margin boundary",
        "**Strong (`bounded 1.0`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pointwise Loss L(y_i, y_hat_i)",
      "definition": "Per-example penalty measuring mismatch between true target y_i and single prediction y_hat_i.",
      "relevance": "Distinct from full-dataset regularized Objective J(theta)."
    },
    {
      "term": "Huber Loss (Smooth L1)",
      "definition": "Hybrid convex loss blending smooth squared L2 inside threshold |e| <= delta with robust linear L1 slope +-delta outside.",
      "relevance": "Used extensively in object detection bounding-box regression (YOLO/Faster-RCNN) & noisy regression."
    },
    {
      "term": "Cross-Entropy (Log Loss)",
      "definition": "Information-theoretic divergence -sum y_k ln(p_k) measuring negative log probability assigned to truth.",
      "relevance": "Canonical calibrated loss for neural classification."
    },
    {
      "term": "Gradient Explosion on Outliers",
      "definition": "Unbounded MSE linear gradient (f - y) hijacking regression lines toward rare huge corruptions.",
      "relevance": "Primary reason to swap MSE -> Huber on skewed datasets."
    }
  ],
  "studioMode": "landscape",
  "formulas": [
    {
      "name": "Huber Loss & Clipped Gradient Identity (`Best of MSE & MAE`)",
      "equation": "L_delta(e) = { 0.5 * e^2  if |e| <= delta,   delta * (|e| - 0.5*delta)  if |e| > delta }\ndL_delta / de = clip(e, -delta, +delta)     where e = y_hat - y",
      "note": "Look how intuitive **`dL / de = clip(e, -delta, +delta)`** is—literally clipped gradient descent right at threshold `delta`!"
    },
    {
      "name": "Asymmetric Quantile (Pinball) Loss (`Predicting Upper/Lower Percentiles q`)",
      "equation": "L_q(y, y_hat) = max( q*(y - y_hat),  (q - 1)*(y - y_hat) )     [q = 0.5 ==> exact 0.5 * MAE!]",
      "note": "Setting **`q = 0.90`** charges `9x` more for under-predicting demand than over-predicting (`supply chain inventory optimization!`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Skewed Income / House Price Corruption (`MSE Wreck vs Huber Resilience`)",
      "title": "Containing `3` Extreme `$10M` Outliers Inside `100` Normal `$200k` Homes",
      "detail": "Simulate `y = 2.0 * x + 1.0` over `100` clean homes, then corrupt strictly `3` points with `+40.0` errors. **OLS `MSE`** slope twists sharply upward (`2.0 -> 3.15`!), ruining predictions on all `97` clean homes! **Huber GD (`delta = 1.0`)** caps those 3 crazy gradients cleanly at `+1.0`, locking learned slope squarely at **`~2.02` (`< 1%` error on clean test homes!)**!",
      "outcome": "Visually decisive justification for Huber over MSE on real-world tabular prices."
    }
  ],
  "pitfalls": [
    "Using **`L1 / MAE` with a constant non-decaying learning rate** (`gradients never shrink below +-1 -> bounces endlessly around target without settling!` ).",
    "Calling raw **`ln(p)` inside custom BCE** without `np.clip(p, 1e-12, 1 - 1e-12)` or logits stabilization (`exact p=0 hits -inf -> NaN!` ).",
    "Confusing **Loss Function (`per-sample error L(y_i, y_hat_i)`)** with **Objective Function (`dataset average + L1/L2 regularizer J(theta)`)**."
  ],
  "bestPractices": [
    "Start clean regression with **MSE**; inspect residuals—if heavy outlier tails (`|z-score| > 4`) exist, switch immediately to **Huber Loss (`SmoothL1`)**.",
    "Use **`BCEWithLogits` / `CrossEntropyLoss(logits)`** cleanly to stop `log(0)` numerical NaNs.",
    "Decay learning rates when optimizing non-smooth **`MAE`** or **`Hinge`** near their zero-kink valleys."
  ],
  "hintPrompt": "Inspect gradient **`dL / de = clip(e, -1.0, +1.0)`** for **`Huber (delta = 1.0)`** compared against `MSE` (`e`) and `MAE` (`sgn(e)`): what happens to **`Huber`**, **`MSE`**, and **`MAE`** at tiny error `e = 0.01` vs huge anomaly `e = +50.0`?",
  "diagnosticQuestions": [
    {
      "id": "gd1_q1",
      "scenario": "Why does Huber Loss (delta = 1.0) resolve BOTH MSE's outlier explosion AND MAE's near-zero oscillation?",
      "options": [
        {
          "label": "A",
          "text": "Its gradient acts smoothly like e for tiny errors |e| <= 1 (settling without bouncing!) and caps strictly at +-1 for large errors |e| > 1 (resisting anomalies!)"
        },
        {
          "label": "B",
          "text": "Huber ignores all errors completely"
        },
        {
          "label": "C",
          "text": "Huber squares extreme e = +50 anomalies"
        },
        {
          "label": "D",
          "text": "Huber converts regression into Softmax"
        }
      ],
      "correct": "A",
      "explanation": "dL_Huber/de = clip(e, -delta, +delta) unites smooth quadratic convergence near 0 with robust linear caps on extreme residuals."
    },
    {
      "id": "gd1_q2",
      "scenario": "If you optimize MAE (|y - y_hat|) using Gradient Descent with fixed un-decayed learning rate eta = 0.2, why does prediction fail to hit exact target?",
      "options": [
        {
          "label": "A",
          "text": "Because MAE slope stays strictly +-1 everywhere nonzero—steps always jump +-0.2 back and forth across target unless eta decays!"
        },
        {
          "label": "B",
          "text": "Because MAE is non-convex"
        },
        {
          "label": "C",
          "text": "Because MAE explodes to NaN"
        },
        {
          "label": "D",
          "text": "Because MAE requires matrix inversion"
        }
      ],
      "correct": "A",
      "explanation": "Constant unit derivative amplitude forces fixed steps +-eta around the median kink instead of shrinking toward zero."
    }
  ],
  "teacherNote": "Verify **MSE Wreck (`3` extreme outliers tilting slope wildly) vs Huber Clean Recovery (`< 2%` slope error!)** AND **`MAE` Fixed-LR `+-0.2` Bouncing Around Minimum vs Smooth Huber/MSE Settling** directly in `Topic 1 Lab`!"
};

export default function Topic1() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="loss_functions_mse_mae_huber_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
