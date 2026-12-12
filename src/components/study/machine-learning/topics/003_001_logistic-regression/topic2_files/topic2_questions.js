/**
 * Topic 2: Multiclass classification (basic idea)
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t2-q1",
    "question": "How does Multiclass classification differ from Binary classification?",
    "shortAnswer": "Target has K >= 3 mutually exclusive labels instead of just 2.",
    "explanation": "Examples include Fail/Pass/Distinction or Iris Setosa/Versicolor/Virginica.",
    "hint": "Count unique labels in target y.",
    "level": "Basic",
    "codeExample": "classes = ['Fail', 'Pass', 'Distinction']"
  },
  {
    "id": "logreg-t2-q2",
    "question": "Distinguish Multiclass vs Multi-Label classification cleanly.",
    "shortAnswer": "Multiclass assigns ONE label per item; Multi-Label allows MULTIPLE active labels.",
    "explanation": "Predicting blood group is Multiclass; tagging a news article with both 'Sports' and 'Kolkata' is Multi-Label.",
    "hint": "Can an item belong to two classes at once?",
    "level": "Basic",
    "codeExample": "# Multiclass: y=2 | Multi-label: y=[1, 0, 1]"
  },
  {
    "id": "logreg-t2-q3",
    "question": "Explain One-vs-Rest (OvR) decomposition.",
    "shortAnswer": "Trains K binary classifiers, each separating Class k against all non-k classes combined.",
    "explanation": "During inference, run all K models and choose argmax_k probability.",
    "hint": "One champion against everyone else.",
    "level": "Basic",
    "codeExample": "winner = max(range(K), key=lambda k: ovr_probs[k])"
  },
  {
    "id": "logreg-t2-q4",
    "question": "Explain One-vs-One (OvO) decomposition.",
    "shortAnswer": "Trains K*(K-1)/2 pairwise classifiers between every pair (i, j) and tallies votes.",
    "explanation": "Useful when training on massive N is slow per class pair, since each pairwise dataset is smaller.",
    "hint": "Round-robin tournament between every pair.",
    "level": "Intermediate",
    "codeExample": "num_ovo = K * (K - 1) // 2"
  },
  {
    "id": "logreg-t2-q5",
    "question": "How many OvR vs OvO classifiers are needed for K = 6 classes?",
    "shortAnswer": "6 OvR classifiers vs 15 OvO classifiers.",
    "explanation": "Notice OvR scales O(K) while OvO scales O(K^2).",
    "hint": "6*5/2 = 15 pairs.",
    "level": "Basic",
    "codeExample": "# K=6 => OvR=6, OvO=15"
  },
  {
    "id": "logreg-t2-q6",
    "question": "Why is Softmax called the generalization of Sigmoid?",
    "shortAnswer": "Because for K=2, Softmax reduces exactly to Sigmoid.",
    "explanation": "If class-0 logit is fixed to 0 and class-1 logit is z, e^z / (e^0 + e^z) = 1 / (1 + e^(-z)).",
    "hint": "Divide numerator & denominator by e^z.",
    "level": "Intermediate",
    "codeExample": "p = math.exp(z) / (1.0 + math.exp(z))"
  },
  {
    "id": "logreg-t2-q7",
    "question": "Write the Softmax formula cleanly.",
    "shortAnswer": "P(Y=k|x) = exp(z_k) / sum_j exp(z_j).",
    "explanation": "Exponentials ensure strictly positive numerators, while dividing by their sum forces total probability = 1.0.",
    "hint": "Exponentiate then divide by sum.",
    "level": "Basic",
    "codeExample": "probs = [math.exp(z)/denom for z in logits]"
  },
  {
    "id": "logreg-t2-q8",
    "question": "Why do we subtract max(logits) inside practical Softmax implementations?",
    "shortAnswer": "Prevents floating-point overflow without altering probabilities mathematically.",
    "explanation": "Since exp(z_k - c) / sum exp(z_j - c) cancels e^(-c), results are mathematically identical yet numerically safe.",
    "hint": "exp(800) crashes Python floats; exp(0)=1 never crashes!",
    "level": "Advanced",
    "codeExample": "m = max(z); exps = [math.exp(v - m) for v in z]"
  },
  {
    "id": "logreg-t2-q9",
    "question": "How does Softmax behave when all logits are multiplied by 5 (temperature drop)?",
    "shortAnswer": "It sharpens predictions, pushing the winning probability closer to 1.0.",
    "explanation": "Conversely, dividing logits by high temperature T makes outputs flatter and more uncertain.",
    "hint": "Larger logit gaps amplify exponentially.",
    "level": "Advanced",
    "codeExample": "# z=[2,1] -> [0.73,0.27]; 5*z=[10,5] -> [0.993,0.007]"
  },
  {
    "id": "logreg-t2-q10",
    "question": "What does `argmax(probs)` return?",
    "shortAnswer": "The integer index of the class carrying the highest predicted probability.",
    "explanation": "Note: argmax returns the index (0, 1, 2), whereas max returns the probability itself (0.78).",
    "hint": "Index, not score value!",
    "level": "Basic",
    "codeExample": "pred_class = probs.index(max(probs))"
  },
  {
    "id": "logreg-t2-q11",
    "question": "How many weight vectors does Multinomial Logistic Regression learn for K classes with d features?",
    "shortAnswer": "K weight vectors (plus K intercepts), i.e., matrix W of shape (K, d).",
    "explanation": "Each class k receives its own linear score z_k = w_k · x + b_k.",
    "hint": "One row of weights per class.",
    "level": "Intermediate",
    "codeExample": "# W shape: (K, d), b shape: (K,)"
  },
  {
    "id": "logreg-t2-q12",
    "question": "Why don't OvR binary probabilities naturally sum to 1.0?",
    "shortAnswer": "Each binary model was optimized independently without cross-class normalization.",
    "explanation": "They can sum to 0.7 or 1.8 unless divided by their total afterward.",
    "hint": "Three isolated judges don't share one 100% pie.",
    "level": "Intermediate",
    "codeExample": "# [0.72, 0.65, 0.40] sums to 1.77 before normalizing"
  },
  {
    "id": "logreg-t2-q13",
    "question": "What is Categorical Cross-Entropy Loss?",
    "shortAnswer": "Negative log of the probability assigned specifically to the true ground-truth class.",
    "explanation": "Penalizes predicting low confidence on the actual class just like binary log-loss.",
    "hint": "L = -ln(p_true).",
    "level": "Intermediate",
    "codeExample": "cat_loss = -math.log(max(probs[y_true], 1e-15))"
  },
  {
    "id": "logreg-t2-q14",
    "question": "Can a Multiclass classifier have imbalanced class performance hidden by high accuracy?",
    "shortAnswer": "Yes — 90% overall accuracy can hide 0% Recall on Class 2.",
    "explanation": "Inspect per-class Precision/Recall and a full K×K Confusion Matrix.",
    "hint": "Always read the diagonal vs off-diagonal cells.",
    "level": "Basic",
    "codeExample": "# Print 3x3 confusion matrix, not just overall accuracy"
  },
  {
    "id": "logreg-t2-q15",
    "question": "Why is Macro-F1 helpful alongside Weighted-F1 in multiclass evaluation?",
    "shortAnswer": "Macro-F1 treats every class equally regardless of frequency.",
    "explanation": "Weighted-F1 weights by class size so tiny classes barely register.",
    "hint": "Macro = unweighted mean of per-class F1 scores.",
    "level": "Intermediate",
    "codeExample": "macro_f1 = sum(f1_per_class) / K"
  },
  {
    "id": "logreg-t2-q16",
    "question": "In Sukanta Hui's stream advisor tool, how is Arts/Commerce/Science classified?",
    "shortAnswer": "As a 3-class Multinomial problem producing calibrated probabilities across all 3 streams.",
    "explanation": "Students see ranked percentage affinities rather than one blind label.",
    "hint": "Soft probabilities power transparent advising.",
    "level": "Basic",
    "codeExample": "streams = {'Arts': 0.12, 'Commerce': 0.25, 'Science': 0.63}"
  },
  {
    "id": "logreg-t2-q17",
    "question": "Why shouldn't Ordinal categories (Poor=0, Good=1, Excellent=2) be fitted as Continuous Linear Regression?",
    "shortAnswer": "Spacing between Poor->Good need not equal Good->Excellent numerically.",
    "explanation": "Regression also returns 1.47 instead of valid discrete tiers.",
    "hint": "Ordinal classification or Multiclass handles discrete steps properly.",
    "level": "Intermediate",
    "codeExample": "# Avoid OLS on category codes!"
  },
  {
    "id": "logreg-t2-q18",
    "question": "What happens to OvR training when K = 100 classes (e.g., object tags)?",
    "shortAnswer": "All 100 OvR datasets become 1% Positive / 99% Negative, making every sub-model imbalanced.",
    "explanation": "Softmax Categorical Cross-Entropy handles many mutually exclusive classes cleaner.",
    "hint": "One class vs 99 combined others creates extreme skew.",
    "level": "Advanced",
    "codeExample": "# Use Softmax over OvR as K grows large"
  },
  {
    "id": "logreg-t2-q19",
    "question": "Why do scikit-learn newer versions favor `multinomial` over `ovr` cleanly?",
    "shortAnswer": "Multinomial optimizes exact joint cross-entropy directly and yields calibrated simplex probabilities.",
    "explanation": "OvR remains available mainly via `OneVsRestClassifier` wrapper.",
    "hint": "Joint optimization beats isolated binary fits.",
    "level": "Intermediate",
    "codeExample": "from sklearn.multiclass import OneVsRestClassifier"
  },
  {
    "id": "logreg-t2-q20",
    "question": "Can Softmax handle two simultaneous correct diseases?",
    "shortAnswer": "No! Because Softmax forces probabilities to sum to 1.0, boosting one suppresses the other.",
    "explanation": "Multi-label problems use K independent Sigmoid outputs instead of Softmax.",
    "hint": "Competition (Softmax) vs Independence (K Sigmoids).",
    "level": "Advanced",
    "codeExample": "# Multi-label = K independent Sigmoids, NOT Softmax"
  },
  {
    "id": "logreg-t2-q21",
    "question": "What does an off-diagonal entry (row i, col j) mean in a 3×3 Confusion Matrix?",
    "shortAnswer": "Samples truly in Class i that the classifier mistakenly predicted as Class j.",
    "explanation": "High confusion between adjacent grades (Pass vs Distinction) signals borderline overlap.",
    "hint": "Rows = Actual; Columns = Predicted.",
    "level": "Basic",
    "codeExample": "# cm[actual][predicted]"
  },
  {
    "id": "logreg-t2-q22",
    "question": "How is one-hot encoding used in Multiclass target loss computation?",
    "shortAnswer": "True class c gets vector [0,...,1,...,0] with 1 only at index c.",
    "explanation": "Then dot product with -log(probs) picks cleanly -log(probs[c]).",
    "hint": "Index selector vector.",
    "level": "Basic",
    "codeExample": "one_hot = [1 if i == y else 0 for i in range(K)]"
  },
  {
    "id": "logreg-t2-q23",
    "question": "If logits are [0, 0, 0], what does Softmax output?",
    "shortAnswer": "Uniform distribution [0.3333, 0.3333, 0.3333] = 1/K each.",
    "explanation": "Equal scores yield complete indifference across all K classes.",
    "hint": "e^0 = 1 -> 1 / (1+1+1).",
    "level": "Basic",
    "codeExample": "# Equal logits => uniform 1/K probability"
  },
  {
    "id": "logreg-t2-q24",
    "question": "Why are Decision Boundaries in 3-class linear Softmax piecewise linear?",
    "shortAnswer": "Boundaries occur where z_i = z_j (paired logits tie), forming flat Voronoi-like convex regions.",
    "explanation": "Each class region in linear Softmax is always convex.",
    "hint": "Two linear scores tie along a straight hyperplane.",
    "level": "Advanced",
    "codeExample": "# Boundary between class i & j: (w_i - w_j)·x + (b_i - b_j) = 0"
  },
  {
    "id": "logreg-t2-q25",
    "question": "Verify sanity: If Softmax outputs [0.15, 0.55, 0.30], what are the sum and hard prediction?",
    "shortAnswer": "Sum = 1.00; Hard prediction = Class index 1 (0.55).",
    "explanation": "Check sum=1 holds cleanly and argmax chooses index 1.",
    "hint": "Highest share wins!",
    "level": "Basic",
    "codeExample": "assert round(sum([0.15, 0.55, 0.30]), 6) == 1.0"
  }
];

export default questions;
