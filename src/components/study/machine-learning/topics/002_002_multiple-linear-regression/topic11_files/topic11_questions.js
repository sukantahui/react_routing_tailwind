/**
 * Topic 11: Worked Example 3: Student marks using study hours and attendance
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t11-q1",
    "question": "In Marks_hat = b0 + 5.2·Hours + 0.48·Attendance%, how many marks does 1 extra weekly hour add holding attendance constant?",
    "answer": "+5.2 marks on average.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q2",
    "question": "Why is raw comparison '5.2 > 0.48, so hours are 10.8× stronger' misleading?",
    "answer": "Hours and percentage points use completely different numeric scales; compare standardized β* instead.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q3",
    "question": "Predict marks if b0 = -2.0, b1 = 5.2, b2 = 0.48 for Hours = 6 and Attendance = 85%.",
    "answer": "-2.0 + 5.2(6) + 0.48(85) = -2.0 + 31.2 + 40.8 = 70.0 marks.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q4",
    "question": "What does a positive residual (+3.5 marks) tell an academic mentor?",
    "answer": "The student scored 3.5 marks higher than expected for their study hours and attendance (strong exam strategy/prior fluency).",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q5",
    "question": "Why is intercept b0 evaluated at (0 hrs, 0% attendance) not physically informative?",
    "answer": "0% attendance violates exam eligibility and sits far below sampled 72%–96% attendance.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q6",
    "question": "How can centering transform Marks = b0 + b1·Hours + b2·Attendance% into a friendly baseline?",
    "answer": "Fit against `(Hours - 6)` and `(Attendance - 85)` so new intercept b0* equals exact expected score for a typical (6 hr, 85%) student!",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q7",
    "question": "What happens when extrapolating `(12 hrs, 98%)` past 100 marks?",
    "answer": "Linear plane predicts > 100, requiring an explicit ceiling/extrapolation warning.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q8",
    "question": "If Attendance is converted from % (0..100) to decimal proportion (0..1), how does b2 change?",
    "answer": "b2 multiplies by 100 while R², predictions, and standardized β*₂ stay completely unchanged.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q9",
    "question": "How many residual degrees of freedom exist on 7 students with 2 predictors and intercept?",
    "answer": "7 - 2 - 1 = 4 df.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q10",
    "question": "Does adding Attendance alongside Study Hours beat Study Hours alone if Attendance adds genuine signal?",
    "answer": "Yes — Adjusted R² rises and cohort RMSE decreases.",
    "level": "Basic"
  },
  {
    "id": "mlr-t11-q11",
    "question": "Suppose High-Attendance students also tend to study more hours at home (r ≈ 0.90). What happens to SE(b1) and SE(b2)?",
    "answer": "VIF = 1 / (1 - 0.81) ≈ 5.26 widens standard errors roughly 2.3× compared to uncorrelated variables.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q12",
    "question": "If you fit `Hours × Attendance` interaction and get b3 > 0, interpret its pedagogical meaning.",
    "answer": "Lectures make self-study hours yield extra return per hour (synergistic learning boost).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q13",
    "question": "Could residual variance shrink near the 95–100 cap (ceiling compression)?",
    "answer": "Yes — top performers have little vertical room above the plane while mid-scorers vary more freely.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q14",
    "question": "What happens if one student logs 9 hours/week passively scrolling notes while another solves mocks actively?",
    "answer": "Unmeasured study-quality differences remain inside residuals ε.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q15",
    "question": "If a model is fit across 7 students cleanly, why can't you pile in 5 extra covariates (Sleep, Commute, Coffee, PhoneTime, ScreenSize)?",
    "answer": "Because n - p - 1 drops to 7 - 7 - 1 = -1 (impossible/overdetermined memorization with zero residual degrees of freedom!).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q16",
    "question": "How does `equi-score trade-off` -b2 / b1 work intuitively?",
    "answer": "Shows approximately how much extra home study compensates for missed attendance inside safe bounds.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q17",
    "question": "Why must test scores from an easy Term-1 paper and harder Term-2 paper NOT be pooled without a `Term` dummy?",
    "answer": "Baseline exam difficulty shifts vertical offset; omitting `Term_Dummy` inflates residual spread.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q18",
    "question": "If a low-attendance high-cramming student queries `(9.5 hrs, 40%)`, what catches the danger automatically?",
    "answer": "Leverage h_new >> h_max flags Hidden Joint Extrapolation cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q19",
    "question": "How do you validate that adding Attendance genuinely improved predictions rather than chasing 7-point luck?",
    "answer": "Evaluate Leave-One-Out Cross-Validation (LOOCV) RMSE comparing `Hours` alone vs `Hours + Attendance`.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q20",
    "question": "Does adding +10 grace marks for class participation affect b1 or b2?",
    "answer": "Grace flat bonus shifts only intercept b0 up by +10; partial slopes b1 and b2 stay identical.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t11-q21",
    "question": "Compute exact LOOCV PRESS statistic quickly from `e_i / (1 - h_ii)` across the 7-student cohort.",
    "answer": "Uses Hat matrix diagonal h_ii from a single OLS fit to test genuine predictive improvement on small academic cohorts.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t11-q22",
    "question": "Explain how Tobit censored regression treats 100/100 scores when bright students hit the paper ceiling.",
    "answer": "Models latent ability Y* above 100 through right-censored normal likelihood instead of letting capped observations flatten slopes.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t11-q23",
    "question": "Contrast Omitted Variable Bias if `Prior_GPA` drives both Attendance and Marks positively.",
    "answer": "Leaving out Prior_GPA inflates both b1 and b2 slightly upward compared to true causal learning effect.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t11-q24",
    "question": "Why might Fractional Logit `E[Marks/100] = sigmoid(Xβ)` outperform linear OLS near 0 and 100 boundaries?",
    "answer": "Smooth S-curve respects strict (0, 1) probability/score bounds without manual post-hoc clipping.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t11-q25",
    "question": "In multilevel school cohorts (different batches/instructors), why do mixed models fit batch-varying intercepts?",
    "answer": "Captures systematic grading/batch baseline shifts cleanly while pooling shared Effort & Attendance slopes across batches.",
    "level": "Advanced"
  }
];

export default questions;
