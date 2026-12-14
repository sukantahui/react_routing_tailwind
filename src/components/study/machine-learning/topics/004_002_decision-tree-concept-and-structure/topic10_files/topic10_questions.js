const questions = [
  {
    "id": "dt-t10-q1",
    "question": "How is Decision Tree Depth (`height`) counted formally?",
    "shortAnswer": "The maximum number of edges (`branches`) along any path from Root (`Depth 0`) down to its farthest Leaf.",
    "explanation": "Root + 2 direct leaves = Depth `1`.",
    "hint": "Count edges, NOT nodes.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q2",
    "question": "How many terminal Leaves can a binary tree of exact depth `D = 4` hold at maximum?",
    "shortAnswer": "`2^4 = 16` Leaves (and `31` total nodes).",
    "explanation": "Doubles each layer.",
    "hint": "`2^D`.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q3",
    "question": "What is a Decision Tree with `max_depth = 1` famously named?",
    "shortAnswer": "A **Decision Stump**.",
    "explanation": "Uses strictly 1 feature threshold, common inside AdaBoost.",
    "hint": "Short tree stump.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q4",
    "question": "At `max_depth = 1`, why can a tree NEVER capture an `AND` interaction like `(Att >= 75 AND Mock >= 50)`?",
    "shortAnswer": "Only ONE split exists total (`Root`), allowing single-feature thresholding only!",
    "explanation": "Need `Depth >= 2` for 2-feature interactions.",
    "hint": "1 split = 1 column max.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q5",
    "question": "What happens typically as `max_depth` jumps from `3` up to `15` on noisy 1,000-row datasets?",
    "shortAnswer": "Training accuracy marches smoothly toward `100%` while Validation accuracy drops sharply (`Overfitting divergence!`).",
    "explanation": "Deep leaves memorize training label noise.",
    "hint": "Train ↑, Val ↓.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q6",
    "question": "Why does `max_depth` act only as an UPPER ceiling rather than exact depth?",
    "shortAnswer": "Branches becoming pure (`Gini=0`) or hitting `min_samples_leaf` stop shallower naturally (`dt.get_depth() <= max_depth`).",
    "explanation": "Asymmetric early termination.",
    "hint": "Stops earlier if pure.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q7",
    "question": "What is inference time complexity wrt Tree Depth `D`?",
    "shortAnswer": "`O(D)` feature threshold checks per query (`lightning fast!`).",
    "explanation": "Completely independent of full training sample count N!",
    "hint": "Linear in path depth.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q8",
    "question": "Compare Random Forest individual tree depths (`often 10–30`) vs standalone single Decision Tree depths (`often 3–6`).",
    "shortAnswer": "Bagging + feature subsampling averages away individual deep-tree variance cleanly, letting ensembles thrive deeper!",
    "explanation": "Single trees must prune tightly; forests don't!",
    "hint": "Averaging cancels variance.",
    "level": "Basic",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q9",
    "question": "How does **Gradient Boosting** (`XGBoost / GBDT`) usually tune tree depth (`max_depth`)?",
    "shortAnswer": "Uses shallow trees (`depth 3–6`) sequentially so each tree corrects residuals cleanly without dominating variance!",
    "explanation": "Shallow boosting vs deep bagging.",
    "hint": "Additive weak learners.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q10",
    "question": "If a binary tree holds `128` balanced leaves, what is its exact balanced depth?",
    "shortAnswer": "`log₂(128) = 7`.",
    "explanation": "Fast logarithmic growth in leaves-to-depth direction.",
    "hint": "`2^7 = 128`.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q11",
    "question": "Wait—what is the MAXIMUM depth a `128-leaf` completely skewed chain tree could reach (`each split leaves 1 leaf + 1 child`)?",
    "shortAnswer": "`127` (`L - 1`)!",
    "explanation": "Extreme skewed linear ladder.",
    "hint": "Worst case `L - 1`.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q12",
    "question": "How does feature interaction order relate strictly to Tree Depth `D`?",
    "shortAnswer": "A tree of depth `D` can express interactions combining up to `D` features simultaneously.",
    "explanation": "One branch step adds 1 feature condition.",
    "hint": "`D` clauses max.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q13",
    "question": "What visual clue inside a Depth-vs-Accuracy plot identifies Underfitting (`High Bias`)?",
    "shortAnswer": "BOTH Training AND Validation accuracy sit low right near bottom left (`e.g. D=1`).",
    "explanation": "Model lacks capacity even to match train signal.",
    "hint": "Both curves low together.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q14",
    "question": "What visual clue identifies the Optimal Sweet Spot Depth `D*`?",
    "shortAnswer": "Where Validation accuracy peaks BEFORE Training accuracy pulls far ahead (`small gap, max val`).",
    "explanation": "Check Topic 10 studio `d=3` marker!",
    "hint": "Peak on validation curve.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q15",
    "question": "Does `max_depth = 3` in `DecisionTreeClassifier` count Root Level as 0 or 1?",
    "shortAnswer": "Root sits at `0`, making `max_depth = 3` permit up to `3` consecutive decision splits (`Leaves at Depth <= 3`)!",
    "explanation": "Standard edge-counting semantics.",
    "hint": "3 edges deep max.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q16",
    "question": "In our Topic 10 Python lab (`10% noise AND-gate`), why did `max_depth = 2` beat `max_depth = 12` cleanly on Val Acc?",
    "shortAnswer": "The true rule `(x0 >= 50 AND x1 >= 50)` needs EXACT depth `2`; depths `3..12` strictly chased the `10%` flipped noise!",
    "explanation": "Matching true problem order stops memorization cleanly.",
    "hint": "2 cuts match ground truth.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q17",
    "question": "Can setting `max_depth` too deep cause Out-of-Memory issues on massive 2M-row datasets?",
    "shortAnswer": "Yes—exponential `2^D` internal nodes store arrays cleanly; bounding `max_depth` saves huge RAM too!",
    "explanation": "Caps model memory cleanly.",
    "hint": "Node array grows with leaves.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q18",
    "question": "Does Depth affect single-row CPU inference cost significantly between `d=3` and `d=10`?",
    "shortAnswer": "Only `3` vs `10` float comparisons (microseconds either way); Memory cache & overfitting matter far more than inference CPU!",
    "explanation": "Always blazingly fast at prediction.",
    "hint": "Negligible comparison difference.",
    "level": "Intermediate",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q19",
    "question": "If you double training dataset size (`1,000 -> 2,000` noisy rows) without bounding depth, what happens to unconstrained depth?",
    "shortAnswer": "Tree grows deeper still trying to carve pure pockets around 2x more noisy rows!",
    "explanation": "Unbounded depth grows logarithmically/linearly with sample noise.",
    "hint": "More noisy samples -> deeper memorizer.",
    "level": "Advanced",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q20",
    "question": "Which method inspects realized maximum depth of a fitted scikit-learn tree?",
    "shortAnswer": "`dt.get_depth()`.",
    "explanation": "Verify actual complexity post-fit.",
    "hint": "`get_depth()`.",
    "level": "Advanced",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q21",
    "question": "Could a Decision Tree ever achieve higher Accuracy at Depth 2 than Depth 6 on clean unseen test data?",
    "shortAnswer": "YES—frequently on noisy real-world tabular data! Overfit deep trees score much worse out-of-sample.",
    "explanation": "Core reason we prune!",
    "hint": "Simpler tree beats noisy memorizer.",
    "level": "Advanced",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q22",
    "question": "Why prefer `max_depth` tuning paired with `K-Fold Cross-Validation` rather than single train/val split?",
    "shortAnswer": "K-Fold averages variance across K folds so single noisy validation points don't pick erratic depth spikes.",
    "explanation": "Stable hyperparameter curve.",
    "hint": "Smooth CV curve.",
    "level": "Advanced",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q23",
    "question": "Compare `max_depth=4` vs `max_leaf_nodes=16`: do both cap maximum leaves at 16?",
    "shortAnswer": "Yes (`2^4 = 16`), though `max_leaf_nodes=16` allows one rich branch to go Depth 6 while leaving simple branches at Depth 1!",
    "explanation": "More flexible capacity allocation.",
    "hint": "Balanced cap vs best-first asymmetry.",
    "level": "Advanced",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q24",
    "question": "In `DecisionTreeRegressor`, what happens to jagged predicted step curves as Depth grows from 2 to 15?",
    "shortAnswer": "Regression steps fit every jittery outlier point rigidly (`noisy sawtooth spike lines!`) instead of smoothing the underlying trend.",
    "explanation": "Classic regression variance failure.",
    "hint": "Chases every spike.",
    "level": "Advanced",
    "codeExample": "# Tree Depth"
  },
  {
    "id": "dt-t10-q25",
    "question": "Golden rule for choosing Tree Depth?",
    "shortAnswer": "Sweep `max_depth` on Cross-Validation, pick the shallowest depth achieving peak validation performance!",
    "explanation": "Occam's Razor for trees.",
    "hint": "Minimum depth for max validation.",
    "level": "Advanced",
    "codeExample": "# Tree Depth"
  }
];

export default questions;
