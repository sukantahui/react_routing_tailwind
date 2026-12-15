export const questions = [
  {
    "id": "mc-t3-q1",
    "question": "Why should raw **Accuracy** almost NEVER select winners on imbalanced datasets (`e.g. 97% Neg / 3% Pos`)?",
    "shortAnswer": "Predicting all `0`s effortlessly locks in `97.0%` Accuracy with zero predictive ability, masking total failure (`0% Recall`) on the critical 3% minority!",
    "explanation": "Use PR-AUC, F1, or cost-weighted metrics instead.",
    "hint": "97% majority masks zero TP.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q2",
    "question": "Explain why **PR-AUC (`Precision-Recall Area`)** outperforms **ROC-AUC** specifically on ultra-rare positives (`< 2%` prevalence).",
    "shortAnswer": "ROC divides False Positives by huge True Negative counts (`keeping FPR deceptively tiny`), whereas PR focuses strictly on `TP / (TP + FP)` exposing false-alarm overload immediately!",
    "explanation": "Note random baseline for PR-AUC equals positive class rate `p`, NOT `0.50`.",
    "hint": "PR ignores True Negatives cleanly.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q3",
    "question": "When do you select **`F2`** (`beta = 2`) vs **`F0.5`** (`beta = 0.5`) over balanced `F1`?",
    "shortAnswer": "Pick **`F2`** when missing positives (`False Negatives`, e.g. cancer / safety defects) hurts much worse than extra screenings; pick **`F0.5`** when False Alarms (`False Positives`, e.g. spam deletion / auto-suspensions) hurt harder!",
    "explanation": "Remember `beta^2` multiplies Precision vs Recall emphasis cleanly.",
    "hint": "`beta > 1` favors Recall; `< 1` favors Precision.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q4",
    "question": "Why does **`F1`** use **Harmonic Mean** rather than Arithmetic Average `(Prec + Rec) / 2`?",
    "shortAnswer": "Arithmetic mean awards `0.50` cleanly to a useless `'predict ALL positive'` hack (`Prec=0.01, Rec=1.0 -> avg 0.505`), whereas Harmonic Mean collapses to `0.02` unless BOTH are healthy!",
    "explanation": "Forces simultaneous competence in both Precision & Recall.",
    "hint": "Harmonic stops 1-sided hacks.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q5",
    "question": "In Regression, compare **`RMSE`** vs **`MAE`** when luxury typos create 3% massive extreme target spikes.",
    "shortAnswer": "**`RMSE`** squares residuals (`heavily amplifying those 3% big misses`), whereas **`MAE`** weights every unit error linearly (`capturing median typical rupee/minute miss robustly`).",
    "explanation": "Compare BOTH together to inspect tail stability.",
    "hint": "RMSE = tail-sensitive; MAE = typical miss.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q6",
    "question": "Why does **`MAPE`** crash (`inf / NaN`) on intermittent sales or zero-inventory datasets, and what replaces it cleanly?",
    "shortAnswer": "Dividing `|y_i - y_hat_i| / |y_i|` explodes when true `y_i = 0`; switch cleanly to **WAPE (`Weighted Absolute Percentage Error = Sum|e_i| / Sum|y_i|`)** or `sMAPE`!",
    "explanation": "Standard supply-chain evaluation fix.",
    "hint": "Use `WAPE` cleanly past zeros.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q7",
    "question": "When is **Log-Loss (`Cross-Entropy`)** or **Brier Score** strictly better than `Accuracy` & `ROC-AUC` cleanly for tuning?",
    "shortAnswer": "When probabilities actually multiply money (`Expected Default Loss = PD * Loan_Amount`, ad auction bidding, weather odds) requiring truthful probability **calibration**!",
    "explanation": "ROC-AUC checks order rank only; Log-Loss enforces honest calibrated probabilities.",
    "hint": "Needed when probabilities carry money.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q8",
    "question": "Compare **Macro-F1** vs **Micro-F1** vs **Weighted-F1** in Multi-Class (`e.g. 5 classes, class 4 rare 2%`) comparison!",
    "shortAnswer": "**Macro-F1** averages F1 equally across all 5 classes (`treats rare 2% class equally vital!`); **Weighted-F1** weights by class population; **Micro-F1** equals plain Accuracy on single-label!",
    "explanation": "Use Macro-F1 when all classes matter equally despite imbalance.",
    "hint": "Macro respects rare classes equally.",
    "level": "Basic",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q9",
    "question": "Can **Custom Expected Monetary Cost** (`Cost = FP * c_fp + FN * c_fn`) replace abstract metrics completely cleanly?",
    "shortAnswer": "**YES!** Converting confusion matrix counts into exact **INR / USD expected net loss** via `make_scorer(..., greater_is_better=False)` aligns tuning & thresholding directly with business PnL!",
    "explanation": "Highest-clarity metric whenever exact costs are known.",
    "hint": "Express errors directly in INR/USD.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q10",
    "question": "Why shouldn't `R²` (`Coefficient of Determination`) ever be interpreted alone without checking **`MAE / RMSE` AND Residual Plots**?",
    "shortAnswer": "Adding useless collinear features inflates training R2 slightly; nonlinear curves with huge spread vs tiny ranges shift R2 unpredictably (`whereas MAE tells real physical miss in units!`).",
    "explanation": "Unit-bearing RMSE/MAE anchor practical usability.",
    "hint": "Pair R² with physical unit error.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q11",
    "question": "In ranking search results / recommendations (`Top 10 shown to user`), why evaluate **`Precision@K` / `NDCG@K`** instead of whole-dataset accuracy?",
    "shortAnswer": "Users strictly see/click the top `K` (`e.g. top 5`) results—getting ranks `1..5` right matters exponentially more than sorting ranks `400 vs 405`!",
    "explanation": "Position-discounted relevance aligns with UI layout.",
    "hint": "Top-K ordering matters most.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q12",
    "question": "In imbalanced clinical diagnostics, why inspect **`Recall @ Fixed Specificity (or Precision @ Fixed 90% Recall)`** across competing models?",
    "shortAnswer": "Pinpoints exact operating performance right at hospital workload capacity (`e.g. can nurses screen max 15% alerts? Compare Recall strictly at 15% alert budget!`).",
    "explanation": "Operational constraint benchmarking.",
    "hint": "Benchmark strictly at capacity cap.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q13",
    "question": "Wait: if two regression candidates tie at identical **`R² = 0.85`** on different test targets (`City A prices Rs 20L–30L vs City B Rs 1Cr–10Cr`), do they carry identical `RMSE`?",
    "shortAnswer": "**No!** `R²` scales against local dataset variance `Var(y)`, so City B carries 10x larger absolute Rupee `RMSE` despite identical `R² = 0.85`.",
    "explanation": "`R²` is unitless relative improvement over mean; `RMSE` stays in physical target units.",
    "hint": "R² scales to local target variance.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q14",
    "question": "When tuning via `GridSearchCV(scoring=...)`, why pass `'neg_root_mean_squared_error'` (`with neg_`) instead of positive RMSE?",
    "shortAnswer": "Scikit-learn follows strict convention: **larger scorer return values are ALWAYS better**—negating losses ensures `argmax` correctly picks minimum RMSE / Log-Loss!",
    "explanation": "Remember `.best_score_` returns negative values (`e.g. -2.41` -> `RMSE = 2.41`).",
    "hint": "Higher score = better convention.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q15",
    "question": "What happens if `ROC-AUC = 0.89` looks identical between Model 1 and Model 2, yet Model 1 predicts probabilities compressed cleanly inside `[0.45..0.55]` while Model 2 spans `[0.02..0.98]`?",
    "shortAnswer": "`ROC-AUC` is **rank-invariant** (`only checks order!`), so both score identically `0.89`, whereas **Log-Loss / Brier Score** exposes Model 1's awful uncalibrated probabilities immediately!",
    "explanation": "Check calibration alongside ranking AUC.",
    "hint": "ROC ignores probability scale.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q16",
    "question": "In `Topic 3 Lab`, why did **`Model B`** win Expected Business Loss cleanly despite slightly lower Recall (`80% vs 90%`) than `Model A`?",
    "shortAnswer": "`Model A` generated **140 False Alarms (`14x more investigation cost = Rs 42,000!`)** just to catch 2 extra frauds (`Model B's 10 FPs cost merely Rs 3,000 -> vastly lower total loss!`).",
    "explanation": "Demonstrates balancing FP volume vs FN penalty quantitatively.",
    "hint": "Check total FP + FN cost.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q17",
    "question": "How does **Cohen's Kappa** or **Matthews Correlation Coefficient (`MCC`)** shine on skewed binary classification?",
    "shortAnswer": "`MCC` incorporates **ALL FOUR quadrants (`TP, TN, FP, FN`) symmetrically** (`ranging -1 to +1`), achieving high scores ONLY when BOTH positive and negative classes predict cleanly!",
    "explanation": "Widely respected balanced single summary metric (`Chicco & Jurman`).",
    "hint": "MCC rewards all 4 matrix cells.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q18",
    "question": "Why check **Calibration Curve (`Reliability Diagram`)** alongside Brier Score before shipping probability outputs?",
    "shortAnswer": "Reveals systematic bias (`e.g. under-predicting high risks systematically or S-shaped overconfidence`) correctable via Platt/Isotonic calibration.",
    "explanation": "Visual calibration audit.",
    "hint": "Compare predicted bin vs observed.",
    "level": "Intermediate",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q19",
    "question": "When can `Adjusted R²` replace CV for comparing OLS regression feature subsets?",
    "shortAnswer": "Only for simple classic Gaussian linear OLS—for ANY non-linear tree, Ridge/Lasso, or CV comparison, **Cross-Validated `RMSE / MAE`** strictly outperforms Adjusted R²!",
    "explanation": "CV works universally without strict Gaussian linearity assumptions.",
    "hint": "Use CV over Adjusted R².",
    "level": "Advanced",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q20",
    "question": "Why avoid evaluating **continuous `predict_proba` ranking** using `roc_auc_score(y_test, model.predict(X_test))` (`hard labels 0/1`)?",
    "shortAnswer": "Passing hard binary `0/1` predictions destroys the entire probability ranking curve, collapsing `ROC-AUC` to one sharp kinked trapezoid—always pass `predict_proba(X)[:, 1]` or `decision_function`!",
    "explanation": "Huge real-world sklearn coding bug!",
    "hint": "Pass `predict_proba[:, 1]`, not `predict`!",
    "level": "Advanced",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q21",
    "question": "What distinguishes `Multi-class` `roc_auc_score(..., multi_class='ovr')` vs `'ovo'`?",
    "shortAnswer": "`'ovr'` averages One-vs-Rest curves (`sensitive to class prevalence if weighted`), `'ovo'` averages pairwise class discriminability (`insensitive to prior skew`).",
    "explanation": "Check sklearn multi-class AUC flags.",
    "hint": "Pairwise vs One-vs-Rest.",
    "level": "Advanced",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q22",
    "question": "Why shouldn't `Precision` and `Recall` ever be tuned in isolation cleanly without setting a floor constraint (`e.g. Precision @ Recall >= 0.85`)?",
    "shortAnswer": "Setting threshold `0.999` gets `100%` Precision (`1 row flagged`); setting `0.001` gets `100%` Recall (`everyone flagged`)—always pair both or fix one at SLA floor!",
    "explanation": "Prevents extreme degenerate cutoffs.",
    "hint": "Pair constraints cleanly.",
    "level": "Advanced",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q23",
    "question": "Look at `Balanced Accuracy` (`0.5 * (Sensitivity + Specificity)`): when is it cleaner than raw Accuracy?",
    "shortAnswer": "Equals exact equal-weighted class accuracy across skewed classes (`guessing 100% majority scores strictly 0.50, immediately flagging dummy predictors cleanly!`).",
    "explanation": "Easy intuitive fix removing majority bias.",
    "hint": "Mean per-class recall.",
    "level": "Advanced",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q24",
    "question": "How does choosing **Huber Loss / Quantile Pinball Loss** apply beyond evaluation directly inside model training?",
    "shortAnswer": "Training loss AND CV evaluation metric match cleanly (`train minimizing MAE/Huber when business evaluates MAE/robustness, rather than mismatching MSE train vs MAE eval!`).",
    "explanation": "Align `.fit()` loss with evaluation metric whenever feasible.",
    "hint": "Align training loss with metric.",
    "level": "Advanced",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  },
  {
    "id": "mc-t3-q25",
    "question": "Core golden question when choosing evaluation metrics?",
    "shortAnswer": "What mistake (`False Positive vs False Negative` or `Tail Outlier vs Typical Error`) actually costs real harm—pick the metric scoring THAT cost directly!",
    "explanation": "Anchor math in domain economics.",
    "hint": "Score actual business pain.",
    "level": "Advanced",
    "codeExample": "# Choosing Suitable Evaluation Metrics"
  }
];
