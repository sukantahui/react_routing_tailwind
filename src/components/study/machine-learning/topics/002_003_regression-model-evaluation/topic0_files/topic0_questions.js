/**
 * Topic 0: Need for model evaluation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t0-q1",
    "question": "Why is training a regression model without formal evaluation risky?",
    "answer": "A model can fit past numbers or suffer code/unit/overfitting bugs while appearing fine until evaluated objectively on errors and unseen splits.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q2",
    "question": "Why can't classification Accuracy evaluate a Salary regressor?",
    "answer": "Continuous Rupee forecasts almost never match ground truth to the exact decimal paisa, giving meaningless 0% accuracy despite tiny errors.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q3",
    "question": "What is the standard Dummy Regressor baseline for MSE and RMSE?",
    "answer": "Always predicting the constant training target mean ȳ regardless of input X.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q4",
    "question": "What is the optimal constant baseline specifically for minimizing MAE?",
    "answer": "Predicting the constant training sample median(y) rather than the mean ȳ.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q5",
    "question": "If a model's Test RMSE exceeds the constant Mean Dummy RMSE, what is its Test R²?",
    "answer": "Negative! The model performs strictly worse than ignoring X completely.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q6",
    "question": "What are the two distinct families of evaluation needed for regression?",
    "answer": "Numerical summary metrics (MAE, RMSE, R²) AND visual residual diagnostic plots.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q7",
    "question": "What does 'Generalization' mean in model evaluation?",
    "answer": "How accurately frozen trained model weights predict unseen observations drawn from the true underlying distribution.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q8",
    "question": "Give a real-world risk of deploying a model evaluated purely by training R².",
    "answer": "Overfitted models memorize sample quirks, scoring high train R² while failing catastrophically on fresh customer records.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q9",
    "question": "When should you re-evaluate an already-deployed regression model?",
    "answer": "Periodically in production whenever data drift, inflation, or seasonal shifts alter target patterns.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q10",
    "question": "How does `DummyRegressor(strategy='mean')` help beginners in scikit-learn?",
    "answer": "Provides an instant automated sanity-check floor showing zero-feature baseline RMSE and MAE.",
    "level": "Basic"
  },
  {
    "id": "eval-t0-q11",
    "question": "Distinguish between Optimization Loss and Business Evaluation Metric.",
    "answer": "Optimization loss (e.g. smooth differentiable MSE) guides training gradients cleanly; Evaluation metrics (e.g., MAE, MAPE, rupee SLA breaches) judge business fit.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q12",
    "question": "Show mathematically why R² acts as a normalized skill score against the mean baseline.",
    "answer": "R² = 1 - SSE/TSS = 1 - MSE_model / MSE_mean_baseline, showing exact fractional error reduction over guessing ȳ.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q13",
    "question": "Why should you always pair unitless R² with a unit-carrying metric like RMSE or MAE?",
    "answer": "R² = 0.92 sounds impressive even when noisy housing predictions still miss by ±₹18 Lakhs in absolute money terms!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q14",
    "question": "Suppose Dataset A has marks spanning [80..90] and Dataset B spans [20..95], both with RMSE = 3 marks. Which gets higher R²?",
    "answer": "Dataset B gets much higher R² because its total baseline variance TSS is huge compared to identical SSE!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q15",
    "question": "How does asymmetric business cost affect evaluation choice (e.g., under-stocking ICU beds vs over-stocking)?",
    "answer": "Symmetric MAE/RMSE treats +10 and -10 errors equally; asymmetric operations evaluate separate under- vs over-prediction losses (Pinball/quantile loss).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q16",
    "question": "What causes Concept Drift vs Covariate Shift in live regression monitoring?",
    "answer": "Covariate shift changes input X distribution (larger houses queried); Concept drift changes the actual Y|X pricing relationship (inflation).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q17",
    "question": "Why is K-Fold Cross-Validation often superior to a single 80/20 split on n = 60 rows?",
    "answer": "Uses every single observation once in held-out validation, tightening evaluation variance dramatically over one lucky/unlucky random split.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q18",
    "question": "If you optimize MAE directly during training, what summary statistic does the model target conditionally?",
    "answer": "Conditional median Q_0.5[Y|X] rather than conditional mean E[Y|X]!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q19",
    "question": "How do Prediction Intervals complement point error metrics during evaluation?",
    "answer": "Metrics like PICP (Prediction Interval Coverage Probability) check whether 95% intervals actually trap ~95% of unseen test points!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q20",
    "question": "Why should evaluation data NEVER leak into imputation, normalization, or feature selection?",
    "answer": "Leaking validation statistics turns out-of-sample evaluation into disguised optimistic in-sample evaluation.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t0-q21",
    "question": "Explain Proper Scoring Rules for regression forecasts.",
    "answer": "A scoring rule is strictly proper when truth/optimal conditional forecast uniquely minimizes expected penalty — Squared Error elicits E[Y|X], Absolute Error elicits Median[Y|X].",
    "level": "Advanced"
  },
  {
    "id": "eval-t0-q22",
    "question": "Contrast In-Distribution Evaluation against Out-Of-Distribution (OOD) stress testing.",
    "answer": "In-distribution tests random i.i.d. splits; OOD splits by time, city, or extreme quantile ranges to expose extrapolation fragility.",
    "level": "Advanced"
  },
  {
    "id": "eval-t0-q23",
    "question": "How does Winkler Score evaluate regression Prediction Intervals cleanly in one scalar?",
    "answer": "Penalizes both interval width (rewarding sharp narrow bands) AND interval misses proportionally to (2/α) outside bounds.",
    "level": "Advanced"
  },
  {
    "id": "eval-t0-q24",
    "question": "In forecasting time-ordered sales, why does standard random shuffling in evaluation cause false optimism?",
    "answer": "Random CV uses future months to predict past months (temporal leakage); rolling-origin time-series splits must evaluate strictly forward in time.",
    "level": "Advanced"
  },
  {
    "id": "eval-t0-q25",
    "question": "Prove quickly that sample mean ȳ minimizes Σ(y_i - c)² over all constants c.",
    "answer": "Taking d/dc Σ(y_i - c)² = -2Σ(y_i - c) = 0 yields c = (1/n)Σy_i = ȳ directly.",
    "level": "Advanced"
  }
];

export default questions;
