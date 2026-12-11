/**
 * Topic 9: Worked Example 1: House price using area and bedrooms
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t9-q1",
    "question": "In Price = -4.84 + 0.0454·Area + 3.80·BHK, predict the fair market price of a 1,300 sq ft 3-BHK apartment.",
    "answer": "-4.84 + 0.0454(1300) + 3.80(3) = -4.84 + 59.02 + 11.40 = ₹65.58 Lakhs.",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q2",
    "question": "What are the Ceteris Paribus units of b₁ and b₂ here?",
    "answer": "b₁ is in ₹ Lakhs per sq ft (holding BHK fixed); b₂ is in ₹ Lakhs per bedroom (holding Area fixed).",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q3",
    "question": "Why shouldn't b0 = -₹4.84L be read literally as base apartment value?",
    "answer": "Because (Area=0, BHK=0) lies completely outside observed residential apartments (850–1,750 sq ft, 2–4 BHK).",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q4",
    "question": "Compare standardized importance if Area and Bedrooms sit on wildly different numeric scales.",
    "answer": "Multiply raw b₁ and b₂ by predictor SDs (~295 sqft and ~0.78 BHK): Area moves ~₹13.4L per 1-SD vs Bedrooms ~₹3.0L per 1-SD, proving total floor area dominates despite tiny raw b₁!",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q5",
    "question": "Why did Adjusted R² increase noticeably when Bedrooms joined Area?",
    "answer": "Because partition count explained genuine layout premium beyond gross floor size alone.",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q6",
    "question": "If a 1,180 sq ft 3-BHK sold at ₹59.0L while the model predicted ₹60.13L, calculate its residual.",
    "answer": "e = 59.0 - 60.13 = -₹1.13 Lakhs (model slightly over-predicted by ₹1.13L).",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q7",
    "question": "Why does a query like `(850 sq ft, 4 BHK)` require a warning even though 850 ∈ [850,1750] and 4 ∈ [2,4]?",
    "answer": "Hidden joint extrapolation outside the diagonal training correlation between flat area and room count.",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q8",
    "question": "How does converting Area into `Area / 100` change b₁ and predicted prices?",
    "answer": "b₁ multiplies by 100 (~₹4.54L per 100 sq ft); b0, b₂, RMSE, and all predicted prices remain untouched.",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q9",
    "question": "Compute predicted difference between 1,000 sq ft 2BHK and 1,000 sq ft 3BHK.",
    "answer": "Exactly b₂ = +₹3.80 Lakhs.",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q10",
    "question": "If every apartment carries a flat ₹3.0L covered garage fee added to Price, what changes in the model?",
    "answer": "Intercept b0 shifts up by +₹3.0L; b₁, b₂, VIF, RMSE, and R² remain identical.",
    "level": "Basic"
  },
  {
    "id": "mlr-t9-q11",
    "question": "Why did SLR on Area alone produce a steeper ₹5,477/sqft rate than MLR's ₹4,540/sqft?",
    "answer": "Positive omitted-variable correlation between Area and BHK let SLR Area take partial credit for extra bedrooms.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q12",
    "question": "Notice VIF(Area, BHK) ≈ 7.9 in this 8-flat sample. Is that extreme enough to invalidate predictions inside Kolkata 2–4 BHK flats?",
    "answer": "No — predictions along the normal Area-BHK diagonal stay sharp (RMSE ₹0.53L), though individual SE(b₂) widens moderately compared to orthogonal X's.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q13",
    "question": "Why might adding `Area_in_sq_metres` alongside `Area_in_sq_ft` and `BHK` crash matrix inversion immediately?",
    "answer": "Exact collinearity `Sqm = 0.0929 * SqFt` produces det(X^T X) = 0 (infinite VIF).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q14",
    "question": "What happens to residual error s_e degrees of freedom across 8 flats from SLR to MLR?",
    "answer": "SLR has n - 2 = 6 df; 2-feature MLR has n - 2 - 1 = 5 df.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q15",
    "question": "How could you check whether a bedroom premium differs between Salt Lake and Barrackpore?",
    "answer": "Include zone dummy `Is_SaltLake` plus an interaction `Bedrooms × Is_SaltLake` inside Design Matrix X.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q16",
    "question": "If you fit `Price ~ Area + Bathrooms + Bedrooms` together on 8 tiny rows, what warning would you inspect?",
    "answer": "Severe overfitting (only n - 3 - 1 = 4 residual df) AND heavy collinearity among Rooms/Bathrooms/Area!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q17",
    "question": "What residual pattern would appear if ultra-luxury 4,000 sq ft penthouses sell exponentially higher per sq ft?",
    "answer": "U-shaped positive residuals at high Area, suggesting Area² or log(Price).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q18",
    "question": "Verify centroid consistency: plug `x1_bar = 1295, x2_bar = 2.875` into `-4.836 + 0.04540·x1 + 3.799·x2`.",
    "answer": "-4.836 + 58.793 + 10.922 = ₹64.88 Lakhs == mean actual price.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q19",
    "question": "Suppose one flat is misrecorded as 20 BHK at 1,100 sq ft. Which parameter suffers worst under OLS?",
    "answer": "Slope b₂ on Bedrooms tilts drastically due to high leverage point at X₂ = 20.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q20",
    "question": "How does adding Metro Distance (`Metro_KM`) likely change Price predictions cleanly?",
    "answer": "Negative partial coefficient b₃ (each extra km away from Metro lowers flat price holding Area & BHK constant).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t9-q21",
    "question": "Express the omitted-variable bias linking SLR slope b1_SLR to MLR weights (b₁, b₂).",
    "answer": "b1_SLR = b₁ + b₂ · [Cov(Area, BHK) / Var(Area)] = 0.04540 + 3.799 · (0.0002467...) ≈ 0.05477!",
    "level": "Advanced"
  },
  {
    "id": "mlr-t9-q22",
    "question": "Check how FWL isolates `b₂ = ₹3.80L` intuitively in this housing dataset.",
    "answer": "Comparing residuals of Price (adjusted for Area) against residuals of BHK (more/fewer rooms than average for that sq ft) yields +₹3.80L per extra room cleanly.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t9-q23",
    "question": "If error variance scales proportional to flat value (₹40L ±₹1L vs ₹150L ±₹5L), how do WLS weights improve inference?",
    "answer": "Setting w_i = 1 / Area_i² stabilizes variance and restores minimum-variance BLUE precision.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t9-q24",
    "question": "Compute exact query leverage factor 1 + h_new when predicting an unseen flat using `predict_pi`.",
    "answer": "Requires inverting the 3×3 X^T X matrix and evaluating x_new^T (X^T X)^{-1} x_new.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t9-q25",
    "question": "Explain why standard Lasso might zero out Bedrooms if Area & BHK correlate at 0.99 while Ridge splits credit between them.",
    "answer": "L1 geometry hits corner solutions favoring sparse single representatives, whereas smooth L2 shares shrinkage evenly across correlated twins.",
    "level": "Advanced"
  }
];

export default questions;
