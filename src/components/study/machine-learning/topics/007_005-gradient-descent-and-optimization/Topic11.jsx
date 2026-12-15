import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic11_files/convergence_rate_smoothness_2overL_lab.py?raw";
import noteText from "./topic11_files/topic11_notes.txt?raw";
import questions from "./topic11_files/topic11_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Convergence",
  "badgeCategory": "Theoretical Guarantees • L-Smooth Descent Lemma, Linear Rate O(rho^t) & Stopping Rules",
  "heroSummary": "**Convergence Analysis** proves mathematically **HOW FAST and UNDER WHAT CONDITIONS Gradient Descent actually reaches `theta*`**—deriving the classic **L-Smooth Descent Lemma (`guaranteed drop at 0 < eta <= 1/L`)**, **Sublinear `O(1/t)` vs. Exponential Linear `O((1 - mu/L)^t)` rates (`governed directly by condition number kappa = L/mu!`)**, and **rigorous Stopping Criteria**!",
  "kpis": [
    {
      "label": "L-Smooth Stability Cap",
      "value": "0 < eta < 2 / L",
      "sub": "Strict divergence outside 2/L on quadratic!"
    },
    {
      "label": "Convex Rate",
      "value": "J_t - J* = O(1 / t)",
      "sub": "Sublinear convergence without strong curvature"
    },
    {
      "label": "Strong-Convex Rate",
      "value": "O((1 - 1/kappa)^t)",
      "sub": "Linear/exponential convergence (`log` epochs!)"
    },
    {
      "label": "Practical Stop Rules",
      "value": "|dJ| < eps OR ||g|| < eps",
      "sub": "Plus Validation Early Stopping vs Overfit!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Distinct Levels of Convergence in Machine Learning Optimization",
      "body": "Does `J(theta^(t))` settle cleanly, reach `||grad|| -> 0`, AND hit global minimum? Exact guarantees split cleanly into 3 tiers: **(1) General Non-Convex Smooth**: converges ONLY to a **stationary point `||grad|| -> 0`** (`O(1/sqrt(T))` gradient norm squared, could be Saddle/Local Min); **(2) Convex L-Smooth (`LogReg`)**: reaches **Global `J*` at `O(1/t)`**; **(3) `mu`-Strongly Convex (`Ridge / L2-LogReg`)**: converges **exponentially (`Linear Rate`, `(1 - 1/kappa)^t`) directly to unique `theta*`!**",
      "bulletPoints": [
        "Confusing **'Linear Convergence' (`exponential error decay 0.5^t -> linear on log-loss plot!`)** vs `O(1/t)` is a classic theory milestone!",
        "Condition number **`kappa = L / mu`** determines exact exponent rate `(kappa - 1) / (kappa + 1)` cleanly!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Smoothness `L` (`Max Curvature`) Sets an Exact Hard Speed Limit `eta < 2/L`",
      "body": "Taylor expansion with Lipschitz gradient (`||grad J(u) - grad J(v)|| <= L ||u - v||`) proves **`J(w - eta g) <= J(w) - eta*(1 - L*eta/2) * ||g||^2`**! Look carefully at `(1 - L*eta/2)`: whenever **`eta = 1/L`**, drop maximizes cleanly **`-||g||^2 / (2L)`**! Crossing **`eta >= 2/L`** flips sign POSITIVE—turning Gradient Descent into **oscillating energy amplifier exploding to `Infinity`!**",
      "bulletPoints": [
        "At exact **`eta = 2 / L`** on `0.5 * L * w^2`, error bounces forever (`+w -> -w -> +w`) with zero decay!",
        "Higher feature collinearity or unscaled inputs inflate `L` -> force smaller `eta` -> explode `kappa = L/mu`!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "4 Industrial Stopping Criteria Preventing Wasted Compute & Overfitting",
      "body": "How does production code know when to halt `for t in range(max_iter)`? Check 4 complementary guards: **(1) Gradient Norm Tolerance `||grad J(w^(t))||_2 < tol`** (`true stationary proximity`), **(2) Relative Objective Delta `|J^(t) - J^(t-1)| / max(1, |J^(t)|) < 1e-7`**, **(3) Parameter Delta `||w^(t) - w^(t-1)|| < 1e-8`**, and **(4) Validation Patience (`Early Stopping` when validation loss stops dropping for `P` epochs!)**.",
      "bulletPoints": [
        "**Early Stopping Warning**: ONLY checking `|J_train(t) - J_train(t-1)| < tol` halts prematurely along flat plateaus OR keeps training deep nets straight into memorization overfit!",
        "In noisy Mini-Batch training, ALWAYS smooth metrics over full Validation sweeps before stopping!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Diagnosing Stalled Convergence (`Plateaus vs Too-Small LR vs Buggy Gradients`)",
      "body": "Whenever training loss plateaus stubbornly above expected benchmark, inspect **`||grad J||` alongside `Validation Curve`**: **(A) `||grad||` is tiny AND loss is high**: trapped on flat Saddle plateau or capacity underfit (`increase model size or add Momentum`); **(B) `||grad||` is huge AND loss creeps linearly**: `eta` is `100x` too small (`or ill-conditioned kappa`); **(C) `||grad||` alternates violently**: `eta > 1/L` (`halve eta!`).",
      "bulletPoints": [
        "Verify **`J(w)` plots straight-line drop on semilog y-axis** cleanly on L2-regularized convex models (`visual proof of Linear Convergence!`).",
        "Adding tiny **`L2` (`mu > 0`)** upgrades pure convex `O(1/t)` to strongly convex **exponential convergence!**"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Halving Remaining Distance Every Lap (`Linear Convergence on Log-Plot`)",
      "text": "On `y = 0.5^t` (`100 -> 50 -> 25 -> 12.5 -> ... -> 0.0001`), plotting error on a log scale draws a razor-straight diagonal line hitting exact precision in mere dozens of steps (`strong convexity`). `O(1/t)` (`100 -> 50 -> 33 -> 25 -> 20`) takes **10,000+ steps** to cross `0.01`!"
    },
    {
      "title": "Speed Limit Sign Before a Curve (`2 / L Curvature Bound`)",
      "text": "Tighter curve (`larger L = second derivative`) demands slower safe speed (`eta <= 1/L`). Exceeding `2 / L` launches your car cleanly off the opposite wall higher than where you began!"
    }
  ],
  "comparisonTable": {
    "title": "Theoretical Convergence Guarantees Across Loss Classes",
    "headers": [
      "Objective Geometry Class",
      "Error Decay Law `(J_t - J*)`",
      "Iterations for `eps = 1e-6`",
      "Representative ML Model"
    ],
    "rows": [
      [
        "**`mu`-Strongly Convex + `L`-Smooth**",
        "`((kappa - 1)/(kappa + 1))^(2t)` (`Linear Rate!`)",
        "`O(kappa * log(1/eps))` (`Very Fast!`)",
        "**Ridge Regression, L2-LogReg, Linear SVM (smooth)**"
      ],
      [
        "**Convex + `L`-Smooth (`mu = 0`)**",
        "`O(L * ||w_0 - w*||^2 / t)` (`Sublinear`)",
        "`O(1/eps)` (`~1,000,000` steps!)",
        "Unregularized LogReg / Separable Linear"
      ],
      [
        "**Non-Smooth Convex (`Subgradient`)**",
        "`O(1 / sqrt(t))` (slow crawl)",
        "`O(1/eps^2)` (`10^12` steps!)",
        "Raw L1 Lasso / Raw Hinge without smoothing"
      ],
      [
        "**Non-Convex Smooth (`Deep Net`)**",
        "`min_{k<=t} ||grad||^2 <= O(1/t)`",
        "Stationary Point (`not Global!`) only",
        "**MLPs, CNNs, Transformers**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "L-Smoothness (Lipschitz Gradient)",
      "definition": "Upper bound L on curvature ensuring ||grad J(u) - grad J(v)|| <= L ||u - v|| everywhere.",
      "relevance": "Sets exact guaranteed stability boundary eta < 2/L and optimal step 1/L."
    },
    {
      "term": "Strong Convexity (mu)",
      "definition": "Lower curvature bound mu > 0 forcing J to bowl upward at least as steeply as (mu/2)||w - w*||^2.",
      "relevance": "Unlocks fast exponential (linear-rate) convergence to unique global w*."
    },
    {
      "term": "Linear Convergence Rate",
      "definition": "Exponential decay error_{t+1} <= rho * error_t (rho < 1), appearing as a straight line on log-error vs epoch plots.",
      "relevance": "Why adding tiny L2 penalty accelerates sluggish unregularized solves dramatically."
    },
    {
      "term": "Early Stopping",
      "definition": "Halting optimization when validation error fails to improve for K patience epochs even if training loss keeps falling.",
      "relevance": "Acts as implicit regularization against overfitting noise."
    }
  ],
  "studioMode": "lr_sweep",
  "formulas": [
    {
      "name": "Descent Lemma (`Exact Safe Step Bound from Curvature L`)",
      "equation": "J(w - eta * grad J)  <=  J(w) - eta * (1 - L * eta / 2) * ||grad J||^2",
      "note": "Maximized cleanly at **`eta* = 1 / L`**, giving drop `>= ||grad J||^2 / (2L)`; breaks strictly once **`eta >= 2 / L`**!"
    },
    {
      "name": "Exact Strongly Convex Convergence Factor `rho = max(|1 - eta*mu|, |1 - eta*L|)`",
      "equation": "Optimal constant eta_opt = 2 / (mu + L)    =>    ||w^(t) - w*||  <=  ((kappa - 1) / (kappa + 1))^t * ||w^(0) - w*||",
      "note": "Look at `kappa = L / mu`: **`kappa = 1` (`circle`) hits `w*` in `1` step**; **`kappa = 1000` retains `0.998^t` per step**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Exact Rate Verification: `mu`-Strongly Convex Straight Semilog Line vs. Critical Boundary `2/L`",
      "title": "Checking `||w^(t) - w*||` Ratio Equaling Exact Eigenvalue Contraction `(L-mu)/(L+mu)`!",
      "detail": "On exact quadratic `J(w0, w1) = 0.5*(2*w0^2 + 10*w1^2)` (`mu = 2`, `L = 10`, `kappa = 5`), deploying **`eta_opt = 2 / (2 + 10) = 1/6`** forces error contraction EVERY iteration **`<= (5 - 1)/(5 + 1) = 2/3` (`exponential decay!`)**. Raising `eta = 2/L = 0.20` locks `w1` into eternal `[+w1, -w1]` oscillation; `eta = 0.21` diverges exponentially!",
      "outcome": "Proves convergence theory quantitatively down to machine precision."
    }
  ],
  "pitfalls": [
    "Thinking **'Linear Convergence'** means slow `O(1/t)` (`in Numerical Analysis, Linear Convergence means geometric rho^t decay—O(1/t) is Sublinear!` ).",
    "Using **naive training loss stop `|J_t - J_{t-1}| < 1e-6`** on tiny learning rate `eta = 1e-7` (`triggers false early stop while model hasn't trained at all!` ).",
    "Running constant-step GD beyond **`eta = 2 / L`** (`guaranteed mathematical divergence on steepest axis!`)."
  ],
  "bestPractices": [
    "Verify optimization stability cleanly on convex test runs by plotting **`log10(J_t - J*)` (`straight downward line verifies clean strongly convex convergence!`)**.",
    "Combine **Gradient Norm `||grad|| < tol`** with **Validation Early Stopping (`patience=10`)** rather than blind small loss deltas.",
    "Standardize inputs (`lowers L, shrinks kappa`) or add slight `L2` (`raises mu > 0`) to unlock fast linear rates."
  ],
  "hintPrompt": "Your convex Hessian eigenvalues satisfy `mu = 4.0` and `L = 12.0`. Compute: **(1) Critical divergence step `2 / L`**, **(2) Optimal constant learning rate `2 / (mu + L)`**, and **(3) Worst-case per-iteration contraction factor `(kappa - 1) / (kappa + 1)`**!",
  "diagnosticQuestions": [
    {
      "id": "gd11_q1",
      "scenario": "Suppose convex loss has smoothness constant L = 20.0. Above what learning rate eta will Gradient Descent oscillate/diverge along the steepest curvature axis?",
      "options": [
        {
          "label": "A",
          "text": "eta >= 2 / 20 = 0.10"
        },
        {
          "label": "B",
          "text": "eta >= 1 / 20 = 0.05"
        },
        {
          "label": "C",
          "text": "eta >= 20.0"
        },
        {
          "label": "D",
          "text": "eta >= 40.0"
        }
      ],
      "correct": "A",
      "explanation": "Stability condition requires 0 < eta < 2 / L = 2 / 20 = 0.10; hitting eta = 0.10 locks symmetric bounce, and > 0.10 explodes."
    },
    {
      "id": "gd11_q2",
      "scenario": "Which geometric property elevates Gradient Descent from slow O(1/t) sublinear convergence to fast exponential (Linear) convergence O(rho^t)?",
      "options": [
        {
          "label": "A",
          "text": "Discontinuities in ReLU"
        },
        {
          "label": "B",
          "text": "mu-Strong Convexity (e.g., adding L2 penalty + bounded L-Smoothness)"
        },
        {
          "label": "C",
          "text": "Setting batch size B = 1 with fixed eta"
        },
        {
          "label": "D",
          "text": "Deleting all bias parameters"
        }
      ],
      "correct": "B",
      "explanation": "mu > 0 ensures quadratic lower curvature everywhere, shrinking error factor rho = (kappa-1)/(kappa+1) < 1 every iteration."
    }
  ],
  "teacherNote": "Verify ALL THREE convergence laws numerically in `Topic 11 Lab`: **(1) Exact Optimal Contraction Factor `(kappa-1)/(kappa+1)`**, **(2) Exact Critical `2/L` Period-2 Margin Bounce**, and **(3) Strict Divergence for `eta > 2/L`!**"
};

export default function Topic11() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="convergence_rate_smoothness_2overL_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
