const questions = [
  {
    "id": "eval-t15-q1",
    "level": "Basic",
    "question": "Why is classification Accuracy unsuitable for evaluating continuous house-price regression forecasts?",
    "answer": "Real-valued forecasts rarely match actual Rupees to the exact decimal, scoring 0% equality even on tiny ₹2k misses — Continuous predictions demand distance metrics (MAE, RMSE, R²) rather than exact binary label matching."
  },
  {
    "id": "eval-t15-q2",
    "level": "Basic",
    "question": "Which constant prediction acts as the baseline Dummy Regressor hurdle for MSE and RMSE?",
    "answer": "Always predicting the training sample mean ȳ — Mean ȳ uniquely minimizes constant squared-error baseline TSS/n."
  },
  {
    "id": "eval-t15-q3",
    "level": "Basic",
    "question": "Which constant baseline minimizes MAE strictly across any numeric target?",
    "answer": "Sample median(Y) — Sample median equalizes left/right counts, minimizing L1 absolute error."
  },
  {
    "id": "eval-t15-q4",
    "level": "Basic",
    "question": "If a candidate regressor achieves Test MSE worse than constant Dummy Mean MSE, what happens to Test R²?",
    "answer": "Test R² turns strictly negative (< 0) — R² = 1 - MSE_model / MSE_mean drops below zero whenever model MSE exceeds baseline MSE."
  },
  {
    "id": "eval-t15-q5",
    "level": "Basic",
    "question": "Why isn't running `.fit()` cleanly without errors sufficient proof of a working regression model?",
    "answer": "Silent unit errors, extrapolation blowups, curvature misspecification, and overfitting only appear under structured evaluation — Evaluation verifies quantitative accuracy, diagnostic residual patterns, and unseen generalization."
  },
  {
    "id": "eval-t15-q6",
    "level": "Intermediate",
    "question": "Express R² cleanly as a Relative Skill Score over the mean baseline:",
    "answer": "1 - (Model_MSE / Baseline_Mean_MSE) — Measures fractional squared-error reduction achieved by conditioning on X."
  },
  {
    "id": "eval-t15-q7",
    "level": "Intermediate",
    "question": "Why must unitless R² ALWAYS be paired with a scale-carrying error metric like RMSE or MAE?",
    "answer": "Wide target ranges yield impressive R² = 0.92 even when actual dollar/rupee misses remain painfully large for operations — Stakeholders need both % variance explained AND literal ₹/mark error width."
  },
  {
    "id": "eval-t15-q8",
    "level": "Intermediate",
    "question": "What distinguishes Concept Drift from Covariate Shift during ongoing live model evaluation?",
    "answer": "Covariate shift changes input X distribution; Concept drift changes the true target relationship Y | X itself — Inflation or market restructuring causes Concept Drift requiring model retraining."
  },
  {
    "id": "eval-t15-q9",
    "level": "Advanced",
    "question": "Under Proper Scoring Rules for point regression forecasts, Squared Error elicits ______ while Absolute Error elicits ______.",
    "answer": "Conditional Mean E[Y | X]; Conditional Median Q_0.5[Y | X] — Minimizing expected loss selects distinct conditional location functionals depending on L2 vs L1 scoring."
  },
  {
    "id": "eval-t15-q10",
    "level": "Advanced",
    "question": "In probabilistic regression evaluation, what two properties does Winkler Score balance for 95% Prediction Intervals?",
    "answer": "Rewarding tight narrow interval width WHILE penalizing out-of-interval misses proportionally to (2/α) — Prevents trivial 100%-coverage intervals of ±₹100 Crore width from winning unfairly."
  },
  {
    "id": "eval-t15-q11",
    "level": "Basic",
    "question": "Write the standard formula and sign interpretation for individual prediction error e_i:",
    "answer": "e_i = y_i - ŷ_i (positive when actual exceeds forecast -> under-prediction) — Actual minus Predicted assigns positive sign whenever model guessed below ground truth."
  },
  {
    "id": "eval-t15-q12",
    "level": "Basic",
    "question": "If actual sale price was ₹48L and predicted price was ₹55L, calculate e_i and describe the error:",
    "answer": "-₹7L (over-predicted by ₹7L) — 48 - 55 = -7L -> predicted number exceeded actual outcome."
  },
  {
    "id": "eval-t15-q13",
    "level": "Basic",
    "question": "Why can't Mean Bias Error MBE = (1/n)Σe_i measure typical model inaccuracy?",
    "answer": "Large opposing errors (+100 and -100) cancel to 0 cleanly! — Always prevent cancellation via |e_i| or e_i² when gauging error size."
  },
  {
    "id": "eval-t15-q14",
    "level": "Basic",
    "question": "In OLS linear regression with an intercept, what does Mean Bias Error equal on the training set?",
    "answer": "Exactly 0 (guaranteed by first Normal Equation Σe_i = 0) — Signed training residuals sum strictly to zero whenever intercept b0 is fitted."
  },
  {
    "id": "eval-t15-q15",
    "level": "Intermediate",
    "question": "Name the three components in Bias-Variance Decomposition of Expected Squared Test Error:",
    "answer": "Bias² + Estimator Variance + Irreducible Noise Variance σ² — Even zero-bias, zero-variance oracle models still face minimum floor σ² = Var(ε)."
  },
  {
    "id": "eval-t15-q16",
    "level": "Intermediate",
    "question": "Why do teams STILL monitor signed Mean Bias Error (MBE) on unseen production test batches?",
    "answer": "Catches systematic upward or downward calibration shift (concept drift) even when training MBE was zero! — Persistent positive or negative test MBE alerts teams immediately to market drift."
  },
  {
    "id": "eval-t15-q17",
    "level": "Intermediate",
    "question": "What error metric breaks immediately with ZeroDivisionError / infinity whenever actual target y_i = 0?",
    "answer": "Percentage Error (y_i - ŷ_i) / y_i (and row-wise MAPE) — Dividing by zero actuals creates infinities unless switched to WAPE or RMSLE."
  },
  {
    "id": "eval-t15-q18",
    "level": "Intermediate",
    "question": "If you flip error subtraction order to (ŷ_i - y_i), which metrics change and which stay identical?",
    "answer": "MBE flips sign; MAE, MSE, and RMSE remain 100% identical — Absolute values and squares remain invariant under sign reversal."
  },
  {
    "id": "eval-t15-q19",
    "level": "Advanced",
    "question": "In fixed-design OLS regression with p features, what does Efron's Optimism `E[Err_in] - E[Train_MSE]` equal?",
    "answer": "2 · ((p + 1) / n) · σ² — Linear optimism gap grows strictly proportional to effective degrees of freedom (p + 1)/n."
  },
  {
    "id": "eval-t15-q20",
    "level": "Advanced",
    "question": "Under Quantile Pinball loss at quantile τ = 0.80, how do under-prediction and over-prediction penalties compare?",
    "answer": "Under-prediction error (y > ŷ) receives weight 0.80 vs over-prediction weight 0.20 (4× heavier!) — Pinball weighting shifts point forecast upward cleanly to the 80th conditional percentile."
  },
  {
    "id": "eval-t15-q21",
    "level": "Basic",
    "question": "Compute MAE across errors [-2, +5, -4, +1]:",
    "answer": "3.0 — (2 + 5 + 4 + 1) / 4 = 12 / 4 = 3.0."
  },
  {
    "id": "eval-t15-q22",
    "level": "Basic",
    "question": "What physical units does MAE carry when predicting Salary in ₹ Lakhs?",
    "answer": "₹ Lakhs (identical to target Y) — Averaging absolute differences preserves target units directly."
  },
  {
    "id": "eval-t15-q23",
    "level": "Basic",
    "question": "Which property makes MAE resistant to rare extreme outliers?",
    "answer": "Linear error penalty (doubling an error merely doubles its contribution) — Linear growth prevents extreme anomalies from scaling quadratically."
  },
  {
    "id": "eval-t15-q24",
    "level": "Basic",
    "question": "What single constant prediction minimizes MAE across sample values [10, 14, 18, 20, 200]?",
    "answer": "Median = 18 — Median minimizes sum of absolute deviations Σ|y_i - c| regardless of extreme value 200."
  },
  {
    "id": "eval-t15-q25",
    "level": "Intermediate",
    "question": "In a 20-row batch, adding +40 extra miss onto ONE observation increases MAE by exactly:",
    "answer": "+2.00 units (40 / 20) — Single-row perturbation Δ shifts MAE linearly by Δ / n."
  }
];
export default questions;
