/**
 * Topic 2: Mean Absolute Error (MAE)
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t2-q1",
    "question": "Write the mathematical formula for Mean Absolute Error (MAE).",
    "answer": "MAE = (1/n) · Σ_{i=1..n} |y_i - ŷ_i|.",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q2",
    "question": "What units does MAE carry relative to target variable Y?",
    "answer": "Identical original units as Y (e.g., ₹ Lakhs if Y is ₹ Lakhs).",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q3",
    "question": "Compute MAE for residuals [-4, +2, -6, +4].",
    "answer": "(4 + 2 + 6 + 4) / 4 = 16 / 4 = 4.0.",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q4",
    "question": "What constant number minimizes MAE over a vector y?",
    "answer": "The sample median of y.",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q5",
    "question": "Why is MAE considered robust to outliers compared to MSE?",
    "answer": "Outliers grow only linearly (1×) inside |e_i| instead of quadratically (e_i²).",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q6",
    "question": "Is MAE ever negative?",
    "answer": "Never — absolute values |e_i| >= 0 ensure MAE >= 0 strictly.",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q7",
    "question": "When equals MAE zero?",
    "answer": "Only when every prediction matches its actual target identically (y_i = ŷ_i for all i).",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q8",
    "question": "Which error distribution favors quoting MAE as primary metric?",
    "answer": "Data with sporadic extreme corrupted outliers or heavy skewness where typical median accuracy matters most.",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q9",
    "question": "Compare MAE of predictions [10, 20] vs actuals [12, 16].",
    "answer": "(|12-10| + |16-20|) / 2 = (2 + 4) / 2 = 3.0.",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q10",
    "question": "What is MedAE (Median Absolute Error)?",
    "answer": "Taking median(|y_i - ŷ_i|) instead of mean(|y_i - ŷ_i|), offering even stronger breakdown resistance up to 50% outlier corruption.",
    "level": "Basic"
  },
  {
    "id": "eval-t2-q11",
    "question": "If you inject +50 extra error onto ONE single observation in a 25-row dataset, by how much does MAE increase?",
    "answer": "Exactly +50 / 25 = +2.0 units.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q12",
    "question": "Why is standard OLS regression NOT directly solved by calculus to minimize MAE?",
    "answer": "|y - b0 - b1x| has a sharp non-differentiable corner at zero residual, precluding simple linear Normal Equations.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q13",
    "question": "When Model A has errors [3, 3, 3, 3] and Model B has [0, 0, 0, 12], what does MAE say about both?",
    "answer": "Both achieve identical MAE = 3.0 even though Model B hid one giant 12-unit blunder!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q14",
    "question": "Why is `neg_mean_absolute_error` named negatively inside scikit-learn GridSearchCV?",
    "answer": "Sklearn maximizer conventions turn error losses negative so higher scores consistently win across all metrics.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q15",
    "question": "Suppose an analyst optimizes training L1 loss while forecasting right-skewed house prices. What conditional statistic does L1 predict?",
    "answer": "Conditional Median (50th percentile) rather than conditional Mean E[Y|X] — generally sitting slightly below mean price!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q16",
    "question": "Can MAE ever exceed RMSE on any non-empty real dataset?",
    "answer": "Mathematically impossible! By Cauchy-Schwarz / Jensen's inequality, MAE <= RMSE always.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q17",
    "question": "When does MAE equal RMSE strictly?",
    "answer": "When and only when all absolute errors |e_i| take the exact same constant magnitude (e.g., all equal 3 or all equal 0).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q18",
    "question": "How does Huber loss solve L1's training smoothness difficulty while retaining outlier protection?",
    "answer": "Uses smooth quadratic ½e² inside |e| <= δ and switches to linear MAE-style slope δ beyond |e| > δ.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q19",
    "question": "What happens to MAE if you add +₹5,000 cleanly to BOTH actual Y and predicted ŷ?",
    "answer": "Difference (y - ŷ) stays completely unchanged, so MAE stays identical (shift-invariant).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q20",
    "question": "What happens to MAE if every Y and ŷ multiplies by 100 (₹ to paisa)?",
    "answer": "MAE multiplies linearly by 100.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t2-q21",
    "question": "Prove via subgradient optimality why median(y) minimizes Σ|y_i - c|.",
    "answer": "Setting 0 ∈ ∂Σ|y_i - c| requires balanced count #{y_i > c} - #{y_i < c} = 0, placing c right at the 50th percentile median.",
    "level": "Advanced"
  },
  {
    "id": "eval-t2-q22",
    "question": "Contrast L1 (Quantile 0.5) regression against OLS under Laplace double-exponential errors ε ~ Laplace(0, b).",
    "answer": "Just as Gaussian noise makes OLS equal MLE, Laplace errors make L1/MAE regression equal exact Maximum Likelihood Estimation!",
    "level": "Advanced"
  },
  {
    "id": "eval-t2-q23",
    "question": "Derive the strict upper bound linking RMSE and MAE on sample size n.",
    "answer": "By Cauchy-Schwarz: Σ|e_i|·1 <= sqrt(n · Σe_i²) => MAE <= RMSE <= sqrt(n) · MAE (max ratio sqrt(n) occurs when 1 single row carries all error!).",
    "level": "Advanced"
  },
  {
    "id": "eval-t2-q24",
    "question": "Explain Log-Cosh loss ln(cosh(e)) as an infinitely smooth C^∞ alternative to MAE.",
    "answer": "Approaches ½e² for small e and |e| - ln(2) for large e, remaining twice-differentiable everywhere for Hessian optimization.",
    "level": "Advanced"
  },
  {
    "id": "eval-t2-q25",
    "question": "Why might minimizing MAE directly produce non-unique parameter vectors in small discrete datasets?",
    "answer": "L1 optimization solves a linear program whose optimal edge can align flatly across multiple parameter pairs yielding identical Σ|e_i|.",
    "level": "Advanced"
  }
];

export default questions;
