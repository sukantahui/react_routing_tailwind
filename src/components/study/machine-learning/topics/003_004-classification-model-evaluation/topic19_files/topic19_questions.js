/**
 * Topic 19: Worked Example 6: Comparing Logistic Regression and KNN
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t19-q1",
    "question": "In Worked Example 6, verify how BOTH LogReg (`42,6,8,44`) and Scaled KNN (`45,9,5,41`) score `86.0%` Accuracy.",
    "shortAnswer": "LogReg hits `42+44 = 86/100`; KNN hits `45+41 = 86/100`.",
    "explanation": "Identical diagonal sums mask opposite off-diagonal errors.",
    "hint": "42+44 == 45+41 == 86!",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q2",
    "question": "Compare `Precision`, `Recall`, and `F1` across LogReg vs Scaled KNN in Worked Example 6.",
    "shortAnswer": "LogReg: Prec=`87.5%`, Rec=`84.0%`, F1=`85.71%`; Scaled KNN: Prec=`83.3%`, Rec=`90.0%`, F1=`86.54%`.",
    "explanation": "LogReg leads Precision; KNN leads Recall & F1.",
    "hint": "Check `FP=6 vs 9` and `FN=8 vs 5`!",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q3",
    "question": "Why did `Unscaled KNN (K=1)` plunge to `63.0%` Accuracy?",
    "shortAnswer": "Large-unit columns dominated unscaled distances while `K=1` memorized noisy boundary outliers cleanly.",
    "explanation": "Two classic KNN pitfalls combined.",
    "hint": "Missing StandardScaler + K=1 overfitting!",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q4",
    "question": "Under Placement cost `(FP=₹500, FN=₹2,500)`, compute exact total Rupee cost of LogReg vs KNN.",
    "shortAnswer": "LogReg: `₹23,000`; KNN: `₹17,000` -> KNN saves `₹6,000`!",
    "explanation": "Heavy FN penalty rewards KNN's lower misses.",
    "hint": "FP*500 + FN*2500.",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q5",
    "question": "Now switch to Spam/Checkout cost `(FP=₹3,000, FN=₹200)`. Who wins?",
    "shortAnswer": "LogReg: `₹19,600`; KNN: `₹28,000` -> LogReg wins cleanly by `₹8,400`!",
    "explanation": "Heavy FP penalty rewards LogReg's cleaner Precision.",
    "hint": "FP*3000 + FN*200.",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q6",
    "question": "At what threshold can `Logistic Regression` try to match KNN's `90%` Recall WITHOUT losing `0.05ms` speed?",
    "shortAnswer": "Lower LogReg's probability cutoff `τ` slightly below `0.50` (`e.g. τ=0.40`) on validation!",
    "explanation": "Soft probabilities let linear classifiers shift Precision-Recall easily.",
    "hint": "Threshold tuning on `.predict_proba()`!",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q7",
    "question": "Compare `Specificity (TNR)` between LogReg and KNN in Worked Example 6.",
    "shortAnswer": "LogReg: `44/50 = 88.0%`; KNN: `41/50 = 82.0%`.",
    "explanation": "LogReg keeps false alarms lower.",
    "hint": "44/50 vs 41/50.",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q8",
    "question": "Why might mobile/IoT teams STILL deploy LogReg even if KNN led Scenario A by +0.8% F1?",
    "shortAnswer": "LogReg takes ~20 bytes of weights (`w, b`) and runs in `O(d)` 0.05ms, whereas KNN stores the entire `N×d` training matrix in RAM and scans linearly `O(N·d)`!",
    "explanation": "Deployment memory & latency constraints.",
    "hint": "Tiny parametric weights vs lazy dataset RAM!",
    "level": "Basic",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q9",
    "question": "When would KNN genuinely beat Logistic Regression cleanly by `+10–15%` Accuracy?",
    "shortAnswer": "When decision clusters form non-linear crescents, islands, or concentric rings where straight linear lines cannot bend!",
    "explanation": "Non-linear boundary advantage of KNN.",
    "hint": "Curved rings or islands!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q10",
    "question": "When does Logistic Regression crush KNN regardless of `K` or scaling?",
    "shortAnswer": "High-dimensional sparse text (`d=10,000` words) or datasets with many noisy irrelevant coordinates (Curse of Dimensionality).",
    "explanation": "Euclidean distance degrades in 10k dims.",
    "hint": "High-d text/noise hurts KNN!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q11",
    "question": "In Worked Example 6 (`N = 100`), how many disagreed samples likely separated `85.7%` vs `86.5%` F1?",
    "shortAnswer": "Notice `84` vs `85` F1 percentage gap comes from just ~`3` TP/FP swaps—definitely run **5-fold Stratified CV** and **McNemar's test** before declaring significance!",
    "explanation": "Small test sets shouldn't over-interpret +0.8% F1 differences.",
    "hint": "Check Paired CV variance!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q12",
    "question": "Which classifier gives doctors or bankers direct feature-by-feature explanations (`+2.4 log-odds per mock point`)?",
    "shortAnswer": "Logistic Regression via learned weights `coef_` (`exp(w_i)` odds multipliers).",
    "explanation": "Transparent linear interpretability.",
    "hint": "Weights `w` explain every coordinate!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q13",
    "question": "How does `K = 5` KNN compute `.predict_proba()` on borderline queries vs LogReg?",
    "shortAnswer": "`K=5` emits discrete `1/5 = 0.20` steps (`0.0, 0.2, 0.4, 0.6, 0.8, 1.0`), whereas LogReg outputs smooth continuous Sigmoid probabilities.",
    "explanation": "Continuous thresholds tune smoother on LogReg.",
    "hint": "Discrete 0.20 steps vs smooth curve!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q14",
    "question": "Check `Balanced Accuracy` for BOTH LogReg and Scaled KNN in Worked Example 6!",
    "shortAnswer": "Since `Actual Pos = 50, Actual Neg = 50` (perfect 50/50 split!), Balanced Accuracy equals `86.0%` for BOTH identically (`(84+88)/2 = 86%` and `(90+82)/2 = 86%`)!",
    "explanation": "Another neat tie proving Balanced Acc alone STILL needs Precision/Recall & Cost!",
    "hint": "50/50 split makes Balanced Acc tie too!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q15",
    "question": "Wait — compute `Matthews Correlation Coefficient (MCC)` or check `TP·TN − FP·FN` on both!",
    "shortAnswer": "LogReg: `42×44 − 48 = 1848 − 48 = 1800` -> `MCC = 1800 / √(48×52×50×50) ≈ 0.7206`; KNN: `45×41 − 45 = 1845 − 45 = 1800` -> `1800 / √(54×46×50×50) ≈ 0.7223`!",
    "explanation": "Both sit closely matched near 0.72!",
    "hint": "Near-identical correlation strength.",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q16",
    "question": "Why should `K=1` NEVER be judged on Training Score when comparing KNN vs LogReg?",
    "shortAnswer": "`K=1` scores exact `100.0%` Training Accuracy via zero-distance self-lookup even while collapsing to `63%` out-of-sample!",
    "explanation": "Always evaluate out-of-sample.",
    "hint": "1-NN fakes 100% training fit!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q17",
    "question": "How do you combine LogReg and Scaled KNN cleanly if neither dominates completely?",
    "shortAnswer": "Use `VotingClassifier([('lr', pipe_lr), ('knn', pipe_knn)], voting='soft')` blending linear stability with local clusters!",
    "explanation": "Complementary inductive biases.",
    "hint": "Soft voting ensemble!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q18",
    "question": "What must be identical for BOTH `pipe_lr` and `pipe_knn` inside `GridSearchCV` comparison?",
    "shortAnswer": "Same `StratifiedKFold` object, same scoring objective (`f1` / `roc_auc`), and separate independent scaling inside each Pipeline.",
    "explanation": "Clean fair experimental design.",
    "hint": "Identical CV folds!",
    "level": "Intermediate",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q19",
    "question": "Notice: LogReg `fit_time` > KNN `fit_time`, yet KNN `score_time` >> LogReg `score_time`. Why?",
    "shortAnswer": "LogReg solves optimization upfront once (`eager`); KNN defers every distance calculation until each live query (`lazy`)!",
    "explanation": "Fundamental eager vs lazy engineering trade-off.",
    "hint": "Work now vs work at query time!",
    "level": "Advanced",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q20",
    "question": "What happens if an API scales to `N = 1,000,000` stored users under `KNN`?",
    "shortAnswer": "Brute-force `O(N·d)` scan explodes query time (even KD-trees struggle in >15 dims!), making LogReg or Trees mandatory.",
    "explanation": "Throughput ceiling for lazy learners.",
    "hint": "KNN stalls at big N + high d!",
    "level": "Advanced",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q21",
    "question": "Compute `Cost Ratio Threshold` `r = Cost_FP / Cost_FN` where LogReg (`FP=6, FN=8`) equals KNN (`FP=9, FN=5`) exactly in Scenario cost!",
    "shortAnswer": "`6·Cost_FP + 8·Cost_FN = 9·Cost_FP + 5·Cost_FN => 3·Cost_FN = 3·Cost_FP => Cost_FP == Cost_FN` (`1:1`)! Whenever `Cost_FN > Cost_FP`, KNN wins; whenever `Cost_FP > Cost_FN`, LogReg wins!",
    "explanation": "Exact breakeven line!",
    "hint": "Solve `6C_fp + 8C_fn = 9C_fp + 5C_fn`!",
    "level": "Advanced",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q22",
    "question": "Whoa — verify that `1:1` breakeven! At `Cost_FP == Cost_FN == ₹1,000`, what do BOTH cost?",
    "shortAnswer": "Both make `(6+8) = (9+5) = 14` total mistakes -> `₹14,000` each!",
    "explanation": "Because both have `86%` Accuracy (exact 14 mistakes out of 100)!",
    "hint": "14 errors each -> breaks even at 1:1!",
    "level": "Advanced",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q23",
    "question": "Add `Naive Bayes` mentally beside LogReg and KNN: when does NB join and beat BOTH?",
    "shortAnswer": "On tiny-sample high-dimensional text (`d=10,000` tokens, `N=150` docs) or ultra-fast streaming `.partial_fit()` pipelines!",
    "explanation": "Unifies all Segment 3 algorithms!",
    "hint": "Text + tiny N + streaming -> Naive Bayes!",
    "level": "Advanced",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q24",
    "question": "What common bug happens if someone averages CV `Accuracy` across 5 folds for LogReg and 10 folds for KNN?",
    "shortAnswer": "Unequal CV fold counts alter training set sizes (`80%` vs `90%`) and variance—always match `cv` folds identically!",
    "explanation": "Fair comparison invariant.",
    "hint": "Same k-fold split for every model!",
    "level": "Advanced",
    "codeExample": "# Topic 19"
  },
  {
    "id": "eval-t19-q25",
    "question": "How does Topic 20 consolidate Topics 0–19 into exam-ready speed?",
    "shortAnswer": "Topic 20 walks through 5 timed exam calculation blueprints covering matrix construction, all 5 core ratios, threshold F-beta, imbalance paradox checks, and model cost selection!",
    "explanation": "Final numerical bootcamp before Topic 21 Master Certification.",
    "hint": "Verify all 5 archetypes in Topic 20!",
    "level": "Advanced",
    "codeExample": "# Topic 19"
  }
];

export default questions;
