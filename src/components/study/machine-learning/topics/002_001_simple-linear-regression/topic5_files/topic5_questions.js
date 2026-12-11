/**
 * Topic 5: Slope and intercept
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t5-q1",
    "question": "Define the slope b1 in plain language.",
    "answer": "Slope b1 is the average amount by which dependent variable Y changes whenever independent variable X increases by exactly 1 unit.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q2",
    "question": "Define the y-intercept b0 in plain language.",
    "answer": "Intercept b0 is the model's predicted value for Y at the exact point X = 0.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q3",
    "question": "What does a negative slope (b1 < 0) indicate?",
    "answer": "As predictor X increases, the average response Y decreases — e.g. car price declining with car age.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q4",
    "question": "What does a zero slope (b1 = 0) signify?",
    "answer": "Y shows zero linear trend with respect to X; predictions stay flat at ȳ.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q5",
    "question": "Given Marks = 25 + 7.2 × StudyHours, interpret 25 and 7.2.",
    "answer": "25 is expected baseline marks at 0 weekly hours; 7.2 means each additional weekly study hour adds 7.2 marks on average.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q6",
    "question": "What are the physical units of slope b1 if X is in kg and Y is in ₹?",
    "answer": "₹ per kg (Target units divided by Predictor units).",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q7",
    "question": "When is the intercept b0 physically meaningless?",
    "answer": "Whenever X = 0 lies far outside natural domain limits, such as predicting adult weight at height = 0 cm or house price at area = 0 sq ft.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q8",
    "question": "Write the formula linking slope b1, correlation r, and standard deviations.",
    "answer": "b1 = r · (s_y / s_x).",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q9",
    "question": "If correlation r = 0.80 and s_x = s_y, what does b1 equal?",
    "answer": "b1 = 0.80 × 1 = 0.80.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q10",
    "question": "Does adding a constant bonus ₹1,000 to every salary change the regression slope?",
    "answer": "No — adding a constant shifts b0 upward by ₹1,000 while leaving slope b1 unchanged.",
    "level": "Basic"
  },
  {
    "id": "slr-t5-q11",
    "question": "Why can a very small slope like b1 = 0.002 still represent a huge relationship?",
    "answer": "If X is measured in small units (like ₹1 of budget) and Y in Lakhs, multiplying X by 1,00,000 scales the impact dramatically.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q12",
    "question": "How does centering X (replacing X with X - x̄) alter the intercept?",
    "answer": "The centered intercept becomes exactly ȳ (mean outcome at mean input), giving an immediately meaningful number!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q13",
    "question": "What happens to both b0 and b1 if you convert Y from ₹ to paise (×100)?",
    "answer": "Both b0 and b1 multiply by 100.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q14",
    "question": "What happens if you convert X from metres to centimetres (×100)?",
    "answer": "Intercept b0 remains untouched, while slope b1 divides by 100.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q15",
    "question": "Why must slope b1 NEVER be compared directly with r for magnitude?",
    "answer": "Correlation r is bounded strictly inside [-1, +1], whereas b1 has units and can range from -∞ to +∞.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q16",
    "question": "Can a dataset have positive correlation r > 0 and negative slope b1 < 0?",
    "answer": "Impossible — s_x and s_y are non-negative, so b1 = r·(s_y/s_x) always shares the exact sign of r.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q17",
    "question": "If b0 = 40, b1 = 5, and X shifts right by +2 units (X' = X + 2), what is the new b0?",
    "answer": "To predict the same value at X' = X + 2, ŷ = b0' + 5(X+2) = (b0'+10) + 5X, so b0' = 40 - 10 = 30.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q18",
    "question": "In an OLS fit, why do high-leverage extreme X points pull the slope more strongly than central points near x̄?",
    "answer": "Because weight in b1 = Σw_i y_i grows proportional to (x_i - x̄), acting like a longer lever arm around centroid (x̄, ȳ).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q19",
    "question": "How do we test statistically whether true slope β1 differs significantly from zero?",
    "answer": "We compute t = (b1 - 0) / SE(b1) and check its p-value with n - 2 degrees of freedom.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q20",
    "question": "If two variables have r = 0, what do b0 and b1 equal?",
    "answer": "b1 = 0 and b0 = ȳ.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t5-q21",
    "question": "Compute exact sampling variance of intercept estimator Var(b0).",
    "answer": "Var(b0) = σ² · [1/n + x̄² / Σ(x_i - x̄)²], exploding when data lies far from X = 0.",
    "level": "Advanced"
  },
  {
    "id": "slr-t5-q22",
    "question": "Explain why Cov(b0, b1) = -x̄ · σ² / Σ(x_i - x̄)².",
    "answer": "Because the line pivots around (x̄, ȳ): tilting slope b1 slightly upward forces intercept b0 downward whenever x̄ > 0.",
    "level": "Advanced"
  },
  {
    "id": "slr-t5-q23",
    "question": "If we know b1 = 2.4 and s_y/s_x = 3.0, recover Pearson r and R².",
    "answer": "r = b1 / (s_y/s_x) = 2.4 / 3.0 = 0.80, so R² = 0.64.",
    "level": "Advanced"
  },
  {
    "id": "slr-t5-q24",
    "question": "Why might 'regression through the origin' artificially inflate R² in software?",
    "answer": "Without an intercept, software often computes uncentered R² = Σŷ² / Σy², measuring deviation from 0 instead of ȳ.",
    "level": "Advanced"
  },
  {
    "id": "slr-t5-q25",
    "question": "Suppose X is doubled and Y is tripled simultaneously. How does b1 change?",
    "answer": "New slope b1_new = (3 / 2) · b1 = 1.5 · b1.",
    "level": "Advanced"
  }
];

export default questions;
