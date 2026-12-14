const questions = [
  {
    "id": "ent-t4-q1",
    "question": "State the exact equation for Information Gain `IG(S, A)`.",
    "shortAnswer": "`IG(S, A) = H(S) − Σ_v (|S_v| / |S|) · H(S_v)`.",
    "explanation": "Entropy reduction achieved by branching on `A`.",
    "hint": "Parent minus weighted child sum.",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q2",
    "question": "What concept in Information Theory equals Information Gain numerically?",
    "shortAnswer": "**Mutual Information `I(Y; A)`** (`= H(Y) - H(Y | A)`).",
    "explanation": "Exact bits of dependence between feature and target.",
    "hint": "I(Y; A).",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q3",
    "question": "When does `IG(S, A)` equal exact `0.000`?",
    "shortAnswer": "When target `Y` has identical conditional class distribution inside every child bucket (`statistical independence`).",
    "explanation": "Feature carries zero predictive leverage.",
    "hint": "Same ratios everywhere.",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q4",
    "question": "When does `IG(S, A)` reach its absolute ceiling equal to `H(S)`?",
    "shortAnswer": "When EVERY single child branch after splitting on `A` hits `100%` class purity (`0.000` child entropy).",
    "explanation": "Complete label resolution in 1 split.",
    "hint": "All children pure.",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q5",
    "question": "Can Information Gain EVER be negative?",
    "shortAnswer": "Impossible cleanly (`concave entropy guarantees weighted children <= parent always`).",
    "explanation": "Negative answers signal math/weighting bugs.",
    "hint": "Always `>= 0`.",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q6",
    "question": "Why did `ID3` using raw `IG` suffer from Unique-Identifier bias (`StudentID`, `OrderTimestamp`)?",
    "shortAnswer": "Splitting 100 unique IDs spawns 100 pure 1-sample leaves (`H_children = 0 -> max IG`) with zero unseen predictive value!",
    "explanation": "Overfitting fragmentation bias.",
    "hint": "100 pure singletons.",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q7",
    "question": "How does **C4.5 Gain Ratio** penalize unique identifiers cleanly?",
    "shortAnswer": "Divides `IG(S, A)` by `SplitInfo(S, A)` (the entropy of branch sample counts `|S_v|/|S|` regardless of labels `y`!).",
    "explanation": "100 equal branches carry massive `log2(100) = 6.64` denominator tax.",
    "hint": "IG divided by branch scatter.",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q8",
    "question": "Look at Topic 4 lab output: for `[6+, 4-]` split cleanly into `[0,4]` and `[6,0]`, why did Gain Ratio (`1.000`) beat Unique ID (`0.292`)?",
    "shortAnswer": "`[0,4]` & `[6,0]` gave `IG=0.971 / SplitInfo=0.971 = 1.000`! Meanwhile 10-way ID gave `0.971 / log2(10) = 0.971 / 3.322 = 0.2923`!",
    "explanation": "Gain Ratio spots cleanest minimal-branch splits cleanly!",
    "hint": "2-way beats 10-way easily.",
    "level": "Basic",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q9",
    "question": "Wait—what bug occurs in pure Gain Ratio if `SplitInfo` is tiny (e.g., splitting `[999+, 1-]` off `[1000]`, so `SplitInfo ≈ 0.011`)?",
    "shortAnswer": "Tiny denominator `0.011` can blow small IG up cleanly (`known Quinlan safeguard: keep candidates with IG >= average IG first!`).",
    "explanation": "Two-step C4.5 filter keeps meaningful IG splits.",
    "hint": "Avoid dividing by near-zero.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q10",
    "question": "Why doesn't binary `CART` (`sklearn` `criterion='entropy'`) suffer heavily from multi-way SplitInfo explosion?",
    "shortAnswer": "CART restricts EVERY split strictly to `2` binary cuts (`SplitInfo <= 1.0 bit` always!), banning 100-way branch fragmentation natively!",
    "explanation": "Binary constraint regularizes arity cleanly.",
    "hint": "Always 2 branches max.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q11",
    "question": "Compute `IG` if `H(Parent) = 0.8113` and two pure children have `H(L) = 0` & `H(R) = 0`.",
    "shortAnswer": "`+0.8113 bits` (`perfect separation!`).",
    "explanation": "Full parent entropy recovered.",
    "hint": "0.8113 - 0.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q12",
    "question": "Which attribute picks Root in ID3/CART: smallest or LARGEST `IG`?",
    "shortAnswer": "**Largest** Information Gain (`equivalently smallest weighted child Entropy`).",
    "explanation": "Maximizes uncertainty drop.",
    "hint": "Argmax IG.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q13",
    "question": "Compare `H(S | A)` (`Conditional Entropy`) and `IG(S, A)`.",
    "shortAnswer": "`H(S | A)` is the **remaining** ambiguity after knowing A; `IG(S, A)` is the ambiguity **removed** (`H(S) - H(S|A)`).",
    "explanation": "Complements summing cleanly to `H(S)`!",
    "hint": "Remaining vs Removed.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q14",
    "question": "Does multiplying feature values (`Salary ₹ -> ₹ * 10`) change `IG` for optimal threshold cut?",
    "shortAnswer": "Zero change—rank order stays intact cleanly.",
    "explanation": "Scale-invariant.",
    "hint": "Rank-invariant.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q15",
    "question": "Verify Symmetry: Does `I(Outlook; PlayTennis) == I(PlayTennis; Outlook)` numerically?",
    "shortAnswer": "YES (`+0.2467 bits` symmetrically in BOTH directions!)—even though Decision Trees split predicting PlayTennis from Outlook!",
    "explanation": "Fundamental mutual information symmetry.",
    "hint": "Symmetric sharing.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q16",
    "question": "How does `SplitInfo(S, A)` depend on class labels `y`?",
    "shortAnswer": "Doesn't look at `y` at ALL—strictly inspects child branch sizes `[|S_1|/|S|, ..., |S_k|/|S|]`!",
    "explanation": "Purely measures split fragmentation.",
    "hint": "Ignores target `y`.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q17",
    "question": "Check `SplitInfo` for an even 2-way 50/50 sample count split (`[7, 7]` out of `14`).",
    "shortAnswer": "`1.000 bit` (`maximum binary split entropy`).",
    "explanation": "Balanced binary split.",
    "hint": "Fair binary partition.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q18",
    "question": "Why does `mutual_info_classif` in scikit-learn help filter `500` genomic features BEFORE fitting any model?",
    "shortAnswer": "Computes exact continuous KNN-estimated Mutual Info (`IG`) with target `y` per column independently in seconds!",
    "explanation": "Principled univariate feature screening.",
    "hint": "Screens top high-IG cols.",
    "level": "Intermediate",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q19",
    "question": "If a feature has 1 constant value everywhere (`City = 'Kolkata'` for all rows), what is its `IG`?",
    "shortAnswer": "`0.000 bits` (`cannot partition data cleanly, SplitInfo = 0`).",
    "explanation": "Zero variance columns carry zero Information Gain.",
    "hint": "Zero spread -> 0 gain.",
    "level": "Advanced",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q20",
    "question": "In regression (`y` continuous), what replaces Information Gain?",
    "shortAnswer": "Variance Reduction (`MSE(Parent) - Weighted_MSE(Children)`).",
    "explanation": "Continuous variance counterpart to IG.",
    "hint": "MSE drop.",
    "level": "Advanced",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q21",
    "question": "If Parent Entropy is `0.000` (pure), what MUST Information Gain be for EVERY candidate feature?",
    "shortAnswer": "`0.000` (`0 <= IG <= 0 -> stuck at zero, stop recursion!`).",
    "explanation": "Zero uncertainty left to remove.",
    "hint": "Nothing left to gain.",
    "level": "Advanced",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q22",
    "question": "Wait: suppose `Feature 1` has `IG = 0.25` and `Feature 2` has `IG = 0.24`. If you ONLY pick `Feature 1` once, is `Feature 2` thrown away forever?",
    "shortAnswer": "No—`Feature 2` often gets evaluated right underneath at Depth 1 on filtered children (`and may dominate conditional subgroups!`).",
    "explanation": "Evaluated anew at every internal node.",
    "hint": "Used in deeper subtrees.",
    "level": "Advanced",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q23",
    "question": "How can noisy label flips (`5%` corrupted `y` entries) lower `IG` across ALL features slightly?",
    "shortAnswer": "Introduces an irreducible Bayes noise floor so child leaves keep small residual entropy `> 0` instead of dropping to `0`.",
    "explanation": "Expected empirical effect of real noise.",
    "hint": "Noise caps purity gain.",
    "level": "Advanced",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q24",
    "question": "Does `DecisionTreeClassifier(criterion='entropy')` output `IG` values explicitly on `.tree_`?",
    "shortAnswer": "`tree_.impurity` stores node Entropy values, so exact `IG` computes as `parent_imp - (nl*imp_l + nr*imp_r)/n` cleanly!",
    "explanation": "Read directly off `dt.tree_` arrays.",
    "hint": "Subtract weighted child impurities.",
    "level": "Advanced",
    "codeExample": "# Information Gain"
  },
  {
    "id": "ent-t4-q25",
    "question": "One-line summary of Information Gain?",
    "shortAnswer": "`IG = Parent Entropy − Weighted Child Entropy` selects whichever split eliminates the most target ambiguity cleanly.",
    "explanation": "Core engine of Entropy Decision Trees.",
    "hint": "Entropy dropped by split.",
    "level": "Advanced",
    "codeExample": "# Information Gain"
  }
];

export default questions;
