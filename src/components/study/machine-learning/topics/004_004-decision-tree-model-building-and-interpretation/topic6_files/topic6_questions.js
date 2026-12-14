export const questions = [
  {
    "id": "dtp-t6-q1",
    "question": "What exactly does scikit-learn's `dt.feature_importances_` compute?",
    "shortAnswer": "Normalized sum of population-weighted impurity decreases (`(N_t/N) * Gain`) across all splits using each feature (`MDI`, summing cleanly to `1.0`).",
    "explanation": "Mean Decrease in Impurity on `X_train`.",
    "hint": "Weighted training gains.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q2",
    "question": "Why does `dt.feature_importances_` always sum strictly to `1.000` (assuming >= 1 split occurred)?",
    "shortAnswer": "Because raw impurity totals are divided by the sum across all features (`or 0.0 everywhere if Depth-0 tree never split!`).",
    "explanation": "Normalized relative share.",
    "hint": "Normalized proportions.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q3",
    "question": "Why does built-in `feature_importances_` over-reward noisy continuous floats compared to clean `0/1` flags?",
    "shortAnswer": "Continuous floats provide `N-1` random cutoff draws (`multiple testing bias`) inside deep overfit training branches!",
    "explanation": "High-cardinality lottery effect.",
    "hint": "More cuts = more noise wins.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q4",
    "question": "What is **Permutation Importance**, and WHICH dataset (`Train` or `Test`) must it run on?",
    "shortAnswer": "Randomly shuffles one column's rows and measures drop in model score—MUST run on held-out **`X_test, y_test`** (`never X_train`!) to expose true generalization value.",
    "explanation": "Evaluates unseen reliance directly.",
    "hint": "Test set shuffle.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q5",
    "question": "What does a Permutation Importance of `0.00` or **negative** (`-0.012`) signify?",
    "shortAnswer": "The feature carries zero helpful generalization signal (`or slightly hurt test accuracy via overfit splits!` -> candidate to drop cleanly).",
    "explanation": "Shuffling noise accidentally slightly helped predictions!",
    "hint": "Harmful noise flag.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q6",
    "question": "Does `dt.feature_importances_ = 0.65` tell you whether higher values of that feature INCREASE or DECREASE `P(PASS)`?",
    "shortAnswer": "NO! Importance measures strictly unsigned **`>= 0` magnitude**, never `+ / -` direction (`check tree rules or SHAP values for direction`).",
    "explanation": "Unsigned impact magnitude only.",
    "hint": "Magnitude without sign.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q7",
    "question": "How do two collinear duplicate columns (`Income_INR` & `Income_USD`) confuse Permutation Importance?",
    "shortAnswer": "Shuffling one leaves its twin untouched inside the tree (`score barely drops!`), falsely scoring both near `0` even though Income matters hugely!",
    "explanation": "Correlated masking trap.",
    "hint": "Twins cover for each other.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q8",
    "question": "How do correlated twins affect built-in Gini `MDI` importance?",
    "shortAnswer": "Split importance credit gets diluted roughly `50/50` across the twins, dropping each below true standalone rank.",
    "explanation": "Credit dilution.",
    "hint": "Shared splits shrink both.",
    "level": "Basic",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q9",
    "question": "Why should a feature NOT used anywhere inside a shallow Depth-3 tree report `feature_importances_ == 0.000`?",
    "shortAnswer": "Because it participated in ZERO splits (`0` impurity contributions = exact `0.0` in both MDI AND Permutation!).",
    "explanation": "Unused features hold strict zero attribution.",
    "hint": "Zero splits -> zero score.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q10",
    "question": "Can Root Node feature importance still occasionally rank `#2` globally behind a deeper feature?",
    "shortAnswer": "Yes—if another attribute wins multiple heavy Level-1/Level-2 branches (`totalling higher weighted N_t * Gain`), though Root dominates often (`N_t/N = 1.0`).",
    "explanation": "Sum across all nodes determines rank.",
    "hint": "Multiple branches sum up.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q11",
    "question": "Compare runtime cost of MDI vs Permutation Importance across `50` columns with `n_repeats=10`.",
    "shortAnswer": "MDI is instant (`O(1)` cached at fit); Permutation evaluates `50 × 10 = 500` `.predict()` sweeps (`fast on trees, slower on massive ensembles`).",
    "explanation": "Extra inference loops buy honest verification.",
    "hint": "`d * R` predictions.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q12",
    "question": "Look at `Topic 6` Python lab: if `Signal_A` & `Helper_B` match `[f0 >= 50 AND f1 >= 45]`, why did Noise `f2` stay near `0.000` on `Test Perm Drop` even if given small training credit?",
    "shortAnswer": "Scrambling `f2` on unseen `X_test` leaves true test patterns intact cleanly (`zero generalization reliance`).",
    "explanation": "Empirical proof against noise.",
    "hint": "Test shuffle exposes noise.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q13",
    "question": "How does `SHAP (TreeExplainer)` go a step beyond BOTH Gini MDI and Permutation Importance?",
    "shortAnswer": "Computes exact game-theoretic Shapley additive contributions per feature **FOR EACH INDIVIDUAL SAMPLE** (`both magnitude AND +/- sign direction!`).",
    "explanation": "Industry gold standard for local + global tree explainability.",
    "hint": "Exact signed per-row attribution.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q14",
    "question": "What happens to MDI noise inflation once we tighten `max_depth = 3` and `min_samples_leaf = 10`?",
    "shortAnswer": "Deep noise splits vanish, cutting false MDI credit given to junk columns dramatically!",
    "explanation": "Pruning cleans BOTH predictions AND MDI scores!",
    "hint": "Pruning cleans attribution.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q15",
    "question": "Why run `n_repeats = 10..30` inside `permutation_importance` instead of just `1` random shuffle?",
    "shortAnswer": "Single random permutation can fluctuate slightly by chance; averaging 10–30 shuffles reports stable mean ± std error bars!",
    "explanation": "Reduces shuffle variance cleanly.",
    "hint": "Average multiple shuffles.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q16",
    "question": "In `sklearn.inspection.permutation_importance(dt, X_test, y_test)`, what metric (`scoring=`) is evaluated cleanly?",
    "shortAnswer": "Uses estimator default `.score()` (`accuracy` / `R²`) OR accepts custom `scoring='roc_auc'` / `'f1'` matching business KPI cleanly!",
    "explanation": "Align attribution directly to your business metric!",
    "hint": "Supports custom `scoring`.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q17",
    "question": "If a feature `City` was One-Hot encoded into `City_Kol`, `City_Hwh`, `City_Bkp`, how do you find overall importance of `'City'`?",
    "shortAnswer": "Either sum MDI across those 3 dummy flags OR permute all 3 columns together (`or apply Permutation directly on unencoded DataFrame inside a Pipeline!!`).",
    "explanation": "**Huge Pipeline Pro-Tip**: passing unencoded `df_test` into `permutation_importance(pipe, df_test, y_test)` shuffles `'City'` BEFORE One-Hot encoding automatically cleanly!!",
    "hint": "Permute Pipeline pre-encoder!",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q18",
    "question": "WHOA—re-read that Pipeline Pro-Tip! Explain why `permutation_importance(pipe, df_test, y_test)` beats permuting post-encoder arrays:",
    "shortAnswer": "Measures importance of the original **human feature `City` as ONE whole column** instead of 20 fragmented dummy slices!",
    "explanation": "Clean aggregated business reporting.",
    "hint": "Permutes raw column before One-Hot.",
    "level": "Intermediate",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q19",
    "question": "Can `feature_importances_` ever contain negative numbers?",
    "shortAnswer": "NEVER (`>= 0` everywhere since weighted Gini/Entropy reductions are strictly `>= 0`).",
    "explanation": "Only Permutation scores can go slightly negative on harmful noise.",
    "hint": "MDI >= 0 strictly.",
    "level": "Advanced",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q20",
    "question": "Does swapping target labels `0` <-> `1` (`passing 1 - y`) alter `feature_importances_`?",
    "shortAnswer": "Zero change—both Gini & Entropy treat `0/1` class swaps symmetrically!",
    "explanation": "Binary flip invariant.",
    "hint": "Symmetric impurity.",
    "level": "Advanced",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q21",
    "question": "If `max_depth = 0` (`no splits occurred`), what equals `dt.feature_importances_`?",
    "shortAnswer": "All zeros `[0.0, 0.0, ..., 0.0]` (`avoiding zero division internally cleanly`).",
    "explanation": "No splits -> zero contributions.",
    "hint": "Zero splits = all zeros.",
    "level": "Advanced",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q22",
    "question": "Why should feature selection drop `<= 0` Permutation columns ONLY inside Cross-Validation loops (`never tuning on X_test cleanly`)?",
    "shortAnswer": "Using `X_test` directly to select features then reporting final accuracy on that SAME `X_test` leaks slightly—validate inside train CV folds first!",
    "explanation": "Maintain strict 3-way or nested CV hygiene.",
    "hint": "Keep final test pure.",
    "level": "Advanced",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q23",
    "question": "Compare MDI stability on a single tree vs a 200-tree `RandomForest`.",
    "shortAnswer": "Single tree MDI bounces wildly (`high variance tie flips`); Random Forest averages MDI cleanly across 200 de-correlated trees!",
    "explanation": "Averaged forest MDI is far steadier (though still check Permutation against cardinality bias!).",
    "hint": "Ensemble stabilizes credit.",
    "level": "Advanced",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q24",
    "question": "What happens if an important feature `Age` sits unused in a Depth-1 Stump (`Income` took Root)?",
    "shortAnswer": "Gets `0.000` inside that Depth-1 tree even though `Age` may score strongly in Depth 2—shows importance depends strictly on the fitted model, not absolute universe truth!",
    "explanation": "Importance reflects THIS fitted model only.",
    "hint": "Model-conditional metric.",
    "level": "Advanced",
    "codeExample": "# Feature Importance"
  },
  {
    "id": "dtp-t6-q25",
    "question": "Golden rule of Tree Feature Importance?",
    "shortAnswer": "Always pair training `feature_importances_` with **Test-Set Permutation Importance (`via Pipeline on raw DataFrame`)** after deduplicating twins & pruning depth!",
    "explanation": "Clean, leak-free, cardinality-fair attribution.",
    "hint": "Test-set permutation + Pipeline.",
    "level": "Advanced",
    "codeExample": "# Feature Importance"
  }
];
