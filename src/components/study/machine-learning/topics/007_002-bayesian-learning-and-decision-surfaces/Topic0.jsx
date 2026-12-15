import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic0_files/bayesian_learning_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const topicData = {
  "topicIndex": 0,
  "title": "Bayesian learning concept",
  "badgeCategory": "Belief Updating Over Hypotheses • Epistemic Uncertainty & Model Averaging",
  "heroSummary": "**Bayesian Learning** replaces fragile single point-estimate weights (`w_MLE`) with a living **probability distribution `P(h | D)` over candidate hypotheses**—continuously combining pre-data beliefs with observed evidence to deliver **calibrated probabilities**, automatic **Occam's Razor regularization**, and principled predictions under tiny sample sizes!",
  "kpis": [
    {
      "label": "Core Output",
      "value": "Distribution P(h | D)",
      "sub": "Not a single brittle weight vector"
    },
    {
      "label": "Prediction Rule",
      "value": "Bayes Predictive Avg",
      "sub": "Integrates P(y | x, h) * P(h | D)"
    },
    {
      "label": "Data Efficiency",
      "value": "Strong at Small N",
      "sub": "Priors prevent wild small-N overfitting"
    },
    {
      "label": "Occam Built-In",
      "value": "Evidence P(D)",
      "sub": "Naturally penalizes bloated models"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Learning as Coherent Belief Revision Under Bayes' Rule",
      "body": "Rather than searching only for one winning hypothesis **`h*` (`MLE / ERM`)**, Bayesian learning begins with a **Prior distribution `P(h)`** across hypothesis space **`H`**, evaluates how well each `h` explains observed samples **`D`** via **Likelihood `P(D | h)`**, and derives a sharpened **Posterior `P(h | D)`**!",
      "bulletPoints": [
        "Treats model parameters `theta` directly as **random variables with epistemic uncertainty**, not fixed hidden constants.",
        "Combines predictions from ALL plausible models weighted by **`P(h | D)`** (`Bayesian Model Averaging`).",
        "Distinguishes **Epistemic uncertainty** (`reducible by more data`) from **Aleatoric noise** (`irreducible sensor scatter`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Single Best-Fit Weights Fail Badly in Small-Data & Safety Domains",
      "body": "With only `N = 5` clinical trials or `N = 3` radar blips, Maximum Likelihood can snap aggressively to extreme `0%` or `100%` certainty (`Laplace's sunrise bug`). Bayesian learning retains probability spread (`wide posterior variance`) far from seen data so safety controllers trigger human oversight cleanly instead of bluffing!",
      "bulletPoints": [
        "Eliminates overconfident **Zero-Frequency catastrophic predictions** (`e.g., classifying rare unseen words as impossible`).",
        "Enforces **Bayesian Occam's Razor** cleanly: overly flexible models spread probability too thinly over too many datasets, lowering `P(D)`!",
        "Permits genuine **online incremental learning**: yesterday's posterior smoothly becomes today's prior!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "From Posterior Over Parameters to Posterior Predictive Inference",
      "body": "Full Bayesian inference executes two strict mathematical operations: **(Step 1 Infer)** compute `P(theta | D) = P(D | theta) P(theta) / integral P(D | theta') P(theta') dtheta'`, and **(Step 2 Predict)** integrate out remaining uncertainty via **`P(y* | x*, D) = integral P(y* | x*, theta) P(theta | D) dtheta`** (`never plugging in just theta_MAP blindly!`).",
      "bulletPoints": [
        "When integrals lack closed form (`deep neural nets`), approximate via **Laplace**, **Variational Inference (`ELBO`)**, or **MCMC**.",
        "For **Conjugate families (`Beta-Binomial`, `Gaussian-Gaussian`)**, Step 1 & Step 2 evaluate analytically in microseconds!",
        "Remember: **MAP (`argmax P(theta | D)`)** returns one point, whereas **Full Bayes** integrates across the entire posterior bell!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Where Bayesian Learning Excels vs. Where Standard Point Estimates Win",
      "body": "Deploy Bayesian learning whenever datasets are **small-to-medium (`medical diagnosis, A/B testing, active optimization`)**, sequential decisions occur online, or calibrated uncertainty intervals drive cost-sensitive actions (`finance, autonomous navigation`). Switch toward fast point-trained SGD models when `N > 10^6` makes exact posterior integration prohibitive.",
      "bulletPoints": [
        "Ideal for **Gaussian Processes, Bayesian Optimization, Thompson Sampling, Naive Bayes, and RVM (`Module 006_007`)**.",
        "Essential whenever domain experts hold genuine **historical base-rate or physics priors** (`beta_prior`).",
        "Wait: **Badly misspecified dogmatic priors (`P(h) = 0`)** can NEVER be rescued by any amount of finite data (`Cromwell's Rule`!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Investigating Suspects With Updated Probability Profiles vs. Premature Arrests",
      "text": "A frequentist detective immediately arrests whichever suspect happens to score `1%` higher on clue #1 (`single MLE winner`), ignoring doubts. A Bayesian detective maintains **calibrated probability percentages across all suspects**, shifting weights smoothly as each fingerprint arrives—and only issuing a warrant when posterior probability dominates risk!"
    },
    {
      "title": "Weight-Spread Committee Vote (`Posterior Predictive Averaging`)",
      "text": "Instead of letting one loud candidate dictate the bridge load (`theta_MLE`), Bayesian prediction asks **every feasible structural engineer in your committee**, weighting each engineer's safety forecast strictly by their credibility score **`P(h | D)`**!"
    }
  ],
  "comparisonTable": {
    "title": "Frequentist Point Estimation (MLE) vs. Bayesian Learning Paradigm",
    "headers": [
      "Dimension",
      "Frequentist Point Learning (`MLE / ERM`)",
      "Full Bayesian Learning (`P(h | D)`)"
    ],
    "rows": [
      [
        "**Nature of Parameters `theta`**",
        "Fixed unknown deterministic numbers",
        "**Random variables governed by belief distribution**"
      ],
      [
        "**Small-Sample Behavior (`N = 4`)**",
        "Prone to severe overfitting & extreme probabilities",
        "**Shrinks gracefully toward Prior with wide credible spread**"
      ],
      [
        "**Inference Output**",
        "Single optimal vector `theta*`",
        "**Full distribution `P(theta | D)` + uncertainty width**"
      ],
      [
        "**Overfitting Defense**",
        "Requires separate ad-hoc penalty (`L1/L2`) + CV",
        "**Automatic marginalization (`Occam factor`) & Prior shrinkage**"
      ],
      [
        "**Computation Profile**",
        "Fast optimization (`gradient ascent / closed form`)",
        "Fast for conjugate pairs; costly integrals (`MCMC/VI`) on deep nets"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Hypothesis Space (H)",
      "definition": "Complete family of candidate models or parameter configurations h under evaluation.",
      "relevance": "Defines the universe across which Bayesian probability mass allocates."
    },
    {
      "term": "Posterior Predictive Distribution",
      "definition": "Distribution for new query output P(y* | x*, D) obtained by averaging P(y* | x*, h) over posterior weights P(h | D).",
      "relevance": "Produces genuinely wider uncertainty away from training samples."
    },
    {
      "term": "Epistemic Uncertainty",
      "definition": "Model knowledge uncertainty caused by finite training samples, shrinking cleanly as N grows.",
      "relevance": "Powers active learning and Bayesian Optimization exploration."
    },
    {
      "term": "Bayesian Model Evidence P(D)",
      "definition": "Marginal likelihood integral P(D) = sum_h P(D | h) P(h) normalizing Bayes' theorem.",
      "relevance": "Automatically scores model complexity tradeoffs without validation splits."
    },
    {
      "term": "Cromwell's Rule",
      "definition": "Never assign strict zero prior probability P(h) = 0 to any logically possible hypothesis.",
      "relevance": "Since 0 * Likelihood = 0 forever, dogmatic zero priors cannot learn from evidence."
    },
    {
      "term": "MAP Estimation",
      "definition": "Maximum A Posteriori point mode argmax_h P(h | D) = argmax_h P(D | h) P(h).",
      "relevance": "Acts as a regularized single-point bridge between MLE and Full Bayes."
    }
  ],
  "studioMode": "bayes_update",
  "formulas": [
    {
      "name": "Bayes' Theorem Over Hypothesis Space H",
      "equation": "P(h | D) = [ P(D | h) * P(h) ] / P(D)   where   P(D) = sum_{h' in H} P(D | h') * P(h')",
      "note": "Posterior equals Likelihood times Prior divided by Evidence. Notice `P(D)` stays constant across candidate `h`!"
    },
    {
      "name": "Bayesian Predictive Averaging (`Integrating Parameter Uncertainty`)",
      "equation": "P(y* | x*, D) = integral P(y* | x*, theta) * P(theta | D) dtheta",
      "note": "Unlike plug-in **`theta_MLE`**, integrating over `P(theta | D)` softens razor-sharp overconfident boundaries near uncertain regions!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical Drug Efficacy Trial (`N = 6` Patients)",
      "title": "Avoiding False Zero/Hundred Confidence in Early-Stage Trials",
      "detail": "Suppose a pilot drug cures `3` out of `3` tested patients (`MLE cure rate = 100.0%`!). Launching full manufacturing on `MLE = 1.0` ignores sampling variability. Using a **Beta(2, 2) Bayesian prior**, posterior expectation reads `(3+2)/(3+4) = 71.4%` with a wide `95%` credible interval `[36%, 96%]`—mandating Phase-II expansion!",
      "outcome": "Quantifies honest small-sample uncertainty instead of catastrophic overconfidence."
    },
    {
      "domain": "Bayesian Occam's Razor Across Model Degrees",
      "title": "Why Marginal Likelihood Automatically Picks Quadratic Over Degree-9 Noise Fits",
      "detail": "Compare a linear model `M1`, quadratic `M2`, and 9-parameter polynomial `M9` on smooth quadratic data. While `M9` achieves lower training MSE, its massive parameter volume dilutes `P(D | M9)` over impossible wiggly curves (`huge Occam penalty`), letting `P(D | M2)` win automatically!",
      "outcome": "Selects optimal model flexibility using Evidence `P(D | M)` with zero holdout fold waste."
    }
  ],
  "pitfalls": [
    "Thinking **Bayesian learning and Naive Bayes are the same thing** (`Naive Bayes is merely one simple conditional-independence classifier; Bayesian learning spans full posterior updating across all models!`).",
    "Assigning **zero prior probability (`P(h) = 0`)** to unexpected outcomes—making it mathematically impossible for infinite future evidence to activate `h`!",
    "Equating **`MAP` with Full Bayes**: `MAP` only takes the mode (`tallest spike`), discarding asymmetrical tail volume (`probability mass`)!"
  ],
  "bestPractices": [
    "Inspect both **Posterior Mean** AND **95% Credible Interval width** rather than logging point accuracy alone.",
    "Perform **Prior Sensitivity Checks** when `N` is small (`ensure conclusions don't flip wildly under minor reasonable prior tweaks`).",
    "Exploit **Sequential Updating** (`stream batches without re-storing past data`) wherever models update live in production."
  ],
  "hintPrompt": "You observe **4 consecutive Heads (`HHHH`)** on an unknown coin. A frequentist `MLE` declares **`P(Head) = 1.000`** (`predicting Tails is mathematically impossible forever!`). How does Bayesian learning with **`Beta(1, 1)`** fix BOTH the probability estimate AND remaining uncertainty width cleanly?",
  "diagnosticQuestions": [
    {
      "id": "bs0_q1",
      "scenario": "What fundamentally distinguishes full Bayesian learning from Maximum Likelihood Estimation (`MLE`)?",
      "options": [
        {
          "label": "A",
          "text": "Bayesian learning drops the Likelihood term completely"
        },
        {
          "label": "B",
          "text": "Bayesian learning maintains an entire posterior probability distribution P(h | D) over hypotheses and averages predictions over uncertainty"
        },
        {
          "label": "C",
          "text": "Bayesian learning always chooses strictly linear models"
        },
        {
          "label": "D",
          "text": "MLE requires Markov Chain Monte Carlo sampling"
        }
      ],
      "correct": "B",
      "explanation": "MLE optimizes one point estimate theta*, whereas Bayesian learning maintains P(h | D) across all plausible hypotheses."
    },
    {
      "id": "bs0_q2",
      "scenario": "Why does Cromwell's Rule warn against setting Prior P(h) = 0 for a valid hypothesis?",
      "options": [
        {
          "label": "A",
          "text": "Zero multiplied by any finite Likelihood remains 0 forever—so no amount of new evidence can ever update belief back to h"
        },
        {
          "label": "B",
          "text": "It causes floating-point matrix transposition errors in NumPy"
        },
        {
          "label": "C",
          "text": "It automatically forces the model into QDA ellipses"
        },
        {
          "label": "D",
          "text": "It violates symmetric 0-1 loss convexity"
        }
      ],
      "correct": "A",
      "explanation": "Because Posterior is proportional to Likelihood * Prior, a zero prior locks the posterior at zero permanently."
    }
  ],
  "teacherNote": "Begin Module `007_002` cleanly by framing **Bayes as disciplined uncertainty bookkeeping**: `Topic 0` NumPy lab shows MLE's extreme `100%` coin-flip bluff vs Beta-Binomial Posterior Credible Intervals AND demonstrates **Bayesian Model Averaging (`Posterior Predictive`)**!"
};

export default function Topic0() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="bayesian_learning_concept_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
