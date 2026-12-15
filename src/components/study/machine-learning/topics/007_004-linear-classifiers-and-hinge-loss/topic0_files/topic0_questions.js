const topic0Questions = [
  {
    "id": "hl0_faq_1_def",
    "question": "What defines a Linear Classifier mathematically?",
    "answer": "A model classifying points via the sign of weighted affine function f(x) = w^T x + b.",
    "hint": "Affine dot product."
  },
  {
    "id": "hl0_faq_2_pm1",
    "question": "Why use signed labels y in {-1, +1} instead of {0, 1} for linear margin models?",
    "answer": "Product y_i * f(x_i) compresses classification correctness (>0) and margin depth into one clean scalar.",
    "hint": "Signed margin algebra."
  },
  {
    "id": "hl0_faq_3_y0_bug",
    "question": "What fails if you pass y in {0, 1} into Hinge Loss max(0, 1 - y*f(x))?",
    "answer": "All class-0 points multiply f(x) by 0, creating constant gradient-zero penalty 1.0 that fails to update negative boundaries.",
    "hint": "Zero-class trap."
  },
  {
    "id": "hl0_faq_4_speed",
    "question": "What is the inference time complexity of predicting with a linear classifier in R^D?",
    "answer": "Strictly O(D) — independent of training sample size N!",
    "hint": "Constant wrt N."
  },
  {
    "id": "hl0_faq_5_text",
    "question": "Why do LinearSVMs and Logistic Regression still beat Trees cleanly on 50k-D TF-IDF text?",
    "answer": "Linear models aggregate weak signals smoothly across thousands of sparse columns cleanly with bounded O(D+1) VC capacity.",
    "hint": "High-D sparse king."
  },
  {
    "id": "hl0_faq_6_vc",
    "question": "What is the VC Dimension of a linear hyperplane classifier in R^D?",
    "answer": "Exact D + 1 (`can shatter up to D+1 points in general position`).",
    "hint": "VC bound."
  },
  {
    "id": "hl0_faq_7_same_shape",
    "question": "Do Perceptron, Logistic Regression, and Linear SVM draw differently shaped curves?",
    "answer": "No—all three draw strictly flat (D - 1)-dimensional hyperplanes w^T x + b = 0, differing only in weight selection loss.",
    "hint": "Same hyperplane family."
  },
  {
    "id": "hl0_faq_8_nl_fail",
    "question": "When is a linear classifier guaranteed weak without engineered features?",
    "answer": "On intrinsically curved non-linear symmetries like 2D XOR, spirals, or concentric bullseye circles.",
    "hint": "Linear limits."
  },
  {
    "id": "hl0_faq_9_phi",
    "question": "How can you fix nonlinear shapes using the exact same linear solver?",
    "answer": "Engineer explicit interaction/polynomial features phi(x) (e.g., x_1*x_2 or r^2) and feed phi(x) linearly!",
    "hint": "Basis feature expansion."
  },
  {
    "id": "hl0_faq_10_scale",
    "question": "Why normalize/standardize features before fitting regularized linear classifiers?",
    "answer": "L2 penalty ||w||^2 penalizes equal weights evenly, so heterogeneous feature units bias slopes unfairly unless scaled.",
    "hint": "Unit fairness."
  },
  {
    "id": "hl0_faq_11_calib",
    "question": "Do raw weights w^T x + b output calibrated probabilities?",
    "answer": "No—arbitrary unconstrained real scores need Sigmoid (LogReg) or Platt Calibration (`Logistic` fit on scores).",
    "hint": "Scores vs probabilities."
  },
  {
    "id": "hl0_faq_12_bias",
    "question": "What role does scalar bias b perform inside f(x) = w^T x + b?",
    "answer": "Translates the threshold cutoff away from origin cleanly without rotating normal vector w.",
    "hint": "Threshold intercept."
  },
  {
    "id": "hl0_faq_13_stream",
    "question": "How do linear classifiers scale cleanly to 100 million training examples?",
    "answer": "Mini-batch or streaming SGD / Pegasos touches one batch at a time using strictly O(D) RAM.",
    "hint": "Streaming SGD."
  },
  {
    "id": "hl0_faq_14_ols_bad",
    "question": "Why does OLS / Ridge Classifier (`MSE`) hurt linear classification compared to Hinge or Logistic?",
    "answer": "MSE penalizes over-confident super-correct samples (`y*f = +8` gives MSE `(1-8)^2 = 49`!) pulling boundaries awkwardly!",
    "hint": "Over-correct MSE flaw."
  },
  {
    "id": "hl0_faq_15_sep",
    "question": "What is a separating hyperplane?",
    "answer": "Any (w, b) pair such that y_i (w^T x_i + b) > 0 for every sample i in training data.",
    "hint": "Zero-error wall."
  },
  {
    "id": "hl0_faq_16_inf_sol",
    "question": "If a dataset IS linearly separable, how many valid hyperplanes exist?",
    "answer": "Infinitely many—requiring max-margin SVM or regularization to pick the safest widest one uniquely!",
    "hint": "Infinite solutions."
  },
  {
    "id": "hl0_faq_17_multi",
    "question": "Can a linear classifier ever handle K >= 3 classes?",
    "answer": "Yes via K parallel linear heads argmax_k (w_k^T x + b_k), partitioning space into K convex Voronoi polygons.",
    "hint": "Multiclass extension."
  },
  {
    "id": "hl0_faq_18_w0",
    "question": "What happens if weight w_k equals 0 on feature x_k?",
    "answer": "Prediction ignores coordinate x_k completely.",
    "hint": "Zero weight irrelevance."
  },
  {
    "id": "hl0_faq_19_l1",
    "question": "How does L1 Lasso sparsity inside a linear classifier differ from L2 Ridge?",
    "answer": "L1 drives uninformative feature weights cleanly to exact 0.0 (`embedded feature selector`).",
    "hint": "L1 sparsity."
  },
  {
    "id": "hl0_faq_20_head",
    "question": "Why are linear classification heads placed atop every modern CNN and Transformer (`ResNet fc`, `ViT head`)?",
    "answer": "Deep backbone representations disentangle concepts into linearly separable embeddings solved cleanly by one linear matrix!",
    "hint": "Deep linear probe."
  },
  {
    "id": "hl0_faq_21_neg_m",
    "question": "What is the sign of y_i * (w^T x_i + b) on a misclassified sample?",
    "answer": "Strictly negative (< 0).",
    "hint": "Disagreement sign."
  },
  {
    "id": "hl0_faq_22_hom",
    "question": "What does adding +1 bias augmentation `[x, 1]` and `[w, b]` achieve?",
    "answer": "Compresses w^T x + b into homogeneous single matrix dot product w_tilde^T x_tilde cleanly.",
    "hint": "Homogeneous trick."
  },
  {
    "id": "hl0_faq_23_perc_svm",
    "question": "Compare Perceptron vs SVM stopping point on separable data.",
    "answer": "Perceptron stops at the FIRST zero-error hyperplane encountered; SVM searches further for widest margin.",
    "hint": "Any vs widest."
  },
  {
    "id": "hl0_faq_24_tie",
    "question": "Why check `sign` of raw outputs when y = -1 vs y = +1?",
    "answer": "Score 0 sits cleanly on decision tie (`often broken consistently toward +1 or -1`).",
    "hint": "Tie boundary."
  },
  {
    "id": "hl0_faq_25_t1_prev",
    "question": "Next Topic 1 zooms straight onto the Linear Decision Function f(x)—what mathematical quantities live inside f(x)?",
    "answer": "Normal projection, intercept scaling invariance, sensitivity coefficients, and functional vs geometric scaling!",
    "hint": "Decision function preview."
  }
];

export default topic0Questions;
