const questions = [
  {
    "id": "reg1_faq_1_deg2_2vars_list",
    "question": "List all `6` exact terms produced by `PolynomialFeatures(2)` on two variables `[x_1, x_2]`.",
    "answer": "`[1, x_1, x_2, x_1^2, x_1 x_2, x_2^2]`.",
    "hint": "Remember the `x_1 x_2` cross term!"
  },
  {
    "id": "reg1_faq_2_stars_and_bars_eq",
    "question": "Write the exact Stars-and-Bars formula for total polynomial columns (`including bias 1`) given `n` inputs and degree `d`.",
    "answer": "`C(n + d, d) = (n + d)! / (n! d!)`.",
    "hint": "Subtract 1 if `include_bias=False`."
  },
  {
    "id": "reg1_faq_3_n5_d2_count",
    "question": "Calculate total feature count (`include_bias=False`) for **`n = 5` inputs, `degree = 2`**.",
    "answer": "`C(7, 2) - 1 = 21 - 1 = 20` (`5 linear + 5 squared + 10 pairs`).",
    "hint": "Check `5*8/2 = 20`."
  },
  {
    "id": "reg1_faq_4_n3_d3_count",
    "question": "Calculate total columns (`include_bias=True`) for **`n = 3` inputs, `degree = 3`**.",
    "answer": "`C(3 + 3, 3) = C(6, 3) = 20` columns (`19` excluding bias).",
    "hint": "6*5*4 / 6 = 20."
  },
  {
    "id": "reg1_faq_5_binary_power_duplicate",
    "question": "Why does `x_1^2 == x_1` break full rank when expanding binary `0/1` features?",
    "answer": "Any power `k >= 1` of `{0, 1}` equals itself identically, creating linearly dependent duplicate columns!",
    "hint": "Use `interaction_only=True` on binary indicators."
  },
  {
    "id": "reg1_faq_6_inter_only_count",
    "question": "Compare **`degree=2, interaction_only=True`** vs **`interaction_only=False`** on `n = 10` features.",
    "answer": "`interaction_only=True` omits `10` pure squares, producing `10 + C(10,2) = 55` features (`vs 65` non-bias full).",
    "hint": "Drops pure diagonal powers."
  },
  {
    "id": "reg1_faq_7_interaction_partial_deriv",
    "question": "What physical behavior does interaction term `x_1 * x_2` represent that `w_1 x_1 + w_2 x_2` cannot capture?",
    "answer": "When effect of feature `x_1` (`say Fertilizer`) depends dynamically on level of feature `x_2` (`Rainfall`): `dy/dx_1 = w_1 + w_12 * x_2`!",
    "hint": "Conditional slope modulation."
  },
  {
    "id": "reg1_faq_8_avoid_huge_n_d3",
    "question": "When `n = 100` features expand to `d = 3`, why should you avoid explicit `PolynomialFeatures` (`~176,851` cols)?",
    "answer": "Massive RAM footprint, `O(P^3)` linear solver blowup, and severe `P >> n` overfitting risk (`prefer RBF/Poly Kernel or PCA -> Poly!`).",
    "hint": "Dimensionality & compute bottleneck."
  },
  {
    "id": "reg1_faq_9_get_feature_names_out",
    "question": "What does `poly.get_feature_names_out(['age', 'bmi'])` print in scikit-learn?",
    "answer": "Readable column labels `['age', 'bmi', 'age^2', 'age bmi', 'bmi^2']` (`great for weight inspection!`).",
    "hint": "Auditable feature naming."
  },
  {
    "id": "reg1_faq_10_dont_include_bias_reg",
    "question": "Should `PolynomialFeatures` include `include_bias=True` when piped directly into `Ridge()` or `Lasso()`?",
    "answer": "**No**—set `include_bias=False` cleanly so `Ridge`/`Lasso` handles `intercept_` separately without accidentally shrinking/zeroing constant `1`!",
    "hint": "Protects unregularized intercept."
  },
  {
    "id": "reg1_faq_11_scaler_kills_bias_col",
    "question": "Check what happens if `StandardScaler()` runs AFTER `include_bias=True`.",
    "answer": "Bias column has `variance = 0`; `StandardScaler` replaces scaled constant `1` with `0`, turning your bias column inert cleanly (`though useless overhead!`).",
    "hint": "Zero-variance column becomes `0`."
  },
  {
    "id": "reg1_faq_12_taylor_justification",
    "question": "How do **Taylor Series Expansions** justify polynomial basis features mathematically?",
    "answer": "Any smooth differentiable curve `f(x)` can be approximated locally up to order `d` via polynomials (`Taylor polynomial`)—adding powers refines local smoothness approximation.",
    "hint": "Calculus local smooth approximation."
  },
  {
    "id": "reg1_faq_13_trig_vs_poly_cycles",
    "question": "Can a single polynomial degree (`d = 2`) capture non-polynomial functions like **step jumps or sine waves over 10 full cycles**?",
    "answer": "**No**—each wave inflection needs extra polynomial degrees (`10 cycles need d ~ 20+`), where Fourier `[sin(wx), cos(wx)]` or splines fit far better!",
    "hint": "Match basis family (`trig/spline vs poly`) to domain!"
  },
  {
    "id": "reg1_faq_14_scale_imbalance_powers",
    "question": "If `x_1` spans `[100..200]` and `x_2` spans `[0.1..0.2]`, compare raw `x_1^2` (`10k..40k`) vs `x_2^2` (`0.01..0.04`). What breaks without scaling?",
    "answer": "`x_1^2` sits `1,000,000x` larger than `x_2^2`, crushing `x_2^2` completely under equal L1/L2 penalties unless scaled!",
    "hint": "Always standardize *after* polynomial expansion too!"
  },
  {
    "id": "reg1_faq_15_scale_before_and_after",
    "question": "Wait: Should you scale BEFORE polynomial expansion (`z = (x - μ)/σ` then `z^2`), AFTER, or BOTH?",
    "answer": "Scaling **BEFORE** fixes numerical conditioning & decorrelates `z` from `z^2`, while scaling **AFTER** (`StandardScaler` post-`PolynomialFeatures`) guarantees every expanded power/cross term enters Ridge/Lasso with `std = 1`!",
    "hint": "Scaling before AND after is ultra-clean!"
  },
  {
    "id": "reg1_faq_16_row_independent_transform",
    "question": "Does a polynomial feature expansion preserve **sample row independence**?",
    "answer": "Yes—each row `[1, x_i, x_i^2, ...]` computes purely row-by-row with zero cross-sample leakage!",
    "hint": "Stateless transformer (`safe before or inside Pipeline`)."
  },
  {
    "id": "reg1_faq_17_deg_0_constant",
    "question": "What happens if `PolynomialFeatures(degree=0)` is instantiated?",
    "answer": "Produces strictly `[1]` constant intercept column only (`mean-only baseline model`).",
    "hint": "Degree 0 = constant baseline."
  },
  {
    "id": "reg1_faq_18_deg_1_identity",
    "question": "Check `PolynomialFeatures(degree=1, include_bias=False)`.",
    "answer": "Identity pass-through leaving all original `n` features untouched (`ordinary linear regression`).",
    "hint": "Degree 1 = plain linear features."
  },
  {
    "id": "reg1_faq_19_lasso_prunes_poly",
    "question": "Why can **Lasso (`L1`)** shine cleanly right after `PolynomialFeatures(3)` on a true quadratic dataset?",
    "answer": "Lasso keeps true terms `[x_1, x_2, x_1^2]` non-zero while automatically zeroing out spurious cubic noise columns like `x_1^2 x_2`!",
    "hint": "Sparse polynomial pruning."
  },
  {
    "id": "reg1_faq_20_primal_vs_kernel_poly",
    "question": "Contrast **Kernel Trick (`Polynomial Kernel (x·z + 1)^d`)** vs **Explicit `PolynomialFeatures` (`Φ(x)`)**.",
    "answer": "Explicit materializes all `C(n+d, d)` coordinates directly (`fast when N_samples >> P_features`); Kernel computes inner products in `O(n)` per pair without creating columns (`best when P >> N`)!",
    "hint": "Primal explicit vs Dual kernel trade-off."
  },
  {
    "id": "reg1_faq_21_pure_ab_interaction",
    "question": "In `PolynomialFeatures(degree=2)` on `n=2` `[a, b]`, if true target is strictly `y = 3*a*b`, which single feature receives weight `3.0`?",
    "answer": "Strictly the cross-interaction term **`a * b`** (`all linear & squared terms stay ~0`).",
    "hint": "Pure interaction response."
  },
  {
    "id": "reg1_faq_22_saddle_contour_ab",
    "question": "Wait: Can `a * b` (`interaction term`) turn negative even when `a` and `b` are centered around zero?",
    "answer": "Yes! Positive `a` with negative `b` yields negative product, creating characteristic saddle-shaped `hyperbolic paraboloid` contours (`XOR-like!`).",
    "hint": "Saddle curvature creates parity separation."
  },
  {
    "id": "reg1_faq_23_n3_d2_breakdown",
    "question": "Verify count check: `3` features at `degree = 2` (`include_bias=False`) yields how many pure squares vs cross-terms?",
    "answer": "`3` linear + **`3` pure squares** + **`3` cross-terms** (`C(3,2)=3`) = **`9`** total non-bias features.",
    "hint": "Clean exact breakdown."
  },
  {
    "id": "reg1_faq_24_hierarchy_principle",
    "question": "True or False: 'Dropping original linear term `x` while keeping `x^2` (`e.g. y = w_2 x^2 + b`) makes a model shift-invariant cleanly.'",
    "answer": "**False!** Without linear term `w_1 x`, vertex of `w_2 x^2 + b` stays locked strictly at `x = 0` (`never shifts off origin!`); always retain lower-order hierarchical terms (`hierarchy principle`)!",
    "hint": "Keep lower powers (`x`) whenever including `x^2`!"
  },
  {
    "id": "reg1_faq_25_feature_hierarchy_summary",
    "question": "Summarize the golden **Feature Hierarchy Rule** for Polynomial Features.",
    "answer": "Keep all lower-order terms (`1, x_1, x_2`) inside whenever adding `x_1^2` or `x_1 x_2` unless centered deliberately with domain symmetry, AND standardize before Ridge/Lasso!",
    "hint": "Maintain hierarchy + scale post-expansion."
  }
];

export default questions;
