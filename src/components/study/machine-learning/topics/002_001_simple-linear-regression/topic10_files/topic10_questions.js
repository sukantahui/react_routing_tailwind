/**
 * Topic 10: Fitting a regression line
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t10-q1",
    "question": "What are the five sequential steps to fit an SLR line using centered deviations?",
    "answer": "Find x̄ & ȳ, compute (x - x̄) and (y - ȳ), sum S_xx and S_xy, solve b1 = S_xy / S_xx, and compute b0 = ȳ - b1·x̄.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q2",
    "question": "Write the algebraic formulas for S_xx and S_xy.",
    "answer": "S_xx = Σ(x_i - x̄)² and S_xy = Σ(x_i - x̄)(y_i - ȳ).",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q3",
    "question": "What built-in arithmetic check confirms your centered deviation columns before multiplying?",
    "answer": "Both Σ(x_i - x̄) and Σ(y_i - ȳ) MUST equal 0.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q4",
    "question": "What happens if S_xx equals 0 while trying to fit a regression line?",
    "answer": "All x_i are identical, so the slope b1 = S_xy / 0 is undefined — you cannot determine a tilt from a single X.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q5",
    "question": "What is the time complexity of fitting Simple Linear Regression analytically on n rows?",
    "answer": "Linear O(n) time — just two fast sums over the dataset.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q6",
    "question": "Why is closed-form OLS normally chosen over Gradient Descent for single-feature datasets?",
    "answer": "It produces the exact optimal minimum in one pass without choosing learning rates or iteration counts.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q7",
    "question": "In Python's scikit-learn, what does `model.fit(X_train, y_train)` compute for SLR?",
    "answer": "It learns and stores `model.intercept_` (b0) and `model.coef_[0]` (b1) exclusively from the training array.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q8",
    "question": "Why must `X` passed to `LinearRegression().fit(X, y)` in scikit-learn be 2D (`(n, 1)`) rather than 1D `(n,)`?",
    "answer": "Because scikit-learn enforces a consistent `(n_samples, n_features)` matrix interface across both Simple and Multiple regression.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q9",
    "question": "What happens during Gradient Descent if learning rate α is far too small?",
    "answer": "Convergence becomes painfully slow, failing to reach the bottom within finite epochs.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q10",
    "question": "What happens during Gradient Descent if learning rate α is too large?",
    "answer": "Updates leap back and forth across the SSE bowl and diverge rapidly toward infinity.",
    "level": "Basic"
  },
  {
    "id": "slr-t10-q11",
    "question": "Why does standardizing X before Gradient Descent dramatically stabilize fitting?",
    "answer": "Rescaling X to mean 0 and unit variance balances curvature across b0 and b1 so the bowl becomes circular rather than a sharp canyon.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q12",
    "question": "After fitting on standardized z = (x - x̄)/s_x to obtain (w0, w1), how do you recover original-unit parameters (b0, b1)?",
    "answer": "b1 = w1 / s_x and b0 = w0 - b1·x̄.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q13",
    "question": "Can SSE itself be calculated quickly from S_yy, b1, and S_xy without computing every residual first?",
    "answer": "Yes! Algebraic shortcut: SSE = S_yy - b1·S_xy.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q14",
    "question": "Why should missing values (NaN) and duplicate corrupted records be addressed BEFORE fitting OLS?",
    "answer": "Closed-form sums immediately become NaN or skewed if missing markers (like -999) enter S_xy and S_xx uncleaned.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q15",
    "question": "How do you avoid data leakage when fitting and scaling on train vs test splits?",
    "answer": "Compute training x̄_train and s_train ONLY on train rows, fit the line on train, and apply identical scaling/formula to untouched test rows.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q16",
    "question": "When does Welford's one-pass variance/covariance algorithm matter while fitting?",
    "answer": "In streaming systems where datasets cannot be loaded into RAM twice to compute x̄ before deviations.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q17",
    "question": "What is Mini-Batch Gradient Descent vs Batch Gradient Descent?",
    "answer": "Batch sums gradients over all n points per step (exact deterministic path); Mini-batch uses small random slices (faster per update for massive datasets).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q18",
    "question": "Why can raw-sum shortcut Σx² - (Σx)²/n fail catastrophically on 4-digit years like [2021, 2022, 2023] in single-precision floats?",
    "answer": "Because Σx² (~2.45e7) nearly equals (Σx)²/n, leaving very few accurate mantissa digits after subtraction.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q19",
    "question": "How many data points minimum are needed to fit a line vs evaluate error variance?",
    "answer": "2 distinct-X points determine a line uniquely, while >= 3 points are needed so degrees of freedom n - 2 >= 1.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q20",
    "question": "Verify mathematically: does reversing row order change fitted parameters b0 and b1?",
    "answer": "No! Summation Σ is commutative, so row ordering leaves closed-form OLS completely unchanged.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t10-q21",
    "question": "Express the theoretical maximum stable learning rate α_max for Batch Gradient Descent on MSE.",
    "answer": "Stability requires α < 2 / λ_max( (2/n) X^T X ), which equals n / ||X||_2²; standardizing X sets eigenvalues cleanly near 1.",
    "level": "Advanced"
  },
  {
    "id": "slr-t10-q22",
    "question": "Contrast QR decomposition vs normal equations (X^T X)^{-1} X^T y in numerical libraries like `numpy.linalg.lstsq`.",
    "answer": "Forming X^T X squares the condition number κ(X) → κ(X)², risking precision loss; QR / SVD works directly at κ(X) for superior stability.",
    "level": "Advanced"
  },
  {
    "id": "slr-t10-q23",
    "question": "Show how online recursive least squares (RLS) updates b1 cleanly when one new row arrives without refitting from scratch.",
    "answer": "Maintaining running n, x̄, ȳ, S_xx, S_xy lets exact OLS parameters update in O(1) per arriving point!",
    "level": "Advanced"
  },
  {
    "id": "slr-t10-q24",
    "question": "If a model is fit via SGD with early stopping before convergence, what statistical trade-off occurs?",
    "answer": "Weights stay shrunk slightly toward initialization (implicit L2-like regularization), reducing variance at the price of small shrinkage bias.",
    "level": "Advanced"
  },
  {
    "id": "slr-t10-q25",
    "question": "Prove the analytical shortcut SSE = S_yy - b1·S_xy.",
    "answer": "SSE = Σ[(y_i - ȳ) - b1(x_i - x̄)]² = S_yy - 2b1·S_xy + b1²·S_xx; substituting b1·S_xx = S_xy yields S_yy - b1·S_xy.",
    "level": "Advanced"
  }
];

export default questions;
