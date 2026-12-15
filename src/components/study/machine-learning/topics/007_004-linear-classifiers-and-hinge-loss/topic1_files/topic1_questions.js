const topic1Questions = [
  {
    "id": "hl1_faq_1_def",
    "question": "What is the linear decision function f(x)?",
    "answer": "The continuous scalar projection score w^T x + b before thresholding sign.",
    "hint": "Continuous discriminant."
  },
  {
    "id": "hl1_faq_2_f0",
    "question": "What does f(0) directly evaluate to on w^T x + b?",
    "answer": "Strictly the scalar bias intercept b, revealing which class side contains the coordinate origin.",
    "hint": "Origin side check."
  },
  {
    "id": "hl1_faq_3_scale10",
    "question": "How does multiplying BOTH w and b by c = 10 affect raw scores vs predicted labels?",
    "answer": "Multiplies raw f(x) magnitude 10x identically while leaving zero boundary and labels 100% untouched.",
    "hint": "Scale freedom."
  },
  {
    "id": "hl1_faq_4_norm",
    "question": "How do you make a score scale-invariant to arbitrary weight multipliers c?",
    "answer": "Divide by Euclidean weight norm ||w||_2, yielding signed Euclidean clearance.",
    "hint": "Euclidean norm fix."
  },
  {
    "id": "hl1_faq_5_hom",
    "question": "What does the homogeneous coordinate representation [w; b]^T [x; 1] accomplish?",
    "answer": "Folds intercept addition neatly into a single matrix dot product.",
    "hint": "Vectorized trick."
  },
  {
    "id": "hl1_faq_6_no_b_pen",
    "question": "When using homogeneous [w; b], why must you exclude the last bias coordinate from L2 penalty ||w||^2?",
    "answer": "Penalizing b^2 breaks translation invariance and drags optimal thresholds falsely toward (0,0) when features aren't mean-centered!",
    "hint": "Translation invariance."
  },
  {
    "id": "hl1_faq_7_sens",
    "question": "What does partial derivative df / dx_j equal inside f(x) = w^T x + b?",
    "answer": "Constant weight w_j everywhere across feature space.",
    "hint": "Constant feature effect."
  },
  {
    "id": "hl1_faq_8_imp",
    "question": "When can |w_j| safely rank feature importance directly?",
    "answer": "Strictly when all features x_j have been standardized to identical unit scale (variance = 1).",
    "hint": "Standardized importance."
  },
  {
    "id": "hl1_faq_9_roc",
    "question": "Can sliding decision bias b alone trace the full ROC curve on test data?",
    "answer": "Yes! Varying cutoff threshold tau inside f(x) > tau leaves w fixed while adjusting sensitivity vs false alarms.",
    "hint": "ROC threshold sweep."
  },
  {
    "id": "hl1_faq_10_shift",
    "question": "What happens geometrically if bias b increases while w remains fixed?",
    "answer": "Decision surface translates cleanly parallel along -w without any rotation.",
    "hint": "Parallel translation."
  },
  {
    "id": "hl1_faq_11_auc",
    "question": "Why use continuous decision_function(X) instead of predict(X) when computing ROC-AUC?",
    "answer": "Discrete {-1, +1} labels allow only 1 threshold point, whereas continuous scores resolve smooth threshold rankings.",
    "hint": "Ranking requires continuous f(x)."
  },
  {
    "id": "hl1_faq_12_cos",
    "question": "What does cosine similarity between two linear classifiers w_1 and w_2 measure?",
    "answer": "Alignment angle between hyperplane normal orientations independent of scaling.",
    "hint": "Normal angle."
  },
  {
    "id": "hl1_faq_13_b0",
    "question": "If w^T x = 0 at origin (b = 0), where does the decision hyperplane pass?",
    "answer": "Passes directly through the origin (0, ..., 0) cleanly.",
    "hint": "Zero intercept."
  },
  {
    "id": "hl1_faq_14_hinge_scale",
    "question": "Can two distinct linear functions have identical predictions everywhere yet differ 50x in Hinge Loss?",
    "answer": "Yes! Scaling small weights 0.1*w fails y*f >= 1 even when predictions match 100%—proving Hinge depends on weight scale ||w||!",
    "hint": "Hinge cares about margin scale."
  },
  {
    "id": "hl1_faq_15_lin_p",
    "question": "What does adding polynomial column x_1 * x_2 to x change in f(x)?",
    "answer": "Keeps f linear with respect to parameters w while bending the boundary non-linearly in raw (x_1, x_2) space!",
    "hint": "Linear in parameters."
  },
  {
    "id": "hl1_faq_16_mat_w",
    "question": "In multi-class linear models, how does Matrix W store K weight vectors?",
    "answer": "Shape (K, D) rows, evaluating batched scores via Z = X @ W.T + b cleanly.",
    "hint": "Batched logits."
  },
  {
    "id": "hl1_faq_17_grad_f",
    "question": "What is the magnitude of gradient grad_x f(x)?",
    "answer": "Equal strictly to constant ||w||_2 everywhere in R^D.",
    "hint": "Constant slope magnitude."
  },
  {
    "id": "hl1_faq_18_canon",
    "question": "Why does SVM standardize |f(x)| = 1 cleanly on support vectors?",
    "answer": "Eliminates scale ambiguity (w vs 50w) uniquely so minimizing ||w||^2 maximizes exact geometric street width!",
    "hint": "Canonical margin."
  },
  {
    "id": "hl1_faq_19_imp_0",
    "question": "How do you handle missing numeric values before evaluating w^T x + b?",
    "answer": "Impute on train mean (`or add binary missing indicator`)—if standardized, zero imputation contributes 0 bias shift neutrally!",
    "hint": "Mean=0 neutral impute."
  },
  {
    "id": "hl1_faq_20_not_prob",
    "question": "Can decision function values directly tell you 'probability = 80%' without calibration?",
    "answer": "No—unless trained with Log-Loss (Logistic Regression) or calibrated post-hoc (Platt Sigmoid).",
    "hint": "Uncalibrated raw scores."
  },
  {
    "id": "hl1_faq_21_collin",
    "question": "What happens if two features correlate 100% (`x_2 = x_1`) without L2 regularization?",
    "answer": "Infinitely many pairs (w_1 + t, w_2 - t) produce identical f(x) everywhere (`non-identifiable weights`).",
    "hint": "Collinear indeterminacy."
  },
  {
    "id": "hl1_faq_22_flip",
    "question": "What is the fastest way to flip all predictions of f(x) = w^T x + b to opposite classes?",
    "answer": "Negate ALL coefficients: (-w, -b).",
    "hint": "Sign inversion."
  },
  {
    "id": "hl1_faq_23_delta",
    "question": "When feature x_j jumps by +Delta x, by what exact amount does f(x) move?",
    "answer": "Exactly w_j * Delta x.",
    "hint": "Linear delta."
  },
  {
    "id": "hl1_faq_24_ex2",
    "question": "If f(x_A) = +4 and ||w||_2 = 2, how far from boundary sits x_A?",
    "answer": "4 / 2 = +2.0 Euclidean units.",
    "hint": "Quick margin calc."
  },
  {
    "id": "hl1_faq_25_t2_prev",
    "question": "Topic 2 zooms closely onto Decision Boundary f(x) = 0—what geometry connects w directly to parallel streets?",
    "answer": "Orthogonality of w to vectors (x_a - x_b) along the boundary plus signed Euclidean intercepts!",
    "hint": "Boundary preview."
  }
];

export default topic1Questions;
