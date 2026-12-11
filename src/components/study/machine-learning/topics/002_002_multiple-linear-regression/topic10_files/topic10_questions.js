/**
 * Topic 10: Worked Example 2: Sales using multiple advertising channels
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t10-q1",
    "question": "Why is Multiple Regression standard in Marketing Mix Modeling?",
    "answer": "Brands run multiple ad channels concurrently, requiring simultaneous separation of each channel's isolated revenue contribution.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q2",
    "question": "In Sales(₹L) = 2.0 + 0.18·YT(₹k) + 0.30·Insta(₹k), what does intercept 2.0 mean?",
    "answer": "Estimated organic baseline store sales (~₹2.0L/month) generated at zero ad spend on both platforms.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q3",
    "question": "How can a channel look strongly profitable in SLR yet near zero inside MLR?",
    "answer": "Omitted variable bias: the weak channel rode along during high-spend campaigns of stronger channels.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q4",
    "question": "Predict monthly sales for ₹40k YouTube + ₹25k Instagram if Sales_hat = 2.0 + 0.18·YT + 0.30·Insta.",
    "answer": "2.0 + 0.18(40) + 0.30(25) = 2.0 + 7.2 + 7.5 = ₹16.7 Lakhs.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q5",
    "question": "What does ROAS stand for when both Sales and Spend convert to ₹?",
    "answer": "Return On Ad Spend (incremental rupees returned per ₹1 ad spend).",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q6",
    "question": "If 2-channel Adj R² matches or beats 3-channel Adj R², what does that suggest about the dropped channel?",
    "answer": "The dropped 3rd channel added negligible unique explanatory lift relative to its extra degree of freedom.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q7",
    "question": "Can an ad regression ever justify negative spending (`-₹10k Print`)?",
    "answer": "No — negative campaign spend is physically impossible; enforce non-negative domain limits.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q8",
    "question": "If gross profit margin is 25%, how much gross sales lift must ₹1 of ad spend produce just to break even?",
    "answer": "₹1 / 0.25 = ₹4.00 gross sales per ₹1 ad spend (ROAS > 4.0).",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q9",
    "question": "Does keeping identical units (₹ Thousands) across all X_j channels let you compare raw partial slopes directly?",
    "answer": "Yes — all raw b_j carry identical units (₹ Lakhs per ₹1k spent), enabling instant channel comparison.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q10",
    "question": "Why is extrapolating ₹200k Instagram spend risky when historical spend only reached ₹36k?",
    "answer": "Audience frequency saturation causes diminishing returns beyond sampled upper limits.",
    "level": "Basic"
  },
  {
    "id": "mlr-t10-q11",
    "question": "What happens to individual SE(b_j) if a store always strictly binds Print_Spend = 0.5 · YT_Spend every month?",
    "answer": "Exact collinearity crashes matrix inversion (`det = 0`) because variation between channels never existed!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q12",
    "question": "How would you test statistically whether cross-platform synergy exists between YouTube and Instagram?",
    "answer": "Add interaction column `YT × Insta` and inspect its partial t-statistic and Adjusted R² improvement.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q13",
    "question": "If residual errors fluctuate cyclically upward every October (Durga Puja) across channels, how do you prevent Puja credit spilling into ad slopes?",
    "answer": "Include a seasonal dummy `Is_Puja_Month` inside X so seasonal demand absorbs October baseline cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q14",
    "question": "Why is square-root or log channel spending (`sqrt(Insta)`) often used in production MMM instead of purely linear spend?",
    "answer": "Captures realistic diminishing marginal returns smoothly as channel budgets grow large.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q15",
    "question": "Suppose shifting ₹10k from Channel A (b_A = 0.15) to Channel B (b_B = 0.29) happens INSIDE historical budget ranges. Check expected sales gain.",
    "answer": "+10 × (0.29 - 0.15) = +₹1.40 Lakhs.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q16",
    "question": "Could shifting 100% of budget into Channel B while setting Channel A = ₹0 cause a prediction hazard?",
    "answer": "Yes — Hidden Extrapolation if zero-spend corners were never historically tested, plus losing cross-channel synergy.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q17",
    "question": "How does negative correlation between two alternating campaigns affect VIF vs positive correlation?",
    "answer": "Only correlation SQUARED R_j² drives VIF = 1/(1 - R_j²), so r = -0.95 inflates variance just as severely as r = +0.95!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q18",
    "question": "If Print's true coefficient is +0.01 with SE = 0.08, could Print still be mildly helpful or harmful?",
    "answer": "95% CI [-0.17, +0.19] spans zero broadly; evidence is inconclusive without dedicated holdout tests breaking collinearity.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q19",
    "question": "Why is lagged ad spend (`YT_last_month`) sometimes added as a column in monthly sales regressions?",
    "answer": "Video awareness lingers across weeks ('adstock carryover'), shaping next month's conversions.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q20",
    "question": "How do randomized geo-lift experiments validate MMM findings safely?",
    "answer": "Turning off Print strictly in half of matched towns tests causal drop free of historical correlation.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t10-q21",
    "question": "Express the optimal budget allocation condition between concave channels f₁(x₁) and f₂(x₂) subject to x₁ + x₂ = B.",
    "answer": "Equimarginal principle: allocate until marginal returns equalize (∂Sales/∂x₁ = ∂Sales/∂x₂) where curves flatten cleanly.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t10-q22",
    "question": "How does non-negative Ridge or Bayesian prior regression stabilize ad channel coefficients under multicollinearity?",
    "answer": "Enforcing positivity priors/bounds prevents absurd negative marketing slopes caused solely by overlapping spend noise.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t10-q23",
    "question": "If advertising budgets follow management rule `Budget_t = 0.1 · Forecast_Sales_t`, what statistical problem violates Gauss-Markov exogeneity?",
    "answer": "Simultaneity / reverse causality (Cov(X, ε) ≠ 0) biases OLS channel slopes upward.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t10-q24",
    "question": "Contrast standard OLS errors vs Newey-West HAC standard errors on monthly marketing regressions.",
    "answer": "Monthly time rows often exhibit autocorrelation across festive carryover lags; HAC errors adjust standard errors cleanly for time dependence.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t10-q25",
    "question": "Show how FWL explains why Print dropped from +0.55 to ~0.01.",
    "answer": "After partialling out digital spend from both Sales and Print, residual Print noise holds near zero correlation with leftover residual Sales.",
    "level": "Advanced"
  }
];

export default questions;
