import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic4_files/gradient_descent_lemma_and_init_lab.py?raw";
import noteText from "./topic4_files/topic4_notes.txt?raw";
import questions from "./topic4_files/topic4_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Gradient descent",
  "badgeCategory": "Iterative Descent • L-Smooth Descent Lemma, Stopping Criteria & Local Valleys",
  "heroSummary": "**Gradient Descent (`theta_{t+1} = theta_t - eta * grad J(theta_t)`)** turns calculus compasses into systematic convergence: proving via the **Descent Lemma (`L`-Smooth Taylor bound)** that ANY step size **`0 < eta < 2 / L`** strictly decreases convex loss every single iteration until settling cleanly at **`||grad J|| -> 0`**!",
  "kpis": [
    {
      "label": "Update Rule",
      "value": "w <- w - eta * grad J",
      "sub": "Repeat until gradient/step converges"
    },
    {
      "label": "Descent Lemma",
      "value": "0 < eta <= 1 / L",
      "sub": "Guaranteed drop by >= (eta/2)||g||^2!"
    },
    {
      "label": "Linear Rate",
      "value": "O( (kappa-1)/(kappa+1) )",
      "sub": "Geometric convergence on strong convex"
    },
    {
      "label": "Stop Triggers",
      "value": "||g||<eps | dJ<tol",
      "sub": "Plus max_epochs & val early stop"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Algorithm Anatomy: Initialize -> Evaluate -> Step Opposite Slope -> Repeat",
      "body": "Gradient Descent executes a crystal-clear 4-step iterative loop: **(1) Initialize** parameters `theta_0` (`0` for convex linear models; random Xavier/He symmetry-breaking for non-convex neural nets!); **(2) Forward & Grad**: compute `J(theta_t)` and slope `g_t = grad J(theta_t)`; **(3) Step Opposite Slope**: `theta_{t+1} = theta_t - eta * g_t`; **(4) Check Stopping Criteria** (`max_iters`, `||g_t|| < eps`, or `|J_{t+1} - J_t| < tol`).",
      "bulletPoints": [
        "Requires NO Hessian inversion (`O(P)` per step instead of `O(P^3)`!).",
        "Works identically across **OLS, Ridge, Logistic, Softmax, Hinge Subgradients, and Deep Backprop**.",
        "Self-damping near optimum: as `theta -> theta*`, **`||g_t|| -> 0`** automatically shrinks physical step size smoothly!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "The Descent Lemma: Why `J(theta_{t+1}) < J(theta_t)` Is Mathematically Guaranteed",
      "body": "For any `L`-smooth function (`max curvature <= L`), quadratic Taylor upper bound proves **`J(w - eta g) <= J(w) - eta * (1 - 0.5*L*eta) ||g||^2`**! As long as **`0 < eta < 2 / L`**, `(1 - 0.5*L*eta) > 0` GUARANTEES strict progress every step—and setting **`eta = 1 / L`** achieves exact optimal guaranteed drop **`J(w) - 1/(2L) ||g||^2`**, hitting minimum of 1D quadratics in ONE step!",
      "bulletPoints": [
        "If **`eta > 2 / L`**, `(1 - 0.5*L*eta)` turns **NEGATIVE**, causing **loss to bounce UP higher** until exploding!",
        "On `mu`-strongly convex functions, error shrinks **geometrically (`exponentially`)** each iteration (`O(kappa * ln(1/eps))` steps!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Practical Stopping Criteria & Avoiding Initialization Traps",
      "body": "Never run infinite epochs blindly OR stop strictly after `5` tiny steps! Combine three crisp checks: **(1) Gradient Norm Tolerance `||grad J|| < 1e-6`** (`near true flat minimum`), **(2) Relative Objective Change `|J_t - J_{t+1}| / |J_t| < 1e-7`**, and **(3) Validation Loss Patience (`Early Stopping`)**! On **non-convex neural nets**, initialize weights randomly (`never W = 0!` ) to break hidden unit symmetry so neurons specialize cleanly!",
      "bulletPoints": [
        "Warning: stopping early solely on `|J_t - J_{t+1}|` inside a **flat shallow plateau** mistakes crawling for true convergence—ALWAYS verify **`||grad||` too**!",
        "On convex OLS/LogReg, `w_0 = 0` vs random `w_0` MUST reach exact same `theta*`!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Plain Vanilla GD Excels vs. When Stochastic Variants & Momentum Take Over",
      "body": "Vanilla Full-Batch Gradient Descent shines on **clean convex moderate datasets (`N <= 20k`)** (`deterministic monotonic line, exact convergence verification`). When datasets grow huge (`N = 1M+`) or non-convex ravines slow vanilla GD (`kappa >> 100`), switch straight to **Mini-Batch SGD + Momentum / AdamW (`Topics 8–10`)** + **Learning Rate Schedules (`Topic 5 & 12`)**!",
      "bulletPoints": [
        "Watch out for **Multi-Modal Initializations**: non-convex nets can land in slightly different equivalent valleys (`ensemble them cleanly!` ).",
        "Always check `J_t <= J_{t-1}` on deterministic convex GD—any upward step immediately flags `eta > 2 / L` or a gradient bug!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Automatic Brakes Built Right Into the Slope (`Self-Damping Steps`)",
      "text": "Unlike fixed-step MAE guessing, smooth Gradient Descent scales step size cleanly by slope steepness **`eta * grad J`**: far up steep canyon ridges (`grad = 50`), you take giant energetic leaps; creeping onto the valley floor (`grad = 0.02`), your strides shrink seamlessly into millimeter precision without stalling!"
    }
  ],
  "comparisonTable": {
    "title": "Gradient Descent Behavior Across Surface & Initialization Regimes",
    "headers": [
      "Scenario / Surface",
      "Optimal Init `theta_0`",
      "Guaranteed Descent Condition",
      "Typical Stopping Behaviour"
    ],
    "rows": [
      [
        "**1D Quadratic `(L = 1)`**",
        "Zero (`0.0`) works cleanly",
        "`0 < eta < 2.0` (`eta=1.0` hits in 1 step!)",
        "Exact geometric decay `(1 - eta)^t`"
      ],
      [
        "**Convex Multi-D (`kappa`)**",
        "Zero (`0.0..0`)",
        "`eta <= 1 / lambda_max(H)`",
        "Monotonic drop; unique global `w*`"
      ],
      [
        "**Deep Non-Convex MLP**",
        "**Random He / Xavier (`NEVER 0!` )**",
        "Small LR + Warmup + Norm Clip",
        "Stop on **Validation Loss Patience**"
      ],
      [
        "**Flat Plateau (`Saddle`)**",
        "Random + Momentum noise",
        "Escapes slow zero-slope shelves",
        "Don't trust tiny `dJ` alone; check `||grad||`!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "L-Smoothness",
      "definition": "Lipschitz gradient bound ||grad J(u) - grad J(v)|| <= L ||u - v|| capping maximum surface curvature at L.",
      "relevance": "Sets exact upper safety ceiling eta < 2 / L for stable GD."
    },
    {
      "term": "Descent Lemma",
      "definition": "Theorem proving J(w - eta g) <= J(w) - eta(1 - 0.5*L*eta)||g||^2 guaranteeing loss reduction whenever 0 < eta < 2/L.",
      "relevance": "Mathematical guarantee behind Gradient Descent stability."
    },
    {
      "term": "Symmetry-Breaking Init",
      "definition": "Initializing hidden neural weights randomly rather than identically zero so identical sibling neurons learn distinct features.",
      "relevance": "Without it, all hidden units stay exact clones forever!"
    },
    {
      "term": "Early Stopping",
      "definition": "Halting optimization when held-out validation metric ceases improving, restoring peak checkpoint weights.",
      "relevance": "Prevents over-optimization from fitting training noise."
    }
  ],
  "studioMode": "descent",
  "formulas": [
    {
      "name": "Descent Lemma Strict Drop Condition (`Exact Step Ceiling eta < 2 / L`)",
      "equation": "J(w - eta * grad)  <=  J(w) - eta * (1 - 0.5 * L * eta) * ||grad||_2^2\nGuaranteed Drop <==>  eta < 2 / L     |     Fastest Guaranteed Drop at eta* = 1 / L!",
      "note": "When `J(w) = 0.5*(a*w^2)`, curvature `L = a`; setting `eta = 1 / a` jumps from `w_0 = 50` cleanly to `0.00` in **1 step**!"
    },
    {
      "name": "Exponential (Linear) Convergence Rate on Strongly Convex Bowls",
      "equation": "J(w_t) - J(w*)  <=  [ 1 - 1 / kappa ]^t * (J(w_0) - J(w*))     at eta = 1 / L",
      "note": "Notice **`kappa = L / mu`**: if condition number `kappa = 1`, converges in `1` step; if `kappa = 10,000`, needs `O(10,000)` steps!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Deadly Symmetry Trap (`Initializing 2-Layer ReLU MLP Weights to Exact Zero`)",
      "title": "Why `W_1 = 0, W_2 = 0` Freezes Hidden Neurons Forever as Exact Clones",
      "detail": "Initialize a `2 -> 8 -> 1` ReLU/Tanh classifier strictly at **`W_1 = 0, b_1 = 0`**, **`W_2 = 0`**. Every forward pass feeds identical `0` to all `8` hidden units, so every backward gradient **`dW_1[:, k]` is IDENTICAL across columns `k = 0..7`** (and exact `0` for `W_1` since `dW_2` routes via `W_2 = 0`!)—leaving hidden units dead or 100% cloned clones across `1,000` epochs! Swapping strictly to **He random init** breaks symmetry instantly (`100%` XOR accuracy!).",
      "outcome": "Clarifies WHY convex linear models init safely at 0 while hidden neural layers forbid all-zero weights!"
    }
  ],
  "pitfalls": [
    "Initializing **multi-layer neural hidden weights all to `0.0`** (`every sibling neuron receives identical gradients forever -> symmetry freeze!` ).",
    "Assuming **monotonic drop guarantees on full-batch GD (`eta < 2/L`) apply equally to noisy mini-batch SGD** (`individual SGD steps can jump slightly upward momentarily!` ).",
    "Stopping solely when `|J_t - J_{t+1}|` drops small across a flat saddle plateau before gradients settle."
  ],
  "bestPractices": [
    "Initialize **convex linear models (`LogReg, LinearSVM, Ridge`) at `0`**, and **deep neural nets with small random He/Xavier weights**.",
    "Always assert **strict monotonic decrease (`J_{t+1} <= J_t`)** when testing full-batch convex Gradient Descent (`immediately spots backprop sign bugs or eta >= 2/L`!).",
    "Combine **gradient tolerance (`||g|| < 1e-6`) + max epochs + validation Early Stopping** cleanly."
  ],
  "hintPrompt": "You optimize `J(w) = 4 * (w - 3)^2` (`note second derivative L = 8`). Verify cleanly: **(1)** what exact learning rate **`eta* = 1 / L`** jumps to `w* = 3.0` in ONE SINGLE STEP from `w_0 = 10`, and **(2)** past what upper ceiling **`eta >= 2 / L`** does Gradient Descent explode?",
  "diagnosticQuestions": [
    {
      "id": "gd4_q1",
      "scenario": "According to the Descent Lemma for an L-smooth convex cost, what range of fixed learning rates eta strictly guarantees J(w_{t+1}) < J(w_t)?",
      "options": [
        {
          "label": "A",
          "text": "0 < eta < 2 / L (with safest maximum guaranteed drop at eta = 1 / L)"
        },
        {
          "label": "B",
          "text": "eta > 2 * L always"
        },
        {
          "label": "C",
          "text": "eta == 0.0"
        },
        {
          "label": "D",
          "text": "Any positive eta < 1000"
        }
      ],
      "correct": "A",
      "explanation": "Factor (1 - 0.5*L*eta) stays positive iff eta < 2 / L, maximizing drop step cleanly at eta = 1 / L."
    },
    {
      "id": "gd4_q2",
      "scenario": "Why is initializing ALL hidden weights W_1 = 0, W_2 = 0 disastrous in a multi-layer Neural Network yet totally safe in Linear Logistic Regression?",
      "options": [
        {
          "label": "A",
          "text": "In multi-layer nets, W_2 = 0 zeroes backprop to W_1 or keeps sibling neurons forever identical (symmetry lock!); convex linear LogReg has 1 global bowl converging safely from 0!"
        },
        {
          "label": "B",
          "text": "Linear Logistic Regression forbids positive weights"
        },
        {
          "label": "C",
          "text": "Random init breaks Linear Regression"
        },
        {
          "label": "D",
          "text": "Zeroes cause floating-point overflow"
        }
      ],
      "correct": "A",
      "explanation": "Hidden layers require asymmetric random initialization (`Xavier / He`) so distinct units detect distinct features."
    }
  ],
  "teacherNote": "Verify BOTH **Exact Descent Lemma (`L=8 -> eta=1/8=0.125 hits exact minimum in 1 step`, `eta=0.26 > 2/8 diverges!`)** AND **Multi-Layer Zero-Init Symmetry Freeze (`50%` fail forever) vs Random He Init (`100%` XOR!)** directly in `Topic 4 Lab`!"
};

export default function Topic4() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="gradient_descent_lemma_and_init_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
