/**
 * Topic 4: Interpreting coefficients
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t4-q1",
    "question": "What does 'Ceteris Paribus' mean when explaining a regression weight b_j?",
    "answer": "Holding all other predictors included in the regression equation fixed/constant.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q2",
    "question": "Why is Ceteris Paribus essential for interpreting MLR slopes accurately?",
    "answer": "Without isolating other predictors, you cannot separate which factor contributed which rupee or mark shift.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q3",
    "question": "What do individual t-tests check in an MLR summary table?",
    "answer": "Whether each individual true coefficient β_j differs from zero GIVEN all other predictors remain in the model (H0: β_j = 0).",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q4",
    "question": "What does the Global F-statistic test?",
    "answer": "Joint null hypothesis H0: β1 = β2 = ... = β_p = 0 (that the entire feature set has zero predictive value).",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q5",
    "question": "How many degrees of freedom apply to individual slope t-tests in MLR?",
    "answer": "df = n - p - 1.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q6",
    "question": "How do you interpret a dummy indicator coefficient `Is_Corner_Plot = +₹4.2L`?",
    "answer": "Comparing plots of equal size and zone, corner plots sell on average for ₹4.2L more than non-corner reference plots.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q7",
    "question": "Can a regression intercept b0 safely be interpreted literally when all predictors could never equal zero simultaneously?",
    "answer": "No — whenever (0, 0, ..., 0) falls outside observed domain reality, treat b0 strictly as an algebraic baseline offset.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q8",
    "question": "How can you make b0 physically meaningful in an MLR dataset like Flat Price?",
    "answer": "Center numeric features around typical values (e.g., Area - 1000, BHK - 2) so b0 estimates a typical 1000 sq ft 2BHK price.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q9",
    "question": "In Salary = b0 + b1·Exp + b2·Is_MTech + b3·(Exp · Is_MTech), what equals the yearly raise slope for M.Tech holders?",
    "answer": "b1 + b3.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q10",
    "question": "Does holding all included X constant also control for variables you NEVER measured in your dataset?",
    "answer": "No — unmeasured confounders still bias coefficients if they correlate with included predictors.",
    "level": "Basic"
  },
  {
    "id": "mlr-t4-q11",
    "question": "Why can Global F show extreme significance (p < 0.0001) while individual t-stats for X₁ and X₂ both read p > 0.25?",
    "answer": "Strong collinearity makes neither X₁ nor X₂ uniquely indispensable on its own even though together they strongly explain Y!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q12",
    "question": "Write the exact formula connecting Global F to R², n, and p.",
    "answer": "F = [R² / p] / [(1 - R²) / (n - p - 1)].",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q13",
    "question": "If Y = 20 + 6·X - 0.5·X², find the exact marginal rate of change ∂ŷ/∂X at X = 4 vs X = 8.",
    "answer": "Derivative is 6 - X: at X=4 slope = +2.0; at X=8 slope = -2.0 (inverted U peak at X=6!).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q14",
    "question": "Why does dropping one variable from an MLR model change both the values AND p-values of remaining coefficients?",
    "answer": "Unless predictors are orthogonal, removing X₂ changes SE and shifts remaining slopes to absorb partial correlation.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q15",
    "question": "How does Type III (partial) sum of squares relate to t² in MLR?",
    "answer": "Squaring individual partial t-statistic t_j² equals the partial F-test comparing the full model against omitting just feature j.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q16",
    "question": "When interpreting log-target MLR `ln(Price) = b0 + b1·Area_100 + b2·BHK`, how do b1 and b2 behave?",
    "answer": "Approximately multiplicative: each extra bedroom raises price by ~100·(e^{b2} - 1)% rather than a fixed flat rupee increment!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q17",
    "question": "Why is saying 'Variable X_j is statistically insignificant (p = 0.40), so X_j has NO correlation with Y' dangerous?",
    "answer": "X_j might correlate strongly with Y, yet appear redundant in the t-test solely because another included feature overlaps with it.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q18",
    "question": "Suppose p = 1. Compare Global F with individual t-statistic t₁.",
    "answer": "Specifically when p = 1, F_{1, n-2} = t₁² identically — they produce the exact same p-value!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q19",
    "question": "What happens to SE(b_j) when residual spread s_e drops after adding a great feature X₃?",
    "answer": "Lower s_e shrinks SE(b_j) for existing predictors (unless X₃ overlaps heavily with X_j), sharpening t-statistics!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q20",
    "question": "How do Confidence Intervals for individual coefficients β_j compute?",
    "answer": "b_j ± t_{α/2, n-p-1} · SE(b_j).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t4-q21",
    "question": "When testing multiple correlated hypotheses simultaneously (say dropping 3 zone dummies together), why use a Partial F-test instead of 3 separate t-tests?",
    "answer": "Separate t-tests miss joint significance across correlated dummy comparisons and inflate familywise Type I error rate.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t4-q22",
    "question": "Express the covariance between two estimated partial slopes Cov(b_i, b_j).",
    "answer": "Entry (i, j) of σ² · (X^T X)^{-1}; positively correlated predictors X_i, X_j produce NEGATIVE Cov(b_i, b_j)!",
    "level": "Advanced"
  },
  {
    "id": "mlr-t4-q23",
    "question": "Explain why Cov(b₁, b₂) < 0 whenever Cor(X₁, X₂) > 0.",
    "answer": "When two predictors share credit, sampling fluctuations that accidentally push b₁ slightly too high force compensating downward error in b₂.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t4-q24",
    "question": "Using Bonferroni or Holm adjustment across p = 20 exploratory t-tests, why adjust α?",
    "answer": "Testing 20 random noise predictors at α = 0.05 produces 1 false discovery on average by pure chance!",
    "level": "Advanced"
  },
  {
    "id": "mlr-t4-q25",
    "question": "In mixed-effect or clustered classroom marks (20 students per school), why do naive OLS SE(b_j) overstate t-stats?",
    "answer": "Intra-cluster residual correlation violates error independence, underestimating true sampling variance unless cluster-robust SEs are used.",
    "level": "Advanced"
  }
];

export default questions;
