/**
 * Topic 0: Classification concept
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t0-q1",
    "question": "What defines a supervised classification problem?",
    "shortAnswer": "Predicting a discrete category from labeled input features.",
    "explanation": "Unlike regression (continuous numbers), classification maps feature vectors x to a finite discrete label set {0, 1, ..., K-1}.",
    "hint": "Check whether output is a group name or a measurement.",
    "level": "Basic",
    "codeExample": "y_classes = ['Fail', 'Pass']"
  },
  {
    "id": "logreg-t0-q2",
    "question": "Why does Linear Regression fail mathematically on classification targets?",
    "shortAnswer": "Unbounded predictions outside [0, 1] and outlier sensitivity.",
    "explanation": "A straight line y_hat = w*x + b extends to +/- infinity and skews when extreme confident points pull the least-squares fit.",
    "hint": "Can a probability be -0.3 or +1.4?",
    "level": "Basic",
    "codeExample": "y_ols = 0.25 * 10 - 0.1  # 2.4 -> invalid probability!"
  },
  {
    "id": "logreg-t0-q3",
    "question": "What happens when an extreme Class-1 outlier is added to an OLS binary classifier?",
    "shortAnswer": "The regression slope flattens, shifting the 0.5 boundary rightwards.",
    "explanation": "Least-squares minimizes squared distance to 1.0 even far past the boundary, forcing borderline Class-1 points below 0.5.",
    "hint": "Test the outlier toggle in the Interactive Studio!",
    "level": "Intermediate",
    "codeExample": "# Extreme x=19.5 forces OLS threshold from 4.6 -> 8.2"
  },
  {
    "id": "logreg-t0-q4",
    "question": "Differentiate discrete labels from continuous targets with an example.",
    "shortAnswer": "House price (₹62.4L) is continuous; Loan Approved (Yes/No) is discrete.",
    "explanation": "Continuous targets support meaningful averages and fractional gaps; categorical labels denote distinct states.",
    "hint": "Ask: does 0.47 of a label make sense?",
    "level": "Basic",
    "codeExample": "target_reg = 62.4; target_clf = 1"
  },
  {
    "id": "logreg-t0-q5",
    "question": "What is a Dummy Classifier baseline?",
    "shortAnswer": "A trivial rule predicting the most frequent class or random stratified proportions.",
    "explanation": "Every trained classifier must beat the ZeroR / Most-Frequent accuracy floor to prove real predictive signal.",
    "hint": "Same sanity idea as Mean Dummy in regression.",
    "level": "Basic",
    "codeExample": "most_freq = max(set(y), key=y.count)"
  },
  {
    "id": "logreg-t0-q6",
    "question": "Explain discriminative vs generative classification models.",
    "shortAnswer": "Discriminative learns P(Y|X) or boundary directly; generative models P(X|Y) & P(Y).",
    "explanation": "Logistic Regression directly parameterizes P(Y=1|X), whereas Naive Bayes estimates feature likelihoods per class.",
    "hint": "Does the model simulate features or only split labels?",
    "level": "Intermediate",
    "codeExample": "# LogisticRegression: discriminative | GaussianNB: generative"
  },
  {
    "id": "logreg-t0-q7",
    "question": "Why is Integer Encoding (Red=1, Blue=2, Green=3) unsafe for OLS regression?",
    "shortAnswer": "It imposes fake arithmetic order where Green appears 3x Red.",
    "explanation": "Unordered classes have no magnitude spacing; OLS would penalize predicting 1 vs 3 nine times more than 1 vs 2.",
    "hint": "Colors or districts have no numeric ratio.",
    "level": "Intermediate",
    "codeExample": "# Use OneHot / discrete Softmax targets, not OLS integers"
  },
  {
    "id": "logreg-t0-q8",
    "question": "Name two broad families of classification tasks based on class count.",
    "shortAnswer": "Binary classification (2 classes) and Multiclass classification (>=3 classes).",
    "explanation": "Binary handles Yes/No outcomes while Multiclass distinguishes 3 or more mutually exclusive labels.",
    "hint": "How many distinct labels exist in Y?",
    "level": "Basic",
    "codeExample": "K = len(set(y_train))"
  },
  {
    "id": "logreg-t0-q9",
    "question": "What is a feature vector in a classification dataset?",
    "shortAnswer": "An ordered array of measurable input attributes describing one sample.",
    "explanation": "For student prediction in Barrackpore, x = [study_hours, attendance_pct, mock_score] feeds the classifier.",
    "hint": "Rows are observations; columns are features.",
    "level": "Basic",
    "codeExample": "x_sample = [6.5, 88.0, 74]"
  },
  {
    "id": "logreg-t0-q10",
    "question": "How do Linear Classifiers separate classes geometrically?",
    "shortAnswer": "With a flat hyperplane dividing space into positive and negative regions.",
    "explanation": "In 2D this boundary is a straight line w1*x1 + w2*x2 + b = 0; in 3D a flat plane.",
    "hint": "Think of slicing a sheet of paper with a straight ruler.",
    "level": "Basic",
    "codeExample": "score = w1*x1 + w2*x2 + b"
  },
  {
    "id": "logreg-t0-q11",
    "question": "What distinguishes Classification from Clustering?",
    "shortAnswer": "Classification is supervised (uses known labels y); Clustering is unsupervised (no y).",
    "explanation": "Classification predicts predefined categories; K-Means clustering discovers natural unlabeled groupings.",
    "hint": "Do we already have ground-truth tags during training?",
    "level": "Basic",
    "codeExample": "# Classification fits (X, y) | KMeans fits (X) only"
  },
  {
    "id": "logreg-t0-q12",
    "question": "What is an imbalanced classification dataset?",
    "shortAnswer": "When one class vastly outnumbers another (e.g., 99% normal, 1% fraud).",
    "explanation": "High accuracy becomes deceptive here; Precision, Recall, and threshold tuning matter far more.",
    "hint": "99% correct by predicting always Normal misses 100% fraud!",
    "level": "Intermediate",
    "codeExample": "fraud_rate = sum(y) / len(y)"
  },
  {
    "id": "logreg-t0-q13",
    "question": "Why does classification prefer Cross-Entropy loss over MSE?",
    "shortAnswer": "Cross-entropy heavily penalizes confident errors and yields convex gradients with Sigmoid.",
    "explanation": "MSE + Sigmoid creates non-convex flat plateaus where gradient descent stalls.",
    "hint": "Logarithm blows up as confident mistakes approach p=0.",
    "level": "Advanced",
    "codeExample": "loss = -(y * math.log(p) + (1 - y) * math.log(1 - p))"
  },
  {
    "id": "logreg-t0-q14",
    "question": "What is meant by 'Hard Classification' vs 'Soft Classification'?",
    "shortAnswer": "Hard outputs final class label (0/1); Soft outputs calibrated probabilities (e.g., 0.82).",
    "explanation": "Soft probabilities preserve uncertainty so downstream systems can weigh misclassification costs.",
    "hint": "Hard commits early; soft keeps confidence visible.",
    "level": "Intermediate",
    "codeExample": "prob = 0.82; hard_label = int(prob >= 0.5)"
  },
  {
    "id": "logreg-t0-q15",
    "question": "Can ordinal outcomes like Low/Medium/High be treated as classification?",
    "shortAnswer": "Yes, via multiclass or ordinal classification models.",
    "explanation": "When category order matters (Mild < Moderate < Severe), ordinal classifiers preserve ordering better than unordered Softmax.",
    "hint": "Think hospital triage severity levels.",
    "level": "Intermediate",
    "codeExample": "grades = {'Fail': 0, 'Pass': 1, 'Distinction': 2}"
  },
  {
    "id": "logreg-t0-q16",
    "question": "Why must input features be cleaned before training a classifier?",
    "shortAnswer": "Missing values, unscaled features, and corrupted strings distort boundary weights.",
    "explanation": "If Income is in ₹50,000 and Age is 25, gradient steps become skewed unless standardized.",
    "hint": "Garbage features yield distorted hyperplanes.",
    "level": "Basic",
    "codeExample": "x_scaled = (x - mean_x) / std_x"
  },
  {
    "id": "logreg-t0-q17",
    "question": "What is Data Leakage in a classification pipeline?",
    "shortAnswer": "Accidental use of future or target-derived columns during training.",
    "explanation": "For example, using 'Fee_Fine_Paid_Late' to predict whether a student paid fees on time inflates fake accuracy.",
    "hint": "Ask: would I know this column BEFORE decision time?",
    "level": "Intermediate",
    "codeExample": "# Remove target-derived post-outcome columns before fit!"
  },
  {
    "id": "logreg-t0-q18",
    "question": "How does Logistic Regression act as a bridge from Regression to Classification?",
    "shortAnswer": "It fits a linear predictor z = w^T x + b, then squashes z into (0, 1) probability via Sigmoid.",
    "explanation": "You keep linear interpretability of weights while obeying strict probability laws.",
    "hint": "Linear engine inside + Sigmoid wrapper outside.",
    "level": "Basic",
    "codeExample": "p = 1.0 / (1.0 + math.exp(-(w * x + b)))"
  },
  {
    "id": "logreg-t0-q19",
    "question": "Why is class label noise dangerous near decision boundaries?",
    "shortAnswer": "Mislabeled borderline samples pull weights and inflate false predictions.",
    "explanation": "Clean ground-truth verification around borderline cases improves classifier stability dramatically.",
    "hint": "Garbage labels near z=0 confuse gradient direction.",
    "level": "Advanced",
    "codeExample": "# Audit rows where |z| < 0.3 for human labeling errors"
  },
  {
    "id": "logreg-t0-q20",
    "question": "When is a non-linear classifier preferable to a single straight boundary?",
    "shortAnswer": "When classes form concentric rings or XOR-like curved regions.",
    "explanation": "Feature engineering (polynomials) or kernel/tree classifiers solve curves that a single line cannot slice.",
    "hint": "Draw two nested circles: can one ruler split inner vs outer?",
    "level": "Intermediate",
    "codeExample": "# Add x1**2 + x2**2 polynomial feature for circular split"
  },
  {
    "id": "logreg-t0-q21",
    "question": "How does feature correlation impact classification interpretation?",
    "shortAnswer": "Correlated inputs split weight credit arbitrarily even though prediction accuracy stays strong.",
    "explanation": "Like MLR multicollinearity, interpreting individual weights needs caution when two inputs move identically.",
    "hint": "Look at both VIF/correlation and weight signs.",
    "level": "Advanced",
    "codeExample": "# Check feature correlation matrix before interpreting weights"
  },
  {
    "id": "logreg-t0-q22",
    "question": "What role does the bias term b play in classification boundaries?",
    "shortAnswer": "It shifts the boundary away from the origin without changing orientation.",
    "explanation": "Without bias b, every separating hyperplane would be forced to pass directly through (0, 0).",
    "hint": "Matches intercept c in y = mx + c.",
    "level": "Basic",
    "codeExample": "z = w1*x1 + w2*x2 + b"
  },
  {
    "id": "logreg-t0-q23",
    "question": "Why should evaluation happen on a stratified test split?",
    "shortAnswer": "Stratification preserves exact class proportions across train and test sets.",
    "explanation": "Otherwise an unfortunate random split could leave too few minority-class cases in test.",
    "hint": "Crucial when positives are under 20%.",
    "level": "Intermediate",
    "codeExample": "# Keep identical class ratio in train and held-out test splits"
  },
  {
    "id": "logreg-t0-q24",
    "question": "Give an industry classification workflow step by step.",
    "shortAnswer": "Collect labeled data -> clean & split -> scale/encode -> train -> tune threshold -> validate metrics.",
    "explanation": "Skipping threshold tuning or held-out validation often produces overconfident prototypes that fail in production.",
    "hint": "Follow the full lifecycle cleanly.",
    "level": "Basic",
    "codeExample": "pipeline = ['split', 'scale', 'fit', 'predict_proba', 'threshold']"
  },
  {
    "id": "logreg-t0-q25",
    "question": "In Sukanta Hui's Barrackpore batch analytics, why classify 'Risk Tier' before midterms?",
    "shortAnswer": "Actionable probability flags allow teachers to intervene 4 weeks before final exams.",
    "explanation": "Early binary risk flagging directly improves real pass rates instead of analyzing failures post-result.",
    "hint": "Actionable ML beats post-mortem reporting.",
    "level": "Basic",
    "codeExample": "at_risk = [s for s in cohort if pass_prob(s) < 0.60]"
  }
];

export default questions;
