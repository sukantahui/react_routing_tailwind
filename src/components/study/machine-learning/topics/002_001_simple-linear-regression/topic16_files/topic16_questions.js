/**
 * Topic 16: Numerical Exercises
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t16-q1",
    "question": "When two regression lines 8x - 10y + 66 = 0 and 40x - 18y = 214 intersect, what point does their solution represent?",
    "answer": "Their intersection point gives the exact sample means (x̄, ȳ) = (13, 17).",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q2",
    "question": "How do you identify which of two given equations is the line of Y on X?",
    "answer": "Test an assignment: compute b_yx and b_xy; the valid assignment MUST satisfy 0 <= b_yx · b_xy <= 1.",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q3",
    "question": "Given b_yx = 0.8 and b_xy = 0.45, calculate Pearson correlation r.",
    "answer": "r = +sqrt(0.8 × 0.45) = +sqrt(0.36) = +0.60.",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q4",
    "question": "Given b_yx = -1.2 and b_xy = -0.3, compute r cleanly.",
    "answer": "r = -sqrt((-1.2)(-0.3)) = -sqrt(0.36) = -0.60 (always keep negative sign!).",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q5",
    "question": "Why is b_yx = 1.6 and b_xy = 0.8 impossible for any dataset?",
    "answer": "Their product equals 1.28 > 1, violating Cauchy-Schwarz (r² <= 1).",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q6",
    "question": "Can b_yx ever be positive while b_xy is negative?",
    "answer": "Never! Both share the sign of Cov(X, Y).",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q7",
    "question": "Compute b1 given x̄ = 10, ȳ = 40, s_x = 4, s_y = 12, and r = 0.5.",
    "answer": "b1 = r·(s_y/s_x) = 0.5 × (12/4) = 1.5; b0 = 40 - 1.5(10) = 25.",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q8",
    "question": "What shortcut gives SSE directly from S_yy, b1, and S_xy?",
    "answer": "SSE = S_yy - b1 · S_xy.",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q9",
    "question": "Suppose you compute (x - x̄) for 6 points and obtain sum = +2. What does that mean?",
    "answer": "Check x̄ or subtraction! Sum of centered deviations around exact mean x̄ must always be 0.",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q10",
    "question": "Given n = 5, S_xx = 40, S_xy = 64, find b1.",
    "answer": "b1 = 64 / 40 = 1.6.",
    "level": "Basic"
  },
  {
    "id": "slr-t16-q11",
    "question": "Given n = 6, Σx = 24, Σy = 54, Σx² = 114, Σxy = 252, find b1 and b0 using raw-sum Normal Equations.",
    "answer": "b1 = (6·252 - 24·54)/(6·114 - 576) = (1512 - 1296)/(684 - 576) = 216/108 = 2.0; x̄=4, ȳ=9 -> b0 = 9 - 2(4) = 1.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q12",
    "question": "Continuing the previous result (b1 = 2.0, S_xx = 18, S_xy = 36), suppose Σy² = 570. Compute SSE and R².",
    "answer": "S_yy = 570 - 54²/6 = 570 - 486 = 84; SSE = 84 - 2.0(36) = 12; R² = 1 - 12/84 = 72/84 ≈ 0.8571.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q13",
    "question": "Find the variance of X if the line of X on Y is x = 0.6y + 2, s_y = 5, and r = 0.8.",
    "answer": "b_xy = r·(s_x/s_y) => 0.6 = 0.8·(s_x/5) => s_x = 3 / 0.8 = 3.75 => Var(X) = 14.0625.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q14",
    "question": "What happens to dual regression lines when r = 0?",
    "answer": "The lines become perpendicular: Y = ȳ (horizontal) and X = x̄ (vertical).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q15",
    "question": "What happens to dual regression lines when |r| = 1?",
    "answer": "Both lines coincide into one single straight line passing through every point.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q16",
    "question": "If Y = 10 - 2X is the regression line of Y on X and σ_y = 6, what bounds exist on σ_x?",
    "answer": "Since |r| = |b_yx|·(s_x/s_y) <= 1, we need 2·(s_x/6) <= 1 => s_x <= 3.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q17",
    "question": "Compute Residual Standard Error s_e if SSE = 12 and n = 6.",
    "answer": "s_e = sqrt(12 / (6 - 2)) = sqrt(3) ≈ 1.732.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q18",
    "question": "Given SE(b1) = s_e / sqrt(S_xx) with s_e = sqrt(3) and S_xx = 18, find the t-statistic for b1 = 2.0.",
    "answer": "SE(b1) = sqrt(3/18) = sqrt(1/6) ≈ 0.4082; t = 2.0 / 0.4082 ≈ 4.90.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q19",
    "question": "Why is raw formula denominator nΣx² - (Σx)² mathematically identical to n·S_xx?",
    "answer": "Because S_xx = Σx² - (Σx)²/n; multiplying through by n gives nΣx² - (Σx)² directly.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q20",
    "question": "In coded deviation problems where u = (x - A)/h and v = (y - B)/k, how does b_yx relate to b_vu?",
    "answer": "b_yx = (k / h) · b_vu, letting you fit tiny integers first and unscale cleanly at the end!",
    "level": "Intermediate"
  },
  {
    "id": "slr-t16-q21",
    "question": "Express the acute angle θ between lines of Y on X and X on Y in terms of r, s_x, and s_y.",
    "answer": "tan θ = [(1 - r²) / |r|] · [s_x·s_y / (s_x² + s_y²)], confirming θ = 0 when |r|=1 and θ = 90° when r = 0.",
    "level": "Advanced"
  },
  {
    "id": "slr-t16-q22",
    "question": "Verify why shifting all points by (x - A, y - B) leaves b1 and R² completely invariant.",
    "answer": "Subtracting constants cancels inside (x_i - x̄) and (y_i - ȳ), keeping S_xx, S_xy, and S_yy untouched.",
    "level": "Advanced"
  },
  {
    "id": "slr-t16-q23",
    "question": "Given total variance TSS = 250, n = 12, and F-statistic = 40, recover R² quickly without computing sums.",
    "answer": "Using F = [R² / (1 - R²)] · (n - 2): 40 = [R²/(1-R²)] · 10 => R²/(1-R²) = 4 => R² = 4/5 = 0.80!",
    "level": "Advanced"
  },
  {
    "id": "slr-t16-q24",
    "question": "If SSR = 180 and SSE = 20 across n = 22 points, compute F_{1, 20}, Adjusted R², and R².",
    "answer": "R² = 180/200 = 0.90; F = (180/1) / (20/20) = 180; Adj R² = 1 - (20/20)/(200/21) = 1 - 1/9.5238 = 0.895.",
    "level": "Advanced"
  },
  {
    "id": "slr-t16-q25",
    "question": "If someone reports s_x = 10, s_y = 20, b_yx = 3.0, spot the contradiction immediately.",
    "answer": "b_yx = r·(20/10) = 2r => 3.0 requires r = 1.5, which violates |r| <= 1!",
    "level": "Advanced"
  }
];

export default questions;
