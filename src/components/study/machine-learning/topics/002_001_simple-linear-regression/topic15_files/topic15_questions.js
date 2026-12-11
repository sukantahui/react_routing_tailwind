/**
 * Topic 15: Worked Example 4: Marks prediction from study hours
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t15-q1",
    "question": "In Marks = 26.0 + 6.8 × WeeklyHours, what do 26.0 and 6.8 signify?",
    "answer": "26.0 is estimated baseline marks at 0 self-study hours (lecture retention); 6.8 is average gain per additional weekly study hour.",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q2",
    "question": "Why can't an unconstrained SLR line predict validly for extreme study hours like 15 hrs/week?",
    "answer": "Because the linear output exceeds the hard maximum ceiling of 100 marks!",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q3",
    "question": "How do you calculate the exact input X where Marks_hat hits 100?",
    "answer": "Solve b0 + b1·x = 100 -> x_ceiling = (100 - b0) / b1.",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q4",
    "question": "Predict marks for a student studying 5 weekly hours if Marks_hat = 26.0 + 6.8·Hours.",
    "answer": "26.0 + 6.8(5) = 26.0 + 34.0 = 60.0 marks.",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q5",
    "question": "What does a negative residual mean for a hard-working student?",
    "answer": "Their score landed below peers putting in equal hours, suggesting revision strategy improvements rather than simply more hours.",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q6",
    "question": "Should two exams graded out of 70 and 100 be merged before fitting SLR?",
    "answer": "No — convert both to percentages (0–100 scale) first so target units match uniformly.",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q7",
    "question": "At what study hour does prediction uncertainty reach its narrowest width?",
    "answer": "At the cohort mean x̄ (here 6.0 hours/week).",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q8",
    "question": "If every student receives +5 grace marks, what happens to b0, b1, and residuals?",
    "answer": "b0 increases by +5, while b1 and all residuals stay completely unchanged.",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q9",
    "question": "What units does RMSE carry in this marks model?",
    "answer": "Marks (same unit as Y).",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q10",
    "question": "Does b1 = 6.8 prove forcing a tired student to study +3 extra hours guarantees +20.4 marks?",
    "answer": "No — regression captures average association across rested students; exhaustion flips gains negative.",
    "level": "Basic"
  },
  {
    "id": "slr-t15-q11",
    "question": "Why do residuals near the top 90–100 score range often bend negatively (ceiling effect)?",
    "answer": "Top scores compress near 100, creating diminishing marginal gains compared to lower ranges.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q12",
    "question": "How does counting passive phone-browsing hours inside 'Study Hours' affect slope b1?",
    "answer": "Random measurement inflation inside X attenuates (shrinks) estimated slope b1 toward zero.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q13",
    "question": "Contrast predicting the class average for 6-hour students vs predicting Debangshu's individual score at 6 hours.",
    "answer": "Individual prediction interval includes single-student variance σ² (exam day luck/health), making it noticeably wider than the mean CI.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q14",
    "question": "What happens to R² if a college samples ONLY high scorers studying 8.5 to 9.5 hours?",
    "answer": "Restriction of range shrinks Var(X) dramatically, causing sample R² to plummet even though the underlying relationship stays real!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q15",
    "question": "Can logistic or fractional-logit regression replace SLR when targets are strictly proportions in (0, 1)?",
    "answer": "Yes — S-shaped link functions keep predictions strictly between 0% and 100% smoothly without artificial sharp clipping.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q16",
    "question": "If x̄ = 6.0, ȳ = 66.71, and S_xy / S_xx = 6.80, verify centroid consistency.",
    "answer": "25.91 + 6.80(6.0) = 66.71 == ȳ cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q17",
    "question": "Why is RMSE divided by n while Residual Standard Error s_e divides by n - 2?",
    "answer": "Dividing by n - 2 corrects degrees of freedom lost estimating b0 and b1, giving an unbiased noise estimate s_e².",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q18",
    "question": "How could prior GPA confound Study Hours vs Final Marks?",
    "answer": "Either high-GPA students study slightly less yet score higher (biasing b1 down) or conscientious students do both (biasing b1 up).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q19",
    "question": "If Weekly Hours is converted to Minutes per Week (×60), how does slope b1 change?",
    "answer": "Slope divides by 60 (e.g., 6.8 / 60 ≈ 0.113 marks per weekly minute).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q20",
    "question": "When is simply clamping `min(100, max(0, y_hat))` inadequate in research reports?",
    "answer": "Clamping hides linear misspecification; better practice reports the extrapolation alert AND evaluates non-linear S-curve alternatives.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t15-q21",
    "question": "Explain Range Restriction Attenuation on R² mathematically.",
    "answer": "In R² = β1² Var(X) / [β1² Var(X) + σ²], narrowing sampled Var(X) shrinks the numerator relative to fixed noise σ², lowering R² automatically.",
    "level": "Advanced"
  },
  {
    "id": "slr-t15-q22",
    "question": "Derive how Tobit (censored regression) improves upon OLS when top students pile up right at score = 100.",
    "answer": "Tobit models latent uncensored ability Y* above 100 explicitly via Gaussian tail likelihood instead of flattening slope due to the 100 ceiling.",
    "level": "Advanced"
  },
  {
    "id": "slr-t15-q23",
    "question": "If cohort scores carry unequal variance (say 3-hour students scatter widely ±8 marks while 10-hour toppers cluster ±2), how does OLS SE(b1) behave?",
    "answer": "Ordinary OLS SE assumes constant variance; White's heteroscedasticity-robust SE corrects slope standard errors accurately.",
    "level": "Advanced"
  },
  {
    "id": "slr-t15-q24",
    "question": "Compute exact df for Student t-test on H0: β1 = 0 across our 7-student Barrackpore cohort.",
    "answer": "df = n - 2 = 7 - 2 = 5.",
    "level": "Advanced"
  },
  {
    "id": "slr-t15-q25",
    "question": "How does hierarchical/mixed modeling handle 10 different classrooms each having different baseline exam difficulty?",
    "answer": "Random intercepts b_{0,class} absorb classroom difficulty differences without diluting the shared study-hours slope b1.",
    "level": "Advanced"
  }
];

export default questions;
