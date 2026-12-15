const questions = [
  {
    "id": "svm0_faq_1_svm_core_goal",
    "question": "What is the central geometric goal of a **Support Vector Machine (SVM)**?",
    "answer": "Find the separating hyperplane with the **widest possible empty margin (`2 / ||w||`)** between opposite classes.",
    "hint": "Maximize safety street width."
  },
  {
    "id": "svm0_faq_2_min_norm_max_margin",
    "question": "Why is minimizing `0.5 ||w||^2` equivalent to maximizing the margin?",
    "answer": "Perpendicular margin distance equals **`2 / ||w||`**; minimizing `||w||` inversely maximizes margin width cleanly as a convex quadratic program!",
    "hint": "Smaller norm stretches margin gutters outward."
  },
  {
    "id": "svm0_faq_3_sv_intuition",
    "question": "What are **Support Vectors** intuitively?",
    "answer": "Only the critical borderline data points resting directly on (`or violating`) the margin gutters `|w^T x + b| = 1`.",
    "hint": "Frontline pillars holding up the dividing wall."
  },
  {
    "id": "svm0_faq_4_delete_non_sv_effect",
    "question": "What happens if you delete a correctly classified **non-support training point** well beyond the margin?",
    "answer": "**Nothing!** The learned `w` and `b` stay **100% identical** because its dual Lagrange multiplier is strictly **`alpha_i = 0`**.",
    "hint": "Only SVs have alpha > 0."
  },
  {
    "id": "svm0_faq_5_signed_labels_minus1_plus1",
    "question": "Why are binary labels required to be **`{-1, +1}`** instead of `{0, 1}` in standard SVM formulas?",
    "answer": "Because the unified signed margin inequality **`y_i (w^T x_i + b) >= 1`** uses label sign multiplication directly!",
    "hint": "Sign check breaks if y=0."
  },
  {
    "id": "svm0_faq_6_perceptron_vs_svm",
    "question": "Compare **Perceptron** vs. **SVM** on a linearly separable dataset.",
    "answer": "Perceptron stops at ANY feasible line (`varies by seed`); SVM computes the **unique maximum-margin centerline**.",
    "hint": "SVM adds uniqueness and noise margin."
  },
  {
    "id": "svm0_faq_7_convex_qp_no_local_min",
    "question": "Why does SVM guarantee **zero local minima** unlike multi-layer neural nets?",
    "answer": "Both primal and dual SVM formulations optimize a **strictly convex quadratic function** over linear inequality constraints.",
    "hint": "Convexity implies global uniqueness."
  },
  {
    "id": "svm0_faq_8_must_scale_features",
    "question": "Why MUST you apply **`StandardScaler`** before fitting SVM (`even linear SVM`)?",
    "answer": "Because `||w||^2` penalizes weight magnitudes uniformly—unscaled huge columns (`e.g. Income in 100k vs Age in years`) warp perpendicular distance completely!",
    "hint": "Norm regularization assumes comparable scales."
  },
  {
    "id": "svm0_faq_9_hinge_loss_sparsity",
    "question": "What is **Hinge Loss** mathematically and why does it create sparsity?",
    "answer": "`L(y, f) = max(0, 1 - y * f)`. Points cleanly beyond `y * f >= 1` get **zero loss and zero gradient (`alpha_i = 0`)**.",
    "hint": "Flat zero tail ignores confident points."
  },
  {
    "id": "svm0_faq_10_svm_vs_logreg_outliers",
    "question": "How does SVM differ from **Logistic Regression** regarding far-away confident points?",
    "answer": "Logistic loss `log(1 + e^-yf)` still assigns tiny non-zero influence to every row; SVM assigns **exact `0` dual weight** beyond `margin >= 1`.",
    "hint": "Sparsity vs global smooth tail."
  },
  {
    "id": "svm0_faq_11_linear_vs_kernel_scale",
    "question": "When do you prefer **Linear SVM (`LinearSVC`)** over **Kernel SVM (`SVC(rbf)`)**?",
    "answer": "When dimensions `P` and rows `N` are huge (`e.g. TF-IDF NLP with P=50,000, N=200,000`) where solving an `N x N` Gram matrix explodes.",
    "hint": "Primal linear scales O(N), kernel O(N^2..N^3)."
  },
  {
    "id": "svm0_faq_12_platt_scaling_needed",
    "question": "Does a basic SVM output calibrated class probabilities directly?",
    "answer": "**No.** It outputs signed decision scores `w^T x + b`; calibrated probabilities require post-hoc **Platt Scaling (`probability=True`)**.",
    "hint": "Outputs geometric margin score, not probability."
  },
  {
    "id": "svm0_faq_13_smo_algorithm",
    "question": "In `sklearn`, how does **SMO (Sequential Minimal Optimization)** solve SVM quickly?",
    "answer": "Decomposes huge `N`-variable dual QP analytically into fastest **2-variable coordinate pairs (`alpha_i, alpha_j`)** respecting `sum alpha_i y_i = 0`.",
    "hint": "Pairwise analytical dual solver."
  },
  {
    "id": "svm0_faq_14_margin_as_regularization",
    "question": "What happens to **training accuracy vs. test robustness** as margin widens cleanly?",
    "answer": "Training margin slack may rise slightly under noise, while **test generalization** strengthens sharply by preventing overfitting.",
    "hint": "Margin acts as structural regularization."
  },
  {
    "id": "svm0_faq_15_multiclass_ovo_ovr",
    "question": "Can SVM handle **multi-class classification** (`e.g. 10 digits`) natively or via meta-strategies?",
    "answer": "Core SVM is strictly **binary**; multi-class splits into **One-vs-One (`K(K-1)/2` classifiers in `SVC`)** or **One-vs-Rest (`K` classifiers in `LinearSVC`)**.",
    "hint": "OvO default in kernel SVC."
  },
  {
    "id": "svm0_faq_16_svr_epsilon_tube",
    "question": "What is **Support Vector Regression (SVR)** conceptually?",
    "answer": "Flips the street idea: tries to fit as many samples **INSIDE an `epsilon`-insensitive tube** `|y - f(x)| <= epsilon` while keeping `w` flat!",
    "hint": "Points outside tube become SVR support vectors."
  },
  {
    "id": "svm0_faq_17_high_sv_ratio_warning",
    "question": "What does a high **Support Vector Ratio (`SVs / N > 60%`)** warn you about?",
    "answer": "Often signals heavy class overlap, high noise, under-tuned small `C`, or extreme **RBF `gamma` overfitting**!",
    "hint": "Too many SVs erode dual sparsity."
  },
  {
    "id": "svm0_faq_18_high_dim_p_gg_n",
    "question": "Why do SVMs perform well even when **features exceed training samples (`P >> N`)** (`e.g. gene expression 20,000 genes, 80 patients`)?",
    "answer": "Dual optimization depends on `N x N` pairwise inner products (`80 x 80`), while maximizing margin controls **effective dimension** via norm cap `||w||`.",
    "hint": "Effective capacity tracks margin, not raw P."
  },
  {
    "id": "svm0_faq_19_uniform_vs_per_feat_scale",
    "question": "True or False: 'Scaling all features identically changes the optimal SVM hyperplane orientation in original feature coordinates.'",
    "answer": "Wait—scaling ONE feature differentially shifts angles; uniform scaling just rescales `C` / `w` proportionally without rotating!",
    "hint": "Feature-wise normalization matters deeply."
  },
  {
    "id": "svm0_faq_20_classic_svm_domains",
    "question": "Name 3 real domains where SVM historically dominated benchmarks prior to deep CNNs/Transformers.",
    "answer": "**Text categorization (`spam, sentiment`)**, **handwritten digits/OCR (`kernel RBF`)**, and **bioinformatics gene/protein folding**.",
    "hint": "Sparse text + medium curved tables."
  },
  {
    "id": "svm0_faq_21_vc_dimension_margin",
    "question": "What mathematical role does **VC Dimension** play in SVM theory?",
    "answer": "Larger margin **`gamma`** shrinks effective VC-dimension cap `O(R^2 / gamma^2)` regardless of ambient coordinate dimension `P`!",
    "hint": "Margin bounds model complexity."
  },
  {
    "id": "svm0_faq_22_no_zero_weight_collapse",
    "question": "If `w = [0, 0]` (`trivial collapse`), why can't hard-margin SVM allow it?",
    "answer": "Because constraints require **`y_i (0 + b) >= 1`** simultaneously for BOTH `y=+1` and `y=-1` (`impossible: b >= 1 and b <= -1`)!",
    "hint": "Margin constraint prevents trivial zero weights."
  },
  {
    "id": "svm0_faq_23_decision_tie_zero",
    "question": "What happens at test prediction `w^T x + b = 0.0` precisely (`borderline tie`)?",
    "answer": "Predicts borderline default class (`typically +1 via >= 0`), flagging **zero confidence (`distance = 0`)**.",
    "hint": "Sits dead center on the separating street."
  },
  {
    "id": "svm0_faq_24_no_gaussian_assumption",
    "question": "Does linear SVM require **normality / Gaussian distribution assumptions** on `X` like LDA or Gaussian Naive Bayes?",
    "answer": "**No!** SVM is strictly discriminative & non-parametric in input density—only boundary proximity matters.",
    "hint": "No generative covariance assumptions needed."
  },
  {
    "id": "svm0_faq_25_one_line_summary",
    "question": "Summarize SVM in one crisp interview sentence.",
    "answer": "SVM is a convex large-margin classifier that maximizes `2/||w||` using sparse boundary Support Vectors and kernels for non-linear boundaries.",
    "hint": "Street + Support Vectors + Kernels."
  }
];

export default questions;
