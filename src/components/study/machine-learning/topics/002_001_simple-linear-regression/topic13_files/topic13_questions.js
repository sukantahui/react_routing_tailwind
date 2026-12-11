/**
 * Topic 13: Worked Example 2: House price prediction from area
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t13-q1",
    "question": "In House Price(₹L) = b0 + b1·Area(sq ft), what are the units of b1?",
    "answer": "₹ Lakhs per square foot.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q2",
    "question": "If b1 = 0.0558 ₹ Lakhs/sq ft, what is the implied cost per sq ft in regular Rupees?",
    "answer": "0.0558 × 1,00,000 = ₹5,580 per sq ft.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q3",
    "question": "Predict price for a 1,400 sq ft flat when Price_hat(₹L) = -1.10 + 0.056 × Area.",
    "answer": "-1.10 + 0.056(1400) = -1.10 + 78.40 = ₹77.30 Lakhs.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q4",
    "question": "Why is intercept b0 often slightly negative in apartment price vs sq ft regression?",
    "answer": "Because no real apartment has 0 sq ft; fixed builder differentials and tiered pricing project below zero when extrapolated to Area=0.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q5",
    "question": "What does a flat's positive residual (+₹4.5L) suggest in real estate?",
    "answer": "It sold for ₹4.5L more than area alone predicts (perhaps prime corner view, metro proximity, or luxury interiors).",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q6",
    "question": "Should 'Super Built-Up Area' and 'Carpet Area' ever be mixed in the same X column?",
    "answer": "No! Super built-up runs ~20–30% larger than carpet area; mixing definitions distorts slope b1.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q7",
    "question": "How does measuring Area in 100-sq-ft units change slope b1 and predictions?",
    "answer": "Slope multiplies by 100 (easier to read, e.g., ₹5.6L per 100 sq ft) while predicted prices remain identical.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q8",
    "question": "What is the interpolation zone if sampled flats range from 650 to 2,100 sq ft?",
    "answer": "[650, 2100] sq ft.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q9",
    "question": "Why is predicting price for a 5,000 sq ft penthouse dangerous with this model?",
    "answer": "Extreme positive extrapolation outside [650, 2100] misses non-linear luxury premiums.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q10",
    "question": "Does adding ₹2.5L mandatory covered parking to every flat change the per-sq-ft slope?",
    "answer": "No — uniform flat fees shift b0 up by +₹2.5L while keeping per-sq-ft slope b1 untouched.",
    "level": "Basic"
  },
  {
    "id": "slr-t13-q11",
    "question": "Why do residuals in multi-neighborhood house datasets often display clusters or funnel spread?",
    "answer": "Suburban vs central Kolkata localities sit at distinct base price tiers and variance scales.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q12",
    "question": "How does transforming Y to log(Price) assist when luxury homes have larger ₹ deviations?",
    "answer": "Log transformation stabilizes percentage errors (e.g., ±8% across both ₹40L and ₹2Cr properties), restoring homoscedasticity.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q13",
    "question": "Could an extreme 10,000 sq ft heritage bungalow outlier tilt the entire residential flat regression line?",
    "answer": "Yes — extreme high leverage pulls the OLS slope sharply toward itself, biasing predictions for normal 2BHKs.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q14",
    "question": "Explain why Carpet Area alone rarely achieves R² = 0.99 in real noisy city portals.",
    "answer": "Floor height, building age, east-facing orientation, gated security, and distance to metro add realistic vertical scatter.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q15",
    "question": "If R² = 0.998 on a small clean table of 9 sample flats, calculate SSE quickly given TSS = 6000.",
    "answer": "SSE = TSS · (1 - R²) = 6000 × 0.002 = 12 (₹ Lakhs)².",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q16",
    "question": "Why should test evaluation be grouped or stratified carefully if new apartments come from one upcoming housing tower?",
    "answer": "Rows from the same tower share unobserved builder quality, inflating random-split optimism compared to predicting unseen towers.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q17",
    "question": "If b0 = 1.8 and x̄ = 1250 sq ft with ȳ = ₹69.0L, recover slope b1.",
    "answer": "b1 = (ȳ - b0) / x̄ = (69.0 - 1.8) / 1250 = 67.2 / 1250 = 0.05376 ₹L/sq ft (₹5,376/sq ft).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q18",
    "question": "Why is MAE useful alongside RMSE for home buyers?",
    "answer": "Buyers easily understand 'average valuation miss is ±₹2.4 Lakhs' without worrying about squared extreme outliers.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q19",
    "question": "How can centering Area at 1,000 sq ft make the intercept immediately meaningful to builders?",
    "answer": "Model Price = b0* + b1(Area - 1000) makes b0* equal the exact predicted market price of a standard 1,000 sq ft apartment!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q20",
    "question": "What happens to SE(b1) if you sample only 950–1,050 sq ft flats instead of 650–2,100 sq ft?",
    "answer": "Small S_xx inflates SE(b1) severely, making the per-sq-ft rate estimate unstable.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t13-q21",
    "question": "Explain Omitted Variable Bias when rich builders put larger flats exclusively in prime South Kolkata neighborhoods.",
    "answer": "Because Location Quality correlates positively with both Area and Price, single-variable OLS overestimates pure Area slope b1 by absorbing location premium!",
    "level": "Advanced"
  },
  {
    "id": "slr-t13-q22",
    "question": "Why might Weighted Least Squares (w_i = 1 / Area_i²) improve valuation efficiency?",
    "answer": "When error variance scales quadratically with flat size, WLS restores minimum-variance BLUE estimation.",
    "level": "Advanced"
  },
  {
    "id": "slr-t13-q23",
    "question": "Compare hedging RMSE vs asymmetric buyer/seller loss when a bank uses SLR for mortgage collateral valuation.",
    "answer": "Overvaluing collateral risks default loss more than slight undervaluation, motivating conservative Prediction Interval lower bounds.",
    "level": "Advanced"
  },
  {
    "id": "slr-t13-q24",
    "question": "Show how leverage h_ii peaks for the largest 2,100 sq ft penthouse in our 9-flat sample.",
    "answer": "x̄ = 1305.6; (2100 - 1305.6)² maximizes numerator of 1/n + (x_i - x̄)²/S_xx, giving highest pull on slope.",
    "level": "Advanced"
  },
  {
    "id": "slr-t13-q25",
    "question": "In hedonic housing regressions, why is log-log form ln(Price) = β0 + β1·ln(Area) popular?",
    "answer": "β1 gives dimensionless area elasticity directly (e.g., 1.05 means doubling flat size roughly raises price by 2^{1.05}-1 ≈ 107%).",
    "level": "Advanced"
  }
];

export default questions;
