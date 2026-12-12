/**
 * Topic 10: Worked Example 2: Student classification
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "knn-t10-q1",
    "question": "Verify cohort mean and std of Study Hours `[2.0, 3.5, 5.5, 6.5, 7.5]` by hand.",
    "shortAnswer": "Mean = 25.0 / 5 = 5.0 hrs; Deviations = [-3, -1.5, +0.5, +1.5, +2.5]; Sum squares = 9 + 2.25 + 0.25 + 2.25 + 6.25 = 20.0 -> σ = √(20/5) = 2.00 hrs!",
    "explanation": "Clean integer std makes hand calculations effortless.",
    "hint": "Sum squares divided by N=5 equals exact 4.0.",
    "level": "Basic",
    "codeExample": "# sigma_hrs = math.sqrt(20.0 / 5) = 2.00"
  },
  {
    "id": "knn-t10-q2",
    "question": "Compute Z-score coordinates for Tuhina `(5.5 hrs, 80%)` (`μ_att=75.4, σ_att=13.57`).",
    "shortAnswer": "z_h = (5.5 - 5.0)/2.0 = +0.250; z_a = (80 - 75.4)/13.57 ≈ +0.339.",
    "explanation": "Slightly above batch average along both axes.",
    "hint": "Positive Z means above cohort average.",
    "level": "Basic",
    "codeExample": "((5.5 - 5.0) / 2.0, (80 - 75.4) / 13.57)"
  },
  {
    "id": "knn-t10-q3",
    "question": "Compute Z-score coordinates for Query `(4.8 hrs, 74%)`.",
    "shortAnswer": "z_h = (4.8 - 5.0)/2.0 = -0.100; z_a = (74 - 75.4)/13.57 ≈ -0.103.",
    "explanation": "Sits right near batch center `(-0.10, -0.10)`.",
    "hint": "Matches table calculation.",
    "level": "Basic",
    "codeExample": "# (-0.100, -0.103)"
  },
  {
    "id": "knn-t10-q4",
    "question": "List top-3 Z-score neighbors and votes for Query `(4.8 hrs, 74%)`.",
    "shortAnswer": "#1 Tuhina Safe (0.565), #2 Debangshu At-Risk (0.931), #3 Abhronila Safe (1.175) -> Safe wins 2–1 (66.7%).",
    "explanation": "Shows clear proximity dominance by Tuhina.",
    "hint": "3 closest peers -> 2 Safe, 1 At-Risk.",
    "level": "Intermediate",
    "codeExample": "# Tuhina (0.565), Debangshu (0.931), Abhronila (1.175)"
  },
  {
    "id": "knn-t10-q5",
    "question": "What unscaled trap occurs for student `(7.5 hrs, 66%)` (studies hard yet missed classes)?",
    "shortAnswer": "Unscaled distance to Debangshu `(3.5 hrs, 65%)` = √(4² + 1²) = 4.12 vs Mahima `(7.5 hrs, 92%)` = 26.0 -> raw % makes 1% attendance overwhelm a 4-hour daily study gap!",
    "explanation": "Standardizing scales 4 hrs (2.0 SD) vs 26% (1.9 SD) fairly!",
    "hint": "Unscaled % overrides large hour differences.",
    "level": "Intermediate",
    "codeExample": "# Always standardize Hours vs Attendance %!"
  },
  {
    "id": "knn-t10-q6",
    "question": "Compare K=1 vs K=3 vs K=5 on Query `(4.8, 74%)`.",
    "shortAnswer": "K=1: Safe (Tuhina); K=3: Safe (2 vs 1); K=5: Safe (3 vs 2). Here all odd K agree on Safe, though confidence margins vary (100% vs 66.7% vs 60%).",
    "explanation": "Shows probability shifts cleanly as K expands.",
    "hint": "K=1 sharp; K=5 collapses to global ratio.",
    "level": "Basic",
    "codeExample": "# K=1 -> 1.0 | K=3 -> 0.67 | K=5 -> 0.60"
  },
  {
    "id": "knn-t10-q7",
    "question": "Evaluate Distance-Weighted (`1/d`) probability for Query `(4.8, 74%)` at K=3 (`d_T=0.565, d_D=0.931, d_A=1.175`).",
    "shortAnswer": "Safe = 1/0.565 + 1/1.175 = 1.770 + 0.851 = 2.621; At-Risk = 1/0.931 = 1.074 -> P(Safe) = 2.621 / 3.695 ≈ 70.9%!",
    "explanation": "Closer #1 Tuhina lifts Safe confidence slightly from 66.7% uniform to 70.9% weighted.",
    "hint": "1/d rewards tighter match Tuhina.",
    "level": "Intermediate",
    "codeExample": "2.621 / (2.621 + 1.074)"
  },
  {
    "id": "knn-t10-q8",
    "question": "What happens to Query `(4.0 hrs, 70%)` (`z = -0.50, -0.40`)?",
    "shortAnswer": "Distances: Debangshu `√(0.25² + 0.37²) = 0.447` (At-Risk) moves to #1 ahead of Tuhina `√(0.75² + 0.74²) = 1.054` (Safe) — K=1 flips immediately to At-Risk while K=3 checks #3!",
    "explanation": "Demonstrates exact boundary crossover cleanly.",
    "hint": "Boundary crosses smoothly near ~4.3 hrs.",
    "level": "Intermediate",
    "codeExample": "# Below ~4.4 hrs shifts closest twin to Debangshu"
  },
  {
    "id": "knn-t10-q9",
    "question": "If a student actually scores `(5.0 hrs, 75.4%)`, what is their Z-score coordinate and why?",
    "shortAnswer": "`(0.000, 0.000)` — sits directly at cohort centroid origin!",
    "explanation": "Mean value always maps cleanly to zero under StandardScaler.",
    "hint": "Zero Z = average learner.",
    "level": "Basic",
    "codeExample": "# Mean maps cleanly to (0, 0)"
  },
  {
    "id": "knn-t10-q10",
    "question": "Check: Can KNN predict `(9.0 hrs, 98%)` cleanly even though it lies outside training bounds `[2.0..7.5]`?",
    "shortAnswer": "YES! Unlike linear extrapolation blowing past 1.0, Mahima `(7.5, 92%)` remains #1 neighbor smoothly predicting `Safe (100%)`!",
    "explanation": "Bounded saturated neighborhood behavior at distribution edges.",
    "hint": "Extreme positives match nearest extreme safe neighbor.",
    "level": "Intermediate",
    "codeExample": "# Far positive queries inherit safe boundary class safely"
  },
  {
    "id": "knn-t10-q11",
    "question": "Wait — check the flip side! What if predicting numeric Exam Score (`KNeighborsRegressor`) for `(9.5 hrs, 99%)` vs Linear Regression?",
    "shortAnswer": "Aha! `KNeighborsRegressor` CANNOT extrapolate above max observed training score (e.g., if max stored score is 91, KNN caps flat at <=91 whereas Linear Regression predicts 98)!",
    "explanation": "Famous distinction: KNN Classification handles edge domains cleanly, whereas KNN Regression cannot extrapolate linearly past training max!",
    "hint": "KNN Regressor caps within `[min_y, max_y]`!",
    "level": "Advanced",
    "codeExample": "# KNN Regressor cannot extrapolate past seen max(y)!"
  },
  {
    "id": "knn-t10-q12",
    "question": "How does `Sukanta Hui` use `.kneighbors()` practically during Barrackpore parent-teacher meetings?",
    "shortAnswer": "Displays top-3 matched alumni twins alongside exact historical pass rate rather than an opaque numerical formula.",
    "explanation": "Humanizes ML advice constructively.",
    "hint": "Peer analogy motivates practical habit adjustments.",
    "level": "Basic",
    "codeExample": "# Match closest peer twins cleanly"
  },
  {
    "id": "knn-t10-q13",
    "question": "Should `Student_Name` or `Roll_No` enter our distance matrix?",
    "shortAnswer": "NEVER! Drop identifiers strictly before computing Z-scores or Euclidean sums.",
    "explanation": "Names/Roll IDs add zero predictive value and break generalization.",
    "hint": "Drop IDs & Names always.",
    "level": "Basic",
    "codeExample": "# Features strictly measurable habits only"
  },
  {
    "id": "knn-t10-q14",
    "question": "Check: What if a third feature `Completed_Labs_Count (0..12)` joins Hours & Attendance?",
    "shortAnswer": "Simply compute `(μ_labs, σ_labs)` on training rows and include `(z_l - q_zl)²` inside 3D √(Δh² + Δa² + Δl²).",
    "explanation": "Scales cleanly to 3D Euclidean distances.",
    "hint": "Add third standardized squared delta inside √.",
    "level": "Basic",
    "codeExample": "math.hypot(zh - qzh, za - qza, zl - qzl)"
  },
  {
    "id": "knn-t10-q15",
    "question": "Compare `StandardScaler` (`ddof=0` sklearn default) vs `pandas .std()` (`ddof=1` Bessel sample std) on N=5.",
    "shortAnswer": "Divide by N=5 gives σ=2.00; divide by N-1=4 gives s=2.236 — uniform division across ALL columns matters far less than keeping the SAME formula between train and test!",
    "explanation": "Know sklearn uses `ddof=0` cleanly.",
    "hint": "Consistency between train & query is all that matters!",
    "level": "Advanced",
    "codeExample": "# Sklearn StandardScaler uses population std (ddof=0)"
  },
  {
    "id": "knn-t10-q16",
    "question": "If 2 students in training set are twin siblings with identical `(6.5 hrs, 85%)` and both passed, what happens when Query `(6.5, 85%)` arrives?",
    "shortAnswer": "Both twin records sit at `d = 0.0`, dominating K=3 voting 2–1 or `1/d` cleanly -> 100% Safe.",
    "explanation": "Density reinforces confidence cleanly.",
    "hint": "Cluster density strengthens vote share.",
    "level": "Basic",
    "codeExample": "# Co-located valid matches reinforce consensus"
  },
  {
    "id": "knn-t10-q17",
    "question": "Can `Binary Target At-Risk` be predicted cleanly with threshold τ = 0.30 instead of 0.50 in K=5 KNN?",
    "shortAnswer": "Yes! Even if `2 out of 5` neighbors are At-Risk (`P(At-Risk) = 0.40 >= 0.30`), flag student early for extra practice!",
    "explanation": "Combines KNN vote fractions with Recall-oriented risk thresholding cleanly.",
    "hint": "Threshold 0.30 on `.predict_proba()` catches early warning signs.",
    "level": "Intermediate",
    "codeExample": "if p_risk >= 0.30: schedule_clinic()"
  },
  {
    "id": "knn-t10-q18",
    "question": "What if Attendance was recorded as string `'80%'` in CSV?",
    "shortAnswer": "Must strip `'%'` and cast `float('80')` cleanly during preprocessing before StandardScaler!",
    "explanation": "String floats throw TypeError on subtraction otherwise.",
    "hint": "Clean `'%'` symbols during ETL preprocessing.",
    "level": "Basic",
    "codeExample": "att = float(raw.replace('%', '').strip())"
  },
  {
    "id": "knn-t10-q19",
    "question": "Compute exact distance from Query `(-0.100, -0.103)` to Swadeep `(-1.500, -1.500)`.",
    "shortAnswer": "√((-1.400)² + (-1.397)²) = √(1.960 + 1.952) ≈ 1.978 SD.",
    "explanation": "Notice Swadeep is far (~2 SD diagonal away), sitting #5 farthest!",
    "hint": "Verifies Swadeep drops cleanly out of top-3.",
    "level": "Basic",
    "codeExample": "round(math.hypot(-1.5 + 0.1, -1.5 + 0.103), 3)"
  },
  {
    "id": "knn-t10-q20",
    "question": "Why test Stratified 3-Fold CV rather than training-set verification even on small student cohorts?",
    "shortAnswer": "Because evaluating on held-out learners tests genuine generalization rather than self-lookup.",
    "explanation": "Always validate out-of-sample.",
    "hint": "Never skip held-out validation.",
    "level": "Basic",
    "codeExample": "# Validate on unseen splits"
  },
  {
    "id": "knn-t10-q21",
    "question": "Check: What if a student studies 0 hours yet gets 100% attendance? Where does KNN place them relative to our 5 points?",
    "shortAnswer": "z_h = -2.50, z_a = +1.81 — sparse isolated corner far from everyone (`d > 2.4`), where K=3 averages distant points cautiously.",
    "explanation": "Spotting sparse edge distance warns advisors that this combination has no historical twin!",
    "hint": "Large nearest-neighbor distance signals unfamiliar profile!",
    "level": "Intermediate",
    "codeExample": "# Check min distance > 2.0 SD -> 'Unusual Combination'"
  },
  {
    "id": "knn-t10-q22",
    "question": "Compare memory footprint: storing 5,000 Barrackpore historical student vectors in KNN vs Logistic Regression's 3 floats.",
    "shortAnswer": "KNN stores 5,000×2 = 10,000 floats (~80 KB, still effortless for web apps!) while Logistic Regression stores 3 floats (~24 bytes).",
    "explanation": "At 5,000 rows, KNN remains fast & cheap — only millions of rows force Eager switch.",
    "hint": "Evaluate N realistically before rejecting KNN!",
    "level": "Basic",
    "codeExample": "# 5k rows x 2 dims fits easily in L1/L2 CPU cache!"
  },
  {
    "id": "knn-t10-q23",
    "question": "Verify: Why shouldn't `Final_Exam_Marks` enter training features predicting `Pass / Fail`?",
    "shortAnswer": "Classic Data Leakage! Final exam marks directly reveal ground truth post-outcome instead of early study predictors.",
    "explanation": "Include strictly pre-midterm indicators (`Hours`, `Attendance`, `Mock_1`).",
    "hint": "Exclude post-outcome target leaks.",
    "level": "Basic",
    "codeExample": "# Only use features available BEFORE final exam!"
  },
  {
    "id": "knn-t10-q24",
    "question": "In Chandan Pukur batch reports, why track BOTH Hours & Attendance instead of weighted average alone?",
    "shortAnswer": "Because KNN captures nonlinear corner risks automatically (e.g., high attendance + zero practice vs high self-study + low attendance).",
    "explanation": "Preserves 2D cluster geometry cleanly.",
    "hint": "Multi-feature proximity retains richer nuance.",
    "level": "Basic",
    "codeExample": "# 2D proximity handles corners naturally"
  },
  {
    "id": "knn-t10-q25",
    "question": "Final check: Confirm all steps transforming `(4.8, 74)` -> `Safe (2–1)`.",
    "shortAnswer": "1) Subtract cohort means, 2) Divide by cohort SDs, 3) Compute L₂ to all 5 stored learners, 4) Pick top 3 (Tuhina, Debangshu, Abhronila), 5) Majority vote -> Safe (66.7%).",
    "explanation": "Complete, reproducible numerical mastery.",
    "hint": "Z-Score -> Distance -> Sort -> Top-3 Vote.",
    "level": "Basic",
    "codeExample": "# Z-Score -> Euclidean -> Top-3 Vote -> Safe"
  }
];

export default questions;
