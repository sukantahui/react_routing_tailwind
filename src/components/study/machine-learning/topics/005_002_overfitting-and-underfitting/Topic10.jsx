import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic10_files/regularization_basic_idea_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import { questions } from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Regularization (basic idea)",
  "badgeCategory": "Shrinkage Mechanics • L2 Ridge, L1 Lasso, ElasticNet & Penalties",
  "heroSummary": "Regularization adds a controlled complexity tax directly onto the training objective—penalizing extreme weights (`L2 Ridge` `||w||₂²` vs `L1 Lasso` `||w||₁`) or excess tree splits (`ccp_alpha * |Leaves|`) so models resist random noise while keeping strong genuine predictors!",
  "kpis": [
    {
      "label": "Core Formula",
      "value": "Loss + λ · Pen(w)",
      "sub": "Taxes unnecessary complexity"
    },
    {
      "label": "L2 Ridge",
      "value": "Shrinks Smoothly",
      "sub": "Tames collinear clones"
    },
    {
      "label": "L1 Lasso",
      "value": "Sparsity (`w -> 0`)",
      "sub": "Zeroes dead noise features"
    },
    {
      "label": "Mandatory Prep",
      "value": "StandardScaler First",
      "sub": "Fair scale across weights"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Regularization Mathematically?",
      "body": "Instead of purely minimizing empirical data loss `L_train(w)` unchecked (`letting weights balloon to +/-10,000 chasing noise`), regularized learning minimizes `L_train(w) + lambda * R(w)`—explicitly discouraging wild parameter norms or dense leaf trees unless data improvement justifies the tax."
    },
    {
      "heading": "Why Do L2 (Ridge) and L1 (Lasso) Behave So Differently Geometrically?",
      "body": "L2 (`Sum w_j^2 <= t`) draws a smooth circular constraint ball: shrinks coefficients proportionally toward zero while sharing weight among correlated clones (`never exact zero`). L1 (`Sum |w_j| <= t`) draws a sharp **diamond with corners on coordinate axes**, snapping irrelevant noise coefficients strictly to exact **0.0** (`automatic feature selection!`)."
    },
    {
      "heading": "How Must Features Be Prepared Before Applying L1/L2 Regularization?",
      "body": "ALWAYS normalize numeric columns inside a CV `Pipeline` using `StandardScaler()` first! Otherwise, converting Salary from `Rupees` (`50,000`) to `Lakhs` (`0.50`) forces a `100,000x` larger raw slope subjected unfairly to quadratic weight taxation!"
    },
    {
      "heading": "When Do You Pick L2 Ridge vs L1 Lasso vs ElasticNet vs Tree `ccp_alpha`?",
      "body": "Use **L2 Ridge** as reliable dense default (`handles multicollinearity cleanly!`); **L1 Lasso** when expecting sparse active subset (`10` real out of `200` columns); **ElasticNet** (`L1+L2 mix`) for correlated gene/spectral groups; **`ccp_alpha` + `min_samples_leaf`** inside CART trees."
    }
  ],
  "metaphors": [
    {
      "icon": "💰",
      "title": "Luxury Tax on Parameter Complexity (`lambda`)",
      "text": "Think of `lambda * ||w||^2` as a parameter tax: genuine high-ROI signals willingly pay the small tax (`stay nonzero`); weak coincidental noise weights aren't worth the tax and shrink cleanly away!"
    },
    {
      "icon": "💎",
      "title": "Diamond Corners (`L1`) vs Smooth Circle (`L2`)",
      "text": "Loss contours rolling onto an L1 diamond bump sharply into axis corners (`zeroing dead coordinates to 0.0!`), while hitting a round L2 circle slides smoothly to small nonzero values."
    },
    {
      "icon": "🛡️",
      "title": "Exclude Intercept `w0` From Tax",
      "text": "Never tax baseline offset `w0`: shifting average housing price Rs 50 Lakhs shouldn't incur complexity punishment!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Regularizer",
      "Mathematical Penalty `R(w)`",
      "Effect on Noise Weights",
      "Best Use Case"
    ],
    "rows": [
      [
        "L2 (Ridge / Weight Decay)",
        "`lambda * Sum(w_j^2)`",
        "Shrinks smoothly toward 0 (`rarely exact 0`)",
        "Dense correlated predictors & collinear stabilization"
      ],
      [
        "L1 (Lasso)",
        "`lambda * Sum(|w_j|)`",
        "Drives dead noise weights strictly to exact **`0.0`**!",
        "Wide sparse feature tables (`p = 500`, `10` active)"
      ],
      [
        "ElasticNet",
        "`alpha * (rho * L1 + (1-rho)/2 * L2)`",
        "Zeroes dead columns AND averages correlated twins",
        "High-dimensional correlated groups (`bio/text`)"
      ],
      [
        "Tree Cost-Complexity (`ccp_alpha`)",
        "`alpha * |T_leaves|`",
        "Prunes bottom leaf twigs whose gain `< ccp_alpha`",
        "Interpretable CART Decision Trees"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hyperparameter `lambda` (`alpha` / `1/C`)",
      "definition": "Non-negative penalty strength knob trading empirical training fit vs parameter simplicity (`tuned cleanly via CV`).",
      "relevance": "`lam=0` matches OLS; huge `lam` shrinks toward underfit constant."
    },
    {
      "term": "Sparsity (`Exact Zero Weights`)",
      "definition": "L1 diamond geometry setting redundant/noisy slopes identically equal to `0.0`.",
      "relevance": "Yields compact interpretable equations automatically."
    },
    {
      "term": "Tikhonov / Closed-Form Ridge Inverse",
      "definition": "`w_hat = (X^T X + lambda * I)^(-1) X^T y`: adding positive `lambda` strictly guarantees matrix invertibility even when `p > N` or features duplicate!",
      "relevance": "Fixes singular `(X^T X)` variance explosions cleanly."
    },
    {
      "term": "Bayes MAP Equivalence",
      "definition": "L2 Ridge matches Gaussian prior `N(0, tau^2)` over weights; L1 Lasso matches sharper Laplace prior!",
      "relevance": "Links regularization to probabilistic Bayesian beliefs cleanly."
    }
  ],
  "studioMode": "regularization",
  "formulas": [
    {
      "name": "Closed-Form L2 Ridge Matrix Solution",
      "equation": "w_Ridge = ( X^T X + lam * I_no_intercept )^(-1) X^T y",
      "notes": "Always set `I_no_intercept[0,0] = 0` so baseline intercept remains unpenalized!"
    },
    {
      "name": "L1 Proximal Soft-Thresholding Update",
      "equation": "S_tau(z) = sign(z) * max(0, |z| - tau)   (snaps small weights strictly to 0.0!)",
      "notes": "Iterative coordinate descent / proximal gradient step powering Lasso cleanly."
    },
    {
      "name": "Sklearn `LogisticRegression` Inverse Mapping",
      "equation": "Objective:  C * Sum Loss_i(w)  +  (1/2) * ||w||^2    =>    C = 1 / lambda",
      "notes": "Smaller `C` = stronger regularization; larger `C` = weaker regularization!"
    },
    {
      "name": "Eigenvalue Shrinkage Factor",
      "equation": "Weight_Attenuation_j = sigma_j^2 / (sigma_j^2 + lam)",
      "notes": "High-variance genuine PCs (`large sigma_j^2`) survive cleanly; tiny collinear noise directions (`small sigma_j^2`) get damped hard!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Fintech Fraud Matrix (`250 Features`)",
      "title": "L1 Lasso Isolated 14 Core Signals While L2 Stabilized All Weights",
      "detail": "Standardizing + `LassoCV` eliminated 236 sparse seasonal flags strictly to `0.0`, simplifying live API JSON requirements while raising Test AUC cleanly."
    },
    {
      "location": "Siliguri Tea Spectrophotometry",
      "title": "Ridge Eliminated `(X^T X)` Collinear Singularity Crash",
      "detail": "Nearby wavelength bands correlated at `r = 0.999` exploded OLS slopes (`+/-45,000`); Ridge `lam = 2.5` capped slopes neatly under `1.8` cleanly."
    },
    {
      "location": "Bengaluru Logistic API Bug",
      "title": "Inverted `C` Knob Confused Dev (`C=100` Worse Overfit!)",
      "detail": "Dev meant strong regularization and set `C=100` (`opposite!` -> tiny penalty); switching to `C=0.05` inside `LogisticRegressionCV` fixed overfitting immediately."
    },
    {
      "location": "Automated `StandardScaler + Ridge` Verification",
      "title": "Converting Income INR -> Lakhs Without Scaling Changed Raw Unscaled Ridge Error by 24%",
      "detail": "Highlighted why `Pipeline([('scaler', StandardScaler()), ('ridge', RidgeCV())])` is strictly mandatory."
    }
  ],
  "pitfalls": [
    "Regularizing raw unstandardized features (`Income = 80,000` vs `Years = 5`) inside Ridge/Lasso.",
    "Penalizing intercept `w[0]` alongside feature weights.",
    "Confusing `alpha` (`Ridge/Lasso`: larger = stronger penalty) with `C` (`LogisticRegression/SVC`: smaller = stronger penalty!).",
    "Assuming L2 Ridge drops irrelevant variables strictly to `0.0` (`use L1 Lasso or ElasticNet when sparsity is needed`)."
  ],
  "bestPractices": [
    "Always pair `StandardScaler()` + Regularized estimator inside `Pipeline`.",
    "Sweep `lambda` / `alpha` / `C` across logarithmic ranges (`10^-3 .. 10^+3`) via Stratified 5-Fold CV (`RidgeCV, LassoCV, LogisticRegressionCV`).",
    "Verify BOTH Training & Validation MSE/Accuracy + count non-zero coefficients (`np.sum(np.abs(w) > 1e-6)`) in Lasso.",
    "Keep intercept `w_0` unpenalized cleanly (`sklearn` does this automatically)."
  ],
  "hintPrompt": "Inside the Regularization Penalty Studio below, toggle `λ = 0.00 -> 0.50 -> 50.0` and watch Weight L2 Norm `||w||₂` compress monotonically (`14.8 -> 3.1 -> 0.1`) while Test Accuracy peaks cleanly at `λ = 0.50`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You fit `Pipeline([('s', StandardScaler()), ('reg', ...)])` on 100 columns where strictly 5 carry signal and 95 are Gaussian noise. Which regularizer sets nearly all 95 noise weights identically to exact **`0.0`**?",
      "options": [
        {
          "label": "A",
          "text": "**L1 Lasso** (via sharp axis-aligned diamond corners & soft-thresholding)"
        },
        {
          "label": "B",
          "text": "**L2 Ridge** (zeroes strictly non-collinear noise identically to exact 0.0)"
        },
        {
          "label": "C",
          "text": "Unregularized `LinearRegression`"
        },
        {
          "label": "D",
          "text": "`DummyRegressor`"
        }
      ],
      "correct": "A",
      "explanation": "L1 penalty produces sparse exact-zero solutions cleanly, whereas smooth L2 shrinks coefficients small without hitting exact zero."
    },
    {
      "id": 2,
      "scenario": "In `Topic 10` matrix math `(X^T X + lam * I)^(-1) X^T y`, why does positive `lam > 0` rescue ill-conditioned collinear datasets immediately?",
      "options": [
        {
          "label": "A",
          "text": "Adding `lam` along matrix eigenvalues raises every eigenvalue `sigma_j^2 -> sigma_j^2 + lam > 0`, making the matrix strictly invertible & stable even when `p > N` or duplicate columns exist!"
        },
        {
          "label": "B",
          "text": "Because adding `lam` drops duplicate columns automatically from `X`."
        },
        {
          "label": "C",
          "text": "Because `X^T X` turns negative."
        },
        {
          "label": "D",
          "text": "Because `I` sets intercept to `1.0`."
        }
      ],
      "correct": "A",
      "explanation": "Boosting diagonal eigenvalues guarantees positive-definite stability—the historic origin of Ridge Regression (Hoerl & Kennard 1970)."
    }
  ],
  "labFileName": "regularization_basic_idea_lab.py",
  "teacherNote": "Regularization is simply disciplined skepticism baked into math: assume every predictor starts suspicious near zero unless real data proves strong enough to earn nonzero weight cleanly past `lambda`!"
};

export default function Topic10() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
