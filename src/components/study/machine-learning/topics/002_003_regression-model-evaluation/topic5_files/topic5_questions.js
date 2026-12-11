/**
 * Topic 5: Comparison of MAE, MSE and RMSE
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t5-q1",
    "question": "Which metric among MAE, MSE, and RMSE carries SQUARED target units?",
    "answer": "MSE carries squared target units (e.g. ₹²), whereas both MAE and RMSE carry original target units (₹).",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q2",
    "question": "Which metric is least distorted by one extreme data-entry outlier?",
    "answer": "MAE (linear L1 sensitivity).",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q3",
    "question": "Which metrics always rank competing regression models in exact identical order?",
    "answer": "MSE and RMSE strictly agree always.",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q4",
    "question": "Which pair of metrics CAN disagree on which model wins?",
    "answer": "MAE vs RMSE (or MAE vs MSE).",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q5",
    "question": "Why can't raw MAE (e.g., 2.5) be subtracted from RMSE (e.g., 3.1) as an Apples-to-Apples loss comparison?",
    "answer": "Because they measure L1 vs L2 norms differently — always compare MAE-to-MAE and RMSE-to-RMSE.",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q6",
    "question": "Which metric uses Median as optimal constant baseline vs Mean?",
    "answer": "MAE uses Median; MSE and RMSE use Mean.",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q7",
    "question": "Why is MSE easier to optimize directly with gradient calculus than MAE?",
    "answer": "MSE has smooth derivative 2e everywhere without MAE's sharp corner at 0.",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q8",
    "question": "If Model A has errors [2, 2, 2, 2] and Model B has [0, 0, 0, 8], which wins MAE and which wins RMSE?",
    "answer": "Equal MAE = 2.0 (tie); Model A wins RMSE decisively (2.0 < 4.0).",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q9",
    "question": "When RMSE equals MAE identically, what do you know about every residual?",
    "answer": "Every |e_i| has the exact same constant size.",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q10",
    "question": "Name one hybrid loss combining strengths of MAE and MSE cleanly.",
    "answer": "Huber Loss.",
    "level": "Basic"
  },
  {
    "id": "eval-t5-q11",
    "question": "Explain why a delivery app tracking typical commute ETA picks MAE while battery thermal control picks RMSE.",
    "answer": "Delivery riders face occasional traffic jams best ignored linearly (MAE), whereas one severe overheating forecast risks hardware failure (RMSE).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q12",
    "question": "If RMSE / MAE = 3.2 on a 50-row test set, what concrete action should you take next?",
    "answer": "Sort test predictions by largest |e_i| to uncover whether 1–2 extreme outliers or extrapolation failures caused the L2 blowup.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q13",
    "question": "Does minimizing RMSE on a dataset with asymmetric outliers pull the fitted regression line closer toward outliers than minimizing MAE?",
    "answer": "Yes — L2 squared penalty gives outliers stronger leverage pull on fitted parameters.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q14",
    "question": "Suppose Model 1 wins BOTH MAE and RMSE against Model 2. Can Model 2 ever beat Model 1 on MSE?",
    "answer": "Impossible, because lower RMSE strictly guarantees lower MSE.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q15",
    "question": "Why did our Topic 5 Python example see Model B score lower MAE (2.30 vs 2.80) yet much worse RMSE (4.50 vs 2.90)?",
    "answer": "Because Row 5's -10 spike added only 10/5 = 2.0 to MAE yet squared to 100/5 = 20.0 inside MSE!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q16",
    "question": "When comparing datasets with completely different scales (salaries in ₹L vs marks 0–100), can raw MAE or raw RMSE compare them?",
    "answer": "No — both depend on target scale; normalize by mean/range (NMAE, NRMSE) or use unitless R².",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q17",
    "question": "In gradient descent without learning-rate scheduling, why does MAE gradient bounce back and forth past minimum at fixed α?",
    "answer": "L1 derivative stays fixed magnitude ±1 even infinitesimally close to 0, preventing natural step-size dampening unless α decays (unlike 2e → 0 in MSE).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q18",
    "question": "What happens to both MAE and RMSE if target Y shifts upward by +₹50 and predictions stay unshifted?",
    "answer": "Systematic +50 bias lifts MAE by up to +50 and RMSE via sqrt(RMSE_old² + 2500 + ...).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q19",
    "question": "If actuals and predictions are all multiplied by 0.5, how do MAE, RMSE, and MSE scale?",
    "answer": "MAE and RMSE multiply by 0.5; MSE multiplies by 0.5² = 0.25.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q20",
    "question": "Why is quoting ONLY MSE without RMSE discouraged in student project reports?",
    "answer": "Readers intuitively grasp '±₹1.8 Lakhs miss' (RMSE) far faster than '3.24 Lakhs-squared' (MSE).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t5-q21",
    "question": "Contrast L1 (MAE) vs L2 (RMSE) estimator asymptotic efficiency when noise IS truly Gaussian N(0, σ²).",
    "answer": "Under pure Gaussian noise, sample Mean / OLS (L2) achieves lower estimator variance by factor π/2 ≈ 1.57× compared to Median / L1!",
    "level": "Advanced"
  },
  {
    "id": "eval-t5-q22",
    "question": "Conversely, under heavy-tailed Laplace or t_3 errors, why does L1 efficiency beat OLS?",
    "answer": "Sample variance inflates L2 estimates under fat tails whereas L1 median efficiency outperforms strictly.",
    "level": "Advanced"
  },
  {
    "id": "eval-t5-q23",
    "question": "Compare Lp norms cleanly as p increases: p=0 (0/1), p=1 (MAE), p=2 (RMSE), p=∞ (Max Error).",
    "answer": "Increasing p emphasizes the single worst residual progressively until p → ∞ reduces solely to max_i |y_i - ŷ_i| (Chebyshev/Minimax regression).",
    "level": "Advanced"
  },
  {
    "id": "eval-t5-q24",
    "question": "Express Huber Loss threshold δ tuning rule of thumb relative to σ.",
    "answer": "Setting δ ≈ 1.345·σ retains 95% asymptotic Gaussian efficiency while clipping extreme outlier gradients linearly.",
    "level": "Advanced"
  },
  {
    "id": "eval-t5-q25",
    "question": "Show how `RMSLE` treats equal multiplicative errors (predict 50 for 100 vs 200 for 100) differently from MAE/RMSE.",
    "answer": "MAE treats both ±50 and +100 as asymmetric in rupees; RMSLE compares ln(2) ≈ 0.693 symmetrically for 2× over vs 2× under!",
    "level": "Advanced"
  }
];

export default questions;
