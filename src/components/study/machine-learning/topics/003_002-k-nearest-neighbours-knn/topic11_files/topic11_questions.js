/**
 * Topic 11: Worked Example 3: KNN with different values of K
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t11-q1",
    "question": "Explain conceptually why K=1 represents High Variance and Large K represents High Bias.",
    "shortAnswer": "K=1 alters boundaries sharply around single noisy points (High Variance); Large K washes out local clusters toward global average (High Bias).",
    "explanation": "Exact textbook bias–variance duality in KNN.",
    "hint": "1-NN spiky variance; N-NN flat bias.",
    "level": "Basic",
    "codeExample": "# Var(K=1) = High; Bias(K=N) = High"
  },
  {
    "id": "knn-t11-q2",
    "question": "Trace `K = 1, 3, 5, 7, 9` votes across N1(0), N2..N4(1,1,1), N5..N9(0,0,0,0,0).",
    "shortAnswer": "K=1: 0/1 (0); K=3: 2/3 (1); K=5: 3/5 (1); K=7: 3/7 (0); K=9: 3/9 (0).",
    "explanation": "Proves one fixed point can flip `0 -> 1 -> 0` purely as K expands!",
    "hint": "Count cumulatively from #1 down to #K!",
    "level": "Basic",
    "codeExample": "# Cumulative Class 1 counts: [0, 1, 2, 3, 3, 3, 3, 3, 3]"
  },
  {
    "id": "knn-t11-q3",
    "question": "Why did `K = 1` fail on Query Q despite `d_1 = 0.45` being closest?",
    "shortAnswer": "N1 is an isolated noisy label inside a clean Pass cluster; trusting a sample size of 1 has zero noise-averaging tolerance!",
    "explanation": "K=3 smooths single-label noise effortlessly.",
    "hint": "Sample size of 1 fails under any label noise.",
    "level": "Basic",
    "codeExample": "# Single point error kills 1-NN accuracy"
  },
  {
    "id": "knn-t11-q4",
    "question": "Why did `K = 7` and `K = 9` fail by flipping back to Class 0?",
    "shortAnswer": "Neighborhood radius expanded past 1.25 into outer unrelated Class 0 points, swamping the 3 genuine local Class 1 twins!",
    "explanation": "Excessive radius pulls points from neighboring opposing clusters.",
    "hint": "Oversized neighborhood bleeds across boundaries.",
    "level": "Intermediate",
    "codeExample": "# Radius overflow swallows outer opposite clusters"
  },
  {
    "id": "knn-t11-q5",
    "question": "Compare K=5 Uniform vs K=5 Distance-Weighted (`1/d`) on N1..N5 (`0.45:0, 0.72:1, 0.85:1, 1.05:1, 1.25:0`).",
    "shortAnswer": "Uniform: Class 1 = 3 vs Class 0 = 2 (60%); Distance: Class 1 = 1.389+1.176+0.952 = 3.517 vs Class 0 = 2.222+0.800 = 3.022 (53.8%) -> BOTH predict Class 1!",
    "explanation": "Wait — notice N1 at d=0.45 carries weight 2.22 alone, shrinking margin slightly!",
    "hint": "Great check revealing noisy close points hurt 1/d!",
    "level": "Advanced",
    "codeExample": "# Close noise N1 (w=2.22) weakens 1/d margin vs clean Uniform!"
  },
  {
    "id": "knn-t11-q6",
    "question": "LOOK AT QUESTION 5 CAREFULLY: Why was Uniform K=5 (`60%`) MORE confident against close noise N1 than Distance K=5 (`53.8%`)?",
    "shortAnswer": "Because N1 was BOTH close AND wrong (`1/0.45 = 2.22` loud wrong vote!), whereas Uniform capped N1 cleanly at 1.0 equal vote!",
    "explanation": "Real proof of why `weights='uniform'` resists close single outliers better than `weights='distance'`!",
    "hint": "Close noise exploits 1/d weighting!",
    "level": "Advanced",
    "codeExample": "# Uniform caps close noisy outlier at 1 vote max!"
  },
  {
    "id": "knn-t11-q7",
    "question": "On a clean noiseless chessboard / XOR pattern, which K wins: K=1 or K=9?",
    "shortAnswer": "Smaller K (K=1 or K=3)! Oversized K=9 reaches across adjacent tiny square borders and smears corners together.",
    "explanation": "Low noise + fine intricate geometry favors small K.",
    "hint": "Noiseless intricate boundaries favor small K.",
    "level": "Intermediate",
    "codeExample": "# Clean intricate pattern -> small K!"
  },
  {
    "id": "knn-t11-q8",
    "question": "On a fuzzy heavily overlapping Gaussian cloud with 20% random label noise, which K wins: K=1 or K=15?",
    "shortAnswer": "Larger K (`K=15` or `K=21`) averages out random label flips cleanly while hugging the smooth Bayes boundary!",
    "explanation": "High noise + smooth overlap demands larger averaging K.",
    "hint": "Noisy smooth overlap -> large K!",
    "level": "Intermediate",
    "codeExample": "# Heavy overlap & noise -> large smoothing K!"
  },
  {
    "id": "knn-t11-q9",
    "question": "Check what happens if N=100 total (`60 Pass, 40 Fail`) and you pick `K = 100`.",
    "shortAnswer": "Predicts `Pass (60%)` identically for EVERY point in the entire universe — useless constant Dummy prediction!",
    "explanation": "K = N yields constant global mode everywhere.",
    "hint": "Zero local awareness left at K = N.",
    "level": "Basic",
    "codeExample": "# K == N predicts identical global majority everywhere"
  },
  {
    "id": "knn-t11-q10",
    "question": "Even K check: Why did K=2 on N1(0, d=0.45), N2(1, d=0.72) produce an instant tie?",
    "shortAnswer": "`1 Pass vs 1 Fail` at K=2! Uniform voting deadlocks immediately unless broken toward closest N1 (noisy!) or odd K=3.",
    "explanation": "K=2 ties on EVERY boundary point where 1st and 2nd neighbors disagree!",
    "hint": "Avoid K=2 in uniform binary KNN!",
    "level": "Basic",
    "codeExample": "# K=2 ties every time #1 and #2 disagree!"
  },
  {
    "id": "knn-t11-q11",
    "question": "How can Cross-Validation error plots reveal whether your dataset needs Small K vs Large K cleanly?",
    "shortAnswer": "Look where the validation error minimum lands: sharp valley near K=3 -> crisp local structure; flat valley near K=15..25 -> smooth noisy overlap!",
    "explanation": "Let empirical CV curves reveal geometry naturally.",
    "hint": "Valley location diagnoses noise & boundary sharpness!",
    "level": "Intermediate",
    "codeExample": "# Plot CV Accuracy vs K=1..31 to inspect geometry"
  },
  {
    "id": "knn-t11-q12",
    "question": "Wait — if K=1 scores 98% on Train and 74% on Validation, while K=9 scores 88% on Train and 86% on Validation, which K won?",
    "shortAnswer": "K = 9! Tiny train-val gap (2%) + much higher Validation accuracy (86% vs 74%) means far stronger generalization!",
    "explanation": "Never seduced by K=1's deceptive 98–100% training score!",
    "hint": "Validation accuracy + narrow generalization gap always win.",
    "level": "Basic",
    "codeExample": "# K=9 (Val 86%, gap 2%) crushes K=1 (Val 74%)"
  },
  {
    "id": "knn-t11-q13",
    "question": "Suppose BOTH K=3 and K=5 score 86% CV Accuracy, while K=15 drops to 78%. Diagnose why K=15 dropped.",
    "shortAnswer": "Classic Underfitting (High Bias) as neighborhoods grew past local cluster boundaries!",
    "explanation": "U-curve climbed back upward on the right side.",
    "hint": "Past valley trough -> Bias takes over.",
    "level": "Basic",
    "codeExample": "# Accuracy drop at large K = High Bias underfitting"
  },
  {
    "id": "knn-t11-q14",
    "question": "Why might optimal K* shift upward when you gather 4× more training samples (`N = 200 -> N = 800`)?",
    "shortAnswer": "4× denser coverage packs 4× more neighbors inside the exact same tight physical radius — larger K keeps identical small geometry with 4× better noise smoothing!",
    "explanation": "Scale K gently upward as spatial sample density grows.",
    "hint": "Denser sampling allows higher K within tight radius.",
    "level": "Advanced",
    "codeExample": "# Higher density => slightly higher K inside same radius!"
  },
  {
    "id": "knn-t11-q15",
    "question": "What if you run Radius Nearest Neighbors (`RadiusNeighborsClassifier(radius=1.0)`) instead of fixed K?",
    "shortAnswer": "Polls ALL points within fixed physical circle `d <= R` regardless of count! Dense areas get huge vote stability, while empty deserts trigger fallback/outlier labels!",
    "explanation": "Great cousin of KNN highlighting variable density automatically.",
    "hint": "Fixed K (adaptive radius) vs Fixed radius (adaptive count)!",
    "level": "Advanced",
    "codeExample": "from sklearn.neighbors import RadiusNeighborsClassifier"
  },
  {
    "id": "knn-t11-q16",
    "question": "Compare Fixed-K vs Fixed-Radius around lonely outlier region: which adapts radius naturally?",
    "shortAnswer": "Fixed-K adapts radius automatically (tiny radius in dense cities, wider radius in sparse villages) so you always get K voters!",
    "explanation": "Prevents 'zero neighbors inside radius R' crashes cleanly.",
    "hint": "KNN adapts radius; RadiusNeighbors can find 0 peers!",
    "level": "Intermediate",
    "codeExample": "# Fixed K always finds K voters; RadiusNeighbors needs outlier_label!"
  },
  {
    "id": "knn-t11-q17",
    "question": "Check: At K=9 in our table `[0, 1, 1, 1, 0, 0, 0, 0, 0]`, compute `.predict_proba()` for Class 1 and Class 0.",
    "shortAnswer": "`Class 0 = 6/9 = 0.667`, `Class 1 = 3/9 = 0.333`.",
    "explanation": "Tally matches 3 Pass vs 6 Fail.",
    "hint": "Simple ratio counts / K.",
    "level": "Basic",
    "codeExample": "# [6/9, 3/9] = [0.667, 0.333]"
  },
  {
    "id": "knn-t11-q18",
    "question": "If a medical test uses K=9 with `.predict_proba()[:, 1] >= 0.30` custom Recall threshold, what happens for our Query Q above?",
    "shortAnswer": "Since `3/9 = 0.333 >= 0.30`, threshold catches Query Q as Class 1 even under K=9 smoothing!",
    "explanation": "Shows how threshold tuning + K tuning interact in deployment.",
    "hint": "K sets probability smoothness; τ sets decision risk bar!",
    "level": "Intermediate",
    "codeExample": "# p = 0.333 passes strict medical cutoff tau = 0.30!"
  },
  {
    "id": "knn-t11-q19",
    "question": "Can Leave-One-Out CV evaluate K=1..N-1 in ONE single sorted neighbor pass?",
    "shortAnswer": "Yes! Precompute `N × N` sorted neighbor rows once -> testing K=1, 3, ..., 25 takes pure slicing in milliseconds!",
    "explanation": "Classic computational efficiency trick for small-to-medium KNN.",
    "hint": "Sort once, sweep all odd K nearly for free!",
    "level": "Intermediate",
    "codeExample": "# Slice sorted[:k] across k in odd_list without recomputing distances!"
  },
  {
    "id": "knn-t11-q20",
    "question": "Why shouldn't `K` be even in `GridSearchCV` for binary balanced tasks?",
    "shortAnswer": "Just wastes half your CV runtime on K=2,4,6 that risk unpredictable order-dependent 50/50 ties!",
    "explanation": "Sweep strictly `range(1, 30, 2)`.",
    "hint": "Odd candidates save half grid compute cleanly.",
    "level": "Basic",
    "codeExample": "list(range(1, 30, 2))"
  },
  {
    "id": "knn-t11-q21",
    "question": "Check: Does changing `K` modify Euclidean distances `d(q, x_i)` at all?",
    "shortAnswer": "Zero change! Distances stay 100% identical — K only decides how far down the already-sorted distance list voting continues.",
    "explanation": "Clean mental separation: Metric sorts list -> K slices top rows -> Weights sum votes.",
    "hint": "K slices top-K of same sorted list.",
    "level": "Basic",
    "codeExample": "# Metric computes sorted list; K simply slices list[:K]"
  },
  {
    "id": "knn-t11-q22",
    "question": "If K=1 gives 89% CV accuracy and K=3 gives 89% CV accuracy on a noisy medical dataset, which is safer in production?",
    "shortAnswer": "K = 3! Identical validation accuracy with 3× resilience against any single noisy clerical typo in future cohorts.",
    "explanation": "Never choose K=1 when K >= 3 ties its validation score cleanly!",
    "hint": "Tie on CV -> always step up away from brittle K=1!",
    "level": "Basic",
    "codeExample": "# K=3 beats brittle K=1 on validation ties"
  },
  {
    "id": "knn-t11-q23",
    "question": "In Sukanta Hui's Python lab check, why inspect `Train Err` alongside `Val Err` in one printout?",
    "shortAnswer": "Watching Train Error climb cleanly from 0% while Val Error dips then rises makes Overfitting vs Underfitting crystal clear visually!",
    "explanation": "Visual dual-column diagnostic check.",
    "hint": "Diverging Train/Val errors reveal regime immediately.",
    "level": "Basic",
    "codeExample": "# Compare train_err vs val_err across odd K"
  },
  {
    "id": "knn-t11-q24",
    "question": "Verify: Can a dataset have optimal `K = 1` genuinely?",
    "shortAnswer": "Yes — cleanly separated noiseless deterministic spaces (like clean chessboards, synthetic polygons, exact lookup tables) genuinely optimize at K=1!",
    "explanation": "Never rule out K=1 blindly without checking CV!",
    "hint": "Noiseless crisp intricate clusters can optimize at K=1.",
    "level": "Intermediate",
    "codeExample": "# Deterministic noiseless intricate data -> K=1 can win CV cleanly"
  },
  {
    "id": "knn-t11-q25",
    "question": "Final recap: Write down the 3 distinct K zones along any Bias–Variance plot.",
    "shortAnswer": "Zone 1 (K=1): Overfit / High Variance (0% train, noisy val); Zone 2 (Valley K*): Optimal Balanced fit; Zone 3 (Large K): Underfit / High Bias (both train & val errors high).",
    "explanation": "Mastering this U-curve unlocks every hyperparameter tradeoff across ML!",
    "hint": "Overfit (small K) -> Sweet Spot (K*) -> Underfit (large K).",
    "level": "Basic",
    "codeExample": "# Validate every candidate K on Validation curve U-valley"
  }
];

export default questions;
