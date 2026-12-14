/**
 * Topic 13: Comparing classification models
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t13-q1",
    "question": "Why must competing classifiers evaluate on the EXACT same `StratifiedKFold` splits?",
    "shortAnswer": "Removes split-luck variance so metric differences reflect genuine model quality rather than easy vs hard fold draws.",
    "explanation": "Core paired benchmarking principle.",
    "hint": "Same train/val slices for every model!",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q2",
    "question": "State Big-O query inference speed for Logistic Regression vs KNN vs Naive Bayes.",
    "shortAnswer": "LogReg: `O(d)`, Naive Bayes: `O(K·d)`, KNN: `O(N·d)` scanning stored points!",
    "explanation": "Parametric O(d) models scale vastly better to large N.",
    "hint": "KNN scales linearly with N at predict time!",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q3",
    "question": "When can `KNN` cleanly outperform linear `Logistic Regression`?",
    "shortAnswer": "When decision boundaries curve into concentric rings, U-shapes, or disconnected local pockets (and features are cleanly scaled!).",
    "explanation": "Non-parametric local voting traces arbitrary curves.",
    "hint": "Curved non-linear shapes!",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q4",
    "question": "When does `Logistic Regression` beat `KNN` cleanly?",
    "shortAnswer": "High-dimensional spaces (`d > 50`), huge datasets (`N > 100k`), sub-millisecond SLA latency, or regulated audits needing interpretable feature odds.",
    "explanation": "Immune to Curse of Dimensionality.",
    "hint": "High-d, huge N, fast speed!",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q5",
    "question": "Compute McNemar `χ²` when Model B wins 14 disagreed points and Model A wins 2 (`total = 16`).",
    "shortAnswer": "`(|14 − 2| − 1)² / 16 = 11² / 16 = 121 / 16 = 7.56 > 3.84` (Statistically significant!).",
    "explanation": "Confirms B genuinely improves over A.",
    "hint": "(12-1)^2 / 16.",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q6",
    "question": "What triggers overfitting when tuning hyperparameters across 10 models on ONE test set repeatedly?",
    "shortAnswer": "Test set overfitting—selecting whichever random seed lucked out on `X_test`. Use Nested CV or separate Validation set!",
    "explanation": "Keep `X_test` touched strictly ONCE at end.",
    "hint": "Never tune hyperparameters directly on `X_test`!",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q7",
    "question": "Why should `accuracy ± std` decide ties in favor of simpler models?",
    "shortAnswer": "When Model B beats A by +0.6% inside ±3.0% CV noise, deploying complex infrastructure adds zero reliable gain.",
    "explanation": "Parsimony / One-Standard-Error rule.",
    "hint": "Look at error bars, not raw point estimates!",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q8",
    "question": "Compare Probability Calibration across LogReg, KNN, and Naive Bayes.",
    "shortAnswer": "Logistic Regression minimizes Log-Loss directly yielding best out-of-the-box calibrated probabilities; NB tends overconfident (`0/1`), and `K=5` KNN jumps in coarse `0.20` steps!",
    "explanation": "Critical when setting exact risk thresholds.",
    "hint": "LogReg optimizes Log-Loss directly!",
    "level": "Basic",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q9",
    "question": "Why is scaling KNN before comparing against LogReg mandatory?",
    "shortAnswer": "Unscaled salary (`₹50,000`) vs years (`3`) collapses KNN blindly onto salary alone while LogReg compensates somewhat through weights.",
    "explanation": "Gives every algorithm its fair optimal setup.",
    "hint": "Always scale distance models!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q10",
    "question": "When evaluating Cost Matrix ROI (`Cost = FP×500 + FN×5000`), should you compare models at fixed `τ = 0.50`?",
    "shortAnswer": "No! Tune each model to ITS optimal cutoff `τ*` (or use Bayes cost threshold `0.091`) on validation before fair comparison!",
    "explanation": "Untuned thresholds punish uncalibrated models unfairly.",
    "hint": "Compare models at their best respective thresholds!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q11",
    "question": "Which curve compares threshold-free binary discrimination across multiple models cleanly?",
    "shortAnswer": "**ROC-AUC** (balanced costs) and **PR-AUC** (skewed rare positives)—plotting multiple model curves on one canvas!",
    "explanation": "Visual dominance means one curve hugs outer boundary everywhere.",
    "hint": "Overlay ROC / PR curves!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q12",
    "question": "If Curve B sits STRICTLY above Curve A at EVERY point on an ROC plot, what can you declare?",
    "shortAnswer": "Model B strictly dominates Model A across ALL possible cost thresholds!",
    "explanation": "Zero operating threshold favors A.",
    "hint": "Strict ROC dominance!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q13",
    "question": "What if ROC Curve A wins top-left (`low FPR`) while Curve B wins top-right (`high Recall`)?",
    "shortAnswer": "Curves cross! Choose A for strict low-FP precision needs (Spam), or B for high-Recall screening (Medical).",
    "explanation": "Check operating region, not just single AUC number!",
    "hint": "Crossing curves depend on domain operating region!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q14",
    "question": "In Python sklearn, which helper computes identical scores across multiple metrics inside one CV call?",
    "shortAnswer": "`cross_validate(pipe, X, y, cv=skf, scoring=['accuracy', 'f1', 'roc_auc'])`.",
    "explanation": "Also reports fit_time & score_time automatically!",
    "hint": "`cross_validate` multi-metric dictionary!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q15",
    "question": "Verify what `fit_time` vs `score_time` columns inside `cross_validate` reveal between KNN and LogReg.",
    "shortAnswer": "KNN has near-zero `fit_time` and high `score_time`; LogReg has moderate `fit_time` and tiny `score_time`!",
    "explanation": "Exposes lazy vs eager engineering profiles empirically.",
    "hint": "Lazy vs Eager timing inversion!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q16",
    "question": "Can `K = 1` KNN beat Logistic Regression on Training Accuracy while losing badly on Test CV?",
    "shortAnswer": "Yes! `K = 1` scores `100.0%` Training Accuracy trivially (`d=0` self-match) yet often drops badly out-of-sample on noisy overlaps.",
    "explanation": "Compare strictly on CV Test folds!",
    "hint": "Self-lookup fakes 100% train score!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q17",
    "question": "How does ensemble **Soft Voting** combine LogReg + KNN + NB constructively?",
    "shortAnswer": "Averages predicted probabilities (`(p_LR + p_KNN + p_NB) / 3`), blending linear calibration with local clusters cleanly!",
    "explanation": "Diverse model families reduce error variance.",
    "hint": "Diverse ensemble > individual models!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q18",
    "question": "Which model takes almost zero hyperparameter work for quick baseline sanity checks on text?",
    "shortAnswer": "`MultinomialNB(alpha=1.0)` inside a `TfidfVectorizer` pipeline.",
    "explanation": "Trains in milliseconds cleanly.",
    "hint": "Instant NLP baseline!",
    "level": "Intermediate",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q19",
    "question": "Why should feature interpretability count inside regulated banking/healthcare comparisons?",
    "shortAnswer": "Indian banking compliance & clinicians ask 'Why was loan denied?'—LogReg feature log-odds provide crisp reasons, whereas bare KNN offers only nearest neighbors.",
    "explanation": "Explainability matters alongside raw F1.",
    "hint": "Weights vs neighbor examples.",
    "level": "Advanced",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q20",
    "question": "Notice: Model A gets `92%` Accuracy via `10ms` CPU; Deep Net gets `92.3%` via `200ms` GPU. Decide!",
    "shortAnswer": "Deploy Model A unless that `+0.3%` saves vastly more Rupee cost than GPU latency/infra expenses!",
    "explanation": "Pragmatic ML engineering judgment.",
    "hint": "Check ROI vs engineering complexity!",
    "level": "Advanced",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q21",
    "question": "If two models tie identically in `Accuracy (85%)`, which secondary breakdown breaks ties meaningfully?",
    "shortAnswer": "Inspect `F1`, `Log-Loss` (probability sharpness), `Cost Matrix (₹)`, and `Recall` on high-risk targets.",
    "explanation": "Never guess blind between accuracy ties.",
    "hint": "Log-Loss & Confusion Cost break ties!",
    "level": "Advanced",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q22",
    "question": "Why does **Nested Cross-Validation** avoid optimistic hyperparameter selection bias?",
    "shortAnswer": "Inner CV searches optimal `K`/`C`; outer CV holds clean unseen test folds giving honest unbiased performance comparison across model families.",
    "explanation": "Zero selection bias.",
    "hint": "Inner tunes; Outer evaluates!",
    "level": "Advanced",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q23",
    "question": "Check: What happens when comparing `Macro-F1` vs `Micro-F1` across Model A and B?",
    "shortAnswer": "Model A may win `Micro-F1` (strong on huge classes) while Model B wins `Macro-F1` (strong on rare classes)—pick aligned with business goals!",
    "explanation": "Rare-class vs high-volume trade-off.",
    "hint": "Macro protects rare tags!",
    "level": "Advanced",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q24",
    "question": "Why does `train_test_split` alone fail when `N = 60` rows?",
    "shortAnswer": "12 test rows produce huge +/-8% jump steps per row; 5-fold Stratified CV or Repeated CV uses all 60 observations cleanly out-of-sample!",
    "explanation": "Vital on small student/medical labs.",
    "hint": "Use RepeatedStratifiedKFold on tiny N!",
    "level": "Advanced",
    "codeExample": "# Topic 13"
  },
  {
    "id": "eval-t13-q25",
    "question": "How does Topic 13 prepare students directly for Topics 14–20?",
    "shortAnswer": "Topics 14–19 walk step-by-step through hand Worked Examples 1–6 (constructing matrices, computing Acc/Prec/Rec/F1, and comparing LogReg vs KNN head-to-head!), followed by Topic 20 Exam Numerical Drills.",
    "explanation": "Hands-on numerical mastery of every comparison formula.",
    "hint": "Worked Examples 1–6 apply everything hands-on!",
    "level": "Advanced",
    "codeExample": "# Topic 13"
  }
];

export default questions;
