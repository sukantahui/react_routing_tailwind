/**
 * Topic 1: Multiple independent variables
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t1-q1",
    "question": "What are the dimensions of the Design Matrix X for n samples and p independent predictors (with intercept)?",
    "answer": "n rows by (p + 1) columns.",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q2",
    "question": "What occupies the very first column of the Design Matrix X when an intercept b0 is included?",
    "answer": "A vector of all 1s.",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q3",
    "question": "Why shouldn't nominal strings like {North, South, East, West} be integer-encoded as {0, 1, 2, 3} for linear regression?",
    "answer": "Because integer codes imply fake arithmetic gaps (claiming West equals 3 × South).",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q4",
    "question": "How many dummy variables should represent a categorical column with k distinct levels in OLS?",
    "answer": "k - 1 binary indicators (one level acts as the reference baseline).",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q5",
    "question": "What is the 'Dummy Variable Trap'?",
    "answer": "Exact linear dependency occurring when all k one-hot dummy columns are included alongside an intercept column of 1s (since their row sum equals 1 everywhere).",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q6",
    "question": "Which level in k - 1 encoding is represented when every dummy flag equals 0?",
    "answer": "The omitted reference (baseline) category.",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q7",
    "question": "Can a regression feature column be created by squaring an existing variable (e.g. X₂ = X₁²)?",
    "answer": "Yes! Polynomial basis features keep the model linear in unknown weights β0, β1, β2.",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q8",
    "question": "What is an interaction term in Multiple Regression?",
    "answer": "A derived predictor equal to the product of two features (X₁ · X₂), allowing slopes to shift jointly.",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q9",
    "question": "Do independent variables need to share identical units (like all ₹ or all kg) for unregularized OLS?",
    "answer": "No — OLS adapts each coefficient b_j automatically to match its predictor's units, though scaling helps Ridge/Lasso and Gradient Descent.",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q10",
    "question": "What breaks if someone enters both Distance_in_km and Distance_in_metres as two columns in OLS?",
    "answer": "Distance_m = 1000 × Distance_km creates exact collinearity, making X^T X singular and parameters non-unique.",
    "level": "Basic"
  },
  {
    "id": "mlr-t1-q11",
    "question": "If you intentionally drop the intercept column (1s), can you keep all k dummy columns without falling into the Dummy Trap?",
    "answer": "Yes! Without the column of 1s, all k orthogonal indicators stay linearly independent — each dummy coefficient simply becomes that group's pure intercept.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q12",
    "question": "In ŷ = b0 + b1·Area + b2·Is_Metro + b3·(Area·Is_Metro), what do b2 and b3 alter visually?",
    "answer": "b2 shifts the baseline intercept for Metro flats; b3 changes the price-per-sq-ft slope specifically for Metro flats.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q13",
    "question": "How does standardization (z-scoring all predictors X_j) affect predicted values ŷ and R² in OLS?",
    "answer": "Predicted values ŷ, residuals e_i, SSE, and R² remain 100% invariant; only coefficient values rescale to standardized units.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q14",
    "question": "Why is Tree/Random-Forest label encoding fine while Linear Regression demands One-Hot Dummies?",
    "answer": "Trees split thresholds arbitrarily on numbers, whereas linear equations multiply weights linearly across the axis.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q15",
    "question": "When creating k - 1 dummies across train and test splits, what bug arises if `test` happens to contain a rare unseen category?",
    "answer": "Column mismatch or crash! Always fit category schemas (`OneHotEncoder(drop='first', handle_unknown=...)`) strictly on train structure.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q16",
    "question": "Does mean-centering two features BEFORE multiplying them into an interaction term X₁·X₂ help?",
    "answer": "Yes! Centering X₁ - x̄₁ and X₂ - x̄₂ dramatically reduces artificial collinearity between main effects and their product.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q17",
    "question": "If a model has 3 categorical variables with 4, 5, and 3 levels plus 2 numeric features (and intercept), how many columns are in X?",
    "answer": "1 (intercept) + 2 (numeric) + (4-1) + (5-1) + (3-1) = 1 + 2 + 3 + 4 + 2 = 12 columns.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q18",
    "question": "Can an interaction exist between two continuous variables (e.g., Fertilizer × Rainfall)?",
    "answer": "Yes! Positive coefficient implies extra fertilizer raises yield more strongly when rainfall is abundant.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q19",
    "question": "What happens to dummy coefficient b_j if you pick 'Salt Lake' as the reference category instead of 'Barrackpore'?",
    "answer": "Predictions and R² remain identical; intercept shifts to Salt Lake's baseline and every other dummy coefficient shifts relative to Salt Lake.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q20",
    "question": "Why should missing values inside X_j be imputed (plus missingness indicators if informative) rather than leaving NaNs?",
    "answer": "Even one NaN entry propagates across dot products X^T X, breaking normal equations.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t1-q21",
    "question": "Contrast Treatment (Dummy) coding against Sum (Effect/Deviation) coding {-1, 0, +1}.",
    "answer": "Treatment coding compares each group against one reference level; Sum coding sets intercept to the grand mean across groups so coefficients reflect deviations from overall mean.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t1-q22",
    "question": "Explain why Hierarchical Principle recommends retaining lower-order main effects X₁, X₂ whenever keeping interaction X₁·X₂.",
    "answer": "Dropping main effects forces both groups through an artificial shared intercept or origin unless domain physics strictly demands otherwise.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t1-q23",
    "question": "Why do Splines (piecewise linear/cubic basis knots) often beat global high-degree polynomials X^k inside MLR?",
    "answer": "Splines act locally between knot boundaries without wildly oscillating at edges (avoiding Runge phenomenon).",
    "level": "Advanced"
  },
  {
    "id": "mlr-t1-q24",
    "question": "In regularized Ridge Regression (X^T X + λI)^{-1} X^T y, does the Dummy Variable Trap strictly fail invertibility?",
    "answer": "Adding λI makes the matrix invertible numerically, yet keeps redundant all-k one-hot representations unnecessarily shrunk unless penalized symmetrically around the intercept.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t1-q25",
    "question": "If column space of X has rank r < p + 1, how does Moore-Penrose pseudoinverse X^+ behave?",
    "answer": "Selects the minimum Euclidean-norm parameter vector ||β||₂ solving least squares among infinite collinear solutions.",
    "level": "Advanced"
  }
];

export default questions;
