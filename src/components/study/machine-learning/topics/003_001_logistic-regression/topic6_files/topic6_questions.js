/**
 * Topic 6: Classification threshold
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t6-q1",
    "question": "What does the classification threshold τ do?",
    "shortAnswer": "Converts continuous probabilities p ∈ (0, 1) into hard discrete labels {0, 1}.",
    "explanation": "Predicts 1 whenever p >= τ, and 0 otherwise.",
    "hint": "Gatekeeper cutoff on probability output.",
    "level": "Basic",
    "codeExample": "y_hat = 1 if prob >= tau else 0"
  },
  {
    "id": "logreg-t6-q2",
    "question": "What threshold does scikit-learn `.predict()` apply by default in binary Logistic Regression?",
    "shortAnswer": "τ = 0.50.",
    "explanation": "Equivalently checks whether raw logit decision score z >= 0.0.",
    "hint": "Halfway point on probability gauge.",
    "level": "Basic",
    "codeExample": "# model.predict(X) == (model.predict_proba(X)[:,1] >= 0.5).astype(int)"
  },
  {
    "id": "logreg-t6-q3",
    "question": "Does changing threshold τ require retraining the Logistic Regression model?",
    "shortAnswer": "No! Weights (w, b) remain completely unchanged; only post-inference cutoff changes.",
    "explanation": "You train once, obtain `.predict_proba()`, and sweep τ in milliseconds.",
    "hint": "Post-processing decision parameter, not training parameter.",
    "level": "Basic",
    "codeExample": "# Fit once -> sweep tau from 0.1 to 0.9 on probs!"
  },
  {
    "id": "logreg-t6-q4",
    "question": "How does lowering τ (say 0.50 -> 0.30) affect TP, FP, FN, and Recall?",
    "shortAnswer": "Increases TP and FP, reduces FN, and boosts Recall.",
    "explanation": "More samples cross the lower threshold into Predicted=1.",
    "hint": "Catch more actual positives, tolerate extra alarms.",
    "level": "Intermediate",
    "codeExample": "recall_030 >= recall_050  # Monotonic in threshold!"
  },
  {
    "id": "logreg-t6-q5",
    "question": "How does raising τ (say 0.50 -> 0.80) affect Precision and Recall?",
    "shortAnswer": "Usually improves Precision (purer alerts) while reducing Recall (more misses).",
    "explanation": "Only very confident candidates pass the strict 80% hurdle.",
    "hint": "Strict filter raises purity, shrinks coverage.",
    "level": "Intermediate",
    "codeExample": "# Strict gate: fewer FPs, higher Precision"
  },
  {
    "id": "logreg-t6-q6",
    "question": "Give a domain where low threshold (e.g. τ=0.25) is essential.",
    "shortAnswer": "Disease screening (Cancer, Dengue) or critical Fraud detection.",
    "explanation": "Missing a true positive (False Negative) can be fatal or catastrophically expensive compared to a quick re-test.",
    "hint": "Err on the side of caution.",
    "level": "Basic",
    "codeExample": "# High-Recall medical screening threshold"
  },
  {
    "id": "logreg-t6-q7",
    "question": "Give a domain where high threshold (e.g. τ=0.80) is essential.",
    "shortAnswer": "Spam auto-deletion or autonomous bad-customer blacklisting.",
    "explanation": "False Positives alienate real customers or delete vital job/bank emails.",
    "hint": "Don't block without overwhelming certainty.",
    "level": "Basic",
    "codeExample": "# High-Precision spam quarantine threshold"
  },
  {
    "id": "logreg-t6-q8",
    "question": "State the Bayesian cost-optimal threshold formula.",
    "shortAnswer": "τ* = Cost(FP) / (Cost(FP) + Cost(FN)).",
    "explanation": "Balances expected cost of positive prediction p·Cost(FN) against (1-p)·Cost(FP) cleanly.",
    "hint": "Derived from minimizing expected Rupee loss!",
    "level": "Advanced",
    "codeExample": "tau_opt = cost_fp / (cost_fp + cost_fn)"
  },
  {
    "id": "logreg-t6-q9",
    "question": "Check formula symmetry: What does τ* equal when Cost(FP) == Cost(FN)?",
    "shortAnswer": "τ* = C / (C + C) = 0.50 cleanly!",
    "explanation": "Explains mathematically why 0.50 is optimal ONLY under equal error costs and calibrated probabilities.",
    "hint": "Symmetric costs justify default 0.50!",
    "level": "Intermediate",
    "codeExample": "assert 100 / (100 + 100) == 0.50"
  },
  {
    "id": "logreg-t6-q10",
    "question": "If τ = 0.75, what is the corresponding threshold on raw linear score z?",
    "shortAnswer": "z_cutoff = ln(0.75 / 0.25) = ln(3) ≈ +1.0986.",
    "explanation": "Shifting probability threshold shifts the hyperplane parallel without rotating w.",
    "hint": "Applies logit() directly to τ!",
    "level": "Intermediate",
    "codeExample": "z_cutoff = math.log(0.75 / (1 - 0.75))"
  },
  {
    "id": "logreg-t6-q11",
    "question": "If a dataset has 0 predicted probabilities exceeding 0.40 (rare 2% class), what happens with `.predict()` at τ=0.50?",
    "shortAnswer": "Every single row gets predicted as 0, yielding Recall = 0% and undefined Precision.",
    "explanation": "Crucial failure on imbalanced datasets unless threshold τ or `class_weight` is adjusted!",
    "hint": "All zeros predicted -> 0 TP!",
    "level": "Intermediate",
    "codeExample": "# Imbalanced rare positives often cap under p=0.45!"
  },
  {
    "id": "logreg-t6-q12",
    "question": "Where must optimal threshold τ be chosen to avoid overfitting?",
    "shortAnswer": "On the Validation split (or out-of-fold CV predictions), NEVER the final Test set.",
    "explanation": "Picking τ on Test set overstates deployment F1 slightly due to data leakage.",
    "hint": "Train -> Tune τ on Val -> Report locked τ on Test.",
    "level": "Intermediate",
    "codeExample": "# Tune tau using X_val, evaluate once on X_test"
  },
  {
    "id": "logreg-t6-q13",
    "question": "How is F1-score used to select τ cleanly?",
    "shortAnswer": "Pick the threshold τ that maximizes validation F1 = 2·P·R / (P + R).",
    "explanation": "Balances Precision and Recall automatically into a single harmonic mean.",
    "hint": "Grid search tau over linspace(0.1, 0.9, 81).",
    "level": "Intermediate",
    "codeExample": "best_tau = max(taus, key=lambda t: f1_at_tau(t))"
  },
  {
    "id": "logreg-t6-q14",
    "question": "Can Precision actually drop slightly when τ rises near the top tail?",
    "shortAnswer": "Yes! If the very highest-confidence sample happens to be a noisy outlier False Positive, narrowing denominator (TP+FP) down to 1 flips Precision downward.",
    "explanation": "Unlike Recall (strictly monotonic in τ), Precision is not always strictly monotonic near tiny counts.",
    "hint": "Subtle real-world PR curve wiggle!",
    "level": "Advanced",
    "codeExample": "# Recall is monotonic; Precision can wiggle near tau -> 1"
  },
  {
    "id": "logreg-t6-q15",
    "question": "What does ROC-AUC measure relative to threshold τ?",
    "shortAnswer": "Probability that a random Class-1 sample ranks higher than a random Class-0 sample across ALL thresholds.",
    "explanation": "ROC Curve sweeps τ from 1 down to 0 plotting True Positive Rate vs False Positive Rate.",
    "hint": "Threshold-independent ranking evaluation.",
    "level": "Intermediate",
    "codeExample": "# Sweeps every possible cutoff in [0, 1]"
  },
  {
    "id": "logreg-t6-q16",
    "question": "Why prefer Precision-Recall (PR) Curve over ROC Curve on heavily imbalanced sets?",
    "shortAnswer": "FPR = FP / (FP + TN) stays artificially tiny when TN is huge (e.g. 99,000), making ROC look misleadingly rosy.",
    "explanation": "PR focuses exclusively on Class-1 Precision vs Recall without huge TN dilution.",
    "hint": "Precision reacts sharply when FP grows relative to small TP!",
    "level": "Advanced",
    "codeExample": "# Check PR curve when positives < 5%"
  },
  {
    "id": "logreg-t6-q17",
    "question": "What happens to Accuracy when τ moves on imbalanced data?",
    "shortAnswer": "Accuracy can peak deceptively by raising τ to predict all majority class.",
    "explanation": "Never optimize threshold purely for raw accuracy on skewed cohorts.",
    "hint": "Maximize Cost-Reduction, F1, or Recall@FixedPrecision instead.",
    "level": "Basic",
    "codeExample": "# Avoid tuning imbalanced tau purely on Accuracy"
  },
  {
    "id": "logreg-t6-q18",
    "question": "In Ichapur store SMS promotions, sending an SMS costs ₹2 (FP) while missing an active buyer loses ₹98 profit (FN). Find τ*.",
    "shortAnswer": "τ* = 2 / (2 + 98) = 0.02 (2%).",
    "explanation": "Whenever predicted purchase likelihood hits even 2%, sending a ₹2 SMS has positive expected profit!",
    "hint": "Real marketing ROI threshold math!",
    "level": "Intermediate",
    "codeExample": "tau_sms = 2.0 / (2.0 + 98.0)  # 0.02"
  },
  {
    "id": "logreg-t6-q19",
    "question": "Explain Youden's J statistic for ROC threshold picking.",
    "shortAnswer": "J(τ) = Sensitivity(τ) + Specificity(τ) - 1 = TPR - FPR.",
    "explanation": "Maximizing J chooses the ROC curve point farthest above the diagonal random line.",
    "hint": "Balanced sensitivity-specificity optimum.",
    "level": "Advanced",
    "codeExample": "j_stat = tpr - fpr"
  },
  {
    "id": "logreg-t6-q20",
    "question": "What happens at extreme cutoffs τ = 0.0 vs τ = 1.0?",
    "shortAnswer": "At τ=0, predicts ALL Class 1 (Recall=100%, massive FPs); at τ=1, predicts ALL Class 0 (Recall=0%).",
    "explanation": "Useful boundary sanity checks confirming curve endpoints.",
    "hint": "0 -> all positive; 1 -> all negative.",
    "level": "Basic",
    "codeExample": "# tau=0 => all 1s | tau=1 => all 0s"
  },
  {
    "id": "logreg-t6-q21",
    "question": "Why might production teams implement TWO thresholds (e.g., τ_low = 0.30, τ_high = 0.80)?",
    "shortAnswer": "Triage band: <0.30 Auto-Reject, >0.80 Auto-Approve, 0.30–0.80 Human Review!",
    "explanation": "Reduces manual workload by 80% while reserving judgment for uncertain gray zones.",
    "hint": "Three-zone gray-band architecture.",
    "level": "Intermediate",
    "codeExample": "# zone = 'AUTO_NO' if p<0.3 else ('AUTO_YES' if p>=0.8 else 'MANUAL')"
  },
  {
    "id": "logreg-t6-q22",
    "question": "Does changing threshold alter geometric orientation of a linear decision boundary?",
    "shortAnswer": "No! Because w remains untouched, the hyperplane only translates parallelly!",
    "explanation": "Orientation angle depends purely on w; translation offset shifts with logit(τ) - b.",
    "hint": "Parallel translation along normal vector w.",
    "level": "Advanced",
    "codeExample": "# w1*x1 + w2*x2 + b = logit(tau)"
  },
  {
    "id": "logreg-t6-q23",
    "question": "Check intuition: If a model has good AUC=0.92 yet poor Recall=0.20 at τ=0.50, is the model broken?",
    "shortAnswer": "No! Ranking is strong — only threshold τ=0.50 is miscalibrated to class imbalance/skew; lowering τ fixes Recall cleanly.",
    "explanation": "Crucial debugging insight before abandoning a great model!",
    "hint": "Always inspect sorted probabilities before trashing weights!",
    "level": "Intermediate",
    "codeExample": "# Good AUC + bad Recall@0.5 => just adjust tau!"
  },
  {
    "id": "logreg-t6-q24",
    "question": "Why can `predict_proba` shift slightly after SMOTE oversampling?",
    "shortAnswer": "Oversampling inflates synthetic positive priors, pushing `.predict_proba()` artificially high unless calibrated or corrected.",
    "explanation": "Adjust threshold τ downward cleanly on un-augmented Validation data instead of relying blindly on synthetic probabilities.",
    "hint": "SMOTE distorts base rate odds.",
    "level": "Advanced",
    "codeExample": "# Evaluate & threshold strictly on untouched validation split"
  },
  {
    "id": "logreg-t6-q25",
    "question": "Final check: Which parameters move when tuning τ vs retraining weights?",
    "shortAnswer": "Tuning τ modifies ONLY the comparison scalar post-inference; retraining updates w and b.",
    "explanation": "Separates ML optimization cleanly from stakeholder policy.",
    "hint": "Policy knob (τ) vs Model weights (w, b).",
    "level": "Basic",
    "codeExample": "pred = (probs >= best_tau).astype(int)"
  }
];

export default questions;
