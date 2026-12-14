export const questions = [
  {
    "id": "mv-t0-q1",
    "question": "Define model validation in one crisp sentence.",
    "shortAnswer": "Systematic evaluation of a trained model on genuinely unseen out-of-sample data to verify real predictive capability rather than training memorization.",
    "explanation": "Guards against shipping illusory training fits.",
    "hint": "Out-of-sample reality check.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q2",
    "question": "Why is 100% training accuracy NOT proof of a strong production model?",
    "shortAnswer": "Any high-capacity learner (like k=1 KNN or unpruned trees) can memorize noisy training labels and fail badly on new unseen rows.",
    "explanation": "Zero training error often marks heavy variance.",
    "hint": "Memorization vs learning.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q3",
    "question": "State the strict role separation among Train, Validation, and Test splits.",
    "shortAnswer": "Train learns weights/splits; Validation tunes hyperparameters & selects algorithms; Test delivers one unbiased final generalization estimate.",
    "explanation": "Prevents test-set selection bias.",
    "hint": "Fit / Tune / Final Exam.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q4",
    "question": "Why should feature scaling (`StandardScaler`) NEVER run on full `X` before `train_test_split`?",
    "shortAnswer": "Global mean and std incorporate validation/test statistics into training normalization, creating preprocessing data leakage.",
    "explanation": "Always fit inside training fold cleanly.",
    "hint": "No future distribution leaks.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q5",
    "question": "What makes a `DummyClassifier` useful during initial model validation?",
    "shortAnswer": "Confirms your model actually beats trivial majority-class guessing (critical on 95/5 imbalanced targets!).",
    "explanation": "Establishes an honest minimum baseline floor.",
    "hint": "Sanity floor check.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q6",
    "question": "How does model validation prevent target temporal leakage?",
    "shortAnswer": "Rigorous validation checks reveal suspiciously perfect >99% accuracy traced to post-outcome columns, forcing chronological feature cleanup.",
    "explanation": "Exposes too-good-to-be-true features early.",
    "hint": "Suspicious perfection warns of leakage.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q7",
    "question": "What happens if you tune hyperparameters 30 times directly against `X_test` accuracy?",
    "shortAnswer": "`X_test` turns into an overfitted validation set, adding optimistic selection bias that vanishes in production.",
    "explanation": "Reserve Test solely for final un-tuned scoring.",
    "hint": "Don't tune on Test.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q8",
    "question": "When is validation performed inside an ML software pipeline?",
    "shortAnswer": "During development tuning (CV / Val), pre-release CI smoke gating, and post-deployment drift monitoring.",
    "explanation": "Continuous safeguard across lifecycle.",
    "hint": "Pre-launch & post-launch.",
    "level": "Basic",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q9",
    "question": "Why pin `random_state` cleanly in splitters during comparative validation?",
    "shortAnswer": "Ensures Model A and Model B are judged on identical data partitions rather than split lottery luck.",
    "explanation": "Apples-to-apples reproducible comparison.",
    "hint": "Fair identical folds.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q10",
    "question": "What does `stratify=y` accomplish inside `train_test_split`?",
    "shortAnswer": "Keeps class proportions (`e.g. 12% positive`) nearly identical across train and test subsets.",
    "explanation": "Avoids skewed variance from uneven splits.",
    "hint": "Equal class balance.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q11",
    "question": "Differentiate model parameters from hyperparameters during validation.",
    "shortAnswer": "Parameters (weights, tree splits) fit inside `.fit()` on X_train; hyperparameters (depth, k, alpha) are chosen via validation metrics.",
    "explanation": "Two optimization loops separated safely.",
    "hint": "Train fits weights; Val picks knobs.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q12",
    "question": "How does sample size affect single holdout validation reliability?",
    "shortAnswer": "Small validation sets (`< 200` rows) produce noisy +/-5% swings—favoring K-Fold Cross-Validation instead.",
    "explanation": "Standard error scales like 1/sqrt(n_val).",
    "hint": "Small splits fluctuate heavily.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q13",
    "question": "Why evaluate Confusion Matrix or F1 alongside raw Accuracy during validation?",
    "shortAnswer": "Accuracy masks total failure on minority classes when labels are heavily skewed (`e.g. 98% negative`).",
    "explanation": "Captures asymmetric False Positive / False Negative errors.",
    "hint": "Check precision/recall balance.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q14",
    "question": "What does `Validation Error << Training Error` usually signal in a clean experiment?",
    "shortAnswer": "Either pure tiny random split luck on very small val sets OR subtle data leakage/broken shuffling contaminating validation!",
    "explanation": "Rare anomalies deserve prompt audit.",
    "hint": "Inspect for duplicate leakage!",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q15",
    "question": "Why keep duplicate rows deduplicated BEFORE splitting Train and Validation?",
    "shortAnswer": "Exact duplicates split across Train & Val behave like open-book test leaks, falsely boosting validation scores.",
    "explanation": "Deduplicate identical records upfront.",
    "hint": "No copy-paste across splits.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q16",
    "question": "How does `k=1` Nearest Neighbor dramatically show why validation matters?",
    "shortAnswer": "Scores 100% on training rows (every point is its own closest neighbor at distance 0) yet struggles badly if training noise exists.",
    "explanation": "Classic pedagogical proof against train-only evaluation.",
    "hint": "Distance-0 self-match.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q17",
    "question": "Which scikit-learn abstraction chains imputation, scaling, and estimator inside cross-validation safely?",
    "shortAnswer": "`sklearn.pipeline.Pipeline`.",
    "explanation": "Guarantees fold-isolated preprocessing transforms cleanly.",
    "hint": "`Pipeline` prevents fold leaks.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q18",
    "question": "Can validation guarantee identical accuracy forever after deployment?",
    "shortAnswer": "No—external data drift (concept/covariate shift) changes future distributions, requiring ongoing live monitoring.",
    "explanation": "Static validation proves pre-launch readiness under stationary assumptions.",
    "hint": "Watch for post-launch drift.",
    "level": "Intermediate",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q19",
    "question": "How should grouped entities (`e.g. 5 scans per patient`) be validated?",
    "shortAnswer": "Split strictly by Group ID (`GroupKFold`) so all rows belonging to one patient sit either entirely in Train OR entirely in Val.",
    "explanation": "Prevents identity leakage across splits.",
    "hint": "Group-aware partitioning.",
    "level": "Advanced",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q20",
    "question": "How should chronological forecasting data be validated instead of random shuffling?",
    "shortAnswer": "Chronological forward split (`train before cutoff date -> validate strictly after cutoff date`) via `TimeSeriesSplit`.",
    "explanation": "Blocks predicting past from future leakage.",
    "hint": "Respect arrow of time.",
    "level": "Advanced",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q21",
    "question": "Why inspect feature distributions across Train vs Test splits visually or statistically?",
    "shortAnswer": "Verifies split randomness and guards against accidental seasonal skew (`e.g. all Q4 sales in Test`).",
    "explanation": "Checks covariate consistency.",
    "hint": "Verify train-test parity.",
    "level": "Advanced",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q22",
    "question": "What is nested cross-validation used for in rigorous model validation?",
    "shortAnswer": "Outer loop estimates unbiased test performance while inner loop performs hyperparameter grid search cleanly without selection bias.",
    "explanation": "Gold standard for small datasets needing tuning + test report.",
    "hint": "Tuning inside evaluation.",
    "level": "Advanced",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q23",
    "question": "Why save exact train/val split indices or seed when publishing benchmark results?",
    "shortAnswer": "Allows peer teams to reproduce metrics accurately and audit exact misclassified cases.",
    "explanation": "Scientific reproducibility discipline.",
    "hint": "Log exact seed & splits.",
    "level": "Advanced",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q24",
    "question": "What single sign in validation tells you MORE training rows WON'T rescue your model?",
    "shortAnswer": "Both Training and Validation accuracy plateau equally low together (High Bias / Underfitting)—need richer features or higher capacity.",
    "explanation": "Separates capacity shortage from variance.",
    "hint": "More rows can't cure underfitting.",
    "level": "Advanced",
    "codeExample": "# Meaning of Model Validation"
  },
  {
    "id": "mv-t0-q25",
    "question": "Summarize Model Validation in three action verbs.",
    "shortAnswer": "Partition cleanly -> Tune safely -> Verify honestly.",
    "explanation": "Core engineering workflow discipline.",
    "hint": "Split -> Tune -> Audit.",
    "level": "Advanced",
    "codeExample": "# Meaning of Model Validation"
  }
];
