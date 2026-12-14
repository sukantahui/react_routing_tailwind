const questions = [
  {
    "id": "ent-t8-q1",
    "question": "Calculate exact Entropy of `[6 PASS, 4 FAIL]` step by step.",
    "shortAnswer": "`-(0.6)log2(0.6) - (0.4)log2(0.4) = 0.4422 + 0.5288 = 0.9710 bits`.",
    "explanation": "Near maximum binary uncertainty `1.0`.",
    "hint": "`0.4422 + 0.5288`.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q2",
    "question": "Check: why did minority `0.40` contribute MORE entropy bits (`0.5288`) than majority `0.60` (`0.4422`)?",
    "shortAnswer": "`-p log2(p)` curves highest at `p = 1/e ≈ 0.368`, very close to `0.40`!",
    "explanation": "Per-item surprisal grows rapidly below `0.5`.",
    "hint": "Closer to `1/e = 0.368` peak.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q3",
    "question": "What is Gini Impurity for that identical `[6 PASS, 4 FAIL]` dataset?",
    "shortAnswer": "`0.4800` (`1 - 0.36 - 0.16 = 0.48`).",
    "explanation": "`96%` of max Gini `0.50`, paralleling Entropy's `97.1%` of `1.00`!",
    "hint": "`2 * 0.6 * 0.4`.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q4",
    "question": "Verify exact natural-log intermediate sum (`-Σ p ln p`) before base-2 division on `[6, 4]`.",
    "shortAnswer": "`0.6730 nats`, which divided by `ln(2) = 0.69315` yields `0.9710 bits` identically!",
    "explanation": "Check units carefully.",
    "hint": "Divide nats by `ln 2`.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q5",
    "question": "Does swapping `[6 PASS, 4 FAIL]` to `[4 PASS, 6 FAIL]` alter Entropy?",
    "shortAnswer": "Identical `0.9710 bits` by exact binary symmetry.",
    "explanation": "H(p) == H(1-p).",
    "hint": "Order irrelevant.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q6",
    "question": "What happens if `[6, 4]` gets duplicated `500` times (`[3000, 2000]`)?",
    "shortAnswer": "Remains exact `0.9710 bits` (`depends solely on ratio 60/40`).",
    "explanation": "Scale invariant wrt row volume.",
    "hint": "Ratios stay 0.6 / 0.4.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q7",
    "question": "Compare `[6, 4]` (`0.9710`) with `[9, 1]` (`0.4690`): how much lower is `[9, 1]` chaos?",
    "shortAnswer": "More than cut in HALF (`52%` drop!)—strong imbalance crushes guessing surprise!",
    "explanation": "Dome drops cleanly toward edges.",
    "hint": "0.469 vs 0.971.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q8",
    "question": "On `[9, 1]` (`[0.9, 0.1]`), check percentage of total `0.4690` contributed by the rare `10%` class alone!",
    "shortAnswer": "`-0.1 * log2(0.1) = 0.3322` out of `0.4690` = **`70.8%`** of entire node Entropy!",
    "explanation": "Rare anomalies carry huge individual bits!",
    "hint": "0.3322 / 0.4690.",
    "level": "Basic",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q9",
    "question": "Verify `[10, 0]` pure node formula behavior cleanly.",
    "shortAnswer": "`-1 * log2(1) - 0 = 0.0000 bits`.",
    "explanation": "Zero surprise.",
    "hint": "`log2(1) = 0`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q10",
    "question": "Verify `[5, 5]` fair node formula behavior cleanly.",
    "shortAnswer": "`0.5*(1) + 0.5*(1) = 1.0000 bit` exact.",
    "explanation": "Flat peak maximum.",
    "hint": "`0.5 + 0.5 = 1`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q11",
    "question": "What mental approximation explains why `[0.6, 0.4]` is still `0.971` (`very close to 1.0`)?",
    "shortAnswer": "Derivative is `0` at `p = 0.5`, so small `±0.10` deviation barely steps down from flat summit (`Taylor: H(0.5 + δ) ≈ 1 - 2.885 δ² -> 1 - 0.0289 ≈ 0.971`!!).",
    "explanation": "Amazing Taylor quadratic check (`1 - 2.885*(0.1)^2 = 0.9711`)!!",
    "hint": "Quadratic flat peak Taylor law!",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q12",
    "question": "Whoa—test that Taylor trick on `[0.55, 0.45]` (`δ = 0.05`)! Instant mental Entropy?",
    "shortAnswer": "`1 - 2.885 * (0.05)^2 = 1 - 0.0072 = 0.9928 bits` (`exact = 0.9928`!!).",
    "explanation": "Works brilliantly near `0.50`!",
    "hint": "`1 - 2.89 * delta^2`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q13",
    "question": "When could `Binary Entropy` EVER rise above `1.000`?",
    "shortAnswer": "Impossible in binary (`2` classes); only `3+` multi-class data surpasses `1.0`!",
    "explanation": "Hard upper bound `log2(2) = 1`.",
    "hint": "Never above 1 for binary.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q14",
    "question": "Check `[75, 25]` (`[3, 1]`): compute exact Entropy (`log2(4/3)=0.4150`, `log2(4)=2.0`).",
    "shortAnswer": "`0.75*(0.4150) + 0.25*(2.0) = 0.3113 + 0.5000 = 0.8113 bits`.",
    "explanation": "Classic 3:1 anchor.",
    "hint": "`0.8113`.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q15",
    "question": "Notice that! How can you estimate `[6, 4]` Entropy visually directly from the Binary Curve?",
    "shortAnswer": "Locate `0.60` on x-axis just slightly right of `0.50` peak—curve hovers smoothly right near top at `~0.97`!",
    "explanation": "Visual dome literacy.",
    "hint": "Flat summit region.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q16",
    "question": "If a binary dataset of 10 rows had zero labels (`y` missing), can you compute `H(y)`?",
    "shortAnswer": "No—needs target counts `N_0, N_1` explicitly (`Entropy is a label purity score!`).",
    "explanation": "Supervised target requirement.",
    "hint": "Requires `y` counts.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q17",
    "question": "What happens in `[6, 4]` if one more `FAIL` arrives (`changing to [6, 5]`)?",
    "shortAnswer": "Balance moves closer to `50/50`, so Entropy **rises** cleanly from `0.9710` toward `0.9940` bits!",
    "explanation": "Moving toward `50/50` increases disorder.",
    "hint": "6:5 closer than 6:4.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q18",
    "question": "What happens if one more `PASS` arrives (`[6, 4] -> [7, 4]`)?",
    "shortAnswer": "Balance skews farther away from `50/50`, so Entropy **drops** cleanly from `0.9710 -> 0.9457` bits!",
    "explanation": "Moving away from `50/50` lowers disorder.",
    "hint": "7:4 less chaotic than 6:4.",
    "level": "Intermediate",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q19",
    "question": "Does `H([6, 4])` change if labels are strings `'Approved'/'Declined'` vs integers `1/0`?",
    "shortAnswer": "Zero change (`only counts matter`).",
    "explanation": "Label string independent.",
    "hint": "Nominal invariance.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q20",
    "question": "What does `H = 0.9710 bits` imply for Huffman optimal 1-row binary encoding of `[6, 4]`?",
    "shortAnswer": "Impossible to losslessly compress single independent draws below `0.9710 bits/row` on average!",
    "explanation": "Shannon coding limit.",
    "hint": "Lossless lower bound.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q21",
    "question": "In Python `calculating`, why compute `t1 = -p * np.log2(p) if p > 0 else 0.0`?",
    "shortAnswer": "Safely handles edge case `[10, 0]` (`where q=0`) without hitting `math domain error` or `NaN`.",
    "explanation": "Clean scalar guard.",
    "hint": "Check `p > 0`.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q22",
    "question": "Verify sum of positive log components `(0.4422 + 0.5288)`: why keep 4 decimal places instead of rounding `0.44 + 0.53 = 0.97`?",
    "shortAnswer": "In tight Root elections (`Gain 0.2467 vs 0.2412`), 2-decimal truncation flips split winners wrongly!",
    "explanation": "4 decimals safeguard tree order.",
    "hint": "Precision protects close ties.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q23",
    "question": "How many `bits` would an exact pure binary `[1000, 0]` node carry?",
    "shortAnswer": "`0.0000 bits`.",
    "explanation": "Always zero when 100% single label.",
    "hint": "Pure = 0.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q24",
    "question": "Why study `[6, 4]` explicitly right before Information Gain Worked Ex 2?",
    "shortAnswer": "Because `[6, 4]` (`H = 0.9710`) serves directly as the exact Parent Node split cleanly in Worked Example 2!",
    "explanation": "Connects Topic 8 Parent straight into Topic 9 splitting!",
    "hint": "Baseline for Ex 2.",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Binary Entropy"
  },
  {
    "id": "ent-t8-q25",
    "question": "Summary of Worked Example 1?",
    "shortAnswer": "Compute class fractions `[0.6, 0.4]` -> negate `p*log2(p)` terms (`0.4422 + 0.5288`) -> verify `0.9710 bits` right under `1.0` ceiling!",
    "explanation": "Clean mastery of binary dataset Entropy.",
    "hint": "`0.9710` exact!",
    "level": "Advanced",
    "codeExample": "# Worked Example 1 Binary Entropy"
  }
];

export default questions;
