const questions = [
  {
    "id": "ent-t3-q1",
    "question": "Write the standard multi-class Shannon Entropy equation cleanly.",
    "shortAnswer": "`H(S) = -Σ_{c: p_c > 0} p_c · log₂(p_c)` where `p_c = N_c / N`.",
    "explanation": "Weighted negative log probabilities.",
    "hint": "Sum over present classes.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q2",
    "question": "Why is `H(S) = Σ (N_c / N) · log₂(N / N_c)` algebraically identical without a minus sign?",
    "shortAnswer": "Because `-log₂(N_c / N) = +log₂(N / N_c)` (`reciprocal flips log sign cleanly`)!",
    "explanation": "Prevents dropping the outer minus sign by mistake.",
    "hint": "Flip ratio removes negative.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q3",
    "question": "State the factored integer exam formula avoiding nested decimal fractions inside logarithms.",
    "shortAnswer": "`H(S) = log₂(N) - (1 / N) · Σ (N_c · log₂(N_c))` (`sum over N_c > 0`).",
    "explanation": "Lets you look up clean integer logs `log2(N), log2(N_c)` directly!",
    "hint": "Factor out `N`.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q4",
    "question": "How do you avoid `0 * -inf = NaN` bugs cleanly in NumPy Entropy functions?",
    "shortAnswer": "Slice `p = p[p > 0]` FIRST before calling `np.log2(p)` (`never rely on unmasked np.where!`).",
    "explanation": "NumPy evaluates array functions eagerly before masking.",
    "hint": "Slice positive indices first.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q5",
    "question": "How do you convert Entropy computed with natural log (`ln`) into **bits**?",
    "shortAnswer": "Divide final value once by `ln(2) ≈ 0.693147`.",
    "explanation": "Change of base `log₂(x) = ln(x) / ln(2)`.",
    "hint": "Divide by `ln(2)`.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q6",
    "question": "How do you convert Entropy computed with base-10 log (`log₁₀`) into **bits**?",
    "shortAnswer": "Divide final value once by `log₁₀(2) ≈ 0.30103` (`or multiply by 3.3219`).",
    "explanation": "Change of base `log₂(x) = log₁₀(x) / log₁₀(2)`.",
    "hint": "Divide by `0.301`.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q7",
    "question": "What happens inside `-Σ p log₂(p)` if you forget to check `sum(p_c) == 1.0` (`e.g., passing raw frequencies instead of dividing by N`)?",
    "shortAnswer": "Formula outputs invalid wildly wrong numbers—probabilities `p_c` MUST sum strictly to `1.000`!",
    "explanation": "Always normalize `c / c.sum()` first.",
    "hint": "Normalize counts first.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q8",
    "question": "Verify exact formula on pure singleton `[5 PASS, 0 FAIL]` step-by-step.",
    "shortAnswer": "Skip `0 FAIL` (`0 * log2(0) = 0`); `PASS`: `-(5/5) * log2(5/5) = -1 * 0 = 0.000 bits`.",
    "explanation": "Single active term evaluates `1 * log2(1) = 0`.",
    "hint": "1 * 0 = 0.",
    "level": "Basic",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q9",
    "question": "Verify exact formula on `[3 PASS, 1 FAIL]` (`N = 4`) using Positive Flip Form.",
    "shortAnswer": "`(3/4)*log2(4/3) + (1/4)*log2(4) = 0.75*(0.4150) + 0.25*(2.0) = 0.3113 + 0.5000 = 0.8113 bits`!",
    "explanation": "Exact agreement with `[9+, 3-]` (`exact 3:1 proportion`).",
    "hint": "`0.3113 + 0.5`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q10",
    "question": "Why is `log2(p_c)` ALWAYS `<= 0` for valid class probabilities?",
    "shortAnswer": "Because `0 < p_c <= 1`, logarithm outputs `0` at `1` and negative floats below `1`.",
    "explanation": "Reason `-1` front sign flips sum back non-negative.",
    "hint": "Logs of fractions < 1 are negative.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q11",
    "question": "Does `scipy.stats.entropy([9, 5], base=2)` automatically normalize unnormalized counts `[9, 5]`?",
    "shortAnswer": "Yes! `scipy.stats.entropy` divides by `sum` automatically AND handles zero entries safely cleanly (`remember pass base=2 if you want bits instead of default base=e nats!`).",
    "explanation": "Watch SciPy's default `base=None (nats)`!",
    "hint": "Pass `base=2` in SciPy!",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q12",
    "question": "What unit does `scipy.stats.entropy([5, 5])` return WITHOUT specifying `base=2`?",
    "shortAnswer": "`0.6931 nats` (`default natural log e`), NOT `1.000 bit`!",
    "explanation": "Frequent surprise if expecting 1.0!",
    "hint": "Default `e` -> 0.693!",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q13",
    "question": "Compute `H([9, 5])` using the factored integer shortcut: `log2(14) = 3.8074`, `9*log2(9) = 28.5293`, `5*log2(5) = 11.6096`.",
    "shortAnswer": "`3.8074 - (28.5293 + 11.6096)/14 = 3.8074 - 40.1389/14 = 3.8074 - 2.8671 = 0.9403 bits`!",
    "explanation": "Matches Play Tennis parent Entropy to 4 decimals cleanly!",
    "hint": "`0.9403 bits`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q14",
    "question": "What happens if an incorrect formula omits `p_c` outside log (`computing merely -Σ log₂(p_c)`)?",
    "shortAnswer": "Adds unweighted self-information instead of expected average—breaks `[0, 1]` bounds completely (`pure rare events diverge!`).",
    "explanation": "Weighting by `p_c` is mandatory!",
    "hint": "Needs `p_c * log`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q15",
    "question": "In binary formula `-p log₂(p) - (1-p) log₂(1-p)`, how is `0` handled at `p = 0.0`?",
    "shortAnswer": "`0 * log₂(0)` is defined strictly as `0.0` via `lim_{x->0+} x log2(x) = 0`, leaving `-1 * log₂(1) = 0`.",
    "explanation": "Continuous endpoint at `[0, 1]`.",
    "hint": "Limit equals 0.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q16",
    "question": "Can `H(S)` exceed `log₂(N)` where `N` is sample row count?",
    "shortAnswer": "No! Since distinct occupied classes `C_present <= N`, `H(S) <= log₂(C_present) <= log₂(N)` always!",
    "explanation": "Upper bound check against both `C` and `N`.",
    "hint": "Classes <= Rows.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q17",
    "question": "Check `[5, 3, 2]` (`N=10`): calculate exact `H` cleanly via `flip form`!",
    "shortAnswer": "`0.5*log2(2) + 0.3*log2(10/3) + 0.2*log2(5) = 0.5(1) + 0.3(1.7370) + 0.2(2.3219) = 0.5000 + 0.5211 + 0.4644 = 1.4855 bits`!",
    "explanation": "Matches Python Topic 3 lab output `1.485475`!",
    "hint": "`1.4855` bits.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q18",
    "question": "What mental check validates whether `1.4855` is plausible for `[5, 3, 2]`?",
    "shortAnswer": "`1.4855 <= log2(3) = 1.5850` (slightly below 3-class max because `[0.5, 0.3, 0.2]` isn't quite uniform `[0.33, 0.33, 0.33]`)!",
    "explanation": "Instant sanity confirmation.",
    "hint": "Slightly below `1.585`.",
    "level": "Intermediate",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q19",
    "question": "Why does binary Entropy curve have slope `+∞` near `p=0+` and `-∞` near `p=1-`?",
    "shortAnswer": "Derivative `dH/dp = log₂((1 - p) / p)` blows up to `±∞` at boundary edges `0` and `1`!",
    "explanation": "Makes Entropy sharply sensitive to adding/removing first few minority samples near pure boundaries.",
    "hint": "Vertical edge tangent.",
    "level": "Advanced",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q20",
    "question": "Check derivative `dH/dp = log₂((1-p)/p)` at `p = 0.5`:",
    "shortAnswer": "`log₂(0.5 / 0.5) = log₂(1) = 0`—confirming flat horizontal tangent peak right at `p = 0.5`!",
    "explanation": "Exact calculus peak verification.",
    "hint": "Zero slope at 0.5.",
    "level": "Advanced",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q21",
    "question": "What second derivative `d²H/dp²` proves Entropy is **strictly concave** across `(0, 1)`?",
    "shortAnswer": "`d²H/dp² = -1 / [ ln(2) · p · (1 - p) ] < 0` strictly negative everywhere on `(0, 1)`!",
    "explanation": "Formal calculus concavity proof!",
    "hint": "Always `< 0` second derivative.",
    "level": "Advanced",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q22",
    "question": "Suppose a dataset has 2 classes coded `-1` and `+1`. Do `-1` and `+1` values enter inside `p * log2(p)`?",
    "shortAnswer": "NO! Only **counts / proportions** `[N_neg/N, N_pos/N]` enter `p_c`—target label numbers never enter!",
    "explanation": "Class symbols are strictly nominal labels.",
    "hint": "Use counts, not label values.",
    "level": "Advanced",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q23",
    "question": "Why prefer caching `np.log2` lookups or integer table logs when building large trees cleanly?",
    "shortAnswer": "Speeds up scanning thousands of candidate split counts rapidly.",
    "explanation": "Why integer-count tables remain fast.",
    "hint": "Repeated integer logs.",
    "level": "Advanced",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q24",
    "question": "If a formula sheet asks for `H(S)` of `[12 PASS, 4 FAIL]`, quick ratio step first?",
    "shortAnswer": "Divide both by `gcd=4` -> `[3, 1]`! `H([12, 4]) == H([3, 1]) == 0.8113 bits` cleanly!",
    "explanation": "Scale-invariant GCD reduction saves time!",
    "hint": "Divide by 4 -> [3,1]!",
    "level": "Advanced",
    "codeExample": "# Entropy Formula"
  },
  {
    "id": "ent-t3-q25",
    "question": "Core summary of Entropy Formula mastery?",
    "shortAnswer": "Always simplify ratios (`GCD`), filter `p_c > 0` strictly before `log₂`, keep result non-negative `<= log₂(C)`, and verify via base `2`!",
    "explanation": "Zero arithmetic bugs on exams or production code.",
    "hint": "Reduce + Mask `p>0` + Check cap.",
    "level": "Advanced",
    "codeExample": "# Entropy Formula"
  }
];

export default questions;
