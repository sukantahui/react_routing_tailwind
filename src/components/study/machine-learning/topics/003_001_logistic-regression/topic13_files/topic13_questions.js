/**
 * Topic 13: Practice Problems
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t13-q1",
    "question": "Drill 1: Compute p = σ(z) if z = 0.6·(6) + 0.05·(80) - 5.5.",
    "shortAnswer": "z = 3.6 + 4.0 - 5.5 = +2.1 -> p = 1/(1+e^-2.1) ≈ 0.8909.",
    "explanation": "Matches the Practice Sandbox default setting!",
    "hint": "Compute dot product carefully first.",
    "level": "Basic",
    "codeExample": "1.0 / (1.0 + math.exp(-(0.6*6 + 0.05*80 - 5.5)))"
  },
  {
    "id": "logreg-t13-q2",
    "question": "Drill 2: What is exact p if Log-Odds z = ln(9)?",
    "shortAnswer": "p = 9 / (9 + 1) = 0.90 (90%)!",
    "explanation": "Shortcut σ(ln(k)) = k / (k + 1).",
    "hint": "No calculator required!",
    "level": "Basic",
    "codeExample": "# Odds = 9 => p = 9/10 = 0.90"
  },
  {
    "id": "logreg-t13-q3",
    "question": "Drill 3: What is exact p if Log-Odds z = -ln(4)?",
    "shortAnswer": "Odds = 1/4 = 0.25 -> p = 1 / (1 + 4) = 0.20 (20%)!",
    "explanation": "Notice `-ln(4) = ln(1/4)` cleanly.",
    "hint": "Negating logit inverts odds.",
    "level": "Intermediate",
    "codeExample": "round(1.0 / (1.0 + math.exp(math.log(4))), 4)"
  },
  {
    "id": "logreg-t13-q4",
    "question": "Drill 4: A model has p = 0.25. What are its Odds and Log-Odds?",
    "shortAnswer": "Odds = 0.25 / 0.75 = 1/3 ≈ 0.333; Log-Odds = ln(1/3) = -ln(3) ≈ -1.0986.",
    "explanation": "1 success vs 3 failures.",
    "hint": "Complement = 0.75.",
    "level": "Basic",
    "codeExample": "math.log(0.25 / 0.75)"
  },
  {
    "id": "logreg-t13-q5",
    "question": "Drill 5: Starting at Odds = 2.0, feature x rises +1 with weight w = ln(3) ≈ 1.0986. Find new probability.",
    "shortAnswer": "New Odds = 2.0 × 3 = 6.0 -> p = 6 / (6 + 1) = 6/7 ≈ 0.8571.",
    "explanation": "Multiplicative odds shortcut bypasses Sigmoid exponentials cleanly!",
    "hint": "Multiply Odds by exp(w) = 3.",
    "level": "Intermediate",
    "codeExample": "round(6.0 / 7.0, 4)"
  },
  {
    "id": "logreg-t13-q6",
    "question": "Drill 6: Given boundary `2x₁ - 4x₂ + 8 = 0`, find both intercepts.",
    "shortAnswer": "x₁-intercept (set x₂=0): x₁ = -4; x₂-intercept (set x₁=0): x₂ = +2.",
    "explanation": "Connect (-4, 0) and (0, 2) cleanly on graph paper.",
    "hint": "Zero one coordinate at a time.",
    "level": "Basic",
    "codeExample": "# x1=-4 when x2=0 | x2=+2 when x1=0"
  },
  {
    "id": "logreg-t13-q7",
    "question": "Drill 7: Test point `(1, 1)` on `2x₁ - 4x₂ + 8 = 0`. Which class?",
    "shortAnswer": "z = 2(1) - 4(1) + 8 = +6 > 0 -> Class 1 (p ≈ 99.75%).",
    "explanation": "Check sign directly.",
    "hint": "Positive z => Class 1.",
    "level": "Basic",
    "codeExample": "# 2 - 4 + 8 = +6 > 0"
  },
  {
    "id": "logreg-t13-q8",
    "question": "Drill 8: Find average Binary Log-Loss over 2 points: (y=1, p=0.80) and (y=0, p=0.20).",
    "shortAnswer": "Loss = (-ln(0.8) - ln(0.8)) / 2 = -ln(0.8) ≈ +0.2231.",
    "explanation": "Symmetric errors pay equal loss!",
    "hint": "1 - 0.20 = 0.80.",
    "level": "Basic",
    "codeExample": "round(-math.log(0.80), 4)"
  },
  {
    "id": "logreg-t13-q9",
    "question": "Drill 9: Find average Log-Loss if 2 points are (y=1, p=0.50) and (y=0, p=0.10).",
    "shortAnswer": "Loss = (-ln(0.5) - ln(0.9)) / 2 = (0.6931 + 0.1054)/2 ≈ 0.3993.",
    "explanation": "Be careful: second point has y=0, so take -ln(1 - 0.10) = -ln(0.9)!",
    "hint": "Watch y=0 uses (1 - p)!",
    "level": "Intermediate",
    "codeExample": "round((-math.log(0.5) - math.log(0.9)) / 2, 4)"
  },
  {
    "id": "logreg-t13-q10",
    "question": "Drill 10: Perform 1 Gradient Descent step on 2 points: (x=2, y=1, p=0.7) and (x=-1, y=0, p=0.4), w=0.5, lr=1.0.",
    "shortAnswer": "grad_w = [(0.7-1)*2 + (0.4-0)*(-1)] / 2 = (-0.6 - 0.4)/2 = -0.5 -> w_new = 0.5 - 1.0*(-0.5) = +1.0!",
    "explanation": "Notice both samples push weight upward cleanly: positive x underestimated (0.7 < 1) and negative x overestimated (0.4 > 0)!",
    "hint": "Carefully track signs of (p - y) * x!",
    "level": "Advanced",
    "codeExample": "# w_new = 0.5 - (-0.5) = 1.0"
  },
  {
    "id": "logreg-t13-q11",
    "question": "Drill 11: For Confusion Matrix TP=40, FP=10, TN=35, FN=15, compute Accuracy, Precision, Recall, F1.",
    "shortAnswer": "Acc=75/100=75%; Prec=40/50=80%; Rec=40/55≈72.7%; F1=2(0.8)(0.727)/1.527≈76.2%.",
    "explanation": "Standard confusion tally drill.",
    "hint": "Prec uses predicted row sum; Rec uses actual positive sum.",
    "level": "Basic",
    "codeExample": "f1 = 2 * 40 / (2*40 + 10 + 15)"
  },
  {
    "id": "logreg-t13-q12",
    "question": "Drill 12: Same predictions — if threshold rises so 4 True Positives & 6 False Positives flip from 1->0, update Confusion Matrix.",
    "shortAnswer": "TP=36, FP=4, TN=41, FN=19 -> Precision jumps 40/50=80% -> 36/40=90%, while Recall drops 40/55=72.7% -> 36/55=65.5%!",
    "explanation": "Exact numeric confirmation of Precision–Recall push-pull.",
    "hint": "Row sums (Actual positives 55, Actual negatives 45) NEVER change!",
    "level": "Intermediate",
    "codeExample": "# Conservation law: TP+FN = 55 constant; FP+TN = 45 constant!"
  },
  {
    "id": "logreg-t13-q13",
    "question": "Drill 13: Solve x* for 80% confidence (p=0.80) in 1D model z = 2.0·x - 6.0.",
    "shortAnswer": "2x - 6 = ln(0.8/0.2) = ln(4) ≈ 1.386 -> x* = 7.386 / 2 ≈ 3.693.",
    "explanation": "Notice higher threshold requires larger x than 50% boundary x=3.0.",
    "hint": "Use ln(4) = 2 ln(2) ≈ 1.386.",
    "level": "Intermediate",
    "codeExample": "round((6.0 + math.log(4.0)) / 2.0, 3)"
  },
  {
    "id": "logreg-t13-q14",
    "question": "Drill 14: If Softmax logits are [1.0, 2.0, 1.0], compute all 3 probabilities (e^1 ≈ 2.718, e^2 ≈ 7.389).",
    "shortAnswer": "Sum = 2.718 + 7.389 + 2.718 = 12.825 -> Probs ≈ [0.212, 0.576, 0.212].",
    "explanation": "Verify sum = 1.000 and class 0 & 2 tie cleanly.",
    "hint": "Shift by max=2: [e^-1, 1, e^-1].",
    "level": "Intermediate",
    "codeExample": "s = math.exp(-1)+1+math.exp(-1); [math.exp(-1)/s, 1/s, math.exp(-1)/s]"
  },
  {
    "id": "logreg-t13-q15",
    "question": "Drill 15: Verify why doubling w & b to `[2w, 2b]` leaves τ=0.50 accuracy unchanged yet alters Log Loss.",
    "shortAnswer": "Because sign(2z) == sign(z) preserves hard 0/1 flips, whereas probabilities sharpen exponentially toward 0/1, altering Log-Loss sharply!",
    "explanation": "Can make confident mistakes pay MUCH steeper Log Loss!",
    "hint": "Boundary unchanged; confidence steepened.",
    "level": "Advanced",
    "codeExample": "# Check p(z) vs p(2z) on an outlier mistake!"
  },
  {
    "id": "logreg-t13-q16",
    "question": "Drill 16: Compute L2 penalty term `(λ / (2N)) * sum(w_j^2)` for w=[2.0, -3.0], b=4.0, λ=0.4, N=10.",
    "shortAnswer": "Penalty = (0.4 / 20) * (4 + 9) = 0.02 × 13 = 0.26 (ignore b=4.0!).",
    "explanation": "Watch: do NOT add 4.0^2 = 16!",
    "hint": "Bias excluded from L2 penalty.",
    "level": "Intermediate",
    "codeExample": "(0.4 / 20.0) * (2.0**2 + (-3.0)**2)"
  },
  {
    "id": "logreg-t13-q17",
    "question": "Drill 17: Find perpendicular distance from `(5, 3)` to `3x₁ + 4x₂ - 17 = 0`.",
    "shortAnswer": "z = 15 + 12 - 17 = +10; ||w|| = sqrt(3²+4²) = 5 -> Distance = 10 / 5 = 2.0 units.",
    "explanation": "3-4-5 Pythagorean triple!",
    "hint": "Signed margin = z / norm(w).",
    "level": "Intermediate",
    "codeExample": "(3*5 + 4*3 - 17) / math.hypot(3, 4)"
  },
  {
    "id": "logreg-t13-q18",
    "question": "Drill 18: What happens if a solver throws `math.log(p)` domain error during training?",
    "shortAnswer": "Either p underflowed to exact 0.0 (needs `max(p, 1e-15)`) or exploding gradient pushed z extreme.",
    "explanation": "Clamp predicted probabilities strictly away from 0 and 1.",
    "hint": "Epsilon clamp solves log domain errors permanently.",
    "level": "Basic",
    "codeExample": "p = min(max(p, 1e-15), 1 - 1e-15)"
  },
  {
    "id": "logreg-t13-q19",
    "question": "Drill 19: In cost formula τ* = Cost(FP)/(Cost(FP)+Cost(FN)), if FN costs 9× as much as FP, find τ*.",
    "shortAnswer": "τ* = 1 / (1 + 9) = 0.10 (10%)!",
    "explanation": "Flag anything scoring >= 10% risk.",
    "hint": "Ratio simplification shortcut.",
    "level": "Basic",
    "codeExample": "1.0 / (1.0 + 9.0)"
  },
  {
    "id": "logreg-t13-q20",
    "question": "Drill 20: Convert scikit-learn `coef_ = [[0.4, -0.2]]` and `intercept_ = [-1.0]` into raw math formula.",
    "shortAnswer": "P(Y=1) = 1 / (1 + exp(-(0.4*x₁ - 0.2*x₂ - 1.0))).",
    "explanation": "Exact reconstruction from sklearn attributes.",
    "hint": "Dot product + intercept inside negated exp().",
    "level": "Basic",
    "codeExample": "# coef_[0][0]*x1 + coef_[0][1]*x2 + intercept_[0]"
  },
  {
    "id": "logreg-t13-q21",
    "question": "Drill 21: Why must `train_test_split(..., stratify=y)` run BEFORE `StandardScaler.fit(X_train)`?",
    "shortAnswer": "Stratification prevents skewed splits AND fitting scaler strictly after split prevents test mean/variance leakage.",
    "explanation": "Correct chronological pipeline order.",
    "hint": "Split BEFORE scaling always!",
    "level": "Basic",
    "codeExample": "# Step 1: Split | Step 2: Fit Scaler on Train Only"
  },
  {
    "id": "logreg-t13-q22",
    "question": "Drill 22: Check Sigmoid derivative when model outputs p = 0.10 vs p = 0.50.",
    "shortAnswer": "At p=0.10: 0.1×0.9 = 0.09; At p=0.50: 0.5×0.5 = 0.25 (2.78× steeper slope!).",
    "explanation": "Confirms middle zone transitions fastest.",
    "hint": "Multiply p * (1 - p).",
    "level": "Basic",
    "codeExample": "# 0.09 vs 0.25"
  },
  {
    "id": "logreg-t13-q23",
    "question": "Drill 23: Why can't you evaluate a Classifier purely via R² score?",
    "shortAnswer": "R² measures variance proportion around continuous numeric mean; discrete labels demand Log-Loss, Accuracy, Precision, Recall, F1, AUC.",
    "explanation": "Match evaluation metrics cleanly to task type.",
    "hint": "Continuous R² != Classification F1/AUC.",
    "level": "Basic",
    "codeExample": "# Use confusion matrix & AUC for classifiers"
  },
  {
    "id": "logreg-t13-q24",
    "question": "Drill 24: In python check: Does `z = -1.5, w = +0.5` imply Positive Class at x = 0?",
    "shortAnswer": "Check x=0 -> z depends purely on bias b! Without b known, x=0 gives b; if z_at_point = -1.5 < 0 -> Class 0.",
    "explanation": "Always separate bias b from sample logit z carefully.",
    "hint": "Don't confuse intercept b with sample evaluation z!",
    "level": "Basic",
    "codeExample": "# Distinguish z(x) from intercept b = z(0)"
  },
  {
    "id": "logreg-t13-q25",
    "question": "Drill 25: Ready check — write a 4-line pure Python Logistic inference function from memory.",
    "shortAnswer": "def pred(x, w, b, tau=0.5): z = sum(wi*xi for wi,xi in zip(w,x))+b; return 1 if 1/(1+math.exp(-z)) >= tau else 0.",
    "explanation": "Clean, concise, and mathematically complete!",
    "hint": "You now own Logistic Regression end-to-end.",
    "level": "Basic",
    "codeExample": "pred = lambda x, w, b, t=0.5: int(1/(1+math.exp(-(sum(a*c for a,c in zip(w,x))+b))) >= t)"
  }
];

export default questions;
