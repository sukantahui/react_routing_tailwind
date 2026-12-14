const questions = [
  {
    "id": "ent-t0-q1",
    "question": "Why can't Decision Trees just split every column right at its median (`50/50` count)?",
    "shortAnswer": "Median splits only examine `X` balance and completely ignore target purity `y`.",
    "explanation": "Supervised trees need splits separating labels `y`, not uniform sample density.",
    "hint": "Must check target homogeneity.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q2",
    "question": "What is the biggest mathematical flaw of using Classification Accuracy (`1 - Error Rate`) to pick splits?",
    "shortAnswer": "Lacks strict concavity—can yield `0.000` Gain even when isolating a `100% pure` subgroup (`[8+,2-] -> [6+,0-] & [2+,2-]`)!",
    "explanation": "Stalls greedy splitting prematurely.",
    "hint": "Flat piecewise roof.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q3",
    "question": "What geometric property makes Shannon Entropy and Gini effective splitting criteria?",
    "shortAnswer": "**Strict Concavity** (`smooth dome curved strictly above linear chords between distinct distributions`).",
    "explanation": "By Jensen's inequality, separating mixed classes strictly drops average impurity.",
    "hint": "Smooth arched curve.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q4",
    "question": "Compare what Misclassification Error IS good for vs what it ISN'T good for.",
    "shortAnswer": "Great for final unseen test evaluation & Reduced-Error post-pruning; poor for greedy split growing inside internal nodes.",
    "explanation": "Different tool for growth vs reporting.",
    "hint": "Good metric, bad greedy criterion.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q5",
    "question": "In an imbalanced `[95 Safe, 5 Fraud]` bank node, splitting off `[80 Safe, 0 Fraud]` gives what Accuracy Gain?",
    "shortAnswer": "ZERO (`0.05 -> 0.05`)! Both Parent and Right `[15, 5]` stay majority Safe, hiding the genuine separation unless Entropy or Gini runs!",
    "explanation": "Concave impurity spots `[80,0]` perfection instantly.",
    "hint": "Majority unchanged -> 0 error gain.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q6",
    "question": "What splitting criterion replaces Entropy/Gini when predicting continuous housing prices (`DecisionTreeRegressor`)?",
    "shortAnswer": "Mean Squared Error / Variance reduction (or MAE absolute error).",
    "explanation": "Continuous outputs need distance variance rather than categorical proportions.",
    "hint": "Continuous variance drop.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q7",
    "question": "Do Entropy and Gini share the exact same behavior at purity extremes (`0%` and `100%`)?",
    "shortAnswer": "Yes—both equal `0.000` at pure homogeneity and reach single maximum at balanced uniformity.",
    "explanation": "Identical boundary zeros and single symmetric peak.",
    "hint": "Zero when pure, peak at tie.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q8",
    "question": "Why does `weighted` averaging (`N_L/N, N_R/N`) matter alongside ANY splitting criterion?",
    "shortAnswer": "Prevents splitting off 1 lucky pure sample from dominating 99 unsplit noisy points.",
    "explanation": "Honors proportional data volume.",
    "hint": "Count-weighted sums.",
    "level": "Basic",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q9",
    "question": "Is a higher Entropy value good or bad for a finished child leaf?",
    "shortAnswer": "Bad—higher Entropy (`toward 1.0`) means worse mixture chaos; we seek splits yielding the **LOWEST** weighted child Entropy (`= HIGHEST Gain`)!",
    "explanation": "Maximize drop (`Parent - Children`), minimize child chaos.",
    "hint": "Lower child impurity wins.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q10",
    "question": "Can two completely different splits create identical Accuracy yet vastly different Entropy?",
    "shortAnswer": "Yes—one producing `[6+,0-] & [2+,2-]` has far lower weighted Entropy (`0.400`) than `[4+,1-] & [4+,1-]` (`0.722`, identical `20%` error!).",
    "explanation": "Entropy cleanly distinguishes informative isolation from useless clones!",
    "hint": "Notice `[4,1],[4,1]` vs `[6,0],[2,2]`!",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q11",
    "question": "Whoa—check that comparison: `[8+,2-] -> [4+,1-] & [4+,1-]` vs `[6+,0-] & [2+,2-]`: which achieves lower Entropy?",
    "shortAnswer": "`[6+,0-] & [2+,2-]` drops weighted Entropy down cleanly from `0.722 -> 0.400`, whereas `[4+,1-] & [4+,1-]` gives ZERO Entropy Gain (`0.722 -> 0.722`)!",
    "explanation": "Identical proportions equal zero split usefulness.",
    "hint": "Proportional splits gain 0.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q12",
    "question": "Under what single condition does ANY concave criterion (`Entropy` AND `Gini`) output exact `0.000` Gain?",
    "shortAnswer": "When BOTH Left and Right children hold identical target class distributions (`p_Left == p_Right == p_Parent`)!",
    "explanation": "Useless attribute split independent of `y`.",
    "hint": "Zero shift in proportions.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q13",
    "question": "What famous statistical property connects `Gain == 0` with probability independence?",
    "shortAnswer": "`Gain(Y; Feature) == 0` **iff** target `Y` and candidate split `Feature` are statistically **independent** (`P(Y|Feature) == P(Y)`)!",
    "explanation": "Mutual Information = 0 iff independent!",
    "hint": "Zero gain means independence.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q14",
    "question": "Compare how fast Gini runs vs Entropy per split check.",
    "shortAnswer": "Gini avoids `log2()` floating arithmetic cleanly (`~10–25%` faster on large loops).",
    "explanation": "Reason sklearn defaults `'gini'`.",
    "hint": "Polynomial multiply vs log2.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q15",
    "question": "Are splits evaluated locally per node or globally across all nodes simultaneously?",
    "shortAnswer": "Locally at each candidate node on its own filtered subset `D_node`.",
    "explanation": "Top-down greedy criterion.",
    "hint": "Node-by-node optimization.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q16",
    "question": "Does a splitting criterion require `StandardScaler` first?",
    "shortAnswer": "No—threshold sort order ignores linear numeric rescaling completely.",
    "explanation": "Invariant per coordinate axis.",
    "hint": "Zero scaling required.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q17",
    "question": "Can splitting criteria handle multi-class problems (`3+` categories)?",
    "shortAnswer": "Yes—both Entropy and Gini sum across all `C` target labels natively.",
    "explanation": "Zero One-vs-Rest wrapper needed.",
    "hint": "Sum over C classes.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q18",
    "question": "Why did ID3 need `C4.5`'s `Gain Ratio` correction?",
    "shortAnswer": "Raw Entropy Gain rewarded high-branching attributes (`RollNo` -> many pure tiny leaves) until `SplitInfo` normalized branch scatter.",
    "explanation": "Prevents multi-way shattering.",
    "hint": "Penalty for many small branches.",
    "level": "Intermediate",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q19",
    "question": "If a split creates an empty child (`N_L = 0` or `N_R = 0`), is it ever selected?",
    "shortAnswer": "Never—trivial whole-set allocation leaves weighted Entropy identical to Parent (`Gain = 0`).",
    "explanation": "Both sides must receive `>= 1` records.",
    "hint": "Need real partition.",
    "level": "Advanced",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q20",
    "question": "Do decision trees look at feature variance `Var(X)` when selecting splits (`like PCA`)?",
    "shortAnswer": "NO! Unlike unsupervised PCA/K-Means, trees strictly measure target **`y`** impurity reduction—even a tiny-variance `0/1` feature wins Root if it purifies `y` best!",
    "explanation": "Target-driven vs variance-driven.",
    "hint": "Supervised `y` purity, not `Var(X)`.",
    "level": "Advanced",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q21",
    "question": "If two features yield exact `Gain = +0.250` tie inside CART, how should code break ties?",
    "shortAnswer": "Deterministically (`pinned PRNG random_state` in sklearn) or picking lowest column index consistently.",
    "explanation": "Reproducibility in tests.",
    "hint": "Deterministic tie break.",
    "level": "Advanced",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q22",
    "question": "Can `Gain` ever exceed Parent Impurity `I(Parent)`?",
    "shortAnswer": "Impossible (`0 <= Gain <= I(Parent)` always, hitting `I(Parent)` ONLY when EVERY child is 100% pure `I = 0`)!",
    "explanation": "Non-negative weighted child entropy floor = 0.",
    "hint": "Max gain = resolve all parent bits.",
    "level": "Advanced",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q23",
    "question": "What does `criterion='log_loss'` correspond to in modern scikit-learn?",
    "shortAnswer": "Exact cross-entropy / Shannon information minimization equivalent to `'entropy'`.",
    "explanation": "Renamed clarity matching logistic log-loss.",
    "hint": "Cross-entropy equivalence.",
    "level": "Advanced",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q24",
    "question": "In short, why study Entropy & Information Gain even if sklearn defaults to Gini?",
    "shortAnswer": "Information Theory unifies Decision Trees (`ID3/C4.5`), Logistic Cross-Entropy, Neural KL-Divergence, and feature selection Mutual Information!",
    "explanation": "Universal foundational pillar across ML.",
    "hint": "Shared math across ML.",
    "level": "Advanced",
    "codeExample": "# Splitting Criteria Motivation"
  },
  {
    "id": "ent-t0-q25",
    "question": "One-line summary of Need for Splitting Criteria?",
    "shortAnswer": "Strictly concave scores like Entropy & Gini cleanly quantify target purity improvement where naive Accuracy splits stay blind!",
    "explanation": "Mathematical heart of tree construction.",
    "hint": "Concave purity detectors.",
    "level": "Advanced",
    "codeExample": "# Splitting Criteria Motivation"
  }
];

export default questions;
