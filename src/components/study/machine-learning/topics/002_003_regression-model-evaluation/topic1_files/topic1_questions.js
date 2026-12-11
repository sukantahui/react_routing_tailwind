/**
 * Topic 1: Prediction error
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t1-q1",
    "question": "Write the standard formula for prediction error e_i.",
    "answer": "e_i = y_i - ŷ_i (Actual observation minus predicted forecast).",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q2",
    "question": "If a model predicts 78 marks and the student actually scores 84, is this under-prediction or over-prediction?",
    "answer": "Under-prediction (e_i = +6 marks; forecast guessed 6 marks below reality).",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q3",
    "question": "What is Mean Bias Error (MBE)?",
    "answer": "The arithmetic average of signed errors: (1/n)Σ(y_i - ŷ_i).",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q4",
    "question": "Why is Mean Bias Error guaranteed to be zero on OLS training data (with intercept)?",
    "answer": "The first Normal Equation explicitly enforces Σ(y_i - ŷ_i) = 0.",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q5",
    "question": "Explain why Mean Bias Error cannot measure overall prediction accuracy.",
    "answer": "Equally huge positive (+500) and negative (-500) mistakes cancel out neatly to zero!",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q6",
    "question": "How do regression metrics stop positive and negative prediction errors from cancelling?",
    "answer": "By either taking absolute values |e_i| (MAE) or squaring errors e_i² (MSE / RMSE).",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q7",
    "question": "List the three components inside Bias-Variance Decomposition of squared test error.",
    "answer": "Squared Model Bias + Estimator Variance + Irreducible Noise Variance σ².",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q8",
    "question": "Why can even a theoretically ideal oracle model never achieve 0.00 error on noisy real-world observations?",
    "answer": "Because irreducible random noise ε (Var(ε) = σ²) sets a strict lower error floor.",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q9",
    "question": "What error problem occurs when computing percentage error (y - ŷ)/y on datasets where actual sales y = 0?",
    "answer": "Division by zero blows up to infinity/NaN!",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q10",
    "question": "When is signed Mean Bias Error actually valuable in production?",
    "answer": "Tracking unseen test/live batches to detect systematic upward or downward calibration shift (concept drift).",
    "level": "Basic"
  },
  {
    "id": "eval-t1-q11",
    "question": "Compare 'Underfitting error' vs 'Overfitting error' inside Bias-Variance terms.",
    "answer": "Underfitting comes from high Bias² (rigid line misses curve); Overfitting comes from high Estimator Variance (chases sample-specific random quirks).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q12",
    "question": "Why can squaring e_i change error preference relative to |e_i|?",
    "answer": "Errors larger than 1 grow rapidly under squaring (e=10 -> 100 vs |10|=10), tilting sensitivity sharply toward large individual mistakes.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q13",
    "question": "Distinguish carefully between population noise ε_i and sample residual e_i.",
    "answer": "ε_i = y_i - f_true(x_i) is unobservable population truth; e_i = y_i - ŷ_i is observed relative to sample-estimated plane.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q14",
    "question": "How does asymmetric forecast error matter in electricity grid planning vs apparel warehousing?",
    "answer": "Under-predicting peak MW triggers blackouts (catastrophic cost), whereas modest over-prediction merely keeps reserve capacity spinning.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q15",
    "question": "What is Weighted Percentage Error (WAPE = Σ|y - ŷ| / Σ|y|) and why does it fix MAPE's zero-division bug?",
    "answer": "Divides total absolute miss by total aggregate volume rather than row-by-row divisions, gracefully tolerating individual zero days.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q16",
    "question": "If you reverse prediction error sign to (ŷ_i - y_i), do MAE, MSE, and RMSE change?",
    "answer": "No! Both |-e| = |e| and (-e)² = e² stay completely unchanged (though MBE flips sign).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q17",
    "question": "Why does a symmetric error distribution around 0 indicate unbiased calibration?",
    "answer": "Implies mistakes are random shocks evenly balanced above and below target trend rather than one-sided drift.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q18",
    "question": "Suppose Model X has errors [-1, +1, -1, +1] and Model Y has [-50, +50, 0, 0]. Compare MBE vs MAE.",
    "answer": "Both score MBE = 0, yet Model X gets MAE = 1 while Model Y suffers MAE = 25!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q19",
    "question": "How does sample variance of prediction errors behave when test observations lie far outside training X?",
    "answer": "Epistemic variance σ²·h_new surges rapidly with Mahalanobis distance from training centroid.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q20",
    "question": "Why is Symmetric MAPE (sMAPE) bounded cleanly compared to raw MAPE?",
    "answer": "Normalizes by (|y| + |ŷ|)/2 in the denominator, capping asymmetry between over- and under-predictions.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t1-q21",
    "question": "Prove E[(Y_0 - ŷ(x_0))²] = Bias² + Var(ŷ(x_0)) + σ² assuming test noise ε_0 independent of training set.",
    "answer": "Add & subtract f(x_0) and E[ŷ(x_0)]; cross-terms vanish via E[ε_0] = 0 and independence between ε_0 and training estimator ŷ(x_0).",
    "level": "Advanced"
  },
  {
    "id": "eval-t1-q22",
    "question": "Compare In-Sample Error vs Optimism = E[Err_test] - E[Err_train] for linear OLS with p predictors.",
    "answer": "By Efron's optimism theorem for fixed X, average optimism equals (2·(p+1)/n)·σ², growing linearly with model complexity (p+1)!",
    "level": "Advanced"
  },
  {
    "id": "eval-t1-q23",
    "question": "Why do heavy-tailed Cauchy errors break finite-variance MSE expectations completely?",
    "answer": "Cauchy distribution has undefined mean and infinite variance, making MSE/RMSE non-convergent across samples while MAE/Huber stays finite.",
    "level": "Advanced"
  },
  {
    "id": "eval-t1-q24",
    "question": "Explain how Quantile Pinball loss L_τ(y, ŷ) generalizes |e_i| to asymmetric thresholds.",
    "answer": "Penalizes positive errors by τ·(y - ŷ) and negative errors by (1 - τ)·(ŷ - y), yielding conditional τ-quantile (e.g., 90th percentile buffer).",
    "level": "Advanced"
  },
  {
    "id": "eval-t1-q25",
    "question": "Show why sample residual variance (1/n)Σe_i² underestimates true σ² slightly in OLS.",
    "answer": "Because E[Σe_i²] = (n - p - 1)σ²; dividing by n shrinks expectation by (n - p - 1)/n unless corrected.",
    "level": "Advanced"
  }
];

export default questions;
