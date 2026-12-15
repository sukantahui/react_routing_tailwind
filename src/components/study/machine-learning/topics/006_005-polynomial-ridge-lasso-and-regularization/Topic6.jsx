import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic6_files/ridge_regression_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const topicData = {
  "topicIndex": 6,
  "title": "Ridge regression",
  "badgeCategory": "Penalized Least Squares • Closed-Form (XᵀX + λI)⁻¹ Xᵀy & Multicollinearity Cure",
  "heroSummary": "**Ridge Regression** (Tikhonov Regularization, Hoerl & Kennard 1970) stabilizes linear & polynomial fits by adding an **L2 squared-weight penalty `λ * ||w||_2^2`** directly onto least squares: **`min ||y - X w - b||² + λ Σ w_j²`**. It keeps a neat exact closed-form **`(X^T X + λ I)^-1 X^T y`** that cures singular multicollinearity globally!",
  "kpis": [
    {
      "label": "Loss Objective",
      "value": "SSE + λ||w||₂²",
      "sub": "Penalizes squared weights"
    },
    {
      "label": "Closed Form",
      "value": "(XᵀX+λI)⁻¹Xᵀy",
      "sub": "Invertible ALWAYS if λ>0"
    },
    {
      "label": "Intercept Rule",
      "value": "Never Penalize b",
      "sub": "Penalty omits intercept row"
    },
    {
      "label": "Sparsity Property",
      "value": "Never Exact Zero",
      "sub": "Shrinks smoothly -> 0⁺"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Ridge Objective & Exact Closed-Form Normal Equation",
      "body": "Ridge Regression minimizes **`J(w) = ||y - X w - b||_2^2 + λ * sum_{j=1}^P w_j^2`** (`note intercept b is NOT included inside the L2 penalty!`). Setting gradient wrt `w` to zero yields the famous closed-form **`w_Ridge = (X^T X + λ I)^-1 X^T y`** (`on centered X, y so b = mean(y)`!).",
      "bulletPoints": [
        "Adding `λ I` lifts every eigenvalue of `(X^T X)` cleanly from `sigma_j^2` to `sigma_j^2 + λ > 0`!",
        "Because eigenvalues sit strictly `>= λ > 0`, **`(X^T X + λ I)` is ALWAYS invertible**, even when `P > n` or columns duplicate (`x_2 = x_1`)!",
        "As `λ -> 0`, Ridge recovers OLS identically; as `λ -> inf`, all feature weights approach `0` smoothly (`never crossing exact 0 cleanly`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Adding `+λI` Down the Diagonal Rescues Multicollinear Data",
      "body": "Suppose two predictors correlate tightly (`x_2 = x_1 + tiny 0.001 noise`). Ordinary OLS explodes with opposing giant weights (`w_1 = +1000, w_2 = -998`) chasing random noise variance (`massive Variance!`). Ridge penalizes `1000^2 + 998^2 = 2,000,000` fiercely—snapping weights gracefully to **`w_1 = +1.0, w_2 = +1.0`** (`L2 sum = 2`)!",
      "bulletPoints": [
        "Ridge splits shared signal symmetrically across correlated predictors (`grouping effect`)!",
        "Slashes variance dramatically while introducing tiny, controlled shrinkage bias.",
        "Originated mathematically as **Tikhonov Regularization** for ill-posed inverse problems!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Mandatory Preprocessing: Center & Standardize BEFORE Ridge!",
      "body": "NEVER feed raw unscaled columns (`e.g. grams vs kilograms`) into Ridge! Because `λ` applies the SAME squared cost `λ w_j^2` to every coefficient equally, shrinking weights on wide-scale features differs unfairly from narrow-scale ones—**always `StandardScaler` features first** cleanly inside a `Pipeline`, and never penalize intercept `b`!",
      "bulletPoints": [
        "Centering `y_c = y - mean(y)` and `X_c = X - mean(X)` decouples intercept cleanly (`b = mean(y) - mean(X) @ w`).",
        "Always keep `alpha` (`λ`) tuned on a log grid (`e.g. np.logspace(-3, 3, 25)`) using fast built-in Leave-One-Out **`RidgeCV`**!",
        "`RidgeCV` tests dozens of `α` values almost for free using matrix trace shortcuts!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "When Ridge Regression Shines Over OLS & Over Lasso",
      "body": "Choose **Ridge Regression** whenever **(1) Most predictors contribute gently (`dense truth`)**, **(2) Features correlate heavily (`multicollinearity, polynomial powers, image pixels`)**, or **(3) `P > n`** with dense correlated measurements where you want **smooth grouped stability** rather than deleting correlated twins!",
      "bulletPoints": [
        "Ideal companion right after `PolynomialFeatures` (`d = 3..8`) + `StandardScaler`!",
        "Usually outperforms Lasso empirically whenever predictors correlate strongly.",
        "Switch to **Lasso** ONLY if you genuinely suspect most columns are pure irrelevant noise (`want exact 0 pruning`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Twin Workers Sharing One Crate (`L2² Grouping`)",
      "text": "Two identical workers (`x_1 ≈ x_2`) carry a 10kg crate. Paying `w_1² + w_2²` rewards splitting `5² + 5² = 50` over dumping all 10kg on one back (`10² + 0² = 100`)! Ridge naturally balances credit evenly across correlated partners."
    },
    {
      "title": "Rubber Tug Pulling All Weights Softly Back Toward Zero",
      "text": "Unlike a shear cutter (`Lasso`), Ridge ties elastic bands to `w_j`—pulling wildly noisy high-variance slopes gently down without snapping small contributors clean to zero!"
    }
  ],
  "comparisonTable": {
    "title": "OLS Regression vs. Ridge Regression Mechanics",
    "headers": [
      "Property",
      "OLS (`λ = 0`)",
      "Ridge (`λ > 0`)",
      "Benefit of Ridge"
    ],
    "rows": [
      [
        "Matrix Inverted",
        "`X^T X` (crashes if singular!)",
        "**`X^T X + λ I`** (`ALWAYS invertible`)",
        "Solves multicollinearity & `P > n`"
      ],
      [
        "Correlated Twins (`x_1 ≈ x_2`)",
        "`+500` & `-498` wild noise swings",
        "**`~ +1.0` & `+1.0` (`shared cleanly`)**",
        "Dramatically lower Variance"
      ],
      [
        "Scale Equivariance?",
        "**Yes** (OLS rescales inversely)",
        "**No** (`StandardScaler` mandatory first!)",
        "Enforces fair uniform penalty"
      ],
      [
        "Feature Zeroing (`w_j == 0`)?",
        "Rare (`unless orthogonal exact 0`)",
        "**Never exact `0`** (`shrinks toward 0+`)",
        "Retains dense all-feature signals"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Ridge Regression",
      "definition": "Linear regression minimizing squared error plus `λ * ||w||_2^2`.",
      "relevance": "Primary L2 regularized estimator."
    },
    {
      "term": "Tikhonov Regularization",
      "definition": "Mathematical inverse-problem stabilization adding `λI` before solving.",
      "relevance": "Historical & formal name of Ridge."
    },
    {
      "term": "Grouping Effect",
      "definition": "Ridge's tendency to split weight evenly across tightly correlated predictors (`w_1 ≈ w_2`).",
      "relevance": "Stabilizes correlated variables."
    },
    {
      "term": "Singular Matrix Cure",
      "definition": "Lifting zero eigenvalues `0 -> λ > 0` guarantees positive-definite `(X^T X + λI)`.",
      "relevance": "Allows exact solve when `P > n`."
    },
    {
      "term": "`RidgeCV`",
      "definition": "Scikit-learn closed-form Cross-Validation over `alpha` grid via efficient generalized CV.",
      "relevance": "Tunes `λ` automatically in milliseconds."
    },
    {
      "term": "Shrinkage Factor",
      "definition": "On orthogonal SVD axis `j`, shrinks component by `sigma_j^2 / (sigma_j^2 + λ)`.",
      "relevance": "Targets small noisy singular directions hardest!"
    }
  ],
  "studioMode": "shrinkage",
  "formulas": [
    {
      "name": "Ridge Closed-Form Solution (Centered X, y)",
      "equation": "w_Ridge = (X^T X + lambda * I)^(-1) X^T y   |   b = mean(y) - mean(X) @ w_Ridge",
      "note": "Notice if `X` isn't pre-centered, NEVER apply `lambda` to row/col `0` corresponding to intercept `1`!"
    },
    {
      "name": "Principal-Component Shrinkage Interpretation",
      "equation": "X w_Ridge = sum_{j=1}^r [ sigma_j^2 / (sigma_j^2 + lambda) ] * u_j (u_j^T y)",
      "note": "Ridge shrinks small noisy directions (`tiny sigma_j^2`) heavily while barely touching strong signal directions (`huge sigma_j^2`)!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Collinear Twins Stress Test (`x_2 = x_1 + 1e-4 noise`)",
      "title": "OLS Blows Up to `[+4800, -4798]` While Ridge Stabilizes at `[+1.0, +1.0]`!",
      "detail": "With near-identical columns `x_1, x_2` (`y = 2 x_1 + noise`), OLS chases tiny difference noise yielding huge opposing signs and terrible test MSE—adding `Ridge(λ = 0.1)` stabilizes `w ≈ [1.0, 1.0]` instantaneously!",
      "outcome": "Cut out-of-sample test variance > 1,000x cleanly."
    },
    {
      "domain": "Underdetermined Genomics (`n = 30` Patients, `P = 200` Genes)",
      "title": "Exact Invertibility Where `(X^T X)^-1` Throws `LinAlgError`",
      "detail": "`X^T X` has rank `<= 30 < 200` (`170` zero eigenvalues!). Ridge `λI` adds `+λ` to every diagonal entry, rendering the `200 x 200` matrix cleanly invertible (`P >> n` solved!).",
      "outcome": "Makes closed-form linear fitting possible even when features outnumber samples."
    }
  ],
  "pitfalls": [
    "Including bias `w_0` inside identity penalty matrix `I` (`penalizing intercept pulls all predictions falsely toward 0!`).",
    "Forgetting `StandardScaler` ahead of Ridge (`causes unequal shrinkage depending purely on meters vs millimeters`).",
    "Using huge fixed `alpha = 1000` blindly without CV (`underfits everything back to flat mean y_bar!`)."
  ],
  "bestPractices": [
    "Always wrap `Pipeline([('scale', StandardScaler()), ('ridge', RidgeCV(alphas=np.logspace(-3, 3, 25)))])`.",
    "Center features (`X - mean`) and target (`y - mean`) cleanly so `(X^T X + λ I)^-1 X^T y` never touches intercept `b`.",
    "Check SVD singular shrinkage intuition: Ridge targets low-variance PC noise modes hardest cleanly!"
  ],
  "hintPrompt": "Look at Ridge's SVD projection `sigma_j^2 / (sigma_j^2 + λ)`: if signal mode has `sigma_1 = 10` (`sigma^2 = 100`) and noise mode has `sigma_2 = 0.2` (`sigma^2 = 0.04`), compare how `λ = 1.0` shrinks signal vs noise (`99% kept` vs **`96% crushed!`**)!",
  "diagnosticQuestions": [
    {
      "id": "reg6_q1",
      "scenario": "You apply **Ridge Regression** (`λ = 1.0`) to centered data where `x_1` and `x_2` are exact duplicates (`x_2 == x_1`, true sum coefficient `w_1 + w_2 = 4`). What weights will Ridge select?",
      "options": [
        {
          "label": "A",
          "text": "**`w_1 = w_2` symmetrically (`e.g. ~2.0 & ~2.0` minus slight shrinkage)** because `(w_1^2 + w_2^2)` is uniquely minimized when weights split equally!"
        },
        {
          "label": "B",
          "text": "`w_1 = 4.0, w_2 = 0.0` (drops one twin cleanly)"
        },
        {
          "label": "C",
          "text": "`LinAlgError: Singular matrix`"
        },
        {
          "label": "D",
          "text": "`w_1 = +500, w_2 = -496`"
        }
      ],
      "correct": "A",
      "explanation": "Minimizing `w_1^2 + w_2^2` subject to fixed `w_1 + w_2 = c` uniquely assigns exact equal split `w_1 = w_2 = c / 2`!"
    },
    {
      "id": "reg6_q2",
      "scenario": "Look at explicit augmented Ridge code: a student builds `X_aug = [1, x_1, x_2]` and runs `inv(X_aug.T @ X_aug + lam * np.eye(3)) @ X_aug.T @ y`. Spot the critical bug!",
      "options": [
        {
          "label": "A",
          "text": "`np.eye(3)` penalizes index `0` (**the intercept `w_0`!**), artificially dragging predictions toward `0`—set `I[0, 0] = 0` or pre-center `X, y`!"
        },
        {
          "label": "B",
          "text": "`X_aug` cannot include constant `1`"
        },
        {
          "label": "C",
          "text": "`inv` must subtract `lam * np.eye(3)` instead of adding"
        },
        {
          "label": "D",
          "text": "Intercept should be multiplied by `lam^2`"
        }
      ],
      "correct": "A",
      "explanation": "Never regularize the intercept! Put `0` at diagonal `[0, 0]` (`I_reg = np.eye(P+1); I_reg[0, 0] = 0`) or center `X` & `y` cleanly first."
    }
  ],
  "labFileName": "ridge_regression_lab.py",
  "teacherNote": "Never skip **TWO killer visual proofs** for Ridge: (1) **`I[0,0] = 0` unpenalized intercept guard**, and (2) **correlated twins `[+4800, -4798]` collapsing straight into peaceful `[+1, +1]`**!"
};

export default function Topic6() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
