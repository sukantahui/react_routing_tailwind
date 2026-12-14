/**
 * Topic 4: True Negative
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t4-q1",
    "question": "Define True Negative (TN) rigorously.",
    "shortAnswer": "Condition where ground truth is Negative (`Actual = 0`) AND prediction is Negative (`Predicted = 0`).",
    "explanation": "Correct rejection of non-event cases.",
    "hint": "Actual=0 & Pred=0!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q2",
    "question": "Where sits TN inside scikit-learn's default `confusion_matrix(y_true, y_pred)`?",
    "shortAnswer": "`cm[0, 0]` (top-left entry when classes sort `[0, 1]`).",
    "explanation": "Row 0 (Actual 0), Col 0 (Pred 0).",
    "hint": "Top-left corner!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q3",
    "question": "Why do Precision, Recall, and F1 ignore TN completely?",
    "shortAnswer": "So millions of trivial negative cases cannot dilute focus or fake strong positive detection on rare anomalies.",
    "explanation": "Essential defense against imbalanced Accuracy inflation.",
    "hint": "Omitted cleanly to isolate Class 1 performance!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q4",
    "question": "What metric directly evaluates `TN` as a fraction of all Actual Negatives?",
    "shortAnswer": "Specificity (True Negative Rate): `TN / (TN + FP)`.",
    "explanation": "Measures how well model avoids false alarms.",
    "hint": "TN / (TN + FP)!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q5",
    "question": "What clinical metric asks 'Given model predicted Negative, what probability is the person genuinely Negative?'",
    "shortAnswer": "Negative Predictive Value (`NPV = TN / (TN + FN)`).",
    "explanation": "Column 0 analog to Precision.",
    "hint": "Divides TN by Predicted Negatives `(TN+FN)`.",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q6",
    "question": "State the conservation law relating `TN` and `FP` on a fixed test set.",
    "shortAnswer": "`TN + FP = Total Actual Negatives` (constant regardless of model!).",
    "explanation": "Every False Positive eliminated adds +1 True Negative.",
    "hint": "Row 0 sum stays fixed!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q7",
    "question": "Why does `Specificity = 1.0` occur on a broken `predict_always_zero` model?",
    "shortAnswer": "Because `FP = 0`, making `TN / (TN + 0) = 100%`—proving Specificity alone is just as dangerous without Sensitivity!",
    "explanation": "Both Sensitivity and Specificity must stay high together.",
    "hint": "Predicting always 0 gives 100% Specificity & 0% Sensitivity!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q8",
    "question": "Express False Positive Rate (`FPR`) directly in terms of Specificity.",
    "shortAnswer": "`FPR = 1 − Specificity = FP / (TN + FP)`.",
    "explanation": "Plots along ROC Curve X-axis.",
    "hint": "FPR + Specificity = 1!",
    "level": "Basic",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q9",
    "question": "In an e-commerce checkout filter, what happens to customer satisfaction if `TN` drops sharply?",
    "shortAnswer": "Honest customers face needless OTP declines (`FP`), triggering abandoned purchases.",
    "explanation": "TN reflects friction-free genuine approvals.",
    "hint": "Lower TN = higher FP friction!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q10",
    "question": "If `Actual_Negatives = 400` and `Specificity = 0.85`, find `TN` and `FP`.",
    "shortAnswer": "`TN = 0.85 × 400 = 340`; `FP = 400 − 340 = 60`.",
    "explanation": "Direct row 0 ratio.",
    "hint": "340 + 60 = 400.",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q11",
    "question": "Compare Accuracy vs F1 when `TN` grows from `50` to `50,000` (with fixed `TP=40, FP=10, FN=10`).",
    "shortAnswer": "Accuracy rockets from `81.8%` to `99.96%`, while `F1` remains locked cleanly at `80.0%`!",
    "explanation": "Illustrates TN invariance of F1.",
    "hint": "Accuracy swells; F1 stays anchored!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q12",
    "question": "In `NumPy`, write code counting True Negatives cleanly.",
    "shortAnswer": "`int(np.sum((y_true == 0) & (y_pred == 0)))`.",
    "explanation": "Bitwise AND mask over negative ground truth.",
    "hint": "Both equal 0!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q13",
    "question": "For a 3-class matrix `[A, B, C]` (`rows=Actual`), which cells sum to `TN` for Class `A`?",
    "shortAnswer": "All 4 cells NOT in Row `A` and NOT in Col `A`: `CM[B,B] + CM[B,C] + CM[C,B] + CM[C,C]`.",
    "explanation": "Non-A correctly predicted as any non-A.",
    "hint": "Exclude Row A and Col A completely!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q14",
    "question": "Does `NPV` stay invariant if test disease prevalence drops from 20% to 1% (fixing Sensitivity & Specificity)?",
    "shortAnswer": "Actually `NPV` RISES even higher at lower prevalence because fewer true sick cases exist to create `FN`!",
    "explanation": "Whereas Precision (`PPV`) drops sharply at low prevalence!",
    "hint": "Lower prevalence hurts PPV, boosts NPV!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q15",
    "question": "Wait — how do `Precision` and `NPV` behave symmetrically across Class 1 and Class 0?",
    "shortAnswer": "`NPV` is literally `Precision(pos_label=0)`!",
    "explanation": "`classification_report` prints `NPV` right inside row `'0'` -> `precision`!",
    "hint": "NPV = Precision for Negative class `0`!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q16",
    "question": "And how does `Specificity` appear inside scikit-learn's `classification_report()`?",
    "shortAnswer": "Specificity is literally `Recall(pos_label=0)` printed right inside row `'0'` -> `recall`!",
    "explanation": "Super handy shortcut during live Python exams!",
    "hint": "Check row `'0'` recall in `classification_report`!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q17",
    "question": "If a threshold τ increases toward `0.95`, what usually happens to `TN` and `FN`?",
    "shortAnswer": "Both `TN` AND `FN` increase (or stay equal) as more predictions move into Predicted `0`.",
    "explanation": "Raises Specificity while hurting Sensitivity.",
    "hint": "Higher τ -> more 0 predictions!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q18",
    "question": "What is `MCC` (Matthews Correlation Coefficient) relative to TN?",
    "shortAnswer": "Correlation formula balancing ALL FOUR quadrants `(TP·TN − FP·FN) / √(...)`, rewarding simultaneous strength across TN and TP even on imbalanced data!",
    "explanation": "Alternative balanced metric that DOES incorporate TN fairly.",
    "hint": "MCC rewards all 4 matrix cells fairly!",
    "level": "Intermediate",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q19",
    "question": "Compute Balanced Accuracy if `TPR = 0.80` and `Specificity = 0.90`.",
    "shortAnswer": "`(0.80 + 0.90) / 2 = 0.85 (85.0%)` regardless of how giant TN count is!",
    "explanation": "Weights TN rate and TP rate strictly 50/50.",
    "hint": "(Sensitivity + Specificity) / 2!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q20",
    "question": "If `Actual=0` count is 0 (impossible test set), what happens to Specificity?",
    "shortAnswer": "Undefined `0/0`.",
    "explanation": "Ensure stratified test splits cover both classes.",
    "hint": "Guard against zero negatives.",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q21",
    "question": "How does `TN` protect spam UX in Chandan Pukur email gateways?",
    "shortAnswer": "Keeps authentic college notices and bank OTP mails safely delivered inside Inbox (`Actual=Ham, Pred=Ham`).",
    "explanation": "Smooth everyday delivery.",
    "hint": "Ham kept in Inbox!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q22",
    "question": "Can high TN co-exist with terrible `Recall = 10%`?",
    "shortAnswer": "Yes — whenever FN is huge and `TP` tiny (`TN=900, FN=90, TP=10, FP=0`), yielding 91% Accuracy and 10% Recall!",
    "explanation": "Classic conservative imbalanced trap.",
    "hint": "High Specificity + High FN!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q23",
    "question": "In `classification_report`, if Class `0` reports `recall = 0.96`, what is the False Positive Rate `FPR`?",
    "shortAnswer": "`1 - 0.96 = 0.04` (`4.0%`).",
    "explanation": "Recall of class 0 = Specificity = `1 - FPR`.",
    "hint": "1 minus Class-0 Recall!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q24",
    "question": "Why should students check BOTH `Specificity` AND `Precision` when false alarms are costly?",
    "shortAnswer": "On 1%-prevalence data, `95%` Specificity (`FPR=5%`) still generates `50` false alarms per 1,000 samples—crushing Precision!",
    "explanation": "Shows subtle interplay of FP with TN count!",
    "hint": "5% of a huge N_neg creates lots of FPs!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  },
  {
    "id": "eval-t4-q25",
    "question": "Connect Topic 4 (TN) to Topic 5 (False Positive).",
    "shortAnswer": "False Positives (`FP`) sit horizontally right next to True Negatives along the Actual=`0` row: every negative misclassification steals directly from TN!",
    "explanation": "FP = Actual 0 mislabeled 1.",
    "hint": "Row 0: TN vs FP!",
    "level": "Advanced",
    "codeExample": "# Topic 4"
  }
];

export default questions;
