const questions = [
  {
    "id": "ent-t9-q1",
    "question": "In Worked Ex 2 (`Parent [6P, 4F], H=0.9710`), trace exact steps computing `IG(StudyHours >= 4.0)`.",
    "shortAnswer": "Left `[2,4]` (`n=6, H=0.9183`), Right `[4,0]` (`n=4, H=0`), Weighted `0.6*0.9183 = 0.5510` -> `IG = 0.9710 - 0.5510 = +0.4200 bits`.",
    "explanation": "Resolves `43.3%` of parent uncertainty.",
    "hint": "`0.9710 - 0.5510`.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q2",
    "question": "What percentage of total Parent uncertainty does `IG = +0.4200` clear out of `0.9710`?",
    "shortAnswer": "`43.25%` (`0.4200 / 0.9710`).",
    "explanation": "Relative entropy drop metric.",
    "hint": "`0.420 / 0.971`.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q3",
    "question": "Why is `H([2, 4])` equal strictly to `0.9183 bits`?",
    "shortAnswer": "`[2, 4] ÷ 2 = [1, 2]` -> `-(1/3)log2(1/3) - (2/3)log2(2/3) = 0.5283 + 0.3900 = 0.9183`.",
    "explanation": "1:2 ratio anchor value.",
    "hint": "`1/3 vs 2/3`.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q4",
    "question": "Compare `Attendance >= 75%` against `StudyHours >= 4.0` on the same 10 students.",
    "shortAnswer": "`Attendance` scores exact maximum `+0.9710` (`all children pure`) cleanly beating `StudyHours` (`+0.4200`), winning Root!",
    "explanation": "Perfect split vs partial split.",
    "hint": "`0.971 > 0.420`.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q5",
    "question": "Compute `IG` of `BirthDay Parity Noise` splitting `[6, 4]` into `[3, 2]` and `[3, 2]`.",
    "shortAnswer": "`0.0000 bits` (`both children retain exact 0.9710 entropy of Parent!`).",
    "explanation": "Useless non-informative attribute.",
    "hint": "Same proportions -> 0 gain.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q6",
    "question": "What quick arithmetic check catches a sign/weight bug right after finding `IG`?",
    "shortAnswer": "Ensure `IG + Weighted_Child_H == Parent_H` (`0.4200 + 0.5510 == 0.9710`).",
    "explanation": "Conservation check.",
    "hint": "Removed + Remaining = Start.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q7",
    "question": "Can feature `X`'s Information Gain EVER exceed `0.9710` on this `[6, 4]` dataset?",
    "shortAnswer": "Impossible (`0 <= IG <= H(S) = 0.9710` unconditionally!).",
    "explanation": "Cannot clear more bits than exist initially.",
    "hint": "Capped by Parent H.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q8",
    "question": "Notice: under `StudyHours < 4.0` (`[2P, 4F]`), what happens next at Depth 1 if `Attendance` enters Depth 1?",
    "shortAnswer": "`Attendance` cleanly separates those remaining `[2P, 4F]` down to pure leaves (`H -> 0.000`)!",
    "explanation": "Recursion resolves leftover entropy below.",
    "hint": "Next depth finishes remaining `[2, 4]`.",
    "level": "Basic",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q9",
    "question": "Check: if someone accidentally swaps weights `0.6` and `0.4` (`writing 0.4*0.9183 + 0.6*0`), what false answer do they get?",
    "shortAnswer": "`Weighted H = 0.3673 -> fake inflated IG = +0.6037`! Always match `[2+4=6]` count strictly to `0.6` weight!",
    "explanation": "Easy transposition trap on hand traces.",
    "hint": "Check `2+4=6` goes with `[2,4]`!",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q10",
    "question": "What happens if `StudyHours >= 4` is measured in minutes (`Minutes >= 240`) instead of hours?",
    "shortAnswer": "Zero change in child memberships `[2,4]` & `[4,0]` -> exact same `+0.4200` Gain!",
    "explanation": "Unit scale invariant.",
    "hint": "Minutes or hours identical.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q11",
    "question": "Now evaluate `Gini Gain` on that exact `StudyHours >= 4` split (`Parent Gini = 0.480`, `Left [2,4] Gini = 4/9 = 0.4444`, `Right [4,0] Gini = 0`).",
    "shortAnswer": "Weighted Gini = `0.6*(0.4444) + 0 = 0.2667` -> `Gini Gain = 0.480 - 0.2667 = +0.2133`!",
    "explanation": "Ranks Attendance (`+0.480`) > StudyHours (`+0.2133`) identically!",
    "hint": "`0.48 - 0.2667`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q12",
    "question": "Wait—check % of impurity cleared under Gini (`0.2133 / 0.480 = 44.4%`) vs Entropy (`43.3%`): why so remarkably close?",
    "shortAnswer": "Both concave domes agree closely on relative improvement rankings.",
    "explanation": "Strong structural alignment across criteria.",
    "hint": "`~44%` vs `~43%`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q13",
    "question": "Could a 3-way categorical split on `[6, 4]` achieve HIGHER `IG` than `+0.4200` even if ALL 3 branches stayed slightly mixed (`[3,1], [2,1], [1,2]`)?",
    "shortAnswer": "Let's check! `0.4*(0.8113) + 0.3*(0.9183) + 0.3*(0.9183) = 0.3245 + 0.5510 = 0.8755 -> IG = +0.0955 < 0.4200`—mixed branches hurt heavily unless pure!",
    "explanation": "Pure child isolation dominates gains.",
    "hint": "Numbers confirm mixture cost.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q14",
    "question": "What happens if ALL 10 records fell to `Left` (`threshold above maximum`)?",
    "shortAnswer": "`IG = 0.000` (degenerate non-split rejected).",
    "explanation": "Need non-empty sides.",
    "hint": "Empty side = 0 gain.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q15",
    "question": "In Python `worked_example_2`, why do we multiply `(sum(ch) / 10.0)` cleanly by `entropy(ch)`?",
    "shortAnswer": "Computes exact sample weight share directly inside list comprehension.",
    "explanation": "Zero hardcoding error.",
    "hint": "Dynamic sample weighting.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q16",
    "question": "Does `IG(StudyHours)` change if we multiply all training rows `5x` identically?",
    "shortAnswer": "Unchanged (`0.4200 bits`).",
    "explanation": "Ratio invariance.",
    "hint": "Invariant to row clones.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q17",
    "question": "If a single student flips label in Right `[4P, 0F]` -> `[3P, 1F]`, how does `StudyHours IG` react?",
    "shortAnswer": "Right child rises from `0 -> 0.8113`! Weighted jumps `0.5510 + 0.4*(0.8113) = 0.8755` -> `IG` plunges from `+0.42` down to `+0.095`!",
    "explanation": "Single dirty exception ruins pure-leaf IG drastically!",
    "hint": "Breaking `0.000` purity costs deeply.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q18",
    "question": "When checking `SplitInfo` on `StudyHours >= 4` (`[6, 4]` split), what equals `Gain Ratio`?",
    "shortAnswer": "`SplitInfo([6, 4]) = 0.9710`, so `GainRatio = 0.4200 / 0.9710 = 0.4325`!",
    "explanation": "Equals exact relative uncertainty reduction here because `[6, 4]` matched Parent `[6, 4]` split ratio!",
    "hint": "`0.4200 / 0.9710`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q19",
    "question": "Wait—spot that clean coincidence! Why did `GainRatio(StudyHours)` equal `43.25%` (`same as IG/H(S)`)?",
    "shortAnswer": "Purely because branch split counts `[6, 4]` happened to share the exact same `60/40` fraction as Parent label counts `[6, 4]`!",
    "explanation": "Normally `SplitInfo(feature branches)` differs cleanly from `H(S)` target entropy!",
    "hint": "Coincident 6:4 branch sizes.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q20",
    "question": "If `StudyHours` holds missing `NaN` for 2 rows out of 10, how does C4.5 adjust `IG` cleanly?",
    "shortAnswer": "Multiplies `IG` computed on the 8 known rows by `(8 / 10 = 0.80)` cleanly so incomplete features receive fair proportional penalty!",
    "explanation": "Quinlan's missing-value discount factor.",
    "hint": "Scale down by known fraction.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q21",
    "question": "Does `DecisionTreeClassifier` report Information Gain in `sklearn.metrics` directly?",
    "shortAnswer": "Available via `mutual_info_score` (`in nats!`, divide by `ln(2)` for exact bits) or computed from `.tree_.impurity`!",
    "explanation": "`sklearn.metrics.mutual_info_score` uses natural `ln` by default!",
    "hint": "Divide `mutual_info_score` by `ln 2`!",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q22",
    "question": "Check `sklearn.metrics.mutual_info_score([1]*6+[0]*4, [0]*6+[1]*4)` -> why isn't it `0.4200` right out of box?",
    "shortAnswer": "Outputs **`nats`** (`0.4200 * 0.69315 = 0.2911 nats`), NOT bits! Dividing by `math.log(2)` recovers exact `0.4200` bits cleanly!",
    "explanation": "Essential tip when matching textbook bits against SciPy/Sklearn!",
    "hint": "Always convert `nats -> bits` via `/ ln 2`!",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q23",
    "question": "Why should students inspect child ratios `[2, 4]` and `[4, 0]` BEFORE reaching for a calculator?",
    "shortAnswer": "Mental intuition spots right away: `Attendance` is 100% pure (`Winner!`) while `StudyHours` only purifies half!",
    "explanation": "Qualitative sanity before decimal details.",
    "hint": "Spot pure splits first.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q24",
    "question": "What happens next in building the full tree after electing `Attendance` (`[0,4]` & `[6,0]`)?",
    "shortAnswer": "Both children already hit `0.000` pure Entropy -> construction **terminates cleanly at Depth 1 (Decision Stump!)**!",
    "explanation": "Zero further nodes needed.",
    "hint": "Stops immediately on pure leaves.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Information Gain"
  },
  {
    "id": "ent-t9-q25",
    "question": "One-line summary of Worked Example 2?",
    "shortAnswer": "Compute Parent `H(S)`, split by candidate feature `A`, sum `(N_v/N) H(S_v)`, and subtract from `H(S)` to compare predictive power cleanly!",
    "explanation": "Standard Information Gain workflow.",
    "hint": "Parent minus Weighted Children.",
    "level": "Advanced",
    "codeExample": "# Worked Example 2 Information Gain"
  }
];

export default questions;
