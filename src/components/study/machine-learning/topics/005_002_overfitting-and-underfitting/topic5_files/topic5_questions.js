export const questions = [
  {
    "id": "ou-t5-q1",
    "question": "Write the three-term MSE Bias–Variance equation clearly.",
    "shortAnswer": "`Expected Test MSE(x) = Bias[f_hat(x)]^2 + Variance[f_hat(x)] + sigma^2`.",
    "explanation": "Governs every supervised regression & smooth prediction task.",
    "hint": "Bias² + Var + Noise.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q2",
    "question": "Define statistical **Bias** of an estimator cleanly.",
    "shortAnswer": "`E_D[f_hat(x)] - f(x)`: systematic gap between the average hypothesis across random training draws and true target function `f(x)`.",
    "explanation": "Measures whether the model family has adequate representational flexibility.",
    "hint": "Average prediction minus truth.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q3",
    "question": "Define estimator **Variance** cleanly.",
    "shortAnswer": "`E_D[(f_hat(x) - E_D[f_hat(x)])^2]`: how widely individual fitted models bounce around their mean when training samples vary.",
    "explanation": "High variance means excessive sensitivity to training quirks.",
    "hint": "Scatter across training sets.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q4",
    "question": "In the Bullseye target analogy, what visual shot pattern illustrates **High Bias + Low Variance**?",
    "shortAnswer": "Tight compact group of darts clustered consistently far off-center (`rigidly missing the bullseye!`).",
    "explanation": "Consistent error = high bias, low scatter.",
    "hint": "Tight cluster, wrong spot.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q5",
    "question": "In the Bullseye target analogy, what illustrates **Low Bias + High Variance**?",
    "shortAnswer": "Darts scattered widely all around the board whose geometric centroid lands near the bullseye (`unregularized flexible overfit!`).",
    "explanation": "Zero systematic offset on average, yet wildly unreliable individually.",
    "hint": "Centered average, huge scatter.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q6",
    "question": "Why does `Bias²` shrink while `Variance` grows as we sweep Polynomial Degree `1 -> 9` in Topic 5 Lab?",
    "shortAnswer": "More parameters bend smoothly around true sine curves (`Bias² -> 0`), yet gain freedom to chase each dataset's noise jitter (`Variance explodes!`).",
    "explanation": "Core U-curve mechanics revealed explicitly.",
    "hint": "Flex kills bias, feeds variance.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q7",
    "question": "How does `Random Forest` achieve LOW Bias AND LOW Variance simultaneously?",
    "shortAnswer": "Trains deep flexible trees (`low Bias`) on bootstrap draws and averages decorrelated predictions (`canceling noise Variance`!).",
    "explanation": "Power of parallel bagging + `max_features='sqrt'`.",
    "hint": "Deep + average = low Var.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q8",
    "question": "Wait: why does `max_features='sqrt'` matter inside `RandomForestClassifier` variance reduction?",
    "shortAnswer": "Prevents one dominant split variable from making all 200 trees nearly identical (`correlation rho -> 1`); decorrelating trees makes averaging shrink variance dramatically!",
    "explanation": "Recall `Var_mean = rho * sigma^2 + (1-rho)/B * sigma^2`!",
    "hint": "Decorrelated trees shrink `rho`.",
    "level": "Basic",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q9",
    "question": "How does **Gradient Boosting** differ from Bagging in Bias vs Variance attack?",
    "shortAnswer": "Boosting fits sequential shallow weak learners (`high bias initially`) onto negative residual errors, **systematically driving Bias down** (`requiring slow learning rate / early stopping to watch Variance`).",
    "explanation": "Complementary dual to Bagging.",
    "hint": "Sequential residual subtraction cuts Bias.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q10",
    "question": "Can **more training samples `N`** reduce `Variance`? Can it reduce `Bias`?",
    "shortAnswer": "Reduces **Variance** cleanly (`~O(1/N)`), yet leaves structural **Bias** (`straight line fitting sine wave`) virtually untouched!",
    "explanation": "Decisive rule guiding dataset expansion budgets.",
    "hint": "Fixes Variance, not Bias.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q11",
    "question": "What happens to `Irreducible Noise sigma^2` if you train a billion-parameter neural network on infinite rows?",
    "shortAnswer": "Remains completely unchanged (`sets absolute Bayes error floor`) unless missing informative sensors/features are measured!",
    "explanation": "Unobserved randomness cannot be engineered away cleanly.",
    "hint": "Never hits zero if noisy.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q12",
    "question": "How does Ridge L2 regularization affect `Bias²` and `Variance` mathematically?",
    "shortAnswer": "Introduces controlled small shrinkage **Bias** in exchange for massive **Variance** suppression on collinear/noisy predictors.",
    "explanation": "Net sum `Bias² + Var` drops substantially at tuned `alpha`.",
    "hint": "Trade tiny Bias for huge Var win.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q13",
    "question": "If `k` drops from `30` to `1` in KNN regression (`y_true + noise`), how do Bias & Variance shift?",
    "shortAnswer": "Bias shrinks (`looks super locally`), while **Variance skyrockets** (`single noisy neighbor dictates prediction directly` -> `Var ≈ sigma^2`!).",
    "explanation": "For `k`-NN, `Variance_noise ≈ sigma^2 / k`!",
    "hint": "`sigma^2 / k` neighbor variance!",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q14",
    "question": "Write approximate Bias/Variance of `k`-Nearest Neighbors clearly:",
    "shortAnswer": "Lower `k` -> Lower Bias, Variance scales roughly `sigma^2 / k`; Higher `k` -> Smoother (`Lower Variance`), Higher Bias across local curves!",
    "explanation": "Crystal clear inverse complexity scaling.",
    "hint": "Noise averaged by `1/k`.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q15",
    "question": "Does Zero-1 Classification loss obey an identical clean additive `Bias^2 + Var` sum (`Domingos / Kohavi-Wolpert`)?",
    "shortAnswer": "Conceptually parallel though non-additive: on thresholded `0/1` classes, **high variance near `0.5` boundaries can actually sometimes flip wrong biased predictions right (`reducing 0-1 error!`!)**—yet overall intuition holds identically!",
    "explanation": "Classic theoretical nuance (`Domingos 2000`).",
    "hint": "Classification flips near 0.5 boundary.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q16",
    "question": "Look at `Topic 5 Lab`: why did `Degree 3` achieve minimum `Total MSE` (`~0.10`) despite slightly non-zero Bias (`vs Deg 9 Bias`)?",
    "shortAnswer": "`Degree 3` dropped Bias low enough without crossing into `Degree 7–9`'s explosive Variance spike!",
    "explanation": "Balance beats minimizing either piece alone.",
    "hint": "Total sum minimizes at `Deg 3`.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q17",
    "question": "Which diagnostic number inside `StratifiedKFold(5)` hints strongly at **Estimator Variance**?",
    "shortAnswer": "Fold-to-fold Standard Deviation (`± Std`) paired with `(Train_Score - Val_Score)` optimism gap!",
    "explanation": "Erratic shifts across subsets quantify sample sensitivity directly.",
    "hint": "Fold std tracks variance.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q18",
    "question": "How can **Outlier Clipping / Winsorization** lower OLS Regression Variance?",
    "shortAnswer": "Prevents 1–2 extreme leverage points (`10x` typos) from yanking linear slopes drastically across resampled training splits!",
    "explanation": "High leverage points blow up linear variance.",
    "hint": "Tames extreme leverage swings.",
    "level": "Intermediate",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q19",
    "question": "Why does `Feature Selection` (`removing 15 dead random columns`) lower Variance without raising Bias?",
    "shortAnswer": "Dead noise variables contribute ZERO true predictive signal (`zero bias added when dropped!`) while deleting `15` noise degrees of freedom!",
    "explanation": "Best kind of Variance drop (`zero bias cost!`).",
    "hint": "Free variance cut!",
    "level": "Advanced",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q20",
    "question": "Compare High-Bias Linear Regression vs High-Variance Deep CART Tree under **Ensembling (`Bagging`)**: why does Bagging barely help Linear Regression?",
    "shortAnswer": "Linear Regression already has VERY LOW Variance (`averaging 100 similar straight lines produces almost the exact same line!`); Bagging shines strictly on unstable **high-variance** base learners like deep trees!",
    "explanation": "Famous distinction explaining why Random Forests bag Trees, never OLS!",
    "hint": "Bagging needs unstable base models.",
    "level": "Advanced",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q21",
    "question": "What happens if you increase `Dropout` in Neural Networks from `0.0` to `0.5`?",
    "shortAnswer": "Randomly masking activations prevents weight co-adaptation, **cutting Variance** while gently **increasing Bias** if pushed too far!",
    "explanation": "Stochastic approximate ensemble inside one net.",
    "hint": "Prevents neuron co-adaptation.",
    "level": "Advanced",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q22",
    "question": "Why didn't collecting 10,000 duplicate identical copies of the SAME 50 rows reduce Variance?",
    "shortAnswer": "Duplicates carry zero new independent statistical realizations—noise patterns inside the original 50 rows simply multiply 200x in weight (`zero variance reduction!`).",
    "explanation": "Effective `N` stays 50!",
    "hint": "Need *fresh* independent rows.",
    "level": "Advanced",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q23",
    "question": "Can Early Stopping in SGD be viewed cleanly through Bias-Variance dynamics?",
    "shortAnswer": "YES—epoch 0 starts at high Bias / zero Variance (`origin`), gradually trading Bias -> Variance with every gradient step until validation stops you cleanly at the valley!",
    "explanation": "Time path sweeps Bias -> Variance continuously.",
    "hint": "Epoch sweeps Bias -> Variance.",
    "level": "Advanced",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q24",
    "question": "Spot the quadrant: `Train = 64%, Test = 63%` across 5 seeds with tiny `± 0.6%` Std.",
    "shortAnswer": "**High Bias + Low Variance (`Underfitting`)**!",
    "explanation": "Stiff and consistently low.",
    "hint": "Off-center tight cluster.",
    "level": "Advanced",
    "codeExample": "# Bias & Variance"
  },
  {
    "id": "ou-t5-q25",
    "question": "Core Bias-Variance summary?",
    "shortAnswer": "Reduce **Bias** with richer structure/features/boosting; reduce **Variance** with penalties/pruning/bagging/fresh rows—never fight σ² past Bayes limit!",
    "explanation": "Master compass of ML model building.",
    "hint": "Target Total Error = Bias² + Var + σ².",
    "level": "Advanced",
    "codeExample": "# Bias & Variance"
  }
];
