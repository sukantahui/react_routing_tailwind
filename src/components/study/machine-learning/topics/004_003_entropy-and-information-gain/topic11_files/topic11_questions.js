const questions = [
  {
    "id": "ent-t11-q1",
    "question": "Calculate exact Entropy of dyadic distribution `[8, 4, 2, 2]` (`N = 16`).",
    "shortAnswer": "`1.7500 bits` (`0.5*1 + 0.25*2 + 0.125*3 + 0.125*3`).",
    "explanation": "Terminating exact fraction without calculators.",
    "hint": "Negative powers of 2.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q2",
    "question": "Parent `[10+, 6-]` (`H=0.9544`) splits into `[8+, 2-]` (`n=10`) & `[2+, 4-]` (`n=6`). Find exact Weighted Child Entropy & IG.",
    "shortAnswer": "`W_H = 0.7956` (`0.625*0.7219 + 0.375*0.9183`) -> **`IG = +0.1589 bits`**.",
    "explanation": "Reduced fractions `[5,3], [4,1], [1,2]` simplify math cleanly.",
    "hint": "`0.9544 - 0.7956`.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q3",
    "question": "Compute `SplitInfo` and `Gain Ratio` for that `[10, 6]` branch split.",
    "shortAnswer": "`SplitInfo = 0.9544`, `GainRatio = 0.1589 / 0.9544 = 0.1665`.",
    "explanation": "Branch size scatter penalizes uneven arity.",
    "hint": "Divide IG by `H([10, 6])`.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q4",
    "question": "Convert `0.6616 nats` (`natural log`) accurately into binary **bits**.",
    "shortAnswer": "`0.9544 bits` (`0.6616 / 0.69315`).",
    "explanation": "Exact agreement with `log2` formula.",
    "hint": "Divide by `ln 2`.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q5",
    "question": "Convert base-10 log sum `0.2873 hartleys` (`log₁₀`) accurately into **bits**.",
    "shortAnswer": "`0.9544 bits` (`0.2873 / 0.30103`).",
    "explanation": "Divide by `log10(2) ≈ 0.30103`.",
    "hint": "Divide by `0.30103`.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q6",
    "question": "What equals Information Content `I(x)` of an event occurring with probability `P = 1 / 64`?",
    "shortAnswer": "`6.000 bits` (`2^6 = 64`).",
    "explanation": "6 fair coin tosses equivalent.",
    "hint": "`log2(64) = 6`.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q7",
    "question": "Suppose two independent checks have `I(A) = 2 bits` (`P=1/4`) and `I(B) = 4 bits` (`P=1/16`). What is `I(A AND B)`?",
    "shortAnswer": "`2 + 4 = 6.000 bits` (`since (1/4)*(1/16) = 1/64`).",
    "explanation": "Additive surprise law.",
    "hint": "Add bit values cleanly.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q8",
    "question": "Verify `Entropy` of `[16, 0, 0, 0]` (`4`-class node holding 16 Class A items):",
    "shortAnswer": "`0.0000 bits`.",
    "explanation": "Pure homogeneity invariant to empty columns.",
    "hint": "Empty terms = 0.",
    "level": "Basic",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q9",
    "question": "Check `[4, 4, 4, 4]` (`4` equal classes): exact Entropy AND Gini!",
    "shortAnswer": "`Entropy = 2.000 bits` (`log2 4`), `Gini = 0.750` (`1 - 4*(1/16)`).",
    "explanation": "Exact maximum values for `C = 4`.",
    "hint": "`log2 4` and `1 - 1/4`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q10",
    "question": "Calculate exact Entropy of `[1/2, 1/4, 1/4]` (`[4, 2, 2]` out of `8`) mentally!",
    "shortAnswer": "`0.5*(1) + 0.25*(2) + 0.25*(2) = 0.5 + 0.5 + 0.5 = 1.5000 bits` exact!",
    "explanation": "Dyadic exact `1.5`.",
    "hint": "`0.5 + 0.5 + 0.5`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q11",
    "question": "What if `[10+, 6-]` was split into `[5+, 3-]` and `[5+, 3-]`? Quick Information Gain without computing logs!",
    "shortAnswer": "`0.0000 bits` (`both children share identical 5:3 proportion with Parent!`).",
    "explanation": "Zero ratio change -> zero Gain!",
    "hint": "Identical proportions -> 0.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q12",
    "question": "Check what happens to `IG([10+, 6-])` if split produces `[10+, 0-]` and `[0+, 6-]` cleanly:",
    "shortAnswer": "`+0.9544 bits` (`100%` of Parent entropy eliminated in 1 step!).",
    "explanation": "Pure leaf ceiling.",
    "hint": "Equal to Parent H.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q13",
    "question": "Compute `H([4, 1])` (`80/20` rule) accurately to 4 decimal places (`log2(0.8)=-0.3219, log2(0.2)=-2.3219`).",
    "shortAnswer": "`0.7219 bits` (`0.8*(0.3219) + 0.2*(2.3219) = 0.2575 + 0.4644`).",
    "explanation": "Classic 80-20 Pareto anchor value (`note: exact 0.7219`!).",
    "hint": "`0.2575 + 0.4644`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q14",
    "question": "Notice that! What is Gini of `[4, 1]` (`80/20`) for comparison against `H = 0.7219`?",
    "shortAnswer": "`0.3200` (`2 * 0.8 * 0.2`).",
    "explanation": "Quick side-by-side mental check.",
    "hint": "`2 * 0.8 * 0.2`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q15",
    "question": "If a binary dataset holds `[999+, 1-]`, estimate its Entropy range intuitively (`no full calc needed`):",
    "shortAnswer": "Tiny positive fraction near `0` (`~0.0114 bits`, `0.999*0.0014 + 0.001*9.966`)—almost completely pure!",
    "explanation": "Small `0.001` minority shrinks weighted surprise near 0.",
    "hint": "Very close to 0.01.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q16",
    "question": "In SciPy, what common argument prevents returning `0.6616` (`nats`) instead of `0.9544` (`bits`)?",
    "shortAnswer": "Pass `base=2` -> `scipy.stats.entropy([5, 3], base=2)`!",
    "explanation": "Always verify library logarithm base!",
    "hint": "`base=2`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q17",
    "question": "In `sklearn.metrics.mutual_info_score(y, x)`, what unit is returned?",
    "shortAnswer": "**Nats** (`natural base e`)—divide by `np.log(2)` cleanly to match exact textbook Information Gain in bits!",
    "explanation": "Avoids unit mismatch when verifying hand solutions.",
    "hint": "Divide by `ln(2)`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q18",
    "question": "Check `[1, 1, 1, 1, 1, 1, 1, 1]` (`8` distinct categories equally balanced). Entropy?",
    "shortAnswer": "`log2(8) = 3.0000 bits`.",
    "explanation": "Uniform power-of-two exact integer bits.",
    "hint": "`2^3 = 8`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q19",
    "question": "Could `SplitInfo` ever equal `0.000` on an actual valid 2-branch split?",
    "shortAnswer": "Only if one branch received `0` samples (`not a valid split!`)—otherwise `SplitInfo > 0` for all `2+` non-empty branches.",
    "explanation": "Prevents zero-division cleanly on non-degenerate splits.",
    "hint": "Valid split has `SplitInfo > 0`.",
    "level": "Advanced",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q20",
    "question": "How many bits of entropy sit in a fair 64-symbol alphabet (`[1/64]*64`)?",
    "shortAnswer": "`log2(64) = 6.0000 bits`.",
    "explanation": "Exact 6 binary questions distinguish 64 items (`binary search depth!`).",
    "hint": "`2^6 = 64`.",
    "level": "Advanced",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q21",
    "question": "Notice that! How does `Binary Search` over 64 sorted items (`<= 6` steps) mirror `H = log2(64) = 6` bits?!",
    "shortAnswer": "Every binary halving question removes exact `1 bit` (`log2(2)`) of remaining uncertainty (`6 steps = 6 bits`)!",
    "explanation": "Deep link between Algorithms (`O(log N)`) and Information Theory!",
    "hint": "Each halving resolves 1 bit.",
    "level": "Advanced",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q22",
    "question": "Verify `IG` identity check: if `IG = +0.35`, `Parent H = 0.90`, what MUST `Weighted Child Entropy` equal?",
    "shortAnswer": "`0.5500 bits` (`0.90 - 0.35`).",
    "explanation": "Always sums cleanly.",
    "hint": "Parent minus Gain.",
    "level": "Advanced",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q23",
    "question": "Compute `IG` of split `Parent [5, 5]` (`H=1.0`) -> `Left [5, 0]` (`n=5`), `Right [0, 5]` (`n=5`).",
    "shortAnswer": "`+1.0000 bit` (`maximum possible binary Information Gain`).",
    "explanation": "Zero leftover chaos.",
    "hint": "Full 1 bit cleared.",
    "level": "Advanced",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q24",
    "question": "What minimum percentage error check flags missing sample weights inside exam work?",
    "shortAnswer": "Checking whether `Weighted H` lies outside `[min(H_children), max(H_children)]` OR `Weighted H > H(Parent)`!",
    "explanation": "Two fail-safe arithmetic guards.",
    "hint": "Check sandwich bounds.",
    "level": "Advanced",
    "codeExample": "# Entropy Numerical Exercises"
  },
  {
    "id": "ent-t11-q25",
    "question": "Golden exam discipline across all Entropy Numerical Exercises?",
    "shortAnswer": "Reduce GCD ratios -> exploit dyadic & anchor numbers -> preserve 5 intermediate digits -> confirm `IG + W_H == P_H` & `base=2` units!",
    "explanation": "Complete numerical accuracy checklist.",
    "hint": "Reduce + 5 digits + Balance check.",
    "level": "Advanced",
    "codeExample": "# Entropy Numerical Exercises"
  }
];

export default questions;
