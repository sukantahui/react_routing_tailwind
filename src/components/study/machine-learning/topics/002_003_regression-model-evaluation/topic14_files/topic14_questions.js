/**
 * Topic 14: Numerical Exercises
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t14-q1",
    "question": "Compute MAE, MSE, and RMSE for error vector [-3, +1, +5, -3].",
    "answer": "MAE = 12/4 = 3.0; MSE = (9+1+25+9)/4 = 44/4 = 11.0; RMSE = sqrt(11) ≈ 3.317.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q2",
    "question": "Compute Test R² if Test TSS = 400 and Test SSE = 480.",
    "answer": "R² = 1 - 480 / 400 = -0.20.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q3",
    "question": "Compute Adjusted R² given n = 21, p = 4, and R² = 0.84.",
    "answer": "1 - (0.16 × 20) / 16 = 1 - 0.20 = 0.80.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q4",
    "question": "What strictly bounds RMSE relative to MAE and the largest single absolute error?",
    "answer": "MAE <= RMSE <= max_i |e_i|.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q5",
    "question": "Can Adjusted R² ever be higher than plain R² for p >= 1?",
    "answer": "No! Because (n - 1) > (n - p - 1), the subtracted residual ratio inflates slightly, guaranteeing Adj R² <= R² always.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q6",
    "question": "Find Model R² quickly given Model MSE = 12 and target population variance Var(Y) = 60.",
    "answer": "R² = 1 - 12 / 60 = 1 - 0.20 = 0.80.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q7",
    "question": "Batch 1 (n=10) has MSE = 6, Batch 2 (n=20) has MSE = 12. Compute pooled overall MSE.",
    "answer": "(10×6 + 20×12) / 30 = 300 / 30 = 10.0.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q8",
    "question": "Why is taking `(2.0 + 4.0)/2 = 3.0` wrong when pooling Batch 1 (`n=10, RMSE=2`) and Batch 2 (`n=30, RMSE=4`)?",
    "answer": "Unequal batch sizes AND non-linear square root require pooling SSE first: sqrt((40 + 480)/40) = sqrt(13) ≈ 3.61!",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q9",
    "question": "Given predictions [20, 30, 40] and actuals [22, 27, 45], compute Mean Signed Bias (MBE).",
    "answer": "(+2 - 3 + 5) / 3 = +4 / 3 ≈ +1.33 (slight under-prediction overall).",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q10",
    "question": "Check consistency: given `RMSE = 4.0` and `MAE = 5.0` on a drill, identify the bug.",
    "answer": "Impossible since RMSE >= MAE must always hold.",
    "level": "Basic"
  },
  {
    "id": "eval-t14-q11",
    "question": "Given Model A gets MAE = 4.0, RMSE = 4.0 on 4 rows, what are its exact error magnitudes?",
    "answer": "All 4 errors equal ±4 (`|e_i| = 4` identically everywhere so Var(|e|) = 0).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q12",
    "question": "Suppose Model B gets MAE = 4.0 and RMSE = 8.0 on n = 4 rows. Can that happen? Construct an example!",
    "answer": "Max bound sqrt(4)·4 = 8.0! Put all sum 16 onto ONE single row: e = [16, 0, 0, 0] -> MAE = 4.0, MSE = 256/4 = 64 -> RMSE = 8.0 exact!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q13",
    "question": "Verify `RMSE² - MAE² = Var(|e|)` on `[16, 0, 0, 0]`.",
    "answer": "64 - 16 = 48; variance of [16, 0, 0, 0] around mean 4 is (144 + 16 + 16 + 16)/4 = 192/4 = 48 exact!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q14",
    "question": "Given n = 16, p = 3, and Adj R² = 0.70, recover plain R² backwards.",
    "answer": "(1 - Adj) = 0.30 = (1 - R²)(15/12) -> 1 - R² = 0.30 × (12/15) = 0.24 -> R² = 0.76!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q15",
    "question": "Suppose y = [0, 10, 20] and yhat = [2, 12, 16]. Compute MAE, MSE, RMSE, WAPE, and R² cleanly.",
    "answer": "Errors = [-2, -2, +4]; MAE = 8/3 = 2.67; MSE = 24/3 = 8.0; RMSE = 2.83; WAPE = 8/30 = 26.7%; TSS = 200 -> R² = 1 - 24/200 = 0.88.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q16",
    "question": "Why did MAPE fail completely on that exact vector `y = [0, 10, 20]` while WAPE worked cleanly?",
    "answer": "Row 1 has actual target y_1 = 0 causing division by zero in MAPE, whereas WAPE divides total error 8 by total volume 30.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q17",
    "question": "If an evaluation dataset shifts upward by MBE = +3 while maintaining identical error variance `Var(e) = 16`, compute exact RMSE.",
    "answer": "MSE = 3² + 16 = 25 -> RMSE = sqrt(25) = 5.0.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q18",
    "question": "Using exact `MSE = MBE² + Var(e)` check: can lowering systematic bias alone from +3 to 0 drop RMSE from 5.0 to 4.0?",
    "answer": "Yes! Removing constant offset bias drops MSE from 25 down to 16 -> RMSE shrinks 5.0 -> 4.0 instantly!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q19",
    "question": "What happens to R² if you evaluate predictions `ŷ = 2·y` (exact double actual)?",
    "answer": "Wait: TSS = Σ(y - ȳ)² while SSE = Σ(y - 2y)² = Σy² >= TSS -> R² drops <= 0 even though Cor(y, ŷ) = +1.0!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q20",
    "question": "Prove quickly why `r2_score` catches `ŷ = 2·y` cleanly while `Cor(y, ŷ)²` misses it.",
    "answer": "Pearson r ignores constant multipliers/offsets (`Cor(y, 2y) = 1`), whereas `1 - SSE/TSS` scores actual numeric distance accurately.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t14-q21",
    "question": "Express Adjusted R² directly as a weighted linear shift from R²: `Adj_R² = R² - [p / (n - p - 1)] · (1 - R²)`.",
    "answer": "Immediate algebraic identity showing the exact complexity deduction subtracted from R²!",
    "level": "Advanced"
  },
  {
    "id": "eval-t14-q22",
    "question": "Compute exact `Mallows C_p` when SSE_p = 90 (`p = 3, n = 24`) and unbiased full-model error variance σ̂² = 4.0.",
    "answer": "C_p = (90 / 4.0) - 24 + 2(3 + 1) = 22.5 - 24 + 8 = 6.5 (slightly above p+1=4).",
    "level": "Advanced"
  },
  {
    "id": "eval-t14-q23",
    "question": "If 4 predictions have `WAPE = 10%` and total actual sum `Σy_i = 500`, recover total absolute error and MAE immediately.",
    "answer": "Σ|e_i| = 0.10 × 500 = 50 -> MAE = 50 / 4 = 12.5 units.",
    "level": "Advanced"
  },
  {
    "id": "eval-t14-q24",
    "question": "Given F-statistic = 24 on SLR (p = 1) across n = 22 observations, recover R² and Adj R² fast.",
    "answer": "R² = 24 / (24 + 20) = 24/44 ≈ 0.5455; Adj R² = 1 - (20/44)(21/20) = 1 - 21/44 ≈ 0.5227.",
    "level": "Advanced"
  },
  {
    "id": "eval-t14-q25",
    "question": "Show why sample-weighted MSE on heteroscedastic residuals matches Chi-Square deviance when divided by σ_i².",
    "answer": "Σ(e_i / σ_i)² averages to ~1 per unit variance observation under well-calibrated uncertainty models.",
    "level": "Advanced"
  }
];

export default questions;
