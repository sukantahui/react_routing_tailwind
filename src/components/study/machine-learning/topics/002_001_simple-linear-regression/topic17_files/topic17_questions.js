/**
 * Topic 17: Practice Problems
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t17-q1",
    "question": "Why is Distance = b0 + b1·(Speed²) still solved cleanly using Simple Linear Regression?",
    "answer": "Because defining Z = Speed² gives Distance = b0 + b1·Z, which remains strictly linear in parameters (b0, b1).",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q2",
    "question": "What clue tells you to transform X before fitting rather than keeping raw X?",
    "answer": "A distinct smooth U-shaped or curved pattern in the Residuals vs Fitted Values plot.",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q3",
    "question": "What is a Leave-One-Out check in practice problems?",
    "answer": "Removing one extreme observation temporarily and refitting OLS to see whether slope b1 stays stable or swings wildly.",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q4",
    "question": "When should you inspect but NOT blindly delete an extreme point?",
    "answer": "Always! Never delete valid extreme observations merely to boost R² — verify whether it is a data-entry typo or genuine rare behavior.",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q5",
    "question": "Why must test metrics (Test RMSE) be computed strictly using (b0, b1) learned from training data only?",
    "answer": "Using test points during slope fitting leaks ground truth and produces falsely low error estimates.",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q6",
    "question": "Suppose Train RMSE = 2.1 marks and Test RMSE = 2.4 marks. What does that indicate?",
    "answer": "Strong generalization — no overfitting, and consistent noise scale on unseen data.",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q7",
    "question": "If Test R² turns negative on a wild held-out dataset, what happened?",
    "answer": "Predictions performed worse than simply guessing the test set's average ȳ — typically due to domain shift, outliers, or heavy extrapolation.",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q8",
    "question": "How can you linearize an exponential growth rule Y = A · e^{k·X} for SLR?",
    "answer": "Take natural log on both sides: ln(Y) = ln(A) + k·X, fitting b0 = ln(A) and b1 = k via standard OLS.",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q9",
    "question": "How can you linearize a power law Y = c · X^p for SLR?",
    "answer": "Take log on both sides: ln(Y) = ln(c) + p · ln(X), fitting log(Y) against log(X).",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q10",
    "question": "Once you predict ln(Y_hat) in a log-transformed regression, how do you convert back to Rupees/Units?",
    "answer": "Exponentiate via e^{ln(Y_hat)} (noting Jensen's inequality smearing factor if estimating mean rather than median).",
    "level": "Basic"
  },
  {
    "id": "slr-t17-q11",
    "question": "Compare dropping a corrupted row (12 yrs, ₹1.8L typo) vs modeling without investigating why it happened.",
    "answer": "Investigation preserves valid anomalies (like unpaid founders drawing ₹1.8L token pay!) while catching genuine typing errors.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q12",
    "question": "Why can adding polynomial X² alongside X improve curve fit ONLY if you move to Multiple Linear Regression?",
    "answer": "Using BOTH X and X² requires 3 parameters (b0, b1, b2), moving from Simple to Multiple Regression, whereas using just X² stays inside SLR.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q13",
    "question": "When fitting a power law via ln(Y) ~ ln(X), what error distribution does OLS implicitly assume in original space?",
    "answer": "Multiplicative log-normal noise Y = c·X^p · e^ε rather than additive Y = f(X) + ε.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q14",
    "question": "Explain why comparing R² of y ~ x against R² of ln(y) ~ ln(x) directly is invalid.",
    "answer": "Their denominators TSS differ completely (variance of Y vs variance of ln(Y))! Compare RMSE back in original Y units instead.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q15",
    "question": "In Challenge 2, why did one outlier at X=12 reverse a positive slope into a near-flat slope?",
    "answer": "Far from x̄ = 4.7, leverage (12 - 4.7)² exerted massive rotational torque on the OLS seesaw.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q16",
    "question": "Suppose two features both look useful (Study Hours AND Mock Tests). How do you know SLR reached its limit?",
    "answer": "When residuals from Marks ~ StudyHours correlate strongly (say r = 0.75) with MockTests, signaling omitted feature value.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q17",
    "question": "What quick transformation helps when residuals expand linearly with ŷ (trumpet shape)?",
    "answer": "Try Y' = sqrt(Y) or ln(Y) to stabilize variance across fitted tiers.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q18",
    "question": "If you fit Y = b0 + b1·X1 on Training Fold 1–4 and test on Fold 5, what technique are you practicing?",
    "answer": "5-Fold Cross-Validation, estimating generalization variability across multiple unseen holdouts.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q19",
    "question": "Why does Simple Linear Regression rarely suffer from high-variance overfitting on decent n >= 20?",
    "answer": "With only 2 parameters (df = 2), its hypothesis class is very low-capacity; underfitting curvature is far more common than overfitting noise.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q20",
    "question": "What happens when zero values exist in Y or X before trying `math.log()`?",
    "answer": "log(0) is undefined (-∞)! Use `log1p(x) = ln(1 + x)` or square-root transforms instead.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t17-q21",
    "question": "Explain Jensen's Inequality E[e^ε] > e^{E[ε]} = 1 when back-transforming ln(Y) forecasts.",
    "answer": "Exponentiating ln(Y_hat) predicts conditional MEDIAN rather than MEAN; multiplying by Duan's smearing factor (1/n)Σe^{e_i} recovers unbiased mean forecasts!",
    "level": "Advanced"
  },
  {
    "id": "slr-t17-q22",
    "question": "Contrast Box-Cox power transformation λ search against ad-hoc log/sqrt trial.",
    "answer": "Box-Cox maximizes profile log-likelihood over λ in (y^λ - 1)/λ to identify variance-stabilizing normality systematically.",
    "level": "Advanced"
  },
  {
    "id": "slr-t17-q23",
    "question": "Under leave-one-out CV (LOOCV) for OLS, why don't you actually need to refit n separate regressions?",
    "answer": "Hat matrix shortcut gives LOO residual directly in O(n) from a SINGLE fit: e_{i,(-i)} = e_i / (1 - h_{ii})!",
    "level": "Advanced"
  },
  {
    "id": "slr-t17-q24",
    "question": "Derive PRESS statistic = Σ [e_i / (1 - h_{ii})]² and why minimizing PRESS selects better predictive models than R².",
    "answer": "PRESS equals exact Leave-One-Out SSE, penalizing over-parameterization and high-leverage memorization directly.",
    "level": "Advanced"
  },
  {
    "id": "slr-t17-q25",
    "question": "When comparing Polynomial degree-1 (SLR) vs degree-2 on small n=10, why can degree-9 hit R²=1.00 yet explode on test data?",
    "answer": "A 9-degree polynomial interpolates all 10 points with zero residual bias yet oscillates violently between points (Runge overfitting), whereas 2-param SLR stays stable.",
    "level": "Advanced"
  }
];

export default questions;
