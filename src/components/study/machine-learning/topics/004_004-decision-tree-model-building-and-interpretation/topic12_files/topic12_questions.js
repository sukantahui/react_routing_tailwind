export const questions = [
  {
    "id": "dtp-t12-q1",
    "question": "Why does `np.median(arr)` break missing-value imputation whereas `np.nanmedian(arr)` works cleanly?",
    "shortAnswer": "`np.median` outputs `nan` whenever even 1 `NaN` sits inside the column; `np.nanmedian` skips missing entries cleanly!",
    "explanation": "Essential NumPy imputation detail.",
    "hint": "Use `nan`-prefixed reduction.",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q2",
    "question": "What catastrophic bug hits Drill 4 (`permutation_importance_clean`) if you write `Xp = X_te` WITHOUT `.copy()`?",
    "shortAnswer": "NumPy slices/references mutate `X_te` in-place permanently after shuffling column `0` (`corrupting evaluations for all remaining columns 1..d-1!`).",
    "explanation": "Always deep-copy array before column shuffle.",
    "hint": "Need `.copy()` cleanly.",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q3",
    "question": "Verify exact invariant assertions checking any binary tree structure dictionary (`V, S, L, E`):",
    "shortAnswer": "`L == S + 1`, `V == 2*L - 1`, and `E == V - 1`.",
    "explanation": "Catches broken edges or missing child nodes automatically.",
    "hint": "Graph accounting triad.",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q4",
    "question": "Why check `abs(sum(supports) - 1.0) < 1e-9` instead of strict `sum(supports) == 1.0` in Python tests?",
    "shortAnswer": "IEEE 754 floating-point sums (`e.g. 0.9999999999999999`) fail exact binary equality checks intermittently!",
    "explanation": "Standard float tolerance assertion.",
    "hint": "Use `1e-9` epsilon tolerance.",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q5",
    "question": "Compute `Lift` inside Drill 3 when Leaf 4 (`PASS`, base PASS rate = `60%`) has `n=24, P_pass=0.9583` (`23/24`):",
    "shortAnswer": "`0.9583 / 0.6000 = 1.60x` Lift (`60%` higher PASS concentration than global average!).",
    "explanation": "Strong positive leaf verification.",
    "hint": "`0.958 / 0.60`.",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q6",
    "question": "Now verify `Leaf 1` (`FAIL`, base PASS `60%` -> so base `FAIL` rate = **`40%`**) having `P_pass = 0.0833` -> `Conf(FAIL) = 91.7%`. Exact `FAIL` Lift?",
    "shortAnswer": "`0.9167 / 0.4000 = 2.29x` Lift on FAIL!",
    "explanation": "Don't divide FAIL confidence by PASS base rate! Match target class baseline!",
    "hint": "Match FAIL rate (`0.40`).",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q7",
    "question": "Awesome check! Catching mismatched class base rate (`Conf_FAIL / Base_PASS`) is a top bug in automated Lift code—how do you prevent it?",
    "shortAnswer": "`base = base_pos_rate if lf['leaf'] == 1 else (1.0 - base_pos_rate)` cleanly matches each leaf's predicted target class!",
    "explanation": "Explicit class-aligned baseline.",
    "hint": "Match predicted class base.",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q8",
    "question": "Why should `X_te` imputation NEVER call `np.nanmedian(X_te)` inside Drill 1 (`impute_median_leakfree`)?",
    "shortAnswer": "Using `X_te`'s own statistics leaks unseen batch spread (and fails cleanly if a live 1-row test query arrives holding `NaN` -> `nanmedian([nan]) == nan`!!).",
    "explanation": "Freezing Train medians works cleanly even on single-row missing inference!",
    "hint": "1-row test cannot compute its own median!",
    "level": "Basic",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q9",
    "question": "Whoa—check that practical API edge case! If 1 live customer enters `[np.nan, 45000]`, what does `np.nanmedian(X_single_row)` return?",
    "shortAnswer": "`NaN` (`cannot take median of empty missing entry!`)—ONLY frozen training medians saved during `.fit()` survive live single-row API calls!",
    "explanation": "Conclusive proof why Train stats MUST freeze!",
    "hint": "Live 1-row `nanmedian` fails.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q10",
    "question": "How do you wrap all 4 drills cleanly inside scikit-learn production syntax?",
    "shortAnswer": "`SimpleImputer(strategy='median')` inside `Pipeline` + `dt.get_n_leaves()` + `export_text()` + `permutation_importance(pipe, df_te, y_te)`!",
    "explanation": "Built-in Battle-Tested APIs matching custom mechanics 1-to-1.",
    "hint": "Pipeline + `permutation_importance`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q11",
    "question": "Wait: inside `audit_tree`, if root alone is a Leaf (`Depth = 0`), verify whether `L == S + 1`, `V == 2L - 1`, `E == V - 1` STILL hold!",
    "shortAnswer": "`S=0, L=1 -> 1 == 0+1`, `V=1 == 2(1)-1`, `E=0 == 1-1` — holds 100% cleanly even for a 1-node tree!",
    "explanation": "Universal base-case validity.",
    "hint": "S=0, L=1, V=1, E=0.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q12",
    "question": "In Drill 4 (`permutation_importance_clean`), if `perm_drops` reports `[+0.24, +0.18, +0.09]`, which feature is weakest?",
    "shortAnswer": "Column `2` (`+0.09` smallest drop when shuffled cleanly) while Column `0` (`+0.24`) drives accuracy strongest.",
    "explanation": "Ranks features cleanly by unseen metric loss.",
    "hint": "Smallest drop = weakest reliance.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q13",
    "question": "What happens inside Drill 4 if you test Permutation Importance on a `DecisionTreeClassifier` that achieved `60%` (`barely random`) test baseline?",
    "shortAnswer": "Shuffling ANY feature yields tiny near-zero drops (`±0.02`)—attribution ranks are only trustworthy when the model actually learned genuine test signal first!",
    "explanation": "Audit model performance BEFORE interpreting feature drivers!",
    "hint": "Verify good model score first.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q14",
    "question": "If a single categorical string feature `'City'` needs preparing BEFORE Drill 1 (`nanmedian`), what error occurs if strings enter `nanmedian`?",
    "shortAnswer": "`TypeError`—separate numeric columns (`median impute`) from categorical columns (`'missing' fill + OneHotEncoder`) cleanly (`ColumnTransformer`)!",
    "explanation": "Type-partitioned preprocessing.",
    "hint": "Numeric vs Categorical prep split.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q15",
    "question": "Why prefer `rng = np.random.default_rng(55)` (`modern Generator`) over legacy global `np.random.seed(55)` in Python tests?",
    "shortAnswer": "Encapsulates local isolated PRNG state without mutating unrelated libraries' global random streams cleanly.",
    "explanation": "Modern NumPy best practice.",
    "hint": "Isolated PRNG object.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q16",
    "question": "How do you modify Drill 4 to compute Permutation Importance using **ROC-AUC** instead of raw Accuracy?",
    "shortAnswer": "Replace `np.mean(predict_fn(Xp) == y_te)` cleanly with `roc_auc_score(y_te, predict_proba_fn(Xp)[:, 1])`!",
    "explanation": "Metric-customizable framework.",
    "hint": "Pass `predict_proba` into AUC.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q17",
    "question": "If `X_tr` has ALL `NaN`s in an entire useless empty column (`100% missing`), what does `np.nanmedian` return?",
    "shortAnswer": "`NaN` + `RuntimeWarning: All-NaN slice encountered`—drop `> 90%` empty columns upfront cleanly before imputing!",
    "explanation": "Drop completely empty columns early.",
    "hint": "Empty slice warning.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q18",
    "question": "Check `demo_tree` leaf probabilities in Drill 3: notice `Leaf 1 (Pred=0)` has `p1 = 0.0833`, so `Conf(0) = 1 - 0.0833 = 0.9167`! Why compute `1 - p1`?",
    "shortAnswer": "Because `p1` tracks `P(class = 1 PASS)`; when leaf predicts `class = 0 FAIL`, its empirical correctness equals `P(class = 0) = 1 - p1`!",
    "explanation": "Precision inside Leaf must match Leaf's predicted label!",
    "hint": "Confidence matches predicted class.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q19",
    "question": "What unit-test assert guarantees zero accidental missing data survives Drill 1?",
    "shortAnswer": "`assert not np.isnan(Xtr_cln).any() and not np.isnan(Xte_cln).any()`.",
    "explanation": "Explicit zero-NaN contract before `.fit()` / `.predict()`.",
    "hint": "Check `.isnan().any()` false.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q20",
    "question": "How fast can you serialize a verified tree pipeline for CI regression tests cleanly?",
    "shortAnswer": "Save `(pipe, expected_test_acc, feature_schema)` and assert `abs(pipe.score(X_te, y_te) - expected) < 1e-6` in CI.",
    "explanation": "Automated model regression guard.",
    "hint": "CI score lock.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q21",
    "question": "When writing `export_text` custom wrappers, why format numeric floats to `.1f` or `.2f` (`Rs 34,500` vs `34500.1294812`)?",
    "shortAnswer": "Improves human scan readability cleanly without altering underlying float64 inference rules!",
    "explanation": "Display precision vs runtime float64 precision.",
    "hint": "Clean display formatting.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q22",
    "question": "Can Drill 2 `audit_tree` verify `DecisionTreeRegressor` dictionaries too?",
    "shortAnswer": "Yes—exact identical binary node topology (`V = 2L - 1`, `E = V - 1`) holds for Regression Trees cleanly!",
    "explanation": "Shared structural graph geometry.",
    "hint": "Binary topology unchanged.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q23",
    "question": "If `X_te` holds `80` test rows and Permutation trial repeats `R = 10` on `3` columns, how many predictions run total?",
    "shortAnswer": "`1 baseline + (3 * 10) = 31` batch `.predict()` calls (`31 * 80 = 2,480` row evaluations—millisecond execution!).",
    "explanation": "Cheap exact verification.",
    "hint": "`(1 + d*R)` calls.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q24",
    "question": "Why combine Unit Tests (`assert` invariants) WITH Visualizations (`plot_tree / curves`)?",
    "shortAnswer": "Unit tests verify structural & math correctness automatically; plots catch subtle semantic & noise surprises human eyes spot rapidly!",
    "explanation": "Dual quantitative + visual verification.",
    "hint": "Assert invariants + inspect plots.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Coding Exercises"
  },
  {
    "id": "dtp-t12-q25",
    "question": "Takeaway from Coding Exercises?",
    "shortAnswer": "Write leak-free train-median prep, copy safely before permutation shuffling, assert binary tree invariants, and audit Rule Support/Confidence/Lift cleanly!",
    "explanation": "Ready for production tabular ML!",
    "hint": "Leak-free + Safe copy + Invariants.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Coding Exercises"
  }
];
