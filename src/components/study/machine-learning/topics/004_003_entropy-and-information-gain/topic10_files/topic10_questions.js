const questions = [
  {
    "id": "ent-t10-q1",
    "question": "State the exact Parent Entropy `H(S)` of the 14-row Play Tennis dataset (`[9 Yes, 5 No]`).",
    "shortAnswer": "`0.9403 bits`.",
    "explanation": "`-(9/14)log2(9/14) - (5/14)log2(5/14)`.",
    "hint": "Under 1.0 bit.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q2",
    "question": "Rank ALL 4 Play Tennis attributes cleanly from highest to lowest Root Information Gain!",
    "shortAnswer": "`1. Outlook (+0.2467)`, `2. Humidity (+0.1518)`, `3. Windy (+0.0481)`, `4. Temperature (+0.0292)`.",
    "explanation": "Outlook leads cleanly by `+0.095` bits.",
    "hint": "O > H > W > T.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q3",
    "question": "Which `Outlook` branch becomes a pure Leaf right at Depth 1?",
    "shortAnswer": "`Outlook = Overcast` (`4 Yes, 0 No -> H = 0.000 bits`).",
    "explanation": "Terminates immediately without splitting deeper.",
    "hint": "All 4 overcast days played.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q4",
    "question": "Notice: BOTH `Sunny [2, 3]` and `Rain [3, 2]` share what exact Entropy entering Depth 1?",
    "shortAnswer": "`0.9710 bits` each (`identical 3:2 proportion symmetry!`).",
    "explanation": "Exact Ex 1 binary ratio.",
    "hint": "`[3, 2] == 0.9710`.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q5",
    "question": "Which feature wins the internal split under `Outlook = Sunny`, and with what Gain?",
    "shortAnswer": "`Humidity` (`High=[0,3], Normal=[2,0]` -> `Weighted = 0` -> **`IG = +0.9710 bits`**!).",
    "explanation": "100% resolves Sunny branch.",
    "hint": "High=No, Normal=Yes.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q6",
    "question": "Which feature wins the internal split under `Outlook = Rain`, and with what Gain?",
    "shortAnswer": "`Windy` (`Weak=[3,0], Strong=[0,2]` -> `Weighted = 0` -> **`IG = +0.9710 bits`**!).",
    "explanation": "100% resolves Rain branch.",
    "hint": "Weak=Yes, Strong=No.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q7",
    "question": "Why didn't `Temperature` appear ANYWHERE inside the finished Play Tennis Decision Tree?",
    "shortAnswer": "All 5 leaf pockets hit `100%` pure `0.000` bits cleanly by Depth 2 using `Outlook, Humidity, Windy` alone!",
    "explanation": "Natural attribute elimination.",
    "hint": "Leaves already pure.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q8",
    "question": "Wait: what does C4.5 **Gain Ratio** score on `Outlook` vs `Humidity` at the Root Node (`Play Tennis`)?",
    "shortAnswer": "`Outlook = 0.2467 / 1.5774 = 0.1564` vs `Humidity = 0.1518 / 1.0000 = 0.1518` (`Outlook STILL wins narrowly!`).",
    "explanation": "3-way penalty closes the gap cleanly yet keeps Outlook #1!",
    "hint": "`0.1564 vs 0.1518`.",
    "level": "Basic",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q9",
    "question": "Why is `SplitInfo(Outlook)` (`1.5774`) close to `log2(3) = 1.5850`?",
    "shortAnswer": "Because its 3 branch sizes `[5, 4, 5]` out of `14` are nearly balanced `[1/3, 1/3, 1/3]`!",
    "explanation": "Even 3-way partition sits near 3-state uniform max.",
    "hint": "`[5,4,5]` near equal thirds.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q10",
    "question": "Why is `SplitInfo(Humidity)` exact `1.0000` bit?",
    "shortAnswer": "Its two branches `[High=7, Normal=7]` out of `14` form an exact 50/50 split (`H([7, 7]) = 1.000`)!",
    "explanation": "Exact binary split symmetry.",
    "hint": "`7 vs 7`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q11",
    "question": "Trace prediction for unseen day `(Sunny, Cool, High, Strong)` cleanly down the finished tree!",
    "shortAnswer": "`Outlook=Sunny` -> `Humidity=High` -> **`No`** (`Notice Windy=Strong & Temp=Cool aren't even checked!`).",
    "explanation": "Depth 2 path ignores unused/branch-irrelevant features.",
    "hint": "Check Outlook -> Humidity.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q12",
    "question": "Trace prediction for unseen day `(Rain, Hot, High, Weak)`!",
    "shortAnswer": "`Outlook=Rain` -> `Windy=Weak` -> **`Yes`**!",
    "explanation": "Gentle rain doesn't stop play (`only Strong wind under Rain stops it`).",
    "hint": "Check Outlook -> Windy.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q13",
    "question": "Trace prediction for unseen day `(Overcast, Hot, High, Strong)`!",
    "shortAnswer": "`Outlook=Overcast` -> **`Yes`** immediately at Depth 1!",
    "explanation": "Fastest single-step leaf.",
    "hint": "Overcast always Yes.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q14",
    "question": "How many Total Decision Rules (`Leaves`) exist inside the finished Play Tennis tree?",
    "shortAnswer": "`5` Rules (`Overcast`, `Sunny+High`, `Sunny+Normal`, `Rain+Weak`, `Rain+Strong`).",
    "explanation": "Every non-overcast branch splits into 2 leaves (`1 + 2 + 2 = 5`).",
    "hint": "5 leaves total.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q15",
    "question": "Notice that in `sklearn` (`binary CART`!), why can't `sklearn` build that exact `3-way Outlook` Root split in 1 node?",
    "shortAnswer": "Because `sklearn` CART forces binary splits (`<= 0.5`), splitting **`Outlook == Overcast` vs `not`** first or **`Sunny` vs `not`** sequentially across 2 binary steps!",
    "explanation": "Key ID3 multi-way vs CART binary contrast.",
    "hint": "CART is strictly 2-way.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q16",
    "question": "If a 15th row `(Overcast, Cool, High, Strong, No)` is added (`corrupting pure Overcast!`), what happens to `IG(Outlook)`?",
    "shortAnswer": "`Overcast` rises from `0.000` to `0.7219` (`[4, 1]` -> weighted `+(5/15)*0.7219`), dropping `IG(Outlook)` sharply—though check if it still beats Humidity!",
    "explanation": "Shows immediate impact of losing a pure leaf.",
    "hint": "Dirty leaf raises weighted H.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q17",
    "question": "Under `Rain`, why didn't `Humidity` win (`[1Y,1N]` High vs `[2Y,1N]` Normal -> `Weighted = 0.4*1.0 + 0.6*0.9183 = 0.9510` -> `IG = +0.020`)?",
    "shortAnswer": "`Humidity` mixes both sides cleanly inside Rain (`tiny +0.020`), whereas `Windy` splits 100% cleanly (`+0.9710`)!",
    "explanation": "Local conditional contrast.",
    "hint": "`+0.971 vs +0.020`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q18",
    "question": "Can `Windy` at `Depth 0 Root` (`IG = +0.0481`) have ZERO clue it will score `+0.9710` inside `Rain` later?",
    "shortAnswer": "Yes! That's the magic of conditional top-down trees uncovering subgroup-specific rules.",
    "explanation": "Global average hides subgroup perfection.",
    "hint": "Subgroup specialization.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q19",
    "question": "Verify `Temperature` SplitInfo `[4, 6, 4]` out of `14`: does 3-way `Temperature` sink even lower under `Gain Ratio`?",
    "shortAnswer": "`SplitInfo = 1.5567` -> `GR = 0.0292 / 1.5567 = 0.0188` (`even worse last place!`).",
    "explanation": "Both metrics drop Temperature clearly last.",
    "hint": "Weakest globally & ratio.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q20",
    "question": "Could `Overcast` in real life hold noisy samples (`e.g. storm`) so `max_depth` prevents pure memorization?",
    "shortAnswer": "Always on noisy datasets >14 rows! Play Tennis is an ideal toy pedagogical illustration of exact zero-noise ID3 splits.",
    "explanation": "Real telemetry needs depth/pruning caps.",
    "hint": "Toy clean table vs noisy world.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q21",
    "question": "If we use **Gini Gain** instead of Entropy on the 14-row Play Tennis Root, who wins Root?",
    "shortAnswer": "`Outlook` STILL wins #1 comfortably (`Gini_root=0.4592 -> Weighted=0.3429 -> +0.1163` vs `Humidity +0.0918`)!",
    "explanation": "Exact agreement between Gini & Entropy!",
    "hint": "Outlook wins both.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q22",
    "question": "Verify `Windy = Strong` (`[3 Yes, 3 No]`): why is its Entropy `1.0000` (`above Root 0.9403!`) yet `Windy` still gets POSITIVE global Gain (`+0.0481`)?",
    "shortAnswer": "Because `Windy = Weak` (`[6 Yes, 2 No] -> 0.8113`) holds 8 rows (`8/14`), pulling weighted sum cleanly down to `0.8922 < 0.9403`!",
    "explanation": "Weighted sum beats parent even if 1 child sits at 1.0!",
    "hint": "Majority bucket pulls mean below parent.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q23",
    "question": "How many unseen combinations exist across `(3 Outlooks × 3 Temps × 2 Humidities × 2 Winds)`?",
    "shortAnswer": "`36` combinations (`and ALL 36 map cleanly to deterministic predictions via our 5-rule Play Tennis tree!`).",
    "explanation": "Compresses 36-cell lookup into 5 clean paths.",
    "hint": "`3*3*2*2 = 36`.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q24",
    "question": "Why verify counts `sum(branch_sizes) == 14` on ALL 4 candidate tables before starting calculations?",
    "shortAnswer": "Prevents missing-row typos right before multiplying `(n/14)` fractions!",
    "explanation": "Audit every tally.",
    "hint": "All must sum to 14.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Root Node Selection"
  },
  {
    "id": "ent-t10-q25",
    "question": "One-line takeaway from Worked Example 3?",
    "shortAnswer": "Compute `H(S)`, compare weighted `H(S|A)` across ALL candidate columns at Root, elect max-IG `Outlook`, and recurse into impure branches cleanly!",
    "explanation": "Canonical ID3 induction mastery.",
    "hint": "Root scoreboard -> Recurse.",
    "level": "Advanced",
    "codeExample": "# Worked Example 3 Root Node Selection"
  }
];

export default questions;
