/**
 * Topic 4: Likelihood
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t4-q1",
    "question": "Differentiate P(x|C) (Likelihood) from P(C|x) (Posterior) clearly.",
    "shortAnswer": "Likelihood fixes Class C and asks probability of feature x; Posterior fixes observed x and asks probability of Class C.",
    "explanation": "Data generation vs label inference.",
    "hint": "Read direction relative to `|`!",
    "level": "Basic",
    "codeExample": "# Fit calculates P(x|C); Predict computes P(C|x)"
  },
  {
    "id": "nb-t4-q2",
    "question": "Write the Gaussian Naive Bayes probability density function.",
    "shortAnswer": "(1 / √(2πσ²)) · exp( −(x − μ)² / (2σ²) ).",
    "explanation": "Evaluated separately using class-specific mean μ_k and variance σ²_k.",
    "hint": "Standard Normal bell curve scaled by class stats.",
    "level": "Basic",
    "codeExample": "(1/math.sqrt(2*math.pi*var)) * math.exp(-((x-mean)**2)/(2*var))"
  },
  {
    "id": "nb-t4-q3",
    "question": "Can a Gaussian PDF likelihood exceed 1.0?",
    "shortAnswer": "Yes! Density is NOT probability; when σ is tiny (< 0.398), peak height exceeds 1 while total area integral remains 1.0.",
    "explanation": "Normalized Bayes posteriors stay strictly <= 1.0.",
    "hint": "Density at a point vs area!",
    "level": "Intermediate",
    "codeExample": "gaussian_pdf(0, 0, 0.01) # ≈ 3.989 > 1.0!"
  },
  {
    "id": "nb-t4-q4",
    "question": "Why does `MultinomialNB` reject negative numbers (`StandardScaler`)?",
    "shortAnswer": "Multinomial log-counts require non-negative frequencies/counts (negative power exponents have no probabilistic count meaning).",
    "explanation": "Use `MinMaxScaler` or `CountVectorizer` instead.",
    "hint": "Requires X >= 0!",
    "level": "Basic",
    "codeExample": "# MinMaxScaler() safe; StandardScaler() breaks MultinomialNB"
  },
  {
    "id": "nb-t4-q5",
    "question": "Contrast MultinomialNB vs BernoulliNB on a 3-occurrence keyword 'free free free'.",
    "shortAnswer": "Multinomial raises P('free'|Spam)^3 (triple vote); Bernoulli clips binary presence to 1 (single vote).",
    "explanation": "Multinomial captures term frequency intensity; Bernoulli cares strictly about presence/absence.",
    "hint": "TF matters in Multinomial.",
    "level": "Intermediate",
    "codeExample": "BernoulliNB(binarize=0.0)"
  },
  {
    "id": "nb-t4-q6",
    "question": "How does `BernoulliNB` treat words from training vocabulary that do NOT appear in a document?",
    "shortAnswer": "Explicitly multiplies `1 − P(w=1 | C)` for every absent vocab word.",
    "explanation": "Makes absent clues actively shift class probability!",
    "hint": "(1 - p) factor on b_w = 0.",
    "level": "Intermediate",
    "codeExample": "p_doc *= (p_w if w in doc else 1 - p_w)"
  },
  {
    "id": "nb-t4-q7",
    "question": "Which Naive Bayes variant stores ONLY mean μ and variance σ² per feature per class?",
    "shortAnswer": "`GaussianNB` (`theta_` for means, `var_` for variances).",
    "explanation": "Zero training points stored at test time.",
    "hint": "Check `clf.theta_` and `clf.var_`.",
    "level": "Basic",
    "codeExample": "clf.theta_, clf.var_"
  },
  {
    "id": "nb-t4-q8",
    "question": "What is `var_smoothing` inside `GaussianNB`?",
    "shortAnswer": "Adds a small fraction (default 1e-9 × largest variance) to all variances so zero-spread features don't trigger division by zero.",
    "explanation": "Smooths narrow spiky distributions.",
    "hint": "Gaussian safety floor.",
    "level": "Advanced",
    "codeExample": "GaussianNB(var_smoothing=1e-9)"
  },
  {
    "id": "nb-t4-q9",
    "question": "Why shouldn't nominal categories (Red=0, Blue=1, Green=2) be passed to `GaussianNB`?",
    "shortAnswer": "GaussianNB treats 0,1,2 numerically—assuming Blue lies midway between Red and Green.",
    "explanation": "Use `CategoricalNB` or one-hot encode cleanly.",
    "hint": "Numbers imply ordinal geometry!",
    "level": "Basic",
    "codeExample": "CategoricalNB()"
  },
  {
    "id": "nb-t4-q10",
    "question": "At what exact point between two equal-variance Gaussians (μ_0=10, μ_1=20, σ²=4) are likelihoods equal?",
    "shortAnswer": "At midpoint x = (10 + 20)/2 = 15.0.",
    "explanation": "Equal squared distance from means yields identical bell height.",
    "hint": "Symmetric midpoint!",
    "level": "Intermediate",
    "codeExample": "(mu0 + mu1) / 2"
  },
  {
    "id": "nb-t4-q11",
    "question": "When two Gaussians have UNEQUAL variances (σ_0 ≠ σ_1), what shape is the decision boundary?",
    "shortAnswer": "Quadratic (parabola / curve), NOT linear!",
    "explanation": "Because `(x-μ)^2 / σ^2` coefficients differ between classes.",
    "hint": "Unequal σ² => quadratic x² terms don't cancel!",
    "level": "Advanced",
    "codeExample": "# Unequal variance => quadratic decision curve"
  },
  {
    "id": "nb-t4-q12",
    "question": "What should you do if a continuous input feature is severely log-normal / right-skewed (e.g., Salary ₹)?",
    "shortAnswer": "Apply `np.log1p(x)` transformation so distribution becomes bell-shaped before `GaussianNB`.",
    "explanation": "Gaussian likelihoods underestimate tail probability badly on raw income.",
    "hint": "Log transform fixes right skew!",
    "level": "Intermediate",
    "codeExample": "X_log = np.log1p(salary)"
  },
  {
    "id": "nb-t4-q13",
    "question": "Compute Multinomial likelihood P('offer'|Spam) if 'offer' occurred 6 times out of 120 spam words, V=30, α=1.",
    "shortAnswer": "(6 + 1) / (120 + 30) = 7 / 150 ≈ 0.0467.",
    "explanation": "Standard Laplace estimator.",
    "hint": "(c+1)/(N+V).",
    "level": "Intermediate",
    "codeExample": "7 / 150"
  },
  {
    "id": "nb-t4-q14",
    "question": "How do you handle mixed datasets (both Text/Categories AND Continuous Floats) in Sklearn Naive Bayes?",
    "shortAnswer": "Either bin continuous columns for `CategoricalNB`, or fit separate NB models and add their predicted log-probabilities!",
    "explanation": "Because log-likelihoods sum across independent feature blocks!",
    "hint": "Log-likelihood addition across feature blocks!",
    "level": "Advanced",
    "codeExample": "log_score = nb_text.predict_log_proba(X_t) + nb_num.predict_log_proba(X_n) - log_prior"
  },
  {
    "id": "nb-t4-q15",
    "question": "How do you compute sample variance for GaussianNB?",
    "shortAnswer": "`(1/N_k) Σ (x_i − μ_k)²` (MLE variance across class samples).",
    "explanation": "Sklearn uses MLE denominator `N_k` plus `var_smoothing`.",
    "hint": "Use `ddof=0` in NumPy!",
    "level": "Intermediate",
    "codeExample": "np.var(X_c, axis=0, ddof=0)"
  },
  {
    "id": "nb-t4-q16",
    "question": "Does `TF-IDF` work well inside `MultinomialNB` even though TF-IDF values are floats rather than integers?",
    "shortAnswer": "Yes! Fractional non-negative TF-IDF weights work cleanly in `MultinomialNB` and often beat raw counts.",
    "explanation": "Summed log-weights remain valid scoring statistics.",
    "hint": "TfidfVectorizer + MultinomialNB is a classic baseline!",
    "level": "Intermediate",
    "codeExample": "make_pipeline(TfidfVectorizer(), MultinomialNB())"
  },
  {
    "id": "nb-t4-q17",
    "question": "Why do `GaussianNB` likelihood densities decrease far from μ?",
    "shortAnswer": "Exponent `−(x−μ)² / (2σ²)` decays super-exponentially as squared distance grows.",
    "explanation": "An extreme outlier on even one coordinate slashes that class's density sharply.",
    "hint": "Quadratic exponent drop-off.",
    "level": "Basic",
    "codeExample": "exp(-0.5 * z_score**2)"
  },
  {
    "id": "nb-t4-q18",
    "question": "In `GaussianNB`, what is `z = (x − μ)/σ` inside the bell curve?",
    "shortAnswer": "Number of standard deviations away from that class's mean μ_k.",
    "explanation": "Larger |z| lowers class likelihood.",
    "hint": "Standardized Z-score!",
    "level": "Basic",
    "codeExample": "z = (x - mean) / std"
  },
  {
    "id": "nb-t4-q19",
    "question": "Why can't two classes share zero likelihood density everywhere under `GaussianNB`?",
    "shortAnswer": "Every Gaussian bell curve stays strictly > 0 across all (−∞, +∞), unlike finite discrete bins.",
    "explanation": "Zero-frequency problem naturally vanishes in continuous Gaussians!",
    "hint": "exp(-u) > 0 for all finite u.",
    "level": "Intermediate",
    "codeExample": "# exp(-z^2/2) > 0 always (up to float underflow)"
  },
  {
    "id": "nb-t4-q20",
    "question": "What happens if Class 0 has variance `σ² = 0` (all training points identical, say `x=5.0`) without `var_smoothing`?",
    "shortAnswer": "Division by zero inside PDF; `var_smoothing` adds ~1e-9 so it runs without crashing.",
    "explanation": "Always keep tiny smoothing active.",
    "hint": "Avoid 1/0!",
    "level": "Intermediate",
    "codeExample": "GaussianNB(var_smoothing=1e-9)"
  },
  {
    "id": "nb-t4-q21",
    "question": "Which model acts as an effective Kernel-density upgrade over single bell-curve `GaussianNB`?",
    "shortAnswer": "Non-parametric Kernel Density Estimation (KDE) Naive Bayes / Gaussian Mixture per class for multimodal distributions.",
    "explanation": "Useful when a single class forms two distinct clusters.",
    "hint": "Multimodal continuous features!",
    "level": "Advanced",
    "codeExample": "# KernelDensity per class replaces single Normal"
  },
  {
    "id": "nb-t4-q22",
    "question": "What attribute exposes learned feature log-probabilities in `MultinomialNB`?",
    "shortAnswer": "`clf.feature_log_prob_` matrix of shape `(n_classes, n_features)`.",
    "explanation": "Lets analysts inspect top Spam vs Ham indicator words easily.",
    "hint": "Compare `feature_log_prob_[1] - feature_log_prob_[0]`!",
    "level": "Intermediate",
    "codeExample": "clf.feature_log_prob_"
  },
  {
    "id": "nb-t4-q23",
    "question": "For discrete categorical counts, when should you prefer `CategoricalNB` over `OneHotEncoder + BernoulliNB`?",
    "shortAnswer": "`CategoricalNB` models true multi-level normalization (`sum=1` per column) directly rather than treating K categories independently.",
    "explanation": "Cleaner parameter estimation for multi-level columns.",
    "hint": "Avoid artificial correlation between one-hot dummies!",
    "level": "Advanced",
    "codeExample": "CategoricalNB(alpha=1.0)"
  },
  {
    "id": "nb-t4-q24",
    "question": "What happens in Gaussian log-likelihood if x equals exact class mean μ_k?",
    "shortAnswer": "Squared deviation `(x - μ)² = 0`, maximizing that class's density peak `-0.5 * ln(2πσ²)`.",
    "explanation": "Notice narrower variance σ² produces a HIGHER peak right at its own mean.",
    "hint": "Exponent becomes exp(0) = 1!",
    "level": "Basic",
    "codeExample": "-0.5 * math.log(2 * math.pi * var)"
  },
  {
    "id": "nb-t4-q25",
    "question": "Summarize how Likelihood connects Prior to Posterior.",
    "shortAnswer": "Prior starts belief; Likelihood multiplies by feature fit per class; normalizing produces final Posterior.",
    "explanation": "Data likelihood is how training evidence speaks inside Bayes.",
    "hint": "Posterior ∝ Prior × Likelihood.",
    "level": "Basic",
    "codeExample": "posterior_raw = prior * likelihood"
  }
];

export default questions;
