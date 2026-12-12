/**
 * Topic 3: Logistic Regression
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t3-q1",
    "question": "Why is Logistic Regression called a 'regression' if it predicts categories?",
    "shortAnswer": "Because it linearly models a continuous quantity: the log-odds ln(p/(1-p)).",
    "explanation": "That continuous logit output is then squashed through Sigmoid to produce bounded probabilities.",
    "hint": "Regresses on log-odds, classifies via cutoff!",
    "level": "Basic",
    "codeExample": "logit = math.log(p / (1 - p))"
  },
  {
    "id": "logreg-t3-q2",
    "question": "List the two sequential mathematical stages inside Logistic Regression.",
    "shortAnswer": "Stage 1: Linear weighted sum z = w·x + b. Stage 2: Sigmoid p = 1/(1+e^(-z)).",
    "explanation": "Finally, comparing p against threshold τ yields discrete label 0 or 1.",
    "hint": "Linear combination -> Sigmoid probability.",
    "level": "Basic",
    "codeExample": "z = sum(wi*xi for wi, xi in zip(w, x)) + b; p = 1/(1+math.exp(-z))"
  },
  {
    "id": "logreg-t3-q3",
    "question": "Is Logistic Regression a linear or non-linear classifier?",
    "shortAnswer": "It is a linear classifier (produces a linear hyperplane decision boundary).",
    "explanation": "Although probability changes non-linearly (S-curve), the separating surface p=τ solves linear equation w·x + b = logit(τ).",
    "hint": "Sigmoid bends probability height, not boundary shape!",
    "level": "Intermediate",
    "codeExample": "# w1*x1 + w2*x2 + b = 0 -> straight line"
  },
  {
    "id": "logreg-t3-q4",
    "question": "Does Logistic Regression have a closed-form Normal Equation like OLS Linear Regression?",
    "shortAnswer": "No! Minimizing Log-Loss has no exact algebraic closed form and requires iterative optimization.",
    "explanation": "Solvers like Gradient Descent, L-BFGS, or Newton-CG iteratively step toward the unique global minimum.",
    "hint": "Logarithms + exponentials cannot invert cleanly via (X^T X)^-1.",
    "level": "Intermediate",
    "codeExample": "LogisticRegression(solver='lbfgs', max_iter=1000)"
  },
  {
    "id": "logreg-t3-q5",
    "question": "What distribution family does Logistic Regression assume for target Y?",
    "shortAnswer": "Bernoulli (binary) or Multinomial (multiclass) conditional on X.",
    "explanation": "It falls cleanly under Generalized Linear Models (GLMs) with the logit link.",
    "hint": "Not Gaussian noise like OLS!",
    "level": "Intermediate",
    "codeExample": "# Conditional target Y|X ~ Bernoulli(sigmoid(w^T x + b))"
  },
  {
    "id": "logreg-t3-q6",
    "question": "What does `C` control in scikit-learn's `LogisticRegression(C=1.0)`?",
    "shortAnswer": "Inverse of regularization strength (C = 1 / λ).",
    "explanation": "Smaller C means stronger regularization (more shrinkage); huge C ≈ no regularization.",
    "hint": "Inverse penalty: small C = heavy constraint.",
    "level": "Intermediate",
    "codeExample": "clf_reg = LogisticRegression(C=0.1)"
  },
  {
    "id": "logreg-t3-q7",
    "question": "Why is L2 regularization enabled by default in scikit-learn LogisticRegression?",
    "shortAnswer": "It prevents weights from exploding toward infinity when data is perfectly separable.",
    "explanation": "Without regularization, pushing w -> ∞ lowers log-loss endlessly on separable points.",
    "hint": "Keeps boundary clean and well-conditioned.",
    "level": "Advanced",
    "codeExample": "# Separable data => infinite unregularized ||w|| -> L2 stops blowup"
  },
  {
    "id": "logreg-t3-q8",
    "question": "How do you interpret a positive weight w_j > 0 in Logistic Regression?",
    "shortAnswer": "Holding other features constant, higher x_j increases log-odds and probability of Class 1.",
    "explanation": "Conversely, w_j < 0 decreases positive likelihood as x_j rises.",
    "hint": "Positive weight pushes toward Class 1.",
    "level": "Basic",
    "codeExample": "# w_study_hours = +0.85 => more study boosts P(Pass)"
  },
  {
    "id": "logreg-t3-q9",
    "question": "Why can Logistic Regression fail on XOR-shaped datasets?",
    "shortAnswer": "Because XOR cannot be sliced cleanly by a single straight line without non-linear features.",
    "explanation": "Adding interaction product x1 * x2 or polynomial features lets Logistic Regression solve XOR linearly in higher dimensions!",
    "hint": "One straight cut cannot separate diagonally opposite corners.",
    "level": "Intermediate",
    "codeExample": "x_xor = [x1, x2, x1 * x2]  # Interaction solves XOR!"
  },
  {
    "id": "logreg-t3-q10",
    "question": "What are the two core attributes storing trained model parameters in sklearn?",
    "shortAnswer": "`.coef_` (weights w) and `.intercept_` (bias b).",
    "explanation": "Understanding `.coef_` lets you verify sign correctness and feature impact immediately.",
    "hint": "Weights array + bias intercept.",
    "level": "Basic",
    "codeExample": "# print(model.coef_, model.intercept_)"
  },
  {
    "id": "logreg-t3-q11",
    "question": "Compare inference latency of Logistic Regression vs K-Nearest Neighbors (KNN).",
    "shortAnswer": "Logistic Regression runs in O(d) constant time; KNN scans all training points O(N·d).",
    "explanation": "Once fitted, Logistic Regression discards training rows and keeps only d+1 floats.",
    "hint": "Parametric O(d) vs Instance-based O(N).",
    "level": "Intermediate",
    "codeExample": "# Inference needs only dot(w, x) + b"
  },
  {
    "id": "logreg-t3-q12",
    "question": "Does Logistic Regression assume input features follow a Gaussian Bell Curve?",
    "shortAnswer": "No! Unlike Gaussian Naive Bayes or LDA, Logistic Regression makes no normality assumption on X.",
    "explanation": "Features can be binary indicators, skewed rupees, or standardized continuous counts.",
    "hint": "Discriminative P(Y|X) only, no P(X) density assumption.",
    "level": "Intermediate",
    "codeExample": "# Works cleanly with binary dummies + skewed continuous features"
  },
  {
    "id": "logreg-t3-q13",
    "question": "How does extreme multicollinearity among features affect Logistic Regression?",
    "shortAnswer": "Prediction accuracy stays decent, but individual weights `w_j` become unstable and hard to interpret.",
    "explanation": "L2 regularization or removing redundant correlated features stabilizes coefficient estimates.",
    "hint": "Shared credit makes weights swing.",
    "level": "Advanced",
    "codeExample": "# Use L2 penalty or drop collinear columns"
  },
  {
    "id": "logreg-t3-q14",
    "question": "Why should features be standardized (`StandardScaler`) before regularized Logistic Regression?",
    "shortAnswer": "Regularization penalizes Σ w_j² equally, which unfairly shrinks raw large-unit features unless scaled.",
    "explanation": "Also speeds up L-BFGS and Gradient Descent convergence dramatically.",
    "hint": "Compare Income (50,000) vs Age (25) scales!",
    "level": "Intermediate",
    "codeExample": "# Scale features to mean=0, std=1 before penalized fit"
  },
  {
    "id": "logreg-t3-q15",
    "question": "What does L1 (`penalty='l1'`) regularization achieve in Logistic Regression?",
    "shortAnswer": "Produces sparse models by driving irrelevant feature weights strictly to 0.0.",
    "explanation": "Performs embedded feature selection automatically during classifier training.",
    "hint": "Diamond L1 constraint hits axes at exact zero.",
    "level": "Advanced",
    "codeExample": "LogisticRegression(penalty='l1', solver='liblinear')"
  },
  {
    "id": "logreg-t3-q16",
    "question": "Can Logistic Regression handle non-linear curves via feature engineering?",
    "shortAnswer": "Yes — adding polynomials (x², x1*x2) or log transforms turns curved boundaries linear in expanded space.",
    "explanation": "Basis expansion preserves fast convex optimization!",
    "hint": "Curved boundary in original space = flat plane in feature² space.",
    "level": "Intermediate",
    "codeExample": "z = w1*x1 + w2*x2 + w3*(x1**2 + x2**2) + b"
  },
  {
    "id": "logreg-t3-q17",
    "question": "What happens when `max_iter` is too small during optimization?",
    "shortAnswer": "A `ConvergenceWarning` fires because solver stopped before reaching the global minimum.",
    "explanation": "Fixing feature scaling or raising `max_iter=1000` resolves convergence cleanly.",
    "hint": "Unscaled features create narrow valleys needing more steps.",
    "level": "Intermediate",
    "codeExample": "LogisticRegression(max_iter=1000)"
  },
  {
    "id": "logreg-t3-q18",
    "question": "Compare `.predict(X)` and `.predict_proba(X)` in Logistic Regression.",
    "shortAnswer": "`.predict` applies τ=0.5 cutoff for hard classes; `.predict_proba` yields full calibrated probabilities.",
    "explanation": "Use `.predict_proba` whenever custom thresholds or ROC-AUC are needed.",
    "hint": "Hard label vs soft confidence.",
    "level": "Basic",
    "codeExample": "p = model.predict_proba(X)[:, 1]"
  },
  {
    "id": "logreg-t3-q19",
    "question": "How does Logistic Regression act as a single neuron in a Neural Network?",
    "shortAnswer": "One Perceptron/Output Neuron computes σ(w·x + b) — literally identical math to Binary Logistic Regression!",
    "explanation": "A neural network simply stacks layers of logistic/ReLU transformations before the final logistic head.",
    "hint": "Deep learning builds upon logistic units.",
    "level": "Intermediate",
    "codeExample": "# 1-layer Neural Net with Sigmoid + BCE == Logistic Regression!"
  },
  {
    "id": "logreg-t3-q20",
    "question": "Why do medical and banking industries prefer Logistic Regression as baseline?",
    "shortAnswer": "Transparent weight audits, fast calibrated risk probabilities, and low risk of overfitting on small tabular cohorts.",
    "explanation": "Even when XGBoost follows, Logistic Regression validates whether non-linear complexity actually beats linear risk.",
    "hint": "Explainability meets regulatory compliance.",
    "level": "Basic",
    "codeExample": "# Audit positive odds ratios directly from exp(coef)"
  },
  {
    "id": "logreg-t3-q21",
    "question": "What happens if all features X are identical (zero variance) across samples?",
    "shortAnswer": "Linear scores z depend purely on intercept b, learning only the dataset base rate p_bar.",
    "explanation": "Logistic Regression collapses smoothly to predicting average prevalence.",
    "hint": "Zero signal => baseline constant probability.",
    "level": "Intermediate",
    "codeExample": "b = math.log(p_bar / (1 - p_bar))"
  },
  {
    "id": "logreg-t3-q22",
    "question": "Can Logistic Regression overfit if number of features d approaches sample count N?",
    "shortAnswer": "Yes — high dimensionality with low N lets weights memorize sample noise unless regularized.",
    "explanation": "Lower C (stronger L2/L1 regularization) or feature selection prevents overfitting.",
    "hint": "Too many columns relative to rows overfits!",
    "level": "Intermediate",
    "codeExample": "# Ensure N >> d or strengthen L2 regularization"
  },
  {
    "id": "logreg-t3-q23",
    "question": "Explain why Logistic Regression loss surface has no local minima traps.",
    "shortAnswer": "Binary Cross-Entropy with Sigmoid is strictly convex in parameters (w, b).",
    "explanation": "Any gradient descent path using proper step size reaches the exact same global optimum!",
    "hint": "Single smooth bowl, unlike neural networks.",
    "level": "Advanced",
    "codeExample": "# Global optimum guaranteed for convex Log-Loss!"
  },
  {
    "id": "logreg-t3-q24",
    "question": "If w_1 = 0.0 for feature x_1, how does x_1 influence the classification?",
    "shortAnswer": "Zero influence; the decision boundary sits strictly parallel to the x_1 axis.",
    "explanation": "Only non-zero weights tilt the hyperplane against respective axes.",
    "hint": "Multiply anything by zero -> no movement.",
    "level": "Basic",
    "codeExample": "# Boundary constant with respect to unused feature x1"
  },
  {
    "id": "logreg-t3-q25",
    "question": "In Chandan Pukur clinic screening, why keep intercept b even after scaling features?",
    "shortAnswer": "Because dataset class base rate (say 20% sick) rarely matches 50% at standardized mean x=0.",
    "explanation": "Intercept b shifts predicted baseline probability from 0.50 smoothly down toward actual 0.20 prevalence.",
    "hint": "Intercept captures prior class odds at mean input.",
    "level": "Advanced",
    "codeExample": "# At standardized x=0, sigma(b) reflects prior baseline odds"
  }
];

export default questions;
