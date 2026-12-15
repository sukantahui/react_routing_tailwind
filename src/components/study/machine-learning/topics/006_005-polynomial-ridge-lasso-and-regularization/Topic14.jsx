import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic14_files/regularization_and_overfitting_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import questions from "./topic14_files/topic14_questions.js";

const topicData = {
  "topicIndex": 14,
  "title": "Regularization and overfitting",
  "badgeCategory": "Generalization Mastery • Noise Memorization Cure, Structural Prevention & Early Stopping",
  "heroSummary": "**Overfitting** arises whenever flexible weights chase irreducible random training noise (`wild exploding opposing coefficients ||w|| >> 1`, yielding tiny Train Error and huge Test Error). **Regularization** prevents overfitting systematically across ALL ML families—via **Weight Penalties (`L1/L2`)**, **Early Stopping**, **Data Augmentation**, and **Cross-Validation Tuning**!",
  "kpis": [
    {
      "label": "Overfit Signal",
      "value": "Huge ||w|| + Gap",
      "sub": "Train MSE ~0 << Val MSE"
    },
    {
      "label": "L2 / L1 Cure",
      "value": "Constrains Capacity",
      "sub": "Shrinks noisy variance spikes"
    },
    {
      "label": "Deep Learning",
      "value": "Decay + Early Stop",
      "sub": "Dropout + Weight Decay + ES"
    },
    {
      "label": "Tree Equivalent",
      "value": "min_samples / depth",
      "sub": "Pruning & shrinkage lr"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "How Regularization Physically Blocks Overfitting Inside Hypothesis Space",
      "body": "An unconstrained flexible model (`e.g. Degree-10 polynomial` or `500-feature OLS`) searches across giant unbounded parameter space `R^P`—free to pick absurd compensating weights `[+4200, -4190]` matching random noise ticks down to `0.000`! Regularization restricts search inside a compact bounded budget (`||w|| <= B`), **making wild noise-chasing fits mathematically impossible!**",
      "bulletPoints": [
        "Shrinks estimator variance sharply across resampled folds.",
        "Dampens extreme edge oscillations (`Runge waves`) on high-degree curves.",
        "Shifts optimization solution slightly away from noisy train minima directly toward stable generalization."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Connecting All 5 Regularization Mechanisms Under One Principle",
      "body": "Regularization is **NOT just Ridge & Lasso**! Every ML algorithm prevents overfitting by restricting effective capacity: **(1) Explicit Norm Penalties** (`L2 Ridge, L1 Lasso, ElasticNet`); **(2) Early Stopping** (`halting Gradient Descent right at minimum Validation Loss peak!`); **(3) Dropout (`DL`)**; **(4) Data Augmentation / Noise Injection** (`virtual N expansion!`); **(5) Tree Pruning (`max_depth, min_samples_leaf`)**!",
      "bulletPoints": [
        "Wait: **Gauss-Noise Input Injection** (`adding tiny N(0, σ²) jitter to training X`) is mathematically equivalent to **`L2 Tikhonov Regularization`** (`Bishop 1995 Theorem`!)!",
        "**Early Stopping** in linear MSE GD mimics **L2 Weight Decay** (`restricts distance ||w_t|| traveled from 0!`)!",
        "**Tree Learning Rate (`shrinkage < 1`) + Depth Limit** serves identical anti-overfit purpose in GBDTs."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Systematic Anti-Overfitting Diagnostic Playbook (`4 Steps`)",
      "body": "Observe `Train Score = 0.99` vs `Val Score = 0.62` (`huge 0.37 generalization gap -> OVERFITTING!`): **(Step 1)** Inspect `||w||_2` and feature count `P / N` (`high norms confirm variance`); **(Step 2)** Verify zero train/test data leakage; **(Step 3)** Sweep `RidgeCV / LassoCV / ElasticNetCV` (`watch gap narrow & Val Score jump!`); **(Step 4)** If gap persists cleanly, gather more diverse training rows or simplify basis `d`!",
      "bulletPoints": [
        "Never 'cure' overfitting by tuning parameters directly against your Final Test Set (`use Validation/CV!`).",
        "Always log **BOTH Train MSE AND Val MSE** side-by-side (`knowing only Train MSE hides overfitting completely!`).",
        "Combine `StandardScaler + Ridge/Lasso + Learning Curve` consistently."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Regularization HURTS Instead of Helping (`Underfitting Trap`)",
      "body": "Never dump heavy penalties blindly onto an already rigid low-capacity model! If `d = 1` straight line already underfits parabolic data (`Train MSE HIGH & Val MSE HIGH`), adding Ridge/Lasso `λ = 10` pushes **BOTH Train & Val errors HIGHER** (`compounding High Bias!`). Regularize specifically to collapse a **wide Train–Validation generalization gap**!",
      "bulletPoints": [
        "Wide Train-Val Gap (`Overfitting`) -> **ADD / INCREASE Regularization `λ`!**",
        "High Train + High Val with Tiny Gap (`Underfitting`) -> **REMOVE / DECREASE Regularization `λ` & ADD Capacity!**",
        "Always read the **Gap + Absolute Val Error** together!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Leash Stopping a Dog from Chasing Every Butterfly (`Noise`)",
      "text": "Without a leash (`λ = 0`), a high-degree model sprints wildly off the trail chasing every random butterfly (`sensor jitter`), missing the trail completely for new visitors. A balanced regularization leash (`λ*`) holds it calmly right down the true center path!"
    },
    {
      "title": "Baking Time (`Early Stopping` vs `Over-Baking`)",
      "text": "Training too long past Validation Loss minimum burns noise onto the model weights—pulling the cake out right at Validation minimum (`Early Stopping`) locks optimal generalization in place (`behaving cleanly like L2!`)."
    }
  ],
  "comparisonTable": {
    "title": "Unified Anti-Overfitting Toolkit Across Machine Learning",
    "headers": [
      "Technique",
      "Model Family",
      "Mechanism",
      "Equivalent Effect"
    ],
    "rows": [
      [
        "**Ridge / Weight Decay (`L2`)**",
        "Linear, Logistic, SVM, Neural Nets",
        "Penalizes `Σ w_j^2`",
        "Shrinks runaway norms smoothly"
      ],
      [
        "**Lasso / Sparse Pruning (`L1`)**",
        "Linear, Logistic, Sparse Nets",
        "Penalizes `Σ |w_j|`",
        "Zeroes irrelevant junk features"
      ],
      [
        "**Early Stopping**",
        "Iterative GD, Boosting, Neural Nets",
        "Halts at minimum Val Loss",
        "Implicit L2 ball around init `w_0`"
      ],
      [
        "**Input Noise / Augmentation**",
        "Linear, Vision CNNs",
        "Random small `±ε` crops/jitter",
        "Equivalent cleanly to L2 smoothing"
      ],
      [
        "**Dropout (`p = 0.2..0.5`)**",
        "Multi-Layer Perceptrons",
        "Randomly drops hidden units during train",
        "Implicit ensemble averaging (`cuts variance`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Generalization Gap",
      "definition": "`Error_val - Error_train` (`or Acc_train - Acc_val`) diagnosing overfitting severity directly.",
      "relevance": "Primary empirical overfit gauge."
    },
    {
      "term": "Early Stopping",
      "definition": "Monitoring validation loss per iteration and restoring best checkpoint when val stops improving.",
      "relevance": "Zero-overhead iterative regularizer."
    },
    {
      "term": "Bishop's Noise Theorem (1995)",
      "definition": "Training with small Gaussian input noise variance `ε^2` matches L2 penalty `λ = ε^2` asymptotically!",
      "relevance": "Unifies augmentation with L2."
    },
    {
      "term": "Capacity Constraint",
      "definition": "Bounding admissible weights inside compact geometric sphere/diamond to reject memorization.",
      "relevance": "Core mathematical basis of regularization."
    },
    {
      "term": "Over-Regularization",
      "definition": "Excessive `λ` squeezing weights too near `0`, causing severe **High Bias Underfitting**.",
      "relevance": "Beware pushing `λ` too high!"
    },
    {
      "term": "Cross-Validation Leak",
      "definition": "Evaluating CV after peeking at full dataset (`scaling/selecting beforehand`)—masks real generalization gap!",
      "relevance": "Invalidates overfit defense."
    }
  ],
  "studioMode": "comparison",
  "formulas": [
    {
      "name": "Generalization Gap Diagnostic Score",
      "equation": "Gap = MSE_val - MSE_train   (Huge positive Gap => High Variance / Overfit -> Raise Regularization!)",
      "note": "Always interpret alongside `MSE_val`: tiny gap + high MSE_val = Underfit (`lower regularization!`)"
    },
    {
      "name": "Gauss-Noise Input Augmentation -> L2 Equivalence",
      "equation": "E_eps[ (y - (X + eps) w)^2 ] = ||y - Xw||^2 + sigma_eps^2 * ||w||_2^2  (exact Ridge!)",
      "note": "Proved algebraically because `E[eps] = 0` and `E[eps^T eps] = sigma_eps^2 I`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Taming a Degree-8 Noisy Polynomial Without Dropping Features",
      "title": "Watching Overfit Gap Collapse Cleanly via Ridge (`λ = 0 -> 1.0`)",
      "detail": "On `16` noisy points from `cos(x)`, OLS Degree 8 hits `Train MSE = 0.008` vs `Test MSE = 3.40` (`||w|| = 1,450`)! Adding `Ridge(λ = 0.5)` raises Train MSE slightly to `0.035` while crashing **`Test MSE` down 98% to `0.06` (`||w|| = 4.2`)**!",
      "outcome": "Textbooks classic proof that sacrificing tiny Train MSE slashes real-world Test MSE!"
    },
    {
      "domain": "Empirical Proof of Bishop's Input-Noise = L2 Ridge Equivalence",
      "title": "Averaging Noisy `X + N(0, 0.25)` Augmented Copies Matches Ridge `λ = n * 0.25²`!",
      "detail": "Generating jittered augmented feature copies inside linear regression shrinks coefficient norms identically along the exact closed-form Ridge curve!",
      "outcome": "Connects computer-vision data augmentation directly back to linear L2 mathematics."
    }
  ],
  "pitfalls": [
    "Expecting Regularization (`Ridge / Lasso`) to fix an already **Underfitting** (`High Bias`) model (`it makes High Bias WORSE!`).",
    "Evaluating overfitting without looking at Validation/Test errors (`low train error alone tells nothing!`).",
    "Forgetting `Early Stopping` restores the **best validation checkpoint** (`patience` epochs back), not the decayed epoch right after patience ran out!"
  ],
  "bestPractices": [
    "Diagnose **Gap + Magnitude**: huge Train-Val gap -> add Ridge/Lasso/Early-Stop; high Train & Val -> lower `λ` & increase capacity!",
    "Always log **`||w||_2` norm** alongside Train/Val curves to spot hidden collinear exploding weights early.",
    "Couple Polynomials (`d >= 3`) + `StandardScaler` + `RidgeCV` as your default smooth curved tabular recipe."
  ],
  "hintPrompt": "Look at **Bishop's Equation**: `E_eps[ (y - (X + eps) w)^2 ] = ||y - Xw||^2 + sigma_eps^2 ||w||_2^2`! Explain in 1 line why adding tiny Gaussian jitter to features shrinks big weights automatically!",
  "diagnosticQuestions": [
    {
      "id": "reg14_q1",
      "scenario": "You fit a **Degree-7 polynomial** without regularization on `n = 15` noisy points: `Train MSE = 0.004`, `Val MSE = 2.85`, `||w||_2 = 620`. Which single action simultaneously collapses `||w||_2` AND drops `Val MSE` dramatically?",
      "options": [
        {
          "label": "A",
          "text": "Add tuned **Ridge (`L2`)** regularization cleanly (`alongside StandardScaler`) via `RidgeCV`"
        },
        {
          "label": "B",
          "text": "Increase polynomial degree to `d = 14`"
        },
        {
          "label": "C",
          "text": "Multiply learning rate `η` by 100 in OLS"
        },
        {
          "label": "D",
          "text": "Evaluate MSE directly on `Train` only"
        }
      ],
      "correct": "A",
      "explanation": "High `||w||` + giant Train-Val gap is textbook High Variance; Ridge shrinks erratic opposing degree-7 spikes back to smooth validation optimality!"
    },
    {
      "id": "reg14_q2",
      "scenario": "During iterative Gradient Descent (`or Boosting / MLP`), why does **Early Stopping** act as implicit regularization cleanly even without adding `λ ||w||^2` explicitly to the loss?",
      "options": [
        {
          "label": "A",
          "text": "Starting from `w = 0`, halting before convergence restricts final parameters inside a compact Euclidean radius (`effectively mimicking an L2 norm ball!`)"
        },
        {
          "label": "B",
          "text": "Early Stopping sets all bias offsets to zero"
        },
        {
          "label": "C",
          "text": "Early Stopping doubles feature count `P` automatically"
        },
        {
          "label": "D",
          "text": "Early Stopping converts MSE into exact L1 median loss"
        }
      ],
      "correct": "A",
      "explanation": "Limited iterations allow large signal gradients to grow weights first while stopping before tiny noise gradients wander out into high-variance tails."
    }
  ],
  "labFileName": "regularization_and_overfitting_lab.py",
  "teacherNote": "Wrap this conceptual section cleanly by proving **Bishop's Jitter-Noise == L2 Identity** AND showing a **Degree-8 Overfit Rescue (`Test MSE 3.4 -> 0.06`)** in pure NumPy!"
};

export default function Topic14() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
