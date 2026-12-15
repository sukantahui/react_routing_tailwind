import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic2_files/likelihood_underflow_and_curvature_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const topicData = {
  "topicIndex": 2,
  "title": "Likelihood",
  "badgeCategory": "Forward Generative Fit • L(theta | D) vs Probability, Log-Sum & MLE Curvature",
  "heroSummary": "The **Likelihood Function `L(theta | D) = P(D | theta)`** measures how plausibly each candidate hypothesis `theta` could have generated your **fixed observed dataset `D`**—forming the **objective empirical engine** of Bayes' Rule (`while critically NOT summing to 1 over theta!`)",
  "kpis": [
    {
      "label": "Definition",
      "value": "L(theta|D) = P(D|theta)",
      "sub": "Function of theta with D held fixed"
    },
    {
      "label": "Critical Trap",
      "value": "Integral != 1",
      "sub": "NOT a probability distribution on theta!"
    },
    {
      "label": "IID Product",
      "value": "prod_i P(x_i | theta)",
      "sub": "Computes safely as Log-Likelihood sum"
    },
    {
      "label": "MLE Rule",
      "value": "argmax_theta ell(theta)",
      "sub": "Maximizes log-likelihood only (no Prior)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Probability of Fixed Model Given Varying Data vs. Likelihood of Varying Theta Given Fixed Data",
      "body": "Read **`P(D | theta)`** two completely different ways: when `theta` is fixed and `D` varies (`e.g. predicting tomorrow's roll`), it is a valid **Probability distribution summing to `1.0` over possible datasets**. Once `D` has already happened and we vary **`theta`**, that exact formula becomes the **Likelihood `L(theta | D)`**!",
      "bulletPoints": [
        "**Data-axis view (`P(D | theta = 0.5)`)**: proper distribution summing to `1` across `{HH, HT, TH, TT}`.",
        "**Parameter-axis view (`L(theta | D = HHH)`)**: curve over `theta in [0, 1]` equal to `theta^3` (`whose integral from 0 to 1 is 1/4, NOT 1!`).",
        "Only **ratios** (`L(theta_1 | D) / L(theta_2 | D)`) hold intrinsic meaning before multiplying by a Prior!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Log-Likelihood Sums Prevent Underflow & Turn Products Into Calculus",
      "body": "Multiplying probabilities across `N = 10,000` independent rows (`0.3^10000`) immediately collapses IEEE-754 `float64` to exact **`0.0000` (`numerical underflow!`)**. Taking **`ln L(theta | D) = sum_i ln P(x_i | theta)`** turns tiny unstable products into numerically stable sums whose derivative vanishes cleanly at **`theta_MLE`**!",
      "bulletPoints": [
        "Because `ln(z)` is strictly monotonically increasing, maximizing `ln L` recovers the exact same **`argmax theta`**!",
        "Under Gaussian noise `N(w^T x, sigma^2)`, **maximizing Log-Likelihood mathematically equals minimizing MSE (`Least Squares`!)**.",
        "Under Bernoulli `0/1` outputs, **maximizing Log-Likelihood equals minimizing Binary Cross-Entropy!**"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Curvature (Fisher Information) & The Role of Sample Size N",
      "body": "Look at the **curvature (sharpness)** of the Log-Likelihood peak around `theta_MLE`: with `N = 4` flips, the peak is wide and sluggish (`low Fisher Information`); with `N = 4,000` flips, `N` multiplies the quadratic term `sum ln P`, carving a razor-sharp mountain peak that narrows the Bayesian Posterior effortlessly!",
      "bulletPoints": [
        "**Likelihood Principle**: all statistical evidence from `D` relevant to `theta` lives inside `L(theta | D)` up to scaling constants.",
        "Flat ridges in `L(theta | D)` signal **unidentifiable or collinear parameters**—requiring Prior regularization!",
        "Always compute with **log-sum-exp tricks** when evaluating mixture likelihoods."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Evaluating MLE Alone vs. Weighting Likelihood Inside Bayes' Theorem",
      "body": "Pure **MLE (`argmax L`)** works wonderfully whenever `N` vastly outnumbers parameters `P`, noise is clean, and you only need asymptotic point weights. Inside small datasets, unbalanced domains, or non-identifiable models, **Likelihood MUST pair with a Prior** inside Bayes' formula so noisy local spikes don't distort predictions.",
      "bulletPoints": [
        "**Negative Log-Likelihood (`NLL`)** is the universal training loss across Logistic Regression, Linear Regression, & Deep Learning!",
        "**Likelihood Ratio (`LR = P(D | C_1) / P(D | C_0)`)** dictates exactly how strongly evidence pushes Posterior Odds away from Prior Odds!",
        "Always test `NLL` on unseen Validation folds (`training NLL always drops with model complexity`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Compatibility Meter Testing Each Hypothesis Against Frozen Footprints",
      "text": "The crime scene footprints `D` are hardened in concrete (`fixed!`). You slide candidate boot sizes **`theta = 7, 8, 9, 10`** against those frozen prints: the Likelihood curve simply scores **compatibility at each candidate size**—it doesn't mean the boot sizes' percentages add up to `100%`!"
    },
    {
      "title": "Why `1000` Independent Votes Sharpen a Blurry Lens Into Laser Focus",
      "text": "One single data log-likelihood curve looks like a gentle broad hill (`anyone nearby looks plausible`). Adding **`1,000` log-likelihood hills together** multiplies amplitude **`1000x`**, carving a needle-sharp canyon peak (`high Fisher curvature`) right over ground truth!"
    }
  ],
  "comparisonTable": {
    "title": "Critical Distinction: Probability `P(D | theta)` vs. Likelihood `L(theta | D)`",
    "headers": [
      "Property",
      "Probability `P(D | theta)`",
      "Likelihood `L(theta | D)`"
    ],
    "rows": [
      [
        "**Which Variable Moves?**",
        "`D` varies across all possible outcomes",
        "**`theta` varies across parameter space (`D` frozen!)**"
      ],
      [
        "**Total Sum / Integral**",
        "Strictly equals **`1.0`** over all `D`",
        "**Generally NOT `1.0`** (`e.g. integral_0^1 theta^3 dtheta = 0.25`)"
      ],
      [
        "**Primary Question Answered**",
        "*'Given fixed parameter `theta`, how often will data `D` happen?'*",
        "***'Given observed data `D`, how plausible was hypothesis `theta`?'***"
      ],
      [
        "**Scaling Invariance**",
        "Cannot multiply by arbitrary constants (`breaks sum = 1`)",
        "**Up to any positive constant `c > 0`, ratios stay identical!**"
      ],
      [
        "**Optimization Goal**",
        "Forward simulation / generative sampling",
        "**Maximize via Log-Likelihood (`MLE` or Bayes update)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Likelihood Function L(theta | D)",
      "definition": "Generative probability P(D | theta) treated strictly as a function of unknown parameter theta with data D fixed.",
      "relevance": "Quantitative evidence engine powering both MLE and Bayes."
    },
    {
      "term": "Log-Likelihood ell(theta)",
      "definition": "Natural logarithm sum_i ln P(x_i | theta) turning fragile products into stable additive calculus sums.",
      "relevance": "Prevents underflow and defines Cross-Entropy / MSE losses."
    },
    {
      "term": "IID Assumption",
      "definition": "Independent and Identically Distributed samples letting joint likelihood factor cleanly into prod_i P(x_i | theta).",
      "relevance": "Violating IID in clustered/time data inflates artificial likelihood curvature!"
    },
    {
      "term": "Likelihood Ratio (Bayes Factor)",
      "definition": "Ratio P(D | H_1) / P(D | H_0) measuring how much more strongly observed data supports H_1 over H_0.",
      "relevance": "Directly multiplies Prior Odds into Posterior Odds."
    },
    {
      "term": "Fisher Information",
      "definition": "Negative expected second derivative of log-likelihood measuring curvature sharpness around true theta.",
      "relevance": "Governs inverse Cramér-Rao variance lower bound."
    },
    {
      "term": "Non-Identifiability",
      "definition": "Flat ridge where different parameters theta_1 != theta_2 yield identical likelihood values.",
      "relevance": "Requires priors or structural constraints to pick uniquely."
    }
  ],
  "studioMode": "likelihood_sweep",
  "formulas": [
    {
      "name": "IID Log-Likelihood Decomposition (`Numerical Underflow Defense`)",
      "equation": "L(theta | D) = prod_{i=1}^N P(x_i | theta)   ==>   ell(theta) = ln L(theta | D) = sum_{i=1}^N ln P(x_i | theta)",
      "note": "Multiplying `1,000` numbers near `0.1` outputs `0.0` in float64; summing `1,000` logs gives exact `-2302.585`!"
    },
    {
      "name": "Odds Updating Form (`Prior Odds * Likelihood Ratio = Posterior Odds`)",
      "equation": "[ P(H_1 | D) / P(H_0 | D) ]  =  [ P(D | H_1) / P(D | H_0) ]  *  [ P(H_1) / P(H_0) ]",
      "note": "Notice the normalizing evidence denominator **`P(D)` cancels cleanly out** when comparing two hypotheses directly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Numerical Sanity Check (`Float64 Underflow Catastrophe`)",
      "title": "Why Naive Joint Product `prod(p_i)` Breaks Completely Beyond `N = 350` Samples",
      "detail": "Evaluating a `500`-row Bernoulli likelihood in raw product space yields `0.5^500 = 3.05e-151` (`near underflow limit 2.2e-308 at N=1024!`), collapsing `Posterior = 0 / 0 = NaN`! Evaluating **`log_L = sum(log(p_i))` + log-sum-exp** preserves `15` digits of precision even at `N = 1,000,000`!",
      "outcome": "Mandatory engineering practice for Naive Bayes, GMMs, HMMs, and Bayesian classifiers."
    },
    {
      "domain": "Collinear Ridge Likelihood (`Why Pure Likelihood Fails Without Priors`)",
      "title": "Interpreting Likelihood Curvature Under Correlated Inputs",
      "detail": "If feature `x_2 = 2 * x_1`, any pair `(w_1 + 2c, w_2 - c)` outputs the EXACT same `w^T x` predictions—tracing an infinitely long flat ridge in Likelihood space! MLE hangs indefinitely (`or snaps to 1e14 rounding noise`), while a Prior cleanly picks the unique shortest-norm point on the ridge.",
      "outcome": "Explains visually how Priors heal flat likelihood landscapes."
    }
  ],
  "pitfalls": [
    "Thinking **Likelihood probabilities across hypotheses must sum to `1.0`** (`e.g. P(pos | sick) = 0.90 and P(pos | healthy) = 0.05` sum to `0.95`, NOT `1.0`—completely valid because they condition on different hypotheses!).",
    "Evaluating `prod_i p(x_i | theta)` without logs—causing **`0/0 = NaN` underflow collapses** on real datasets!",
    "Ignoring **correlated samples (`non-IID clones`)**, which artificially raises `N` in `sum ln P` and fakes razor-sharp likelihood confidence!"
  ],
  "bestPractices": [
    "Always work exclusively in **Log-Likelihood (`ln P`)** and normalize via **log-sum-exp** before exponentiating back.",
    "Inspect **Likelihood Ratios** directly to measure genuine data diagnostic power independent of base rates.",
    "Double-check **unit conditioning**: ensure Likelihood sums to `1` over outcomes `D`, NOT over hypotheses `H`."
  ],
  "hintPrompt": "A diagnostic lab states **Sensitivity `P(+ | Disease) = 0.96`** and **Specificity `P(- | Healthy) = 0.92` (`so False Positive P(+ | Healthy) = 0.08`)**. Wait: `0.96 + 0.08 = 1.04 != 1.0`! Is the medical test broken, or does that prove Likelihood isn't a distribution across hypotheses?",
  "diagnosticQuestions": [
    {
      "id": "bs2_q1",
      "scenario": "Why does the continuous integral of Likelihood L(theta | D = HHH) = theta^3 from theta = 0 to 1 equal 0.25 rather than 1.0?",
      "options": [
        {
          "label": "A",
          "text": "Because the coin was unfairly weighted before rolling"
        },
        {
          "label": "B",
          "text": "Because Likelihood holds D fixed and varies parameter theta—it is NOT a normalized probability distribution over theta"
        },
        {
          "label": "C",
          "text": "Because log-likelihood forgot to subtract bias"
        },
        {
          "label": "D",
          "text": "Because Bayes' denominator P(D) is always larger than 1"
        }
      ],
      "correct": "B",
      "explanation": "P(D | theta) sums to 1 over datasets D for fixed theta, NOT over theta for fixed D."
    },
    {
      "id": "bs2_q2",
      "scenario": "What numeric catastrophe happens if you multiply P(x_i | theta) directly in float64 across N = 1,500 normal rows?",
      "options": [
        {
          "label": "A",
          "text": "Likelihood curves automatically turn linear"
        },
        {
          "label": "B",
          "text": "Float64 underflows directly to exact 0.0, causing Posterior division 0 / 0 = NaN"
        },
        {
          "label": "C",
          "text": "The Gaussian prior switches into a Laplace prior"
        },
        {
          "label": "D",
          "text": "Fisher curvature flips positive"
        }
      ],
      "correct": "B",
      "explanation": "Multiplying 1,500 numbers below 0.5 falls beneath IEEE float64 minimum (~2.2e-308), yielding 0.0 unless using log sums."
    }
  ],
  "teacherNote": "Hammer home the #1 exam question cleanly: **Likelihood is NOT a probability distribution over `theta`** (`integral = 0.25 != 1`), AND show float64 underflow crashing raw products vs log-sum-exp working smoothly in `Topic 2 Lab`!"
};

export default function Topic2() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="likelihood_underflow_and_curvature_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
