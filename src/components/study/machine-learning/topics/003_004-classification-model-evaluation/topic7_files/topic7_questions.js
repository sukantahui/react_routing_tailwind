/**
 * Topic 7: Accuracy
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t7-q1",
    "question": "Write the standard formula for Accuracy.",
    "shortAnswer": "`(TP + TN) / (TP + TN + FP + FN)`.",
    "explanation": "Correct predictions over total N samples.",
    "hint": "Diagonal / Total N!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q2",
    "question": "What is Error Rate and how does it relate to Accuracy?",
    "shortAnswer": "`Error Rate = (FP + FN) / N = 1 − Accuracy`.",
    "explanation": "Fraction of total samples misclassified.",
    "hint": "Sum to 1.0.",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q3",
    "question": "Compute Balanced Accuracy from `TPR` and `TNR`.",
    "shortAnswer": "`(TPR + TNR) / 2` (arithmetic mean of Sensitivity and Specificity).",
    "explanation": "Weights Positive and Negative recall equally.",
    "hint": "(Recall_1 + Recall_0) / 2!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q4",
    "question": "Why did `Good Detector (TP=18, FP=25, FN=2, TN=955)` score `97.3%` Acc while Dummy got `98.0%`?",
    "shortAnswer": "Dummy got `FP=0` while losing all 20 positives; Balanced Accuracy jumps from Dummy `50.0%` up to Good Detector `93.7%`!",
    "explanation": "Shows why raw Accuracy hides real model utility.",
    "hint": "Compare Balanced Acc `50%` vs `93.7%`!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q5",
    "question": "When can raw Accuracy safely be used as your headline benchmark?",
    "shortAnswer": "Balanced class distribution + roughly symmetric FP and FN costs.",
    "explanation": "Example: Balanced digit recognition 0–9.",
    "hint": "Equal classes & equal error cost!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q6",
    "question": "Show how `Accuracy = prev * Sensitivity + (1 - prev) * Specificity` explains Accuracy Paradox.",
    "shortAnswer": "When `prev = 0.01`, Accuracy equals `0.01*Sens + 0.99*Spec`—so `99%` of Accuracy comes purely from Specificity!",
    "explanation": "Sensitivity barely touches the score.",
    "hint": "0.99 coefficient swallows Sensitivity!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q7",
    "question": "In multi-class single-label tasks, what metric ALWAYS equals Overall Accuracy?",
    "shortAnswer": "Micro-averaged F1, Micro-Precision, and Micro-Recall all equal Accuracy identically.",
    "explanation": "Every single error adds 1 FP to one class AND 1 FN to another symmetrically.",
    "hint": "Micro-F1 == Accuracy!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q8",
    "question": "What score does `DummyClassifier(most_frequent)` get in Balanced Accuracy?",
    "shortAnswer": "Strictly `1 / K` (`50.0%` for binary, `25.0%` for 4 classes).",
    "explanation": "Clean invariant reference floor.",
    "hint": "1 / number_of_classes!",
    "level": "Basic",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q9",
    "question": "Suppose `Accuracy = 0.85` on `N = 200` test items. How many total errors `(FP + FN)` occurred?",
    "shortAnswer": "`(1 − 0.85) × 200 = 30` misclassified samples.",
    "explanation": "170 correct, 30 wrong.",
    "hint": "0.15 × 200!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q10",
    "question": "Can `Balanced Accuracy` be higher than raw Accuracy?",
    "shortAnswer": "Yes — whenever the rare positive class has high Recall while the huge majority class has slightly lower Specificity (`97%` vs `99%` on dummy).",
    "explanation": "Wait: even `95%` TPR + `90%` TNR on 10%-pos gives Balanced `92.5%` vs Raw `90.5%`!",
    "hint": "Rare TPR high + Majority TNR slightly lower!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q11",
    "question": "If a binary model outputs `TP=45, TN=45, FP=5, FN=5`, check Accuracy vs Balanced Accuracy.",
    "shortAnswer": "Both equal `90.0%` identically because classes are balanced `50/50`!",
    "explanation": "Equal support makes both converge.",
    "hint": "Identical on symmetric balanced data!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q12",
    "question": "What happens if someone compares `Test Accuracy = 92%` across Dataset X (`50/50`) and Dataset Y (`90/10`)?",
    "shortAnswer": "Invalid comparison: `92%` on `50/50` (+42% lift above dummy) crushes `92%` on `90/10` (+2% lift above dummy)!",
    "explanation": "Check Cohen's Kappa or Balanced Accuracy instead.",
    "hint": "Compare lift above majority baseline!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q13",
    "question": "Define Cohen's Kappa (`κ`) as an accuracy correction.",
    "shortAnswer": "`κ = (Acc − Expected_Acc_by_Chance) / (1 − Expected_Acc_by_Chance)` measuring agreement beyond random prior chance.",
    "explanation": "Penalizes lucky prior-skew hits.",
    "hint": "Chance-corrected accuracy!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q14",
    "question": "Does threshold `τ` always stay fixed at `0.50` to maximize Accuracy?",
    "shortAnswer": "When model probabilities are well calibrated, `τ = 0.50` maximizes raw 0-1 Accuracy theoretically!",
    "explanation": "Minimum error Bayes rule cuts at `P(1|x)=0.50`.",
    "hint": "Calibrated Bayes optimal cut for 0-1 Acc is 0.5!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q15",
    "question": "Notice: `TP = 0, TN = 95, FP = 0, FN = 5`. Check `Accuracy`, `Precision`, `Recall`, and `Balanced Accuracy`.",
    "shortAnswer": "Acc=`95%`, Precision=undefined(`0/0`), Recall=`0%`, Balanced Acc=`50%`.",
    "explanation": "Shows four perspectives on a single matrix.",
    "hint": "0+95 / 100 vs 0.5*(0+1).",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q16",
    "question": "Why should `Training Accuracy` NEVER be reported on project resumes without `Test/CV Accuracy`?",
    "shortAnswer": "Overfit memorized models routinely print 99.9% train accuracy even while predicting garbage out-of-sample.",
    "explanation": "Report out-of-sample generalization strictly.",
    "hint": "Out-of-sample only!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q17",
    "question": "If `Test N = 40` and a student improves 1 prediction (`+2.5%`), what caution applies?",
    "shortAnswer": "Small test sets quantize Accuracy coarsely (`2.5%` jumps per sample)—run Repeated Stratified CV instead!",
    "explanation": "Avoid tiny single splits.",
    "hint": "Step size = 1/N!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q18",
    "question": "In Python sklearn, compare `model.score(X_test, y_test)` vs `accuracy_score(y_test, model.predict(X_test))`.",
    "shortAnswer": "For classifiers, `model.score()` calls `accuracy_score` internally—they return identical Accuracy floats!",
    "explanation": "(Unlike regressors where `.score()` returns `R²`!).",
    "hint": "Classifier `.score()` == Accuracy!",
    "level": "Intermediate",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q19",
    "question": "What happens to `Balanced Accuracy` if ALL 3 classes `[A, B, C]` have Recalls `[0.90, 0.80, 0.40]`?",
    "shortAnswer": "`(0.90 + 0.80 + 0.40) / 3 = 0.70 (70.0%)` regardless of how imbalanced class sizes are.",
    "explanation": "Exposes poor Class C immediately.",
    "hint": "Mean of class recalls!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q20",
    "question": "If Accuracy = `80%`, N = `50`, and `FP = 6`, find `FN`.",
    "shortAnswer": "Total errors = `20% of 50 = 10`; `FN = 10 - 6 = 4`.",
    "explanation": "FP + FN = (1 - Acc)*N.",
    "hint": "Total mistakes = 10!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q21",
    "question": "True or False: Maximizing Accuracy during grid search on imbalanced `1%` fraud almost always selects bad conservative thresholds.",
    "shortAnswer": "True — optimize `scoring='f1'`, `'average_precision'`, or `'roc_auc'` instead!",
    "explanation": "Choose aligned CV scoring metric!",
    "hint": "Match GridSearchCV `scoring` to business goal!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q22",
    "question": "How does `sample_weight` alter `accuracy_score` in sklearn?",
    "shortAnswer": "Assigns custom Rupee/importance weights to each observation instead of unweighted `1/N` counting.",
    "explanation": "Turns accuracy into weighted business hit rate.",
    "hint": "Supports custom row weights!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q23",
    "question": "Compare Accuracy vs Log-Loss (Binary Cross-Entropy).",
    "shortAnswer": "Accuracy checks hard binary agreement (`0/1`); Log-Loss penalizes overconfident wrong probabilities heavily (`-ln(0.01)` vs `-ln(0.49)`).",
    "explanation": "Log-Loss evaluates honest probability sharpness.",
    "hint": "Hard cutoffs vs probability calibration!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q24",
    "question": "Why does `accuracy_score` NOT depend on which label (`0` vs `1`) is named positive?",
    "shortAnswer": "Swapping labels merely swaps `(TP, TN)` cleanly inside `(TP + TN) / N`.",
    "explanation": "Label-symmetric!",
    "hint": "Addition commutes!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  },
  {
    "id": "eval-t7-q25",
    "question": "How do Topics 8, 9, and 10 cure Accuracy's blind spots cleanly?",
    "shortAnswer": "Topic 8 (Precision) tracks positive alert purity, Topic 9 (Recall) tracks coverage of real positives, and Topic 10 (F1) unites both without TN inflation.",
    "explanation": "Core positive evaluation triad.",
    "hint": "Accuracy -> Precision, Recall, F1!",
    "level": "Advanced",
    "codeExample": "# Topic 7"
  }
];

export default questions;
