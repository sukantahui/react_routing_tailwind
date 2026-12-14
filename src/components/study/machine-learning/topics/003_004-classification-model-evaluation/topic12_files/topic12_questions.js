/**
 * Topic 12: Class imbalance (basic idea)
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t12-q1",
    "question": "Define Class Imbalance and Imbalance Ratio (IR).",
    "shortAnswer": "When one class vastly outnumbers another; `IR = N_majority / N_minority` (e.g. 99:1).",
    "explanation": "Breaks Accuracy & naive τ=0.50 learners.",
    "hint": "Majority / Minority count!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q2",
    "question": "Why is calling `SMOTE()` before `train_test_split()` a severe mistake?",
    "shortAnswer": "Creates synthetic minority interpolations shared across train and test folds—leaking test shapes into training and printing fake ~99% offline F1!",
    "explanation": "Evaluates memorization of twins, collapsing live.",
    "hint": "Synthetic twin target leakage!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q3",
    "question": "Should `X_test` ever be oversampled or undersampled?",
    "shortAnswer": "NO! Test evaluation MUST mirror unmodified real production proportions.",
    "explanation": "Resampling test falsifies Precision/PPV completely.",
    "hint": "Keep X_test natural always!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q4",
    "question": "Compare random-guessing baseline of `ROC-AUC` vs `PR-AUC` on `3%`-positive data.",
    "shortAnswer": "Random `ROC-AUC = 0.50` always; random `PR-AUC = 0.03` (equal to positive prevalence!).",
    "explanation": "PR-AUC = 0.45 is a 15× lift!",
    "hint": "PR baseline shifts with prevalence!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q5",
    "question": "Compute `class_weight='balanced'` scalars for `950 Neg` and `50 Pos` (`N=1000, K=2`).",
    "shortAnswer": "`w_0 = 1000/(2×950) ≈ 0.526`; `w_1 = 1000/(2×50) = 10.0` (19× relative penalty).",
    "explanation": "Balances total gradient weight evenly.",
    "hint": "N / (2 * N_k)!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q6",
    "question": "Which scikit-learn splitter prevents random folds from losing all minority cases?",
    "shortAnswer": "`StratifiedKFold(n_splits=5)` (and `train_test_split(..., stratify=y)`).",
    "explanation": "Locks identical class ratio inside every fold.",
    "hint": "Always stratify imbalanced splits!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q7",
    "question": "Why does `threshold tuning τ*` often beat `SMOTE` on calibrated pipelines?",
    "shortAnswer": "Preserves true risk probabilities (`15%` remains honest `15%`) without warping priors or adding synthetic feature noise.",
    "explanation": "Simpler, faster, leakage-proof!",
    "hint": "Keep probabilities honest; move decision cutoff τ!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q8",
    "question": "Where MUST `SMOTE()` live inside a valid CV pipeline?",
    "shortAnswer": "Inside `imblearn.pipeline.Pipeline([('smote', SMOTE()), ('clf', LogisticRegression())])` passed to `StratifiedKFold` CV.",
    "explanation": "Resamples strictly inside each training fold only.",
    "hint": "`imblearn` Pipeline!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q9",
    "question": "Why can `ROC-AUC = 0.93` still disguise terrible Precision (`12%`) on 0.5%-fraud data?",
    "shortAnswer": "ROC divides FPs by massive `N_neg` (`100/9950 ≈ 1%` looks tiny on X-axis!), whereas Precision compares `50` TP against `100` FP!",
    "explanation": "PR-AUC catches rare-event FP explosions.",
    "hint": "Inspect Precision & PR-AUC under severe skew!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q10",
    "question": "What happens if `LogisticRegression()` fits unweighted 99:1 imbalanced data and predicts at default `τ = 0.50`?",
    "shortAnswer": "Predicted probabilities stay compressed near low prior `0.01`, leaving almost zero predictions above `0.50` (`Recall -> 0%`).",
    "explanation": "Unadjusted `0.50` misses positives when P(1) is rare.",
    "hint": "Prior skew pushes p < 0.50!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q11",
    "question": "Explain why **Random Undersampling** risks hurting performance on small `N = 200` data while helping on `N = 5,000,000` data.",
    "shortAnswer": "Discarding 95% of 190 negatives leaves only 20 rows (`huge variance`); discarding 90% of 5M negatives still keeps plenty of varied context cleanly!",
    "explanation": "Undersample only when majority counts are truly huge.",
    "hint": "Watch discarded majority info on small N!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q12",
    "question": "What is `SMOTE-Tomek` or `Borderline-SMOTE` intuitively?",
    "shortAnswer": "Refinements that oversample near ambiguous class boundaries cleanly and prune overlapping boundary noise pairs.",
    "explanation": "Avoids interpolating inside noise outliers.",
    "hint": "Cleaner boundary oversampling.",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q13",
    "question": "Compare **Scale-Pos-Weight** in XGBoost/LightGBM to `class_weight`.",
    "shortAnswer": "Same gradient scaling concept: `scale_pos_weight = count(0) / count(1)`.",
    "explanation": "Scales minority gradient cleanly.",
    "hint": "Neg count / Pos count!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q14",
    "question": "Wait — if you use `class_weight='balanced'`, does `predict_proba()` still reflect true population risk?",
    "shortAnswer": "No! Upweighting minority shifts predicted probabilities upward as if training were 50/50—recalibrate (or adjust prior odds) before reading raw `%` risks.",
    "explanation": "Critical calibration nuance!",
    "hint": "Balanced weights inflate predicted probability!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q15",
    "question": "Which F-measure is popular on heavily imbalanced fraud/medical anomaly checks?",
    "shortAnswer": "`F1` (balanced), `F2` (if FN costs far exceed FP), or `MCC` (balances all 4 matrix quadrants).",
    "explanation": "Matches asymmetric imbalance penalty.",
    "hint": "F1 / F2 / MCC!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q16",
    "question": "How do Anomaly Detection models (`IsolationForest` / One-Class SVM) differ from imbalanced classification?",
    "shortAnswer": "When positives are `<0.01%` or completely novel unseen zero-day attacks, anomaly detectors learn ONLY `'Normal'` structure instead of fixed labelled fraud signatures.",
    "explanation": "Alternative paradigm for extreme rarity.",
    "hint": "Learn Normal boundary when Pos is tiny or evolving!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q17",
    "question": "Why does `Macro-F1` expose collapse on a 3-class skewed dataset `[90%, 8%, 2%]`?",
    "shortAnswer": "Even if the `2%` class scores `0.00`, Weighted-F1 stays ~`0.90` while Macro-F1 drops steeply by `1/3` (`-0.33`)!",
    "explanation": "Puts spotlight on ignored minority classes.",
    "hint": "1/K unweighted equal penalty!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q18",
    "question": "If a dataset has `5,000` Negatives and `50` Positives, how many positives fall inside EACH test fold of 5-fold Stratified CV?",
    "shortAnswer": "Exactly `50 / 5 = 10` positives per fold (`1,000 Neg, 10 Pos`)!",
    "explanation": "Guarantees every fold tests 10 positive queries.",
    "hint": "50 / 5 = 10!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q19",
    "question": "Can tree ensembles (`RandomForest`) handle moderate 10:1 imbalance natively using `class_weight='balanced_subsample'`?",
    "shortAnswer": "Yes — reweights each bootstrap tree subsample cleanly according to bootstrap class counts.",
    "explanation": "Strong default on skewed tabular tasks.",
    "hint": "`balanced_subsample` for RandomForest!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q20",
    "question": "Does `Naive Bayes` require `SMOTE` to handle class imbalance?",
    "shortAnswer": "No! Simply set domain `class_prior` (or `fit_prior=False`) and tune decision threshold τ without distorting word/Gaussian likelihoods!",
    "explanation": "Clean generative advantage from Segment 3.",
    "hint": "NB adapts priors directly without SMOTE!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q21",
    "question": "Suppose a team boasts `99.5% Accuracy` on rare equipment failure (`0.5%` rate). What single number proves they missed everything?",
    "shortAnswer": "`TP = 0` / `Recall = 0.0%` (`Balanced Accuracy = 50.0%`).",
    "explanation": "Kills dummy illusion instantly.",
    "hint": "Zero TP = 0% Recall!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q22",
    "question": "When tuning `threshold τ` on validation predictions, should you reuse `X_train` predictions?",
    "shortAnswer": "No — tune `τ*` strictly on out-of-fold validation predictions (`cross_val_predict(..., method='predict_proba')`) before final test check!",
    "explanation": "Avoid threshold overfitting.",
    "hint": "Tune τ on validation / OOF probs!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q23",
    "question": "Check: What is `cost_matrix` approach vs `class_weight`?",
    "shortAnswer": "Assigns exact Rupee loss per `(Actual, Pred)` mistake directly (`MetaCost` / Bayes optimal cutoff `Cost_FP/(Cost_FP+Cost_FN)`).",
    "explanation": "Exact alignment with finance KPIs.",
    "hint": "Cost-sensitive threshold decision!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q24",
    "question": "Verify what `PR-AUC` stands for in sklearn metrics.",
    "shortAnswer": "`average_precision_score(y_true, y_scores)` (area summarized cleanly under Precision–Recall step curve).",
    "explanation": "Preferred over trapezoid `auc(rec, prec)` because `average_precision_score` avoids linear-interpolation over-optimism.",
    "hint": "Use `average_precision_score()`!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "eval-t12-q25",
    "question": "How does Topic 13 use Topic 12 + earlier metrics cleanly to compare two competing models?",
    "shortAnswer": "Topic 13 integrates Confusion Matrices, F1, PR-AUC, Latency, Business Cost (₹), and Cross-Validation variance to select winners objectively.",
    "explanation": "Holistic multi-criteria selection.",
    "hint": "Beyond single-number comparisons!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  }
];

export default questions;
