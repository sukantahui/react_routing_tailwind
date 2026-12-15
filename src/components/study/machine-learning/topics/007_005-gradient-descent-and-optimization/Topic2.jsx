import React from "react";
import GradOptTopicShell from "../../gradient-descent/GradOptTopicShell";
import labCode from "./topic2_files/objective_regularized_hessian_lab.py?raw";
import noteText from "./topic2_files/topic2_notes.txt?raw";
import questions from "./topic2_files/topic2_faqs.json";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Objective function",
  "badgeCategory": "Global Optimization Goal • Empirical Risk + Regularization Penalty J(theta)",
  "heroSummary": "While a Loss Function scores ONE prediction, the **Objective Function `J(theta)`** defines the **true global target optimized across the entire training model**: fusing **Empirical Risk `(1/N) sum L(y_i, f(x_i))`** with **Structural Regularization `lambda * R(theta)`** (`turning ill-posed flat losses strictly convex & fighting overfitting simultaneously!`)!",
  "kpis": [
    {
      "label": "Standard Form",
      "value": "Risk(theta) + lam*R(theta)",
      "sub": "Fit + Complexity penalty balance"
    },
    {
      "label": "Cost Function J",
      "value": "Avg Batch Loss + Reg",
      "sub": "Minimized globally (or maximized)"
    },
    {
      "label": "SRM Principle",
      "value": "Vapnik Trade-Off",
      "sub": "Data error vs capacity control"
    },
    {
      "label": "Matrix Repair",
      "value": "lambda I Fixes Zero Eigs",
      "sub": "Turns singular Hessians invertible!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Distinct Tiers: Per-Sample `Loss`, Dataset `Cost`, and Full `Objective Function`",
      "body": "Engineers casually mix these words, yet precision matters deeply during system design: **(1) Loss Function `L(y_i, y_hat_i)`**: single observation penalty; **(2) Cost Function / Empirical Risk**: dataset average **`(1/N) sum_{i=1}^N L_i`**; **(3) Objective Function `J(theta)`**: the **complete master formula actually handed to the optimizer**—which may be **minimized (`Risk + Regularization`)** OR **maximized (`Log-Likelihood + Log-Prior`, Expected Reward)**!",
      "bulletPoints": [
        "**Regularized Risk (`SRM`)**: `J(w) = (1/N) sum L_i + (lambda / 2) ||w||_2^2 + alpha ||w||_1` (`ElasticNet`).",
        "**Custom Business Objectives**: weighting rare false negatives `10x` (`weighted CE`) or maximizing **ELBO** (`VAE`).",
        "**Note**: Validation metrics (`AUC, F1, Exact Accuracy`) often differ from smooth differentiable training Objective `J(theta)`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "How Adding `lambda * R(theta)` Saves Unstable Objectives Mathematically",
      "body": "Try optimizing pure Empirical Risk `(1/N) sum L_i` WITHOUT regularization on two common realities: **(A) High-D Collinear Regression (`P > N`)**: `X^T X` holds exact zero Hessian eigenvalues (`flat zero canyon -> infinitely many exploding weights!`); **(B) Separable Logistic Regression**: weights grow infinitely `+infinity` chasing `p = 1.000`! Adding **`0.5 * lambda ||w||^2`** makes the Hessian **`H + lambda I` strictly Positive Definite everywhere**, locking a **unique smooth bounded minimum `theta*`**!",
      "bulletPoints": [
        "Guarantees **Strict Convexity** whenever `Risk` is convex + `lambda > 0` (`unique global solution guaranteed!`).",
        "Lowers **Gradient Condition Number** slightly via shifting smallest eigenvalues upward (`lambda_min >= lambda > 0`).",
        "Reflects **Maximum A Posteriori (`MAP`) Bayes inference** directly (`Objective = -ln Posterior`!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Evaluating Objective Balance & Avoiding Objective-Metric Mismatch",
      "body": "Watch BOTH terms inside `J(theta)` separately during training logs: **`Data_Loss`** AND **`Reg_Penalty`**! If `lambda` is huge (`100.0`), weights freeze near `0` (`high bias underfit`); if `lambda = 0`, `Data_Loss` drops cleanly while test error climbs (`variance`). Moreover, confirm your **Surrogate Objective `J` correlates tightly with your true KPI** (`don't optimize unweighted accuracy objective when hospital costs skew 100:1!` ).",
      "bulletPoints": [
        "Always **exclude scalar biases `b` & BatchNorm scales `gamma` from weight-decay terms inside `J(theta)`** (`avoid shifting intercepts toward zero!` ).",
        "**Multi-Objective Scaling**: balance gradients when summing multiple loss heads (`e.g. Policy + Value + Entropy in RL PPO`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Designing Custom Objectives Cleanly Across Real Engineering Pipelines",
      "body": "Every time you launch training, confirm explicitly: `(1)` Am I **minimizing** (`MSE, Cross-Entropy, Hinge`) or **maximizing** (`Log-Likelihood, ELBO, Return`)—remember optimizers in PyTorch/TF strictly **minimize**, so negate rewards/likelihoods!; `(2)` Does `J` include the right regularizer (`Weight Decay lambda > 0` scaled inversely with `N` when needed); `(3)` Can `J` differentiate cleanly everywhere (`subgradients at kinks`)?",
      "bulletPoints": [
        "**Data-Fit vs Priors**: tune **`lambda`** cleanly on held-out Validation F1/Loss—NEVER minimize validation `J` directly on test holdout!",
        "**Batch Normalization vs Weight Decay**: watch decoupled **AdamW** (`decouples weight decay cleanly from adaptive moment scaling`!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Architect Balancing Aesthetics (`Fit Data`) + Steel Budget (`Complexity Penalty`)",
      "text": "Loss `L` only measures *'Does this beam touch every survey pin?'* Objective **`J(theta)`** gives the complete contract: ***'Fit survey pins closely (`Empirical Risk`), keep steel weight bounded (`lambda ||w||^2`), AND never violate zoning clearance (`constraints`)!'***"
    }
  ],
  "comparisonTable": {
    "title": "Precision Vocabulary: Loss vs. Cost (Empirical Risk) vs. Full Objective Function",
    "headers": [
      "Term",
      "Mathematical Scope",
      "Example Expression",
      "Optimization Role"
    ],
    "rows": [
      [
        "**Loss Function**",
        "**Single** training point `(x_i, y_i)`",
        "`L(y_i, y_hat_i) = (y_i - f_i)^2`",
        "Pointwise mistake signal"
      ],
      [
        "**Cost / Empirical Risk**",
        "**Average** across batch / dataset `N`",
        "`(1/N) sum_{i=1}^N BCE(y_i, p_i)`",
        "Measures pure data fit"
      ],
      [
        "**Objective Function `J`**",
        "**Master goal** (`Fit + Penalties + Constraints`)",
        "`(1/N) sum L_i + (lambda/2) ||w||_2^2`",
        "**Exact surface navigated by Optimizer!**"
      ],
      [
        "**Evaluation KPI**",
        "Business holdout metric (non-diff)",
        "ROC-AUC, F1, Asymmetric Savings `$`",
        "Selects final hyperparameters via Val"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Objective Function J(theta)",
      "definition": "Complete global mathematical scalar function minimized or maximized cleanly by training optimizer (Risk + Penalties).",
      "relevance": "Unifies data error, regularization, and MAP priors."
    },
    {
      "term": "Empirical Risk Minimization (ERM)",
      "definition": "Minimizing sample average loss (1/N) sum L(y_i, f_i) directly without structural complexity bounds.",
      "relevance": "Overfits easily when model capacity exceeds sample count N."
    },
    {
      "term": "Structural Risk Minimization (SRM)",
      "definition": "Adding explicit capacity penalty lambda R(theta) to Empirical Risk to balance training fit against model variance.",
      "relevance": "Theoretical backbone behind Ridge, Lasso, Weight Decay, and SVM."
    },
    {
      "term": "Decoupled Weight Decay (AdamW)",
      "definition": "Subtracting weight shrinkage lr*lambda*w directly from parameters rather than adding lambda*w inside adaptive gradient moments.",
      "relevance": "Critical modern fix making L2 effective inside Adam."
    }
  ],
  "studioMode": "landscape",
  "formulas": [
    {
      "name": "Structural Risk Objective & Positive-Definite Hessian Guarantee",
      "equation": "J(w, b) = (1/N) * sum_{i=1}^N L(y_i, f(x_i; w, b)) + (lambda / 2) * ||w||_2^2\nHessian(J) = Hessian(Risk) + lambda * I   ==>   All eig >= lambda > 0  (Strictly Convex!)",
      "note": "When `P > N` makes `X^T X` singular (`eig = 0`), adding `(lambda/2)||w||^2` fixes every zero eigenvalue strictly above `lambda > 0`!"
    },
    {
      "name": "Converting Any Maximization Problem (`Likelihood / Reward`) for Minimizers",
      "equation": "argmax_theta U(theta)  <==>  argmin_theta [ -U(theta) ]     |     e.g. Min Negative Log-Likelihood",
      "note": "Always remember **`gradient descent`** steps down `-grad J`; optimizing positive utility requires **Ascent (`+grad U`)** or minimizing **`-U`**!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Collinear Ill-Posed Crash (`P = 20 > N = 12`): Why Objective `J` Needs `lambda > 0`",
      "title": "Repairing Exploding `w` & `kappa = Infinity` Directly via Regularized Objective",
      "detail": "On `N = 12` samples with `P = 20` noisy features, unregularized OLS Empirical Risk hits exact **`0.000` training MSE** along an `8`-dimensional zero-eigenvalue subspace where **`||w||` can fly to `+-10^8`**, giving horrific `10^6` test error! Adding **`(0.05/2) ||w||^2`** into `J(w)` immediately locks every eigenvalue `>= 0.05`, bounding `||w||` and slashing test MSE `100x`!",
      "outcome": "Proves regularization acts inside `J(theta)` BOTH statistically (`variance cut`) AND numerically (`Hessian repair`)!"
    }
  ],
  "pitfalls": [
    "Thinking **Loss Function and Objective Function always mean identical formulas** (`forgetting L2/L1 penalties, KL terms, or custom costs living inside J(theta)!` ).",
    "Minimizing **Positive Log-Likelihood `ell(theta)`** inside a standard GD loop (`forgetting minus sign drives model directly to worst possible fit!` ).",
    "Adding `L2` weight decay onto **Biases `b` or BatchNorm scale `gamma`** cleanly when specifying weight parameters in custom objectives."
  ],
  "bestPractices": [
    "Always log **`total J`**, **`data_risk`**, and **`reg_penalty`** cleanly to diagnose whether regularization dominates or vanishes.",
    "Ensure `J(theta)` reduces strictly convexly wherever possible (`convex surrogate + L2 > 0`) for reproducible optimization.",
    "Double-check minimization vs maximization sign (`J = -log_likelihood`) explicitly inside custom training objectives."
  ],
  "hintPrompt": "You have `N = 15` training rows and `P = 30` features (`P > N`). Explain WHY unregularized Empirical Risk `(1/N) sum (y_i - w^T x_i)^2` gives infinitely many zero-loss solutions with exploding weights, AND how upgrading Loss -> Regularized Objective **`J(w) = Risk + 0.5*lambda ||w||^2`** repairs Hessian eigenvalues mathematically!",
  "diagnosticQuestions": [
    {
      "id": "gd2_q1",
      "scenario": "How does an Objective Function J(theta) technically differ from a per-sample Loss Function L(y_i, y_hat_i)?",
      "options": [
        {
          "label": "A",
          "text": "Loss scores a single sample prediction; Objective J(theta) aggregates average empirical risk across data PLUS regularization penalties & system constraints"
        },
        {
          "label": "B",
          "text": "Loss is used only during testing"
        },
        {
          "label": "C",
          "text": "Objective omits data completely"
        },
        {
          "label": "D",
          "text": "They differ only by sign inversion"
        }
      ],
      "correct": "A",
      "explanation": "Objective J(theta) represents the exact master scalar goal optimized across parameters (e.g. Risk + lambda*R(w))."
    },
    {
      "id": "gd2_q2",
      "scenario": "What mathematical effect does adding (lambda / 2) ||w||_2^2 (lambda > 0) into a flat convex Empirical Risk objective have on Hessian eigenvalues?",
      "options": [
        {
          "label": "A",
          "text": "Subtracts lambda from eigenvalues, creating saddle traps"
        },
        {
          "label": "B",
          "text": "Shifts all Hessian eigenvalues upward by +lambda (> 0), eliminating singular zero-eig valleys and guaranteeing a unique global minimum!"
        },
        {
          "label": "C",
          "text": "Turns objective non-convex"
        },
        {
          "label": "D",
          "text": "Freezes biases at 1.0"
        }
      ],
      "correct": "B",
      "explanation": "Adding lambda*I turns singular positive semidefinite Hessians strictly positive definite with bounded minimum curvature >= lambda."
    }
  ],
  "teacherNote": "Prove **Ill-Posed `P = 20 > N = 12` Zero-Eigenvalue Blowup vs Regularized Strict-Convex Objective Repair (`lambda_min >= lambda`)** directly in `Topic 2 Lab` (`objective_regularized_hessian_lab.py`)!"
};

export default function Topic2() {
  return (
    <GradOptTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      labFileName="objective_regularized_hessian_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
