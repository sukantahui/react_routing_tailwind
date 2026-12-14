/**
 * Topic 0: Need for classification evaluation
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t0-q1",
    "question": "Why can't Regression metrics like MSE or RMSE evaluate discrete class labels?",
    "shortAnswer": "Discrete classes like `{Cat, Dog, Bird}` have no continuous numeric subtraction distance; error types depend on class confusion counts.",
    "explanation": "MSE treats encoding `{0,1,2}` as ordinal distances falsely.",
    "hint": "Discrete labels need confusion counts!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q2",
    "question": "Define the Accuracy Paradox clearly.",
    "shortAnswer": "A high overall accuracy (>95%) achieved on heavily imbalanced classes even though the classifier completely misses minority positives.",
    "explanation": "Triggered whenever predicting majority class wins by sheer sample ratio.",
    "hint": "High TN hides zero TP!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q3",
    "question": "In a 1,000-email inbox with 10 phishing alerts, what Accuracy does `predict_always_ham` score?",
    "shortAnswer": "990 / 1,000 = 99.0% Accuracy with 0% Phishing Recall.",
    "explanation": "Fails completely to catch a single attack.",
    "hint": "990 correct rejections / 1000.",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q4",
    "question": "Why must classification metrics be evaluated strictly on unseen held-out data (`test` or `CV`)?",
    "shortAnswer": "Models like `1-NN` or deep trees memorize training records (`100%` train accuracy) even when failing completely on new queries.",
    "explanation": "True evaluation tests generalization, not memory.",
    "hint": "Train score measures memorization!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q5",
    "question": "Explain Asymmetric Cost using a Fraud vs Spam comparison.",
    "shortAnswer": "Fraud punishes False Negatives (missed theft ₹50,000); Spam punishes False Positives (blocked real bill/job).",
    "explanation": "Opposite error quadrants dominate different domains.",
    "hint": "Compare FN vs FP cost!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q6",
    "question": "How do predicted probabilities `.predict_proba()` offer richer insight than hard `0/1` predictions?",
    "shortAnswer": "Expose confidence margin (`0.51` vs `0.98`), allowing ROC-AUC ranking and custom threshold tuning τ.",
    "explanation": "Separates ranking quality from arbitrary `0.50` cutoffs.",
    "hint": "Probability > hard binary.",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q7",
    "question": "What threshold `τ*` minimizes expected Rupee cost given `Cost(FP)` and `Cost(FN)`?",
    "shortAnswer": "`τ* = Cost(FP) / (Cost(FP) + Cost(FN))`.",
    "explanation": "When FN costs 9× FP, flag positives above `0.10` probability.",
    "hint": "Check Bayes cost formula!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q8",
    "question": "Between Accuracy = 95% (Cost ₹2,00,000) and Accuracy = 92% (Cost ₹20,000), which model should production pick?",
    "shortAnswer": "The 92% Accuracy model because total business cost drops 10×!",
    "explanation": "Business value beats vanity accuracy percentages.",
    "hint": "Follow the cost table!",
    "level": "Basic",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q9",
    "question": "What does a Confusion Matrix provide that single scalar metrics hide?",
    "shortAnswer": "Exact 2D breakdown separating TP, TN, FP, and FN individually.",
    "explanation": "Reveals both which class gets confused and in what direction.",
    "hint": "Every scalar metric derives from these 4 counts.",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q10",
    "question": "When is plain Accuracy reasonably trustworthy?",
    "shortAnswer": "Only when classes are balanced (~50/50 or equal multi-class) AND False Positives carry equal cost to False Negatives.",
    "explanation": "Rare in high-stakes production tasks.",
    "hint": "Balanced priors + symmetric cost!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q11",
    "question": "Does Logistic Regression training loss (Log-Loss) equal final Accuracy?",
    "shortAnswer": "No — Log-Loss measures continuous probability calibration across all samples, whereas Accuracy checks only binary side of cutoff τ.",
    "explanation": "A model can improve Log-Loss before flipping Accuracy.",
    "hint": "Continuous log loss vs step accuracy.",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q12",
    "question": "What role does a DummyClassifier (`strategy='most_frequent'`) play during evaluation?",
    "shortAnswer": "Establishes the minimum trivial baseline any real ML model must surpass meaningfully.",
    "explanation": "Exposes accuracy paradoxes instantly.",
    "hint": "Always benchmark Dummy first!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q13",
    "question": "Why should students inspect `y_test.value_counts()` BEFORE reading model accuracy?",
    "shortAnswer": "Knowing baseline class shares lets you immediately tell if 88% accuracy on an 85%-majority split is weak or strong.",
    "explanation": "Without class ratio, accuracy is uninterpretable.",
    "hint": "Compare accuracy against majority %.",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q14",
    "question": "In multi-class medical triage (`Healthy`, `Flu`, `Sepsis`), why isn't global Accuracy enough?",
    "shortAnswer": "Confusing `Healthy` with `Flu` is minor; confusing `Sepsis` with `Healthy` is life-threatening.",
    "explanation": "Per-class Recall and Confusion Matrix rows matter critically.",
    "hint": "Inspect per-class breakdown!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q15",
    "question": "How does overfitting manifest when comparing Train Accuracy vs Test Accuracy?",
    "shortAnswer": "High Training Accuracy (e.g. 99.5%) paired with sharp drop on Test Accuracy (e.g. 68%).",
    "explanation": "Indicates high variance memorization of training noise.",
    "hint": "Watch the Train-Test gap!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q16",
    "question": "What does Underfitting look like in evaluation metrics?",
    "shortAnswer": "Both Training AND Test Accuracy stay stubbornly poor near the naive majority baseline.",
    "explanation": "Model lacks capacity or relevant features.",
    "hint": "High bias across both splits!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q17",
    "question": "Why do `ROC-AUC` and `PR-AUC` complement single-threshold Accuracy?",
    "shortAnswer": "Evaluate ranking ability across ALL possible thresholds τ from 0 to 1 rather than one arbitrary cutoff.",
    "explanation": "Useful before picking deployment operating point.",
    "hint": "Threshold-independent curves!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q18",
    "question": "What is Data Leakage during evaluation and why does it inflate metrics falsely?",
    "shortAnswer": "Letting test information (scalers, SMOTE, vocab counts, future columns) enter training folds—producing fake 99% offline scores that collapse live.",
    "explanation": "Wrap transforms in `Pipeline` inside CV splits.",
    "hint": "Fit transforms ONLY on X_train!",
    "level": "Intermediate",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q19",
    "question": "Why does medical screening often use a two-stage evaluation pipeline?",
    "shortAnswer": "Stage 1 rapid screen optimizes high Recall (low threshold) to miss nobody; Stage 2 confirmation test optimizes Precision to rule out false alarms.",
    "explanation": "Maximizes safety cheaply.",
    "hint": "Recall first, confirm precision second!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q20",
    "question": "Can two models share identical `90%` Accuracy yet behave completely differently in production?",
    "shortAnswer": "Yes! Model 1 might have `(TP=45, FP=5, FN=5, TN=45)` balanced, while Model 2 has `(TP=40, FP=0, FN=10, TN=50)` zero false alarms.",
    "explanation": "Always inspect quadrant errors, never stop at scalar Accuracy.",
    "hint": "Different TP/FP/FN profiles tie at same Acc!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q21",
    "question": "How does Cross-Validation reduce luck when evaluating small student datasets (`N = 80`)?",
    "shortAnswer": "Averages metrics across K stratified test folds instead of relying on one lucky/unlucky 16-row random split.",
    "explanation": "Provides mean ± std confidence interval.",
    "hint": "Report CV mean ± std!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q22",
    "question": "If a credit model predicts `Reject` for everyone and achieves 91% Accuracy, what is the applicant default rate?",
    "shortAnswer": "9% (`91%` non-default majority).",
    "explanation": "Majority accuracy equals `1 - minority_rate`.",
    "hint": "100% - 91% = 9%.",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q23",
    "question": "Why is `scikit-learn`'s `classification_report()` loved in practical workflows?",
    "shortAnswer": "Prints Precision, Recall, F1, and support count simultaneously for EVERY class plus macro/weighted averages.",
    "explanation": "Gives full multi-class visibility in 1 command.",
    "hint": "One function shows everything cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q24",
    "question": "What happens if evaluation test set was randomly shuffled BEFORE time-ordered fraud prediction?",
    "shortAnswer": "Random shuffle leaks tomorrow's scam patterns into yesterday's training—use `TimeSeriesSplit` for temporal models.",
    "explanation": "Chronological leakage invalidates time predictions.",
    "hint": "Respect time order on temporal streams!",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  },
  {
    "id": "eval-t0-q25",
    "question": "How do Topics 1–13 build cleanly on Topic 0?",
    "shortAnswer": "Topic 1 builds the 2×2 Confusion Matrix, Topics 2–6 dissect TP/TN/FP/FN, Topics 7–11 define Acc/Prec/Rec/F1/Sens/Spec, and Topics 12–13 tackle Imbalance and Model Comparison.",
    "explanation": "Complete evaluation toolkit built step by step.",
    "hint": "Confusion Matrix -> Derived Metrics -> Model Selection.",
    "level": "Advanced",
    "codeExample": "# Topic 0"
  }
];

export default questions;
