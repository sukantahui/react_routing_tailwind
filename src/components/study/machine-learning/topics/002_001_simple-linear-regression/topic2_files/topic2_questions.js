/**
 * Topic 2: Dependent and independent variables
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t2-q1",
    "question": "What is the independent variable in Simple Linear Regression?",
    "answer": "It is the input feature X (predictor/explanatory variable) plotted on the horizontal axis that we use to forecast the outcome.",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q2",
    "question": "What is the dependent variable?",
    "answer": "It is the continuous target outcome Y plotted on the vertical axis whose expected value depends on changes in X.",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q3",
    "question": "Give two alternative names for X and two for Y.",
    "answer": "X is also called predictor/feature (or regressor); Y is also called response/target (or regressand).",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q4",
    "question": "In 'Predict delivery time from distance covered', which is X and which is Y?",
    "answer": "Distance covered is Independent (X), and Delivery time is Dependent (Y).",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q5",
    "question": "On a standard 2D scatter plot, which axis holds the dependent variable Y?",
    "answer": "The vertical axis (ordinate).",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q6",
    "question": "Does simple linear regression allow more than one independent variable X?",
    "answer": "No — by definition 'Simple' linear regression has exactly one independent variable X; two or more predictors enter Multiple Linear Regression.",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q7",
    "question": "At what special point do the lines of Y on X and X on Y always cross?",
    "answer": "Both OLS lines always intersect at the sample mean centroid (x̄, ȳ).",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q8",
    "question": "What is the geometric meaning of b_yx · b_xy?",
    "answer": "It equals the coefficient of determination r² between X and Y.",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q9",
    "question": "Why is X called 'explanatory' in statistics?",
    "answer": "Because variations in X help explain observed variations in the dependent response Y.",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q10",
    "question": "What happens to a predicted Y if X is completely unrelated to it?",
    "answer": "The slope approaches zero, so predicted Y stays close to the constant mean ȳ regardless of X.",
    "level": "Basic"
  },
  {
    "id": "slr-t2-q11",
    "question": "Why can't you just invert y = b0 + b1·x to get the optimal predictor of X from Y?",
    "answer": "Because OLS of Y on X minimizes vertical squared errors in Y, whereas optimal OLS of X on Y minimizes horizontal squared errors in X.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q12",
    "question": "When do the line of Y on X and algebraic inverse of X on Y coincide exactly?",
    "answer": "Only when |r| = 1, meaning all data points fall on a perfect straight line with zero residual error.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q13",
    "question": "Explain target leakage in choosing an independent variable.",
    "answer": "Target leakage happens when X includes future or outcome-derived measurements not actually available when predicting Y in deployment.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q14",
    "question": "If Y is measured in ₹ and X in sq ft, what are the units of b_yx and b_xy?",
    "answer": "b_yx has units ₹/sq ft, while b_xy has units sq ft/₹.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q15",
    "question": "Does the sign (+ or -) of slope b_yx ever differ from the sign of b_xy?",
    "answer": "Never — both share the sign of sample covariance Cov(X, Y), because Var(X) and Var(Y) are strictly non-negative.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q16",
    "question": "What happens to OLS if Var(X) = 0 (all X values are identical)?",
    "answer": "The slope formula divides by Σ(x_i - x̄)² = 0, making the slope undefined because you cannot fit a line over a single vertical stack.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q17",
    "question": "In an experiment (like fertilizer dosage vs crop yield), how does X behave differently from passive surveys?",
    "answer": "Experimenters deliberately control X, helping isolate causal responses rather than purely observational correlation.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q18",
    "question": "If we swap X and Y axes, does Pearson correlation r change?",
    "answer": "No, correlation r is symmetric between X and Y, unlike regression slopes b_yx and b_xy.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q19",
    "question": "What is an exogenous vs endogenous distinction in plain regression language?",
    "answer": "Independent predictors determined outside the system are exogenous (X), while outcomes determined inside the modeled system are endogenous (Y).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q20",
    "question": "How does errors-in-variables (measurement noise inside X) affect the slope?",
    "answer": "Random noise inside independent predictor X attenuates (shrinks) the estimated OLS slope toward zero ('attenuation bias').",
    "level": "Intermediate"
  },
  {
    "id": "slr-t2-q21",
    "question": "Derive the relationship between angle between the two regression lines and correlation r.",
    "answer": "Both lines pass through (x̄, ȳ); as |r|→1 their slopes become reciprocals (zero angle), while as r→0 they approach perpendicularity (Y=ȳ horizontal vs X=x̄ vertical).",
    "level": "Advanced"
  },
  {
    "id": "slr-t2-q22",
    "question": "Under the classic Gauss-Markov setup, why is X treated as fixed or conditioned upon?",
    "answer": "Treating X as conditioned ensures residuals ε have E[ε|X]=0 and prevents X-error covariance from biasing OLS estimates.",
    "level": "Advanced"
  },
  {
    "id": "slr-t2-q23",
    "question": "Compare Total Least Squares (Orthogonal Regression) against OLS of Y on X.",
    "answer": "OLS minimizes vertical distances assuming X is noise-free; Total Least Squares minimizes perpendicular distances assuming both X and Y suffer measurement error.",
    "level": "Advanced"
  },
  {
    "id": "slr-t2-q24",
    "question": "What happens if a researcher uses sample mean-imputed X in regression?",
    "answer": "Variance of X shrinks artificially and attenuation/bias can alter slope estimates relative to complete observations.",
    "level": "Advanced"
  },
  {
    "id": "slr-t2-q25",
    "question": "If r = 0.6 and b_yx = 1.2, compute b_xy analytically.",
    "answer": "Since b_yx · b_xy = r², b_xy = 0.6² / 1.2 = 0.36 / 1.2 = 0.30.",
    "level": "Advanced"
  }
];

export default questions;
