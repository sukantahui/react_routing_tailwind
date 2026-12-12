/**
 * Topic 5: Probability output
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t5-q1",
    "question": "Distinguish between Probability and Odds cleanly.",
    "shortAnswer": "Probability is p = favorable / total; Odds is p / (1-p) = favorable / unfavorable.",
    "explanation": "For 3 wins and 1 loss: Probability = 3/4 = 0.75, while Odds = 3/1 = 3.0.",
    "hint": "Total outcomes vs opposite outcomes in denominator.",
    "level": "Basic",
    "codeExample": "odds = p / (1.0 - p)"
  },
  {
    "id": "logreg-t5-q2",
    "question": "What range do Odds span compared to Probability?",
    "shortAnswer": "Probability spans (0, 1); Odds spans (0, +∞).",
    "explanation": "Even though Odds removes the upper ceiling of 1, Odds remain bounded below by 0 until logarithm is applied.",
    "hint": "Odds cannot go negative.",
    "level": "Basic",
    "codeExample": "# p in (0,1) -> Odds in (0, inf)"
  },
  {
    "id": "logreg-t5-q3",
    "question": "Why take the natural logarithm of Odds to define the Logit?",
    "shortAnswer": "Logarithm maps (0, +∞) symmetrically onto (-∞, +∞), matching unbounded linear scores z.",
    "explanation": "Odds < 1 turn negative; Odds = 1 turns 0; Odds > 1 turns positive.",
    "hint": "Symmetric scale around 0 at p=0.5!",
    "level": "Intermediate",
    "codeExample": "logit = math.log(p / (1.0 - p))"
  },
  {
    "id": "logreg-t5-q4",
    "question": "If p = 0.50, what are the Odds and Log-Odds?",
    "shortAnswer": "Odds = 1.0 (1:1); Log-Odds = ln(1) = 0.0.",
    "explanation": "Every classification cutoff at 50% equals zero log-odds.",
    "hint": "ln(1) = 0.",
    "level": "Basic",
    "codeExample": "# p=0.5 => Odds=1.0, z=0.0"
  },
  {
    "id": "logreg-t5-q5",
    "question": "Convert Odds = 4.0 back to Probability p.",
    "shortAnswer": "p = 4 / (4 + 1) = 4/5 = 0.80.",
    "explanation": "Whenever Odds = k, probability equals k / (k + 1) cleanly.",
    "hint": "4 wins out of 4+1=5 trials.",
    "level": "Basic",
    "codeExample": "p = odds / (1.0 + odds)"
  },
  {
    "id": "logreg-t5-q6",
    "question": "What does `exp(w_j)` tell us about feature x_j?",
    "shortAnswer": "The Odds Ratio: how many times positive Odds multiply per +1 unit rise in x_j.",
    "explanation": "If w_j > 0, exp(w_j) > 1 (raises odds); if w_j < 0, exp(w_j) < 1 (shrinks odds).",
    "hint": "Addition in log-space equals multiplication in odds-space!",
    "level": "Intermediate",
    "codeExample": "odds_ratio = math.exp(w_j)"
  },
  {
    "id": "logreg-t5-q7",
    "question": "If w_hours = +0.693, what happens to Odds of passing when study hours rise by 1?",
    "shortAnswer": "Odds approximately double (e^0.693 ≈ 2.00×).",
    "explanation": "Notice probability does NOT double (say 0.80 cannot become 1.60!); the Odds double instead!",
    "hint": "ln(2) ≈ 0.693!",
    "level": "Intermediate",
    "codeExample": "assert round(math.exp(0.6931), 2) == 2.0"
  },
  {
    "id": "logreg-t5-q8",
    "question": "If w_complaints = +0.0, what is its Odds Ratio?",
    "shortAnswer": "e^0 = 1.00 (no change in odds regardless of complaints).",
    "explanation": "Multiplying odds by 1.0 leaves probability completely untouched.",
    "hint": "Odds ratio = 1 means neutral predictor.",
    "level": "Basic",
    "codeExample": "# exp(0) = 1.0"
  },
  {
    "id": "logreg-t5-q9",
    "question": "Why does adding +0.5 to weight w not add +0.5 directly to probability?",
    "shortAnswer": "Because Sigmoid compresses increases near 0 and 1 smoothly.",
    "explanation": "Moving z from 0 -> +1 shifts p by +0.231, whereas moving z from 3 -> 4 shifts p by only +0.029!",
    "hint": "Marginal probability change depends on current position!",
    "level": "Advanced",
    "codeExample": "# Largest probability shift happens near p = 0.5"
  },
  {
    "id": "logreg-t5-q10",
    "question": "What does `.predict_proba(X)` output in scikit-learn for binary Logistic Regression?",
    "shortAnswer": "A 2D array of shape (n_samples, 2) containing [P(Y=0|X), P(Y=1|X)] per row.",
    "explanation": "Columns correspond cleanly to `model.classes_` order.",
    "hint": "Slice `[:, 1]` for Positive Class probabilities.",
    "level": "Basic",
    "codeExample": "probs_class1 = model.predict_proba(X)[:, 1]"
  },
  {
    "id": "logreg-t5-q11",
    "question": "Why is `.predict_proba()` vital for medical and credit pipelines?",
    "shortAnswer": "Different risk bands (0.45–0.55 vs >0.90) demand human review vs auto-decisioning.",
    "explanation": "A binary 0/1 flag hides whether the classifier was barely leaning 51% or 99% certain.",
    "hint": "Preserves actionable confidence margin.",
    "level": "Basic",
    "codeExample": "# Route 0.40 <= p <= 0.65 to manual underwriter review"
  },
  {
    "id": "logreg-t5-q12",
    "question": "What makes Logistic Regression naturally well-calibrated compared to Naive Bayes?",
    "shortAnswer": "Minimizing proper scoring Log-Loss forces predicted probabilities toward true empirical class rates.",
    "explanation": "Naive Bayes feature-independence errors often push probabilities excessively near 0.001 or 0.999.",
    "hint": "Naive Bayes ranks well yet skews exact confidence values.",
    "level": "Advanced",
    "codeExample": "# Log-loss is a strictly proper scoring rule for calibration"
  },
  {
    "id": "logreg-t5-q13",
    "question": "What is Brier Score?",
    "shortAnswer": "Mean Squared Error between predicted probability p_i and true binary label y_i ∈ {0, 1}.",
    "explanation": "Lower Brier Score measures sharper AND better calibrated probabilistic predictions (0.25 for blind 0.5 guessing).",
    "hint": "Probability MSE evaluation check.",
    "level": "Intermediate",
    "codeExample": "brier = sum((p - y)**2 for p, y in zip(probs, y_true)) / len(y_true)"
  },
  {
    "id": "logreg-t5-q14",
    "question": "Check symmetry: If p = 0.25 gives Logit = -1.099, what Logit does p = 0.75 give?",
    "shortAnswer": "+1.099 (exact opposite sign!).",
    "explanation": "Because replacing p with (1-p) inverts the ratio inside ln(), flipping its sign cleanly.",
    "hint": "Log(1/3) = -Log(3).",
    "level": "Intermediate",
    "codeExample": "assert round(math.log(0.25/0.75) + math.log(0.75/0.25), 10) == 0.0"
  },
  {
    "id": "logreg-t5-q15",
    "question": "What happens to Probability & Odds if Log-Odds z increases by +2.3026?",
    "shortAnswer": "Odds increase 10-fold (e^2.3026 ≈ 10.0×).",
    "explanation": "Useful mental math: +2.3 logit ≈ 10× odds multiplier!",
    "hint": "ln(10) ≈ 2.3026.",
    "level": "Advanced",
    "codeExample": "# exp(2.302585) == 10.0"
  },
  {
    "id": "logreg-t5-q16",
    "question": "Why should you never feed raw Logit `z` to a threshold named `tau = 0.75` expecting 75% cutoff?",
    "shortAnswer": "Because z = 0.75 corresponds to p = σ(0.75) ≈ 67.9%, NOT 75%!",
    "explanation": "Always check whether API `.decision_function()` returned raw z vs `.predict_proba()` returned p.",
    "hint": "Scikit-learn `decision_function` returns z; `predict_proba` returns p!",
    "level": "Intermediate",
    "codeExample": "# z=0.75 -> p=0.679; p=0.75 -> z=ln(3)=1.099"
  },
  {
    "id": "logreg-t5-q17",
    "question": "Explain `predict_log_proba()` in scikit-learn.",
    "shortAnswer": "Returns natural logarithms ln(P(Y=c|X)) directly for numerical precision when multiplying priors/probabilities.",
    "explanation": "Avoids underflow on tiny extreme probabilities.",
    "hint": "Returns log probabilities directly.",
    "level": "Intermediate",
    "codeExample": "log_p = model.predict_log_proba(X)"
  },
  {
    "id": "logreg-t5-q18",
    "question": "In Chandan Pukur retail store churn analysis, customer A has p=0.60 and B has p=0.95. How should retention discounts differ?",
    "shortAnswer": "Target Customer B with higher retention offer since churn risk is near-certain while A sits borderline.",
    "explanation": "Soft probability output turns one model into tiered budget allocation.",
    "hint": "Rank retention budget by p_churn.",
    "level": "Basic",
    "codeExample": "# Prioritize offers where p >= 0.75 first"
  },
  {
    "id": "logreg-t5-q19",
    "question": "Can `.predict_proba()` ever output exact 0.0000 in floating-point IEEE 754?",
    "shortAnswer": "Mathematically σ(z) > 0 always, though for extreme z < -37 in float64 it rounds to 0.0 in Python.",
    "explanation": "Guard logarithms with `clip(p, 1e-15, 1-1e-15)` so log-loss never throws ValueError.",
    "hint": "Underflow happens near exp(-745).",
    "level": "Intermediate",
    "codeExample": "p_safe = max(1e-15, min(1 - 1e-15, p))"
  },
  {
    "id": "logreg-t5-q20",
    "question": "What is a Reliability Diagram (Calibration Curve)?",
    "shortAnswer": "Plot comparing mean predicted probability in each bin against actual fraction of positives observed.",
    "explanation": "Perfect calibration hugs the diagonal y = x line.",
    "hint": "If bin avg is 0.70, ~70% should actually be Class 1.",
    "level": "Advanced",
    "codeExample": "# Check calibration bins [0-0.2, 0.2-0.4, ..., 0.8-1.0]"
  },
  {
    "id": "logreg-t5-q21",
    "question": "If Odds Ratio of feature x is 0.50 (w = -0.693), what does +1 unit of x do?",
    "shortAnswer": "Halves (cuts by 50%) the odds of Positive Class 1.",
    "explanation": "Useful when weight is negative: Odds Ratio < 1 reduces relative risk.",
    "hint": "Odds_new = 0.5 * Odds_old.",
    "level": "Intermediate",
    "codeExample": "# exp(-0.6931) = 0.50 -> odds cut in half"
  },
  {
    "id": "logreg-t5-q22",
    "question": "Why do standardized features give comparable Odds Ratios across units?",
    "shortAnswer": "With `StandardScaler`, exp(w_j) measures the odds jump per +1 standard deviation across every feature fairly.",
    "explanation": "Otherwise comparing +₹1 Salary against +1 Year Age distorts magnitude visually.",
    "hint": "Compare 1 SD jumps apples-to-apples.",
    "level": "Intermediate",
    "codeExample": "# Scaled w compares 1 std-dev effect uniformly"
  },
  {
    "id": "logreg-t5-q23",
    "question": "Compute p if Baseline p=0.50 (Odds=1) and +2 units of x have w=+0.55 each.",
    "shortAnswer": "New logit = 0 + 1.10 = +1.10 -> Odds = e^1.10 ≈ 3.00 -> p = 3/(3+1) = 0.75!",
    "explanation": "Linear additions in z translate right into clean probability updates.",
    "hint": "Add to z cleanly, then squash via Sigmoid.",
    "level": "Intermediate",
    "codeExample": "p = 1.0 / (1.0 + math.exp(-(0 + 2 * 0.55)))"
  },
  {
    "id": "logreg-t5-q24",
    "question": "Does thresholding probabilities change ROC-AUC?",
    "shortAnswer": "No — ROC-AUC evaluates probability ranking across all possible cutoffs simultaneously!",
    "explanation": "Only hard labels, Accuracy, Precision, and Recall depend on threshold τ.",
    "hint": "AUC tests ranking quality of p itself.",
    "level": "Intermediate",
    "codeExample": "# AUC measures ranking over raw probabilities p"
  },
  {
    "id": "logreg-t5-q25",
    "question": "Key recap: Write the exact three-step bridge from linear features to `.predict_proba()[:, 1]`.",
    "shortAnswer": "Compute linear log-odds z = w·x+b -> exponentiate to Odds e^z -> divide Odds/(1+Odds) = σ(z).",
    "explanation": "Proves Algebraically that e^z / (1+e^z) equals σ(z) directly!",
    "hint": "Linear -> Odds -> Probability.",
    "level": "Basic",
    "codeExample": "odds = math.exp(z); p = odds / (1.0 + odds)"
  }
];

export default questions;
