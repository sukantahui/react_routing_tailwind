/**
 * Topic 5: Posterior probability
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t5-q1",
    "question": "What distinguishes an unnormalized Naive Bayes score from a true Posterior Probability?",
    "shortAnswer": "Unnormalized scores omit dividing by evidence P(X) and do NOT sum to 1.0; normalized posteriors divide by Σ U_j and sum to 1.0.",
    "explanation": "Normalization converts arbitrary magnitudes into percentages.",
    "hint": "Check if scores sum to 1!",
    "level": "Basic",
    "codeExample": "probs = [u / sum(scores) for u in scores]"
  },
  {
    "id": "nb-t5-q2",
    "question": "Why does floating-point underflow strike raw Naive Bayes on text articles?",
    "shortAnswer": "Multiplying hundreds of 0.001 token probabilities drops below ~2.2e-308 and truncates cleanly to exact 0.0.",
    "explanation": "Then 0.0 / 0.0 returns NaN.",
    "hint": "10^-308 double limit!",
    "level": "Basic",
    "codeExample": "(0.005)**200 == 0.0 # underflow"
  },
  {
    "id": "nb-t5-q3",
    "question": "How do logarithms stop underflow?",
    "shortAnswer": "Natural log maps products into addition: `log(a·b) = log(a) + log(b)`, keeping magnitudes nicely bounded.",
    "explanation": "Sum stays well within standard float precision.",
    "hint": "Products become sums!",
    "level": "Basic",
    "codeExample": "score += math.log(p)"
  },
  {
    "id": "nb-t5-q4",
    "question": "Prove why adding logs preserves the exact same winning class (`argmax`).",
    "shortAnswer": "Natural logarithm ln(u) is strictly monotonically increasing on u > 0, so a > b ⇔ ln(a) > ln(b).",
    "explanation": "Order never flips.",
    "hint": "Monotonic transformation.",
    "level": "Intermediate",
    "codeExample": "# argmax_k U_k == argmax_k ln(U_k)"
  },
  {
    "id": "nb-t5-q5",
    "question": "Write out the Log-Sum-Exp shifting step cleanly.",
    "shortAnswer": "Let m = max(L). Compute `exp(L_k − m)` for each class, then divide each by their sum.",
    "explanation": "Prevents both exp(-900)=0 and exp(+900)=inf.",
    "hint": "Shift max peak to 0!",
    "level": "Intermediate",
    "codeExample": "m = max(L); e = [math.exp(x - m) for x in L]"
  },
  {
    "id": "nb-t5-q6",
    "question": "Why does shifting log-scores by constant `-m` leave final probabilities mathematically unchanged?",
    "shortAnswer": "Subtracting m in log space multiplies every exp(L_k) by the SAME constant factor `exp(-m)`, which cancels in numerator and denominator.",
    "explanation": "exp(L_k - m) = exp(-m)·exp(L_k).",
    "hint": "Common factor cancels in fraction!",
    "level": "Advanced",
    "codeExample": "# c*a / (c*a + c*b) == a / (a + b)"
  },
  {
    "id": "nb-t5-q7",
    "question": "How does Scikit-learn expose raw log-posteriors vs normalized probabilities?",
    "shortAnswer": "`.predict_log_proba(X)` returns `ln P(C_k|X)`; `.predict_proba(X)` returns normalized `P(C_k|X)`.",
    "explanation": "`.predict(X)` calls `argmax` on joint log likelihoods directly.",
    "hint": "Check `predict_log_proba`!",
    "level": "Intermediate",
    "codeExample": "clf.predict_proba(X)"
  },
  {
    "id": "nb-t5-q8",
    "question": "Normalize unnormalized class scores `[0.02, 0.03, 0.05]`.",
    "shortAnswer": "Sum = 0.10 -> `[0.20, 0.30, 0.50]` (20%, 30%, 50%).",
    "explanation": "Divide every entry by 0.10.",
    "hint": "Sum is 0.10.",
    "level": "Basic",
    "codeExample": "[x / 0.10 for x in [0.02, 0.03, 0.05]]"
  },
  {
    "id": "nb-t5-q9",
    "question": "Why are Naive Bayes `.predict_proba()` outputs often called 'poorly calibrated' on correlated text?",
    "shortAnswer": "Correlated words count repeatedly, pushing probabilities artificially close to 0.0 or 1.0 even when actual accuracy is 85%.",
    "explanation": "Isotonic or Platt Calibration (`CalibratedClassifierCV`) fixes calibration.",
    "hint": "Good rank, overconfident scale!",
    "level": "Intermediate",
    "codeExample": "CalibratedClassifierCV(MultinomialNB(), method='isotonic')"
  },
  {
    "id": "nb-t5-q10",
    "question": "When can `argmax` give a prediction yet `predict_proba` still be needed?",
    "shortAnswer": "When ROC-AUC curves, Brier score, probability ranking, or cost-sensitive custom thresholds are required.",
    "explanation": "Healthcare never triggers surgery at blind 0.50 if FN is fatal.",
    "hint": "Metrics & asymmetric costs!",
    "level": "Intermediate",
    "codeExample": "roc_auc_score(y_true, clf.predict_proba(X)[:, 1])"
  },
  {
    "id": "nb-t5-q11",
    "question": "Compute binary P(C1|X) directly if L1 - L0 = 0.",
    "shortAnswer": "σ(0) = 1 / (1 + exp(0)) = 0.50 (exact 50/50 tie!).",
    "explanation": "Equal log-scores imply equal posteriors.",
    "hint": "Equal scores -> 50%.",
    "level": "Basic",
    "codeExample": "1 / (1 + math.exp(0))"
  },
  {
    "id": "nb-t5-q12",
    "question": "If `L(Spam) = -12.0` and `L(Ham) = -15.0`, which class wins and why?",
    "shortAnswer": "Spam wins because `-12.0 > -15.0` (closer to 0 means `exp(3) ≈ 20.1×` higher likelihood!).",
    "explanation": "Watch negative number comparisons carefully!",
    "hint": "Remember `-12 > -15`!",
    "level": "Basic",
    "codeExample": "-12.0 > -15.0 # True"
  },
  {
    "id": "nb-t5-q13",
    "question": "What happens if someone runs `math.log(0)` on an unsmoothed unseen word?",
    "shortAnswer": "Raises `ValueError: math domain error` (or `-inf` in NumPy) crashing normalization.",
    "explanation": "Always keep smoothing α > 0 before taking logs.",
    "hint": "ln(0) is -infinity!",
    "level": "Basic",
    "codeExample": "# Prevent log(0) with Laplace alpha >= 1e-10"
  },
  {
    "id": "nb-t5-q14",
    "question": "How do you convert two-class Naive Bayes log-ratio directly to Sigmoid probability?",
    "shortAnswer": "P(C_1 | X) = 1 / (1 + exp(−(L_1 − L_0))).",
    "explanation": "Exact logistic link connecting generative NB to discriminative LogReg.",
    "hint": "Difference of log scores inside Sigmoid!",
    "level": "Advanced",
    "codeExample": "1 / (1 + math.exp(-(l1 - l0)))"
  },
  {
    "id": "nb-t5-q15",
    "question": "In Python `scipy.special.logsumexp`, why is it standard in ML libraries?",
    "shortAnswer": "Vectorized numerically stable C-implementation avoiding loops and NaN overflows.",
    "explanation": "Used underneath sklearn's `_joint_log_likelihood`.",
    "hint": "Sklearn uses `logsumexp` internally.",
    "level": "Intermediate",
    "codeExample": "from scipy.special import logsumexp"
  },
  {
    "id": "nb-t5-q16",
    "question": "What happens to P(C_k | X) if evidence P(X) is computed inaccurately in a heuristic?",
    "shortAnswer": "If numerator proportions stay intact, normalizing by Σ U_j automatically recovers true P(X) under the Naive model!",
    "explanation": "Self-normalizing denominator.",
    "hint": "U_1 + U_2 IS P(X)!",
    "level": "Intermediate",
    "codeExample": "p_x = sum(unnormalized_scores)"
  },
  {
    "id": "nb-t5-q17",
    "question": "Suppose Spam has U_Spam=0.002 and Ham has U_Ham=0.008. What is the Posterior Odds ratio?",
    "shortAnswer": "0.002 / 0.008 = 1 : 4 (P(Spam|X)=20%, P(Ham|X)=80%).",
    "explanation": "Odds remain invariant whether normalized or unnormalized.",
    "hint": "Ratio drops denominator P(X).",
    "level": "Basic",
    "codeExample": "0.002 / (0.002 + 0.008) == 0.20"
  },
  {
    "id": "nb-t5-q18",
    "question": "Why should a threshold τ NOT simply stay at 0.50 when Fraud loss = ₹50,000 vs alert check cost = ₹10?",
    "shortAnswer": "Expected cost minimization prefers flagging even when P(Fraud|X) > 10/50000 = 0.0002 (way below 0.5)!",
    "explanation": "Decision theory pairs Bayes posteriors with cost matrices.",
    "hint": "Expected loss decision boundary!",
    "level": "Advanced",
    "codeExample": "# Predict Fraud if P(Fraud|x) > FP_cost / (FP_cost + FN_cost)"
  },
  {
    "id": "nb-t5-q19",
    "question": "How does `ComplementNB` compute scores differently?",
    "shortAnswer": "Computes probability of NOT belonging to class C and subtracts/minimizes that score—making multi-class text calibration stronger.",
    "explanation": "Replaces direct per-class positive counts with complement normalization.",
    "hint": "Minimization of complement weight.",
    "level": "Advanced",
    "codeExample": "ComplementNB()"
  },
  {
    "id": "nb-t5-q20",
    "question": "If a 3-class Naive Bayes predicts `[0.34, 0.33, 0.33]`, how confident is the model?",
    "shortAnswer": "Very low confidence—nearly uniform 1/3 uncertainty across all three labels.",
    "explanation": "Human review or abstention makes sense here.",
    "hint": "Close to 1/K tie.",
    "level": "Basic",
    "codeExample": "max(probs) < 0.40 # uncertain"
  },
  {
    "id": "nb-t5-q21",
    "question": "What is Brier Score when judging Posterior probability quality?",
    "shortAnswer": "Mean squared error `(1/N) Σ (p_i − y_i)²` evaluating exact probability calibration, not just binary hit rate.",
    "explanation": "Lower Brier score signals honest calibrated posteriors.",
    "hint": "Measures probability calibration error.",
    "level": "Intermediate",
    "codeExample": "brier_score_loss(y_true, probs[:, 1])"
  },
  {
    "id": "nb-t5-q22",
    "question": "Why shouldn't you compare raw unnormalized scores across TWO DIFFERENT documents?",
    "shortAnswer": "Longer documents multiply MORE small probabilities, making raw scores tiny for BOTH classes simultaneously!",
    "explanation": "Only compare classes WITHIN the same query, or normalize via Log-Sum-Exp first.",
    "hint": "Raw magnitude shrinks with document length.",
    "level": "Intermediate",
    "codeExample": "# Always normalize within single query first!"
  },
  {
    "id": "nb-t5-q23",
    "question": "True or False: In Sklearn, `clf._joint_log_likelihood(X)` skips dividing by P(X).",
    "shortAnswer": "True — internal joint log-likelihood sums `log_prior + log_likelihood`, which `.predict()` passes straight to `argmax`.",
    "explanation": "Division happens only inside `predict_proba` / `predict_log_proba`.",
    "hint": "Avoids unnecessary exp() during plain classification.",
    "level": "Advanced",
    "codeExample": "np.argmax(jll, axis=1)"
  },
  {
    "id": "nb-t5-q24",
    "question": "What guarantees that Σ_k P(C_k | X) = 1.000 after Log-Sum-Exp?",
    "shortAnswer": "Dividing every shifted exponential by the exact sum of all shifted exponentials.",
    "explanation": "Identical algebraic structure to Softmax!",
    "hint": "Log-Sum-Exp normalization IS Softmax over log scores!",
    "level": "Intermediate",
    "codeExample": "softmax(log_scores)"
  },
  {
    "id": "nb-t5-q25",
    "question": "Tie Topics 3, 4, and 5 together in one single equation.",
    "shortAnswer": "Posterior P(C_k|X) = [Prior P(C_k) · Likelihood ∏P(x_i|C_k)] / Evidence Σ_j [Prior_j · Likelihood_j].",
    "explanation": "The unified engine powering Topic 6 workflow.",
    "hint": "Complete Naive Bayes inference equation.",
    "level": "Basic",
    "codeExample": "P(C|X) = normalize(prior * prod(likelihoods))"
  }
];

export default questions;
