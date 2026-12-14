export const questions = [
  {
    "id": "mv-t2-q1",
    "question": "Why compare Training accuracy alongside Testing accuracy rather than checking Testing accuracy alone?",
    "shortAnswer": "Train accuracy reveals whether weak Test accuracy stems from High Bias (`low Train too`) or High Variance (`99% Train vs low Test`).",
    "explanation": "Both cures point in completely opposite directions.",
    "hint": "Diagnose Bias vs Variance.",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q2",
    "question": "What characterizes an Overfitted train-vs-test diagnostic pair?",
    "shortAnswer": "Noticeably high Training performance (`e.g. 98%`) paired with significantly degraded Testing performance (`e.g. 74%`).",
    "explanation": "Indicates excess capacity fitting training noise.",
    "hint": "Wide optimistic gap.",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q3",
    "question": "What characterizes an Underfitted train-vs-test diagnostic pair?",
    "shortAnswer": "Both Training AND Testing metrics stall similarly low (`e.g. Train 64%, Test 63%`).",
    "explanation": "Indicates hypothesis class cannot express true relationship.",
    "hint": "Equally poor parity.",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q4",
    "question": "Define the Generalization / Optimism Gap cleanly.",
    "shortAnswer": "`Score_train - Score_test` (or `Loss_test - Loss_train`), quantifying overfitting spread.",
    "explanation": "Closer to zero at strong accuracy implies cleaner generalization.",
    "hint": "Train minus Test.",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q5",
    "question": "On regression RMSE (`lower is better`), how do Overfitting signs flip direction vs Accuracy?",
    "shortAnswer": "Overfitting shows VERY LOW Train RMSE (`e.g. 2.1`) and MUCH HIGHER Test RMSE (`e.g. 18.4`).",
    "explanation": "Always verify metric polarity (`higher better vs lower better`).",
    "hint": "Watch error polarity!",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q6",
    "question": "Why can Test accuracy slightly exceed Train accuracy (`Test 87% vs Train 85%`) purely innocently on small validation splits?",
    "shortAnswer": "Small test draws (`e.g. 40 rows`) happen occasionally to contain slightly easier unambiguous examples by sampling variance.",
    "explanation": "Always check uncertainty `sqrt(p(1-p)/N)` or run CV.",
    "hint": "Small-split sampling luck.",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q7",
    "question": "Wait: when SHOULD `Test >> Train` (`e.g. Test 97% vs Train 79%`) trigger immediate pipeline suspicion?",
    "shortAnswer": "Could mean severe duplicate leakage across splits, swapped labels, or forgetting `model.eval()` in dropout frameworks!",
    "explanation": "Unexpected upside warrants an immediate sanity check.",
    "hint": "Inspect for duplicate leakage.",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q8",
    "question": "What happens to the Train-vs-Test gap as L2 penalty `lambda` increases smoothly from 0 to 10?",
    "shortAnswer": "Training score slowly drops while Testing score initially climbs (`taming noise variance`) and later drops into underfitting once `lambda` becomes extreme.",
    "explanation": "Inverse tradeoff between variance suppression and bias creep.",
    "hint": "Penalty bridges gap first, then underfits.",
    "level": "Basic",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q9",
    "question": "Why must Train and Test scores ALWAYS share identical metrics & definitions (`e.g. Macro-F1 on both`)?",
    "shortAnswer": "Comparing Train Accuracy against Test Balanced Accuracy creates apples-to-oranges confusion on skewed targets.",
    "explanation": "Consistent metric comparison is mandatory.",
    "hint": "Identical metric formula.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q10",
    "question": "How does `cross_validate(..., return_train_score=True)` outperform `cross_val_score` during tuning?",
    "shortAnswer": "`cross_val_score` hides `train_score`, whereas `return_train_score=True` surfaces train-vs-val gaps cleanly across all folds.",
    "explanation": "Essential diagnostic telemetry during GridSearch/CV.",
    "hint": "Turn on `return_train_score`.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q11",
    "question": "When 10 pure Gaussian noise columns get added to `X`, what happens to an unconstrained model's Train vs Test metrics?",
    "shortAnswer": "Train score creeps UP exploiting spurious coincidences inside those 10 noise columns while Test score sinks DOWNWARD.",
    "explanation": "Adding noise inflates train illusion and widens gap.",
    "hint": "Noise widens gap.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q12",
    "question": "If your pipeline uses `GridSearchCV(..., return_train_score=True)`, how do you spot overfit winners quickly in `cv_results_`?",
    "shortAnswer": "Inspect `mean_train_score - mean_test_score` row-by-row alongside rank!",
    "explanation": "Prevents picking fragile noisy hyperparameters.",
    "hint": "Audit gap in `cv_results_`.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q13",
    "question": "Does a tight Train-vs-Test gap (`89% vs 88%`) remain stable if 50% missing data leaks in later?",
    "shortAnswer": "Only if live production features match training distributions—missing-data bursts can shift live accuracy immediately.",
    "explanation": "Monitor ongoing production residuals too.",
    "hint": "Keep live checks active.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q14",
    "question": "Explain why adding polynomial degrees raises Train R2 monotonically (`never drops!`) even when Test R2 craters.",
    "shortAnswer": "Ordinary Least Squares minimizes training squared error over strictly nested richer basis spaces (`Deg 3 ⊂ Deg 4`), so train R2 can only improve or tie!",
    "explanation": "Train metric guarantees false progress under expanded bases!",
    "hint": "Nested models never worsen Train.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q15",
    "question": "Does adding extra correlated features behave identically to adding polynomial terms on Training vs Test metrics?",
    "shortAnswer": "Yes—in-sample loss almost never increases with extra columns, whereas Test error suffers estimation variance.",
    "explanation": "Hence Adjusted R2 / Cross-Validation penalizes excess predictors.",
    "hint": "Train flatters bloated features.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q16",
    "question": "What diagnostic plot graphs Train Score & Test Score vs increasing Training Set Size `N`?",
    "shortAnswer": "A **Learning Curve**.",
    "explanation": "Reveals whether collecting more examples narrows an open variance gap cleanly.",
    "hint": "Learning Curve vs N.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q17",
    "question": "How do Train & Test lines look on a Learning Curve when a model suffers High Bias?",
    "shortAnswer": "Both curves flatten quickly together at a low ceiling even as N grows large.",
    "explanation": "Proves data volume alone won't save simple models.",
    "hint": "Converged low plateau.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q18",
    "question": "How do Train & Test lines look on a Learning Curve when a model suffers High Variance?",
    "shortAnswer": "Train sits high near 95%–100% while Test sits noticeably lower and steadily rises toward Train as N increases.",
    "explanation": "Visible vertical funnel narrowing with sample volume.",
    "hint": "Open funnel narrowing slowly.",
    "level": "Intermediate",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q19",
    "question": "Why run `stratify=y` when comparing Train vs Test accuracy on imbalanced fraud (`3%` positive)?",
    "shortAnswer": "Without stratification, unequal fraud density distorts Precision/Recall comparison between Train and Test.",
    "explanation": "Equal class priors across splits stabilize baselines.",
    "hint": "Lock equal positive rate.",
    "level": "Advanced",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q20",
    "question": "Can comparing `Predict_proba` Log-Loss on Train vs Test catch silent overfit faster than Accuracy?",
    "shortAnswer": "YES—overfit leaves push probabilities toward confident 0/1 extremes, making Test Log-Loss explode dramatically before discrete Accuracy breaks!",
    "explanation": "Log-loss scores calibration severity cleanly.",
    "hint": "Log-loss catches overconfidence first.",
    "level": "Advanced",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q21",
    "question": "What minimum Test sample count rule-of-thumb gives comfortable `+/- 2%` 95%-confidence width around 85% accuracy?",
    "shortAnswer": "`N_test >= ~1,200` (`from 1.96 * sqrt(0.85 * 0.15 / N) <= 0.02`).",
    "explanation": "Explains why small 50-row test splits demand K-Fold CV.",
    "hint": "`~1,000+` rows tighten holdouts.",
    "level": "Advanced",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q22",
    "question": "When switching an algorithm from Logistic Regression (`Test 81%`) to GBDT (`Test 89%`), what check verifies zero silent overfitting?",
    "shortAnswer": "Check GBDT's Train-to-Test gap (`e.g. 92% vs 89%` = healthy vs `100% vs 84%` = brittle overfit) and fold std!",
    "explanation": "Ensures lift comes from real nonlinearity, not lucky split spikes.",
    "hint": "Verify GBDT gap & fold std.",
    "level": "Advanced",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q23",
    "question": "Why should `X_test` remain untouched until ALL feature selections and hyperparameters are finalized?",
    "shortAnswer": "Every tweak inspected against `X_test` transfers information from Test back into the model, turning `Test` into a biased `Train` proxy!",
    "explanation": "Preserves final Test neutrality.",
    "hint": "Lock Test till last.",
    "level": "Advanced",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q24",
    "question": "If a single split shows Train 92% and Test 89%, should you report 92% or 89% to stakeholders?",
    "shortAnswer": "Report **89% Unseen Test** (`alongside confusion breakdown & CI bounds`), NEVER the optimistic 92% Training score!",
    "explanation": "Honesty prevents failed production expectations.",
    "hint": "Report Test, never Train.",
    "level": "Advanced",
    "codeExample": "# Training vs Testing Performance"
  },
  {
    "id": "mv-t2-q25",
    "question": "Quick diagnostic mantra for Train vs Test?",
    "shortAnswer": "Gap wide -> constrain capacity; Both low -> increase capacity or signal; High & close -> validate folds and ship!",
    "explanation": "Complete diagnostic summary.",
    "hint": "Gap wide / Both low / Close high.",
    "level": "Advanced",
    "codeExample": "# Training vs Testing Performance"
  }
];
