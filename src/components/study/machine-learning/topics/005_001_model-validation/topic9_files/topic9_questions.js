export const questions = [
  {
    "id": "mv-t9-q1",
    "question": "Why pair outer `20% X_test` holdout with inner `5-Fold CV` on the `80%` pool in Worked Example 2?",
    "shortAnswer": "Inner 5-Fold CV stabilizes hyperparameter ranking (`lam`) with low variance, while the outer sealed `X_test` verifies zero grid-selection overfitting!",
    "explanation": "Combines low tuning variance with unbiased final auditing.",
    "hint": "CV tunes; outer Test verifies.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q2",
    "question": "In Worked Example 2 (`6` L2 values × `5` folds + `1` final refit), why do we reset weight vector `w = zeros` inside every single fold?",
    "shortAnswer": "Carrying weights from Fold `k` into Fold `k+1` would retain memorization of Fold `k+1` from earlier steps—breaking fold independence cleanly!",
    "explanation": "Fresh weight initialization per fold is mandatory.",
    "hint": "Zero carryover weights.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q3",
    "question": "Look at `g[1:] += lam * w[1:]`: why skip `g[0]` (the bias/intercept term) during L2 regularization?",
    "shortAnswer": "Regularizing the intercept shrinks baseline class threshold needlessly toward zero (`50/50`) regardless of actual class priors!",
    "explanation": "Standard rule in Ridge, Lasso, & Logistic Regression.",
    "hint": "Never penalize intercept.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q4",
    "question": "Suppose `lam = 0.0` (`unregularized`) scores `92% Train` yet drops lower than `lam = 0.5` on `5-Fold CV`. Why?",
    "shortAnswer": "The 12 irrelevant distractor noise columns absorbed accidental training fit at `lam = 0.0`; `lam = 0.5` damps noise weights cleanly across all 5 folds!",
    "explanation": "Direct showcase of CV guiding effective regularization.",
    "hint": "Tames 12 distractor columns.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q5",
    "question": "Inside the 5-Fold CV loop, why is `mu, sd` calculated strictly on `X[tr_k]` (`224` rows) rather than `X[pool_i]` (`280` rows)?",
    "shortAnswer": "Prevents validation fold `va_k`'s distribution from leaking into feature normalization used during training.",
    "explanation": "Matches sklearn `Pipeline([('scaler', StandardScaler()), ('clf', ...)])` exactly!",
    "hint": "Strict fold isolation.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q6",
    "question": "How many rows sit inside each training set vs validation set in Step 2 of Worked Example 2 (`pool_i = 280`)?",
    "shortAnswer": "`224` rows train (`80%` of 280) and `56` rows validate (`20%` of 280) across each of the 5 iterations.",
    "explanation": "All 280 rows validate once across the 5 iterations.",
    "hint": "224 Train / 56 Val.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q7",
    "question": "Wait: if `lam = 0.5` gives `85.0% ± 2.1%` and `lam = 2.0` gives `84.6% ± 1.4%`, why inspect `Std` carefully?",
    "shortAnswer": "Shows both perform nearly identically within noise (`< 0.5%`), giving confidence the curve is smoothly stable rather than spiking at one fragile point!",
    "explanation": "Flat peak validates robust choice.",
    "hint": "Look for broad smooth peaks.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q8",
    "question": "What scikit-learn single estimator replaces the entire nested Python loop of Worked Example 2?",
    "shortAnswer": "`GridSearchCV(Pipeline([('scaler', StandardScaler()), ('clf', LogisticRegression())]), param_grid={'clf__C': ...}, cv=StratifiedKFold(5, shuffle=True, random_state=42))`.",
    "explanation": "Note `C = 1 / lam` in scikit-learn `LogisticRegression`!",
    "hint": "`GridSearchCV` + `Pipeline` (`C = 1/lam`).",
    "level": "Basic",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q9",
    "question": "Notice: in scikit-learn `LogisticRegression`, does LARGER `C` mean MORE regularization or LESS regularization vs `lam` above?",
    "shortAnswer": "**LESS regularization** (`C = 1 / lam`)! Very small `C` (`0.01`) equals strong L2 shrinkage; large `C` (`100`) weakens penalty.",
    "explanation": "Classic sign-inversion exam gotcha between `lam` (`alpha`) vs `C`!",
    "hint": "`C` is inverse penalty (`1/lam`).",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q10",
    "question": "Why set `shuffle=True, random_state=42` inside `make_stratified_5folds`?",
    "shortAnswer": "Breaks any accidental sorted row ordering in CSV inputs AND keeps the 5-fold grid deterministic across teammates.",
    "explanation": "Essential hygiene before iterating.",
    "hint": "Shuffle + seed cleanly.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q11",
    "question": "After `best_lam` wins CV at `85.0%`, why can `sealed_test_acc` occasionally score `87.1%` or `82.9%`?",
    "shortAnswer": "70 Test samples have binomial sampling error `sqrt(0.85*0.15/70) ≈ ±4.3%`; minor fluctuations within `±2 SE` confirm healthy generalization!",
    "explanation": "Expected variation on `N_test=70`.",
    "hint": "Check test binomial SE.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q12",
    "question": "If `CV_best = 85.0%` yet `sealed_test_acc = 63.0%` (`-22%` crash!), what TWO root causes must you investigate?",
    "shortAnswer": "Either severe post-hoc selection overfitting (Wait: unlikely over just 6 `lam`s!) OR a non-stationary domain split / group leak hiding inside `Train_Pool` (`e.g. PatientID repeated in pool, absent in Test`)!",
    "explanation": "Sharp outer-Test mismatch alarms hidden structural leaks.",
    "hint": "Check for domain shift or ID cluster leaks.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q13",
    "question": "Should you check `return_train_score=True` during `lam` GridSearch too?",
    "shortAnswer": "YES—seeing Train Acc drop `94% -> 87%` as Val Acc rises `79% -> 85%` confirms `lam` cured overfitting cleanly rather than shifting randomly!",
    "explanation": "Reinforces bias-variance diagnostics.",
    "hint": "Verify train-val convergence.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q14",
    "question": "Can Worked Example 2 use `ROC-AUC` (`predict_proba`) instead of hard Accuracy when selecting `best_lam`?",
    "shortAnswer": "Absolutely! Replace `(Z_ev @ w) >= 0.0` with continuous probabilities `1 / (1 + exp(-Z_ev @ w))` and score `roc_auc` cleanly per fold.",
    "explanation": "Often cleaner than thresholded 0.5 Accuracy on skewed targets.",
    "hint": "Prefer continuous AUC/Log-Loss.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q15",
    "question": "How much training data goes into the FINAL deployed refit model in Step 4 of Worked Example 2?",
    "shortAnswer": "All `280` `Train_Pool` rows (`100% of non-test pool`, vs 224 per fold)—maximizing weight precision before scoring sealed `X_test`.",
    "explanation": "Matches sklearn `GridSearchCV(refit=True)`.",
    "hint": "Full 80% non-test pool.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q16",
    "question": "Why pass `np.clip(Z_tr @ w, -20, 20)` inside sigmoid gradient calculation?",
    "shortAnswer": "Guards cleanly against floating-point `exp(+1000)` overflow warnings when weights run unregularized.",
    "explanation": "Standard numerical stability practice.",
    "hint": "Prevent float overflow.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q17",
    "question": "If you wanted to tune BOTH `L2 lam` AND `Poly Degree` (`[1, 2]`), how many total grid fits run inside 5-Fold CV (`6 * 2 = 12` combos)?",
    "shortAnswer": "`(12 * 5) + 1 = 61` total fits.",
    "explanation": "Scales multiplicatively across dimensions (`cartesian grid`).",
    "hint": "`|G1| * |G2| * K + 1`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q18",
    "question": "Can `n_jobs=-1` run all `30` CV fits in parallel cleanly without race conditions?",
    "shortAnswer": "Yes—each `(lam, fold)` pair reads read-only slices and trains an independent isolated Pipeline clone!",
    "explanation": "Zero shared mutable weights across folds.",
    "hint": "Embarrassingly parallel.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q19",
    "question": "Why wasn't `X[test_i]` merged back into `X[pool_i]` BEFORE scoring `sealed_test_acc`?",
    "shortAnswer": "Merging Test before scoring would grade an open-book exam (`testing on rows just trained on!`), destroying honest Test certification.",
    "explanation": "Strict outer test separation.",
    "hint": "Never score on training rows.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q20",
    "question": "If dataset size drops to just `N = 90` total rows, how might you modify Worked Example 2 cleanly?",
    "shortAnswer": "Instead of reserving a tiny unstable `18`-row single outer Test slice, apply **Nested Cross-Validation** (`5 outer folds × 4 inner folds`) across all 90 rows!",
    "explanation": "Eliminates small-test luck cleanly.",
    "hint": "Switch to Nested CV at tiny N.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q21",
    "question": "How does `scoring='neg_log_loss'` affect `best_lam` selection in `GridSearchCV`?",
    "shortAnswer": "Penalizes overconfident wrong probabilities strictly, often preferring slightly stronger regularization `lam` than raw Accuracy!",
    "explanation": "Yields much better probability calibration.",
    "hint": "Log-loss rewards calibrated shrinkage.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q22",
    "question": "Notice: why sort / pair CV accuracies visually per fold (`[Round(v,1) for v in fold_accs]`)?",
    "shortAnswer": "Exposes instantly if one outlier fold (`Fold 3 = 68%` vs `89%` elsewhere) pulls the entire average down unexpectedly!",
    "explanation": "Human audit over raw array > blind scalar mean.",
    "hint": "Always scan per-fold list.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q23",
    "question": "If `X` contains categorical `Employment` strings alongside numbers, how does Fold Isolation handle `OneHotEncoder`?",
    "shortAnswer": "Fit `OneHotEncoder(handle_unknown='ignore')` strictly on `X[tr_k]` inside each fold just like `StandardScaler`—preventing rare unseen test categories from leaking schema knowledge!",
    "explanation": "Unified `ColumnTransformer` inside `Pipeline` handles everything.",
    "hint": "Encode inside fold too.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q24",
    "question": "Does `best_lam` chosen by 5-Fold CV depend slightly on random seed (`42 vs 7`)?",
    "shortAnswer": "On small sets (`N<250`), neighboring ties (`lam=0.5 vs 1.0`) may swap slightly across seeds; `RepeatedStratifiedKFold` eliminates even that seed wobble!",
    "explanation": "Multi-repeat CV checks robustness.",
    "hint": "Repeat folds if ties shift.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  },
  {
    "id": "mv-t9-q25",
    "question": "Single best habit instilled by Worked Example 2?",
    "shortAnswer": "Wrap EVERY stateful preprocessing transform cleanly inside the CV fold loop (`Pipeline`) and NEVER touch `X_test` until final single-pass evaluation!",
    "explanation": "Complete industrial validation discipline.",
    "hint": "Pipeline inside CV + Sealed Test.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: 5-Fold Cross-Validation"
  }
];
