const questions = [
  {
    "id": "dt-t0-q1",
    "question": "What is a Decision Tree in Machine Learning?",
    "shortAnswer": "A tree-structured flowchart model slicing input features step-by-step down to terminal prediction leaves.",
    "explanation": "Captures non-linear conditions transparently.",
    "hint": "Top-down question tree.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q2",
    "question": "Why do Decision Trees NOT require `StandardScaler` or `MinMaxScaler`?",
    "shortAnswer": "Splits compare one column against ordered thresholds (`<= t`), unaffected by axis stretching!",
    "explanation": "Multiplying ₹ spend by 100 merely shifts threshold `t` by 100 without changing sample order.",
    "hint": "Sort-order invariant splits.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q3",
    "question": "What geometric regions do CART Decision Trees carve across feature space?",
    "shortAnswer": "Orthogonal axis-aligned rectangles (`horizontal/vertical staircase cuts`).",
    "explanation": "Every internal node inspects strictly one feature axis.",
    "hint": "90-degree box edges.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q4",
    "question": "How many terminal leaves can a single test sample land inside?",
    "shortAnswer": "Strictly ONE leaf (disjoint mutual exclusivity).",
    "explanation": "Branches partition data without overlap.",
    "hint": "Exactly one active trace.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q5",
    "question": "Why are Decision Trees called 'Non-Parametric' models?",
    "shortAnswer": "They lack a fixed count of weight parameters like `w` in regression; tree size scales flexibly with data.",
    "explanation": "No Gaussian/linear functional formula assumed.",
    "hint": "Flexible dynamic structure.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q6",
    "question": "Compare Decision Trees and Logistic Regression on diagonal boundaries (`x1 + x2 > 10`).",
    "shortAnswer": "Logistic catches diagonals directly with one line; single trees approximate diagonals via jagged staircase splits.",
    "explanation": "Opposite boundary bias!",
    "hint": "Diagonal line vs boxes.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q7",
    "question": "Why is a single Decision Tree described as 'High Variance'?",
    "shortAnswer": "Removing 3 training rows can change the Root split completely, cascading into a totally different tree!",
    "explanation": "Greedy top-down dependency.",
    "hint": "Instability under small data edits.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q8",
    "question": "What famous ML ensembles cure Decision Tree instability?",
    "shortAnswer": "Random Forests (bagging many de-correlated trees) and Gradient Boosted Trees (`XGBoost`/`LightGBM`).",
    "explanation": "Averaging reduces variance sharply.",
    "hint": "Many trees > one tree.",
    "level": "Basic",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q9",
    "question": "Do Decision Trees work for Regression (`continuous ₹ price`) too, or ONLY Classification?",
    "shortAnswer": "Both! `DecisionTreeRegressor` predicts continuous leaf means minimizing MSE.",
    "explanation": "CART solves both tasks cleanly.",
    "hint": "Leaf mean vs leaf mode.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q10",
    "question": "Why prefer a small Decision Tree over deep learning in bank compliance?",
    "shortAnswer": "Every loan rejection traces verbatim to transparent auditable IF-THEN thresholds.",
    "explanation": "Regulators require reason codes.",
    "hint": "Glass-box audit.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q11",
    "question": "What algorithm splits trees in modern `scikit-learn` (`DecisionTreeClassifier`)?",
    "shortAnswer": "Optimized binary **CART** using Gini Impurity or Entropy criteria.",
    "explanation": "Binary recursive splits everywhere.",
    "hint": "Always 2 children per node in sklearn.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q12",
    "question": "Why is tree construction called 'Greedy'?",
    "shortAnswer": "Picks the locally best split right now at each node without looking multiple steps ahead globally.",
    "explanation": "True global optimal tree search is NP-complete!",
    "hint": "Local step optimality.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q13",
    "question": "Can Decision Trees model XOR (`x1 XOR x2`) naturally?",
    "shortAnswer": "Yes—at depth 2! Linear regression fails on XOR without feature crosses.",
    "explanation": "Non-linear hierarchy handles XOR cleanly.",
    "hint": "Depth 2 handles interaction.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q14",
    "question": "What happens at inference if `Attendance` in Root checks `75`, and a new student has `75.0` exactly?",
    "shortAnswer": "Follows whichever inequality (`<=` vs `>`) matches the trained split rule.",
    "explanation": "Threshold boundaries are mutually exhaustive.",
    "hint": "Check exact `<` vs `>=`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q15",
    "question": "How do CART splits handle unordered categorical categories (`City = {Kolkata, Naihati, Barrackpore}`)?",
    "shortAnswer": "Sklearn requires encoding (`OneHot` or Target/Ordinal numeric map); categorical-aware libraries group subsets cleanly.",
    "explanation": "Pure numeric arrays required inside sklearn.",
    "hint": "Encode strings first in sklearn.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q16",
    "question": "Does duplicate identical rows hurt Decision Tree splits?",
    "shortAnswer": "Repeated noisy rows inflate local counts, potentially lowering split thresholds slightly or deepening leaves.",
    "explanation": "Keep clean deduplicated records.",
    "hint": "Count-weighted purity.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q17",
    "question": "What is the worst-case runtime to predict ONE new customer through a balanced tree of height `H`?",
    "shortAnswer": "O(H) simple threshold comparisons—blazingly fast microseconds!",
    "explanation": "Independent of total training rows N!",
    "hint": "Just walk down H nodes.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q18",
    "question": "Can a Decision Tree extrapolate upward (`predict Price = ₹2 Cr` for a `10,000 sqft` mansion unseen during training)?",
    "shortAnswer": "NO! Leaf predictions are clamped flat inside observed training leaf bounds (`step function flat ceiling`)!",
    "explanation": "Major difference vs Linear Regression.",
    "hint": "Clamped constant leaves.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q19",
    "question": "WAIT—explain why Decision Trees CANNOT extrapolate trends outside training bounds!",
    "shortAnswer": "Every prediction is an average/majority inside bounded training boxes; anything past max feature threshold simply falls into the outermost leaf!",
    "explanation": "Crucial for time-series forecasting!",
    "hint": "Constant outer region.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q20",
    "question": "How many levels does a trivial Decision Stump hold?",
    "shortAnswer": "Depth `1` (1 Root split + 2 Leaf nodes).",
    "explanation": "Common weak learner inside AdaBoost!",
    "hint": "One question total.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q21",
    "question": "What prevents `0%` training error from always equaling good validation performance?",
    "shortAnswer": "Unpruned trees grow pure `1-sample` leaves memorizing random label noise (`Overfitting`).",
    "explanation": "Perfect training != generalization.",
    "hint": "Depth controls memorization.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q22",
    "question": "In a medical test tree, why put cheap questionnaire questions near Root and expensive blood tests near deeper leaves?",
    "shortAnswer": "Cost-sensitive splitting avoids ordering costly tests for patients already resolved near the top.",
    "explanation": "Real-world engineering constraint.",
    "hint": "Save evaluation cost early.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q23",
    "question": "Does column ordering in `X_train` alter which Root split gets chosen (assuming no tie)?",
    "shortAnswer": "No—greedy search inspects every candidate feature uniformly!",
    "explanation": "Only ties break via `splitter` ordering.",
    "hint": "Evaluates all columns.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q24",
    "question": "How do missing `NaN` values interact with vanilla CART vs HistGradientBoosting/modern sklearn (`1.3+`)?",
    "shortAnswer": "Historically crashed `ValueError` needing imputation; modern sklearn (`>=1.3`) natively learns missing-value default branch routes!",
    "explanation": "Check library version behavior.",
    "hint": "Learn missing branch.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Concept"
  },
  {
    "id": "dt-t0-q25",
    "question": "Summarize Decision Tree concept cleanly in 1 sentence.",
    "shortAnswer": "A scale-invariant hierarchical flowchart cutting data via axis-aligned IF-THEN conditions until pure leaf predictions.",
    "explanation": "Foundational ML concept.",
    "hint": "Flowchart + Leaves.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Concept"
  }
];

export default questions;
