/**
 * Topic 6: KNN classification
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t6-q1",
    "question": "Write the canonical step-by-step KNN classification pipeline.",
    "shortAnswer": "Stratified Split -> Impute & Scale inside Pipeline -> CV Tune (K, weights, p) -> Evaluate locked Test set once.",
    "explanation": "Prevents data leakage and train-serve skew cleanly.",
    "hint": "Split -> Pipeline(Impute, Scale, KNN) -> CV -> Test.",
    "level": "Basic",
    "codeExample": "Pipeline([('scaler', StandardScaler()), ('knn', KNeighborsClassifier())])"
  },
  {
    "id": "knn-t6-q2",
    "question": "Why MUST `StandardScaler` fit strictly inside each Cross-Validation training fold?",
    "shortAnswer": "Fitting scaler on whole X_train before CV lets validation fold means/variances peek into training scales.",
    "explanation": "Sklearn `Pipeline` automates leakage-free fold scaling cleanly.",
    "hint": "Keep validation folds strictly unseen during preprocessing!",
    "level": "Intermediate",
    "codeExample": "# Pipeline refits scaler inside each CV fold automatically"
  },
  {
    "id": "knn-t6-q3",
    "question": "What parameter grid syntax tunes `n_neighbors` inside a Pipeline step named `'knn'`?",
    "shortAnswer": "`'knn__n_neighbors'` (double underscore separator).",
    "explanation": "Forgetting `'knn__'` throws `ValueError: Invalid parameter`.",
    "hint": "StepName + '__' + ParameterName.",
    "level": "Basic",
    "codeExample": "grid = {'knn__n_neighbors': [3, 5, 7], 'knn__p': [1, 2]}"
  },
  {
    "id": "knn-t6-q4",
    "question": "Can `KNeighborsClassifier` directly classify a 4-class target without `OneVsRestClassifier`?",
    "shortAnswer": "Yes — neighborhood mode voting supports K_classes >= 3 natively.",
    "explanation": "Directly tallies counts across all observed classes in `N_K(q)`.",
    "hint": "Zero OvR overhead.",
    "level": "Basic",
    "codeExample": "# Natively multiclass across any set of discrete labels!"
  },
  {
    "id": "knn-t6-q5",
    "question": "How can KNN draw circular or XOR decision shapes that straight Logistic Regression fails on?",
    "shortAnswer": "By letting local nearest neighbors vote inside each corner/ring region without forcing one global straight line.",
    "explanation": "Automatic non-linear adaptability.",
    "hint": "Local proximity handles XOR & nested circles easily.",
    "level": "Intermediate",
    "codeExample": "# XOR corners cleanly separated by 1-NN or 3-NN!"
  },
  {
    "id": "knn-t6-q6",
    "question": "Why always compare KNN against Logistic Regression AND a Dummy Baseline?",
    "shortAnswer": "If simple O(d) Logistic Regression achieves the same test F1 as O(N·d) KNN, Logistic Regression is far cheaper and safer to deploy!",
    "explanation": "Accuracy isn't everything — serving speed & memory count too.",
    "hint": "Simpler model wins ties!",
    "level": "Intermediate",
    "codeExample": "# Compare Val F1, Inference ms, and Model MB together"
  },
  {
    "id": "knn-t6-q7",
    "question": "What happens if someone pickles `knn` alone WITHOUT pickling the `StandardScaler`?",
    "shortAnswer": "New production inputs stay unscaled while `knn` compares them against standardized coordinates — garbage predictions!",
    "explanation": "Always export the single combined Pipeline object.",
    "hint": "Pipeline bundles scaler + instance store permanently.",
    "level": "Basic",
    "codeExample": "# Save the whole Pipeline, never bare knn!"
  },
  {
    "id": "knn-t6-q8",
    "question": "How do you tune threshold `τ = 0.35` cleanly on `KNeighborsClassifier`?",
    "shortAnswer": "Extract `probs = pipe.predict_proba(X_val)[:, 1]`, then threshold `preds = (probs >= 0.35).astype(int)`.",
    "explanation": "Lets KNN prioritize Recall cleanly on medical/fraud problems just like Logistic Regression.",
    "hint": "Threshold applies to `.predict_proba()` identically.",
    "level": "Intermediate",
    "codeExample": "y_pred = [1 if p >= 0.35 else 0 for p in probs]"
  },
  {
    "id": "knn-t6-q9",
    "question": "Why check `np.unique(y_pred, return_counts=True)` during imbalanced testing?",
    "shortAnswer": "Verifies the classifier isn't predicting 100% Class 0 blindly despite decent overall accuracy.",
    "explanation": "Quick sanity check catching collapsed classifiers.",
    "hint": "Confirm positive predictions actually fire!",
    "level": "Basic",
    "codeExample": "# Ensure predicted positive count > 0 on imbalanced sets"
  },
  {
    "id": "knn-t6-q10",
    "question": "Compare KNN Confusion Matrix when outliers exist near the boundary with K=1 vs K=7.",
    "shortAnswer": "K=1 exhibits isolated FP/FN blips right near noisy points; K=7 smooths boundary mistakes cleanly.",
    "explanation": "Inspecting actual misclassified rows reveals whether small K overfits.",
    "hint": "Smooth K reduces boundary noise errors.",
    "level": "Intermediate",
    "codeExample": "# Visualize misclassified samples in 2D to spot noisy K=1 pockets"
  },
  {
    "id": "knn-t6-q11",
    "question": "What does `stratify=y` inside `train_test_split` prevent?",
    "shortAnswer": "Prevents random sampling from accidentally starving Test or Train splits of rare minority examples.",
    "explanation": "Vital for preserving local neighborhood density uniformly.",
    "hint": "Matches class ratios across both splits.",
    "level": "Basic",
    "codeExample": "train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)"
  },
  {
    "id": "knn-t6-q12",
    "question": "Why set `random_state=42` on `train_test_split` even though KNN itself is deterministic?",
    "shortAnswer": "Splitting randomly changes WHICH rows sit in the reference bank; fixing seed ensures reproducible K benchmarking!",
    "explanation": "Keeps before/after feature comparisons fair.",
    "hint": "Deterministic split -> reproducible CV comparison.",
    "level": "Basic",
    "codeExample": "# Reproducible splits during K hyperparameter sweeps"
  },
  {
    "id": "knn-t6-q13",
    "question": "How does KNNImputer leverage KNN before classification?",
    "shortAnswer": "Predicts missing numeric feature values for a sample from the K nearest complete rows in `X_train`!",
    "explanation": "Often cleaner than flat global column median when features correlate strongly.",
    "hint": "Nearest peers estimate missing measurements.",
    "level": "Intermediate",
    "codeExample": "# Fit KNNImputer strictly on X_train before downstream classifier"
  },
  {
    "id": "knn-t6-q14",
    "question": "What silent danger occurs if `X` contains both raw features AND an ID column like `Student_Roll_No = 1001..1500`?",
    "shortAnswer": "Roll Number spans 500 units wide, dominating distance sums completely so KNN matches arbitrary registration numbers instead of exam performance!",
    "explanation": "Drop non-predictive IDs, timestamps, and serial columns strictly BEFORE scaling and KNN!",
    "hint": "IDs hijack Euclidean distance unless dropped!",
    "level": "Intermediate",
    "codeExample": "# Strictly drop Student_ID / Roll_No before distance calculations!"
  },
  {
    "id": "knn-t6-q15",
    "question": "Check: What if a pipeline forgets `OneHotEncoder(handle_unknown='ignore')` when categorical strings arrive?",
    "shortAnswer": "Test inference throws `ValueError: Found unknown categories` on any unseen district name!",
    "explanation": "Defensive encoding keeps live inference resilient.",
    "hint": "Always guard unseen categories.",
    "level": "Intermediate",
    "codeExample": "OneHotEncoder(handle_unknown='ignore', sparse_output=False)"
  },
  {
    "id": "knn-t6-q16",
    "question": "Explain why `MinMaxScaler` vs `StandardScaler` behaves slightly differently if extreme feature outliers exist.",
    "shortAnswer": "One extreme outlier shrinks normal `MinMaxScaler` rows tightly near 0, whereas `StandardScaler` (or `RobustScaler`) preserves normal point spacing better unless bounded `[0, 1]` bounds are wanted.",
    "explanation": "Test both scalers inside CV when numeric outliers exist!",
    "hint": "RobustScaler resists outlier range compression.",
    "level": "Advanced",
    "codeExample": "# Compare StandardScaler vs RobustScaler in CV on skewed incomes"
  },
  {
    "id": "knn-t6-q17",
    "question": "Verify sanity: After StandardScaler, what happens to a One-Hot `0/1` dummy feature if scaled?",
    "shortAnswer": "Minor scaling adjustment balances its variance cleanly against standardized continuous columns (0/1 stays valid indicator spacing, ~variance 1).",
    "explanation": "Or keep `0/1` unscaled if matching unit-range MinMax continuous features `[0, 1]`.",
    "hint": "Both approaches common; compare via CV!",
    "level": "Advanced",
    "codeExample": "# MinMax [0,1] naturally matches binary 0/1 range!"
  },
  {
    "id": "knn-t6-q18",
    "question": "When does KNN outperform Logistic Regression dramatically in tabular benchmarks?",
    "shortAnswer": "Non-linear spatial boundaries, geographic lat/lon clusters, multi-modal pockets, and XOR interactions where `d` stays compact (`d <= 15`).",
    "explanation": "Spatial/geographic coordinate clustering is classic KNN territory!",
    "hint": "Lat/Lon geospatial classification = classic KNN win!",
    "level": "Basic",
    "codeExample": "# Lat/Lon zone lookup naturally favors KNN over linear hyperplanes"
  },
  {
    "id": "knn-t6-q19",
    "question": "Compute F1 score sanity check for KNN Confusion Matrix: TP=45, FP=5, TN=40, FN=10.",
    "shortAnswer": "Prec = 45/50 = 0.90; Rec = 45/55 = 0.818; F1 = 2(0.90)(0.818)/(0.90+0.818) ≈ 0.857 (85.7%).",
    "explanation": "Same metric math applies universally to every binary classifier.",
    "hint": "Harmonic mean of Precision & Recall.",
    "level": "Basic",
    "codeExample": "f1 = 2*45 / (2*45 + 5 + 10)"
  },
  {
    "id": "knn-t6-q20",
    "question": "Why keep `X_train` memory footprint monitored when automating nightly pipeline updates?",
    "shortAnswer": "Since KNN appends stored rows permanently, capping window (e.g. rolling last 50k clean observations) stabilizes memory and latency SLAs.",
    "explanation": "Prevents slow creeping RAM bloat.",
    "hint": "Sliding window bounds lazy N.",
    "level": "Intermediate",
    "codeExample": "# Keep rolling clean prototype bank if data streams indefinitely"
  },
  {
    "id": "knn-t6-q21",
    "question": "In Chandan Pukur nursery data: why did dropping `Pot_Serial_Number` double test accuracy from 52% to 91%?",
    "shortAnswer": "Because `Pot_Serial_Number` (1..400) crushed leaf length (cm) inside uninformative distance calculations!",
    "explanation": "Classic ID-feature catastrophe prevented by strict column audit.",
    "hint": "Always audit features before computing distances.",
    "level": "Basic",
    "codeExample": "# Remove serial/index columns cleanly before pipeline!"
  },
  {
    "id": "knn-t6-q22",
    "question": "Check `.score(X_test, y_test)` on `KNeighborsClassifier`: which metric does it return?",
    "shortAnswer": "Overall classification Accuracy `(TP + TN) / Total` at default majority decision.",
    "explanation": "Do NOT rely on `.score()` alone when classes are skewed.",
    "hint": "Returns Accuracy strictly.",
    "level": "Basic",
    "codeExample": "# .score() returns Accuracy — pair with precision/recall/f1!"
  },
  {
    "id": "knn-t6-q23",
    "question": "How can you inspect which exact K neighbors caused an unexpected prediction on test row `idx=5`?",
    "shortAnswer": "Call `dists, indices = knn.kneighbors([X_test_scaled[5]])` to inspect exact matched historical training rows and labels!",
    "explanation": "Outstanding explainability feature ('Why predicted Pass? Looks just like Debangshu & Mahima!').",
    "hint": "`.kneighbors()` provides concrete example-based explanations!",
    "level": "Intermediate",
    "codeExample": "# pipe['knn'].kneighbors(pipe['scaler'].transform([row]))"
  },
  {
    "id": "knn-t6-q24",
    "question": "Contrast Example-Based Explainability (`.kneighbors()`) vs Weight Explainability (`LogisticRegression.coef_`).",
    "shortAnswer": "Logistic Regression explains via global feature slopes; KNN explains via concrete historical twin cases ('Approved because these 5 nearly identical applicants repaid!').",
    "explanation": "Often surprisingly persuasive to clinical & human reviewers!",
    "hint": "Feature weights vs Historical peer analogs.",
    "level": "Intermediate",
    "codeExample": "# Case-based reasoning from nearest neighbor twins"
  },
  {
    "id": "knn-t6-q25",
    "question": "Final check: Confirm all 4 dependencies you must freeze consistently inside an inference KNN bundle.",
    "shortAnswer": "1) Exact feature column list (no IDs!), 2) Frozen training Imputer/Encoders, 3) Frozen training Scaler stats, 4) Scaled `X_train` + `y_train` + `(K, weights, metric)`.",
    "explanation": "Guarantees 100% consistent production behavior.",
    "hint": "Lock schema + imputer + scaler + reference store cleanly.",
    "level": "Basic",
    "codeExample": "# Bundle inside single sklearn Pipeline artifact"
  }
];

export default questions;
