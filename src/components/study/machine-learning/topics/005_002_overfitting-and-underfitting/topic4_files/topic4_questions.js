export const questions = [
  {
    "id": "ou-t4-q1",
    "question": "Define Training Error vs Testing Error cleanly.",
    "shortAnswer": "Training error averages residual loss strictly across rows fitted inside `.fit()`; Testing error averages identical loss strictly over unseen independent holdout examples.",
    "explanation": "Training tracks fit; Testing tracks generalization.",
    "hint": "Seen loss vs unseen loss.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q2",
    "question": "Why can Training Error almost never rise when adding extra features or polynomial powers to OLS?",
    "shortAnswer": "Nested larger function spaces strictly contain smaller ones, so minimum training squared error can only fall or stay tied!",
    "explanation": "Monotonic decrease creates false illusion of model progress.",
    "hint": "Nested models never worsen Train.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q3",
    "question": "Sketch the visual shapes of Training Error vs Testing Error as Model Complexity grows.",
    "shortAnswer": "Training Error falls monotonically toward 0; Testing Error forms a **U-curve** (dropping into sweet spot, then curving upward into overfitting).",
    "explanation": "Fundamental tradeoff chart of ML.",
    "hint": "Train monotonic down; Test U.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q4",
    "question": "Sketch how Training Error vs Testing Error move as **Sample Size `N`** grows (`20 -> 2,000`) for fixed complexity!",
    "shortAnswer": "Training Error **rises upward** from near-zero (`impossible to memorize huge N`), while Testing Error **drops downward**, closing the funnel!",
    "explanation": "Classic Learning Curve vs Sample Size.",
    "hint": "Train rises slightly; Test falls.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q5",
    "question": "In `Topic 4 Lab` (`p=15`, `N_train=20`), why was `Train MSE` tiny (`0.25`) while `Test MSE` blew up (`~4.0`)?",
    "shortAnswer": "15 free parameters consumed 75% of the 20 degrees of freedom memorizing noise (`df/N = 0.75`), causing massive Efron optimism error!",
    "explanation": "Direct numeric proof of `p / N` danger.",
    "hint": "Tiny residual `N - p`.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q6",
    "question": "Write Efron's Expected Optimism approximation connecting `Test_MSE - Train_MSE` cleanly.",
    "shortAnswer": "`E[Test_MSE - Train_MSE] ≈ 2 * (df / N) * sigma^2` (`doubles with df, shrinks inversely with N`).",
    "explanation": "Explains Mallows' `Cp` and `AIC` complexity penalties directly.",
    "hint": "`2 * (df / N) * sigma^2`.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q7",
    "question": "If a dataset has `N = 500` rows, `5` features (`sigma^2 = 1.0`), roughly how much optimism gap sits inside Train MSE?",
    "shortAnswer": "`~2 * (5 / 500) * 1.0 = 0.02` (`tiny 2% noise variance difference!`).",
    "explanation": "Large `N >> p` shrinks optimism cleanly.",
    "hint": "`~0.02` gap.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q8",
    "question": "How do charts swap shape when plotting **Accuracy / R2 (`higher = better`)** instead of **Error / MSE (`lower = better`)**?",
    "shortAnswer": "Training score rises monotonically toward `100%`, and Validation/Testing score forms an **Inverted-U (`rises -> peaks -> falls`)**!",
    "explanation": "Check polarity carefully before diagnosing plots.",
    "hint": "Error U = Accuracy Inverted-U.",
    "level": "Basic",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q9",
    "question": "What triggers Training Error > Testing Error anomalously (`e.g. Train MSE 1.8 vs Test MSE 0.4`)?",
    "shortAnswer": "Unrepresentative tiny/easy random test draw, accidental test-target duplicate anomaly, OR active Train-only Dropout/Data Augmentation left running during training score evaluation!",
    "explanation": "Notice Keras/PyTorch `dropout` artificially raises reported `Train Loss` while `eval()` disables it cleanly on `Test`!",
    "hint": "Check `model.eval()` / Dropout!",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q10",
    "question": "In Deep Learning, why does reported epoch `Train Loss` occasionally sit SLIGHTLY ABOVE clean `Val Loss` early in training?",
    "shortAnswer": "1) `Train Loss` averages moving weights across noisy batches mid-epoch (`before epoch updates finish`), AND 2) `Dropout / Augmentation` stays turned ON during training and OFF during validation!",
    "explanation": "Super common PyTorch/Keras interview puzzle!",
    "hint": "Dropout + running-batch average.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q11",
    "question": "Why is `Training Error == 0` suspicious on noisy tabular human/medical records?",
    "shortAnswer": "Human behaviors and lab instruments carry unavoidable randomness—`0%` training error proves the estimator memorized label noise!",
    "explanation": "Should trigger immediate complexity & leakage checks.",
    "hint": "Real noisy data rarely hits 0.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q12",
    "question": "How does **Mallows' Cp / AIC** estimate Testing Error cleanly WITHOUT running CV on linear OLS?",
    "shortAnswer": "Adds exact estimated optimism tax directly onto Training MSE: `Train_MSE + 2 * (p / N) * sigma_hat^2`.",
    "explanation": "Analytical test-error proxy for classical linear models.",
    "hint": "Analytical optimism tax.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q13",
    "question": "When can `Training Error` and `Testing Error` converge tightly together (`Gap ~ 0`) yet STILL demand urgent model improvement?",
    "shortAnswer": "When BOTH stall high together (`e.g. Train Error = 38%, Test Error = 39%`) due to High Bias Underfitting!",
    "explanation": "Converged at wrong ceiling.",
    "hint": "High Bias parity.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q14",
    "question": "Does Z-score scaling change MSE scale? (`Say predicting Salary in Rupees vs Dollars`)",
    "shortAnswer": "YES—`MSE` scales quadratically by unit factor (`Rupees^2` vs `Lakhs^2`!), whereas `R2` and `RMSE / mean` give clean scale-free context!",
    "explanation": "Report MAE/RMSE in natural units AND R2.",
    "hint": "Watch squared unit scales.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q15",
    "question": "Compare **Validation Error** vs **Testing Error**: do both trace the same U-curve?",
    "shortAnswer": "Conceptually yes—we tune complexity at the bottom of the **Validation/CV Error U-curve**, reserving **Testing Error** cleanly for one final check at that chosen spot!",
    "explanation": "Never sweep the U-curve directly against `X_test`.",
    "hint": "Sweep Val, check Test once.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q16",
    "question": "What is the theoretical asymptotic floor that BOTH Training Error and Testing Error approach cleanly as `N -> infinity` at fixed optimal complexity?",
    "shortAnswer": "**Irreducible Bayes Noise Floor `sigma^2`** (`Bias^2 + sigma^2`).",
    "explanation": "As `N -> inf`, Variance error shrinks completely to zero.",
    "hint": "Variance vanishes at infinity.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q17",
    "question": "When `K=1` KNN predicts `X_train`, what does `Training Error` ALWAYS equal?",
    "shortAnswer": "**`0.0`** (`assuming distinct input points`)—regardless of label noise level!",
    "explanation": "Self-distance zero memorization.",
    "hint": "Always zero for distinct `X`.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q18",
    "question": "If adding 3 engineered ratios drops `Training Error` (`15% -> 8%`) AND drops `Testing Error` (`16% -> 9%`), what happened?",
    "shortAnswer": "True High-Bias reduction! Those 3 ratios unlocked real underlying pattern missing from raw predictors.",
    "explanation": "Genuine signal gain.",
    "hint": "Signal feature win.",
    "level": "Intermediate",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q19",
    "question": "If adding 3 noisy interactions drops `Training Error` (`15% -> 9%`) YET raises `Testing Error` (`16% -> 21%`), what happened?",
    "shortAnswer": "Pure Overfitting! Extra interactions absorbed sample noise rather than transferable pattern.",
    "explanation": "Drop or penalize those useless interactions.",
    "hint": "Spurious variance creep.",
    "level": "Advanced",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q20",
    "question": "Why prefer `RMSE` over `MSE` when summarizing error differences side-by-side cleanly for stakeholders?",
    "shortAnswer": "`RMSE` shares the exact same human units (`INR`, `kg`, `ms`) as `y`, unlike squared units (`INR^2`).",
    "explanation": "Same optimal ordering, crisp intuition.",
    "hint": "RMSE stays in original units.",
    "level": "Advanced",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q21",
    "question": "In `cross_validate(..., return_train_score=True)`, what are the exact dictionary keys returned for Train and Validation?",
    "shortAnswer": "`res['train_score']` and `res['test_score']` (`recall sklearn names validation fold output test_score inside CV dicts!`).",
    "explanation": "Important sklearn API naming detail.",
    "hint": "`train_score` & `test_score` keys.",
    "level": "Advanced",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q22",
    "question": "Wait: how does **Regularization `lambda`** shift Training Error vs Testing Error curves visually?",
    "shortAnswer": "Training Error climbs slowly as `lambda` increases, while Testing Error drops first (`taming variance`), hits a valley, then climbs once `lambda` induces underfitting!",
    "explanation": "Mirrors complexity axis cleanly in reverse.",
    "hint": "Inverse complexity axis.",
    "level": "Advanced",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q23",
    "question": "Can outliers inflate `Test MSE` severely even on a tiny fraction (`2%`) of `X_test` rows?",
    "shortAnswer": "**YES!** Squaring one `10x` extreme outlier error contributes `100x` weight inside Mean Squared Error—check `MAE` and median error residuals too!",
    "explanation": "Always compare `MAE` vs `RMSE` on heavy-tailed test sets.",
    "hint": "Watch squaring outlier inflation.",
    "level": "Advanced",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q24",
    "question": "What tells you a `Learning Curve` has NOT yet reached sample saturation (`collecting more data WILL help`)?",
    "shortAnswer": "Testing error is still sloping clearly downward at the right edge (`N_max`) with a noticeable open gap below Training curve!",
    "explanation": "Justifies investing in more labeled examples.",
    "hint": "Sloping gap at `N_max`.",
    "level": "Advanced",
    "codeExample": "# Training Error vs Testing Error"
  },
  {
    "id": "ou-t4-q25",
    "question": "Bottom-line rule connecting Training Error & Testing Error?",
    "shortAnswer": "Never look at either number in isolation: **Training Error checks fit; Testing Error checks truth; their gap diagnoses variance vs bias!**",
    "explanation": "Complete error duality diagnostic.",
    "hint": "Always compare the pair.",
    "level": "Advanced",
    "codeExample": "# Training Error vs Testing Error"
  }
];
