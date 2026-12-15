const questions = [
  {
    "id": "svm2_faq_1_decision_boundary_def",
    "question": "Define the **Decision Boundary** of a binary classifier formally.",
    "answer": "The exact zero-level locus **`{ x : f(x) = 0 }`** where decision score vanishes and predicted class flips.",
    "hint": "Level set f(x) = 0."
  },
  {
    "id": "svm2_faq_2_inside_margin_prediction",
    "question": "Is a point with **`f(x) = +0.25`** classified as positive, or left unclassified because `0.25 < 1`?",
    "answer": "Strictly classified as **`+1`** (`sign(+0.25) = +1`), though it lies uncomfortably inside the safety corridor!",
    "hint": "Prediction uses sign(f), not |f|>=1."
  },
  {
    "id": "svm2_faq_3_center_vs_margin_planes",
    "question": "How do **Decision Boundary (`f=0`)** and **Margin Boundaries (`f=±1`)** relate geometrically in Linear SVM?",
    "answer": "All three are strictly **parallel (`sharing identical normal vector w`)**, with `f=0` centered symmetrically halfway (`1/||w||` from each curb).",
    "hint": "Three parallel planes."
  },
  {
    "id": "svm2_faq_4_curved_boundary_projection",
    "question": "Why does an **RBF Kernel SVM** bend its decision boundary around spirals or rings instead of staying flat?",
    "answer": "Because its linear boundary lives inside an **infinite-dimensional curved feature space `phi(x)`**; projecting `{w^T phi(x) + b = 0}` back down to 2D yields smooth non-linear loops!",
    "hint": "Flat high-D plane -> curved 2D slice."
  },
  {
    "id": "svm2_faq_5_degree2_conic_shapes",
    "question": "What shape does a **Degree-2 Polynomial** decision boundary trace in 2D?",
    "answer": "Smooth quadratic **conic sections** (`circles, ellipses, parabolas, or hyperbolas`).",
    "hint": "Second-degree algebraic curves."
  },
  {
    "id": "svm2_faq_6_ovo_triple_junctions",
    "question": "In a multi-class `K = 3` **One-vs-One SVM**, are all decision boundaries mutually disjoint?",
    "answer": "No—combining pairwise `f_12, f_13, f_23` votes creates **piecewise polygonal/curved cells** meeting at triple junctions.",
    "hint": "Majority/score voting across K(K-1)/2 pairs."
  },
  {
    "id": "svm2_faq_7_tree_vs_rbf_contours",
    "question": "Why does **`scikit-learn`'s `DecisionTreeClassifier`** look blocky while **`SVC(kernel='rbf')`** looks organic?",
    "answer": "Trees split **1 coordinate per threshold (`vertical/horizontal boxes`)**; RBF blends smooth isotropic radial distances.",
    "hint": "Axis-aligned stairs vs radial smoothness."
  },
  {
    "id": "svm2_faq_8_roc_from_decision_function",
    "question": "How can you compute **ROC-AUC** accurately from an SVM without enabling slow `probability=True`?",
    "answer": "Feed raw **`clf.decision_function(X_test)`** scores straight into `roc_auc_score(y_test, scores)`!",
    "hint": "Monotonic signed margins preserve rank order cleanly."
  },
  {
    "id": "svm2_faq_9_far_field_rbf_vs_linear",
    "question": "Far outside all observed clusters (`||x|| -> 1000`), what does **RBF SVM** predict vs. **Linear SVM**?",
    "answer": "Linear SVM continues diverging (`w^T x -> ±infinity`); RBF SVM's kernels decay to `0`, converging uniformly to constant **`sign(b)`**!",
    "hint": "Linear extrapolates unbounded; RBF reverts to b."
  },
  {
    "id": "svm2_faq_10_contour_plot_recipe",
    "question": "How do you visualize a 2D SVM boundary cleanly in `matplotlib`?",
    "answer": "Build a fine `np.meshgrid`, compute `Z = clf.decision_function(grid).reshape(...)`, and call `ax.contour(XX, YY, Z, levels=[-1, 0, 1])`.",
    "hint": "Draw -1, 0, +1 level contours."
  },
  {
    "id": "svm2_faq_11_isolated_islands_gamma",
    "question": "What does it mean visually when an RBF contour forms **tiny isolated circles around 2–3 training dots**?",
    "answer": "Classic **extreme `gamma` Overfitting (`High Variance`)**—lower `gamma` (`or lower C`) to smooth contours!",
    "hint": "Pinpoint islands signal excessive gamma."
  },
  {
    "id": "svm2_faq_12_overlapping_boundary",
    "question": "If positive class samples shift far to the left by `+5` units (`crossing negative class`) cleanly while keeping labels unchanged, what happens?",
    "answer": "Data stops being linearly separable; soft-margin boundary stays centered via slack trade-off while hard-margin fails!",
    "hint": "Overlap blocks strict 0-error plane."
  },
  {
    "id": "svm2_faq_13_linear_bias_variance",
    "question": "Does a linear boundary have higher **Bias** or higher **Variance** compared to a degree-10 polynomial boundary?",
    "answer": "Strictly higher **Bias** (`cannot bend`) and far lower **Variance** (`resists local sampling ripples`).",
    "hint": "Straightness trades bias for low variance."
  },
  {
    "id": "svm2_faq_14_threshold_moving",
    "question": "How does **Threshold Moving** adjust Recall without touching SVM weights?",
    "answer": "Replace `f(x) >= 0` with **`f(x) >= -tau`** (`tau > 0`), shifting the effective decision contour safely toward the negative side.",
    "hint": "Translates boundary contour smoothly."
  },
  {
    "id": "svm2_faq_15_gradient_normal_kernel",
    "question": "What is the **normal tangent angle** of the decision boundary at any point `x` on a curved kernel boundary `f(x) = 0`?",
    "answer": "The local input gradient vector **`∇_x f(x) = Σ alpha_i y_i ∇_x K(x_i, x)`** always stays perpendicular to the local curve!",
    "hint": "Gradient of scalar field points normal to level set."
  },
  {
    "id": "svm2_faq_16_boundary_vs_sv_locations",
    "question": "True or False: 'Decision boundary points always belong to the set of Support Vectors.'",
    "answer": "Mostly **False!** The boundary `f(x)=0` usually passes through EMPTY space between support vectors (`which sit at |f| = 1`, unless soft-margin overlap happens at `f=0`).",
    "hint": "Street center vs street curbs!"
  },
  {
    "id": "svm2_faq_17_class_weight_balanced",
    "question": "Why might an unbalanced `99:1` dataset push the default SVM decision boundary unfairly over the minority cluster?",
    "answer": "Unweighted hinge penalty charges `C * slack` equally, favoring majority accuracy—apply **`class_weight='balanced'`** (`scales C_pos up by 99x`)!",
    "hint": "Balances minority slack penalty cleanly."
  },
  {
    "id": "svm2_faq_18_many_zero_error_planes",
    "question": "Can two DIFFERENT hyperplanes define the exact same training prediction accuracy (`100%`), yet have wildly different margins?",
    "answer": "**Yes!** Both lines stay inside the empty corridor—only ONE maximizes perpendicular buffer width cleanly.",
    "hint": "Perceptron lines vs optimal SVM."
  },
  {
    "id": "svm2_faq_19_shift_b_margin_width",
    "question": "In a 2-class imbalanced problem where `f(x) = 0` shifts cleanly, what happens to the margin width?",
    "answer": "Changing bias `b` shifts the `f=0` dividing line AND shifts both `f=±1` curbs together (`keeping distance 2/||w|| fixed while trading FP/FN`).",
    "hint": "Translates street as a unit."
  },
  {
    "id": "svm2_faq_20_meshgrid_padding",
    "question": "When checking 2D `np.meshgrid` boundaries, why must the grid cover `[x1.min()-1, x1.max()+1]`?",
    "answer": "Reveals how the boundary behaves slightly outside tight convex hulls (`detecting erratic curves cleanly`).",
    "hint": "Avoid cropped boundary illusion."
  },
  {
    "id": "svm2_faq_21_scale_decision_func",
    "question": "Does scaling `f(x)` positively (`e.g. f_new(x) = 10 * f(x)`) alter the geometric Decision Boundary `{x : f(x) = 0}`?",
    "answer": "**Never!** Multiplying `0` by `10` stays identically `0`.",
    "hint": "Zero contour is positively homogeneous."
  },
  {
    "id": "svm2_faq_22_c_shapes_boundary",
    "question": "How does **Decision Boundary curvature** respond as **`C` grows from `0.01 -> 1000`** in RBF SVM?",
    "answer": "Small `C` stays smooth & flat; huge `C` contorts sharply around borderline wiggle points to minimize slack.",
    "hint": "Higher C adds flexibility + variance."
  },
  {
    "id": "svm2_faq_23_svr_centerline",
    "question": "In regression (`SVR`), is there a Decision Boundary?",
    "answer": "No binary flip boundary—replaced by an **`epsilon`-tube centerline** `f(x)` predicting continuous numeric `y`!",
    "hint": "Continuous tube instead of class split."
  },
  {
    "id": "svm2_faq_24_low_confidence_boundary",
    "question": "Suppose two points sit at `f = +0.01` and `f = -0.01`. How trustworthy are their predicted labels?",
    "answer": "Almost **zero certainty (`50/50 toss-up`)**—these belong in human review or abstain queues!",
    "hint": "Tiny margin = maximum uncertainty."
  },
  {
    "id": "svm2_faq_25_exam_boundary_sketch",
    "question": "Why do exam papers love asking you to sketch `(w^T x + b) = 0` plus `= ±1` manually on simple 2D grids?",
    "answer": "Immediately checks whether you grasp slope `-w1/w2`, normal vector tilt `w`, and how street curbs sit at `±1/||w||`.",
    "hint": "Connects algebra directly to street visuals."
  }
];

export default questions;
