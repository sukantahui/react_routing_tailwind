/**
 * Topic 1: Conditional probability
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t1-q1",
    "question": "Define Conditional Probability P(A|B) geometrically or via sample space.",
    "shortAnswer": "Ratio of overlap P(A∩B) to reduced sample universe P(B).",
    "explanation": "Only outcomes inside B remain valid candidates.",
    "hint": "Denominator shifts from 1 to P(B).",
    "level": "Basic",
    "codeExample": "p_a_given_b = count_both / count_b"
  },
  {
    "id": "nb-t1-q2",
    "question": "When can P(A|B) equal P(A)?",
    "shortAnswer": "Whenever A and B are independent events so knowing B gives zero new info about A.",
    "explanation": "Equivalently P(A∩B) = P(A)P(B).",
    "hint": "Lift = 1.0.",
    "level": "Basic",
    "codeExample": "# P(Pass|ShirtColor) == P(Pass)"
  },
  {
    "id": "nb-t1-q3",
    "question": "State the Product Rule connecting Joint and Conditional probabilities.",
    "shortAnswer": "P(A ∩ B) = P(A|B)·P(B) = P(B|A)·P(A).",
    "explanation": "Rearrangement of the conditional definition.",
    "hint": "Multiply conditional by its denominator.",
    "level": "Basic",
    "codeExample": "p_joint = p_a_given_b * p_b"
  },
  {
    "id": "nb-t1-q4",
    "question": "Why is P(Cloud|Rain) ≈ 0.98 yet P(Rain|Cloud) ≈ 0.30?",
    "shortAnswer": "Far more non-rainy cloudy days exist than rainy clear days, inflating denominator count(Cloud).",
    "explanation": "Demonstrates why P(A|B) ≠ P(B|A).",
    "hint": "Check denominator totals!",
    "level": "Basic",
    "codeExample": "# count(Cloud) >> count(Rain)"
  },
  {
    "id": "nb-t1-q5",
    "question": "What is the Sum Rule along a fixed conditioning slice B?",
    "shortAnswer": "For mutually exclusive partition {A_1..A_m}, Σ P(A_i | B) = 1.",
    "explanation": "Inside universe B, all outcomes sum to 100%.",
    "hint": "Check rows/columns of contingency table.",
    "level": "Intermediate",
    "codeExample": "P(Yes|Sunny) + P(No|Sunny) == 1.0"
  },
  {
    "id": "nb-t1-q6",
    "question": "Compute P(Yes|High) if 3 Yes and 4 No rows have High humidity.",
    "shortAnswer": "3 / (3 + 4) = 3/7 ≈ 0.4286.",
    "explanation": "High occurs 7 times total; 3 are Yes.",
    "hint": "Slice column High first.",
    "level": "Intermediate",
    "codeExample": "3 / 7"
  },
  {
    "id": "nb-t1-q7",
    "question": "What is the Chain Rule for three features P(x1, x2, x3 | C)?",
    "shortAnswer": "P(x1|C) · P(x2|x1,C) · P(x3|x1,x2,C).",
    "explanation": "Exact expansion before applying Naive independence.",
    "hint": "Condition sequentially left to right.",
    "level": "Intermediate",
    "codeExample": "# Naive Bayes drops x1, x2 from later conditions!"
  },
  {
    "id": "nb-t1-q8",
    "question": "Why do full conditional tables without independence fail in high dimensions?",
    "shortAnswer": "P(x_d | x_1..x_{d-1}, C) requires 2^d combinations—data becomes completely empty.",
    "explanation": "Exponential cell sparsity motivates Naive Bayes.",
    "hint": "Curse of dimensionality!",
    "level": "Advanced",
    "codeExample": "# d=30 binary features => 2^30 combinations!"
  },
  {
    "id": "nb-t1-q9",
    "question": "Define Conditional Independence of A and B given C.",
    "shortAnswer": "P(A, B | C) = P(A | C) · P(B | C), equivalently P(A | B, C) = P(A | C).",
    "explanation": "Once class C is known, B adds no further dependency for A.",
    "hint": "Core Naive Bayes hypothesis!",
    "level": "Intermediate",
    "codeExample": "# P(free, offer | Spam) = P(free|Spam) * P(offer|Spam)"
  },
  {
    "id": "nb-t1-q10",
    "question": "Can two dependent events become conditionally independent given a third cause C?",
    "shortAnswer": "Yes! Shoe size & reading speed correlate via age C; within fixed age C they are independent.",
    "explanation": "Common cause drives marginal correlation that vanishes inside C.",
    "hint": "Think common parent cause C -> A, C -> B.",
    "level": "Advanced",
    "codeExample": "# Common cause model: Y -> X1 and Y -> X2"
  },
  {
    "id": "nb-t1-q11",
    "question": "How do you detect Prosecutor's Fallacy in confusion matrix wording?",
    "shortAnswer": "Check whether percentage conditions on Actual Class (sensitivity) vs Predicted Flag (precision/PPV).",
    "explanation": "Sensitivity = P(+|Actual); Precision = P(Actual|+).",
    "hint": "True Positive Rate != Precision!",
    "level": "Intermediate",
    "codeExample": "TPR = TP/(TP+FN) vs Precision = TP/(TP+FP)"
  },
  {
    "id": "nb-t1-q12",
    "question": "Given P(A)=0.4, P(B)=0.5, and P(A∪B)=0.7, compute P(A|B).",
    "shortAnswer": "P(A∩B) = 0.4+0.5-0.7 = 0.2; P(A|B) = 0.2/0.5 = 0.4.",
    "explanation": "Use inclusion-exclusion first to get P(A∩B).",
    "hint": "P(A∩B) = P(A) + P(B) - P(A∪B).",
    "level": "Intermediate",
    "codeExample": "(0.4 + 0.5 - 0.7) / 0.5 == 0.4"
  },
  {
    "id": "nb-t1-q13",
    "question": "What happens to P(A|B) if A and B are mutually exclusive (disjoint) and P(B)>0?",
    "shortAnswer": "P(A|B) = 0 because P(A∩B) = 0.",
    "explanation": "If B happened, disjoint event A cannot occur.",
    "hint": "Disjoint implies zero overlap!",
    "level": "Basic",
    "codeExample": "# Disjoint != Independent!"
  },
  {
    "id": "nb-t1-q14",
    "question": "Are mutually exclusive events with non-zero probabilities independent?",
    "shortAnswer": "Never! If P(A)>0 and P(B)>0 are disjoint, P(A|B)=0 ≠ P(A).",
    "explanation": "Learning B guarantees ¬A, maximally negative dependence.",
    "hint": "Overlap = 0 vs P(A)P(B) > 0.",
    "level": "Intermediate",
    "codeExample": "0 != P(A) * P(B)"
  },
  {
    "id": "nb-t1-q15",
    "question": "In Naive Bayes training, which column frequencies yield likelihood tables?",
    "shortAnswer": "Conditional counts P(feature_value | Class_k) computed strictly inside each class subset.",
    "explanation": "Divide feature count in Class_k by Class_k count.",
    "hint": "Denominator is Class_k count (plus smoothing).",
    "level": "Basic",
    "codeExample": "count(Sunny & Play=Yes) / count(Play=Yes)"
  },
  {
    "id": "nb-t1-q16",
    "question": "How does Lift(A|B) behave when B positively predicts A?",
    "shortAnswer": "Lift = P(A|B)/P(A) > 1.0.",
    "explanation": "Signals strong conditional dependence useful in prediction.",
    "hint": ">1 means positive lift.",
    "level": "Basic",
    "codeExample": "lift = p_a_given_b / p_a"
  },
  {
    "id": "nb-t1-q17",
    "question": "What is Marginalization in a 2D probability table?",
    "shortAnswer": "Summing across rows or columns to remove an unwanted variable: P(A) = Σ_b P(A, B=b).",
    "explanation": "Recovers 1D prior/evidence directly from joint distribution.",
    "hint": "Totals sit in table margins!",
    "level": "Basic",
    "codeExample": "p_a = sum(joint_table[a].values())"
  },
  {
    "id": "nb-t1-q18",
    "question": "Can P(A|B) ever be smaller than P(A∩B)?",
    "shortAnswer": "No — since P(B) <= 1, dividing P(A∩B) by P(B) yields a value >= P(A∩B).",
    "explanation": "Dividing by fraction <=1 scales value upward or keeps equal.",
    "hint": "Check P(B) ∈ (0, 1].",
    "level": "Intermediate",
    "codeExample": "# 0.2 / 0.5 = 0.4 >= 0.2"
  },
  {
    "id": "nb-t1-q19",
    "question": "Why must you avoid dividing by count(total) when asked for P(Spam|Free)?",
    "shortAnswer": "Conditioned on Free shrinks universe to emails containing 'Free', not all inbox messages.",
    "explanation": "Total emails gives joint P(Spam ∩ Free), not conditional.",
    "hint": "Read what sits after the vertical pipe |.",
    "level": "Basic",
    "codeExample": "count(Spam & Free) / count(Free)"
  },
  {
    "id": "nb-t1-q20",
    "question": "Suppose P(Spam)=0.2, P(Free|Spam)=0.5, P(Free)=0.15. Compute Joint P(Spam∩Free) and P(Spam|Free).",
    "shortAnswer": "Joint = 0.5×0.2 = 0.10; Posterior = 0.10/0.15 ≈ 0.667.",
    "explanation": "Product rule gives intersection, division by P(Free) inverts condition.",
    "hint": "Two crisp steps!",
    "level": "Intermediate",
    "codeExample": "0.10 / 0.15"
  },
  {
    "id": "nb-t1-q21",
    "question": "What is Simpson's Paradox in conditional probability tables?",
    "shortAnswer": "An aggregate trend reverses direction when stratified conditionally by a confounding subgroup Z.",
    "explanation": "Reminds analysts to inspect subgroup-conditioned tables rather than pooled totals alone.",
    "hint": "Subgroup sizes confound pooled averages.",
    "level": "Advanced",
    "codeExample": "# Pooled pass rate reverses inside Dept A vs Dept B"
  },
  {
    "id": "nb-t1-q22",
    "question": "How does `pandas.crosstab(..., normalize='index')` vs `normalize='columns'` help in ML EDA?",
    "shortAnswer": "`index` computes row-conditioned P(Col|Row); `columns` computes column-conditioned P(Row|Col).",
    "explanation": "Instant inspection of class-conditional likelihood tables.",
    "hint": "Choose axis carefully!",
    "level": "Intermediate",
    "codeExample": "pd.crosstab(df['Class'], df['Weather'], normalize='index')"
  },
  {
    "id": "nb-t1-q23",
    "question": "If P(B|A)=0.8, P(A)=0.3, P(B)=0.4, compute P(A|B).",
    "shortAnswer": "(0.8 × 0.3) / 0.4 = 0.24 / 0.4 = 0.60.",
    "explanation": "Direct conditional inversion via joint intersection.",
    "hint": "Bayes with given P(B).",
    "level": "Basic",
    "codeExample": "(0.8 * 0.3) / 0.4 == 0.6"
  },
  {
    "id": "nb-t1-q24",
    "question": "Does Bayes' Rule still hold if conditional probability relies on continuous probability density functions?",
    "shortAnswer": "Yes, replacing probability mass P(x|C) with density f(x|C) such as Gaussian PDF.",
    "explanation": "Gaussian Naive Bayes evaluates conditional density instead of discrete counts.",
    "hint": "Foundation for Topic 4 & GaussianNB!",
    "level": "Advanced",
    "codeExample": "# f(x|mu, sigma) / integral"
  },
  {
    "id": "nb-t1-q25",
    "question": "Summarize why conditional probability sits at the center of feature likelihood tables.",
    "shortAnswer": "Training fits one conditional probability table per feature given Class_k; prediction inverts them jointly.",
    "explanation": "Without clean P(x_i|C_k) estimates, Bayesian inference cannot run.",
    "hint": "Every NB column is a conditional slice.",
    "level": "Basic",
    "codeExample": "# likelihood[c][feat][val] = P(feat=val | C=c)"
  }
];

export default questions;
