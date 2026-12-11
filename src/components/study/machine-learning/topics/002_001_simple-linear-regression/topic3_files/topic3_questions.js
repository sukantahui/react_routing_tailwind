/**
 * Topic 3: Simple linear regression model
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t3-q1",
    "question": "Write the population equation of the Simple Linear Regression model.",
    "answer": "Y = β0 + β1·X + ε, where β0 is intercept, β1 is slope, and ε is random error.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q2",
    "question": "How many independent predictors does Simple Linear Regression contain?",
    "answer": "Strictly one independent scalar predictor X.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q3",
    "question": "What is the difference between β1 and b1 (or β̂1)?",
    "answer": "β1 is the fixed true population slope (usually unknown), while b1 is its sample-based estimate computed from observed data.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q4",
    "question": "List the four LINE assumptions of SLR.",
    "answer": "Linearity, Independence of errors, Normality of errors, and Equal variance (homoscedasticity).",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q5",
    "question": "Why does the theoretical model include ε while the prediction equation ŷ = b0 + b1·X omits it?",
    "answer": "Because future random noise ε has expected value 0 and cannot be known in advance, so we forecast the expected trend ŷ.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q6",
    "question": "Why is Simple Linear Regression called a 'parametric' model?",
    "answer": "Because regardless of dataset size, its hypothesis function is summarized completely by a fixed finite number of parameters (2: β0 and β1).",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q7",
    "question": "What does 'linear' in linear regression refer to?",
    "answer": "Linearity in the parameters β0 and β1 — not necessarily linearity in raw untransformed input variables.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q8",
    "question": "Is Y = β0 + β1·(X²) + ε still linear regression?",
    "answer": "Yes! Defining Z = X² yields Y = β0 + β1·Z + ε, which remains linear in β0 and β1.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q9",
    "question": "Is Y = β0 + sin(β1·X) + ε a linear regression model?",
    "answer": "No, because parameter β1 sits nonlinearly inside sine.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q10",
    "question": "What does E[ε_i] = 0 mean intuitively?",
    "answer": "Noise pushes some points up and others down, but on average random deviations cancel out without systematic bias.",
    "level": "Basic"
  },
  {
    "id": "slr-t3-q11",
    "question": "What does the Gauss-Markov Theorem guarantee for OLS?",
    "answer": "Under Linearity, Zero Conditional Mean, Independence, and Homoscedasticity, OLS estimates (b0, b1) have the smallest variance among all Linear Unbiased Estimators (BLUE).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q12",
    "question": "Which LINE assumptions are needed just for unbiased point estimates vs confidence intervals?",
    "answer": "Linearity and E[ε|X]=0 suffice for unbiasedness; Independence and Homoscedasticity give BLUE and accurate SEs; Normality enables exact small-sample t-tests and prediction intervals.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q13",
    "question": "Why does sampling a wider range of X values sharpen the slope estimate b1?",
    "answer": "Because Var(b1) = σ² / Σ(x_i - x̄)² — spreading X increases the denominator Σ(x_i - x̄)², reducing slope estimation variance.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q14",
    "question": "Distinguish between error term ε_i and residual e_i.",
    "answer": "ε_i = y_i - (β0 + β1·x_i) is unobservable population noise; e_i = y_i - (b0 + b1·x_i) is the observed residual relative to the fitted sample line.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q15",
    "question": "What happens when observations are collected over daily time and consecutive days correlate?",
    "answer": "The Independence assumption fails (autocorrelation), causing standard errors to understate true uncertainty.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q16",
    "question": "Explain homoscedasticity vs heteroscedasticity with a salary example.",
    "answer": "Homoscedasticity means salary spread is roughly ±₹1L at both 2 and 10 years experience; heteroscedasticity means senior engineers vary far more widely (±₹8L) than freshers.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q17",
    "question": "Does SLR assume X itself must follow a Normal distribution?",
    "answer": "No! Normality applies to the conditional errors ε = Y - E[Y|X], NOT to the marginal distribution of predictor X.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q18",
    "question": "Can SLR have 0 residuals when n = 2 distinct points?",
    "answer": "Yes — two distinct points uniquely determine a line with zero degrees of freedom for error (SSE = 0).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q19",
    "question": "Why do we need at least n >= 3 points to estimate noise variance σ²?",
    "answer": "Fitting 2 parameters (b0, b1) uses 2 degrees of freedom; residual variance s² = SSE / (n - 2) divides by n - 2.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q20",
    "question": "Why is β0 often unreliable outside observed data?",
    "answer": "Intercept β0 evaluates the model at X = 0, which may lie far outside sampled reality (e.g., a 0 sq ft apartment).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t3-q21",
    "question": "State formally what 'Unbiased Estimator' means for b1.",
    "answer": "Across repeated random samples of fixed X, E[b1] = β1 — the average estimate equals the true population slope.",
    "level": "Advanced"
  },
  {
    "id": "slr-t3-q22",
    "question": "Why is SSE/(n-2) unbiased for σ² rather than SSE/n?",
    "answer": "Estimating two sample constraints b0 and b1 absorbs two degrees of freedom, shrinking Σe_i² slightly relative to Σε_i².",
    "level": "Advanced"
  },
  {
    "id": "slr-t3-q23",
    "question": "Under finite variance without Gaussian errors, how do large-sample t-tests survive?",
    "answer": "By the Central Limit Theorem, standardized OLS slope estimates converge asymptotically to Normality as n grows.",
    "level": "Advanced"
  },
  {
    "id": "slr-t3-q24",
    "question": "Contrast E[ε | X] = 0 (mean independence) against Cov(X, ε) = 0.",
    "answer": "E[ε|X]=0 guarantees no linear or nonlinear omitted signal leaks into ε across X; Cov(X,ε)=0 only rules out linear correlation.",
    "level": "Advanced"
  },
  {
    "id": "slr-t3-q25",
    "question": "What occurs if σ² = 0 across the entire population?",
    "answer": "Every point obeys Y = β0 + β1·X deterministically, giving Var(b1) = 0 and R² = 1.",
    "level": "Advanced"
  }
];

export default questions;
