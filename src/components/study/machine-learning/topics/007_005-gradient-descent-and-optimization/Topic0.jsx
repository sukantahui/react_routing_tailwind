import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic0_files/optimization_landscape_condition_lab.py?raw";
import noteText from "./topic0_files/topic0_notes.txt?raw";
import questions from "./topic0_files/topic0_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Optimization concept",
  "badgeCategory": "Parameter Search Engine • Convex Bowls, Non-Convex Saddles & Local Valleys",
  "heroSummary": "**Mathematical Optimization** transforms learning from vague trial-and-error into **systematic minimization `min_theta J(theta)` across `R^P` parameter landscapes**—navigating **unique convex valleys (`OLS / LogReg / SVM`)**, **high-dimensional non-convex saddles (`Deep Neural Nets`)**, and **ill-conditioned ravines (`feature scale imbalance`)**!",
  "kpis": [
    {
      "label": "Core Formulation",
      "value": "min_theta J(theta)",
      "sub": "Search parameters reducing cost"
    },
    {
      "label": "Convex Guarantee",
      "value": "1 Global Minimum",
      "sub": "Any zero-gradient point wins!"
    },
    {
      "label": "Deep Landscape",
      "value": "Saddles >> Local Min",
      "sub": "Escaped via SGD noise & Momentum"
    },
    {
      "label": "Closed vs Iterative",
      "value": "O(P^3) vs O(P)",
      "sub": "GD scales to Billion-param LLMs!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Model Training Framed Strictly as Finding Lowest Terrain Over `theta`",
      "body": "Every trainable ML/DL algorithm separates cleanly into **3 building blocks**: **(1) Hypothesis Parameters `theta` (`weights W, biases b`)**, **(2) Scalar Quality Score `J(theta)`** (`cost/loss landscape`), and **(3) Optimization Solver** searching parameter space `R^P` to reach **`theta* = argmin J(theta)`**! Even closed-form OLS is merely exact zero-step optimization on a quadratic bowl.",
      "bulletPoints": [
        "**Convex Objective**: bowl shape where every connecting chord stays above surface (`grad J = 0` == strict global minimum!).",
        "**Non-Convex Objective (`Deep Nets`)**: hills, ridges, local pockets, and flat **Saddle Points (`up along axis 1, down along axis 2`)**!",
        "**Constrained vs Unconstrained**: penalties (`L2 / Hinge`) fold constraints into smooth unconstrained optimization."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Iterative Optimization Replaced Closed-Form Matrix Inverses in Modern AI",
      "body": "Look at Exact Normal Equations **`w* = (X^T X)^-1 X^T y`**: solving a `P x P` matrix inverse demands **`O(P^3)` compute and `O(P^2)` RAM**—AND works strictly on quadratic linear regression (`Logistic Cross-Entropy, Hinge SVM, and ReLU Neural Nets possess NO closed-form solution!` ). Iterative optimization (`Gradient Descent / SGD / AdamW`) costs strictly **`O(B * P)` per step**, scaling effortlessly to **`100B`-parameter LLMs**!",
      "bulletPoints": [
        "At `P = 100,000` dimensions, `P^3 = 10^15` flops crashes RAM (`80 GB` matrix!), whereas `SGD` needs **`< 1 MB`**!",
        "Non-linear compositions (`tanh, ReLU, Softmax`) admit **zero closed-form matrix inverses**.",
        "Online iterative steps adapt seamlessly to **streaming terabytes** without holding all samples in memory."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Zero-Order, First-Order & Second-Order Optimizers Compared Cleanly",
      "body": "Optimization spans three derivative tiers: **(0th-Order Grid/Random/BayesOpt)** evaluates `J` blindly (`fine for 5 hyperparameters, exponential failure at P = 10,000`); **(1st-Order Gradient Descent / AdamW)** follows local slope `grad J` (`O(P)` workhorse powering all Deep Learning!); **(2nd-Order Newton / L-BFGS)** divides by curvature Hessian `H^-1 grad J` (`fastest quadratic jumps, O(P^2-P^3)` RAM kills deep use`!).",
      "bulletPoints": [
        "**1st-Order Rule**: uses slope direction (`grad J`) ONLY—requires tuned Learning Rate `eta` & Feature Scaling!",
        "**Saddle Points in High D (`D = 1,000,000`)**: for critical point `grad = 0` to be a strict local min, ALL `1,000,000` Hessian eigenvalues must simultaneously be `> 0` (`exponentially rare! Most crits are saddles!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Understanding When Optimization Converges Reliably vs. Gets Trapped",
      "body": "Match your solver cleanly to landscape structure: deploy **Closed-Form / Cholesky / L-BFGS** when `P <= 5,000` (`convex tabular OLS / LogReg`), **Mini-Batch SGD + Momentum / AdamW** everywhere `P` scales large or non-convex, and ALWAYS inspect **Loss Curve + Condition Number (`Feature Standardization!`)** so steep ill-conditioned ravines don't stall progress!",
      "bulletPoints": [
        "Standardize features (`mean 0, std 1`) first to reshape narrow elongated ravines into circular bowls (`10–100x faster GD!`).",
        "Remember: minimizing training `J(theta)` to exact zero (`over-optimization`) risks overfitting unless paired with validation early stopping / regularization!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Blindfolded Hiker Seeking the Lowest Valley Floor (`Height = Cost J(theta)`)",
      "text": "At night inside foggy mountain terrain, you cannot see the whole Earth (`no global analytical map!`). Instead, you feel the steepest downward tilt cleanly beneath your boots (**Gradient `-grad J`**) and step downhill (`eta`) repeatedly until ground levels flat (`grad ≈ 0`)!"
    },
    {
      "title": "Circling Out of Steep Canyons vs. Smooth Round Bowls (`Condition Number`)",
      "text": "Walking down a symmetric circular bowl steps straight toward center (`kappa = 1`). Walking inside a narrow jagged gorge (`kappa = 1000` from unscaled `Salary vs Age`) slams your boots back-and-forth across steep cliffs endlessly—**Feature Scaling** flattens canyons back into round bowls!"
    }
  ],
  "comparisonTable": {
    "title": "Optimization Family Hierarchy Across Machine Learning",
    "headers": [
      "Solver Tier",
      "Information Used",
      "Per-Step Cost (`P` Params)",
      "Primary Domain Niche"
    ],
    "rows": [
      [
        "**Closed-Form (`Normal Eq`)**",
        "Exact linear algebra (`X^T X`)^-1",
        "`O(N P^2 + P^3)` one shot",
        "Tiny/Medium Linear OLS (`P < 5,000`)"
      ],
      [
        "**Zero-Order (`Random / BO`)**",
        "Scalar `J(theta)` evaluations only",
        "Exponential in `P`",
        "Hyperparameter tuning (`< 20` dims)"
      ],
      [
        "**1st-Order (`GD / SGD / Adam`)**",
        "Gradient vector `grad J(theta)`",
        "**`O(B * P)` blazingly fast!**",
        "**All Deep Learning, Logistic, Large SVM**"
      ],
      [
        "**2nd-Order (`Newton / L-BFGS`)**",
        "Gradient + Hessian `H = grad^2 J`",
        "`O(P^3)` (`Newton`), `O(m*P)` (`L-BFGS`)",
        "Small/medium convex LogReg / GLM fits"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Convex Function",
      "definition": "Bowl-shaped function where every line segment joining two points lies strictly above/on the curve, ensuring any local minimum is global.",
      "relevance": "Guarantees zero local-trap failures for OLS, LogReg, and Linear SVM."
    },
    {
      "term": "Saddle Point",
      "definition": "Stationary point (grad = 0) curving upward along some coordinates and downward along others.",
      "relevance": "Far more prevalent than true local minima in high-dimensional deep nets."
    },
    {
      "term": "Condition Number (kappa)",
      "definition": "Ratio lambda_max / lambda_min of Hessian curvature eigenvalues measuring ravine elongation.",
      "relevance": "High kappa causes GD zig-zagging; cured via Standardization & Momentum."
    },
    {
      "term": "First-Order Optimization",
      "definition": "Iterative search methods guided exclusively by first partial derivatives (grad J) without inverting Hessians.",
      "relevance": "Balances expressivity and O(P) memory across massive neural networks."
    }
  ],
  "studioMode": "landscape",
  "formulas": [
    {
      "name": "Formal Unconstrained Optimization Problem & Necessary Stationary Check",
      "equation": "theta* = argmin_{theta in R^P} J(theta)     |     Necessary Condition:  grad_theta J(theta*) == 0",
      "note": "Under convexity (`H >= 0` PSD everywhere), `grad J == 0` is **BOTH necessary AND sufficient** for global minimum!"
    },
    {
      "name": "Hessian Eigenvalue Test at Stationary Critical Point `grad J = 0`",
      "equation": "All eig(H) > 0 => Local Min  |  All eig(H) < 0 => Local Max  |  Mixed +/- eigs => Saddle Point!",
      "note": "In `P = 10,000` parameters, random symmetric sign likelihood gives `(1/2)^10000` chance of pure all-positive min—nearly all stationary crits are **Saddles**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Condition Number Acceleration (`Standardizing Unscaled Features Before GD`)",
      "title": "Watching Condition Number Plunge `40,000 -> 1.5` and Epochs Drop `2,500 -> 25`",
      "detail": "Suppose regression mixes `x_1 in [0, 1]` and `x_2 in [0, 200]`. Unscaled Hessian eigenvalues differ by **`40,000x` (`extreme ravine!`)** forcing tiny `eta <= 1e-5` so `x_2` doesn't explode while `x_1` creeps at snail pace! Standardizing columns compresses `kappa -> ~1.5`, converging **`100x` fewer iterations cleanly**!",
      "outcome": "Proves why Optimization convergence depends critically on pre-scaling."
    }
  ],
  "pitfalls": [
    "Thinking **zero gradient (`grad J == 0`) ALWAYS proves global minimum** (`false! On non-convex surfaces it hits Saddles or sub-optimal local traps!` ).",
    "Running **Gradient Descent directly on unstandardized features differing by 1,000x scales** (`extreme condition number zig-zags endlessly!`).",
    "Forgetting **`min_theta J(theta)` optimizes TRAINING fit**, NOT automatically test generalization without regularization or early stopping."
  ],
  "bestPractices": [
    "Always **standardize numeric input features (`zero mean, unit variance`)** before running iterative Gradient Descent.",
    "Verify optimization curves (`monotonic loss drop on full batch convex runs`) before evaluating final accuracy.",
    "Use `1st`-order SGD/AdamW on deep/massive models, reserving Closed-Form or L-BFGS strictly for compact convex tasks."
  ],
  "hintPrompt": "At a point `theta_c` inside a `100`-dimensional non-convex neural loss landscape, you check **`||grad J(theta_c)|| == 0`**, while Hessian eigenvalues show `60` positive numbers and `40` negative numbers! What geometric feature sits at `theta_c`, and can slight Momentum noise still slide downhill?",
  "diagnosticQuestions": [
    {
      "id": "gd0_q1",
      "scenario": "Why does iterative First-Order Gradient Descent replace Closed-Form Normal Equations in Logistic Regression and Deep Neural Networks?",
      "options": [
        {
          "label": "A",
          "text": "Because Normal Equations require O(P^3) matrix inverses AND nonlinear cross-entropy/ReLU problems admit zero closed-form solution!"
        },
        {
          "label": "B",
          "text": "Because Closed-Form equations cannot compute biases"
        },
        {
          "label": "C",
          "text": "Because GD guarantees zero training time"
        },
        {
          "label": "D",
          "text": "Because O(P^3) works only on 1D lines"
        }
      ],
      "correct": "A",
      "explanation": "Closed-form solutions exist only for quadratic linear least squares and fail memory/time limits when P is large."
    },
    {
      "id": "gd0_q2",
      "scenario": "If Hessian eigenvalues at grad J(theta_c) = 0 contain both +12.0 and -3.5, what critical point is theta_c?",
      "options": [
        {
          "label": "A",
          "text": "Global minimum"
        },
        {
          "label": "B",
          "text": "Local maximum"
        },
        {
          "label": "C",
          "text": "Saddle point (curving upward along positive eig, downward along negative eig!)"
        },
        {
          "label": "D",
          "text": "Convex global valley"
        }
      ],
      "correct": "C",
      "explanation": "Mixed positive and negative Hessian eigenvalues identify a Saddle Point with downhill escape directions."
    }
  ],
  "teacherNote": "Demonstrate BOTH **Ill-Conditioned Unscaled Ravine Zig-Zag (`kappa > 1000`, `400` slow steps vs Standardized `kappa ~ 1.5`, `15` crisp steps!)** AND **High-D Saddle Point Eigenvalue Detection (`grad = 0`, mixed +/- eigs)** directly in `Topic 0 Lab`!"
};

export default function Topic0() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="optimization_landscape_condition_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
