/**
 * Topic 6: Regression line
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t6-q1",
    "question": "What is another common name for the regression line?",
    "answer": "The 'line of best fit' (specifically in the least-squares vertical-distance sense).",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q2",
    "question": "Does the regression line have to pass through any observed data point?",
    "answer": "No — it does not need to touch a single actual sample point, though it MUST pass through the mean point (x̄, ȳ).",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q3",
    "question": "Why is vertical distance (y - ŷ) minimized instead of horizontal distance?",
    "answer": "Because our goal is to predict Y accurately given known input X, so prediction error occurs along Y.",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q4",
    "question": "What is the geometric centroid of a bivariate dataset?",
    "answer": "The point (x̄, ȳ) formed by the sample mean of X and sample mean of Y.",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q5",
    "question": "Why is drawing a line visually with a transparent ruler inferior to OLS?",
    "answer": "Visual rulers judge roughly without balancing exact squared distances across every point, yielding higher SSE and subjective bias.",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q6",
    "question": "What happens to the regression line if every data point lies perfectly on a line?",
    "answer": "Residuals e_i are all 0, SSE = 0, and R² = 1.",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q7",
    "question": "What does Anscombe's Quartet teach about regression lines?",
    "answer": "Always plot the data! Completely different scatter shapes (curved, clustered, outlier-skewed) can generate identical regression equations.",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q8",
    "question": "Can two datasets have the exact same regression line but very different prediction accuracy?",
    "answer": "Yes — if one dataset clusters tightly around the line (low σ²) and another scatters widely around the same line (high σ²).",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q9",
    "question": "How can you write the regression line using point-slope form?",
    "answer": "ŷ - ȳ = b1 · (x - x̄).",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q10",
    "question": "Why should you avoid extending the drawn regression line well beyond min(X) and max(X) on plots?",
    "answer": "Extending beyond the data range visually implies linearity holds everywhere (extrapolation hazard).",
    "level": "Basic"
  },
  {
    "id": "slr-t6-q11",
    "question": "Prove that ANY line passing through (x̄, ȳ) satisfies Σ(y_i - ŷ_i) = 0.",
    "answer": "For any slope s, if ŷ_i = ȳ + s(x_i - x̄), then Σ(y_i - ŷ_i) = Σ(y_i - ȳ) - s·Σ(x_i - x̄) = 0 - 0 = 0.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q12",
    "question": "If any line through (x̄, ȳ) gives Σe_i = 0, why didn't OLS minimize Σe_i?",
    "answer": "Because positive and negative errors cancel to 0 for infinite slopes! Squaring errors (Σe_i²) prevents cancellation and yields a unique slope.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q13",
    "question": "Explain the spring analogy for the line of best fit.",
    "answer": "Vertical springs connecting points to the line carry energy proportional to e_i²; equilibrium minimizes total energy when net force Σe_i = 0 and net torque Σx_i·e_i = 0.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q14",
    "question": "Contrast OLS regression line against L1 / Median Regression (minimizing Σ|y_i - ŷ_i|).",
    "answer": "OLS minimizes squared error (sensitive to outliers, unique closed form); L1 minimizes absolute error (robust to outliers, solved via linear programming, not always unique).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q15",
    "question": "How does a single extreme outlier at the far right edge affect the regression line?",
    "answer": "Because leverage grows with (x_i - x̄)², an outlier with large |x_i - x̄| acts like a heavy weight pulling the line's tilt toward itself.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q16",
    "question": "How does an outlier near x̄ affect slope vs intercept?",
    "answer": "Near the pivot x̄, an outlier exerts almost zero torque on slope b1, shifting primarily intercept b0 slightly toward itself.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q17",
    "question": "When does the regression line lie completely horizontally?",
    "answer": "Whenever covariance Cov(X, Y) = 0 (meaning r = 0 and b1 = 0), yielding ŷ = ȳ.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q18",
    "question": "Why is the regression line always strictly flatter than the naive SD line y - ȳ = sign(r)(s_y/s_x)(x - x̄)?",
    "answer": "Because b1 = r · (s_y/s_x) and |r| <= 1, attenuating extreme predictions toward the average ('regression effect').",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q19",
    "question": "Does rotating the coordinate axes change the OLS regression line?",
    "answer": "Yes — because vertical error depends on the chosen Y direction, OLS is NOT rotation invariant.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q20",
    "question": "How wide is the typical vertical scatter envelope relative to residual standard error s_e?",
    "answer": "Under approximate normality, roughly 95% of observed points fall within ±2·s_e vertically around the regression line.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t6-q21",
    "question": "Express the fitted line vector ŷ geometrically as an orthogonal projection in ℝ^n.",
    "answer": "ŷ = H·y, where H = X(X^T X)^{-1} X^T is the Hat (projection) matrix projecting vector y orthogonally onto span{1, x}.",
    "level": "Advanced"
  },
  {
    "id": "slr-t6-q22",
    "question": "Compute the trace of the projection (hat) matrix for Simple Linear Regression.",
    "answer": "Trace(H) = rank(X) = 2 (intercept column + slope column), matching the 2 degrees of freedom consumed.",
    "level": "Advanced"
  },
  {
    "id": "slr-t6-q23",
    "question": "Why do leverage scores h_ii = 1/n + (x_i - x̄)² / Σ(x_j - x̄)² measure pull on the regression line?",
    "answer": "Because ∂ŷ_i / ∂y_i = h_ii — points far from x̄ pull their own fitted point strongly.",
    "level": "Advanced"
  },
  {
    "id": "slr-t6-q24",
    "question": "Compare Total Least Squares (orthogonal distance line) vs OLS line.",
    "answer": "OLS minimizes vertical distances in Y; TLS minimizes perpendicular distances using SVD/PCA, matching neither Y-on-X nor X-on-Y unless r = ±1.",
    "level": "Advanced"
  },
  {
    "id": "slr-t6-q25",
    "question": "Why is the OLS line flatter than the Principal Component axis (PCA PC1)?",
    "answer": "PCA minimizes orthogonal distance evenly; OLS shrinks vertical projections toward ȳ by multiplying slope by |r| <= 1.",
    "level": "Advanced"
  }
];

export default questions;
