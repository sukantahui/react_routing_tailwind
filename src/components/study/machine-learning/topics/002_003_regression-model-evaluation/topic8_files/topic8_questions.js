/**
 * Topic 8: R-squared (basic idea)
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t8-q1",
    "question": "Write the general definition of R-squared (R²).",
    "answer": "R² = 1 - SSE / TSS = 1 - Σ(y_i - ŷ_i)² / Σ(y_i - ȳ)².",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q2",
    "question": "What does R² = 0.82 mean intuitively?",
    "answer": "82% of the total variation in target Y around its mean is explained by the regression model's predictors.",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q3",
    "question": "What does R² = 0 signify?",
    "answer": "The model explains zero variance beyond blindly predicting the constant mean ȳ for every input.",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q4",
    "question": "Can R² ever be negative?",
    "answer": "Yes! On unseen test data (or poorly fitted lines lacking an intercept), if SSE > TSS, then R² = 1 - SSE/TSS < 0.",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q5",
    "question": "Given TSS = 200 and SSE = 30 on a fit, compute R².",
    "answer": "R² = 1 - 30 / 200 = 1 - 0.15 = 0.85 (85%).",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q6",
    "question": "What is the relationship between R² and Pearson correlation r in Simple Linear Regression?",
    "answer": "In SLR with an intercept, R² equals r² identically.",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q7",
    "question": "Why is a single low R² like 0.25 not automatically a failure in economics or medical behavior data?",
    "answer": "Human outcomes carry high natural noise ε, yet slope estimates can still cleanly establish strong systematic trends.",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q8",
    "question": "Why does R² = 1.00 on real messy data raise immediate suspicion?",
    "answer": "Signals likely data leakage (target column leaked into X) or extreme overfitting (p ≈ n).",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q9",
    "question": "Does R² tell you the typical error magnitude in ₹ or marks?",
    "answer": "No — R² is completely unitless; always pair it with RMSE or MAE.",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q10",
    "question": "Which metric fixes plain R²'s upward creep when random variables are added?",
    "answer": "Adjusted R².",
    "level": "Basic"
  },
  {
    "id": "eval-t8-q11",
    "question": "Prove why OLS with an intercept can never get R² < 0 on training data.",
    "answer": "Because OLS strictly minimizes training SSE over all (b0, b1..bp) including candidate (b0 = ȳ, all slopes = 0) which gives SSE = TSS; hence minimum training SSE <= TSS always!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q12",
    "question": "How does R² change if you convert all targets Y from ₹ to ₹ Lakhs (dividing by 100,000)?",
    "answer": "Unchanged identically — both SSE and TSS divide by (100,000)², canceling cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q13",
    "question": "How does `r2_score(y_true, y_pred)` in scikit-learn differ from `Cor(y_true, y_pred)²` on test splits?",
    "answer": "Square correlation ignores scale/offset bias (even predicting 2× actual or wrong sign +1000 gives Cor² = 1!), whereas `1 - SSE/TSS` properly punishes wrong bias/scale!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q14",
    "question": "Explain why removing the intercept can cause software R² to jump upward artificially.",
    "answer": "Without intercept, some packages switch to uncentered formula 1 - Σe² / Σy², inflating denominator Σy² whenever ȳ ≠ 0.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q15",
    "question": "Can an unadjusted straight line through curved data get high R² = 0.90 while giving terrible endpoint predictions?",
    "answer": "Yes — monotonic curves like Y = X² over positive X still achieve ~0.94 straight-line R² despite clear U-shaped residuals.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q16",
    "question": "Suppose Dataset A samples homes across [₹20L..₹2 Cr] and Dataset B samples only [₹60L..₹70L], both with true model noise RMSE = ₹3L. Compare R².",
    "answer": "Dataset A achieves huge R² (~0.97) due to giant TSS, while narrow range-restricted Dataset B gets low R² (~0.10) at identical noise accuracy!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q17",
    "question": "Why is comparing R² between `Y ~ X` and `ln(Y) ~ X` misleading?",
    "answer": "Their TSS baselines measure dispersion on raw ₹ vs compressed log(₹); evaluate RMSE back on raw ₹ instead.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q18",
    "question": "On Multiple Regression training data, what correlation equals sqrt(R²)?",
    "answer": "Pearson correlation Cor(Y, ŷ) between actual targets and fitted predictions (known as Multiple R).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q19",
    "question": "Compute R² given SSR = 450 and SSE = 50.",
    "answer": "TSS = 450 + 50 = 500 -> R² = 450 / 500 = 0.90.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q20",
    "question": "When predicting a noisy constant process `Y = 50 + ε` on a tiny test slice, why might even the oracle rule `ŷ = 50` score slightly negative `r2_score`?",
    "answer": "If `r2_score` uses sample `ȳ_test` in TSS_test (which happens to be 50.4), guessing the true mean 50 misses slightly relative to guessing the test slice's lucky `ȳ_test`.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t8-q21",
    "question": "Contrast standard `r2_score` (TSS_test centered on `ȳ_test`) against Out-of-Sample R² centered on `ȳ_train` in time-series evaluation.",
    "answer": "Using `ȳ_train` evaluates strictly whether your dynamic forecast beats a fair naive historical forecast unavailable without looking ahead at `ȳ_test`.",
    "level": "Advanced"
  },
  {
    "id": "eval-t8-q22",
    "question": "Express Pseudo-R² (McFadden's R²) for nonlinear/generalized models vs OLS variance R².",
    "answer": "McFadden compares log-likelihood against null intercept model: 1 - ll_model / ll_null.",
    "level": "Advanced"
  },
  {
    "id": "eval-t8-q23",
    "question": "Show algebraically why `r2_score` = 1 - MSE_model / Var(Y).",
    "answer": "Both numerator SSE/n and denominator TSS/n divide by exact same sample size n.",
    "level": "Advanced"
  },
  {
    "id": "eval-t8-q24",
    "question": "How does Variance Explained behave in Ridge Regression compared to unregularized OLS on training vs test?",
    "answer": "Ridge intentionally drops Training R² slightly via shrinkage bias in order to boost Test R² cleanly under noisy collinearity.",
    "level": "Advanced"
  },
  {
    "id": "eval-t8-q25",
    "question": "Given F_{p, n-p-1} and n, p, recover exact R² analytically.",
    "answer": "Rearranging F = [R²/p] / [(1-R²)/(n-p-1)] gives R² = (p·F) / (p·F + n - p - 1).",
    "level": "Advanced"
  }
];

export default questions;
