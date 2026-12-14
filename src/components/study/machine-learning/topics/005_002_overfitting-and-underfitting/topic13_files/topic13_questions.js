export const questions = [
  {
    "id": "ou-t13-q1",
    "question": "Why place **Dummy Majority** (`Depth 0`) as Row 1 on every benchmark comparison table?",
    "shortAnswer": "Establishes true trivial-guessing floor (`e.g. 58%` or `92%` on skewed labels) so nobody mistakes majority bias for real model skill!",
    "explanation": "Essential sanity anchor.",
    "hint": "Measures zero-learning baseline.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q2",
    "question": "In `Topic 13 Lab`, why did `Rigid Stump (Depth 1)` trail `Tuned (Depth 3)` heavily on `(x1 > -0.2 & x2 > -0.3) OR (x1 < -1.1 & x2 < -1.0)`?",
    "shortAnswer": "Two disjoint opposite-corner regions require multi-level conjunctions; a 1-cut stump misses the second quadrant completely (`Underfitting!`).",
    "explanation": "Visual proof of Depth-1 Bias on multi-region boundaries.",
    "hint": "Dual regions need depth >= 2.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q3",
    "question": "Why did `Unpruned (Depth=None)` hit `100% Train` yet fall well behind `Tuned (Depth=3, min_leaf=8)` on `5-Fold CV`?",
    "shortAnswer": "Unbounded splits chased the 2 irrelevant noise columns plus 8% flipped training labels, destroying unseen CV accuracy (`wide positive gap + elevated std!`).",
    "explanation": "Demonstrates exact CV-based rejection of an overfit champion.",
    "hint": "Chased 2 noise cols + 8% flips.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q4",
    "question": "On identical splits, calculate **Relative Error Reduction (`RER`)** when Accuracy lifts from `60%` baseline to `85%` tuned:",
    "shortAnswer": "Error drops from `40% -> 15%`: `RER = (40 - 15) / 40 = 62.5%` error eliminated!",
    "explanation": "Clear impact metric for business decks.",
    "hint": "`(Err0 - Err1) / Err0`.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q5",
    "question": "If `Dummy` already scores `90%` (`10% error`) and your model scores `95%` (`5% error`), what is `RER`?",
    "shortAnswer": "`(10 - 5) / 10 = 50.0%`—you cut errors squarely in HALF even though raw lift reads only `+5%`!",
    "explanation": "Shows why raw `%` hides massive progress near 90%+ ceilings.",
    "hint": "Halved error = 50% RER.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q6",
    "question": "Why was `win_tree` retrained across ALL `256` `pool_i` rows BEFORE evaluating `test_i` (`64 rows`)?",
    "shortAnswer": "Hyperparameter tuning (`max_d=3, min_leaf=8`) ended cleanly via 5-Fold CV—donating 100% of `pool_i` sharpens final fit prior to single Test audit cleanly!",
    "explanation": "Mirrors `GridSearchCV(refit=True)`.",
    "hint": "Auto-refits winning config on Pool.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q7",
    "question": "Wait: what mistake happens if you evaluate ALL FOUR configs (`Dummy, Stump, Depth3, DepthNone`) on `test_i` inside the table and pick the winner from `test_i`?",
    "shortAnswer": "Leakage by selection bias—tuning off `X_test` invalidates Test neutrality! Choose strictly from `CV Mean ± Std`, check `X_test` once on winner.",
    "explanation": "Preserves scientific test integrity.",
    "hint": "CV picks; Test certifies.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q8",
    "question": "Spot which candidate shows **Severe High Variance**: A (`88% Tr / 86% CV`), B (`66% Tr / 65% CV`), C (`100% Tr / 70% CV ± 6%`).",
    "shortAnswer": "**Candidate C** (`+30%` optimism gap paired with wide `±6%` fold jitter).",
    "explanation": "Exact diagnostic table signature.",
    "hint": "Huge gap + jitter = C.",
    "level": "Basic",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q9",
    "question": "Spot which candidate shows **High Bias**: A (`88% Tr / 86% CV`), B (`66% Tr / 65% CV`), C (`100% Tr / 70% CV`).",
    "shortAnswer": "**Candidate B** (`low Train AND low CV sitting far below C/A's potential ceiling`).",
    "explanation": "Equally poor parity well below model potential.",
    "hint": "Low & tight = B.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q10",
    "question": "If `Depth 3` (`87.1% ± 1.4%`) ties `Depth 4` (`87.2% ± 2.9%`) on CV, why does `Worked Example 2` prefer `Depth 3` cleanly?",
    "shortAnswer": "Twice as tight CV stability (`1.4% vs 2.9% std`) + half the leaf depth with identical generalization mean!",
    "explanation": "Stability + Occam tiebreaker.",
    "hint": "Tighter std + half leaves wins.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q11",
    "question": "Does swapping random seed `1313` slightly change individual fold accuracies?",
    "shortAnswer": "Slightly (`~±1–2%`), yet preserving shared folds *within* any run ensures all 4 models stay cleanly ranked apples-to-apples!",
    "explanation": "Keep folds aligned identically per benchmark.",
    "hint": "Aligned folds cancel draw bias.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q12",
    "question": "When comparing `Accuracy` alongside `ROC-AUC` on the leaderboard, why could two models tie on `Accuracy=85%` while one wins decisively on `AUC=0.92 vs 0.81`?",
    "shortAnswer": "Threshold-independent `AUC` captures probability ranking separation across ALL cutoffs—whereas hard `0.5` `Accuracy` ignores confident calibration quality!",
    "explanation": "Include continuous probability metrics (`AUC / Log-Loss`) too.",
    "hint": "Ranking AUC reveals sharper separation.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q13",
    "question": "Notice: what if `Train Acc` for `Model 3` sits at `89.5%` and `Sealed Test Acc` turns out `90.6%` (`slightly +1.1% higher`)?",
    "shortAnswer": "Completely normal on `N_test=64` (`SE ≈ sqrt(0.89*0.11/64) ≈ ±3.9%`)! Within `0.3 SE` confirms solid unbiased match.",
    "explanation": "Expected binomial noise margin.",
    "hint": "Normal holdout variance.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q14",
    "question": "How should you react if `Model C (CV 87%)` suddenly drops to `59%` on `Sealed Out-Of-Time Test`?",
    "shortAnswer": "Halt deployment immediately—investigate temporal distribution drift, schema shift, or upstream feature leak inside historical `pool_i`!",
    "explanation": "Exact purpose of keeping an untouched outer `Test` gate.",
    "hint": "Outer check stops leaky releases.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q15",
    "question": "In regression benchmarks, replace `Accuracy` columns seamlessly with which two paired metrics?",
    "shortAnswer": "`RMSE` (penalizes large errors in natural units `lower=better`) AND `MAE` (`or R^2` explained variance `higher=better`)!",
    "explanation": "Covers both outlier-sensitive & robust errors.",
    "hint": "RMSE + MAE / R².",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q16",
    "question": "Why check **Inference Latency (`ms / 1,000 rows`)** right next to accuracy in production model tables?",
    "shortAnswer": "Sometimes `Tuned Depth-4 Tree` (`87.0%, 0.05 ms`) wins production over `500-Tree RF` (`87.6%, 12 ms`) under strict real-time API budgets!",
    "explanation": "Industrial engineering balances accuracy, variance, AND compute SLA.",
    "hint": "Check accuracy + latency SLA.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q17",
    "question": "Can comparing `Dummy` (`58%`) vs `Linear` (`65%`) vs `Tuned Tree` (`87%`) prove **nonlinearity** exists in data?",
    "shortAnswer": "**YES!** A `+22%` jump from best Linear fit directly to Tuned Tree (`on same exact splits!`) quantitatively proves strong threshold/interaction non-linearity.",
    "explanation": "Benchmark tables double as geometric discovery tools!",
    "hint": "Linear -> Tree gap proves nonlinearity.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q18",
    "question": "What happens on `Topic 13 Lab` if `min_leaf` is pushed too high (`min_leaf = 90` on `205`-row training folds)?",
    "shortAnswer": "`205 / 90` allows at most 2 leaves—pushing `Tuned Balanced` backwards cleanly into **Depth-1 Underfitting**!",
    "explanation": "Verify leaf cap remains realistic relative to fold size.",
    "hint": "Don't clamp `min_leaf` into stump.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q19",
    "question": "Why print `Train - CV Gap` explicitly as its own numeric column on benchmark tables?",
    "shortAnswer": "Makes overfit escalation (`+2% -> +14% -> +27%`) visually unmissable cleanly at a glance for reviewers!",
    "explanation": "Visual telemetry prevents misreads.",
    "hint": "Explicit gap column shines.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q20",
    "question": "When `K=5` produces `[88, 86, 89, 85, 87]` for `Model C` vs `[88, 86, 89, 85, 58]` (`one broken fold!`) for `Model E`, why does checking `Min Fold Score` alongside `Mean` pay off?",
    "shortAnswer": "`Min=58%` exposes severe subgroup vulnerability on one cohort hidden partially inside average `81%`!",
    "explanation": "Guards against uneven silent failure.",
    "hint": "Check minimum fold floor.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q21",
    "question": "Does scaling features change `Stump` vs `Depth-3` leaderboard accuracies in Decision Trees?",
    "shortAnswer": "No change for CART trees (`rank-invariant`), yet essential if `LogisticRegression` or `KNN` shares the exact same multi-model benchmark table!",
    "explanation": "Always place scalers inside individual Pipelines rather than globally before splits.",
    "hint": "Pipeline per model keeps fairness.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q22",
    "question": "How many times should `Sealed Test` run per project milestone?",
    "shortAnswer": "**Once** at milestone certification (`freezing config beforehand`); if major rework happens later, collect a brand-new unseen post-change Test cohort.",
    "explanation": "Prevents test-set reuse creep.",
    "hint": "Single-shot exam per milestone.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q23",
    "question": "Why run `assert len(set(pool_i) & set(test_i)) == 0` right before evaluating `Sealed Test`?",
    "shortAnswer": "Ironclad guarantee zero rows accidentally leaked from CV tuning into final Test certification.",
    "explanation": "Zero-cost regression assertion.",
    "hint": "Assert zero pool-test overlap.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q24",
    "question": "Which candidate wins **Overall** across `Dummy(58/58)`, `Stump(68/67)`, `Tuned(89/87)`, `Unpruned(100/73)`?",
    "shortAnswer": "**`Tuned (89% Train / 87% CV)`**—highest unseen accuracy, tiny `2%` gap, crisp stability, and clean `+29%` lift over Dummy!",
    "explanation": "Textbook benchmark decision.",
    "hint": "Highest CV + tightest stable gap.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  },
  {
    "id": "ou-t13-q25",
    "question": "Single core lesson from Worked Example 2?",
    "shortAnswer": "Benchmark every project side-by-side (`Dummy -> Simple -> Tuned -> Complex Probe`) on shared folds checking `Train, CV ± Std, Gap, RER`, certifying once on locked `X_test`!",
    "explanation": "Complete model-selection discipline.",
    "hint": "Unified leaderboard discipline.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2: Comparing Train & Test"
  }
];
