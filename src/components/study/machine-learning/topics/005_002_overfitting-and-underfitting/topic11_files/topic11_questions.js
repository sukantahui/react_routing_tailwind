export const questions = [
  {
    "id": "ou-t11-q1",
    "question": "Why does increasing CART `max_depth` from `3` to `10` elevate overfitting risk dramatically?",
    "shortAnswer": "Maximum terminal leaf boxes explode exponentially from `2^3 = 8` up to `2^10 = 1,024`, carving tiny isolated micro-boxes around noisy sample outliers.",
    "explanation": "Exponential growth in leaf parameters outstrips moderate sample sizes.",
    "hint": "`2^D` exponential leaves.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q2",
    "question": "What is scikit-learn's dangerous default value for `max_depth` and `min_samples_leaf` in `DecisionTreeClassifier()`?",
    "shortAnswer": "`max_depth=None` and `min_samples_leaf=1`—which keeps splitting until leaves become 100% pure or unsplitable (`heavy default overfitting!`).",
    "explanation": "Always explicitly pass `max_depth` & `min_samples_leaf` bounds.",
    "hint": "Default = unbounded depth.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q3",
    "question": "Calculate exact upper bounds on terminal leaves for `DecisionTreeClassifier(max_depth=5, min_samples_leaf=10)` on `N_train=250` rows.",
    "shortAnswer": "`min(2^5, floor(250 / 10)) = min(32, 25) = 25` maximum possible leaves.",
    "explanation": "Two independent safety ceilings cooperate cleanly.",
    "hint": "Minimum of `2^D` and `N / min_leaf`.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q4",
    "question": "In `Topic 11 Lab` (`11% label flip noise`, true rule `(x1 >= 48) AND (x2 >= 42)`), why did `max_depth=1` fail noticeably compared to `depth=2` or `3`?",
    "shortAnswer": "One split can test strictly `x1` OR `x2` (`max 2 regions`)—whereas the `AND` conjunction rectangle mathematically requires at least `depth=2`!",
    "explanation": "Stump structural bias vs minimum depth needed for `AND` interactions.",
    "hint": "Stump checks 1 variable only.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q5",
    "question": "At `max_depth=None` in `Topic 11 Lab`, what average sample support `rows / leaf` signals extreme overfitting immediately?",
    "shortAnswer": "Dropping below `5 rows / leaf` (`often 1.5–4 rows/leaf`) while Train hits `100%` and Test craters below `depth=3`!",
    "explanation": "Tiny leaf support quantifies overfit fragmentation directly.",
    "hint": "Check `N_train / n_leaves`.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q6",
    "question": "How does leaf sample count `N_leaf` directly impact `dt.predict_proba()` reliability?",
    "shortAnswer": "Small 2-row leaves emit wild step estimates (`0.0, 0.5, 1.0` with huge binomial error `~35%`), while thick 30-row leaves produce smooth trustworthy risk scores!",
    "explanation": "Enforcing `min_samples_leaf >= 15` dramatically improves Brier/Log-Loss.",
    "hint": "Thick leaves stabilize probability.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q7",
    "question": "Compare capping **`max_depth=4`** vs capping **`max_leaf_nodes=12`** inside Decision Trees:",
    "shortAnswer": "`max_depth=4` caps uniformly at depth 4 (`0..16` leaves), whereas `max_leaf_nodes=12` expands best-first (`investing split budget selectively deeper only in high-gain branches!`).",
    "explanation": "Best-first leaf budgets handle asymmetric trees cleanly.",
    "hint": "`max_leaf_nodes` allocates asymmetrically.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q8",
    "question": "Can a tree with `dt.get_depth() == 7` STILL underfit in rare configurations?",
    "shortAnswer": "Yes—if an unbalanced chain splits 1 tiny 5% slice 7 levels deep while leaving the main 95% bulk unsplit (`check actual leaf balance & min_impurity_decrease!`), OR if missing linear diagonal combinations require `8+` cuts.",
    "explanation": "Inspect depth AND `n_leaves()` AND CV accuracy together.",
    "hint": "Check tree shape + CV.",
    "level": "Basic",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q9",
    "question": "Why does `Random Forest` prefer `max_depth` deeper (`10..None`) than a standalone single CART tree (`3..5`)?",
    "shortAnswer": "Bagging reduces high depth variance by averaging hundreds of independent trees, turning low-bias deep splits into an asset rather than liability!",
    "explanation": "Ensembles convert high-depth overfitting into rich low-error fits.",
    "hint": "Averaging kills deep variance.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q10",
    "question": "Compare Gradient Boosting trees (`max_depth=3..5`) vs Random Forest trees (`max_depth=10..None`): why are boosted trees kept SHALLOW?",
    "shortAnswer": "Boosting **adds** trees sequentially onto errors (`already drives Bias down!`)—deep boosted trees memorize residuals within a few iterations!",
    "explanation": "Shallow weak learners prevent rapid boosting overfitting.",
    "hint": "Boosting sums errors cleanly from stumps.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q11",
    "question": "What visual sign on `plot_tree` proves `max_depth` was set too deep?",
    "shortAnswer": "Dozens of cramped tiny terminal boxes reading `samples = 1, value = [0, 1]` or `samples = 2, gini = 0.0` hanging off bottom branches.",
    "explanation": "Instant visual verification on plotted diagrams.",
    "hint": "Boxes with `samples = 1`.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q12",
    "question": "If `depth=3` gives `CV = 87.2% ± 1.5%` and `depth=6` gives `CV = 87.5% ± 3.8%`, which depth should be shipped?",
    "shortAnswer": "**`depth=3`**—virtually identical CV (`0.3%` within fold SE), 2.5x lower fold variance, and dramatically crisper readable rules!",
    "explanation": "1-Standard-Error / Occam principle in action.",
    "hint": "Tighter std + simpler rules wins.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q13",
    "question": "How does `ccp_alpha` complement `max_depth=6` safely?",
    "shortAnswer": "Lets CART inspect patterns down to depth 6 where genuine (`say rare anomaly branch`), then trims away noisy bottom branches wherever weighted gain fails `ccp_alpha`!",
    "explanation": "Two-stage pre + post complexity safety net.",
    "hint": "Coarse ceiling + selective trim.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q14",
    "question": "Wait: how fast does inference (`predict()`) speed change between `depth=4` vs `depth=20`?",
    "shortAnswer": "Single-sample traversal executes at most `depth` `if-else` checks (`4` vs `20` scalar comparisons—both nanoseconds in Cython!), though deep models consume much larger RAM/cache footprints on giant forests.",
    "explanation": "Deep trees mainly hurt generalization & forest memory.",
    "hint": "Memory + generalization cost dominates.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q15",
    "question": "Why doesn't `StandardScaler` stop a `max_depth=None` tree from creating 1-row leaves?",
    "shortAnswer": "Thresholds scale identically (`a * x <= a * t`), constructing the exact identical `depth` and `n_leaves`!",
    "explanation": "Trees are strictly affine-invariant per feature.",
    "hint": "Scaling never limits tree depth.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q16",
    "question": "What happens to **Feature Importance (`MDI`)** on noisy irrelevant columns (`e.g. RandomNoiseCol`) as `max_depth` increases from `3 -> 15`?",
    "shortAnswer": "Deep unpruned splits waste dozens of bottom branches chopping continuous noise values (`stealing massive fake MDI credit!`), distorting rankings completely!",
    "explanation": "Check Permutation Importance on held-out `X_val` + cap depth.",
    "hint": "Deep splits inflate noise MDI.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q17",
    "question": "Does adding `random_state` reduce tree depth overfitting?",
    "shortAnswer": "No—`random_state` only makes identical depth/leaf ties reproducible across runs.",
    "explanation": "Only structural complexity parameters curb overfitting.",
    "hint": "Reproducible != regularized.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q18",
    "question": "If `N_train` jumps from `200` up to `50,000` on the SAME rich domain (`with min_samples_leaf=50`), how can optimal `max_depth` shift?",
    "shortAnswer": "Optimal depth cleanly shifts deeper (`e.g. 3 -> 7`), because `50,000` samples can now statistically support `100+` leaves with `~400` rows per leaf safely!",
    "explanation": "Safe depth scales logarithmically with sample volume.",
    "hint": "Bigger N supports deeper safe splits.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q19",
    "question": "Why evaluate `depth = 1..12` strictly against **K-Fold CV** (`not single 20% test`)?",
    "shortAnswer": "Boundary depths like `depth=3 vs 4` trade closely; 5-Fold CV smooths noisy validation peaks cleanly so you pick real generalization depth.",
    "explanation": "Reduces noisy depth selection mistakes.",
    "hint": "Smooth depth curve via CV.",
    "level": "Advanced",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q20",
    "question": "What happens if `class_weight='balanced'` is added alongside `max_depth=None` on a `98/2` skewed set?",
    "shortAnswer": "Unpruned leaves still memorize noisy rare minority outliers heavily unless `min_samples_leaf` or `max_depth` constrains leaf size!",
    "explanation": "Never skip depth/leaf bounds when upweighting classes.",
    "hint": "Always pair weighting with pruning.",
    "level": "Advanced",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q21",
    "question": "Spot the depth overfitting trap cleanly: `Depth 2 (Train 84%, CV 83%)`, `Depth 4 (Train 91%, CV 89%)`, `Depth 9 (Train 100%, CV 76%)`.",
    "shortAnswer": "**`Depth 9`** overfit severely (`24%` gap); **`Depth 4`** sits right at sweet spot!",
    "explanation": "Max CV (`89%`) with minimal `2%` gap.",
    "hint": "Pick peak CV (`Depth 4`).",
    "level": "Advanced",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q22",
    "question": "In `Topic 11 Lab`, why did `Depth 3` (`~88%`) never pass `89%–90%` even cleanly tuned?",
    "shortAnswer": "Because **11% random label noise** caps theoretical Bayes optimal limit at `89.0%`!",
    "explanation": "Cannot beat true random label flip floor without overfitting.",
    "hint": "11% flips cap clean ceiling at 89%.",
    "level": "Advanced",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q23",
    "question": "Which method exports exact depth & leaf counts on fitted scikit-learn trees cleanly?",
    "shortAnswer": "`dt.get_depth()` and `dt.get_n_leaves()` (`plus dt.tree_.node_count for internal+leaf nodes`).",
    "explanation": "Direct post-fit complexity audit getters.",
    "hint": "`get_depth()` & `get_n_leaves()`.",
    "level": "Advanced",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q24",
    "question": "Can `max_features < d` (`random feature subsampling at each split`) help curb depth overfitting slightly inside trees?",
    "shortAnswer": "Mildly inside ensembles (`Random Forest`)—though on a single standalone tree, missing key features at root creates higher variance/bias unless bagged across 100 trees!",
    "explanation": "Keep `max_features=None` on single trees and use `max_depth / min_samples_leaf / ccp_alpha`.",
    "hint": "Use `max_features` primarily in ensembles.",
    "level": "Advanced",
    "codeExample": "# Tree Depth & Overfitting"
  },
  {
    "id": "ou-t11-q25",
    "question": "Golden rule on Tree Depth & Overfitting?",
    "shortAnswer": "Never accept `max_depth=None`: tune `(max_depth, min_samples_leaf, ccp_alpha)` on CV until leaf density (`>= 10–25 rows/leaf`) and generalization parity lock cleanly!",
    "explanation": "Prevent exponential leaf fragmentation.",
    "hint": "Bound depth + leaf size + CV.",
    "level": "Advanced",
    "codeExample": "# Tree Depth & Overfitting"
  }
];
