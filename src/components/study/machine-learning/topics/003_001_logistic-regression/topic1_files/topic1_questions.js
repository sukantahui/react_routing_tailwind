/**
 * Topic 1: Binary classification
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t1-q1",
    "question": "What makes a classification problem strictly 'Binary'?",
    "shortAnswer": "Exactly two mutually exclusive target outcomes, encoded {0, 1}.",
    "explanation": "A single observation cannot belong to both categories simultaneously, and no third category exists.",
    "hint": "Think binary light switch: ON or OFF.",
    "level": "Basic",
    "codeExample": "y_binary = [1 if score >= 40 else 0 for score in scores]"
  },
  {
    "id": "logreg-t1-q2",
    "question": "Why do binary classifiers need only one probability output p?",
    "shortAnswer": "Because P(Y=0) is uniquely fixed as 1 - p.",
    "explanation": "Since events are mutually exclusive and exhaustive, outputting both p and 1-p carries redundant weights.",
    "hint": "Complement rule of probability.",
    "level": "Basic",
    "codeExample": "p_neg = 1.0 - p_pos"
  },
  {
    "id": "logreg-t1-q3",
    "question": "Write the Bernoulli PMF for binary label y ∈ {0, 1}.",
    "shortAnswer": "P(Y=y) = p^y * (1 - p)^(1 - y).",
    "explanation": "Substituting y=1 yields p; substituting y=0 yields 1-p. Taking its logarithm gives Binary Cross-Entropy directly!",
    "hint": "Raise p to y and (1-p) to (1-y).",
    "level": "Intermediate",
    "codeExample": "pmf = (p ** y) * ((1 - p) ** (1 - y))"
  },
  {
    "id": "logreg-t1-q4",
    "question": "Which outcome should normally be assigned label 1 (Positive)?",
    "shortAnswer": "The anomaly, event of interest, or target condition being detected.",
    "explanation": "Medical tests encode Sick=1; fraud systems encode Fraud=1 so Recall specifically measures detection rate.",
    "hint": "Positive does not mean 'happy' — it means 'condition triggered'.",
    "level": "Basic",
    "codeExample": "label = 1 if status == 'fraud' else 0"
  },
  {
    "id": "logreg-t1-q5",
    "question": "What happens if {-1, +1} labels are passed instead of {0, 1}?",
    "shortAnswer": "Sigmoid Log-Loss formula -(y ln p + (1-y) ln(1-p)) breaks unless converted or switched to hinge/tanh loss.",
    "explanation": "Standard scikit-learn handles mapping internally, but raw math formulas assuming {0, 1} fail on -1.",
    "hint": "Always verify label set before computing custom loss!",
    "level": "Intermediate",
    "codeExample": "y01 = [1 if y == 1 else 0 for y in y_pm1]"
  },
  {
    "id": "logreg-t1-q6",
    "question": "What is a Dummy Most-Frequent accuracy on a 90/10 imbalanced binary dataset?",
    "shortAnswer": "90% accuracy simply by predicting the majority class every time.",
    "explanation": "This proves why raw accuracy misleads on skewed binary datasets and Precision/Recall are required.",
    "hint": "Imagine guessing 'No Rain' in Sahara every day.",
    "level": "Basic",
    "codeExample": "baseline_acc = max(count_0, count_1) / total"
  },
  {
    "id": "logreg-t1-q7",
    "question": "Can a binary classifier solve 'Urgent / Normal / Low' priority natively?",
    "shortAnswer": "No, not directly as one binary step; 3 classes require Multiclass or OvR decomposition.",
    "explanation": "You would either chain two binary splits (Urgent vs Rest, etc.) or use Multinomial Logistic Regression.",
    "hint": "Count unique labels: K=3 > 2.",
    "level": "Basic",
    "codeExample": "assert len(set(y)) == 2, 'Not binary!'"
  },
  {
    "id": "logreg-t1-q8",
    "question": "How does Logistic Regression turn one continuous score z into a binary decision?",
    "shortAnswer": "Via p = sigmoid(z), then returning 1 if p >= threshold tau else 0.",
    "explanation": "At tau = 0.5, this simplifies cleanly to checking whether linear score z >= 0.",
    "hint": "Threshold splits continuous likelihood into {0, 1}.",
    "level": "Basic",
    "codeExample": "pred = 1 if p >= 0.5 else 0"
  },
  {
    "id": "logreg-t1-q9",
    "question": "What does p = 0.50 represent in binary classification?",
    "shortAnswer": "Maximum uncertainty (50/50 toss-up) on the decision boundary.",
    "explanation": "Neither Class 0 nor Class 1 dominates; entropy reaches its maximum of 1 bit (0.693 nats).",
    "hint": "Equivalent to log-odds z = 0.",
    "level": "Basic",
    "codeExample": "# p = 0.5 => odds = 1:1 => z = 0"
  },
  {
    "id": "logreg-t1-q10",
    "question": "Contrast False Positive (FP) vs False Negative (FN).",
    "shortAnswer": "FP is a false alarm (predicted 1, actual 0); FN is a miss (predicted 0, actual 1).",
    "explanation": "In cancer screening FN can be fatal; in spam filtering FP hides an important offer letter.",
    "hint": "False = wrong; Positive/Negative = what model predicted!",
    "level": "Basic",
    "codeExample": "fp = (pred == 1 and actual == 0); fn = (pred == 0 and actual == 1)"
  },
  {
    "id": "logreg-t1-q11",
    "question": "What happens if training labels contain whitespace typos like 'Pass ' vs 'Pass'?",
    "shortAnswer": "Two strings become separate accidental classes, breaking binary setup.",
    "explanation": "Cleaning target strings with `.strip().lower()` prevents silent 3-class bugs.",
    "hint": "Always inspect `set(labels)` cleanly.",
    "level": "Intermediate",
    "codeExample": "clean_label = raw.strip().lower()"
  },
  {
    "id": "logreg-t1-q12",
    "question": "Why is predicting binary targets via {-inf, +inf} linear scores useful before threshold?",
    "shortAnswer": "Raw logits z reflect confidence distance from the boundary cleanly without rounding loss.",
    "explanation": "Sorting candidates by z yields the exact same ranking as sorting by monotonic sigmoid probability p.",
    "hint": "Sigmoid never reverses rank order.",
    "level": "Advanced",
    "codeExample": "# z1 > z2 strictly implies sigmoid(z1) > sigmoid(z2)"
  },
  {
    "id": "logreg-t1-q13",
    "question": "Explain why binary log-loss uses Bernoulli likelihood.",
    "shortAnswer": "Maximizing product of Bernoulli probabilities across N independent samples equals minimizing negative log-likelihood.",
    "explanation": "Log transforms products into sums so gradient optimization scales cleanly across thousands of rows.",
    "hint": "MLE leads straight to Binary Cross-Entropy!",
    "level": "Advanced",
    "codeExample": "nll = -sum(y*math.log(p) + (1-y)*math.log(1-p) for y, p in pairs)"
  },
  {
    "id": "logreg-t1-q14",
    "question": "When is a balanced binary split better than unstratified random splitting?",
    "shortAnswer": "Whenever positives are scarce (e.g., <15%) or dataset N is small.",
    "explanation": "Stratified splitting guarantees the exact same positive ratio inside train and test folds.",
    "hint": "Prevents test set having 0 or too few positives.",
    "level": "Intermediate",
    "codeExample": "# Keep positive ratio identical in train and test sets"
  },
  {
    "id": "logreg-t1-q15",
    "question": "Can binary classification use numeric features, categorical features, or both?",
    "shortAnswer": "Both, once categorical features are one-hot/ordinally encoded into numbers.",
    "explanation": "Logistic Regression expects numeric design matrix columns X after encoding categories like Branch or City.",
    "hint": "Text/categories become indicator columns 0/1.",
    "level": "Basic",
    "codeExample": "is_kolkata = 1 if city == 'Kolkata' else 0"
  },
  {
    "id": "logreg-t1-q16",
    "question": "How does shifting binary threshold from 0.50 to 0.70 affect predictions?",
    "shortAnswer": "Fewer samples get predicted as Class 1; Precision typically rises while Recall drops.",
    "explanation": "Model demands higher confidence before firing a Positive alert.",
    "hint": "Stricter gate lets fewer positives pass.",
    "level": "Intermediate",
    "codeExample": "strict_preds = [1 if p >= 0.70 else 0 for p in probs]"
  },
  {
    "id": "logreg-t1-q17",
    "question": "Give an example from Coder & AccoTax where binary classification helps daily operations.",
    "shortAnswer": "Predicting whether an enrolled student will complete assignments on time or need reminder support.",
    "explanation": "Using early lab submission counts lets Sukanta Hui intervene before deadlines pass.",
    "hint": "Actionable 0/1 nudge system.",
    "level": "Basic",
    "codeExample": "need_nudge = 1 if p_delay >= 0.6 else 0"
  },
  {
    "id": "logreg-t1-q18",
    "question": "Why does Logistic Regression return shape (N, 2) in scikit-learn `.predict_proba()`?",
    "shortAnswer": "Column 0 holds P(Y=0|X) and Column 1 holds P(Y=1|X) for consistent API with multiclass.",
    "explanation": "Every row in `.predict_proba()` sums strictly to 1.0 across columns.",
    "hint": "Slice `[:, 1]` for positive class probability.",
    "level": "Intermediate",
    "codeExample": "p_pos = model.predict_proba(X_test)[:, 1]"
  },
  {
    "id": "logreg-t1-q19",
    "question": "What does `class_weight='balanced'` solve in binary classification?",
    "shortAnswer": "Automatically scales loss penalties inversely proportional to class frequencies.",
    "explanation": "Prevents rare Class-1 events from being drowned out by abundant Class-0 records during training.",
    "hint": "Gives minority errors louder gradient voice.",
    "level": "Advanced",
    "codeExample": "LogisticRegression(class_weight='balanced')"
  },
  {
    "id": "logreg-t1-q20",
    "question": "Differentiate Binary Classification from Binary Clustering.",
    "shortAnswer": "Classification trains on known 0/1 labels; 2-cluster KMeans discovers 2 groups without labels.",
    "explanation": "KMeans cluster IDs (0 vs 1) are arbitrary and do not carry ground-truth semantics automatically.",
    "hint": "Supervised vs Unsupervised.",
    "level": "Basic",
    "codeExample": "# Classifier knows meaning of 1; Cluster 1 is arbitrary"
  },
  {
    "id": "logreg-t1-q21",
    "question": "What if a real problem actually allows BOTH labels simultaneously (e.g., Action AND Comedy movie)?",
    "shortAnswer": "That is Multi-Label classification (multiple independent binary decisions), NOT single mutually-exclusive binary.",
    "explanation": "Notice mutually exclusive binary requires exactly one of two choices.",
    "hint": "Action & Comedy can co-occur.",
    "level": "Intermediate",
    "codeExample": "tags = {'action': 1, 'comedy': 1, 'horror': 0}"
  },
  {
    "id": "logreg-t1-q22",
    "question": "Why is baseline ZeroR accuracy dangerous on 1% fraud data?",
    "shortAnswer": "Predicting 0 always yields 99% accuracy with 0% fraud caught.",
    "explanation": "Always pair accuracy with Confusion Matrix, Recall, and F1 on the Positive class.",
    "hint": "99% accuracy with 0 catches = completely useless detector!",
    "level": "Basic",
    "codeExample": "# Always check TP count on Class 1!"
  },
  {
    "id": "logreg-t1-q23",
    "question": "How do you convert probability p=0.80 directly into Odds?",
    "shortAnswer": "Odds = 0.80 / (1 - 0.80) = 4.0 (4 to 1 in favor of Positive).",
    "explanation": "Odds translate probability cleanly into intuitive betting/risk ratios.",
    "hint": "Ratio of P(1) over P(0).",
    "level": "Intermediate",
    "codeExample": "odds = 0.80 / 0.20  # 4.0"
  },
  {
    "id": "logreg-t1-q24",
    "question": "What is the maximum entropy (uncertainty) probability in binary classification?",
    "shortAnswer": "p = 0.50 (complete 50-50 tie).",
    "explanation": "At p = 0.5, the classifier has zero preference between 0 and 1.",
    "hint": "At p=0 or p=1 uncertainty drops to 0.",
    "level": "Intermediate",
    "codeExample": "entropy = -(p*math.log2(p) + (1-p)*math.log2(1-p))"
  },
  {
    "id": "logreg-t1-q25",
    "question": "Summary check: How many distinct decision boundaries does a single linear binary logistic model draw?",
    "shortAnswer": "Exactly one straight hyperplane w·x + b = 0.",
    "explanation": "Everything on one side maps to Class 1 (if tau=0.5), everything on the other side maps to Class 0.",
    "hint": "One line splits two regions cleanly.",
    "level": "Basic",
    "codeExample": "# w1*x1 + w2*x2 + b = 0"
  }
];

export default questions;
