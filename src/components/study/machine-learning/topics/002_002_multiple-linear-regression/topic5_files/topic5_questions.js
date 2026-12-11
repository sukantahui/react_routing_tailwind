/**
 * Topic 5: Training a multiple regression model
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t5-q1",
    "question": "Name the two main ways to train parameters β in Multiple Linear Regression.",
    "answer": "Analytical linear algebra solvers (SVD/QR/Normal Equations) and iterative Gradient Descent optimization.",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q2",
    "question": "What is the time complexity of exact Normal Equations (X^T X)^{-1} wrt number of features p?",
    "answer": "Cubic O(p³) to invert the (p+1)×(p+1) matrix (plus O(np²) to compute X^T X).",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q3",
    "question": "Why is feature scaling NOT mathematically required for exact OLS predictions, yet vital for Gradient Descent?",
    "answer": "Exact matrix inversion invariant to column scaling gives identical predictions, whereas Gradient Descent uses one shared step size α across wildly uneven curvatures.",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q4",
    "question": "What error occurs if you run `StandardScaler().fit_transform(X)` before `train_test_split`?",
    "answer": "Data leakage: test set means and variances contaminate training preprocessing.",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q5",
    "question": "When does iterative Gradient Descent beat closed-form (X^T X)^{-1} decisively?",
    "answer": "When number of predictors p is very large (e.g., 20,000+ text/embedding features) where O(p³) explodes RAM and CPU.",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q6",
    "question": "What loss surface shape makes Batch Gradient Descent guaranteed to find OLS's unique minimum given proper α?",
    "answer": "Strict convexity (smooth multi-dimensional paraboloid bowl whenever rank(X) = p + 1).",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q7",
    "question": "In Python's scikit-learn, what does `Pipeline([('scaler', StandardScaler()), ('ols', LinearRegression())])` prevent automatically?",
    "answer": "It cleanly fits `StandardScaler` exclusively on training folds inside cross-validation and test pipelines without manual leakage bugs.",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q8",
    "question": "Write the vectorized gradient update rule for MSE wrt weight vector β.",
    "answer": "β ← β + (2α / n) · X^T (y - Xβ).",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q9",
    "question": "After training Gradient Descent on z-scored features (mean μ_j, SD σ_j) producing weights w_j, how do you convert slope back to raw units?",
    "answer": "b_j = w_j / σ_j.",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q10",
    "question": "If Training RMSE = ₹1.1L and Test RMSE = ₹9.8L in a 15-feature fit on 22 houses, what went wrong?",
    "answer": "Severe overfitting — too many parameters memorized training noise!",
    "level": "Basic"
  },
  {
    "id": "mlr-t5-q11",
    "question": "Why does `scipy.linalg.lstsq` / `np.linalg.lstsq` use SVD instead of computing `(X^T X)^{-1}` directly?",
    "answer": "Forming X^T X squares the condition number κ(X) → κ(X)², risking severe numerical cancellation on correlated features; SVD handles near-singularity robustly.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q12",
    "question": "Suppose training data has 1,000,000 rows and 20 features. Should you pick QR/Normal Eqns or Mini-Batch SGD?",
    "answer": "Wait — p = 20 gives tiny 21×21 matrix (p³ ≈ 9,261 ops!), so forming X^T X chunkwise or QR takes milliseconds; SGD wins mostly when BOTH n and p are huge (or streaming out-of-core).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q13",
    "question": "What happens to Gradient Descent convergence speed when two predictors correlate at r = 0.99 even AFTER z-scaling?",
    "answer": "High correlation still stretches the MSE contour ellipse into a skinny valley (high condition number (1+r)/(1-r)), slowing GD without preconditioning or momentum!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q14",
    "question": "Compare Batch GD vs Stochastic GD (SGD) vs Mini-Batch GD in large-scale linear training.",
    "answer": "Batch computes exact gradient on all n rows; SGD updates noisily on 1 row at a time (faster epochs, fluctuating around bottom); Mini-Batch balances vectorized speed and stability.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q15",
    "question": "Should the target vector y ever be standardized before OLS fitting?",
    "answer": "Not necessary for exact OLS, though standardizing y alongside X makes neural-style GD initial losses ~1.0 cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q16",
    "question": "If categorical columns in `X_test` have a level never seen in `X_train`, how must a trained pipeline respond safely?",
    "answer": "Configure encoder with `handle_unknown='ignore'` (zeroing unknown indicators cleanly rather than crashing in production).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q17",
    "question": "How does K-Fold Cross-Validation improve model reliability over a single random 80/20 split?",
    "answer": "Evaluates p-feature generalization across K rotated held-out test folds, tightening stability assessment especially on moderate n.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q18",
    "question": "What happens when `SGDRegressor` uses fixed learning rate without decay on noisy continuous targets?",
    "answer": "Weights bounce gently around the minimum bowl floor instead of locking cleanly to 1e-12 exact precision unless α decays.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q19",
    "question": "Explain why uncentered large constant offsets inside predictors (e.g., Year ∈ [2020, 2025]) hurt raw unscaled GD.",
    "answer": "Intercept b0 and Year slope become wildly coupled along a steep skinny ridge; centering Year - 2020 breaks the ridge instantly.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q20",
    "question": "Can Cholesky decomposition solve (X^T X) β = X^T y faster than general Gaussian elimination?",
    "answer": "Yes — because X^T X is symmetric positive definite, Cholesky cuts arithmetic roughly in half (~p³/3 flops).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t5-q21",
    "question": "Express the theoretical optimal fixed learning rate bound α_max for Batch GD on MSE(β) = (1/n)||y - Xβ||₂².",
    "answer": "α < 2 / λ_max((2/n) X^T X) = n / σ_max(X)²; exceeding this triggers oscillating exponential divergence.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t5-q22",
    "question": "Explain Coordinate Descent (cycling 1 feature j at a time holding others fixed) and why it connects directly to FWL!",
    "answer": "Updating single weight b_j while holding remaining weights fixed performs exact 1D partial-residual projection — identical mechanism used in Lasso solvers.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t5-q23",
    "question": "How does BFGS / L-BFGS accelerate iterative quadratic optimization relative to plain Gradient Descent?",
    "answer": "Quasi-Newton curvature approximation preconditions narrow valleys cleanly so quadratic surfaces converge in ~p steps regardless of conditioning.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t5-q24",
    "question": "In distributed big-data engines (Spark MLlib), why are summary Gram matrices X^T X often aggregated map-reduce style for moderate p?",
    "answer": "Each worker computes partial local X_k^T X_k and X_k^T y_k maps and reduces by simple summation, solving the tiny final (p+1)×(p+1) system centrally.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t5-q25",
    "question": "Contrast Early Stopping during SGD linear regression against explicit Ridge Penalty λ||w||₂².",
    "answer": "Both trace nearly identical shrinkage trajectories starting from w = 0: fewer gradient steps act roughly proportional to heavier Ridge λ regularization.",
    "level": "Advanced"
  }
];

export default questions;
