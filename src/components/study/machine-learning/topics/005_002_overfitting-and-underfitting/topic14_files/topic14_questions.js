export const questions = [
  {
    "id": "ou-t14-q1",
    "question": "Calculate Total Expected Test MSE given `Bias = 0.6`, `Variance = 0.20`, and noise std `sigma = 0.5`.",
    "shortAnswer": "`0.6^2 + 0.20 + 0.5^2 = 0.36 + 0.20 + 0.25 = 0.81`.",
    "explanation": "Square both `Bias` and `sigma`; `Variance` stays directly additive.",
    "hint": "`Bias^2 + Var + sigma^2`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q2",
    "question": "Given `Bias^2 = 0.30`, `Variance = 0.15`, `sigma^2 = 0.09`, compute Total Expected Test MSE cleanly (`avoiding double-squaring!`).",
    "shortAnswer": "`0.30 + 0.15 + 0.09 = 0.54` (`already squared!`).",
    "explanation": "Read units carefully: don't square terms already listed as `Bias^2` or `sigma^2`!",
    "hint": "Read exponents carefully!",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q3",
    "question": "What `get_n_leaves()` count occurs if `N_train = 120` and a student sets `DecisionTreeClassifier(max_depth=8, min_samples_leaf=70)`?",
    "shortAnswer": "**`1` leaf** (`2 * 70 = 140 > 120` blocks ALL binary splits cleanly into constant root!).",
    "explanation": "Minimum leaf constraint requires `>= 2 * min_leaf` samples to split once.",
    "hint": "`70 * 2 > 120` -> root only!",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q4",
    "question": "Given `N_train = 600`, `max_depth = 4`, `min_samples_leaf = 30`, calculate maximum possible terminal leaf count.",
    "shortAnswer": "`min(2^4, 600 // 30) = min(16, 20) = 16` leaves.",
    "explanation": "Here depth ceiling `2^4 = 16` binds tighter than leaf support `20`.",
    "hint": "`min(16, 20)`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q5",
    "question": "Compute Relative Error Reduction (`RER`) when model accuracy improves from `Dummy = 80%` to `Tuned = 92%`.",
    "shortAnswer": "`((20 - 8) / 20) * 100 = 60.0%` errors eliminated!",
    "explanation": "Evaluates error reduction proportional to headroom.",
    "hint": "`(20 - 8) / 20`.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q6",
    "question": "Which TWO knob adjustments BOTH **reduce Overfitting** (`cut capacity`) cleanly?",
    "shortAnswer": "**Decrease `Logistic C`** (`e.g. 10 -> 0.1`) AND **Increase `KNN k`** (`e.g. 1 -> 19`)!",
    "explanation": "Watch opposite directionality of `C` vs `k` vs `alpha`!",
    "hint": "`C` down + `k` up.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q7",
    "question": "Which TWO knob adjustments BOTH **reduce Underfitting** (`unlock capacity`) cleanly?",
    "shortAnswer": "**Decrease `Ridge alpha`** (`e.g. 50 -> 0.1`) AND **Increase `CART max_depth`** (`e.g. 1 -> 4`)!",
    "explanation": "Both lower bias & let boundaries curve/split freely.",
    "hint": "`alpha` down + `depth` up.",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q8",
    "question": "Spot the code error: `pipe = Pipeline([('clf', Ridge(alpha=1.0))])` directly on `[Salary_INR (500,000), Age (35)]`.",
    "shortAnswer": "Missing `StandardScaler()` before Ridge—unscaled inputs tax Salary `100,000,000x` less per unit than Age!",
    "explanation": "Always place `StandardScaler()` ahead of L1/L2 models.",
    "hint": "Scale before Ridge!",
    "level": "Basic",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q9",
    "question": "Spot the learning curve regime: `N=500 -> Train=64%, Val=63%`; `N=5,000 -> Train=64%, Val=64%`; `N=50,000 -> Train=64%, Val=64%`.",
    "shortAnswer": "**High Bias Plateau (Underfitting)**—100x more identical rows changed nothing (`need nonlinear model / richer features / lower penalty!`).",
    "explanation": "Classic flat converged ceiling.",
    "hint": "Converged low plateau = Bias.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q10",
    "question": "Spot the learning curve regime: `N=500 -> Train=100%, Val=68%`; `N=5,000 -> Train=96%, Val=78%`; `N=50,000 -> Train=91%, Val=86%`.",
    "shortAnswer": "**High Variance Overfitting** narrowing cleanly as sample count scales upward (`buying extra rows works here!`).",
    "explanation": "Classic funnel closure with sample size.",
    "hint": "Open gap narrowing with N = Var.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q11",
    "question": "Why did **Drill 5** (`Practice Lab`) guarantee mathematically that adding 45 pure random noise columns lowered `Train MSE` while worsening `Test MSE`?",
    "shortAnswer": "Least squares strictly reduces or ties in-sample squared error on nested richer spaces (`+45` free weights chase training noise!), yet charges `2*45/70` extra variance tax out of sample!",
    "explanation": "Empirical verification of nested OLS overfitting.",
    "hint": "Nested train drops; test rises.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q12",
    "question": "How should `SVC(kernel='rbf', C=1000, gamma=20)` scoring `Train 100%, Test 66%` be adjusted?",
    "shortAnswer": "Lower BOTH `C` (`e.g. 1000 -> 1.0`) AND `gamma` (`e.g. 20 -> 0.05` / `'scale'`) via Stratified CV!",
    "explanation": "Softens margin & widens RBF radii.",
    "hint": "Smaller `C` + smaller `gamma`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q13",
    "question": "How should `SVC(kernel='rbf', C=0.001, gamma=0.0001)` scoring `Train 55%, Test 54%` (`Dummy=54%`) be adjusted?",
    "shortAnswer": "Raise BOTH `C` (`0.001 -> 1..10`) AND `gamma` (`0.0001 -> 'scale' / 0.1`) cleanly via CV!",
    "explanation": "Restores curved separating margin power.",
    "hint": "Larger `C` + larger `gamma`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q14",
    "question": "True or False: 'Running 10-Fold Cross-Validation automatically reduces Estimator Variance of the deployed final model like Bagging.'",
    "shortAnswer": "**False!** Cross-Validation measures performance variance cleanly across folds; it doesn't average predictions unless you deploy an explicit ensemble (`Bagging / RandomForest`)!",
    "explanation": "Don't confuse *evaluation stability* with *model variance reduction*.",
    "hint": "CV measures; Bagging reduces.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q15",
    "question": "Wait: if a student deploys the **average prediction of 5 CV fold models** cleanly at inference time (`5-Fold Bag`), does THAT gently cut variance?",
    "shortAnswer": "Yes—averaging 5 distinct 80%-subset fits acts exactly like a lightweight 5-tree bagging ensemble!",
    "explanation": "Distinct from plain single-model `cross_val_score`.",
    "hint": "Ensemble inference cuts variance.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q16",
    "question": "Diagnose immediately: `Train RMSE = 2.1`, `CV RMSE = 2.3`, `Test RMSE = 14.8` (`N_test=300` latest future quarter).",
    "shortAnswer": "**Distribution / Concept Drift or Out-Of-Time Shift!** Train & CV matched tightly in historical range, yet future quarter shifted dramatically.",
    "explanation": "Distinct from historical High Variance overfitting!",
    "hint": "Train~CV != OOT Test = Drift.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q17",
    "question": "What happens to **Gradient Boosting (`learning_rate=0.1`)** if `n_estimators` jumps `100 -> 10,000` with NO early stopping?",
    "shortAnswer": "Sequential additive trees keep fitting tiny outlier residuals past minimum validation loss—driving severe late overfitting (`must use early_stopping!`).",
    "explanation": "Unlike Random Forest, boosting overfits unbounded trees.",
    "hint": "Boosting needs Early Stopping.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q18",
    "question": "Which penalty (`L1` vs `L2`) performs automatic feature zeroing cleanly without needing separate permutation runs first?",
    "shortAnswer": "**L1 Lasso** (`or ElasticNet`) snaps redundant feature slopes strictly to `0.0`.",
    "explanation": "Built-in sparsity mechanism.",
    "hint": "L1 drives weights to `0`.",
    "level": "Intermediate",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q19",
    "question": "A colleague removes every column with `corr(x, y) < 0.1` (`linear correlation filter`) and suddenly accuracy on `XOR` / ring tasks drops to 50%! What flaw struck?",
    "shortAnswer": "Linear filter pruned symmetric nonlinear variables (`zero linear correlation!`), inducing severe **Feature-Starvation Underfitting**!",
    "explanation": "Use nonlinear mutual information or tree permutation instead.",
    "hint": "Symmetry hides from Pearson `r`.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q20",
    "question": "In `RandomForestClassifier`, why does setting `min_samples_leaf=1` vs `min_samples_leaf=5` affect Test Log-Loss more than Accuracy sometimes?",
    "shortAnswer": "Tiny `1`-row leaves emit extreme `0.0/1.0` predictions when trees slightly correlate near outliers, whereas `min_samples_leaf=5` keeps probabilities smooth (`much lower Log-Loss!`).",
    "explanation": "Test calibration checks reveal tiny leaf risks.",
    "hint": "Protects leaf probability margins.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q21",
    "question": "Compare **Data Augmentation** vs **SMOTE** before CV splitting:",
    "shortAnswer": "Both synthesize extra training variants—and **BOTH leak validation strictly** unless executed strictly INSIDE each active training fold!",
    "explanation": "Never augment prior to `KFold / train_test_split`.",
    "hint": "Transform strictly inside Train folds.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q22",
    "question": "If `Dummy = 50%`, `Train Acc = 99%`, `5-Fold CV = 98%` (`after adding CustomerStatus`), why should your alarm bells ring loudly?",
    "shortAnswer": "Audit `CustomerStatus` immediately for **Target / Future Leakage** before celebrating!",
    "explanation": "Near-100% jump on messy real human behaviors warrants timestamp skepticism.",
    "hint": "Verify suspicious perfection!",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q23",
    "question": "When `Early Stopping` triggers at Epoch 18 (`Train Acc=89%, Val Acc=87%`) while Epoch 60 sits at `(Train Acc=99%, Val Acc=79%)`, which weights must you load?",
    "shortAnswer": "Epoch **18** checkpoint (`minimum Val Loss / peak Val score`), NEVER Epoch 60!",
    "explanation": "`early_stopping=True` restores best validation checkpoint automatically.",
    "hint": "Restore best validation epoch.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q24",
    "question": "Why check **both** `Train` & `Val` scores when reporting `GridSearchCV` results?",
    "shortAnswer": "Two candidates might both score `86.0% CV`, while Candidate 1 sits at `(Train 87% vs CV 86% -> clean)` and Candidate 2 sits at `(Train 99.8% vs CV 86% -> fragile!)`!",
    "explanation": "Parity prefers reliable models under shift.",
    "hint": "`return_train_score=True` breaks ties cleanly.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  },
  {
    "id": "ou-t14-q25",
    "question": "Master synthesis rule from Topic 14 Practice Problems?",
    "shortAnswer": "Diagnose cleanly from `(Train vs CV)` & learning curves -> adjust exact matching knobs (`capacity vs constraint`) -> verify zero leaks via `Pipeline` & assertions -> certify strictly once on `Sealed Test`!",
    "explanation": "Complete engineering mastery of generalization.",
    "hint": "Diagnose -> Prescribe -> Verify.",
    "level": "Advanced",
    "codeExample": "# Practice Problems"
  }
];
