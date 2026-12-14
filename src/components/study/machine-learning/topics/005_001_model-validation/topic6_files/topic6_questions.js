export const questions = [
  {
    "id": "mv-t6-q1",
    "question": "List the top four quantitative advantages of Cross-Validation over a fixed holdout split.",
    "shortAnswer": "1) 100% out-of-sample usage of non-test rows; 2) Lower split variance; 3) Honest Mean ± Std stability intervals; 4) Full OOF diagnostic/stacking predictions.",
    "explanation": "Transforms noisy guesses into repeatable statistics.",
    "hint": "Efficiency, stability, std, OOF.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q2",
    "question": "How does CV improve sample efficiency for small/expensive datasets (`N=150`)?",
    "shortAnswer": "Each K-Fold model still trains on 80%–90% of rows while EVERY single point gets audited unseen once across the K rounds.",
    "explanation": "Avoids sacrificing 30% permanently to a fixed holdout.",
    "hint": "Almost all data trains cleanly.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q3",
    "question": "Why does Mean CV reduce hyperparameter picking errors (`Winner's Curse`) compared to a single holdout?",
    "shortAnswer": "Randomly lucky fluctuations on one fold get diluted across the other `(K-1)` disjoint validation rounds.",
    "explanation": "Selects models that generalize steadily everywhere.",
    "hint": "Averages away single-split noise.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q4",
    "question": "What insight does Fold Standard Deviation (`Std_CV`) provide that no single holdout can measure?",
    "shortAnswer": "Quantifies sensitivity to data membership—catching unstable models (`±9%`) vs rock-steady models (`±1.2%`) before launch!",
    "explanation": "Essential variance guardrail.",
    "hint": "Measures consistency across subsets.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q5",
    "question": "Explain why shared K-Fold indices give **Paired Model Comparisons** stronger statistical power.",
    "shortAnswer": "Models A and B face the exact same fold difficulties simultaneously, canceling shared fold-difficulty variance (`Delta_k = A_k - B_k`).",
    "explanation": "Allows paired fold-difference checks cleanly.",
    "hint": "Compare on identical folds.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q6",
    "question": "How does 100% OOF inspection improve manual error analysis?",
    "shortAnswer": "Instead of inspecting failures strictly on a 15% val corner, you can inspect genuine unseen mistakes across ALL 100% of training-pool samples.",
    "explanation": "Finds 5x more error clues and subtle label bugs.",
    "hint": "Debug across all rows safely.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q7",
    "question": "Why is OOF probability calibration vastly safer than fitting `CalibratedClassifierCV` on `X_train` predictions?",
    "shortAnswer": "OOF probabilities match true unseen overconfidence/bias rather than training-memorized `0.0/1.0` leaf scores.",
    "explanation": "Reliable probability calibration without spending extra dedicated data.",
    "hint": "Calibrate on OOF probabilities.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q8",
    "question": "How does CV help feature selection engineering safely?",
    "shortAnswer": "Lets you verify whether adding an engineered domain ratio (`EMI / Income`) consistently helps across all K folds rather than one split fluke.",
    "explanation": "Rejects fragile illusion features rapidly.",
    "hint": "Verify gains across folds.",
    "level": "Basic",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q9",
    "question": "Does CV require changing your underlying ML algorithm's math?",
    "shortAnswer": "No—works identically outside any classifier, regressor, tree, SVM, linear model, or neural pipeline cleanly.",
    "explanation": "Model-agnostic wrapper.",
    "hint": "Works universally with any estimator.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q10",
    "question": "In imbalanced clinical diagnostics, why does `StratifiedKFold` produce tighter F1 estimates than a random 80/20 holdout?",
    "shortAnswer": "Every fold gets guaranteed equal positive case count AND averaging K F1 estimates uses all minority positives safely!",
    "explanation": "Never wastes scarce positive cases.",
    "hint": "All positives audited cleanly.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q11",
    "question": "When `K=5` produces 5 trained models during evaluation, can averaging them in production boost accuracy too?",
    "shortAnswer": "Yes—5-fold inference bagging often boosts accuracy slightly (`+0.3%–1%`) with smoother probabilities if 5x inference cost fits SLA.",
    "explanation": "Bonus ensembling payoff on static models.",
    "hint": "5-fold prediction blending.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q12",
    "question": "How can CV quickly warn you of an unshuffled / biased dataset ordering?",
    "shortAnswer": "Individual fold accuracies show wild gaps (`e.g. Fold 1: 95%, Fold 5: 41%`), flagging ordering drift or batch corruption!",
    "explanation": "Built-in homogeneity alarm.",
    "hint": "Spotted via erratic fold array.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q13",
    "question": "Why does `GridSearchCV` prefer `5-Fold CV` over a single validation holdout for choosing `max_depth`?",
    "shortAnswer": "Prevents over-tuning `max_depth` solely to weird outliers sitting inside one fixed 20% holdout corner.",
    "explanation": "Smooths validation landscape for hyperparameter selection.",
    "hint": "Smooths hyperparameter tuning curve.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q14",
    "question": "Can CV still help estimate uncertainty bounds even WITHOUT bootstrapping?",
    "shortAnswer": "Yes—fold dispersion directly previews empirical cross-split spread without running 1,000 bootstrap fits.",
    "explanation": "Fast practical empirical confidence indicator.",
    "hint": "Cheap stability bounds.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q15",
    "question": "Why do Kaggle & production tabular teams treat 'Trust your CV' as golden rule #1?",
    "shortAnswer": "Local 5-Fold/10-Fold Stratified CV tracks true private out-of-sample ranking far more reliably than public leaderboards or single splits.",
    "explanation": "Beats noisy point feedback every time.",
    "hint": "CV > single-split hype.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q16",
    "question": "Does CV simplify threshold selection (`F1 maximization`)?",
    "shortAnswer": "YES—sweeping thresholds over OOF probabilities avoids losing 20% data solely to threshold selection!",
    "explanation": "Unified OOF threshold optimization.",
    "hint": "Optimize cutoff cleanly on OOF.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q17",
    "question": "If Model A scores `88.2% ± 1.1%` and Model B scores `88.4% ± 6.5%`, which advantage lets CV make the right call?",
    "shortAnswer": "Fold Std reveals Model B is wildly erratic (`81%..96%`), pointing safely to stable Model A!",
    "explanation": "Mean alone could pick unstable Model B.",
    "hint": "Stability overrides tiny edge.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q18",
    "question": "Wait: how many extra labeled examples do you need to collect to get K-Fold's advantages?",
    "shortAnswer": "**Zero**—CV reuses existing labeled records smartly through mathematical rotation!",
    "explanation": "Free robustness gain traded only for CPU time.",
    "hint": "Same data, sharper signal.",
    "level": "Intermediate",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q19",
    "question": "How does CV integrate cleanly with `scikit-learn` early-stopping pipelines (`or HistGradientBoosting`)?",
    "shortAnswer": "Outer CV verifies optimal `max_iter` across independent folds rather than relying on one lucky internal val stop.",
    "explanation": "Prevents brittle iteration counts.",
    "hint": "Validates stopping iterations safely.",
    "level": "Advanced",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q20",
    "question": "Why check fold min-score (`min(scores)`) alongside `mean(scores)` for healthcare/banking SLAs?",
    "shortAnswer": "Guarantees worst-case patient/region slice never crashes catastrophically even if average stays high.",
    "explanation": "Audits worst-case operational floor.",
    "hint": "Check floor performance too.",
    "level": "Advanced",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q21",
    "question": "Does CV support multi-metric scoring cleanly in one pass (`cross_validate(..., scoring=['accuracy', 'roc_auc', 'f1'])`)?",
    "shortAnswer": "Yes—computes multiple distinct metrics on all K folds from a single training run without refitting K times per metric!",
    "explanation": "Zero extra training cost per extra evaluation metric.",
    "hint": "Multi-metric in single pass.",
    "level": "Advanced",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q22",
    "question": "How does CV aid comparing a simple baseline (`Logistic Regression`) against a complex one (`GBDT`)?",
    "shortAnswer": "Confirms cleanly via paired folds whether complex GBDT justifies its latency/complexity (`e.g. wins 5/5 folds cleanly by +6%`) or merely ties (`+0.3%` within noise).",
    "explanation": "Evidence-based complexity justification.",
    "hint": "Proves complexity pays off.",
    "level": "Advanced",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q23",
    "question": "Can CV catch subtle hyperparameter overfitting in `GridSearchCV`?",
    "shortAnswer": "Checking Nested CV or locked outer `X_test` confirms cleanly whether GridSearch CV gain transferred honestly.",
    "explanation": "Pair CV with locked outer Test.",
    "hint": "CV + locked outer Test.",
    "level": "Advanced",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q24",
    "question": "Does CV work even with sparse TF-IDF text matrices or engineered pipelines?",
    "shortAnswer": "Yes—when `TfidfVectorizer` sits inside `Pipeline`, vocabularies isolate strictly per fold cleanly!",
    "explanation": "Full end-to-end text validation.",
    "hint": "TF-IDF inside Pipeline.",
    "level": "Advanced",
    "codeExample": "# Advantages of Cross-Validation"
  },
  {
    "id": "mv-t6-q25",
    "question": "Core summary of Cross-Validation's advantage?",
    "shortAnswer": "Maximum information extraction (`100% OOF`) + stable variance-aware model comparisons from fixed labeled budgets.",
    "explanation": "Cornerstone of honest tabular ML.",
    "hint": "More reliability per sample.",
    "level": "Advanced",
    "codeExample": "# Advantages of Cross-Validation"
  }
];
