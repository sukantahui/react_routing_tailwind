/**
 * Topic 6: Naive Bayes classification workflow
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t6-q1",
    "question": "Outline the 5 sequential phases of a leak-free Naive Bayes project.",
    "shortAnswer": "Split (Stratified) -> Feature Encode/Scale (inside Pipeline) -> .fit() sufficient stats -> Log-space .predict_proba() -> Confusion Matrix/F1 audit.",
    "explanation": "Strict separation preserves honest test estimates.",
    "hint": "Never fit vectorizers on combined test rows!",
    "level": "Basic",
    "codeExample": "make_pipeline(TfidfVectorizer(), MultinomialNB()).fit(X_tr, y_tr)"
  },
  {
    "id": "nb-t6-q2",
    "question": "Why doesn't Naive Bayes need a learning rate or `max_iter` hyperparameter?",
    "shortAnswer": "Parameters have closed-form analytical frequency / mean-variance estimators—no gradient descent loop exists.",
    "explanation": "Single-pass exact sufficient statistics.",
    "hint": "Non-iterative closed-form fit!",
    "level": "Basic",
    "codeExample": "# Zero epochs needed!"
  },
  {
    "id": "nb-t6-q3",
    "question": "What is the training and prediction Big-O time complexity of MultinomialNB?",
    "shortAnswer": "Training: O(N · d_avg) single scan; Inference: O(K · d_active) sparse dot products.",
    "explanation": "Zero feature entries are skipped automatically in sparse matrices.",
    "hint": "Sparse speed!",
    "level": "Intermediate",
    "codeExample": "# Runs on 100k docs in ~50ms"
  },
  {
    "id": "nb-t6-q4",
    "question": "How do you pick hyperparameter `alpha` cleanly?",
    "shortAnswer": "Run `StratifiedKFold` `GridSearchCV` over candidate values like `[0.01, 0.1, 0.5, 1.0, 2.0, 5.0]` optimizing validation F1 or log-loss.",
    "explanation": "Small α suits large clean corpora; larger α protects sparse data.",
    "hint": "Never guess α blindly on test labels!",
    "level": "Intermediate",
    "codeExample": "GridSearchCV(pipe, {'multinomialnb__alpha': [0.1, 0.5, 1.0]})"
  },
  {
    "id": "nb-t6-q5",
    "question": "What happens to unknown unseen words during test scoring in `PurePythonNaiveBayes`?",
    "shortAnswer": "Ignored cleanly outside vocabulary V because adding identical dummy probabilities to all classes leaves ranking unchanged.",
    "explanation": "Standard Sklearn `CountVectorizer` behavior too.",
    "hint": "OOV tokens are dropped during vectorization.",
    "level": "Intermediate",
    "codeExample": "if tok in self.vocab: score += ..."
  },
  {
    "id": "nb-t6-q6",
    "question": "How can we inspect which words drive predictions after training `MultinomialNB`?",
    "shortAnswer": "Subtract `feature_log_prob_[0]` from `feature_log_prob_[1]` and sort largest positive & negative log-odds tokens.",
    "explanation": "Provides instant transparent model explainability.",
    "hint": "Difference in log likelihoods!",
    "level": "Intermediate",
    "codeExample": "log_odds = clf.feature_log_prob_[1] - clf.feature_log_prob_[0]"
  },
  {
    "id": "nb-t6-q7",
    "question": "Why is Naive Bayes recommended as the first baseline model on any new text classification problem?",
    "shortAnswer": "Near-instant training, strong out-of-the-box accuracy, tiny memory, and highlights dataset leaks immediately.",
    "explanation": "Compare deep models against this benchmark!",
    "hint": "Fast baseline benchmark.",
    "level": "Basic",
    "codeExample": "# Always benchmark NB before LSTM/BERT"
  },
  {
    "id": "nb-t6-q8",
    "question": "Does MultinomialNB work on sparse CSR matrices (`scipy.sparse`)?",
    "shortAnswer": "Yes — natively operates on sparse CSR matrices without converting to huge dense RAM arrays!",
    "explanation": "Crucial for 50,000+ column vocabularies.",
    "hint": "Zero dense memory blowup!",
    "level": "Intermediate",
    "codeExample": "# CountVectorizer returns scipy.sparse.csr_matrix"
  },
  {
    "id": "nb-t6-q9",
    "question": "When training incrementally with `.partial_fit()`, what argument is mandatory on the FIRST call?",
    "shortAnswer": "`classes=np.array([...])` listing all possible label values upfront.",
    "explanation": "Otherwise the classifier wouldn't know future classes from batch 1.",
    "hint": "Pass `classes=[0, 1]` on first batch.",
    "level": "Intermediate",
    "codeExample": "clf.partial_fit(X_b, y_b, classes=[0, 1])"
  },
  {
    "id": "nb-t6-q10",
    "question": "Why is `X_test @ W^T + b` exact for `MultinomialNB` joint log-likelihood?",
    "shortAnswer": "Because `count(w_j, d) · log P(w_j | C_k)` sums cleanly across vocabulary as a linear matrix dot product plus `log P(C_k)`!",
    "explanation": "Super-fast vectorized inference.",
    "hint": "Linear in token counts!",
    "level": "Advanced",
    "codeExample": "jll = X @ clf.feature_log_prob_.T + clf.class_log_prior_"
  },
  {
    "id": "nb-t6-q11",
    "question": "Wait—if NB is linear in log-counts (`w·x + b`), how does it differ from Logistic Regression?",
    "shortAnswer": "Weights `w` come from generative word probabilities without gradient optimization across all features jointly.",
    "explanation": "Closed-form independent weights vs iterative coupled weights.",
    "hint": "Generative vs Discriminative training!",
    "level": "Advanced",
    "codeExample": "# NB: analytical counts; LogReg: coupled SGD/LBFGS"
  },
  {
    "id": "nb-t6-q12",
    "question": "What metric should replace plain Accuracy in a 98%-Ham vs 2%-Spam test set?",
    "shortAnswer": "Precision, Recall, F1-score, and Precision-Recall AUC focused on Spam.",
    "explanation": "Predicting 'Ham' blindly gets 98% accuracy yet catches 0% spam!",
    "hint": "Majority dummy gets 98%!",
    "level": "Basic",
    "codeExample": "f1_score(y_test, preds, pos_label='Spam')"
  },
  {
    "id": "nb-t6-q13",
    "question": "Suppose an unseen document is completely empty (0 known tokens). What does `PurePythonNaiveBayes` return?",
    "shortAnswer": "Normalized Class Priors `[P(C_0), P(C_1)]`.",
    "explanation": "Zero likelihood terms leaves only `class_log_prior`.",
    "hint": "Falls back cleanly to priors!",
    "level": "Basic",
    "codeExample": "clf.predict_proba([]) == priors"
  },
  {
    "id": "nb-t6-q14",
    "question": "Why should stop-word removal be tested carefully rather than blindly enabled in workflows?",
    "shortAnswer": "Words like 'not', 'no', 'never', or 'you/your' can carry vital sentiment or spam/phishing clues!",
    "explanation": "Verify via cross-validation before stripping.",
    "hint": "Don't delete 'not' in sentiment tasks!",
    "level": "Intermediate",
    "codeExample": "# Custom stop_words excluding negations"
  },
  {
    "id": "nb-t6-q15",
    "question": "Which pipeline component guards categorical encoding inside CV?",
    "shortAnswer": "`ColumnTransformer` combining `OrdinalEncoder(handle_unknown='use_encoded_value')` for `CategoricalNB` and numeric scaling cleanly.",
    "explanation": "Zero unknown-category crashes on validation folds.",
    "hint": "Always test unseen categories in CV!",
    "level": "Advanced",
    "codeExample": "OrdinalEncoder(handle_unknown='use_encoded_value', unknown_value=-1)"
  },
  {
    "id": "nb-t6-q16",
    "question": "What happens if training labels contain rare typos like `'Spamm'` vs `'Spam'`?",
    "shortAnswer": "NB creates a spurious third class with count=1! Clean target labels before fitting.",
    "explanation": "Always audit `y.value_counts()`.",
    "hint": "Garbage labels create fake priors!",
    "level": "Basic",
    "codeExample": "y = y.str.strip().str.lower()"
  },
  {
    "id": "nb-t6-q17",
    "question": "How big is a serialized Naive Bayes model compared to KNN?",
    "shortAnswer": "KNN stores all N×d training samples (GBs); NB stores only K×d parameter weights (KBs)!",
    "explanation": "Huge production RAM & container size savings.",
    "hint": "Parametric summary vs raw dataset storage.",
    "level": "Basic",
    "codeExample": "# NB: O(K*d) space; KNN: O(N*d) space"
  },
  {
    "id": "nb-t6-q18",
    "question": "How do you handle class imbalance if `MultinomialNB` favors long documents from major class?",
    "shortAnswer": "Switch to `ComplementNB` or apply L2 normalization / `TfidfVectorizer` sublinear TF.",
    "explanation": "Document length normalization stops long-email counts dominating.",
    "hint": "Look up `ComplementNB` + `norm='l2'`.",
    "level": "Advanced",
    "codeExample": "ComplementNB(norm=True)"
  },
  {
    "id": "nb-t6-q19",
    "question": "Does `GaussianNB` require feature scaling before `.fit()`?",
    "shortAnswer": "Not required mathematically—per-coordinate standardization `(x-μ)/σ` absorbs linear scales automatically!",
    "explanation": "Contrast sharply with KNN where scaling is mandatory.",
    "hint": "Scale-invariant per dimension.",
    "level": "Intermediate",
    "codeExample": "# KNN needs StandardScaler; GaussianNB does not!"
  },
  {
    "id": "nb-t6-q20",
    "question": "How can you combine Naive Bayes with Random Forest or Logistic Regression in an ensemble?",
    "shortAnswer": "Add Naive Bayes' predicted `.predict_proba()` or log-odds as a clean low-variance meta-feature (NB-SVM / Stacking).",
    "explanation": "Classic winning Kaggle NLP technique (Wang & Manning NB-SVM).",
    "hint": "Stacking or NB log-count ratio features.",
    "level": "Advanced",
    "codeExample": "StackingClassifier([('nb', MultinomialNB()), ('lr', LogisticRegression())])"
  },
  {
    "id": "nb-t6-q21",
    "question": "Why should punctuation & HTML tags normally be stripped in NLP NB workflows?",
    "shortAnswer": "Raw `<div>` tags inflate vocabulary V unnecessarily with HTML noise unrelated to true class semantics.",
    "explanation": "Clean text normalization sharpens true signal words.",
    "hint": "Clean HTML before tokenizing.",
    "level": "Basic",
    "codeExample": "re.sub(r'<[^>]+>', ' ', raw_html)"
  },
  {
    "id": "nb-t6-q22",
    "question": "What error triggers if `CategoricalNB` receives a test category index larger than any seen in `X_train`?",
    "shortAnswer": "IndexError (`index out of bounds`) unless `min_categories` is set appropriately!",
    "explanation": "Always fix `min_categories` or encode unknowns cleanly.",
    "hint": "Check `CategoricalNB(min_categories=...)`.",
    "level": "Advanced",
    "codeExample": "CategoricalNB(min_categories=max_cats)"
  },
  {
    "id": "nb-t6-q23",
    "question": "How do you verify whether `alpha=1.0` over-smooths a tiny dataset?",
    "shortAnswer": "Sweep `alpha` across `[0.01, 0.1, 0.5, 1.0, 2.0]` on Validation Log-Loss & F1.",
    "explanation": "Smaller α fits empirical counts tighter when vocab V is huge relative to N.",
    "hint": "Validate α via CV curve!",
    "level": "Intermediate",
    "codeExample": "for a in [0.05, 0.1, 0.5, 1.0]: ..."
  },
  {
    "id": "nb-t6-q24",
    "question": "Does Naive Bayes require GPU acceleration for 50,000 text samples?",
    "shortAnswer": "No — CPU NumPy/SciPy sparse matrix operations train and score in fractions of a second.",
    "explanation": "Zero GPU cost in production.",
    "hint": "CPU-native linear speed.",
    "level": "Basic",
    "codeExample": "# Trains on CPU in <0.1s"
  },
  {
    "id": "nb-t6-q25",
    "question": "Why are Topics 7 and 8 specialized applications of this Topic 6 workflow?",
    "shortAnswer": "Text & Spam Classification specialize this exact workflow using tokenization, Bag-of-Words/TF-IDF vocabularies, and Multinomial/Bernoulli NB.",
    "explanation": "NLP is Naive Bayes' single most iconic deployment area.",
    "hint": "Text preprocessing -> MultinomialNB pipeline!",
    "level": "Basic",
    "codeExample": "# Text -> Tokens -> Counts -> MultinomialNB"
  }
];

export default questions;
