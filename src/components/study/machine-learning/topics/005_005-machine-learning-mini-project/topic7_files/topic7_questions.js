/**
 * Topic 7: Model selection
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why always evaluate candidates across exact identical CV fold splits?",
    "shortAnswer": "Paired validation eliminates random split difficulty fluctuations (`Split Lottery`) cleanly.",
    "explanation": "Paired validation eliminates random split difficulty fluctuations (`Split Lottery`) cleanly.",
    "hint": "Compare paired fold differences.",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"shared_cv_folds\""
  },
  {
    "id": 2,
    "question": "Apply the `1-SE` Rule carefully to F1-Score (`higher better`) vs RMSE (`lower better`).",
    "shortAnswer": "Higher-better: pick simplest `Score >= Best - SE`; Lower-better error: pick simplest `Err <= Best + SE`.",
    "explanation": "Higher-better: pick simplest `Score >= Best - SE`; Lower-better error: pick simplest `Err <= Best + SE`.",
    "hint": "Mind polarity direction!",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"best-SE vs best+SE\""
  },
  {
    "id": 3,
    "question": "Why should Dummy & Rule Baselines ALWAYS sit on Row #1 of comparison tables?",
    "shortAnswer": "Proves ML outperforms trivial constant/threshold heuristics cleanly enough to merit complexity.",
    "explanation": "Proves ML outperforms trivial constant/threshold heuristics cleanly enough to merit complexity.",
    "hint": "Zero-dependency benchmark floor.",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"dummy_baseline_row1\""
  },
  {
    "id": 4,
    "question": "When does Scaled Logistic/Ridge tie or beat GBDT on tabular Mini Projects?",
    "shortAnswer": "On small/moderate data (`N < 1,500`) driven by smooth monotonic additive signals (`saves tuning variance cleanly`).",
    "explanation": "On small/moderate data (`N < 1,500`) driven by smooth monotonic additive signals (`saves tuning variance cleanly`).",
    "hint": "Small smooth additive tasks.",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"smooth_additive_win\""
  },
  {
    "id": 5,
    "question": "When does GBDT / Random Forest clearly earn selection over Logistic Regression?",
    "shortAnswer": "On sharp non-linear interactions (`High Tickets * Short Tenure`) pushing CV cleanly past `> 1–2 SE` inside SLA.",
    "explanation": "On sharp non-linear interactions (`High Tickets * Short Tenure`) pushing CV cleanly past `> 1–2 SE` inside SLA.",
    "hint": "Complex non-linear threshold cliffs.",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"interaction_cliffs\""
  },
  {
    "id": 6,
    "question": "Why MUST `StandardScaler` wrap Logistic/Ridge/KNN yet NOT affect single Decision Trees cleanly?",
    "shortAnswer": "Magnitude units skew dot-product/L2/distances hugely, whereas threshold inequalities (`x > 5`) depend purely on rank order.",
    "explanation": "Magnitude units skew dot-product/L2/distances hugely, whereas threshold inequalities (`x > 5`) depend purely on rank order.",
    "hint": "Algorithm-appropriate Pipeline per model.",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"pipe_per_family\""
  },
  {
    "id": 7,
    "question": "How should API Latency limits eliminate disqualified candidates upfront?",
    "shortAnswer": "Any model breaching real-time request timeouts (`e.g. unindexed 100ms KNN on a 10ms ad router`) loses regardless of +0.01 AUC.",
    "explanation": "Any model breaching real-time request timeouts (`e.g. unindexed 100ms KNN on a 10ms ad router`) loses regardless of +0.01 AUC.",
    "hint": "Filter SLA violations early.",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"latency < sla_ms\""
  },
  {
    "id": 8,
    "question": "Why compare `Fold Std` alongside `Mean CV` across candidates?",
    "shortAnswer": "A model scoring `0.85 ± 0.08` swings dangerously unpredictably compared to a steady `0.84 ± 0.01`.",
    "explanation": "A model scoring `0.85 ± 0.08` swings dangerously unpredictably compared to a steady `0.84 ± 0.01`.",
    "hint": "Prefer tight fold variance.",
    "level": "Basic",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"mean_plus_minus_std\""
  },
  {
    "id": 9,
    "question": "What breaks fair model selection if you tune 100 configs for XGBoost vs 1 default config for Logistic?",
    "shortAnswer": "Unequal tuning budgets bias leaderboards falsely toward whichever family got heavy tuning—tune key knobs cleanly per family!",
    "explanation": "Unequal tuning budgets bias leaderboards falsely toward whichever family got heavy tuning—tune key knobs cleanly per family!",
    "hint": "Balanced fair tuning budgets.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"fair_tuning_budget\""
  },
  {
    "id": 10,
    "question": "How can **Target Transform Consistency** prevent apples-vs-logs bugs during Model Selection?",
    "shortAnswer": "If Ridge predicts `log1p(y)`, wrap via `TransformedTargetRegressor` so ALL candidates score identical raw INR MAE/RMSE!",
    "explanation": "If Ridge predicts `log1p(y)`, wrap via `TransformedTargetRegressor` so ALL candidates score identical raw INR MAE/RMSE!",
    "hint": "Score unified raw units.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"TransformedTargetRegressor\""
  },
  {
    "id": 11,
    "question": "Why inspect `Train Score vs CV Score` gap during Model Selection (`not just CV alone`)?",
    "shortAnswer": "Huge `Train=0.99 vs CV=0.74` exposes severe overfitting instability (`needs tighter regularization / pruning`).",
    "explanation": "Huge `Train=0.99 vs CV=0.74` exposes severe overfitting instability (`needs tighter regularization / pruning`).",
    "hint": "Diagnose bias vs variance fit.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"train_minus_cv\""
  },
  {
    "id": 12,
    "question": "When is `XGBoost / Random Forest` unsafe even with higher ROC-AUC?",
    "shortAnswer": "High-stakes lending/clinical portals banning black-box adverse denials without verified explanations & monotonic guarantees.",
    "explanation": "High-stakes lending/clinical portals banning black-box adverse denials without verified explanations & monotonic guarantees.",
    "hint": "Compliance & auditability constraints.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"explainability_gate\""
  },
  {
    "id": 13,
    "question": "How do Random Search (`60 trials`) vs Grid Search compare when selecting models with 3+ knobs?",
    "shortAnswer": "Random Search avoids wasting trials on dead orthogonal grid columns (`~95% chance hitting top-5% space in 60 random samples!`).",
    "explanation": "Random Search avoids wasting trials on dead orthogonal grid columns (`~95% chance hitting top-5% space in 60 random samples!`).",
    "hint": "Use Log-Random Search on 3+ knobs.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"RandomizedSearchCV_60\""
  },
  {
    "id": 14,
    "question": "What is Nested Cross-Validation (`outer CV` around `inner search`) used for?",
    "shortAnswer": "Prevents hyperparameter search optimism from inflating estimated accuracy when comparing heavily tuned model families on tight N.",
    "explanation": "Prevents hyperparameter search optimism from inflating estimated accuracy when comparing heavily tuned model families on tight N.",
    "hint": "Unbiased comparison estimate.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"nested_cv\""
  },
  {
    "id": 15,
    "question": "Why avoid selecting champions based on `Voting/Stacking 6 Models` inside a first Mini Project?",
    "shortAnswer": "6x inference latency, complex dependency debugging, and tiny `+0.002` noisy lift almost never clear `1-SE` parsimony cleanly!",
    "explanation": "6x inference latency, complex dependency debugging, and tiny `+0.002` noisy lift almost never clear `1-SE` parsimony cleanly!",
    "hint": "Avoid premature stacking bloat.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"avoid_stack_bloat\""
  },
  {
    "id": 16,
    "question": "How does `Multinomial NB` compare vs `TF-IDF + Logistic` in text Mini Projects?",
    "shortAnswer": "Multinomial NB serves as instant blazing sparse text baseline; L2 Logistic frequently wins probability calibration (`lower Log-Loss`).",
    "explanation": "Multinomial NB serves as instant blazing sparse text baseline; L2 Logistic frequently wins probability calibration (`lower Log-Loss`).",
    "hint": "Compare calibration beside AUC.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"nb_vs_tfidf_logreg\""
  },
  {
    "id": 17,
    "question": "Why check Probability Calibration (`Brier Score`) during binary classification Model Selection?",
    "shortAnswer": "Required whenever downstream cutoffs multiply probabilities by Rupee costs (`EL = PD*LGD`) or use `tau* = C_FP/(C_FP+C_FN)`.",
    "explanation": "Required whenever downstream cutoffs multiply probabilities by Rupee costs (`EL = PD*LGD`) or use `tau* = C_FP/(C_FP+C_FN)`.",
    "hint": "Brier checks true probability honesty.",
    "level": "Intermediate",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"brier_compare\""
  },
  {
    "id": 18,
    "question": "Can Subgroup Parity (`Disparate Impact DI`) act as a Model Selection tie-breaker (`Rashomon Set`)?",
    "shortAnswer": "Yes! Among models tied inside `1 SE` accuracy, select the candidate with highest Subgroup Parity (`lowest disparity`)!",
    "explanation": "Yes! Among models tied inside `1 SE` accuracy, select the candidate with highest Subgroup Parity (`lowest disparity`)!",
    "hint": "Fairness tie-break in Rashomon band.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"rashomon_di_pick\""
  },
  {
    "id": 19,
    "question": "Why finalize winning Model Family + Hyperparameters BEFORE touching Sealed `X_test`?",
    "shortAnswer": "Prevents human/automated leaderboard cherry-picking directly on final certification rows.",
    "explanation": "Prevents human/automated leaderboard cherry-picking directly on final certification rows.",
    "hint": "Zero test snooping.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"lock_before_test\""
  },
  {
    "id": 20,
    "question": "Why avoid using unpruned deep Decision Trees as baseline winners?",
    "shortAnswer": "Infinite leaves shatter training noise cleanly (`High Variance`)—always compare pruned `min_samples_leaf / max_depth`.",
    "explanation": "Infinite leaves shatter training noise cleanly (`High Variance`)—always compare pruned `min_samples_leaf / max_depth`.",
    "hint": "Tune tree complexity limits.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"max_depth_pruned\""
  },
  {
    "id": 21,
    "question": "How do `SVM (RBF)` scale requirements compare to `Trees`?",
    "shortAnswer": "RBF SVM depends critically on both `StandardScaler` AND `C/gamma` log-grid tuning AND grows slowly `O(N^2)` past `N > 20k`.",
    "explanation": "RBF SVM depends critically on both `StandardScaler` AND `C/gamma` log-grid tuning AND grows slowly `O(N^2)` past `N > 20k`.",
    "hint": "Respect quadratic fit scaling.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"svm_scaling_and_n\""
  },
  {
    "id": 22,
    "question": "Why report **Relative % Improvement over Dummy/Rule Baseline** alongside absolute CV score?",
    "shortAnswer": "Makes clear whether ML moved accuracy `85% -> 86%` (`tiny lift`) vs `50% -> 88%` (`huge real gain`).",
    "explanation": "Makes clear whether ML moved accuracy `85% -> 86%` (`tiny lift`) vs `50% -> 88%` (`huge real gain`).",
    "hint": "Contextualizes real progress.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"lift_over_baseline\""
  },
  {
    "id": 23,
    "question": "What confirms a single final Champion Model is ready for Stage 9 Refit & Stage 10 Certification?",
    "shortAnswer": "Clean CV win / `1-SE` tie-break, low Fold Std, SLA latency met, monotonic/domain weight sanity verified.",
    "explanation": "Clean CV win / `1-SE` tie-break, low Fold Std, SLA latency met, monotonic/domain weight sanity verified.",
    "hint": "Multi-criteria sign-off.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"champion_checklist\""
  },
  {
    "id": 24,
    "question": "Should you include `Train/Predict Time (ms)` column inside your Mini Project Model Comparison table?",
    "shortAnswer": "Absolutely—engineering reviewers value compute/latency trade-offs right beside F1/RMSE!",
    "explanation": "Absolutely—engineering reviewers value compute/latency trade-offs right beside F1/RMSE!",
    "hint": "Track time alongside accuracy.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"log_fit_infer_ms\""
  },
  {
    "id": 25,
    "question": "Summarize Stage 8 Model Selection discipline:",
    "shortAnswer": "Same Folds + Tailored Pipelines -> Baseline -> Linear -> Tree -> Score Raw Units -> Break Ties cleanly via 1-SE & SLAs.",
    "explanation": "Same Folds + Tailored Pipelines -> Baseline -> Linear -> Tree -> Score Raw Units -> Break Ties cleanly via 1-SE & SLAs.",
    "hint": "Principled scientific comparison.",
    "level": "Advanced",
    "codeExample": "# Topic 7: Model selection\n# Key Takeaway Check\nrule_check = \"paired_ladder_1se\""
  }
];

export default questions;
