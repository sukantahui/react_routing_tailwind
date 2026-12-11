/**
 * Topic 8: Feature selection in regression
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t8-q1",
    "question": "Why is plain R² unreliable when comparing an MLR model with 2 predictors against one with 12 predictors?",
    "answer": "Training R² mathematically never decreases when features are added — even completely useless random noise raises R² slightly.",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q2",
    "question": "Write the formula for Adjusted R².",
    "answer": "Adj_R² = 1 - [ (1 - R²) · (n - 1) / (n - p - 1) ].",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q3",
    "question": "Under what mathematical condition does Adjusted R² rise upon adding 1 new feature?",
    "answer": "Adjusted R² rises ONLY if the new feature's t-statistic satisfies |t| > 1 (i.e. t² = partial F > 1).",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q4",
    "question": "Can Adjusted R² ever be negative while R² is positive?",
    "answer": "Yes — if R² is tiny and p is large relative to n, Adjusted R² can turn negative.",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q5",
    "question": "Define Forward Selection vs Backward Elimination.",
    "answer": "Forward starts empty (0 features) adding the best remaining candidate one-by-one; Backward starts full dropping the weakest non-significant feature iteratively.",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q6",
    "question": "How does Lasso (L1 regularization) perform automatic feature selection?",
    "answer": "Its L1 penalty λ·Σ|b_j| forces weak/redundant feature coefficients all the way down to exact zero.",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q7",
    "question": "Compare AIC and BIC goals: want lower or higher values?",
    "answer": "Lower values win for both AIC and BIC.",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q8",
    "question": "Which penalizes excessive features more strictly for n >= 8: AIC or BIC?",
    "answer": "BIC (ln(n) per parameter vs AIC's constant 2).",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q9",
    "question": "Why is K-Fold Cross-Validation RMSE preferred over training metrics for feature selection?",
    "answer": "It measures prediction error directly on unseen validation folds where random noise columns actively hurt performance.",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q10",
    "question": "How many subsets exist in exhaustive All-Subsets selection across p features?",
    "answer": "2^p possible feature subsets (growing exponentially intractable past p ≈ 25–30).",
    "level": "Basic"
  },
  {
    "id": "mlr-t8-q11",
    "question": "Why is Filter feature selection (ranking each X_j individually by Pearson |r(X_j, Y)|) sometimes wrong?",
    "answer": "It misses suppressor variables or combinations that correlate strongly with Y ONLY after controlling for X₁, and fails to skip duplicate collinear twins!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q12",
    "question": "Compare Forward Selection vs Backward Elimination when a pair of variables act as mutual suppressors.",
    "answer": "Forward gets stuck never picking either suppressor first, whereas Backward sees both together from step 1 and preserves them properly!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q13",
    "question": "Why does running `Backward Elimination` fail outright if p >= n?",
    "answer": "You cannot fit the initial full OLS matrix when p + 1 >= n (singular system!); use Forward, Lasso, or Ridge instead.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q14",
    "question": "What is Recursive Feature Elimination (RFE)?",
    "answer": "A wrapper method that repeatedly fits the estimator, drops the lowest-importance weight(s), and refits until reaching target feature count k.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q15",
    "question": "Why must `Stepwise Selection` or `RFE` be wrapped INSIDE cross-validation folds rather than run once before CV?",
    "answer": "Selecting features using the full dataset leaks validation-fold noise correlation into subset choices, producing overly optimistic CV RMSE.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q16",
    "question": "Explain why Ridge (L2) does NOT set coefficients to exact zero like Lasso (L1).",
    "answer": "Ridge's smooth quadratic constraint shrinks tiny coefficients close to 0 smoothly without sharp corners at coordinate axes.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q17",
    "question": "Why should raw features ALWAYS be standardized before running Lasso or Ridge selection?",
    "answer": "Without uniform z-scales, L1/L2 penalties punish variables with tiny unit ranges (and huge raw slopes) disproportionately differently from large-scale columns.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q18",
    "question": "If Adjusted R² reaches maximum at p = 3, could BIC select p = 2 instead?",
    "answer": "Yes — Adjusted R² accepts any feature with |t| > 1, whereas BIC demands roughly |t| > sqrt(ln n) (more conservative).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q19",
    "question": "Why should automated p-value feature selection NEVER be treated as proving discarded features are biologically/economically 'useless'?",
    "answer": "Discarded collinear twins may be equally causal — random noise in small samples decides which twin survives stepwise cutting.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q20",
    "question": "Contrast Mallows' C_p against Adjusted R².",
    "answer": "C_p = (SSE_p / σ̂²_full) - n + 2(p + 1) targets unbiased prediction error; good parsimonious models satisfy C_p ≈ p + 1.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t8-q21",
    "question": "Prove Mallows' C_p equivalence to AIC under known full-model error variance σ².",
    "answer": "Both penalize SSE by +2·k·σ², sharing identical model ranking asymptotics (efficient for predictive accuracy rather than consistent truth selection).",
    "level": "Advanced"
  },
  {
    "id": "mlr-t8-q22",
    "question": "Contrast Asymptotic Consistency of BIC vs Asymptotic Efficiency of AIC / Leave-One-Out CV.",
    "answer": "As n → ∞, BIC recovers the exact sparse true feature subset with probability → 1 (if truth is finite-dim), whereas AIC/LOOCV minimize out-of-sample MSE cleanly when infinite small effects exist.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t8-q23",
    "question": "Explain Elastic Net (`α·L1 + (1-α)·L2`) on strongly correlated groups of features.",
    "answer": "Combines Lasso's sparsity with Ridge's grouping stability so strongly correlated useful twins survive together cleanly rather than picking 1 arbitrarily.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t8-q24",
    "question": "Why do post-selection p-values from standard OLS `.summary()` after Stepwise selection invalidate classical t-tables?",
    "answer": "Data-snooping maximizes extreme sample t-stats by searching candidate sets, violating fixed-design t-distribution assumptions (requires sample splitting or selective inference).",
    "level": "Advanced"
  },
  {
    "id": "mlr-t8-q25",
    "question": "Show mathematically why Adj_R² increases on adding 1 feature iff partial F_{1, n-p-2} > 1.",
    "answer": "Let MSE_full = SSE_full / (n-p-2) and MSE_red = SSE_red / (n-p-1). Adj_R² increases iff MSE_full < MSE_red, which rearranges algebraically to (SSE_red - SSE_full)/MSE_full > 1 i.e. F > 1!",
    "level": "Advanced"
  }
];

export default questions;
