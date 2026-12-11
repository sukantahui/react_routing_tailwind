/**
 * Topic 11: Worked Example 2: Manual MSE calculation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t11-q1",
    "question": "From Worked Example 2's 5 students with errors [+2, -3, +3, -4, +2], verify SSE and MSE.",
    "answer": "SSE = 4+9+9+16+4 = 42 -> MSE = 42/5 = 8.40 marks².",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q2",
    "question": "What units carry MSE = 8.40 in this marks model?",
    "answer": "Squared marks (marks²).",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q3",
    "question": "What is `(-4)²` cleanly without sign mistakes?",
    "answer": "+16 (every squared real number is non-negative).",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q4",
    "question": "Why shouldn't anyone calculate `(Σe_i)² / n` instead of `Σ(e_i²) / n`?",
    "answer": "Σe_i = 0 would produce 0² / 5 = 0 instead of true MSE 8.40!",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q5",
    "question": "Compute MSE for actuals [10, 14, 18] and predictions [12, 12, 20].",
    "answer": "Errors = [-2, +2, -2]; Squares = [4, 4, 4]; SSE = 12 -> MSE = 12 / 3 = 4.0 units².",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q6",
    "question": "How does SSE relate directly to MSE?",
    "answer": "SSE = n · MSE (equivalently MSE = SSE / n).",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q7",
    "question": "Compare Baseline Mean Dummy MSE on [62, 74, 68, 85, 91] vs Model MSE = 8.40.",
    "answer": "ȳ = 76; TSS = 196+4+64+81+225 = 570 -> Dummy MSE = 570/5 = 114.0 marks² >> 8.40!",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q8",
    "question": "From Dummy MSE = 114.0 and Model MSE = 8.40, compute R² immediately.",
    "answer": "R² = 1 - 8.40 / 114.0 = 1 - 0.0737 = 0.9263 (92.63% explained!).",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q9",
    "question": "If predictions were scaled by error factor 2 (errors [-4, +6, ...]), how does MSE change?",
    "answer": "Multiplies by 2² = 4× -> 8.40 × 4 = 33.60 marks².",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q10",
    "question": "Why can't MSE ever equal a negative number?",
    "answer": "Sum of non-negative squares divided by positive count n is strictly >= 0.",
    "level": "Basic"
  },
  {
    "id": "eval-t11-q11",
    "question": "If Abhronila's error jumps from -4 to -12 (`3×`), calculate exact new SSE and new MSE.",
    "answer": "4 + 9 + 9 + 144 + 4 = 170 -> MSE = 170 / 5 = 34.00 marks²!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q12",
    "question": "Notice `MAE` only rose from 2.80 to 4.40 under that -12 spike while MSE surged from 8.40 to 34.00! Quantify both percentage jumps.",
    "answer": "MAE rose +57%, whereas MSE surged +305% (over 5× faster)!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q13",
    "question": "If those 5 rows were TRAINING points used to fit a 1-feature SLR line, what equals unbiased noise variance `s_e²`?",
    "answer": "42 / (5 - 2) = 14.00 marks² (distinct from evaluation MSE = 8.40).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q14",
    "question": "Verify `MSE = Bias² + ErrorVar` on errors [+2, -3, +3, -4, +2].",
    "answer": "Bias ē = 0 -> Bias² = 0; Var(e) = 8.40 -> 0 + 8.40 = 8.40!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q15",
    "question": "Now add systematic offset +2 to every error (new errors [+4, -1, +5, -2, +4]). Compute MSE directly AND via Bias² + Var!",
    "answer": "Squares = [16, 1, 25, 4, 16] -> SSE = 62 -> MSE = 12.40! Check: ē = +2 (Bias² = 4) + Var(8.40) = 12.40 exact match!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q16",
    "question": "How does `MSE = 8.40` change if all actuals and predictions convert from 100-mark scale to percentage out of 1.0 (÷ 100)?",
    "answer": "MSE divides by 100² = 10,000 -> 0.00084.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q17",
    "question": "Why does Row 4 alone contribute `16 / 42 = 38.1%` of total SSE here?",
    "answer": "Squaring amplifies larger errors quadratically ahead of smaller ±2 misses.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q18",
    "question": "Can SSE equal 42 while MAE equals 2.0 across 5 rows? Check feasibility (`MAE² <= MSE`).",
    "answer": "Yes! MAE² = 4.0 <= MSE = 8.40 easily satisfies Cauchy-Schwarz.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q19",
    "question": "What happens to MSE if you reverse `(ŷ_i - y_i)²` instead of `(y_i - ŷ_i)²`?",
    "answer": "Unchanged identically because (-u)² = u².",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q20",
    "question": "Write Python list comprehension computing MSE cleanly from `y`, `yh`.",
    "answer": "`sum((a - b) ** 2 for a, b in zip(y, yh)) / len(y)`.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t11-q21",
    "question": "Check maximum possible single-row share inside MSE for n = 5 when MAE = 2.80 (total |e| = 14).",
    "answer": "Putting ALL 14 on 1 row gives SSE = 14² = 196 -> max MSE = 39.20 (`(2.80 * sqrt(5))²`!).",
    "level": "Advanced"
  },
  {
    "id": "eval-t11-q22",
    "question": "Express analytical partial derivative ∂MSE/∂b₁ used to verify OLS optimum.",
    "answer": "-(2/n) · Σ x_i · e_i = 0 directly at OLS fit.",
    "level": "Advanced"
  },
  {
    "id": "eval-t11-q23",
    "question": "If target variable suffers independent additive rounding noise ±0.5 Uniform(-0.5, 0.5) (Var = 1/12), how much irreducible MSE adds?",
    "answer": "Expected MSE shifts upward cleanly by Var(rounding) = 1/12 ≈ 0.0833.",
    "level": "Advanced"
  },
  {
    "id": "eval-t11-q24",
    "question": "Show how `MSE_combined` merges two separate test splits of sizes n₁ and n₂ with known MSE₁ and MSE₂.",
    "answer": "Weighted average: `(n₁·MSE₁ + n₂·MSE₂) / (n₁ + n₂)` — NEVER take unweighted `(MSE₁ + MSE₂)/2` unless `n₁ == n₂`!",
    "level": "Advanced"
  },
  {
    "id": "eval-t11-q25",
    "question": "Why does Stein variance-reduction bias-tradeoff lower total MSE when shrinking noisy p >= 3 estimates?",
    "answer": "Slight squared bias O(λ²) stays smaller than sharp parameter variance reduction across multi-dimensional noise.",
    "level": "Advanced"
  }
];

export default questions;
