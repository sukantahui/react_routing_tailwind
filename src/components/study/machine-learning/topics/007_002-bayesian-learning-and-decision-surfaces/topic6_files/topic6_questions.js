const topic6Questions = [
  {
    "id": "bs6_faq_1_def",
    "question": "What defines a linear decision surface algebraically?",
    "answer": "An affine equation g(x) = w^T x + b = 0 splitting R^D cleanly into two convex half-spaces.",
    "hint": "Flat hyperplane."
  },
  {
    "id": "bs6_faq_2_w_role",
    "question": "What geometric role does weight vector w play on hyperplane w^T x + b = 0?",
    "answer": "w stands strictly orthogonal (normal) to the surface and points toward positive predictions.",
    "hint": "Normal direction."
  },
  {
    "id": "bs6_faq_3_dist",
    "question": "How do you calculate the exact perpendicular Euclidean distance of point x to hyperplane w^T x + b = 0?",
    "answer": "Signed distance r = (w^T x + b) / ||w||_2 (absolute distance drops sign).",
    "hint": "Unit-normalized projection."
  },
  {
    "id": "bs6_faq_4_orig_dist",
    "question": "What is the perpendicular distance from the coordinate origin (0,...,0) to w^T x + b = 0?",
    "answer": "Distance = |b| / ||w||_2.",
    "hint": "Origin offset."
  },
  {
    "id": "bs6_faq_5_lda_cond",
    "question": "Under Gaussian class models, when does Bayes Optimal classification become strictly linear?",
    "answer": "When both classes share an identical covariance matrix Sigma_1 == Sigma_2 (Linear Discriminant Analysis).",
    "hint": "Equal covariance cancellation."
  },
  {
    "id": "bs6_faq_6_cancel",
    "question": "Why does Quadratic term -0.5 x^T Sigma^-1 x disappear inside LDA?",
    "answer": "Subtracting log-densities g_1(x) - g_0(x) cancels identical quadratic expressions cleanly when Sigma_1 = Sigma_2.",
    "hint": "Exact subtraction."
  },
  {
    "id": "bs6_faq_7_euclid",
    "question": "What happens to LDA normal vector w when Sigma = sigma^2 I (spherical covariance)?",
    "answer": "Sigma^-1 becomes (1/sigma^2) I, making w proportional to simple centroid difference (mu_1 - mu_0)!",
    "hint": "Euclidean bisector."
  },
  {
    "id": "bs6_faq_8_prior_shift",
    "question": "Why does changing class priors P(C_1) / P(C_0) keep a linear LDA boundary strictly parallel?",
    "answer": "Prior ratio enters solely inside additive constant b via +ln[P(C_1)/P(C_0)], leaving normal w unchanged.",
    "hint": "Parallel translation."
  },
  {
    "id": "bs6_faq_9_four_mods",
    "question": "Name four popular ML models sharing exact w^T x + b = 0 boundary geometry.",
    "answer": "LDA, Logistic Regression, Linear SVM, and Rosenblatt Perceptron.",
    "hint": "Unified linear boundary."
  },
  {
    "id": "bs6_faq_10_scale5",
    "question": "Does multiplying w and b both by 5 change the 0.50 linear boundary location?",
    "answer": "No—5(w^T x + b) = 0 defines the exact same geometric hyperplane while sharpening probability confidence.",
    "hint": "Scale invariance."
  },
  {
    "id": "bs6_faq_11_xor",
    "question": "Why is a linear boundary powerless against XOR quadrant datasets?",
    "answer": "No single straight slice can separate opposite diagonal corners cleanly into two contiguous half-spaces.",
    "hint": "XOR limitation."
  },
  {
    "id": "bs6_faq_12_vc",
    "question": "What makes linear models unusually resistant to small-sample noise?",
    "answer": "Only D + 1 parameters limit VC dimension to D + 1, keeping variance low.",
    "hint": "Low VC dimension."
  },
  {
    "id": "bs6_faq_13_convex",
    "question": "Can K-class linear discriminants produce convex decision regions?",
    "answer": "Yes—every region R_k is an intersection of K - 1 linear half-spaces, guaranteed convex!",
    "hint": "Convex polyhedra."
  },
  {
    "id": "bs6_faq_14_units",
    "question": "What happens if features scale differently in Euclidean Distance vs LDA?",
    "answer": "Minimum Euclidean breaks completely under scale skew, whereas LDA Sigma^-1 automatically whitens unit scales!",
    "hint": "Scale covariance repair."
  },
  {
    "id": "bs6_faq_15_lr_vs_lda",
    "question": "When should you prefer Logistic Regression over LDA even for linear boundaries?",
    "answer": "When input features are binary, heavily skewed, or non-Gaussian (violating LDA's generative normality).",
    "hint": "Discriminative safety."
  },
  {
    "id": "bs6_faq_16_w0",
    "question": "What does `w_j = 0` imply geometrically about feature x_j?",
    "answer": "The hyperplane sits parallel to the x_j coordinate axis—ignoring feature x_j completely in classification.",
    "hint": "Axis parallel irrelevance."
  },
  {
    "id": "bs6_faq_17_orig_sign",
    "question": "If g(0) = b > 0, which side of the hyperplane contains the origin?",
    "answer": "The positive Class 1 territory (w^T(0) + b = b > 0).",
    "hint": "Origin test."
  },
  {
    "id": "bs6_faq_18_svm_margin",
    "question": "Why do SVMs optimize margin 2 / ||w||_2 rather than maximizing sum of log odds?",
    "answer": "SVM maximizes worst-case nearest support clearance directly, giving robust geometric slack defense.",
    "hint": "Worst-case margin."
  },
  {
    "id": "bs6_faq_19_phi_lift",
    "question": "How does adding explicit quadratic features (x_1^2, x_1 x_2, x_2^2) fix non-linear data linearly?",
    "answer": "Draws a flat linear hyperplane inside higher-D phi(x) space whose projection back into 2D curves cleanly!",
    "hint": "Feature lift trick."
  },
  {
    "id": "bs6_faq_20_n_rule",
    "question": "How many samples suffice safely to fit a D-dimensional linear boundary reliably?",
    "answer": "Roughly N >= 5*D to 10*D with mild L2 regularization.",
    "hint": "Rule of thumb."
  },
  {
    "id": "bs6_faq_21_collapse",
    "question": "Can deep neural networks work without any non-linear activations?",
    "answer": "Collapsing linear matrices yields a single linear decision surface regardless of having 100 layers!",
    "hint": "Linear collapse."
  },
  {
    "id": "bs6_faq_22_angle",
    "question": "What is the angle between two linear boundaries w_1^T x + b_1 = 0 and w_2^T x + b_2 = 0?",
    "answer": "arccos( (w_1 . w_2) / (||w_1|| ||w_2||) ) between normal vectors.",
    "hint": "Normal dot product."
  },
  {
    "id": "bs6_faq_23_lasso_geom",
    "question": "How does L1 Lasso regularization alter a linear boundary geometry?",
    "answer": "Zeros out weak coordinates w_j -> 0, aligning boundaries orthogonal to active features only.",
    "hint": "Sparse alignment."
  },
  {
    "id": "bs6_faq_24_speed",
    "question": "How fast is inference on a linear decision surface?",
    "answer": "O(D) single inner product + addition—microseconds even at D = 100,000!",
    "hint": "Blazing speed."
  },
  {
    "id": "bs6_faq_25_qda_next",
    "question": "What happens in Bayes optimal classification if Sigma_1 != Sigma_2?",
    "answer": "Quadratic x^T (Sigma_0^-1 - Sigma_1^-1) x terms survive cleanly—creating Topic 7's curved QDA surfaces!",
    "hint": "QDA transition."
  }
];

export default topic6Questions;
