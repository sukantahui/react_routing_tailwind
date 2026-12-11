/**
 * Topic 13: Worked Example 4: Comparing two regression models
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t13-q1",
    "question": "When Model A and Model B are compared, which split error decides production readiness?",
    "answer": "Held-out Test (or Cross-Validation) error — never Training error alone.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q2",
    "question": "What makes a comparison unfair if Model A runs on Split 1 and Model B runs on Split 2?",
    "answer": "Different splits vary in random difficulty; always evaluate all candidate models on identical test observations.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q3",
    "question": "What is Occam's Razor (Parsimony) tie-breaking in regression selection?",
    "answer": "If a simple 2-feature model and a complex 15-feature model score nearly identically on Test RMSE, choose the simpler model.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q4",
    "question": "Compare Train RMSE = 0.2 / Test RMSE = 6.5 against Train RMSE = 1.4 / Test RMSE = 1.6.",
    "answer": "The second model wins decisively despite higher training error because its unseen test accuracy is far better.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q5",
    "question": "If Model B wins Test MAE (1.98L vs 1.56L? No: 1.98L < 2.20L) yet loses Test RMSE (4.70L > 1.56L), what happened?",
    "answer": "Model B achieved slightly tighter normal predictions yet suffered one severe outlier miss inflated quadratically inside RMSE.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q6",
    "question": "Why should Mean Bias Error (MBE) appear alongside RMSE in a model comparison table?",
    "answer": "Reveals whether one candidate systematically over-predicts or under-predicts unseen data overall.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q7",
    "question": "Can a model win Test MSE while losing Test RMSE?",
    "answer": "Impossible — MSE and RMSE always agree on model winner.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q8",
    "question": "If Model A gets Test R² = 0.96 and Model B gets Test R² = 0.80 on the exact same test set, which has lower Test MSE?",
    "answer": "Model A strictly has lower Test MSE because both divide by identical Test TSS.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q9",
    "question": "What is the 'Generalization Gap' when comparing two models?",
    "answer": "Test RMSE minus Train RMSE; tiny positive gaps confirm healthy fit without noise memorization.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q10",
    "question": "Why is inspecting row-by-row differences `|e_A| - |e_B|` useful?",
    "answer": "Shows whether an upgrade improved predictions broadly across all users or solely got lucky on one atypical row.",
    "level": "Basic"
  },
  {
    "id": "eval-t13-q11",
    "question": "How can you check whether a small Test RMSE difference (`1.56L` vs `1.68L`) across 20 test rows is genuine or sampling luck?",
    "answer": "Evaluate paired error differences across 5- or 10-Fold CV and apply a paired t-test / Diebold-Mariano check.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q12",
    "question": "Notice Model A beat Model B on BOTH Test RMSE AND Test R² here, while Model B had lower Test MAE slightly. Could tuning loss (Huber/Ridge) build Model C beating both?",
    "answer": "Yes! Investigating WHY Model B failed Flat 6 (e.g. extrapolation clipping or Ridge regularization) often yields a superior Model C.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q13",
    "question": "Why is comparing R² across Model 1 (`Y ~ X`) and Model 2 (`log(Y) ~ X`) directly flawed?",
    "answer": "Differing TSS denominators invalidate direct R² comparison — evaluate back-transformed Test RMSE/MAE in original units instead.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q14",
    "question": "Suppose Model B uses an extra post-outcome leaky feature giving Test R² = 0.9999. Why is Model B invalid despite winning every metric?",
    "answer": "Target leakage fails completely at real prediction time when future values do not exist.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q15",
    "question": "When Model A has Test RMSE = 2.0 on `n = 10` rows and Model B has Test RMSE = 2.0 on `n = 10` rows, yet Model A has `inference time 0.1ms` vs `50ms`, how do production constraints decide?",
    "answer": "Model simplicity, latency, memory footprint, and debuggability break ties cleanly in production.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q16",
    "question": "What happens when you pick the winner over 100 candidate models on one 30-row test set?",
    "answer": "Multiple testing ('Test Set Overfitting') can crown a noisy winner by chance — keep a final pristine untouched holdout or nested CV!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q17",
    "question": "In K-Fold CV model selection, what does the '1 Standard Error Rule' recommend?",
    "answer": "Choose the simplest model whose CV error sits within +1 standard error of the minimum CV error model.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q18",
    "question": "Compare Nested Model comparison (Partial F / LRT) vs General Model comparison (CV RMSE / AIC / BIC).",
    "answer": "Partial F applies only when one model is a strict subset of the other; CV RMSE, AIC, and BIC compare arbitrary models including Linear vs Tree!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q19",
    "question": "Why must `DummyRegressor` always sit as Column 0 in your model comparison bake-off table?",
    "answer": "Proves both Model A and Model B comfortably clear the zero-feature constant floor.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q20",
    "question": "How does `Test_MBE = -4.2L` despite decent `Test_RMSE = 4.5L` warn of pricing calibration failure?",
    "answer": "Almost all error comes from systematic over-prediction across the board, fixable via bias recalibration or concept-drift retraining.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t13-q21",
    "question": "Explain the Diebold-Mariano (DM) statistical test for comparing equal predictive accuracy of two forecasting models.",
    "answer": "Tests whether mean paired loss differential `d̄ = mean(L(e_A) - L(e_B))` differs significantly from 0 accounting for forecast autocorrelation.",
    "level": "Advanced"
  },
  {
    "id": "eval-t13-q22",
    "question": "Explain Nested Cross-Validation when comparing regularized Ridge/Lasso against OLS cleanly.",
    "answer": "Outer folds evaluate generalization honestly while inner folds select optimal λ per model family without leaking outer test splits.",
    "level": "Advanced"
  },
  {
    "id": "eval-t13-q23",
    "question": "When comparing probabilistic interval forecasts between Model A and Model B, compare Coverage (PICP) vs Mean Interval Width (MPIW).",
    "answer": "Superior models achieve target nominal coverage (~95%) with narrower average interval width (sharper bands).",
    "level": "Advanced"
  },
  {
    "id": "eval-t13-q24",
    "question": "How does Akaike Weight `exp(-0.5·ΔAIC_k) / Σ exp(-0.5·ΔAIC)` quantify relative model probability across candidates?",
    "answer": "Translates raw AIC gaps into intuitive Bayesian-like relative support weights summing to 100%.",
    "level": "Advanced"
  },
  {
    "id": "eval-t13-q25",
    "question": "Contrast Paired Bootstrap Resampling of test errors vs parametric t-tests on heavily skewed financial errors.",
    "answer": "Bootstrap preserves exact empirical paired dependence across test cases without relying on Gaussian symmetry.",
    "level": "Advanced"
  }
];

export default questions;
