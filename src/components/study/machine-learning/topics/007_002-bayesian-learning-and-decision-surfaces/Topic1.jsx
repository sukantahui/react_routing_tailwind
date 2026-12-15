import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic1_files/prior_probability_ridge_equivalence_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Prior probability",
  "badgeCategory": "Pre-Data Belief & Structural Regularization • Informative, Flat & Conjugate Priors",
  "heroSummary": "The **Prior Probability `P(H)` (`or p(theta)`)** encodes what you reasonably know about hypotheses **BEFORE inspecting training observations `D`**—serving simultaneously as **domain base-rate knowledge**, **tie-breaker under collinearity**, and the exact probabilistic parent of **`L2` & `L1` regularization**!",
  "kpis": [
    {
      "label": "Notation",
      "value": "P(h)  or  p(theta)",
      "sub": "Defined purely pre-observation"
    },
    {
      "label": "Total Constraint",
      "value": "sum P(h) = 1.0",
      "sub": "Valid proper probability measure"
    },
    {
      "label": "Regularizer Link",
      "value": "-ln p(w) = Penalty",
      "sub": "Gaussian -> L2 | Laplace -> L1"
    },
    {
      "label": "Data Override",
      "value": "Shrinks as N Grows",
      "sub": "Likelihood dominates large N"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Encoding Pre-Observation Expectations & Class Base Rates",
      "body": "Before looking at any feature vector `x`, **Prior `P(theta)`** quantifies plausible ranges or relative prevalence: e.g., **disease prevalence `P(Cancer) = 0.005`** in general screening, or weight beliefs **`w ~ N(0, sigma_w^2 I)`** asserting regression slopes are unlikely to jump to `+-10,000`.",
      "bulletPoints": [
        "**Informative Prior**: narrow spread reflecting genuine physics constants or past clinic rates (`Beta(20, 80)` centered at `0.20`).",
        "**Weakly Informative Prior**: wide guardrail (`N(0, 10^2)`) ruling out absurd infinity without dictating the exact answer.",
        "**Conjugate Prior**: matched family (`Beta` for Bernoulli, `Gaussian` for Gaussian mean, `Dirichlet` for Multinomial) yielding closed-form updates!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why 'Zero Prior' Fails & Why Every Model Implicitly Holds a Prior",
      "body": "Critics sometimes reject Bayesian priors as 'subjective'—forgetting that **unregularized `MLE` secretly assumes an extreme Uniform(-inf, +inf) improper prior** claiming `+1,000,000` is equally plausible as `+0.5`! Stating mild priors explicitly tames tiny-sample overfitting (`variance stabilization`) and encodes real domain constraints cleanly.",
      "bulletPoints": [
        "Prevents singular matrix crashes (`(X^T X + lambda I)^-1` literally corresponds to adding Gaussian prior precision `lambda`!).",
        "Guards rare-class accuracy: ignoring low disease base-rates causes rampant false positives even under 95%-accurate tests!",
        "Breaks symmetry across correlated or missing features cleanly."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Mathematically Mapping Priors Straight Into Classical Loss Penalties",
      "body": "Taking the negative logarithm of **`argmax P(w | D) = argmax P(D | w) * P(w)`** transforms priors directly into familiar ML objectives: **`-ln N(w | 0, tau^-1 I) = (tau/2) ||w||_2^2 + c`** (**L2 Ridge!**) and **`-ln Laplace(w | 0, b) = (1/b) ||w||_1 + c`** (**L1 Lasso!**)!",
      "bulletPoints": [
        "Higher prior **precision `tau = 1 / sigma_w^2`** equals stronger regularization penalty `lambda`!",
        "In **Beta-Binomial** models, prior counts `(alpha_0 - 1, beta_0 - 1)` act literally like **'pseudo-observations'** seen before day 1!",
        "Non-informative **Jeffreys Priors** maintain invariance under smooth coordinate reparameterization (`e.g., variance vs precision`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Choosing Appropriate Priors Safely Across Practical Projects",
      "body": "Use **empirical historical base rates** for class priors (`P(Spam)`, `P(Fraud)`), use **weakly informative zero-centered priors** on standardized features for weight stability, and verify **Prior Predictive Checks (`simulating synthetic y from P(theta)`)** so your prior never implies impossible numbers (`e.g. negative heights`).",
      "bulletPoints": [
        "Must keep training/serving priors aligned (`if screening clinic prevalence rises from 1% -> 20%, update P(C_k)!`).",
        "Never **tune prior sharpness from your Test Set** (`data leakage!` Use Validation Evidence or domain physics).",
        "Beware **improper flat priors on hierarchical variance**—can produce non-integrable posteriors!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Pseudo-Observations Added Into the Data Jar Before Data Collection",
      "text": "A **`Beta(alpha_0 = 5, beta_0 = 5)`** coin prior acts mathematically identically to saying: *'Before flipping today's coin, pretend I already watched 4 Heads and 4 Tails safely in the ledger!'* When 1 new Head arrives, your ledger resists jumping wildly to 100%!"
    },
    {
      "title": "Elastic Anchor Tethering Weights Near Zero (`Ridge / Lasso Gravity`)",
      "text": "Think of a **Gaussian prior** as a gentle rubber band pulling `w` toward `0`: with zero data, `w` rests cleanly at `0`; with `1,000` consistent samples stretching the likelihood, data effortlessly overpowers the rubber band!"
    }
  ],
  "comparisonTable": {
    "title": "Prior Families, Pseudo-Count Intuition & Classical ML Equivalents",
    "headers": [
      "Prior Type",
      "Mathematical Form",
      "Classical Regularizer Equivalent",
      "Primary ML Use Case"
    ],
    "rows": [
      [
        "**Gaussian Prior**",
        "`w ~ N(0, sigma_w^2 I)`",
        "**L2 Ridge (`lambda ||w||_2^2`)**",
        "Continuous weight shrinkage & singular `X^T X` repair"
      ],
      [
        "**Laplace Prior**",
        "`p(w) proportional exp(-|w|/b)`",
        "**L1 Lasso (`lambda ||w||_1`)**",
        "Sparse feature selection pushing weak weights to zero"
      ],
      [
        "**Beta Prior**",
        "`Beta(alpha_0, beta_0)` on `[0,1]`",
        "**Laplace Add-alpha Smoothing**",
        "CTR click rates, conversion, Naive Bayes probabilities"
      ],
      [
        "**Dirichlet Prior**",
        "`Dirichlet(alpha_1..alpha_K)`",
        "**Multinomial Add-alpha Smoothing**",
        "NLP word frequencies, topic models (`LDA`), categorical counts"
      ],
      [
        "**Uniform / Flat**",
        "`p(theta) = const`",
        "**Unregularized MLE**",
        "Large-N benchmarks where no prior preference exists"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Base Rate (Class Prior)",
      "definition": "Unconditional probability P(C_k) of class k occurring in the target population before seeing x.",
      "relevance": "Dominates rare-disease & fraud posterior odds."
    },
    {
      "term": "Conjugate Prior",
      "definition": "Prior family whose algebraic product with the chosen Likelihood returns a Posterior in the exact same distribution family.",
      "relevance": "Delivers instant exact parameter updates with zero MCMC."
    },
    {
      "term": "Pseudo-Counts (Effective Sample Size)",
      "definition": "Weight equivalent of a prior expressed as imaginary pre-observed observations (e.g., alpha + beta).",
      "relevance": "Clarifies how quickly incoming real data will dominate the prior."
    },
    {
      "term": "Informative vs Weakly Informative Prior",
      "definition": "Narrow domain-specific belief vs broad sanity-preserving prior bounding unrealistic parameter tails.",
      "relevance": "Weakly informative priors stabilize models safely without bias."
    },
    {
      "term": "Hyperprior",
      "definition": "A second-level probability distribution placed over prior hyperparameters (e.g. Gamma prior on precision alpha).",
      "relevance": "Enables Hierarchical Bayes and RVM ARD pruning."
    },
    {
      "term": "Prior Predictive Check",
      "definition": "Sampling parameters from p(theta) and generating simulated data to confirm priors make physical sense.",
      "relevance": "Catches exploding priors before fitting any data."
    }
  ],
  "studioMode": "bayes_update",
  "formulas": [
    {
      "name": "Gaussian Prior as Exact L2 Ridge Penalty (`Log-Posterior`)",
      "equation": "ln P(w | D) = ln P(D | w) - (1 / 2 sigma_w^2) ||w||_2^2 + const   =>   lambda = sigma_noise^2 / sigma_w^2",
      "note": "Maximizing Log-Posterior under Gaussian Likelihood + Gaussian Prior yields exact **Ridge closed-form `w = (X^T X + lambda I)^-1 X^T y`**!"
    },
    {
      "name": "Beta-Binomial Pseudo-Count Mechanics",
      "equation": "Prior: Beta(a0, b0), Mean = a0/(a0+b0)   |   Strength (Effective N_0) = a0 + b0",
      "note": "Strong prior `Beta(50, 50)` (`N_0 = 100`) needs hundreds of flips to move far from `0.5`; weak `Beta(1, 1)` (`N_0 = 2`) yields quickly to real flips!"
    }
  ],
  "caseStudies": [
    {
      "domain": "E-Commerce New Seller Rating Calibration (`Cold Start`)",
      "title": "Why a Seller With `1/1` (`100%`) Shouldn't Outrank `495/500` (`99%`)",
      "detail": "Naive raw conversion (`MLE`) ranks a brand-new merchant with `1` positive sale (`100%`) above a trusted veteran (`99%`). Applying empirical **`Beta(18, 2)` marketplace prior (`pseudo-mean = 90%, N_0 = 20`)** places the `1/1` seller smoothly at `19/21 = 90.5%`, keeping veterans cleanly on top!",
      "outcome": "Standard Bayesian smoothing protects marketplace search rankings from tiny-N noise."
    },
    {
      "domain": "Standardized Feature Priors (`Regularization Equivalence`)",
      "title": "Fixing Near-Collinear Linear Regression Without Cross-Validation Crashes",
      "detail": "When `X` has two redundant sensors (`x_2 ≈ x_1`), unregularized OLS (`flat prior`) explodes to `w_1 = +4200, w_2 = -4198`. Adding an isotropic Gaussian prior `w ~ N(0, 1.0^2 I)` bounds coefficients smoothly near `w_1 ≈ w_2 ≈ +1.0`!",
      "outcome": "Proves why Ridge regression is literally Gaussian-prior MAP inference."
    }
  ],
  "pitfalls": [
    "Ignoring **shifted Class Priors (`Domain Shift`)**: training on a `50/50` balanced lab split and deploying on `0.5%` real prevalence without Bayes prior recalibration!",
    "Picking **ultra-sharp dogmatic priors (`a0 = 10,000`)** that drown out real patient data (`bias explosion`).",
    "Forgetting to **standardize features** before putting isotropic `w ~ N(0, sigma^2 I)` priors (`unequal units get penalized unequally!`)."
  ],
  "bestPractices": [
    "Re-adjust class priors cleanly using **`logit_adj = logit_train + ln(pi_prod / pi_train)`** whenever deployment base rates differ.",
    "Always inspect **Effective Prior Sample Size (`alpha_0 + beta_0`)** relative to your real dataset size `N`.",
    "Prefer **weakly informative zero-centered priors** on scaled variables as your default baseline."
  ],
  "hintPrompt": "Your `MLE` ridge solver complains `LinAlgError: Singular Matrix` on a `10`-sample, `25`-feature dataset (`P > N`). Explain why adding a **`Gaussian Prior N(0, I)`** fixes BOTH the matrix invertibility mathematically AND keeps weights bounded!",
  "diagnosticQuestions": [
    {
      "id": "bs1_q1",
      "scenario": "Placing an isotropic zero-mean Gaussian prior p(w) ~ N(0, sigma_w^2 I) in linear regression produces which exact MAP objective?",
      "options": [
        {
          "label": "A",
          "text": "Unregularized Ordinary Least Squares (MLE)"
        },
        {
          "label": "B",
          "text": "L2 Ridge Regularization (adding lambda ||w||_2^2 penalty)"
        },
        {
          "label": "C",
          "text": "L1 Lasso sparsity penalty"
        },
        {
          "label": "D",
          "text": "K-Means inertia clustering"
        }
      ],
      "correct": "B",
      "explanation": "The negative log density of a zero-mean Gaussian yields a quadratic L2 norm term proportional to ||w||_2^2."
    },
    {
      "id": "bs1_q2",
      "scenario": "Between Prior A: Beta(1, 1) and Prior B: Beta(50, 50), which changes MUCH slower after observing 10 real Heads (`10/10`)?",
      "options": [
        {
          "label": "A",
          "text": "Prior A: Beta(1, 1) is far heavier"
        },
        {
          "label": "B",
          "text": "Prior B: Beta(50, 50), because its pseudo-count strength N_0 = 100 outweighs 10 real trials"
        },
        {
          "label": "C",
          "text": "Both produce identical posteriors at N = 10"
        },
        {
          "label": "D",
          "text": "Neither can update on 10 trials"
        }
      ],
      "correct": "B",
      "explanation": "Effective sample size of Beta(50,50) is 100 pseudo-trials, whereas Beta(1,1) represents only 2 pseudo-trials."
    }
  ],
  "teacherNote": "Make sure students verify the **exact algebraic identity between Gaussian MAP and Ridge**! Our `Topic 1 Lab` checks Gaussian Prior MAP weights == `(X^T X + lambda I)^-1 X^T y` to `1e-12` precision AND compares Weak vs Strong Beta priors!"
};

export default function Topic1() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="prior_probability_ridge_equivalence_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
