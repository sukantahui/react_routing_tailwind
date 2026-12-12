/**
 * Topic 9: Prediction of class labels
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t9-q1",
    "question": "List the exact 4 stages of predicting a class label on a new test sample.",
    "shortAnswer": "1) Apply frozen scaler/encoders, 2) Compute logit z = w·x+b, 3) Apply Sigmoid p = σ(z), 4) Threshold p >= τ.",
    "explanation": "Every step stays identical between batch test sets and live single-row APIs.",
    "hint": "Scale -> Dot -> Sigmoid -> Threshold.",
    "level": "Basic",
    "codeExample": "pred = int(sigmoid(dot(w, x_scaled) + b) >= tau)"
  },
  {
    "id": "logreg-t9-q2",
    "question": "What catastrophic bug happens if you call `fit_transform()` on X_test?",
    "shortAnswer": "Test mean/std shifts features inconsistently, and on a single row produces ALL ZEROS `(x-x)/1 = 0`!",
    "explanation": "Always call `.transform()` only on validation, test, and live inference inputs.",
    "hint": "Fit ONLY on X_train!",
    "level": "Basic",
    "codeExample": "X_test_s = scaler.transform(X_test)  # NEVER fit_transform!"
  },
  {
    "id": "logreg-t9-q3",
    "question": "How can a resource-constrained microcontroller classify at τ = 0.75 without computing `exp()`?",
    "shortAnswer": "Check `w·x + b >= ln(0.75 / 0.25) = +1.0986` directly!",
    "explanation": "Because Sigmoid is strictly monotonic, thresholding p >= τ equals thresholding z >= logit(τ) cleanly.",
    "hint": "Precompute z_cutoff = ln(τ / (1-τ)) once!",
    "level": "Intermediate",
    "codeExample": "z_cutoff = math.log(tau / (1.0 - tau)); label = 1 if z >= z_cutoff else 0"
  },
  {
    "id": "logreg-t9-q4",
    "question": "What is the inference time complexity of Logistic Regression for a single input with d features?",
    "shortAnswer": "O(d) arithmetic operations, independent of training sample count N!",
    "explanation": "Huge speedup over KNN which scans all N stored training rows.",
    "hint": "Depends on feature count d, NOT dataset rows N.",
    "level": "Basic",
    "codeExample": "# Cost = d multiplications + d additions + 1 exp"
  },
  {
    "id": "logreg-t9-q5",
    "question": "Why do scikit-learn classifiers throw `ValueError` on 1D list `[6.0, 82]`?",
    "shortAnswer": "Estimators strictly require 2D feature matrix of shape `(n_samples, n_features)`, so 1 sample needs `[[6.0, 82]]`.",
    "explanation": "Each inner list represents one observation row.",
    "hint": "Wrap single sample in outer brackets.",
    "level": "Basic",
    "codeExample": "model.predict([[6.0, 82]])"
  },
  {
    "id": "logreg-t9-q6",
    "question": "What does `model.classes_` tell you during inference debugging?",
    "shortAnswer": "Exact label list mapping column `k` of `.predict_proba()` to its semantic string or integer label.",
    "explanation": "By default scikit-learn sorts string labels alphabetically (`['Fail', 'Pass']` -> Fail=0, Pass=1).",
    "hint": "Verify index 1 matches your intended Positive class!",
    "level": "Intermediate",
    "codeExample": "# Never assume 'Yes' is col 1 without checking model.classes_!"
  },
  {
    "id": "logreg-t9-q7",
    "question": "Why bundle `StandardScaler` + `LogisticRegression` inside `sklearn.pipeline.Pipeline`?",
    "shortAnswer": "Prevents accidental test leakage, missing `.transform()` bugs, and simplifies deployment to ONE serialized file.",
    "explanation": "Calling `pipe.predict_proba(raw_X)` automatically scales raw test input via frozen train stats.",
    "hint": "One object handles scaling + prediction safely.",
    "level": "Intermediate",
    "codeExample": "# pipe.predict_proba(X_test)[:, 1] scales cleanly automatically"
  },
  {
    "id": "logreg-t9-q8",
    "question": "Suppose alphabetical sorting maps `'Approved'` to 0 and `'Rejected'` to 1! How can that confuse a developer?",
    "shortAnswer": "Slicing `[:, 1]` would silently pull probability of REJECTION instead of Approval!",
    "explanation": "Always encode binary targets cleanly as integer `0/1` or inspect `classes_` explicitly.",
    "hint": "'A' comes before 'R' alphabetically!",
    "level": "Intermediate",
    "codeExample": "y_encoded = df['status'].map({'Rejected': 0, 'Approved': 1})"
  },
  {
    "id": "logreg-t9-q9",
    "question": "What if a new live applicant arrives with an unseen category (e.g., District='Darjeeling')?",
    "shortAnswer": "OneHotEncoder with `handle_unknown='ignore'` turns all training city columns to 0 instead of crashing live API!",
    "explanation": "Defends production endpoints gracefully against unseen strings.",
    "hint": "Always guard encoders cleanly for unseen labels.",
    "level": "Intermediate",
    "codeExample": "OneHotEncoder(handle_unknown='ignore')"
  },
  {
    "id": "logreg-t9-q10",
    "question": "What happens if one feature is `None` / `NaN` at prediction time?",
    "shortAnswer": "Dot product `w·x` propagates `NaN`, returning failed prediction or ValueError unless an Imputer fills training median first.",
    "explanation": "Always apply a frozen `SimpleImputer(strategy='median')` inside your inference pipeline.",
    "hint": "Impute test NaNs using TRAIN median, not test median!",
    "level": "Basic",
    "codeExample": "# Impute NaN via frozen train_medians dictionary"
  },
  {
    "id": "logreg-t9-q11",
    "question": "Compare `.predict()` and `argmax(.predict_proba())` in multiclass Logistic Regression.",
    "shortAnswer": "Identical hard class output — `.predict()` picks whichever class achieves highest Softmax probability.",
    "explanation": "No fixed 0.50 cutoff exists across K >= 3 competing classes: winning score could be 0.41 vs [0.31, 0.28]!",
    "hint": "Multiclass uses argmax, not p >= 0.50!",
    "level": "Intermediate",
    "codeExample": "# 3 classes: [0.31, 0.41, 0.28] -> Winner is Class 1 (even < 0.50)!"
  },
  {
    "id": "logreg-t9-q12",
    "question": "What is Train-Serve Skew?",
    "shortAnswer": "Mismatch in data preprocessing, scaling, currency units (₹ vs Lakhs), or column order between offline training notebook and live server.",
    "explanation": "Logs show wildly off probabilities right after deployment despite strong test AUC.",
    "hint": "Guard schema strictly via named feature dicts / DataFrames.",
    "level": "Intermediate",
    "codeExample": "vec = [payload[col] for col in FEATURE_ORDER]"
  },
  {
    "id": "logreg-t9-q13",
    "question": "Why log raw probability `p` alongside binary decision `0/1` in database audits?",
    "shortAnswer": "Allows future analysts to audit calibration, recalculate precision across alternate τ thresholds, and prioritize manual reviews.",
    "explanation": "Throwing away `p` loses precious diagnostic visibility.",
    "hint": "Store `(logit, probability, predicted_label, threshold_version)`.",
    "level": "Basic",
    "codeExample": "audit = {'p': round(p, 4), 'tau': tau, 'label': label}"
  },
  {
    "id": "logreg-t9-q14",
    "question": "When predicting across 1 million users nightly, why use vectorized dot product over Python `for` loops?",
    "shortAnswer": "Vectorized C/BLAS matrix multiply `X @ w + b` runs 50x–200x faster than Python row loops.",
    "explanation": "Still O(N·d), with near-zero interpreter overhead.",
    "hint": "Matrix-vector multiply in a single BLAS call.",
    "level": "Intermediate",
    "codeExample": "# z_batch = X_scaled @ w + b"
  },
  {
    "id": "logreg-t9-q15",
    "question": "Check numeric case: Trained `w = [0.8, 0.05]`, `b = -7.0`, `tau = 0.5`. Predict for `(5.0, 80)`.",
    "shortAnswer": "z = 0.8(5) + 0.05(80) - 7 = 4 + 4 - 7 = +1.0 -> p = σ(1) ≈ 0.731 >= 0.5 -> Class 1.",
    "explanation": "Manual dot-product check confirms inference pipeline.",
    "hint": "z = 4 + 4 - 7 = +1.",
    "level": "Basic",
    "codeExample": "# z=+1.0 => p=0.731 => Class 1"
  },
  {
    "id": "logreg-t9-q16",
    "question": "Check cutoff sensitivity: Same `(5.0, 80)` gives `p = 0.731`. If strict bank raises `tau = 0.80`, what is the new predicted label?",
    "shortAnswer": "0 (REJECTED), since `0.731 < 0.80`!",
    "explanation": "Weights did not change — stricter policy rejected borderline confidence.",
    "hint": "Compare p directly against τ.",
    "level": "Basic",
    "codeExample": "# 0.731 < 0.80 -> Rejected under strict τ=0.80"
  },
  {
    "id": "logreg-t9-q17",
    "question": "What if a feature exceeds the training range dramatically at test time (extreme extrapolation)?",
    "shortAnswer": "Sigmoid saturates calmly toward 0 or 1 instead of blowing up to `₹9,000 Cr` like OLS regression, though extreme inputs still deserve out-of-distribution flags!",
    "explanation": "Monitor feature min/max alerts in production.",
    "hint": "Bounded output prevents crashes, yet OOD monitoring stays wise.",
    "level": "Advanced",
    "codeExample": "# Clamp or flag extreme feature values outside train [p01, p99]"
  },
  {
    "id": "logreg-t9-q18",
    "question": "Can `decision_function(X)` substitute for `predict_proba` when sorting top-100 spam candidates?",
    "shortAnswer": "Yes! Because Sigmoid is strictly increasing, top-100 ranked by raw z match top-100 ranked by p identically.",
    "explanation": "Saves computing exponentials during pure ranking.",
    "hint": "Same ordering, monotonic transformation.",
    "level": "Intermediate",
    "codeExample": "# Sorting by z gives exact same top-K order as sorting by p"
  },
  {
    "id": "logreg-t9-q19",
    "question": "Why store `model_version` and `tau` in prediction outputs?",
    "shortAnswer": "When product teams shift `tau` from 0.50 to 0.35 next month, historical decision logs remain faithfully reproducible.",
    "explanation": "Essential MLOps hygiene.",
    "hint": "Traceable audit logs save debugging hours.",
    "level": "Basic",
    "codeExample": "# Include schema/threshold version in every inference record"
  },
  {
    "id": "logreg-t9-q20",
    "question": "If a binary feature `is_graduate` arrives as string `'True'` vs boolean `True`, what breaks without input validation?",
    "shortAnswer": "Multiplying string by float weight crashes Python or raises TypeError!",
    "explanation": "Always coerce/validate input payload schema strictly before numerical dot product.",
    "hint": "Explicitly cast `int(bool(...))` or float.",
    "level": "Basic",
    "codeExample": "x_clean = [float(val) for val in row]"
  },
  {
    "id": "logreg-t9-q21",
    "question": "Explain why an L1-sparse Logistic Regression predicts even faster.",
    "shortAnswer": "Features with exact weight `w_j == 0.0` can be skipped completely, ignoring unused sensors/columns at inference.",
    "explanation": "Cuts compute & data retrieval costs.",
    "hint": "Zero weights need zero feature evaluation!",
    "level": "Intermediate",
    "codeExample": "# L1 zeros out useless features permanently"
  },
  {
    "id": "logreg-t9-q22",
    "question": "Verify sanity: What does `predict_proba([[0, 0]])` return if inputs were StandardScaled?",
    "shortAnswer": "σ(b), representing the classifier probability specifically at average feature values!",
    "explanation": "Because mean of StandardScaled inputs equals 0.0 everywhere.",
    "hint": "At mean features (x_scaled = 0), logit z simplifies cleanly to bias b!",
    "level": "Intermediate",
    "codeExample": "# At x_s = 0 => z = b => p = sigmoid(b)"
  },
  {
    "id": "logreg-t9-q23",
    "question": "How do you convert raw binary class predictions from `.predict()` into business strings safely?",
    "shortAnswer": "Use dictionary mapping `{0: 'Low Risk', 1: 'High Risk'}` rather than raw integer codes in UI.",
    "explanation": "Improves end-user readability across dashboards.",
    "hint": "Human-readable labels prevent misinterpretation.",
    "level": "Basic",
    "codeExample": "label_text = 'PASS' if pred == 1 else 'FAIL'"
  },
  {
    "id": "logreg-t9-q24",
    "question": "In Chandan Pukur library fee tracker, why verify column order `['days_late', 'books_borrowed']` explicitly?",
    "shortAnswer": "Swapping two payload numbers silently feeds `days_late` into `w_books` without throwing any Python error — worst silent ML bug!",
    "explanation": "Keyed feature alignment prevents silent wrong predictions.",
    "hint": "Never rely on raw unordered dict `.values()`!",
    "level": "Intermediate",
    "codeExample": "ordered_vec = [payload[name] for name in EXPECTED_COLS]"
  },
  {
    "id": "logreg-t9-q25",
    "question": "Final recap check: Does freezing training statistics hurt test accuracy or protect true generalization?",
    "shortAnswer": "Protects true unbiased test accuracy and guarantees identical real-world serving accuracy!",
    "explanation": "Every single test row transforms identically to production singletons.",
    "hint": "Consistency = reliability!",
    "level": "Basic",
    "codeExample": "# Transform with TRAIN stats, predict cleanly!"
  }
];

export default questions;
