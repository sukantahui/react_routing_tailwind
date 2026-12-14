const questions = [
  {
    "id": "dt-t8-q1",
    "question": "Compute binary Gini Impurity for a completely balanced `[50 PASS, 50 FAIL]` node.",
    "shortAnswer": "`0.500` (`1 - (0.5^2 + 0.5^2)`).",
    "explanation": "Maximum binary Gini value.",
    "hint": "Worst binary split.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q2",
    "question": "Compute binary Shannon Entropy for `[50 PASS, 50 FAIL]`.",
    "shortAnswer": "`1.000 bit` (`-0.5*log2(0.5) - 0.5*log2(0.5)`).",
    "explanation": "Needs 1 full binary bit of information.",
    "hint": "Log2(2) = 1.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q3",
    "question": "What do BOTH Gini AND Entropy equal at a 100% pure node `[20 PASS, 0 FAIL]`?",
    "shortAnswer": "`0.000`.",
    "explanation": "Zero mixture uncertainty.",
    "hint": "Zero impurity.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q4",
    "question": "Why MUST child impurities be weighted by `(N_L / N)` and `(N_R / N)` inside Information/Gini Gain?",
    "shortAnswer": "Prevents tiny `1-sample` pure splits from pretending to cut global uncertainty cleanly in half!",
    "explanation": "Unweighted child average cheats drastically.",
    "hint": "Weight by sample proportion.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q5",
    "question": "What is the maximum Gini Impurity for a 3-class balanced node (`[1/3, 1/3, 1/3]`)?",
    "shortAnswer": "`0.667` (`1 - 3*(1/9) = 2/3`).",
    "explanation": "General C-class ceiling is `1 - 1/C`, NOT fixed `0.5`!",
    "hint": "`1 - 1/C`.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q6",
    "question": "Compare speed & empirical accuracy between `'gini'` and `'entropy'` in `sklearn`.",
    "shortAnswer": "Nearly identical accuracy (`~98%` tree overlap); `'gini'` runs faster avoiding `log2`.",
    "explanation": "Only use `'entropy'` when CV specifically improves.",
    "hint": "Zero log overhead in Gini.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q7",
    "question": "Why does `1 - max(p_c)` (`Misclassification Error`) fail as a splitting criterion during construction?",
    "shortAnswer": "Can evaluate `0.000` Gain even when creating a `100% pure` Left child (`see Topic 8 Python lab!`).",
    "explanation": "Lacks strict concavity.",
    "hint": "Flat slopes hide purity progress.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q8",
    "question": "Shortcut formula for binary Gini when class proportion is `p`?",
    "shortAnswer": "`2 * p * (1 - p)`.",
    "explanation": "Matches `1 - p^2 - (1-p)^2` identically (`since p + (1-p) = 1`).",
    "hint": "Double product.",
    "level": "Basic",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q9",
    "question": "If `Parent Gini = 0.48`, `Left (n=6)` has `Gini=0.00`, `Right (n=4)` has `Gini=0.375`, what is Gini Gain (`N=10`)?",
    "shortAnswer": "`0.48 - (0.6*0 + 0.4*0.375) = 0.48 - 0.15 = +0.330`!",
    "explanation": "Huge gain cleanly separating 6 pure records.",
    "hint": "0.48 - 0.15.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q10",
    "question": "In Python, why guard `p = p[p > 0]` before calling `np.log2(p)` inside Entropy?",
    "shortAnswer": "`log2(0)` evaluates to `-inf`, producing `0 * -inf = NaN` in floating point!",
    "explanation": "Convention sets `0 * log2(0) = 0` cleanly.",
    "hint": "Avoid `0 * inf` NaN.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q11",
    "question": "In `DecisionTreeRegressor`, what replaces Gini Impurity?",
    "shortAnswer": "Mean Squared Error (`node variance`: `(1/n) Σ (y - mean)^2`) or MAE.",
    "explanation": "Minimizes weighted child variances.",
    "hint": "Variance reduction.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q12",
    "question": "Can weighted child impurity EVER exceed parent impurity (`yielding negative Gain`)?",
    "shortAnswer": "Mathematically impossible under convex/concave impurity functions (Jensen's inequality guarantees `Gain >= 0`)!",
    "explanation": "Negative gain guarantees a formula bug.",
    "hint": "Gain always `>= 0`.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q13",
    "question": "How does `criterion='log_loss'` behave in modern `scikit-learn` (`1.1+`)?",
    "shortAnswer": "Identical math to `'entropy'` (uses natural/base-2 log scale equivalently up to constant factor).",
    "explanation": "Renamed/aliased cleanly alongside entropy.",
    "hint": "Alias for cross-entropy.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q14",
    "question": "Does multiplying feature values (`Salary ₹ -> Paise × 100`) change Gini Gain?",
    "shortAnswer": "Zero effect—Gini only inspects **target counts `y`** sorted by feature thresholds!",
    "explanation": "Exact split-scale invariance.",
    "hint": "Pure label counts.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q15",
    "question": "Wait: how many candidate splits does CART scan for a column containing `N = 1,000` distinct floats?",
    "shortAnswer": "`N - 1 = 999` midpoints (`skipping duplicates or same-class blocks`).",
    "explanation": "Linear pass after `O(N log N)` sort.",
    "hint": "Adjacent gaps.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q16",
    "question": "For an unordered categorical column coded blindly as integers `Kolkata=1, Delhi=2, Mumbai=3`, how many binary splits could One-Hot vs Integer yield?",
    "shortAnswer": "Integer creates false ordering (`2` stuck between `1 & 3`); One-Hot exposes all `{1 vs rest}`, `{2 vs rest}`, `{3 vs rest}` cleanly!",
    "explanation": "Avoid ordinal bias on nominal categories!",
    "hint": "One-hot unlocks all subsets cleanly.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q17",
    "question": "Which impurity criterion aligns directly with reducing expected prediction **Misclassification Odds (`2p(1-p)`)**?",
    "shortAnswer": "Gini Impurity literally measures expected random mislabeling probability inside the node.",
    "explanation": "Natural probabilistic interpretation.",
    "hint": "Guessing probability wrong.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q18",
    "question": "If a feature has 50 unique noisy values (`random floats`), why might it slightly beat a cleaner 2-value binary feature?",
    "shortAnswer": "`49` threshold candidates give more accidental chances ('Multiple Testing Bias') for noisy splits!",
    "explanation": "Known split-selection bias in CART.",
    "hint": "More thresholds = more lottery tickets.",
    "level": "Intermediate",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q19",
    "question": "Does Information Gain bias splits toward columns with many unique values in ID3 multi-way trees?",
    "shortAnswer": "Yes—huge multi-way branching bias, cured by `Gain Ratio` in C4.5 or binary cuts in CART.",
    "explanation": "Penalizes excess branch fragmentation.",
    "hint": "Unique ID split bias.",
    "level": "Advanced",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q20",
    "question": "Compute Variance Gain (`MSE`) if Parent `[10, 10, 30, 30]` splits into `[10, 10]` and `[30, 30]`.",
    "shortAnswer": "Parent Var = `100.0`, Children Var = `0.0` each -> MSE Gain = `+100.0`!",
    "explanation": "Pure constant groups drop variance to zero cleanly.",
    "hint": "100 -> 0.",
    "level": "Advanced",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q21",
    "question": "Can two DIFFERENT splits achieve the exact SAME highest Gini Gain?",
    "shortAnswer": "Yes—for instance cleanly separating `[5+, 0-]` and `[0+, 5-]` along either `Att` or `Mock` gives identical maximum Gain.",
    "explanation": "`random_state` breaks ties deterministically.",
    "hint": "Tied features break cleanly.",
    "level": "Advanced",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q22",
    "question": "If a split puts ALL points Left and `0` points Right (`threshold >= max`), what is Gain?",
    "shortAnswer": "`0.000`—not a real partition (`sklearn` enforces `>= min_samples_leaf` on both sides!).",
    "explanation": "Never builds empty child branches.",
    "hint": "Empty branch banned.",
    "level": "Advanced",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q23",
    "question": "How does `Entropy` respond differently than `Gini` on `[4+, 0-]` vs `[2+, 2-]` splits?",
    "shortAnswer": "Entropy penalizes impurity near `0.5` slightly softer relative to extremes, though rankings agree almost everywhere.",
    "explanation": "Nearly interchangeable in practice.",
    "hint": "Very minor curve difference.",
    "level": "Advanced",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q24",
    "question": "Why inspect `Gain` drop across levels (`Root Gain = 0.25 -> D1 Gain = 0.08 -> D3 Gain = 0.004`)?",
    "shortAnswer": "Shows clean diminishing returns, flagging exactly where `min_impurity_decrease` should prune noise!",
    "explanation": "Tracks useful signal exhaustion.",
    "hint": "Gain shrinkage = noise limit.",
    "level": "Advanced",
    "codeExample": "# Splitting Data"
  },
  {
    "id": "dt-t8-q25",
    "question": "Core summary of Splitting Data?",
    "shortAnswer": "Choose `(feat, threshold)` maximizing `Parent - Weighted Child` Gini, Entropy, or MSE cleanly.",
    "explanation": "Heart of tree induction.",
    "hint": "Weighted impurity drop.",
    "level": "Advanced",
    "codeExample": "# Splitting Data"
  }
];

export default questions;
