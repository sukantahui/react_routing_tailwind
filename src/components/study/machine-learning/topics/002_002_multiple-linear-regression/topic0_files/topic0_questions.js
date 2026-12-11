/**
 * Topic 0: Concept of multiple regression
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t0-q1",
    "question": "What is Multiple Linear Regression?",
    "answer": "A supervised linear model predicting one continuous target Y from two or more independent predictors X₁, X₂, ..., X_p jointly.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q2",
    "question": "Geometrically, what shape replaces the 2D straight line when moving to 2 predictors (X₁, X₂)?",
    "answer": "A flat tilted 2D plane passing cleanly through 3D (X₁, X₂, Y) point space.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q3",
    "question": "If a dataset has 5 explanatory features plus intercept, how many weights are estimated?",
    "answer": "5 + 1 = 6 parameters (b0, b1, b2, b3, b4, b5).",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q4",
    "question": "State the key difference between Multiple Regression and Multivariate Regression.",
    "answer": "Multiple regression has multiple input features predicting ONE target Y; Multivariate regression models multiple target outputs Y₁, Y₂ together.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q5",
    "question": "How does denominator df for residual standard error s_e change from SLR to MLR?",
    "answer": "In SLR df = n - 2; in MLR with p features, df = n - p - 1.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q6",
    "question": "Does OLS still minimize Sum of Squared vertical residuals Σ(y_i - ŷ_i)² in MLR?",
    "answer": "Yes — exact same vertical squared error minimization criterion applies across all p features.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q7",
    "question": "Why is n > p + 1 strictly required to fit standard OLS without regularization?",
    "answer": "With fewer observations than unknown parameters (n <= p + 1), the normal system X^T X becomes singular (infinitely many zero-error fits!).",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q8",
    "question": "Give a realistic West Bengal example where 1-feature SLR struggles and MLR succeeds.",
    "answer": "Predicting Kolkata apartment price: using Area + Bedrooms + Metro Distance beats Area alone significantly.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q9",
    "question": "In Multiple Linear Regression, does adding an extra useful feature always shrink training SSE?",
    "answer": "Training SSE never increases when adding any feature (it shrinks or stays equal), though unseen test SSE can rise if the feature is pure noise.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q10",
    "question": "What does the phrase 'controlling for another variable' mean conceptually in MLR?",
    "answer": "Accounting for X₂ explicitly inside the equation so its influence doesn't contaminate residual noise or bias X₁'s partial slope.",
    "level": "Basic"
  },
  {
    "id": "mlr-t0-q11",
    "question": "Why can't you just run p separate Simple Linear Regressions and sum their predictions together?",
    "answer": "Because features correlate with each other — summing p simple slopes double-counts overlapping variance and explodes predictions!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q12",
    "question": "If X₁ and X₂ have zero correlation and zero overlap with each other (orthogonal predictors), what happens to MLR slopes vs SLR slopes?",
    "answer": "Uniquely when predictors are completely orthogonal, their MLR partial slopes match their individual SLR slopes identically!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q13",
    "question": "Why does overfitting risk emerge in MLR when p grows large relative to n?",
    "answer": "Extra parameters chase sample-specific noise quirks; at p = n - 1, any dataset achieves R² = 1.0 even on pure random numbers!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q14",
    "question": "How does MLR handle non-linear features like Area² or interactions like Area × Metro_Flag?",
    "answer": "Still strictly Linear Regression because all unknown weights β0, β1, β2 multiply features linearly!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q15",
    "question": "What happens to the geometric plane if predictor slope b₂ = 0 cleanly?",
    "answer": "The plane has zero tilt along the X₂ axis, collapsing back effectively to the Simple Linear Regression line along X₁.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q16",
    "question": "How do we measure overall statistical significance of ALL p slopes simultaneously in MLR?",
    "answer": "Via the global ANOVA F-test testing H0: β1 = β2 = ... = β_p = 0.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q17",
    "question": "Why must Adjusted R² replace plain R² when comparing an MLR model with 2 predictors against one with 6?",
    "answer": "Plain R² never drops when random variables are added, whereas Adjusted R² penalizes dividing SSE by shrinking (n - p - 1).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q18",
    "question": "Does MLR automatically assume features X₁, X₂ must be strictly uncorrelated?",
    "answer": "No — moderate feature correlation is completely valid! Only exact collinearity breaks matrix inversion, and extreme collinearity inflates variance.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q19",
    "question": "In MLR, can all predictors together look highly significant (huge F-stat, R²=0.95) even when every individual feature t-stat looks small?",
    "answer": "Yes! Classic symptom of strong multicollinearity where X₁ and X₂ carry redundant shared predictive signal.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q20",
    "question": "What minimum observations per predictor do statisticians generally advise as a baseline rule of thumb?",
    "answer": "At least 10 to 15 rows per estimated predictor (n >= 10p) for stable coefficient inference.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t0-q21",
    "question": "Express the geometric OLS projection H·y in Multiple Regression cleanly.",
    "answer": "Fitted vector ŷ projects y orthogonally onto the (p+1)-dimensional column space Col(X) = span{1, x₁, ..., x_p}.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t0-q22",
    "question": "Compute Trace(H) and rank of Hat matrix H for full-column-rank X of shape n × (p+1).",
    "answer": "Trace(H) = rank(X) = p + 1, matching degrees of freedom used by intercept + p features.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t0-q23",
    "question": "Explain Frisch-Waugh-Lovell Theorem conceptually for Multiple Regression.",
    "answer": "Partial slope b_j equals regressing Y (with other X's partialled out) onto residualized X_j (after removing linear dependence of other X's on X_j)!",
    "level": "Advanced"
  },
  {
    "id": "mlr-t0-q24",
    "question": "If p > n (more features than rows, e.g. genomics or wide feature engineering), why does closed-form (X^T X)^{-1} fail?",
    "answer": "Rank(X) <= n < p + 1 guarantees X^T X is singular/non-invertible, requiring Ridge/Lasso regularization or feature reduction.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t0-q25",
    "question": "State Gauss-Markov BLUE conditions directly for the vector estimator β̂ = (X^T X)^{-1} X^T y.",
    "answer": "Linearity Y = Xβ + ε, strict exogeneity E[ε|X]=0, full column rank(X) = p+1, and spherical errors Cov(ε|X) = σ²I.",
    "level": "Advanced"
  }
];

export default questions;
