/**
 * Topic 5: Nearest-neighbour voting
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t5-q1",
    "question": "Contrast Uniform Voting vs Distance-Weighted Voting in KNN.",
    "shortAnswer": "Uniform counts every K neighbor equally (vote=1); Distance-weighted scales each vote by `1 / d(q, x_i)`.",
    "explanation": "Distance weighting gives closer peers much stronger vote share.",
    "hint": "Equal democracy vs proximity credibility.",
    "level": "Basic",
    "codeExample": "KNeighborsClassifier(weights='distance')"
  },
  {
    "id": "knn-t5-q2",
    "question": "How does `1 / d` break even-K ties naturally?",
    "shortAnswer": "Because real continuous floating distances almost never sum identically between opposing sides.",
    "explanation": "Turns deadlocked `2 vs 2` uniform ties cleanly toward whichever side sits nearer overall.",
    "hint": "Continuous sums break integer deadlocks cleanly.",
    "level": "Basic",
    "codeExample": "# 1/0.4 + 1/0.6 = 4.17 beats 1/2.1 + 1/2.5 = 0.88!"
  },
  {
    "id": "knn-t5-q3",
    "question": "Compute exact normalized Class-1 probability when K=3 has Class 1 at d=0.5, Class 1 at d=1.0, Class 0 at d=1.0 under 1/d weights.",
    "shortAnswer": "Weights: Class 1 = 1/0.5 + 1/1.0 = 3.0; Class 0 = 1/1.0 = 1.0 -> P(1) = 3.0 / 4.0 = 0.75!",
    "explanation": "Normalize sum of class weights over total weight sum.",
    "hint": "Same 3.0 / (3.0 + 1.0) = 0.75!",
    "level": "Intermediate",
    "codeExample": "p1 = 3.0 / (3.0 + 1.0)"
  },
  {
    "id": "knn-t5-q4",
    "question": "What crash occurs if `1 / d` runs on `d = 0.0` without protection?",
    "shortAnswer": "`ZeroDivisionError`!",
    "explanation": "Fix cleanly by assigning exact-match `d==0` neighbors full certainty or adding tiny `eps = 1e-9`.",
    "hint": "Always check zero denominator!",
    "level": "Basic",
    "codeExample": "w = 1.0 / (d + 1e-9)"
  },
  {
    "id": "knn-t5-q5",
    "question": "Suppose `KNeighborsClassifier(weights='distance')` finds TWO exact training clones (`d=0`) with conflicting labels `(0, 1)`. How does sklearn behave?",
    "shortAnswer": "Handles `d == 0` gracefully by giving infinite equal share strictly to the zero-distance clones (yielding 50/50 among them), ignoring further neighbors!",
    "explanation": "Prevents crashes even on conflicting duplicates.",
    "hint": "Zero-distance clones isolate vote exclusively.",
    "level": "Advanced",
    "codeExample": "# Sklearn handles d==0 points safely without crashing"
  },
  {
    "id": "knn-t5-q6",
    "question": "When can `weights='distance'` actually perform WORSE than `weights='uniform'`?",
    "shortAnswer": "When training data contains noisy outliers right inside valid territory: a single mislabeled point at `d=0.05` (`w=20`) beats 10 clean points at `d=1.0` (`w=10`)!",
    "explanation": "Uniform averaging shields predictions from single close label errors.",
    "hint": "High sensitivity to close mislabeled points.",
    "level": "Intermediate",
    "codeExample": "# Noisy training labels favor weights='uniform'!"
  },
  {
    "id": "knn-t5-q7",
    "question": "Why do textbooks advise odd K even if `weights='distance'` is available?",
    "shortAnswer": "Default sklearn sets `weights='uniform'`, and odd K guarantees clean majority intuition by hand on exams!",
    "explanation": "Avoids unpredictable tie rules across different libraries.",
    "hint": "Safe universal habit.",
    "level": "Basic",
    "codeExample": "# Always check uniform odd K first!"
  },
  {
    "id": "knn-t5-q8",
    "question": "Write Gaussian RBF weighting formula alternative to `1 / d`.",
    "shortAnswer": "w_i = exp(-d_i² / (2 · σ²)).",
    "explanation": "Bounded cleanly in `(0, 1]` so even `d = 0` gives finite weight `1.0` with zero division bugs!",
    "hint": "Smooth bell curve decay around query.",
    "level": "Advanced",
    "codeExample": "w = math.exp(-(d * d) / (2 * sigma * sigma))"
  },
  {
    "id": "knn-t5-q9",
    "question": "In uniform voting, what `.predict_proba()` outputs are possible when K = 4?",
    "shortAnswer": "Only `[0.0, 0.25, 0.50, 0.75, 1.0]`!",
    "explanation": "Distance weighting unlocks smooth arbitrary continuous probabilities between 0 and 1.",
    "hint": "Counts / K quantization.",
    "level": "Intermediate",
    "codeExample": "# Uniform divides votes by K cleanly"
  },
  {
    "id": "knn-t5-q10",
    "question": "How does scikit-learn break exact uniform ties internally (e.g., 2 vs 2 in K=4)?",
    "shortAnswer": "Picks whichever tied class appears FIRST among the sorted training array encounters (usually lowest index / label order depending on neighbor order) — arbitrary and best avoided!",
    "explanation": "Why relying on uniform ties is bad engineering.",
    "hint": "Order-dependent tie break = fragile!",
    "level": "Intermediate",
    "codeExample": "# Never leave production binary classifier prone to even ties"
  },
  {
    "id": "knn-t5-q11",
    "question": "Can custom distance weights scale KNN Regression too?",
    "shortAnswer": "Yes! Weighted average `sum(w_i * y_i) / sum(w_i)` interpolates house prices smoothly toward closest block comps!",
    "explanation": "Produces much smoother regression surfaces than flat uniform box steps.",
    "hint": "Weighted mean beats boxy staircase.",
    "level": "Intermediate",
    "codeExample": "# y_hat = sum(w_i * y_i) / sum(w_i)"
  },
  {
    "id": "knn-t5-q12",
    "question": "Compare K=9 Uniform vs K=9 Distance-Weighted if query sits tightly beside 3 clean core points while 6 far edge points belong to opposite class.",
    "shortAnswer": "Uniform flips WRONG (`6 vs 3`); Distance-Weighted resists far intruders because their tiny `1/d` weights sum below the 3 close core weights!",
    "explanation": "Distance weighting actively guards against picking oversized K!",
    "hint": "Softens over-smoothing risk cleanly.",
    "level": "Intermediate",
    "codeExample": "# Distance weights neutralize far boundary bleed"
  },
  {
    "id": "knn-t5-q13",
    "question": "Check arithmetic: K=4, neighbor distances all tie equally `[1.0, 1.0, 1.0, 1.0]` with labels `[A, A, B, B]`. Does `1/d` break this geometric symmetry tie?",
    "shortAnswer": "NO! Because all 4 weights equal `1/1 = 1.0`, sums remain `2.0 vs 2.0`!",
    "explanation": "Geometric tie requires shrinking K by 1 or inspecting tie policy.",
    "hint": "Equal distances tie even under 1/d!",
    "level": "Intermediate",
    "codeExample": "# Symmetry check: equal d implies equal 1/d weights"
  },
  {
    "id": "knn-t5-q14",
    "question": "What if someone proposes `1 / d^2` (inverse squared distance) voting?",
    "shortAnswer": "Decays influence even faster than `1/d` (like gravity/light intensity), magnifying the closest single neighbor strongly.",
    "explanation": "Behaves slightly closer toward 1-NN.",
    "hint": "Sharper decay than 1/d.",
    "level": "Intermediate",
    "codeExample": "w = 1.0 / (d * d + 1e-9)"
  },
  {
    "id": "knn-t5-q15",
    "question": "How does weighted voting relate to KDE (Kernel Density Estimation) or Parzen Windows?",
    "shortAnswer": "Gaussian-weighted KNN acts like an adaptive-radius Parzen Window kernel estimator!",
    "explanation": "Beautiful theoretical bridge between density estimation and classification.",
    "hint": "Adaptive local kernel smoothing.",
    "level": "Advanced",
    "codeExample": "# Adaptive neighborhood density ratio"
  },
  {
    "id": "knn-t5-q16",
    "question": "Verify: With `weights='distance'`, do the weights of K neighbors sum to 1 before prediction?",
    "shortAnswer": "Raw weights `1/d` do NOT sum to 1 (`e.g. 5.0 + 1.0 = 6.0`); you divide each class score by total `6.0` strictly when outputting normalized probabilities!",
    "explanation": "Raw scores find argmax identically; normalize for `.predict_proba()`.",
    "hint": "Normalize by total_weight for probability.",
    "level": "Basic",
    "codeExample": "probs = {c: s / total_w for c, s in scores.items()}"
  },
  {
    "id": "knn-t5-q17",
    "question": "In Chandan Pukur library tracker: if K=3 retrieves 2 classmates from 2024 at d=3.0 and 1 classmate from this week's identical mock test at d=0.1, which mode predicts better?",
    "shortAnswer": "Distance weighting (`1/0.1 = 10` vs `2 * 1/3 = 0.67`) trusts the near-identical learner decisively.",
    "explanation": "Near-exact match outshines distant comparisons.",
    "hint": "Proximity confidence dominates.",
    "level": "Basic",
    "codeExample": "# 10.0 vs 0.67 strongly favors d=0.1 match"
  },
  {
    "id": "knn-t5-q18",
    "question": "Does changing `weights` alter WHICH K neighbors get selected?",
    "shortAnswer": "NO! Neighbor retrieval depends strictly on distance metric + K; `weights` ONLY alters how those same K selected neighbors vote!",
    "explanation": "Clear separation between retrieval step and aggregation step.",
    "hint": "Selection stays identical; voting weights change!",
    "level": "Intermediate",
    "codeExample": "# Top-K indices depend only on distance metric & K"
  },
  {
    "id": "knn-t5-q19",
    "question": "Can weighted KNN mitigate mild class imbalance?",
    "shortAnswer": "Helps slightly when minority cluster sits dense near query, though severe 99:1 skew still requires proper sampling/thresholding.",
    "explanation": "Don't rely purely on `1/d` to fix extreme 1% fraud imbalance.",
    "hint": "Helpful minor aid, not a full imbalance cure.",
    "level": "Intermediate",
    "codeExample": "# Combine distance weights with balanced sampling/metrics"
  },
  {
    "id": "knn-t5-q20",
    "question": "Write clean Python helper implementing tie-safe Distance-Weighted voting for K tuples `(dist, label)`.",
    "shortAnswer": "Scan for `d==0`; else sum `1.0 / (d + 1e-9)` into `scores[lbl]` dict and return max key + normalized dict.",
    "explanation": "Clean, concise, and crash-proof.",
    "hint": "Handles both `d=0` and arbitrary K classes.",
    "level": "Intermediate",
    "codeExample": "for d, l in top_k: scores[l] = scores.get(l, 0.0) + 1.0 / (d + 1e-9)"
  },
  {
    "id": "knn-t5-q21",
    "question": "Verify sanity: What happens if all K neighbors belong to the SAME single class `Pass`?",
    "shortAnswer": "Both Uniform and Distance-Weighted output `Pass` with probability `1.00` (100% unanimous).",
    "explanation": "Unanimous agreement overrides weighting difference completely.",
    "hint": "100% unanimous consensus.",
    "level": "Basic",
    "codeExample": "# Unanimous neighborhood => 1.00 probability regardless of weights"
  },
  {
    "id": "knn-t5-q22",
    "question": "In 3-class `[Apple, Orange, Mango]` at K=5 with counts `[2, 2, 1]`, why prefer distance weighting over uniform order tie-break?",
    "shortAnswer": "Resolves `[2, 2]` ties meaningfully using exact proximity rather than accidental row ordering.",
    "explanation": "Removes arbitrary bias.",
    "hint": "Geometry beats arbitrary row order.",
    "level": "Basic",
    "codeExample": "# Distance breaks [2,2,1] multiclass ties cleanly"
  },
  {
    "id": "knn-t5-q23",
    "question": "Check: What threshold τ converts uniform K=5 `.predict_proba()[:, 1]` into standard majority vote?",
    "shortAnswer": "τ = 0.50 (3/5=0.60 >= 0.50 -> 1; 2/5=0.40 < 0.50 -> 0).",
    "explanation": "Notice you can ALSO tune custom threshold τ = 0.25 on KNN probabilities (needs >= 2/5 votes at K=5) for medical Recall!",
    "hint": "KNN supports custom probability thresholding too!",
    "level": "Intermediate",
    "codeExample": "p_pos = scores.get(1, 0) / total_w; pred = int(p_pos >= 0.30)"
  },
  {
    "id": "knn-t5-q24",
    "question": "Why shouldn't inverse-distance weighting be evaluated purely by looking at `K=1`?",
    "shortAnswer": "Because with `K = 1`, there is only ONE voter — `weights='uniform'` and `weights='distance'` give 100% identical outputs (`1.0 / 1.0 = 100%`)!",
    "explanation": "Weighting needs `K >= 2` to make any difference at all!",
    "hint": "1 voter takes 100% vote share always.",
    "level": "Basic",
    "codeExample": "# For K == 1, uniform == distance always!"
  },
  {
    "id": "knn-t5-q25",
    "question": "Final recap: State the single check you must code when using `1 / d` in pure Python.",
    "shortAnswer": "Handle `d == 0.0` explicitly (either return exact-match vote immediately or add tiny epsilon `1e-9`) so identical queries never raise `ZeroDivisionError`.",
    "explanation": "Defensive engineering prevents live crashes.",
    "hint": "Guard `d == 0` always!",
    "level": "Basic",
    "codeExample": "# if d == 0.0: return immediate_label"
  }
];

export default questions;
