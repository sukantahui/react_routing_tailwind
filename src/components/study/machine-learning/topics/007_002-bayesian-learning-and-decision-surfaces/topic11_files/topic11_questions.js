const topic11Questions = [
  {
    "id": "bs11_faq_1_p1_add",
    "question": "In Practice Problem 1, why did Batch 1 then Batch 2 equal Beta(28, 72) cleanly?",
    "answer": "Conjugate Beta successes (4+9+15=28) and failures (16+21+35=72) sum additively regardless of batch splitting.",
    "hint": "Additivity check."
  },
  {
    "id": "bs11_faq_2_p1_ord",
    "question": "What if Batch 2 arrived BEFORE Batch 1 in Problem 1?",
    "answer": "The final posterior remains identically Beta(28, 72) (`exchangeability`).",
    "hint": "Order invariance."
  },
  {
    "id": "bs11_faq_3_p2_prec",
    "question": "In Problem 2, why wasn't Posterior Mean halfway at 43.5 m?",
    "answer": "N = 9 readings at SD=3 hold precision 1.00—36x higher than prior precision 1/36 = 0.0278.",
    "hint": "Precision imbalance."
  },
  {
    "id": "bs11_faq_4_p2_sd",
    "question": "How small did Lidar uncertainty shrink after N = 9 readings in Problem 2?",
    "answer": "Standard deviation plunged from 6.0 m down to 0.986 m.",
    "hint": "Uncertainty reduction."
  },
  {
    "id": "bs11_faq_5_p3_chk",
    "question": "In Problem 3, prove why p = 0.06 triggers Review rather than Ignore or Quarantine.",
    "answer": "R(Ignore) = 80*0.06 = 4.80, R(Quarantine) = 4*0.94 = 3.76, and R(Review) = 3.00 < both!",
    "hint": "Minimum risk."
  },
  {
    "id": "bs11_faq_6_p3_out",
    "question": "If Human Review cost rises from $3 to $5 in Problem 3, does Review EVER trigger?",
    "answer": "No! Because 80p and 4(1-p) intersect at p = 4/84 = 4.76% with minimum combined cost = $3.81 < $5!",
    "hint": "Review priced out."
  },
  {
    "id": "bs11_faq_7_p4_diag",
    "question": "How fast do you compute LDA weights w = Sigma^-1 (mu_1 - mu_0) when Sigma is diagonal [[4, 0], [0, 1]]?",
    "answer": "Invert diagonals directly: [1/4 * (5-1), 1/1 * (0-2)] = [1.0, -2.0]!",
    "hint": "Diagonal inverse shortcut."
  },
  {
    "id": "bs11_faq_8_p4_mid",
    "question": "Verify Problem 4 bias b = -1 using the equal-prior midpoint shortcut.",
    "answer": "Midpoint = ([1,2]+[5,0])/2 = (3, 1); g(3,1) = 1(3) - 2(1) + b = 0 -> b = -1 immediately!",
    "hint": "Midpoint trick."
  },
  {
    "id": "bs11_faq_9_p4_prior",
    "question": "In Problem 4, what happens to hyperplane x_1 - 2x_2 - 1 = 0 if Prior P(C_1) becomes e^2 times P(C_0)?",
    "answer": "Bias shifts by +ln(e^2) = +2 -> x_1 - 2x_2 + 1 = 0 (`slides parallel toward C_0`).",
    "hint": "Prior log-odds shift."
  },
  {
    "id": "bs11_faq_10_p5_axes",
    "question": "In Problem 5, why are semi-axes of 4x_1^2 + 9x_2^2 = 36 equal to (3, 2) instead of (2, 3)?",
    "answer": "Dividing by 36 produces x_1^2/(36/4) + x_2^2/(36/9) = x_1^2/9 + x_2^2/4 = 1 -> a = sqrt(9) = 3, b = sqrt(4) = 2.",
    "hint": "Canonical denominator."
  },
  {
    "id": "bs11_faq_11_p5_steep",
    "question": "At what points along 4x_1^2 + 9x_2^2 = 36 is outward gradient ||[8x_1, 18x_2]|| steepest?",
    "answer": "At vertical poles (0, +-2) with gradient [0, +-36], compared to [+-24, 0] at horizontal tips.",
    "hint": "Vertical steepness."
  },
  {
    "id": "bs11_faq_12_p6_inv",
    "question": "In Problem 6, why didn't doubling temperature T = 1 -> T = 2 flip argmax from A to B?",
    "answer": "Dividing positive-order logits [4.2, 4.0, 1.0] by positive scalar 2.0 keeps 2.1 > 2.0 > 0.5.",
    "hint": "Order preservation."
  },
  {
    "id": "bs11_faq_13_p6_marg",
    "question": "Why did Top-2 Margin drop cleanly in Problem 6 when T increased to 2.0?",
    "answer": "Division compresses gap 4.2 - 4.0 = 0.2 down to 2.1 - 2.0 = 0.1, softening confidence differences.",
    "hint": "Gap compression."
  },
  {
    "id": "bs11_faq_14_tie",
    "question": "Suppose a 4th class D has g_D = 4.2 tied identically with g_A = 4.2: what defines x*?",
    "answer": "x* sits squarely ON the classification boundary interface separating Region A and Region D.",
    "hint": "Boundary tie."
  },
  {
    "id": "bs11_faq_15_tot_w",
    "question": "When converting Beta mean back to pseudo-sample strength, what equals alpha + beta?",
    "answer": "Total effective sample count (prior pseudo-count + all observed trials = 28 + 72 = 100 in P1).",
    "hint": "Total weight."
  },
  {
    "id": "bs11_faq_16_sqrt_n",
    "question": "Does Lidar standard error 0.986 m shrink linearly or as 1/sqrt(N) with large N?",
    "answer": "Standard deviation shrinks proportionally to sigma / sqrt(N) (`inverse square-root law`).",
    "hint": "Sqrt(N) precision law."
  },
  {
    "id": "bs11_faq_17_lda_zero",
    "question": "If two classes share mean [2, 2] yet unequal variances [1, 1] vs [4, 4], can LDA ever beat coin-flip accuracy?",
    "answer": "No—identical means yield w = 0 identically; QDA must capture the variance gap!",
    "hint": "LDA zero-signal check."
  },
  {
    "id": "bs11_faq_18_proj_chk",
    "question": "How do you confirm an orthogonal projection onto x_1 - 2x_2 - 1 = 0 is error-free?",
    "answer": "Check g(x_proj) == 0 AND verify displacement vector (x - x_proj) stays scalar-proportional to w = [1, -2].",
    "hint": "Two-part check."
  },
  {
    "id": "bs11_faq_19_ovr_dead",
    "question": "Why can Hard One-vs-Rest thresholds create blank dead zones on Problem 6's triangle?",
    "answer": "If all three continuous scores dip below fixed zero biases in a central triangle, hard sign triggers output empty sets.",
    "hint": "Dead-zone failure."
  },
  {
    "id": "bs11_faq_20_rev_exp",
    "question": "If L_FP and L_FN both increase 10x while Reject stays at $3, what happens to the Review interval?",
    "answer": "Misclassifications get much costlier while Review stays cheap—expanding the Review corridor sharply!",
    "hint": "Cost shift."
  },
  {
    "id": "bs11_faq_21_rel_boost",
    "question": "Can posterior probability P(H | D) ever decrease after seeing confirming evidence?",
    "answer": "Not unless another competing hypothesis gained an even stronger likelihood ratio boost!",
    "hint": "Relative normalization."
  },
  {
    "id": "bs11_faq_22_mul7",
    "question": "What single geometric quantity remains invariant under multiplying hyperplane weights by 7?",
    "answer": "Exact signed Euclidean margin (w^T x + b) / ||w||_2 and zero-surface location.",
    "hint": "Ray invariance."
  },
  {
    "id": "bs11_faq_23_nf",
    "question": "Why check 'Natural Frequencies (10,000 cases)' alongside Bayes equations?",
    "answer": "Catches base-rate errors, denominator omissions, and cost inversion mistakes immediately.",
    "hint": "Sanity bridge."
  },
  {
    "id": "bs11_faq_24_cmd",
    "question": "Which Python command executes Problem Verification Lab 11 independently?",
    "answer": "`python practice_bayesian_surfaces_lab.py` (pure NumPy only, zero heavy runtime libs!).",
    "hint": "Lab CLI."
  },
  {
    "id": "bs11_faq_25_t12",
    "question": "What covers Topic 12 immediately following Practice Problems?",
    "answer": "Topic 12 hosts the 130-Question Short Question Master Quiz spanning Topics 0 through 11!",
    "hint": "Final assessment."
  }
];

export default topic11Questions;
