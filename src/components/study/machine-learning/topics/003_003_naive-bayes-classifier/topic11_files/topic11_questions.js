/**
 * Topic 11: Worked Example 3: Small student classification problem
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t11-q1",
    "question": "In Part A (`Regular Attendance, Low Practice`), why was the margin so narrow (52.6% vs 47.4%)?",
    "shortAnswer": "Regular attendance strongly backs Distinction (5/6 vs 1/4), while Low practice equally strongly backs Merit (3/4 vs 1/6)—leaving Distinction ahead mainly due to higher prior (0.6 vs 0.4).",
    "explanation": "Balanced opposing feature odds leave priors decisive.",
    "hint": "Competing 5:1 vs 1:3 odds nearly cancel!",
    "level": "Basic",
    "codeExample": "0.6*(5/6)*(1/6) vs 0.4*(1/4)*(3/4)"
  },
  {
    "id": "nb-t11-q2",
    "question": "For `(Regular, High Practice)`, compute P(Distinction | X).",
    "shortAnswer": "U(Dist)=0.6×(5/6)×(5/6)=0.4167; U(Merit)=0.4×(1/4)×(1/4)=0.0250 => 94.34% Distinction!",
    "explanation": "Both habits reinforce Distinction simultaneously.",
    "hint": "0.4167 / 0.4417 ≈ 94.34%.",
    "level": "Intermediate",
    "codeExample": "0.4167 / (0.4167 + 0.0250)"
  },
  {
    "id": "nb-t11-q3",
    "question": "In Part B GaussianNB, compute `μ_hours` and `σ²_hours` (`ddof=0`) for `[7, 8, 6, 7]`.",
    "shortAnswer": "Mean `μ = 28/4 = 7.0`; Squared deviations `[0, 1, 1, 0]` sum to `2` -> Variance `σ² = 2/4 = 0.50`.",
    "explanation": "Clean exact mental division by 4.",
    "hint": "Sum deviations squared = 2; 2/4 = 0.5.",
    "level": "Basic",
    "codeExample": "sum((x - 7.0)**2 for x in [7,8,6,7]) / 4 == 0.5"
  },
  {
    "id": "nb-t11-q4",
    "question": "Verify Part B `No` class Mean and Variance for MockScore `[56, 62, 64, 58]`.",
    "shortAnswer": "Mean `μ = 240/4 = 60.0`; Deviations `[-4, +2, +4, -2]` squared `[16, 4, 16, 4]` sum `40` -> `σ² = 40/4 = 10.0`.",
    "explanation": "Clean integer variance `10.0`.",
    "hint": "16+4+16+4 = 40 -> 40/4 = 10.",
    "level": "Intermediate",
    "codeExample": "40 / 4 == 10.0"
  },
  {
    "id": "nb-t11-q5",
    "question": "Notice Part B had `vs = ...` clean `18.0` for Yes Scores `[82, 88, 78, 88]`! Check deviations.",
    "shortAnswer": "Mean `84.0`; deviations `[-2, +4, -6, +4]` -> squared `[4, 16, 36, 16]` sum `72` -> `72/4 = 18.0`.",
    "explanation": "72/4 = 18.0 exact integer variance.",
    "hint": "Sum of squares = 72.",
    "level": "Intermediate",
    "codeExample": "72 / 4 == 18.0"
  },
  {
    "id": "nb-t11-q6",
    "question": "Plug `Hours=6.0` into Gaussian PDF for Yes `N(7.0, 0.5)` vs No `N(4.0, 0.5)`.",
    "shortAnswer": "Yes is 1 unit off `(z²/2 = 1/1 = 1)` -> `exp(-1)/√π ≈ 0.2075`; No is 2 units off `(4/1 = 4)` -> `exp(-4)/√π ≈ 0.0103` (20× ratio favoring Yes!).",
    "explanation": "Equal variances cleanly compare `exp(-Δ² / 1)`!",
    "hint": "Look at `exp(-1)` vs `exp(-4)` = e³ ≈ 20.08×!",
    "level": "Advanced",
    "codeExample": "math.exp(-1) / math.exp(-4)"
  },
  {
    "id": "nb-t11-q7",
    "question": "Why did equal variances `var_h = 0.5` in both classes turn `Hours` into a linear decision rule?",
    "shortAnswer": "`1/√(2π·0.5)` cancels completely between Yes and No, and `-x²/(2σ²)` cancels too—leaving linear `x` log-odds!",
    "explanation": "Classic Linear Discriminant connection when `σ_0 == σ_1`!",
    "hint": "Equal variance => x² terms cancel cleanly!",
    "level": "Advanced",
    "codeExample": "# Same variance => Linear boundary!"
  },
  {
    "id": "nb-t11-q8",
    "question": "What happens if an irregular student with `MockScore = 40` gets tested under `GaussianNB`?",
    "shortAnswer": "40 is `(40-84)^2 / 36 = 53.8` SD-squared from Yes -> `exp(-53.8) ≈ 4e-24` vs No `(40-60)^2 / 20 = 20` -> `exp(-20) ≈ 2e-9` — No wins by 10^15×!",
    "explanation": "Shows extreme confidence decays fast far away—use log-space for numeric safety!",
    "hint": "Use `log` before adding extreme tail exponents!",
    "level": "Intermediate",
    "codeExample": "# Log PDF keeps -53.8 vs -20 clean!"
  },
  {
    "id": "nb-t11-q9",
    "question": "When could `N_k` vs `N_k - 1` Bessel correction flip a decision on a 4-row sample?",
    "shortAnswer": "Almost never unless variances differ drastically AND a query sits precisely on the tight borderline.",
    "explanation": "Still mention `ddof=0 (MLE)` explicitly in academic solutions.",
    "hint": "State formula clearly!",
    "level": "Intermediate",
    "codeExample": "np.var(arr, ddof=0) # sklearn standard"
  },
  {
    "id": "nb-t11-q10",
    "question": "Suppose Student Data mixes `Gender` (Categorical) + `MockScore` (Gaussian). Can `GaussianNB` handle both directly?",
    "shortAnswer": "No — `GaussianNB` treats Gender `{0,1}` as bell-curved continuous numbers! Better to separate Categorical/Binary and Gaussian log-likelihoods.",
    "explanation": "Mix discrete log-likelihood + Gaussian log-PDF cleanly.",
    "hint": "Log-probabilities add cleanly across model families!",
    "level": "Intermediate",
    "codeExample": "total_log = cat_log_like + gauss_log_like + log_prior"
  },
  {
    "id": "nb-t11-q11",
    "question": "If all 4 placed students happened to study EXACTLY `7.0` hours (`σ² = 0`), what happens to Gaussian PDF?",
    "shortAnswer": "Divides by zero unless `var_smoothing` adds a tiny epsilon like `1e-9`.",
    "explanation": "Constant class feature breaks unsmoothed Gaussian formula.",
    "hint": "Never divide by zero variance!",
    "level": "Basic",
    "codeExample": "GaussianNB(var_smoothing=1e-9)"
  },
  {
    "id": "nb-t11-q12",
    "question": "Should you compute Z-scores BEFORE running `GaussianNB` to fix feature scale mismatch between Hours (0-10) and Score (0-100)?",
    "shortAnswer": "Not needed! `GaussianNB` already standardizes each feature individually inside `((x - μ)/σ)²`!",
    "explanation": "Notice `100` vs `10` scales never bias GaussianNB unlike KNN Euclidean distances!",
    "hint": "Coordinate-wise dimensionless z-score inside exp()!",
    "level": "Intermediate",
    "codeExample": "# Hours scale vs Marks scale auto-normalizes in GaussianNB!"
  },
  {
    "id": "nb-t11-q13",
    "question": "What happens if `StudyHours` and `PracticeHours` are nearly 100% collinear inside the student sheet?",
    "shortAnswer": "GaussianNB multiplies two nearly identical bell densities, effectively squaring that signal's weight relative to MockScore.",
    "explanation": "Check correlation matrix during EDA.",
    "hint": "Watch collinear feature pairs!",
    "level": "Intermediate",
    "codeExample": "# Drop redundant duplicate time metrics"
  },
  {
    "id": "nb-t11-q14",
    "question": "Does `GaussianNB` make any assumption about how `StudyHours` correlates with `MockScore` inside a fixed class?",
    "shortAnswer": "Yes — it assumes zero within-class covariance (diagonal covariance matrix) instead of fitting tilted ellipses.",
    "explanation": "Fitting full within-class covariance turns GaussianNB into QDA (Quadratic Discriminant Analysis).",
    "hint": "Diagonal Covariance = GNB; Full Covariance = QDA!",
    "level": "Advanced",
    "codeExample": "# GNB = diagonal cov; LDA/QDA = full cov"
  },
  {
    "id": "nb-t11-q15",
    "question": "Contrast LDA vs QDA vs GaussianNB cleanly.",
    "shortAnswer": "GaussianNB: independent diagonal covariance per class; QDA: full per-class covariance; LDA: shared full covariance across classes.",
    "explanation": "Classic statistical classification hierarchy.",
    "hint": "Number of covariance parameters grows from O(d) to O(d²)!",
    "level": "Advanced",
    "codeExample": "GaussianNB vs LinearDiscriminantAnalysis vs QuadraticDiscriminantAnalysis"
  },
  {
    "id": "nb-t11-q16",
    "question": "In Part A, verify checksum `sum(P(Attr|Dist))` across Attendance and Practice.",
    "shortAnswer": "Attendance: 5/6 + 1/6 = 1.000; Practice: 5/6 + 1/6 = 1.000.",
    "explanation": "Clean valid distributions.",
    "hint": "Always check = 1.",
    "level": "Basic",
    "codeExample": "5/6 + 1/6 == 1.0"
  },
  {
    "id": "nb-t11-q17",
    "question": "Suppose Student C skipped the Mock Test (`MockScore = NaN`) while recording `Hours = 6.0`. Predict cleanly!",
    "shortAnswer": "Multiply `0.5 * f_Hours(6.0 | k)` ONLY across both classes—dropping the missing feature!",
    "explanation": "Native NaN tolerance at inference time.",
    "hint": "Omit missing coordinates symmetrically across classes.",
    "level": "Intermediate",
    "codeExample": "# Drop NaN column from test multiplication"
  },
  {
    "id": "nb-t11-q18",
    "question": "Compute exact Part A posterior for `(Irregular, Low Practice)`.",
    "shortAnswer": "U(Dist)=0.6×(1/6)×(1/6)=0.0167 vs U(Merit)=0.4×(3/4)×(3/4)=0.2250 => Merit wins with 93.1%!",
    "explanation": "Strong negative consistency predicts Merit overwhelmingly.",
    "hint": "0.225 / (0.0167 + 0.225).",
    "level": "Intermediate",
    "codeExample": "0.225 / (0.0167 + 0.225)"
  },
  {
    "id": "nb-t11-q19",
    "question": "Why can continuous student marks still benefit from small sample priors when cohort size is only N=8?",
    "shortAnswer": "Noisy 4-sample variances fluctuate wildly unless regularized; simple diagonal NB handles tiny N better than complex neural nets or full-covariance QDA!",
    "explanation": "Low-variance bias advantage on small student cohorts.",
    "hint": "Diagonal GNB shines on small N!",
    "level": "Intermediate",
    "codeExample": "# Few parameters = low variance on small N"
  },
  {
    "id": "nb-t11-q20",
    "question": "Check what happens to Part B `GaussPDF(x=84, mu=84, var=18)` right at the peak!",
    "shortAnswer": "`exp(0) = 1`, leaving `1 / √(2π × 18) = 1 / √113.097 ≈ 0.0940`.",
    "explanation": "Highest density point occurs strictly at `x = μ`.",
    "hint": "x == mu maximizes bell height!",
    "level": "Basic",
    "codeExample": "1 / math.sqrt(2 * math.pi * 18)"
  },
  {
    "id": "nb-t11-q21",
    "question": "If Yes variance on MockScore drops from 18 to 2 while staying centered at 84, what happens at `x=84` vs `x=74`?",
    "shortAnswer": "At `x=84`, density triples (`3×` taller tight spike); at `x=74` (now 7 SD away!), density drops almost to zero!",
    "explanation": "Tighter variance concentrates mass near μ and rejects distant queries sharply.",
    "hint": "Variance controls bell width vs peak height!",
    "level": "Intermediate",
    "codeExample": "# Tight std -> narrow tall peak, fast tail drop"
  },
  {
    "id": "nb-t11-q22",
    "question": "Which sklearn attribute shows learned per-class averages on `GaussianNB`?",
    "shortAnswer": "`clf.theta_` (`shape = (n_classes, n_features)`).",
    "explanation": "And `clf.var_` stores per-class variances.",
    "hint": "`theta_` = means, `var_` = variances.",
    "level": "Basic",
    "codeExample": "print(gnb.theta_, gnb.var_)"
  },
  {
    "id": "nb-t11-q23",
    "question": "In Python exam labs, why is passing exact `ddof=0` vs `ddof=1` worth printing cleanly?",
    "shortAnswer": "Ensures students comparing hand `N-1` spreadsheets with `GaussianNB()` understand minor decimal variations.",
    "explanation": "Matches sklearn output 100% when using `ddof=0`.",
    "hint": "Sklearn `GaussianNB` uses `ddof=0`.",
    "level": "Intermediate",
    "codeExample": "np.var(x, ddof=0)"
  },
  {
    "id": "nb-t11-q24",
    "question": "What if student MockScore distributions inside Class Yes have TWO peaks (e.g., Math geniuses + Coding geniuses)?",
    "shortAnswer": "Single unimodal Gaussian averages them poorly into the empty valley between peaks; consider GMM, KDE Naive Bayes, or Decision Trees.",
    "explanation": "Unimodal assumption violation!",
    "hint": "Check histograms per class for bimodality!",
    "level": "Intermediate",
    "codeExample": "# Plot histogram by class during EDA"
  },
  {
    "id": "nb-t11-q25",
    "question": "How does Topic 12 consolidate Topics 0–11 before the Master Quiz?",
    "shortAnswer": "Topic 12 gathers all 5 signature Naive Bayes numerical exam archetypes (Exact Bayes, Categorical Tables, Text Laplace, Gaussian PDF, Log-Sum-Exp) into timed self-check drills.",
    "explanation": "Final arithmetic bootcamp before certification.",
    "hint": "Check checksums + invariants in Topic 12!",
    "level": "Basic",
    "codeExample": "# Ready for Topic 12 Numerical Drills!"
  }
];

export default questions;
