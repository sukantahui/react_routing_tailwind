import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic10_files/worked_ex1_conceptual_rvm_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const topicData = {
  "topicIndex": 10,
  "title": "Worked Example 1: Conceptual RVM classification",
  "badgeCategory": "Worked Derivation • ARD Pruning, Prototype Scoring & Calibrated Sigmoid",
  "heroSummary": "Walk manually step-by-step through a **conceptual RVM Binary Classification calculation**: compute **MacKay's precision pruning (`alpha_j^new = gamma_j / mu_j^2`)**, discard redundant prototypes to zero, evaluate a **2-RV sparse kernel logit**, and calculate **calibrated posterior `P(t=1 | x*)`**!",
  "kpis": [
    {
      "label": "Stage 1: EM Pruning",
      "value": "alpha = gamma / mu^2",
      "sub": "Watch weak weights explode cleanly"
    },
    {
      "label": "Stage 2: Sparse Basis",
      "value": "Keep ONLY RVs",
      "sub": "Pruned columns contribute 0.0"
    },
    {
      "label": "Stage 3: Logit Score",
      "value": "a* = w^T phi(x*) + b",
      "sub": "Touch strictly 2–3 prototypes!"
    },
    {
      "label": "Stage 4: Bayes Prob",
      "value": "sigma(kappa * a*)",
      "sub": "Probit-softened posterior risk"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Worked Ex 1 Part A: Manually Executing One ARD Precision Pruning Update",
      "body": "Suppose during Binary RVM Classification over `4` candidate RBF prototypes, Laplace IRLS yields posterior weights **`w_MP = [ +2.50,  +0.04,  -2.40,  +0.02 ]`** alongside current precisions **`alpha = [ 0.20,  20.0,  0.25,  40.0 ]`** and diagonal Hessian variances **`Sigma_diag = [ 0.05,  0.045,  0.05,  0.024 ]`**. Let's compute **`gamma_j`** and **`alpha_j^new`** for ALL four prototypes cleanly!",
      "bulletPoints": [
        "**Prototype 1 (`Core +1`)**: `gamma_1 = 1 - 0.20 * 0.05 = 0.99` -> `alpha_1^new = 0.99 / 2.50^2 =` **`0.158`** (`RETAINED cleanly!`).",
        "**Prototype 2 (`Weak Noise`)**: `gamma_2 = 1 - 20.0 * 0.045 = 0.10` -> `alpha_2^new = 0.10 / 0.04^2 =` **`62.5`** (`triples upward -> pruning!`).",
        "**Prototype 3 (`Core -1`)**: `gamma_3 = 1 - 0.25 * 0.05 = 0.9875` -> `alpha_3^new = 0.9875 / 2.40^2 =` **`0.171`** (`RETAINED cleanly!`).",
        "**Prototype 4 (`Redundant`)**: `gamma_4 = 1 - 40.0 * 0.024 = 0.04` -> `alpha_4^new = 0.04 / 0.02^2 =` **`100.0`** (`rockets toward infinity -> PRUNED!`)."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Worked Ex 1 Part B: Evaluating Query `x_new = (1, 2)` Using Strictly 2 Retained RVs",
      "body": "After pruning Candidates `2` and `4` (`alpha -> inf, w = 0`), strictly **`2` Relevance Vectors** survive: **`x_1 = (2, 2)` (`w_1 = +3.0`)** and **`x_3 = (-2, -2)` (`w_3 = -3.0`)** with bias `w_0 = 0.0` and RBF `gamma = 0.25`. Let's classify unseen **`x_new = (1, 2)`** cleanly with calibrated uncertainty `s*^2 = 0.40`!",
      "bulletPoints": [
        "Squared distances: `||x_new - x_1||^2 = (1-2)^2 + (2-2)^2 = 1`; `||x_new - x_3||^2 = (1+2)^2 + (2+2)^2 = 9 + 16 = 25`!",
        "Kernels: **`K_1 = exp(-0.25 * 1) = exp(-0.25) = 0.7788`**; **`K_3 = exp(-0.25 * 25) = exp(-6.25) = 0.0019`**.",
        "Mean Logit: `mu_a = (+3.0)*(0.7788) + (-3.0)*(0.0019) + 0 =` **`+2.3307`**."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Applying MacKay Variance Tempering `kappa(s*^2)` to Final Probability",
      "body": "Compare naive plug-in sigmoid **`sigma(+2.3307) = 0.9114` (`91.1%`)** vs full Bayesian MacKay integrated prediction with posterior logit variance **`s*^2 = phi*^T Sigma phi* = 0.40`**: compute **`kappa = (1 + pi * 0.40 / 8)^-0.5 = (1.1571)^-0.5 = 0.9296`**, damped logit **`0.9296 * 2.3307 = +2.1667`** -> calibrated **`P(t=1 | x_new) = sigma(2.1667) = 0.8972` (`89.7%`)**!",
      "bulletPoints": [
        "Notice: posterior covariance softened confidence safely by `1.4%` (`91.1% -> 89.7%`)!",
        "Class prediction (`threshold 0.50`): **`t_hat = 1`** (`Class +1`).",
        "What if query was ambiguous center `(0, 0)` where `K_1 == K_3`? `mu_a = 0.0 -> P = 0.50` exact!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Conceptual Sanity Rules for Exam & Hand Calculations",
      "body": "When solving RVM hand exercises: **(1)** verify `alpha_new = gamma / w^2` shrinks `< alpha_old` cleanly on strong RVs while exploding `>> alpha_old` on weak weights; **(2)** verify `phi` skips ALL pruned rows (`saving 80–95% arithmetic`); **(3)** double-check `kappa <= 1.0` (`never inflates probability magnitude upward!`).",
      "bulletPoints": [
        "Check `0 <= gamma_j = 1 - alpha_j * Sigma_jj <= 1` ALWAYS (`if outside [0, 1], arithmetic error occurred!`).",
        "Check `kappa = 1 / sqrt(1 + 0.3927 * s*^2)` (`since pi / 8 ≈ 0.3927`).",
        "Always confirm target labels **`t in {0, 1}`**!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Two Surviving Tour Guides Measuring Proximity to `(1, 2)`",
      "text": "Instead of polling 100 random tourists, ask just **Guide +1 at `(2, 2)`** (`very close! similarity 0.779`) and **Guide -1 at `(-2, -2)`** (`very far! similarity 0.002`). Guide +1's vote dominates overwhelmingly (`logit +2.33 -> ~90% Class 1`), softened gently for uncertainty (`s*^2 = 0.40`)!"
    },
    {
      "title": "MacKay's Humble Braker (`kappa <= 1.0`)",
      "text": "Think of **`kappa(s*^2)`** as a Bayesian brake pedal proportional to posterior variance `s*^2`: zero variance = zero braking (`kappa = 1`); wide uncertainty = gentle braking toward `0.50` (`preventing reckless overconfidence!`)."
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 1 Ledger: Part A Pruning & Part B Classification Query",
    "headers": [
      "Component / Candidate",
      "Inputs `(w, alpha_old, Sigma_ii)`",
      "Calculated `gamma` & `alpha_new`",
      "Decision / Query Output"
    ],
    "rows": [
      [
        "Candidate 1 (`Core +1`)",
        "`w=+2.50, a=0.20, S=0.050`",
        "`g = 0.990`, **`a_new = 0.158`**",
        "**Retained (`Relevance Vector 1`)**"
      ],
      [
        "Candidate 2 (`Weak Noise`)",
        "`w=+0.04, a=20.0, S=0.045`",
        "`g = 0.100`, **`a_new = 62.50`**",
        "**Pruned (`alpha -> infinity`)**"
      ],
      [
        "Candidate 3 (`Core -1`)",
        "`w=-2.40, a=0.25, S=0.050`",
        "`g = 0.988`, **`a_new = 0.171`**",
        "**Retained (`Relevance Vector 2`)**"
      ],
      [
        "Candidate 4 (`Redundant`)",
        "`w=+0.02, a=40.0, S=0.024`",
        "`g = 0.040`, **`a_new = 100.0`**",
        "**Pruned (`alpha -> infinity`)**"
      ],
      [
        "**Query `x_new = (1, 2)`**",
        "`K1=0.7788, K3=0.0019, s^2=0.40`",
        "`mu_a = +2.3307`, `kappa = 0.9296`",
        "**Calibrated `P(t=1|x*) = 89.7%`**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pruning Divergence Check",
      "definition": "Testing whether `alpha_new >> alpha_old` (`redundant weight collapsing to 0`) vs `alpha_new <= ~1` (`stable prototype`).",
      "relevance": "Fastest 10-second EM intuition verify."
    },
    {
      "term": "Logit Activation `mu_a`",
      "definition": "Sparse weighted kernel sum `w_1 K_1 + w_3 K_3 + w_0` prior to sigmoid transformation.",
      "relevance": "Identical arithmetic shape to SVM score."
    },
    {
      "term": "Naive Plug-In Sigmoid",
      "definition": "Evaluating `sigma(mu_a)` directly while ignoring posterior spread `s*^2` (`slightly overconfident`).",
      "relevance": "Baseline contrasted with full MacKay integral."
    },
    {
      "term": "MacKay Tempered Sigmoid",
      "definition": "Evaluating `sigma(kappa(s*^2) * mu_a)` incorporating posterior logit variance `s*^2` cleanly.",
      "relevance": "Produces calibrated Bayesian confidence."
    },
    {
      "term": "Symmetric Center Tie `(0, 0)`",
      "definition": "Midpoint equidistant from symmetric prototypes where `K_1 == K_3` cancels `mu_a = 0.0 -> P = 0.50`.",
      "relevance": "Confirms honest 50/50 ambiguity."
    },
    {
      "term": "Effective `gamma` Bounds",
      "definition": "Strict algebraic invariant `0 <= 1 - alpha_i * Sigma_ii <= 1` (`since Sigma_ii <= alpha_i^-1 always`).",
      "relevance": "Detects arithmetic sign slips instantly."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Complete Conceptual Prediction Equations (`Part B`)",
      "equation": "a* = sum_{j in RV} w_j exp(-g ||x* - x_j||^2) + w_0   ==>   P(t*=1|x*) = 1 / (1 + exp(-kappa(s*^2) * a*))",
      "note": "With **`kappa(s*^2) = 1 / sqrt(1 + (pi / 8) * s*^2)`** (`never exceeds 1.0!`)."
    },
    {
      "name": "Why `0 <= gamma_i <= 1` Always Holds Mathematically",
      "equation": "H = Phi^T B Phi + A >= A  ==>  Sigma = H^-1 <= A^-1  ==>  0 <= Sigma_ii <= 1 / alpha_i  ==>  0 <= 1 - alpha_i Sigma_ii <= 1",
      "note": "If hand arithmetic ever yields `gamma_i < 0` or `> 1`, re-check numbers immediately!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Comparing SVM Margin Score vs. RVM Calibrated Probability on `x_new = (1, 2)`",
      "title": "Interpreting **`+2.33`** Score Inside Both Frameworks",
      "detail": "In SVM, `+2.33` merely indicates a raw signed margin distance dependent on `||w||` (`needs CV Platt scaling before predicting 91%`). In RVM, `+2.33` paired directly with posterior variance `0.40` produces a mathematically grounded **`89.7%` calibrated probability**!",
      "outcome": "Direct probability semantics without heuristic cross-validation calibration."
    },
    {
      "domain": "Testing Ambiguous Query `x_edge = (-1.5, +1.5)` (`Equidistant & Far from Cores`)",
      "title": "Watching Both Distance Decay and MacKay Damping Protect Safety",
      "detail": "At `x_edge = (-1.5, +1.5)`, squared distances to `(2, 2)` and `(-2, -2)` are `12.5` each (`K_1 = K_3 = exp(-3.125) = 0.0439`). Equal weights cancel to `mu_a = 0.0` -> **`P = 50.0%`** exact neutrality!",
      "outcome": "Zero false certainty along perpendicular bisectors."
    }
  ],
  "pitfalls": [
    "Including already-pruned Candidates `2` and `4` (`w = 0`) inside test kernel calculations (`remember pruned rows multiply by 0.0!`!).",
    "Adding `+` instead of **`*`** inside MacKay damping (`it is MULTIPLYING kappa * mu_a, NOT adding kappa + mu_a!`).",
    "Forgetting to keep `w_j` sign negative on `-1` class prototypes (`w_3 = -3.0` subtracts Class `0` kernel bump!)."
  ],
  "bestPractices": [
    "First calculate `gamma_j = 1 - alpha_j * Sigma_jj` and verify `0 <= gamma_j <= 1` before dividing by `mu_j^2`.",
    "Ignore ALL pruned vectors completely during test evaluation (`0 * K = 0`).",
    "Verify both **`sigma(mu_a)` (`plug-in`)** and **`sigma(kappa * mu_a)` (`tempered`)** so you confirm variance pulled confidence cleanly toward `0.5`!"
  ],
  "hintPrompt": "Suppose **`x_1 = (2, 2)` (`w_1 = +3.0`)**, **`x_3 = (-2, -2)` (`w_3 = -3.0`)**, `w_0 = 0`, RBF `gamma = 0.25`. Evaluate query **`x_q = (0, 0)`** (`midpoint`) AND **`x_q2 = (2, 2)`** (`exact prototype center!`) with `s*^2 = 0.30`!",
  "diagnosticQuestions": [
    {
      "id": "rvm10_q1",
      "scenario": "In Worked Example 1 (`w_2 = 0.04, alpha_2 = 20.0, Sigma_22 = 0.045`), what are gamma_2 and alpha_2^new?",
      "options": [
        {
          "label": "A",
          "text": "gamma_2 = 0.10 and alpha_2^new = 0.10 / (0.04)^2 = 62.50 (exploding toward pruning!)"
        },
        {
          "label": "B",
          "text": "gamma_2 = 0.90 and alpha_2^new = 0.02"
        },
        {
          "label": "C",
          "text": "gamma_2 = 0.10 and alpha_2^new = 2.50"
        },
        {
          "label": "D",
          "text": "gamma_2 = -0.10 (negative)"
        }
      ],
      "correct": "A",
      "explanation": "1 - 20.0 * 0.045 = 0.10; 0.10 / 0.0016 = 62.50 (> 3x jump upward toward infinity)."
    },
    {
      "id": "rvm10_q2",
      "scenario": "Given mean logit mu_a = +2.00 and posterior variance s*^2 = 0.0 (zero uncertainty), what does MacKay's predictive probability P(t=1|x*) equal?",
      "options": [
        {
          "label": "A",
          "text": "1 / (1 + exp(-2.00)) ~ 0.8808 (kappa = 1.0 when s*^2 = 0)"
        },
        {
          "label": "B",
          "text": "0.5000"
        },
        {
          "label": "C",
          "text": "1.0000"
        },
        {
          "label": "D",
          "text": "0.1192"
        }
      ],
      "correct": "A",
      "explanation": "With zero spread s*^2 = 0, kappa = 1.0, returning exact standard logistic sigma(+2.00) = 0.8808."
    }
  ],
  "labFileName": "worked_ex1_conceptual_rvm_lab.py",
  "teacherNote": "Have every student complete BOTH halves of Worked Example 1 with a calculator (`Part A: 4 candidates pruning check`, `Part B: (1, 2) kernel evaluation + MacKay probit dampening`) and verify their numbers live against `worked_ex1_conceptual_rvm_lab.py`!"
};

export default function Topic10() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
