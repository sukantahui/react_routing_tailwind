import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic11_files/practice_bayesian_surfaces_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const topicData = {
  "topicIndex": 11,
  "title": "Practice Problems",
  "badgeCategory": "Capstone Numerical Drills • Prior-Posterior, Risk Matrices, LDA & Conic Audits",
  "heroSummary": "Test full mastery of **Bayesian Learning & Decision Surfaces** across **6 structured industry & university-exam practice problems**: Beta-Binomial calibration, Conjugate Gaussian precision merging, Asymmetric Loss thresholds with Reject option, Mahalanobis LDA derivation, QDA ellipse curvature, and Hard OvR multi-class deadlock repair!",
  "kpis": [
    {
      "label": "Drill Set",
      "value": "6 Graded Problems",
      "sub": "Bayes math + Decision geometry"
    },
    {
      "label": "Numerical Check",
      "value": "100% Pure-NumPy",
      "sub": "Auto-verified answers in lab script"
    },
    {
      "label": "Skills Tested",
      "value": "Infer + Risk + Curve",
      "sub": "Matches university & ML interview rubrics"
    },
    {
      "label": "Next Step",
      "value": "Topic 12 Exam",
      "sub": "130-Q Master Assessment follows!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "PROBLEMS 1-2",
      "heading": "Bayesian Updating Drills (`Beta-Binomial Updating` & `Gaussian Precision Fusion`)",
      "body": "**Problem 1**: An online bookstore runs an A/B checkout test with prior **`Beta(alpha_0 = 4, beta_0 = 16)`** (`prior conversion 20%`). Batch 1 records **`9` purchases in `30` visits**, then Batch 2 records **`15` purchases in `50` visits**. Find final Posterior parameters, Posterior Mean, and confirm order invariance. **Problem 2**: Two noisy lidar sensors measure obstacle distance `d` (`known noise SD = 3.0 m`). Prior belief says `N(mu_0 = 40.0, sd_0 = 6.0)`. Nine measurements average `x_bar = 47.0 m`. Compute **Posterior Mean** & **Posterior Standard Deviation**!",
      "bulletPoints": [
        "**P1 Solution**: `Beta(4+9+15, 16+21+35) = Beta(28, 72)` -> Exact Posterior Mean **`28 / 100 = 28.00%`**!",
        "**P2 Solution**: `tau_0 = 1/36`, `tau_data = 9/9 = 1.0` -> `tau_post = 37/36 = 1.0278` -> **`mu_post = (40/36 + 47) / (37/36) = 46.81 m`**, **`SD = 0.986 m`**!"
      ]
    },
    {
      "tag": "PROBLEMS 3-4",
      "heading": "Decision Theory Drills (`Asymmetric Risk Threshold + Reject` & `LDA Normal Vector`)",
      "body": "**Problem 3**: Malware detector has **`0-1` miss costs**: `L(Ignore, Malware) = 80`, `L(Quarantine, Clean) = 4`, and optional **`Human Review Reject` penalty `lambda_r = 3`**. Given calibrated scores `P(Malware) = 0.03`, `0.06`, and `0.85`, find exact optimal actions (`Notice exact cutoff p* = 4/84 = 4.76%`!). **Problem 4**: Gaussian classes share `Sigma = [[4, 0], [0, 1]]`, `mu_0 = [1, 2]`, `mu_1 = [5, 0]`, equal priors. Compute exact **LDA hyperplane `w^T x + b = 0`**!",
      "bulletPoints": [
        "**P3 Solution**: `@ p=0.03`: `R(Ignore)=2.40 < R(Review)=3.0 < R(Quar)=3.88` -> **`Ignore`**; `@ p=0.06`: `R(Quar)=3.76`, `R(Ignore)=4.80`, **`R(Review)=3.00` WINS!** (`@ p=0.85`: **`Quarantine = $0.60`** wins!).",
        "**P4 Solution**: `w = Sigma^-1 (mu_1 - mu_0) = [0.25*(4), 1*(-2)] = [1.0, -2.0]`; `b = -0.5(25/4 + 0) + 0.5(1/4 + 4) = -1.0` -> **`x_1 - 2x_2 - 1 = 0`**!"
      ]
    },
    {
      "tag": "PROBLEMS 5-6",
      "heading": "Surface & Boundary Drills (`Elliptical QDA Breach` & `3-Class Voronoi Tie Margin`)",
      "body": "**Problem 5**: Decide exact conic type, axis semi-widths, and status of `(3, 2)` for **`4x_1^2 + 9x_2^2 - 36 = 0`** (`safe < 0`). **Problem 6**: Given 3 linear softmax logits at test input `x*`: **`g_A = 4.2, g_B = 4.0, g_C = 1.0`**, compute exact normalized Softmax probabilities at **`T = 1.0`** vs **`T = 2.0`**, find **Top-2 margin**, and test whether argmax flips!",
      "bulletPoints": [
        "**P5 Solution**: Dividing by `36` gives `x_1^2/9 + x_2^2/4 = 1` (**Ellipse**, `a = 3, b = 2`); `4(9) + 9(4) - 36 = +36 > 0` (**Outside Fault**!).",
        "**P6 Solution**: `T=1`: **`P = [0.537, 0.440, 0.022]`** (`Margin = 0.097`, urgent boundary ambiguity!); `T=2`: **`P = [0.478, 0.433, 0.089]`** (`Winner A stays 100% invariant!`)."
      ]
    },
    {
      "tag": "HOW TO CHECK",
      "heading": "Exam & Interview Verification Checklist Across All 6 Problem Archetypes",
      "body": "Before locking answers on ANY Bayesian Learning & Decision Surface exam problem, verify four golden checks: **(1) Posterior distributions always integrate/sum to `1.000`**; **(2) Precisions (`1/var`), NOT variances, add in Gaussian fusion**; **(3) Linear hyperplane Euclidean clearance divides by `||w||_2`**; and **(4) Dividing quadratic equations by constant puts ellipse semi-axes right on denominators (`x_1^2 / a^2`)**!",
      "bulletPoints": [
        "Practice **all 6 problems interactively** with `practice_bayesian_surfaces_lab.py` before launching Topic 12!",
        "Inspect **Problem 3** closely—Human-in-the-loop `Reject` cost `lambda_r = 3` only activates over an intermediate uncertainty window!",
        "Ready for **Topic 12: 130-Question Master Assessment (`50` randomized draws, `70%` pass badge)**."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Three-Gate Check Before Trusting Any Final Exam Answer",
      "text": "Gate 1: *Do probabilities sum to `1`?* Gate 2: *Did I weight risks by posterior odds, not `50%` blindly?* Gate 3: *Did I divide linear scores by `||w||_2` and invert quadratic denominators to square-root semi-axes?* Pass all 3 gates -> zero careless deductions!"
    }
  ],
  "comparisonTable": {
    "title": "Practice Problems P1–P6 Reference Answer Matrix",
    "headers": [
      "Problem ID",
      "Core Concept Tested",
      "Exact Formula Applied",
      "Verified Solution"
    ],
    "rows": [
      [
        "**P1: A/B Sequential Beta**",
        "Online conjugate updating",
        "`Beta(a0+s1+s2, b0+f1+f2)`",
        "`Beta(28, 72)` -> Mean **`28.00%`**"
      ],
      [
        "**P2: Lidar Precision Fusion**",
        "Conjugate Gaussian shrinkage",
        "`tau_post = tau_0 + N/sigma^2`",
        "Mean **`46.81 m`**, SD **`0.986 m`**"
      ],
      [
        "**P3: Malware 3-Action Risk**",
        "Binary + Abstain cost matrix",
        "`min(80p, 4(1-p), 3.0)`",
        "`0.03->Ignore`, `0.06->Review`, `0.85->Quar`"
      ],
      [
        "**P4: Diagonal LDA Plane**",
        "`Sigma^-1 (mu_1 - mu_0)`",
        "`w=[1, -2], b=-1`",
        "**`x_1 - 2x_2 - 1 = 0`**"
      ],
      [
        "**P5: Elliptical Fault Core**",
        "Conic form + point check",
        "`x_1^2/9 + x_2^2/4 = 1`",
        "Ellipse (`a=3,b=2`), `(3,2)` **`+36` Outside**"
      ],
      [
        "**P6: Multi-Class Softmax**",
        "Voronoi margin + Temp `T`",
        "`exp(g/T) / sum exp(g/T)`",
        "`P_A=0.537`, Margin `0.097`, **`A` unchanged at `T=2`**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Abstain Operating Interval",
      "definition": "Exact probability interval [p_low, p_high] where fixed Review cost lambda_r beats both extreme error risks.",
      "relevance": "Appears cleanly in Problem 3 (`[0.0375, 0.25]`)."
    },
    {
      "term": "Precision Pooling",
      "definition": "Adding prior inverse variance 1/sd_0^2 to N / sigma^2 before dividing mean numerator.",
      "relevance": "Fast mental route for Problem 2 Gaussian updates."
    },
    {
      "term": "Diagonal Precision Scaling",
      "definition": "Multiplying x_j differences directly by 1/var_j when Sigma is diagonal.",
      "relevance": "Simplifies Problem 4 matrix inversion instantly."
    },
    {
      "term": "Top-2 Ambiguity Window",
      "definition": "Small gap P_A - P_B highlighting multi-class boundary ties cleanly.",
      "relevance": "Diagnostics across multi-class softmax models."
    }
  ],
  "studioMode": "bayes_update",
  "formulas": [
    {
      "name": "3-Action Reject Interval Derivation (`Solved Cleanly for Problem 3`)",
      "equation": "Review (cost 3) beats Ignore (80p) iff  p > 3/80 = 3.75%   |   Review (cost 3) beats Quarantine (4(1-p)) iff  p < 1/4 = 25.0%",
      "note": "Hence **Human Review (`lambda_r = 3`)** strictly wins across exact posterior bracket **`3.75% < p < 25.0%`** (`catching p = 0.06!`)!"
    },
    {
      "name": "P4 Exact Equal-Covariance LDA Bias Shortcut",
      "equation": "b = -0.5 * (mu_1 + mu_0)^T Sigma^-1 (mu_1 - mu_0) + ln(P1/P0) = -0.5 * [6, 2] . [1, -2] + 0 = -0.5 * (6 - 4) = -1.0",
      "note": "Factored dot product `-0.5 (mu_1 + mu_0)^T w` computes `b` in `3` seconds with zero quadratic mistakes!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Solving Problem 3 (`Three-Way Risk Triage`) Without Memorizing Formulas",
      "title": "Plotting `3` Straight Lines Over `[0, 1]` to Find Every Cutoff Instantly",
      "detail": "Simply plot expected loss vs `p`: `Line 1 (Ignore) = 80p`, `Line 2 (Quarantine) = 4 - 4p`, `Line 3 (Review) = 3.0`. Finding lower envelope breaks gives `80p = 3 -> 3.75%` and `4 - 4p = 3 -> 25%` immediately—no cookbook memorization needed!",
      "outcome": "Visual lower-envelope method solves ANY multi-action Bayes cost problem effortlessly."
    },
    {
      "domain": "Validating Problem 4 (`x_1 - 2x_2 - 1 = 0`) Against Class Midpoint",
      "title": "Checking Midpoint `(mu_1 + mu_0)/2 = (3, 1)` on Equal-Prior Hyperplanes",
      "detail": "Whenever priors equal `0.5 / 0.5`, an LDA hyperplane MUST pass cleanly right through the midpoint `(mu_1 + mu_0)/2 = ([1,2]+[5,0])/2 = (3, 1)`! Plug `(3, 1)` into **`x_1 - 2x_2 - 1`**: `3 - 2(1) - 1 = 0.000` -> instant arithmetic confirmation!",
      "outcome": "Zero-effort midpoint check guarantees algebraic accuracy on exams."
    }
  ],
  "pitfalls": [
    "Adding standard deviations `sd_0 + sd_data` or variances directly in **Problem 2** (`MUST invert to precisions 1/var first!`).",
    "Evaluating `x_1^2/9 + x_2^2/4 = 1` in **Problem 5** and claiming `a = 9, b = 4` (`forgot square roots -> a = 3, b = 2!`).",
    "Dividing by `T = 2` directly on probabilities `P` instead of raw logits `g` in **Problem 6**!"
  ],
  "bestPractices": [
    "Check **LDA Midpoint `(mu_1 + mu_0)/2`** on equal-prior problems (`must give g = 0`!).",
    "Sketch lower risk lines on `p in [0, 1]` whenever solving 3-action Reject/Abstain tables.",
    "Execute `practice_bayesian_surfaces_lab.py` to check all 6 exact numerical outputs side by side!"
  ],
  "hintPrompt": "Quick sanity test on **Problem 4** (`mu_0 = [1, 2]`, `mu_1 = [5, 0]`, equal priors `0.5/0.5`): if your calculated hyperplane gives **`g(3, 1) = +4` instead of `0`**, what immediate property proves an arithmetic slip occurred?",
  "diagnosticQuestions": [
    {
      "id": "bs11_q1",
      "scenario": "In Practice Problem 3 (L_Miss=80, L_FP=4, Reject=3), for what exact posterior probability range [p_low, p_high] does Human Review (Reject) win?",
      "options": [
        {
          "label": "A",
          "text": "0.0375 < p < 0.2500 (since Review=3 beats 80p above 3.75% and beats 4(1-p) below 25%)"
        },
        {
          "label": "B",
          "text": "0.40 < p < 0.60 always"
        },
        {
          "label": "C",
          "text": "p < 0.01 only"
        },
        {
          "label": "D",
          "text": "Review never beats Quarantine when FP = 4"
        }
      ],
      "correct": "A",
      "explanation": "Solving 80p > 3 yields p > 0.0375, and 4(1 - p) > 3 yields p < 0.25."
    },
    {
      "id": "bs11_q2",
      "scenario": "In Practice Problem 2 (Lidar prior SD=6.0, noise SD=3.0, N=9 readings averaging 47.0 m, prior mean 40.0 m), why is posterior mean 46.81 m so much closer to 47.0 m than 40.0 m?",
      "options": [
        {
          "label": "A",
          "text": "Because sensor precision N/sigma^2 = 9/9 = 1.00 overwhelms prior precision 1/36 = 0.0278 by a 36-to-1 ratio"
        },
        {
          "label": "B",
          "text": "Because Bayesian models always average evenly 50/50"
        },
        {
          "label": "C",
          "text": "Because 40.0 m sits outside positive integers"
        },
        {
          "label": "D",
          "text": "Because standard deviations add directly"
        }
      ],
      "correct": "A",
      "explanation": "The 9 observations contribute weight 1.00 while the diffuse SD=6 prior holds only weight 0.0278, pulling posterior cleanly toward data."
    }
  ],
  "teacherNote": "All **6 Practice Problems (`P1–P6`)** are verified numerically cleanly inside `Topic 11 Lab` (`practice_bayesian_surfaces_lab.py`)—have students trace each manually first, then run the lab script to check every digit before launching **Topic 12 (`130-Q Master Assessment`)**!"
};

export default function Topic11() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="practice_bayesian_surfaces_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
