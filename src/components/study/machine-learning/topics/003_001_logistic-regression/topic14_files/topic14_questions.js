/**
 * Topic 14: Logistic Regression Master Quiz Bank (150 Curated MCQs)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */
const questions = [
  {
    "id": "logreg-mq-001",
    "topic": "Topic 0: Classification concept",
    "level": "Basic",
    "question": "Why is Ordinary Least Squares (OLS) Linear Regression unsuitable for directly modeling binary {0, 1} classification targets?",
    "options": [
      "OLS emits unbounded real values (< 0 or > 1) and tilts sharply under extreme high-X outliers",
      "OLS can only train on string outputs",
      "OLS requires Softmax normalization first",
      "OLS runs slower than deep neural nets"
    ],
    "answerIndex": 0,
    "explanation": "Valid probabilities must stay inside [0, 1], whereas a straight line shoots to +/- infinity and skews under far-out points."
  },
  {
    "id": "logreg-mq-002",
    "topic": "Topic 0: Classification concept",
    "level": "Basic",
    "question": "Which target best frames a Supervised Classification problem rather than Regression?",
    "options": [
      "Predicting whether an applicant in Salt Lake will Default or Repay safely",
      "Predicting monthly apartment rent in Rupees",
      "Predicting exact student percentage score",
      "Predicting tomorrow's ambient temperature in Celsius"
    ],
    "answerIndex": 0,
    "explanation": "Default vs Repay is a discrete finite category pair rather than a continuous measurement."
  },
  {
    "id": "logreg-mq-003",
    "topic": "Topic 0: Classification concept",
    "level": "Intermediate",
    "question": "Suppose adding one student studying 22 hours (y=1) shifts an OLS 0.5 boundary rightward from x=4.6 to x=8.2. What occurs to students at 6 hours (y=1)?",
    "options": [
      "They get misclassified as Class 0 despite studying well past 4.6 hours",
      "They jump automatically to probability 2.0",
      "OLS automatically drops the outlier",
      "Sigmoid prevents any update"
    ],
    "answerIndex": 0,
    "explanation": "High-X outlier leverage flattens the OLS slope, turning true moderate positives into False Negatives."
  },
  {
    "id": "logreg-mq-004",
    "topic": "Topic 0: Classification concept",
    "level": "Basic",
    "question": "What does a Most-Frequent Dummy Classifier predict on a test set?",
    "options": [
      "The single majority class label observed most often during training",
      "The sample mean y_bar",
      "Continuous Log-Odds",
      "Cluster centroids from KMeans"
    ],
    "answerIndex": 0,
    "explanation": "Every useful classifier must strictly outperform the ZeroR Most-Frequent majority accuracy floor."
  },
  {
    "id": "logreg-mq-005",
    "topic": "Topic 0: Classification concept",
    "level": "Intermediate",
    "question": "How do Discriminative classifiers (Logistic Regression) differ conceptually from Generative classifiers (Naive Bayes)?",
    "options": [
      "Discriminative learns P(Y|X) or separating boundary directly; Generative models class feature densities P(X|Y)",
      "Discriminative ignores target labels y",
      "Generative drops Bayes rule",
      "Discriminative requires Gaussian features"
    ],
    "answerIndex": 0,
    "explanation": "Logistic Regression models conditional posterior P(Y|X) directly without modeling joint P(X)."
  },
  {
    "id": "logreg-mq-006",
    "topic": "Topic 0: Classification concept",
    "level": "Intermediate",
    "question": "Why is integer encoding District names (Kolkata=1, Naihati=2, Barrackpore=3) dangerous in Linear Regression?",
    "options": [
      "It imposes fake numeric magnitude implying Barrackpore is 3× Kolkata",
      "Python cannot parse integers above 2",
      "Integers fail one-hot conversion",
      "District names are binary targets"
    ],
    "answerIndex": 0,
    "explanation": "Unordered discrete categories lack arithmetic ratios; treat them as discrete labels or one-hot columns."
  },
  {
    "id": "logreg-mq-007",
    "topic": "Topic 0: Classification concept",
    "level": "Basic",
    "question": "Which metric family evaluates discrete Classification quality cleanly?",
    "options": [
      "Confusion Matrix, Precision, Recall, F1-Score, ROC-AUC",
      "MAE, MSE, RMSE, R-squared",
      "Euclidean Inertia / Silhouette only",
      "Mean Residual Slope"
    ],
    "answerIndex": 0,
    "explanation": "Continuous regression error units (MAE/RMSE) do not measure discrete category hits and false alarms."
  },
  {
    "id": "logreg-mq-008",
    "topic": "Topic 0: Classification concept",
    "level": "Intermediate",
    "question": "Why is raw 98% Accuracy deceptive on a UPI transaction fraud dataset containing 98% safe and 2% fraud?",
    "options": [
      "Predicting 'All Safe' scores 98% accuracy while missing 100% of actual frauds",
      "98% exceeds 1.0 probability bounds",
      "Accuracy divides by False Positives",
      "Test sets cannot hold imbalanced classes"
    ],
    "answerIndex": 0,
    "explanation": "Skewed datasets require Confusion Matrix, Recall, Precision, and cost-tuned thresholds."
  },
  {
    "id": "logreg-mq-009",
    "topic": "Topic 0: Classification concept",
    "level": "Advanced",
    "question": "What separates Supervised Classification from Unsupervised Clustering?",
    "options": [
      "Classification learns from labeled ground truth (X, y); Clustering groups unlabeled X without target y",
      "Classification predicts continuous salaries",
      "Clustering requires Log-Loss",
      "Classification prohibits numeric features"
    ],
    "answerIndex": 0,
    "explanation": "Supervised classifiers know class semantics upfront; cluster IDs have no predefined labels."
  },
  {
    "id": "logreg-mq-010",
    "topic": "Topic 0: Classification concept",
    "level": "Basic",
    "question": "How should 'Soft' classification output differ from 'Hard' classification output?",
    "options": [
      "Soft returns class probability P(Y=1|X); Hard commits to discrete category label {0, 1}",
      "Soft forces exact 0 or 1",
      "Hard uses Sigmoid while Soft uses OLS",
      "Soft removes bias b"
    ],
    "answerIndex": 0,
    "explanation": "Soft probability estimates preserve uncertainty margin for threshold tuning and triage."
  },
  {
    "id": "logreg-mq-011",
    "topic": "Topic 1: Binary classification",
    "level": "Basic",
    "question": "How many mutually exclusive outcomes exist in a strictly Binary classification target?",
    "options": [
      "Exactly 2 outcomes, conventionally encoded {0, 1}",
      "2 or more optional simultaneous tags",
      "Exactly 3 categories",
      "Infinite real numbers"
    ],
    "answerIndex": 0,
    "explanation": "Each record belongs to strictly one of two exhaustive binary states."
  },
  {
    "id": "logreg-mq-012",
    "topic": "Topic 1: Binary classification",
    "level": "Basic",
    "question": "Why does Binary Logistic Regression emit only ONE linear score z rather than two independent weight vectors?",
    "options": [
      "Because P(Y=0|X) is uniquely fixed as 1 - P(Y=1|X)",
      "Two weights always cause Singular Matrix errors",
      "Python integers only support 1 class",
      "Sigmoid outputs range (-1, +1)"
    ],
    "answerIndex": 0,
    "explanation": "Probability conservation across two mutually exclusive states leaves a single degree of freedom."
  },
  {
    "id": "logreg-mq-013",
    "topic": "Topic 1: Binary classification",
    "level": "Basic",
    "question": "If a cancer screening model predicts P(Malignant | X) = 0.27, what is P(Benign | X)?",
    "options": [
      "0.73 (73%)",
      "0.27 (27%)",
      "-0.27",
      "0.50"
    ],
    "answerIndex": 0,
    "explanation": "Complementary probability: 1.00 - 0.27 = 0.73."
  },
  {
    "id": "logreg-mq-014",
    "topic": "Topic 1: Binary classification",
    "level": "Intermediate",
    "question": "In Bernoulli notation P(Y=y) = p^y · (1-p)^(1-y), what does the expression simplify to when y = 1?",
    "options": [
      "p",
      "1 - p",
      "p · (1 - p)",
      "ln(p)"
    ],
    "answerIndex": 0,
    "explanation": "When y=1, p^1 * (1-p)^0 = p * 1 = p."
  },
  {
    "id": "logreg-mq-015",
    "topic": "Topic 1: Binary classification",
    "level": "Basic",
    "question": "In fraud detection (2% fraud, 98% normal), which outcome should be encoded as Positive Class (1)?",
    "options": [
      "Fraud = 1 so Precision, Recall, and F1 monitor fraud capture directly",
      "Normal = 1 because it happens more often",
      "Encode Fraud as -1 in Log-Loss formulas",
      "Class encoding has no effect on Recall"
    ],
    "answerIndex": 0,
    "explanation": "Binary metrics measure detection performance specifically against Positive Class 1."
  },
  {
    "id": "logreg-mq-016",
    "topic": "Topic 1: Binary classification",
    "level": "Intermediate",
    "question": "What happens if raw CSV labels contain dirty whitespace variants like `'Yes'`, `'yes '`, and `'YES'`?",
    "options": [
      "String encoding treats them as 3 separate fake classes unless cleaned first",
      "Python strips whitespace inside arrays automatically",
      "Logistic Regression merges case differences silently",
      "Recall turns negative"
    ],
    "answerIndex": 0,
    "explanation": "Always normalize strings with `.strip().lower()` prior to mapping {0, 1}."
  },
  {
    "id": "logreg-mq-017",
    "topic": "Topic 1: Binary classification",
    "level": "Intermediate",
    "question": "Why is `{0, 1}` required rather than `{-1, +1}` inside the standard formula `-(y ln p + (1-y) ln(1-p))`?",
    "options": [
      "At y=-1, `(1 - y)` becomes `2`, corrupting likelihood weights completely",
      "Negative numbers slow down CPU math",
      "Sigmoid only accepts zero or positive inputs",
      "Scikit-learn rejects negative targets"
    ],
    "answerIndex": 0,
    "explanation": "Bernoulli Cross-Entropy specifically assumes binary indicator y ∈ {0, 1}."
  },
  {
    "id": "logreg-mq-018",
    "topic": "Topic 1: Binary classification",
    "level": "Basic",
    "question": "In scikit-learn, what shape does `model.predict_proba(X_test)` return for 200 binary test rows?",
    "options": [
      "(200, 2) — column 0 for Class 0 and column 1 for Class 1",
      "(200,) 1D probability vector",
      "(2, 200)",
      "(200, 1)"
    ],
    "answerIndex": 0,
    "explanation": "Every row sums strictly to 1.0 across both columns; slice `[:, 1]` for P(Y=1)."
  },
  {
    "id": "logreg-mq-019",
    "topic": "Topic 1: Binary classification",
    "level": "Intermediate",
    "question": "Which sklearn argument automatically scales Log-Loss error weights inversely to rare class prevalence?",
    "options": [
      "class_weight='balanced'",
      "penalty='none'",
      "fit_intercept=False",
      "tol=1e-8"
    ],
    "answerIndex": 0,
    "explanation": "Prevents abundant Class 0 rows from overwhelming scarce minority Class 1 signals."
  },
  {
    "id": "logreg-mq-020",
    "topic": "Topic 1: Binary classification",
    "level": "Advanced",
    "question": "Why is sorting candidates by raw linear score `z` guaranteed to match sorting by probability `p = σ(z)`?",
    "options": [
      "Because Sigmoid σ(z) is strictly monotonically increasing across all ℝ",
      "Because z equals p linearly",
      "Because both truncate negative values",
      "Because Bias b sorts points"
    ],
    "answerIndex": 0,
    "explanation": "Whenever z_1 > z_2, σ(z_1) > σ(z_2) holds unconditionally without exception."
  },
  {
    "id": "logreg-mq-021",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Basic",
    "question": "How do Multiclass classification and Multi-Label tagging differ cleanly?",
    "options": [
      "Multiclass assigns ONE mutually exclusive label out of K >= 3; Multi-Label allows MULTIPLE active tags per item",
      "Multiclass uses MSE loss; Multi-Label uses OLS",
      "Multi-Label requires K <= 2",
      "They are identical names for K=3"
    ],
    "answerIndex": 0,
    "explanation": "Exam grades (Fail/Pass/Distinction) are mutually exclusive Multiclass; movie genres can be Multi-Label."
  },
  {
    "id": "logreg-mq-022",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Basic",
    "question": "For K = 5 distinct classes, how many binary classifiers are fitted by One-vs-Rest (OvR) vs One-vs-One (OvO)?",
    "options": [
      "OvR trains 5 models; OvO trains 10 pairwise models",
      "OvR trains 10 models; OvO trains 5",
      "Both train 5 models",
      "OvR trains 25 models; OvO trains 5"
    ],
    "answerIndex": 0,
    "explanation": "OvR = K = 5; OvO = K(K-1)/2 = 5*4/2 = 10."
  },
  {
    "id": "logreg-mq-023",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Basic",
    "question": "What fundamental constraint do Softmax probabilities satisfy across all K classes for any input x?",
    "options": [
      "Every P_k > 0 and Σ_{k=1}^K P_k = 1.000",
      "Each P_k sums to K",
      "Only winning P_k is positive while losers become 0",
      "OvR probabilities automatically equal 1.0"
    ],
    "answerIndex": 0,
    "explanation": "Softmax maps raw K logits onto a coherent probability distribution summing to 100%."
  },
  {
    "id": "logreg-mq-024",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Intermediate",
    "question": "If Softmax emits [0.31, 0.42, 0.27] for 3 classes [Fail, Pass, Distinction], what is the hard prediction?",
    "options": [
      "Pass (Class 1), because argmax chooses the highest probability even when < 0.50",
      "Uncertain / None because no score exceeded 0.50",
      "Distinction",
      "Fail"
    ],
    "answerIndex": 0,
    "explanation": "Multiclass selects argmax_k P_k — a winner does NOT need >50% majority against 2+ rivals!"
  },
  {
    "id": "logreg-mq-025",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Intermediate",
    "question": "Compute Softmax probabilities when all 4 logits tie equally at z = [2.0, 2.0, 2.0, 2.0].",
    "options": [
      "[0.25, 0.25, 0.25, 0.25]",
      "[0.50, 0.50, 0.0, 0.0]",
      "[1.0, 0.0, 0.0, 0.0]",
      "[2.0, 2.0, 2.0, 2.0]"
    ],
    "answerIndex": 0,
    "explanation": "Equal exponentials divide equally into 1/K = 1/4 = 0.25 each."
  },
  {
    "id": "logreg-mq-026",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Advanced",
    "question": "Why do custom Softmax implementations subtract `max(z)` from every logit before computing `exp(z_k)`?",
    "options": [
      "Prevents floating-point OverflowError for large logits without changing final ratios mathematically",
      "Doubles positive probabilities",
      "Removes negative classes permanently",
      "Forces MSE loss to vanish"
    ],
    "answerIndex": 0,
    "explanation": "Factor e^(-max_z) cancels cleanly between numerator and denominator of Softmax."
  },
  {
    "id": "logreg-mq-027",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Intermediate",
    "question": "Why is Softmax considered the exact mathematical generalization of binary Sigmoid?",
    "options": [
      "For K=2 with one reference logit z_0=0, e^z / (e^0 + e^z) equals 1 / (1 + e^(-z)) identically",
      "Softmax drops all exponentials for K=2",
      "Sigmoid averages K logits",
      "Both return (-1, +1) range"
    ],
    "answerIndex": 0,
    "explanation": "Binary Sigmoid is literally 2-class Softmax expressed with a single relative logit z."
  },
  {
    "id": "logreg-mq-028",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Intermediate",
    "question": "Why don't OvR binary classifier confidence outputs naturally sum to 1.00?",
    "options": [
      "Each Class-k vs Rest classifier is trained independently without cross-class denominator normalization",
      "Python rounds each model separately",
      "OvR forces negative probabilities",
      "Binary sigmoids sum to K"
    ],
    "answerIndex": 0,
    "explanation": "Independent Sigmoids can sum above or below 1.0 unless jointly normalized via Softmax."
  },
  {
    "id": "logreg-mq-029",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Basic",
    "question": "Why should Macro-F1 be inspected alongside overall Accuracy on an imbalanced 4-class dataset?",
    "options": [
      "Macro-F1 averages F1 equally across every class so rare classes cannot be masked by majority accuracy",
      "Macro-F1 only measures Class 0",
      "Accuracy ignores True Positives",
      "Macro-F1 ignores False Negatives"
    ],
    "answerIndex": 0,
    "explanation": "Unweighted per-class Macro averaging exposes neglected minority categories immediately."
  },
  {
    "id": "logreg-mq-030",
    "topic": "Topic 2: Multiclass classification (basic idea)",
    "level": "Advanced",
    "question": "In a 3-class linear Softmax model, along what surface do Class A and Class B tie equally?",
    "options": [
      "Where paired logits tie: (w_A - w_B)·x + (b_A - b_B) = 0, forming piecewise linear boundaries",
      "Along curved circles always",
      "Strictly on x = 0",
      "Where weights become zero"
    ],
    "answerIndex": 0,
    "explanation": "Equal Softmax probability P_A == P_B occurs strictly when linear logits z_A == z_B."
  },
  {
    "id": "logreg-mq-031",
    "topic": "Topic 3: Logistic Regression",
    "level": "Basic",
    "question": "Why is 'Logistic Regression' classified strictly as a classification algorithm despite its name?",
    "options": [
      "It linearly regresses on continuous log-odds z = w·x+b, then applies Sigmoid to classify discrete outcomes",
      "It predicts unbounded currency values",
      "It uses KMeans clustering internally",
      "It is an OLS regression wrapper"
    ],
    "answerIndex": 0,
    "explanation": "It belongs to Generalized Linear Models using the logit link for categorical targets."
  },
  {
    "id": "logreg-mq-032",
    "topic": "Topic 3: Logistic Regression",
    "level": "Basic",
    "question": "Identify the exact two mathematical steps inside a Logistic Regression forward pass.",
    "options": [
      "1) Linear score z = w^T x + b, then 2) Non-linear Sigmoid p = 1 / (1 + e^(-z))",
      "1) Sigmoid on x, then 2) OLS matrix inversion",
      "1) Euclidean distance, then 2) Majority vote",
      "1) Entropy split, then 2) Mean average"
    ],
    "answerIndex": 0,
    "explanation": "A linear hyperplane computes log-odds, which Sigmoid maps smoothly onto (0, 1)."
  },
  {
    "id": "logreg-mq-033",
    "topic": "Topic 3: Logistic Regression",
    "level": "Intermediate",
    "question": "Does setting smaller `C = 0.05` (vs `C = 10.0`) in scikit-learn `LogisticRegression` weaken or strengthen regularization?",
    "options": [
      "STRENGTHENS regularization (C = 1/λ), shrinking weights closer toward zero",
      "Weakens regularization toward overfitting",
      "Disables regularization completely",
      "Switches solver to OLS"
    ],
    "answerIndex": 0,
    "explanation": "Because C is inverse penalty strength, smaller C applies heavier shrinkage."
  },
  {
    "id": "logreg-mq-034",
    "topic": "Topic 3: Logistic Regression",
    "level": "Basic",
    "question": "Does Logistic Regression assume input features follow a normal Gaussian distribution?",
    "options": [
      "No — as a discriminative classifier it learns P(Y|X) without parametric normality assumptions on X",
      "Yes — fails unless every X is strictly Gaussian",
      "Yes — requires identical variance across all X",
      "Only works on binary X"
    ],
    "answerIndex": 0,
    "explanation": "Unlike Gaussian Naive Bayes / LDA, Logistic Regression handles binary dummies and skewed inputs directly."
  },
  {
    "id": "logreg-mq-035",
    "topic": "Topic 3: Logistic Regression",
    "level": "Intermediate",
    "question": "Why does sklearn enable L2 regularization by default inside `LogisticRegression`?",
    "options": [
      "Prevents learned weights from diverging toward infinity when classes are perfectly linearly separable",
      "Forces all coefficients equal to 1",
      "Replaces Cross-Entropy with MSE",
      "Turns binary data multiclass"
    ],
    "answerIndex": 0,
    "explanation": "On separable sets, unregularized MLE pushes ||w|| -> infinity; L2 keeps boundaries finite and well-conditioned."
  },
  {
    "id": "logreg-mq-036",
    "topic": "Topic 3: Logistic Regression",
    "level": "Intermediate",
    "question": "How does inference speed of Logistic Regression compare against K-Nearest Neighbors (KNN) on 1,000,000 training rows?",
    "options": [
      "Logistic Regression predicts in O(d) constant operations; KNN scans all 1,000,000 rows in O(N·d)",
      "KNN is faster because it stores weights",
      "Both take O(N²)",
      "Logistic Regression keeps all 1M rows in RAM"
    ],
    "answerIndex": 0,
    "explanation": "Parametric weights summarize training data into just d+1 floats!"
  },
  {
    "id": "logreg-mq-037",
    "topic": "Topic 3: Logistic Regression",
    "level": "Basic",
    "question": "Which attributes store learned slope coefficients and intercept inside a fitted sklearn `LogisticRegression`?",
    "options": [
      "`model.coef_` and `model.intercept_`",
      "`model.weights_` and `model.mean_`",
      "`model.alphas_` and `model.margin_`",
      "`model.supports_` only"
    ],
    "answerIndex": 0,
    "explanation": "Inspecting `coef_` confirms positive/negative feature impact immediately."
  },
  {
    "id": "logreg-mq-038",
    "topic": "Topic 3: Logistic Regression",
    "level": "Intermediate",
    "question": "Which regularization penalty (`penalty='l1'` vs `'l2'`) drives irrelevant feature weights exactly to `0.0`?",
    "options": [
      "L1 (`penalty='l1'`), performing sparse feature selection automatically",
      "L2 shrinks weights near zero without reaching exact 0",
      "Zero regularization",
      "Bias-only penalty"
    ],
    "answerIndex": 0,
    "explanation": "L1 diamond geometry clips uninformative coefficients cleanly to exact zero."
  },
  {
    "id": "logreg-mq-039",
    "topic": "Topic 3: Logistic Regression",
    "level": "Basic",
    "question": "How does a single artificial neuron with Sigmoid output + Binary Cross-Entropy relate to Binary Logistic Regression?",
    "options": [
      "Mathematically identical! Logistic Regression IS a single-layer Sigmoid classification neuron",
      "Completely unrelated architectures",
      "Neural neuron uses closed-form Normal Equation",
      "Logistic Regression has hidden ReLU layers"
    ],
    "answerIndex": 0,
    "explanation": "Deep classification networks stack non-linear layers feeding into a logistic regression head."
  },
  {
    "id": "logreg-mq-040",
    "topic": "Topic 3: Logistic Regression",
    "level": "Advanced",
    "question": "Why should continuous features be scaled via `StandardScaler` BEFORE regularized Logistic Regression?",
    "options": [
      "L2 penalizes Σ w_j² uniformly, unfairly constraining large-unit features and slowing solver convergence unless scaled",
      "Strings cannot convert without StandardScaler",
      "Sigmoid diverges without scaling even unregularized",
      "Scaling turns labels into {0, 1}"
    ],
    "answerIndex": 0,
    "explanation": "Uniform variance puts all weights on equal penalty footing."
  },
  {
    "id": "logreg-mq-041",
    "topic": "Topic 4: Logistic function",
    "level": "Basic",
    "question": "What is the exact output of Sigmoid σ(z) = 1 / (1 + e^(-z)) at z = 0?",
    "options": [
      "0.50",
      "0.00",
      "1.00",
      "0.25"
    ],
    "answerIndex": 0,
    "explanation": "At z=0, e^0 = 1, giving 1 / (1 + 1) = 0.50."
  },
  {
    "id": "logreg-mq-042",
    "topic": "Topic 4: Logistic function",
    "level": "Basic",
    "question": "State the mathematical Domain and Range of the Logistic Sigmoid function.",
    "options": [
      "Domain: (-∞, +∞)  |  Range: strictly open interval (0, 1)",
      "Domain: [0, 1]  |  Range: (-∞, +∞)",
      "Domain: ℝ  |  Range: (-1, +1)",
      "Domain: (0, +∞)  |  Range: [0, 1]"
    ],
    "answerIndex": 0,
    "explanation": "Takes any real logit and squeezes it asymptotically between 0 and 1."
  },
  {
    "id": "logreg-mq-043",
    "topic": "Topic 4: Logistic function",
    "level": "Basic",
    "question": "Why can't Gradient Descent directly optimize a hard binary Step function instead of smooth Sigmoid?",
    "options": [
      "A Step function has zero derivative everywhere except an undefined jump at z=0, giving Gradient Descent no slope signal",
      "Step functions return negative probabilities",
      "Step functions overflow float64",
      "Step functions take 100x slower CPU loops"
    ],
    "answerIndex": 0,
    "explanation": "Smooth differentiability is essential so gradient optimization knows direction and step size."
  },
  {
    "id": "logreg-mq-044",
    "topic": "Topic 4: Logistic function",
    "level": "Intermediate",
    "question": "If σ(+2.5) ≈ 0.924, what is σ(-2.5) without computing exponentials?",
    "options": [
      "1 - 0.924 = 0.076",
      "-0.924",
      "0.500",
      "0.462"
    ],
    "answerIndex": 0,
    "explanation": "By Sigmoid odd symmetry, σ(-z) = 1 - σ(z) always!"
  },
  {
    "id": "logreg-mq-045",
    "topic": "Topic 4: Logistic function",
    "level": "Intermediate",
    "question": "Write the exact calculus derivative dσ/dz in terms of p = σ(z).",
    "options": [
      "p · (1 - p)",
      "1 / p",
      "p²",
      "-ln(p)"
    ],
    "answerIndex": 0,
    "explanation": "Simple self-referential product requires zero extra exponential evaluations during training."
  },
  {
    "id": "logreg-mq-046",
    "topic": "Topic 4: Logistic function",
    "level": "Intermediate",
    "question": "At what point z does Sigmoid derivative σ'(z) reach its maximum value, and what is that peak slope?",
    "options": [
      "z = 0 (where p = 0.50), achieving peak slope 0.5 × 0.5 = 0.25",
      "z = +5, slope = 1.0",
      "z = -5, slope = 0.0",
      "z = +1, slope = 0.73"
    ],
    "answerIndex": 0,
    "explanation": "Slope peaks at the inflection midpoint and decays gently toward 0 in both extreme tails."
  },
  {
    "id": "logreg-mq-047",
    "topic": "Topic 4: Logistic function",
    "level": "Intermediate",
    "question": "In σ(w·x + b), what visually happens as weight magnitude |w| grows much larger (e.g., 0.5 -> 5.0)?",
    "options": [
      "The S-curve steepens sharply near x* = -b/w toward a vertical step transition",
      "The curve shifts far right without steepness change",
      "The ceiling rises from 1 to 5",
      "The curve flips upside down"
    ],
    "answerIndex": 0,
    "explanation": "Weight |w| acts strictly as steepness gain; sign(w) sets rising vs falling direction."
  },
  {
    "id": "logreg-mq-048",
    "topic": "Topic 4: Logistic function",
    "level": "Basic",
    "question": "For 1D model σ(3·x - 15), at what x does output equal 0.50?",
    "options": [
      "x = 5.0",
      "x = -15.0",
      "x = 3.0",
      "x = 0.5"
    ],
    "answerIndex": 0,
    "explanation": "Solving 3x - 15 = 0 directly gives x* = -(-15)/3 = 5.0."
  },
  {
    "id": "logreg-mq-049",
    "topic": "Topic 4: Logistic function",
    "level": "Intermediate",
    "question": "Why can naive `1 / (1 + math.exp(-z))` fail in Python when z = -900?",
    "options": [
      "exp(+900) exceeds float64 upper limit (~exp(709.78)), raising OverflowError unless written as exp(z)/(1+exp(z)) for z < 0",
      "Negative z returns complex i",
      "Division by zero occurs at z = -900",
      "Python cannot negate -900"
    ],
    "answerIndex": 0,
    "explanation": "Branch-safe implementation switches form at z < 0 so only exp(-|z|) <= 1.0 is ever evaluated!"
  },
  {
    "id": "logreg-mq-050",
    "topic": "Topic 4: Logistic function",
    "level": "Advanced",
    "question": "Simplify exact mental identity: What does σ(ln(7)) equal?",
    "options": [
      "7 / 8 = 0.875",
      "1 / 7 = 0.143",
      "ln(7)",
      "0.700"
    ],
    "answerIndex": 0,
    "explanation": "Because σ(ln(k)) = 1 / (1 + 1/k) = k / (k + 1) = 7 / 8 cleanly!"
  },
  {
    "id": "logreg-mq-051",
    "topic": "Topic 5: Probability output",
    "level": "Basic",
    "question": "If Positive probability is p = 0.80, compute its exact Odds.",
    "options": [
      "4.0 (4 to 1 in favor)",
      "0.80",
      "1.25",
      "0.20"
    ],
    "answerIndex": 0,
    "explanation": "Odds = p / (1 - p) = 0.80 / 0.20 = 4.0."
  },
  {
    "id": "logreg-mq-052",
    "topic": "Topic 5: Probability output",
    "level": "Basic",
    "question": "If Odds equal 9.0 (9:1 in favor), recover the exact Probability p.",
    "options": [
      "0.90 (9 / 10)",
      "0.09",
      "0.81",
      "1.11"
    ],
    "answerIndex": 0,
    "explanation": "p = Odds / (1 + Odds) = 9 / 10 = 0.90."
  },
  {
    "id": "logreg-mq-053",
    "topic": "Topic 5: Probability output",
    "level": "Intermediate",
    "question": "What quantity is mathematically equal to raw linear predictor `z = w^T x + b`?",
    "options": [
      "The Log-Odds (Logit): ln(p / (1 - p))",
      "Raw probability p directly",
      "Odds p / (1 - p) directly",
      "1 - p"
    ],
    "answerIndex": 0,
    "explanation": "Applying Sigmoid to Log-Odds recovers p cleanly: σ(ln(p/(1-p))) = p."
  },
  {
    "id": "logreg-mq-054",
    "topic": "Topic 5: Probability output",
    "level": "Intermediate",
    "question": "If Study_Hours coefficient is w = +0.6931 (ln 2), what happens when a student studies +1 extra hour?",
    "options": [
      "Positive PASS ODDS double (multiply by e^0.6931 = 2.0×), NOT probability doubling directly",
      "Probability adds +69.3 percentage points unconditionally",
      "Probability drops in half",
      "Decision boundary doubles"
    ],
    "answerIndex": 0,
    "explanation": "Adding w_j in log-odds space multiplies odds by exp(w_j)!"
  },
  {
    "id": "logreg-mq-055",
    "topic": "Topic 5: Probability output",
    "level": "Basic",
    "question": "Which sklearn method outputs raw linear scores `z` BEFORE applying Sigmoid?",
    "options": [
      "`.decision_function(X)`",
      "`.predict_proba(X)`",
      "`.predict(X)`",
      "`.score(X, y)`"
    ],
    "answerIndex": 0,
    "explanation": "Notice `.predict_proba(X)[:, 1]` returns probabilities in (0,1), while `.decision_function(X)` returns signed z."
  },
  {
    "id": "logreg-mq-056",
    "topic": "Topic 5: Probability output",
    "level": "Intermediate",
    "question": "Compute exact Odds Ratio when feature weight is w = -0.6931.",
    "options": [
      "0.50× — each +1 unit halves Positive odds cleanly",
      "-0.69× negative odds",
      "2.00×",
      "0.00×"
    ],
    "answerIndex": 0,
    "explanation": "Odds Ratios are always strictly positive: exp(-0.6931) = 0.50."
  },
  {
    "id": "logreg-mq-057",
    "topic": "Topic 5: Probability output",
    "level": "Basic",
    "question": "Why is `.predict_proba(X)` essential for clinical triage compared to `.predict(X)` alone?",
    "options": [
      "Distinguishes borderline uncertainty (p=0.52) from near-certainty (p=0.98) for tiered medical follow-up",
      "`.predict` crashes on medical datasets",
      "`.predict_proba` skips threshold logic forever",
      "`.predict_proba` returns discrete strings"
    ],
    "answerIndex": 0,
    "explanation": "Hard binary outputs discard valuable confidence margins."
  },
  {
    "id": "logreg-mq-058",
    "topic": "Topic 5: Probability output",
    "level": "Intermediate",
    "question": "What does a Brier Score close to 0.0 measure across probabilistic outputs?",
    "options": [
      "Sharp and accurate probability calibration against true {0, 1} labels (MSE of probabilities)",
      "Maximum number of support vectors",
      "Largest weight magnitude",
      "Exact step slope"
    ],
    "answerIndex": 0,
    "explanation": "Brier Score = (1/N) Σ (p_i - y_i)² rewards calibrated probability forecasts."
  },
  {
    "id": "logreg-mq-059",
    "topic": "Topic 5: Probability output",
    "level": "Basic",
    "question": "At `z = +2.3026`, what are Odds and Probability roughly (`ln(10) ≈ 2.3026`)?",
    "options": [
      "Odds ≈ 10.0  ->  Probability = 10 / 11 ≈ 90.9%",
      "Odds = 2.30  ->  Prob = 69.7%",
      "Odds = 1.0  ->  Prob = 50%",
      "Odds = 0.1  ->  Prob = 9.1%"
    ],
    "answerIndex": 0,
    "explanation": "Memorizing +2.303 ≈ 10× odds multiplier speeds mental log-odds estimation."
  },
  {
    "id": "logreg-mq-060",
    "topic": "Topic 5: Probability output",
    "level": "Advanced",
    "question": "After fitting StandardScaler + LogisticRegression (`x_scaled = 0` for mean input), what probability does `predict_proba` output at the dataset mean?",
    "options": [
      "σ(b) — determined solely by learned intercept bias b reflecting overall sample base rate",
      "Always exact 0.500",
      "Always 0.000",
      "Undefined DivisionError"
    ],
    "answerIndex": 0,
    "explanation": "When x_scaled = 0, w·0 + b leaves z = b cleanly."
  },
  {
    "id": "logreg-mq-061",
    "topic": "Topic 6: Classification threshold",
    "level": "Basic",
    "question": "What probability threshold τ corresponds identically to checking linear score `z >= 0`?",
    "options": [
      "τ = 0.50",
      "τ = 0.00",
      "τ = 0.25",
      "τ = 0.75"
    ],
    "answerIndex": 0,
    "explanation": "σ(0) = 0.50 maps zero logit precisely to a 50% threshold."
  },
  {
    "id": "logreg-mq-062",
    "topic": "Topic 6: Classification threshold",
    "level": "Basic",
    "question": "Lowering classification threshold τ from 0.50 down to 0.25 guarantees which effect?",
    "options": [
      "More rows predicted Class 1 -> Recall stays same or RISES, while False Positives tend to rise",
      "Recall drops sharply",
      "Model re-fits weights w automatically",
      "Precision hits 100% automatically"
    ],
    "answerIndex": 0,
    "explanation": "Relaxing the admission bar catches more true positives alongside extra borderline false alarms."
  },
  {
    "id": "logreg-mq-063",
    "topic": "Topic 6: Classification threshold",
    "level": "Basic",
    "question": "Why is a LOW threshold (e.g. τ = 0.25–0.35) chosen in Dengue/Cancer rapid screening?",
    "options": [
      "Missing a sick patient (False Negative) carries catastrophic human cost vs an extra confirmation blood test (False Positive)",
      "Lower threshold guarantees 100% Accuracy",
      "Hospitals want zero Recall",
      "Doctors dislike Probability outputs"
    ],
    "answerIndex": 0,
    "explanation": "High Recall protects patients whenever False Negatives are far worse than False Positives."
  },
  {
    "id": "logreg-mq-064",
    "topic": "Topic 6: Classification threshold",
    "level": "Basic",
    "question": "Why do Spam Auto-Quarantine filters favor a HIGH threshold (e.g. τ = 0.85)?",
    "options": [
      "Blocking an urgent bank/interview email (False Positive) harms users badly, requiring high Precision certainty",
      "Spam must achieve high Recall only",
      "High threshold prevents overfitting during fit",
      "Sigmoid breaks below 0.5"
    ],
    "answerIndex": 0,
    "explanation": "High Precision minimizes annoying/harmful False Positives."
  },
  {
    "id": "logreg-mq-065",
    "topic": "Topic 6: Classification threshold",
    "level": "Intermediate",
    "question": "Using Bayes optimal rule τ* = Cost(FP) / (Cost(FP) + Cost(FN)), compute τ* when FP verification costs ₹50 and missing Fraud (FN) costs ₹950.",
    "options": [
      "τ* = 50 / (50 + 950) = 0.05 (5%)",
      "τ* = 0.95 (95%)",
      "τ* = 0.50",
      "τ* = 0.20"
    ],
    "answerIndex": 0,
    "explanation": "Even 5% fraud risk yields negative expectation if missed ₹950 dwarfs ₹50 OTP check!"
  },
  {
    "id": "logreg-mq-066",
    "topic": "Topic 6: Classification threshold",
    "level": "Intermediate",
    "question": "Does altering decision threshold τ require re-running `.fit()` on training data?",
    "options": [
      "No — weights (w, b) stay frozen; apply `(probs >= tau)` directly to predicted probabilities",
      "Yes — Logistic Regression must retrain per threshold",
      "Only bias b must retrain",
      "Yes unless solver is saga"
    ],
    "answerIndex": 0,
    "explanation": "Separating probability estimation from decision thresholding lets teams adjust policy cheaply."
  },
  {
    "id": "logreg-mq-067",
    "topic": "Topic 6: Classification threshold",
    "level": "Intermediate",
    "question": "Which split should NEVER be used to tune optimal classification threshold τ?",
    "options": [
      "Final held-out Test set (tune τ strictly on Validation / CV folds instead)",
      "Validation fold",
      "K-Fold cross-validation out-of-fold probabilities",
      "Domain cost ratio formula"
    ],
    "answerIndex": 0,
    "explanation": "Selecting τ against Test labels leaks test feedback slightly, biasing reported metrics."
  },
  {
    "id": "logreg-mq-068",
    "topic": "Topic 6: Classification threshold",
    "level": "Intermediate",
    "question": "What equivalent linear logit cutoff z_cutoff enforces probability threshold τ = 0.75?",
    "options": [
      "z >= ln(0.75 / 0.25) = ln(3) ≈ +1.0986",
      "z >= 0.75",
      "z >= -1.0986",
      "z >= 0.0"
    ],
    "answerIndex": 0,
    "explanation": "Apply Logit inverse directly to target τ."
  },
  {
    "id": "logreg-mq-069",
    "topic": "Topic 6: Classification threshold",
    "level": "Intermediate",
    "question": "Why is Precision-Recall (PR) Curve often more revealing than ROC Curve on 0.5% rare fraud data?",
    "options": [
      "Huge True Negative counts keep ROC FPR artificially tiny, whereas PR highlights FP spikes directly against small TP",
      "PR Curve ignores False Positives",
      "ROC cannot measure thresholds",
      "PR Curve hits 1.0 even on blind models"
    ],
    "answerIndex": 0,
    "explanation": "Precision's denominator (TP+FP) strips out overwhelming TN dilution."
  },
  {
    "id": "logreg-mq-070",
    "topic": "Topic 6: Classification threshold",
    "level": "Advanced",
    "question": "Suppose sorted test positives rank cleanly (`AUC = 0.94`), yet Recall@0.50 is near zero on 2% rare data. Likely fix?",
    "options": [
      "Model ranking works great — simply tune threshold τ downward from 0.50 cleanly to suit rare class priors!",
      "Discard Logistic Regression as broken",
      "Multiply test features by 10",
      "Delete Intercept b"
    ],
    "answerIndex": 0,
    "explanation": "Always verify probability distribution & ROC-AUC before assuming model failure!"
  },
  {
    "id": "logreg-mq-071",
    "topic": "Topic 7: Decision boundary",
    "level": "Basic",
    "question": "What geometric shape does binary Logistic Regression's decision boundary form in 2D feature space `(x₁, x₂)`?",
    "options": [
      "A straight line: w₁x₁ + w₂x₂ + b = 0",
      "A parabola",
      "Axis-aligned decision tree boxes",
      "Concentric circles automatically"
    ],
    "answerIndex": 0,
    "explanation": "One linear equation in two variables strictly traces a straight line."
  },
  {
    "id": "logreg-mq-072",
    "topic": "Topic 7: Decision boundary",
    "level": "Basic",
    "question": "For 2D boundary `3x₁ + 6x₂ - 18 = 0`, solve the slope (dx₂/dx₁) and x₂-intercept.",
    "options": [
      "Slope = -0.5, x₂-intercept = +3.0",
      "Slope = +2.0, x₂-intercept = -18",
      "Slope = -3.0, x₂-intercept = +6.0",
      "Slope = +0.5, x₂-intercept = +3.0"
    ],
    "answerIndex": 0,
    "explanation": "6x₂ = -3x₁ + 18  =>  x₂ = -0.5x₁ + 3.0."
  },
  {
    "id": "logreg-mq-073",
    "topic": "Topic 7: Decision boundary",
    "level": "Intermediate",
    "question": "Which direction does weight vector `w = [w₁, w₂]` point geometrically relative to the separating line?",
    "options": [
      "Strictly perpendicular (normal) to the line pointing toward Positive Class 1 half-space",
      "Parallel along the boundary line",
      "Strictly horizontally along x₁",
      "Toward the origin (0,0)"
    ],
    "answerIndex": 0,
    "explanation": "Moving parallel to w produces maximal ascent in z = w·x + b."
  },
  {
    "id": "logreg-mq-074",
    "topic": "Topic 7: Decision boundary",
    "level": "Basic",
    "question": "What does increasing bias `b` from -5 to -2 do visually to boundary `w₁x₁ + w₂x₂ + b = 0`?",
    "options": [
      "Translates the separating line parallelly without changing slope or tilt",
      "Rotates the line 45 degrees",
      "Bends the straight line into an S-curve",
      "Reverses w₁ and w₂"
    ],
    "answerIndex": 0,
    "explanation": "Slope `-w₁/w₂` stays completely invariant when intercept b changes."
  },
  {
    "id": "logreg-mq-075",
    "topic": "Topic 7: Decision boundary",
    "level": "Intermediate",
    "question": "Compute signed perpendicular distance from `(4, 3)` to `3x₁ + 4x₂ - 9 = 0` (`||w|| = 5`).",
    "options": [
      "(12 + 12 - 9) / 5 = +3.0 units on Positive Class side",
      "+15.0 units",
      "-3.0 units",
      "+1.8 units"
    ],
    "answerIndex": 0,
    "explanation": "Distance = (w·x + b) / sqrt(w₁² + w₂²) = 15 / 5 = +3.0."
  },
  {
    "id": "logreg-mq-076",
    "topic": "Topic 7: Decision boundary",
    "level": "Intermediate",
    "question": "Why fails a single linear hyperplane on a clean 2D XOR corner pattern `(0,0),(1,1)->0` vs `(0,1),(1,0)->1`?",
    "options": [
      "Opposite corners share identical labels so any straight cut leaves at least 1 corner on the wrong side (max 75% accuracy)",
      "Sigmoid crashes at zero",
      "XOR has 4 classes",
      "XOR probabilities violate sum=1"
    ],
    "answerIndex": 0,
    "explanation": "Opposite diagonals cannot be linearly separated in raw 2D space without feature interaction `x₁·x₂`."
  },
  {
    "id": "logreg-mq-077",
    "topic": "Topic 7: Decision boundary",
    "level": "Intermediate",
    "question": "Which basis-expanded feature lets Logistic Regression separate an inner circle `x₁² + x₂² < R²` cleanly?",
    "options": [
      "Quadratic radial features `x₁²` and `x₂²`",
      "Shifting origin by +1",
      "StandardScaler alone",
      "Removing bias term b"
    ],
    "answerIndex": 0,
    "explanation": "Linear equation `-x₁² - x₂² + R² = 0` slices concentric rings cleanly!"
  },
  {
    "id": "logreg-mq-078",
    "topic": "Topic 7: Decision boundary",
    "level": "Intermediate",
    "question": "If all learned weights AND bias multiply by `3` (`w->3w, b->3b`), how does the τ = 0.50 boundary move?",
    "options": [
      "Exact same position! Only probability transition steepness tightens across it",
      "Shifts 3× closer to origin",
      "Rotates perpendicular",
      "Flips Class 0 and Class 1"
    ],
    "answerIndex": 0,
    "explanation": "Solving `3(w·x + b) = 0` simplifies directly back to `w·x + b = 0`."
  },
  {
    "id": "logreg-mq-079",
    "topic": "Topic 7: Decision boundary",
    "level": "Basic",
    "question": "What happens geometrically if you force `fit_intercept=False` (`b = 0`)?",
    "options": [
      "Restricts separating boundary to pass forcibly through coordinate origin (0, 0)",
      "Eliminates all feature weights",
      "Converts classifier into KNN",
      "Fixes overfitting everywhere"
    ],
    "answerIndex": 0,
    "explanation": "Without intercept offset b, uncentered classes separated away from (0,0) suffer massive bias."
  },
  {
    "id": "logreg-mq-080",
    "topic": "Topic 7: Decision boundary",
    "level": "Intermediate",
    "question": "Compare Logistic Regression boundary vs Decision Tree boundaries on diagonal threshold `x₁ + x₂ >= 10`.",
    "options": [
      "Logistic Regression nails it in 1 smooth line; Decision Tree approximates diagonally via noisy axis-aligned stair steps",
      "Decision Tree fits diagonal lines smoothly in 1 split",
      "Both draw circles",
      "Neither can split x₁ + x₂ >= 10"
    ],
    "answerIndex": 0,
    "explanation": "Linear combinations effortlessly handle tilted relationships without axis staircases."
  },
  {
    "id": "logreg-mq-081",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Basic",
    "question": "Which loss function does standard binary Logistic Regression minimize during training?",
    "options": [
      "Binary Cross-Entropy (Log Loss)",
      "Mean Squared Error (MSE)",
      "Mean Absolute Error (MAE)",
      "Hinge Margin Loss"
    ],
    "answerIndex": 0,
    "explanation": "Log Loss emerges straight from Bernoulli Maximum Likelihood Estimation (MLE)."
  },
  {
    "id": "logreg-mq-082",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Intermediate",
    "question": "Why do we avoid training Logistic Sigmoid weights with Mean Squared Error `(y - σ(z))²`?",
    "options": [
      "Yields a non-convex wavy objective where flat Sigmoid saturation tails stall gradients slowly",
      "MSE cannot evaluate binary integers",
      "Log Loss is non-convex while MSE is convex",
      "MSE always crashes Python floats"
    ],
    "answerIndex": 0,
    "explanation": "Log Loss restores convexity AND cancels vanishing `σ'(z)` factors!"
  },
  {
    "id": "logreg-mq-083",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Intermediate",
    "question": "Evaluate initial Binary Cross-Entropy loss when all weights start at 0 (`p = 0.50` for every row).",
    "options": [
      "ln(2) ≈ 0.6931 nats",
      "0.0000",
      "0.5000",
      "1.0000"
    ],
    "answerIndex": 0,
    "explanation": "Since `-ln(0.5) = ln(2) ≈ 0.6931`, any trained model ending above 0.693 on balanced training failed!"
  },
  {
    "id": "logreg-mq-084",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Intermediate",
    "question": "What is the exact partial derivative `∂J/∂w_j` of unregularized Binary Log-Loss wrt weight w_j?",
    "options": [
      "(1 / N) · Σ (p_i - y_i) · x_{i,j}",
      "(1 / N) · Σ (y_i - p_i)²",
      "(2 / N) · Σ p_i(1-p_i)",
      "Σ ln(p_i) / x_j"
    ],
    "answerIndex": 0,
    "explanation": "Chain rule cancellation with Sigmoid leaves crisp residual `(p - y) * x_j`."
  },
  {
    "id": "logreg-mq-085",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Basic",
    "question": "In Gradient Descent `w_new = w - η · grad`, why is the minus sign mandatory?",
    "options": [
      "Gradient points uphill toward steepest ascent; subtracting steps downhill toward minimum loss",
      "Minus sign flips Sigmoid upside down",
      "Minus avoids negative weights",
      "Plus sign minimizes faster"
    ],
    "answerIndex": 0,
    "explanation": "Adding `+ η · grad` runs Gradient Ascent, exploding loss rapidly!"
  },
  {
    "id": "logreg-mq-086",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Intermediate",
    "question": "Should bias `b` be penalized inside the L2 regularization term `(λ / 2N) ||w||²`?",
    "options": [
      "No — exclude intercept `b` so regularization does not pull overall class prevalence unfairly toward 50%",
      "Yes — always square `b` twice",
      "Yes unless classes are balanced",
      "Bias has no derivative"
    ],
    "answerIndex": 0,
    "explanation": "Regularization shrinks slope complexity without distorting baseline log-odds."
  },
  {
    "id": "logreg-mq-087",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Basic",
    "question": "What usually resolves `ConvergenceWarning: lbfgs failed to converge (max_iter reached)` fastest & cleanest?",
    "options": [
      "Standardizing input features with `StandardScaler` (and raising `max_iter` if still tight)",
      "Removing target labels",
      "Deleting L2 penalty",
      "Lowering `max_iter` to 10"
    ],
    "answerIndex": 0,
    "explanation": "Unscaled features create razor-narrow optimization canyons that stall second-order solvers."
  },
  {
    "id": "logreg-mq-088",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Intermediate",
    "question": "If a model predicts `p = 0.01` on a sample whose actual label is `y = 1`, roughly what Log Loss penalty does that single mistake pay?",
    "options": [
      "-ln(0.01) ≈ 4.605 (huge penalty!)",
      "0.010",
      "0.693",
      "0.980"
    ],
    "answerIndex": 0,
    "explanation": "Confident false negatives trigger steep logarithmic loss corrections."
  },
  {
    "id": "logreg-mq-089",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Intermediate",
    "question": "Why wrap `p` with `[1e-15, 1 - 1e-15]` clipping inside custom Log-Loss loops?",
    "options": [
      "Prevents `math.log(0)` ValueError if float64 underflows p to exact 0.0 or 1.0",
      "Forces all predictions between 0.2 and 0.8",
      "Doubles solver learning rate",
      "Turns Log Loss into MAE"
    ],
    "answerIndex": 0,
    "explanation": "Safe epsilon bounding prevents crashes cleanly without changing smooth accuracy."
  },
  {
    "id": "logreg-mq-090",
    "topic": "Topic 8: Training Logistic Regression",
    "level": "Advanced",
    "question": "Why is Logistic Regression guaranteed to converge to a single unique minimum cost under proper step size?",
    "options": [
      "Its Log-Loss objective is strictly convex (positive semi-definite Hessian), containing zero spurious local minima",
      "Scikit-learn tries 100 random seeds",
      "Bias eliminates valleys",
      "Sigmoids are linear functions"
    ],
    "answerIndex": 0,
    "explanation": "Convexity ensures deterministic global optimum regardless of zero vs small initial weights."
  },
  {
    "id": "logreg-mq-091",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Basic",
    "question": "During live production scoring on unseen test rows, how must `StandardScaler` be called?",
    "options": [
      "Call `.transform(X_new)` ONLY using frozen training mean & variance — NEVER `.fit_transform()`!",
      "Always `.fit_transform(X_new)` per customer",
      "Skip scaling at serving time",
      "Fit scaler on train+test combined"
    ],
    "answerIndex": 0,
    "explanation": "Calling fit_transform on one live applicant outputs zeros `(x - x)/std = 0`!"
  },
  {
    "id": "logreg-mq-092",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Basic",
    "question": "Why does `model.predict([6.0, 82.0])` throw ValueError in scikit-learn?",
    "options": [
      "Single prediction expects a 2D array of shape `(1, n_features)` i.e. `[[6.0, 82.0]]`",
      "Floats cannot represent features",
      "6.0 is larger than 1.0",
      "Model only accepts strings"
    ],
    "answerIndex": 0,
    "explanation": "Rows represent observations; wrap single samples cleanly as nested 2D list `[[...]]`."
  },
  {
    "id": "logreg-mq-093",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Intermediate",
    "question": "How can a fast C/embedded IoT controller classify at cutoff τ = 0.60 WITHOUT computing `exp()`?",
    "options": [
      "Check linear sum directly against `z >= ln(0.60 / 0.40) ≈ +0.4055`!",
      "Simply average input features directly",
      "Replace exp with sin()",
      "Run StandardScaler twice"
    ],
    "answerIndex": 0,
    "explanation": "Because Sigmoid is strictly monotonic, `σ(z) >= τ` solves identically to `z >= logit(τ)`!"
  },
  {
    "id": "logreg-mq-094",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Intermediate",
    "question": "Why verify `model.classes_` before slicing `model.predict_proba(X)[:, 1]` when targets are strings?",
    "options": [
      "Alphabetical sorting puts `'Approved'` at index 0 and `'Rejected'` at index 1! Checking `classes_` avoids inverting predictions silently",
      "String targets break `.fit()`",
      "`[:, 1]` always returns Class 0",
      "`classes_` re-scales outputs"
    ],
    "answerIndex": 0,
    "explanation": "Mapping targets explicitly `{ 'Rejected': 0, 'Approved': 1 }` avoids alphabetical inversions permanently."
  },
  {
    "id": "logreg-mq-095",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Basic",
    "question": "What is 'Train–Serve Skew' in production classifiers?",
    "options": [
      "Discrepancy between training preprocessing (column order, units, scaling, imputation) and live serving feature preparation",
      "Skewed target balance during training",
      "Using too few epochs",
      "L1 penalty sparsity"
    ],
    "answerIndex": 0,
    "explanation": "Packaging preprocessing + classifier into `sklearn.pipeline.Pipeline` eliminates train-serve skew cleanly."
  },
  {
    "id": "logreg-mq-096",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Intermediate",
    "question": "Suppose a live customer arrives in a production form with `Missing Value (NaN)` in Salary. How should inference fill it?",
    "options": [
      "Use the exact frozen TRAINING median/mean stored inside the saved pipeline Imputer",
      "Fill with 0.0 silently",
      "Fill with Test batch mean",
      "Raise server 500 crash"
    ],
    "answerIndex": 0,
    "explanation": "Zero biases dots wildly; frozen training median preserves consistent scaling."
  },
  {
    "id": "logreg-mq-097",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Intermediate",
    "question": "In Python dictionary scoring (`payload = {'att': 85, 'hrs': 6}`), what silent disaster happens if code calls `list(payload.values())`?",
    "options": [
      "Swapped JSON key order multiplies Attendance against Weight_Hours silently without any runtime error!",
      "Python rejects unordered floats",
      "Sigmoid throws OverflowError",
      "Bias doubles"
    ],
    "answerIndex": 0,
    "explanation": "Always extract explicitly by ordered schema names: `[payload[col] for col in FEATURE_ORDER]`."
  },
  {
    "id": "logreg-mq-098",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Basic",
    "question": "How does unseen categorical text (`City='Siliguri'`) avoid crashing `OneHotEncoder` at inference?",
    "options": [
      "Initialize encoder with `OneHotEncoder(handle_unknown='ignore')` during training",
      "Drop strings randomly at serve time",
      "Convert letters to ASCII totals",
      "Set max_iter=10"
    ],
    "answerIndex": 0,
    "explanation": "Encodes unseen categories cleanly as all-zero indicator columns."
  },
  {
    "id": "logreg-mq-099",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Intermediate",
    "question": "In 3-class inference where `.predict_proba` returns `[0.22, 0.43, 0.35]`, what class does `.predict()` output?",
    "options": [
      "Class 1 (0.43), picking argmax across columns",
      "Rejects prediction because max < 0.50",
      "Class 2",
      "Class 0"
    ],
    "answerIndex": 0,
    "explanation": "Multiclass hard prediction always picks the highest Softmax class."
  },
  {
    "id": "logreg-mq-100",
    "topic": "Topic 9: Prediction of class labels",
    "level": "Basic",
    "question": "Why persist `(probability, threshold_used, predicted_label)` rather than only `0/1` inside production audit logs?",
    "options": [
      "Preserves confidence strength for dispute audits, gray-band human review, and offline threshold backtesting",
      "Reduces JSON bytes",
      "Required for StandardScaler syntax",
      "Eliminates feature drift automatically"
    ],
    "answerIndex": 0,
    "explanation": "Audit trails with exact probabilities pay off hugely when policies evolve."
  },
  {
    "id": "logreg-mq-101",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Basic",
    "question": "Using `z = 0.85·Hours + 0.04·Attend - 6.80`, compute logit z for Tuhina (Hours=5, Attend=80%).",
    "options": [
      "z = +0.65 (P(Pass) ≈ 65.7%)",
      "z = -0.65 (P ≈ 34.3%)",
      "z = +2.83 (P ≈ 94.4%)",
      "z = 0.00 (P = 50.0%)"
    ],
    "answerIndex": 0,
    "explanation": "0.85(5) + 0.04(80) - 6.80 = 4.25 + 3.20 - 6.80 = +0.65."
  },
  {
    "id": "logreg-mq-102",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Basic",
    "question": "What happens if `Attendance = 0.80` (decimal fraction) is plugged accidentally into `0.04·Attend` trained on `0–100` percentages?",
    "options": [
      "0.04×0.80 = 0.032 instead of 3.20, pulling logit down -3.17 points and flagging strong students FAIL!",
      "No difference mathematically",
      "Sigmoid rescales percentages automatically",
      "Turns Pass to 100%"
    ],
    "answerIndex": 0,
    "explanation": "Unit parity between training and prediction inputs is mandatory."
  },
  {
    "id": "logreg-mq-103",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Intermediate",
    "question": "With weight `w_hours = +0.85`, adding +1 focused daily study hour changes Pass Odds by what factor?",
    "options": [
      "e^0.85 ≈ 2.34× higher Pass Odds",
      "+85 percentage points probability",
      "0.85× lower odds",
      "1.04×"
    ],
    "answerIndex": 0,
    "explanation": "Exponentiating coefficient yields multiplicative Odds Ratio."
  },
  {
    "id": "logreg-mq-104",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Basic",
    "question": "For Debangshu (Hours=4, Attend=75%), compute exact z and decision at default cutoff τ = 0.50.",
    "options": [
      "z = 3.40 + 3.00 - 6.80 = -0.40 -> P ≈ 40.1% -> FAIL / Early Intervention",
      "z = +0.40 -> PASS",
      "z = -2.70 -> 6.3%",
      "z = +1.70 -> PASS"
    ],
    "answerIndex": 0,
    "explanation": "Sitting at 40.1%, early mentoring alerts help raise hours before finals!"
  },
  {
    "id": "logreg-mq-105",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Intermediate",
    "question": "At Attendance = 80% (`0.04×80 = 3.20`), what minimum daily Study Hours places a learner right at 50% (z = 0)?",
    "options": [
      "(6.80 - 3.20) / 0.85 ≈ 4.24 hours/day",
      "6.80 hours/day",
      "2.00 hours/day",
      "8.00 hours/day"
    ],
    "answerIndex": 0,
    "explanation": "Linear boundary solve transforms weights directly into actionable study schedules."
  },
  {
    "id": "logreg-mq-106",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Intermediate",
    "question": "How many hours substitution rate equals +10% higher Attendance (`0.40` logit)?",
    "options": [
      "0.40 / 0.85 ≈ 0.47 daily study hours (~28 minutes/day)",
      "10 hours/day",
      "4.0 hours/day",
      "0.04 hours/day"
    ],
    "answerIndex": 0,
    "explanation": "Compare feature contributions directly via `Δx₁ = (w₂·Δx₂) / w₁`."
  },
  {
    "id": "logreg-mq-107",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Basic",
    "question": "Why might Sukanta Hui use an alert threshold τ = 0.65 (flagging everyone with `P(Pass) < 0.65`)?",
    "options": [
      "To offer supportive doubt-clearing clinics early to borderline 52%–64% students too",
      "To lower batch passing rates",
      "Because τ=0.65 makes z equal zero",
      "Because accuracy only measures <0.65"
    ],
    "answerIndex": 0,
    "explanation": "Preventive coaching values Recall of vulnerable learners far over inconvenience of extra review."
  },
  {
    "id": "logreg-mq-108",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Intermediate",
    "question": "For Tuhina (z = +0.65, P = 65.7%), verify exact Odds of passing.",
    "options": [
      "e^+0.65 ≈ 1.916 (Check: 0.657 / 0.343 ≈ 1.915)",
      "0.657",
      "0.500",
      "3.430"
    ],
    "answerIndex": 0,
    "explanation": "exp(z) always equals p / (1 - p) cleanly."
  },
  {
    "id": "logreg-mq-109",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Basic",
    "question": "Why is intercept bias strongly negative (-6.80) in this student model?",
    "options": [
      "Zero hours + zero attendance yields negligible baseline pass chance (`σ(-6.8) ≈ 0.11%`) until study accumulates",
      "Forces negative accuracy",
      "Indicates bug in gradient descent",
      "Cancels weight w1"
    ],
    "answerIndex": 0,
    "explanation": "Intercept anchors baseline probability at (0, 0)."
  },
  {
    "id": "logreg-mq-110",
    "topic": "Topic 10: Worked Example 1 (Pass/Fail)",
    "level": "Advanced",
    "question": "At `Hours=8, Attend=100%` (`z=+4.0`, `P=98.2%`), why does studying +2 MORE hours lift P only +1.5%?",
    "options": [
      "Sigmoid upper tail approaches 1.0 asymptotically, creating diminishing marginal probability gains once deep past boundary",
      "Weight w1 shrinks at high hours",
      "Sigmoid caps at 98.2%",
      "Negative bias overtakes Hours"
    ],
    "answerIndex": 0,
    "explanation": "Borderline students (p ≈ 0.50) see steepest gains per hour (`w₁ × 0.25`)."
  },
  {
    "id": "logreg-mq-111",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Basic",
    "question": "Compute logit z in `0.045·Income(₹k) + 0.080·(CIBIL/10) - 8.20` for Income=₹80k, CIBIL=780.",
    "options": [
      "z = 3.60 + 6.24 - 8.20 = +1.64 (P ≈ 83.8%)",
      "z = -1.64 (P ≈ 16.2%)",
      "z = +0.26 (P ≈ 56.5%)",
      "z = +3.23"
    ],
    "answerIndex": 0,
    "explanation": "Clears strict τ = 0.65 automated approval threshold comfortably!"
  },
  {
    "id": "logreg-mq-112",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Intermediate",
    "question": "Applicant B (₹60k, CIBIL 720) scores `z = +0.26` (`P = 56.5%`). Under prudent bank policy (`Auto-Approve >= 0.65`, `Review 0.50–0.65`), what action happens?",
    "options": [
      "Routed to Manual Underwriting Review instead of blind auto-approval",
      "Instant Auto-Approve",
      "Instant Permanent Reject",
      "Retrain weights"
    ],
    "answerIndex": 0,
    "explanation": "Protects loan portfolio from borderline ambiguity."
  },
  {
    "id": "logreg-mq-113",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Advanced",
    "question": "If Good Loan yields ₹15,000 net profit and Bad Default loses ₹60,000 principal, compute Expected Profit at P(Safe) = 70%.",
    "options": [
      "0.70(15,000) - 0.30(60,000) = 10,500 - 18,000 = -₹7,500 LOSS!",
      "+₹45,000 profit",
      "+₹10,500 profit",
      "Exact ₹0 break-even"
    ],
    "answerIndex": 0,
    "explanation": "A 70% probability still loses expected Rupees when default loss is 4× interest margin!"
  },
  {
    "id": "logreg-mq-114",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Advanced",
    "question": "Same ₹15,000 gain vs ₹60,000 default loss: what minimum break-even P(Safe) threshold τ* avoids losses?",
    "options": [
      "τ* = 60,000 / (60,000 + 15,000) = 0.80 (80%)",
      "0.20 (20%)",
      "0.50 (50%)",
      "0.25 (25%)"
    ],
    "answerIndex": 0,
    "explanation": "Bayesian cost threshold matches exact zero-expectation profitability."
  },
  {
    "id": "logreg-mq-115",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Basic",
    "question": "Why do financial regulators appreciate Logistic Regression over opaque deep ensembles for credit decisions?",
    "options": [
      "Auditable positive/negative weights map directly into explicit adverse-action rejection reason codes",
      "Logistic Regression always gets 100% Recall",
      "Deep networks cannot predict [0,1]",
      "Logistic Regression requires no training labels"
    ],
    "answerIndex": 0,
    "explanation": "Regulatory compliance requires clear explanation of credit denial factors."
  },
  {
    "id": "logreg-mq-116",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Intermediate",
    "question": "Why is filling 'New-to-Credit / Missing CIBIL' with `0` dangerous in credit scoring?",
    "options": [
      "Treating missing CIBIL as 0 drags credit logit lower than worst 300 defaulters! Use an indicator flag + median instead",
      "Zero causes ZeroDivisionError in Sigmoid",
      "Zero makes probability 1.0",
      "Scikit-learn deletes 0 rows"
    ],
    "answerIndex": 0,
    "explanation": "Preserve missingness semantics explicitly without artificial zero spikes."
  },
  {
    "id": "logreg-mq-117",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Intermediate",
    "question": "Over 5 years, rupee salary inflation doubles nominal income from ₹50k to ₹100k while real affordability stays unchanged. What risk threatens fixed Income weights?",
    "options": [
      "Data / Concept Drift inflates approvals unfairly unless income adjusts to Debt-to-Income (EMI/Income) ratios",
      "Sigmoid shrinks weights automatically",
      "CIBIL cancels salary inflation",
      "Bias doubles automatically"
    ],
    "answerIndex": 0,
    "explanation": "Scale-free financial ratios resist currency inflation naturally."
  },
  {
    "id": "logreg-mq-118",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Basic",
    "question": "Every +50 point CIBIL boost (`ΔX₂ = +5`) raises repayment logit by +0.40 (`0.08×5`). What Odds Ratio is that?",
    "options": [
      "e^0.40 ≈ 1.49× (+49% higher safe repayment odds)",
      "0.40×",
      "5.00×",
      "+40% flat probability"
    ],
    "answerIndex": 0,
    "explanation": "Exponentiate weight × step size cleanly."
  },
  {
    "id": "logreg-mq-119",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Intermediate",
    "question": "What is Rejection Inference Bias in banking training data?",
    "options": [
      "Training records observe repayment ground truth ONLY for historically approved applicants, missing unapproved leads",
      "Rejecting too many loans in test split",
      "Bias term b being negative",
      "Overfitting Income weight"
    ],
    "answerIndex": 0,
    "explanation": "Models see a selection-biased sample of past underwriting policies."
  },
  {
    "id": "logreg-mq-120",
    "topic": "Topic 11: Worked Example 2 (Loan Approval)",
    "level": "Basic",
    "question": "Applicant A (₹40k, CIBIL 600) scores `z = -1.60` (`P = 16.8%`). Compute its Binary Log Loss if they actually defaulted (`y = 0`).",
    "options": [
      "-ln(1 - 0.168) = -ln(0.832) ≈ 0.184 (tiny accurate loss!)",
      "-ln(0.168) ≈ 1.784",
      "0.832",
      "1.600"
    ],
    "answerIndex": 0,
    "explanation": "For True Class y = 0, Log Loss evaluates -ln(1 - p)."
  },
  {
    "id": "logreg-mq-121",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Basic",
    "question": "Using `z = 0.72·Tickets + 0.06·Hike% - 3.20`, what Odds Ratio does EACH +1 unresolved support ticket add to Churn?",
    "options": [
      "e^0.72 ≈ 2.05× (DOUBLES churn odds per ticket!)",
      "+72% linear probability",
      "0.72× reduction",
      "+1.06×"
    ],
    "answerIndex": 0,
    "explanation": "Direct operational warning linking unresolved support load to subscriber loss."
  },
  {
    "id": "logreg-mq-122",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Basic",
    "question": "Susmita (3 tickets, 10% hike) gets `z = -0.44`, `P(Churn) = 39.2%`. Why does `model.predict()` (τ=0.50) fail to warn on her?",
    "options": [
      "39.2% < 0.50 default cutoff, so default predict() emits 0 unless outreach threshold lowers to ~0.35",
      "Sigmoid crashes on negative z",
      "Tickets had weight 0",
      "0.392 rounds up to 1"
    ],
    "answerIndex": 0,
    "explanation": "Lowering proactive threshold τ = 0.35 catches churning subscribers early!"
  },
  {
    "id": "logreg-mq-123",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Intermediate",
    "question": "How many % tariff bill hike equals the same churn damage as +1 support ticket (`w_tickets=0.72, w_hike=0.06`)?",
    "options": [
      "0.72 / 0.06 = +12% bill hike!",
      "+1.2% bill hike",
      "+72% bill hike",
      "+6% bill hike"
    ],
    "answerIndex": 0,
    "explanation": "Weight ratio compares distinct feature levers on equal logit footing."
  },
  {
    "id": "logreg-mq-124",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Intermediate",
    "question": "Retaining a ₹3,600 CLV broadband subscriber costs a ₹200 loyalty credit. Why do economics strongly favor low Recall thresholds like τ=0.35?",
    "options": [
      "False Negatives forfeit ₹3,600 lifetime revenue vs tiny ₹200 False Positive voucher cost",
      "Lower τ raises accuracy on 95% non-churn data",
      "Vouchers guarantee 100% Precision",
      "CLV cancels Sigmoid"
    ],
    "answerIndex": 0,
    "explanation": "Asymmetric Rupee value justifies catching far more potential churners."
  },
  {
    "id": "logreg-mq-125",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Intermediate",
    "question": "Why is including feature `Sim_Deactivation_Fee_Charged` catastrophic inside churn training?",
    "options": [
      "Severe Target Leakage — generated ONLY after customer already cancelled!",
      "Raises L2 penalty cleanly",
      "Improves live unseen production AUC",
      "Scales tickets cleanly"
    ],
    "answerIndex": 0,
    "explanation": "Always freeze observation windows strictly 14–30 days PRIOR to churn label date."
  },
  {
    "id": "logreg-mq-126",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Basic",
    "question": "Debangshu (5 tickets, 25% hike) computes `z = +1.90`. Roughly what probability & odds does he show?",
    "options": [
      "Odds ≈ 6.69  ->  P(Churn) ≈ 87.0%",
      "P ≈ 13.0%",
      "P ≈ 50.0%",
      "P ≈ 99.9%"
    ],
    "answerIndex": 0,
    "explanation": "High emergency retention risk requiring immediate support resolution."
  },
  {
    "id": "logreg-mq-127",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Intermediate",
    "question": "If a call center can only phone the top 10% riskiest subscribers monthly, which metric guides success best?",
    "options": [
      "Recall@Top10% / Top-Decile Lift (measuring churn capture inside highest-ranked probabilities)",
      "Overall Accuracy at τ=0.50",
      "R-squared",
      "MSE"
    ],
    "answerIndex": 0,
    "explanation": "Matches evaluation directly to finite human call-center capacity."
  },
  {
    "id": "logreg-mq-128",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Basic",
    "question": "Why combine passive usage telemetry (`days_since_login`) alongside support ticket counts?",
    "options": [
      "Some churners quit silently without opening complaints — passive drops catch silent exits too!",
      "Support tickets only accept strings",
      "Passive metrics replace Sigmoid",
      "Prevents OverflowError"
    ],
    "answerIndex": 0,
    "explanation": "Silent departures escape ticket-only features."
  },
  {
    "id": "logreg-mq-129",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Intermediate",
    "question": "Write Net Rupee Gain formula across confusion outcomes when Retention Save yields ₹3,400 net (`CLV - Offer`) and wasted Offer costs ₹200.",
    "options": [
      "Net_Rupees = TP × 3,400 - FP × 200",
      "Net_Rupees = TN × 3,600 - FN × 200",
      "Net_Rupees = Accuracy × 10,000",
      "Net_Rupees = TP + FP"
    ],
    "answerIndex": 0,
    "explanation": "Optimizing τ across expected Net Rupees maximizes real financial impact."
  },
  {
    "id": "logreg-mq-130",
    "topic": "Topic 12: Worked Example 3 (Customer Churn)",
    "level": "Basic",
    "question": "If a loyal 5-year customer receives negative weight `w_tenure = -0.18` per month, what does it signify?",
    "options": [
      "Each extra loyal month REDUCES churn odds (`exp(-0.18) ≈ 0.835×`)",
      "Each month raises churn risk",
      "Buggy negative probability",
      "Zero impact on logit"
    ],
    "answerIndex": 0,
    "explanation": "Protective traits carry negative weights on risk events."
  },
  {
    "id": "logreg-mq-131",
    "topic": "Topic 13: Practice Problems",
    "level": "Basic",
    "question": "Evaluate forward score `z = 0.6(5) + 0.05(60) - 5.5` and resulting prediction at τ = 0.50.",
    "options": [
      "z = +0.50  ->  p ≈ 62.2%  ->  Class 1",
      "z = -0.50  ->  p ≈ 37.8%  ->  Class 0",
      "z = 0.00  ->  p = 50.0%",
      "z = +1.50  ->  p ≈ 81.8%"
    ],
    "answerIndex": 0,
    "explanation": "0.6(5) + 0.05(60) - 5.5 = 3.0 + 3.0 - 5.5 = +0.50 > 0."
  },
  {
    "id": "logreg-mq-132",
    "topic": "Topic 13: Practice Problems",
    "level": "Intermediate",
    "question": "Find exact value of σ(ln(4)) without any calculator.",
    "options": [
      "4 / (4 + 1) = 0.80",
      "0.20",
      "0.25",
      "1.386"
    ],
    "answerIndex": 0,
    "explanation": "Identity σ(ln(k)) = k / (k + 1) gives 4/5 = 0.80 immediately."
  },
  {
    "id": "logreg-mq-133",
    "topic": "Topic 13: Practice Problems",
    "level": "Intermediate",
    "question": "Find exact value of σ(-ln(9)) without any calculator.",
    "options": [
      "1 / (1 + 9) = 0.10",
      "0.90",
      "0.80",
      "0.111"
    ],
    "answerIndex": 0,
    "explanation": "-ln(9) = ln(1/9) => Odds=1/9 => p = 1/10 = 0.10!"
  },
  {
    "id": "logreg-mq-134",
    "topic": "Topic 13: Practice Problems",
    "level": "Intermediate",
    "question": "Perform 1 Gradient Descent update on single sample `(x=2, y=1)` where current `w=0.0, b=0.0` (`p=0.50`) and `η=0.6`.",
    "options": [
      "grad_w = (0.5 - 1)*2 = -1.0  =>  w_new = 0 - 0.6(-1.0) = +0.60",
      "w_new = -0.60",
      "w_new = +0.30",
      "w_new = 0.00"
    ],
    "answerIndex": 0,
    "explanation": "Because true label y=1 exceeds predicted p=0.50 at positive x=2, weight climbs toward +0.60."
  },
  {
    "id": "logreg-mq-135",
    "topic": "Topic 13: Practice Problems",
    "level": "Basic",
    "question": "Given confusion tally TP=18, FP=2, TN=75, FN=5 across 100 emails, compute Precision and Recall.",
    "options": [
      "Precision = 18/20 = 90%; Recall = 18/23 ≈ 78.3%",
      "Precision = 78.3%; Recall = 90%",
      "Precision = 93%; Recall = 90%",
      "Precision = 18/75 = 24%"
    ],
    "answerIndex": 0,
    "explanation": "Precision = TP/(TP+FP) = 18/20; Recall = TP/(TP+FN) = 18/23."
  },
  {
    "id": "logreg-mq-136",
    "topic": "Topic 13: Practice Problems",
    "level": "Intermediate",
    "question": "Solve x* where `z = 4.0·x - 10.0` reaches probability p = 0.75 (`ln(3) ≈ 1.099`).",
    "options": [
      "(10.0 + 1.099) / 4.0 ≈ 2.775",
      "2.500",
      "0.750",
      "3.000"
    ],
    "answerIndex": 0,
    "explanation": "4x - 10 = ln(3) => 4x = 11.099 => x ≈ 2.775."
  },
  {
    "id": "logreg-mq-137",
    "topic": "Topic 13: Practice Problems",
    "level": "Intermediate",
    "question": "Compute L2 penalty `(λ / 2N) Σ w_j²` for `w = [3.0, -4.0]`, `b = 10.0`, `λ = 0.2`, `N = 5`.",
    "options": [
      "(0.2 / 10) * (9 + 16) = 0.02 × 25 = 0.50 (b=10.0 excluded!)",
      "0.02 × 125 = 2.50",
      "5.00",
      "0.25"
    ],
    "answerIndex": 0,
    "explanation": "Always exclude bias intercept b from L2 regularization sum!"
  },
  {
    "id": "logreg-mq-138",
    "topic": "Topic 13: Practice Problems",
    "level": "Basic",
    "question": "Check reverse sanity loop: if student computes `z = +1.0` -> `p = 0.7311`, what must `math.log(p / (1 - p))` equal?",
    "options": [
      "+1.00 (matches original z back identically!)",
      "0.00",
      "+0.7311",
      "-1.00"
    ],
    "answerIndex": 0,
    "explanation": "Logit is the exact mathematical inverse of Sigmoid."
  },
  {
    "id": "logreg-mq-139",
    "topic": "Topic 13: Practice Problems",
    "level": "Intermediate",
    "question": "Evaluate average Binary Log-Loss over 2 points: `(y=1, p=0.90)` and `(y=0, p=0.40)` (`-ln(0.9)≈0.105`, `-ln(0.6)≈0.511`).",
    "options": [
      "(0.105 + 0.511) / 2 = 0.308",
      "(0.105 + 0.916) / 2 = 0.511",
      "0.616",
      "-0.308"
    ],
    "answerIndex": 0,
    "explanation": "Watch carefully: second sample has y=0, so use 1 - 0.40 = 0.60!"
  },
  {
    "id": "logreg-mq-140",
    "topic": "Topic 13: Practice Problems",
    "level": "Basic",
    "question": "Which Python bug causes negative Log-Loss outputs during homework drills?",
    "options": [
      "Omission of the leading minus sign in `-(y*ln(p) + (1-y)*ln(1-p))`",
      "Using math.exp(-z)",
      "Using tau=0.50",
      "Scaling inputs first"
    ],
    "answerIndex": 0,
    "explanation": "Because ln(p) < 0 for p < 1, the leading minus sign guarantees non-negative cost!"
  },
  {
    "id": "logreg-mq-141",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "A pipeline executes `StandardScaler` -> `PolynomialFeatures(2)` -> `LogisticRegression(C=0.5)`. Why does this classify concentric circular datasets accurately?",
    "options": [
      "Quadratic features expand circles into flat linear planes cleanly, while C=0.5 controls overfitting across higher terms",
      "StandardScaler bends straight lines into circles",
      "C=0.5 invokes KMeans inside sklearn",
      "LogisticRegression drops Sigmoid on degree 2"
    ],
    "answerIndex": 0,
    "explanation": "Combines basis expansion geometry + convex optimization + L2 shrinkage."
  },
  {
    "id": "logreg-mq-142",
    "topic": "Integrated Synthesis",
    "level": "Advanced",
    "question": "After `SMOTE` synthetic oversampling balances a 2% fraud training split to 50/50, why does `.predict_proba()` report inflated probabilities on unseen real test rows?",
    "options": [
      "Training prior odds jumped from 2:98 -> 50:50, shifting intercept b upward until recalibrated or threshold-tuned on untouched validation data",
      "SMOTE shrinks all weights to 0",
      "StandardScaler fails on SMOTE",
      "Log-Loss becomes MSE"
    ],
    "answerIndex": 0,
    "explanation": "Balancing priors shifts intercept log-odds by `ln((50/50)/(2/98))` ≈ +3.89!"
  },
  {
    "id": "logreg-mq-143",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "Which debugging step catches BOTH target column leakage (`post-outcome column`) AND `Pass=0, Fail=1` flipped labels fastest?",
    "options": [
      "Training a quick baseline + printing sorted `.coef_` weights alongside feature names to inspect unreasonable signs or extreme weights",
      "Increasing max_iter to 10,000",
      "Changing solver from lbfgs to liblinear",
      "Deleting intercept b"
    ],
    "answerIndex": 0,
    "explanation": "White-box coefficient inspection reveals absurd weights & sign flips in 10 seconds."
  },
  {
    "id": "logreg-mq-144",
    "topic": "Integrated Synthesis",
    "level": "Advanced",
    "question": "Why is Logistic Regression + custom cost threshold `τ*` still widely deployed in modern fintech alongside tree ensembles?",
    "options": [
      "Natural Log-Loss probability calibration + fast O(d) serving + transparent Odds Ratio compliance audits",
      "Zero scaling sensitivity under L2",
      "Automatic handling of missing values without imputers",
      "Infinite non-linear XOR capability without features"
    ],
    "answerIndex": 0,
    "explanation": "Reliability, speed, calibration, and explainability remain unmatched for regulated scoring."
  },
  {
    "id": "logreg-mq-145",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "Arrange full supervised Logistic Regression workflow chronologically: (A) Tune τ on Validation, (B) Stratified Train/Val/Test Split, (C) Fit Scaler+Model on Train, (D) Evaluate once on locked Test.",
    "options": [
      "B -> C -> A -> D",
      "C -> B -> A -> D",
      "A -> B -> C -> D",
      "B -> A -> D -> C"
    ],
    "answerIndex": 0,
    "explanation": "Zero test/validation leakage strictly preserves out-of-sample reliability."
  },
  {
    "id": "logreg-mq-146",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "A student trains two models: Model A achieves Train Acc=99%, Test AUC=0.58; Model B achieves Train Acc=82%, Test AUC=0.84. Which wins and why?",
    "options": [
      "Model B wins decisively — Model A overfit training noise with excessive features or huge C, losing real generalization",
      "Model A wins because 99% Train Acc is nearly perfect",
      "Both tie equally",
      "Increase C further on Model A"
    ],
    "answerIndex": 0,
    "explanation": "Unseen validation/test ranking governs deployment quality exclusively."
  },
  {
    "id": "logreg-mq-147",
    "topic": "Integrated Synthesis",
    "level": "Advanced",
    "question": "When transforming binary Logistic Regression into 3-class Multinomial Logistic Regression on features d=5, total learnable scalars equal:",
    "options": [
      "K×(d + 1) = 3×(5 + 1) = 18 scalars (3 weight vectors of length 5 + 3 intercepts)",
      "5 + 1 = 6 scalars",
      "3×5 = 15 with zero bias",
      "10 scalars"
    ],
    "answerIndex": 0,
    "explanation": "Multiclass maintains one weight row + one intercept per output class."
  },
  {
    "id": "logreg-mq-148",
    "topic": "Integrated Synthesis",
    "level": "Basic",
    "question": "Which change leaves hard `z >= 0` predictions completely unchanged while making predicted probabilities closer to 0.50?",
    "options": [
      "Dividing all weights and bias equally by constant 2 (stronger L2 shrinkage effect)",
      "Adding +3.0 to bias b alone",
      "Flipping sign of w1 only",
      "Dropping StandardScaler"
    ],
    "answerIndex": 0,
    "explanation": "`(w/2)·x + (b/2) = 0` keeps the same zero hyperplane while compressing logit magnitude."
  },
  {
    "id": "logreg-mq-149",
    "topic": "Integrated Synthesis",
    "level": "Intermediate",
    "question": "If a Barrackpore medical clinic switches target focus from Precision to 98% Recall while weights stay identical, which dial adjusts?",
    "options": [
      "Threshold τ shifts DOWNWARD on `.predict_proba()`, catching nearly every sick case cleanly",
      "Regularization C changes at inference time",
      "Bias sets to -10",
      "Switch from Binary to KMeans"
    ],
    "answerIndex": 0,
    "explanation": "Post-training threshold tuning modifies sensitivity without touching learned weights."
  },
  {
    "id": "logreg-mq-150",
    "topic": "Integrated Synthesis",
    "level": "Basic",
    "question": "Final mastery invariant: Complete the identity linking Linear Logit, Odds, and Sigmoid cleanly: `P(Y=1|x) = ...`",
    "options": [
      "σ(z) = 1/(1 + e^(-z)) = Odds / (1 + Odds), where z = w^T x + b = ln(Odds)",
      "w^T x + b directly",
      "1 / (1 + z)",
      "ln(w^T x) / (1 - w^T x)"
    ],
    "answerIndex": 0,
    "explanation": "Unifies linear geometry, odds interpretation, probability output, and convex Log Loss into one framework."
  }
];

export default questions;
