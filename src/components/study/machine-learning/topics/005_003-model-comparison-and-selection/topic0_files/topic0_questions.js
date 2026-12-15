export const questions = [
  {
    "id": "mc-t0-q1",
    "question": "Explain Wolpert's 'No Free Lunch' theorem in practical ML terms.",
    "shortAnswer": "No single algorithm outperforms all others across every possible dataset—benchmarking multiple model families against real problem validation is mandatory.",
    "explanation": "Eliminates blind allegiance to one trendy estimator.",
    "hint": "Match model to data geometry.",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q2",
    "question": "Compare **Linear Models vs Trees vs KNN** inductive biases quickly.",
    "shortAnswer": "Linear fits smooth weighted planes; CART cuts axis-aligned rectangular boxes; KNN tracks local geometric density islands.",
    "explanation": "Each geometry thrives on different problem landscapes.",
    "hint": "Planes vs boxes vs bubbles.",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q3",
    "question": "Why did **Linear** beat **KNN** slightly on `Dataset A`, yet lose decisively on concentric circle `Dataset B` in `Topic 0 Lab`?",
    "shortAnswer": "Linear's slanted plane matches Dataset A's global linear hyperplane seamlessly (`low variance`), whereas no single line can wrap inside Dataset B's concentric circle (`High Bias`)!",
    "explanation": "Clean demonstration of matching inductive bias.",
    "hint": "Geometry drives winners.",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q4",
    "question": "What unfair bias breaks model comparison if `Pipeline` omits `StandardScaler` from `LogisticRegression / KNN` while comparing against `RandomForest`?",
    "shortAnswer": "Scale mismatch skews distances/gradients severely in KNN & Logistic (`falsely crowning trees winner simply from unscaled feature units!`).",
    "explanation": "Every family needs clean appropriate preprocessing.",
    "hint": "Scale linear/distance pipelines!",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q5",
    "question": "Why MUST all compared models face identical **K-Fold splits** (`exact same random_state`)?",
    "shortAnswer": "Removes dataset sampling draw luck so model accuracy deltas measure genuine algorithmic differences.",
    "explanation": "Enables crisp paired fold comparisons cleanly.",
    "hint": "Lock shared folds.",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q6",
    "question": "Name 4 evaluation dimensions beyond raw `Accuracy` that decide production model selection.",
    "shortAnswer": "1) Unseen `CV Mean ± Std`; 2) Imbalanced Precision/Recall/PR-AUC & calibration; 3) Inference Latency & RAM footprint; 4) Interpretability & maintenance audit.",
    "explanation": "Production requires meeting operational SLAs alongside predictive score.",
    "hint": "Score + Variance + Speed + Clarity.",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q7",
    "question": "Explain the **Pareto Frontier** in Model Comparison.",
    "shortAnswer": "Set of candidate models where zero alternatives score strictly better across all objectives (`Accuracy, Speed, Simplicity`) simultaneously.",
    "explanation": "Clarifies explicit trade-offs for product decision-makers.",
    "hint": "Best achievable tradeoffs.",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q8",
    "question": "When can a slightly lower-accuracy `LogisticRegression` (`87%`, `0.03ms`) beat a higher-accuracy `StackingEnsemble` (`88.5%`, `45ms`) cleanly?",
    "shortAnswer": "Under real-time `< 2ms` ad/payment SLAs OR strict banking compliance requiring clear per-feature linear explanations!",
    "explanation": "Context determines winning tradeoff on Pareto curve.",
    "hint": "SLA / audit beats +1% gain.",
    "level": "Basic",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q9",
    "question": "Wait: why include BOTH a fast simple **Linear/Tree baseline** AND complex **GBDT/Ensembles** during comparison?",
    "shortAnswer": "Confirms whether nonlinear ensembles genuinely justify extra compute (`e.g. +8% gain` -> worth it vs `+0.2% gain` -> ship simple!).",
    "explanation": "Prevents unnecessary engineering bloat.",
    "hint": "Prove complex models earn their keep.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q10",
    "question": "Why NEVER compare `Model A`'s **Training Score** directly against `Model B`'s **CV Validation Score**?",
    "shortAnswer": "Comparing memorization capacity vs unseen generalization breaks fairness catastrophically (`overfitted unpruned trees look falsely #1!`).",
    "explanation": "Compare strictly out-of-sample CV/Val scores.",
    "hint": "Always compare unseen CV scores.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q11",
    "question": "Which mistake makes comparing `10` candidates directly against `X_test` dangerous?",
    "shortAnswer": "Multiple-testing selection leakage overfits `X_test` noise—use CV across candidates, then score strictly the chosen finalist ONCE on sealed `X_test`!",
    "explanation": "Test certifies final champion only.",
    "hint": "Keep `X_test` locked till end.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q12",
    "question": "What happens if `Model A` extrapolates linear rising revenue trends smoothly while `Model B (Tree)` stalls completely flat past historical peaks?",
    "shortAnswer": "Highlights why checking **Extrapolation Behavior** (`outside training ranges`) must accompany static cross-validation when comparing Linear vs Trees on drifting/trending metrics!",
    "explanation": "Trees clamp flat past extreme training leaves.",
    "hint": "Check range extremes.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q13",
    "question": "If your tabular dataset has strictly `N = 80` clean clinical rows and `p = 40` predictors, which model family typically holds structural advantage vs unconstrained GBDT?",
    "shortAnswer": "Strongly regularized **Ridge / ElasticNet / Logistic** (`or shallow high-bias priors`) cleanly outperform deep hungry trees/MLPs at tiny `N`!",
    "explanation": "Regularized parametric learners dominate scarce high-dimensional cohorts.",
    "hint": "Small N favors regularized linear.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q14",
    "question": "Why does `LogisticRegression(max_depth=...)` not exist? Because each family owns distinct complexity knobs—name one benefit of unified `Pipeline` dictionaries in Python:",
    "shortAnswer": "Looping cleanly over `[('Dummy', ...), ('LogReg', Pipe(Scaler, LogReg)), ('RF', RF)]` evaluates heterogeneous estimators identically with zero copy-paste!",
    "explanation": "Clean reusable benchmark harness architecture.",
    "hint": "Uniform loop over Pipelines.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q15",
    "question": "How should missing `NaN` handling compare fairly across `KNN / SVM` (`fail on NaN`) vs `HistGradientBoosting` (`handles NaN natively`)?",
    "shortAnswer": "Include `SimpleImputer(add_indicator=True)` inside KNN/SVM Pipelines cleanly—keeping all rows identical across contenders (`never drop NaN rows strictly for one model while keeping them for another!`).",
    "explanation": "Must compare identical row sets (`identical y_val targets!`).",
    "hint": "Keep exact same rows evaluated.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q16",
    "question": "What bug occurs if `Model A` drops `15%` missing rows before comparison while `Model B` evaluates `100%` of rows?",
    "shortAnswer": "`Missing-row bias!` Both models didn't even get graded on the same set of validation students—invalidating every comparison table cleanly!",
    "explanation": "Impute cleanly inside Pipeline rather than deleting rows asymmetrically.",
    "hint": "Compare on exact identical row pool.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q17",
    "question": "If Model A (`86% ± 1.0%`) and Model B (`86.5% ± 6.2%`) compare closely in mean, why shouldn't Model B win automatically?",
    "shortAnswer": "Model B's huge fold spread reveals instability across subpopulations—Model A generalizes far more consistently (`6x tighter std`).",
    "explanation": "Check spread, not solely point averages.",
    "hint": "Consistency (`± Std`) matters.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q18",
    "question": "What benchmark insight arises when comparing **Linear `SVC`** vs **RBF `SVC`** cleanly on identical CV splits?",
    "shortAnswer": "If RBF jumps sharply `+10%` over Linear `SVC`, it proves data contains crisp non-linear curved boundaries (`if they tie within 0.5%, keep faster Linear!`).",
    "explanation": "Quick structural curvature diagnostic.",
    "hint": "Linear vs RBF gap tests curvature.",
    "level": "Intermediate",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q19",
    "question": "Why check **Training Time + Memory Footprint** right alongside prediction accuracy when comparing KNN vs Parametric Models?",
    "shortAnswer": "KNN skips `.fit()` cost yet stores 100% of `X_train` in RAM (`O(N * d)` query scan per incoming user!), crushing real-time server memory on `1M+` tables.",
    "explanation": "Compare query-time cost vs training-time cost separately.",
    "hint": "KNN hurts query memory & speed.",
    "level": "Advanced",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q20",
    "question": "Can stacking/blending top diverse models (`say Logistic + Random Forest`) eliminate the need to compare individual families upfront?",
    "shortAnswer": "No—blending garbage or correlated overfit learners wastes complexity (`always benchmark individual standalone families cleanly first to verify diversity & real gain!`).",
    "explanation": "Ensembles start strictly from strong tuned standalone baselines.",
    "hint": "Tune strong solo models first.",
    "level": "Advanced",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q21",
    "question": "Why keep an **Error Log** inspecting where Model A failed vs where Model B failed on OOF rows?",
    "shortAnswer": "Discovering A fails cleanly on short records while B fails on missing fields informs both better feature engineering AND complementary blending!",
    "explanation": "Qualitative error comparison unlocks deeper signal.",
    "hint": "Compare misclassified subsets.",
    "level": "Advanced",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q22",
    "question": "In regression comparisons, why look at `MAE` alongside `RMSE` and `R2` cleanly across candidates?",
    "shortAnswer": "Reveals whether one model gets slightly lower typical miss (`MAE`) while another protects better against giant tail outliers (`RMSE`).",
    "explanation": "Captures different parts of error residual shapes.",
    "hint": "Inspect median vs tail error.",
    "level": "Advanced",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q23",
    "question": "Should **baseline tuning (`e.g. default vs lightly tuned C/depth`)** happen before dismissing a model family?",
    "shortAnswer": "**Yes!** Default `DecisionTreeClassifier()` (`depth=None`) or unregularized `SVC(C=1000)` might lose badly purely from bad defaults unless lightly tuned via CV cleanly!",
    "explanation": "Compare fair tuned representatives of each family.",
    "hint": "Don't compare default garbage vs tuned.",
    "level": "Advanced",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q24",
    "question": "What quick phrase summarizes why comparison matters?",
    "shortAnswer": "Every algorithm carries built-in structural assumptions; structured comparison across shared CV pipelines lets real problem data choose safely.",
    "explanation": "Data-driven architecture selection.",
    "hint": "Compare fairly, choose objectively.",
    "level": "Advanced",
    "codeExample": "# Need for Model Comparison"
  },
  {
    "id": "mc-t0-q25",
    "question": "Single golden check before finalizing any Model Comparison leaderboard?",
    "shortAnswer": "Same sample pool, identical CV splits, fair per-model `Pipelines`, aligned domain metrics, and sealed final `X_test`!",
    "explanation": "Complete experimental integrity.",
    "hint": "Identical rows + splits + fair pipes.",
    "level": "Advanced",
    "codeExample": "# Need for Model Comparison"
  }
];
