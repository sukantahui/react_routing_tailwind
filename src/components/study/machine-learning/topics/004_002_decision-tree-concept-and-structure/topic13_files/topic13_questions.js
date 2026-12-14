const questions = [
  {
    "id": "dt-t13-q1",
    "question": "In Worked Example 1, why did `Attendance` beat `MockScore` right at Root?",
    "shortAnswer": "Splitting `Attendance <= 73.5` cleanly creates a 100% pure `[0 PASS, 4 FAIL]` branch immediately (`+0.3403` Gini Gain)!",
    "explanation": "Drops global Gini steeper than any MockScore cut.",
    "hint": "Cleanest pure exit.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q2",
    "question": "Why does the tree avoid scaling `Attendance` vs `LabsDone`?",
    "shortAnswer": "Thresholds operate per-feature cleanly, keeping `<= 73.5%` and `<= 5.0 labs` directly readable.",
    "explanation": "Scale-invariant CART superpower.",
    "hint": "Keep raw human units.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q3",
    "question": "What prediction & rule path apply to `Abhronila [81% Att, 45% Mock, 7 Labs]`?",
    "shortAnswer": "`PASS` via Labs Recovery branch (`Att > 73.5 -> Mock <= 52 -> Labs > 5.0`)!",
    "explanation": "Practical lab consistency lifts her outcome.",
    "hint": "Rescued at Depth 3.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q4",
    "question": "What prediction hits `Rohan [65% Att, 82% Mock, 9 Labs]`?",
    "shortAnswer": "`FAIL` directly at Depth 1 (`Attendance <= 73.5` immediately exits short-circuit!).",
    "explanation": "Shortage stops him regardless of high mock score.",
    "hint": "Caught at Root check.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q5",
    "question": "How many Total Nodes, Branches, Splits, and Leaves exist in our exact 4-leaf Student Tree?",
    "shortAnswer": "`3` Split nodes (`1` Root + `2` Internal), `4` Leaves, `7` Total Nodes (`3+4`), and `6` Branches (`7-1`)!",
    "explanation": "Exact graph math verification.",
    "hint": "Splits+1 leaves, Nodes-1 edges.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q6",
    "question": "What is the exact Root Gini Impurity of `12` students (`7 PASS, 5 FAIL`)?",
    "shortAnswer": "`1 - ((7/12)^2 + (5/12)^2) = 0.4861`.",
    "explanation": "Starting uncertainty baseline.",
    "hint": "`70 / 144`.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q7",
    "question": "Is there any risk on Leaf `[1 FAIL, 0 PASS]` at Depth 3 (`Att>=75, Mock<50, Labs<6`)?",
    "shortAnswer": "Holding `n=1` warns we need more historical students in that edge profile (`or test min_samples_leaf=2`) before trusting probability `1.00`!",
    "explanation": "Low sample support caution.",
    "hint": "Tiny leaf sample size.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q8",
    "question": "Can `MockScore` appear twice in another student dataset?",
    "shortAnswer": "Yes—e.g. `Mock >= 50` for Pass AND `Mock >= 85` inside Honours tier classification!",
    "explanation": "Continuous intervals slice naturally.",
    "hint": "Multi-tier bracketing.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q9",
    "question": "Why strip `FinalExamMarks` from training `X` cleanly beforehand?",
    "shortAnswer": "Direct future target leakage—model would look 100% magic in training and fail completely before exams!",
    "explanation": "Use ONLY pre-exam signals.",
    "hint": "Leakage prevention.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q10",
    "question": "What happens if an institute only collects `Attendance` (`MockScore` & `Labs` missing)?",
    "shortAnswer": "Max tree collapses to a 1-split Decision Stump (`Attendance <= 73.5`) underfitting nuanced borderline students!",
    "explanation": "Extra predictors resolve gray zones.",
    "hint": "Richer features resolve overlap.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q11",
    "question": "Could Logistic Regression replicate `(Att >= 75) AND (Mock >= 50 OR Labs >= 6)` cleanly without manual feature crosses?",
    "shortAnswer": "No—a single linear hyperplane blurs corner rejections smoothly; the tree builds crisp rectangular logic automatically!",
    "explanation": "Advantage on crisp rule thresholds.",
    "hint": "Rectangular corner interactions.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q12",
    "question": "How do you report `Rule 2` confidence honestly if `[18 PASS, 1 FAIL]` holds in larger cohort?",
    "shortAnswer": "`Confidence = 18/19 = 94.7%` (`never hide the 1 failing exception`).",
    "explanation": "Transparent empirical uncertainty.",
    "hint": "Report fraction + count.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q13",
    "question": "What does `max_depth = 2` do to our exact Student Tree (`cutting Depth 3`)?",
    "shortAnswer": "Collapses `LabsDone` split away, turning `Att>=75 & Mock<50` into a single `PASS` majority leaf (`[2 PASS, 1 FAIL] = 66.7%`)!",
    "explanation": "Simplifies rules while sacrificing subtle edge recovery.",
    "hint": "Removes `LabsDone` rescue split.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q14",
    "question": "Notice that! What if `LabsDone` is noisy in next semester's data?",
    "shortAnswer": "CV testing compares `max_depth=2` vs `max_depth=3` objectively to decide whether Depth 3 genuinely helps unseen cohorts!",
    "explanation": "Data validates depth choice.",
    "hint": "Test on held-out cohort.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q15",
    "question": "If a new feature `DailySleepHours` has zero relationship with Pass/Fail, will Depth 3 use it?",
    "shortAnswer": "Only if small subgroups accidentally leave noise pockets and depth remains unconstrained—stop cleanly via purity or pruning!",
    "explanation": "Stop early on pure nodes.",
    "hint": "Pure nodes ignore extra noise columns.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q16",
    "question": "How many branches need to be checked when predicting a low-attendance student (`60%`)?",
    "shortAnswer": "Just ONE branch check (`at Root`) before immediate exit!",
    "explanation": "Fastest possible short-circuit path.",
    "hint": "Depth 1 leaf.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q17",
    "question": "Does multiplying `MockScore` out of `200` instead of `100` change predictions?",
    "shortAnswer": "Zero change—split threshold merely doubles cleanly (`52.0 -> 104.0`).",
    "explanation": "Threshold scaling invariance.",
    "hint": "Doubles cutoff identically.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q18",
    "question": "Can this classification tree emit Pass **Probability** (`0.0..1.0`) cleanly?",
    "shortAnswer": "Yes—via `pass_count / leaf_total` (`with Laplace smoothing if tiny n`)!",
    "explanation": "Supports early-alert risk tiers (`High / Medium / Safe`).",
    "hint": "Frequency per leaf.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q19",
    "question": "How should a school act on students landing inside mixed `[2 PASS, 1 FAIL]` before pruning?",
    "shortAnswer": "Schedule proactive mentorship—high-upside borderline zone (`67% odds -> fixable quickly!`).",
    "explanation": "Probabilities trigger human coaching.",
    "hint": "Borderline target zone.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q20",
    "question": "What happens in Python if unseen student misses `LabsDone` (`NaN`)?",
    "shortAnswer": "Impute median labs or route via sklearn `>=1.3` native missing handler before inference.",
    "explanation": "Guard missing production fields.",
    "hint": "Handle NaNs gracefully.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q21",
    "question": "Why print `[PASS, FAIL]` counts explicitly alongside leaf text?",
    "shortAnswer": "Prevents treating `[1, 0]` (`n=1`) with equal certainty as `[50, 0]` (`n=50`)!",
    "explanation": "Statistical power visibility.",
    "hint": "Confidence needs denominator.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q22",
    "question": "Could `RandomForestClassifier` help if this dataset grew to 5,000 noisy records across 20 subjects?",
    "shortAnswer": "Yes—reduces variance across correlated mock tests (`Physics, Math, CS`) while preserving non-linear patterns.",
    "explanation": "Scale up to ensembles on complex cohorts.",
    "hint": "Bagging beats single variance.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q23",
    "question": "How is `Rule 1: Att < 75%` logically joined with `Rule 2: Att >= 75% & Mock >= 50%`?",
    "shortAnswer": "Disjoint `OR` across Leaves (`every student triggers exactly one`).",
    "explanation": "Disjunctive union of paths.",
    "hint": "Disjoint OR.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q24",
    "question": "Why check duplicate rows before splitting `student_data`?",
    "shortAnswer": "Duplicate log exports double-count Gini weights falsely and bias thresholds slightly toward duplicated students.",
    "explanation": "Clean deduplication precedes ML.",
    "hint": "Audit data cleanliness.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  },
  {
    "id": "dt-t13-q25",
    "question": "Takeaway from Worked Example 1?",
    "shortAnswer": "Clean 3-feature Student tree converts mixed Attendance, Mock, and Lab metrics into 4 immediately actionable mentoring rules!",
    "explanation": "Transparent real-world ML.",
    "hint": "Explainable education AI.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Student Pass/Fail Tree"
  }
];

export default questions;
