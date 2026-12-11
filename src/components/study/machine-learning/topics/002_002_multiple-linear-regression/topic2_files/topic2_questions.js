/**
 * Topic 2: Multiple regression equation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t2-q1",
    "question": "Write the general Multiple Linear Regression population equation for p features.",
    "answer": "Y = β0 + β1·X₁ + β2·X₂ + ... + β_p·X_p + ε.",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q2",
    "question": "What is the compact matrix representation of the entire n-row dataset model?",
    "answer": "y = X·β + ε.",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q3",
    "question": "Write the closed-form matrix solution for OLS parameter vector β̂.",
    "answer": "β̂ = (X^T X)^{-1} X^T y.",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q4",
    "question": "What are the matrix dimensions of X^T X when fitting n = 100 observations with p = 6 predictors and intercept?",
    "answer": "7 × 7.",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q5",
    "question": "What special vector point does every fitted MLR plane pass through when intercept b0 is included?",
    "answer": "The multivariate sample centroid (x̄₁, x̄₂, ..., x̄_p, ȳ).",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q6",
    "question": "Check consistency: given ŷ = 5 + 3x₁ + 2x₂ with x̄₁ = 4 and x̄₂ = 6, find sample mean ȳ.",
    "answer": "ȳ = 5 + 3(4) + 2(6) = 5 + 12 + 12 = 29.",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q7",
    "question": "What does X^T e = 0 state about residual vector e?",
    "answer": "The residual vector is orthogonal to column 1 (so Σe_i = 0) and to every predictor column (so Σx_{ij}·e_i = 0).",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q8",
    "question": "How many scalar equations sit inside the matrix Normal Equations X^T X · b = X^T y?",
    "answer": "p + 1 simultaneous linear equations.",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q9",
    "question": "What is ||y - X·b||₂² in terms of individual error terminology?",
    "answer": "It equals exact Residual Sum of Squares SSE = Σ(y_i - ŷ_i)².",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q10",
    "question": "Why is matrix form preferred over writing 10 separate scalar normal equations?",
    "answer": "It stays completely concise regardless of feature count p and maps directly onto fast BLAS/NumPy linear solvers.",
    "level": "Basic"
  },
  {
    "id": "mlr-t2-q11",
    "question": "Prove quickly from X^T e = 0 that fitted predictions ŷ and residuals e are orthogonal (ŷ^T e = 0).",
    "answer": "ŷ^T e = (Xb)^T e = b^T (X^T e) = b^T · 0 = 0!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q12",
    "question": "Does TSS = SSR + SSE still hold in Multiple Regression with an intercept?",
    "answer": "Yes! Because ŷ^T e = 0 and 1^T e = 0 kill the cross-product term cleanly just like SLR.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q13",
    "question": "If someone omits the leading column of 1s from Design Matrix X, what happens to predictions?",
    "answer": "The fitted hyperplane is forced strictly through the origin (0, 0, ..., 0), usually harming accuracy and breaking Σe_i = 0.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q14",
    "question": "Why is (X^T X) guaranteed symmetric for ANY matrix X?",
    "answer": "Because (X^T X)^T = X^T (X^T)^T = X^T X identically.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q15",
    "question": "What happens to Matrix Normal Equations if one predictor is a constant 0 everywhere or an exact multiple of another?",
    "answer": "Rows/columns become linearly dependent, making determinant det(X^T X) = 0 so (X^T X)^{-1} does not exist.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q16",
    "question": "How does centering each predictor column (X_j - x̄_j) simplify the Normal Equations?",
    "answer": "The column of 1s becomes orthogonal to every centered feature column, decoupling intercept b0 = ȳ immediately from the p × p centered covariance solve!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q17",
    "question": "Verify the dimensions of Hat matrix H = X(X^T X)^{-1} X^T.",
    "answer": "n × n symmetric idempotent projection matrix.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q18",
    "question": "If you double all observations by duplicating every single row twice in training data, what happens to (X^T X)^{-1} X^T y?",
    "answer": "Both X^T X and X^T y multiply by 2; the factor of 2 cancels out leaving β̂ unchanged (though standard errors falsely shrink by 1/sqrt(2)!).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q19",
    "question": "What matrix norm minimization corresponds directly to OLS?",
    "answer": "Minimizing Euclidean L2 residual norm ||y - Xβ||₂.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q20",
    "question": "How do we verify a custom matrix regression solver in unit tests quickly?",
    "answer": "Assert max|X^T e| < 1e-9, check centroid prediction matches ȳ, and verify SSE <= SLR SSE on nested single-feature subsets.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t2-q21",
    "question": "Express the covariance matrix of OLS vector estimator β̂ assuming spherical errors Cov(ε|X) = σ²I.",
    "answer": "Cov(β̂ | X) = σ² · (X^T X)^{-1}, whose j-th diagonal element gives Var(b_j)!",
    "level": "Advanced"
  },
  {
    "id": "mlr-t2-q22",
    "question": "Show how SVD X = U Σ V^T computes β̂ cleanly without ever squaring condition number into X^T X.",
    "answer": "β̂ = V Σ^{-1} U^T y, avoiding precision loss on collinear or nearly collinear columns.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t2-q23",
    "question": "Prove Hat matrix H is idempotent (H² = H) and trace(H) = p + 1.",
    "answer": "H² = X(X^T X)^{-1} X^T X (X^T X)^{-1} X^T = X(X^T X)^{-1} X^T = H; Trace(H) = Trace((X^T X)^{-1} X^T X) = Trace(I_{p+1}) = p + 1.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t2-q24",
    "question": "How does Generalized Least Squares (GLS) update the matrix Normal Equations when Cov(ε) = σ²Ω ≠ σ²I?",
    "answer": "β̂_GLS = (X^T Ω^{-1} X)^{-1} X^T Ω^{-1} y.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t2-q25",
    "question": "Explain Ridge Regularization matrix modification (X^T X + λI)^{-1} X^T y.",
    "answer": "Adds λ along the diagonal (excluding intercept typically), restoring strict positive-definiteness even when p > n or columns correlate perfectly.",
    "level": "Advanced"
  }
];

export default questions;
