export const questions = [
  {
    "id": "mc-t9-q1",
    "question": "In Worked Example 1, why did `Unscaled KNN` collapse terribly compared to `Scaled KNN` across `[Fee_INR, SupportCalls, Tenure]`?",
    "shortAnswer": "Fee spread (`300..4500`) dominated Euclidean square sums by `>250,000x`, rendering KNN practically blind to `SupportCalls (0..8)` until `StandardScaler` aligned all features cleanly!",
    "explanation": "Classic feature-scale dominance trap.",
    "hint": "INR squared drowns `SupportCalls`.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q2",
    "question": "In `Topic 9 Lab`, why did `Scaled KNN (k=9)` beat linear `Logistic Regression` on curved accuracy (`~+4–7%`)?",
    "shortAnswer": "Underlying probability included nonlinear quadratic **`+ 1.5 * (zc^2)`**, forming a curved boundary that local KNN bubbles trace naturally without manual `calls^2` engineering!",
    "explanation": "Non-parametric local neighborhoods capture curved structure natively.",
    "hint": "Curved `(zc^2)` favors KNN over plain line.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q3",
    "question": "Even when `KNN` wins raw CV accuracy, why might `Logistic Regression` STILL show **better (lower) `Log-Loss`**?",
    "shortAnswer": "KNN probabilities step roughly in `1/k` increments (`occasionally hitting 0/1 extremes cleanly penalized heavily by log-loss`), while Logistic outputs smooth calibrated `sigmoid` odds!",
    "explanation": "Smooth probabilistic optimization wins calibration metrics.",
    "hint": "Coarse `1/k` fractions vs smooth sigmoid.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q4",
    "question": "Compare **Production Server RAM & Query Scaling** as `N_train` grows from `500` -> `5,000,000` for Logistic vs Brute KNN:",
    "shortAnswer": "**Logistic**: stays fixed tiny weight vector (`O(d)` bytes, `<0.05ms` forever!); **KNN**: balloons RAM holding `5M` feature vectors and stalls query latency cleanly (`O(N*d)`)!",
    "explanation": "Eager parametric weights scale effortlessly cleanly past millions.",
    "hint": "`O(d)` vs `O(N*d)` inference scaling.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q5",
    "question": "If you add **`calls^2`** engineered explicitly inside `Logistic Regression` on Worked Example 1, what usually happens between `Poly-Logistic` vs `KNN`?",
    "shortAnswer": "`Poly-Logistic` immediately catches up to or surpasses `KNN` cleanly—keeping fast `O(d)` inference speed AND crisp calibrated probabilities simultaneously!",
    "explanation": "Targeted quadratic expansion marries linear speed with curve power!",
    "hint": "Feature engineering eliminates linear curve gap.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q6",
    "question": "Why didn't adding `40` extra pure noise columns hurt Logistic Regression nearly as badly as KNN?",
    "shortAnswer": "L2 Logistic pushes weights on irrelevant dimensions smoothly near zero, whereas unweighted Euclidean KNN multiplies noisy distance variance equally across all 40 noise axes!",
    "explanation": "Curse of Dimensionality harms distance-based learners disproportionately.",
    "hint": "KNN lacks automatic noise down-weighting.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q7",
    "question": "How does `k` tune Complexity differently in KNN vs `C` in Logistic Regression?",
    "shortAnswer": "Raising **`k`** **lowers** KNN complexity (`larger smooth neighborhood`); raising **`C`** **raises** Logistic complexity (`weaker L2 weight constraint`)!",
    "explanation": "Double-check both knob directions cleanly.",
    "hint": "`k` up = smooth; `C` up = flexible.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q8",
    "question": "When wrapping **`Pipeline([('scaler', StandardScaler()), ('knn', KNeighborsClassifier())])`**, why MUST `StandardScaler` fit strictly per CV fold?",
    "shortAnswer": "Computing `mean, std` once across the whole pool leaks Validation fold coordinates into training Z-scores.",
    "explanation": "Maintain uniform airlock across both models.",
    "hint": "Isolate scalers inside folds.",
    "level": "Basic",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q9",
    "question": "Wait: could `KDTree / BallTree` inside sklearn KNN restore `O(log N)` query speed across **100** features?",
    "shortAnswer": "**NO!** Past `~15–20` dimensions, tree partitioning backtracks across almost every cell—degrading `KDTree` back to brute-force **`O(N)`** speed (`requiring approximate ANN like FAISS/HNSW instead`).",
    "explanation": "Important practical scaling surprise in high dimensions!",
    "hint": "Trees degrade past ~20 dims.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q10",
    "question": "If a dataset contains nominal **strings (`City = Kolkata/Pune`)**, how do `Logistic` and `KNN` both handle strings cleanly?",
    "shortAnswer": "One-Hot encode cleanly inside `ColumnTransformer`—`dropping/ignoring unknown levels`, AND avoid naive Euclidean KNN if One-Hot spawns 500 sparse dims (`use Cosine / SVD / Tree instead!`).",
    "explanation": "High-cardinality sparse One-Hot matrices hurt Euclidean KNN.",
    "hint": "Avoid huge OHE widths in Euclidean KNN.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q11",
    "question": "Explain why **Logistic Regression** gives natural explainability (`feature odds ratios exp(w_j)`) whereas **KNN** gives strictly **case-based explanation (`Top 5 nearest historical cases`)**.",
    "shortAnswer": "Logistic summarizes global directional weights cleanly (`+SupportCalls raises churn odds`); KNN points strictly to concrete similar historical examples!",
    "explanation": "Two distinct styles of interpretability (`global equation vs local exemplars`).",
    "hint": "Weights vs nearest past neighbors.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q12",
    "question": "What happens to **KNN (`k=9`)** when one test applicant arrives with extreme **`Fee = ₹50,000`** (`10x` max training value)?",
    "shortAnswer": "KNN smoothly assigns nearest upper-edge `₹4,500` neighbors (`probability bounded safely`!), whereas an unclipped extreme Linear/Logistic logit shoots toward saturated `sigmoid(+20) = 1.000` (`unless clipped or winsorized!`).",
    "explanation": "Contrast extreme-value extrapolation safely.",
    "hint": "KNN hugs boundary; Logistic saturates logits.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q13",
    "question": "Look at `Topic 9 Lab`: how did we prevent Log-Loss `log(0) = -inf` crashes when `KNN (k=9)` voted exact `0 / 9 = 0.0`?",
    "shortAnswer": "`np.clip(probs, 1e-9, 1 - 1e-9)` clamps probabilities safely off exact zero/one (`identical to sklearn's default eps smoothing!`).",
    "explanation": "Numerical hygiene inside probability scorers.",
    "hint": "Clip `[eps, 1-eps]` safely.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q14",
    "question": "Compare **Outlier Robustness (`Extreme X outliers in Train`)** between `KNN` vs `Logistic Regression`:",
    "shortAnswer": "KNN isolates a stray outlier cleanly into its local corner without shifting faraway points (if `k >= 5`); Logistic linear hyperplane bends globally if single outliers pull huge squared-gradient leverage!",
    "explanation": "Locality contains isolated training outliers cleanly.",
    "hint": "KNN keeps outlier effect strictly local.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q15",
    "question": "How does `weights='distance'` (`1 / d`) affect KNN vs uniform `'uniform'` weighting?",
    "shortAnswer": "Gives closer neighbors stronger vote weight (`breaks ties cleanly and sharpens curves—often boosts curved precision while keeping slightly higher noise sensitivity if noisy points sit ultra-close!`).",
    "explanation": "Tune `weights: ['uniform', 'distance']` neatly inside CV!",
    "hint": "Tune uniform vs inverse-distance.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q16",
    "question": "In Worked Example 1, after comparing both models via 5-Fold CV on `pool_i`, which step ran strictly LAST?",
    "shortAnswer": "Evaluating the CV-selected champion strictly **ONCE** on sealed `test_i` (`n=100` untouched test records)!",
    "explanation": "Zero selection contamination of final `Test Acc` & `LogLoss`.",
    "hint": "Single final Test pass.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q17",
    "question": "Can **Missing Values (`NaN`)** stay unhandled inside either `LogisticRegression` OR `KNeighborsClassifier` (`default sklearn`)?",
    "shortAnswer": "Neither natively handles `NaN` out of the box (`unlike HistGradientBoosting`); put **`SimpleImputer(strategy='median', add_indicator=True)`** upfront inside BOTH Pipelines cleanly!",
    "explanation": "Mandatory pipeline hygiene for real tables.",
    "hint": "Impute cleanly ahead of both.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q18",
    "question": "If `Dummy Majority` scores `62%`, `Logistic` hits `84%`, and `KNN (k=9)` hits `85.5%` (`CV ± 2.2%`), how close are `84%` vs `85.5%`?",
    "shortAnswer": "Within ~1 Fold Std (`meaning both work cleanly, letting latency vs mild curve edge cleanly decide!`)—unless curved advantage holds consistently `5/5` folds (`check paired diff d_k!`).",
    "explanation": "Check paired consistency before picking slower KNN.",
    "hint": "Inspect paired `k/5` wins.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q19",
    "question": "Which hyperparameter inside `LogisticRegression(penalty=..., C=...)` turns off unneeded features automatically (`just like Lasso`) when 20 noisy features join Worked Example 1?",
    "shortAnswer": "`penalty='l1'` (with `solver='liblinear'` or `'saga'`) zeros dead noise slopes cleanly inside high-dim comparisons!",
    "explanation": "L1 Logistic remains sparse cleanly.",
    "hint": "`penalty='l1'` zeroes noise.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q20",
    "question": "Notice: does `KNN` learn internal weight parameters `coef_`?",
    "shortAnswer": "**No**—lazy non-parametric instance-based learner (`no parametric weights coef_`!).",
    "explanation": "Stores reference `X_train` vectors directly.",
    "hint": "Zero weights (`non-parametric`).",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q21",
    "question": "When tuning `Logistic (C)` alongside `KNN (k)` in a script, why put BOTH inside separate **`GridSearchCV`** instances using the **exact same outer `cv=5` splitter**?",
    "shortAnswer": "Each family showcases its own fairly tuned best representative (`preventing comparing tuned KNN vs untuned Logistic!`).",
    "explanation": "Always compare cleanly tuned representatives.",
    "hint": "Tune both symmetrically on identical CV.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q22",
    "question": "What happens if an imbalanced dataset (`5% Pos`) evaluates `KNN (k=15)` at hardcoded `0.50` threshold?",
    "shortAnswer": "Hardly any neighborhood of 15 contains `>= 8` positives (`53%`), collapsing Recall near zero unless **`predict_proba` threshold tunes down (`e.g. tau = 0.20`)** or `'distance'` weights help!",
    "explanation": "Threshold tuning rescues imbalanced KNN cleanly too.",
    "hint": "Lower threshold on sparse positives.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q23",
    "question": "Compare **Interpretability Audit** in Banking Compliance: which wins comfortably between Logistic vs KNN?",
    "shortAnswer": "**Logistic Regression** (`transparent directional log-odds weights exp(w_j)`), vs trying to justify a denial solely from `'11 similar past strangers'`!",
    "explanation": "Linear models excel in regulatory transparency.",
    "hint": "Clear factor weights beat neighbor examples.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q24",
    "question": "Which quick rule detects if **`Logistic`** is underfitting Worked Example 1 compared to **`KNN`**?",
    "shortAnswer": "Logistic `Train Acc` & `CV Acc` both stall ~7–10% lower than `KNN`'s clean `CV Acc`—confirming genuine nonlinear curvature missed by a plain straight hyperplane!",
    "explanation": "Comparison directly exposes missing curvature.",
    "hint": "KNN lead exposes missed curve!",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  },
  {
    "id": "mc-t9-q25",
    "question": "Core lesson of Worked Example 1?",
    "shortAnswer": "Put Logistic & KNN inside clean per-fold `StandardScaler` Pipelines on shared CV splits, weighing Accuracy, Log-Loss Calibration, Noise Robustness, and `O(d) vs O(N)` Latency cleanly!",
    "explanation": "Practical parametric vs non-parametric comparison mastery.",
    "hint": "Scale both -> check LogLoss & SLA.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1: Logistic vs KNN"
  }
];
