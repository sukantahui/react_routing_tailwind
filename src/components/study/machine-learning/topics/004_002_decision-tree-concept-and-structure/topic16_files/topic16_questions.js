const questions = [
  {
    "id": "dt-t16-q1",
    "question": "Compute exact Gini Impurity for `[9+, 3-]` (`N = 12`).",
    "shortAnswer": "`0.3750` (`1 - (0.75^2 + 0.25^2) = 1 - 0.625`).",
    "explanation": "Simplified `3/4` vs `1/4` avoids messy 12ths.",
    "hint": "`6 / 16`.",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q2",
    "question": "Compute exact Shannon Entropy for `[9+, 3-]`.",
    "shortAnswer": "`0.8113 bits` (`-0.75*log2(0.75) - 0.25*log2(0.25)`).",
    "explanation": "Classic 75/25 reference anchor.",
    "hint": "Between 0 and 1 bit.",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q3",
    "question": "Parent `[9+, 3-]` splits into `[7+, 1-]` (`n=8`) and `[2+, 2-]` (`n=4`). Compute weighted Gini Gain.",
    "shortAnswer": "`+0.0625` (`0.3750 - 0.3125`).",
    "explanation": "`(2/3)*(14/64) + (1/3)*(0.5) = 0.3125`.",
    "hint": "`15/48 = 0.3125` child weighted.",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q4",
    "question": "Now compute **Misclassification Error Gain** on that exact split (`Parent [9,3] -> [7,1] & [2,2]`)! Compare!",
    "shortAnswer": "Parent error = `3/12 = 0.25`; Children weighted error = `(8/12)*(1/8) + (4/12)*(2/4) = 1/12 + 2/12 = 3/12 = 0.25` -> **ZERO Gain (`0.000`)** while Gini detected `+0.0625`!",
    "explanation": "Proves why Gini strictly beats Accuracy splitting!",
    "hint": "Notice `(1+2)/12 == 3/12`!",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q5",
    "question": "What is the exact Gini Impurity of `[4 Class A, 4 Class B, 4 Class C]`?",
    "shortAnswer": "`0.6667` (`2 / 3`).",
    "explanation": "`1 - 3*(1/9)`.",
    "hint": "`1 - 1/3`.",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q6",
    "question": "What is the exact Entropy of `[4 Class A, 4 Class B, 4 Class C]`?",
    "shortAnswer": "`1.5850 bits` (`log2(3)`).",
    "explanation": "All 3 probabilities equal `1/3`.",
    "hint": "`log2(3)`.",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q7",
    "question": "A binary CART tree has `1` Root + `10` Internal nodes. How many Leaves, Total Nodes, and Branches?",
    "shortAnswer": "`12` Leaves (`11+1`), `23` Nodes (`11+12`), `22` Branches (`23-1`)!",
    "explanation": "Clean structural graph audit.",
    "hint": "Splits+1, V-1.",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q8",
    "question": "What is the minimum AND maximum possible Depth of ANY binary tree with exactly `12` Leaves?",
    "shortAnswer": "Min Depth = `ceil(log2(12)) = 4`; Max skewed Depth = `12 - 1 = 11`!",
    "explanation": "Balanced vs completely linear skewed ladder.",
    "hint": "`ceil(log2(L))` to `L-1`.",
    "level": "Basic",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q9",
    "question": "Compute `α_eff` cleanly when Internal Node `t` (`R(t)=0.20`) expands into `3` leaves (`total R=0.05`).",
    "shortAnswer": "`0.0750` (`(0.20 - 0.05) / (3 - 1) = 0.15 / 2`).",
    "explanation": "Divides error reduction by `2` extra splits.",
    "hint": "Denominator is `3 - 1`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q10",
    "question": "When `ccp_alpha = 0.05` vs `ccp_alpha = 0.10`, does that `α_eff = 0.075` subtree survive?",
    "shortAnswer": "Survives (`KEPT`) at `0.05` (`< 0.075`); **PRUNED** at `0.10` (`>= 0.075`)!",
    "explanation": "Alpha acts as threshold tax per added leaf.",
    "hint": "Prune iff `alpha >= alpha_eff`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q11",
    "question": "Compute binary Gini of `[18+, 2-]` (`90/10 split`).",
    "shortAnswer": "`0.180` (`2 * 0.9 * 0.1` or `1 - 0.81 - 0.01`).",
    "explanation": "Clean mental `2*p*(1-p)` check.",
    "hint": "`2 * 0.9 * 0.1`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q12",
    "question": "For 4 equally balanced classes `[25%, 25%, 25%, 25%]`, compute exact Gini & Entropy!",
    "shortAnswer": "`Gini = 0.750` (`1 - 1/4`), `Entropy = 2.000 bits` (`log2(4)`)!",
    "explanation": "4 balanced outcomes take exact 2 binary bits.",
    "hint": "`log2(4) = 2`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q13",
    "question": "What minimum binary Depth is strictly required to classify `5` distinct species (`leaves >= 5`)?",
    "shortAnswer": "`Depth = 3` (`2^2 = 4 < 5` impossible; `2^3 = 8 >= 5` suffices!).",
    "explanation": "Check power of 2 ceiling.",
    "hint": "`2^3 >= 5`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q14",
    "question": "If a binary tree has `64` Total Branches (`Edges = 64`), how many Total Nodes (`V`), Leaves (`L`), and Splits (`S`) MUST it have?",
    "shortAnswer": "`V = 65` Nodes (`E + 1`) -> since `S + (S+1) = 2S + 1 = 65`, `S = 32` Splits and `L = 33` Leaves!",
    "explanation": "Solves `2S + 1 = V` directly in 1 algebraic step!",
    "hint": "Edges + 1 = 2*Splits + 1.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q15",
    "question": "Verify that algebra trick! Does `Total Nodes V` ALWAYS equal an **ODD** number in ANY full binary CART tree?",
    "shortAnswer": "YES (`V = 2*Splits + 1` is strictly odd, and `Edges = 2*Splits` is strictly even)! If you ever count even total nodes inside binary CART, a bug exists!",
    "explanation": "Instant invariant sanity check!",
    "hint": "`2S + 1` is always odd.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q16",
    "question": "If a node has `[6 Class 0, 2 Class 1, 2 Class 2]` (`N=10`), compute its 3-class Gini.",
    "shortAnswer": "`1 - (0.6^2 + 0.2^2 + 0.2^2) = 1 - (0.36 + 0.04 + 0.04) = 0.560`.",
    "explanation": "Full multi-class sum cleanly.",
    "hint": "`1 - 0.44`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q17",
    "question": "What happens to Gini Gain if ALL `10` rows go Left and `0` rows go Right?",
    "shortAnswer": "Gain = `0.000` (degenerate non-split rejected cleanly by CART).",
    "explanation": "Partition must separate non-empty sides.",
    "hint": "Need both sides > 0.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q18",
    "question": "If node `X` has `15` rows (`[10, 5]`) and `min_samples_leaf = 8`, why must it stay a Leaf cleanly?",
    "shortAnswer": "Minimum parent count to produce two `>= 8` children is `16 > 15`!",
    "explanation": "`15` cannot divide into two halves both `>= 8`.",
    "hint": "`2 * 8 = 16`.",
    "level": "Intermediate",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q19",
    "question": "How many candidate threshold midpoints exist for column `Age = [20, 20, 30, 30, 50]`?",
    "shortAnswer": "`2` unique midpoints (`25.0` between `20 & 30`, and `40.0` between `30 & 50`)!",
    "explanation": "Duplicates share identical splits and test once cleanly.",
    "hint": "`unique_vals - 1`.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q20",
    "question": "Compute `SSE` (`Sum of Squared Errors`) inside Regression Leaf `[10, 14, 18]` (mean `14`).",
    "shortAnswer": "`(10-14)^2 + (14-14)^2 + (18-14)^2 = 16 + 0 + 16 = 32.0` (`MSE = 32/3 = 10.67`).",
    "explanation": "Deviations squared around leaf average.",
    "hint": "Variance * n.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q21",
    "question": "What does `Gini = 0.0` AND `Entropy = 0.0` guarantee for a Regression or Classification node?",
    "shortAnswer": "Classification node holds 100% identical class label (`zero target impurity`).",
    "explanation": "Complete homogeneity.",
    "hint": "Single category only.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q22",
    "question": "At Depth 0 Root (`N=1,000`), how many points pass down Left + Right branches combined?",
    "shortAnswer": "`1,000` points total (`conservation of sample flow`).",
    "explanation": "Zero lost observations.",
    "hint": "Total conserved.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q23",
    "question": "Why does `log2(1)` equal `0` inside pure Entropy calculations (`p = 1.0`)?",
    "shortAnswer": "Because `2^0 = 1`, meaning zero bits needed when certainty is already `100%`!",
    "explanation": "`-1 * 0 = 0.000` bits.",
    "hint": "`log2(1) = 0`.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q24",
    "question": "Compute Information Gain (Entropy!) for Parent `[50, 50]` splitting cleanly into Pure Left `[50, 0]` and Pure Right `[0, 50]`.",
    "shortAnswer": "`1.000 - (0.5*0 + 0.5*0) = +1.000 bit` (`maximum possible binary Gain!`).",
    "explanation": "Complete uncertainty resolved in 1 step.",
    "hint": "`1.0 - 0.0`.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Practice Problems"
  },
  {
    "id": "dt-t16-q25",
    "question": "Final numerical verification habit before finishing ANY exam question?",
    "shortAnswer": "Check reduced fractions -> apply `(N_L/N)` weights -> verify `L=S+1` & `2^D>=C` -> sanity check signs!",
    "explanation": "Zero careless slips.",
    "hint": "Weights + bounds + parity.",
    "level": "Advanced",
    "codeExample": "# Decision Tree Practice Problems"
  }
];

export default questions;
