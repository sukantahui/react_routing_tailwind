/**
 * Topic 3: Mean Squared Error (MSE)
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t3-q1",
    "question": "Write the exact formula for Mean Squared Error (MSE).",
    "answer": "MSE = (1/n) · Σ_{i=1..n} (y_i - ŷ_i)².",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q2",
    "question": "What are the physical units of MSE if Y is measured in Marks (0–100)?",
    "answer": "Squared marks (marks²).",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q3",
    "question": "Compute MSE for errors [2, -3, 1, 0].",
    "answer": "(4 + 9 + 1 + 0) / 4 = 14 / 4 = 3.5.",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q4",
    "question": "What single constant number minimizes MSE across a target sample Y?",
    "answer": "Sample Mean ȳ.",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q5",
    "question": "Why is MSE smooth and easy to differentiate compared to MAE?",
    "answer": "Quadratic e² lacks any sharp V-corner at 0, having smooth derivative 2e everywhere.",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q6",
    "question": "How does MSE react if one residual doubles in size?",
    "answer": "Its contribution to MSE quadruples (2² = 4×).",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q7",
    "question": "What happens to MSE when target values Y and predictions ŷ both multiply by 10?",
    "answer": "MSE multiplies by 10² = 100.",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q8",
    "question": "How does MSE relate directly to Residual Sum of Squares SSE?",
    "answer": "MSE = SSE / n.",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q9",
    "question": "Why do executives often find MSE hard to interpret directly?",
    "answer": "Squared units like '₹² Lakhs squared' hold no natural physical intuition until square-rooted into RMSE.",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q10",
    "question": "Does MSE distinguish between under-prediction (+5) and over-prediction (-5)?",
    "answer": "No — both square identically to +25.",
    "level": "Basic"
  },
  {
    "id": "eval-t3-q11",
    "question": "Prove MSE = MeanBias² + Variance(errors).",
    "answer": "Since (1/n)Σ(e_i - ē)² = (1/n)Σe_i² - ē², rearranging gives (1/n)Σe_i² = ē² + Var(e) identically.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q12",
    "question": "Why is training MSE (SSE/n) slightly optimistic compared to unbiased noise variance s_e² = SSE/(n - p - 1)?",
    "answer": "Because fitting (p+1) parameters shrinks sample residuals slightly compared to true population noise.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q13",
    "question": "Suppose Model A has MSE = 16 and Var(Y) = 16. What is R²?",
    "answer": "R² = 1 - MSE / Var(Y) = 1 - 16/16 = 0 (no better than guessing constant mean ȳ!).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q14",
    "question": "If you optimize MSE on skewed salaries, what conditional statistic does the line estimate?",
    "answer": "Conditional Mean E[Y | X], which sits pulled above the Conditional Median on right-skewed income.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q15",
    "question": "How quickly can you spot if ONE outlier corrupted MSE?",
    "answer": "Compare max(e_i²)/n vs MSE, or compare RMSE vs MAE (`RMSE >> MAE` signals outlier dominance).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q16",
    "question": "Does shifting every actual and predicted value by +1,000 change MSE?",
    "answer": "No — differences (y - ŷ) cancel shifts completely, keeping MSE unchanged.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q17",
    "question": "In scikit-learn, why does `cross_val_score` accept `scoring='neg_mean_squared_error'`?",
    "answer": "Negated MSE makes larger numbers closer to 0 mean better fit uniformly across CV pipelines.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q18",
    "question": "Why does normalizing MSE by Var(Y) recover `1 - R²`?",
    "answer": "MSE / Var(Y) = (SSE/n) / (TSS/n) = SSE / TSS = 1 - R² cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q19",
    "question": "If 9 residuals equal 0 and 1 residual equals 20 in n = 10 rows, compute MSE vs MAE.",
    "answer": "MSE = 400/10 = 40.0; MAE = 20/10 = 2.0.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q20",
    "question": "When is penalizing big errors quadratically via MSE actually desired by domain owners?",
    "answer": "When safety, engineering tolerances, or SLA penalties make big individual errors drastically worse than steady tiny jitter.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t3-q21",
    "question": "Show how MSE connects directly to Normal Maximum Likelihood under ε ~ N(0, σ²).",
    "answer": "Log-likelihood is -(n/2)ln(2πσ²) - (1/2σ²)Σ(y_i - ŷ_i)², so maximizing likelihood equates strictly to minimizing MSE.",
    "level": "Advanced"
  },
  {
    "id": "eval-t3-q22",
    "question": "In Bias-Variance analysis across K-Fold subsets, how does Variance(ŷ) contribute directly to expected Test MSE?",
    "answer": "Even an unbiased estimator fluctuates across random training draws, inflating E[MSE_test] by Var(ŷ(x)).",
    "level": "Advanced"
  },
  {
    "id": "eval-t3-q23",
    "question": "Why might Weighted MSE `Σ w_i (y_i - ŷ_i)²` beat equal-weight MSE when forecasting city retail revenue?",
    "answer": "Weighting stores by store volume or setting w_i = 1/σ_i² cures heteroscedastic variance distortion.",
    "level": "Advanced"
  },
  {
    "id": "eval-t3-q24",
    "question": "Compare Stein's Paradox / James-Stein Shrinkage insight wrt MSE vs OLS when p >= 3.",
    "answer": "Under pure MSE evaluation for p >= 3, shrinking OLS slightly toward zero (e.g. light Ridge) strictly lowers total expected prediction MSE!",
    "level": "Advanced"
  },
  {
    "id": "eval-t3-q25",
    "question": "Show how Brier Score in binary probability evaluation is mathematically identical to MSE.",
    "answer": "Brier Score = (1/n)Σ(y_true∈{0,1} - p_hat)² — literal Mean Squared Error over probability forecasts!",
    "level": "Advanced"
  }
];

export default questions;
