const questions = [
  {
    "id": "ent-t5-q1",
    "question": "Verify step-by-step Entropy of `[3 PASS, 1 FAIL]` (`N = 4`).",
    "shortAnswer": "`0.8113 bits` (`0.75 * log2(4/3) + 0.25 * log2(4) = 0.3113 + 0.5000`).",
    "explanation": "Same for `[6, 2]`, `[12, 4]`, `[300, 100]`.",
    "hint": "`3/4` vs `1/4`.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q2",
    "question": "Verify step-by-step Entropy of `[6, 1]` (`Humidity = Normal`, `N = 7`).",
    "shortAnswer": "`0.5917 bits` (`-(6/7)log2(6/7) - (1/7)log2(1/7) = 0.1906 + 0.4011`).",
    "explanation": "Strong purity near 86% positive.",
    "hint": "Under 0.6 bits.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q3",
    "question": "Verify step-by-step Entropy of `[3, 4]` (`Humidity = High`, `N = 7`).",
    "shortAnswer": "`0.9852 bits` (`-(3/7)log2(3/7) - (4/7)log2(4/7) = 0.5239 + 0.4613`).",
    "explanation": "Very noisy mix just slightly under `1.0` bit.",
    "hint": "4 vs 3 near tie.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q4",
    "question": "Verify `Overcast [4 Yes, 0 No]` Entropy.",
    "shortAnswer": "`0.0000 bits` (`completely pure leaf!`).",
    "explanation": "Zero uncertainty.",
    "hint": "Single class.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q5",
    "question": "Why does `H([12, 8])` equal exact `H([3, 2]) = 0.9710 bits` cleanly?",
    "shortAnswer": "Dividing both counts by GCD `4` preserves identical class proportions `[0.60, 0.40]`.",
    "explanation": "Fraction invariance.",
    "hint": "Reduce ratios first.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q6",
    "question": "Notice that in `Play Tennis`, `Sunny [2, 3]` and `Rain [3, 2]` share identical Entropy `0.9710`—why?",
    "shortAnswer": "Symmetry `H([p, 1-p]) == H([1-p, p])` regardless of class swap!",
    "explanation": "Order of class counts doesn't matter.",
    "hint": "2:3 == 3:2.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q7",
    "question": "Compute `H` of `Temperature = Mild [4 Yes, 2 No]` quickly using GCD reduction!",
    "shortAnswer": "`[4, 2] ÷ 2 = [2, 1]` -> `-(2/3)log2(2/3) - (1/3)log2(1/3) = 0.9183 bits`!",
    "explanation": "Clean 2/3 vs 1/3 benchmark.",
    "hint": "Reduce to `[2, 1]`.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q8",
    "question": "Compute `H` of `[2, 2]` (`Temperature = Hot`) or `[3, 3]` (`Windy = Strong`) mentally!",
    "shortAnswer": "`1.0000 bit` (`exact 50/50 split!`).",
    "explanation": "Any `[k, k]` pair equals exact `1.0` bit!",
    "hint": "Equal counts = 1 bit.",
    "level": "Basic",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q9",
    "question": "How much error happens if someone approximates `6/7` (`0.8571`) lazily down to `0.85`?",
    "shortAnswer": "`-(0.85)log2(0.85) - (0.15)log2(0.15) = 0.6098` vs exact `0.5917` (`over 3% error!`)—use 4 decimals!",
    "explanation": "Keep >= 4 decimal places on ratios.",
    "hint": "Precision preserves clean comparisons.",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q10",
    "question": "Check `[100, 0, 0]` 3-class node Entropy:",
    "shortAnswer": "`0.0000 bits` (`both absent classes contribute 0 cleanly`).",
    "explanation": "Pure leaf stays `0` regardless of `C` total classes.",
    "hint": "1 active class -> 0.",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q11",
    "question": "Check `[2, 2, 2]` 3-class node Entropy:",
    "shortAnswer": "`log2(3) = 1.5850 bits` (`all 3 classes equally tied at 1/3 each`).",
    "explanation": "Reduce `[2,2,2] -> [1,1,1]`.",
    "hint": "`log2(3)`.",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q12",
    "question": "Which node has **HIGHER** Entropy: `[50, 50]` or `[9, 5]`?",
    "shortAnswer": "`[50, 50]` (`1.0000 bit > 0.9403 bits`).",
    "explanation": "Balanced binary split ALWAYS beats ANY skewed split.",
    "hint": "Nothing beats 50/50 in 2 classes.",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q13",
    "question": "Which node has **HIGHER** Entropy: `[3, 1]` (`75/25`) or `[9, 1]` (`90/10`)?",
    "shortAnswer": "`[3, 1]` (`0.8113 > 0.4690`)—closer to the 50/50 summit!",
    "explanation": "More even balance = higher chaos.",
    "hint": "75% vs 90%.",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q14",
    "question": "Verify sum of positive log components for `[6, 4]` (`[0.6, 0.4]`): which class contributes slightly MORE to the `0.9710` total?",
    "shortAnswer": "Minority `4/10` contributes `+0.5288` (`0.4 * 1.3219`), while majority `6/10` contributes `+0.4422` (`0.6 * 0.7370`)!",
    "explanation": "Remember `p * (-log2 p)` peaks at `p ≈ 0.368`—closer to `0.4` than `0.6`!",
    "hint": "Notice `p = 0.4` near `1/e = 0.368`!",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q15",
    "question": "Check `Gini([9, 5])` alongside `Entropy([9, 5]) = 0.9403`: what equals Gini of Play Tennis Root?",
    "shortAnswer": "`1 - ((9/14)^2 + (5/14)^2) = 1 - (81+25)/196 = 90/196 ≈ 0.4592`.",
    "explanation": "Clean parallel comparison.",
    "hint": "`90 / 196`.",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q16",
    "question": "Wait: if a node holds `[50 Yes, 50 No, 0 Maybe]`, what is its Entropy (`not 1.585!`)?",
    "shortAnswer": "`1.0000 bit`! Absent `0 Maybe` contributes `0`, leaving strictly a 50/50 two-class mixture.",
    "explanation": "Only **occupied** (`N_c > 0`) classes raise disorder.",
    "hint": "Empty 3rd class adds 0.",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q17",
    "question": "Calculate Entropy of `[1, 1, 2]` (`4` samples across 3 classes) cleanly.",
    "shortAnswer": "`0.25*2 + 0.25*2 + 0.5*1 = 0.5 + 0.5 + 0.5 = 1.5000 bits` (`exact rational 1.5 bits!!`).",
    "explanation": "Notice dyadic probabilities `[1/4, 1/4, 1/2]` yield exact terminating decimal `1.500`!",
    "hint": "Exact Huffman lengths `2, 2, 1`!",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q18",
    "question": "Whoa—spot `[1/2, 1/4, 1/8, 1/8]`! Compute its exact Entropy instantly without a calculator!",
    "shortAnswer": "`0.5(1) + 0.25(2) + 0.125(3) + 0.125(3) = 0.5 + 0.5 + 0.375 + 0.375 = 1.7500 bits` exact!",
    "explanation": "Dyadic powers of `1/2^k` simplify `-log2` directly to integer `k`!",
    "hint": "Power of 2 denominators!",
    "level": "Intermediate",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q19",
    "question": "If a dataset has `N = 1` single sample (`[1 PASS, 0 FAIL]`), what is its Entropy?",
    "shortAnswer": "`0.0000 bits` (`pure 1-row node`).",
    "explanation": "Cannot be impure with 1 sample.",
    "hint": "Singleton is always pure.",
    "level": "Advanced",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q20",
    "question": "Does multiplying Entropy by sample count `N` (`N * H(S)`) give `Weighted Contribution` before dividing?",
    "shortAnswer": "Yes—in Weighted Entropy sum `(N_v / N) H_v = (1/N) * Σ (N_v * H_v)`!",
    "explanation": "Total bit content of subset `N_v * H_v`.",
    "hint": "Weighted sum.",
    "level": "Advanced",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q21",
    "question": "In Python, why prefer `float(cnt) / n` cleanly without rounding mid-step?",
    "shortAnswer": "Preserves 64-bit IEEE double precision (`1e-16`), preventing close split ties from flipping erroneously!",
    "explanation": "Exact split comparisons.",
    "hint": "Full float64 precision.",
    "level": "Advanced",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q22",
    "question": "What quick clue catches a bug if `calculating_entropy` outputs `1.20` on a binary `Yes/No` column?",
    "shortAnswer": "Binary Entropy CANNOT exceed `1.000 bit` (`log2(2) = 1`)—proves `sum(p) != 1` or missing minus sign or unmasked array bug!",
    "explanation": "Upper bound catch.",
    "hint": "Binary max = 1.0.",
    "level": "Advanced",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q23",
    "question": "What quick clue catches a bug if `calculating_entropy` outputs `-0.81`?",
    "shortAnswer": "Entropy CANNOT be negative—forgot `-1` multiplier in `-Σ p log2 p`!",
    "explanation": "Lower bound catch.",
    "hint": "Always >= 0.",
    "level": "Advanced",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q24",
    "question": "If `[4, 4]` splits cleanly by luck into `[2, 2]` and `[2, 2]`, what is Entropy of each child?",
    "shortAnswer": "`1.000 bit` each (`identical to Parent -> IG = 0.000`).",
    "explanation": "Proportional halves accomplish nothing.",
    "hint": "50/50 stays 50/50.",
    "level": "Advanced",
    "codeExample": "# Calculating Entropy"
  },
  {
    "id": "ent-t5-q25",
    "question": "Golden habit for calculating Entropy reliably?",
    "shortAnswer": "Count & check sum -> reduce GCD -> filter `> 0` -> compute `-p log2 p` to 4 decimals -> check `0 <= H <= log2(C)`!",
    "explanation": "Zero slips under exam pressure.",
    "hint": "5-step safe pipeline.",
    "level": "Advanced",
    "codeExample": "# Calculating Entropy"
  }
];

export default questions;
