const questions = [
  {
    "id": "dt-t12-q1",
    "question": "What is the fundamental goal of Decision Tree Pruning?",
    "shortAnswer": "Remove noisy/redundant branches (`trading tiny training impurity for better unseen generalization and simpler rules`).",
    "explanation": "Reduces overfitting variance cleanly.",
    "hint": "Simpler + better unseen.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q2",
    "question": "Contrast Pre-Pruning (`Early Stopping`) vs Post-Pruning (`Cost-Complexity`).",
    "shortAnswer": "Pre-pruning halts growth mid-build via guards; Post-pruning grows a full tree FIRST and trims weak subtrees backward.",
    "explanation": "Post-pruning avoids Horizon Effect blindness.",
    "hint": "Stop early vs Grow then trim.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q3",
    "question": "Write the Cost-Complexity Pruning objective minimized for penalty `α >= 0`.",
    "shortAnswer": "`R_α(T) = R(T) + α · |T|` (`Total weighted leaf impurity/error + alpha * leaf count`).",
    "explanation": "Balances empirical fit vs complexity.",
    "hint": "Error + alpha * Leaves.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q4",
    "question": "Compute exact critical `α_eff` if Node `t` has weighted error `0.15` and its `4`-leaf subtree has total weighted error `0.06`.",
    "shortAnswer": "`(0.15 - 0.06) / (4 - 1) = 0.09 / 3 = 0.030`.",
    "explanation": "Divides by net added leaves `|T_t| - 1`.",
    "hint": "Gain divided by `leaves - 1`.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q5",
    "question": "As `ccp_alpha` increases cleanly from `0.0` upward, what happens to total pruned leaves `|T|`?",
    "shortAnswer": "Monotonically **decreases** cleanly (`larger penalty trims more branches until collapsing to Root`).",
    "explanation": "Nested subtree pruning sequence.",
    "hint": "More penalty = smaller tree.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q6",
    "question": "Which subtree gets pruned FIRST as `ccp_alpha` rises slightly above `0`?",
    "shortAnswer": "The Weakest Link—whichever internal subtree holds the **smallest** `α_eff`!",
    "explanation": "Lowest impurity reduction per extra leaf.",
    "hint": "Smallest benefit-per-leaf drops first.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q7",
    "question": "What scikit-learn method computes ALL exact threshold transition alphas automatically?",
    "shortAnswer": "`dt.cost_complexity_pruning_path(X_train, y_train)` returning `{'ccp_alphas': ..., 'impurities': ...}`!",
    "explanation": "Eliminates blind grid guessing.",
    "hint": "Exact finite breakpoints.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q8",
    "question": "Why drop `ccp_alphas[-1]` (the very last maximum alpha) when training practical candidates?",
    "shortAnswer": "The highest alpha collapses the ENTIRE tree down into a 1-node `Depth 0` Root predicting constant majority!",
    "explanation": "Trivial degenerate root.",
    "hint": "Last alpha = 1 leaf.",
    "level": "Basic",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q9",
    "question": "Explain Breiman's **1-Standard-Error (`1-SE`) Rule** cleanly for selecting pruned trees.",
    "shortAnswer": "Pick the simplest/smallest tree whose CV score lies within `1 standard error` below the absolute CV peak.",
    "explanation": "Favors crisp interpretability when accuracy differences reflect noise.",
    "hint": "Simplest within 1-SE band.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q10",
    "question": "What is **Reduced-Error Pruning** cleanly?",
    "shortAnswer": "Simplest post-pruner checking internal subtrees bottom-up on a held-out pruning validation set and collapsing any node if validation accuracy improves or stays tied.",
    "explanation": "Fast conceptual method (`requires dedicated prune split`).",
    "hint": "Prune if Val Acc doesn't drop.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q11",
    "question": "Can Pruning EVER convert a Leaf Node into an Internal Node?",
    "shortAnswer": "Never—pruning strictly collapses Internal Nodes downward into Leaves (`shrinking depth/leaves monotonically`).",
    "explanation": "One-way complexity reduction.",
    "hint": "Only shrinks tree.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q12",
    "question": "Wait: if `ccp_alpha = 0.0` (sklearn default), how much cost-complexity post-pruning occurs?",
    "shortAnswer": "**ZERO** post-pruning (`full unconstrained tree unless max_depth/min_samples set!`).",
    "explanation": "Must pass positive `ccp_alpha > 0` to activate post-pruning.",
    "hint": "Zero = off.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q13",
    "question": "Why scale `R(t)` by `(N_t / N_train)` instead of using unweighted node Gini inside `ccp_alpha`?",
    "shortAnswer": "Prevents trimming a vital high-traffic upper node (`N_t = 500`) ahead of an insignificant `2-sample` noise leaf (`N_t = 2`)!",
    "explanation": "Weights nodes fairly by data population.",
    "hint": "Traffic-weighted importance.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q14",
    "question": "Does pruning improve or lower `Training Accuracy`?",
    "shortAnswer": "Normally Training Accuracy drops slightly (`or stays tied`) while **Unseen Validation/Test Accuracy rises** cleanly!",
    "explanation": "Trades tiny train memorization for generalization!",
    "hint": "Train ↓ tiny, Val ↑.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q15",
    "question": "In Random Forests, do practitioners aggressively prune individual trees via `ccp_alpha`?",
    "shortAnswer": "Rarely! Forests usually benefit from unpruned deep diversity (`variance gets averaged across 100–500 trees`), whereas **standalone single trees** REQUIRE pruning!",
    "explanation": "Single tree vs Ensemble difference.",
    "hint": "Standalone trees need tight pruning.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q16",
    "question": "Can negative `ccp_alpha` be passed cleanly into `sklearn`?",
    "shortAnswer": "Raises `InvalidParameterError`—complexity tax `alpha` must be `>= 0.0`.",
    "explanation": "Negative penalty would reward bloating.",
    "hint": "Must be non-negative.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q17",
    "question": "What happens if TWO sibling leaves below an Internal Node both predict the EXACT SAME majority class (`e.g. PASS` vs `PASS`), evaluated under Reduced-Error Validation accuracy?",
    "shortAnswer": "Reduced-Error Pruning collapses them cleanly (`0` val error difference -> smaller cleaner rule!), whereas Gini `ccp_alpha` waits until `α >= α_eff`!",
    "explanation": "Distinguishes classification error vs Gini softness!",
    "hint": "Pure error ties on identical vote.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q18",
    "question": "When is **Pre-Pruning** preferred over **Post-Pruning** practically?",
    "shortAnswer": "Huge 10-million-row datasets where growing an unbounded tree first burns unacceptable RAM and CPU time!",
    "explanation": "Runtime efficiency constraint.",
    "hint": "Avoid full tree memory explosion.",
    "level": "Intermediate",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q19",
    "question": "How do `max_depth=6` + `ccp_alpha=0.01` combine productively?",
    "shortAnswer": "`max_depth=6` prevents deep memory blowup while `ccp_alpha` cleanly removes remaining noisy twigs under Depth 6.",
    "explanation": "Best of both worlds cleanly.",
    "hint": "Hybrid regularization.",
    "level": "Advanced",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q20",
    "question": "Look at `dt.cost_complexity_pruning_path`: does `impurities` increase or decrease as `ccp_alphas` increases?",
    "shortAnswer": "**Increases** monotonically (`fewer leaves -> higher remaining weighted impurity R(T) up to Root impurity`).",
    "explanation": "Simpler tree = higher training impurity.",
    "hint": "Tradeoff curve.",
    "level": "Advanced",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q21",
    "question": "Why audit rule tables BEFORE vs AFTER pruning (`e.g. 29 rules -> 6 rules`)?",
    "shortAnswer": "Confirms domain stakeholders get readable human rules alongside improved generalization!",
    "explanation": "Dual gain: clarity + accuracy.",
    "hint": "Check compact final rule count.",
    "level": "Advanced",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q22",
    "question": "Does cost-complexity pruning work identically for `DecisionTreeRegressor` (`minimizing MSE`)?",
    "shortAnswer": "Yes! Replaces Gini `R(t)` cleanly with weighted node MSE `(N_t / N) * MSE(t)`.",
    "explanation": "Unified CART framework.",
    "hint": "Works for both Class & Regr.",
    "level": "Advanced",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q23",
    "question": "How does XGBoost/LightGBM parameter `gamma` (`min_split_loss`) relate conceptually to `ccp_alpha`?",
    "shortAnswer": "Exact additive boosting analog—requires minimum loss reduction `gamma` per added leaf split (`penalizing T` identically!).",
    "explanation": "Same regularization philosophy in GBDT.",
    "hint": "Minimum gain per leaf.",
    "level": "Advanced",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q24",
    "question": "If a validation curve across `ccp_alphas` stays completely flat up to `alpha = 0.012`, should you pick `0.0` or `0.012`?",
    "shortAnswer": "Pick `0.012` (`simpler pruned tree at identical unseen accuracy wins by Occam's Razor!`).",
    "explanation": "Fewer noisy rules with zero accuracy loss.",
    "hint": "Prefer simpler on ties.",
    "level": "Advanced",
    "codeExample": "# Basic Pruning Concept"
  },
  {
    "id": "dt-t12-q25",
    "question": "One-line takeaway on Basic Pruning?",
    "shortAnswer": "Trim weak subtrees via Pre-Pruning (`depth/leaf caps`) or Cost-Complexity Post-Pruning (`ccp_alpha`) to crush variance cleanly!",
    "explanation": "Essential single-tree hygiene.",
    "hint": "Trim noise, keep signal.",
    "level": "Advanced",
    "codeExample": "# Basic Pruning Concept"
  }
];

export default questions;
