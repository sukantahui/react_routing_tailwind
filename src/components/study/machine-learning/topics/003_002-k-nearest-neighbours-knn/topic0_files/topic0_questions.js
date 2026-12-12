/**
 * Topic 0: Concept of KNN
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t0-q1",
    "question": "What does the 'K' in K-Nearest Neighbours stand for?",
    "shortAnswer": "The count of closest training examples consulted to predict each query.",
    "explanation": "Typical values include 3, 5, or 7 neighbors chosen via cross-validation.",
    "hint": "Count of voting peers!",
    "level": "Basic",
    "codeExample": "KNeighborsClassifier(n_neighbors=5)"
  },
  {
    "id": "knn-t0-q2",
    "question": "Distinguish KNN Classification from K-Means Clustering cleanly.",
    "shortAnswer": "KNN is Supervised (predicts known target labels using K neighbors); K-Means is Unsupervised (discovers K unlabeled clusters).",
    "explanation": "Shared letter K causes frequent student confusion — remember KNN requires (X, y)!",
    "hint": "Supervised vs Unsupervised!",
    "level": "Basic",
    "codeExample": "# KNN: .fit(X, y) | KMeans: .fit(X)"
  },
  {
    "id": "knn-t0-q3",
    "question": "Is KNN a parametric or non-parametric model?",
    "shortAnswer": "Non-parametric.",
    "explanation": "It makes zero predefined structural assumptions (like straight line weights) about global data shape.",
    "hint": "Model complexity scales with stored data rather than fixed vector w.",
    "level": "Basic",
    "codeExample": "# Zero learned slope/intercept weights in KNN"
  },
  {
    "id": "knn-t0-q4",
    "question": "List the 4 conceptual steps KNN executes for a single query point.",
    "shortAnswer": "1) Compute distance to all N training points, 2) Sort distances ascending, 3) Take first K indices, 4) Take majority class vote.",
    "explanation": "Every prediction repeats this neighborhood lookup on demand.",
    "hint": "Measure -> Sort -> Slice K -> Vote.",
    "level": "Basic",
    "codeExample": "top_k = sorted(dists)[:k]"
  },
  {
    "id": "knn-t0-q5",
    "question": "Can KNN solve continuous Regression problems as well as Classification?",
    "shortAnswer": "Yes — via `KNeighborsRegressor`, returning the mean (or distance-weighted average) target y of K nearest neighbors.",
    "explanation": "Only the final aggregation changes from majority mode to numeric average.",
    "hint": "Same neighborhood lookup, numeric average output!",
    "level": "Basic",
    "codeExample": "# Classification: mode(y_k) | Regression: sum(y_k)/K"
  },
  {
    "id": "knn-t0-q6",
    "question": "How does KNN handle non-linear concentric or island-shaped boundaries natively?",
    "shortAnswer": "Local neighborhood voting traces organic irregular curves around clusters without needing polynomial features.",
    "explanation": "Unlike linear Logistic Regression, local neighborhoods adapt freely anywhere.",
    "hint": "Local clusters vote locally!",
    "level": "Intermediate",
    "codeExample": "# Non-linear curves fit effortlessly without basis expansion"
  },
  {
    "id": "knn-t0-q7",
    "question": "Does KNN emit predicted probabilities `.predict_proba(X)` too?",
    "shortAnswer": "Yes — fraction of votes belonging to each class inside the K neighborhood (e.g., 4/5 = 0.80).",
    "explanation": "Notice for K=5, raw probability resolution comes in multiples of 0.20 (0.0, 0.2, 0.4, 0.6, 0.8, 1.0)!",
    "hint": "Vote counts divided by K!",
    "level": "Intermediate",
    "codeExample": "# With K=5, 4 Pass votes + 1 Fail vote => [0.20, 0.80]"
  },
  {
    "id": "knn-t0-q8",
    "question": "What happens when K equals N (entire training dataset)?",
    "shortAnswer": "Every query consults all training points and always predicts the global majority class blindly!",
    "explanation": "Extreme high-bias underfitting collapsing to a ZeroR Dummy Classifier.",
    "hint": "Too big K erases all local signal!",
    "level": "Intermediate",
    "codeExample": "# K == N => constant global majority prediction!"
  },
  {
    "id": "knn-t0-q9",
    "question": "What happens when K = 1?",
    "shortAnswer": "Predicts strictly the exact label of the single closest training point (0% training error!).",
    "explanation": "Very sensitive to single mislabeled points or outliers near boundaries (High Variance).",
    "hint": "1-NN achieves 100% training accuracy trivially since every point is distance 0 to itself!",
    "level": "Intermediate",
    "codeExample": "# 1-NN memorizes training points including noisy outliers"
  },
  {
    "id": "knn-t0-q10",
    "question": "Why is Feature Scaling non-negotiable in KNN?",
    "shortAnswer": "Because large-unit columns (Salary ₹80,000) crush small-unit columns (Experience 3 yrs) in distance sums.",
    "explanation": "Without scaling, KNN collapses nearly to sorting along the single widest-range column.",
    "hint": "Equalize scales before measuring distances!",
    "level": "Basic",
    "codeExample": "# StandardScaler / MinMaxScaler before KNeighborsClassifier"
  },
  {
    "id": "knn-t0-q11",
    "question": "Does KNN require iterative optimization or Gradient Descent during `.fit()`?",
    "shortAnswer": "No! `.fit(X, y)` simply stores (or tree-indexes) normalized data in O(1) or O(N log N).",
    "explanation": "Zero loss function derivatives or epochs exist.",
    "hint": "No weights w to optimize!",
    "level": "Basic",
    "codeExample": "# .fit() performs zero weight updates"
  },
  {
    "id": "knn-t0-q12",
    "question": "What mathematical assumption underlies KNN's success?",
    "shortAnswer": "Smoothness / Local Continuity: samples situated closely in scaled feature space tend to share similar target labels.",
    "explanation": "If labels flip randomly everywhere even at tiny distances, KNN breaks cleanly.",
    "hint": "Nearby points behave alike.",
    "level": "Intermediate",
    "codeExample": "# Smoothness assumption in metric space"
  },
  {
    "id": "knn-t0-q13",
    "question": "How does KNN treat categorical features like City='Kolkata' vs 'Barrackpore'?",
    "shortAnswer": "Must be One-Hot encoded (0/1) first so numeric distance subtractions work cleanly without fake arithmetic ordering.",
    "explanation": "Watch high-cardinality categories inflating sparse dimensions!",
    "hint": "OneHotEncode nominal categories first.",
    "level": "Intermediate",
    "codeExample": "# Categorical string -> binary 0/1 indicator columns"
  },
  {
    "id": "knn-t0-q14",
    "question": "Why might `K = 5` yield coarse probability outputs (0.0, 0.2, ..., 1.0) vs smooth Logistic probabilities?",
    "shortAnswer": "Probability resolution equals `1 / K` steps unless weighted or larger K is chosen.",
    "explanation": "Keep this quantization effect in mind when drawing smooth ROC curves for tiny K!",
    "hint": "5 voters only divide into multiples of 20%.",
    "level": "Intermediate",
    "codeExample": "# Small K -> coarse probability quantization (multiples of 1/K)"
  },
  {
    "id": "knn-t0-q15",
    "question": "Compare memory footprint of trained Logistic Regression vs trained KNN.",
    "shortAnswer": "Logistic Regression stores only `d + 1` floats; KNN stores ALL `N × d` training numbers permanently!",
    "explanation": "Serving a 10-million-row KNN in production RAM gets expensive fast.",
    "hint": "Model file size: KB vs GB.",
    "level": "Intermediate",
    "codeExample": "# KNN model size grows linearly with training rows N"
  },
  {
    "id": "knn-t0-q16",
    "question": "Can KNN handle Multiclass (K_classes >= 3) problems naturally without OvR tricks?",
    "shortAnswer": "Yes! Neighborhood majority voting handles 3, 10, or 100 classes directly in one step.",
    "explanation": "No One-vs-Rest wrapper required — simply tally the most frequent label among the K neighbors.",
    "hint": "Natural multiclass compatibility!",
    "level": "Basic",
    "codeExample": "# Tally counts across ['Apple', 'Orange', 'Mango'] directly!"
  },
  {
    "id": "knn-t0-q17",
    "question": "What is a Voronoi Diagram in the context of 1-NN classification?",
    "shortAnswer": "Partition dividing feature space into polygonal cells around every training point where every pixel inside matches its nearest training seed.",
    "explanation": "Visualizes exact jagged piecewise-linear boundaries created by 1-Nearest Neighbour.",
    "hint": "Every point owns its closest region!",
    "level": "Advanced",
    "codeExample": "# 1-NN induces exact Voronoi tessellation boundaries"
  },
  {
    "id": "knn-t0-q18",
    "question": "What happens if a training dataset has 10× more Class 0 rows than Class 1 rows inside KNN?",
    "shortAnswer": "Larger majority cluster naturally dominates neighborhood counts across borderline spaces unless inverse-distance weighted or resampled.",
    "explanation": "Rare minority islands get outvoted easily when K grows.",
    "hint": "Imbalance hurts minority neighborhood density!",
    "level": "Intermediate",
    "codeExample": "# Use weights='distance' or balanced sampling on skewed data"
  },
  {
    "id": "knn-t0-q19",
    "question": "Why can irrelevant noisy columns ruin KNN even when all features are cleanly scaled?",
    "shortAnswer": "Every noisy irrelevant feature adds random squared gaps `(r1 - r2)²`, drowning out the few true informative columns in Euclidean sums!",
    "explanation": "Feature Selection improves KNN dramatically more than tree models!",
    "hint": "Remove useless columns before KNN!",
    "level": "Advanced",
    "codeExample": "# Apply feature selection so noisy dimensions don't distort distance"
  },
  {
    "id": "knn-t0-q20",
    "question": "Why does 1-NN always get 100% Training Accuracy when tested back on its own training set?",
    "shortAnswer": "Distance from any training sample x_i to itself equals exact `0.0`, picking itself unconditionally as its #1 neighbor!",
    "explanation": "Never judge KNN using Training Accuracy — evaluate strictly on held-out Validation / Test splits!",
    "hint": "Self-match at d=0 fakes perfection!",
    "level": "Basic",
    "codeExample": "# Always check test_acc or CV_acc, NEVER 1-NN train_acc!"
  },
  {
    "id": "knn-t0-q21",
    "question": "Give an authentic Chandan Pukur retail use case ideal for KNN.",
    "shortAnswer": "Customer Segment / Product Recommendation matching a visitor's age, spend frequency, and basket size to 5 closest loyal buyers.",
    "explanation": "Interpretable intuition: 'You liked this because these 5 similar shoppers loved it!'",
    "hint": "Nearest-neighbor similarity powers recommendation!",
    "level": "Basic",
    "codeExample": "# Recommend items popular among top-K similar buyers"
  },
  {
    "id": "knn-t0-q22",
    "question": "How does KNN differ from Decision Trees during inference?",
    "shortAnswer": "Decision Trees test fast threshold `if-else` branches in `O(depth)` microseconds without looking at training rows; KNN computes distances to stored points.",
    "explanation": "Trees compress rules; KNN recalls examples verbatim.",
    "hint": "Rule tree vs stored memory.",
    "level": "Basic",
    "codeExample": "# Tree O(depth) vs Brute KNN O(N*d)"
  },
  {
    "id": "knn-t0-q23",
    "question": "What missing-value strategy is needed before running Euclidean KNN?",
    "shortAnswer": "Impute missing values (median/mean or KNNImputer) BEFORE passing data into standard Euclidean distance calculations.",
    "explanation": "Subtraction against `NaN` corrupts every distance calculation immediately.",
    "hint": "Zero NaNs permitted in raw distance math!",
    "level": "Basic",
    "codeExample": "# Impute missing columns via frozen training medians"
  },
  {
    "id": "knn-t0-q24",
    "question": "In scikit-learn, what is the default `n_neighbors` parameter in `KNeighborsClassifier()`?",
    "shortAnswer": "`n_neighbors = 5` (with `weights='uniform'`, `p=2` Euclidean distance).",
    "explanation": "Great quick interview trivia alongside remembering why 5 beats 1 & even numbers!",
    "hint": "Default K = 5!",
    "level": "Basic",
    "codeExample": "clf = KNeighborsClassifier()  # defaults n_neighbors=5, p=2"
  },
  {
    "id": "knn-t0-q25",
    "question": "Final sanity summary: Name the three core pillars required for a healthy KNN classifier.",
    "shortAnswer": "1) Clean relevant scaled features, 2) Meaningful distance metric, 3) Cross-validated odd hyperparameter K.",
    "explanation": "Get all three right and KNN shines cleanly on dense low-dimensional clusters!",
    "hint": "Scale + Relevant Features + Tuned K!",
    "level": "Basic",
    "codeExample": "# StandardScaler -> Feature Select -> Cross-Validate K"
  }
];

export default questions;
