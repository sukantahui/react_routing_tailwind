const questions = [
  {
    "id": "svm3_faq_1_func_vs_geom_margin",
    "question": "Distinguish **Functional Margin** from **Geometric Margin** in one crisp comparison.",
    "answer": "Functional margin `y_i(w^T x_i + b)` scales arbitrarily with `||w||`; Geometric margin divides by `||w||`, giving **true scale-invariant Euclidean distance**.",
    "hint": "Dividing by ||w|| normalizes length."
  },
  {
    "id": "svm3_faq_2_total_street_width",
    "question": "What is the **Total Street Width** between the `+1` and `-1` canonical margin hyperplanes?",
    "answer": "**`2 / ||w||_2`**.",
    "hint": "Twice the half-margin 1/||w||."
  },
  {
    "id": "svm3_faq_3_why_min_w_sq_maximizes",
    "question": "Why does minimizing **`(1/2)||w||^2`** maximize the geometric margin cleanly?",
    "answer": "Since total width equals `2 / ||w||`, shrinking denominator norm `||w||` makes street thickness grow as big as possible.",
    "hint": "Reciprocal optimization."
  },
  {
    "id": "svm3_faq_4_why_half_factor",
    "question": "Why add the **`1/2`** constant factor inside `(1/2)||w||^2`?",
    "answer": "Pure convenience! Its derivative wrt `w` cancels the factor of `2` cleanly (`nabla = w` instead of `2w`), leaving the argmin untouched.",
    "hint": "Clean gradient derivative."
  },
  {
    "id": "svm3_faq_5_why_squared_norm",
    "question": "Why do we also prefer minimizing `||w||^2` (`squared norm`) instead of raw `||w||` (`square root`)?",
    "answer": "`||w||_2 = sqrt(sum w_j^2)` is non-smooth at zero and harder algebraically; squaring preserves exact monotonicity while turning into smooth **quadratic programming**!",
    "hint": "Smooth convex QP without square root."
  },
  {
    "id": "svm3_faq_6_calc_margin_0_2",
    "question": "If `w = (0, 2)`, what is the exact **Half-Margin (`1/||w||`)** and **Total Margin (`2/||w||`)**?",
    "answer": "`||w|| = 2`, so Half-Margin = **`0.5`**, Total Margin Width = **`1.0`**.",
    "hint": "Simple norm evaluation."
  },
  {
    "id": "svm3_faq_7_negative_geom_margin",
    "question": "What does a **negative Geometric Margin** (`e.g. -0.8`) mean for sample `x_i`?",
    "answer": "Sample `x_i` lies **misclassified** (`wrong side of f(x)=0`) at exact perpendicular error depth `0.8` units!",
    "hint": "Wrong class side distance."
  },
  {
    "id": "svm3_faq_8_no_points_inside_hard",
    "question": "In canonical Hard-Margin SVM, can ANY training point sit inside `|w^T x_i + b| < 1`?",
    "answer": "**No!** Hard-margin imposes strict constraint `y_i(w^T x_i + b) >= 1` for every single row.",
    "hint": "No violations allowed in hard margin."
  },
  {
    "id": "svm3_faq_9_easy_outlier_no_margin_change",
    "question": "Does adding a distant outlier (`y=+1` placed at `(1000, 1000)` well into `+1` territory) shrink or widen the margin?",
    "answer": "**Neither (`0%` change)!** Its constraint `y(w^T x + b) >= 1` holds Slack `0` seamlessly (`alpha_i = 0`).",
    "hint": "Easy points never move curbs."
  },
  {
    "id": "svm3_faq_10_bad_outlier_margin_effect",
    "question": "What happens if you add a noisy outlier (`y=-1`) deep **INSIDE** the `+1` cluster?",
    "answer": "Hard-margin becomes **impossible** (`infeasible`), while Soft-margin widens or shifts subject to `C * slack`!",
    "hint": "Contradicting dot breaks hard constraints."
  },
  {
    "id": "svm3_faq_11_boosting_margin_analogy",
    "question": "How does **margin distribution** explain why **AdaBoost / Random Forests** ALSO generalize remarkably well even after `0%` train error?",
    "answer": "Schapire et al. proved margin maximization (`confidence spread`) bounds generalization error identically in boosting ensembles!",
    "hint": "Large-margin principle spans beyond SVM."
  },
  {
    "id": "svm3_faq_12_anisotropic_scale_distorts",
    "question": "Wait—if you transform `x_1 -> 100 * x_1` without rescaling weights, does the maximum achievable Euclidean margin shrink or grow?",
    "answer": "Stretching space anisotropically distorts `||w||` differently per axis—always normalize with **`StandardScaler`** first!",
    "hint": "Anisotropic feature units warp Euclidean circles."
  },
  {
    "id": "svm3_faq_13_inspect_sym_pts",
    "question": "For linearly separable classes `{+1: (1,0)}, {-1: (-1,0)}`, find the optimal `(w, b)` and street width by inspection.",
    "answer": "Plane `x_1 = 0` gives `w = (1, 0), b = 0` (`so w^T x = +1 and -1` directly); street width = **`2 / 1 = 2.0`**!",
    "hint": "Distance between (-1,0) and (1,0) equals 2."
  },
  {
    "id": "svm3_faq_14_hinge_vs_geom_margin",
    "question": "What is the **Normalized Hinge Loss** relation to Geometric Margin?",
    "answer": "Hinge measures functional deficit `max(0, 1 - ||w|| * gamma_geom)`—penalizing points closer than `1 / ||w||`!",
    "hint": "Scales directly with shortfall from 1/||w||."
  },
  {
    "id": "svm3_faq_15_multiple_gutter_contacts",
    "question": "Can two different classes share multiple points right AT margin boundary `y_i(w^T x_i + b) = 1`?",
    "answer": "**Yes!** Typically at least **`2` to `P+1` Support Vectors** pin the flat street against tilting or sliding (`more if collinear boundary points align`).",
    "hint": "Curbs often kiss 2+ points."
  },
  {
    "id": "svm3_faq_16_wider_margin_low_variance",
    "question": "Why is a **wider margin** associated with **lower Variance / smoother decision robustness**?",
    "answer": "Any test point jittered up to `1 / ||w||` distance from training examples still lands on the correct side of `f(x) = 0`!",
    "hint": "Built-in tolerance against perturbation noise."
  },
  {
    "id": "svm3_faq_17_c_up_margin_down",
    "question": "What happens to margin width `2 / ||w||` as penalty hyperparameter **`C` increases toward infinity** (`in noisy overlapping data`)?",
    "answer": "**Shrinks (`||w||` grows large)** as the SVM squeezes tight around borderline exceptions to curb slack `xi_i`.",
    "hint": "Larger C narrows buffer corridor."
  },
  {
    "id": "svm3_faq_18_wider_margin_more_svs",
    "question": "What happens to **Support Vector count** as you widen the margin via **smaller `C`**?",
    "answer": "Typically **INCREASES**—a wider corridor swallows more borderline points inside `|f| <= 1`!",
    "hint": "Wider net touches more dots."
  },
  {
    "id": "svm3_faq_19_prevent_infinite_margin",
    "question": "Why can't we set `w = 0` and `b = 0.5` cleanly to make `2 / ||w|| = infinity`?",
    "answer": "Because `y_i(0 + b) >= 1` requires `b >= 1` (`y=+1`) AND `b <= -1` (`y=-1`) simultaneously—mathematically **contradictory**!",
    "hint": "Opposite labels enforce non-zero ||w||."
  },
  {
    "id": "svm3_faq_20_1d_exact_margin_gap",
    "question": "In **1D (`1` feature)** with `+1` starting at `x=5` and `-1` ending at `x=1`, what is exact Margin Width?",
    "answer": "Gap `5 - 1 = 4`, centered at `x = 3`, so Half-Margin = **`2`**, Total Street Width = **`4.0`** (`w=0.5, b=-1.5`)!",
    "hint": "Plain 1D distance gap."
  },
  {
    "id": "svm3_faq_21_translation_invariant_margin",
    "question": "If every positive & negative feature shifts uniformly (`x_new = x + [100, -50]`), does maximum Margin Width change?",
    "answer": "**Zero change!** Shifting origins translates `b` cleanly while keeping relative spacing & optimal `||w||` **100% invariant**.",
    "hint": "Euclidean distances stay translation-invariant."
  },
  {
    "id": "svm3_faq_22_rotation_invariant_margin",
    "question": "How does **rotation (`orthogonal matrix Q * x`)** of coordinates affect optimal Linear SVM margin width?",
    "answer": "**Zero change!** Orthogonal rotations preserve dot products & `||Q w||_2 = ||w||_2` identically!",
    "hint": "Euclidean L2 norm is rotationally invariant."
  },
  {
    "id": "svm3_faq_23_l1_vs_l2_margin",
    "question": "Compare **L1-norm SVM** vs standard **L2-norm SVM** margin.",
    "answer": "Standard `L2` maximizes Euclidean street (`smooth isotropic tolerance`); `L1`-norm SVM (`min ||w||_1`) drops noisy features to zero yet shrinks L2 clearance slightly.",
    "hint": "L2 = isotropic Euclidean buffer; L1 = sparse feature selection."
  },
  {
    "id": "svm3_faq_24_sklearn_width_check",
    "question": "How do you inspect margin width cleanly from a trained linear `scikit-learn` model `clf`?",
    "answer": "Simply run **`width = 2.0 / np.linalg.norm(clf.coef_[0])`**!",
    "hint": "Direct one-liner from coef_."
  },
  {
    "id": "svm3_faq_25_norm_margin_mantra",
    "question": "State the relationship between **norm `||w||`** and **margin stability** in one phrase.",
    "answer": "**Smaller `||w||` means WIDER margin street and STRONGER stability (`regularization`)!**",
    "hint": "Core L2 geometric link."
  }
];

export default questions;
