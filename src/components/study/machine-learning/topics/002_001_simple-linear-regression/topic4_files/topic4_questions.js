/**
 * Topic 4: Regression equation
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t4-q1",
    "question": "What does the hat symbol in ŷ = b0 + b1·x signify?",
    "answer": "It indicates a model-predicted (estimated) expectation rather than an observed actual measurement y.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q2",
    "question": "Write the algebraic link between sample means (x̄, ȳ) and the regression equation.",
    "answer": "ȳ = b0 + b1·x̄, meaning the point (x̄, ȳ) always lies directly on the fitted regression line.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q3",
    "question": "In ŷ = a + b·x, which letter stands for slope and which for intercept?",
    "answer": "a is the intercept (value when x=0) and b is the slope (rate of change per unit x).",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q4",
    "question": "Why is the raw formula b1 = [nΣxy - (Σx)(Σy)] / [nΣx² - (Σx)²] popular in written exams?",
    "answer": "You can compute all four required totals (Σx, Σy, Σx², Σxy) systematically in a neat 4-column table.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q5",
    "question": "Compute b0 if x̄ = 6, ȳ = 40, and b1 = 4.5.",
    "answer": "b0 = 40 - 4.5 × 6 = 40 - 27 = 13.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q6",
    "question": "Why are the normal equations called 'normal'?",
    "answer": "Because the residual vector (y - ŷ) is geometrically orthogonal ('normal', 90°) to the predictor vector x and constant vector 1.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q7",
    "question": "Does changing symbol names from (b0, b1) to (θ0, θ1) change predictions?",
    "answer": "No — symbol letters are purely notational; the computed line and numbers remain identical.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q8",
    "question": "Can b0 ever be negative even when all Y values are positive?",
    "answer": "Yes! For example, if data starts at X=500 sq ft, projecting backward to X=0 can produce a mathematically negative intercept b0.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q9",
    "question": "What happens to the fitted equation if b1 = 0?",
    "answer": "The equation collapses to ŷ = b0 = ȳ, a horizontal line ignoring X.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q10",
    "question": "How do you derive the regression equation from SSE = Σ(y_i - b0 - b1·x_i)²?",
    "answer": "Take partial derivatives with respect to b0 and b1, set both to zero, and solve the resulting linear system.",
    "level": "Basic"
  },
  {
    "id": "slr-t4-q11",
    "question": "Why is deviation-form Σ(x - x̄)² safer in floating-point software than raw Σx² - (Σx)²/n?",
    "answer": "When X values are large with small spread (e.g., years 2020..2025), subtracting two huge numbers Σx² and (Σx)²/n loses significant precision (catastrophic cancellation).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q12",
    "question": "Prove quickly from the first Normal Equation Σy = nb0 + b1Σx that the sum of residuals is zero.",
    "answer": "Rearranging gives Σ(y_i - b0 - b1·x_i) = Σe_i = 0 directly!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q13",
    "question": "What does the second Normal Equation Σx_i·e_i = 0 imply geometrically?",
    "answer": "Residuals carry zero correlation with input predictor X; no remaining linear signal in X was left behind.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q14",
    "question": "When is regression through the origin (ŷ = b1·x, setting b0 = 0) justified?",
    "answer": "Only when physical/economic theory demands y = 0 at x = 0 AND data near zero confirms linearity without fixed bias.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q15",
    "question": "What goes wrong if you omit b0 arbitrarily when the data actually has non-zero intercept?",
    "answer": "Σe_i no longer sums to zero, R² formulas break, and the forced origin tilts b1 away from the true local rate of change.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q16",
    "question": "If every Y value increases by +50, how does the regression equation change?",
    "answer": "b0 increases by +50 while slope b1 stays completely unchanged.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q17",
    "question": "If every X value increases by +10, how do b1 and b0 change?",
    "answer": "Slope b1 stays unchanged, while intercept b0 shifts by -10 · b1 to preserve predictions.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q18",
    "question": "If Y changes from ₹ to thousands of ₹ (dividing Y by 1000), what happens to b0 and b1?",
    "answer": "Both b0 and b1 are divided by 1000.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q19",
    "question": "Check consistency: given ŷ = 12 + 3x with Σx = 50 and n = 10, what must Σy equal?",
    "answer": "x̄ = 5, so ȳ = 12 + 3(5) = 27, giving Σy = 10 × 27 = 270.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q20",
    "question": "How does standardization (z-scoring X and Y) simplify the regression equation?",
    "answer": "Means become 0 so b0 = 0, and standardized slope equals Pearson correlation r: z_y_hat = r · z_x.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t4-q21",
    "question": "Express the closed-form normal equations in matrix notation for SLR.",
    "answer": "β̂ = (X^T X)^{-1} X^T y where X has two columns [1, x_i], producing identical (b0, b1).",
    "level": "Advanced"
  },
  {
    "id": "slr-t4-q22",
    "question": "Why is the matrix X^T X strictly positive-definite (invertible) whenever X has at least two distinct values?",
    "answer": "Because determinant det(X^T X) = n·Σ(x_i - x̄)² > 0 as long as Var(X) > 0.",
    "level": "Advanced"
  },
  {
    "id": "slr-t4-q23",
    "question": "Using the Hessian matrix of SSE(b0, b1), confirm that the Normal Equations give a global minimum rather than a saddle point.",
    "answer": "The Hessian is 2·(X^T X), which is positive definite whenever Var(X) > 0, proving strict convexity and a unique global minimum.",
    "level": "Advanced"
  },
  {
    "id": "slr-t4-q24",
    "question": "Contrast centered predictor equation ŷ = ȳ + b1(x - x̄) with raw ŷ = b0 + b1·x.",
    "answer": "Centering orthogonalizes intercept and slope estimates so Cov(ȳ, b1) = 0.",
    "level": "Advanced"
  },
  {
    "id": "slr-t4-q25",
    "question": "Derive how Pearson r relates to slope b1 via standard deviations.",
    "answer": "b1 = r · (s_y / s_x), showing slope equals standardized correlation scaled by target-to-predictor dispersion ratio.",
    "level": "Advanced"
  }
];

export default questions;
