/**
 * Topic 14: Worked Example 3: Sales prediction from advertising expenditure
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t14-q1",
    "question": "Why does the intercept b0 carry realistic business meaning in Advertising vs Sales regression?",
    "answer": "Because a store can genuinely pause paid advertising (X = 0) and still generate baseline organic sales from walk-ins and repeat buyers.",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q2",
    "question": "Given Sales(₹L) = 4.70 + 0.067 × AdSpend(₹k), predict monthly sales for ₹40k ad spend.",
    "answer": "4.70 + 0.067(40) = 4.70 + 2.68 = ₹7.38 Lakhs.",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q3",
    "question": "What does Marginal ROAS measure?",
    "answer": "Incremental Rupees of gross sales generated for every extra ₹1 allocated to advertising.",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q4",
    "question": "If Ad Spend is in ₹k and Sales in ₹L, multiply slope b1 by what factor to get Rupee-for-Rupee ROAS?",
    "answer": "Multiply by 100 (since ₹1 Lakh / ₹1 Thousand = 100).",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q5",
    "question": "Does high gross sales lift automatically mean higher net profit?",
    "answer": "No! Only if (Marginal ROAS × Gross Profit Margin) > 1 does incremental ad spend earn net positive profit.",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q6",
    "question": "What happens to slope b1 and R² if the store converts X from ₹ Thousands to Rupees?",
    "answer": "Slope divides by 1,000 while b0 and R² remain completely unchanged.",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q7",
    "question": "What pattern in Residuals vs AdSpend signals advertising saturation?",
    "answer": "An inverted-U pattern: positive errors at medium spend and negative errors at ultra-high spend (line over-predicts saturated sales).",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q8",
    "question": "If R² = 0.996 in an 8-month dataset, what fraction of sales variance remains unexplained?",
    "answer": "1 - 0.996 = 0.004 (0.4%).",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q9",
    "question": "Can a company simply keep increasing ad spend indefinitely using a straight SLR prediction?",
    "answer": "No — audience reach saturates, ad auction costs climb, and straight-line extrapolation breaks down.",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q10",
    "question": "What is a negative residual in a monsoon month (e.g. July floods in Kolkata) telling marketing?",
    "answer": "Actual store footfall fell below the ad-predicted trend due to external weather shocks omitted from X.",
    "level": "Basic"
  },
  {
    "id": "slr-t14-q11",
    "question": "Why might Puja/Diwali seasonal demand bias an ad regression slope upward?",
    "answer": "Companies raise ad budgets during peak festival months, so festival demand (lurking confounder) gets partially attributed to ad spend unless controlled.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q12",
    "question": "How does reverse causality creep into observational marketing budgets?",
    "answer": "If managers allocate ads as 5% of forecasted upcoming revenue, higher expected sales CAUSE higher ad spend as well!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q13",
    "question": "How can you model diminishing returns in SLR while staying strictly linear in parameters?",
    "answer": "Regress Sales on log(AdSpend) or sqrt(AdSpend): Y = b0 + b1·ln(X) + ε captures smooth saturation curves naturally.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q14",
    "question": "What does Durbin-Watson or residual-vs-month plotting detect in monthly marketing series?",
    "answer": "Lagged brand carryover effects across consecutive months (positive residual autocorrelation).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q15",
    "question": "Suppose an agency adds ₹20,000 fixed monthly retainer fee billed under AdSpend every single month. How do b0 and b1 react?",
    "answer": "All X shift right by +20k: slope b1 stays unchanged, while intercept b0 drops by -20·b1 so zero-media baseline shifts!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q16",
    "question": "If gross margin is 20%, what minimum Rupee-for-Rupee slope b1 justifies extra ads?",
    "answer": "You need ROAS × 0.20 > 1, meaning same-unit slope must exceed 5.0 (₹5 sales per ₹1 ad spend).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q17",
    "question": "In OLS, why does variance of predicted sales widen quickly if a brand proposes tripling its historical max budget?",
    "answer": "Tripling max(X) injects huge (x_new - x̄)² uncertainty plus heavy functional form saturation risk.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q18",
    "question": "How do randomized A/B geo-experiments beat passive observational ad regression?",
    "answer": "Randomizing ad spend across matched towns breaks festival/manager selection bias, identifying true causal b1.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q19",
    "question": "Given S_xx = 2250 (₹k²) and S_xy = 150.75 (₹k·₹L), calculate b1 immediately.",
    "answer": "b1 = 150.75 / 2250 = 0.067 ₹L per ₹k (ROAS = 6.70).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q20",
    "question": "How does removing print-vs-digital split inside a single total X column increase RMSE?",
    "answer": "If social video converts at ₹8/₹1 while print converts at ₹2/₹1, blending both mix ratios into total spend creates vertical noise.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t14-q21",
    "question": "Derive optimal unconstrained vs budget-capped saturation under log-response Y = β0 + β1·ln(X).",
    "answer": "Marginal return dY/dX = β1 / X shrinks steadily as X rises; profit-maximizing spend occurs precisely where margin × (β1/X) = 1.",
    "level": "Advanced"
  },
  {
    "id": "slr-t14-q22",
    "question": "Explain geometric Adstock decay X_eff(t) = Ad_t + λ·X_eff(t-1) in dynamic marketing regression.",
    "answer": "Incorporates memory carry-over from prior campaigns directly into predictor construction before linear fitting.",
    "level": "Advanced"
  },
  {
    "id": "slr-t14-q23",
    "question": "If advertising spend suffers random platform click-fraud inflation noise, how is true causal slope biased?",
    "answer": "Random noise inside X creates classical attenuation bias, pulling estimated b1 toward zero.",
    "level": "Advanced"
  },
  {
    "id": "slr-t14-q24",
    "question": "Why do standardized beta slopes obscure unit ROI decisions in marketing?",
    "answer": "Marketing CFOs need actual rupees-per-rupee b1 to compare against cash margins, whereas unitless z-scores hide scale.",
    "level": "Advanced"
  },
  {
    "id": "slr-t14-q25",
    "question": "Construct a quick variance check: if SE(b1) = 0.008 on n=8, compute 95% rough CI for ROAS (df=6, t*≈2.45).",
    "answer": "b1 CI = 0.067 ± 2.45(0.008) = [0.0474, 0.0866] ₹L/₹k -> ROAS ∈ [4.74, 8.66] sales per rupee.",
    "level": "Advanced"
  }
];

export default questions;
