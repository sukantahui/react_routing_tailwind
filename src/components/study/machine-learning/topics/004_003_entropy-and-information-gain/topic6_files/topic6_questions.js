const questions = [
  {
    "id": "ent-t6-q1",
    "question": "Write the exact definition of Weighted Child Entropy `H(S | A)`.",
    "shortAnswer": "`Σ_{v} (|S_v| / |S|) · H(S_v)`.",
    "explanation": "Weighted sum of branch entropies.",
    "hint": "Scale by child share.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q2",
    "question": "What must ALL sample weights `(|S_v| / |S|)` across a node's branches sum to?",
    "shortAnswer": "Strictly `1.000` (`Σ |S_v| == |S|`).",
    "explanation": "Exhaustive partition conservation.",
    "hint": "Sum = 100%.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q3",
    "question": "What error makes splitting off 1 pure point (`[1, 0]` + `[49, 50]`) cheat when calculating child entropy?",
    "shortAnswer": "Using unweighted `(H_1 + H_2) / 2` (`scores 0.500 fake drop vs tiny true 0.010 drop!`).",
    "explanation": "Ignores 99:1 sample imbalance.",
    "hint": "Must weight by `1/100` & `99/100`.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q4",
    "question": "When IS plain `(H_1 + H_2) / 2` actually mathematically equal to true Weighted Entropy?",
    "shortAnswer": "ONLY when Left and Right branches carry exact EQUAL sample counts (`N_1 == N_2`, e.g. `Humidity [7, 7]` out of `14`)!",
    "explanation": "`7/14 = 0.5` each.",
    "hint": "Equal child counts only.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q5",
    "question": "Verify exact Weighted Entropy for `Outlook` (`Sunny [2,3]`, `Overcast [4,0]`, `Rain [3,2]`, total `14`).",
    "shortAnswer": "`(5/14)*0.9710 + (4/14)*0 + (5/14)*0.9710 = 0.6935 bits`.",
    "explanation": "Zero contribution from pure Overcast.",
    "hint": "`(10/14) * 0.9710`.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q6",
    "question": "Verify exact Weighted Entropy for `Windy` (`Weak [6,2] -> 0.8113`, `Strong [3,3] -> 1.000`, total `14`).",
    "shortAnswer": "`(8/14)*0.8113 + (6/14)*1.000 = 0.4636 + 0.4286 = 0.8922 bits`.",
    "explanation": "Weak gain `+0.0481`.",
    "hint": "`(8*0.8113 + 6) / 14`.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q7",
    "question": "Can Weighted Child Entropy EVER sit strictly LOWER than EVERY individual child's Entropy?",
    "shortAnswer": "Never! Any convex weighted average sits strictly between `[min(H_children), max(H_children)]`!",
    "explanation": "Instant sanity check on sums.",
    "hint": "Average sits between min and max.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q8",
    "question": "Can Weighted Child Entropy EVER exceed Parent Entropy?",
    "shortAnswer": "Mathematically impossible (`weighted child <= parent` everywhere cleanly by concavity!).",
    "explanation": "Catches reversed formulas or missing weights immediately.",
    "hint": "Guaranteed `<= H(Parent)`.",
    "level": "Basic",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q9",
    "question": "Why multiply `|S_v| * H(S_v)` first and divide ONCE by `|S|` cleanly on paper?",
    "shortAnswer": "Avoids rounding intermediate decimals (`5/14 = 0.357`) separately before multiplying.",
    "explanation": "Single final division yields cleaner precision.",
    "hint": "Sum first, divide once.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q10",
    "question": "How many branches can Weighted Entropy accommodate (`2-way` vs `k-way`)?",
    "shortAnswer": "Arbitrary finite `k >= 2` branches identically (`simply sum weights across all k children`).",
    "explanation": "Works identically for CART & ID3.",
    "hint": "Any `k` works.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q11",
    "question": "What happens inside Weighted Entropy if a branch turns 100% pure (`H = 0`)?",
    "shortAnswer": "That branch contributes `0.000` cleanly to remaining weighted chaos (`pulls total Weighted H sharply down!`).",
    "explanation": "Pure subsets eliminate uncertainty completely.",
    "hint": "Zero chaos added.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q12",
    "question": "Compute Weighted Entropy if `Parent (N=20)` splits into `C1 (n=12, H=0)` & `C2 (n=8, H=1.0)`.",
    "shortAnswer": "`(12/20)*0 + (8/20)*1.0 = 0.4000 bits`.",
    "explanation": "Pure majority bucket knocks remaining bits cleanly to `0.40`.",
    "hint": "`8/20 = 0.4`.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q13",
    "question": "If ALL child branches share IDENTICAL class ratio as Parent (`e.g. [3,2]` and `[6,4]`), what equals Weighted Entropy?",
    "shortAnswer": "Equals exact `H(Parent)` (`0.9710` bits -> `IG = 0.000`).",
    "explanation": "Weighted average of identical numbers equals itself.",
    "hint": "Same ratio -> same H.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q14",
    "question": "In Information Theory textbook notation, how is Weighted Child Entropy denoted concisely?",
    "shortAnswer": "**Conditional Entropy `H(Y | A)`** (`expected uncertainty remaining about Y AFTER observing feature A`).",
    "explanation": "`IG(Y, A) = H(Y) - H(Y | A)`.",
    "hint": "`H(Y | A)`.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q15",
    "question": "Check `Conditional Entropy`: why is conditioning ALWAYS bounded by `0 <= H(Y | A) <= H(Y)`?",
    "shortAnswer": "`Information never hurts on average`! Observing attribute `A` can only reduce or preserve target uncertainty `H(Y)`.",
    "explanation": "Classic Information Theory theorem!",
    "hint": "Observing X cannot raise avg chaos of Y.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q16",
    "question": "Wait—can ONE individual child bucket (`say Child 1 [3, 3] -> H=1.00`) have higher Entropy than Parent (`[9, 5] -> H=0.94`) while total Weighted H still drops?!",
    "shortAnswer": "YES!! Notice `Windy = Strong [3, 3]` has `H=1.00 > 0.9403`! Yet `Weak [6, 2]` (`H=0.8113`) pulls Weighted Mean DOWN cleanly to `0.8922 < 0.9403`!",
    "explanation": "Subtle awesome insight! Local child chaos can jump while global average STILL improves!",
    "hint": "Windy=Strong is 1.000 yet IG > 0!",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q17",
    "question": "Why check `Σ N_v == N_parent` right BEFORE summing child contributions?",
    "shortAnswer": "Catches dropped boundary ties (`e.g. < 75` vs `> 75` dropping exact `== 75` rows!) immediately.",
    "explanation": "Total flow audit.",
    "hint": "No missing samples.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q18",
    "question": "Does swapping Left and Right branch order affect Weighted Entropy?",
    "shortAnswer": "Zero change—addition commutes cleanly (`a + b == b + a`).",
    "explanation": "Order invariant.",
    "hint": "Addition symmetry.",
    "level": "Intermediate",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q19",
    "question": "What happens if an attribute splits `Parent` into 10 branches all containing only `1` single sample?",
    "shortAnswer": "Weighted Entropy hits `0.000` blindly—beware ID3 fragmentation trap (`check Gain Ratio or CART binary cuts!`).",
    "explanation": "Why raw Gain favours high arity.",
    "hint": "Fragmented 0 chaos.",
    "level": "Advanced",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q20",
    "question": "If weighted entropy increases slightly on a test bug (`Weighted H = 0.96 > Parent H = 0.94`), what went wrong?",
    "shortAnswer": "Either mismatched counts (`Σ N_v != N`), unweighted averaging (`(1.0 + 0.92)/2`), or base mismatch (`nats` in parent vs `bits` in child!).",
    "explanation": "Impossible mathematically—100% proves calculation bug.",
    "hint": "Check weights, counts, & log base.",
    "level": "Advanced",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q21",
    "question": "How does `weighted_gini` relate structurally to `weighted_entropy`?",
    "shortAnswer": "Identical exact weighted sum formula—simply replace `H(S_v)` with `Gini(S_v)`!",
    "explanation": "Same partition structure.",
    "hint": "Swap metric inside sum.",
    "level": "Advanced",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q22",
    "question": "In our Play Tennis dataset (`Temperature`), verify `(4*1.0 + 6*0.9183 + 4*0.8113) / 14`:",
    "shortAnswer": "`(4.0000 + 5.5098 + 3.2452) / 14 = 12.7550 / 14 = 0.9111 bits`!",
    "explanation": "Tiny drop from `0.9403 -> IG = +0.0292 bits`.",
    "hint": "`0.9111`.",
    "level": "Advanced",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q23",
    "question": "Can Weighted Entropy handle missing attribute branch (`'Unknown'` as a separate category branch)?",
    "shortAnswer": "Yes—in C4.5 / explicit `Missing` encoding, `'Unknown'` forms a branch weighted by `(N_missing / N)`, OR scales IG by known sample fraction `(N_known / N)`!",
    "explanation": "Two classic C4.5 missing-data treatments.",
    "hint": "Known fraction weighting.",
    "level": "Advanced",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q24",
    "question": "Why is Weighted Entropy faster to compare across features at the same Parent node?",
    "shortAnswer": "Because `H(Parent)` is identical for ALL features—finding highest `IG` equals finding **SMALLEST Weighted Child Entropy `H(S | A)`** directly!",
    "explanation": "Saves subtracting from parent per candidate!",
    "hint": "Minimize `H(S|A)` = Maximize `IG`.",
    "level": "Advanced",
    "codeExample": "# Calculating Weighted Entropy"
  },
  {
    "id": "ent-t6-q25",
    "question": "Core summary of Calculating Weighted Entropy?",
    "shortAnswer": "Compute `(N_v / N) * H(S_v)` across all child buckets, sum totals, verify `<= H(Parent)`, and pick the smallest weighted average!",
    "explanation": "Clean exact conditional uncertainty measure.",
    "hint": "Count-weighted child chaos.",
    "level": "Advanced",
    "codeExample": "# Calculating Weighted Entropy"
  }
];

export default questions;
