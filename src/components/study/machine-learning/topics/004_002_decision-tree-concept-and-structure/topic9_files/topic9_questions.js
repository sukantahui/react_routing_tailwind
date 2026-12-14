const questions = [
  {
    "id": "dt-t9-q1",
    "question": "List all five major Stopping Criteria in CART Decision Trees.",
    "shortAnswer": "Pure node (`I=0`), `max_depth`, `min_samples_split`, `min_samples_leaf`, and `min_impurity_decrease` (plus `max_leaf_nodes`).",
    "explanation": "Combine density, depth, and purity guards.",
    "hint": "Purity + Depth + Counts + Gain.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q2",
    "question": "What are the unregularized defaults in scikit-learn `DecisionTreeClassifier()`?",
    "shortAnswer": "`max_depth=None`, `min_samples_split=2`, `min_samples_leaf=1`, `min_impurity_decrease=0.0`.",
    "explanation": "Grows fully pure until hitting contradictory points!",
    "hint": "Grows unconstrained.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q3",
    "question": "Explain the subtle distinction between `min_samples_split` and `min_samples_leaf`.",
    "shortAnswer": "`min_samples_split` restricts parent count before split; `min_samples_leaf` guarantees minimum rows in BOTH left AND right children afterward!",
    "explanation": "Only `min_samples_leaf` stops `[999, 1]` outlier peeling.",
    "hint": "Parent vs Both Children.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q4",
    "question": "If `min_samples_leaf = 8`, what is the absolute minimum parent count needed to even attempt splitting?",
    "shortAnswer": "`16` (`8 + 8`)!",
    "explanation": "Any node with `< 16` samples freezes immediately.",
    "hint": "Twice leaf minimum.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q5",
    "question": "What triggers a natural non-hyperparameter stop even when `max_depth=None`?",
    "shortAnswer": "Node reaches `0.000` impurity OR all remaining samples share identical feature values (`no split exists`).",
    "explanation": "Prevents endless loops naturally.",
    "hint": "Pure or identical features.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q6",
    "question": "Why does strict `min_impurity_decrease` suffer from the `'Horizon Effect'`?",
    "shortAnswer": "Can reject a subtle Depth-1 setup split (`low immediate gain`), blocking access to high-gain interactions at Depth 2!",
    "explanation": "Grow deep + post-prune (`ccp_alpha`) handles interactions cleanly.",
    "hint": "Blind 1 step ahead.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q7",
    "question": "Notice: inside sklearn's `min_impurity_decrease`, does `N_t / N_total` appear cleanly?",
    "shortAnswer": "Yes! Impurity gain is multiplied by `(N_node / N_total)`, making tiny deep nodes much harder to split than the Root.",
    "explanation": "Protects deep tail branches naturally.",
    "hint": "Weighted by global share.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q8",
    "question": "How does `max_leaf_nodes = 10` guide tree stopping cleanly?",
    "shortAnswer": "Stops adding splits once total leaves hit `10`, prioritizing highest absolute gains anywhere on the frontier (`best-first`).",
    "explanation": "Produces compact asymmetric budgets without tuning depth rigidly.",
    "hint": "Fixed rule-book size.",
    "level": "Basic",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q9",
    "question": "What is another name for Stopping Criteria enforced during tree building?",
    "shortAnswer": "**Pre-Pruning** (or **Early Stopping**).",
    "explanation": "Contrast vs **Post-Pruning** performed after building full tree.",
    "hint": "Pre vs Post.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q10",
    "question": "Why tune stopping criteria via Cross-Validation (`K-Fold`) instead of training accuracy?",
    "shortAnswer": "Training accuracy ALWAYS peaks at loosest defaults (`max_depth=None`)! Only CV validation reveals true sweet-spot bounds.",
    "explanation": "Train rewards memorization, CV rewards generalization.",
    "hint": "Watch validation peak.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q11",
    "question": "Suppose `sample_weight` varies (`0.1` vs `10.0`). Does `min_samples_leaf` check raw sample count or `min_weight_fraction_leaf`?",
    "shortAnswer": "`min_samples_leaf` checks integer/fraction count unless `min_weight_fraction_leaf` is set cleanly!",
    "explanation": "Use weight fraction when weights differ heavily.",
    "hint": "Check `min_weight_fraction_leaf`.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q12",
    "question": "If `max_depth=0`, what does `DecisionTreeClassifier` learn?",
    "shortAnswer": "Zero splits (`Root == sole Leaf`), always predicting global majority training class (`0% depth`).",
    "explanation": "Baseline trivial majority classifier.",
    "hint": "Zero splits.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q13",
    "question": "Why can setting `min_samples_leaf` too big (e.g. `100` on `N=300`) fail badly?",
    "shortAnswer": "Causes severe **Underfitting** (`High Bias`)—leaves mix large disparate sub-groups cleanly missed!",
    "explanation": "Can't capture crisp minority regions (`> 3` leaves impossible!).",
    "hint": "Too strict -> underfit.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q14",
    "question": "In Fraud Detection (`1% Fraud = 50 cases` out of 5,000), why beware blindly setting `min_samples_leaf = 100`?",
    "shortAnswer": "Zero pure Fraud leaf can EVER survive if all Fraud cases total 50 (`< 100`!)—minority signal vanishes cleanly!",
    "explanation": "Scale leaf minimums comfortably below positive class size.",
    "hint": "Size vs minority count.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q15",
    "question": "Compare training speed of Pre-Pruning vs Cost-Complexity Post-Pruning.",
    "shortAnswer": "Pre-Pruning runs faster (`stops expanding useless subtrees immediately`) vs Post-Pruning (`builds full tree first, then trims`).",
    "explanation": "Pre-pruning shines on massive data; Post-pruning shines on modest clean tables.",
    "hint": "Skip deep recursion vs prune afterward.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q16",
    "question": "What happens if `max_features = 'sqrt'` stops an Internal Node cleanly because none of the sampled random columns separates remaining rows?",
    "shortAnswer": "Sklearn inspects additional non-constant columns until finding >=1 valid split or confirms ALL columns have zero valid cuts cleanly.",
    "explanation": "Avoids premature random failure.",
    "hint": "Ensures valid search if any exists.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q17",
    "question": "Can pre-pruning be combined cleanly WITH post-pruning (`e.g. max_depth=8 + ccp_alpha=0.01`)?",
    "shortAnswer": "Yes—mild depth cap guards huge runtime while `ccp_alpha` trims noisy small branches smoothly!",
    "explanation": "Common hybrid best practice.",
    "hint": "Coarse ceiling + fine trim.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q18",
    "question": "How do you inspect what stopping depth & leaves a fitted sklearn tree actually stopped at?",
    "shortAnswer": "`dt.get_depth()` and `dt.get_n_leaves()`!",
    "explanation": "Verifies whether constraints bound the tree as intended.",
    "hint": "Check actual fitted depth.",
    "level": "Intermediate",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q19",
    "question": "Why prefer floats (`min_samples_leaf = 0.02`) on datasets that vary wildly in size (`1,000` vs `100,000` rows)?",
    "shortAnswer": "Passing a `float ∈ (0, 0.5]` auto-scales proportionally (`2% of N`) across changing cohort sizes!",
    "explanation": "Scale-adaptive regularization cleanly!",
    "hint": "Float = percentage of N!",
    "level": "Advanced",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q20",
    "question": "Look at `min_samples_split = 2` vs `min_samples_split = 20`: which produces a shallower simpler tree?",
    "shortAnswer": "`min_samples_split = 20` stops deeper recursion much sooner (`fewer internal nodes`).",
    "explanation": "Larger integer = stronger regularization.",
    "hint": "Bigger minimum -> shallower tree.",
    "level": "Advanced",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q21",
    "question": "What error occurs if `min_samples_leaf` is set to `0`?",
    "shortAnswer": "`InvalidParameterError`—every leaf MUST hold at least `1` sample (`min >= 1` or `> 0.0` float).",
    "explanation": "Empty leaves are banned.",
    "hint": "Must be >= 1.",
    "level": "Advanced",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q22",
    "question": "In Regression Trees, does `min_samples_leaf` ALSO smooth sharp noisy outlier spikes cleanly?",
    "shortAnswer": "Yes—averaging at least `10` neighbors prevents a single ₹10 Crore outlier creating an extreme spike step!",
    "explanation": "Smooths regression variance cleanly.",
    "hint": "Averages outlier away.",
    "level": "Advanced",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q23",
    "question": "When building a shallow 2-level rules diagram for executives, which stopping knob gives exact control?",
    "shortAnswer": "`max_depth = 2` or `max_leaf_nodes = 4`.",
    "explanation": "Guarantees clean slide-sized rules.",
    "hint": "Explicit visual cap.",
    "level": "Advanced",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q24",
    "question": "If a validation curve improves as `min_samples_leaf` rises from `1 -> 12` then drops at `30`, which value won?",
    "shortAnswer": "`min_samples_leaf = 12` (`sweet-spot balancing bias and variance`).",
    "explanation": "Peak validation score picks hyperparameter cleanly.",
    "hint": "Top of U/bell curve.",
    "level": "Advanced",
    "codeExample": "# Stopping Criteria"
  },
  {
    "id": "dt-t9-q25",
    "question": "Core summary of Stopping Criteria?",
    "shortAnswer": "Guardrails halting recursive splits BEFORE trees memorize individual noisy samples (`preventing overfitting efficiently`).",
    "explanation": "Complexity governor during growth.",
    "hint": "Stop before noise.",
    "level": "Advanced",
    "codeExample": "# Stopping Criteria"
  }
];

export default questions;
