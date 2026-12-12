/**
 * Topic 9: Worked Example 1: Fruit classification
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t9-q1",
    "question": "Can standard KNN classify 3 fruits (Apple, Orange, Mango) directly in one model?",
    "shortAnswer": "Yes — KNN handles multiclass targets natively through K-neighbor mode voting without OvR decomposition.",
    "explanation": "Simply tally votes per label in `N_K(q)`.",
    "hint": "Native multiclass algorithm!",
    "level": "Basic",
    "codeExample": "# Mode of top-K neighbor labels"
  },
  {
    "id": "knn-t9-q2",
    "question": "In our 6-fruit table (`Weight 120–170g`, `Sweetness 3.5–9.0`), why does unscaled Euclidean undervalue sweetness?",
    "shortAnswer": "Weight range is 50 (squared up to 2,500) whereas Sweetness range is 5.5 (squared max 30.25) — nearly 80× weight variance dominance!",
    "explanation": "Scaling balances grams against 1–10 taste scores cleanly.",
    "hint": "Unequal numerical spans warp distance.",
    "level": "Basic",
    "codeExample": "# Range 50^2 (2500) vs 5.5^2 (30.25)"
  },
  {
    "id": "knn-t9-q3",
    "question": "Compute scaled Min-Max values for Query `(148g, 8.0)` using bounds `[120, 170]` and `[3.5, 9.0]`.",
    "shortAnswer": "w_s = (148-120)/50 = 0.560; s_s = (8.0-3.5)/5.5 = 0.818.",
    "explanation": "Matches table entry directly.",
    "hint": "Divide offset by column range.",
    "level": "Basic",
    "codeExample": "q_scaled = ((148 - 120) / 50.0, (8.0 - 3.5) / 5.5)"
  },
  {
    "id": "knn-t9-q4",
    "question": "List top-3 scaled nearest neighbors for `(148g, 8.0)` and resulting vote.",
    "shortAnswer": "#1 F1 Apple (0.186), #2 F2 Apple (0.449), #3 F6 Mango (0.495) -> Votes: Apple=2, Mango=1 -> Predict Apple.",
    "explanation": "Clear 2–1 majority.",
    "hint": "Compare scaled distances ascending.",
    "level": "Basic",
    "codeExample": "# Top 3: F1(Apple), F2(Apple), F6(Mango)"
  },
  {
    "id": "knn-t9-q5",
    "question": "What happens at K = 5 for `(148g, 8.0)` in the same 6-fruit table?",
    "shortAnswer": "Top 5: F1(Apple), F2(Apple), F6(Mango), F5(Mango), F3(Orange) -> [2 Apple, 2 Mango, 1 Orange] -> 2-2 TIE!",
    "explanation": "Real example where K=5 on 3 classes creates a 2–2–1 tie requiring `1/d` distance weighting (Apple wins: `1/0.186 + 1/0.449 = 7.60` vs Mango `3.78`)!",
    "hint": "Multi-class ties can occur at odd K!",
    "level": "Intermediate",
    "codeExample": "# K=5 gives 2 Apple vs 2 Mango -> Distance weights pick Apple cleanly (7.60 vs 3.78)!"
  },
  {
    "id": "knn-t9-q6",
    "question": "Why did unscaled KNN classify sweet `(138g, 8.8)` as sour Orange F4 `(140g, 3.5)`?",
    "shortAnswer": "Because `√((140-138)² + (3.5-8.8)²) = 5.66` beat `√((125-138)² + (9.0-8.8)²) = 13.00` strictly due to gram weight!",
    "explanation": "Scaling flips prediction immediately back to Mango!",
    "hint": "Text-book proof of scaling necessity.",
    "level": "Intermediate",
    "codeExample": "# Unscaled ignores 5.3-unit sweetness cliff!"
  },
  {
    "id": "knn-t9-q7",
    "question": "What happens if someone uses `StandardScaler` instead of `MinMaxScaler` on F1..F6?",
    "shortAnswer": "Very similar fairness! Mean Weight = 139.2g (std ≈ 17.2g); Mean Sweetness = 6.67 (std ≈ 2.13). Both equalize spans nicely around σ=1.",
    "explanation": "Compare both cleanly inside script!",
    "hint": "Z-score also removes gram dominance cleanly.",
    "level": "Intermediate",
    "codeExample": "# Both MinMax & Z-score cure gram dominance cleanly"
  },
  {
    "id": "knn-t9-q8",
    "question": "When grading fruit freshness using binary tags (`Fresh=0, Overripe=1`), can Euclidean combine numeric Weight + binary Ripe tag?",
    "shortAnswer": "Yes once scaled cleanly (`MinMax [0, 1]` numeric aligns naturally alongside `0/1` binary tags!).",
    "explanation": "Or check Manhattan `p=1` across mixed `[0, 1]` spaces.",
    "hint": "MinMax numeric aligns nicely with 0/1 flags.",
    "level": "Intermediate",
    "codeExample": "# MinMax [0,1] pairs harmoniously with 0/1 flags"
  },
  {
    "id": "knn-t9-q9",
    "question": "What if a massive 450g Jackfruit arrives at `(450g, 8.5)` into our scaled Apple/Orange/Mango classifier?",
    "shortAnswer": "Scaled Weight becomes `(450-120)/50 = 6.60`, pushing distance > 5.6 away from EVERY known fruit — warning the grader it's an out-of-distribution anomaly!",
    "explanation": "KNN naturally flags unusually distant objects if you inspect `.kneighbors()` minimum distance.",
    "hint": "Check min distance > 1.5 -> 'Unknown / Outlier Fruit'!",
    "level": "Advanced",
    "codeExample": "# Reject/flag unknown species when min_dist exceeds 1.5!"
  },
  {
    "id": "knn-t9-q10",
    "question": "Why shouldn't Query's weight `450g` update `max_weight` during scaling?",
    "shortAnswer": "Refitting scaler per query shifts historical training points unevenly and leaks query scale into future thresholds!",
    "explanation": "Keep `min=120, max=170` frozen from training batch F1..F6.",
    "hint": "Never refit scaler on test queries.",
    "level": "Basic",
    "codeExample": "# Freeze bounds [120, 170] strictly from training set"
  },
  {
    "id": "knn-t9-q11",
    "question": "Could you drop `Sweetness` completely and predict using Weight alone here?",
    "shortAnswer": "Notice Apple (150–170g), Orange (130–140g), Mango (120–125g) happen to separate cleanly by weight on these 6 tiny samples — yet an overlapping 135g green apple vs orange would collide completely without Sweetness!",
    "explanation": "Never prune an orthogonal informative cue like Sweetness just because 6 clean rows didn't overlap yet!",
    "hint": "Keep informative independent features.",
    "level": "Intermediate",
    "codeExample": "# Keep Weight + Sweetness; real orchards overlap heavily in weight!"
  },
  {
    "id": "knn-t9-q12",
    "question": "Check Manhattan L₁ vs Euclidean L₂ on scaled `(148g, 8.0)`: does winner change?",
    "shortAnswer": "F1 Apple `0.04+0.182=0.222`; F2 Apple `0.44+0.091=0.531`; F6 Mango `0.46+0.182=0.642` -> still F1, F2, F6 -> Apple wins!",
    "explanation": "Consistent cluster stability across L₁ and L₂ confirms robust classification.",
    "hint": "Robust cluster agrees across both metrics.",
    "level": "Intermediate",
    "codeExample": "# Top 3 identical under scaled L1 & L2!"
  },
  {
    "id": "knn-t9-q13",
    "question": "What if fruit label strings (`'Apple'`, `'Orange'`, `'Mango'`) sit in column `y`? Need manual One-Hot on target `y`?",
    "shortAnswer": "NO! Scikit-learn `KNeighborsClassifier` accepts string targets directly for single-label classification without encoding `y`!",
    "explanation": "Only numeric features `X` need One-Hot / Scaling.",
    "hint": "Sklearn supports string class targets cleanly!",
    "level": "Basic",
    "codeExample": "knn.fit(X_scaled, ['Apple', 'Apple', 'Orange', 'Mango'])"
  },
  {
    "id": "knn-t9-q14",
    "question": "How do `.predict_proba()` columns align for `['Apple', 'Orange', 'Mango']`?",
    "shortAnswer": "Sorted alphabetically cleanly as `['Apple', 'Mango', 'Orange']` inside `knn.classes_`!",
    "explanation": "Always verify alphabetical ordering (`Mango` before `Orange`!) when slicing probability arrays.",
    "hint": "'M' comes before 'O' alphabetically!",
    "level": "Intermediate",
    "codeExample": "# knn.classes_ => ['Apple', 'Mango', 'Orange']"
  },
  {
    "id": "knn-t9-q15",
    "question": "Suppose K = 3 produces `[2 Apple, 1 Mango]` votes. What probability array does uniform `.predict_proba()` return?",
    "shortAnswer": "`[0.6667, 0.3333, 0.0000]` matching `['Apple', 'Mango', 'Orange']`!",
    "explanation": "2/3 = 0.667, 1/3 = 0.333, 0/3 = 0.000.",
    "hint": "Check classes_ alphabetical order carefully!",
    "level": "Basic",
    "codeExample": "# Apple=2/3, Mango=1/3, Orange=0/3"
  },
  {
    "id": "knn-t9-q16",
    "question": "What if two training records share exact duplicate coordinates `(150g, 7.0)` — one labeled Apple and one Orange (noisy scanner)?",
    "shortAnswer": "Both enter top-K cleanly at equal distance; uniform K=3 lets the 3rd neighbor break the tie!",
    "explanation": "Clean data auditing resolves label noise before production.",
    "hint": "Deduplicate conflicting scanner errors.",
    "level": "Basic",
    "codeExample": "# Audit conflicting identical records"
  },
  {
    "id": "knn-t9-q17",
    "question": "Why might K = 7 fail completely on our 6-sample fruit dataset?",
    "shortAnswer": "`n_neighbors = 7 > n_samples = 6` raises `ValueError: Expected n_neighbors <= n_samples_fit`!",
    "explanation": "K can NEVER exceed total training instances N!",
    "hint": "Physical hard limit: 1 <= K <= N.",
    "level": "Basic",
    "codeExample": "assert k <= len(train_data), 'K cannot exceed training row count N!'"
  },
  {
    "id": "knn-t9-q18",
    "question": "Verify manual calculation: Scaled distance from `(0.560, 0.818)` to F3 Orange `(0.200, 0.091)`.",
    "shortAnswer": "√(0.360² + 0.727²) = √(0.1296 + 0.5285) = √0.6581 ≈ 0.811.",
    "explanation": "Confirms exact table entry.",
    "hint": "Check arithmetic step by step.",
    "level": "Basic",
    "codeExample": "round(math.hypot(0.560 - 0.200, 0.818 - 0.091), 3)"
  },
  {
    "id": "knn-t9-q19",
    "question": "Compare K=1 vs K=3 for `(148g, 8.0)`: do predictions agree?",
    "shortAnswer": "Yes — #1 closest F1 is Apple (0.186), and K=3 votes 2 Apple vs 1 Mango -> both agree on Apple.",
    "explanation": "High local consensus near clear cluster core.",
    "hint": "Both predict Apple.",
    "level": "Basic",
    "codeExample": "# K=1 -> F1(Apple) | K=3 -> 2 Apple, 1 Mango"
  },
  {
    "id": "knn-t9-q20",
    "question": "If Ichapur market adds `Color = ['Red', 'Orange', 'Yellow']`, how should Color enter KNN?",
    "shortAnswer": "One-Hot encode into 3 binary columns `[is_Red, is_Orange, is_Yellow]` alongside scaled Weight and Sweetness.",
    "explanation": "Avoid arbitrary `Red=0, Orange=1, Yellow=2` integer order!",
    "hint": "One-Hot prevents false ordering between colors.",
    "level": "Basic",
    "codeExample": "# [1,0,0], [0,1,0], [0,0,1] for nominal Color strings"
  },
  {
    "id": "knn-t9-q21",
    "question": "Check: Why would adding `Is_Yellow=1` make `Mango` stand even further cleanly from `Apple`?",
    "shortAnswer": "Adds orthogonal `√2 ≈ 1.414` separation across color mismatch while keeping same-color matches at `0` color gap!",
    "explanation": "Clean domain signals sharpen cluster boundaries naturally.",
    "hint": "Domain features boost class margin cleanly.",
    "level": "Intermediate",
    "codeExample": "# Color + Weight + Sweetness separates fruits sharply"
  },
  {
    "id": "knn-t9-q22",
    "question": "If we used Cosine Similarity on `[Weight, Sweetness]` unscaled, why might `[160g, 8.0]` match `[120g, 6.0]` identically?",
    "shortAnswer": "Because `[160, 8]` = `1.333 × [120, 6]` sits on the EXACT same ray from origin -> Cosine angle 0°!",
    "explanation": "Shows again why magnitude-sensitive attributes must use Euclidean/Manhattan after scaling, NOT Cosine.",
    "hint": "Proportional pairs share zero Cosine angle!",
    "level": "Intermediate",
    "codeExample": "# [160, 8] & [120, 6] are scalar multiples -> angle = 0!"
  },
  {
    "id": "knn-t9-q23",
    "question": "What metric could compare accuracy across 3 fruit classes fairly if Oranges were rare in the orchard?",
    "shortAnswer": "Macro-F1 across all 3 classes + full 3×3 Confusion Matrix.",
    "explanation": "Ensures rare fruit class precision/recall stay visible.",
    "hint": "Check per-class F1, not overall accuracy alone.",
    "level": "Basic",
    "codeExample": "# Macro-F1 weights Apple, Orange, Mango equally"
  },
  {
    "id": "knn-t9-q24",
    "question": "Verify: Under `1/d` weighted K=3 for `(148g, 8.0)`, compute exact Apple vs Mango scores (`d_F1=0.186, d_F2=0.449, d_F6=0.495`).",
    "shortAnswer": "Apple = 1/0.186 + 1/0.449 = 5.376 + 2.227 = 7.603; Mango = 1/0.495 = 2.020 -> Apple wins 79.0% vs 21.0%!",
    "explanation": "Closer #1 Apple elevates confidence from 66.7% uniform to 79.0% weighted.",
    "hint": "1/d rewards tighter match F1 strongly.",
    "level": "Intermediate",
    "codeExample": "# 7.603 / (7.603 + 2.020) = 0.790"
  },
  {
    "id": "knn-t9-q25",
    "question": "Final takeaway from Worked Example 1: Why does Min-Max scaling transform fruit sorting so cleanly?",
    "shortAnswer": "Restores equal comparison footing between heavy numeric grams (120–170) and compact 1–10 taste scores so neither dimension silences the other.",
    "explanation": "Classic practical demonstration of feature scale balance.",
    "hint": "Scale mismatch fixed -> accurate multiclass neighbors.",
    "level": "Basic",
    "codeExample": "# Scaled (Weight, Sweetness) unlocks crisp separation"
  }
];

export default questions;
