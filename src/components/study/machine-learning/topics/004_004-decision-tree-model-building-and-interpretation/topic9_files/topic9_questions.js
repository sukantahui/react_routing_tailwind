export const questions = [
  {
    "id": "dtp-t9-q1",
    "question": "Why build the Student Prediction Model on `Attendance%, MockScore%, LabsDone` instead of including `FinalPracticalScore`?",
    "shortAnswer": "`FinalPracticalScore` occurs at semester end (`Target Leakage!`)—predictors MUST exist mid-semester before exams happen.",
    "explanation": "Realistic deployment timeline check.",
    "hint": "Use strictly pre-exam inputs.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q2",
    "question": "What did testing `NoisePinCode` inside Worked Ex 1 demonstrate empirically?",
    "shortAnswer": "Proved regularized `d=3, leaf=5` + **Permutation Importance on `X_test`** exposes zero-utility junk columns (`~0.00` drop) cleanly!",
    "explanation": "Built-in canary sanity verification.",
    "hint": "Noise scores ~0 on Test.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q3",
    "question": "Why prefer Stratified 75/25 split over plain random unstratified shuffle on `N = 120`?",
    "shortAnswer": "Guarantees exact identical `PASS/FAIL` proportions inside both `n=90` Train and `n=30` Test splits.",
    "explanation": "Avoids unlucky test skew on small cohorts.",
    "hint": "Lock class proportions.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q4",
    "question": "In Worked Ex 1, why check **Recall on `FAIL` (`Class 0`)** carefully beside overall Accuracy?",
    "shortAnswer": "Missing an at-risk learner (`False Negative`) skips vital remedial mentoring; high `FAIL` Recall ensures struggling students get timely outreach!",
    "explanation": "Domain error asymmetry.",
    "hint": "Catch failing students.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q5",
    "question": "Verify leaf population health inside `d=3, min_samples_leaf=5`: why is `n >= 5` safer than `n = 1`?",
    "shortAnswer": "Every exported rule & `P_pass` ratio draws from at least 5 real students instead of single outlier luck.",
    "explanation": "Smoother probability estimates.",
    "hint": "Solid statistical backing.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q6",
    "question": "Compare `d=10, leaf=1` (`unconstrained`) vs `d=3, leaf=5` on the 6% label noise in Worked Ex 1:",
    "shortAnswer": "`d=10` climbs toward `100%` train memorizing noise (`hurting Test`), while `d=3, leaf=5` keeps Train and Test aligned closely (`~87–90%`).",
    "explanation": "Textbook overfitting cure.",
    "hint": "Generalization gap shrinks cleanly.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q7",
    "question": "If a classmate normalized `Attendance%` (`0..100`) and `LabsDone` (`2..10`) via `StandardScaler` first, how would model accuracy change?",
    "shortAnswer": "Zero accuracy change—yet exported rule thresholds (`<= -0.34` instead of `<= 74.5%`) lose instant mentor readability!",
    "explanation": "Keep readable native units.",
    "hint": "Accuracy tied, clarity lost.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q8",
    "question": "Once `NoisePinCode` confirms `~0.00` Permutation drop, what clean next step finishes production prep?",
    "shortAnswer": "Remove `NoisePinCode` cleanly from input features and refit final `d=3, leaf=5` model (`simpler deployment schema, zero risk`).",
    "explanation": "Lean feature footprint.",
    "hint": "Drop confirmed dead columns.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q9",
    "question": "How should mentors use `P_pass` (`e.g. 0.62` vs `0.95`) emitted by the student leaves?",
    "shortAnswer": "Tier interventions cleanly: `< 0.50` urgent parent clinic, `0.50–0.75` borderline revision drills, `>= 0.90` self-paced capstones!",
    "explanation": "Multi-tier actionability via leaf odds.",
    "hint": "Probability tiers drive outreach.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q10",
    "question": "What happens if an unseen transfer student enters `[Att=88%, Mock=76%, Labs=9]`?",
    "shortAnswer": "Traverses `Att > threshold` -> `Mock > threshold` cleanly to high-confidence `PASS` leaf!",
    "explanation": "Direct rule traversal.",
    "hint": "All 3 metrics strong.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q11",
    "question": "If a new cohort arrives next semester with `25%` higher average attendance overall (`harder test`), should mentors monitor drift?",
    "shortAnswer": "Yes—monitor realized semester PASS rates per leaf (`Calibration Drift`) and re-fit/tune annually!",
    "explanation": "Post-deploy monitoring hygiene.",
    "hint": "Track cohort distribution shifts.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q12",
    "question": "Why keep `random_state=42` pinned across stratified split AND Permutation repeats?",
    "shortAnswer": "Ensures repeatable classroom benchmarks so instructors and learners observe identical diagnostic outputs.",
    "explanation": "Deterministic experimentation.",
    "hint": "Pin seeds.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q13",
    "question": "Look at `LabsDone >= 7` conditional rule inside Worked Ex 1: what pedagogical story did the tree uncover cleanly?",
    "shortAnswer": "Even students whose theory `MockScore` dips can pass solidly if consistent practical lab submissions (`>= 7`) stay strong!",
    "explanation": "Actionable insight for teachers.",
    "hint": "Practical recovery insight.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q14",
    "question": "Could `LogisticRegression` capture `(Att >= 74 AND Mock >= 49) OR (Att >= 74 AND Labs >= 7)` without manual interaction terms?",
    "shortAnswer": "Struggles around non-linear corner cutoffs (`Att >= 74` step gate); trees carve rectangular thresholds naturally!",
    "explanation": "Tree corner strength.",
    "hint": "Natural AND/OR thresholds.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q15",
    "question": "What happens to `Confusion Matrix` if cutoff shifts from `0.50` up to `0.65` on `P_pass` (`stricter FAIL warning`)?",
    "shortAnswer": "Flags borderline `55–64%` students as Needs Support—raising **FAIL Recall** at minor cost of slightly more extra check-ins!",
    "explanation": "Threshold sensitivity tuning.",
    "hint": "Raise pass cutoff -> catch more risks.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q16",
    "question": "Why display `n` count inside every terminal leaf when exporting rules (`-> LEAF PASS (n=38, P=0.95)`)?",
    "shortAnswer": "Shows support denominator transparently so `[n=38]` commands higher policy trust than `[n=5]`!",
    "explanation": "Evidence transparency.",
    "hint": "Show denominator `n`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q17",
    "question": "What would happen if someone trained WITHOUT shuffling a pre-sorted DataFrame (`sorted PASS first, FAIL last`) and sliced `[:90]` vs `[90:]` (`forgetting stratify/shuffle!`)?",
    "shortAnswer": "**Disastrous**: `X_train` gets 100% PASS (`Root Leaf only!`) and `X_test` gets 100% FAIL (`0% test accuracy!!`). Always shuffle & stratify!",
    "explanation": "Classic sequential slicing blunder.",
    "hint": "Never slice unshuffled sorted rows!",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q18",
    "question": "When checking Permutation Importance (`Topic 9`), why take average across `15` shuffles instead of `1`?",
    "shortAnswer": "Single random permutation across `n = 30` test rows can wiggle `±0.03` by luck; 15 repeats yield smooth mean importance!",
    "explanation": "Stabilizes finite-sample test estimation.",
    "hint": "Multiple shuffle repeats.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q19",
    "question": "Can this exact Python model predict an entire incoming classroom CSV batch simultaneously?",
    "shortAnswer": "Yes—`pred(dt_reg, X_batch)` vectorizes thousands of predictions in milliseconds.",
    "explanation": "Batch scoring readiness.",
    "hint": "Fast loop/vectorized traversal.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q20",
    "question": "Why check both **Train-Test Gap (`< 5%`)** AND **absolute Test Accuracy**?",
    "shortAnswer": "A useless stump with `55% Train, 55% Test` has `0%` gap yet terrible bias—need BOTH high unseen accuracy AND tight gap!",
    "explanation": "Avoids misleading zero-gap bias trap.",
    "hint": "Zero gap isn't enough if accuracy low.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q21",
    "question": "What error indicates forgotten NaN cleaning on real CSV attendance sheets?",
    "shortAnswer": "Missing `Attendance` `NaN` evaluates `NaN <= 74.5` -> always `False` silently in raw Python (`sending missing rows right without warning!!`)—ALWAYS check `np.isnan` or impute first!",
    "explanation": "Silent NumPy/Python `NaN <= t == False` trap!!",
    "hint": "`NaN <= anything` returns False silently!",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q22",
    "question": "HUGE CATCH! Repeat why `NaN <= threshold` returning silent `False` in raw NumPy/Python loops is dangerous!",
    "shortAnswer": "Unlike raising `ValueError`, Python evaluates `float('nan') <= 74.5` cleanly to `False`, silently routing missing values down Right branch as if they passed high attendance!! Explicitly `SimpleImputer` beforehand!",
    "explanation": "Silent bug prevention!",
    "hint": "Never trust raw NaN comparisons.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q23",
    "question": "If class balance shifts from `50/50` to `90% PASS / 10% FAIL`, which tuning change helps keep `FAIL` isolated?",
    "shortAnswer": "Set `class_weight='balanced'` paired with `min_samples_leaf >= 5` and tune threshold `tau` on PR-AUC / F1!",
    "explanation": "Imbalance protection.",
    "hint": "Weight minority + leaf floor.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q24",
    "question": "How many edges does our tuned `d=3` Student tree traverse at maximum for any student?",
    "shortAnswer": "At most `3` lightweight comparisons (`microseconds`).",
    "explanation": "Fast rule evaluation.",
    "hint": "Bounded by depth `3`.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  },
  {
    "id": "dtp-t9-q25",
    "question": "Summary of Worked Example 1?",
    "shortAnswer": "Stratify -> Compare constrained vs deep against unseen test -> Verify rules & Recall -> Audit `X_test` Permutation to drop noise columns!",
    "explanation": "End-to-end classroom engineering.",
    "hint": "Complete lifecycle in action.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Prediction Model"
  }
];
