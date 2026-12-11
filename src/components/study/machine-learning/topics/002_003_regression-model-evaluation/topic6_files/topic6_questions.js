/**
 * Topic 6: Residual analysis
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "eval-t6-q1",
    "question": "What is residual analysis in regression?",
    "answer": "Inspecting individual errors e_i = y_i - ŷ_i visually and statistically after fitting to verify model assumptions and spot missed patterns.",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q2",
    "question": "Which primary scatter plot inspects linearity and equal variance simultaneously?",
    "answer": "Residuals (e_i) vs Fitted Values (ŷ_i).",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q3",
    "question": "What pattern should a healthy Residuals vs Fitted plot display?",
    "answer": "A horizontal patternless cloud scattered evenly around zero with roughly uniform vertical thickness.",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q4",
    "question": "What problem does a distinct U-shaped pattern inside Residuals vs Fitted indicate?",
    "answer": "Curvature / non-linearity missed by a straight linear equation.",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q5",
    "question": "What problem does an expanding funnel/megaphone cone indicate?",
    "answer": "Heteroscedasticity (error variance expanding as fitted values increase).",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q6",
    "question": "What graphical tool evaluates whether residuals follow an approximate Normal distribution?",
    "answer": "A Normal Q-Q (Quantile-Quantile) plot comparing standardized residual quantiles against Normal z-quantiles.",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q7",
    "question": "Why shouldn't you rely solely on summary numbers like R² = 0.85 without checking residual plots?",
    "answer": "Anscombe's Quartet shows curves, clusters, and single severe outliers can produce identical R² while hiding completely broken fits.",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q8",
    "question": "Why must Residuals be plotted against ŷ_i rather than actual y_i?",
    "answer": "OLS guarantees zero covariance between ŷ_i and e_i, whereas actual y_i shares positive covariance SSE/n with e_i, creating a misleading diagonal slope.",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q9",
    "question": "What Durbin-Watson statistic value signals clean zero lag-1 autocorrelation?",
    "answer": "DW ≈ 2.0 (values well below 1.5 signal strong positive time correlation).",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q10",
    "question": "Why are standardized residuals divided by `s_e · sqrt(1 - h_ii)` before checking `|r_i| > 3`?",
    "answer": "High-leverage points pull the fitted plane toward themselves, making their raw e_i falsely small unless scaled by sqrt(1 - h_ii).",
    "level": "Basic"
  },
  {
    "id": "eval-t6-q11",
    "question": "Prove quickly why Cov(y, e) = SSE / n in an OLS fit with intercept.",
    "answer": "Write y = ŷ + e; since ē = 0 and Σ(ŷ_i - ȳ)e_i = 0, Cov(y, e) = (1/n)Σ(ŷ_i - ȳ + e_i)e_i = (1/n)Σe_i² = SSE/n!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q12",
    "question": "How does a Scale-Location plot (`sqrt(|standardized_residual|)` vs ŷ_i) improve heteroscedasticity spotting?",
    "answer": "Folds negative and positive errors onto one upward axis, making any upward/downward variance trend slope immediately visible.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q13",
    "question": "Suppose Residuals vs Fitted looks flat and healthy, yet Residuals vs Omitted_Variable_Z shows a clean steep line. What did you uncover?",
    "answer": "Variable Z explains leftover variation and should enter the model cleanly!",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q14",
    "question": "In a Normal Q-Q plot, if points curl ABOVE the 45° line at the right extreme and BELOW at the left extreme (S-shape), what shape do errors have?",
    "answer": "Heavy / fat tails (leptokurtic distribution with more extreme outliers than a Gaussian bell).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q15",
    "question": "When is mild non-normality of residuals acceptable in large datasets (n > 200)?",
    "answer": "By the Central Limit Theorem, point predictions remain valid BLUE and confidence intervals for coefficients remain accurate asymptomatically, though individual Prediction Intervals may need conformal/bootstrap adjustment.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q16",
    "question": "If you observe DW = 0.60 in a monthly retail forecast, why are standard regression t-stats overly optimistic?",
    "answer": "Positive autocorrelation reduces effective independent sample size, causing ordinary SEs to look far smaller than true uncertainty.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q17",
    "question": "What happens when a single bad outlier sits at BOTH high residual AND high leverage (`Residuals vs Leverage` top-right corner)?",
    "answer": "Cook's Distance D_i spikes (> 1 or > 4/n), showing that single point distorts fitted parameters severely.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q18",
    "question": "Why can heteroscedastic funnel residuals appear when modeling ₹ Prices across budget and luxury properties?",
    "answer": "Valuation randomness often acts as a steady percentage (±5% of price), creating small rupee spread at ₹30L and huge spread at ₹3Cr.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q19",
    "question": "How do you distinguish an error outlier (unusual Y) from a high-leverage outlier (unusual X)?",
    "answer": "Inspect standardized residual r_i (flags unusual Y given X) separately from Hat diagonal h_ii (flags unusual predictor location X).",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q20",
    "question": "Can adding a simple quadratic feature X² eliminate curvature seen in a U-shaped residual plot?",
    "answer": "Yes! Re-fitting `Y ~ X + X²` absorbs parabolic curvature cleanly, flattening subsequent residuals back into a horizontal null band.",
    "level": "Intermediate"
  },
  {
    "id": "eval-t6-q21",
    "question": "Express Studentized Deleted Residual t_i using Hat matrix h_ii without refitting n separate regressions.",
    "answer": "t_i = r_i · sqrt[(n - p - 2) / (n - p - 1 - r_i²)], following exact Student-t_{n-p-2} under Gaussian errors.",
    "level": "Advanced"
  },
  {
    "id": "eval-t6-q22",
    "question": "Contrast Breusch-Pagan test vs White's test for heteroscedasticity.",
    "answer": "Breusch-Pagan regresses squared residuals e_i² linearly on predictors X; White's test includes quadratic X² and cross-products X_j·X_k to detect nonlinear variance forms too.",
    "level": "Advanced"
  },
  {
    "id": "eval-t6-q23",
    "question": "Explain Shapiro-Wilk vs Q-Q visual inspection pitfalls at n = 5,000.",
    "answer": "At massive n, formal tests like Shapiro-Wilk reject Normality for practically trivial deviations, making visual Q-Q inspection more actionable.",
    "level": "Advanced"
  },
  {
    "id": "eval-t6-q24",
    "question": "Show how Cook's Distance D_i splits neatly into residual factor and leverage factor.",
    "answer": "D_i = [r_i² / (p + 1)] · [h_ii / (1 - h_ii)].",
    "level": "Advanced"
  },
  {
    "id": "eval-t6-q25",
    "question": "Why do OLS residuals have zero sum and lower empirical correlation issues that require (1 - h_ii) adjustment when n is tiny?",
    "answer": "Even independent white noise ε produces correlated sample residuals e = (I - H)ε with covariance matrix σ²(I - H).",
    "level": "Advanced"
  }
];

export default questions;
