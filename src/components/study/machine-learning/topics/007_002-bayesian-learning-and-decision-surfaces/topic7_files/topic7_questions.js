const topic7Questions = [
  {
    "id": "bs7_faq_1_qda_trig",
    "question": "When does Gaussian Bayesian classification switch from linear (LDA) to quadratic (QDA)?",
    "answer": "Whenever competing classes have unequal covariance matrices (Sigma_1 != Sigma_2).",
    "hint": "Unequal covariances."
  },
  {
    "id": "bs7_faq_2_conics",
    "question": "What geometric curves can a 2D QDA equation x^T A x + b^T x + c = 0 form?",
    "answer": "Circles, ellipses, parabolas, hyperbolas, or intersecting lines.",
    "hint": "Conic family."
  },
  {
    "id": "bs7_faq_3_ellipse",
    "question": "When does QDA form a closed bounded elliptical island around Class 1?",
    "answer": "When Class 1 covariance sits tighter inside wider Class 0 so Sigma_1^-1 - Sigma_0^-1 is positive definite.",
    "hint": "Bounded tight cluster."
  },
  {
    "id": "bs7_faq_4_hyperbola",
    "question": "When does QDA form a hyperbolic open saddle boundary?",
    "answer": "When precision difference matrix A has mixed positive and negative eigenvalues (one class wider on x1, tighter on x2).",
    "hint": "Mixed eigenvalues."
  },
  {
    "id": "bs7_faq_5_logdet",
    "question": "Why is the -0.5 ln|Sigma_k| term mandatory in QDA?",
    "answer": "Tighter Gaussians pack higher peak density; omitting the log-determinant skews boundaries away from Bayes optimality.",
    "hint": "Density volume factor."
  },
  {
    "id": "bs7_faq_6_params",
    "question": "How does LDA compare to QDA in parameter count for K classes in D dimensions?",
    "answer": "LDA fits one shared D(D+1)/2 covariance; QDA estimates K separate D(D+1)/2 matrices.",
    "hint": "K-fold covariance jump."
  },
  {
    "id": "bs7_faq_7_sing",
    "question": "What happens if you fit unregularized QDA on N_k < D training points in class k?",
    "answer": "Sample Sigma_k becomes rank-deficient (singular), making Sigma_k^-1 impossible without regularization.",
    "hint": "Small-N singularity."
  },
  {
    "id": "bs7_faq_8_rda",
    "question": "What is Regularized Discriminant Analysis (RDA)?",
    "answer": "Shrinking per-class Sigma_k smoothly toward pooled LDA Sigma and diagonal I to stabilize QDA.",
    "hint": "Friedman's compromise."
  },
  {
    "id": "bs7_faq_9_cover",
    "question": "How does Cover's Theorem justify nonlinear feature maps and kernels?",
    "answer": "Mapping tangled points nonlinearly into higher dimensions vastly increases probability of finding a clean flat hyperplane.",
    "hint": "Dimensional lift."
  },
  {
    "id": "bs7_faq_10_circle_lift",
    "question": "Show an explicit feature lift solving 2D concentric bullseye circles linearly.",
    "answer": "phi(x) = [x_1, x_2, x_1^2 + x_2^2] lets flat horizontal plane z_3 = R^2 separate inner and outer rings cleanly.",
    "hint": "Radius feature."
  },
  {
    "id": "bs7_faq_11_same_mean",
    "question": "Can a single straight line separate two classes sharing identical centroid means (mu_1 == mu_0)?",
    "answer": "No—LDA computes w = 0 coin-flip guesses, whereas QDA separates tightly clustered cores from wide rings cleanly.",
    "hint": "Same-mean blindspot."
  },
  {
    "id": "bs7_faq_12_tree_nl",
    "question": "How do Decision Trees produce nonlinear classification boundaries?",
    "answer": "By chaining orthogonal axis splits into ragged staircase approximations partitioning space hierarchically.",
    "hint": "Axis staircases."
  },
  {
    "id": "bs7_faq_13_rbf",
    "question": "How do RBF Kernel SVMs / RVMs form curved loops cleanly?",
    "answer": "Weighted radial Gaussian bells centered at key anchor prototypes bulge smoothly up/down to carve islands.",
    "hint": "Radial bumps."
  },
  {
    "id": "bs7_faq_14_mlp",
    "question": "How do Multi-Layer Perceptrons create curved boundaries from linear units?",
    "answer": "Composing ReLU/Tanh hidden hyperplanes folds input space repeatedly so final linear heads slice curved regions.",
    "hint": "Compositional folds."
  },
  {
    "id": "bs7_faq_15_nl_overfit",
    "question": "Why do nonlinear surfaces overfit far more easily than linear walls?",
    "answer": "High effective flexibility (VC dimension / degrees of freedom) lets wiggly boundaries memorize individual noise dots.",
    "hint": "Variance danger."
  },
  {
    "id": "bs7_faq_16_gamma_high",
    "question": "What visual artifact warns immediately that an RBF SVM gamma is far too high?",
    "answer": "Tiny tight closed circular halos hugging single training dots surrounded by opposite class background.",
    "hint": "Overfit bullseye dots."
  },
  {
    "id": "bs7_faq_17_no_free_lunch",
    "question": "Does a nonlinear boundary ALWAYS beat a linear boundary?",
    "answer": "No! When true data shifts linearly under Gaussian noise, nonlinear models overfit small samples and generalize worse.",
    "hint": "Linear wins small-N."
  },
  {
    "id": "bs7_faq_18_var_grad",
    "question": "What happens to gradient direction grad_x g(x) along a nonlinear surface?",
    "answer": "Unlike flat walls where grad g is constant everywhere, grad_x g(x) rotates direction smoothly point-by-point along curves!",
    "hint": "Locally varying normal."
  },
  {
    "id": "bs7_faq_19_xor_prod",
    "question": "Can you solve XOR using a quadratic product term without hidden neural layers?",
    "answer": "Yes—just adding interaction feature x_1 * x_2 enables 100% linear separation.",
    "hint": "Degree-2 fix."
  },
  {
    "id": "bs7_faq_20_nb_qda",
    "question": "What happens if you train QDA without computing cross-terms (`Naive Bayes Gaussian`)?",
    "answer": "Sigma_k restricts strictly to diagonal variances, producing axis-aligned parabolic/elliptical curves that ignore correlation tilts.",
    "hint": "Diagonal QDA."
  },
  {
    "id": "bs7_faq_21_poly_exp",
    "question": "Why are polynomial feature expansions dangerous at degree 10 in high D?",
    "answer": "Combinatorial feature count O(D^10) blows up RAM and overfits wildly unless constrained via kernels or pruning.",
    "hint": "Combinatorial explosion."
  },
  {
    "id": "bs7_faq_22_bayes_smooth",
    "question": "In Bayes optimal terms, is a curved decision boundary guaranteed smoother than training points?",
    "answer": "Yes—integrating uncertainty or smooth Gaussian likelihoods filters jagged single-point quirks automatically.",
    "hint": "Bayes smoothing."
  },
  {
    "id": "bs7_faq_23_ring",
    "question": "What if Sigma_1 and Sigma_2 share identical orientation and spread except one scales slightly larger?",
    "answer": "Produces a clean spherical/elliptical ring enclosing whichever class has narrower variance.",
    "hint": "Concentric scaling."
  },
  {
    "id": "bs7_faq_24_svm_link",
    "question": "Which earlier segment taught RBF Kernel Tricks and Margin Support Vectors?",
    "answer": "Module 006_006 Support Vector Machine (SVM) & 006_007 Relevance Vector Machine (RVM).",
    "hint": "Kernel continuity."
  },
  {
    "id": "bs7_faq_25_slice_audit",
    "question": "How do you check geometrically whether nonlinear boundary bends match real physics?",
    "answer": "Plot partial dependence / 2D slice contours and verify monotonicity and smoothness across plausible ranges.",
    "hint": "Contour sanity audit."
  }
];

export default topic7Questions;
