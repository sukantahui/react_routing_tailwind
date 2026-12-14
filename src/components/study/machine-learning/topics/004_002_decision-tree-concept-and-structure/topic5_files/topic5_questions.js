const questions = [
  {
    "id": "dt-t5-q1",
    "question": "What makes a node a Leaf Node in any Decision Tree?",
    "shortAnswer": "Having ZERO outgoing child branches (`terminal node storing final prediction`).",
    "explanation": "End of traversal.",
    "hint": "Dead-end verdict.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q2",
    "question": "How does a Classification Leaf compute predicted class?",
    "shortAnswer": "Selects the majority class (`argmax`) among training rows landing inside that Leaf.",
    "explanation": "Highest mode count wins.",
    "hint": "Plurality/Majority vote.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q3",
    "question": "How does a Regression Leaf compute its numeric output?",
    "shortAnswer": "Takes the arithmetic mean (or median for MAE) of target `y` values inside that Leaf.",
    "explanation": "Flat constant prediction.",
    "hint": "Average `y` in leaf.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q4",
    "question": "Suppose Leaf L holds `[18 PASS, 2 FAIL]`. What is `P(PASS)`?",
    "shortAnswer": "`18 / 20 = 0.90` (`90%`).",
    "explanation": "Direct empirical frequency.",
    "hint": "18 divided by 20.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q5",
    "question": "Why aren't all Leaf Nodes forced to `[N, 0]` (`Gini = 0`) in production models?",
    "shortAnswer": "Forcing 100% pure leaves on noisy data creates tiny overfitting pockets; stopping early preserves higher unseen accuracy!",
    "explanation": "Trades slight training impurity for massive validation gain.",
    "hint": "Bias-variance tradeoff.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q6",
    "question": "What happens if an observation falls into a Leaf with `[35 Safe, 15 Default]` during bank screening?",
    "shortAnswer": "Default cutoff (`0.50`) picks Safe (`35 > 15`), yet probability `0.30` allows stricter threshold alerts!",
    "explanation": "Separates raw vote from business risk cutoff.",
    "hint": "Inspect `predict_proba`.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q7",
    "question": "What is a major red flag when looking at a tree with hundreds of leaves of size `n = 1`?",
    "shortAnswer": "Extreme overfitting—each outlier received its own private tiny box!",
    "explanation": "Tune `min_samples_leaf` upward.",
    "hint": "Singleton leaves = danger.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q8",
    "question": "How does `min_samples_leaf = 10` safeguard probability estimation?",
    "shortAnswer": "Guarantees every single leaf probability denominator has at least `10` observed cases instead of `1/1 = 100%` arrogance!",
    "explanation": "Stabilizes calibration smoothly.",
    "hint": "Larger denominator.",
    "level": "Basic",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q9",
    "question": "Compare `min_samples_split = 10` vs `min_samples_leaf = 10`.",
    "shortAnswer": "A node of `11` samples COULD pass `min_samples_split=10` yet fail `min_samples_leaf=10` (`cannot split 11 into two >=10 leaves!`)!",
    "explanation": "`min_samples_leaf` bounds BOTH resulting child sizes.",
    "hint": "Parent vs Both Children.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q10",
    "question": "Can a Leaf exist right at Depth 1 beside deeper Depth 3 branches?",
    "shortAnswer": "Yes! Whenever one branch becomes pure immediately off Root, it terminates cleanly as a Depth-1 Leaf.",
    "explanation": "Asymmetric depth.",
    "hint": "Early pure leaf.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q11",
    "question": "How does Laplace Smoothing (`(count + 1) / (n + 2)`) adjust a fragile `n=1` leaf `[1 PASS, 0 FAIL]`?",
    "shortAnswer": "Pulls fake `1.000` overconfidence smoothly down to `(1+1)/(1+2) = 0.667`!",
    "explanation": "Honest small-sample uncertainty.",
    "hint": "Smooth fragile counts.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q12",
    "question": "In `scikit-learn` `DecisionTreeClassifier`, how do you check how many Leaves are inside fitted model `dt`?",
    "shortAnswer": "`dt.get_n_leaves()` (or counting `-1` entries in `dt.tree_.children_left`)!",
    "explanation": "Quick complexity diagnostic.",
    "hint": "`get_n_leaves()`.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q13",
    "question": "Does a Leaf ever re-test a feature before emitting prediction?",
    "shortAnswer": "Never—all feature conditions already finished above it along incoming edges.",
    "explanation": "Static lookup at endpoint.",
    "hint": "Zero checks inside leaf.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q14",
    "question": "If a binary tree has `4` Leaves, what is the MAXIMUM depth it could reach (`degenerate skewed chain`)?",
    "shortAnswer": "Depth `3` (`each split leaves 1 leaf + 1 child until end: L = Splits + 1`).",
    "explanation": "Worst-case skewed chain vs balanced depth `log2(4) = 2`.",
    "hint": "Chain height `L - 1`.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q15",
    "question": "In a `DecisionTreeRegressor`, what visually looks odd inside any single Leaf region?",
    "shortAnswer": "Predictions stay completely flat horizontal steps regardless of feature movement inside that leaf box!",
    "explanation": "Piecewise step surface.",
    "hint": "Zero slope inside leaf.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q16",
    "question": "What happens if an unseen outlier customer falls far beyond ALL training income ranges (`₹5 Crore` vs `₹2 Lakh` max train)?",
    "shortAnswer": "Lands cleanly inside the top-income Leaf box and outputs that Leaf's static training value without blowing up to infinity!",
    "explanation": "Flat bounded extrapolation limit.",
    "hint": "Bounded edge leaf.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q17",
    "question": "Can two DIFFERENT Leaf Nodes across the tree predict the exact SAME majority label (`PASS`)?",
    "shortAnswer": "Yes! Notice Topic 0 SVG has two distinct `PASS` Leaves (`High Att + High Mock` AND `High Att + Low Mock + High Labs`)!",
    "explanation": "Disjunctive `OR` combination of distinct `AND` rule paths!",
    "hint": "Multiple ways to succeed.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q18",
    "question": "Why does `class_weight` alter Leaf `predict` thresholds?",
    "shortAnswer": "Leaf counts store **weighted** counts inside weighted splits, shifting which class holds highest weighted majority!",
    "explanation": "Balances rare class recalls.",
    "hint": "Weighted leaf votes.",
    "level": "Intermediate",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q19",
    "question": "What happens in an extreme exact 50/50 tie Leaf (`[5 PASS, 5 FAIL]`)?",
    "shortAnswer": "Predicts lowest sorted class index consistently (`0`), reporting `0.50 / 0.50` probabilities.",
    "explanation": "Deterministic index tie-breaker.",
    "hint": "50-50 probability.",
    "level": "Advanced",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q20",
    "question": "Which method outputs which exact numeric LEAF INDEX (`0..nodes-1`) each test sample landed in?",
    "shortAnswer": "`dt.apply(X_test)`!",
    "explanation": "Super useful for leaf-embedding feature engineering!",
    "hint": "`dt.apply()`.",
    "level": "Advanced",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q21",
    "question": "Whoa—how do engineers use `dt.apply()` + Logistic Regression (`GBDT + LR` Facebook pattern)?",
    "shortAnswer": "One-hot encode leaf IDs returned by `.apply()` as rich non-linear interaction features feeding downstream linear models!",
    "explanation": "Classic CTR click prediction architecture.",
    "hint": "Leaves as one-hot features.",
    "level": "Advanced",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q22",
    "question": "Does pruning turn Internal Nodes back into Leaves?",
    "shortAnswer": "Yes—cost-complexity pruning collapses weak bottom subtrees right back into single Parent Leaves.",
    "explanation": "Reduces leaf count cleanly.",
    "hint": "Prune subtree -> Leaf.",
    "level": "Advanced",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q23",
    "question": "What is `Gini = 0.0` at a Leaf mathematically proving?",
    "shortAnswer": "100% of training samples reaching that leaf belong to ONE class only.",
    "explanation": "Zero class variance inside leaf.",
    "hint": "Complete homogeneity.",
    "level": "Advanced",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q24",
    "question": "Why check Leaf count alongside Depth?",
    "shortAnswer": "A wide balanced tree at `max_depth=10` holds up to `1,024` leaves vs skewed depth-10 holding only `11` leaves!",
    "explanation": "`max_leaf_nodes` caps capacity more directly than depth!",
    "hint": "Width vs Height complexity.",
    "level": "Advanced",
    "codeExample": "# Leaf Node"
  },
  {
    "id": "dt-t5-q25",
    "question": "Core summary of a Leaf Node?",
    "shortAnswer": "Zero-split terminal endpoint translating path containment into class probability votes or flat regression averages.",
    "explanation": "Verdict producer of every decision path.",
    "hint": "Path endpoint = verdict.",
    "level": "Advanced",
    "codeExample": "# Leaf Node"
  }
];

export default questions;
