/**
 * Topic 12: Practice Problems
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t12-q1",
    "question": "What is a Partial F-test used for in Multiple Linear Regression?",
    "answer": "To test jointly whether adding q extra predictor columns (or interaction terms) reduces SSE significantly compared to a simpler reduced model.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q2",
    "question": "Write the Partial F-test formula comparing Reduced vs Full models differing by q features.",
    "answer": "F = [ (SSE_red - SSE_full) / q ] / [ SSE_full / (n - p_full - 1) ].",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q3",
    "question": "Why is `Fuel ~ Empty_Weight + Cargo_Weight + Total_Weight` mathematically singular?",
    "answer": "Because Total_Weight = Empty_Weight + Cargo_Weight exactly everywhere (perfect linear dependency).",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q4",
    "question": "Why didn't scikit-learn crash on `Total = A + B` during `.fit()`, and why is that dangerous?",
    "answer": "SVD computes a minimum-norm pseudoinverse silently, letting misleading arbitrary weights slip past unnoticed without throwing an error.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q5",
    "question": "Which 5 checks make up a solid MLR debugging audit?",
    "answer": "Design rank/dummies, predictor VIFs, Residuals vs Fitted plot, Adjusted R²/BIC parsimony, and Held-out Test RMSE/leverage check.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q6",
    "question": "How does centering continuous features BEFORE computing X₁·X₂ help debug interaction regressions?",
    "answer": "Slashes artificial collinearity between main effects X₁, X₂ and product X₁·X₂ while preserving exact predictions.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q7",
    "question": "If q = 1 (adding just 1 feature), how does Partial F relate to that feature's t-statistic?",
    "answer": "Partial F equals t² identically.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q8",
    "question": "What clue inside `Residuals vs X₁` suggests adding X₁² cleanly fixes curved fit?",
    "answer": "A clear parabolic U-shape or inverted-U curve across X₁.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q9",
    "question": "Why must test set evaluation NEVER guide repeated feature trial-and-error?",
    "answer": "Tuning subsets directly on test points leaks test information; hold out a validation split or run K-Fold CV, touching test ONCE at the end.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q10",
    "question": "When does keeping 2 features beat keeping 8 features on small n = 25?",
    "answer": "Whenever the 6 extra columns add tiny sample luck while inflating estimation variance and hurting unseen test RMSE.",
    "level": "Basic"
  },
  {
    "id": "mlr-t12-q11",
    "question": "If SSE drops from 200 (p=3) to 180 (p=6) across n=27 observations, compute Partial F_{3, 20}.",
    "answer": "F = [(200 - 180)/3] / [180/(27 - 6 - 1)] = (20/3) / (180/20) = 6.67 / 9.0 = 0.74 (NOT worth keeping!).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q12",
    "question": "Notice F = 0.74 < 1 above! What happens to Adjusted R² when adding those 3 features?",
    "answer": "Since Partial F < 1, Adjusted R² strictly DROPS — confirming those 3 predictors harmed model quality!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q13",
    "question": "Why should main effects X₁ and X₂ generally stay inside a model when keeping interaction X₁·X₂?",
    "answer": "Follows the Hierarchical Principle: omitting main effects imposes unnatural intercept/slope assumptions unless physics requires zero origin terms.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q14",
    "question": "How can an engineer test whether a straight additive plane misses non-linear synergy without fitting arbitrary degree-5 polynomials?",
    "answer": "Test ONE interaction `X₁·X₂` or low-order quadratic `X₁²` via Partial F and CV RMSE first.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q15",
    "question": "Suppose an apartment dataset splits cleanly into Barrackpore and Salt Lake with DIFFERENT price-per-sq-ft slopes. How do you model this in one equation?",
    "answer": "Price = b0 + b1·Area + b2·Is_SaltLake + b3·(Area × Is_SaltLake).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q16",
    "question": "When comparing 2 non-nested models (say `Y ~ X₁ + X₂` vs `Y ~ Z₁ + Z₂`), why can't you use a Partial F-test?",
    "answer": "Partial F requires one model to be a strict subset ('nested') of the other; for non-nested comparisons use AIC, BIC, Adjusted R², or Test RMSE.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q17",
    "question": "Why is running `PCA` on predictors dangerous if done solely without checking target relationships?",
    "answer": "Top variance components among X's do not always carry strongest predictive alignment with Y (though PCR still solves collinearity cleanly).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q18",
    "question": "In a live pipeline, why should `NaN` handling distinguish numeric columns vs categorical dummies cleanly?",
    "answer": "Numeric missingness uses training median (optionally + missing indicator), while missing categorical strings map cleanly to an explicit `'Missing'` or unknown category handling.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q19",
    "question": "What happens to Condition Number and GD convergence if one feature uses milligrams and another uses tonnes?",
    "answer": "Condition number shoots up hugely until features are z-standardized via training mean & SD.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q20",
    "question": "If a model shows strong Train R² = 0.94 yet terrible Test RMSE on next month's cohort, name two root causes to inspect.",
    "answer": "(1) Overfitting too many noisy features for small n, OR (2) Concept drift / Hidden Extrapolation into shifted covariate ranges.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t12-q21",
    "question": "Express exact PRESS / Hat-matrix LOOCV formula for quick out-of-sample subset ranking in MLR.",
    "answer": "PRESS = Σ_{i=1..n} [ e_i / (1 - h_ii) ]² computes exact Leave-One-Out error across all n rows in O(np²) without n separate refits!",
    "level": "Advanced"
  },
  {
    "id": "mlr-t12-q22",
    "question": "Explain White's Heteroscedasticity-Consistent (HC3) standard errors when residual fan spread cannot be eliminated cleanly.",
    "answer": "Computes sandwich estimator (X^T X)^{-1} [Σ e_i²/(1-h_ii)² x_i x_i^T] (X^T X)^{-1} yielding valid inference without constant σ².",
    "level": "Advanced"
  },
  {
    "id": "mlr-t12-q23",
    "question": "Contrast Partial F-test vs Likelihood Ratio Test (LRT) under Gaussian OLS errors.",
    "answer": "2·(ll_full - ll_red) = n·ln(SSE_red / SSE_full), asymptotically converging directly to q·F under large n.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t12-q24",
    "question": "When p > n cleanly, compare Minimum-Norm OLS Interpolation ('Benign Overfitting') vs explicit Ridge shrinkage.",
    "answer": "Minimum-norm interpolator hits zero train error cleanly on structured low-rank signal plus sparse noise, yet explicit tuned Ridge usually outperforms cleanly under general noise.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t12-q25",
    "question": "Show algebraically how centering X before polynomial expansion leaves predicted ŷ_new identical while diagonalizing X^T X.",
    "answer": "Polynomial span{1, X, X²} equals span{1, (X-x̄), (X-x̄)²} identically — changing basis vectors preserves column space Col(X) and projection ŷ = H·y completely!",
    "level": "Advanced"
  }
];

export default questions;
