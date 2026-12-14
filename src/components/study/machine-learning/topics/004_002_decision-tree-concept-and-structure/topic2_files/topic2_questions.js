const questions = [
  {
    "id": "dt-t2-q1",
    "question": "How many Root Nodes exist in a single standard Decision Tree?",
    "shortAnswer": "Strictly ONE apex node at Depth 0.",
    "explanation": "Single entry origin of the hierarchy.",
    "hint": "One tree, one root.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q2",
    "question": "How much of the training data enters the Root Node during training?",
    "shortAnswer": "`100%` (`all N training samples`)—unless bagging sub-sampled rows beforehand.",
    "explanation": "Full cohort baseline.",
    "hint": "Every single row starts there.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q3",
    "question": "What makes a feature beat all others to win the Root Node?",
    "shortAnswer": "Producing the largest weighted impurity drop (`Gini Gain` or `Information Gain`) across the full dataset.",
    "explanation": "Greedy maximum separation step.",
    "hint": "Biggest gain overall.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q4",
    "question": "Can the Root Node simultaneously BE a Leaf Node?",
    "shortAnswer": "Yes—when `N` training targets are already `100%` one class (`Pure Root`) or `max_depth=0`.",
    "explanation": "Zero splits triggered.",
    "hint": "Degenerate trivial tree.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q5",
    "question": "What depth index is assigned to the Root Node by standard convention?",
    "shortAnswer": "`Depth 0`.",
    "explanation": "Root-to-leaf edges count increments depth `0 -> 1 -> 2...`.",
    "hint": "Zero edges down.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q6",
    "question": "Does missing out on Root mean Feature B won't be used at all in the tree?",
    "shortAnswer": "Not at all! Feature B frequently dominates sub-trees at Depth 1 or Depth 2.",
    "explanation": "Global vs conditional subgroup importance.",
    "hint": "Conditional usefulness below.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q7",
    "question": "Why is Root choice risky when Feature A (`Gain = 0.241`) barely beats Feature B (`Gain = 0.239`)?",
    "shortAnswer": "Sampling noise flips Root completely, cascading different downstream subtrees ('tree instability').",
    "explanation": "Reason Bagging/Random Forest stabilizes variance.",
    "hint": "Close top ties flip.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q8",
    "question": "How do Random Forests intentionally alter Root Node diversity across 100 trees?",
    "shortAnswer": "Restrict each candidate node (`max_features='sqrt'`) to a random feature subset AND bootstrap rows!",
    "explanation": "Forces alternative informative features to take Root.",
    "hint": "De-correlates trees.",
    "level": "Basic",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q9",
    "question": "How can ID3 / multi-way Entropy get fooled at Root by `Student_Roll_Number`?",
    "shortAnswer": "Creates 1 leaf per unique Roll Number (`0` child entropy -> max Information Gain!) with zero generalization!",
    "explanation": "Gain Ratio (`C4.5`) or binary CART mitigates this.",
    "hint": "Penalty-free fragmentation.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q10",
    "question": "Does a Decision Stump contain any Internal Nodes besides Root?",
    "shortAnswer": "No—a stump has 1 Root Node pointing directly to 2 Leaf Nodes.",
    "explanation": "Height = 1 tree.",
    "hint": "Root -> 2 Leaves only.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q11",
    "question": "In binary CART, how are candidate numerical cutoff thresholds `t` generated between sorted unique values `[52, 60, 68]`?",
    "shortAnswer": "Midpoints halfway between adjacent points (`56.0, 64.0`).",
    "explanation": "Tests all `(N-1)` gaps efficiently after sorting.",
    "hint": "Midpoint thresholds.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q12",
    "question": "Wait: if sorted targets don't change class between `60` and `68` (`both FAIL`), can CART skip checking threshold `64.0` cleanly?",
    "shortAnswer": "Yes—Fayyad-Irani boundary property shows optimal threshold always sits strictly between **different-class** transitions!",
    "explanation": "Major speed optimization!",
    "hint": "Class-change gaps only.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q13",
    "question": "What is Baseline Root Impurity if `90%` of samples are PASS and `10%` are FAIL?",
    "shortAnswer": "Gini = `1 - (0.9^2 + 0.1^2) = 1 - 0.82 = 0.18` (already fairly pure!).",
    "explanation": "Balanced 50/50 gives max `0.50`.",
    "hint": "1 - sum p^2.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q14",
    "question": "At Root, can splitting ever INCREASE total weighted child Gini above Parent Gini?",
    "shortAnswer": "Never! Jensen's inequality guarantees convex weighted child Gini `<=` Parent Gini (at worst equal if useless split).",
    "explanation": "Gain `>= 0` mathematically.",
    "hint": "Convexity non-negative gain.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q15",
    "question": "Does changing feature scaling on the Root feature from `₹` to `Lakhs` change which feature wins Root?",
    "shortAnswer": "Zero change! Both Gini Gain and threshold percentile rank stay 100% identical.",
    "explanation": "Exact affine invariance.",
    "hint": "Rank order unaltered.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q16",
    "question": "Why print or check the Root Node immediately after fitting a business decision tree?",
    "shortAnswer": "Acts as instant sanity check—if `ID` or target-leaking `FinalGradeFlag` wins Root, you catch bugs in 2 seconds!",
    "explanation": "Leakage alarm!",
    "hint": "Root leaks surface fast.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q17",
    "question": "Can Root Node condition compare two features (`Feat1 > Feat2`) in standard CART?",
    "shortAnswer": "Not in standard axis-aligned CART (`only single feature <= t`); oblique trees handle linear combos.",
    "explanation": "Standard CART tests 1 feature per node.",
    "hint": "Axis-aligned predicate.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q18",
    "question": "In our Topic 2 Python lab (`Attendance` vs `MockScore`), why did `Attendance <= 73.5` win Root over `MockScore`?",
    "shortAnswer": "Attendance cleanly put ALL 4 low-att records into a pure 0-PASS node while preserving better split clarity!",
    "explanation": "Higher global Gini reduction.",
    "hint": "Fewer mixed targets.",
    "level": "Intermediate",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q19",
    "question": "If a single noisy outlier changes one label near threshold `t`, can Root threshold shift?",
    "shortAnswer": "Slightly—shifting `t` across nearest neighbor midpoint if it raises local purity.",
    "explanation": "Individual points shift boundary midpoints.",
    "hint": "Local sorting dependency.",
    "level": "Advanced",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q20",
    "question": "What is the minimum number of training points required in Root to split in default sklearn (`min_samples_split=2`)?",
    "shortAnswer": "At least `2` distinct samples (and non-zero impurity).",
    "explanation": "Cannot split a 1-row node.",
    "hint": "Need `>= 2` to split into two sides.",
    "level": "Advanced",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q21",
    "question": "Can missing values enter the Root node in production?",
    "shortAnswer": "Yes—must be imputed (`SimpleImputer`) before `sklearn <1.3`, or routed natively in `sklearn >=1.3`!",
    "explanation": "Prevent inference runtime crash.",
    "hint": "Check NaN pipeline.",
    "level": "Advanced",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q22",
    "question": "Does a Decision Tree have an intercept term like `b` in Logistic Regression inside Root?",
    "shortAnswer": "Think of numeric threshold `t` as the node's learned split boundary value (`analogous per split!`).",
    "explanation": "Every internal node stores `(feature_index, threshold)`.",
    "hint": "Split threshold `t`.",
    "level": "Advanced",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q23",
    "question": "When predicting `10,000` shoppers simultaneously, which node do ALL `10,000` pass through?",
    "shortAnswer": "Every single shopper starts at the Root Node first.",
    "explanation": "Vectorized inference enters root uniformly.",
    "hint": "100% traffic passes Root.",
    "level": "Advanced",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q24",
    "question": "What happens if Root feature gain is strictly `0.000` for EVERY feature (`zero informative splits`)?",
    "shortAnswer": "Tree stops splitting cleanly and turns Root directly into a majority-class Leaf.",
    "explanation": "No point growing zero-gain branches.",
    "hint": "Zero gain -> Leaf.",
    "level": "Advanced",
    "codeExample": "# Root Node"
  },
  {
    "id": "dt-t2-q25",
    "question": "Core role of the Root Node?",
    "shortAnswer": "Depth 0 apex hosting 100% data and asking the highest-gain opening feature test.",
    "explanation": "Tree anchor.",
    "hint": "Start + Best first cut.",
    "level": "Advanced",
    "codeExample": "# Root Node"
  }
];

export default questions;
