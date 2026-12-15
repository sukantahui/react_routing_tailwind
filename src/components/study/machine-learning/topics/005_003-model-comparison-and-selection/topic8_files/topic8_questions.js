export const questions = [
  {
    "id": "mc-t8-q1",
    "question": "Why is reporting **`Test Accuracy = 86.0%`** WITHOUT its **`± Confidence Interval`** or **`CV ± Std`** incomplete engineering?",
    "shortAnswer": "Sample size governs precision (`at N=100, ±1.96*SE = ±6.8%!`), so point estimates alone mislead stakeholders about whether two models truly differ!",
    "explanation": "Distinguish noise fluctuation from true signal lift.",
    "hint": "Include error bars always.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q2",
    "question": "Calculate approximate 95% binomial confidence width around `80%` Test accuracy on `N_test = 400` rows.",
    "shortAnswer": "`1.96 * sqrt(0.80 * 0.20 / 400) = 1.96 * 0.02 = ±3.9%` (`[76.1%, 83.9%]`).",
    "explanation": "Standard back-of-the-envelope certainty interval.",
    "hint": "`1.96 * sqrt(p(1-p)/N)`.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q3",
    "question": "In `Topic 8 Lab`, overall Accuracy stayed deceptively healthy (`~84%`), yet **Subgroup Error Slicing** uncovered what hidden crisis?",
    "shortAnswer": "`Metro` accuracy held strong (`>90%`) while `Rural` accuracy collapsed sharply (`due to unnormalized °F logged in Rural clinics!`)—invisible inside aggregate metrics!",
    "explanation": "Shows why slice parity checks protect deployed populations.",
    "hint": "Aggregate hides rural collapse.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q4",
    "question": "How did **Top-5 Worst OOF Sample Losses** in `Topic 8 Lab` pinpoint the EXACT bug in 5 seconds?",
    "shortAnswer": "Sorting by descending Cross-Entropy Loss (`Loss = -(y log p + (1-y) log(1-p))`) surfaced `Logged Temp = 98.6..101.2` cleanly right beside `37.0` Celsius rows!",
    "explanation": "Targeted error inspection reveals dirty real-world units immediately.",
    "hint": "Sort by descending sample loss.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q5",
    "question": "Distinguish **Statistical Significance** from **Practical Business Significance** during model performance interpretation.",
    "shortAnswer": "On huge logs (`N=2M`), a meaningless `+0.04%` gain can still achieve `p < 0.001` (`statistically significant`), yet practically fail ROI if requiring 10x server costs (`not practically significant!`).",
    "explanation": "Weight complexity, cloud spend & SLA carefully against real lift.",
    "hint": "Low `p` != worthwhile ROI.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q6",
    "question": "What 4 distinct questions make up an **Executive Readiness Checklist** before model launch?",
    "shortAnswer": "1) Lift above Baseline & statistical significance; 2) Probability Calibration & Cost-aligned cutoff; 3) Worst Subgroup Slice parity; 4) Latency / Memory / Auditability compliance!",
    "explanation": "Comprehensive production sign-off frame.",
    "hint": "Lift + Calibration + Slices + SLA.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q7",
    "question": "When checking **Worst OOF Mistakes** manually (`say 30 rows`), what 4 distinct categories should you tag them into?",
    "shortAnswer": "1) **Human Label Errors** (`fix noisy label data`); 2) **Dirty Feature / Unit Bugs** (`fix ETL`); 3) **Unmodeled Pattern / Missing Feature** (`feature engineering`); 4) **Genuine Ambiguous Overlap** (`Bayes noise ceiling!`).",
    "explanation": "Quantifies exact percentage of errors actually fixable vs irreducible!",
    "hint": "Label bug / ETL / Missing col / Bayes.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q8",
    "question": "If `18 / 20` of your worst OOF misses turn out to be **wrong ground-truth labels** in the CSV, what should you stop doing immediately?",
    "shortAnswer": "Stop burning compute tweaking complex XGBoost hyperparameters—**clean/re-label your training dataset** (`raising the Bayes ceiling itself!`)!",
    "explanation": "Error analysis targets root leverage fastest.",
    "hint": "Audit labels if top misses are mislabeled.",
    "level": "Basic",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q9",
    "question": "What does a **Reliability Diagram (`Calibration Curve`)** sitting consistently BELOW the `y = x` diagonal tell you?",
    "shortAnswer": "Predicted probabilities sit **higher than actual empirical positive frequencies (`Systematic Overconfidence!`)**—apply calibration or regularization.",
    "explanation": "Clear visual interpretation rule.",
    "hint": "Below diagonal = overconfident.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q10",
    "question": "What does a **Lift Curve / Cumulative Gains Chart** interpret cleanly for marketing campaigns?",
    "shortAnswer": "Shows what percentage of total future buyers (`y=1`) are captured if marketing calls strictly the **top `10% / 20%` highest-scored users** (`crucial under fixed call-center budgets!`).",
    "explanation": "Translates ranking accuracy into exact outreach ROI.",
    "hint": "Cumulative recall per top budget %.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q11",
    "question": "If Model A hits `AUC 0.90` (`0.04ms`) and Model B hits `AUC 0.905` (`18ms`), how should you frame performance to leadership?",
    "shortAnswer": "Present both as statistically & functionally comparable on ranking, recommending Model A (`450x lower latency, zero complexity overhead`).",
    "explanation": "Clear engineering recommendation grounded in tradeoffs.",
    "hint": "450x speed edge > +0.005 AUC.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q12",
    "question": "Why audit **Error Distribution Across Time (`Month 1 -> Month 12`)** cleanly on `Test` performance?",
    "shortAnswer": "Detects whether performance stays level across quarters (`90% -> 89%`) OR slides monotonically downward (`92% -> 86% -> 78%`), signaling imminent live Concept Drift!",
    "explanation": "Catches silent temporal decay.",
    "hint": "Plot metric by month too.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q13",
    "question": "What does **Residual Funneling (`trumpet shape`)** in continuous Regression Error Analysis mean?",
    "shortAnswer": "Prediction error spread scales proportionally with predicted target magnitude (`suggesting log1p(y)` modeling & proportional `% MAE` metrics).",
    "explanation": "Guides target transformation directly from residuals.",
    "hint": "Fan shape -> try `log1p(y)`.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q14",
    "question": "Why track **Precision vs Recall Across Cutoff `tau = 0.1..0.9`** cleanly inside one plot during interpretation?",
    "shortAnswer": "Gives product managers clear operational slider intuition (`moving cutoff 0.30 -> 0.20 catches +120 frauds while adding +350 alerts`).",
    "explanation": "Turns static confusion matrix into live business slider.",
    "hint": "Shows exact alert volume vs catch rate.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q15",
    "question": "Can comparing **Feature Importances (Permutation)** right alongside Performance Interpretation prevent shipping biased proxies?",
    "shortAnswer": "**YES!** Discovering top test importance sits on `PostalCode` or `Gender_Proxy` warns compliance teams before deploying discriminatory proxies!",
    "explanation": "Ethical/fairness audit integrated cleanly with performance.",
    "hint": "Verify top predictors stay fair & durable.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q16",
    "question": "In `Topic 8 Lab`, notice how changing `corrupt_mask` rows from `98.6°F` cleanly back to `(98.6 - 32)*5/9 = 37.0°C` fixes the entire Rural slice WITHOUT changing model architecture!",
    "shortAnswer": "Classic **Data-Centric AI** insight: inspecting worst errors often uncovers ETL bugs yielding massive gains without complex neural swaps!",
    "explanation": "Data-centric error forensics.",
    "hint": "Fix bad ETL units first!",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q17",
    "question": "What happens if `Predict_Proba` histograms stack tightly near **`0.48` and `0.52`** (`nobody confident`) despite decent `AUC`?",
    "shortAnswer": "Indicates heavy regularization or high-uncertainty inputs—ranking works cleanly yet raw `0.50` threshold calibration is hyper-sensitive (`use threshold tuning & calibration!`).",
    "explanation": "Inspect predicted score histograms cleanly.",
    "hint": "Check score distribution histogram.",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q18",
    "question": "Why shouldn't **Error Analysis (`inspecting top 20 worst rows`)** happen directly on `X_test` repeatedly across iterative feature edits?",
    "shortAnswer": "Run Error Analysis strictly on **Out-Of-Fold (`X_train_pool`) CV predictions** during development so `X_test` remains pristine until final milestone verification!",
    "explanation": "Keep iterative error mining inside OOF!",
    "hint": "Mine errors on OOF, never Test!",
    "level": "Intermediate",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q19",
    "question": "Check **`Mean vs Median` Absolute Error**: if `Mean MAE = ₹8L` while `Median AE = ₹2.2L`, what are the errors telling you?",
    "shortAnswer": "Model fits typical homes cleanly (`± ₹2.2L`) while suffering rare massive extreme failures pulling the Mean upward—inspect top worst residuals immediately!",
    "explanation": "Sharp divergence points straight to extreme outlier pockets.",
    "hint": "`Mean >> Median` flags rare big failures.",
    "level": "Advanced",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q20",
    "question": "How does **Expected Calibration Error (`ECE`)** complement **PR-AUC**?",
    "shortAnswer": "PR-AUC evaluates **sorting rank** of rare positives; ECE verifies numeric risk scores match actual reality across confidence buckets (`essential in underwriting & healthcare!`).",
    "explanation": "Both rank AND honesty verified.",
    "hint": "Rank quality + numeric calibration.",
    "level": "Advanced",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q21",
    "question": "What signals a model is **Fragile (`Over-Confident on Out-Of-Domain Inputs`)** during stress testing?",
    "shortAnswer": "Feeding synthetic corrupted inputs (`e.g. Age=250, Income=-50k`) produces `p_hat = 0.9999` confidence rather than conservative fallback/range flags (`needs input range bounds guards!`).",
    "explanation": "Runtime schema & domain guardrails complement validation.",
    "hint": "Guard invalid out-of-range inputs.",
    "level": "Advanced",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q22",
    "question": "Compare two regression outputs: Model A (`± ₹2L` bias everywhere consistently too high!) vs Model B (`centered around 0` error):",
    "shortAnswer": "Consistent constant error offset reveals systematic drift or shifted intercept easily fixed via bias re-centering / post-fit calibration!",
    "explanation": "Signed mean error (`mean(y - y_hat)`) checks systematic bias direction cleanly (`unlike MAE/RMSE which mask sign!`).",
    "hint": "Check signed `mean(y - y_hat)`!",
    "level": "Advanced",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q23",
    "question": "Notice that! Why check **Signed Mean Bias (`mean(y_true - y_pred)`)** alongside `MAE / RMSE`?",
    "shortAnswer": "Magnitude metrics (`MAE, RMSE`) drop negative signs—if a sales model under-predicts every region consistently by `-8%`, signed residual immediately exposes total inventory shortage bias!",
    "explanation": "Crucial inventory/budget bias check.",
    "hint": "Magnitude hides uniform under-forecast!",
    "level": "Advanced",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q24",
    "question": "How should technical performance reports present model choice cleanly to non-technical directors?",
    "shortAnswer": "Translate metrics directly to domain impact (`'Reduces missed defects by 62% with < 2% false alarms in < 1ms per scan, validated across all 5 regions'`), keeping raw Gini/log-odds jargon secondary.",
    "explanation": "Clear communication aligns business & engineering.",
    "hint": "Speak impact, misses & SLAs.",
    "level": "Advanced",
    "codeExample": "# Interpreting Model Performance"
  },
  {
    "id": "mc-t8-q25",
    "question": "One-line philosophy for Interpreting Model Performance?",
    "shortAnswer": "Look past a single headline accuracy number: check uncertainty intervals, inspect OOF worst errors, verify subgroup slice floors, and weigh business cost & latency!",
    "explanation": "Mature diagnostic ML engineering.",
    "hint": "Intervals + Worst OOF + Slices + SLAs.",
    "level": "Advanced",
    "codeExample": "# Interpreting Model Performance"
  }
];
