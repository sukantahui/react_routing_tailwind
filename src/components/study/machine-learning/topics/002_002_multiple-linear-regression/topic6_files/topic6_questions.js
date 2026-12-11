/**
 * Topic 6: Prediction using multiple features
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t6-q1",
    "question": "Write the vectorized prediction equation for a new observation vector x_new.",
    "answer": "ŷ_new = x_new^T · β̂ = b0 + Σ_{j=1..p} b_j · x_{new, j}.",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q2",
    "question": "What is 'Hidden Extrapolation' in Multiple Linear Regression?",
    "answer": "Predicting for a combination of inputs where every feature lies inside its individual min/max training range, yet the joint point falls far outside the correlated training data cloud.",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q3",
    "question": "Give a concrete example of Hidden Extrapolation in flat price prediction.",
    "answer": "Predicting price for an 850 sq ft 4-bedroom apartment when training flats correlate size with rooms (850 sq ft = 2BHK, 1700 sq ft = 4BHK).",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q4",
    "question": "What matrix quantity generalizes SLR distance `(1/n + (x-x̄)²/S_xx)` to flag multi-feature extrapolation?",
    "answer": "Query leverage h_new = x_new^T (X^T X)^{-1} x_new.",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q5",
    "question": "State the Montgomery-Peck-Vining condition flagging joint extrapolation automatically.",
    "answer": "h_new > h_max, where h_max is the largest leverage value observed across training samples.",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q6",
    "question": "Why must column order match training X strictly when passing NumPy arrays at prediction time?",
    "answer": "Weight b₁ multiplies index 1 blindly; swapping Area and Bedrooms silently multiplies Area price rates against Bedroom counts!",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q7",
    "question": "Why is imputing missing numeric fields at test time with `0` dangerous?",
    "answer": "Zeroing out missing Area or Age acts as an artificial extreme value, swinging prediction wildly unless 0 happens to be the true missingness baseline.",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q8",
    "question": "What should a prediction microservice do if `x_new` lacks an expected dummy category seen in production?",
    "answer": "Use a defensive encoder with known schema mapping rather than breaking array lengths.",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q9",
    "question": "Write the 95% Prediction Interval radius formula for one individual future outcome in MLR.",
    "answer": "± t_{0.025, n-p-1} · s_e · sqrt(1 + x_new^T (X^T X)^{-1} x_new).",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q10",
    "question": "Does Hidden Extrapolation affect Confidence Interval width as well as Prediction Interval width?",
    "answer": "Yes! Both SE(mean CI) = s_e·sqrt(h_new) and SE(single PI) = s_e·sqrt(1 + h_new) widen directly as h_new climbs.",
    "level": "Basic"
  },
  {
    "id": "mlr-t6-q11",
    "question": "Why can collinearity between predictors X₁ and X₂ make Hidden Extrapolation forecasts dramatically unstable?",
    "answer": "Even tiny rounding or estimation uncertainty in opposing weights +50 and -49 creates wild predicted swings off the correlation line where X₁ ≈ X₂ breaks!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q12",
    "question": "How does training a Ridge-regularized model behave on an off-diagonal Hidden Extrapolation point compared to unregularized OLS?",
    "answer": "Ridge damps opposing weights slightly, shrinking wild swings, though true physical validity still cannot be trusted far off-manifold.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q13",
    "question": "If a model has 12 features, why isn't checking `h_new > 2(p+1)/n` identical to checking `h_new > h_max`?",
    "answer": "`2(p+1)/n` detects unusually leveraged points relative to average leverage, whereas `h_max` bounds the smallest enclosing training ellipsoid across all rows.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q14",
    "question": "Explain how Mahalanobis distance D_M² relates directly to query leverage h_new.",
    "answer": "When X includes an intercept, h_new = 1/n + D_M² / (n - 1), proving leverage literally measures elliptical centroid distance!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q15",
    "question": "At the multi-dimensional centroid x_new = [1, x̄₁, x̄₂, ..., x̄_p], what exact minimum value does h_new equal?",
    "answer": "Minimum leverage 1 / n.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q16",
    "question": "Suppose training data has two distinct disjoint clusters (luxury villas and studio flats) with an empty middle gap. Why can h_new <= h_max STILL hide non-convex gaps?",
    "answer": "An enclosing convex ellipsoid wraps both clusters together, so an empty gap in the middle might pass h_max despite containing zero actual training neighbors (motivates nearest-neighbor checks).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q17",
    "question": "When forecasting next month's sales from multiple ad channels (YouTube, Insta, Print), why can't we verify out-of-range ad budgets solely with marginal checks?",
    "answer": "Historical channels moved together cleanly; dumping 100% into Print + 0% into digital tests an unexplored corner.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q18",
    "question": "How do `DataFrame` feature names guard against column permutation bugs in scikit-learn >= 1.0?",
    "answer": "Modern estimators store `feature_names_in_` at fit time and warn/validate matching feature names when DataFrames are passed to `.predict()`.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q19",
    "question": "What happens to predicted values if you predict on z-scaled test inputs without applying the exact training scaler first?",
    "answer": "Feeding raw unscaled `1400 sq ft` into weights trained on z-scores `[-2, +2]` predicts absurd astronomical outputs!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q20",
    "question": "When forecasting bounded targets like Marks [0, 100] from multiple features, should post-processing clip without warning?",
    "answer": "No — emit an out-of-range domain flag whenever raw predictions exceed valid boundaries alongside optional clamping.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t6-q21",
    "question": "Prove Mahalanobis identity h_new = 1/n + (x_c)^T (X_c^T X_c)^{-1} x_c cleanly via block matrix inversion.",
    "answer": "Centering predictor columns makes X^T X block-diagonal [[n, 0], [0, X_c^T X_c]], whose inverse splits neatly into 1/n + quadratic Mahalanobis term.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t6-q22",
    "question": "Why do Conformal Prediction intervals adapt gracefully around MLR without needing Gaussian error assumptions?",
    "answer": "Using calibrated conformity scores |y_i - ŷ_i| gives distribution-free finite-sample coverage guarantees.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t6-q23",
    "question": "Contrast Epistemic Uncertainty (proportional to s_e² · h_new) against Aleatoric Uncertainty (s_e² · 1) in MLR prediction.",
    "answer": "Epistemic uncertainty stems from finite training data and shrinks as n → ∞; aleatoric uncertainty stems from intrinsic environment noise ε and stays constant.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t6-q24",
    "question": "In high-dimensional production monitoring, why do engineers track Population Stability Index (PSI) or Mahalanobis leverage drift on live `predict()` traffic?",
    "answer": "Sustained rise in average h_new across live queries catches covariate shift before ground-truth target labels even arrive.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t6-q25",
    "question": "Derive exact leverage impact on forecast bias when true function has slight unmodeled curvature f(x) = Xβ + γ·x₁².",
    "answer": "Extrapolating leverage amplifies omitted quadratic bias proportionally to (x₁_new - x̄₁)²!",
    "level": "Advanced"
  }
];

export default questions;
