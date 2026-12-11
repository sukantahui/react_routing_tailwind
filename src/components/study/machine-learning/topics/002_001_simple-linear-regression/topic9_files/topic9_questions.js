/**
 * Topic 9: Residuals and prediction errors
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t9-q1",
    "question": "Write the formula and sign rule for a residual e_i.",
    "answer": "e_i = y_i - ŷ_i (Actual observed value minus model-predicted value).",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q2",
    "question": "If predicted salary is ₹5.4L and actual salary is ₹6.0L, what is the residual?",
    "answer": "e_i = 6.0 - 5.4 = +0.6 Lakhs (under-prediction).",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q3",
    "question": "What does the sum of all residuals Σe_i always equal in OLS regression with an intercept?",
    "answer": "Exactly 0 (up to tiny floating-point rounding like 1e-15).",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q4",
    "question": "Why is RMSE often preferred over MSE for stakeholder reporting?",
    "answer": "MSE is in squared units (₹² or marks²), whereas RMSE = sqrt(MSE) brings error back into original target units (₹ or marks).",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q5",
    "question": "State the ANOVA identity linking TSS, SSR, and SSE.",
    "answer": "TSS = SSR + SSE (Total variation = Regression-explained variation + Residual unexplained variation).",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q6",
    "question": "Define R² in Simple Linear Regression.",
    "answer": "R² = 1 - SSE/TSS = SSR/TSS, representing the proportion of variance in Y explained by linear dependence on X.",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q7",
    "question": "In Simple Linear Regression with an intercept, how does R² relate to Pearson correlation r?",
    "answer": "R² equals r² exactly.",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q8",
    "question": "What should a healthy Residuals vs Fitted Values plot look like?",
    "answer": "A random, featureless horizontal cloud centered around 0 with uniform vertical spread.",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q9",
    "question": "What problem does a distinct U-shape in a residual plot reveal?",
    "answer": "Non-linearity — the straight line failed to capture curved trends like X² or log(X).",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q10",
    "question": "What problem does a megaphone or funnel pattern in residuals indicate?",
    "answer": "Heteroscedasticity — residual error spread grows or shrinks across fitted values.",
    "level": "Basic"
  },
  {
    "id": "slr-t9-q11",
    "question": "Why does Residual Standard Error divide SSE by (n - 2) instead of n?",
    "answer": "Fitting intercept b0 and slope b1 consumes 2 degrees of freedom; dividing by (n - 2) gives an unbiased estimator s_e² for noise variance σ².",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q12",
    "question": "Compare RMSE vs MAE when a dataset contains one sudden outlier.",
    "answer": "RMSE amplifies the outlier quadratically before taking the root, becoming noticeably larger than MAE.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q13",
    "question": "Can R² ever be negative in regression?",
    "answer": "On training data with an OLS intercept, 0 <= R² <= 1 always. On an unseen TEST set (or without an intercept), R² = 1 - SSE_test/TSS_test can drop below 0 if predictions perform worse than guessing ȳ!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q14",
    "question": "Prove quickly why Σŷ_i·e_i = 0.",
    "answer": "Σ(b0 + b1·x_i)e_i = b0·Σe_i + b1·Σx_i·e_i = 0 + 0 = 0 by the two Normal Equations.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q15",
    "question": "How do standardized residuals help spot individual anomalies?",
    "answer": "Dividing e_i by s_e·sqrt(1 - h_ii) rescales residuals into z-scores; magnitudes |r_i| > 3 strongly signal outliers.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q16",
    "question": "Why do residuals near extreme X endpoints actually have SMALLER variance Var(e_i) = σ²(1 - h_ii)?",
    "answer": "Because high-leverage points pull the fitted line closer to themselves, hiding some of their true population noise ε_i!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q17",
    "question": "How does a Normal Q-Q plot evaluate residuals?",
    "answer": "It plots sorted standardized residuals against theoretical Normal quantiles; deviations from the 45° diagonal reveal skewness or heavy tails.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q18",
    "question": "What does the Durbin-Watson statistic test on residuals?",
    "answer": "Autocorrelation (lag-1 correlation between e_t and e_{t-1}), crucial when data arrives in time order.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q19",
    "question": "If SSE = 0 across n = 50 points, what are RMSE, R², and residual correlation?",
    "answer": "SSE = 0 implies RMSE = 0, R² = 1, and every residual e_i = 0.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q20",
    "question": "Why shouldn't you use residuals e_i directly to confirm non-zero variance in small samples without (1 - h_ii)?",
    "answer": "Because raw residuals are correlated across rows and heteroscedastic even when true noise ε is independent and homoscedastic!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t9-q21",
    "question": "Express the residual vector e in terms of Hat projection matrix H = X(X^T X)^{-1} X^T.",
    "answer": "e = (I - H)·y = (I - H)·ε, an orthogonal projection onto the (n - 2)-dimensional orthogonal complement of span{1, x}.",
    "level": "Advanced"
  },
  {
    "id": "slr-t9-q22",
    "question": "Show why Studentized (externally deleted) residuals follow an exact t_{n-3} distribution under Normal noise.",
    "answer": "Predicting y_i using a model fitted WITHOUT row i leaves y_i independent of (b0_{(-i)}, b1_{(-i)}), enabling exact t-distribution calibration.",
    "level": "Advanced"
  },
  {
    "id": "slr-t9-q23",
    "question": "Explain Cook's Distance D_i conceptually.",
    "answer": "Cook's Distance combines a row's residual size and its leverage h_ii to quantify how much the ENTIRE vector of fitted values changes if row i is deleted.",
    "level": "Advanced"
  },
  {
    "id": "slr-t9-q24",
    "question": "Prove TSS = SSR + SSE algebraically from orthogonality.",
    "answer": "Σ(y_i - ȳ)² = Σ[(y_i - ŷ_i) + (ŷ_i - ȳ)]² = SSE + SSR + 2Σe_i(ŷ_i - ȳ); cross-term vanishes because Σe_i·ŷ_i = 0 and ȳ·Σe_i = 0.",
    "level": "Advanced"
  },
  {
    "id": "slr-t9-q25",
    "question": "Suppose Cov(X, ε) ≠ 0 due to an omitted confounder, yet OLS reports Σx_i·e_i = 0! Explain this paradox.",
    "answer": "OLS enforces Σx_i·e_i = 0 ALGEBRAICALLY on residuals e_i by tilting slope b1, absorbing omitted correlation into biased b1 even while true Cov(X, ε) ≠ 0!",
    "level": "Advanced"
  }
];

export default questions;
