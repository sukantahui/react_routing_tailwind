const questions = [
  {
    "id": "mlr-t13-q1",
    "level": "Basic",
    "question": "What geometric object does Multiple Linear Regression fit when p = 2 predictors (X₁, X₂) predict continuous Y?",
    "answer": "A flat 2D plane in 3D space — Moving from 1 predictor (line) to 2 predictors (plane) generalizes cleanly to hyperplanes for p >= 3."
  },
  {
    "id": "mlr-t13-q2",
    "level": "Basic",
    "question": "How does 'Multiple Regression' differ from 'Multivariate Regression'?",
    "answer": "Multiple Regression predicts ONE Y from MANY X's; Multivariate predicts MULTIPLE Y targets together — Count specifies inputs ('Multiple X's') vs outputs ('Multivariate Y's')."
  },
  {
    "id": "mlr-t13-q3",
    "level": "Basic",
    "question": "If you fit an MLR model with p = 6 predictors plus intercept b0, how many parameters are estimated?",
    "answer": "7 parameters (b0 plus b1..b6) — Every feature gets one partial weight plus one shared intercept b0."
  },
  {
    "id": "mlr-t13-q4",
    "level": "Basic",
    "question": "In MLR residual variance s_e² = SSE / df, what does df equal for n observations and p features?",
    "answer": "n - p - 1 — Fitting (p + 1) linear parameters leaves (n - p - 1) error degrees of freedom."
  },
  {
    "id": "mlr-t13-q5",
    "level": "Basic",
    "question": "What strictly happens if n <= p + 1 (fewer observations than unknown parameters)?",
    "answer": "OLS normal matrix X^T X becomes singular with zero degrees of freedom for error — At n <= p + 1 you can interpolate points infinitely or hit singular X^T X."
  },
  {
    "id": "mlr-t13-q6",
    "level": "Intermediate",
    "question": "Why shouldn't you run 3 separate SLR models (Y~X₁, Y~X₂, Y~X₃) and average their outputs instead of fitting MLR?",
    "answer": "Separate SLRs ignore correlation among predictors, double-counting shared explanatory credit — Only joint MLR strips overlapping correlation cleanly via partial coefficients."
  },
  {
    "id": "mlr-t13-q7",
    "level": "Intermediate",
    "question": "When does adding a true companion driver X₂ reduce RMSE relative to SLR on X₁ alone?",
    "answer": "When X₂ explains structured variance previously dumped into residual error ε — Pulling unmeasured systematic factors out of ε directly tightens plane predictions."
  },
  {
    "id": "mlr-t13-q8",
    "level": "Intermediate",
    "question": "If predictor slopes happen to remain IDENTICAL whether entered together in MLR or separately in SLR, what holds among all X_j?",
    "answer": "Predictors are mutually orthogonal (sample correlation r(X_i, X_j) = 0 for all i ≠ j) — Exact predictor orthogonality eliminates credit overlap completely."
  },
  {
    "id": "mlr-t13-q9",
    "level": "Advanced",
    "question": "Express the geometric projection meaning of ŷ = H·y in MLR with p predictors:",
    "answer": "Orthogonal projection of target vector y onto the (p+1)-dimensional column space Col(X) — Hat matrix H maps y orthogonally onto span{1, x₁, ..., x_p}, minimizing Euclidean distance ||y - ŷ||₂."
  },
  {
    "id": "mlr-t13-q10",
    "level": "Advanced",
    "question": "When p > n (wide data with more columns than rows), why does standard unregularized OLS fail cleanly?",
    "answer": "Rank(X) <= n < p + 1 guarantees X^T X is rank-deficient and non-invertible, requiring Ridge/Lasso or feature selection — Underdetermined systems possess infinite zero-error hyperplanes unless regularized."
  },
  {
    "id": "mlr-t13-q11",
    "level": "Basic",
    "question": "What are the dimensions of Design Matrix X for n = 80 flats with 5 numeric predictors + intercept?",
    "answer": "80 × 6 — n rows by (p + 1) columns including the leading column of 1s."
  },
  {
    "id": "mlr-t13-q12",
    "level": "Basic",
    "question": "Why must a nominal 3-city column {Kolkata, Howrah, Durgapur} NOT be coded as {0, 1, 2} inside OLS?",
    "answer": "Integer coding imposes fake proportional order claiming Durgapur is 2 × Howrah — Nominal zones require binary {0, 1} dummy flags shifting zone offsets independently."
  },
  {
    "id": "mlr-t13-q13",
    "level": "Basic",
    "question": "How many binary dummy columns represent a k-level categorical variable when Design Matrix X contains an intercept column of 1s?",
    "answer": "k - 1 — Omitting 1 reference category avoids the Dummy Variable Trap."
  },
  {
    "id": "mlr-t13-q14",
    "level": "Basic",
    "question": "What triggers the 'Dummy Variable Trap'?",
    "answer": "Keeping ALL k one-hot dummy columns alongside an intercept of 1s so D₁ + ... + D_k = 1 everywhere — Exact linear dependence between the dummy sum and constant column 1 makes X^T X singular."
  },
  {
    "id": "mlr-t13-q15",
    "level": "Intermediate",
    "question": "What does an interaction variable X₃ = X₁ · Is_SaltLake accomplish inside Price = b0 + b1·X₁ + b2·Is_SaltLake + b3·X₃?",
    "answer": "Lets price-per-sq-ft slope shift from b1 (baseline) to (b1 + b3) inside Salt Lake — Interaction slopes allow predictor rates to differ across subgroups rather than forcing parallel planes."
  },
  {
    "id": "mlr-t13-q16",
    "level": "Intermediate",
    "question": "A dataset contains 2 continuous features + 1 Season column (4 levels) + 1 Zone column (5 levels). How many columns appear in full-rank Design Matrix X with intercept?",
    "answer": "10 columns: 1 (int) + 2 (cont) + 3 (Season) + 4 (Zone) — 1 + 2 + (4 - 1) + (5 - 1) = 10 columns."
  },
  {
    "id": "mlr-t13-q17",
    "level": "Intermediate",
    "question": "What breaks immediately if you enter BOTH `Salary_INR` and `Salary_Lakhs` (= Salary_INR / 100,000) as two features X₁, X₂?",
    "answer": "Exact collinearity makes det(X^T X) = 0 (infinite VIF) — Exact scalar multiples are linearly dependent."
  },
  {
    "id": "mlr-t13-q18",
    "level": "Intermediate",
    "question": "Can polynomial column X₁² stay inside Multiple Linear Regression safely?",
    "answer": "Yes — regression stays strictly linear in unknown weights (b0, b1, b2) — Linearity refers strictly to parameters β, not non-linear input transforms."
  },
  {
    "id": "mlr-t13-q19",
    "level": "Advanced",
    "question": "Why does centering predictors (X_j - x̄_j) BEFORE forming polynomial X_j² or interaction X₁·X₂ dramatically help conditioning?",
    "answer": "Removes artificial structural collinearity between raw linear variables and their products/squares — Leaves predictions and R² invariant while diagonalizing quadratic/interaction blocks cleanly."
  },
  {
    "id": "mlr-t13-q20",
    "level": "Advanced",
    "question": "In Sum/Effect coding {-1, 0, +1} instead of Treatment {0, 1} dummies, what does intercept b0 represent?",
    "answer": "Grand unweighted mean across all category tiers rather than one single reference tier — Effect coding centers categorical contrasts around the overall grand average."
  },
  {
    "id": "mlr-t13-q21",
    "level": "Basic",
    "question": "Write the matrix Normal Equations determining OLS parameters b:",
    "answer": "(X^T X) · b = X^T y — Setting gradient -2 X^T (y - Xb) = 0 produces (X^T X) b = X^T y."
  },
  {
    "id": "mlr-t13-q22",
    "level": "Basic",
    "question": "Given fitted plane ŷ = 4 + 2·x₁ + 5·x₂ with x̄₁ = 3 and x̄₂ = 6, find sample target mean ȳ:",
    "answer": "40 — Hyperplane crosses centroid: ȳ = 4 + 2(3) + 5(6) = 4 + 6 + 30 = 40."
  },
  {
    "id": "mlr-t13-q23",
    "level": "Basic",
    "question": "What does residual orthogonality X^T e = 0 imply about each feature X_j and residual vector e?",
    "answer": "Σe_i = 0 AND Σ(x_{ij} · e_i) = 0 for every predictor column j — Residuals correlate zero with column 1 and every included predictor column."
  },
  {
    "id": "mlr-t13-q24",
    "level": "Basic",
    "question": "If Design Matrix X has shape 200 × 9, what dimensions does Gram Matrix (X^T X) have?",
    "answer": "9 × 9 — (9 × 200) @ (200 × 9) = 9 × 9 symmetric square matrix."
  },
  {
    "id": "mlr-t13-q25",
    "level": "Intermediate",
    "question": "Prove quickly why ŷ^T e = 0 in every OLS fit:",
    "answer": "ŷ^T e = (Xb)^T e = b^T (X^T e) = b^T · 0 = 0 — Fitted vector lies inside Col(X), orthogonal to residual space e."
  }
];
export default questions;
