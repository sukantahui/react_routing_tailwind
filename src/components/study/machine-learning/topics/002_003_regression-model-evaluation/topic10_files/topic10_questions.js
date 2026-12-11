/**
 * Topic 10: Worked Example 1: Manual MAE calculation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t10-q1",
    "question": "What is the exact formula used in Worked Example 1 for MAE?",
    "answer": "MAE = (1/n) · Σ_{i=1..n} |y_i - ŷ_i|.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q2",
    "question": "In our 5-student table with residuals [+2, -3, +3, -4, +2], verify Σ|e_i| and MAE.",
    "answer": "2 + 3 + 3 + 4 + 2 = 14 -> MAE = 14 / 5 = 2.80 marks.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q3",
    "question": "What does denominator `n` equal when computing MAE on 5 test rows?",
    "answer": "5 (always exact observation count n, NEVER n - 2).",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q4",
    "question": "If predicted marks were [60, 77, 65, 89, 89], what units carry MAE = 2.80?",
    "answer": "Marks.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q5",
    "question": "Why is writing column `e = y - ŷ` BEFORE `|e|` recommended on exam paper?",
    "answer": "Clearly shows both directional sign balance (Σe = 0) and protects against accidental negative-addition mistakes.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q6",
    "question": "Compute MAE cleanly for actuals [10, 20, 30] and predictions [13, 18, 28].",
    "answer": "(|10-13| + |20-18| + |30-28|) / 3 = (3 + 2 + 2)/3 = 7/3 ≈ 2.33.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q7",
    "question": "What constant prediction yields the baseline Median Dummy MAE on [62, 74, 68, 85, 91]?",
    "answer": "Sorted = [62, 68, 74, 85, 91] -> Median = 74 -> Dummy MAE = (12 + 6 + 0 + 11 + 17)/5 = 46/5 = 9.20 marks.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q8",
    "question": "Does reversing actual vs predicted inside `|ŷ_i - y_i|` change MAE?",
    "answer": "No! |a - b| == |b - a| identically.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q9",
    "question": "If every student actually scored +10 higher AND predictions were also +10 higher, how does MAE change?",
    "answer": "Stays identically 2.80 marks.",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q10",
    "question": "Is MAE = 0 possible if Σe_i = 0?",
    "answer": "Only if EVERY individual error equals 0, not merely their signed sum!",
    "level": "Basic"
  },
  {
    "id": "eval-t10-q11",
    "question": "If one prediction error jumps from 2 to 12 while the other 4 rows stay [3, 3, 4, 2], compute new MAE rapidly.",
    "answer": "Old total = 14; added +10 -> 24 / 5 = 4.80 marks (linear jump of +10/5 = +2.00).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q12",
    "question": "Verify whether MAE = 2.80 marks sits below RMSE on the exact same 5-student table.",
    "answer": "SSE = 4+9+9+16+4 = 42 -> RMSE = sqrt(42/5) = sqrt(8.4) ≈ 2.90 >= 2.80 MAE cleanly!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q13",
    "question": "Notice RMSE = 2.90 vs MAE = 2.80 here (ratio 1.035×). Why are they almost equal?",
    "answer": "Because all 5 error magnitudes [2, 3, 3, 4, 2] cluster tightly without extreme spikes!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q14",
    "question": "Compute WAPE (%) on the 5-student batch using Σ|e_i| / Σy_i.",
    "answer": "14 / (62 + 74 + 68 + 85 + 91) = 14 / 380 ≈ 3.68% aggregate relative error.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q15",
    "question": "Why shouldn't MedAE (Median(|2,3,3,4,2|) = 3) be confused with MAE (2.80)?",
    "answer": "MedAE takes the 50th percentile of absolute errors (3.0), while MAE takes their arithmetic mean (2.80).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q16",
    "question": "Suppose you want to train a model minimizing this exact table's MAE rather than MSE. What happens to predicted line slope?",
    "answer": "Fits L1/Median regression minimizing sum of absolute vertical gaps.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q17",
    "question": "What happens to MAE if n doubles by repeating the exact same 5 students twice?",
    "answer": "Σ|e_i| doubles to 28 and n doubles to 10 -> 28/10 = 2.80 unchanged!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q18",
    "question": "Compute MAE if errors follow fractions [-0.5, +1.5, -2.0, +1.0].",
    "answer": "(0.5 + 1.5 + 2.0 + 1.0)/4 = 5.0/4 = 1.25.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q19",
    "question": "Can two completely different error lists share identical MAE = 2.80?",
    "answer": "Yes — [2.8, 2.8, 2.8, 2.8, 2.8] and [0, 0, 0, 0, 14] both share MAE = 2.80.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q20",
    "question": "In exam spreadsheets, write the single-cell Excel / Python expression for MAE over vectors `y`, `yh`.",
    "answer": "`sum(abs(a-b) for a,b in zip(y,yh))/len(y)` or Excel `=AVERAGE(ABS(A2:A6-B2:B6))`.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t10-q21",
    "question": "Express exact sensitivity ∂MAE / ∂e_k when all errors e_k ≠ 0.",
    "answer": "sign(e_k) / n (strictly constant ±1/n magnitude regardless of how massive e_k grows).",
    "level": "Advanced"
  },
  {
    "id": "eval-t10-q22",
    "question": "Compute exact MSE = 8.40 vs MAE² = 7.84 difference and verify it equals Var(|e_i|) = 0.56.",
    "answer": "Var([2,3,3,4,2]) around mean 2.8 = (0.64 + 0.04 + 0.04 + 1.44 + 0.64)/5 = 2.80/5 = 0.56 == 8.40 - 7.84!",
    "level": "Advanced"
  },
  {
    "id": "eval-t10-q23",
    "question": "Contrast Asymptotic Standard Error of MAE estimator vs Mean estimator under Normal noise.",
    "answer": "Sample mean of |e| carries variance proportional to (1 - 2/π)σ² / n cleanly.",
    "level": "Advanced"
  },
  {
    "id": "eval-t10-q24",
    "question": "Under Laplace(0, b) residuals, show why MAE approximates scale parameter b directly.",
    "answer": "E[|X|] = b for zero-mean Laplace(0, b), making sample MAE the exact MLE estimator of spread b!",
    "level": "Advanced"
  },
  {
    "id": "eval-t10-q25",
    "question": "Verify Cauchy-Schwarz ratio bound on n = 5: max possible RMSE/MAE vs observed 2.90/2.80.",
    "answer": "Max possible ratio on n = 5 is sqrt(5) ≈ 2.236; observed 1.035 confirms ultra-steady errors.",
    "level": "Advanced"
  }
];

export default questions;
