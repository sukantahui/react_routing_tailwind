/**
 * Topic 8: Training Logistic Regression
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "logreg-t8-q1",
    "question": "Why doesn't Logistic Regression have a closed-form Normal Equation like OLS?",
    "shortAnswer": "Because Sigmoid introduces non-linear exponentials into Log-Loss gradients so weights cannot be isolated algebraically via (X^T X)^-1.",
    "explanation": "We optimize iteratively via Gradient Descent, L-BFGS, or Newton-CG.",
    "hint": "Set gradient = 0 -> transcendental equation in exp(w·x)!",
    "level": "Intermediate",
    "codeExample": "# No closed-form solution -> iterative solver required"
  },
  {
    "id": "logreg-t8-q2",
    "question": "Write the exact Binary Cross-Entropy (Log Loss) formula for N samples.",
    "shortAnswer": "J(w, b) = -(1/N) * sum_{i=1}^N [y_i * ln(p_i) + (1 - y_i) * ln(1 - p_i)].",
    "explanation": "Reduces cleanly to -ln(p_i) when y_i=1, and -ln(1-p_i) when y_i=0.",
    "hint": "Remember the leading minus sign because ln(p) <= 0!",
    "level": "Basic",
    "codeExample": "loss = -(y*math.log(p) + (1-y)*math.log(1-p))"
  },
  {
    "id": "logreg-t8-q3",
    "question": "How is Binary Cross-Entropy derived from Bernoulli Maximum Likelihood?",
    "shortAnswer": "Take product Π p_i^y_i (1-p_i)^(1-y_i), apply log to convert product to sum, and negate to minimize.",
    "explanation": "Maximizing data likelihood equals minimizing negative log-likelihood identically.",
    "hint": "MLE -> Log-Likelihood -> Negate = Log Loss!",
    "level": "Intermediate",
    "codeExample": "# Minimize(-log Likelihood) == Maximize Likelihood"
  },
  {
    "id": "logreg-t8-q4",
    "question": "Why is Log-Loss strictly convex in parameters (w, b)?",
    "shortAnswer": "The Hessian matrix X^T D X is positive semi-definite everywhere because D_ii = p_i(1-p_i) > 0.",
    "explanation": "Guarantees every local minimum IS the unique global minimum.",
    "hint": "Bowl shape holds for all linear inputs!",
    "level": "Advanced",
    "codeExample": "# Hessian X^T diag(p*(1-p)) X >= 0 -> Convex!"
  },
  {
    "id": "logreg-t8-q5",
    "question": "What is the starting Log Loss if weights initialize at 0 (predicting p = 0.50 everywhere)?",
    "shortAnswer": "ln(2) ≈ 0.6931 nats!",
    "explanation": "Whether y=1 or y=0, -ln(0.5) = ln(2) ≈ 0.6931 — great sanity check for your training loop! If your trained model ends above 0.693 on balanced data, training broke!",
    "hint": "Random coin baseline loss = ln(2) = 0.693!",
    "level": "Intermediate",
    "codeExample": "assert round(-math.log(0.5), 4) == 0.6931"
  },
  {
    "id": "logreg-t8-q6",
    "question": "Write the exact gradient ∂J/∂w_j of Binary Log-Loss.",
    "shortAnswer": "(1/N) * sum_{i=1}^N (p_i - y_i) * x_{i,j}.",
    "explanation": "Notice the term `p_i * (1 - p_i)` canceled cleanly between dσ/dz and d(BCE)/dp!",
    "hint": "Error residual (p - y) multiplied directly by feature x_j.",
    "level": "Intermediate",
    "codeExample": "grad_wj = sum((p - y) * xj for p, y, xj in rows) / N"
  },
  {
    "id": "logreg-t8-q7",
    "question": "Write the exact bias gradient ∂J/∂b.",
    "shortAnswer": "(1/N) * sum_{i=1}^N (p_i - y_i).",
    "explanation": "Bias update corresponds to multiplying residual error by constant x_0 = 1.",
    "hint": "Average signed probability residual.",
    "level": "Basic",
    "codeExample": "grad_b = sum(p - y for p, y in rows) / N"
  },
  {
    "id": "logreg-t8-q8",
    "question": "Why does gradient descent move in the OPPOSITE direction of gradient: `w = w - lr * grad`?",
    "shortAnswer": "Because the gradient points uphill toward maximum loss; subtracting walks downhill toward minimum loss!",
    "explanation": "Flipping to `+` causes gradient ascent, blowing Log Loss upward!",
    "hint": "Subtract gradient to minimize cost!",
    "level": "Basic",
    "codeExample": "w -= lr * grad_w"
  },
  {
    "id": "logreg-t8-q9",
    "question": "Compare `lbfgs`, `liblinear`, and `saga` solvers in scikit-learn.",
    "shortAnswer": "`lbfgs` is fast default for medium data; `liblinear` suits small/L1 data; `saga` scales to massive rows + L1/ElasticNet.",
    "explanation": "Picking the right solver saves minutes on million-row tables.",
    "hint": "Solver controls optimization algorithm, not objective.",
    "level": "Intermediate",
    "codeExample": "LogisticRegression(solver='saga', penalty='l1')"
  },
  {
    "id": "logreg-t8-q10",
    "question": "Why should bias `b` NEVER be included inside L2 regularization penalty `λ ||w||²`?",
    "shortAnswer": "Penalizing b pulls predictions unfairly toward p = 0.50 even when true class ratio is 90/10.",
    "explanation": "Regularization controls feature slope complexity, not overall class baseline.",
    "hint": "Exclude b from penalty sum!",
    "level": "Intermediate",
    "codeExample": "# L2 term: (lam / (2*N)) * sum(wj**2 for wj in w)  -- NO b^2!"
  },
  {
    "id": "logreg-t8-q11",
    "question": "How does feature scaling speed up Gradient Descent convergence?",
    "shortAnswer": "Eliminates elongated elliptical loss valleys so one moderate learning rate η advances smoothly along every axis.",
    "explanation": "Unscaled `[Hours=5, Income=50000]` forces tiny learning rate to avoid Income blowup while Hours barely moves.",
    "hint": "Round circular bowl beats narrow canyon.",
    "level": "Intermediate",
    "codeExample": "# Standardize inputs before custom gradient descent"
  },
  {
    "id": "logreg-t8-q12",
    "question": "What happens if learning rate η is way too high?",
    "shortAnswer": "Loss oscillates wildly or diverges upward cleanly toward NaN/OverflowError.",
    "explanation": "Check loss curve epoch-by-epoch; halve η whenever loss rises.",
    "hint": "Overshoots minimum across the canyon walls.",
    "level": "Basic",
    "codeExample": "# If loss[t] > loss[t-1]: cut learning rate lr in half!"
  },
  {
    "id": "logreg-t8-q13",
    "question": "What happens if learning rate η is way too small (e.g. 1e-6)?",
    "shortAnswer": "Training converges accurately yet takes tens of thousands of iterations slowly.",
    "explanation": "Monitor relative loss change `|J_t - J_{t-1}| < 1e-6`.",
    "hint": "Safe baby steps crawl slowly.",
    "level": "Basic",
    "codeExample": "# Monitor convergence delta every 10 epochs"
  },
  {
    "id": "logreg-t8-q14",
    "question": "Why clamp predicted `p` cleanly using `1e-15` inside Log-Loss calculation?",
    "shortAnswer": "Because `math.log(0.0)` raises `ValueError: math domain error` cleanly in Python!",
    "explanation": "Even when σ(z) rounds to 0.0 or 1.0 in float64, clipping guarantees finite logs.",
    "hint": "Protective clamp guards numerical edge cases.",
    "level": "Intermediate",
    "codeExample": "p = min(max(p, 1e-15), 1.0 - 1e-15)"
  },
  {
    "id": "logreg-t8-q15",
    "question": "Compare Batch GD vs Stochastic GD (SGD) vs Mini-Batch GD.",
    "shortAnswer": "Batch sums all N rows per step; SGD updates after 1 random row; Mini-Batch balances stability & speed across batches of 32–256 rows.",
    "explanation": "Scikit-learn's `SGDClassifier(loss='log_loss')` trains logistic regression via SGD for streaming/massive data.",
    "hint": "Full sum vs 1 row vs small batch.",
    "level": "Intermediate",
    "codeExample": "# Batch: smooth deterministic; Mini-batch: scalable GPU/CPU"
  },
  {
    "id": "logreg-t8-q16",
    "question": "What does `ConvergenceWarning: lbfgs failed to converge` practically tell you?",
    "shortAnswer": "Iteration limit `max_iter=100` hit before gradient dropped below `tol=1e-4`, almost always fixed by StandardScaler or higher `max_iter`.",
    "explanation": "Never ignore ConvergenceWarning — scale features first!",
    "hint": "Scale first, then bump max_iter if still needed.",
    "level": "Basic",
    "codeExample": "LogisticRegression(max_iter=1000)"
  },
  {
    "id": "logreg-t8-q17",
    "question": "Check: What is the gradient `(p - y)` when y=1 and model predicts confident wrong p=0.05?",
    "shortAnswer": "p - y = 0.05 - 1 = -0.95 (large gradient magnitude pushing weight strongly upward!).",
    "explanation": "Contrast with MSE where extra `p(1-p) = 0.0475` shrinks gradient 20x smaller!",
    "hint": "Cross-entropy preserves full error push even inside saturation!",
    "level": "Advanced",
    "codeExample": "# Strong error gradient (-0.95) rescues wrong confident prediction!"
  },
  {
    "id": "logreg-t8-q18",
    "question": "What is Early Stopping in iterative Log-Loss optimization?",
    "shortAnswer": "Halting gradient steps when validation Log Loss stops dropping rather than chasing vanishing training loss noise.",
    "explanation": "Acts like an implicit regularizer preventing late-epoch weight inflation.",
    "hint": "Track val_loss alongside train_loss.",
    "level": "Intermediate",
    "codeExample": "# Stop training if val_loss fails to drop for 10 checks"
  },
  {
    "id": "logreg-t8-q19",
    "question": "Can Newton-Raphson (IRLS) train Logistic Regression faster than GD?",
    "shortAnswer": "Yes — quadratic convergence in ~5–15 steps using Hessian H = X^T W X, though inverting d×d matrix costs O(d³) per step.",
    "explanation": "Great for low-dimensional statistical tables (`statsmodels`); L-BFGS approximates Hessian cheaply in O(d).",
    "hint": "Second-order speed vs Hessian inversion cost.",
    "level": "Advanced",
    "codeExample": "# Statsmodels uses Newton/IRLS by default on small tabular datasets"
  },
  {
    "id": "logreg-t8-q20",
    "question": "How does sample weighting `sample_weight` alter Log Loss?",
    "shortAnswer": "Multiplies each sample's log-loss contribution by `alpha_i` before averaging.",
    "explanation": "Allows business cost weighting directly inside training objective.",
    "hint": "Up-weights critical transactions during fit.",
    "level": "Intermediate",
    "codeExample": "# J = sum(w_i * loss_i) / sum(w_i)"
  },
  {
    "id": "logreg-t8-q21",
    "question": "Verify sanity: Why is Log Loss strictly >= 0 always?",
    "shortAnswer": "Since 0 < p < 1, both ln(p) < 0 and ln(1-p) < 0; multiplying by -1 makes every term strictly > 0.",
    "explanation": "Perfect oracle prediction p -> 1 for y=1 approaches loss -> 0.",
    "hint": "Loss = 0 means zero prediction error.",
    "level": "Basic",
    "codeExample": "# -ln(1.0) == 0.0; -ln(0.5) == 0.693; -ln(0.01) == 4.605"
  },
  {
    "id": "logreg-t8-q22",
    "question": "What does a final converged training Log Loss HIGHER than `0.693` on balanced data warn you about?",
    "shortAnswer": "Either gradient descent diverged/bugged, inverted labels/sign `+ lr * grad`, or learning rate collapsed.",
    "explanation": "Baseline 50/50 constant guess already gets 0.693!",
    "hint": "Instant bug alarm during implementation!",
    "level": "Intermediate",
    "codeExample": "# Check: final balanced loss MUST drop cleanly below 0.693!"
  },
  {
    "id": "logreg-t8-q23",
    "question": "How do you implement L2 regularization gradient cleanly in Python?",
    "shortAnswer": "Add `(lam / N) * w[j]` to `grad_w[j]`; leave `grad_b` untouched.",
    "explanation": "Shrinks weights geometrically on every step (`weight decay`).",
    "hint": "Penalty derivative: d/dw (lam/2N * w^2) = (lam/N)*w.",
    "level": "Intermediate",
    "codeExample": "grad_w[j] += (lam / N) * w[j]"
  },
  {
    "id": "logreg-t8-q24",
    "question": "In Abhronila's diagnostic script, why check training + validation Log Loss curves together?",
    "shortAnswer": "If training Log Loss keeps falling while validation Log Loss starts rising, weights are memorizing noise (overfitting) — strengthen L2 regularization!",
    "explanation": "U-turn in val Log Loss marks exact overfitting onset.",
    "hint": "Compare train vs val loss trajectories.",
    "level": "Basic",
    "codeExample": "# Divergence between train & val loss => increase regularization"
  },
  {
    "id": "logreg-t8-q25",
    "question": "Summarize the single most important difference between training OLS Linear Regression and Logistic Regression.",
    "shortAnswer": "OLS has closed-form Normal Equation over convex quadratic MSE; Logistic Regression minimizes convex Log-Loss iteratively via GD/L-BFGS since Sigmoid yields no algebraic closed form.",
    "explanation": "Exact linear algebra vs iterative convex optimization.",
    "hint": "Closed-form (X^T X)^-1 vs iterative Log-Loss descent.",
    "level": "Basic",
    "codeExample": "# GD / L-BFGS minimizes Binary Cross-Entropy cleanly"
  }
];

export default questions;
