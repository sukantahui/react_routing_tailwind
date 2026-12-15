import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic3_files/gradient_steepest_ascent_and_gradcheck_lab.py?raw";
import noteText from "./topic3_files/topic3_notes.txt?raw";
import questions from "./topic3_files/topic3_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Gradient concept",
  "badgeCategory": "Directional Calculus • Partial Derivatives, Steepest Ascent & Numerical Gradcheck",
  "heroSummary": "The **Gradient `grad J(theta) = [dJ/dtheta_1, ..., dJ/dtheta_P]^T`** stacks every single partial derivative into one multi-dimensional vector—mathematically guaranteed by the directional derivative formula to point in the **EXACT direction of steepest uphill ascent (`making -grad J the sharpest downhill path!`)**!",
  "kpis": [
    {
      "label": "Definition",
      "value": "[dJ/dw_1 ... dJ/dw_P]",
      "sub": "Vector same shape as theta!"
    },
    {
      "label": "Direction Proof",
      "value": "Steepest UPHILL!",
      "sub": "u_hat . grad J peaks at u_hat || +grad"
    },
    {
      "label": "Zero Contour",
      "value": "Orthogonal to Contours",
      "sub": "90 deg to level curves J(theta) = c"
    },
    {
      "label": "Bug Detector",
      "value": "Central Finite Diff",
      "sub": "Error O(eps^2) verifies backprop!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Collecting All Axis Slopes Into One Directional Compass Vector",
      "body": "Each single **partial derivative `dJ / dw_j`** asks: *'Hold every other weight frozen—if I nudge `w_j` positively by tiny `dw`, how fast does `J` climb?'* Packing all `P` scalar slopes together gives the **Gradient Vector `grad_w J in R^P`** (`same exact matrix/vector dimensions as w!` ). Evaluating at any point `w` immediately exposes **WHICH weights hurt cost fastest** and **WHICH way to nudge**!",
      "bulletPoints": [
        "Positive `dJ / dw_j = +5.0`: increasing `w_j` pushes loss UP -> so **decrease `w_j`**!",
        "Negative `dJ / dw_j = -3.0`: increasing `w_j` drops loss DOWN -> so **increase `w_j`**!",
        "Zero `dJ / dw_j = 0.0`: flat plateau (`local min, max, or saddle point`!)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Cauchy-Schwarz Proof: Why `-grad J` Is Strictly the Steepest Downhill Direction",
      "body": "Consider stepping tiny distance `eps` in ANY unit direction **`u` (`||u||_2 = 1`)**: Taylor's 1st-order expansion reads **`J(w + eps u) ≈ J(w) + eps * (grad J(w) . u)`** = `J(w) + eps ||grad J|| cos(theta)`! Minimum possible loss (`steepest drop`!) occurs strictly when `cos(theta) = -1.0` (`theta = 180 deg`), proving mathematically **`u* = -grad J / ||grad J||_2`** drops cost faster per millimeter than EVERY rival direction in `R^P`!",
      "bulletPoints": [
        "**Level-Curve Orthogonality**: moving tangent (`cos = 0`, `90 deg` perpendicular to gradient) keeps height `J` locally unchanged (`contour tangent`!).",
        "**Curse-Breaking**: instead of testing `+eps` on 1,000,000 axes one-by-one (`O(P^2)` slow finite diffs!), **Backprop** computes ALL `1,000,000` components of `grad J` simultaneously in **ONE backward pass (`O(P)`!)**!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Numerical Gradient Checking (`Central Difference`) to Catch Backprop Algebra Bugs",
      "body": "Hand-coding vectorized gradients (`matrix transposes, chain masks, sign flips`) easily drops a `1/N` factor or transpose! Before trusting any custom optimizer, run **Central Finite-Difference Verification** on random weights (`never exact 0!` ): **`[J(w + eps e_j) - J(w - eps e_j)] / (2 * eps)`** (`with eps = 1e-6`). Relative error **`||grad_analytic - grad_num|| / (||a|| + ||n||) < 1e-7`** guarantees 100% exact analytical derivatives!",
      "bulletPoints": [
        "**Why Central Diff (`2*eps`) beats Forward Diff (`+eps`)?** Taylor even terms cancel cleanly, shrinking truncation error from `O(eps)` down to **`O(eps^2) = 1e-12`!**",
        "Don't pick `eps` too tiny (`1e-15` causes catastrophic floating-point subtraction roundoff!): **`eps = 1e-5` or `1e-6`** is ideal for `float64`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Local Gradients Guide Fast vs. When Gradient Pathologies Appear",
      "body": "Remember **gradients are purely LOCAL (`measuring infinitesimal tangent right beneath theta_t`)**—on gently curved bowls, negative local gradient aims accurately; across twisted narrow ravines (`high kappa`), steep canyon walls trick local gradients into pointing sideways (`zig-zagging`!). Also watch **Exploding Gradients (`||grad|| > 100`)** cured by **`clip_grad_norm(max_norm=1.0)`**, and **Vanishing Gradients (`||grad|| < 1e-7`)**!",
      "bulletPoints": [
        "Track **`||grad J||_2` norm** every training epoch—sudden spikes to `1e4` predict `NaN` explosion BEFORE weights break!",
        "**Gradient Clipping** rescales `grad = grad * (max_norm / ||grad||)` preserving exact downhill angle while bounding step size!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "3D Topographic Map Arrows Always Crossing Contour Rings at 90 Degrees",
      "text": "Look at concentric elevation rings on a hiking map (`J = 10, 20, 30`): walking *along* an elevation ring stays level (`tangent`). The **Gradient Arrow `grad J`** crosses EVERY contour line straight at **90 degrees uphill**—so turning 180 degrees around (`-grad J`) sends water rushing fastest straight down into the lake!"
    }
  ],
  "comparisonTable": {
    "title": "Scalar Derivative vs. Gradient Vector vs. Finite Difference Audit",
    "headers": [
      "Concept",
      "Mathematical Form",
      "Dimension / Output",
      "Key Role in ML"
    ],
    "rows": [
      [
        "**Partial Slope `dJ/dw_j`**",
        "Limit varying `w_j` strictly alone",
        "Single scalar `in R`",
        "Measures sensitivity of weight #`j`"
      ],
      [
        "**Gradient Vector `grad J`**",
        "`[dJ/dw_1, ..., dJ/dw_P]^T`",
        "Vector `R^P` (**matches `w`!**)",
        "**Exact steepest ascent direction (`-grad` = descent!)**"
      ],
      [
        "**Jacobian Matrix `J_f`**",
        "`[df_i / dx_j]` across vector output `f`",
        "Matrix `(M x D)`",
        "Multi-output chain rule (`Softmax`)"
      ],
      [
        "**Central Finite Diff**",
        "`(J(w+eps*e) - J(w-eps*e)) / (2*eps)`",
        "`O(eps^2)` accurate probe",
        "Debugs analytical backprop (`rel err < 1e-7`)!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Gradient Vector (grad J)",
      "definition": "Vector collecting all first partial derivatives wrt trainable parameters theta, pointing steepest uphill.",
      "relevance": "Core compass direction behind all gradient-based learning."
    },
    {
      "term": "Directional Derivative",
      "definition": "Rate of function ascent along unit vector u_hat given cleanly by dot product (grad J . u_hat).",
      "relevance": "Proves via Cauchy-Schwarz that -grad J maximizes drop rate."
    },
    {
      "term": "Central Finite Difference",
      "definition": "Two-sided symmetric slope probe [f(x+eps)-f(x-eps)] / (2*eps) achieving O(eps^2) truncation accuracy.",
      "relevance": "Gold-standard debugging verification for analytical gradients."
    },
    {
      "term": "Gradient Norm Clipping",
      "definition": "Rescaling grad vector if ||grad||_2 > M down to max_norm M without changing downhill direction.",
      "relevance": "Stops extreme exploding-gradient NaN crashes in RNNs/LLMs."
    }
  ],
  "studioMode": "descent",
  "formulas": [
    {
      "name": "Directional Derivative Proof (`Steepest Descent = -grad J / ||grad J||`)",
      "equation": "D_u J(w) = grad J(w) . u  =  ||grad J(w)||_2 * cos(theta)   ==>   Minimized at theta = 180 deg  (u* = -grad J / ||grad J||)",
      "note": "No unit step in ALL of `R^P` reduces cost `J` faster locally than opposite the gradient vector!"
    },
    {
      "name": "Central Difference Verification & Relative Error Metric",
      "equation": "g_num[j] = [ J(w + eps*e_j) - J(w - eps*e_j) ] / (2 * eps)   |   RelErr = ||g_ana - g_num|| / (||g_ana|| + ||g_num||) < 1e-7",
      "note": "Always use **`eps = 1e-6`** cleanly in float64 (`1e-12` subtraction truncation ruins accuracy!)."
    }
  ],
  "caseStudies": [
    {
      "domain": "Empirical Cauchy-Schwarz & Contour Orthogonality Proof (`10,000` Directions)",
      "title": "Verifying `-grad J` Beats Every Random Direction Around Elliptical Loss",
      "detail": "Evaluate elliptical cost `J(w) = 2(w_1 - 1)^2 + 5(w_2 + 2)^2` at test point `w = [3, 0]`: **`grad J = [8, +20]`**. Compare small step drop `J(w) - J(w + 1e-4 * u)` across `10,000` random unit vectors `u`: **EXACT unit vector `-grad / ||grad||`** achieves the absolute deepest loss reduction across ALL `10,000` competitors, AND contour tangent `[-20, +8]` drops cost **`0.000`** (`orthogonal!` )!",
      "outcome": "Proves both steepest-descent optimality and contour perpendicularity directly."
    }
  ],
  "pitfalls": [
    "Thinking **gradient `grad J` points downhill (`wrong!` `+grad` always points steepest UPHILL; you MUST subtract `-eta * grad J` to descend!)**.",
    "Setting **`eps = 1e-12` or `1e-15`** in finite differences (`floating-point catastrophic cancellation corrupts numeric checks cleanly!` Use `1e-6`).",
    "Running finite-difference gradient checks strictly ON non-differentiable ReLU/Hinge kinks (`perturb inputs cleanly away from zero kinks`)."
  ],
  "bestPractices": [
    "Always run a **Central-Difference Gradient Check (`rel error < 1e-7`)** whenever deriving new custom loss or layer backprop formulas.",
    "Monitor **`||grad||_2`** norm logs alongside Loss curves—enable **Gradient Norm Clipping** whenever transient spikes appear.",
    "Remember gradient vectors ALWAYS match exact **shape of parameters `theta`** (`useful shape sanity check!` )."
  ],
  "hintPrompt": "At `w = [2, -1]` on `J(w_1, w_2) = 3 w_1^2 + w_2^2`, compute **`grad J(2, -1)`** (`direction steepest uphill`), state the **exact steepest downhill direction**, AND write a vector **90-degree tangent along the contour line** where instantaneous change equals zero!",
  "diagnosticQuestions": [
    {
      "id": "gd3_q1",
      "scenario": "Which direction does the gradient vector +grad_theta J(theta) always point?",
      "options": [
        {
          "label": "A",
          "text": "Steepest UPHILL ascent (requiring negative step -eta * grad J to minimize cost!)"
        },
        {
          "label": "B",
          "text": "Directly downhill toward global minimum"
        },
        {
          "label": "C",
          "text": "Tangent parallel along level curves"
        },
        {
          "label": "D",
          "text": "Toward coordinate origin (0,0)"
        }
      ],
      "correct": "A",
      "explanation": "Directional derivative grad J . u maximizes positively at u || +grad J and minimizes negatively at u || -grad J."
    },
    {
      "id": "gd3_q2",
      "scenario": "Why does Central Finite Difference [f(w+eps) - f(w-eps)] / (2*eps) catch backprop bugs far better than Forward Difference [f(w+eps) - f(w)] / eps?",
      "options": [
        {
          "label": "A",
          "text": "Symmetric +-eps cancellation eliminates O(eps) quadratic error terms, achieving O(eps^2) (~1e-12 at eps=1e-6!) precision"
        },
        {
          "label": "B",
          "text": "It runs in O(1) without evaluating f twice"
        },
        {
          "label": "C",
          "text": "It works even at ReLU kinks cleanly"
        },
        {
          "label": "D",
          "text": "Forward difference reverses gradient sign"
        }
      ],
      "correct": "A",
      "explanation": "Second-order Taylor expansions of f(w+eps) and f(w-eps) subtract out eps^2 error terms cleanly."
    }
  ],
  "teacherNote": "Have students run `Topic 3 Lab` verifying ALL THREE pillars numerically: **(1) `-grad / ||grad||` beats `10,000` random directions on steepest descent drop**, **(2) Tangent `[-g2, g1]` drops `0.000` (`orthogonal to contour`)**, and **(3) Central Finite Difference matches Logistic Backprop to `< 1e-10` relative error (`far sharper than Forward Diff!`)**!"
};

export default function Topic3() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="gradient_steepest_ascent_and_gradcheck_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
