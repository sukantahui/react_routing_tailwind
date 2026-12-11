/**
 * Topic 4: Root Mean Squared Error (RMSE)
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t4-q1",
    "question": "Write the mathematical formula for Root Mean Squared Error (RMSE).",
    "answer": "RMSE = sqrt( (1/n) · Σ_{i=1..n} (y_i - ŷ_i)² ).",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q2",
    "question": "Compute RMSE when errors across 4 points are [2, -2, 4, -4].",
    "answer": "Squares = [4, 4, 16, 16]; Mean = 40/4 = 10; RMSE = sqrt(10) ≈ 3.162.",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q3",
    "question": "Why is RMSE generally preferred over MSE when speaking with business clients?",
    "answer": "RMSE restores the exact measurement units of target Y (e.g., ₹ Lakhs) instead of confusing squared units ((₹ Lakhs)²).",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q4",
    "question": "Can RMSE ever be smaller than MAE on the same predictions?",
    "answer": "Never — mathematically MAE <= RMSE always.",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q5",
    "question": "When does RMSE equal MAE identically?",
    "answer": "Only when every absolute residual |y_i - ŷ_i| takes the exact same numerical magnitude.",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q6",
    "question": "When does RMSE approach its upper bound sqrt(n) · MAE?",
    "answer": "When one single observation contains ALL the error while the other (n - 1) observations have zero error.",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q7",
    "question": "Why do ~68% of unseen Normal-noise observations fall within ±1 RMSE of the forecast?",
    "answer": "Because for zero-bias Gaussian errors, RMSE equals the estimated residual standard deviation.",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q8",
    "question": "If a housing model improves MSE from 16 to 9, what happens to RMSE?",
    "answer": "RMSE drops from sqrt(16) = 4.0 to sqrt(9) = 3.0.",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q9",
    "question": "In Python scikit-learn >= 1.4, which helper computes RMSE directly?",
    "answer": "`root_mean_squared_error(y_true, y_pred)`.",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q10",
    "question": "Wait — what mistake occurs if someone takes the square root BEFORE averaging?",
    "answer": "Taking sqrt(e_i²) turns errors into |e_i|, computing MAE instead of RMSE!",
    "level": "Basic"
  },
  {
    "id": "eval-t4-q11",
    "question": "Prove quickly from variance formula why RMSE >= MAE.",
    "answer": "Var(|e_i|) = (1/n)Σ|e_i|² - [(1/n)Σ|e_i|]² = RMSE² - MAE² >= 0, proving RMSE² >= MAE².",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q12",
    "question": "For ideal Gaussian errors N(0, σ²), approximately what ratio should RMSE / MAE hover near?",
    "answer": "sqrt(π / 2) ≈ 1.253.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q13",
    "question": "If you observe MAE = ₹1.2L and RMSE = ₹4.8L on a test split, what immediate diagnosis follows?",
    "answer": "Ratio = 4.0× (> 1.25) screams that extreme outlier predictions exist and need row-level inspection!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q14",
    "question": "Contrast RMSE (÷ n) with Residual Standard Error s_e (÷ n - p - 1).",
    "answer": "RMSE measures empirical average root error across n rows; s_e adjusts training SSE by degrees of freedom (n - p - 1) for unbiased noise σ estimation.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q15",
    "question": "On a held-out test set of 30 houses using a 5-feature model, should Test RMSE divide by 30 or 24?",
    "answer": "Always 30! Out-of-sample rows consumed zero training degrees of freedom.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q16",
    "question": "If model parameters minimize MSE on training rows, do those exact same parameters minimize RMSE?",
    "answer": "Yes! Because sqrt(u) is strictly increasing for u >= 0, argmin MSE == argmin RMSE identically.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q17",
    "question": "What is Normalized RMSE (NRMSE)?",
    "answer": "RMSE divided by target range (max - min) or mean ȳ to express typical error as a dimensionless fraction.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q18",
    "question": "How does Root Mean Squared Log Error (RMSLE) behave differently on under-prediction vs over-prediction?",
    "answer": "Penalizes under-predictions (e.g., predicting 50 on actual 100) slightly harder than symmetric over-predictions of identical rupee size, and stays scale-relative via ln(1+y).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q19",
    "question": "When is minimizing RMSE equivalent to minimizing Standard Deviation of test residuals?",
    "answer": "When test Mean Bias Error (MBE) equals zero; otherwise RMSE = sqrt(MBE² + SD(e)²).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q20",
    "question": "If target currency converts from ₹ to USD (dividing Y by 84), how does RMSE change?",
    "answer": "RMSE divides cleanly by 84.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t4-q21",
    "question": "Show why max(RMSE / MAE) across n non-zero points equals sqrt(n).",
    "answer": "With e = [M, 0, ..., 0], MAE = M/n and RMSE = sqrt(M²/n) = M/sqrt(n) = sqrt(n) · MAE.",
    "level": "Advanced"
  },
  {
    "id": "eval-t4-q22",
    "question": "Under Student-t heavy-tailed errors with df = 3, why does sample RMSE fluctuate far more wildly across bootstrap resamples than MAE?",
    "answer": "Higher fourth-moment kurtosis inflates variance of sample variance estimates compared to robust first-moment absolute values.",
    "level": "Advanced"
  },
  {
    "id": "eval-t4-q23",
    "question": "Contrast RMSE sensitivity against Continuous Ranked Probability Score (CRPS) for probabilistic forecasts.",
    "answer": "RMSE judges only the mean point forecast ŷ, whereas CRPS evaluates the entire predicted cumulative distribution F(y).",
    "level": "Advanced"
  },
  {
    "id": "eval-t4-q24",
    "question": "Explain why optimizing RMSE in Gradient Boosting uses second-order Newton steps trivially (g_i = ŷ - y, h_i = 1).",
    "answer": "Constant unit Hessian h_i = 1 makes L2 Newton tree updates extraordinarily fast compared to L1 subgradients.",
    "level": "Advanced"
  },
  {
    "id": "eval-t4-q25",
    "question": "If a model predicts E[ln(Y)] cleanly on log scale, why shouldn't you exponentiate and claim RMSE on original ₹ equals exp(RMSE_log)?",
    "answer": "Exponentiating log-error transforms gives a multiplicative geometric factor rather than additive rupee RMSE; compute RMSE directly on back-transformed forecasts.",
    "level": "Advanced"
  }
];

export default questions;
