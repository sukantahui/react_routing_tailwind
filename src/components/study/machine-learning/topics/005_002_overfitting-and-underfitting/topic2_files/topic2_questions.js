export const questions = [
  {
    "id": "ou-t2-q1",
    "question": "Define Underfitting concisely in terms of Training & Testing errors.",
    "shortAnswer": "Condition where a model fails to capture dominant underlying patterns, showing poor accuracy (`high error`) equally across BOTH Training and Testing partitions.",
    "explanation": "Stems from excess Bias (`inadequate capacity/features/training`).",
    "hint": "Poor even on training.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q2",
    "question": "Explain why `y = (|x| <= 1.1)` (`Topic 2 Lab`) completely defeats plain 1D Logistic Regression cleanly.",
    "shortAnswer": "A 1D single linear cutoff `w0 + w1 * x >= 0` splits the line at strictly ONE point, impossible to isolate a middle bounded interval `[-1.1, +1.1]` without adding `x^2` or tree depth `>= 2`!",
    "explanation": "Classic geometric proof of High Bias capacity shortage.",
    "hint": "Middle intervals need `x^2` or 2 cuts.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q3",
    "question": "Does gathering 50,000 more identical rows cure an underfitted single-line model on a parabolic curve?",
    "shortAnswer": "**NO!** Adding more data cannot bend a straight line into a parabola (`Train and Val simply stay stuck low together!`).",
    "explanation": "Change functional complexity or engineer features instead.",
    "hint": "More data won't cure High Bias.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q4",
    "question": "How can heavy L2 regularization (`alpha = 1,000`) turn even a flexible model (`Degree 6` or `MLP`) into an underfit constant?",
    "shortAnswer": "Crushes all feature slopes toward zero so predicted probabilities collapse to global training mean (`ignoring X completely`).",
    "explanation": "Over-regularization induces High Bias cleanly.",
    "hint": "Excessive penalty kills signal.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q5",
    "question": "How does `DecisionTreeClassifier` hit accidental extreme underfitting with `min_samples_leaf`?",
    "shortAnswer": "Setting `min_samples_leaf > N_train / 2` leaves NO legal split anywhere, forcing 1 terminal constant root leaf!",
    "explanation": "Check `dt.get_n_leaves() == 1` sanity gate!",
    "hint": "Check leaf count > 1.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q6",
    "question": "What happens if someone forgets `StandardScaler` in an un-converged `LogisticRegression(max_iter=20)`?",
    "shortAnswer": "Gradient optimization creeps too slowly across skewed INR/Age axes and stops half-fitted—imitating severe underfitting!",
    "explanation": "Scale features & check `ConvergenceWarning`.",
    "hint": "Premature stop looks like High Bias.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q7",
    "question": "True or False: 'Underfitting has Low Variance.'",
    "shortAnswer": "**True (usually)!** A rigid flat line moves very little across different training draws—it is *consistently wrong* everywhere (`High Bias + Low Variance`).",
    "explanation": "Matches the top-right off-center bullseye metaphor.",
    "hint": "Stiff and consistent, yet wrong.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q8",
    "question": "If a linear model underfits cleanly (`Train=66%, Val=65%`), what quick sanity baseline tells you whether better features/nonlinearity CAN improve `66%`?",
    "shortAnswer": "Run a quick `HistGradientBoostingClassifier` / `RandomForest` probe on CV: if CV jumps to `88%`, you proved High Bias (`and NOT unsolvable Bayes noise!`).",
    "explanation": "Fastest check separating High Bias from pure noisy label floors.",
    "hint": "Probe with flexible tree model.",
    "level": "Basic",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q9",
    "question": "Why isn't increasing `K` from `5` to `10` in Cross-Validation a fix for underfitting?",
    "shortAnswer": "CV only measures accuracy more reliably; it does not increase hypothesis flexibility!",
    "explanation": "Fix the estimator/features, not the metric harness.",
    "hint": "CV only measures, doesn't fix.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q10",
    "question": "Look at `KNN`: which parameter direction (`k=1` vs `k=200` on `N=250`) triggers Underfitting?",
    "shortAnswer": "`k = 200` (`over-smoothing`)—averaging 80% of the entire dataset smears distinct class boundaries back into majority class!",
    "explanation": "Too-large neighborhood averages signal away.",
    "hint": "Huge `k` underfits.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q11",
    "question": "Why does aggressive `PCA(n_components=1)` before classification frequently trigger severe Underfitting?",
    "shortAnswer": "Projecting 20 features blindly onto the single maximum-variance direction discards target-separating orthogonal axes (`since PCA ignores y!`).",
    "explanation": "Check CV accuracy before & after dimensionality compression.",
    "hint": "PCA drops target axes.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q12",
    "question": "How does `Lasso(alpha=10.0)` create underfitting cleanly?",
    "shortAnswer": "Sets `100%` of feature coefficients to exact `0.0`, leaving only the constant intercept!",
    "explanation": "Extreme L1 penalty wipes all active features out.",
    "hint": "L1 zeroes everything.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q13",
    "question": "In Neural Networks, which 3 changes fight Underfitting cleanly?",
    "shortAnswer": "1) Train more epochs / raise learning rate carefully; 2) Add hidden neurons/layers (`depth/width`); 3) Reduce excessive `Dropout` (`e.g. 0.7 -> 0.1`) or weight decay!",
    "explanation": "Reverse anti-overfitting brakes when Train error stays too high.",
    "hint": "Epochs, width/depth, drop brakes.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q14",
    "question": "What happens if an engineer mistakenly removes ALL non-zero predictive attributes during naive feature selection (`too small K`)?",
    "shortAnswer": "Feature starvation forces the strongest remaining model into unavoidable underfitting!",
    "explanation": "Validate feature subset sizes across CV.",
    "hint": "Don't starve informative predictors.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q15",
    "question": "Compare Train-Test parity: why is `Train=62%, Test=61%` misleadingly comforting to novices vs `Train=90%, Test=89%`?",
    "shortAnswer": "Novices see `'only 1% gap!'` and celebrate low variance while overlooking that the model predicts barely above random guessing!",
    "explanation": "Require BOTH tight gap AND high out-of-sample ceiling.",
    "hint": "Small gap at 61% is still bad!",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q16",
    "question": "Can `DecisionTreeClassifier` underfit even at `max_depth=10`?",
    "shortAnswer": "Yes—if `min_samples_split` or `min_impurity_decrease=0.3` blocks every candidate split prematurely at depth 0 or 1!",
    "explanation": "Check actual `dt.get_depth()`, not just parameter limits.",
    "hint": "Inspect actual fitted `get_depth()`.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q17",
    "question": "In Gradient Boosting (`learning_rate=0.001, n_estimators=50`), why does the ensemble suffer severe underfitting?",
    "shortAnswer": "Tiny `0.001` step size over just 50 trees updates predicted log-odds by merely `0.05` total—barely moving off baseline priors!",
    "explanation": "Scale `n_estimators` inversely with `learning_rate` or stop cleanly via CV.",
    "hint": "Shrinkage * steps too tiny.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q18",
    "question": "When is mild deliberate Underfitting (`bias slightly above min`) actually acceptable in production?",
    "shortAnswer": "When regulatory/latency limits demand a clean 3-rule depth-2 policy tree (`86% AUC`) over an opaque 500-tree gradient booster (`88% AUC`).",
    "explanation": "Managed bias for explainability/SLA compliance.",
    "hint": "Trade tiny bias for clarity.",
    "level": "Intermediate",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q19",
    "question": "Spot the Underfitting pair immediately: A (`Train=99%, Test=74%`), B (`Train=61%, Test=60%`), C (`Train=92%, Test=90%`).",
    "shortAnswer": "**Pair B** (`poor performance inside BOTH Training and Test`).",
    "explanation": "Pair A = Overfit; Pair C = Healthy Generalization.",
    "hint": "Equally poor in & out.",
    "level": "Advanced",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q20",
    "question": "Does increasing `class_weight='balanced'` cure a high-bias straight-line geometry problem on circular rings?",
    "shortAnswer": "No—reweighting shifts intercept threshold slightly without unlocking circular/quadratic shape capability!",
    "explanation": "Nonlinear geometry needs nonlinear basis or trees.",
    "hint": "Weights shift cutoffs, not curve shape.",
    "level": "Advanced",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q21",
    "question": "In RBF SVM, which direction triggers Underfitting: `gamma = 0.0001` or `gamma = 50`?",
    "shortAnswer": "`gamma = 0.0001` (`plus tiny C`)—huge wide Gaussian radius turns decision boundary nearly flat linear!",
    "explanation": "Very small `gamma` smooths RBF SVM toward linear hyperplane.",
    "hint": "Tiny `gamma` flattens boundary.",
    "level": "Advanced",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q22",
    "question": "How do `Training` and `Validation` curves converge on a `Learning Curve` plot during Underfitting?",
    "shortAnswer": "Meet cleanly at a high error (`low accuracy`) plateau early as sample size grows, with zero widening gap.",
    "explanation": "Unmistakable empirical signature of High Bias.",
    "hint": "Converged low ceiling.",
    "level": "Advanced",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q23",
    "question": "What happens if categorical variables like `City` (`{'Delhi','Mumbai','Kolkata'}`) are accidentally dropped instead of One-Hot encoded?",
    "shortAnswer": "Key regional effects vanish from `X`, starving accuracy into feature-induced Underfitting.",
    "explanation": "Encode categories cleanly rather than discarding signal.",
    "hint": "Keep categorical signal via One-Hot.",
    "level": "Advanced",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q24",
    "question": "Why check **Bayes / Human Baseline Error** right next to a flat `72%` model?",
    "shortAnswer": "If human domain experts score `94%` on identical inputs, `72%` is unequivocally solvable **Underfitting**—whereas if experts themselves only score `73%`, it is Irreducible Bayes Noise!",
    "explanation": "Andrew Ng's golden baseline comparison technique!",
    "hint": "Compare against human/Bayes level.",
    "level": "Advanced",
    "codeExample": "# Underfitting"
  },
  {
    "id": "ou-t2-q25",
    "question": "One-line action rule for Underfitting?",
    "shortAnswer": "Spot equally low Train & Test -> remove excessive regularization brakes, raise capacity (`depth/degree/epochs`), and engineer richer features!",
    "explanation": "Opposite cure to overfitting.",
    "hint": "Release brakes + enrich signal.",
    "level": "Advanced",
    "codeExample": "# Underfitting"
  }
];
