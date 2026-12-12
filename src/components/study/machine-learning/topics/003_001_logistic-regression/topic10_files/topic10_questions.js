/**
 * Topic 10: Worked Example 1: Student pass/fail prediction
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t10-q1",
    "question": "In z = 0.85·Hours + 0.04·Attend - 6.8, why is the intercept negative (-6.8)?",
    "shortAnswer": "Zero study hours and zero attendance should yield near-zero chance of passing; negative bias sets baseline far in the negative tail.",
    "explanation": "Plugging (0, 0) yields z = -6.8 -> σ(-6.8) ≈ 0.11% pass chance.",
    "hint": "Base rate penalty before positive effort accumulates.",
    "level": "Basic",
    "codeExample": "z_zero = -6.8; p_zero = 1 / (1 + math.exp(6.8))"
  },
  {
    "id": "logreg-t10-q2",
    "question": "Compute exact z for Hours=2, Attend=60.",
    "shortAnswer": "z = 1.70 + 2.40 - 6.80 = -2.70.",
    "explanation": "Negative logit -> p < 0.50 (specifically σ(-2.70) ≈ 6.3%).",
    "hint": "Multiply carefully and subtract 6.8.",
    "level": "Basic",
    "codeExample": "z = 0.85*2 + 0.04*60 - 6.8  # -2.70"
  },
  {
    "id": "logreg-t10-q3",
    "question": "Compute exact z and p for Hours=4, Attend=75.",
    "shortAnswer": "z = 3.40 + 3.00 - 6.80 = -0.40 -> p ≈ 0.4013 (40.1%).",
    "explanation": "Predicted FAIL at τ=0.50, yet enters intervention band if alert threshold is 0.45!",
    "hint": "σ(-0.4) = 1 / (1 + 1.4918).",
    "level": "Basic",
    "codeExample": "p = 1 / (1 + math.exp(0.4))"
  },
  {
    "id": "logreg-t10-q4",
    "question": "Compute exact z and p for Hours=7, Attend=92.",
    "shortAnswer": "z = 5.95 + 3.68 - 6.80 = +2.83 -> p ≈ 0.9443 (94.4%).",
    "explanation": "Confident PASS.",
    "hint": "5.95 + 3.68 = 9.63; minus 6.80 = +2.83.",
    "level": "Basic",
    "codeExample": "p = 1 / (1 + math.exp(-2.83))"
  },
  {
    "id": "logreg-t10-q5",
    "question": "What does `exp(0.85) = 2.34` mean for Study Hours?",
    "shortAnswer": "Each extra daily hour of study multiplies the Pass Odds by 2.34× at fixed attendance.",
    "explanation": "Raises odds +134% per additional focused hour.",
    "hint": "Odds Ratio = exp(w_1).",
    "level": "Intermediate",
    "codeExample": "math.exp(0.85)  # 2.3396"
  },
  {
    "id": "logreg-t10-q6",
    "question": "What happens if someone accidentally feeds Attendance = 0.85 instead of 85 into this model?",
    "shortAnswer": "0.04 × 0.85 adds 0.034 instead of 3.40, dropping logit by -3.366 and ruining pass predictions!",
    "explanation": "Unit mismatch between percentage (0–100) and fraction (0–1) breaks coefficients silently.",
    "hint": "Always enforce exact feature unit docstrings!",
    "level": "Intermediate",
    "codeExample": "# 0.85 vs 85 causes massive false Fail predictions"
  },
  {
    "id": "logreg-t10-q7",
    "question": "How many extra study hours turn Debangshu's z = -0.40 into safe p = 0.75 (z = +1.099)?",
    "shortAnswer": "Δz = 1.099 - (-0.40) = +1.499 -> ΔHours = 1.499 / 0.85 ≈ +1.76 hours/day!",
    "explanation": "Algebra gives students concrete, actionable study targets.",
    "hint": "Δz / w_1 = extra hours needed.",
    "level": "Intermediate",
    "codeExample": "extra_hrs = (math.log(3.0) - (-0.40)) / 0.85"
  },
  {
    "id": "logreg-t10-q8",
    "question": "What does the ratio `w1 / w2 = 0.85 / 0.04 = 21.25` tell us geometrically?",
    "shortAnswer": "1 extra daily study hour carries the exact same score weight as +21.25% higher attendance.",
    "explanation": "Boundary slope dx₂/dx₁ = -21.25.",
    "hint": "Marginal substitution ratio between features.",
    "level": "Intermediate",
    "codeExample": "sub_rate = 0.85 / 0.04  # 21.25"
  },
  {
    "id": "logreg-t10-q9",
    "question": "Why might Barrackpore institute set warning threshold τ = 0.65 instead of 0.50?",
    "shortAnswer": "To flag students with <65% pass certainty early for extra practice classes (raising warning Recall for At-Risk learners).",
    "explanation": "Better to invite one extra safe student (FP) than let an unprepared learner fail finals (FN).",
    "hint": "Higher passing comfort bar catches marginal risk.",
    "level": "Intermediate",
    "codeExample": "alert = 'INTERVENE' if p_pass < 0.65 else 'ON_TRACK'"
  },
  {
    "id": "logreg-t10-q10",
    "question": "Write the Pass Boundary line equation explicitly.",
    "shortAnswer": "Hours = 8.00 - 0.0471 · Attendance.",
    "explanation": "Check: At 0% attend need 8 hrs; at 85% attend need 4.0 hrs.",
    "hint": "Solve 0.85*H + 0.04*A - 6.8 = 0 for H.",
    "level": "Basic",
    "codeExample": "h_min = (6.8 - 0.04 * attend) / 0.85"
  },
  {
    "id": "logreg-t10-q11",
    "question": "If a student studies 8 hours with 100% attendance, compute z and verify Sigmoid saturation.",
    "shortAnswer": "z = 6.8 + 4.0 - 6.8 = +4.0 -> σ(4.0) ≈ 0.9820 (98.2%).",
    "explanation": "Adding another 4 hours pushes probability only +1.7% closer to 100% due to Sigmoid ceiling.",
    "hint": "Diminishing marginal probability returns near 1.0!",
    "level": "Intermediate",
    "codeExample": "# z=4 -> 0.982; z=7.4 -> 0.9994"
  },
  {
    "id": "logreg-t10-q12",
    "question": "Suppose an actual test record `(4.0 hrs, 75%, Actual=Pass)` was scored p = 0.401. Compute its Binary Log-Loss.",
    "shortAnswer": "Loss = -ln(0.4013) ≈ 0.913.",
    "explanation": "Moderate penalty because prediction leaned wrong at 40%.",
    "hint": "Only -ln(p) needed when Actual y = 1!",
    "level": "Intermediate",
    "codeExample": "-math.log(0.4013)"
  },
  {
    "id": "logreg-t10-q13",
    "question": "What if actual label was Fail (y=0) for `(4.0 hrs, 75%, p=0.401)`?",
    "shortAnswer": "Loss = -ln(1 - 0.4013) = -ln(0.5987) ≈ 0.513.",
    "explanation": "Smaller penalty because 59.9% favored the true Fail outcome!",
    "hint": "Correct side of 0.5 yields loss below 0.693.",
    "level": "Basic",
    "codeExample": "-math.log(1.0 - 0.4013)"
  },
  {
    "id": "logreg-t10-q14",
    "question": "Compare accuracy if we had predicted Pass/Fail using OLS Linear Regression on these 4 rows.",
    "shortAnswer": "OLS would output negative probabilities (e.g. -0.15) at 1 hr and >1.25 at 9 hrs, breaking probability calibration.",
    "explanation": "Sigmoid bounds predictions naturally inside (0, 1).",
    "hint": "Logistic Regression preserves valid [0,1] bounds.",
    "level": "Basic",
    "codeExample": "# Logistic outputs valid 0.063 .. 0.944 probabilities"
  },
  {
    "id": "logreg-t10-q15",
    "question": "How would adding a third feature `Mock_Score` change the boundary geometry?",
    "shortAnswer": "Changes from a 2D straight line into a flat 3D separating plane.",
    "explanation": "w₁·Hours + w₂·Attend + w₃·Mock + b = 0.",
    "hint": "3 features -> 2D plane in 3D space.",
    "level": "Basic",
    "codeExample": "z = w1*hrs + w2*att + w3*mock + b"
  },
  {
    "id": "logreg-t10-q16",
    "question": "What if two features `Mock_1` and `Mock_2` are 98% correlated?",
    "shortAnswer": "Predictions remain accurate, yet individual mock weights split arbitrarily unless regularized.",
    "explanation": "Watch multicollinearity when advising students on individual scores.",
    "hint": "Correlated inputs split weight share unpredictably.",
    "level": "Advanced",
    "codeExample": "# Inspect VIF or combine into avg_mock"
  },
  {
    "id": "logreg-t10-q17",
    "question": "Verify Odds directly: For Tuhina (p = 0.657), what are her Odds of passing?",
    "shortAnswer": "0.657 / (1 - 0.657) ≈ 1.915 (nearly 2 to 1 in favor of passing).",
    "explanation": "Directly matches `exp(+0.65) = 1.9155`!",
    "hint": "Quick cross-check: exp(z) ALWAYS equals Odds!",
    "level": "Intermediate",
    "codeExample": "assert round(math.exp(0.65), 3) == 1.916"
  },
  {
    "id": "logreg-t10-q18",
    "question": "Could you reverse target encoding so `Y=1` means `At-Risk (Fail)` instead?",
    "shortAnswer": "Yes — flipping every weight sign (-0.85, -0.04, +6.80) produces `P(Fail) = 1 - P(Pass)` cleanly!",
    "explanation": "Often done so Recall tracks caught At-Risk students directly.",
    "hint": "Negating logit flips probability complement!",
    "level": "Intermediate",
    "codeExample": "z_fail = -z_pass; p_fail = 1.0 - p_pass"
  },
  {
    "id": "logreg-t10-q19",
    "question": "What is the derivative sensitivity ∂P/∂Hours at Debangshu's point (p = 0.401)?",
    "shortAnswer": "w₁ · p · (1 - p) = 0.85 × 0.401 × 0.599 ≈ +0.204 probability per hour.",
    "explanation": "Highest slope near 50% gives borderline learners the largest probability gain per extra hour!",
    "hint": "Chain rule: w₁ * σ'(z).",
    "level": "Advanced",
    "codeExample": "dp_dhrs = 0.85 * p * (1.0 - p)"
  },
  {
    "id": "logreg-t10-q20",
    "question": "Why shouldn't Attendance `0%` values drop without checking medical leave notes in production?",
    "shortAnswer": "An anomaly outlier (hospitalization) differs from apathy; adding domain context improves intervention quality.",
    "explanation": "Combine ML probability flags with educator review.",
    "hint": "Human-in-the-loop catches context ML cannot see.",
    "level": "Basic",
    "codeExample": "# ML assists educator judgment, never replaces empathy"
  },
  {
    "id": "logreg-t10-q21",
    "question": "Verify sanity: At z = 0, what must Hours and Attendance satisfy?",
    "shortAnswer": "0.85·Hours + 0.04·Attendance = 6.80.",
    "explanation": "Every point satisfying that linear sum produces exact 50.0% predicted pass chance.",
    "hint": "Exact zero-logit boundary equation.",
    "level": "Basic",
    "codeExample": "# 0.85*H + 0.04*A == 6.80"
  },
  {
    "id": "logreg-t10-q22",
    "question": "If a student gets 100% Attendance (`X₂ = 100`), what is the pass probability at 0 Study Hours?",
    "shortAnswer": "z = 0 + 4.0 - 6.8 = -2.8 -> σ(-2.8) ≈ 5.7%.",
    "explanation": "Attendance alone helps yet cannot guarantee passing without self-study.",
    "hint": "Check boundary extremes for sanity.",
    "level": "Basic",
    "codeExample": "1.0 / (1.0 + math.exp(2.8))"
  },
  {
    "id": "logreg-t10-q23",
    "question": "Why use Stratified K-Fold when validating on a 40-student batch?",
    "shortAnswer": "Ensures every validation fold contains representative Failed and Passed learners.",
    "explanation": "Small cohorts suffer high split variance without stratification.",
    "hint": "Stratify across folds!",
    "level": "Intermediate",
    "codeExample": "# Stratified 5-fold preserves Pass/Fail ratio cleanly"
  },
  {
    "id": "logreg-t10-q24",
    "question": "Explain why a single batch weight check helps catch sign bugs early.",
    "shortAnswer": "If fitted weight on Study_Hours somehow came out negative, you immediately suspect swapped labels (`Pass=0, Fail=1`) or dirty data!",
    "explanation": "Domain sanity checks catch silent errors effortlessly.",
    "hint": "Check `.coef_` signs against domain common sense!",
    "level": "Basic",
    "codeExample": "assert w_hours > 0 and w_attend > 0"
  },
  {
    "id": "logreg-t10-q25",
    "question": "Final check: Compare Decision at `tau=0.50` vs `tau=0.70` for Tuhina (Hours=5, Attend=80%, p=0.657).",
    "shortAnswer": "PASS at τ=0.50 (0.657 >= 0.50); Flagged FAIL/REVIEW at strict τ=0.70 (0.657 < 0.70).",
    "explanation": "Exact demonstration of threshold impact on fixed inference.",
    "hint": "Same p, different threshold policy.",
    "level": "Basic",
    "codeExample": "# 0.657 passes 0.50, fails 0.70"
  }
];

export default questions;
