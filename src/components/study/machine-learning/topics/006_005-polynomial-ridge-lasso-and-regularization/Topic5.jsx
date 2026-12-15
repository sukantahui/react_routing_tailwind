import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic5_files/model_complexity_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "Model complexity",
  "badgeCategory": "Capacity Control • Bias-Variance Decomposition, Effective DoF & Learning Curves",
  "heroSummary": "**Model Complexity** quantifies how flexibly a hypothesis family can contort around training patterns (`controlled cleanly by polynomial degree d, feature count P, or inversely by regularization λ`). Mastering **Bias² + Variance decomposition** and **Train vs. Validation Learning Curves** lets engineers diagnose underfitting vs. overfitting systematically!",
  "kpis": [
    {
      "label": "Error Eq",
      "value": "Bias² + Var + σ²",
      "sub": "3-part test MSE sum"
    },
    {
      "label": "Raw Capacity",
      "value": "Param Count P",
      "sub": "Unregularized DoF"
    },
    {
      "label": "Reg Capacity",
      "value": "Effective DoF(λ)",
      "sub": "trace(X(XᵀX+λI)⁻¹Xᵀ)"
    },
    {
      "label": "Sweet Spot",
      "value": "Min Val Error",
      "sub": "Balances Bias & Variance"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Three Sources of Prediction Error: Bias², Variance & Irreducible Noise",
      "body": "Any model's expected squared test error breaks algebraically into three pieces: **(1) Bias²**: systematic error from overly rigid structural assumptions (`fitting straight line to parabola`); **(2) Variance**: erratic sensitivity of learned weights across different finite training samples; **(3) Irreducible Noise `σ²`**: intrinsic sensor randomness impossible for ANY model to eliminate.",
      "bulletPoints": [
        "Rigid low-complexity models (`d=1`, huge `λ`): **High Bias, Low Variance** (`consistently misses true curve`).",
        "Hyper-flexible models (`d=12`, `λ=0`): **Low Bias, Extreme Variance** (`memorizes noise ripples`).",
        "Irreducible noise `σ²` limits even an oracle model's achievable best MSE!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Raw Parameter Count Alone Lies Once Regularization Enters",
      "body": "A naive student counts `10` polynomial parameters and declares complexity `'10'`. Yet under **Ridge (`λ > 0`)**, shrunk coefficients carry constrained flexibility! Mathematicians quantify **Effective Degrees of Freedom (`df(λ) = sum sigma_i^2 / (sigma_i^2 + λ)`)**, sliding smoothly from `P` (`λ = 0`) cleanly down toward `0` (`λ -> ∞`)!",
      "bulletPoints": [
        "`df(λ=0) = rank(X)` (`full unregularized freedom`).",
        "Increasing `λ` reduces `Effective DoF` smoothly continuously (`no discrete jumps like integer degree d!`).",
        "In **Lasso (`L1`)**, `Effective DoF` approximately equals the count of surviving **non-zero weights** (`df ~= ||w||_0`)!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Reading **Validation Curves** vs. **Learning Curves** Accurately",
      "body": "**Validation Curves** plot `Error vs Complexity (d or 1/λ)` at fixed sample size `N`, pinpointing the optimal capacity sweet spot. **Learning Curves** plot `Error vs Training Sample Size N` at fixed model: **Underfit converges quickly (`both curves high together` -> add capacity!)**; **Overfit displays a wide train-val gap (`adding more N shrinks gap cleanly!`)**.",
      "bulletPoints": [
        "High Bias Fix: Raise degree `d`, add nonlinear interactions, or LOWER regularization `λ` (`never blindly add rows!`).",
        "High Variance Fix: Collect more samples `N`, prune features, lower `d`, or RAISE `λ` (`Ridge / Lasso`).",
        "Modern Deep Learning bonus note: extreme overparameterized networks exhibit 'Double Descent' beyond interpolation threshold (`classical tabular poly stays U-shaped!`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Complexity Controls (`Degree Pruning` vs `λ Regularization`)",
      "body": "When `P <= 10` (`clean tabular signals`), tune explicit degree `d` via CV + `1-SE rule`. Whenever `P` is moderately large (`20..10,000` polynomial/correlated columns), keep rich expressive features (`e.g. d = 3`) and dial **continuous regularization `λ`** smoothly to find maximum generalization!",
      "bulletPoints": [
        "Discrete degree `d` jumps capacity abruptly (`5 -> 20 -> 55` features).",
        "Continuous penalty `λ` fine-tunes complexity gently along a continuous dial.",
        "Both controls obey identical `Bias² + Variance` U-curve laws."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Archery Target: Bias (Aim Offset) vs. Variance (Scatter Spread)",
      "text": "**Low Bias, Low Variance**: all arrows clustered tightly right on bullseye! **High Bias, Low Variance**: arrows clustered tightly together—yet 2 feet left of bullseye (`wrong model shape`). **Low Bias, High Variance**: average hits bullseye, yet arrows scatter all across the wall (`overfit wobble`)."
    },
    {
      "title": "Stiffening Spring Dial (`Effective DoF`)",
      "text": "Adding 100 loose springs gives chaotic trembling (`100` DoF). Tightening master regularization tension `λ` turns soft springs stiffer until only the ~`4` strongest modes actually flex cleanly!"
    }
  ],
  "comparisonTable": {
    "title": "High Bias (Underfitting) vs. High Variance (Overfitting) Remediation Matrix",
    "headers": [
      "Diagnostic Symptom",
      "Root Error Driver",
      "Effective Remedies",
      "Ineffective / Harmful Actions"
    ],
    "rows": [
      [
        "Both Train & Val Error HIGH",
        "**High Bias** (Underfitting)",
        "Raise `d`, add features, **decrease `λ`**",
        "Collecting 10x more samples (`barely helps!`), raising `λ`"
      ],
      [
        "Train Error ~0, Val Error HIGH",
        "**High Variance** (Overfitting)",
        "**Increase `λ`**, collect more `N`, drop features",
        "Raising degree `d` further, setting `λ = 0`"
      ],
      [
        "Erratic weight signs across CV folds",
        "Collinear High Variance",
        "**Ridge L2 / ElasticNet**",
        "Unregularized higher-order terms"
      ],
      [
        "Train & Val converge cleanly low",
        "**Balanced Sweet Spot**",
        "Ship serialized Pipeline cleanly!",
        "Over-tweaking further on held-out `X_test`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Model Bias (`Bias²`)",
      "definition": "Systematic difference between average model prediction across samples and true function.",
      "relevance": "Dominates rigid underfitted models."
    },
    {
      "term": "Model Variance",
      "definition": "Spread (`E[(y_hat - E[y_hat])^2]`) measuring sensitivity of predictions to random sample selection.",
      "relevance": "Explodes in overfit complexity."
    },
    {
      "term": "Effective DoF (`df(λ)`)",
      "definition": "`trace(X (X^T X + λI)^-1 X^T)` measuring exact continuous flexibility of Ridge models.",
      "relevance": "Smooth capacity metric."
    },
    {
      "term": "Learning Curve",
      "definition": "Plot tracing Train & Validation scores as training sample count `n` grows.",
      "relevance": "Distinguishes Bias vs Variance gaps."
    },
    {
      "term": "Irreducible Noise (`σ²`)",
      "definition": "Intrinsic label randomness capping any model's best achievable generalization error.",
      "relevance": "Explains why error > 0."
    },
    {
      "term": "Occam's Razor",
      "definition": "Principle favoring the simplest adequate hypothesis among equal validators.",
      "relevance": "Lowers overfitting variance."
    }
  ],
  "studioMode": "poly",
  "formulas": [
    {
      "name": "Effective Degrees of Freedom (Ridge Trace Formula)",
      "equation": "df(lambda) = trace( X (X^T X + lambda I)^(-1) X^T ) = sum_{j=1}^P sigma_j^2 / (sigma_j^2 + lambda)",
      "note": "When `lambda = 0`, sum equals `P`; as `lambda -> inf`, `df(lambda) -> 0` monotonically!"
    },
    {
      "name": "Bias-Variance Identity at Unseen Point x_0",
      "equation": "MSE(x_0) = (E[f_hat(x_0)] - f(x_0))^2 + E[(f_hat(x_0) - E[f_hat(x_0)])^2] + sigma^2",
      "note": "Exact decomposition proved via adding & subtracting `E[f_hat(x_0)]`."
    }
  ],
  "caseStudies": [
    {
      "domain": "Monte Carlo Bootstrap Proof of Bias² + Variance (`50` Draws)",
      "title": "Measuring Exact Empirical `Bias²` vs `Variance` Across Degrees `d=1, 3, 9`",
      "detail": "Drawing 50 synthetic sample datasets from `y = x^2 + noise`: `d=1` gives huge `Bias^2 ~ 0.60, Var ~ 0.01`; `d=3` achieves `Bias^2 ~ 0.001, Var ~ 0.012`; `d=9` hits `Bias^2 ~ 0.001, Var ~ 0.45` (`37x` variance explosion!).",
      "outcome": "Makes abstract Bias-Variance math measurably concrete in 20 lines of NumPy."
    },
    {
      "domain": "Ridge Effective DoF Shrinkage (`50` Features -> `4.2` Effective DoF)",
      "title": "Controlling Collinear Multi-Feature Complexity Without Dropping Columns",
      "detail": "On 50 correlated features, `lambda = 10` compresses singular contributions cleanly from `50 -> 4.2` effective parameters (`zero column deletions, sharp test MSE drop!`).",
      "outcome": "Smooth continuous capacity tuning via trace `df(lambda)`."
    }
  ],
  "pitfalls": [
    "Thinking 'Zero Bias always produces lowest test error' (`minimizing total Bias^2 + Variance often prefers nonzero Bias from Ridge to slash Variance drastically!`).",
    "Adding `50,000` extra training rows to fix a straight line (`d = 1`) trying to learn a sine wave (`won't lower High Bias!`).",
    "Measuring model complexity solely by feature count `P` without accounting for shrinkage `λ` (`df(λ) << P`)."
  ],
  "bestPractices": [
    "Plot **Learning Curves** (`MSE vs n_train`) whenever uncertain whether to collect more rows (`fixes Variance`) vs expand features (`fixes Bias`).",
    "Always evaluate **Monte Carlo / Cross-Validation variance** across folds (`mean ± std`) rather than single lucky splits.",
    "Prefer Ridge (`λ`) continuous tuning over coarse manual column deletions when predictors correlate."
  ],
  "hintPrompt": "In the **Effective DoF formula `sum sigma_j^2 / (sigma_j^2 + λ)`**, what happens when `λ = sigma_j^2`? That single mode halves cleanly to `0.5` degree of freedom!",
  "diagnosticQuestions": [
    {
      "id": "reg5_q1",
      "scenario": "If training error and validation error on your Learning Curve BOTH plateau unacceptably high at `~35%` error even after doubling training samples `N -> 2N`, what dominates?",
      "options": [
        {
          "label": "A",
          "text": "**High Bias (Underfitting)** — model lacks sufficient flexibility; increase capacity (`raise d / lower λ`)"
        },
        {
          "label": "B",
          "text": "**High Variance (Overfitting)** — add even more training rows"
        },
        {
          "label": "C",
          "text": "Insufficient regularization — raise `λ` 10x"
        },
        {
          "label": "D",
          "text": "Test set contains `0` irreducible noise"
        }
      ],
      "correct": "A",
      "explanation": "Converging closely at a high error floor signals High Bias—extra rows won't help without increasing model complexity."
    },
    {
      "id": "reg5_q2",
      "scenario": "As Ridge penalty `λ` grows from `0 -> +infinity`, how does **Effective Degrees of Freedom (`df(λ)`)** behave (`with P features`)?",
      "options": [
        {
          "label": "A",
          "text": "Decreases smoothly & monotonically from `P` (`rank(X)`) down toward `0`"
        },
        {
          "label": "B",
          "text": "Jumps discontinuously strictly from `P` to `1` only"
        },
        {
          "label": "C",
          "text": "Increases monotonically toward `+infinity`"
        },
        {
          "label": "D",
          "text": "Stays frozen cleanly at `P` always"
        }
      ],
      "correct": "A",
      "explanation": "Each term `sigma_j^2 / (sigma_j^2 + λ)` decreases strictly from `1` down toward `0` as `λ` rises."
    }
  ],
  "labFileName": "model_complexity_lab.py",
  "teacherNote": "Show students BOTH concrete diagnostics: **(1) Empirical Monte Carlo `Bias^2 + Var` across 50 draws** and **(2) Smooth `df(λ)` trace reduction**. Seeing variance drop 10x at slight cost of bias makes Ridge intuitively self-evident!"
};

export default function Topic5() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
