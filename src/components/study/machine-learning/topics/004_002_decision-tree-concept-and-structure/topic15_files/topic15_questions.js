const questions = [
  {
    "id": "dt-t15-q1",
    "question": "Does CART require One-vs-Rest (`OvR`) wrappers to handle 3+ product categories?",
    "shortAnswer": "No—Decision Trees support multi-class (`3, 4, 10+` categories) natively inside ONE single tree!",
    "explanation": "Gini & Entropy sum across all `C` classes cleanly.",
    "hint": "Native multi-class.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q2",
    "question": "Compute maximum binary Gini (`C=2`) vs 3-class Gini (`C=3`) vs 4-class Gini (`C=4`).",
    "shortAnswer": "`0.500` (`C=2`), `0.667` (`C=3`), `0.750` (`C=4`) — exact formula `1 - 1/C`!",
    "explanation": "Increases strictly with class count.",
    "hint": "`1 - 1/C`.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q3",
    "question": "Compute maximum 3-class Shannon Entropy (`[1/3, 1/3, 1/3]`).",
    "shortAnswer": "`log₂(3) ≈ 1.585 bits`.",
    "explanation": "Log base 2 of class count `C`.",
    "hint": "`log2(C)`.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q4",
    "question": "Why does `2 * p * (1 - p)` FAIL if applied to a 3-class node?",
    "shortAnswer": "That identity ONLY works when `p_0 + p_1 = 1` (`2` classes)! Use full `1 - Σ p_c^2` for `3+` classes.",
    "explanation": "Frequent exam arithmetic slip.",
    "hint": "Binary-only shortcut!",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q5",
    "question": "Why didn't `predict_proba()` return just 1 scalar for `DecisionTreeClassifier` here?",
    "shortAnswer": "Emits a length-`3` probability vector `[p_Budget, p_Mid, p_Flagship]` summing to `1.0` per sample.",
    "explanation": "Matches number of distinct fitted classes.",
    "hint": "Row vector of size C.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q6",
    "question": "In Worked Ex 3, how can ONE column (`UnitPrice_INR`) separate THREE price classes (`Budget, Mid, Flagship`)?",
    "shortAnswer": "Root slices one boundary (`e.g. <= 15k` vs `> 15k`), then Internal Node re-splits the lower group (`<= 1.2k` vs `> 1.2k`) cleanly!",
    "explanation": "Multiple thresholds along same continuous feature.",
    "hint": "Dual price thresholds.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q7",
    "question": "Notice the tie between K-Means (Module `004_001`) and Decision Tree (`004_002`): how do they partner on SKU catalogs?",
    "shortAnswer": "K-Means discovers unlabeled segments `y`; Decision Tree learns transparent fast auto-tagging rules for brand new catalog drops!",
    "explanation": "Classic Clustering -> Supervised Rule Pipeline.",
    "hint": "Cluster first, classify rules next.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q8",
    "question": "What happens if an extreme `₹1,50,000` Workstation arrives at inference?",
    "shortAnswer": "Routes directly into `Premium Flagship` leaf cleanly (`> max price threshold`) with zero overflow.",
    "explanation": "Bounded right-tail routing.",
    "hint": "Upper threshold catches extremes.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q9",
    "question": "What disaster strikes if someone feeds `{0: Budget, 1: Mid, 2: Flagship}` into `DecisionTreeRegressor`?",
    "shortAnswer": "Leaf averages `5 Budget (0)` and `5 Flagship (2)` into `1.0 (Mid)`—hallucinating a class with ZERO members in that leaf!",
    "explanation": "Ordinal MSE assumes numeric spacing.",
    "hint": "Mean of extremes != middle class.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q10",
    "question": "Which evaluation matrix best inspects 3-class SKU performance on `X_test`?",
    "shortAnswer": "A `3 × 3 Confusion Matrix` checking macro-F1 and ensuring corner swaps (`Budget <-> Flagship`) equal `0`.",
    "explanation": "Captures per-tier precision/recall.",
    "hint": "3x3 matrix.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q11",
    "question": "If `4th` class `'Clearance'` is added with only `1%` of catalog (`imbalanced!`), how do we prevent CART hiding `'Clearance'`?",
    "shortAnswer": "Set `class_weight='balanced'` and monitor macro-F1 / per-class Recall rather than raw micro-accuracy!",
    "explanation": "Protects rare categories.",
    "hint": "Class weights + Macro F1.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q12",
    "question": "Check Gini for a 3-class node holding `[6, 3, 1]` (`N = 10`).",
    "shortAnswer": "`1 - (0.6² + 0.3² + 0.1²) = 1 - (0.36 + 0.09 + 0.01) = 1 - 0.46 = 0.540`.",
    "explanation": "Straightforward squared probability sum.",
    "hint": "`1 - 0.46`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q13",
    "question": "In `Worked Ex 3` Python lab, why did `Studio Adapter [1100, 24]` avoid Budget Impulse if Warranty >= 18?",
    "shortAnswer": "Condition `Warranty` / Price boundary grouped long-warranty specialized adapters into `Mid Core` rather than disposable impulse stock.",
    "explanation": "Multi-feature warranty signal resolves edge border!",
    "hint": "2D price + warranty.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q14",
    "question": "Does binary CART ever split ONE node straight into `3` children (`Budget / Mid / Flagship` simultaneously)?",
    "shortAnswer": "NO! CART ALWAYS splits `2` branches per node—3 categories cleanly need at least `2` levels (`Root` + `1 Internal` -> `3 Leaves`)!",
    "explanation": "Binary split invariant (`Splits + 1 = 3 leaves -> 2 splits!`).",
    "hint": "2 splits minimum for 3 classes.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q15",
    "question": "How many minimum Splits and minimum Depth are mathematically needed for ANY binary tree to predict `4` distinct classes?",
    "shortAnswer": "Minimum `3` splits (`4` leaves -> `3 + 1 = 4`) and minimum balanced depth `log2(4) = 2`!",
    "explanation": "Logarithmic leaf bound.",
    "hint": "At least 1 leaf per class.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q16",
    "question": "Verify: Can a Decision Stump (`Depth 1`, `2 Leaves`) EVER predict ALL 3 classes cleanly?",
    "shortAnswer": "Impossible! Only `2` terminal leaves exist, so at least 1 of the 3 categories can NEVER be output!",
    "explanation": "Fundamental pigeonhole limit.",
    "hint": "2 leaves < 3 classes.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q17",
    "question": "Whoa—great pigeonhole insight! Extend to `C = 10` classes (`digits 0..9`): minimum binary tree depth needed to express all 10 classes?",
    "shortAnswer": "`ceil(log₂(10)) = 4` (`Depth 3` holds at most `2^3 = 8 < 10` leaves; need Depth 4 for `>= 10` leaves!).",
    "explanation": "Minimum leaf count must equal >= `C`!",
    "hint": "`2^d >= C`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q18",
    "question": "Why should SKU text fields like `Product_Description` NOT be fed directly raw to CART?",
    "shortAnswer": "Unstructured strings raise `ValueError`; convert first via TF-IDF or keyword flags (`has_OLED`, `is_USB_C`).",
    "explanation": "Need numeric columns.",
    "hint": "Feature extraction first.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q19",
    "question": "How do `Gini` and `Entropy` compare on 3-class splits?",
    "shortAnswer": "Almost identical split priorities; `Gini` avoids `log2` overhead.",
    "explanation": "Speed advantage grows slightly with more classes.",
    "hint": "Zero log math.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q20",
    "question": "If two SKUs carry identical `[₹500, 12m]` yet belong to different classes (`0` vs `1`), how does CART behave?",
    "shortAnswer": "Stops cleanly at mixed Leaf predicting majority label (`zero infinite splitting loop`).",
    "explanation": "Feature exhaustion base guard.",
    "hint": "Mixed leaf exits.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q21",
    "question": "Does reordering class indices `[Budget=2, Mid=0, Flagship=1]` change tree splits or final accuracy?",
    "shortAnswer": "Zero change—both Gini & Entropy treat class proportions `{p_0, p_1, p_2}` symmetrically regardless of arbitrary label numbering!",
    "explanation": "Permutation symmetric in classes.",
    "hint": "Nominal invariance!",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q22",
    "question": "Can `min_samples_leaf` accidentally erase a tiny genuine 3rd SKU category (`only 4 flagship products total` vs `min_samples_leaf=10`)?",
    "shortAnswer": "YES—every leaf needing >= 10 samples prevents Flagship from EVER achieving majority vote! Keep `min_samples_leaf` smaller than smallest rare class count.",
    "explanation": "Watch threshold relative to minority support.",
    "hint": "Check minority counts.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q23",
    "question": "When checking multi-class calibration, what confirms healthy confidence?",
    "shortAnswer": "Empirical leaf ratios match out-of-sample test frequencies (`Brier score / multi-class Log-Loss low`).",
    "explanation": "Avoid `n=1` extreme `1.00` spikes.",
    "hint": "Probabilistic reliability.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q24",
    "question": "How can warehouse software consume this trained 3-class tree smoothly?",
    "shortAnswer": "Serialize rule tree as JSON/Python `if/else` running in microseconds right inside ERP SKU onboarding!",
    "explanation": "Zero runtime overhead.",
    "hint": "Lightweight ERP rules.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  },
  {
    "id": "dt-t15-q25",
    "question": "Core lesson from Worked Example 3?",
    "shortAnswer": "CART scales seamlessly to `C >= 3` multi-class problems using `1 - Σ p_c²` (`Pigeonhole bound: Leaves >= C`) in a single interpretable flowchart!",
    "explanation": "Complete multi-class tree mastery.",
    "hint": "Sum `p_c^2` + `2^d >= C`.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Product Classification Tree"
  }
];

export default questions;
