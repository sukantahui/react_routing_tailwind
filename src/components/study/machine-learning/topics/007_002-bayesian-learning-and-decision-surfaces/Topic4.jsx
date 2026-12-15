import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic4_files/bayesian_decision_risk_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const topicData = {
  "topicIndex": 4,
  "title": "Bayesian decision concept",
  "badgeCategory": "Minimum Expected Risk • Asymmetric Loss Matrices, Reject Option & Bayes Error",
  "heroSummary": "**Bayesian Decision Theory** connects probabilistic inference cleanly to optimal real-world **actions `alpha_i`**: rather than blindly thresholding at `P = 0.50`, pick whichever action **minimizes Expected Posterior Loss `R(alpha_i | x)`**—defining the gold-standard **Bayes Optimal Classifier** & **Irreducible Bayes Error Rate**!",
  "kpis": [
    {
      "label": "Core Rule",
      "value": "argmin_i R(a_i | x)",
      "sub": "Minimize posterior expected risk"
    },
    {
      "label": "Binary Cost Cutoff",
      "value": "L_FP / (L_FP + L_FN)",
      "sub": "Shifts away from 0.50 on cost skew!"
    },
    {
      "label": "0-1 Symmetric Loss",
      "value": "argmax_k P(C_k | x)",
      "sub": "MAP class maximizes expected accuracy"
    },
    {
      "label": "Theoretical Floor",
      "value": "Bayes Error R*",
      "sub": "Minimum error across ANY classifier"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Separating Inference (`What Is True?`) From Action (`What Should I Do?`)",
      "body": "Prediction is only half the pipeline: choosing an action **`alpha_i`** (`Approve Loan`, `Biopsy`, `Abstain`) when true state is **`omega_j`** incurs cost **`L(alpha_i, omega_j)`**. Bayesian Decision Theory minimizes **Conditional Expected Risk**: **`R(alpha_i | x) = sum_j L(alpha_i, omega_j) * P(omega_j | x)`**!",
      "bulletPoints": [
        "Inference computes **true calibrated probabilities `P(omega_j | x)`** cleanly once (`domain costs untouched`).",
        "Decision layer swaps **cost matrix `L`** independently (`e.g., changing cancer surgery threshold without retraining neural weights!`).",
        "Supports extra **Reject / Abstain action `alpha_R`** costing `lambda_r < lambda_error`!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Threshold = 0.50 Causes Disasters Under Asymmetric Costs",
      "body": "Under `0-1` equal error loss (`L_FP = L_FN = 1`), picking the higher posterior `P(C_1 | x) > 0.50` is mathematically optimal. Yet in medicine (`missing a fatal tumor L_FN = 100 vs extra blood draw L_FP = 1`), thresholding at `0.50` kills patients whose cancer probability sat at **`25%`**! Minimizing Risk drops the optimal biopsy threshold cleanly down to **`1 / 101 = 0.99%`**!",
      "bulletPoints": [
        "**Binary Risk Cutoff Formula**: Pick `C_1` whenever **`P(C_1 | x) > (L_01 - L_11) / [(L_01 - L_11) + (L_10 - L_00)]`** (`= L_FP / (L_FP + L_FN)` when true calls cost `0`).",
        "Notice: **Unweighted logistic regression + optimal cost threshold** cleanly beats hacked sample weights with broken `0.5` cutoff!",
        "In fraud detection (`L_FP = $2 call vs L_FN = $500 theft`), decision threshold drops below `1%` cleanly."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Bayes Error Rate & Reject/Abstain Optimal Rules",
      "body": "Whenever overlapping classes share density (`p(x|C_0) > 0` AND `p(x|C_1) > 0`), **even an omniscient infinite-data Oracle** suffers unavoidable errors inside overlapping tails: **`P(error | x) = min(P(C_0 | x), P(C_1 | x))`**, integrating across `x` into the **Bayes Error Rate `R*`** (`absolute theoretical floor!`). Adding a **Reject Option `alpha_R`** with penalty `lambda_r in (0, 0.5)` abstains whenever **`max_k P(C_k | x) < 1 - lambda_r`**!",
      "bulletPoints": [
        "High Bayes Error (`e.g. R* = 18%`) means **features `x` lack signal**, NOT weak optimizer or model architecture!",
        "**Reject Option (`lambda_r = 0.2`)** routes any fuzzy `45%-55%` edge query cleanly to human review.",
        "With **`K` classes**, under `0-1` loss, optimal classifier strictly evaluates **`argmax_k [ P(x | C_k) * P(C_k) ]`**."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Applying Decision Theory Across Balanced, Cost-Sensitive & Safety Systems",
      "body": "Use **`argmax P(C_k | x)`** directly when false positives & false negatives carry equal harm and class posteriors are cleanly calibrated. Use **explicit Expected Risk `argmin R(a | x)`** everywhere financial, clinical, credit, or safety consequences differ sharply—and never throw away probability outputs for bare `0/1` class labels!",
      "bulletPoints": [
        "Ensure **Calibration (`Brier / Reliability Curve`)** BEFORE applying analytical `L_FP / (L_FP + L_FN)` cutoffs (`SVM scores need Platt / RVM Bayes first!`).",
        "Never confuse **Bayes Optimal Classifier (`using true data distributions`)** with **Bayes Optimal Model Averaging**.",
        "Remember: only **adding better sensors/features** can ever lower the irreducible **Bayes Error Rate `R*`**!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Fire Alarm Engineering (`Tiny False-Alarm Cost vs Catastrophic Burn Loss`)",
      "text": "You do NOT wait until smoke detector posterior says **`> 50%` certainty your house is burning (`0.50` cutoff!)** before calling the fire department! Because a false-alarm truck visit (`$500`) is dwarfed by burning the building (`$500,000`), optimal Bayesian risk triggers an alarm cleanly at **`~0.1%` posterior smoke probability**!"
    },
    {
      "title": "Traffic Yellow Light Abstain Zone (`Reject Option`)",
      "text": "Instead of gambling blindly near `50/50` blurred X-rays, **Reject Threshold `1 - lambda_r`** creates a clean **Human-Review Corridor** across ambiguous zones while letting high-confidence decisions zip through autonomously!"
    }
  ],
  "comparisonTable": {
    "title": "Optimal Bayesian Decision Rules Across Loss Scenarios",
    "headers": [
      "Loss / Cost Scenario",
      "Loss Matrix Assumption",
      "Exact Optimal Decision Rule",
      "Decision Threshold Behavior"
    ],
    "rows": [
      [
        "**Symmetric `0-1` Error**",
        "`L_FP = L_FN = 1, L_correct = 0`",
        "Pick `C_1` iff **`P(C_1 | x) > 0.50`**",
        "Neutral halfway split at equal posteriors"
      ],
      [
        "**Severe False Neg (`Cancer`)**",
        "`L_FN = 20, L_FP = 1`",
        "Pick `C_1` iff **`P(C_1 | x) > 1/21 = 4.76%`**",
        "Aggressive early alert catching low-prob positives"
      ],
      [
        "**Severe False Pos (`VIP Spam`)**",
        "`L_FP = 9, L_FN = 1`",
        "Pick `C_1` iff **`P(C_1 | x) > 9/10 = 90.0%`**",
        "Conservative block demanding overwhelming evidence"
      ],
      [
        "**Reject / Abstain Option**",
        "Classify error `1`, Reject cost `lambda_r < 0.5`",
        "Reject iff **`max_k P(C_k | x) < 1 - lambda_r`**",
        "Pauses near `0.5` boundary (`e.g. [0.2, 0.8]` if `lambda_r = 0.2`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Conditional Expected Risk R(a_i | x)",
      "definition": "Expected cost sum_j L(a_i, omega_j) P(omega_j | x) incurred by taking action a_i at observation x.",
      "relevance": "Bayes decision rule strictly picks action minimizing R(a_i | x)."
    },
    {
      "term": "Loss Matrix L(a_i, omega_j)",
      "definition": "Square or rectangular cost table assigning exact penalty when choosing action a_i while true state is omega_j.",
      "relevance": "Separates business stakes cleanly from learned probabilities."
    },
    {
      "term": "Bayes Optimal Classifier",
      "definition": "Theoretical classifier achieving lowest possible error/risk given true underlying class distributions.",
      "relevance": "Sets upper ceiling on achievable performance."
    },
    {
      "term": "Bayes Error Rate (R*)",
      "definition": "Irreducible minimum expected classification error integral min_k (1 - P(C_k | x)) p(x) dx caused by feature overlap.",
      "relevance": "Signals when no clever algorithm can improve without new features."
    },
    {
      "term": "Reject / Abstain Option",
      "definition": "Allowing a classifier to defer ambiguous queries with max posterior < 1 - lambda_r to human or fallback check.",
      "relevance": "Cuts real error dramatically at modest manual workload."
    },
    {
      "term": "Decision Threshold tau*",
      "definition": "Exact posterior probability cutoff P(C_1 | x) = L_FP / (L_FP + L_FN) dividing optimal actions.",
      "relevance": "Directly links cost asymmetry to ROC operating point."
    }
  ],
  "studioMode": "decision_risk",
  "formulas": [
    {
      "name": "General Conditional Expected Risk (`Minimize Over All Actions alpha_i`)",
      "equation": "R(alpha_i | x) = sum_{j=1}^K L(alpha_i, omega_j) * P(omega_j | x)   ==>   alpha*(x) = argmin_i R(alpha_i | x)",
      "note": "Valid for binary, `K`-class, regression (`quadratic L` -> Mean!), and Abstain (`K + 1` actions) problems identically!"
    },
    {
      "name": "Binary Asymmetric Threshold (`Zero True-Decision Loss`) & Bayes Error Rate",
      "equation": "Choose C_1 iff  P(C_1 | x) > L_FP / (L_FP + L_FN)   |   Bayes Error R* = integral min(P(C_0|x), P(C_1|x)) p(x) dx",
      "note": "When `L_FP = 1, L_FN = 9`, threshold = `0.10`. Even Bayes Optimal suffers `R* > 0` wherever class Gaussians overlap!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Hospital Sepsis Triage (`Asymmetric Decision Boundary`)",
      "title": "Evaluating `Treat` vs `Discharge` at `P(Sepsis | vitals) = 0.12`",
      "detail": "Suppose a well-calibrated sepsis posterior says `P(Sepsis | x) = 0.12` (`88%` healthy!). Naive `0.50` accuracy discharges the patient! With `L(Discharge, Sepsis) = 1000` (`fatal risk`) vs `L(Antibiotics, Healthy) = 25` (`harmless IV`), `R(Treat) = 25 * 0.88 = 22.0` vs `R(Discharge) = 1000 * 0.12 = 120.0`—**Bayesian Decision Theory commands `Treat` (`5.5x` lower expected risk!)**.",
      "outcome": "Proves mathematically why accuracy != expected real-world utility."
    },
    {
      "domain": "Cheque OCR Reading (`Reject Option Corridor`)",
      "title": "Saving `99.9%` Automation Accuracy via `lambda_r = 0.15` Human Deferral",
      "detail": "Bank digit classifier pays `cost = 1.0` for wrong cheque numbers (`$100 dispute`) vs `0.15` for flagging a human clerk. Abstaining strictly when `max_k P(C_k | x) < 0.85` deflects only blurry `'3 vs 8'` digits while clearing `96%` of clean cheques with `< 0.1%` error!",
      "outcome": "Optimal Reject Rule quantifies exact automation-vs-human SLA balance."
    }
  ],
  "pitfalls": [
    "Using **`L_FP / (L_FP + L_FN)` threshold on UNCALIBRATED classifier scores** (`like raw unscaled SVM margins or uncalibrated RF trees`—you must calibrate `P(C_1 | x)` first!).",
    "Assuming **Bayes Error Rate `R* = 0`** on noisy tasks (`trying deeper models endlessly to reach 100% test accuracy only memorizes aleatoric noise!`).",
    "Hardcoding **oversampled training weights** and still using `0.5` blindly instead of keeping true calibrated probabilities + cost threshold."
  ],
  "bestPractices": [
    "Keep model training **pure (`predict calibrated P(y | x)`)** and tune business thresholds separately via cost matrix `L`.",
    "Estimate **Bayes Error Floor `R*`** via human expert consensus or 1-NN bound before chasing unrealistic accuracy.",
    "Add a **Reject Corridor** (`1 - lambda_r`) cleanly wherever manual review costs less than bad automation."
  ],
  "hintPrompt": "A fraud model outputs **`P(Fraud | tx) = 0.08` (`92%` legitimate!)**. Blocking a legit card costs **`$15`** (`annoyed customer`), whereas letting fraud pass costs **`$400`**. Compute **`R(Block | tx)` vs `R(Allow | tx)`**—should the bank block or allow?",
  "diagnosticQuestions": [
    {
      "id": "bs4_q1",
      "scenario": "With zero cost for correct calls, L(False Positive) = $10, and L(False Negative) = $90, at what exact posterior threshold P(C_1 | x) should you classify C_1?",
      "options": [
        {
          "label": "A",
          "text": "0.50 (standard accuracy split)"
        },
        {
          "label": "B",
          "text": "10 / (10 + 90) = 0.10"
        },
        {
          "label": "C",
          "text": "90 / (10 + 90) = 0.90"
        },
        {
          "label": "D",
          "text": "0.01"
        }
      ],
      "correct": "B",
      "explanation": "Trigger C_1 when R(C_1 | x) = L_FP * (1 - p) < R(C_0 | x) = L_FN * p, solving cleanly to p > L_FP / (L_FP + L_FN) = 0.10."
    },
    {
      "id": "bs4_q2",
      "scenario": "If you add a Reject option costing lambda_r = 0.25 (while misclassifications cost 1.0), when should a 3-class classifier abstain?",
      "options": [
        {
          "label": "A",
          "text": "Whenever the winning class posterior max_k P(C_k | x) < 1 - 0.25 = 0.75"
        },
        {
          "label": "B",
          "text": "Whenever max_k P(C_k | x) > 0.75"
        },
        {
          "label": "C",
          "text": "Only when all three priors equal 1/3"
        },
        {
          "label": "D",
          "text": "Abstaining is never optimal below 0.50"
        }
      ],
      "correct": "A",
      "explanation": "Expected classification error is 1 - max_k P(C_k | x); rejecting saves cost whenever 1 - max P > lambda_r, i.e. max P < 1 - lambda_r."
    }
  ],
  "teacherNote": "Show BOTH **Asymmetric Threshold Cost Reduction (`Treat @ p=0.12`)** AND verify numerically by Monte-Carlo sampling on overlapping 1D Gaussians that **NO threshold can beat the Bayes Optimal Risk `R*`** inside `Topic 4 Lab`!"
};

export default function Topic4() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="bayesian_decision_risk_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
