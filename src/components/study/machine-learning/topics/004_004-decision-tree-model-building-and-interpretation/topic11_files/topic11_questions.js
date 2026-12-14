export const questions = [
  {
    "id": "dtp-t11-q1",
    "question": "Why prefer 5-Fold CV (`Mean ± Std`) over a single 80/20 split when comparing `d=3` vs `d=12`?",
    "shortAnswer": "Single random test slices hide high variance; CV evaluates 5 independent held-out folds simultaneously quantifying instability cleanly.",
    "explanation": "Mean + Std exposes erratic memorization.",
    "hint": "Measure fold-to-fold stability.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q2",
    "question": "Look at Topic 11 output: why does `Fragile (Tiny <= 2-row leaves)` spike dramatically inside `Unpruned Deep (d=12, leaf=1)`?",
    "shortAnswer": "Because unconstrained splitting chases the `11%` corrupted noise & 2 random noise columns straight down into 1-or-2-row private boxes!",
    "explanation": "Empirical root cause of overfit collapse.",
    "hint": "Isolated outlier leaves.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q3",
    "question": "If `Balanced (d=3, leaf=8)` reports `Train 88%` and `5-CV 86% ± 2%`, while `Deep (d=12)` reports `Train 100%` and `5-CV 74% ± 6%`, compare Bias & Variance:",
    "shortAnswer": "`d=12` has near-zero Train Bias yet catastrophic Variance (`+26% gap, 3x CV Std!`); `d=3` achieves optimal Bias-Variance sweet spot cleanly!",
    "explanation": "Textbook tradeoff confirmation.",
    "hint": "Lower bias costs explosive variance.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q4",
    "question": "When is `Shallow Stump (d=1)` genuinely preferred over `d=3` (`even with lower standalone accuracy`)?",
    "shortAnswer": "As base weak learners inside **`AdaBoost` / `GradientBoosting`** (`chaining 100+ stumps sequentially`) OR ultra-simple 1-cutoff rule screens!",
    "explanation": "Boosting loves high-bias low-variance base learners.",
    "hint": "Boosting weak learners.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q5",
    "question": "Notice that! How do `Random Forest` vs `AdaBoost` use Shallow vs Deep base trees oppositely?",
    "shortAnswer": "**Random Forest** wants deep low-bias trees (`averaging cancels variance!`); **AdaBoost** wants shallow depth-1 stumps (`boosting kills bias sequentially!`).",
    "explanation": "Golden ensemble engineering symmetry!",
    "hint": "Bag deep; Boost shallow.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q6",
    "question": "If adding 2 useless random noise features doubles `Fragile Leaves` in `d=12` (`leaving d=3 barely touched`), what lesson follows?",
    "shortAnswer": "Shallow leaf-regularized trees naturally resist extra noise columns cleanly, whereas deep unconstrained trees absorb junk immediately!",
    "explanation": "Built-in immunity via regularization.",
    "hint": "Regularization filters noise.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q7",
    "question": "What minimum ratio `N_train / Leaves` separates healthy generalizers cleanly from fragiles on ~200–500 tabular sets?",
    "shortAnswer": "Look for healthy `Avg Rows / Leaf >= 12–25` rather than `< 5` micro-fragments.",
    "explanation": "Quick rule-of-thumb diagnostic.",
    "hint": "Check `N / leaves`.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q8",
    "question": "Suppose `d=4, leaf=8` gets exact same CV mean as `d=3, leaf=8` (`both 86.2%`). Which ships cleanly?",
    "shortAnswer": "`d=3` (`shallower depth, fewer rules, zero extra accuracy gain from d=4`).",
    "explanation": "Occam's Razor tie-breaker.",
    "hint": "Shallower wins ties.",
    "level": "Basic",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q9",
    "question": "Can deep trees (`d=12`) memorize `100%` of training data cleanly EVEN IF `X` contains only `2` true features + noise?",
    "shortAnswer": "Yes—continuous 2D float coordinates allow endless razor-thin sub-slicing until every noisy dot gets its own box.",
    "explanation": "Continuous float coordinates never run out of midpoints cleanly.",
    "hint": "2 floats split infinitely finely.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q10",
    "question": "Does swapping `Gini` to `Entropy` eliminate the huge gap seen at `d=12, leaf=1`?",
    "shortAnswer": "No—both unpruned criteria hit identical ~100% memorization trap!",
    "explanation": "Criterion doesn't regularize depth.",
    "hint": "Must cap leaves/depth.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q11",
    "question": "How does `train_test_split` sample size (`N = 100` vs `N = 5,000`) shift the optimal depth Sweet Spot?",
    "shortAnswer": "At `N = 5,000`, genuine complex subgroups hold `100+` real examples cleanly, allowing optimal sweet spot depth to step cleanly upward (`e.g. d=3 -> d=5..7`)!",
    "explanation": "Bigger data unlocks deeper real signal safely.",
    "hint": "Sample count governs safe depth.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q12",
    "question": "Why check **Train-Test Gap (`Train - Val`)** directly alongside absolute Validation Mean?",
    "shortAnswer": "Sudden gap jump cleanly pinpoints exact depth layer where model stopped learning law and started memorizing noise.",
    "explanation": "Early memorization warning line.",
    "hint": "Watch gap widening.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q13",
    "question": "What happens if someone tests ONLY `d = 1` vs `d = 20` (`skipping middle d = 3..5`)?",
    "shortAnswer": "Wrongly concludes `'Decision Trees are terrible—only 73% accurate either way!'`, missing the `88%` Sweet Spot right in the middle!!",
    "explanation": "Always sweep full depth grid (`1..10`)!",
    "hint": "Don't skip intermediate sweet spot!",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q14",
    "question": "In Regression (`RMSE`), compare shallow `d=1` (`predicts 2 giant flat shelves`) vs deep `d=12` (`spiky overfitting steps`).",
    "shortAnswer": "Same U-curve! `d=1` misses slope; `d=3..4` steps neatly track trend; `d=12` overfits single jittery scatter outliers.",
    "explanation": "Parallel behavior across Classification & Regression.",
    "hint": "2 steps vs smooth stairs vs spikes.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q15",
    "question": "When tuning `RandomForestClassifier`, why does setting `max_depth=None` (`unpruned deep`) usually NOT crash Test Accuracy like single trees?",
    "shortAnswer": "Bootstrapping + `max_features='sqrt'` decorrelates overfitting spikes so averaging smooths away individual spikes cleanly (`though mild min_samples_leaf=2..5 still helps noisy tables!`).",
    "explanation": "Bagged variance smoothing.",
    "hint": "Spikes cancel across 100+ trees.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q16",
    "question": "Verify graph invariant inside `Topic 11` audit: if `d=3` reported `6.4` mean leaves across 5 folds, how many average Split nodes built it?",
    "shortAnswer": "`5.4` split nodes (`Leaves - 1`) and `11.8` total nodes (`2*Leaves - 1`)!",
    "explanation": "Exact graph audit across CV averages.",
    "hint": "`Splits = L - 1`.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q17",
    "question": "Why avoid picking hyperparameters solely from the **1** fold that scored `94%` out of 5 (`pick 5-fold mean instead!`)?",
    "shortAnswer": "Cherry-picking best single fold ignores instability across remaining 4 folds.",
    "explanation": "Optimize fold average minus variance.",
    "hint": "Evaluate full 5-fold mean.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q18",
    "question": "What occurs if you apply `ccp_alpha` tuning ONLY onto the Deep (`d=12, leaf=1`) tree cleanly?",
    "shortAnswer": "Post-pruning cleanly trims noisy `d=12` branches right back down toward `6–10` leaves, matching or beating `d=3` cleanly!",
    "explanation": "Demonstrates post-pruning equivalency.",
    "hint": "Pruning restores balanced complexity.",
    "level": "Intermediate",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q19",
    "question": "Compare runtime speed of fitting 5 folds of `d=3` vs `d=12`.",
    "shortAnswer": "`d=3` finishes faster (`3 levels vs 12 levels of recursive splits`), though both run sub-second on modest tables.",
    "explanation": "Shallow trees also train & infer faster.",
    "hint": "Fewer levels = faster build.",
    "level": "Advanced",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q20",
    "question": "How should teams decide between shipping `d=3` (`86% CV, 6 rules`) vs `RandomForest` (`91% CV, black-box`)?",
    "shortAnswer": "Regulated compliance (`bank loan explanation, medical protocol`) favors transparent `d=3` unless SHAP explanations cleanly wrap Forest; pure Kaggle/ad-click accuracy ships Forest!",
    "explanation": "Contextual business architecture choice.",
    "hint": "Compliance vs pure AUC.",
    "level": "Advanced",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q21",
    "question": "If your `Balanced (d=3, leaf=8)` CV StdDev STILL stays high (`e.g. ±5%`) on `N=80` rows, why?",
    "shortAnswer": "Tiny `N=80` test folds hold only `16` rows per fold (`1 misclassified sample shifts fold score 6.25%!!`)—increase CV folds (`RepeatedStratifiedKFold`)!",
    "explanation": "Small fold denominator granularity!",
    "hint": "Check test count per fold (`1/16 = 6.25%`!).",
    "level": "Advanced",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q22",
    "question": "GREAT statistical catch! Explain why `5-Fold CV` on `N=50` naturally reads higher StdDev even on a great model:",
    "shortAnswer": "Each validation fold has only `10` records (`one noisy label flip moves score ±10%!`). Use `RepeatedStratifiedKFold(n_splits=5, n_repeats=10)` on small datasets!",
    "explanation": "Smoothed repeated CV confidence.",
    "hint": "Repeat CV splits on small N.",
    "level": "Advanced",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q23",
    "question": "Check `Fragile Leaves <= 2` metric: why track that explicitly in Python audits?",
    "shortAnswer": "Direct count of singletons immediately reveals noise chasing independent of overall leaf totals.",
    "explanation": "Sharp structural health indicator.",
    "hint": "Count micro-leaves explicitly.",
    "level": "Advanced",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q24",
    "question": "Does `min_samples_leaf=8` prevent shallow `d=1` (`Stump`) from splitting cleanly?",
    "shortAnswer": "Not unless `N < 16` (`usually N >> 16`, so Root splits smoothly while deep tails get protected!).",
    "explanation": "Safety kicks in near bottom.",
    "hint": "Protects deep tails primarily.",
    "level": "Advanced",
    "codeExample": "# Comparing Shallow and Deep Trees"
  },
  {
    "id": "dtp-t11-q25",
    "question": "Summary of Worked Example 3?",
    "shortAnswer": "Compare Shallow, Balanced, and Deep across 5-Fold CV (`Val Mean ± Std, Gap, Leaves, Fragile <= 2`) to pick peak stable generalization cleanly!",
    "explanation": "Scientific hyperparameter validation.",
    "hint": "Mean ± Std + Fragile audit.",
    "level": "Advanced",
    "codeExample": "# Comparing Shallow and Deep Trees"
  }
];
