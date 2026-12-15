import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic3_files/posterior_sequential_and_conjugate_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Posterior probability",
  "badgeCategory": "Synthesis of Belief & Evidence • Precision Additivity & Sequential Recursion",
  "heroSummary": "The **Posterior Probability `P(H | D)`** is the exact **updated probability distribution over hypotheses AFTER reconciling Prior `P(H)` with Likelihood `P(D | H)`**—obeying **precision additivity**, **sequential streaming recursion**, and asymptotic **data convergence**!",
  "kpis": [
    {
      "label": "Exact Equation",
      "value": "P(D|H)*P(H) / P(D)",
      "sub": "Normalized Posterior PDF"
    },
    {
      "label": "Gaussian Mean",
      "value": "Precision-Weighted Avg",
      "sub": "(tau_0*mu_0 + tau_L*x_bar)/tau_post"
    },
    {
      "label": "Precision Law",
      "value": "tau_post = tau_0 + tau_data",
      "sub": "Uncertainty strictly shrinks!"
    },
    {
      "label": "Streaming Law",
      "value": "P(H|D1) -> Next Prior",
      "sub": "Order-invariant online learning"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Posterior as the Precision-Weighted Compromise Between Prior and Data",
      "body": "Bayes' Theorem outputs **`P(H | D) = P(D | H) P(H) / P(D)`**. Notice its beauty in the **1D Conjugate Gaussian**: Posterior precision equals **`tau_post = tau_0 + N * tau_noise`** (`precisions add!`), while Posterior Mean equals **`(tau_0 mu_0 + N tau_noise x_bar) / tau_post`**—literally a tug-of-war weighted by reliability!",
      "bulletPoints": [
        "Denominator **`P(D) = integral P(D | H) P(H) dH`** forces `Posterior` to integrate cleanly back to `1.000`.",
        "**Zero data (`N = 0`)**: `Posterior` collapses cleanly back to `Prior`.",
        "**Huge data (`N -> inf`)**: `N * tau_noise >> tau_0`, pulling `Posterior Mean -> sample mean x_bar` and shrinking variance `-> 0`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Sequential Updating Works Identically to One Giant Batch Scan",
      "body": "Because IID observations factor **`P(D_1, D_2 | H) = P(D_1 | H) P(D_2 | H)`**, multiplying Batch 2's likelihood onto Batch 1's posterior yields **`P(D_2 | H) * [P(D_1 | H) P(H) / P(D_1)]`**—mathematically identical to processing all `[D_1, D_2]` simultaneously (`Exchangeability!`)!",
      "bulletPoints": [
        "Enables **real-time online calibration** on streams without storing infinite historical rows.",
        "Shuffling sample arrival order leaves the final **Posterior 100% invariant** (`for IID models`).",
        "Reverses conditional direction safely: diagnostic **`P(+ | Disease)`** never equals **`P(Disease | +)`** (`Inverse Fallacy`!)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Summarizing Posteriors: Mean, Median, MAP Mode & Credible Intervals",
      "body": "Once **`P(theta | D)`** is computed, extract summaries carefully matching your loss geometry: **`MAP`** (`tallest peak`, wins under `0-1` delta loss), **Posterior Mean `E[theta | D]`** (`wins under Squared Error MSE!`), **Posterior Median** (`wins under Absolute L1 loss!`), plus **95% Highest Density Interval (`HDI`)**!",
      "bulletPoints": [
        "On **symmetric Gaussians**, `Mean = Median = MAP` coincide identically.",
        "On **skewed posteriors (`Beta(5, 1)` or Gamma variances)**, `MAP`, `Mean`, and `Median` diverge cleanly!",
        "Report **Bayesian Credible Interval `[q_0.025, q_0.975]`**: literal `95%` probability that `theta` sits inside given data `D`."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Tractable Exact Posteriors vs. Approximate Posterior Engines",
      "body": "Whenever Prior + Likelihood form a **Conjugate Pair (`Beta-Binomial`, `Gaussian-Gaussian`, `Dirichlet-Multinomial`, `Normal-Inverse-Gamma`)**, compute exact Posteriors in closed form! For **logistic classifiers or deep neural nets**, denominator `integral dtheta` is analytically intractable—requiring **Laplace (`IRLS`), Variational Bayes, or HMC/MCMC**.",
      "bulletPoints": [
        "Never invert `P(A | B)` blindly into `P(B | A)` (`Prosecutor's Fallacy`!) without exact Bayes normalization.",
        "Verify numerical stability using log-posterior subtraction (`log P - max(log P)` before `exp`).",
        "Watch out for **Multi-Modal Posteriors** in neural network weight symmetry (`w` and `-w` equivalent!)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Precision-Weighted Center of Mass on a Teeter-Totter",
      "text": "Imagine your **Prior** sits at `mu_0` weighing **`tau_0` pounds**, while your **Data Average** sits at `x_bar` weighing **`N * tau_data` pounds**. The **Posterior Mean** lands squarely at the physics center-of-gravity—and the total weight **`tau_post`** makes the combined system stiffer and narrower!"
    },
    {
      "title": "Snowball Rolling Downhill (`Batch 1 Posterior -> Batch 2 Prior`)",
      "text": "As a Bayesian learner watches Tuesday's batch then Wednesday's batch, Tuesday's posterior packs tightly into Wednesday's starting snowball—meaning by Wednesday night the snowball size equals having rolled through both days at once!"
    }
  ],
  "comparisonTable": {
    "title": "Comparison of Posterior Point Estimators & Uncertainty Summaries",
    "headers": [
      "Posterior Summary",
      "Mathematical Definition",
      "Optimal Loss Minimized",
      "Behavior on Skewed Beta(6, 2)"
    ],
    "rows": [
      [
        "**Posterior Mean `E[theta | D]`**",
        "`integral theta * P(theta | D) dtheta`",
        "Expected **Squared Error (`MSE`)**",
        "`6 / 8 = 0.750` (pulled slightly left by long left tail)"
      ],
      [
        "**Posterior Mode (`MAP`)**",
        "`argmax_theta P(theta | D)`",
        "Strict `0-1` Dirac delta loss",
        "`(6-1)/(6+2-2) = 5/6 = 0.833` (tallest peak)"
      ],
      [
        "**Posterior Median**",
        "`50th` percentile (`CDF = 0.50`)",
        "Expected **Absolute Error (`MAE / L1`)**",
        "`~0.764` (splits area cleanly 50/50)"
      ],
      [
        "**`95%` Credible Interval**",
        "`[Q_2.5%, Q_97.5%]` of `P(theta | D)`",
        "Region holding `95%` true belief mass",
        "`[0.42, 0.96]` direct parameter probability interval!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Posterior Precision (tau_post)",
      "definition": "Inverse posterior variance 1 / sigma_post^2 = tau_0 + N * tau_noise.",
      "relevance": "Additive measure showing certainty strictly increases with independent data."
    },
    {
      "term": "Marginal Likelihood (Evidence) P(D)",
      "definition": "Normalizing integral P(D) = sum_H P(D | H) P(H) ensuring valid unit-sum posterior.",
      "relevance": "Enables Bayes Factor model comparison across different families."
    },
    {
      "term": "Sequential / Online Bayes",
      "definition": "Inserting current posterior P(theta | D_1) directly as next batch's prior for D_2.",
      "relevance": "Guarantees exact order-invariant streaming equivalence."
    },
    {
      "term": "Inverse / Prosecutor's Fallacy",
      "definition": "Illegally equating P(Evidence | Innocent) with P(Innocent | Evidence) while omitting base rate P(Innocent).",
      "relevance": "Classic conditional probability blunder cured by Bayes' Rule."
    },
    {
      "term": "Conjugate Family",
      "definition": "Prior-Likelihood pairs yielding closed-form posteriors matching the prior family.",
      "relevance": "Avoids slow sampling loops cleanly."
    },
    {
      "term": "Credible vs Confidence Interval",
      "definition": "95% Bayesian Credible Interval states P(theta in [a, b] | D) = 0.95 directly given fixed observed data.",
      "relevance": "Intuitive direct uncertainty statement on parameters."
    }
  ],
  "studioMode": "bayes_update",
  "formulas": [
    {
      "name": "Conjugate 1D Gaussian-Gaussian Exact Update (`Known Variance sigma^2`)",
      "equation": "tau_post = tau_0 + (N / sigma^2)   |   mu_post = [ tau_0*mu_0 + (N / sigma^2)*x_bar ] / tau_post",
      "note": "Posterior variance `sigma_post^2 = 1 / tau_post` shrinks smoothly monotonically toward `0` as `N -> infinity`!"
    },
    {
      "name": "Sequential Two-Batch Equivalence (`Order-Invariant Law`)",
      "equation": "P(theta | D_1, D_2)  proportional to  P(D_2 | theta) * [ P(D_1 | theta) * P(theta) ]  =  P(D_2 | theta) * P(theta | D_1)",
      "note": "Note: **batch order doesn't change the exact posterior**—processing `D_2` then `D_1` lands cleanly on the identical distribution!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical Forensic Diagnostics (`Curing Prosecutor's Fallacy`)",
      "title": "Why a `99%` Accurate Test Still Yields Only `~16.6%` Positive Posterior on Rare Events",
      "detail": "Consider a rare condition affecting `P(D) = 0.002` (`1 in 500`), sensitivity `P(+ | D) = 0.99`, false alarm `P(+ | Healthy) = 0.01`. People mistake `99%` sensitivity as `99%` disease certainty! Exact Bayes Posterior gives **`(0.99*0.002) / (0.99*0.002 + 0.01*0.998) = 0.00198 / 0.01196 = 16.56%`**!",
      "outcome": "Even after testing positive, `83.4%` of positives remain false alarms unless confirmed by a second independent test!"
    },
    {
      "domain": "Streaming Click-Rate Calibration (`Online Ad Bidding`)",
      "title": "Exact Equivalence Between 1-Shot Batch & Two-Wave Streaming Updates",
      "detail": "Ad team observes Wave 1 (`12` clicks in `100` views), then later Wave 2 (`18` clicks in `100` views). Updating **`Beta(2, 18) -> Beta(14, 106) -> Beta(32, 188)`** yields the EXACT same final parameters (`Mean = 0.1455`) as waiting for all `200` impressions cleanly in one offline job!",
      "outcome": "Zero re-computation penalty for online continuous personalization."
    }
  ],
  "pitfalls": [
    "Confusing **`P(Data | H)` with `P(H | Data)`** (`Inverse Fallacy`: `P(Wet Grass | Rain)` != `P(Rain | Wet Grass)`!).",
    "Forgetting to divide by **Total Evidence `P(D) = sum P(D | H_i) P(H_i)`**, ending up with weights that don't sum to `1.0`.",
    "Using **`MAP` blindly on sharply skewed Beta/Gamma posteriors** where `MAP = 1.0` can diverge completely from `Posterior Mean`!"
  ],
  "bestPractices": [
    "Check **Sequential vs Batch equivalence** in unit tests whenever building online updating pipelines.",
    "Always compute **`Evidence P(D)` over ALL mutually exclusive hypotheses (`H` and `not H`)**!",
    "Express conjugate updates using **Natural Precision `tau = 1/var`** for effortless additive algebra."
  ],
  "hintPrompt": "You watch **1,000 people**: `2` have a condition (`P(D) = 0.002`), `998` are healthy. Your scanner catches both cases (`2 TP`) AND flags `1%` of healthy folks (`~10 FP`). Without writing any formulas first, out of all **`12` people flagged Positive**, how many ACTUALLY have the condition?",
  "diagnosticQuestions": [
    {
      "id": "bs3_q1",
      "scenario": "In 1D Conjugate Gaussian inference (fixed noise sigma = 2.0), prior precision tau_0 = 0.25 and N = 8 samples arrive. What is posterior precision tau_post?",
      "options": [
        {
          "label": "A",
          "text": "tau_post = 0.25 + (8 / 4.0) = 2.25 (variances don't add, precisions add!)"
        },
        {
          "label": "B",
          "text": "tau_post = 0.25 * 8 = 2.00"
        },
        {
          "label": "C",
          "text": "tau_post = 4.0 + 0.25 = 4.25"
        },
        {
          "label": "D",
          "text": "tau_post = 0.25 - 2.00 = -1.75"
        }
      ],
      "correct": "A",
      "explanation": "Data precision contributes N / sigma^2 = 8 / 4 = 2.0, adding directly to prior precision 0.25 to yield 2.25."
    },
    {
      "id": "bs3_q2",
      "scenario": "If an online learning agent computes Posterior P(H | D1) on Day 1 and uses it as Day 2's Prior for Batch D2, how does Day 2's Posterior compare to batch-training on [D1, D2] at once?",
      "options": [
        {
          "label": "A",
          "text": "Day 2 is less accurate because Day 1 was compressed"
        },
        {
          "label": "B",
          "text": "They are mathematically 100% identical (assuming conditional IID batches given H)"
        },
        {
          "label": "C",
          "text": "Online updating permanently halves likelihood precision"
        },
        {
          "label": "D",
          "text": "Sequential Bayes only matches batch when D1 == D2"
        }
      ],
      "correct": "B",
      "explanation": "Because P(D1, D2 | H) = P(D2 | H) P(D1 | H), multiplying D2 onto D1's posterior matches joint batch Bayes identically."
    }
  ],
  "teacherNote": "Verify BOTH **Conjugate Gaussian Batch == Sequential Precision Update** (`diff < 1e-12`) AND the exact **`Prosecutor's Fallacy` numerical natural-frequency example (`16.56%`)** inside `Topic 3 Lab`!"
};

export default function Topic3() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="posterior_sequential_and_conjugate_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
