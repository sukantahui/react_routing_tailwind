export const questions = [
  {
    "id": "ou-t10-q1",
    "question": "Write the unified penalized objective function of Regularized Regression.",
    "shortAnswer": "`Minimize_w [ (1/N) Sum Loss(y_i, f(x_i; w))  +  lambda * R(w) ]`, excluding intercept `w_0`.",
    "explanation": "Balances empirical fit against coefficient magnitude.",
    "hint": "Data Loss + Penalty.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q2",
    "question": "Contrast L1 (`Lasso`) vs L2 (`Ridge`) penalty shapes and resulting weight behaviors.",
    "shortAnswer": "**L1** (`Sum |w_j|`, diamond boundary) forces weak noise weights to exact **`0.0` (`sparse`)**; **L2** (`Sum w_j^2`, smooth circle) shrinks weights smoothly small without usually reaching exact zero.",
    "explanation": "Choose L1 for sparse feature pruning, L2 for dense stability.",
    "hint": "Diamond zeroes; circle shrinks.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q3",
    "question": "Why MUST `StandardScaler()` run BEFORE L1/L2 penalties (`especially when inputs differ by 10,000x units`)?",
    "shortAnswer": "Unequal feature scales inflate/shrink corresponding raw slopes arbitrarily, causing `lambda` to tax Rupees vs Percentages grossly unequally!",
    "explanation": "Wrap cleanly inside `Pipeline([('scaler', StandardScaler()), ...])`.",
    "hint": "Normalize scales for fair tax.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q4",
    "question": "Should intercept / bias weight `w_0` EVER sit inside the L1/L2 shrinkage penalty?",
    "shortAnswer": "**No!** Regularizing intercept `w_0` drags predictions falsely toward origin `(0)` whenever `mean(y) != 0`.",
    "explanation": "Keep `w_0` unpenalized cleanly.",
    "hint": "Never tax intercept.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q5",
    "question": "Remember sklearn conventions: in `LogisticRegression(C=0.05)` vs `LogisticRegression(C=50)`, which applies **STRONGER** regularization?",
    "shortAnswer": "**`C = 0.05`**! Because `C = 1 / lambda`, smaller `C` yields stronger weight shrinkage (`less overfitting`).",
    "explanation": "Inverse convention opposite to `Ridge(alpha=...)`!",
    "hint": "Smaller `C` = stronger shrinkage.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q6",
    "question": "Explain why **L2 Ridge `(X^T X + lam I)^(-1)`** heals exact collinear duplicates (`SqFt` & `SqMeters`) where OLS crashes.",
    "shortAnswer": "Positive `lam` lifts zero eigenvalues cleanly strictly above zero (`lambda_min >= lam`), removing near-singular inversion instability!",
    "explanation": "Historical origin of Ridge Regression.",
    "hint": "Adds diagonal stability.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q7",
    "question": "In `Topic 10 Lab`, what happened to the 16 pure noise weights under L1 Lasso (`soft-thresholding`) vs L2 Ridge?",
    "shortAnswer": "Lasso snapped almost all 16 distractor noise coefficients strictly to **`0.0`** while keeping the 4 genuine weights nonzero; Ridge left all 20 mildly nonzero (`though damped`)!",
    "explanation": "Automated sparse model selection.",
    "hint": "Lasso zeroes dead distractors.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q8",
    "question": "What is **ElasticNet Regularization** (`l1_ratio = 0.5`)?",
    "shortAnswer": "Combines L1 (`sparsity`) + L2 (`group shrinkage`) smoothly: `alpha * (l1_ratio * ||w||_1 + 0.5*(1 - l1_ratio)*||w||_2^2)`—selecting active groups together cleanly!",
    "explanation": "Solves Lasso's flaw when two identical true genes tie (`Lasso picks one arbitrarily, ElasticNet keeps both evenly`).",
    "hint": "Best of L1 + L2 combined.",
    "level": "Basic",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q9",
    "question": "How does **Decision Tree Cost-Complexity Pruning (`ccp_alpha`)** express regularization cleanly?",
    "shortAnswer": "`R_alpha(T) = Impurity(T) + alpha * |T_leaves|`—directly taxing each terminal leaf node just like L0 parameter penalties!",
    "explanation": "Regularization extended natively to tree structures.",
    "hint": "Tax per terminal leaf.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q10",
    "question": "How should optimal regularization constant `lambda` (`alpha` or `C`) ALWAYS be chosen?",
    "shortAnswer": "Across a logarithmic grid (`1e-4 .. 1e+3`) evaluated strictly via Cross-Validation (`RidgeCV, LassoCV, GridSearchCV`)—never hardcoded blindly!",
    "explanation": "Optimal penalty varies widely by dataset SNR and feature scaling.",
    "hint": "Log-grid CV search.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q11",
    "question": "Explain the **Bayesian MAP** equivalence for Ridge vs Lasso simply.",
    "shortAnswer": "L2 Ridge equals MAP estimation under zero-mean **Gaussian priors** on weights; L1 Lasso equals sharper **Laplace (double-exponential) priors** peaking tightly at zero!",
    "explanation": "Connects optimization penalties directly to prior probabilistic beliefs.",
    "hint": "Gaussian = L2; Laplace = L1.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q12",
    "question": "In Deep Learning (`AdamW / SGD`), what is **Weight Decay** mathematically?",
    "shortAnswer": "Direct L2 shrinkage subtracted at every parameter update step (`w <- (1 - eta * wd) w - eta * grad`) keeping weights compact and boundaries smooth.",
    "explanation": "Standard neural regularizer alongside Dropout.",
    "hint": "Decays weights gently per step.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q13",
    "question": "If `lambda` increases steadily toward **infinity**, what happens to Training Error vs Test Error?",
    "shortAnswer": "Weights shrink completely toward `0.0` (`underfit constant baseline`), pushing Training Error high AND making Test Error U-shaped upward past the sweet spot!",
    "explanation": "Excess regularization induces High Bias Underfitting.",
    "hint": "Too huge `lam` kills true signal too.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q14",
    "question": "Does regularization alter **feature ordering** cleanly inside Decision Trees if applied incorrectly?",
    "shortAnswer": "Trees aren't penalized by weight norm `||w||` (`they don't have linear weights!`); use structural regularization (`max_depth, min_samples_leaf, max_leaf_nodes, ccp_alpha`).",
    "explanation": "Match regularizer syntax to model family.",
    "hint": "Use leaf/depth/alpha penalties in CART.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q15",
    "question": "When can **L1 Lasso** pick just 1 out of 3 nearly identical useful features randomly (`dropping the other 2 to 0.0`)?",
    "shortAnswer": "Under strong multicollinearity (`r > 0.98`), diamond corners give non-unique solutions along correlated edges; switch to **ElasticNet** to keep correlated groups smoothly together!",
    "explanation": "Know Lasso's collinear quirk!",
    "hint": "Collinear groups prefer ElasticNet.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q16",
    "question": "Can **Data Augmentation** and **Early Stopping** be considered implicit regularization?",
    "shortAnswer": "**Yes!** Early stopping implicitly bounds total weight norm traveled from origin (`mirroring L2 decay`), and augmentation restricts variance to invariant directions.",
    "explanation": "Modern broad view of implicit regularizers.",
    "hint": "Implicit path & invariance regularization.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q17",
    "question": "Why does `RidgeCV` run dramatically faster than looping 50 values of `alpha` inside slow manual `KFold`?",
    "shortAnswer": "`RidgeCV` uses efficient closed-form `SVD` or **GCV / PRESS hat-matrix shortcuts** to evaluate `50` alphas nearly in the cost of 1 matrix factorization!",
    "explanation": "Smart sklearn numerical trick when `X` fits cleanly in memory.",
    "hint": "SVD/hat shortcut inside `RidgeCV`.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q18",
    "question": "Suppose standardized Lasso coefficients drop to `0` (`intercept only`) at `alpha = 0.5`: why happened and what fix?",
    "shortAnswer": "`alpha = 0.5` exceeded max feature gradient correlation (`alpha_max = max(|X^T yc|) / N`)—sweep smaller log steps down `[1e-4, 1e-3, 1e-2, 0.05]` via `LassoCV`!",
    "explanation": "Every standardized dataset has an exact finite `alpha_max` zeroing threshold!",
    "hint": "Sweep down below `alpha_max`.",
    "level": "Intermediate",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q19",
    "question": "How does **L2 regularization** affect training speed / convergence in Gradient Descent / Logistic Regression?",
    "shortAnswer": "Actually **improves conditioning & convergence speed** by making the Hessian strictly strongly convex (`eigenvalues >= lam`) cleanly!",
    "explanation": "Faster, unique global minimum too!",
    "hint": "Strict convexity accelerates GD.",
    "level": "Advanced",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q20",
    "question": "Notice: does **Dropout** scale activations during Test inference (`model.eval()`) vs Train?",
    "shortAnswer": "Inverted Dropout multiplies surviving weights/activations by `1 / (1 - p)` during training so inference at test time uses clean `p=0` identity expectation with zero runtime scaling needed!",
    "explanation": "Maintains expected activation magnitude consistently.",
    "hint": "Expected sum stays invariant.",
    "level": "Advanced",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q21",
    "question": "Can you regularize strictly *different* feature groups cleanly inside `sklearn` (`e.g. penalize noisy text terms harder than core FICO`)?",
    "shortAnswer": "In standard `Ridge` no single per-feature `alpha` exists (`though scaling column weights cleanly scales relative L2 penalty inversely!`); higher multiplier scale = lighter tax!",
    "explanation": "Weighting standardized features mimics feature-specific penalty.",
    "hint": "Scale encodes relative penalty.",
    "level": "Advanced",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q22",
    "question": "Look at `Topic 10 Lab`: why didn't L1 Lasso shrink the **4 active genuine weights** completely without slight bias (`e.g. 3.2 -> 2.9`)?",
    "shortAnswer": "Because uniform L1 tax `lam` subtracts `lam` even from huge real signals (`Lasso shrinkage bias`), motivating `Refit-OLS on Lasso-selected subset` or `ElasticNet` cleanly!",
    "explanation": "Classic Lasso bias tradeoff (`though Test RMSE still wins nicely!`).",
    "hint": "Uniform tax trims top signals slightly.",
    "level": "Advanced",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q23",
    "question": "What regularization parameter in `HistGradientBoostingClassifier` matches `Ridge L2` cleanly directly inside leaf value estimation?",
    "shortAnswer": "`l2_regularization` (`shrinks each tree leaf's Newton step output cleanly toward zero!`).",
    "explanation": "Both XGBoost (`reg_lambda`) and HistGB (`l2_regularization`) penalize leaf weights directly!",
    "hint": "`l2_regularization` on boosted leaves.",
    "level": "Advanced",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q24",
    "question": "Verify exact test showing whether regularization actually **helped** your pipeline:",
    "shortAnswer": "`Validation / CV Score` increased AND `(Train - CV)` optimism gap tightened cleanly without dropping below prior baseline!",
    "explanation": "Verify with unseen CV metrics every single time.",
    "hint": "Higher CV + narrower gap.",
    "level": "Advanced",
    "codeExample": "# Regularization (Basic Idea)"
  },
  {
    "id": "ou-t10-q25",
    "question": "Single core sentence summarizing Regularization?",
    "shortAnswer": "Add an explicit complexity penalty (`L2`, `L1`, `ccp_alpha`, `Dropout`) scaled fairly via CV so weights earn their keep only through real predictive power.",
    "explanation": "Universal defense against noise memorization.",
    "hint": "Tax complexity cleanly.",
    "level": "Advanced",
    "codeExample": "# Regularization (Basic Idea)"
  }
];
