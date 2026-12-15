import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic5_files/rvm_regression_error_bars_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const topicData = {
  "topicIndex": 5,
  "title": "RVM for regression",
  "badgeCategory": "Exact Conjugate Inference • Mean Forecast + Predictive Error Bars",
  "heroSummary": "**RVM for Regression** predicts continuous numeric outputs `t = Phi w + eps` under Gaussian noise `N(0, beta^-1)`—delivering closed-form **Conjugate Posterior `N(mu, Sigma)`**, automatic noise variance estimation **`sigma^2 = 1/beta`**, and predictive **error intervals `mu*(x) ± 2 sigma*(x)`** using far fewer prototypes than `SVR`!",
  "kpis": [
    {
      "label": "Noise Model",
      "value": "t ~ N(Phi w, beta^-1 I)",
      "sub": "Learns noise sigma^2 automatically"
    },
    {
      "label": "Posterior Closed Form",
      "value": "exact N(mu, Sigma)",
      "sub": "No Laplace approx needed!"
    },
    {
      "label": "Predictive Variance",
      "value": "1/beta + phi^T Sigma phi",
      "sub": "Aleatoric + Epistemic error bars!"
    },
    {
      "label": "Vs. SVR Advantage",
      "value": "Zero Epsilon Tuning!",
      "sub": "Plus 5x-10x sparser prototypes"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Closed-Form Bayesian Regression With Sparse Non-Linear Prototypes",
      "body": "Unlike Classification (`needing Laplace approximation`), **RVM Regression** pairs a Gaussian target likelihood `N(Phi w, beta^-1 I)` directly with conjugate Gaussian ARD prior `N(0, A^-1)`—yielding an **EXACT closed-form Gaussian posterior `N(mu, Sigma)`** AND an **exact closed-form predictive distribution** `p(t* | x*, t) = N(mu*, sigma*^2)`!",
      "bulletPoints": [
        "Posterior Covariance: **`Sigma = (beta Phi^T Phi + A)^-1`**; Mean Weights: **`mu = beta Sigma Phi^T t`**.",
        "Predictive Mean: **`mu*(x*) = mu^T phi(x*)`**; Predictive Variance: **`sigma*^2 = beta^-1 + phi(x*)^T Sigma phi(x*)`**!",
        "Simultaneously optimizes noise precision **`beta = (N - Σ gamma_i) / ||t - Phi mu||^2`** automatically!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why RVM Regression Beats `SVR` Cleanly on Sparsity & Uncertainty",
      "body": "Support Vector Regression (**`SVR`**) forces you to manually tune **TWO continuous knobs (`C` AND insensitive tube width `epsilon`)** via costly 3D CV grids (`C, epsilon, gamma`), retains every point grazing outside `|y - f| >= epsilon` (`poor sparsity!`), and predicts **ONLY bare point scalars** (`zero error bars!`). **RVM Regression** auto-learns noise `beta^-1`, needs **zero `C` or `epsilon`**, keeps **far fewer RVs**, and plots native **`95%` confidence intervals**!",
      "bulletPoints": [
        "Zero `epsilon`-tube width guessing (`beta^-1` adapts to exact empirical signal-to-noise ratio!).",
        "`Sinc / Cosine / Sensor Calibration` curves drop from `~30` SVR vectors cleanly down to **`4–8` RVs**.",
        "Native predictive `±1.96 sigma*(x*)` flags unreliable interpolation gaps effortlessly!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Conjugate Regression EM Algorithm in 5 Clean Steps",
      "body": "Initialize precisions `alpha = 1` & noise precision `beta = 1 / var(t)` -> **(1)** Compute `Sigma = inv(diag(alpha) + beta Phi^T Phi)` & `mu = beta Sigma Phi^T t`; **(2)** Compute `gamma_i = 1 - alpha_i Sigma_ii`; **(3)** Update `alpha_i^new = gamma_i / mu_i^2`; **(4)** Update `beta^new = (N - sum gamma_i) / ||t - Phi mu||^2`; **(5)** Prune bases once `alpha_i > 1e8` until convergence!",
      "bulletPoints": [
        "Or run Tipping & Faul's sequential `q_i^2 > s_i` solver starting from 1 basis (`skipping N x N initial inversion`!).",
        "Evaluate uncertainty bands cleanly on unseen queries via **`sigma*(x*) = sqrt(1/beta + sum((Phi* @ Sigma) * Phi*, axis=1))`**.",
        "Remember **Bishop's Far-OOD Quirk (`see Topic 1 FAQ`)**: between gaps `phi^T Sigma phi` widens reliably; extremely far outside localized RBF bumps (`Phi* -> 0`), error bars fall back toward `sigma_noise` + `bias_var` (`not GP-like max prior width`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Ideal Applications for RVM Regression vs. SVR or Gaussian Processes",
      "body": "Use **RVM Regression** for smooth scientific surrogate modeling, spectroscopy/chemometrics, robotics inverse kinematics (`needing sub-millisecond fast inference + uncertainty bars!`), and noisy physics calibration under `N <= 5,000`. Prefer **Gaussian Processes (`GP`)** cleanly on small `N < 1,000` datasets where strict **far-outside OOD widening guarantees** outweigh vector compression!",
      "bulletPoints": [
        "Tiny fast surrogate models (`< 15` active vectors): RVM beats both dense GP (`O(N^2)`) & SVR (`dense SVs`).",
        "Strict far-extrapolation uncertainty safety (`Bayesian Optimization`): GP widens uniformly cleanly everywhere.",
        "Massive linear regression (`N = 500k`): use `Ridge / LinearSVR` instead."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Elastic Ribbon With Exact Confidence Corridor (`Mean + ±2 Sigma`)",
      "text": "Think of RVM Regression drawing a smooth elastic ribbon stretched across **Strictly `6` anchor pegs (`Relevance Vectors`)**—narrow and confident where probes exist, widening cleanly across unmeasured gaps where weights wiggle freely (`epistemic error bar`), while never pretending sensor noise vanishes (`aleatoric floor sigma_noise`)!"
    },
    {
      "title": "Zero-Effort Self-Tuning Thermometer (`Auto Noise beta^-1`)",
      "text": "`SVR` makes you hand-calibrate exact tolerance pipe width `epsilon` alongside penalty `C`. **RVM Regression** measures its own leftover variance (`(N - sum gamma) / ||resid||^2`) directly—discovering whether your sensor carries `±0.01` clean accuracy or `±5.0` wild static automatically!"
    }
  ],
  "comparisonTable": {
    "title": "Kernel Regression Showdown: SVR vs. Gaussian Process (GP) vs. RVM Regression",
    "headers": [
      "Property",
      "Support Vector Regression (`SVR`)",
      "Gaussian Process (`GP`)",
      "Relevance Vector Regression (`RVM`)"
    ],
    "rows": [
      [
        "Inference Output",
        "Point estimate `y_hat` ONLY",
        "**Mean + Full Exact Error Bars**",
        "**Mean + Predictive Error Bars**"
      ],
      [
        "Hyperparams Needed",
        "**3 (`C, epsilon, gamma`)** via CV",
        "Noise + Kernel (`Marginal Likelihood`)",
        "**Kernel `gamma` ONLY** (`auto beta & alpha!`)"
      ],
      [
        "Vector Sparsity",
        "Moderate (`points outside eps-tube`)",
        "**0% Sparse (`stores ALL N rows!`)**",
        "**Ultra-Sparse (`~2%–10%` of N)!**"
      ],
      [
        "Test Speed (`Per Query`)",
        "`O(#SV * P)` (moderate)",
        "`O(N * P)` (`slow!`)",
        "**`O(#RV * P)` (`5x–15x fastest kernel!`)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "RVM Regression",
      "definition": "Exact conjugate Bayesian regression across sparse kernel bases outputting predictive mean & error variance.",
      "relevance": "Fast sparse alternative to GP & SVR."
    },
    {
      "term": "Conjugate Gaussian Posterior",
      "definition": "Exact analytic closure `N(mu, Sigma)` when Gaussian likelihood meets Gaussian ARD weight prior.",
      "relevance": "Eliminates Laplace or MCMC approximations cleanly."
    },
    {
      "term": "Noise Precision (`beta = 1/sigma^2`)",
      "definition": "Inverse observation variance learned directly from data residuals inside Evidence EM updates.",
      "relevance": "Replaces manual SVR epsilon-tube guessing!"
    },
    {
      "term": "Predictive Error Bars (`±2 sigma*`)",
      "definition": "95% credible forecast bounds summing Aleatoric `1/beta` + Epistemic `phi^T Sigma phi`.",
      "relevance": "Crucial for risk-aware regression forecasts."
    },
    {
      "term": "SVR `epsilon`-Insensitive Tube",
      "definition": "Deterministic margin band ignoring errors `< epsilon`, keeping boundary vectors as SVs.",
      "relevance": "Requires brittle manual CV tuning unlike RVM."
    },
    {
      "term": "Effective DOF (`sum gamma_i`)",
      "definition": "Sum of well-determined parameter ratios acting as Bayesian complexity denominator correction in `beta`.",
      "relevance": "Prevents noise underestimation."
    }
  ],
  "studioMode": "prob",
  "formulas": [
    {
      "name": "Closed-Form Conjugate Posterior & Noise Update (`RVM Regression`)",
      "equation": "Sigma = (beta Phi^T Phi + A)^-1,   mu = beta Sigma Phi^T t   |   beta^new = (N - sum gamma_i) / ||t - Phi mu||_2^2",
      "note": "Exact analytic equations—notice **no Newton IRLS inner loop** is needed cleanly in Regression!"
    },
    {
      "name": "Closed-Form Gaussian Predictive Mean & Variance",
      "equation": "p(t* | x*, t, alpha, beta) = N( t* | mu^T phi(x*),   beta^-1 + phi(x*)^T Sigma phi(x*) )",
      "note": "Predictive standard deviation `sigma*(x*) = sqrt(1/beta + phi^T Sigma phi)` gives exact `±1.96 sigma*` bands!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Robot Inverse Kinematics Torque Control (`1 kHz Real-Time Loop`)",
      "title": "Replacing Dense `800`-Row Gaussian Process With `16`-RV RVM (`50x` Speedup!)",
      "detail": "A robotic arm needed sub-millisecond predictive torques + safety variance flags at `1,000 Hz`. Full `GP` took `14 ms` (`800` stored trajectories -> missed deadline!). Sparse **RVM Regression** compressed the same workspace cleanly onto **`16` Relevance Vectors**, hitting identically accurate `0.98 R^2` in **`0.28 ms` (`50x` faster!)**.",
      "outcome": "Zero missed control deadlines with native live confidence monitoring!"
    },
    {
      "domain": "Benchmarking `sinc(x) = sin(x)/x` Noisy Curve Recovery (`N = 100`)",
      "title": "RVM (`6 RVs`) vs `SVR` (`42 SVs`) Under Varying Sensor Noise",
      "detail": "Injecting `sigma = 0.15` noise across `[-10, 10]`, **`SVR(C=5, eps=0.1)`** retained **`42` boundary SVs (`42%`)** while **RVM** automatically recovered estimated noise `0.148` (`spot on!`) using strictly **`6` centered wave anchors**.",
      "outcome": "Matching `0.032` vs `0.034` test RMSE with **7x fewer stored basis functions**."
    }
  ],
  "pitfalls": [
    "Expecting **RVM Regression** far outside observed data (`|x*| >> max|X|`) to match **Gaussian Process** infinitely broad prior uncertainty (`when RBF bases phi -> 0 far away, RVM error narrows toward bias+noise, NOT maximal prior variance!` — use GP for global Bayesian Optimization exploration!).",
    "Forgetting to update **`beta = 1 / sigma^2`** inside the loop (`fixing wrong beta spoils both alpha pruning balance & error bar coverage!`).",
    "Using **`N - sum(gamma)` denominator blindly** when `N` is ultra-small & noisy (`ensure denom >= 1e-6` guard!)."
  ],
  "bestPractices": [
    "Prefer **RVM Regression** over `SVR` whenever **uncertainty bounds (`sigma*`)** or **compact runtime inference (`5x–15x` speedup)** matter cleanly (`N <= 5,000`).",
    "Validate recovered `1 / sqrt(beta)` empirically against known validation residual RMSE (`clean check confirming healthy variance calibration!`).",
    "Use **Gaussian Processes (`GP`)** cleanly instead of RVM whenever running **Bayesian Optimization (`Expected Improvement / UCB`)** requiring strict far-field exploration variance."
  ],
  "hintPrompt": "Why does **`RVM Regression`** run **`exact analytic posterior equations`** whereas **`RVM Classification`** had to insert an **`inner Newton IRLS Laplace loop`**? Compare their two likelihood distributions!",
  "diagnosticQuestions": [
    {
      "id": "rvm5_q1",
      "scenario": "How does RVM Regression simplify hyperparameter tuning compared directly against Support Vector Regression (SVR)?",
      "options": [
        {
          "label": "A",
          "text": "RVM automatically learns both per-weight precisions alpha_i and observation noise beta^-1 via Marginal Likelihood without manual C or epsilon-tube tuning"
        },
        {
          "label": "B",
          "text": "RVM requires 4 extra hyperparameters (C, epsilon, nu, beta_0) in CV"
        },
        {
          "label": "C",
          "text": "RVM eliminates kernel width gamma permanently"
        },
        {
          "label": "D",
          "text": "RVM fixes all regression predictions strictly to zero"
        }
      ],
      "correct": "A",
      "explanation": "Type-II Marginal Likelihood solves both ARD weight sparsity alpha_i and observation noise sigma^2 = 1/beta cleanly internally."
    },
    {
      "id": "rvm5_q2",
      "scenario": "Why do practitioners still prefer Gaussian Processes (GPs) over RVM specifically inside Bayesian Optimization (hyperparameter search)?",
      "options": [
        {
          "label": "A",
          "text": "GPs require fewer vectors than RVMs"
        },
        {
          "label": "B",
          "text": "Far outside observed points, local RBF RVMs shrink epistemic variance weirdly back down, whereas GPs widen uncertainty faithfully to max prior variance"
        },
        {
          "label": "C",
          "text": "RVM cannot predict continuous numbers"
        },
        {
          "label": "D",
          "text": "GPs train in O(1) time regardless of N"
        }
      ],
      "correct": "B",
      "explanation": "Because local basis phi(x*) -> 0 far out-of-distribution, RVM phi^T Sigma phi collapses toward 0 unless non-local terms anchor variance; GPs preserve uniform prior exploration uncertainty."
    }
  ],
  "labFileName": "rvm_regression_error_bars_lab.py",
  "teacherNote": "Make the **RVM Regression vs SVR vs GP Triangle** crystal clear: **`GP`** = slowest (`N` rows) + best far-field OOD uncertainty; **`SVR`** = fast convex + point estimates only (`needs C & eps`); **`RVM`** = `5x–15x` sparser fast forecasts + native local error bars (`auto noise beta`)!"
};

export default function Topic5() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
