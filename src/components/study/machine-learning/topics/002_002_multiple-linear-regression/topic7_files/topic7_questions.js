/**
 * Topic 7: Multicollinearity (basic idea)
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t7-q1",
    "question": "Define multicollinearity in Multiple Linear Regression.",
    "answer": "A condition where two or more independent variables are strongly linearly correlated with one another.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q2",
    "question": "Write the formula for Variance Inflation Factor (VIF_j).",
    "answer": "VIF_j = 1 / (1 - R_j²), where R_j² comes from regressing X_j on all remaining predictors.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q3",
    "question": "What VIF thresholds generally warn of moderate and severe multicollinearity?",
    "answer": "VIF > 5 signals moderate concern; VIF > 10 signals severe multicollinearity.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q4",
    "question": "How does Tolerance relate to VIF?",
    "answer": "Tolerance = 1 - R_j² = 1 / VIF_j.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q5",
    "question": "Calculate VIF when auxiliary R_j² = 0.80.",
    "answer": "VIF = 1 / (1 - 0.80) = 1 / 0.20 = 5.0.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q6",
    "question": "Does high correlation between predictor X₁ and target Y indicate multicollinearity?",
    "answer": "No! Strong correlation between X and Y is desirable; multicollinearity refers solely to correlation among X predictors themselves.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q7",
    "question": "Can multicollinearity destroy overall training R² or make global predictions unusable inside the training domain?",
    "answer": "No — R² stays high and joint predictions remain accurate along the correlated ridge; what breaks is stability of individual coefficients b_j.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q8",
    "question": "Why is checking only a pairwise correlation heatmap insufficient to rule out multicollinearity?",
    "answer": "Three or more columns can share a hidden linear rule (like X₃ ≈ X₁ + X₂) where no single pair exceeds |r| = 0.6 yet VIF explodes!",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q9",
    "question": "Name the classic structural example guaranteed to trigger exact multicollinearity (VIF = ∞).",
    "answer": "Including `Total_Marks = Maths + Science` alongside both Maths and Science, or keeping all k dummy indicators + intercept.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q10",
    "question": "By what factor does VIF = 16 inflate the standard error SE(b_j)?",
    "answer": "sqrt(16) = 4× wider standard error.",
    "level": "Basic"
  },
  {
    "id": "mlr-t7-q11",
    "question": "Why do collinear predictors frequently appear with huge opposite signs (+35 and -31) despite true relationship being modest?",
    "answer": "Weights trade off endlessly along X₁ ≈ X₂ because small noise wobbles push opposing large weights to cancel back to +4.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q12",
    "question": "Does multicollinearity make OLS biased (violating E[β̂] = β)?",
    "answer": "No! Near-multicollinearity preserves unbiasedness and Gauss-Markov BLUE among unbiased estimators — its poison is massive *variance* (huge SEs).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q13",
    "question": "How does mean-centering continuous predictor X BEFORE computing X² fix structural multicollinearity?",
    "answer": "In raw scale [10..20], X and X² correlate at r > 0.99; centering around x̄ makes (X - x̄) and (X - x̄)² nearly uncorrelated (zero slope skew)!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q14",
    "question": "Why might dropping one collinear variable completely reverse sign/t-stat of its partner immediately?",
    "answer": "Removing X₂ hands full shared explanatory credit cleanly back onto X₁, collapsing VIF toward 1.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q15",
    "question": "Compare Ridge (L2) vs Lasso (L1) when facing a group of highly correlated predictors.",
    "answer": "Ridge shrinks correlated twin weights smoothly together (~equal split), stabilizing variance; Lasso typically selects one arbitrary twin and zeros out the other.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q16",
    "question": "If you predict with a collinear model on a brand-new point where historical correlation X₁ ≈ X₂ BREAKS (off-diagonal query), what happens?",
    "answer": "Opposing huge coefficients fail to cancel, producing catastrophic extrapolation error!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q17",
    "question": "Does Principal Component Regression (PCR) eliminate multicollinearity?",
    "answer": "Yes — PCA projects correlated predictors onto strictly orthogonal principal components with VIF = 1.0 identically.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q18",
    "question": "When is high VIF safely harmless and best left untouched?",
    "answer": "When high VIF arises solely among control covariates or uncentered interaction/power terms whose individual p-values you don't interpret directly.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q19",
    "question": "In Python `statsmodels`, how is VIF commonly checked cleanly?",
    "answer": "Using `variance_inflation_factor(X.values, col_idx)` after remembering to include the intercept column of 1s inside X!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q20",
    "question": "Why must the constant column of 1s stay inside X when calling `variance_inflation_factor()`?",
    "answer": "Because auxiliary regression R_j² assumes an intercept; omitting column 1 computes uncentered R² and distorts VIF values wildly!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t7-q21",
    "question": "Relate smallest eigenvalue λ_min of correlation matrix R_XX to extreme multicollinearity.",
    "answer": "For standardized features, Σ VIF_j / p or Trace(R_XX^{-1}) = Σ (1 / λ_j): when λ_min → 0, VIF explodes proportionally to 1/λ_min.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t7-q22",
    "question": "Define Condition Number κ = sqrt(λ_max / λ_min) and its warning threshold (Belsley criteria).",
    "answer": "κ > 30 signals moderate-to-strong multicollinearity degrading matrix numerical conditioning.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t7-q23",
    "question": "Explain why Cov(b₁, b₂) turns strongly negative under positive Cor(X₁, X₂) > 0.",
    "answer": "Diagonal blocks of (X^T X)^{-1} invert off-diagonal positive correlation into negative parameter covariance -r / (1 - r²).",
    "level": "Advanced"
  },
  {
    "id": "mlr-t7-q24",
    "question": "Suppose X₁ and X₂ have correlation 0.90 and equal variance. Compare Ridge estimator bias vs OLS variance explosion.",
    "answer": "Ridge trades modest deterministic bias O(λ) to shrink variance denominator from (1 - 0.81 = 0.19) toward well-conditioned (0.19 + λ).",
    "level": "Advanced"
  },
  {
    "id": "mlr-t7-q25",
    "question": "Contrast Variance Inflation Factor with Generalized VIF (GVIF) when categorical variables have >= 3 dummy columns.",
    "answer": "Fox & Monette's GVIF adjusts multi-df dummy blocks via GVIF^{1/(2·df)} so multi-level categorical factors compare fairly on a 1-df scale.",
    "level": "Advanced"
  }
];

export default questions;
