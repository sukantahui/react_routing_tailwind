const questions = [
  {
    "id": "dt-t6-q1",
    "question": "How many IF-THEN decision rules correspond to a tree with `M` leaves?",
    "shortAnswer": "Exactly `M` rules (`one per Root-to-Leaf trajectory`).",
    "explanation": "Exact 1-to-1 mapping.",
    "hint": "Count leaves = count rules.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q2",
    "question": "What logical operator links conditions ALONG one Root-to-Leaf path?",
    "shortAnswer": "Logical `AND` (`every ancestor test must hold simultaneously`).",
    "explanation": "Conjunction defines rectangular cell intersection.",
    "hint": "Both X AND Y.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q3",
    "question": "What logical operator links multiple leaves that predict the SAME class (`e.g. PASS`)?",
    "shortAnswer": "Disjoint `OR` (`Rule 1 OR Rule 2`).",
    "explanation": "Alternative winning trajectories.",
    "hint": "Route A OR Route B.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q4",
    "question": "Why can't two rules extracted from one Decision Tree contradict each other on the same test input?",
    "shortAnswer": "Branches split space via mutually exclusive predicates (`<= t` vs `> t`), so only ONE leaf fires!",
    "explanation": "Contrast vs hand-coded rule conflicts.",
    "hint": "Zero overlap possible.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q5",
    "question": "Define Rule Support vs Rule Confidence cleanly.",
    "shortAnswer": "Support = `% of total rows reaching that leaf`; Confidence = `accuracy/purity inside that leaf`.",
    "explanation": "Guards against fragile `100%` rules built from just `n=1` point.",
    "hint": "Traffic share vs internal purity.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q6",
    "question": "How do you export rules cleanly in `scikit-learn`?",
    "shortAnswer": "`from sklearn.tree import export_text; print(export_text(dt, feature_names=cols))`.",
    "explanation": "Human-readable console ASCII rules instantly.",
    "hint": "`export_text()`.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q7",
    "question": "Simplify rule antecedent `Age >= 21 AND Age >= 30 AND Credit >= 700` cleanly.",
    "shortAnswer": "`Age >= 30 AND Credit >= 700` (`>= 30` makes `>= 21` redundant).",
    "explanation": "Take tightest lower bound & tightest upper bound per variable.",
    "hint": "Strict dominance.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q8",
    "question": "What geometric shape does ONE extracted rule define in `d`-dimensional feature space?",
    "shortAnswer": "An axis-aligned `d`-dimensional hyper-rectangle (`box`).",
    "explanation": "Bounded independently per feature coordinate.",
    "hint": "Cartesian box.",
    "level": "Basic",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q9",
    "question": "Why extract rules into pure `if/else` Python functions for low-latency production edge apps?",
    "shortAnswer": "Runs in nanoseconds with ZERO dependency on `numpy`/`sklearn` inside micro-controllers or serverless hooks!",
    "explanation": "Zero library overhead at inference.",
    "hint": "Pure native code export.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q10",
    "question": "Can deep trees produce unreadable bloated rules?",
    "shortAnswer": "Yes—a Depth-15 rule holds `15 AND clauses`, destroying interpretability just as badly as a black box!",
    "explanation": "Keep depth shallow (`3–5`) when human comprehension is required.",
    "hint": "Too many ANDs hurt readability.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q11",
    "question": "Notice: does a single Decision Tree rule set guarantee ZERO gap holes?",
    "shortAnswer": "Yes—because every real number satisfies either `x <= t` or `x > t` everywhere!",
    "explanation": "Collectively exhaustive partitioning.",
    "hint": "100% domain coverage.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q12",
    "question": "How does `DecisionRule` confidence behave if you multiply leaf sample counts equally by `10`?",
    "shortAnswer": "Confidence stays identical while Support sample numbers scale up proportionately.",
    "explanation": "Ratio invariant to uniform scaling.",
    "hint": "Numerator/denominator scale together.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q13",
    "question": "Why prefer `Rule Confidence [18/19 = 94.7%]` over reporting `94.7%` alone?",
    "shortAnswer": "Distinguishes trustworthy `[18/19]` from spurious `[1/1 = 100%]` small-sample luck!",
    "explanation": "Always display sample counts cleanly.",
    "hint": "Show denominator `n`.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q14",
    "question": "How are regression tree rules different at the `THEN` clause?",
    "shortAnswer": "Instead of a class label, the `THEN` clause predicts a continuous numeric constant (`e.g. THEN EstPrice = Rs 42.5 Lakhs`).",
    "explanation": "Piecewise constant prediction.",
    "hint": "THEN outputs mean float.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q15",
    "question": "What makes Random Forest much harder to turn into ONE clean IF-THEN rule table than a single Decision Tree?",
    "shortAnswer": "Averaging 100–500 independent trees creates tens of thousands of intersecting rectangles instead of 5 clean rules!",
    "explanation": "Accuracy vs single-tree rule simplicity tradeoff.",
    "hint": "100 trees -> huge rule intersection.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q16",
    "question": "How do Rule Lists (`RIPPER` / `CN2`) differ from Trees in handling rules?",
    "shortAnswer": "Ordered `IF...ELSE IF...ELSE` sequential rules drop order dependency rather than hierarchical disjoint trees.",
    "explanation": "Trees enforce disjoint order-free partitions.",
    "hint": "Parallel disjoint paths vs ordered cascade.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q17",
    "question": "Can one feature appear twice with opposite directions inside ONE rule (`Salary >= 25k AND Salary < 60k`)?",
    "shortAnswer": "Yes—brackets `[25k, 60k)` cleanly into a closed range!",
    "explanation": "Classic middle-income segment.",
    "hint": "Lower + Upper bracket.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q18",
    "question": "If a rule says `IF Attendance < 75% THEN FAIL` right at Depth 1, how many features did those students need evaluated?",
    "shortAnswer": "Strictly ONE feature (`MockScore` and `Labs` never even checked—short-circuit evaluation!).",
    "explanation": "Saves medical/quiz checks when early exit settles certainty.",
    "hint": "Short-circuit rule.",
    "level": "Intermediate",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q19",
    "question": "In compliance reporting, what does `'Rule Firing'` mean?",
    "shortAnswer": "Locating the unique Root-to-Leaf rule matching a customer's inputs to print exact reason codes.",
    "explanation": "Explainable individual decision trace.",
    "hint": "Explain 1 prediction.",
    "level": "Advanced",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q20",
    "question": "Can you prune away a single weak rule without ruining coverage?",
    "shortAnswer": "Only by collapsing BOTH sibling leaves back up into their shared Parent node—never delete 1 branch alone (`creates gap hole!`)!",
    "explanation": "Pruning removes pairs symmetrically up to parent.",
    "hint": "Maintain exhaustiveness.",
    "level": "Advanced",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q21",
    "question": "How does rule length relate to Leaf depth?",
    "shortAnswer": "`Number of AND conditions == Leaf Depth` (`before same-feature simplification`).",
    "explanation": "Depth 4 -> 4 split checks.",
    "hint": "1 clause per edge.",
    "level": "Advanced",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q22",
    "question": "Why display `<=` vs `>` cleanly inside business reports instead of raw float artifacts like `Attendance <= 74.5` when integer inputs run?",
    "shortAnswer": "Optional integer cleanup (`Attendance <= 74`) aids readability while storing exact `74.5` in production engines.",
    "explanation": "Midpoint thresholds separate adjacent ints cleanly.",
    "hint": "Integer-gap midpoint.",
    "level": "Advanced",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q23",
    "question": "What happens if an entire tree is pruned down to Depth 0?",
    "shortAnswer": "Collapses to `1` universal default rule (`IF True THEN MajorityClass`).",
    "explanation": "Prior baseline predictor.",
    "hint": "Always predicts majority.",
    "level": "Advanced",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q24",
    "question": "Why verify rule totals (`sum(Support) == N_train`) in automated tests?",
    "shortAnswer": "Confirms zero bugs in rule extraction or interval clipping.",
    "explanation": "Accounting check (`sum == 100%`).",
    "hint": "Total support sums to N.",
    "level": "Advanced",
    "codeExample": "# Decision Rules"
  },
  {
    "id": "dt-t6-q25",
    "question": "Summary of Decision Rules?",
    "shortAnswer": "Each Root-to-Leaf walk compiles into one non-overlapping IF-AND-THEN policy with exact Support and Confidence.",
    "explanation": "Bridge from ML math to human logic.",
    "hint": "1 Leaf = 1 Transparent Rule.",
    "level": "Advanced",
    "codeExample": "# Decision Rules"
  }
];

export default questions;
