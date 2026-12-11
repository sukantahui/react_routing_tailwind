/**
 * Topic 9: Choosing an appropriate regression metric
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t9-q1",
    "question": "What metric best protects evaluation from occasional severe outlier anomalies?",
    "answer": "MAE (or Median Absolute Error MedAE).",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q2",
    "question": "What metric best flags and heavily penalizes large dangerous forecast spikes?",
    "answer": "RMSE (or MSE).",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q3",
    "question": "Which metric compares models having different numbers of features p fairly?",
    "answer": "Adjusted R² (or BIC / K-Fold Test RMSE).",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q4",
    "question": "Why does MAPE fail on datasets containing zeros (e.g., zero daily orders)?",
    "answer": "Row-wise division |y - ŷ| / |y| divides by zero whenever y = 0.",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q5",
    "question": "What replaces row-wise MAPE cleanly on retail demand with slow/zero-sale items?",
    "answer": "WAPE (Weighted Absolute Percentage Error = Σ|e_i| / Σ|y_i|) or RMSLE.",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q6",
    "question": "Why shouldn't you use Accuracy or F1-Score for regression metrics?",
    "answer": "Continuous numbers require magnitude distances rather than exact binary label equality.",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q7",
    "question": "When should you quote normalized RMSE (NRMSE = RMSE / ȳ) or R² instead of raw RMSE alone?",
    "answer": "When comparing relative predictive tightness across completely different domains or currency scales.",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q8",
    "question": "What metric checks directional drift (systematic over- vs under-forecasting) on test batches?",
    "answer": "Mean Bias Error MBE = (1/n)Σ(y_i - ŷ_i).",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q9",
    "question": "How does Huber Loss serve as a training compromise between MSE and MAE?",
    "answer": "Uses quadratic penalty on small errors and linear slope on extreme outliers.",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q10",
    "question": "Why should you choose your primary evaluation metric BEFORE model tuning?",
    "answer": "Switching target metrics after seeing test results cherry-picks metrics unfairly.",
    "level": "Basic"
  },
  {
    "id": "eval-t9-q11",
    "question": "Explain MAPE's over-prediction asymmetry bug cleanly with numbers.",
    "answer": "If true y = 100 and you predict 50, APE = 50/100 = 50%. If true y = 50 and you predict 100 (same 50-unit gap!), APE jumps to 50/50 = 100%! Predicting too high gets punished double.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q12",
    "question": "How does sMAPE fix some asymmetry while keeping edge caveats?",
    "answer": "Uses (|y| + |ŷ|)/2 in denominator, bounding outputs cleanly though still undefined if both equal 0.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q13",
    "question": "Compare RMSLE vs RMSE when target spans ₹1,000 kiosks to ₹10,00,000 warehouses.",
    "answer": "RMSE focuses overwhelmingly on reducing warehouse rupee errors while ignoring ₹500 kiosk swings; RMSLE values proportional percentage improvements evenly across sizes.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q14",
    "question": "When is training on MSE AND evaluating on MAE slightly suboptimal on heavily right-skewed income?",
    "answer": "MSE aims for Conditional Mean (pulled up by rich tails), whereas MAE is minimized by Conditional Median; training L1/Quantile aligns directly!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q15",
    "question": "How does Pinball / Quantile Loss τ = 0.90 adapt inventory forecasting?",
    "answer": "Penalizes under-stocking errors 9× heavier than over-stocking (0.9 vs 0.1), deliberately keeping safety buffer near the 90th percentile.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q16",
    "question": "Why is Coefficient of Variation of RMSE (`CV_RMSE = RMSE / ȳ`) useful in engineering calibrations?",
    "answer": "Expresses residual scatter directly as % of average signal magnitude (e.g. '3.2% calibration tolerance').",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q17",
    "question": "If two regression models predict house prices identically except for one missing outlier row, how do you expose that hidden outlier fast?",
    "answer": "Report BOTH MAE and RMSE: sudden expansion in RMSE/MAE ratio exposes the single bad miss immediately.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q18",
    "question": "When comparing a linear model Y ~ X against log-linear ln(Y) ~ X, how must fair RMSE evaluation happen?",
    "answer": "Exponentiate log predictions back into original Rupee scale (applying Duan smearing if needed) and compute RMSE in Rupees for both!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q19",
    "question": "What does Explained Variance Score (`1 - Var(y - ŷ)/Var(y)`) miss that `r2_score` (`1 - MSE/Var(y)`) catches?",
    "answer": "Explained Variance ignores systematic constant offset bias (e.g. predicting every house ₹10L too low gets 1.0 Var ratio yet terrible true accuracy!).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q20",
    "question": "Why do forecasting teams monitor Coverage % of 90% Prediction Intervals alongside point RMSE?",
    "answer": "Ensures uncertainty calibration didn't break silently even if average point accuracy looks unchanged.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t9-q21",
    "question": "Relate Tweedie Deviance loss cleanly across power variance functions p ∈ [0, 3].",
    "answer": "p=0 gives Gaussian MSE; p=1 gives Poisson count deviance; p=2 gives Gamma log-scale multiplicative error (insurance claims).",
    "level": "Advanced"
  },
  {
    "id": "eval-t9-q22",
    "question": "Explain MASE (Mean Absolute Scaled Error) for time-series forecasting comparison across disparate scales.",
    "answer": "Divides test MAE by naive 1-step seasonal random-walk in-sample MAE, giving scale-free benchmarks where MASE < 1 beats naive persistence.",
    "level": "Advanced"
  },
  {
    "id": "eval-t9-q23",
    "question": "Show how Concordance Correlation Coefficient (CCC) blends Pearson r precision with bias shift & scale drift.",
    "answer": "CCC penalizes both scatter around diagonal AND deviation of slope from 1 or intercept from 0 (evaluating `ŷ == y` agreement strictly).",
    "level": "Advanced"
  },
  {
    "id": "eval-t9-q24",
    "question": "Why might R² on grouped panel data look inflated vs Within-Group R²?",
    "answer": "Between-city fixed baseline differences inflate total TSS vastly; Within-R² evaluates predictive lift purely inside comparable units.",
    "level": "Advanced"
  },
  {
    "id": "eval-t9-q25",
    "question": "Under asymmetric linear loss c_under·max(0, y-ŷ) + c_over·max(0, ŷ-y), derive exact optimal forecast quantile.",
    "answer": "Bayes optimal forecast equals the exact conditional quantile at level τ = c_under / (c_under + c_over).",
    "level": "Advanced"
  }
];

export default questions;
