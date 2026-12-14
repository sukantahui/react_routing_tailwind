export const questions = [
  {
    "id": "mv-t8-q1",
    "question": "Write out the exact sequential 4 stages of Worked Example 1 (`60 / 20 / 20` workflow).",
    "shortAnswer": "1) Partition `60% Train / 20% Val / 20% Sealed Test`; 2) Fit scaler & candidate models purely on Train; 3) Tune `k` & threshold on Val; 4) Refit frozen winner on Train+Val and score Test once.",
    "explanation": "Canonical clean tabular engineering loop.",
    "hint": "Split -> Fit -> Select -> Certify.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q2",
    "question": "Why check `assert len(set(tr) & set(va)) == 0 and len(set(va) & set(te)) == 0` right after splitting?",
    "shortAnswer": "Provides a fast automatic programmatic guard guaranteeing zero index overlap or subtle bug leakage across splits.",
    "explanation": "Cheap sanity assertion catches index bugs instantly.",
    "hint": "Verify disjoint splits.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q3",
    "question": "Why did `k=1` show `100% Train` yet finish worst or shaky on `X_val` in the worked example?",
    "shortAnswer": "Every training sample sits at Euclidean distance `0` to itself—so `k=1` memorizes noisy borderline labels rather than smoothing local trends.",
    "explanation": "Classic bias-variance sweep showcase.",
    "hint": "Distance-0 memorization.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q4",
    "question": "What makes transforming `X_val` using `(X_val - mu_train) / sd_train` mandatory rather than `X_val`'s own mean?",
    "shortAnswer": "Changing normalization rulers per batch shifts unseen input geometry differently from fitted KNN distances (`corrupting predictions!`).",
    "explanation": "Train statistics freeze coordinate origins consistently.",
    "hint": "One frozen ruler.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q5",
    "question": "Why did `cut3(pos)` and `cut3(neg)` separately before concatenating emulate `stratify=y` cleanly?",
    "shortAnswer": "Splitting positive indices (`20% / 20% / 60%`) and negative indices (`20% / 20% / 60%`) separately guarantees identical class ratios across Train, Val, and Test!",
    "explanation": "Exact inner mechanics of scikit-learn's `stratify=y`.",
    "hint": "Stratify by splitting per class.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q6",
    "question": "After `k=15` wins on `X_val`, why doesn't merging `Train + Val` (`400 rows`) for the final fit leak into `X_test`?",
    "shortAnswer": "Because `X_test` (`100 rows`) stayed locked completely outside both Training and Validation tuning!",
    "explanation": "Train+Val remains 100% disjoint from `X_test`.",
    "hint": "Test stays untouched.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q7",
    "question": "What happens if `Val Accuracy = 83%` and `Locked Test Accuracy = 81%` on `N=100` test rows?",
    "shortAnswer": "Clean healthy consistency—within normal binomial `+/-4%` margin (`sqrt(0.82*0.18/100) = 3.8%`), proving real generalization!",
    "explanation": "Zero selection overfitting detected.",
    "hint": "Within 1 SE = trustworthy!",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q8",
    "question": "Suppose you don't like `81%` Test Accuracy and go back to sweep `k = [10, 12, 14, 16]` on `X_test`—what broke?",
    "shortAnswer": "Test-set integrity broke cleanly! Adjusting hyperparameters based on Test converts `X_test` into leaky tuning validation.",
    "explanation": "Either accept honest Test audit or collect new unseen Test data.",
    "hint": "Don't tune backwards from Test.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q9",
    "question": "Why track Confusion Matrix (`TP, FP, FN`) on final `X_test` instead of Accuracy scalar alone?",
    "shortAnswer": "Clinical screening prioritizes minimizing missed sick cases (`False Negatives`), which Accuracy hides if negatives dominate.",
    "explanation": "Matches real clinical cost tradeoffs.",
    "hint": "Check FN on medical models.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q10",
    "question": "If your Val sweep shows `k=13: 82.0%` vs `k=15: 82.0%` tied exactly on `100` val rows, which tie-break makes sense?",
    "shortAnswer": "Usually slightly smoother/higher-regularized `k=15` (`less variance`)—or verify tie cleanly using 5-Fold CV!",
    "explanation": "Lower variance wins empirical ties.",
    "hint": "Smoother wins ties.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q11",
    "question": "Can `SimpleImputer` also sit cleanly inside the same `mu_train` rule before KNN?",
    "shortAnswer": "Yes—fit missing medians strictly inside `Train` (`300 rows`), transform `Val` & `Test` cleanly (`and refit median on Train+Val before final Test audit`).",
    "explanation": "Consistent pipeline hygiene across all stateful transforms.",
    "hint": "Impute & scale inside Train.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q12",
    "question": "Wait: what if `N=500` contains duplicate identical patient checks from returning visits?",
    "shortAnswer": "Must group/deduplicate by `PatientID` BEFORE executing `cut3`—otherwise returning patients leak between Train and Val!",
    "explanation": "Always verify entity independence upfront.",
    "hint": "Group before splitting.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q13",
    "question": "When is a single `60 / 20 / 20` workflow noticeably riskier than `5-Fold CV + 20% Test` (`Worked Example 2`)?",
    "shortAnswer": "When `Val` gets small (`<= 150 rows`) where 2–3 noisy points swing candidate rankings arbitrarily!",
    "explanation": "Worked Example 2 fixes this with 5-Fold CV over the 80% pool.",
    "hint": "Small Val swings badly.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q14",
    "question": "In Python `train_test_split`, what happens if you forget `random_state` across two split calls when debugging?",
    "shortAnswer": "Every run generates different patient memberships in `X_test`, ruining experiment reproducibility.",
    "explanation": "Always pin `random_state=42`.",
    "hint": "Pin random seeds.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q15",
    "question": "Should probability threshold (`e.g. p >= 0.35`) be picked on `X_val` BEFORE scoring `X_test`?",
    "shortAnswer": "Yes—threshold is an operational tuning choice, so calibrate/select it on `X_val` (`or CV OOF`) strictly before `X_test`!",
    "explanation": "Treat decision threshold as a tunable parameter.",
    "hint": "Select threshold on Val.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q16",
    "question": "What happens if `X_test` receives `NaN` values in production after missing none in `X_train`?",
    "shortAnswer": "Pipeline breaks unless an imputer (`fit on Train`) is always kept wired cleanly into inference code!",
    "explanation": "Defensive pipeline engineering.",
    "hint": "Keep imputer wired permanently.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q17",
    "question": "How much faster is Worked Example 1's `60/20/20` sweep vs 5-Fold CV for `5` values of `k`?",
    "shortAnswer": "5x faster (`5 fits` vs `25 CV fits`)—a major pragmatic reason Deep Learning defaults to clean Holdout Validation.",
    "explanation": "Massive speedup advantage when fits are expensive.",
    "hint": "1x fit per candidate.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q18",
    "question": "Verify exact test-set fraction if step 1 splits `test_size=0.15` and step 2 splits `0.15` of remaining `85%`:",
    "shortAnswer": "Test = `15%`, Val = `0.15 * 0.85 = 12.75%`, Train = `72.25%` (`compute relative ratios carefully!`).",
    "explanation": "Divide desired overall Val% by `(1 - Test%)` (`e.g. 0.15 / 0.85 = 0.1765`).",
    "hint": "Scale second split by `1/(1-test)`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q19",
    "question": "Can feature selection (`corr(X_tr, y_tr)`) run cleanly inside Phase 2?",
    "shortAnswer": "YES—compute correlations strictly across the `300` Train rows (`X_tr, y_tr`) and carry chosen feature indices into `Val` and `Test`.",
    "explanation": "Never correlate across `X_all` first!",
    "hint": "Feature select on Train only.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q20",
    "question": "Why didn't Worked Example 1 plot or touch `X_test` feature averages anywhere in Phase 1–3?",
    "shortAnswer": "Preserving pure zero-peeking isolation guarantees `X_test` behaves identically to real unseen future clinics.",
    "explanation": "Strict firewall around `X_test`.",
    "hint": "Zero peeking in Phases 1–3.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q21",
    "question": "Wait: after reporting Final Sealed Test score once, what happens before shipping model weights to production cloud?",
    "shortAnswer": "Either deploy the `Train+Val` model (`verified by Test`) OR retrain the exact frozen Pipeline across 100% of historical data (`Train+Val+Test`) if data is scarce and drift-monitored live!",
    "explanation": "100% final production refit is common once audit concludes permanently.",
    "hint": "Optional post-audit 100% refit.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q22",
    "question": "Why check BOTH `Train Acc` and `Val Acc` inside Phase 3 loop?",
    "shortAnswer": "Watching `Train Acc` drop from `100% -> 84%` while `Val Acc` rises `68% -> 82%` visibly demonstrates variance shrinking cleanly!",
    "explanation": "Visual bias-variance confirmation.",
    "hint": "Monitor both inside loop.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q23",
    "question": "What error triggers if you accidentally index `np.array` before converting/aligning matching `y` masks?",
    "shortAnswer": "Shuffling `X` without shuffling `y` by identical permutation indices scrambles labels to `50%` random guessing!",
    "explanation": "Always shuffle shared index array `idx` once and index BOTH `X[idx], y[idx]`.",
    "hint": "Permute indices jointly.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q24",
    "question": "When checking `Val Acc` across `k=[1..29]`, why stop at `29` (`vs k=300`)?",
    "shortAnswer": "At `k = N_train = 300`, every query simply returns global majority class (`100% high-bias constant predictor`)!",
    "explanation": "Upper cap scales reasonably relative to `sqrt(N)`..`0.2*N`.",
    "hint": "Large k collapses to majority vote.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  },
  {
    "id": "mv-t8-q25",
    "question": "Key lesson from Worked Example 1?",
    "shortAnswer": "A clean 60/20/20 workflow separates scaling, selection, and certification into strictly leak-free stages cleanly reproducible in ~40 lines of Python.",
    "explanation": "Blueprint for crisp holdout validation.",
    "hint": "Partition -> Scale in Train -> Tune on Val -> Certify on Test.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Train-Val-Test"
  }
];
