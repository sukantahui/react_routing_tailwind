export const questions = [
  {
    "id": "mc-t5-q1",
    "question": "Why evaluate classifiers jointly on **PR-AUC / ROC-AUC, Log-Loss, AND Thresholded F1** instead of `.predict()` Accuracy alone?",
    "shortAnswer": "Default `0.50` thresholds break on imbalanced classes, Accuracy hides probability calibration flaws (`Brier / Log-Loss`), and ranking AUC decouples geometry quality from arbitrary cutoffs!",
    "explanation": "Holistic classifier benchmarking.",
    "hint": "Rank + Calibrate + Threshold.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q2",
    "question": "Which classifier inherently optimizes **Binary Cross-Entropy (`Log-Loss`)** directly during `.fit()`, giving naturally strong calibration?",
    "shortAnswer": "**Logistic Regression** (`assuming proper feature standardization & L2 regularization`).",
    "explanation": "Direct probabilistic log-likelihood objective.",
    "hint": "Logistic minimizes Log-Loss.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q3",
    "question": "Why does **Gaussian Naive Bayes** frequently suffer worse (`higher`) **Test Log-Loss** than Logistic Regression on correlated tabular features?",
    "shortAnswer": "Conditional independence causes Naive Bayes to double-count correlated features, emitting extreme overconfident `0.999 / 0.001` probabilities (`heavily penalized by Log-Loss!`).",
    "explanation": "Calibrate NB with Platt/Isotonic if needing calibrated odds.",
    "hint": "Independence double-counts odds.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q4",
    "question": "Compare **KNN vs Logistic Regression** on `Topic 5 Lab`'s quadratic-term boundary (`+ 0.65 * x2^2` without quadratic feature engineering):",
    "shortAnswer": "`Scaled KNN (k=11)` naturally captures local quadratic `x2^2` curvature non-parametrically, while plain linear `Logistic` misses `x2^2` unless `x2^2` is added explicitly!",
    "explanation": "Shows smooth curved capability vs additive linear boundaries.",
    "hint": "KNN tracks curves without `x2^2`.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q5",
    "question": "Compute exact optimal Bayes classification threshold **`tau*`** when `False Negative = ₹8,000` (`missed fraud`) and `False Positive = ₹2,000` (`manual review`).",
    "shortAnswer": "`2,000 / (2,000 + 8,000) = 0.20` (`flag whenever calibrated p_fraud >= 20%!`).",
    "explanation": "Expected cost equality threshold `p * FN = (1 - p) * FP`.",
    "hint": "`FP / (FP + FN)`.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q6",
    "question": "Why wrap **`CalibratedClassifierCV`** around `SVC(kernel='rbf')` or `GaussianNB` before comparing `Log-Loss`?",
    "shortAnswer": "Plain `SVC` outputs uncalibrated geometric hyperplane margins (`no native probabilities unless probability=True`), and `NB` skews extreme (`isotonic/sigmoid calibration aligns odds!`).",
    "explanation": "Fair calibration normalization across disparate classifier families.",
    "hint": "Calibrates geometric margins & extreme odds.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q7",
    "question": "What fatal API bug happens when passing `clf.predict(X_test)` instead of `clf.predict_proba(X_test)[:, 1]` into `roc_auc_score` or `log_loss`?",
    "shortAnswer": "Hard binary `0/1` guesses discard threshold variation completely (`yielding flat linear ROC segments and catastrophic near-infinite log_loss on misses!`).",
    "explanation": "Always supply continuous column-1 probabilities (`verify clf.classes_!`).",
    "hint": "Use `predict_proba[:, 1]`.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q8",
    "question": "Why might **`LogisticRegression(max_iter=1000)`** beat a **100-tree `Random Forest`** cleanly on `TF-IDF` Bag-of-Words document classification (`20,000` columns)?",
    "shortAnswer": "Ultra-sparse `20k`-wide text spreads tiny individual word weights linearly across thousands of terms; Axis Trees waste greedy single-word splits slowly while L2 Logistic combines all 20k weights instantaneously!",
    "explanation": "Sparse high-dimensional text favors linear L2 & Naive Bayes cleanly!",
    "hint": "Linear beats single-axis trees on sparse text.",
    "level": "Basic",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q9",
    "question": "Check **`clf.classes_`**! If target strings are `['Approve', 'Reject']`, which index of `predict_proba` belongs to `'Reject'` vs `'Approve'`?",
    "shortAnswer": "Sorted alphabetically (`0: 'Approve'`, `1: 'Reject'`), so **`[:, 1]` predicts `'Reject'` (`opposite of 'Approve' if someone carelessly assumed 1 = Positive Approve!`)**!",
    "explanation": "Massive real-world bug—always encode binary `0/1` cleanly or index `list(clf.classes_).index('Approve')`!",
    "hint": "Alphabetical sort order catches people!",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q10",
    "question": "Compare **Query Inference Latency (`ms / query`)** across `Logistic`, `Decision Tree`, `Random Forest`, and `KNN (N=500,000)`:",
    "shortAnswer": "`Logistic` & `Tree` run in `O(d)` / `O(depth)` microseconds; `RF` runs `O(B * depth)` low ms; **`KNN` (`brute force`) scans `500,000` vectors cleanly per query (`hundreds of ms!` -> memory bottleneck!)**.",
    "explanation": "Real-time APIs routinely filter KNN out cleanly at production scaling.",
    "hint": "KNN inference scales with `N_train`!",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q11",
    "question": "If a single `DecisionTree(max_depth=4)` achieves `85.5% AUC` vs `RandomForest` `89.2% AUC`, which extra check ensures you pick right for **Loan Adverse Action Compliance**?",
    "shortAnswer": "Legal compliance policy: if law requires exact crisp customer rejection rules (`CIBIL <= 690`), single `CART` / Logistic wins legally over opaque black-box RF unless SHAP + policy overlays meet compliance!",
    "explanation": "Regulatory constraints dictate acceptable classifier complexity.",
    "hint": "Explainability rules compliance.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q12",
    "question": "How should **Imbalanced Classification** handle class weights (`class_weight='balanced'`) during model comparison?",
    "shortAnswer": "Remember `class_weight='balanced'` shifts predicted probabilities upward (`distorting Log-Loss calibration unless accounted for!`)—while lifting un-thresholded `0.50` F1 cleanly (`or better: compare un-weighted models + tune OOF cutoff tau!`).",
    "explanation": "Reweighting changes probability calibration intentionally.",
    "hint": "Weighting distorts calibrated odds.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q13",
    "question": "When benchmarking classifiers on multi-class datasets (`3+ classes`), what replaces single binary threshold tuning cleanly?",
    "shortAnswer": "Comparing **Macro-F1, Weighted-F1, Multi-class Log-Loss (`cross-entropy`), and Per-Class Confusion Matrix heatmaps**!",
    "explanation": "Exposes which specific classes get confused cleanly.",
    "hint": "Inspect Confusion Matrix heatmap + Macro-F1.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q14",
    "question": "What does a **Confusion Matrix** comparison between `Logistic` and `Random Forest` reveal when overall Accuracy (`88%`) ties identically?",
    "shortAnswer": "Might show `Logistic` catches more minority Class 1 (`fewer FN`) while `RF` makes fewer False Alarms (`fewer FP`)—directly separating cost fitness!",
    "explanation": "Identical accuracy can hide swapped FP vs FN errors.",
    "hint": "Check FP vs FN swap cleanly.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q15",
    "question": "Why should **One-Hot Encoders** keep `handle_unknown='ignore'` inside ALL classifier comparison Pipelines?",
    "shortAnswer": "Unseen categories appearing solely in Validation fold #3 or `X_test` won't crash candidate benchmarks mid-comparison loop!",
    "explanation": "Keeps automated multi-model loops crash-proof.",
    "hint": "Protect fold schema shifts.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q16",
    "question": "Can **SVM (`SVC(C=1.0, kernel='rbf')`)** compare cleanly against `LogisticRegression` on `500,000` tabular rows?",
    "shortAnswer": "RBF `SVC` scales roughly **`O(N^2 .. N^3)`** (`taking hours/days on 500k rows!`), whereas `LogisticRegression`, `SGDClassifier`, & `HistGradientBoosting` finish cleanly in seconds!",
    "explanation": "Training runtime complexity constrains feasible classifier pools cleanly.",
    "hint": "Kernel SVM hits `O(N^2)` wall.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q17",
    "question": "Look at `Calibration`: why did `Dummy Prior` (`predicting base rate p everywhere`) often beat an uncalibrated extreme `Naive Bayes` on **`Log-Loss`** cleanly?",
    "shortAnswer": "Base-rate constant `p` refuses `10^-9` confident extreme hallucinations, avoiding `log(10^-9) = -20.7` explosion spikes whenever misclassifications happen!",
    "explanation": "Explains why overconfident wrong models score worse Log-Loss than dummy guessing!",
    "hint": "Dummy refuses extreme 0/1 gambling.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q18",
    "question": "How do **`Precision-Recall Curves`** (`plot all 4 classifiers on 1 chart`) help selection cleanly across all operating alerts?",
    "shortAnswer": "If Classifier A dominates Classifier B at **high precision (`> 80%`)** while losing at low thresholds, pick A strictly for auto-blocking and B for wide screening alerts!",
    "explanation": "Curves may cross (`winner depends on desired alert rate!`).",
    "hint": "Select along active Precision/Recall operating region.",
    "level": "Intermediate",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q19",
    "question": "When is **Linear Discriminant Analysis (`LDA`)** cleaner to include alongside `LogisticRegression`?",
    "shortAnswer": "When features follow roughly Gaussian multi-class clouds sharing covariance (`LDA` leverages closed-form generative Gaussians smoothly on multi-class small `N`!).",
    "explanation": "Classic generative multi-class comparator.",
    "hint": "Generative Gaussian counterpart.",
    "level": "Advanced",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q20",
    "question": "What happens if an intern applies **`StandardScaler`** strictly BEFORE comparing `Logistic` (`scaled`), then forgets to disable scaling or notes units on exported CART trees?",
    "shortAnswer": "Functionally both still match accuracy cleanly (`zero bias added by Z-scoring CART`), yet keeping unscaled `ColumnTransformer` on Trees preserves clean readable INR/Age displays!",
    "explanation": "Per-pipeline transformers preserve both fairness & readability.",
    "hint": "Each family keeps ideal transforms.",
    "level": "Advanced",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q21",
    "question": "Verify exact sklearn scoring string for **`PR-AUC` (`Precision-Recall Area`)** inside `GridSearchCV` / `cross_validate`:",
    "shortAnswer": "`scoring='average_precision'`.",
    "explanation": "Matches AUC-PR seamlessly without manual wrappers.",
    "hint": "`average_precision`.",
    "level": "Advanced",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q22",
    "question": "What happens if `DummyClassifier` achieves **`0.00` F1** on a binary problem during multi-model printout?",
    "shortAnswer": "Expected cleanly (`UndefinedMetricWarning` handled via `zero_division=0`) whenever majority mode predicts strictly class `0` cleanly leaving `TP = 0`!",
    "explanation": "Confirms baseline predicts zero positive alerts.",
    "hint": "`zero_division=0` handles `0/0`.",
    "level": "Advanced",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q23",
    "question": "Why inspect **`roc_auc_score` AND `Brier Skill Score`** together in medical/credit risk competitions?",
    "shortAnswer": "High `ROC-AUC` proves relative patient risk sorting (`who is sicker than whom`); low `Brier Score` proves numeric risk percentages are genuinely trustworthy (`0.30 = 30% actual hazard`)!",
    "explanation": "Sorting + trustworthiness.",
    "hint": "Order vs honest probability.",
    "level": "Advanced",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q24",
    "question": "How can **Ensembling top 2 diverse models (`e.g. Soft-Voting Logistic + RandomForest`)** compare against solo contenders cleanly?",
    "shortAnswer": "Because Linear hyperplanes and Orthogonal trees make uncorrelated mistakes cleanly (`check via 5-Fold CV that VotingClassifier actually beats the stronger solo constituent significantly!`).",
    "explanation": "Diverse family errors cancel nicely.",
    "hint": "Linear + Tree soft-vote diversity.",
    "level": "Advanced",
    "codeExample": "# Comparing Classification Models"
  },
  {
    "id": "mc-t5-q25",
    "question": "Unified classification comparison checklist?",
    "shortAnswer": "Use identical Stratified folds -> Fair family Pipelines -> Rank across **PR-AUC/ROC-AUC, Calibrated Log-Loss, OOF-Tuned F1/Cost, & Latency** -> Audit Confusion Matrix on sealed `X_test` once!",
    "explanation": "Gold-standard classification selection workflow.",
    "hint": "Rank, calibrate, threshold, inspect matrix.",
    "level": "Advanced",
    "codeExample": "# Comparing Classification Models"
  }
];
