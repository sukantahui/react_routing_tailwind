export const questions = [
  {
    "id": "mv-t1-q1",
    "question": "Define generalization cleanly in supervised ML.",
    "shortAnswer": "A fitted model's capability to predict unseen out-of-sample examples drawn from the true underlying distribution accurately.",
    "explanation": "Distinguishes ML from database lookup.",
    "hint": "Seen data -> new data.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q2",
    "question": "State the three additive terms in Bias-Variance error decomposition.",
    "shortAnswer": "Squared Bias + Variance + Irreducible Noise (`sigma^2`).",
    "explanation": "Explains the U-shaped validation error curve.",
    "hint": "Bias^2 + Var + Noise.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q3",
    "question": "Define High Bias (`Underfitting`) in terms of model flexibility.",
    "shortAnswer": "Systematically missing true structural signal because the hypothesis class is overly rigid or restricted.",
    "explanation": "Leads to weak Train AND weak Test metrics.",
    "hint": "Too simplistic.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q4",
    "question": "Define High Variance (`Overfitting`).",
    "shortAnswer": "Excess sensitivity to random sample noise causing wildly shifting models across training sets and poor unseen generalization.",
    "explanation": "Low training error, high test error.",
    "hint": "Fits accidental noise.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q5",
    "question": "Why does `Degree=9` polynomial regression often generalize worse than `Degree=3` on `N=20` noisy points?",
    "shortAnswer": "10 parameters have nearly enough degrees of freedom to oscillate wildly between observed noisy samples.",
    "explanation": "Severe Runge/noise oscillation between training anchors.",
    "hint": "Excess degrees of freedom.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q6",
    "question": "What is Irreducible Error (`Bayes Error Rate`)?",
    "shortAnswer": "Inherent stochastic noise (`sigma^2`) present in labels or unobserved causes that zero models can beat on current features.",
    "explanation": "Can only drop by measuring richer input signals.",
    "hint": "True floor limit.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q7",
    "question": "How does L2 Ridge shrinkage (`alpha * ||w||^2`) usually move Bias and Variance?",
    "shortAnswer": "Slightly raises Bias by pulling coefficients inward while sharply cutting Variance, often improving overall generalization!",
    "explanation": "Controlled bias trade for large variance savings.",
    "hint": "Small bias gain, huge variance drop.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q8",
    "question": "If a tree scores 68% Train / 67% Validation, will collecting 3x more data alone fix its generalization?",
    "shortAnswer": "Probably not—convergence at 68% signals High Bias needing deeper splits (`max_depth`) or better features.",
    "explanation": "Data cures variance, capacity/features cure bias.",
    "hint": "Can't scale out of underfitting.",
    "level": "Basic",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q9",
    "question": "If a tree scores 99.5% Train / 71% Validation, why can 4x more training rows help?",
    "shortAnswer": "High sample count makes transient coincidental noise patterns harder to isolate in tiny leaves, shrinking Variance cleanly!",
    "explanation": "Larger N reduces overfitting variance.",
    "hint": "Data tames high variance.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q10",
    "question": "Explain Occam's Razor as applied to ML validation.",
    "shortAnswer": "Prefer the simpler hypothesis among models attaining statistically comparable unseen validation metrics.",
    "explanation": "Lower complexity yields narrower generalization gaps.",
    "hint": "Simpler wins ties.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q11",
    "question": "What is Inductive Bias in generalization theory?",
    "shortAnswer": "Built-in structural preferences of an algorithm (`smooth hyperplanes vs axis boxes`) determining how it interpolates unseen regions.",
    "explanation": "Required mathematically—no learner generalizes without inductive bias ('No Free Lunch').",
    "hint": "Algorithm's structural worldview.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q12",
    "question": "Can deep neural networks exhibit 'Double Descent' generalization?",
    "shortAnswer": "Yes—past the interpolation threshold (`params >> N`), explicit/implicit norm bias can lower test error smoothly in heavily overparameterized regimes.",
    "explanation": "Modern nuance beyond classic U-curve.",
    "hint": "Post-interpolation smoothness.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q13",
    "question": "What happens to generalization when training rows come strictly from Summer while testing spans Winter?",
    "shortAnswer": "Covariate / seasonal distribution shift degrades generalization regardless of clean CV inside Summer data!",
    "explanation": "Assumes identical distribution (`i.i.d.`).",
    "hint": "Distribution shift risk.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q14",
    "question": "How does Bagging (`Random Forest`) improve generalization over one CART tree?",
    "shortAnswer": "Averages many bootstrap trees so random sample noise cancels out (`cuts Variance deeply`) without raising Bias!",
    "explanation": "Variance reduction via averaging.",
    "hint": "Averaging reduces variance.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q15",
    "question": "Why does `StandardScaler` on numeric features improve KNN generalization?",
    "shortAnswer": "Prevents high-magnitude features (`Income = 80,000`) from drowning lower-magnitude features (`Age = 32`) inside Euclidean distances.",
    "explanation": "Balances metric geometry fairly.",
    "hint": "Fair distance scales.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q16",
    "question": "What characterizes the 'Generalization Sweet Spot' visually on Complexity curves?",
    "shortAnswer": "Complexity level right where Validation/CV error hits its global minimum before diverging upward from Training error.",
    "explanation": "Optimal trade between Bias and Variance.",
    "hint": "Bottom of Val error U-curve.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q17",
    "question": "Why is `Memorization` NOT equal to `Learning` in ML?",
    "shortAnswer": "Memorization works solely for exact prior instances; learning abstracts transferable decision boundaries to novel inputs.",
    "explanation": "Core thesis of generalization theory.",
    "hint": "Abstract patterns, not rows.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q18",
    "question": "How can label noise (`15% corrupted labels`) warp an unconstrained model's generalization?",
    "shortAnswer": "Unregularized trees/splines warp decision boundaries around wrong flipped points, poisoning predictions for clean neighbors!",
    "explanation": "Noise resistance demands regularization.",
    "hint": "Don't chase wrong labels.",
    "level": "Intermediate",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q19",
    "question": "Why do irrelevant noise features degrade generalization in unregularized models?",
    "shortAnswer": "Spurious chance correlations allow extra dimensions to split or tilt boundaries slightly, inflating estimation variance.",
    "explanation": "Curse of irrelevant dimensionality.",
    "hint": "Prune dead features.",
    "level": "Advanced",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q20",
    "question": "Compare interpolation vs extrapolation risk in generalization.",
    "shortAnswer": "Even overfit models look decent right beside dense training interiors (`interpolation`), yet diverge badly outside observed feature ranges (`extrapolation`).",
    "explanation": "Test coverage extremes carefully.",
    "hint": "Boundary extremes break first.",
    "level": "Advanced",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q21",
    "question": "Which scikit-learn diagnostic visually contrasts sample count `N` vs Generalization gap?",
    "shortAnswer": "`learning_curve(estimator, X, y, cv=5)`.",
    "explanation": "Distinguishes Bias (`flat ceiling`) from Variance (`open gap shrinking as N grows`).",
    "hint": "`learning_curve` plot.",
    "level": "Advanced",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q22",
    "question": "How does early stopping in Gradient Boosting / Neural Nets act on generalization?",
    "shortAnswer": "Halts optimization iterations right when Validation loss stops dropping, preventing late overfitting iterations.",
    "explanation": "Implicit complexity regularization over epochs.",
    "hint": "Stop before val climbs.",
    "level": "Advanced",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q23",
    "question": "Does zero generalization gap (`Train 55% = Test 55%`) always mean good generalization?",
    "shortAnswer": "No! Consistent terrible predictions across both sets represent severe underfitting / useless model.",
    "explanation": "Require BOTH high validation score AND tight gap.",
    "hint": "Parity isn't sufficient alone.",
    "level": "Advanced",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q24",
    "question": "What is Out-of-Distribution (OOD) generalization failure?",
    "shortAnswer": "Degradation when real inputs arrive from domains/populations unseen during training.",
    "explanation": "Evaluate on chronologically or geographically shifted holdouts.",
    "hint": "New domains stress models.",
    "level": "Advanced",
    "codeExample": "# Generalization"
  },
  {
    "id": "mv-t1-q25",
    "question": "Core summary of ML Generalization?",
    "shortAnswer": "Optimize unseen out-of-sample error by controlling model capacity to match true signal while ignoring transient training noise.",
    "explanation": "Foundation of predictive ML engineering.",
    "hint": "Signal stays, noise ignored.",
    "level": "Advanced",
    "codeExample": "# Generalization"
  }
];
