/**
 * Topic 20: Numerical Exercises
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t20-q1",
    "question": "Compute all 5 metrics (`Acc, Prec, Rec, Spec, F1`) for `TP=36, FP=4, FN=14, TN=46`.",
    "shortAnswer": "Acc=`82%`, Prec=`36/40=90%`, Rec=`36/50=72%`, Spec=`46/50=92%`, F1=`72/90=80%`.",
    "explanation": "Clean mental-division exercise.",
    "hint": "Verify F1 = 80% < AM = 81%!",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q2",
    "question": "Recover full matrix when `N=200, Actual_Pos=50, Recall=80%, Precision=50%`.",
    "shortAnswer": "`TP=40, FN=10, FP=40, TN=110` (`Acc=75.0%, Spec=73.33%`).",
    "explanation": "Solve TP first -> PredPos -> FP -> TN.",
    "hint": "40/0.5 = 80 pred positives!",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q3",
    "question": "In a `1,000`-patient clinic (`2%` disease, `Sens=90%`, `Spec=95%`), calculate `TP, FP, Precision`.",
    "shortAnswer": "`TP=18` (`90%` of 20), `FP=49` (`5%` of 980) -> `Precision = 18/67 = 26.87%`.",
    "explanation": "Frequency table cuts ambiguity cleanly.",
    "hint": "5% of 980 = 49 FPs!",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q4",
    "question": "Check McNemar `χ²` when Model B wins `15` disagreed cases vs Model A `3`.",
    "shortAnswer": "`(|15 - 3| - 1)² / (15 + 3) = 121 / 18 = 6.72 > 3.84` (Significant!).",
    "explanation": "Subtract 1 for continuity correction.",
    "hint": "11^2 / 18.",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q5",
    "question": "What is `Jaccard (IoU)` when `TP=36, FP=4, FN=14`?",
    "shortAnswer": "`36 / (36 + 4 + 14) = 36 / 54 = 2/3 = 66.67%`.",
    "explanation": "Check against `F1/(2-F1) = 0.80 / 1.20 = 2/3`!",
    "hint": "36 / 54!",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q6",
    "question": "Compute `F2` and `F0.5` on `(Prec=90%, Rec=72%, TP=36, FP=4, FN=14)`.",
    "shortAnswer": "`F2 = 5(36)/(180+56+4) = 180/240 = 75.0%`; `F0.5 = 5(36)/(180+14+16) = 180/210 = 85.71%`.",
    "explanation": "F2 stays closer to Recall (`72%`); F0.5 stays closer to Precision (`90%`).",
    "hint": "Check `72 <= 75 <= 80 <= 85.7 <= 90`!",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q7",
    "question": "If `Balanced Accuracy = 80%`, `Specificity = 90%`, find `Sensitivity` (`Recall`).",
    "shortAnswer": "`(Sens + 90)/2 = 80 => Sens = 70.0%`.",
    "explanation": "Linear midpoint recovery.",
    "hint": "160 - 90 = 70!",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q8",
    "question": "Given `Youden's J = 0.65` and `Sensitivity = 0.85`, find `Specificity` and `FPR`.",
    "shortAnswer": "`0.85 + Spec - 1 = 0.65 => Spec = 0.80 (80%)`, so `FPR = 20.0%`.",
    "explanation": "Direct definition check.",
    "hint": "J = Sens + Spec - 1.",
    "level": "Basic",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q9",
    "question": "Compute total business cost if `FP=12, FN=4`, `Cost(FP)=₹400`, `Cost(FN)=₹3,500`.",
    "shortAnswer": "`12×400 + 4×3500 = 4,800 + 14,000 = ₹18,800`.",
    "explanation": "Weight count × Rupee unit cost.",
    "hint": "4800 + 14000.",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q10",
    "question": "Recover `N` and `Accuracy` when `TP=30, Precision=0.60, Recall=0.75, Specificity=0.80`.",
    "shortAnswer": "`TP+FP = 30/0.6 = 50 => FP=20`; `TP+FN = 30/0.75 = 40 => FN=10`; `FPR=0.20 = 20/Neg => Neg=100 => TN=80` -> `N=140, Acc=(30+80)/140=78.57%`!",
    "explanation": "Multi-step Sudoku check solving all 4 cells cleanly!",
    "hint": "20 is 20% of Neg -> Neg = 100!",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q11",
    "question": "Wait — verify that `TN=80, FP=20, FN=10, TP=30` puzzle check! Check `Actual Pos` & `Specificity`!",
    "shortAnswer": "Actual Pos=`30+10=40` -> Rec=`30/40=75%`; Pred Pos=`30+20=50` -> Prec=`30/50=60%`; Actual Neg=`80+20=100` -> Spec=`80/100=80%`! 100% verified!",
    "explanation": "Awesome reverse verification habit.",
    "hint": "Plug answers back into formulas!",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q12",
    "question": "Compute `NPV` and `False Omission Rate` on that recovered `(80, 20, 10, 30)` matrix.",
    "shortAnswer": "`NPV = 80 / (80 + 10) = 88.89%`; `FOR = 10 / 90 = 11.11%`.",
    "explanation": "Col 0 check.",
    "hint": "80 / 90.",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q13",
    "question": "If `Precision = 0.50` and `Recall = 0.50`, compute `F1`, `F0.5`, and `F2`.",
    "shortAnswer": "All three equal `0.50 (50.0%)` identically!",
    "explanation": "Equal P & R collapses every `F_β` to `P`.",
    "hint": "Check equal weights!",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q14",
    "question": "Notice: `Matthews Correlation Coefficient (MCC)` numerator is `TP·TN − FP·FN`. Compute sign for `[[40, 10], [10, 40]]` vs inverted `[[10, 40], [40, 10]]`.",
    "shortAnswer": "Good: `1600 - 100 = +1500` (`MCC = +0.60`); Inverted: `100 - 1600 = -1500` (`MCC = -0.60`, worse than coin flip!).",
    "explanation": "Negative MCC detects inverted models immediately.",
    "hint": "Positive MCC = good; negative = flipped!",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q15",
    "question": "On a 1%-fraud test (`Prev = 0.01`), what is the random guessing baseline of `PR-AUC` vs `ROC-AUC`?",
    "shortAnswer": "`PR-AUC = 0.01`, `ROC-AUC = 0.50`.",
    "explanation": "Crucial curve baseline check.",
    "hint": "Prevalence vs 0.50!",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q16",
    "question": "Suppose 3 classes have per-class F1 scores `[0.80, 0.70, 0.30]` and supports `[70, 20, 10]`. Calculate `Macro-F1` vs `Weighted-F1`.",
    "shortAnswer": "Macro = `1.80 / 3 = 60.0%`; Weighted = `0.7(0.8)+0.2(0.7)+0.1(0.3) = 0.56+0.14+0.03 = 73.0%`.",
    "explanation": "13% divergence caused by small Class 2.",
    "hint": "Mean vs weighted dot!",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q17",
    "question": "Verify `Cohen's Kappa κ` if Observed Accuracy `Po = 0.85` and Expected Random Chance `Pe = 0.50`.",
    "shortAnswer": "`κ = (0.85 - 0.50) / (1 - 0.50) = 0.35 / 0.50 = 0.70` (Substantial agreement).",
    "explanation": "Scales lift relative to maximum possible improvement `(1 - Pe)`.",
    "hint": "(Po - Pe) / (1 - Pe).",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q18",
    "question": "If a 5-class balanced dataset (`20%` each) has model Accuracy `68%`, find random chance `Pe` and `Kappa`.",
    "shortAnswer": "`Pe = 0.20`; `κ = (0.68 - 0.20) / (1 - 0.20) = 0.48 / 0.80 = 0.60`.",
    "explanation": "Chance baseline on 5 equal classes is 1/5 = 20%.",
    "hint": "(0.68 - 0.20) / 0.80.",
    "level": "Intermediate",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q19",
    "question": "Calculate `class_weight='balanced'` weight for minority `Class 1` when `N=500`, `N_1=25`, binary `K=2`.",
    "shortAnswer": "`500 / (2 × 25) = 500 / 50 = 10.0` (and `w_0 = 500 / 950 ≈ 0.526`).",
    "explanation": "Scales minority weight ~19× over majority weight.",
    "hint": "N / (K * N_k).",
    "level": "Advanced",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q20",
    "question": "Compute Bayes optimal cutoff `τ*` if `Cost(FP) = ₹200` and `Cost(FN) = ₹1,800`.",
    "shortAnswer": "`τ* = 200 / (200 + 1800) = 200 / 2000 = 0.10`!",
    "explanation": "Raise alert whenever `P(Pos|x) >= 10%`.",
    "hint": "C_fp / (C_fp + C_fn).",
    "level": "Advanced",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q21",
    "question": "What happens if `Precision + Recall = 1.2` and `Precision × Recall = 0.35`? Find `F1` directly without solving `P` and `R` individually!",
    "shortAnswer": "`F1 = 2(0.35) / 1.2 = 0.70 / 1.2 = 7/12 ≈ 58.33%`!",
    "explanation": "Uses only product and sum of P & R directly.",
    "hint": "2*Product / Sum!",
    "level": "Advanced",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q22",
    "question": "Verify `Recall + FNR = 1` check: if `Sensitivity = 94.5%`, state `FNR` (`Miss Rate`).",
    "shortAnswer": "`5.5%`.",
    "explanation": "Complement to 100%.",
    "hint": "100 - 94.5.",
    "level": "Advanced",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q23",
    "question": "Verify `LR+` (`Likelihood Ratio Positive`) if `Sensitivity = 80%` and `Specificity = 90%`.",
    "shortAnswer": "`FPR = 10%` -> `LR+ = 0.80 / 0.10 = 8.0×`!",
    "explanation": "Positive flag multiplies prior odds eightfold.",
    "hint": "Sens / (1 - Spec).",
    "level": "Advanced",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q24",
    "question": "How many times larger is `TP` than `FN` when `Recall = 80%`?",
    "shortAnswer": "`TP = 4·FN` (`0.80 / 0.20 = 4:1` ratio along Row 1!).",
    "explanation": "Useful ratio shortcut.",
    "hint": "R / (1 - R).",
    "level": "Advanced",
    "codeExample": "# Topic 20"
  },
  {
    "id": "eval-t20-q25",
    "question": "Ready for Topic 21? State how all 21 topics tie into the Master Assessment.",
    "shortAnswer": "Topics 0–13 build conceptual error anatomy, metrics, imbalance, and selection; Topics 14–20 prove every hand & Python derivation—ready for the 220-question Certification Quiz!",
    "explanation": "Complete theoretical and practical mastery.",
    "hint": "Launch Topic 21 Master Quiz!",
    "level": "Advanced",
    "codeExample": "# Topic 20"
  }
];

export default questions;
