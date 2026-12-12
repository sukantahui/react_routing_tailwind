/**
 * Topic 12: Numerical Exercises
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t12-q1",
    "question": "Drill 1: Find L₁, L₂, and L∞ distances between P(1, -2) and Q(4, 2).",
    "shortAnswer": "Δ = (3, 4) -> L∞ = 4, L₂ = 5, L₁ = 7.",
    "explanation": "Notice 4 <= 5 <= 7 cleanly!",
    "hint": "Check -2 to +2 gap = 4!",
    "level": "Basic",
    "codeExample": "dx, dy = 4 - 1, 2 - (-2)"
  },
  {
    "id": "knn-t12-q2",
    "question": "Drill 2: Compute 3D Euclidean distance between A(1, 0, 2) and B(3, 3, 8).",
    "shortAnswer": "Δ = (2, 3, 6) -> √(4 + 9 + 36) = √49 = 7.0!",
    "explanation": "Pythagorean quadruple (2, 3, 6, 7).",
    "hint": "Square each coordinate difference first.",
    "level": "Basic",
    "codeExample": "math.hypot(2, 3, 6)  # 7.0"
  },
  {
    "id": "knn-t12-q3",
    "question": "Drill 3: Between Q(3, 4) and A(0, 0) vs B(3, 8), which is closer under L₂ vs L₁?",
    "shortAnswer": "Q->A: L₂=5, L₁=7; Q->B: L₂=4, L₁=4. B wins strictly under both!",
    "explanation": "Horizontal/vertical point vs diagonal.",
    "hint": "B sits straight 4 units above Q.",
    "level": "Basic",
    "codeExample": "# B=(3,8) is d=4 < A=(0,0) d=5"
  },
  {
    "id": "knn-t12-q4",
    "question": "Drill 4: Compare Cosine Distance vs Euclidean between `[1, 2]` and `[3, 6]`.",
    "shortAnswer": "Cosine Distance = 0.00 (exact same direction!); Euclidean L₂ = √(2² + 4²) = √20 ≈ 4.472.",
    "explanation": "Parallel vectors share zero angle despite different lengths.",
    "hint": "[3,6] = 3 × [1,2].",
    "level": "Intermediate",
    "codeExample": "# Same direction => cosine_dist = 0; magnitude differs => L2 = 4.472"
  },
  {
    "id": "knn-t12-q5",
    "question": "Drill 5: Compute Min-Max `[0, 1]` scaled values for training feature `[20, 30, 50, 70]`.",
    "shortAnswer": "Range = 70 - 20 = 50 -> Scaled = `[0.0, 0.2, 0.6, 1.0]`.",
    "explanation": "Check: (50-20)/50 = 0.60.",
    "hint": "Subtract min=20, divide by range=50.",
    "level": "Basic",
    "codeExample": "[(x - 20) / 50 for x in (20, 30, 50, 70)]"
  },
  {
    "id": "knn-t12-q6",
    "question": "Drill 6: Using Drill 5 frozen bounds `[min=20, max=70]`, scale test value `x = 85`.",
    "shortAnswer": "(85 - 20) / 50 = 65 / 50 = 1.30.",
    "explanation": "Values outside train range legitimately exceed 1.0 under frozen scaler!",
    "hint": "Never refit scaler on test!",
    "level": "Intermediate",
    "codeExample": "(85 - 20) / 50.0  # 1.30"
  },
  {
    "id": "knn-t12-q7",
    "question": "Drill 7: Compute Z-score mean, population std, and normalized values for `[4, 6, 8, 10]`.",
    "shortAnswer": "μ = 7.0; Deviations = [-3, -1, +1, +3]; Sum sq = 20 -> σ = √(20/4) = √5 ≈ 2.236 -> Z ≈ [-1.34, -0.45, +0.45, +1.34].",
    "explanation": "Symmetric centered distribution around 0.",
    "hint": "Sklearn `ddof=0` divides by N=4.",
    "level": "Intermediate",
    "codeExample": "round(-3 / math.sqrt(5), 3)"
  },
  {
    "id": "knn-t12-q8",
    "question": "Drill 8: Given K=3 neighbor distances `[0.5, 1.0, 2.0]` with labels `[Fail, Pass, Pass]`, predict under Uniform vs `1/d` Distance-Weighted.",
    "shortAnswer": "Uniform -> Pass (2 vs 1); Distance-Weighted -> Fail has `1/0.5 = 2.0`, Pass has `1/1.0 + 1/2.0 = 1.5` -> Flips to FAIL (2.0 vs 1.5 = 57.1%)!",
    "explanation": "Classic demonstration of `1/d` overturning uniform 2–1 vote!",
    "hint": "Check `2.0 > 1.5` carefully!",
    "level": "Intermediate",
    "codeExample": "fail_p = 2.0 / (2.0 + 1.5)"
  },
  {
    "id": "knn-t12-q9",
    "question": "Drill 9: Compute `P(Pass)` exact percentage in Drill 8 under `1/d` weights.",
    "shortAnswer": "1.5 / 3.5 = 3/7 ≈ 42.86% Pass (57.14% Fail).",
    "explanation": "Both class shares sum cleanly to 100.0%.",
    "hint": "Normalize class score by total weights.",
    "level": "Intermediate",
    "codeExample": "round(1.5 / 3.5, 4)"
  },
  {
    "id": "knn-t12-q10",
    "question": "Drill 10: Query `(5, 5)` has 4 neighbors `[d=1:A, d=2:B, d=3:B, d=4:A]`. Find predictions for K=1, K=3, K=4.",
    "shortAnswer": "K=1 -> A; K=3 -> B (2 vs 1); K=4 -> TIE (2 A vs 2 B uniform; Distance-Weighted gives A = 1.25 vs B = 0.833 -> A wins!).",
    "explanation": "Tests K=1, K=3, even-K tie & 1/d tiebreak in one neat drill!",
    "hint": "Full voting sweep check.",
    "level": "Intermediate",
    "codeExample": "# A: 1 + 0.25 = 1.25 vs B: 0.5 + 0.333 = 0.833"
  },
  {
    "id": "knn-t12-q11",
    "question": "Drill 11: Compute brute-force scalar feature subtractions needed to classify 500 test queries against 20,000 training rows of 8 features.",
    "shortAnswer": "500 × 20,000 × 8 = 80,000,000 coordinate diffs!",
    "explanation": "Illustrates `O(M · N · d)` computational scaling clearly.",
    "hint": "M × N × d.",
    "level": "Basic",
    "codeExample": "500 * 20000 * 8"
  },
  {
    "id": "knn-t12-q12",
    "question": "Drill 12: Contrast Drill 11 with trained Logistic Regression inference ops on those exact same 500 test queries (`d = 8`).",
    "shortAnswer": "500 × 8 = 4,000 multiply-adds — 20,000× fewer operations than brute KNN!",
    "explanation": "Huge latency chasm on large N.",
    "hint": "M × d (independent of N!).",
    "level": "Basic",
    "codeExample": "500 * 8"
  },
  {
    "id": "knn-t12-q13",
    "question": "Drill 13: Estimate RAM needed purely for raw `float64` (8 bytes) `X_train` matrix when `N = 250,000` and `d = 40`.",
    "shortAnswer": "250,000 × 40 × 8 bytes = 80,000,000 bytes ≈ 80 MB (76.3 MiB).",
    "explanation": "Quick RAM estimation formula: `N * d * 8` bytes.",
    "hint": "1 float64 = 8 bytes.",
    "level": "Intermediate",
    "codeExample": "(250000 * 40 * 8) / (1024 ** 2)"
  },
  {
    "id": "knn-t12-q14",
    "question": "Drill 14: For `d = 8` uniform cube, calculate axis edge fraction needed to cover `f = 0.05` (5%) of volume.",
    "shortAnswer": "0.05^(1/8) ≈ 0.688 (~68.8% of each axis range!).",
    "explanation": "Shows Curse of Dimensionality setting in quickly even at d=8!",
    "hint": "f ** (1 / d).",
    "level": "Intermediate",
    "codeExample": "round(0.05 ** (1/8), 3)  # 0.688"
  },
  {
    "id": "knn-t12-q15",
    "question": "Drill 15: Find Hamming distance between `[1, 0, 1, 1, 0, 1]` and `[1, 1, 1, 0, 0, 1]`.",
    "shortAnswer": "2 mismatches (indices 1 and 3 differ).",
    "explanation": "Counts positions where discrete attributes disagree.",
    "hint": "Count `a != b` across indices.",
    "level": "Basic",
    "codeExample": "sum(a != b for a, b in zip([1,0,1,1,0,1], [1,1,1,0,0,1]))"
  },
  {
    "id": "knn-t12-q16",
    "question": "Drill 16: Verify One-Hot Euclidean distance between `'Kolkata'` `[1,0,0]` and `'Naihati'` `[0,0,1]`.",
    "shortAnswer": "√((1-0)² + (0-0)² + (0-1)²) = √2 ≈ 1.4142.",
    "explanation": "Identical spacing across any two different One-Hot categories.",
    "hint": "√2 for every distinct nominal pair.",
    "level": "Basic",
    "codeExample": "round(math.hypot(1, 0, -1), 4)"
  },
  {
    "id": "knn-t12-q17",
    "question": "Drill 17: Given Confusion Matrix for K=5 KNN: TP=36, FP=4, TN=46, FN=14. Compute Accuracy, Precision, Recall, F1.",
    "shortAnswer": "Acc = 82/100 = 82%; Prec = 36/40 = 90%; Rec = 36/50 = 72%; F1 = 2(0.9)(0.72)/1.62 = 80.0%.",
    "explanation": "Precision high (90%), Recall moderate (72%).",
    "hint": "Check F1 = 2*TP / (2*TP + FP + FN) = 72/90 = 0.80!",
    "level": "Basic",
    "codeExample": "2 * 36 / (2 * 36 + 4 + 14)"
  },
  {
    "id": "knn-t12-q18",
    "question": "Drill 18: Check Leave-One-Out 1-NN error on 4 sorted 1D points `[(1, 0), (2, 0), (4, 1), (9, 1)]`.",
    "shortAnswer": "1->nearest(2,0)✔; 2->nearest(1,0)✔; 4->nearest(2,0)❌ (d=2 < 5!); 9->nearest(4,1)✔ -> LOOCV Acc = 3/4 = 75%!",
    "explanation": "Notice self-match (`d=0`) MUST be excluded during LOOCV, exposing point 4's error cleanly!",
    "hint": "Exclude self before picking nearest peer!",
    "level": "Advanced",
    "codeExample": "# LOOCV catches genuine boundary misses hidden by d=0 self-match!"
  },
  {
    "id": "knn-t12-q19",
    "question": "Drill 19: Same 4 points `[(1, 0), (2, 0), (4, 1), (9, 1)]` — compute fake self-included 1-NN training accuracy vs honest LOOCV.",
    "shortAnswer": "Fake train acc = 4/4 = 100%; Honest LOOCV acc = 3/4 = 75%!",
    "explanation": "Demonstrates starkly why 1-NN training accuracy is always 100%.",
    "hint": "Self-match at d=0 fakes perfection.",
    "level": "Basic",
    "codeExample": "# Fake 100% vs Honest 75%!"
  },
  {
    "id": "knn-t12-q20",
    "question": "Drill 20: What happens to KNN Regressor output for query `x = 12` on `[(1, 10), (2, 20), (4, 40), (6, 60)]` at K = 2?",
    "shortAnswer": "Top 2 closest: (4, y=40) and (6, y=60) -> Average = (40 + 60) / 2 = 50.0 (fails to extrapolate linear `y=10x=120`!).",
    "explanation": "Exact numeric proof of KNN Regression's inability to extrapolate beyond seen min/max!",
    "hint": "Flat ceiling at boundary neighbor mean!",
    "level": "Intermediate",
    "codeExample": "# KNN Regressor caps at neighbor max average (50 vs linear 120)!"
  },
  {
    "id": "knn-t12-q21",
    "question": "Drill 21: Check Minkowski `p = 3` on Δ = `(2, 2)`.",
    "shortAnswer": "(2³ + 2³)^(1/3) = 16^(1/3) ≈ 2.520. Verify L∞=2 <= L₃=2.520 <= L₂=2.828 <= L₁=4!",
    "explanation": "Ordering narrows monotonically from L₁ -> L₂ -> L₃ -> L∞!",
    "hint": "Higher p pushes d_p strictly downward toward L∞!",
    "level": "Intermediate",
    "codeExample": "round((8 + 8) ** (1/3), 3)"
  },
  {
    "id": "knn-t12-q22",
    "question": "Drill 22: What happens to `1/d` weights if identical training duplicate `(d = 0)` shares labels `[1, 0]`?",
    "shortAnswer": "Exact zero-distance twins override any further neighbors, giving 50/50 split (`P=0.50`) among zero-distance clones safely without ZeroDivisionError.",
    "explanation": "Standard sklearn rule on conflicting exact matches.",
    "hint": "Infinite weights tie cleanly among d=0 subset.",
    "level": "Advanced",
    "codeExample": "# Check d==0 subset before taking 1/d"
  },
  {
    "id": "knn-t12-q23",
    "question": "Drill 23: If Gaussian RBF weight `exp(-d² / (2σ²))` runs with `σ = 1.0`, compute vote weight for `d = 0` vs `d = 2`.",
    "shortAnswer": "At d=0: `e^0 = 1.000` (finite, zero division crash!); At d=2: `e^-2 ≈ 0.135`.",
    "explanation": "Smooth bounded kernel weighting avoids infinity at d=0 cleanly!",
    "hint": "Bounded in `(0, 1]` always.",
    "level": "Intermediate",
    "codeExample": "math.exp(-(d * d) / 2.0)"
  },
  {
    "id": "knn-t12-q24",
    "question": "Drill 24: In Chandan Pukur library tracker, why check `sum(probs.values()) == 1.0` at the end of hand weighted-KNN exercises?",
    "shortAnswer": "Instant arithmetic check proving no class vote weight was dropped or mis-normalized!",
    "explanation": "Catches denominator errors immediately.",
    "hint": "Conservation check: sum == 1.000.",
    "level": "Basic",
    "codeExample": "assert abs(sum(probs.values()) - 1.0) < 1e-9"
  },
  {
    "id": "knn-t12-q25",
    "question": "Drill 25: Final module readiness check — verify `math.sqrt((3-(-1))**2 + (1-4)**2)` cleanly.",
    "shortAnswer": "√(4² + (-3)²) = √(16 + 9) = exact 5.0! You have mastered KNN calculations cleanly.",
    "explanation": "Complete readiness for Topic 13 Master Quiz!",
    "hint": "Signs, squares, roots, scaling, and voting verified.",
    "level": "Basic",
    "codeExample": "assert math.hypot(3 - (-1), 1 - 4) == 5.0"
  }
];

export default questions;
