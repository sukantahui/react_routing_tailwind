/**
 * Topic 7: Prediction using a regression equation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t7-q1",
    "question": "How do you obtain a point prediction once a regression equation is fitted?",
    "answer": "Substitute the new feature value x_new directly into ŷ_new = b0 + b1·x_new.",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q2",
    "question": "Define interpolation in linear regression.",
    "answer": "Predicting Y for an input x_new lying within the observed training boundaries [min(X), max(X)].",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q3",
    "question": "Define extrapolation in linear regression.",
    "answer": "Predicting Y for an input x_new falling outside the observed training minimum and maximum of X.",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q4",
    "question": "Why is extrapolation generally risky?",
    "answer": "Because we have zero empirical proof that the straight-line trend continues unchanged outside sampled limits.",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q5",
    "question": "Give a simple absurdity caused by blind extrapolation.",
    "answer": "Using Marks = 25 + 7·Hours to predict 165 marks for 20 hours/day when the maximum possible exam mark is 100.",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q6",
    "question": "At what value of X is the uncertainty of predicting the mean line smallest?",
    "answer": "At the predictor sample mean x_new = x̄.",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q7",
    "question": "Why do actual observed outcomes rarely match the exact decimal prediction ŷ_new?",
    "answer": "Because individual outcomes equal ŷ_new plus an unpredictable random disturbance ε_new.",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q8",
    "question": "What is a Confidence Interval (CI) for regression prediction?",
    "answer": "An interval estimating where the TRUE average population line E[Y | x_new] lies at a given confidence level (e.g., 95%).",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q9",
    "question": "What is a Prediction Interval (PI) for regression?",
    "answer": "An interval estimating where a single new individual observation Y_new is likely to fall.",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q10",
    "question": "Which is wider at the exact same X and confidence level: CI or PI?",
    "answer": "The Prediction Interval (PI) is strictly wider because it accounts for both line uncertainty and individual error σ².",
    "level": "Basic"
  },
  {
    "id": "slr-t7-q11",
    "question": "Write the mathematical factor inside SE causing interval bands to flare outward like a parabola.",
    "answer": "The term (x_new - x̄)² / Σ(x_i - x̄)² increases quadratically as x_new moves away from x̄.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q12",
    "question": "Even as sample size n → ∞, what happens to the width of CI vs PI?",
    "answer": "The CI for the mean shrinks toward zero width, while the PI approaches a constant non-zero width ±z·σ due to irreducible noise ε.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q13",
    "question": "How does training spread S_xx influence prediction precision at x_new?",
    "answer": "Larger S_xx shrinks slope uncertainty, keeping confidence bands tighter even near data edges.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q14",
    "question": "What must a production API do before returning an extrapolated regression prediction?",
    "answer": "Log/emit an out-of-range warning and verify physical domain caps (such as min/max bounds).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q15",
    "question": "Suppose Salary = 3.0 + 0.8·Exp (trained on Exp 1–8). Estimate Salary at Exp = 5 and check validity.",
    "answer": "ŷ = 3.0 + 0.8(5) = ₹7.0 Lakhs; 5 lies inside [1, 8], so this is safe interpolation.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q16",
    "question": "Why is forecasting next year's sales using calendar Year = t a form of extrapolation?",
    "answer": "Time strictly advances beyond historical min..max timestamps, so trend breaks or macroeconomic shifts can invalidate slopes.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q17",
    "question": "How do we validate genuine out-of-sample prediction accuracy?",
    "answer": "Hold out an unseen test split (e.g. 20% test set) and measure test RMSE/MAE, not training SSE alone.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q18",
    "question": "Can two models with identical R² produce very different extrapolation errors?",
    "answer": "Yes — if one fits curvature gracefully near boundaries while a straight line diverges rapidly beyond [x_min, x_max].",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q19",
    "question": "Why does centering X help reduce numerical error during prediction?",
    "answer": "Wait — mathematically predictions match exactly, though standardized/centered forms improve conditioning when X is huge (like timestamps).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q20",
    "question": "If residual standard error s_e = 5 marks at n = 30, estimate roughly the minimum ±1·SE individual spread near x̄.",
    "answer": "About ±5.08 marks (since 5 · sqrt(1 + 1/30) ≈ 5.08).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t7-q21",
    "question": "Decompose forecast error Var(Y_new - ŷ_new) into estimation variance and irreducible noise variance.",
    "answer": "Var(Y_new - ŷ_new) = Var(ε_new) + Var(b0 + b1·x_new) = σ² + σ²[1/n + (x_new - x̄)²/S_xx].",
    "level": "Advanced"
  },
  {
    "id": "slr-t7-q22",
    "question": "Contrast pointwise confidence intervals with Working-Hotelling simultaneous confidence bands for the entire line.",
    "answer": "Simultaneous bands widen multiplier from t_{α/2} to sqrt(2·F_{2,n-2}) so the entire true line sits inside the band simultaneously with 95% confidence.",
    "level": "Advanced"
  },
  {
    "id": "slr-t7-q23",
    "question": "When does non-Gaussian heavy-tailed ε invalidate normal-theory t prediction intervals?",
    "answer": "When residuals exhibit severe skewness or fat tails, empirical quantiles or bootstrap/conformal prediction intervals give honest coverage.",
    "level": "Advanced"
  },
  {
    "id": "slr-t7-q24",
    "question": "Describe Conformal Prediction in simple regression terms.",
    "answer": "It uses calibration residuals |y_i - ŷ_i| on held-out calibration points to guarantee finite-sample coverage without normality assumptions.",
    "level": "Advanced"
  },
  {
    "id": "slr-t7-q25",
    "question": "If x_new = x̄ + 3·s_x in a sample of n = 25, by what factor does SE(ŷ_mean) exceed its minimum value at x̄?",
    "answer": "Min factor is sqrt(1/25) = 0.2. Here S_xx = 24·s_x², so sqrt(1/25 + 9/24) = sqrt(0.415) ≈ 0.644 — over 3.2× wider!",
    "level": "Advanced"
  }
];

export default questions;
