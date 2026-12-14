const questions = [
  {
    "id": "ent-t1-q1",
    "question": "Who introduced the mathematical concept of Entropy inside Information Theory (`1948`)?",
    "shortAnswer": "Claude Shannon (`A Mathematical Theory of Communication`, 1948).",
    "explanation": "Bridge from thermodynamics into bits & ML.",
    "hint": "Father of Info Theory.",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q2",
    "question": "What does an Entropy of `0.000 bits` tell you physically about a dataset node?",
    "shortAnswer": "`100%` purity—every single observation belongs to the exact same label (`zero uncertainty`).",
    "explanation": "Terminal leaf readiness.",
    "hint": "Total order.",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q3",
    "question": "What does `H = 1.000 bit` signify in binary classification (`Pass/Fail`)?",
    "shortAnswer": "Exact 50/50 split (`maximum possible chaos or coin-flip ambiguity`).",
    "explanation": "No guess beats blind 50% luck.",
    "hint": "Fair coin uncertainty.",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q4",
    "question": "Can Shannon Entropy EVER take a negative value (`e.g. -0.3 bits`)?",
    "shortAnswer": "Never! Since `p ∈ (0, 1]`, `-log2(p) >= 0`, so Entropy is strictly non-negative (`>= 0`).",
    "explanation": "Zero uncertainty is the absolute floor.",
    "hint": "Always `>= 0`.",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q5",
    "question": "Why does balanced 4-class Entropy equal `2.000 bits` rather than stopping at `1.000`?",
    "shortAnswer": "Requires 2 sequential binary Yes/No questions (`log2(4) = 2`) to pin down 1 of 4 equal outcomes!",
    "explanation": "Multi-class max equals `log2(C)`.",
    "hint": "4 outcomes -> 2 bits.",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q6",
    "question": "Check symmetry: why is `H([99 PASS, 1 FAIL])` identical to `H([1 PASS, 99 FAIL])`?",
    "shortAnswer": "Impurity depends solely on unordered proportion balance `{0.99, 0.01}`, invariant to which label we call positive.",
    "explanation": "Class-label permutation symmetry.",
    "hint": "H(p) == H(1-p).",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q7",
    "question": "How does `Entropy` interpret optimal Yes/No compression (`Huffman coding`)?",
    "shortAnswer": "Equals the exact minimum average bits/symbol achievable by any lossless binary prefix code!",
    "explanation": "Fundamental Shannon Source Coding Theorem.",
    "hint": "Optimal average bit rate.",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q8",
    "question": "Does changing `log2` inside Entropy to natural log `ln` (`nats`) change which split wins Root?",
    "shortAnswer": "ZERO difference—scaling EVERY node linearly by constant `ln(2)` preserves exact argmax split ranking identically!",
    "explanation": "Constant factor cancels in argmax.",
    "hint": "Rank-preserving scale change.",
    "level": "Basic",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q9",
    "question": "Which ratio gives LARGER Entropy: `[80%, 20%]` or `[55%, 45%]`?",
    "shortAnswer": "`[55%, 45%]` (`~0.993 bits` vs `~0.722 bits`)—closer to `50/50` chaos!",
    "explanation": "Dome rises monotonically toward `0.5`.",
    "hint": "Closer to 50/50 = higher H.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q10",
    "question": "Notice that! How high does binary Entropy stay even at slightly skewed `[60%, 40%]`?",
    "shortAnswer": "`0.9710 bits`—very flat dome top near `0.5`! Only strong imbalance (`90/10 -> 0.469`) pulls H steeply down!",
    "explanation": "Flat peak behavior explains subtle Gini/Entropy curves.",
    "hint": "Flat top dome around 0.5.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q11",
    "question": "In Decision Trees, do we try to **maximize** or **minimize** Child Entropy?",
    "shortAnswer": "**MINIMIZE** weighted child Entropy (`which simultaneously MAXIMIZES Information Gain!`).",
    "explanation": "Lower child disorder = cleaner classes.",
    "hint": "Seek pure leaves (0).",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q12",
    "question": "Compute balanced `8-class` Entropy (`[1/8, ..., 1/8]`) mentally without a calculator.",
    "shortAnswer": "`log2(8) = 3.000 bits`!",
    "explanation": "`2^3 = 8` uniform states.",
    "hint": "Power of 2.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q13",
    "question": "Why didn't thermodynamic heat-engine entropy involve base-2 bits directly?",
    "shortAnswer": "Physics used Boltzmann `k_B * ln(Omega)` (`molecular states`); Shannon adapted the exact `-sum p log p` functional form for discrete data symbols!",
    "explanation": "Mathematical isomorphism across disciplines.",
    "hint": "ln vs log2 scale.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q14",
    "question": "If a single-class dataset adds `500` MORE copies of that exact same single class (`20 -> 520 PASS, 0 FAIL`), how does Entropy change?",
    "shortAnswer": "Stays `0.000 bits` (`depends purely on proportions p_c, invariant to raw sample size N!`).",
    "explanation": "Scale invariance wrt population multiplier.",
    "hint": "Ratio matters, not absolute total.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q15",
    "question": "Now suppose BOTH classes double `[6 PASS, 4 FAIL]` -> `[60 PASS, 40 FAIL]`. Does Entropy change?",
    "shortAnswer": "Identical `0.9710 bits` (`proportions remain 0.60 and 0.40`).",
    "explanation": "Probabilities stay unchanged.",
    "hint": "Ratios unchanged.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q16",
    "question": "Which situation forces `Entropy = log2(C)` equality?",
    "shortAnswer": "Strictly when every class `1..C` holds identical probability `1 / C` (`Uniform distribution`).",
    "explanation": "Strict concavity guarantees unique global maximum at uniform center.",
    "hint": "Exact uniform tie.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q17",
    "question": "How does `Gini Impurity` compare numerically against `Entropy` at `[0.5, 0.5]`?",
    "shortAnswer": "`Gini = 0.500` vs `Entropy = 1.000 bit` (`exact 1:2 peak ratio`).",
    "explanation": "Gini max is half of binary Entropy max.",
    "hint": "0.50 vs 1.00.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q18",
    "question": "Does `DecisionTreeClassifier(criterion='entropy')` in `sklearn` handle multi-class automatically?",
    "shortAnswer": "Yes—computes full `Σ_{c=1..C}` sum natively without manual tuning.",
    "explanation": "Multi-class built in cleanly.",
    "hint": "Full class sum.",
    "level": "Intermediate",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q19",
    "question": "Can you calculate Entropy on an empty subset (`N = 0`)?",
    "shortAnswer": "Undefined (`0/0`); empty subsets should never be generated (`weighted contribution stays 0`).",
    "explanation": "Always verify non-empty splits `N > 0`.",
    "hint": "Guard against `N == 0`.",
    "level": "Advanced",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q20",
    "question": "What makes Entropy slightly more sensitive to small rare-class splits near `0.05` vs `Gini`?",
    "shortAnswer": "Steep logarithmic slope near `0` and `1` relative to quadratic polynomial Gini curve.",
    "explanation": "Compare blue vs green curves near `p = 0.05` in simulator!",
    "hint": "Steep dome tails.",
    "level": "Advanced",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q21",
    "question": "Why is binary Entropy curve visually flat between `0.40` and `0.60` (`0.971` to `1.000`)?",
    "shortAnswer": "Zero first derivative at exact peak `p = 0.5` (`smooth parabolic-like summit`).",
    "explanation": "Moving slightly off 50/50 barely lowers chaos until major imbalance forms.",
    "hint": "Tangent slope is zero at 0.5.",
    "level": "Advanced",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q22",
    "question": "If a dataset has `y = [1, 1, 1, 1]` and 10 irrelevant numeric features `X`, what is initial Parent Entropy?",
    "shortAnswer": "`0.000 bits`—tree terminates immediately at Depth 0 Root!",
    "explanation": "Zero splitting possible past pure root.",
    "hint": "Already pure.",
    "level": "Advanced",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q23",
    "question": "Could `Entropy` equal `0.9710` on a `1,000`-row dataset?",
    "shortAnswer": "Yes—any `60% vs 40%` (`600 vs 400`) split anywhere yields `0.9710 bits`!",
    "explanation": "Depends solely on proportions `[0.6, 0.4]`.",
    "hint": "60/40 proportion.",
    "level": "Advanced",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q24",
    "question": "What role does **Entropy** play outside Decision Trees (`Logistic Regression, Neural Networks`)?",
    "shortAnswer": "Cross-Entropy loss `H(y_true, y_hat) = H(y_true) + KL(y_true || y_hat)` trains virtually ALL modern neural classifiers!",
    "explanation": "Core loss family in deep learning.",
    "hint": "Cross-entropy neural loss.",
    "level": "Advanced",
    "codeExample": "# Entropy Concept"
  },
  {
    "id": "ent-t1-q25",
    "question": "Summarize Entropy Concept in one crisp phrase.",
    "shortAnswer": "A non-negative measure (`0` to `log₂(C)` bits) capturing expected average surprise/disorder inside class proportions.",
    "explanation": "Expected self-information.",
    "hint": "0 = pure, log2(C) = max chaos.",
    "level": "Advanced",
    "codeExample": "# Entropy Concept"
  }
];

export default questions;
