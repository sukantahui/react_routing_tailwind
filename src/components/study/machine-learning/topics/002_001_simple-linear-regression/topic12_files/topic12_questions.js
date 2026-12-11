/**
 * Topic 12: Worked Example 1: Salary prediction from experience
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t12-q1",
    "question": "In Salary = b0 + b1·Experience, what does slope b1 represent in Indian IT hiring?",
    "answer": "The expected average annual salary increment (in ₹ Lakhs/year) associated with each additional year of experience.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q2",
    "question": "Why is Experience plotted on the horizontal X-axis and Salary on the vertical Y-axis?",
    "answer": "Experience is the known predictor (X) observed beforehand, while Salary is the dependent target (Y) being estimated.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q3",
    "question": "Compute predicted CTC for 5 years if CTC_hat = 2.56 + 0.79 × Exp.",
    "answer": "2.56 + 0.79(5) = 2.56 + 3.95 = ₹6.51 Lakhs.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q4",
    "question": "If CTC increases from ₹4L to ₹10L over 8 years, estimate average slope roughly before checking exact OLS.",
    "answer": "(10 - 4) / 8 ≈ ₹0.75 Lakhs/year — a useful quick sanity check on OLS output!",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q5",
    "question": "What does a positive residual (+₹0.8L) mean for a particular developer?",
    "answer": "Their actual package sits ₹0.8 Lakhs above the regression benchmark for peers with the same experience.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q6",
    "question": "Is predicting Salary for Exp = 0.5 years safe or minor extrapolation if training data spans 1 to 10 years?",
    "answer": "Minor edge extrapolation below min(X)=1; valid only cautiously near 1 year since fresher internships differ structurally.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q7",
    "question": "Why can't one salary equation fitted in 2018 be deployed blindly in 2026?",
    "answer": "Inflation, hiring booms, and remote benchmarks shift baseline intercept b0 and slope b1 over time (concept drift).",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q8",
    "question": "How does converting Y from ₹ Lakhs to Monthly ₹ change slope b1 and R²?",
    "answer": "Slope multiplies by 100,000 / 12 ≈ 8,333.33 ₹/month per year, while R² stays completely unchanged.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q9",
    "question": "What happens to residuals when we add ₹1.0L retention bonus to every single developer?",
    "answer": "b0 shifts up by +₹1.0L, b1 stays unchanged, and every residual e_i remains identical.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q10",
    "question": "When evaluating salary error on 8 developers, why is RMSE helpful?",
    "answer": "RMSE reports typical model error directly in ₹ Lakhs (e.g., ±₹0.09L), understandable immediately by HR.",
    "level": "Basic"
  },
  {
    "id": "slr-t12-q11",
    "question": "Why does variance around the regression salary line often widen noticeably after 10 years of experience?",
    "answer": "Because senior pay splits widely between individual contributors, engineering managers, and equity-heavy architects (heteroscedasticity).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q12",
    "question": "Why would log(Salary) sometimes beat linear Salary over a 0–25 year career span?",
    "answer": "Raises frequently compound by percentage (~8–12% yearly) rather than constant flat rupee steps, creating upward curvature.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q13",
    "question": "If two candidates have 5 years of experience and one works in Barrackpore while another works in Bengaluru, why might OLS on experience alone show large residuals?",
    "answer": "Location cost-of-living and company tier are omitted predictors absorbed into residual error ε.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q14",
    "question": "How does a single Principal Engineer outlier (10 yrs, ₹42L) distort an 8-person team's SLR line?",
    "answer": "At the far right edge (high leverage), ₹42L yanks slope b1 sharply upward, over-predicting mid-level 5–7 year staff!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q15",
    "question": "Suppose S_xx = 64.875 and S_xy = 51.30. Compute exact b1 without rounding intermediate values.",
    "answer": "b1 = 51.30 / 64.875 = 0.790751... ≈ 0.7908 ₹L/year.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q16",
    "question": "If residual sum Σe_i came out to +₹0.85L during manual exam calculation, what should you immediately check?",
    "answer": "An arithmetic error! Every exact OLS fit with intercept MUST yield Σe_i = 0 (up to rounding).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q17",
    "question": "What happens if an intern accidentally includes 'Monthly Tax Deducted' inside predictors X when predicting Annual CTC?",
    "answer": "Severe target leakage — tax depends directly on current salary rather than prior credentials.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q18",
    "question": "Contrast a 95% CI for average 6-year salary against a 95% PI for Abhronila's individual 6-year offer.",
    "answer": "The average cohort CI is tight around the mean benchmark; Abhronila's individual PI is wider to absorb skill/interview variability.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q19",
    "question": "In Python, why is `b1 = sxy / sxx` faster and exact compared to gradient descent on 8 salary points?",
    "answer": "Closed-form avoids iteration and learning-rate tuning while returning machine-precision exact optima.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q20",
    "question": "How does R² = 0.996 interpret physically in the clean Sector V table?",
    "answer": "99.6% of cross-developer variation in CTC inside this small clean cohort is linearly explained by Experience.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t12-q21",
    "question": "If Experience X is measured roughly (rounded to nearest 2 years), what happens to estimated increment slope b1?",
    "answer": "Classical measurement error in X induces attenuation bias, pulling estimated b1 slightly toward zero.",
    "level": "Advanced"
  },
  {
    "id": "slr-t12-q22",
    "question": "Show how WLS handles widening senior salary variance σ_i² ∝ Exp_i².",
    "answer": "Weighting each observation by w_i = 1 / Exp_i² prevents erratic senior packages from dominating slope estimation.",
    "level": "Advanced"
  },
  {
    "id": "slr-t12-q23",
    "question": "Compute Studentized influence diagnostics conceptually if a fresher typo reads ₹34L instead of ₹3.4L.",
    "answer": "Both high residual and boundary leverage spike Cook's Distance D_i well above 1, flagging row 1 automatically.",
    "level": "Advanced"
  },
  {
    "id": "slr-t12-q24",
    "question": "Explain why regressing Experience on Salary gives a flatter implied relationship after inverting than regressing Salary on Experience unless |r|=1.",
    "answer": "Regression toward the mean tilts OLS Y-on-X and OLS X-on-Y differently whenever residual variance > 0.",
    "level": "Advanced"
  },
  {
    "id": "slr-t12-q25",
    "question": "How would you extend this SLR model cleanly to capture diminishing experience returns beyond year 12 without abandoning linear OLS?",
    "answer": "Add a quadratic term Exp² or linear spline knot at 10 years (Multiple Linear Regression linear in parameters).",
    "level": "Advanced"
  }
];

export default questions;
