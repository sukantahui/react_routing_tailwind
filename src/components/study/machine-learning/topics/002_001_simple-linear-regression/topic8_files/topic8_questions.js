/**
 * Topic 8: Ordinary Least Squares (basic intuition)
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t8-q1",
    "question": "What does OLS stand for?",
    "answer": "Ordinary Least Squares.",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q2",
    "question": "What exact mathematical quantity does OLS minimize?",
    "answer": "The Sum of Squared vertical residuals: SSE = Σ(y_i - ŷ_i)².",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q3",
    "question": "Why can't we minimize Σ(y_i - ŷ_i) without squaring?",
    "answer": "Positive errors above the line cancel negative errors below the line, allowing completely absurd lines to sum to zero.",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q4",
    "question": "Does OLS give the exact same parameters whether minimizing SSE or MSE = SSE/n?",
    "answer": "Yes, because sample size n is a positive constant dividing every candidate equally.",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q5",
    "question": "Who famously pioneered Least Squares in the early 1800s?",
    "answer": "Adrien-Marie Legendre (1805 publication) and Carl Friedrich Gauss (1809 astronomical orbit proofs).",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q6",
    "question": "In OLS geometry, do the squares have sides equal to vertical distance or perpendicular distance?",
    "answer": "Vertical distance (parallel to the Y-axis).",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q7",
    "question": "Why is the OLS objective surface guaranteed not to have misleading local minima?",
    "answer": "Because SSE(b0, b1) is a strictly convex quadratic paraboloid bowl with a single global minimum.",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q8",
    "question": "Compare error penalty of residual e=2 vs residual e=6 in OLS.",
    "answer": "e=2 contributes 4, while e=6 contributes 36 — nine times larger penalty for three times the error.",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q9",
    "question": "Does OLS ever require tuning a learning rate or random seed?",
    "answer": "No — closed-form Normal Equations compute exact deterministic (b0, b1) in a single pass.",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q10",
    "question": "Why can one badly recorded outlier distort an OLS line?",
    "answer": "Squaring large residuals assigns extreme penalty weight to outliers, dragging the line toward them.",
    "level": "Basic"
  },
  {
    "id": "slr-t8-q11",
    "question": "Compare OLS (L2) vs Least Absolute Deviations (L1) loss when data has heavy typos.",
    "answer": "L1 penalizes errors linearly |e_i| so median outliers barely budge the slope, whereas L2 squares them and tilts noticeably.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q12",
    "question": "How does Gradient Descent interact with OLS?",
    "answer": "Iterative Gradient Descent takes steps opposite ∇MSE = (-2/n Σe_i, -2/n Σx_i·e_i) and converges to the exact same closed-form OLS minimum.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q13",
    "question": "Why is L1 regression harder to solve analytically than OLS?",
    "answer": "Function |u| lacks a derivative at u = 0, precluding smooth calculus Normal Equations and sometimes yielding non-unique median lines.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q14",
    "question": "What does BLUE stand for in the Gauss-Markov Theorem?",
    "answer": "Best (minimum variance) Linear Unbiased Estimator.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q15",
    "question": "Does Gauss-Markov optimality require residuals ε to be Normally distributed?",
    "answer": "No! Normality is NOT required for OLS to be BLUE; Linearity, Zero conditional mean, Uncorrelated errors, and Homoscedasticity suffice.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q16",
    "question": "Under what probabilistic assumption does OLS coincide with Maximum Likelihood Estimation (MLE)?",
    "answer": "When errors ε_i are independent and identically distributed Normal N(0, σ²).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q17",
    "question": "Contrast Weighted Least Squares (WLS) against Ordinary Least Squares.",
    "answer": "OLS assigns weight 1 to every row; WLS multiplies each e_i² by weight w_i (often 1/σ_i²) to handle heteroscedastic unequal noise variance.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q18",
    "question": "Suppose an unscaled predictor has x ∈ [100000, 100050]. Why might Gradient Descent struggle on OLS while closed-form succeeds?",
    "answer": "Huge aspect ratio stretches the convex bowl into an elongated narrow valley causing GD oscillations unless X is standardized, whereas centered Normal Equations solve it directly.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q19",
    "question": "What happens to OLS if two points share identical X and Y vs identical X across ALL rows?",
    "answer": "As long as at least two points have distinct X values, OLS works; if ALL X values are identical, the convex bowl becomes a flat trough with infinite slopes.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q20",
    "question": "Can OLS produce predictions violating physical positivity (e.g., -₹500 price)?",
    "answer": "Yes, because unconstrained linear lines extend across ℝ unless constrained or log-transformed.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t8-q21",
    "question": "Write the Hessian matrix H of SSE(b0, b1) and show why eigenvalues guarantee convexity.",
    "answer": "H = 2·[[n, Σx_i], [Σx_i, Σx_i²]] = 2·X^T X. Its trace > 0 and det = 4·n·S_xx > 0 whenever Var(X) > 0, confirming both eigenvalues are strictly positive.",
    "level": "Advanced"
  },
  {
    "id": "slr-t8-q22",
    "question": "Explain Huber loss as a smooth bridge between OLS (L2) and L1.",
    "answer": "Huber behaves quadratically like ½e² for small |e| <= δ (preserving smooth convergence) and linearly like δ(|e| - δ/2) for large outliers.",
    "level": "Advanced"
  },
  {
    "id": "slr-t8-q23",
    "question": "How does Ridge Regression (L2 regularization) alter the OLS objective?",
    "answer": "It minimizes Σe_i² + λ·b1², intentionally trading tiny bias for reduced slope variance (shrinking b1 slightly toward zero).",
    "level": "Advanced"
  },
  {
    "id": "slr-t8-q24",
    "question": "Show why GLS (Generalized Least Squares) beats OLS when errors are correlated or heteroscedastic.",
    "answer": "OLS treats Cov(ε) = σ²I; when Cov(ε) = σ²Ω ≠ σ²I, transforming via Ω^{-1/2} restores spherical noise and strictly lowers estimator variance.",
    "level": "Advanced"
  },
  {
    "id": "slr-t8-q25",
    "question": "If gradient vector [-2Σe_i, -2Σx_i·e_i] is non-zero at your current line, which direction should you adjust b0 and b1?",
    "answer": "Decrease parameters in the negative gradient direction: Δb0 ∝ +Σe_i and Δb1 ∝ +Σx_i·e_i.",
    "level": "Advanced"
  }
];

export default questions;
