/**
 * Topic 0: Meaning of regression
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t0-q1",
    "question": "What does the term 'regression' mean in supervised machine learning?",
    "answer": "Regression is a supervised learning task that estimates a mathematical relationship between input variables X and a continuous numerical target Y to predict 'how much' rather than 'which category'.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q2",
    "question": "Who coined the statistical term 'regression' and in what context?",
    "answer": "Francis Galton introduced it in 1886 while analyzing how tall or short parents tend to have children whose heights move closer to the overall population average ('regression toward the mean').",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q3",
    "question": "Why is regression called a supervised learning method?",
    "answer": "Training examples contain both input features X and known numerical target labels Y, allowing the algorithm to learn from observed ground truth errors.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q4",
    "question": "Give three everyday Indian real-world examples suited for regression.",
    "answer": "Predicting monthly household electricity bills in ₹ from unit consumption, predicting flat prices in Kolkata from square footage, and estimating marks from weekly study hours.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q5",
    "question": "What does E[Y | X = x] signify in regression?",
    "answer": "It stands for the conditional expected value (average) of output Y across all instances sharing the exact input value X = x.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q6",
    "question": "In Y = f(X) + ε, what do f(X) and ε represent?",
    "answer": "f(X) is the systematic learnable relationship connecting X to Y, while ε is random error capturing unobserved influences and measurement noise.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q7",
    "question": "Can regression predict non-negative prices or counts?",
    "answer": "Yes, prices in ₹, salaries in lakhs, rainfall in mm, and response latency in ms are continuous quantities modeled by regression.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q8",
    "question": "Does predicting a single constant sample mean count as useful regression?",
    "answer": "Predicting ȳ is the zero-predictor baseline model; genuine regression uses X to improve accuracy significantly beyond ȳ.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q9",
    "question": "Why shouldn't Roll Number or Aadhaar ID be predicted with regression?",
    "answer": "IDs are arbitrary categorical identifiers lacking meaningful numerical distance or ordering; adding two Roll Numbers has no physical meaning.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q10",
    "question": "What distinguishes exploratory correlation from regression?",
    "answer": "Correlation measures symmetric linear strength with a unitless number r, whereas regression builds a directional equation X → Y in real measurement units for forecasting.",
    "level": "Basic"
  },
  {
    "id": "slr-t0-q11",
    "question": "How does regression reduce uncertainty compared to guessing ȳ?",
    "answer": "By partitioning total squared deviation TSS = Σ(y_i - ȳ)² into explained trend variation SSR and smaller unexplained residual variation SSE = Σ(y_i - ŷ_i)².",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q12",
    "question": "Why do two identical X values rarely yield identical Y outcomes in practice?",
    "answer": "Omitted covariates (for example, sleep quality or exam difficulty alongside study hours) create the stochastic spread captured by ε.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q13",
    "question": "Does a successful regression model automatically prove X causes Y?",
    "answer": "No. Regression captures statistical association from observational data; causal inference requires controlled experiments or formal causal identification assumptions.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q14",
    "question": "What happens to regression forecasts if f(X) completely ignores an important driver?",
    "answer": "That omitted driver's effect spills into the residual ε, raising prediction error and potentially biasing estimated trends if it correlates with X.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q15",
    "question": "Why is continuous scale preservation crucial for regression targets?",
    "answer": "Distances between predictions (e.g. ₹50,000 vs ₹52,000 vs ₹80,000) directly determine error severity, unlike nominal categories.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q16",
    "question": "When does regression overlap with time-series forecasting?",
    "answer": "When predictors include lagged past values or time index t to forecast future continuous values like daily sales or temperature.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q17",
    "question": "What makes regression parametric in Simple Linear Regression?",
    "answer": "It summarizes the entire infinite input-output mapping using a fixed small vector of parameters (just intercept β0 and slope β1).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q18",
    "question": "How do we evaluate whether regression actually learned something useful?",
    "answer": "We compare model error (SSE, RMSE, MAE) against the constant mean baseline and compute R², verifying meaningful out-of-sample error reduction.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q19",
    "question": "Can discrete integer counts like 'number of daily orders' ever use linear regression?",
    "answer": "When counts are large and spread widely, linear regression can serve as a first approximation, though count models (Poisson) enforce non-negativity.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q20",
    "question": "Why is visualization the recommended step immediately before fitting regression?",
    "answer": "A scatter plot reveals curve shapes, outliers, clusters, or flat noise immediately, preventing blind fitting of straight lines to non-linear data.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t0-q21",
    "question": "Under squared-error loss L(y, ŷ) = (y - ŷ)², what theoretical function minimizes expected risk?",
    "answer": "By calculus of variations, E[(Y - g(X))²] is minimized uniquely by the conditional expectation g*(x) = E[Y | X = x].",
    "level": "Advanced"
  },
  {
    "id": "slr-t0-q22",
    "question": "How does heteroscedastic noise (Var(ε | X) varying with X) affect basic regression?",
    "answer": "Point predictions from OLS remain unbiased if E[ε|X]=0, but standard errors shrink/inflate unevenly, distorting confidence intervals.",
    "level": "Advanced"
  },
  {
    "id": "slr-t0-q23",
    "question": "Explain the irreducible error limit in regression modeling.",
    "answer": "Even the oracle function f(X) cannot predict pure randomness ε; hence expected MSE has a strict lower bound equal to Var(ε).",
    "level": "Advanced"
  },
  {
    "id": "slr-t0-q24",
    "question": "Contrast generative conditional density estimation against discriminative regression.",
    "answer": "Regression directly models E[Y | X] without modeling the marginal input density P(X), making it sample-efficient for prediction.",
    "level": "Advanced"
  },
  {
    "id": "slr-t0-q25",
    "question": "Why might Galton's regression toward the mean fool a business manager evaluating employee bonuses?",
    "answer": "Top performers often have a mix of skill and positive luck ε; next quarter their luck reverts toward zero even without policy changes.",
    "level": "Advanced"
  }
];

export default questions;
