/**
 * Topic 7: Training error and testing error
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t7-q1",
    "question": "Define Training Error vs Testing Error.",
    "answer": "Training error evaluates predictions on the exact observations used to fit model weights; Testing error evaluates predictions on separate unseen data excluded from training.",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q2",
    "question": "Why is Training Error unreliable by itself as a final deployment metric?",
    "answer": "Models with excess flexibility can memorize sample noise, achieving tiny training error while failing badly on real unseen inputs.",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q3",
    "question": "What shape does Testing Error typically trace as model complexity increases smoothly from underfit to overfit?",
    "answer": "A U-shaped curve (falling sharply through the sweet spot, then rising back up once memorization begins).",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q4",
    "question": "How do Train and Test errors behave together when a model UNDERFITS?",
    "answer": "Both Training error and Testing error stay unacceptably high.",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q5",
    "question": "How do Train and Test errors behave together when a model OVERFITS?",
    "answer": "Training error drops very low (even near 0) while Testing error jumps noticeably higher (`Test >> Train`).",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q6",
    "question": "What is the 'Generalization Gap'?",
    "answer": "The excess error `Test Error - Train Error` measuring how much performance drops on new unseen records.",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q7",
    "question": "Why should hyperparameter tuning NOT repeatedly evaluate directly against the final Test Set?",
    "answer": "Repeated tuning on test errors leaks test quirks into design choices — use a Validation split or K-Fold CV instead.",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q8",
    "question": "What happens to training MSE on OLS regression if you add 5 pure random noise columns?",
    "answer": "Training MSE stays identical or edges slightly LOWER, while Testing MSE typically worsens.",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q9",
    "question": "Name two remedies for Underfitting vs two remedies for Overfitting.",
    "answer": "Underfitting: add informative predictors / polynomial or non-linear curves. Overfitting: remove noisy predictors / gather more training rows / apply Ridge or Lasso.",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q10",
    "question": "What typical ratio splits data cleanly when using a single Train/Test split?",
    "answer": "Common choices include 80/20 or 70/30 splits (with K-Fold CV preferred on smaller tabular sets).",
    "level": "Basic"
  },
  {
    "id": "eval-t7-q11",
    "question": "Why is K-Fold Cross-Validation usually better than a single random 80/20 split on n = 40 observations?",
    "answer": "A single 8-row test split fluctuates wildly depending on which 8 rows landed there; 5-Fold or 10-Fold CV averages validation across all rows cleanly.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q12",
    "question": "When fitting a degree-8 polynomial on n = 9 training points, why does Train RMSE hit ~0 while Test RMSE explodes?",
    "answer": "9 coefficients pass exactly through 9 noisy dots (0 bias on train dots), forcing extreme Runge oscillations everywhere between dots!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q13",
    "question": "Explain why standard random `train_test_split` causes data leakage on daily stock or sales series.",
    "answer": "Random shuffling allows future days (e.g. Wednesday) inside training data to help predict earlier Tuesday test rows!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q14",
    "question": "How does `TimeSeriesSplit` evaluate sequential datasets honestly?",
    "answer": "Expanding or sliding chronological windows always train strictly on past observations `[1..t]` and test strictly on future `[t+1..t+h]`.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q15",
    "question": "Can Test Error ever be slightly *lower* than Train Error in rare small samples?",
    "answer": "Yes — purely by lucky random sampling if the small test slice happened to lack hard noisy cases present in training rows.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q16",
    "question": "If you fit `StandardScaler` on all data before splitting Train and Test, which error biases optimistically?",
    "answer": "Testing error becomes slightly artificially optimistic due to leaked test feature means/SDs.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q17",
    "question": "What happens to the Training vs Testing curves as training sample size `n` increases dramatically at fixed complexity `p`?",
    "answer": "Training error inches slightly UPWARD toward true noise σ² (harder to memorize huge n with fixed p) while Testing error drops steadily DOWNWARD toward σ², closing the gap!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q18",
    "question": "Look at Learning Curves (plotting error vs dataset size `n`): what pattern shows your Underfitting model wouldn't improve much from buying 10× more rows?",
    "answer": "Train and Validation curves plateau flatly together at a high error floor well above desired tolerance!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q19",
    "question": "What Learning Curve pattern confirms collecting 5× more data WILL meaningfully cut Test Error?",
    "answer": "Train error stays very low while Validation error sits noticeably higher and continues trending downward as `n` grows.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q20",
    "question": "If an evaluation dataset has duplicate rows present BOTH in Train and Test splits, what happens to Test Error?",
    "answer": "Severe target leakage gives fake zero-error hits on duplicated test instances! Deduplicate BEFORE splitting.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t7-q21",
    "question": "State Efron's In-Sample Optimism identity for fixed-X linear OLS regression with p features.",
    "answer": "E[Err_in] - E[Train_MSE] = 2 · ((p + 1) / n) · σ², showing optimism grows linearly with degrees of freedom (p + 1).",
    "level": "Advanced"
  },
  {
    "id": "eval-t7-q22",
    "question": "Contrast Leave-One-Out CV (`n`-fold) against 5-Fold CV in Bias-Variance of the validation estimate itself.",
    "answer": "LOOCV has nearly zero split-size bias (trains on n-1 rows) yet higher variance across correlated nearly-identical training folds; 5/10-Fold often gives smoother selection.",
    "level": "Advanced"
  },
  {
    "id": "eval-t7-q23",
    "question": "When groups of rows belong to the same patient or housing building (`Building_ID`), why must `GroupKFold` replace plain K-Fold?",
    "answer": "Plain K-Fold splits apartments of the same building across Train and Test, memorizing building quirks rather than testing generalization to unseen buildings.",
    "level": "Advanced"
  },
  {
    "id": "eval-t7-q24",
    "question": "Explain 'Double Descent' phenomenon when `p` pushes past interpolation threshold `p ≈ n` in modern overparameterized linear models.",
    "answer": "Classical test error spikes violently at p = n (exact interpolation of noise), then surprisingly descends back down via minimum-norm SVD/Ridge inductive smoothness for p >> n!",
    "level": "Advanced"
  },
  {
    "id": "eval-t7-q25",
    "question": "Show how `AIC = Train_MSE + 2·(p+1)/n · σ̂²` literally estimates expected out-of-sample error cleanly from training error alone.",
    "answer": "Adds back exact linear Efron optimism correction 2·df·σ²/n onto training error.",
    "level": "Advanced"
  }
];

export default questions;
