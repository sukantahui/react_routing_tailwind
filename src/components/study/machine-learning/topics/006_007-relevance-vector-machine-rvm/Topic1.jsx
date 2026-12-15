import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic1_files/probabilistic_uncertainty_calibration_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const topicData = {
  "topicIndex": 1,
  "title": "Probabilistic learning",
  "badgeCategory": "Bayesian Core • Uncertainty, Posteriors & Marginalization",
  "heroSummary": "**Probabilistic Learning** models full probability distributions **`p(y | x, D)`** instead of single hard labels—separating **Aleatoric Data Noise** (`beta^-1`) from **Epistemic Model Uncertainty** (`weight posterior Sigma`) so predictions carry honest **confidence & calibration**!",
  "kpis": [
    {
      "label": "Goal Distribution",
      "value": "p(y* | x*, Data)",
      "sub": "Integrates parameter uncertainty"
    },
    {
      "label": "Noise Source 1",
      "value": "Aleatoric (Data)",
      "sub": "Irreducible sensor variance sigma^2"
    },
    {
      "label": "Noise Source 2",
      "value": "Epistemic (Weights)",
      "sub": "Posterior Sigma narrows with more data"
    },
    {
      "label": "Calibration Gain",
      "value": "True Risk Weights",
      "sub": "Matches empirical positive frequencies"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Updating Beliefs via Bayes' Theorem Instead of Point Guessing",
      "body": "Frequentist empirical loss minimizers (`OLS, SVM, Perceptron`) hunt one single 'best' weight vector `w*`. **Bayesian Probabilistic Learning** places a **Prior `p(w)`**, updates through **Data Likelihood `p(t | w)`**, and keeps the entire **Posterior Distribution `p(w | t)`** — preserving how unsure the model feels in empty regions!",
      "bulletPoints": [
        "Prior **`p(w)`**: encodes preference for smooth/sparse weights before seeing data.",
        "Likelihood **`p(t | w)`**: Gaussian for noisy regression (`precision beta`), Bernoulli-Sigmoid for classification.",
        "Posterior **`p(w | t) = p(t | w) p(w) / p(t)`**: complete distribution across consistent hypotheses!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Real Decisions Need Uncertainty (`Not Just Hard Class Flips!`)",
      "body": "Suppose two automated cancer detectors both output **Class = Malignant**: Detector A feels `99.8%` confident (`tight data cluster`); Detector B guesses **`51.2%` (`rare outlier never seen before!`)**. Treating both identically kills safety—**Probabilistic Learning** pairs every forecast cleanly with calibrated uncertainty so rare unknowns escalate safely to humans!",
      "bulletPoints": [
        "**Aleatoric uncertainty** stays constant (`noisy coin flips remain 50/50 forever`).",
        "**Epistemic uncertainty** shrinks automatically wherever training samples accumulate (`widens smoothly in voids!`).",
        "Enables minimum-expected-cost decisions (`Cost Matrix * Posterior Probability`) cleanly!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Bayesian Marginalization: Integrating Parameters Out Instead of Fitting All",
      "body": "Rather than trusting maximum-a-posteriori `w_MAP` blindly (`which risks sharp overconfidence`), **Bayesian Prediction** integrates across the entire posterior weight ellipsoid: **`p(t* | t) = ∫ p(t* | w) p(w | t) dw`**—converting `Sigma` straight into predictive error bars **`phi(x*)^T Sigma phi(x*)`**!",
      "bulletPoints": [
        "Regression: Gaussian x Gaussian integrates analytically -> closed-form **`N(mu*, beta^-1 + phi^T Sigma phi)`**!",
        "Classification: Sigmoid x Gaussian softens overconfident logits cleanly (`probit/MacKay variance scaling`).",
        "Model Comparison: Integrating `p(t | alpha) = ∫ p(t | w) p(w | alpha) dw` ranks candidate sparsity levels natively!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "High-Stakes Calibration vs. Pure Hard Ranking Speed",
      "body": "Prioritize **Probabilistic Learning (`RVM, Gaussian Processes, Logistic Regression`)** cleanly in medical risk triage, autonomous perception, active learning (`sample high sigma*!`), and asymmetric financial loss optimization; skip costly covariance propagation cleanly when fast ranking accuracy suffices.",
      "bulletPoints": [
        "Active Learning loops pick new labels precisely where **`sigma(x*)`** peaks highest!",
        "Calibration check (`Brier Score / Expected Calibration Error`) proves predicted `0.8` hits ~`80%` true positives.",
        "Remember Platt Scaling (`SVC prob=True`) approximates probabilities post-hoc without true epistemic `Sigma`!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Weather Radar Cone (`Mean Path + Uncertainty Fan`) vs. Single Pencil Line",
      "text": "A single deterministic trajectory line (`OLS / SVM`) tells you zero about storm wobble. A **Probabilistic Posterior** draws the expanding uncertainty cone—narrow right outside town (`dense gauges`), widening dramatically out over empty ocean!"
    },
    {
      "title": "Jury Consensus vs. One Stubborn Dictator (`Marginalization`)",
      "text": "MAP estimation listens solely to the loudest juror (`w_MAP`). **Bayesian Integration (`∫ dw`)** polls every plausible expert in `p(w | Data)`: where they agree, error bars shrink; where they disagree wildly (`out-of-distribution`), error bars widen honestly!"
    }
  ],
  "comparisonTable": {
    "title": "Point Estimation (`MLE/MAP/SVM`) vs. Full Bayesian Probabilistic Learning (`RVM/GP`)",
    "headers": [
      "Aspect",
      "Point Estimation (`MLE / MAP / SVM`)",
      "Probabilistic Bayesian (`RVM / GP`)"
    ],
    "rows": [
      [
        "Learned Output",
        "Single point parameter **`w*`**",
        "**Full Posterior `N(w | mu, Sigma)`**"
      ],
      [
        "Prediction Output",
        "Deterministic scalar `w*^T x`",
        "**Mean `mu*` + Uncertainty `sigma*^2`**"
      ],
      [
        "Out-of-Data Behavior",
        "Often stays dangerously confident",
        "**Widens variance honestly (`signals ignorance`)**"
      ],
      [
        "Hyperparameter Penalty",
        "Requires external CV grid search (`C, λ`)",
        "**Type-II Marginal Likelihood Occam pruning**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Probabilistic Learning",
      "definition": "Modeling target likelihoods & weight posteriors `p(w | D)` to quantify calibrated class risks & predictive variances.",
      "relevance": "Foundation of Bayesian ML & RVM."
    },
    {
      "term": "Posterior Distribution `p(w|D)`",
      "definition": "Updated Gaussian belief over model weights after combining prior sparsity with observed training likelihood.",
      "relevance": "Covariance Sigma encodes parameter uncertainty."
    },
    {
      "term": "Predictive Distribution",
      "definition": "Integral `p(t* | t) = ∫ p(t* | w) p(w | t) dw` capturing BOTH label noise & weight variance.",
      "relevance": "Produces calibrated probabilities & error bars."
    },
    {
      "term": "Marginal Likelihood (`Evidence`)",
      "definition": "Normalization denominator `p(t | alpha) = ∫ p(t | w) p(w | alpha) dw` scoring how well hyperparameters explain data cleanly.",
      "relevance": "Powers RVM automatic model pruning!"
    },
    {
      "term": "Aleatoric vs. Epistemic",
      "definition": "Inherent irreducible data noise (`beta^-1`) vs reducible model ignorance (`phi^T Sigma phi`) from sparse data coverage.",
      "relevance": "Guides active data collection vs noise modeling."
    },
    {
      "term": "Brier Score / Calibration",
      "definition": "Strictly proper scoring rules verifying whether predicted `P = 0.70` events actually happen `70%` of the time!",
      "relevance": "Evaluates true probability trustworthiness."
    }
  ],
  "studioMode": "ard",
  "formulas": [
    {
      "name": "Bayes' Theorem Over Kernel Basis Weights `w`",
      "equation": "p(w | t, alpha, beta) = [ p(t | w, beta) * p(w | alpha) ] / p(t | alpha, beta)   =   N(w | mu, Sigma)",
      "note": "Conjugate Gaussian x Gaussian keeps exact closed-form Gaussian posterior `N(mu, Sigma)` in regression!"
    },
    {
      "name": "Exact Predictive Variance Decomposition (`Aleatoric + Epistemic`)",
      "equation": "sigma*^2(x_new) = sigma_noise^2 (Aleatoric)  +  phi(x_new)^T * Sigma * phi(x_new) (Epistemic!)",
      "note": "Notice epistemic second term shrinks where training prototypes cluster and drops/varies cleanly across covariance!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Active Autonomous Robotics Mapping (`Sparse Queries`)",
      "title": "Halving Expensive Lab Labels via High-Variance Sampling",
      "detail": "Instead of labeling `5,000` sensor frames blindly, engineers ran RVM on `50` seeds, queried predictive epistemic variance **`phi(x)^T Sigma phi(x)`**, and annotated exclusively the `250` highest-uncertainty positions!",
      "outcome": "Reached target `95%` accuracy using **16x fewer human annotations** cleanly."
    },
    {
      "domain": "Why Softmax / Uncalibrated Margins Fool Triage Dashboards",
      "title": "Checking Reliability Diagrams Before Deploying Decisions",
      "detail": "A high-C SVM converted arbitrarily via steep sigmoid predicted `0.98` confidence even inside ambiguous border regions (`ECE error = 14%`). Replacing with Laplace-integrated RVM dropped Expected Calibration Error cleanly down to **`2.1%`**!",
      "outcome": "Confidence thresholds aligned faithfully with observed risk probabilities."
    }
  ],
  "pitfalls": [
    "Thinking **`MAP` estimation (`single weight mode argmax p(w|t)`)** captures Bayesian uncertainty (`MAP stays deterministic like Ridge! Only integrating Sigma yields predictive error bars!`).",
    "Confusing **Aleatoric noise (`sigma^2`)** with **Epistemic uncertainty (`Sigma`)** (`adding 1 million noisy sensors NEVER erases Aleatoric sensor variance!`).",
    "Evaluating probabilistic classifiers purely via `0/1 Accuracy` (`always track Log-Loss or Brier Score cleanly to measure probability calibration!`)."
  ],
  "bestPractices": [
    "Track **Log-Loss (`Cross-Entropy`)** and **Brier Score** alongside accuracy whenever probabilities drive downstream decisions.",
    "Always integrate posterior covariance **`phi^T Sigma phi`** (`rather than just w_MAP^T phi!`) when calibrating risk.",
    "Use predictive variance spikes cleanly as automated **Out-of-Distribution (`OOD`) safety alerts**."
  ],
  "hintPrompt": "Suppose an autonomous robot sees a sensor reading miles outside any training examples (`Epistemic uncertainty explodes`), while inside dense clusters measurements remain noisy (`Aleatoric variance = 0.04`). Which part of `sigma*^2 = sigma_noise^2 + phi^T Sigma phi` grows if training `N -> infinity` at densely sampled spots, and which part vanishes?",
  "diagnosticQuestions": [
    {
      "id": "rvm1_q1",
      "scenario": "In RVM Predictive Variance `sigma*^2 = sigma_noise^2 + phi(x)^T Sigma phi(x)`, what happens as sample count N -> infinity near x?",
      "options": [
        {
          "label": "A",
          "text": "Epistemic term `phi^T Sigma phi` shrinks toward 0, leaving strictly irreducible Aleatoric noise variance `sigma_noise^2`"
        },
        {
          "label": "B",
          "text": "Both noise terms shrink identically to 0.0"
        },
        {
          "label": "C",
          "text": "Aleatoric noise explodes toward infinity"
        },
        {
          "label": "D",
          "text": "Weight covariance Sigma doubles with N"
        }
      ],
      "correct": "A",
      "explanation": "Collecting more samples reduces epistemic parameter uncertainty (Sigma -> 0), yet cannot eliminate fundamental observation noise variance sigma_noise^2."
    },
    {
      "id": "rvm1_q2",
      "scenario": "Why does pure MAP (Maximum A Posteriori) point estimation differ critically from full Bayesian Marginalization?",
      "options": [
        {
          "label": "A",
          "text": "MAP drops priors completely"
        },
        {
          "label": "B",
          "text": "MAP selects only ONE peak vector w_MAP (ignoring posterior spread Sigma), whereas full Bayes integrates over entire distribution p(w|D)"
        },
        {
          "label": "C",
          "text": "MAP outputs infinite error bars"
        },
        {
          "label": "D",
          "text": "Marginalization ignores training labels t"
        }
      ],
      "correct": "B",
      "explanation": "Full Bayes propagates parameter covariance Sigma into final predictions rather than collapsing uncertainty to one mode point."
    }
  ],
  "labFileName": "probabilistic_uncertainty_calibration_lab.py",
  "teacherNote": "Write **`sigma*^2 = sigma_noise^2 + phi^T Sigma phi`** cleanly on the board and label **Aleatoric (`dice roll`)** vs. **Epistemic (`ignorance`)**! Pair with `Brier Score` vs `Accuracy` so students see why probability quality differs from simple 0/1 hard labels."
};

export default function Topic1() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
