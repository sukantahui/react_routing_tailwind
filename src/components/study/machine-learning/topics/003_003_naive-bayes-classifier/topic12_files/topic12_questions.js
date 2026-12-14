/**
 * Topic 12: Numerical Exercises
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t12-q1",
    "question": "Compute exact Bayes posterior when P(H)=0.04, P(E|H)=0.85, P(E|¬H)=0.05.",
    "shortAnswer": "(0.04×0.85) / (0.04×0.85 + 0.96×0.05) = 0.034 / (0.034 + 0.048) = 0.034 / 0.082 ≈ 41.46%.",
    "explanation": "Classic rare base-rate update.",
    "hint": "34 / 82.",
    "level": "Basic",
    "codeExample": "0.034 / (0.034 + 0.048)"
  },
  {
    "id": "nb-t12-q2",
    "question": "Given unnormalized scores `U(C1)=0.0024, U(C2)=0.0012, U(C3)=0.0004`, compute exact normalized posteriors.",
    "shortAnswer": "Sum = 0.0040 -> `[0.60, 0.30, 0.10]` (60%, 30%, 10%).",
    "explanation": "Divide every score cleanly by 0.0040.",
    "hint": "24:12:4 = 6:3:1.",
    "level": "Basic",
    "codeExample": "[x/0.004 for x in [0.0024,0.0012,0.0004]]"
  },
  {
    "id": "nb-t12-q3",
    "question": "Which score wins between `L_1 = -112.4` and `L_2 = -108.9`?",
    "shortAnswer": "`L_2 = -108.9` wins (`exp(3.5) ≈ 33.1×` higher probability than `L_1`)!",
    "explanation": "Less negative logarithm represents larger probability.",
    "hint": "Compare -108.9 > -112.4.",
    "level": "Basic",
    "codeExample": "-108.9 > -112.4"
  },
  {
    "id": "nb-t12-q4",
    "question": "In Drill 3 (`Text Laplace`), given N_A=12 words, |V|=8, α=1, c_A(data)=3, c_A(bayes)=1, compute P(data, bayes | A).",
    "shortAnswer": "(4/20) × (2/20) = 0.20 × 0.10 = 0.020.",
    "explanation": "Denominator = 12 + 8 = 20.",
    "hint": "4/20 × 2/20.",
    "level": "Intermediate",
    "codeExample": "(4/20) * (2/20)"
  },
  {
    "id": "nb-t12-q5",
    "question": "Compute smoothed `P(Outlook=Rain | No)` if Rain appears 2 times out of 5 No rows, K_Outlook=3, α=0.5.",
    "shortAnswer": "(2 + 0.5) / (5 + 0.5 × 3) = 2.5 / 6.5 = 5 / 13 ≈ 0.3846.",
    "explanation": "Lidstone α=0.5 generalizes +α numerator and +α·K_i denominator.",
    "hint": "2.5 / 6.5.",
    "level": "Intermediate",
    "codeExample": "2.5 / 6.5"
  },
  {
    "id": "nb-t12-q6",
    "question": "Why did `Height=6.0 ft, Weight=130 lbs` predict `Female` cleanly in Drill 4 despite `Height=6.0` leaning Male?",
    "shortAnswer": "At Weight=130 lbs, Female variance (`558.3`) sits only 2.5 lbs from mean `132.5`, while Male `176.25 ± 11.1` sits over 4 SDs away (`exp(-8.7)` penalty)!",
    "explanation": "Extreme deviation in one Gaussian dimension overrides moderate tilt in another.",
    "hint": "Check z-score squared in Weight!",
    "level": "Advanced",
    "codeExample": "# Weight z-score for Male = (130-176.25)/11.09 = -4.17!"
  },
  {
    "id": "nb-t12-q7",
    "question": "If `U(Spam) = 0` and `U(Ham) = 0` due to missing smoothing (`α = 0`), what numeric error follows?",
    "shortAnswer": "`ZeroDivisionError` (`0.0 / 0.0` -> `NaN` in NumPy/Python normalization).",
    "explanation": "Fatal crash preventable only by smoothing + log-sum-exp.",
    "hint": "0 / (0 + 0)!",
    "level": "Basic",
    "codeExample": "# 0.0 / 0.0 = NaN crash"
  },
  {
    "id": "nb-t12-q8",
    "question": "Verify whether `(9/14) × (2/9) × (4/9) × (6/9) × (6/9)` in Drill 2 simplifies cleanly as an exact fraction.",
    "shortAnswer": "Yes: `(1/7) × (4/9) × (2/3) × (2/3) = 16 / 567 ≈ 0.028219`.",
    "explanation": "Fraction simplification preserves full precision.",
    "hint": "6/9 = 2/3!",
    "level": "Intermediate",
    "codeExample": "16 / 567"
  },
  {
    "id": "nb-t12-q9",
    "question": "Compute exact fraction for U_No in Drill 2: `(5/14) × (3/5) × (2/5) × (1/5) × (2/5)`.",
    "shortAnswer": "`5` cancels `5` -> `(3×2×1×2) / (14×125) = 12 / 1750 = 6 / 875 ≈ 0.006857`.",
    "explanation": "Clean exact rational arithmetic.",
    "hint": "14 × 125 = 1750.",
    "level": "Intermediate",
    "codeExample": "6 / 875"
  },
  {
    "id": "nb-t12-q10",
    "question": "Normalize Drill 2 exact answers (`0.028219` vs `0.006857`).",
    "shortAnswer": "Sum = 0.035076 -> Yes = 80.45%, No = 19.55% (Buy Computer = Yes).",
    "explanation": "Yes wins by more than 4:1.",
    "hint": "0.028219 / 0.035076.",
    "level": "Intermediate",
    "codeExample": "0.028219 / (0.028219 + 0.006857)"
  },
  {
    "id": "nb-t12-q11",
    "question": "Evaluate Gaussian PDF peak at `x = μ` when `σ² = 2/π`.",
    "shortAnswer": "`1 / √(2π · 2/π) = 1 / √4 = 0.50` exact!",
    "explanation": "Notice `π` cancels out neatly when testing Gaussian hand questions.",
    "hint": "2π × (2/π) = 4!",
    "level": "Intermediate",
    "codeExample": "1 / math.sqrt(4) == 0.5"
  },
  {
    "id": "nb-t12-q12",
    "question": "What is Posterior Odds when P(C1|X) = 0.75 vs P(C0|X) = 0.25?",
    "shortAnswer": "0.75 / 0.25 = 3.0 (3 : 1 odds, equivalently log-odds = +ln(3) ≈ +1.099).",
    "explanation": "Converts effortlessly between odds, probabilities, and log-odds.",
    "hint": "p / (1-p).",
    "level": "Basic",
    "codeExample": "0.75 / 0.25 == 3.0"
  },
  {
    "id": "nb-t12-q13",
    "question": "Given Prior Odds = 1:4 (`P(Spam)=0.2`) and Likelihood Ratio = 12× (`P(x|Spam)/P(x|Ham)=12`), find Posterior Odds & P(Spam|x).",
    "shortAnswer": "Post Odds = (1/4) × 12 = 3.0 -> P(Spam|x) = 3 / (3+1) = 75%!",
    "explanation": "Odds form skips P(E) denominator completely!",
    "hint": "Posterior = Odds / (1 + Odds)!",
    "level": "Intermediate",
    "codeExample": "3 / (3 + 1) == 0.75"
  },
  {
    "id": "nb-t12-q14",
    "question": "If a 3-class Naive Bayes gives Log Scores `[-5.0, -5.0, -5.0]`, compute normalized posteriors.",
    "shortAnswer": "Equal log scores shift to `[0, 0, 0]` -> `[1/3, 1/3, 1/3]` (33.33% each).",
    "explanation": "Zero bias between ties.",
    "hint": "exp(0)=1 -> 1/3 each.",
    "level": "Basic",
    "codeExample": "[1/3, 1/3, 1/3]"
  },
  {
    "id": "nb-t12-q15",
    "question": "Why does `BernoulliNB` require checking `V - len(doc_words)` absent tokens in numerical exercises?",
    "shortAnswer": "Every vocab word NOT in the document adds a `(1 − P(w=1 | Class))` factor in Bernoulli Naive Bayes.",
    "explanation": "Crucial contrast with MultinomialNB where absent words are ignored!",
    "hint": "Remember `(1 - p)` on every missing vocab token!",
    "level": "Intermediate",
    "codeExample": "# Bernoulli uses ALL |V| columns per query!"
  },
  {
    "id": "nb-t12-q16",
    "question": "Suppose Vocab V={A, B, C}, P(w=1|Yes)=[0.6, 0.2, 0.4]. Compute Bernoulli likelihood for query doc containing ONLY `{A}`.",
    "shortAnswer": "`0.6 × (1 − 0.2) × (1 − 0.4) = 0.6 × 0.8 × 0.6 = 0.288`.",
    "explanation": "Multiplies presence of A with absences of B and C.",
    "hint": "Include `(1-0.2)` and `(1-0.4)`!",
    "level": "Intermediate",
    "codeExample": "0.6 * 0.8 * 0.6 == 0.288"
  },
  {
    "id": "nb-t12-q17",
    "question": "Notice the difference: compute Multinomial likelihood on that same doc `{A}` if Multinomial P(A|Yes)=0.5.",
    "shortAnswer": "Simply `0.5`—B and C are NOT multiplied at all in MultinomialNB!",
    "explanation": "Only words present in the query participate in MultinomialNB.",
    "hint": "Multinomial ignores absent words!",
    "level": "Intermediate",
    "codeExample": "# Multinomial score uses present tokens only"
  },
  {
    "id": "nb-t12-q18",
    "question": "In Drill 5 (`Spam=-42.0, Ham=-44.2, Promo=-45.0`), calculate `exp(-45.0 - (-42.0))`.",
    "shortAnswer": "`exp(-3.0) ≈ 0.04979`.",
    "explanation": "Sum of shifted exps = `1 + exp(-2.2) + exp(-3.0) = 1 + 0.1108 + 0.0498 = 1.1606`.",
    "hint": "Shift relative to max = -42.0.",
    "level": "Intermediate",
    "codeExample": "math.exp(-3.0)"
  },
  {
    "id": "nb-t12-q19",
    "question": "How do you sanity-check `GaussianNB` sample variance `σ²` quickly for `[10, 12, 14]`?",
    "shortAnswer": "Mean `12`; deviations `[-2, 0, +2]` -> squared sum `8` -> `ddof=0` gives `8/3 ≈ 2.67` (`ddof=1` gives `8/2 = 4.0`).",
    "explanation": "Notice `σ` (~1.63 to 2.0) must match rough average distance from 12.",
    "hint": "Standard deviation sits around typical deviation magnitude!",
    "level": "Basic",
    "codeExample": "8/3, 8/2"
  },
  {
    "id": "nb-t12-q20",
    "question": "What happens to a Laplace-smoothed probability `(0 + α)/(N_c + α·K_i)` as `α -> 0` vs `α -> ∞`?",
    "shortAnswer": "`α -> 0` recovers raw unsmoothed frequency (`0`); `α -> ∞` collapses toward pure uniform `1 / K_i`.",
    "explanation": "Useful boundary check for conceptual MCQs.",
    "hint": "Limits at 0 and infinity!",
    "level": "Intermediate",
    "codeExample": "# 0 -> raw MLE | inf -> uniform 1/K"
  },
  {
    "id": "nb-t12-q21",
    "question": "Calculate Prior Odds if training has 180 Pass and 60 Fail rows.",
    "shortAnswer": "P(Pass)=0.75, P(Fail)=0.25 -> Prior Odds(Pass:Fail) = 3 : 1.",
    "explanation": "180 / 60 = 3.",
    "hint": "Direct ratio of class counts!",
    "level": "Basic",
    "codeExample": "180 / 60 == 3.0"
  },
  {
    "id": "nb-t12-q22",
    "question": "If a single categorical column has K=4 categories, how many smoothed probabilities sum to 1.000 inside Class 1?",
    "shortAnswer": "All 4 smoothed probabilities: `Σ_{v=1..4} (count(v,C1) + α) / (N_C1 + 4α) = (N_C1 + 4α)/(N_C1 + 4α) = 1.0`.",
    "explanation": "Always verifies denominator formula cleanly.",
    "hint": "Numerator adds `4α` across 4 categories!",
    "level": "Basic",
    "codeExample": "# Exact algebra cancellation"
  },
  {
    "id": "nb-t12-q23",
    "question": "When multiplying 3 probabilities `0.2 × 0.3 × 0.5` by hand, why keep fractions `(1/5)(3/10)(1/2) = 3/100 = 0.03`?",
    "shortAnswer": "Exact fraction products avoid decimal drift when subsequent normalization divides out clean factors.",
    "explanation": "Speeds up timed exam work.",
    "hint": "Keep rational numerators/denominators!",
    "level": "Basic",
    "codeExample": "0.2 * 0.3 * 0.5 == 0.03"
  },
  {
    "id": "nb-t12-q24",
    "question": "Compare error when someone skips normalization: predicts argmax correctly? Calibration score correct?",
    "shortAnswer": "Argmax class label is STILL 100% correct, while `.predict_proba()` percentage and Log-Loss calibration fail!",
    "explanation": "P(X) preserves order cleanly.",
    "hint": "Classification order vs probability calibration.",
    "level": "Intermediate",
    "codeExample": "# argmax(U) == argmax(P)"
  },
  {
    "id": "nb-t12-q25",
    "question": "How do you use Topic 13 Master Quiz most effectively after completing Topics 0–12?",
    "shortAnswer": "Attempt 25- or 50-question focus sessions first without notes, study explanations of every missed scenario, then aim for 70%+ Master Certificate!",
    "explanation": "Integrates probability intuition, Laplace formulas, variants, and numerical derivations.",
    "hint": "Read every explanation carefully!",
    "level": "Basic",
    "codeExample": "# Launch Topic 13 Master Quiz!"
  }
];

export default questions;
