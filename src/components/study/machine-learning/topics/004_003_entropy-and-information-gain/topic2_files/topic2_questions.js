const questions = [
  {
    "id": "ent-t2-q1",
    "question": "Define Information Content (`Self-Information I(x)`) mathematically.",
    "shortAnswer": "`I(x) = −log₂(P(x)) = log₂(1 / P(x))` bits.",
    "explanation": "Monotonically decreasing with event probability.",
    "hint": "Negative log2 prob.",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q2",
    "question": "What unit quantifies `I(x)` when logarithm uses base `2`?",
    "shortAnswer": "**Bits** (`shannons`).",
    "explanation": "Natural log uses `nats`; base 10 uses `bans/hartleys`.",
    "hint": "Base 2 = bits.",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q3",
    "question": "How much Information Content sits inside a 100% certain outcome (`P = 1.0`)?",
    "shortAnswer": "`0.000 bits` (`-log2(1) = 0`, zero surprise!).",
    "explanation": "Predictable certainty yields zero news.",
    "hint": "Certain -> 0 bits.",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q4",
    "question": "Compute `I(x)` if `P(x) = 1 / 16`.",
    "shortAnswer": "`4.000 bits` (`log2(16) = 4`).",
    "explanation": "Every halving adds `+1` bit (`1/2->1, 1/4->2, 1/8->3, 1/16->4`).",
    "hint": "`2^4 = 16`.",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q5",
    "question": "Why does cutting probability cleanly in half (`p -> p/2`) ALWAYS add exactly `+1.000 bit` to `I(x)`?",
    "shortAnswer": "`-log₂(p/2) = -log₂(p) + log₂(2) = I(p) + 1.0`!",
    "explanation": "Logarithmic scaling rule.",
    "hint": "`log2(2) = 1`.",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q6",
    "question": "How does **Entropy** derive straight from **Information Content**?",
    "shortAnswer": "Entropy is literally the weighted Expectation (`average`) of Information Content across all classes: `H = Σ p_c · I(c)`!",
    "explanation": "Bridges micro-event surprise to macro-bucket disorder.",
    "hint": "Expected value E[I].",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q7",
    "question": "Verify Additivity: `P(Rain) = 1/4` (`2 bits`) and independent `P(BusLate) = 1/8` (`3 bits`). What is `I(Rain AND BusLate)`?",
    "shortAnswer": "`2 + 3 = 5.000 bits` (`since (1/4)*(1/8) = 1/32 -> log2(32) = 5`!).",
    "explanation": "Only logarithmic functions convert products into exact sums.",
    "hint": "Bits add cleanly.",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q8",
    "question": "Notice: as `p -> 0`, why doesn't infinite `I(0) -> +∞` blow up Shannon Entropy `H`?",
    "shortAnswer": "Because `H` multiplies `p * (-log2 p)`, and `p` shrinks linearly faster than `log2(1/p)` grows (`lim_{p->0} p log p = 0` by L'Hôpital's Rule!).",
    "explanation": "Justifies `0 * log2(0) = 0` rigorously via calculus.",
    "hint": "p beats log(1/p) to 0.",
    "level": "Basic",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q9",
    "question": "Where does `I(x)` peak vs where does `p * I(x)` peak cleanly?",
    "shortAnswer": "`I(p)` explodes as `p -> 0`; individual entropy contribution `p * (-log2 p)` peaks cleanly right at **`p = 1/e ≈ 0.368`** (`0.531 bits` contribution!).",
    "explanation": "Cool calculus trivia (`d/dp [-p ln p] = -ln p - 1 = 0 => p = 1/e`).",
    "hint": "Calculus derivative = 1/e.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q10",
    "question": "Wait—check that calculus result! What equals maximum single-term `p * (-log2 p)` contribution at `p = 1/e ≈ 0.368`?",
    "shortAnswer": "`(1/e) * log2(e) ≈ 0.3679 * 1.4427 = 0.5307 bits`!",
    "explanation": "Bounded smoothly despite extreme log tail.",
    "hint": "Max single term < 0.54.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q11",
    "question": "Which delivers more Information Content when observed: a common PASS (`P=0.80`) or rare FAIL (`P=0.20`)?",
    "shortAnswer": "Rare `FAIL` (`-log2(0.20) = 2.322 bits` vs `PASS` `-log2(0.80) = 0.322 bits`)!",
    "explanation": "Rarer outcomes carry much higher surprise.",
    "hint": "Rarity carries bits.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q12",
    "question": "Why does Log-Loss (`Cross-Entropy`) in Classification equal the average surprise `I(p_hat)` on actual true outcomes?",
    "shortAnswer": "For true class `y_true = 1`, penalty is `-log(p_hat)` — literally how 'surprised/wrong' your predicted odds were!",
    "explanation": "Punishes `p_hat = 0.01` brutally when true event hits.",
    "hint": "Predicted self-information loss.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q13",
    "question": "If an event occurs with `P = 0.50`, how many bits is `I(0.5)`?",
    "shortAnswer": "`1.000 bit`.",
    "explanation": "Equals binary Entropy at 50/50 too since `0.5*1 + 0.5*1 = 1`.",
    "hint": "Fair coin = 1 bit.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q14",
    "question": "Can `I(x)` ever be negative for any valid probability `0 < P <= 1`?",
    "shortAnswer": "Never (`since log2(P) <= 0 for P <= 1, negating enforces I(x) >= 0`).",
    "explanation": "Events cannot subtract uncertainty below 0 certain baseline.",
    "hint": "Always `>= 0`.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q15",
    "question": "Why do `log₂` and `ln` differ only by a constant scale factor (~`1.4427`)?",
    "shortAnswer": "`log₂(x) = ln(x) / ln(2)` (`Change of Base rule`).",
    "explanation": "Bits (`log2`) simply scale proportional to Nats (`ln`).",
    "hint": "Divide by `ln(2)`.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q16",
    "question": "In Huffman text compression (`a=50%, b=25%, c=12.5%, d=12.5%`), check optimal prefix bit lengths matching exact `I(x)`!",
    "shortAnswer": "`a -> 1 bit ('0')`, `b -> 2 bits ('10')`, `c -> 3 bits ('110')`, `d -> 3 bits ('111')` -> matches exact `-log2(P)` integers cleanly (`average = 1.75 bits == H`)!",
    "explanation": "Exact Shannon lower coding bound reached cleanly!",
    "hint": "Dyadic probabilities hit exact `I`.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q17",
    "question": "If a 6-sided fair die rolls `'4'`, what is its exact Information Content in bits?",
    "shortAnswer": "`log₂(6) ≈ 2.585 bits` (`more than 4-sided 2 bits, less than 8-sided 3 bits`).",
    "explanation": "Fractional bits make sense across averages!",
    "hint": "`log2(6)`.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q18",
    "question": "Why do people confuse `Information Content` with `Entropy`?",
    "shortAnswer": "Same unit (`bits`), yet `I(x)` belongs to ONE single event `x` while `Entropy H(X)` averages across ALL events in random variable `X`.",
    "explanation": "Sample value vs Distribution mean.",
    "hint": "1 outcome vs weighted distribution.",
    "level": "Intermediate",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q19",
    "question": "Compute `I(x)` if `P(x) = 0.001` (1-in-1000 rarity).",
    "shortAnswer": "`log₂(1000) ≈ 9.966 bits` (virtually `10 bits` since `2^10 = 1024`).",
    "explanation": "Power-of-two mental estimate `2^10 ≈ 1000`!",
    "hint": "`2^10 = 1024`.",
    "level": "Advanced",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q20",
    "question": "How much Information Content changes if you replace `'Pass/Fail'` labels with `'1/0'`?",
    "shortAnswer": "Zero change—depends strictly on probability `P(x)`, never label strings.",
    "explanation": "Numeric probability invariant.",
    "hint": "Only odds matter.",
    "level": "Advanced",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q21",
    "question": "Suppose Event A (`p = 0.5`) happens OR Event B (`p = 0.25`) happens (`mutually exclusive`, `P(A or B) = 0.75`). Does `I(A or B) = I(A) + I(B)`?",
    "shortAnswer": "NO! Additivity `I(A) + I(B)` ONLY applies to **independent intersections (`AND`)**, NEVER sums (`OR` lowers surprise to `-log2(0.75) = 0.415 bits`!).",
    "explanation": "Union probability is HIGHER -> LOWER surprise!",
    "hint": "Intersection AND adds, Union OR shrinks!",
    "level": "Advanced",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q22",
    "question": "Why didn't Shannon define Information Content as `1 - P(x)`?",
    "shortAnswer": "Because `(1 - P(A)*P(B)) != (1 - P(A)) + (1 - P(B))` (`breaks additive independence cleanly`) AND cannot express unbounded bit scales!",
    "explanation": "Logarithm uniquely gives independence additivity.",
    "hint": "Fails additivity axiom.",
    "level": "Advanced",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q23",
    "question": "If a binary node holds `[999 PASS, 1 FAIL]`, which event drives `99.9%` of node draws vs carries highest individual `I(x)`?",
    "shortAnswer": "`PASS` drives `99.9%` of draws (`I = 0.0014 bits`); lone `FAIL` carries massive individual `I = 9.966 bits` surprise!",
    "explanation": "Weighted product `0.001 * 9.966 = 0.010` keeps Entropy tiny `0.0114 bits`!",
    "hint": "Rare shock weighted down by tiny p.",
    "level": "Advanced",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q24",
    "question": "How does `Mutual Information (Information Gain)` build atop Self-Information?",
    "shortAnswer": "Measures average reduction in `I(Y)` bits gained upon observing feature `X` (`H(Y) - H(Y|X)`).",
    "explanation": "Conditional reduction in target surprise!",
    "hint": "Expected drop in `I` bits.",
    "level": "Advanced",
    "codeExample": "# Information Content"
  },
  {
    "id": "ent-t2-q25",
    "question": "One-sentence summary of Information Content?",
    "shortAnswer": "`I(x) = −log₂(P(x))` translates single-event rarity cleanly into additive binary surprise bits whose expected mean defines Entropy!",
    "explanation": "Building block of Information Theory.",
    "hint": "Surprise atom of Entropy.",
    "level": "Advanced",
    "codeExample": "# Information Content"
  }
];

export default questions;
