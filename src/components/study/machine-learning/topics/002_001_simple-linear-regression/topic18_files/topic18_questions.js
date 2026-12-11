const questions = [
  {
    "id": "slr-t18-q1",
    "level": "Basic",
    "question": "What does a regression model fundamentally estimate for continuous response Y given predictor X?",
    "answer": "Conditional expected value E[Y | X] — Regression models how the conditional mean E[Y | X] varies smoothly across predictor values X."
  },
  {
    "id": "slr-t18-q2",
    "level": "Basic",
    "question": "Francis Galton originally introduced the word 'regression' while observing:",
    "answer": "Heights of tall parents' children tending back toward population average — Galton (1886) called extreme children's shift toward the overall mean 'regression toward mediocrity'."
  },
  {
    "id": "slr-t18-q3",
    "level": "Basic",
    "question": "Which scenario is best solved by regression rather than classification?",
    "answer": "Forecasting monthly electricity charge in ₹ from kilowatt-hours consumed — Electricity charges in ₹ vary on a continuous numerical scale, matching regression."
  },
  {
    "id": "slr-t18-q4",
    "level": "Basic",
    "question": "In the decomposition Y = f(X) + ε, what role does f(X) play?",
    "answer": "Systematic learnable trend mapping X to Y — f(X) captures the deterministic signal shared between X and Y before random noise ε enters."
  },
  {
    "id": "slr-t18-q5",
    "level": "Basic",
    "question": "Why is regression classified as Supervised Learning?",
    "answer": "Training rows include known ground-truth numeric targets Y alongside inputs X — Supervised algorithms learn parameters by minimizing error against observed target values Y."
  },
  {
    "id": "slr-t18-q6",
    "level": "Intermediate",
    "question": "What is the naive zero-feature prediction baseline that regression must beat to be valuable?",
    "answer": "Predicting constant sample mean ȳ for every instance — Without using predictor X, the MSE-optimal constant guess is sample average ȳ (yielding error TSS)."
  },
  {
    "id": "slr-t18-q7",
    "level": "Intermediate",
    "question": "Which metric directly prevents assigning regression to nominal ID columns like Roll Number 101, 102, 103?",
    "answer": "Nominal IDs have zero meaningful numerical spacing or order — Arbitrary labels cannot be interpolated or averaged meaningfully on a continuous axis."
  },
  {
    "id": "slr-t18-q8",
    "level": "Intermediate",
    "question": "Even with the exact true trend f(X), why do two identical study times often produce 74 and 79 marks?",
    "answer": "Irreducible error ε captures unmeasured factors like exam nerves and prior fluency — Stochastic noise ε represents all omitted covariates and random variation around E[Y | X]."
  },
  {
    "id": "slr-t18-q9",
    "level": "Advanced",
    "question": "Under squared error risk E[(Y - g(X))²], which function g*(X) is theoretically optimal?",
    "answer": "Conditional expectation g*(X) = E[Y | X] — Minimizing expected squared error pointwise yields the conditional mean E[Y | X], with minimum possible MSE equal to Var(ε)."
  },
  {
    "id": "slr-t18-q10",
    "level": "Advanced",
    "question": "A sales manager sees top reps from Q1 slightly cool off in Q2 despite identical quotas. Which statistical phenomenon often contributes?",
    "answer": "Regression toward the mean as extreme positive random luck ε regresses near zero — Extreme outcomes combine skill plus extreme positive noise ε; subsequent periods expect ε ≈ 0."
  },
  {
    "id": "slr-t18-q11",
    "level": "Basic",
    "question": "How do outputs differ between regression and binary classification?",
    "answer": "Regression outputs real numbers on a continuum; classification outputs discrete category labels — Regression targets continuous magnitudes while classification sorts examples into discrete categories."
  },
  {
    "id": "slr-t18-q12",
    "level": "Basic",
    "question": "Despite its name, Logistic Regression belongs to which task family?",
    "answer": "Classification (predicting discrete classes via log-odds probabilities) — Logistic Regression outputs bounded class probabilities [0, 1] and optimizes cross-entropy for classification."
  },
  {
    "id": "slr-t18-q13",
    "level": "Basic",
    "question": "Which evaluation metric belongs strictly to Regression rather than Classification?",
    "answer": "Root Mean Squared Error (RMSE) — RMSE evaluates continuous numeric distance in target units; Accuracy/F1/ROC evaluate discrete class assignments."
  },
  {
    "id": "slr-t18-q14",
    "level": "Basic",
    "question": "Predicting exact student marks (0–100) vs predicting 'Pass / Fail' transforms a problem from:",
    "answer": "Regression into Binary Classification — Discretizing continuous marks across a 40-mark cutoff converts continuous regression into binary classification."
  },
  {
    "id": "slr-t18-q15",
    "level": "Intermediate",
    "question": "Why is fitting OLS linear regression directly on {0: 'Arts', 1: 'Science', 2: 'Commerce'} invalid?",
    "answer": "Integer encodings impose false arithmetic ordering suggesting Science is halfway between Arts and Commerce — Nominal classes lack quantitative order or spacing; regression assumes continuous numerical distances."
  },
  {
    "id": "slr-t18-q16",
    "level": "Intermediate",
    "question": "Why does predicting continuous glucose (mg/dL) first and applying clinical thresholds beat training solely on binary {0, 1} from the start?",
    "answer": "Continuous training preserves exact severity distance from diagnostic cutoffs — 124 mg/dL vs 280 mg/dL carry crucial risk margin lost inside a bare '1' label."
  },
  {
    "id": "slr-t18-q17",
    "level": "Intermediate",
    "question": "Geometrically, a regression model seeks a ______, whereas a classifier seeks a ______.",
    "answer": "Best-fit trend surface near points; decision boundary separating regions — Regression passes through data clouds to predict values; classifiers partition input space between classes."
  },
  {
    "id": "slr-t18-q18",
    "level": "Intermediate",
    "question": "Why does Linear Regression fail as a probability classifier on {0, 1} labels?",
    "answer": "Linear lines are unbounded and easily output impossible predictions like -0.35 or +1.40 — Unconstrained linear predictions escape the valid [0, 1] probability interval."
  },
  {
    "id": "slr-t18-q19",
    "level": "Advanced",
    "question": "Under Bayes Optimal Decision Theory, squared-error loss yields ______, while 0–1 misclassification loss yields ______.",
    "answer": "Posterior conditional mean E[Y | X]; posterior mode argmax_c P(Y = c | X) — Different risk objectives lead directly to conditional expectation for regression vs MAP class assignment for classification."
  },
  {
    "id": "slr-t18-q20",
    "level": "Advanced",
    "question": "When target magnitudes are strictly positive counts or extreme skewed values, which loss bridges symmetric squared error and asymmetric business costs?",
    "answer": "Quantile (Pinball) loss or asymmetric custom cost functions — Quantile regression generalizes conditional expectation to asymmetric under- vs over-prediction penalties."
  },
  {
    "id": "slr-t18-q21",
    "level": "Basic",
    "question": "In 'Predict hospital waiting time from number of incoming patients', identify X and Y:",
    "answer": "X = incoming patients (Independent), Y = waiting time (Dependent) — The known predictor input (patients) is Independent X; the predicted target (wait time) is Dependent Y."
  },
  {
    "id": "slr-t18-q22",
    "level": "Basic",
    "question": "Which axis of a standard 2D scatter plot carries the Dependent variable Y?",
    "answer": "Vertical axis (Ordinate) — Standard convention places explanatory predictor X horizontally and response target Y vertically."
  },
  {
    "id": "slr-t18-q23",
    "level": "Basic",
    "question": "The OLS line of Y on X and the OLS line of X on Y always intersect at:",
    "answer": "Centroid (x̄, ȳ) — Both lines pass through sample means (x̄, ȳ), so they intersect precisely there."
  },
  {
    "id": "slr-t18-q24",
    "level": "Basic",
    "question": "What algebraic product equals r² across the two possible regression lines between X and Y?",
    "answer": "b_yx × b_xy — Multiplying slope of Y on X by slope of X on Y gives [Cov(X,Y)/Var(X)]·[Cov(X,Y)/Var(Y)] = r²."
  },
  {
    "id": "slr-t18-q25",
    "level": "Intermediate",
    "question": "Why can't you algebraically invert ŷ = 10 + 2x to get the optimal OLS line predicting X from Y?",
    "answer": "Y on X minimizes vertical squared deviations in Y, while X on Y minimizes horizontal deviations in X — Unless all points lie perfectly collinear (|r| = 1), vertical and horizontal least squares give distinct lines."
  }
];
export default questions;
