/**
 * Topic 11: Interpreting regression coefficients
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t11-q1",
    "question": "What four phrases or checks belong in every textbook interpretation of slope b1?",
    "answer": "(1) Observed X range context, (2) +1 unit in X with units named, (3) 'is associated on average with', and (4) |b1| change in Y with units named.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q2",
    "question": "Why must we include the words 'on average' when interpreting b1?",
    "answer": "Because regression models conditional expected outcomes E[Y|X], not identical deterministic jumps for every single person.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q3",
    "question": "Why shouldn't we say 'X causes Y to increase by b1' from observational survey data?",
    "answer": "Because observational correlation can arise from hidden confounding variables or reverse causality rather than direct causal mechanism.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q4",
    "question": "Interpret Salary(₹L) = 2.4 + 0.65 × Exp(yrs) cleanly.",
    "answer": "Across sampled experience levels, each additional year of experience is associated on average with ₹0.65 Lakhs higher starting annual salary.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q5",
    "question": "What does SE(b1) tell us about an estimated slope?",
    "answer": "It estimates the typical sampling uncertainty (standard error) of b1 across repeated random samples.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q6",
    "question": "Write the formula for the t-statistic testing H0: β1 = 0.",
    "answer": "t = b1 / SE(b1), evaluated with (n - 2) degrees of freedom.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q7",
    "question": "When can we reject the null hypothesis β1 = 0 qualitatively using a 95% confidence interval?",
    "answer": "Whenever 0 falls completely outside the 95% confidence interval for β1.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q8",
    "question": "Define a confounding variable with a classic summer example.",
    "answer": "A third unmeasured variable (such as summer heat) driving both X (ice-cream sales) and Y (AC breakdowns), creating a spurious slope between X and Y.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q9",
    "question": "What is elasticity at the mean in coefficient interpretation?",
    "answer": "Elasticity = b1 · (x̄ / ȳ), translating slope into expected % change in Y for a 1% increase in X.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q10",
    "question": "Give a case where a negative intercept b0 is normal and expected mathematically.",
    "answer": "Modeling apartment prices observed only from 700–2,200 sq ft can yield negative b0 if premium per sq ft slopes steeply.",
    "level": "Basic"
  },
  {
    "id": "slr-t11-q11",
    "question": "Compare 'statistical significance' vs 'practical significance' of slope b1.",
    "answer": "Statistical significance (small p-value) simply confirms b1 ≠ 0 above noise; practical significance asks whether the magnitude |b1| matters enough in rupees, marks, or human impact.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q12",
    "question": "How does centering X around x̄ transform the interpretation of intercept b0?",
    "answer": "Centered intercept equals expected Y at the sample's average predictor x̄ (a meaningful typical individual), instead of at X = 0.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q13",
    "question": "If b1 = 0.0008 for Sales(₹) vs AdSpend(₹), how should you present it to management?",
    "answer": "Multiply by ₹1,000 or ₹1,00,000: 'Every ₹1,000 additional ad spend is associated with ₹800 or ₹8,000 higher sales' — wait: 0.0008 × 1000 = ₹0.80 (Wait: clarify units carefully!).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q14",
    "question": "If Y is log-transformed as ln(Y) = b0 + b1·X (log-level regression), how is b1 interpreted?",
    "answer": "Each +1 unit in X corresponds approximately to a 100·b1% multiplicative change in Y (or exact 100·(e^{b1} - 1)%).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q15",
    "question": "In log-log regression ln(Y) = b0 + b1·ln(X), what does slope b1 directly measure?",
    "answer": "Constant elasticity: a 1% change in X is associated with an approximate b1% change in Y!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q16",
    "question": "Why can adding an extra sample point near x̄ barely affect b1 yet shrink SE(b1)?",
    "answer": "Wait — adding points increases n and shrinks s_e slightly, though points at x̄ add 0 to S_xx; wide X points reduce SE(b1) much more strongly.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q17",
    "question": "How does reverse causality bias interpretation?",
    "answer": "If higher grades Y also cause students to receive more tutoring support X, regressing Y on X mixes both directions into b1.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q18",
    "question": "Given n = 27, b1 = 4.2, and SE(b1) = 1.4, compute the t-statistic and df.",
    "answer": "t = 4.2 / 1.4 = 3.00 with df = 27 - 2 = 25.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q19",
    "question": "Why do standardized beta coefficients (z-score X and z-score Y) help compare effects?",
    "answer": "Both variables become unitless standard deviations, turning standardized slope directly into Pearson r.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q20",
    "question": "What happens to SE(b1) when residual error s_e doubles?",
    "answer": "SE(b1) = s_e / sqrt(S_xx) also doubles, cutting the t-statistic in half.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t11-q21",
    "question": "Explain Omitted Variable Bias mathematically when true model is Y = β0 + β1·X + β2·Z + ε and Z is excluded.",
    "answer": "Expected OLS slope becomes E[b1] = β1 + β2 · Cov(X, Z)/Var(X), biasing b1 whenever excluded Z both affects Y (β2≠0) and correlates with X.",
    "level": "Advanced"
  },
  {
    "id": "slr-t11-q22",
    "question": "Contrast attenuation bias from noisy X against measurement noise in Y.",
    "answer": "Classical additive noise in target Y raises SE(b1) without biasing b1; classical additive noise inside predictor X biases b1 systematically toward zero by Var(X_true)/(Var(X_true)+σ_u²).",
    "level": "Advanced"
  },
  {
    "id": "slr-t11-q23",
    "question": "Derive why t² equals the regression ANOVA F-statistic in Simple Linear Regression.",
    "answer": "Since t = b1 / (s_e / sqrt(S_xx)), squaring gives t² = b1²·S_xx / s_e² = SSR / MSE = F_{1, n-2}.",
    "level": "Advanced"
  },
  {
    "id": "slr-t11-q24",
    "question": "Why does reporting R² alongside SE(b1) avoid misinterpreting low-R² significant slopes?",
    "answer": "In noisy human behavior studies, R² might be modest (0.20) while b1 has t = 6.5 (real systematic shift), distinguishing individual unpredictability from average policy signal.",
    "level": "Advanced"
  },
  {
    "id": "slr-t11-q25",
    "question": "Explain Simpson's Paradox in bivariate regression interpretation.",
    "answer": "A positive regression slope b1 across pooled data can reverse sign completely within every subgroup when a categorical group variable Z shifts both baseline X and Y!",
    "level": "Advanced"
  }
];

export default questions;
