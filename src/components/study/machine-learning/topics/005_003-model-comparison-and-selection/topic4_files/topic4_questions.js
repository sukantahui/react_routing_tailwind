export const questions = [
  {
    "id": "mc-t4-q1",
    "question": "Why display **RMSE, MAE, and R² together** when benchmarking Regression models?",
    "shortAnswer": "`RMSE` highlights rare extreme outlier misses (`quadratic penalty`); `MAE` measures median everyday miss in units; `R²` benchmarks variance reduction above `Dummy Mean`.",
    "explanation": "No single scalar reveals both median accuracy and outlier vulnerability.",
    "hint": "Median + tail + baseline lift.",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q2",
    "question": "Compare how **Linear/Ridge** vs **CART Regression Tree** predict values outside `[min(X_train), max(X_train)]`!",
    "shortAnswer": "Linear/Ridge **extrapolates continuous slopes cleanly** past training bounds; CART Trees **clamp flat** identically at their outermost training leaf mean!",
    "explanation": "Critical limitation whenever forecasting trending/growing ranges.",
    "hint": "Trees clamp strictly flat!",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q3",
    "question": "What geometric shape does a standalone **Regression Tree** produce vs **Polynomial Degree-2 Ridge** (`Topic 4 Lab`)?",
    "shortAnswer": "Regression Trees draw horizontal staircase flat plateaus (`discrete jumps`), whereas Poly-2 Ridge fits smooth continuous quadratic parabolas matching smooth physical curves accurately!",
    "explanation": "Staircase step approximation vs smooth calculus curves.",
    "hint": "Staircase boxes vs smooth curve.",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q4",
    "question": "Look at `Topic 4 Lab` (`Interior` vs `Extrap [10.5..13.0]`): why did `Reg Tree` score ~`4.8` interior RMSE yet explode `> 40` RMSE past `x > 10`?",
    "shortAnswer": "For `x > 10`, true quadratic target jumped past `120–160` while the Tree capped permanently at its `~90` top training leaf mean!",
    "explanation": "Proves visually why trees fail upward trend extrapolation cleanly.",
    "hint": "Top leaf caps maximum prediction.",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q5",
    "question": "How do **Random Forest / Gradient Boosting Regressors** solve CART's coarse staircase steps cleanly?",
    "shortAnswer": "Averaging/summing hundreds of differently positioned threshold splits smooths jagged single-tree steps into very fine quasi-continuous surfaces (`while still clamping past extreme range edges!`).",
    "explanation": "Great interior interpolation; still check trend extrapolation.",
    "hint": "Many offset steps smooth surfaces.",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q6",
    "question": "If a continuous target (`Housing Prices Rs 15L–15Cr`) exhibits fanning **Heteroscedasticity**, what preprocessing fixes linear models cleanly?",
    "shortAnswer": "`TransformedTargetRegressor(regressor=RidgeCV(), func=np.log1p, inverse_func=np.expm1)` inside CV `Pipeline`!",
    "explanation": "Stabilizes multiplicative variance & ensures leak-free comparison in exact Rupee RMSE.",
    "hint": "Log-transform inside wrapper.",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q7",
    "question": "State the **Jensen Bias** nuance when exponentiating predicted `log(y)` averages (`exp(mu)`) back into raw prices:",
    "shortAnswer": "`exp(E[log y])` estimates **conditional median** cleanly (`strong for MAE!`), slightly underestimating conditional mean (`needed for summing total portfolio budgets`) by `exp(0.5 * var_residual)`!",
    "explanation": "Subtle crucial nuance in insurance/revenue forecasting.",
    "hint": "`exp(mean_log)` = median, not mean.",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q8",
    "question": "Why avoid evaluating **Model A (`logged RMSE = 0.19`)** beside **Model B (`Rupee RMSE = ₹2,50,000`)** directly?",
    "shortAnswer": "Different target mathematical units! Always apply `expm1` onto Model A's predictions FIRST so BOTH candidates get evaluated in exact Rupees.",
    "explanation": "Apples-to-apples metric alignment.",
    "hint": "Convert back to same natural units.",
    "level": "Basic",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q9",
    "question": "When can **`Adjusted R²`** safely replace Cross-Validation vs when does it FAIL cleanly?",
    "shortAnswer": "`Adjusted R²` adjusts degrees of freedom strictly inside linear Gaussian OLS; for **Ridge, Lasso, Trees, RF, or SVR**, exact `df` breaks cleanly—always use **5-Fold CV `RMSE / MAE`**!",
    "explanation": "CV works accurately across every regression family.",
    "hint": "Prefer CV RMSE over Adjusted R².",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q10",
    "question": "How do **OOF Residual Plots (`e_i = y_i - ŷ_i` vs `ŷ_i`)** guide regression model upgrading?",
    "shortAnswer": "Curved smile/U patterns in OLS residuals signal missed `x^2` or tree interactions (`High Bias`); tight horizontal cloud proves clean model capture!",
    "explanation": "Fastest visual check of regression model adequacy.",
    "hint": "Smile residual = missed curvature.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q11",
    "question": "What happens to `Test RMSE` vs `Test MAE` on `100` homes if 2 homes accidentally had extra zero typos (`Rs 40Cr instead of Rs 4Cr`)?",
    "shortAnswer": "`MAE` rises modestly by `~36L/100 = +0.36L`, whereas `RMSE` explodes exponentially (`(360L)^2`) cleanly exposing those two typos!",
    "explanation": "Comparing `RMSE / MAE` ratio warns of extreme outliers immediately (`~1.25 for Gaussian; >>2.0 means heavy outliers!`).",
    "hint": "`RMSE / MAE >> 1.5` warns of spikes.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q12",
    "question": "Compare **`HuberRegressor`** vs **`OLS LinearRegression`** on noisy sensor telemetry.",
    "shortAnswer": "Huber uses quadratic MSE loss on small clean errors (`smooth near zero`) and linear L1 MAE loss past threshold `epsilon`—resisting wild outliers cleanly!",
    "explanation": "Robust parametric alternative when sensor spikes occur.",
    "hint": "MSE core + MAE outlier tails.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q13",
    "question": "Can **Quantile Regression (`GradientBoostingRegressor(loss='quantile', alpha=0.90)`)** compare cleanly using `RMSE`?",
    "shortAnswer": "No! Quantile regressors optimize **Pinball Loss** targeting the 90th percentile (`e.g. worst-case delivery time SLA`)—evaluate using Pinball Loss or empirical coverage % (`~90% <= pred`)!",
    "explanation": "Match evaluation score to conditional target statistic (`mean vs median vs quantile`).",
    "hint": "Pinball loss for percentiles.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q14",
    "question": "Why check **`min(y_pred) >= 0`** on non-negative physical quantities (`Demand, Rainfall, WaitingTime`) when comparing OLS vs Trees?",
    "shortAnswer": "Unconstrained Linear/Poly extrapolation frequently predicts embarrassing **negative rainfall or `-5` patients** near zero unless `log1p(y)` or non-negative tree/Poisson loss bounds outputs cleanly >= 0!",
    "explanation": "Physical domain bounds check during model comparison.",
    "hint": "Verify non-negative predictions.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q15",
    "question": "When does **Polynomial Degree-2 (`or 3`) + Ridge** beat **Polynomial OLS (`lam=0`)** decisively?",
    "shortAnswer": "Whenever polynomial powers create strong collinearity (`x, x^2, x^3` correlate strongly) or sparse edge regions—Ridge tames tail explosions smoothly!",
    "explanation": "Never use PolynomialFeatures cleanly without scaling + regularization.",
    "hint": "Poly always pairs with Ridge.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q16",
    "question": "If `DummyRegressor(median)` beats `DummyRegressor(mean)` cleanly on **`CV MAE`**, why is that expected mathematically?",
    "shortAnswer": "The median strictly minimizes `Sum |y_i - c|` (`L1` objective), whereas the mean minimizes `Sum (y_i - c)^2` (`L2` objective).",
    "explanation": "Match Dummy baseline choice to target loss function (`median` -> MAE, `mean` -> RMSE).",
    "hint": "Median minimizes L1 MAE.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q17",
    "question": "How does `SVR(kernel='rbf', epsilon=0.1)` compare against Ridge on nonlinear medium-sized continuous tables (`N=500–5,000`)?",
    "shortAnswer": "Smoothly captures curved nonlinear manifolds inside an `epsilon`-insensitive tube (`robust to small noise`), requiring **`StandardScaler()`** + `C, gamma` CV tuning!",
    "explanation": "Strong smooth nonlinear alternative when `N` stays moderate.",
    "hint": "Smooth curves + needs scaling.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q18",
    "question": "What causes **`Negative Test R²`** (`e.g. R² = -0.25`) cleanly in a regression model comparison?",
    "shortAnswer": "Model predictions miss Test values worse than simply predicting constant `mean(y_train)`—caused by severe overfitting, extreme outlier extrapolation, or target-scaling mismatch!",
    "explanation": "Instant alarm signaling catastrophic generalization failure.",
    "hint": "Worse than constant baseline.",
    "level": "Intermediate",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q19",
    "question": "Why should **Predicting `0`-Centered Deltas / Residuals over Simple Trend Baseline** (`y_hat = Baseline_Trend + GBDT_Residual`) fix Tree Extrapolation cleanly?",
    "shortAnswer": "Lets Linear/Exponential trend extrapolate upward macro trajectory seamlessly while Trees model bounded local seasonal/feature bumps safely!",
    "explanation": "Hybrid trend+tree recipe heavily used in forecasting!",
    "hint": "Linear macro trend + Tree residuals.",
    "level": "Advanced",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q20",
    "question": "On small clean `N=80` chemical calibration regressions, why do simple `Linear/Poly-2 Ridge` estimators routinely beat `RandomForest(100)`?",
    "shortAnswer": "`RandomForest` splits small datasets into coarse 8–10 point averages losing smooth precision (`steppy bias`), whereas `Ridge` shares slope information cleanly across all 80 observations!",
    "explanation": "Smooth low-N data favors parametric curves.",
    "hint": "Low N smooth curves favor Ridge.",
    "level": "Advanced",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q21",
    "question": "Spot which metric gives exact unit scale matching target `y` (`Rupees, Minutes, °C`): `MSE` or `RMSE`?",
    "shortAnswer": "**`RMSE`** (`sqrt(MSE)`) restores exact physical target units rather than squared units.",
    "explanation": "Clearer communication with domain stakeholders.",
    "hint": "Square root restores physical units.",
    "level": "Advanced",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q22",
    "question": "Should **K-Fold CV `shuffle=True`** run on daily temperature regression if dates correlate day-by-day?",
    "shortAnswer": "**NO!** Autocorrelated time-series demands **`TimeSeriesSplit`** (`train past -> evaluate future`)—never random `KFold(shuffle=True)`!",
    "explanation": "Prevents neighboring day look-ahead cheating.",
    "hint": "Respect temporal order.",
    "level": "Advanced",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q23",
    "question": "Wait: how do **Prediction Intervals (`Conformal Prediction / Quantile RF`)** elevate Regression comparisons?",
    "shortAnswer": "Instead of comparing strictly single point guesses (`₹52L`), comparing **90% interval width + coverage** (`e.g. ₹47L–₹57L captures 90%`) exposes uncertainty honesty!",
    "explanation": "High-stakes lending/pricing loves reliable confidence bounds.",
    "hint": "Evaluate interval calibration too.",
    "level": "Advanced",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q24",
    "question": "If `Poly-2 Ridge` (`RMSE 3.1`) ties `RandomForest` (`RMSE 3.0`) on CV, why check **`Inference Time & Interpretability`**?",
    "shortAnswer": "`Poly-2 Ridge` executes in `0.005ms` via a 6-weight formula usable inside Excel/SQL vs shipping a heavy 50MB pickled tree forest!",
    "explanation": "Practical engineering tie-break.",
    "hint": "6 weights beat 50MB if tied.",
    "level": "Advanced",
    "codeExample": "# Comparing Regression Models"
  },
  {
    "id": "mc-t4-q25",
    "question": "Core summary for Comparing Regression Models?",
    "shortAnswer": "Compare Dummy -> Ridge -> Poly-Ridge -> CART/Ensemble on identical CV splits reporting **RMSE, MAE, R²**, verify **Extrapolation & Residuals**, and match target transforms back to original units!",
    "explanation": "Disciplined continuous model evaluation.",
    "hint": "Triad metrics + residuals + bounds check.",
    "level": "Advanced",
    "codeExample": "# Comparing Regression Models"
  }
];
