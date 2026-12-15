import React from "react";
import SvmTopicShell from "../../svm/SvmTopicShell";
import labCode from "./topic8_files/c_parameter_bias_variance_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const topicData = {
  "topicIndex": 8,
  "title": "C parameter",
  "badgeCategory": "Hyperparameter Tuning • Regularization vs. Slack Trade-Off",
  "heroSummary": "Hyperparameter **`C > 0`** in `0.5 ||w||^2 + C Σ xi_i` acts cleanly as the **inverse regularization knob**: **large `C`** hates margin errors (`narrow hard-like boundary, Low Bias / High Variance`), while **small `C`** loves wide buffers (`accepts violations cheerfully, High Bias / Low Variance`).",
  "kpis": [
    {
      "label": "Primal Trade-off",
      "value": "0.5||w||^2 + C Σ ξ_i",
      "sub": "Balances norm vs slack sum"
    },
    {
      "label": "Large C (100..1e5)",
      "value": "Narrow Tight Street",
      "sub": "Fits noise -> High Variance Risk"
    },
    {
      "label": "Small C (0.001..0.1)",
      "value": "Wide Forgiving Street",
      "sub": "Strong Reg -> High Bias Risk"
    },
    {
      "label": "Relation to Ridge λ",
      "value": "C ≈ 1 / λ",
      "sub": "Inverse of sklearn alpha/lambda!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "The Inverse Regularization Dial Governing Bias–Variance",
      "body": "Unlike `Ridge(alpha)` or `Lasso(alpha)` (`where larger alpha means stronger regularization`), SVM's **`C`** sits directly ON the data-loss term `C * Σ xi_i` (`meaning larger C makes penalty on errors STRONGER and weight regularization WEAKER!`)—always think **`C = 1 / λ`**!",
      "bulletPoints": [
        "**Huge `C -> infinity`**: punishes every tiny violation relentlessly -> shrinks street width -> **Overfitting risk**.",
        "**Tiny `C -> 0`**: cares mostly about shrinking `||w||^2` -> wide broad street tolerant of overlaps -> **Underfitting risk**.",
        "Also caps individual dual multipliers cleanly: **`0 <= alpha_i <= C`** (`direct outlier force limit`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Scaling `C` Exponentially (`Log-Grid`) Matters During Tuning",
      "body": "Because `||w||^2` trades nonlinearly against `C * Σ xi_i`, testing `C = [1, 2, 3, 4]` barely shifts anything! Always sweep **`C` across logarithmic powers of 10 (`[0.001, 0.01, 0.1, 1, 10, 100, 1000]`)** using `StratifiedKFold` CV!",
      "bulletPoints": [
        "Default `C = 1.0` rarely stays optimal once feature scale, dimension, or class noise varies.",
        "Watch `C` interact closely with **`N`** (`adding 10x training rows without shrinking C effectively boosts sum(xi) penalty 10x!`).",
        "Cross-validate `(C, gamma)` jointly as a 2D log-grid for RBF kernels!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Reading Model Diagnostics Across `C` Sweeps",
      "body": "Watch three physical numbers move simultaneously as `C` rises from `0.01 -> 1000`: **`Margin Width 2/||w||` shrinks**, **`Training Accuracy` rises**, and **Support Vector percentage typically drops** (fewer comfortable points inside a tighter street) unless high RBF `gamma` traps islands!",
      "bulletPoints": [
        "`C = 0.01`: `Train = 84%, Val = 84%` (`High Bias Underfit -> raise C`).",
        "`C = 1.0`: `Train = 95%, Val = 94%` (`Balanced Sweet Spot`).",
        "`C = 1000`: `Train = 100%, Val = 83%` (`High Variance Overfit -> lower C`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Tuning Strategies for Clean vs. Noisy vs. Imbalanced Data",
      "body": "Start with log-grid `C in 10^[-3..+3]`; favor **smaller `C` (`0.05–1.0`)** on noisy real-world tabular or clinical sets with high label ambiguity, and **larger `C` (`10–100`)** on crisp low-noise physics/OCR tasks.",
      "bulletPoints": [
        "Always tune `C` AFTER `StandardScaler()` (`otherwise unscaled feature units warp optimal C by orders of magnitude`).",
        "Prefer **1-SE parsimony rule (`smaller C`)** when two `C` values tie in CV accuracy -> cleaner, wider margin!",
        "For class imbalance (`95:5`), tune base `C` WITH `class_weight='balanced'`."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Strictness of a Border Guard (`Price per Violation`) vs. Highway Width",
      "text": "Think of **`C`** as the fine (`in dollars`) charged per car crossing into the safety median. Tiny `$0.10` fines let wild drivers drift everywhere (`wide sloppy street`); `$10,000` fines force guards to twist highway lanes violently (`overfit`) around every single reckless bumper!"
    },
    {
      "title": "Mirror Image of Ridge `lambda` (`C = 1 / lambda`)",
      "text": "Divide `0.5 ||w||^2 + C Σ xi_i` cleanly by `C` -> `(1 / 2C) ||w||^2 + Σ xi_i`. That proves literally **`lambda = 1 / C`**: raising `C` acts identically to turning Ridge penalty `lambda` DOWN!"
    }
  ],
  "comparisonTable": {
    "title": "Effect of Varying `C` Across Regimes",
    "headers": [
      "Parameter Regime",
      "Equivalent Ridge `λ`",
      "Margin Street `2/||w||`",
      "Slack Violations `Σ xi_i`",
      "Dominant Failure Mode"
    ],
    "rows": [
      [
        "**Tiny `C` (`e.g. 0.01`)**",
        "**Huge `λ`** (`strong reg`)",
        "**Very Wide** (`small ||w||`)",
        "High (`many inside/wrong`)",
        "**Underfitting (High Bias)**"
      ],
      [
        "**Moderate `C` (`CV optimum`)**",
        "**Balanced `λ`**",
        "**Balanced Safe Buffer**",
        "Few boundary noisy dots",
        "**Best Test Generalization**"
      ],
      [
        "**Huge `C` (`e.g. 10,000`)**",
        "**Tiny `λ`** (`near zero reg`)",
        "**Very Narrow** (`large ||w||`)",
        "Near Zero (`tries 0 err`)",
        "**Overfitting (High Variance)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "`C` Parameter",
      "definition": "Positive slack penalty weight controlling trade-off between wide margin (`||w||^2`) and training slack (`Σ xi_i`).",
      "relevance": "Primary SVM regularization knob."
    },
    {
      "term": "Inverse Regularization (`1 / λ`)",
      "definition": "Equivalence proving `C` acts inversely to Ridge/Lasso `alpha/λ`: larger `C` means LESS regularization!",
      "relevance": "Most common exam & interview sign confusion!"
    },
    {
      "term": "Log-Scale Grid Search",
      "definition": "Sweeping `C` multiplicatively (`e.g. 10^-3 .. 10^+3`) instead of additive `1, 2, 3` steps.",
      "relevance": "Captures true order-of-magnitude shifts."
    },
    {
      "term": "2D `(C, gamma)` Grid",
      "definition": "Joint tuning over both global trade-off `C` and RBF kernel bandwidth `gamma`.",
      "relevance": "RBF accuracy depends critically on BOTH together."
    },
    {
      "term": "Outlier Force Box (`alpha_i <= C`)",
      "definition": "Direct dual ceiling capping influence of any noisy outlier cleanly at `C`.",
      "relevance": "Small C caps outlier sway directly."
    },
    {
      "term": "`LinearSVC` `C` Sensitivity",
      "definition": "Notice changing `N` changes total summed loss `Σ xi_i` relative to `0.5 ||w||^2`, shifting optimal `C`!",
      "relevance": "Retune C whenever training sample count changes steeply!"
    }
  ],
  "studioMode": "soft",
  "formulas": [
    {
      "name": "Explicit Algebra Proving `C == 1 / lambda`",
      "equation": "argmin [ (1/2) ||w||^2 + C * sum(xi_i) ]  ===  argmin [ (1 / 2C) ||w||^2 + sum(xi_i) ]  ==>  lambda_reg = 1 / C",
      "note": "Dividing any objective by positive constant `C > 0` preserves argmin identically!"
    },
    {
      "name": "Sample-Size Scaling Note (`Loss Sum vs Mean`)",
      "equation": "Mean-Normalized Loss = lambda * ||w||^2 + (1/N) * sum(xi_i)  ==>  C_sklearn ≈ 1 / (N * lambda_SGD)",
      "note": "`SVC`/`LogisticRegression` sum loss across `N` rows (`C`), whereas `SGDClassifier` averages loss (`/ N`), shifting constants by factor `N`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Logistic Regression & SVM Unified `C` Confusion",
      "title": "Fixing the Inverted Regularization Interview Bug",
      "detail": "In a take-home test, a candidate spotted overfitting (`99%` train vs `78%` val) and raised `SVC(C=1)` up to **`C=100`** (`expecting Ridge-like regularization`), watching validation plummet to `72%`!",
      "outcome": "Dropping `C` down to **`0.05`** (`raising regularization`) lifted validation straight to `92.4%`."
    },
    {
      "domain": "Subsampling Dataset (`10,000 -> 1,000` Rows) Under Same `C`",
      "title": "Why Optimal `C` Shifts Across Sample Sizes",
      "detail": "Keeping `C = 1.0` fixed after shrinking training samples 10x drops summed Hinge force `Σ xi_i` by 10x against fixed `0.5 ||w||^2`, effectively over-regularizing 10x harder!",
      "outcome": "Always re-sweep log-grid `C` after major training size changes."
    }
  ],
  "pitfalls": [
    "Thinking **`higher C = stronger regularization`** (`EXACT OPPOSITE! Higher C = weaker regularization / tighter overfit!`).",
    "Tuning `C` linearly `[1, 2, 3, 4, 5]` (`wasting CV runs`) instead of logarithmic powers `[0.01, 0.1, 1, 10, 100]`.",
    "Copying `C = 0.01` from a `100,000`-row dataset blindly onto a `200`-row dataset (`sum vs mean effect`!)."
  ],
  "bestPractices": [
    "Always write `λ_reg = 1 / C` right on scratch notes before tuning `SVC` or `LogisticRegression`!",
    "Sweep logarithmic `np.logspace(-3, 3, 7)` inside `GridSearchCV` wrapped inside a `Pipeline` with `StandardScaler`.",
    "Prefer the **smallest `C`** (`widest safe margin`) among tied cross-validation contenders (`1-SE parsimony rule`)."
  ],
  "hintPrompt": "Your `SVC(C=10)` model achieves **`99.5%` Train Accuracy** and **`76.0%` Validation Accuracy** (`clear overfitting`). Should your next experiment try **`C = 100`** or **`C = 0.1`**?",
  "diagnosticQuestions": [
    {
      "id": "svm8_q1",
      "scenario": "An SVM model with C = 50 gets 99.8% Train Accuracy and 77.0% Validation Accuracy. Which adjustment fights this overfitting?",
      "options": [
        {
          "label": "A",
          "text": "Increase C to 5000"
        },
        {
          "label": "B",
          "text": "Decrease C cleanly (e.g. C = 0.5 or 0.1) to widen the regularized margin"
        },
        {
          "label": "C",
          "text": "Drop StandardScaler"
        },
        {
          "label": "D",
          "text": "Convert to Hard-Margin"
        }
      ],
      "correct": "B",
      "explanation": "Because C = 1 / lambda, decreasing C strengthens regularization, permits wider margin clearance, and curbs variance overfitting."
    },
    {
      "id": "svm8_q2",
      "scenario": "What happens geometrically to the margin street width 2 / ||w|| as C shrinks from 100 -> 0.01 on overlapping data?",
      "options": [
        {
          "label": "A",
          "text": "Street width WIDENS while ||w|| shrinks and slack violations rise"
        },
        {
          "label": "B",
          "text": "Street width shrinks to zero"
        },
        {
          "label": "C",
          "text": "Margin width stays 100% locked across all C"
        },
        {
          "label": "D",
          "text": "All Support Vectors vanish cleanly"
        }
      ],
      "correct": "A",
      "explanation": "Tiny C heavily weights minimizing ||w||^2 over Hinge slack, driving ||w|| down and opening a much broader street."
    }
  ],
  "labFileName": "c_parameter_bias_variance_lab.py",
  "teacherNote": "Drill this sign rule three times until automatic: **In `Ridge/Lasso`: bigger `alpha` = MORE regularization. In `SVM / LogReg`: bigger `C` = LESS regularization (`C = 1/lambda`)!** That single sign flips more student answers than anything else in Module `006_006`."
};

export default function Topic8() {
  return (
    <SvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
