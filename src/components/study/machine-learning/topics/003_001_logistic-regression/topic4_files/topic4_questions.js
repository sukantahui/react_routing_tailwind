/**
 * Topic 4: Logistic function
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t4-q1",
    "question": "Write the standard formula for the Logistic Sigmoid function.",
    "shortAnswer": "σ(z) = 1 / (1 + e^(-z)).",
    "explanation": "Equivalently written as e^z / (1 + e^z), mapping any real z smoothly onto (0, 1).",
    "hint": "Reciprocal of 1 plus exp(-z).",
    "level": "Basic",
    "codeExample": "sigma = 1.0 / (1.0 + math.exp(-z))"
  },
  {
    "id": "logreg-t4-q2",
    "question": "What is the exact value of σ(0)?",
    "shortAnswer": "0.50.",
    "explanation": "At z=0, e^0 = 1, giving 1 / (1 + 1) = 0.50.",
    "hint": "Exact midpoint between 0 and 1.",
    "level": "Basic",
    "codeExample": "# sigma(0) = 1 / (1 + 1) = 0.5"
  },
  {
    "id": "logreg-t4-q3",
    "question": "What are the horizontal asymptotes of the Logistic function?",
    "shortAnswer": "y = 0 as z -> -∞ and y = 1 as z -> +∞.",
    "explanation": "Strictly bounded inside the open interval (0, 1) for all finite z.",
    "hint": "Never dips below 0 or rises above 1.",
    "level": "Basic",
    "codeExample": "# Range is strictly (0, 1)"
  },
  {
    "id": "logreg-t4-q4",
    "question": "Why is Sigmoid preferred over a binary Step function during model training?",
    "shortAnswer": "Sigmoid is smooth and differentiable everywhere, whereas a step function has zero slope everywhere except a jump discontinuity.",
    "explanation": "Gradient Descent relies on smooth slopes to know which way weights should move.",
    "hint": "Zero slope = gradient descent stalls blindly!",
    "level": "Basic",
    "codeExample": "# Step derivative is 0 almost everywhere; Sigmoid derivative > 0"
  },
  {
    "id": "logreg-t4-q5",
    "question": "Prove the derivative of σ(z) cleanly.",
    "shortAnswer": "dσ/dz = σ(z) · (1 - σ(z)).",
    "explanation": "Applying quotient/chain rule on (1+e^(-z))^-1 gives e^(-z)/(1+e^(-z))^2 = [1/(1+e^(-z))] · [e^(-z)/(1+e^(-z))] = σ(z)(1-σ(z)).",
    "hint": "Split squared denominator into two factors.",
    "level": "Advanced",
    "codeExample": "dsig = p * (1.0 - p)"
  },
  {
    "id": "logreg-t4-q6",
    "question": "What is the maximum possible derivative of Sigmoid, and where does it occur?",
    "shortAnswer": "0.25 at z = 0.",
    "explanation": "Maximizing p(1-p) occurs at p=0.5, giving 0.5 × 0.5 = 0.25.",
    "hint": "Peak slope right through the 50% mark.",
    "level": "Intermediate",
    "codeExample": "assert abs(0.5 * (1 - 0.5) - 0.25) < 1e-12"
  },
  {
    "id": "logreg-t4-q7",
    "question": "State the symmetry identity of the Logistic curve.",
    "shortAnswer": "σ(-z) = 1 - σ(z).",
    "explanation": "Because 1/(1+e^z) = (1+e^z - e^z)/(1+e^z) = 1 - e^z/(1+e^z) = 1 - 1/(1+e^(-z)).",
    "hint": "Flipping sign around 0 mirrors around 0.5!",
    "level": "Intermediate",
    "codeExample": "# sigma(-2) = 1 - sigma(2) = 0.1192"
  },
  {
    "id": "logreg-t4-q8",
    "question": "How does increasing weight |w| affect the visual shape of σ(w·x + b)?",
    "shortAnswer": "Makes the S-curve steeper and sharper around the transition point.",
    "explanation": "As |w| -> ∞, σ(w·x + b) converges closely toward a vertical step gate.",
    "hint": "Large w creates sharp threshold transitions.",
    "level": "Basic",
    "codeExample": "# w=0.5 gradual ramp; w=5.0 steep cliff"
  },
  {
    "id": "logreg-t4-q9",
    "question": "What happens visually when w becomes negative (w < 0)?",
    "shortAnswer": "The S-curve flips downward from 1 on the left to 0 on the right.",
    "explanation": "Useful whenever larger input x decreases event likelihood (e.g., higher income reducing default risk).",
    "hint": "Decreasing probability as feature increases.",
    "level": "Basic",
    "codeExample": "# w = -1.5 => high x gives low probability"
  },
  {
    "id": "logreg-t4-q10",
    "question": "How does bias b affect σ(w·x + b)?",
    "shortAnswer": "Shifts the curve horizontally left or right without altering steepness.",
    "explanation": "Specifically, the 50% crossing point solves w·x + b = 0 -> x* = -b / w.",
    "hint": "Horizontal shift controller.",
    "level": "Basic",
    "codeExample": "x_star = -b / w"
  },
  {
    "id": "logreg-t4-q11",
    "question": "Why can `1 / (1 + math.exp(-z))` crash in Python for large negative z?",
    "shortAnswer": "Because `-z` is hugely positive (e.g. +1000), overflowing IEEE 754 float64 (~exp(709.78) max).",
    "explanation": "Guard by branching: when z < 0, evaluate `math.exp(z) / (1 + math.exp(z))` instead!",
    "hint": "Always branch on sign(z) in production.",
    "level": "Intermediate",
    "codeExample": "ez = math.exp(z); p = ez / (1.0 + ez)  # Safe for z < 0"
  },
  {
    "id": "logreg-t4-q12",
    "question": "What is the inverse function of Sigmoid?",
    "shortAnswer": "The Logit (log-odds) function: ln(p / (1 - p)).",
    "explanation": "Composing logit(σ(z)) returns exact z for all real inputs.",
    "hint": "Sigmoid: ℝ -> (0,1); Logit: (0,1) -> ℝ.",
    "level": "Intermediate",
    "codeExample": "z = math.log(p / (1.0 - p))"
  },
  {
    "id": "logreg-t4-q13",
    "question": "Contrast Sigmoid vs Tanh mathematically.",
    "shortAnswer": "tanh(z) = 2·σ(2z) - 1, mapping ℝ into (-1, +1) centered at 0 instead of 0.5.",
    "explanation": "Sigmoid stays the standard output head for probabilities because [0, 1] fits probability axioms.",
    "hint": "Tanh is zero-centered; Sigmoid is probability-bounded.",
    "level": "Intermediate",
    "codeExample": "tanh_z = 2 * sigmoid(2 * z) - 1"
  },
  {
    "id": "logreg-t4-q14",
    "question": "Why do saturation tails of Sigmoid hurt MSE loss yet NOT hurt Log-Loss?",
    "shortAnswer": "With MSE, gradient includes σ'(z) ≈ 0 at confident errors; with Log-Loss, σ'(z) cancels out leaving clean error (p - y)!",
    "explanation": "One of the most beautiful cancellations in ML calculus.",
    "hint": "Cross-entropy rescues flat tail stalls!",
    "level": "Advanced",
    "codeExample": "# d(BCE)/dz = (p - y) cleanly! No vanishing factor!"
  },
  {
    "id": "logreg-t4-q15",
    "question": "Compute approximate σ(+2) and σ(-2) mentally.",
    "shortAnswer": "σ(2) ≈ 0.881; σ(-2) ≈ 0.119.",
    "explanation": "Remember key anchors: σ(0)=0.5, σ(1)≈0.73, σ(2)≈0.88, σ(3)≈0.95.",
    "hint": "Anchors speed up exam numeric estimation.",
    "level": "Intermediate",
    "codeExample": "# e^-2 ~ 0.1353 => 1/1.1353 ~ 0.8808"
  },
  {
    "id": "logreg-t4-q16",
    "question": "If σ(z) = 0.731, estimate z.",
    "shortAnswer": "z ≈ +1.0.",
    "explanation": "Checking: 1 / (1 + e^-1) = 1 / (1 + 0.3679) ≈ 0.7311.",
    "hint": "Classic anchor z = 1!",
    "level": "Intermediate",
    "codeExample": "# z = ln(0.731 / 0.269) ~ +1.0"
  },
  {
    "id": "logreg-t4-q17",
    "question": "Why is Sigmoid strictly monotonic?",
    "shortAnswer": "Its derivative σ(z)(1 - σ(z)) is strictly > 0 for every finite z ∈ ℝ.",
    "explanation": "Monotonicity guarantees higher logit z strictly produces higher probability p without rank reversals.",
    "hint": "Order-preserving bijection between (-∞, +∞) and (0, 1).",
    "level": "Intermediate",
    "codeExample": "# z1 < z2 => sigmoid(z1) < sigmoid(z2) always"
  },
  {
    "id": "logreg-t4-q18",
    "question": "How is Sigmoid related to the Fermi-Dirac distribution in physics / Softmax?",
    "shortAnswer": "It matches the two-state Boltzmann/Softmax probability e^z / (e^0 + e^z).",
    "explanation": "Every discipline rediscovered the same clean ratio form.",
    "hint": "Softmax for K=2 with one reference score 0.",
    "level": "Advanced",
    "codeExample": "# exp(z) / (exp(0) + exp(z))"
  },
  {
    "id": "logreg-t4-q19",
    "question": "Can Sigmoid represent non-monotonic probabilities (e.g., risk high at age 5 AND age 85, low at 35)?",
    "shortAnswer": "Not directly on raw linear feature x alone; requires polynomial x² or binning features first.",
    "explanation": "Logistic curve over linear x always rises or falls monotonically.",
    "hint": "Include age² to allow U-shaped logit!",
    "level": "Intermediate",
    "codeExample": "z = w1*age + w2*(age**2) + b"
  },
  {
    "id": "logreg-t4-q20",
    "question": "What happens at |z| >= 35 in floating point?",
    "shortAnswer": "σ(35) ≈ 0.9999999999999993, saturating within 1e-15 of 1.0.",
    "explanation": "When computing log(p), clamping p to [1e-15, 1 - 1e-15] prevents math domain errors.",
    "hint": "Avoid log(0) crashes during loss evaluation.",
    "level": "Intermediate",
    "codeExample": "p = min(max(p, 1e-15), 1 - 1e-15)"
  },
  {
    "id": "logreg-t4-q21",
    "question": "Compare Sigmoid vs ReLU in hidden vs output layers.",
    "shortAnswer": "ReLU is used inside hidden neural layers to avoid vanishing gradients; Sigmoid stays at binary output heads to emit [0, 1] probabilities.",
    "explanation": "Because Sigmoid max slope is 0.25, chaining many Sigmoid layers shrinks gradients exponentially.",
    "hint": "Output probability layer = Sigmoid; hidden layer = ReLU.",
    "level": "Intermediate",
    "codeExample": "# Output head probability = sigmoid(z)"
  },
  {
    "id": "logreg-t4-q22",
    "question": "How do you find x* where probability equals 0.80 instead of 0.50?",
    "shortAnswer": "Solve w·x* + b = ln(0.80 / 0.20) = ln(4) ≈ 1.386.",
    "explanation": "Moving probability target shifts threshold uniformly along the x-axis.",
    "hint": "Any fixed probability τ translates cleanly to linear logit ln(τ/(1-τ)).",
    "level": "Advanced",
    "codeExample": "x_80 = (math.log(4.0) - b) / w"
  },
  {
    "id": "logreg-t4-q23",
    "question": "Check what σ(z) equals if z = ln(3).",
    "shortAnswer": "1 / (1 + 1/3) = 3/4 = 0.75!",
    "explanation": "Because e^(-ln(3)) = 1/3 cleanly.",
    "hint": "Log and exp cancel directly!",
    "level": "Intermediate",
    "codeExample": "# sigma(ln(k)) = k / (k + 1) => sigma(ln(3)) = 0.75"
  },
  {
    "id": "logreg-t4-q24",
    "question": "Verify general identity: What is σ(ln(k)) for any positive odds ratio k?",
    "shortAnswer": "k / (k + 1)!",
    "explanation": "For k=1 -> 1/2 = 0.5; for k=3 -> 3/4 = 0.75; for k=9 -> 9/10 = 0.90!",
    "hint": "Odds p/(1-p)=k solves straight back to p=k/(k+1)!",
    "level": "Advanced",
    "codeExample": "p_from_odds = lambda k: k / (k + 1.0)"
  },
  {
    "id": "logreg-t4-q25",
    "question": "Why is σ'(z) = σ(z)(1 - σ(z)) computationally valuable in software?",
    "shortAnswer": "Once you store forward probability `p = σ(z)`, computing its gradient costs one multiply + subtract with zero extra exp() calls!",
    "explanation": "Hardware & NumPy vector loops run twice as fast.",
    "hint": "Reuse `p` directly!",
    "level": "Basic",
    "codeExample": "grad_z = p * (1.0 - p)"
  }
];

export default questions;
