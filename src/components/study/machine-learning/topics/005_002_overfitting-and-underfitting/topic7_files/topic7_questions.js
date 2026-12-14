export const questions = [
  {
    "id": "ou-t7-q1",
    "question": "Enumerate the top 5 engineering causes of Underfitting.",
    "shortAnswer": "1) Hypothesis family too rigid (`linear on curved trends`); 2) Over-regularization (`huge alpha, tiny depth`); 3) Poor feature engineering / missing key signals; 4) Prematurely stopped or unscaled optimization; 5) Excessive unsupervised dimensionality loss (`harsh PCA`).",
    "explanation": "Distinct causes demand distinct targeted repairs.",
    "hint": "Shape, penalty, features, steps, compression.",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q2",
    "question": "Why does `Train=58%, Test=57%` on an unscaled `LogisticRegression(max_iter=20)` count as optimization underfitting rather than structural incapability?",
    "shortAnswer": "Re-scaling columns (`StandardScaler`) + increasing `max_iter` fixes gradient step conditioning without swapping model family cleanly!",
    "explanation": "Check scaling + `ConvergenceWarning` before discarding linear learners.",
    "hint": "Scale + steps first!",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q3",
    "question": "Why does centered linear regression yield exact zero correlation `w1 = 0` on symmetric parabolic targets (`y = x^2` over `[-2, +2]`)?",
    "shortAnswer": "Positive slope contributions for `x > 0` cancel symmetrically with negative values for `x < 0` (`Cov(x, x^2) = 0`)—impossible without `x^2` or multiple cuts!",
    "explanation": "Textbook example of nonlinear structural blindness.",
    "hint": "Zero linear covariance with symmetric curve.",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q4",
    "question": "How can **Pre-pruning** (`min_impurity_decrease=0.2` or `min_samples_leaf=0.55`) cause instant underfitting?",
    "shortAnswer": "Forbids every legal binary split upfront, leaving strictly 1 terminal leaf predicting constant global majority class everywhere.",
    "explanation": "Check `dt.get_n_leaves() > 1` cleanly!",
    "hint": "1-leaf collapse.",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q5",
    "question": "Explain why replacing missing income `NaN` with `0` silently WITHOUT an indicator flag can induce underfitting.",
    "shortAnswer": "Blends genuinely zero-income dependents together with missing high-earner records (`masking distinct signal groups cleanly separated by Missingness flag`).",
    "explanation": "Preserve `add_indicator=True`.",
    "hint": "Loses missing-status separation.",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q6",
    "question": "Does setting `max_depth = 1` (`Decision Stump`) underfit multi-factor rules like `Approve iff CIBIL > 700 AND Income > 40k`?",
    "shortAnswer": "Yes—a stump inspects strictly **one feature** total (`ignoring the second AND condition completely`).",
    "explanation": "`AND` logic requires depth `>= 2`!",
    "hint": "AND rules need depth >= 2.",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q7",
    "question": "How does choosing too TINY a `learning_rate` (`e.g. 0.0005` over `100` GBDT trees) trigger Underfitting?",
    "shortAnswer": "Cumulative updates move prediction log-odds barely ~0.05 total—leaving trees sitting right near initial baseline constant prior!",
    "explanation": "Tune `learning_rate` paired with `n_estimators` (`and early stopping`).",
    "hint": "Too small steps fail to climb.",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q8",
    "question": "When can `class_weight=None` on an extreme `99% Negative / 1% Positive` fraud dataset resemble Underfitting on the minority class?",
    "shortAnswer": "If raw default threshold `0.50` outputs `0%` Recall (`predicting Negative for 100% of rows`), though tuning threshold / `class_weight` or adding discriminating features fixes minority blindness cleanly!",
    "explanation": "Inspect Recall & PR-AUC alongside accuracy.",
    "hint": "Check minority Recall!",
    "level": "Basic",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q9",
    "question": "Why can aggressive `Lasso(alpha=5.0)` trigger worse Underfitting than `Ridge(alpha=5.0)` cleanly on sparse data?",
    "shortAnswer": "Lasso drives weak-to-moderate signals straight to exact `0.0` abruptly, stripping useful subtle signal predictors completely (`zeroing everything` at large alpha)!",
    "explanation": "Watch `np.sum(lasso.coef_ != 0)` count!",
    "hint": "L1 cuts columns completely to 0.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q10",
    "question": "In Neural Nets, what happens if `Dropout = 0.85` (`dropping 85% of neurons every step`) is placed on a small narrow hidden layer?",
    "shortAnswer": "Severe information bottleneck prevents hidden units from learning coherent representations—causing training accuracy to stay stalled low (`Underfitting!`).",
    "explanation": "Keep Dropout mild (`0.1–0.3` on dense tables, `0.0` on narrow layers).",
    "hint": "Heavy Dropout starves capacity.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q11",
    "question": "How can **Missing Categorical Interaction** (`City_Delhi` vs `Product_AC`) starve linear models into underfitting?",
    "shortAnswer": "Linear models sum `City + Product` strictly additively without `City * Product` cross-features (`trees catch conditional branches naturally`).",
    "explanation": "Add interactions or trees when effects depend conditionally.",
    "hint": "Additive models miss `AND` crosses.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q12",
    "question": "What triggers Underfitting in **RBF Kernel SVM** when a user blindly sets `gamma = 1e-6`?",
    "shortAnswer": "Gaussian bell radius expands vastly wider than dataset spread—rendering the kernel matrix nearly flat constant and collapsing separating power!",
    "explanation": "Use `gamma='scale'` default or grid search cleanly.",
    "hint": "Ultra-small `gamma` flattens SVM.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q13",
    "question": "Wait: if a user drops ALL columns with `Correlation < 0.25` to `y` upfront (`univariate screen`), what hidden Underfitting risk enters?",
    "shortAnswer": "Kills features whose signal comes strictly via **nonlinear interactions (`XOR`) or U-shaped dependence (`zero linear correlation!`)**!",
    "explanation": "Univariate linear filter misses XOR and quadratic effects cleanly!",
    "hint": "Linear filter misses nonlinear signal.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q14",
    "question": "In `Topic 7 Lab`, why did `X_clean_poly` with `lam = 25.0` still underfit sharply despite holding all quadratic `x1^2, x2^2` terms?",
    "shortAnswer": "Crushing L2 penalty (`25.0`) pinned quadratic coefficients down near zero, leaving the circle unseparated!",
    "explanation": "Good features still fail if penalty crushes weights.",
    "hint": "Right features crushed by huge `lam`.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q15",
    "question": "Does setting `K = 2` inside `KFold(2)` make a model seem more underfitted during evaluation than `K = 10`?",
    "shortAnswer": "Slightly yes—each fold only gets `50%` of training rows (`higher pessimistic bias`), whereas `K=10` trains each fold on `90%`!",
    "explanation": "Larger `K` (`5–10`) avoids training-starved validation.",
    "hint": "K=2 starves training fold size.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q16",
    "question": "Why does `Early Stopping (patience=1)` sometimes halt neural nets prematurely into Underfitting?",
    "shortAnswer": "One noisy validation batch uptick right at Epoch 3 halts training before the optimizer breaks past an initial plateau (`use patience=10..20!`).",
    "explanation": "Too impatient stopping starves convergence.",
    "hint": "Use generous `patience`.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q17",
    "question": "Compare **Data Quantity Shortage** (`N=25`) vs **Underfitting**: does tiny `N` cause Underfitting or Overfitting usually?",
    "shortAnswer": "More commonly **Overfitting** on flexible learners (`high variance`)—though if you force extreme `min_samples_leaf=20` onto `N=25` rows to stop overfitting, you immediately induce Underfitting!",
    "explanation": "Tiny N leaves tight squeeze between Bias & Variance.",
    "hint": "Too few rows squeeze capacity hard.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q18",
    "question": "Can **Extreme Class Noise (`40% random flipped labels`)** cause low accuracy (`~58%`) WITHOUT technically being fixable model Underfitting?",
    "shortAnswer": "YES—random label corruption drops the **Bayes Ceiling** itself down toward `60%`! Verify with a flexible GBDT baseline cleanly.",
    "explanation": "Irreducible ceiling drop != underfitting capacity bug.",
    "hint": "Bayes noise caps everyone.",
    "level": "Intermediate",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q19",
    "question": "What happens if an engineer mistakenly applies `abs(x)` or `ReLU` losing negative sign information when negative vs positive extremes predict opposite classes?",
    "shortAnswer": "Destructive preprocessing collapses two opposite signals on top of each other (`irreversible information destruction -> High Bias!`).",
    "explanation": "Inspect feature engineering domain semantics cleanly.",
    "hint": "Never destroy predictive sign.",
    "level": "Advanced",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q20",
    "question": "Why should you inspect **Residual Plots (`y - y_hat` vs `x`)** when diagnosing regression Underfitting?",
    "shortAnswer": "Clear curved U-shaped or wavy patterns left over inside residuals prove **systematic unmodeled signal (`High Bias`)** cleanly missed by your straight regression fit!",
    "explanation": "Healthy residuals look pure structureless static; curved residuals scream Underfitting!",
    "hint": "Curved residuals prove High Bias!",
    "level": "Advanced",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q21",
    "question": "If a tree-based model underfits tabular continuous curves (`diagonal boundary y > 2x1 + x2`), why does `max_depth=3` struggle compared to Logistic Regression?",
    "shortAnswer": "Axis-aligned CART must approximate a clean slanted diagonal boundary with chunky staircase steps unless depth grows or `2x1 + x2` linear combination is engineered!",
    "explanation": "Inductive bias mismatch causes staircase High Bias!",
    "hint": "Diagonal cuts hurt shallow axis trees.",
    "level": "Advanced",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q22",
    "question": "What warning sign shows up inside `coef_` weights during severe Ridge Over-Regularization (`alpha=10000`)?",
    "shortAnswer": "All standardized weights hover tiny near `0.0001`, reducing model virtually to flat intercept mean!",
    "explanation": "Verify weight magnitudes scaled sensibly (`~0.1..5.0`).",
    "hint": "Vanishing weights show over-penalty.",
    "level": "Advanced",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q23",
    "question": "Does lowering `k` in KNN from `50 -> 5` relieve Underfitting cleanly?",
    "shortAnswer": "Yes—reducing `k` tightens local neighborhoods so curves and pockets track real structure (`watch CV peak so you don't cross into Overfit at k=1!`).",
    "explanation": "Increases capacity smoothly.",
    "hint": "Smaller `k` captures sharper detail.",
    "level": "Advanced",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q24",
    "question": "Verify exact test to distinguish **Optimizer Under-Convergence** from **Wrong Hypothesis Shape**:",
    "shortAnswer": "Raise `max_iter=5000` (with `StandardScaler`) and check if **Training Loss drops cleanly** (`under-converged!`); if Training Loss already hit minimum plateau yet accuracy remains poor (`wrong shape/features!`).",
    "explanation": "Fastest 2-step root-cause split.",
    "hint": "Check if optimizer still wants to drop!",
    "level": "Advanced",
    "codeExample": "# Causes of Underfitting"
  },
  {
    "id": "ou-t7-q25",
    "question": "Core summary of Causes of Underfitting?",
    "shortAnswer": "Insufficient capacity, crushing penalties, missing/broken features, or stalled optimization preventing the learner from fitting genuine training signal.",
    "explanation": "Diagnose accurately before releasing brakes.",
    "hint": "Rigid + choked + starved + unconverged.",
    "level": "Advanced",
    "codeExample": "# Causes of Underfitting"
  }
];
