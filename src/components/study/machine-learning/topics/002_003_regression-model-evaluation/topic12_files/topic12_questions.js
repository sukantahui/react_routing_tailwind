/**
 * Topic 12: Worked Example 3: Manual RMSE calculation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t12-q1",
    "question": "From MSE = 8.40 marks² on our 5 students, compute exact RMSE rounded to 2 decimals.",
    "answer": "sqrt(8.40) ≈ 2.898 -> 2.90 marks.",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q2",
    "question": "What units carry RMSE = 2.90?",
    "answer": "Original target units (marks).",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q3",
    "question": "Verify quickly without a calculator why sqrt(8.40) sits just below 2.90.",
    "answer": "Because 2.9² = 8.41, slightly above 8.40!",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q4",
    "question": "Suppose SSE = 100 across n = 4 points. Compute MSE and RMSE.",
    "answer": "MSE = 100 / 4 = 25 units²; RMSE = sqrt(25) = 5.0 units.",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q5",
    "question": "Can `sqrt(SSE) / n` ever substitute for `sqrt(SSE / n)`?",
    "answer": "No — dividing outside the square root produces an error smaller by factor 1/sqrt(n) and routinely drops impossibly below MAE!",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q6",
    "question": "Why is RMSE easier to quote to teachers or homeowners than MSE = 8.40 marks²?",
    "answer": "2.90 marks sits directly on the 0–100 exam mark scale everyone understands immediately.",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q7",
    "question": "Check `RMSE >= MAE` on Example 3: what values verify this?",
    "answer": "2.90 >= 2.80 holds cleanly.",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q8",
    "question": "What happens to RMSE if MSE increases by 4×?",
    "answer": "RMSE increases by sqrt(4) = 2×.",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q9",
    "question": "If predictions match every actual identically, what equals RMSE?",
    "answer": "0.00.",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q10",
    "question": "Compute empirical ±2·RMSE band width around a 75-mark prediction.",
    "answer": "75 ± 2(2.90) = 75 ± 5.80 -> [69.2, 80.8] marks.",
    "level": "Basic"
  },
  {
    "id": "eval-t12-q11",
    "question": "Notice MAE = 2.80 and RMSE = 2.90 differ by only 0.10. What happens if one prediction suddenly misses by 14 marks instead of 4?",
    "answer": "RMSE climbs sharply above MAE, expanding the RMSE/MAE ratio well beyond 1.25 as a spike detector!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q12",
    "question": "If you forgot to divide SSE = 42 by n = 5 and reported RMSE = sqrt(42) = 6.48, how can checking individual errors catch that?",
    "answer": "No single residual even exceeded 4 marks (`max|e_i| = 4`), so average root error can NEVER exceed `max|e_i|` (4.0)!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q13",
    "question": "Verify exact identity `RMSE² - MAE² = Var(|e|)` on Example 3's numbers.",
    "answer": "8.40 - 7.84 = 0.56 == variance of [2, 3, 3, 4, 2] cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q14",
    "question": "Compare Training `s_e` (÷ n - 2) against Evaluation RMSE (÷ n) on this exact 5-row SSE = 42.",
    "answer": "s_e = sqrt(42/3) = sqrt(14) ≈ 3.74 marks vs RMSE = 2.90 marks.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q15",
    "question": "How do you combine RMSE₁ (from 10 test rows) and RMSE₂ (from 30 test rows) into overall test RMSE?",
    "answer": "Compute combined MSE first: sqrt((10·RMSE₁² + 30·RMSE₂²) / 40) — NEVER average RMSEs directly!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q16",
    "question": "Prove quickly why averaging RMSE across folds in K-Fold CV (`mean(fold_RMSEs)`) differs slightly from pooled overall `sqrt(mean(fold_MSEs))`.",
    "answer": "By Jensen's inequality on concave sqrt(), arithmetic mean of fold RMSEs <= overall pooled RMSE whenever fold errors vary!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q17",
    "question": "Given TSS = 570 and SSE = 42 for n = 5, find both RMSE and R².",
    "answer": "RMSE = sqrt(42/5) = 2.90; R² = 1 - 42/570 = 0.9263.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q18",
    "question": "If target Y converts from centimetres to metres (÷ 100), how does RMSE change?",
    "answer": "Divides linearly by 100 (just like MAE and Y itself).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q19",
    "question": "Can RMSE ever exceed `max_i |y_i - ŷ_i|`?",
    "answer": "Impossible! Average squared error cannot exceed the maximum single squared error, so MAE <= RMSE <= max|e_i| always!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q20",
    "question": "Explain why `RMSE = 0.0` on training rows with p = 4 predictors and n = 5 rows does NOT guarantee good test RMSE.",
    "answer": "5 rows with 5 parameters leaves 0 error degrees of freedom (exact memorization)!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t12-q21",
    "question": "State the tight sandwich chain bounding RMSE cleanly on every sample.",
    "answer": "MAE <= RMSE <= max|e_i|   AND   RMSE <= sqrt(n) · MAE.",
    "level": "Advanced"
  },
  {
    "id": "eval-t12-q22",
    "question": "Compare Bootstrap confidence interval of RMSE vs analytical chi-square σ interval under non-Gaussian errors.",
    "answer": "Analytical chi-square assumes Normal errors strictly; non-parametric percentile bootstrap estimates realistic uncertainty of Test RMSE under skewed errors.",
    "level": "Advanced"
  },
  {
    "id": "eval-t12-q23",
    "question": "Why does normalizing RMSE by IQR `(Q3 - Q1)` resist target outliers better than normalizing by `(max - min)`?",
    "answer": "Extreme target points inflate `max - min` wildly making NRMSE look artificially tiny, whereas IQR stays robust.",
    "level": "Advanced"
  },
  {
    "id": "eval-t12-q24",
    "question": "Show how `sqrt(RSS/n)` compares to `Huber M-estimator scale` in robust forecasting pipelines.",
    "answer": "Huber/MAD scale estimators (`1.4826 * median|e_i|`) resist heavy-tail sample RMSE inflation.",
    "level": "Advanced"
  },
  {
    "id": "eval-t12-q25",
    "question": "If model A predicts E[Y|X] while model B adds random zero-mean noise ε_sim ~ N(0, 4) to predictions, how does RMSE behave?",
    "answer": "Expectation of Model B's MSE rises by +4, proving adding noise strictly degrades RMSE.",
    "level": "Advanced"
  }
];

export default questions;
