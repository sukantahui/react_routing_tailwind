/**
 * Topic 3: Feature coefficients
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "mlr-t3-q1",
    "question": "What is a partial regression coefficient b_j?",
    "answer": "The estimated change in Y associated with +1 unit in predictor X_j while holding every other feature in the model constant.",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q2",
    "question": "How does b_j in MLR differ from simple slope b1 in SLR?",
    "answer": "SLR b1 captures total association including shared overlap with omitted features; MLR b_j captures net association after subtracting overlap with remaining features.",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q3",
    "question": "Write the formula for standardized beta coefficient β*_j from raw b_j.",
    "answer": "β*_j = b_j · (s_{X_j} / s_Y).",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q4",
    "question": "Why is comparing raw magnitudes |b₁| vs |b₂| misleading when comparing Area (sq ft) and Bathrooms (count)?",
    "answer": "1 sq ft and 1 bathroom live on completely different numeric scales; unit changes shrink or bloat raw slopes inversely.",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q5",
    "question": "If Area is converted from sq ft to 100-sq-ft units inside MLR, what happens to its partial slope b₁ and standardized β*₁?",
    "answer": "Raw b₁ multiplies by 100, while standardized β*₁ and model R² remain completely untouched.",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q6",
    "question": "When do MLR partial coefficients equal their individual standalone SLR slopes identically?",
    "answer": "When all predictors are strictly uncorrelated (orthogonal, Cov(X_i, X_j) = 0 for i ≠ j).",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q7",
    "question": "What does β*_j = 0.78 tell an analyst cleanly?",
    "answer": "A +1 standard deviation increase in X_j (with other predictors held fixed) is associated with a +0.78 standard deviation rise in Y.",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q8",
    "question": "Can a predictor have a strong positive correlation with Y individually yet drop near b_j ≈ 0 inside MLR?",
    "answer": "Yes — whenever the predictor is merely an indirect proxy for another stronger driver already included in the model.",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q9",
    "question": "How many partial slopes exist in an MLR model with intercept b0 and 7 predictors?",
    "answer": "7 partial slopes (b₁ through b₇).",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q10",
    "question": "In Python, which attribute stores fitted feature coefficients after `LinearRegression().fit(X, y)`?",
    "answer": "`model.coef_` stores the array `[b1, b2, ..., bp]` while `model.intercept_` stores `b0`.",
    "level": "Basic"
  },
  {
    "id": "mlr-t3-q11",
    "question": "Explain the Frisch-Waugh-Lovell Theorem in 3 plain steps.",
    "answer": "Regress Y on all other X's (get residual y_tilde); regress X_j on all other X's (get residual x_j_tilde); then regress y_tilde on x_j_tilde to recover exact b_j!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q12",
    "question": "Why can adding a confounder X₂ cause feature X₁'s coefficient to flip sign cleanly from positive to negative?",
    "answer": "Positive omitted bias masked the true negative partial effect of X₁ when X₂ was missing (classic confounding / Simpson-style shift).",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q13",
    "question": "Examine Var(b_j) = σ² / [S_jj · (1 - R_j²)]. What happens to precision of b_j as overlap R_j² rises toward 1?",
    "answer": "Denominator shrinks toward 0, exploding Var(b_j) and SE(b_j) sharply!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q14",
    "question": "Why should you NOT interpret standardized β* across binary dummy variables {0, 1} carelessly?",
    "answer": "A '1 standard deviation shift in Is_Metro' mixes continuous SD scaling onto an arbitrary 0/1 group proportion; keep raw rupee difference for dummies!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q15",
    "question": "If you double every value in target Y (e.g., INR to 50-paisa units), what happens to all b0, b1..bp and standardized β*?",
    "answer": "Raw b0 and all b_j double, while unitless standardized β*_j and t-statistics remain completely invariant!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q16",
    "question": "Suppose Ice Cream Sales + Temperature predict Drowning jointly. Which coefficient stays positive and which drops near zero?",
    "answer": "Temperature keeps a positive partial coefficient while Ice Cream Sales collapses toward zero once heat is controlled!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q17",
    "question": "Can adding a completely unrelated feature X₃ slightly alter b₁ and b₂ in finite noisy samples?",
    "answer": "Yes — finite random samples almost always carry tiny accidental sample correlation r(X₁, X₃) ≠ 0, nudging slopes slightly.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q18",
    "question": "What happens to coefficient t-stat `t_j = b_j / SE(b_j)` if predictor X_j is multiplied by 1,000?",
    "answer": "Both b_j and SE(b_j) divide by 1,000, leaving the t-statistic and p-value completely unchanged!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q19",
    "question": "How does Elastic Net / Ridge shrinkage affect raw unscaled coefficients unevenly if predictors aren't z-scaled first?",
    "answer": "Penalties like λ·Σb_j² punish large-numeric slopes (e.g. Bathrooms) far more severely than tiny-numeric slopes (e.g. SqFt) unless features are scaled first!",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q20",
    "question": "What is a 'suppressor variable' in multiple regression?",
    "answer": "A variable correlated closely with irrelevant noise inside X₁ whose inclusion boosts b₁ magnitude and cleans R² by subtracting noise variance.",
    "level": "Intermediate"
  },
  {
    "id": "mlr-t3-q21",
    "question": "Express FWL analytically using projection annihilator matrix M_Z = I - Z(Z^T Z)^{-1} Z^T.",
    "answer": "b₁ = (x₁^T M_Z x₁)^{-1} (x₁^T M_Z y), isolating X₁ variation orthogonal to columns of Z.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t3-q22",
    "question": "Show how omitted-variable bias formula extends to vector form when true model is Y = X₁β₁ + X₂β₂ + ε and X₂ is dropped.",
    "answer": "E[β̂₁] = β₁ + (X₁^T X₁)^{-1} X₁^T X₂ · β₂.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t3-q23",
    "question": "Contrast Semi-Partial Correlation sr_j² against Partial R²_j.",
    "answer": "Semi-partial sr_j² = unique ΔR² drop when removing X_j relative to total TSS; Partial R²_j = ΔSSE / SSE_reduced relative to remaining unexplained error.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t3-q24",
    "question": "How do Shapley / LMG variance decompositions allocate R² fairly across correlated features?",
    "answer": "By averaging each predictor's incremental ΔR² contribution across all p! possible entry orderings.",
    "level": "Advanced"
  },
  {
    "id": "mlr-t3-q25",
    "question": "When computing gradient-based feature importance vs β*, why can highly collinear pairs divide importance arbitrarily?",
    "answer": "Any split along X₁ ≈ X₂ leaves hyperplane predictions nearly identical, allowing opposing weights +50 and -49.5 without hurting SSE.",
    "level": "Advanced"
  }
];

export default questions;
