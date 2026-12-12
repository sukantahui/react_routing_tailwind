/**
 * Topic 4: Choosing the value of K
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t4-q1",
    "question": "How does increasing K affect Variance and Bias in KNN?",
    "shortAnswer": "Variance DECREASES (smoother predictions) while Bias INCREASES (coarser local resolution).",
    "explanation": "Opposite classic tradeoff compared to polynomial degree!",
    "hint": "Bigger K = simpler smoother boundary = lower variance, higher bias.",
    "level": "Basic",
    "codeExample": "# Small K -> High Variance | Large K -> High Bias"
  },
  {
    "id": "knn-t4-q2",
    "question": "Why is Training Error at K = 1 always exactly 0.0%?",
    "shortAnswer": "Every training point finds itself at exact distance `0.0` as its own single nearest neighbor!",
    "explanation": "Trivial self-lookup explains why training accuracy at K=1 is completely meaningless.",
    "hint": "Zero distance to itself!",
    "level": "Basic",
    "codeExample": "# Training point matches itself with d = 0 at K = 1"
  },
  {
    "id": "knn-t4-q3",
    "question": "What goes wrong when K approaches dataset size N?",
    "shortAnswer": "Every prediction polls nearly the whole training cohort and collapses to predicting the global majority class everywhere (severe Underfitting).",
    "explanation": "Erases all local patterns cleanly.",
    "hint": "Degenerates into Dummy MostFrequent Classifier.",
    "level": "Basic",
    "codeExample": "# K -> N collapses completely to constant majority prediction"
  },
  {
    "id": "knn-t4-q4",
    "question": "Why prefer odd integers (3, 5, 7, ...) over even numbers for binary KNN?",
    "shortAnswer": "An odd number of binary voters strictly prevents exact 50%–50% ties.",
    "explanation": "Otherwise uniform ties depend randomly on row sort order in the CSV file!",
    "hint": "Odd count forces clear winner in 2-class votes.",
    "level": "Basic",
    "codeExample": "odd_ks = list(range(1, 22, 2))"
  },
  {
    "id": "knn-t4-q5",
    "question": "WAIT: Does an odd K guarantee zero ties when there are K_classes = 3 (Multiclass)?",
    "shortAnswer": "NO! Even with K=5 across 3 classes, votes can split `[2, 2, 1]` causing a 2-way tie cleanly!",
    "explanation": "In multiclass, distance weighting (`weights='distance'`) or `K` tie-break policies still matter even for odd K.",
    "hint": "3 classes can tie `[2, 2, 1]` at K=5 or `[1, 1, 1]` at K=3!",
    "level": "Intermediate",
    "codeExample": "# Multiclass K=3 => [Apple:1, Orange:1, Mango:1] tie possible!"
  },
  {
    "id": "knn-t4-q6",
    "question": "Explain the `K ≈ √N` rule of thumb — when does it work and when does it fail?",
    "shortAnswer": "Useful quick starting anchor on balanced moderate datasets; fails whenever classes are imbalanced or true boundary is crisp/curved or N is huge (e.g. √1,000,000=1000 is too slow!).",
    "explanation": "Always confirm final K via Cross-Validation rather than blind √N formulas.",
    "hint": "Quick starting guess, NOT final truth!",
    "level": "Intermediate",
    "codeExample": "k_guess = int(math.sqrt(N)) | 1  # forces odd baseline"
  },
  {
    "id": "knn-t4-q7",
    "question": "Why does tuning K inside `StandardScaler + KNeighborsClassifier` require a Pipeline during Cross-Validation?",
    "shortAnswer": "Fitting StandardScaler BEFORE CV splits leaks validation fold statistics; a Pipeline fits scaler cleanly inside each fold independently!",
    "explanation": "Zero leakage guarantees honest validation error curves across candidate K.",
    "hint": "Scaler must sit INSIDE CV loop!",
    "level": "Intermediate",
    "codeExample": "# Pipeline ensures fresh scaler per CV fold during K grid search"
  },
  {
    "id": "knn-t4-q8",
    "question": "Why should K NEVER exceed `2 × count(minority_class)` in uniform binary KNN?",
    "shortAnswer": "Because even gathering EVERY minority point in existence still loses to `>= minority_count + 1` majority neighbors inside a single K vote!",
    "explanation": "A rare 5-item class cannot ever win a uniform K=13 vote!",
    "hint": "Upper safe cap for imbalanced data!",
    "level": "Advanced",
    "codeExample": "# Minority count = 4 => K=11 guarantees 0% Recall everywhere!"
  },
  {
    "id": "knn-t4-q9",
    "question": "What does plotting Training Accuracy vs Validation Accuracy across K = 1..31 reveal visually?",
    "shortAnswer": "Gap starts wide at K=1 (Train 100%, Val low -> Overfitting), converges tightly at optimal sweet-spot K*, then both drop together at large K (Underfitting).",
    "explanation": "Textbook visual verification of Bias–Variance tradeoff.",
    "hint": "Track validation curve U-trough.",
    "level": "Basic",
    "codeExample": "# Look for peak validation curve where train-val gap narrows safely"
  },
  {
    "id": "knn-t4-q10",
    "question": "If K=3 scores 87.5% CV accuracy and K=7 scores identical 87.5%, which one should you pick?",
    "shortAnswer": "Prefer larger K = 7 for greater robustness against individual noisy outliers and smoother probability outputs.",
    "explanation": "Tie-break toward simpler/smoother generalization.",
    "hint": "Larger K handles fresh noisy samples safer.",
    "level": "Intermediate",
    "codeExample": "# Equal CV score -> pick larger K for noise stability"
  },
  {
    "id": "knn-t4-q11",
    "question": "How does K affect probability calibration smoothness?",
    "shortAnswer": "Larger K splits votes into finer steps (`1/K`), smoothing probability estimates across [0, 1] instead of extreme 0/1 spikes.",
    "explanation": "At K=1, probabilities are strictly hard 0.0 or 1.0!",
    "hint": "Fine granularity needs moderate K.",
    "level": "Intermediate",
    "codeExample": "# Prob resolution = 1 / K"
  },
  {
    "id": "knn-t4-q12",
    "question": "Wait — does larger K slow down `.predict()` runtime significantly?",
    "shortAnswer": "Slightly only for final top-K selection (`O(N log K)` vs `O(N)`), whereas the `O(N·d)` distance scan stays practically unchanged!",
    "explanation": "Distance computation dominates runtime far more than K size.",
    "hint": "Pairwise distances cost way more than sorting top-K!",
    "level": "Intermediate",
    "codeExample": "# Predict cost dominated by N*d distance computation, not K"
  },
  {
    "id": "knn-t4-q13",
    "question": "How can `Leave-One-Out Cross Validation (LOOCV)` tune K super fast in KNN?",
    "shortAnswer": "Because training is O(1) lazy storage, dropping 1 row costs simply ignoring index `i == row_idx` inside the already computed `N × N` pairwise distance matrix!",
    "explanation": "Unique speed trick for selecting optimal K in small/medium datasets.",
    "hint": "Precompute distance matrix once -> test all K in milliseconds!",
    "level": "Advanced",
    "codeExample": "# Mask diagonal d(i,i)=inf to evaluate all K via LOOCV cleanly!"
  },
  {
    "id": "knn-t4-q14",
    "question": "What happens when K=1 draws boundaries around two adjacent noisy points of opposite class inside a clean region?",
    "shortAnswer": "Creates small isolated 'enemy pockets' hurting new predictions falling nearby.",
    "explanation": "Classic symptom of High Variance overfit.",
    "hint": "Isolated outlier islands distort region.",
    "level": "Basic",
    "codeExample": "# K=1 isolates noisy outliers cleanly"
  },
  {
    "id": "knn-t4-q15",
    "question": "If features overlap heavily across Bayes decision regions, does K=1 or larger K approach Bayes Optimal Error closer?",
    "shortAnswer": "Larger K (growing slowly as `K -> ∞, K/N -> 0`) converges asymptotically toward theoretical Bayes optimal error!",
    "explanation": "Stone's consistency theorem confirms balanced moderate K outperforms 1-NN asymptotically on noisy overlaps (Cover & Hart bound: 1-NN error <= 2× Bayes error).",
    "hint": "Covers noisy stochastic overlap cleanly.",
    "level": "Advanced",
    "codeExample": "# Cover & Hart: 1-NN <= 2 * Bayes_Error; large-N/K -> Bayes_Error!"
  },
  {
    "id": "knn-t4-q16",
    "question": "Check: What is `effective parameter count` intuition `N / K`?",
    "shortAnswer": "Think of partitioning N instances into chunks of size K — K=1 yields N parameters (maximum flex), while K=N yields 1 parameter (global mode).",
    "explanation": "Explains smoothly why 1/K controls KNN complexity just like tree depth or polynomial degree!",
    "hint": "Higher K == lower effective complexity N/K.",
    "level": "Advanced",
    "codeExample": "eff_params = N / K"
  },
  {
    "id": "knn-t4-q17",
    "question": "In Chandan Pukur clinic screening, patient labels have ~8% clerical typo noise. Why avoid K=1 even if clean synthetic benchmarks favor K=1?",
    "shortAnswer": "Real clerical typos guarantee K=1 misclassifies neighbors sitting right beside corrupted labels.",
    "explanation": "Pick K >= 5 whenever label noise exists cleanly.",
    "hint": "Noise tolerance demands odd K >= 5.",
    "level": "Basic",
    "codeExample": "# Real-world human labels demand noise-smoothing K >= 5"
  },
  {
    "id": "knn-t4-q18",
    "question": "Compare picking K for Uniform Voting vs Inverse Distance-Weighted (`weights='distance'`) KNN.",
    "shortAnswer": "Distance weighting reduces sensitivity to oversized K slightly because far noisy neighbors receive near-zero `1/d` votes!",
    "explanation": "Makes performance flatter across broader K ranges.",
    "hint": "Far neighbors fade softly under 1/d weighting.",
    "level": "Intermediate",
    "codeExample": "# weights='distance' softens excess-K degradation"
  },
  {
    "id": "knn-t4-q19",
    "question": "Suppose N=49 in a homework exercise and two splits tie slightly — why pick K=7?",
    "shortAnswer": "Both `√49 = 7` AND 7 is an odd integer giving balanced 7-voter granularity cleanly!",
    "explanation": "Textbooks frequently align √N cleanly on square counts like 25->5, 49->7, 81->9.",
    "hint": "√49 = 7 -> clean odd starter!",
    "level": "Basic",
    "codeExample": "round(math.sqrt(49))  # 7"
  },
  {
    "id": "knn-t4-q20",
    "question": "Can `GridSearchCV` search `(K, p, weights)` jointly in one run?",
    "shortAnswer": "Yes — testing `{n_neighbors: [3,5,7,9,11], p: [1, 2], weights: ['uniform', 'distance']}` picks optimal neighborhood configuration automatically.",
    "explanation": "Combined hyperparameter sweep unlocks best accuracy cleanly.",
    "hint": "Tune K, metric p, and weights together!",
    "level": "Intermediate",
    "codeExample": "# param_grid = {'knn__n_neighbors': [3,5,7,9], 'knn__p': [1,2]}"
  },
  {
    "id": "knn-t4-q21",
    "question": "What breaks if you tune K across 1..50 using ONLY `X_test` directly and report that peak accuracy?",
    "shortAnswer": "Validation overfitting/leakage! Test performance looks artificially inflated on unseen production streams.",
    "explanation": "Always hold back a final untouched Test set OR use nested CV.",
    "hint": "Tune on Validation/CV folds; inspect Test once!",
    "level": "Intermediate",
    "codeExample": "# Tune K on X_val / CV; score locked K* once on X_test"
  },
  {
    "id": "knn-t4-q22",
    "question": "If dataset doubles from N=500 to N=5000 over the year with denser sampling everywhere, can slightly larger K work better?",
    "shortAnswer": "Yes — denser neighborhoods keep small geometric radii even at larger K=11 or K=15, yielding smoother yet still local boundaries!",
    "explanation": "As density grows, larger K stays geometrically tiny!",
    "hint": "Dense N allows larger K without giant radius blur.",
    "level": "Intermediate",
    "codeExample": "# Higher data density -> larger optimal K"
  },
  {
    "id": "knn-t4-q23",
    "question": "Check: At K = 5, neighbors are [1, 0, 1, 0, 1]. Output label and positive probability?",
    "shortAnswer": "Predicted Label = 1 (3 votes vs 2); `.predict_proba()` = `[0.40, 0.60]`.",
    "explanation": "Clean binary tally verification.",
    "hint": "3/5 = 0.60.",
    "level": "Basic",
    "codeExample": "# 3/5 = 0.60 -> Class 1"
  },
  {
    "id": "knn-t4-q24",
    "question": "What if a feature only has 2 distinct binary clusters with massive clean separation?",
    "shortAnswer": "All odd K from 1 to 15 score near 100% cleanly!",
    "explanation": "Wide flat plateau on validation curve signals clean natural separability.",
    "hint": "Easy separation yields flat optimum across K.",
    "level": "Basic",
    "codeExample": "# Wide high plateau across K => clean cluster separation"
  },
  {
    "id": "knn-t4-q25",
    "question": "Summarize the golden 3-rule checklist for choosing K cleanly.",
    "shortAnswer": "1) Start near odd `√N` or `5`, 2) Sweep odd K on scaled Validation/CV folds (never K=1 training error!), 3) Respect minority class counts.",
    "explanation": "Foolproof selection protocol for exams and real engineering.",
    "hint": "CV Sweep + Odd K + Minority Awareness.",
    "level": "Basic",
    "codeExample": "# Never pick K from train_acc!"
  }
];

export default questions;
