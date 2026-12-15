import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic15_files/model_bias_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import { questions } from "./topic15_files/topic15_questions.js";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Model bias",
  "badgeCategory": "Algorithmic Amplification • Inductive Bias, Majority Dominance, Optimization Skew & Mitigation",
  "heroSummary": "Even trained on clean balanced datasets, **Model Bias** arises from **Inductive & Optimization Choices**: unweighted loss minimizing global error cleanly ignores 5% minorities, unscaled distances favor loud columns, regularization shrinks small-group effects toward global means, and rigid single cutoffs penalize uncalibrated subgroup tails!",
  "kpis": [
    {
      "label": "Mechanism #1",
      "value": "Majority Loss Sweep",
      "sub": "90% majority steers gradient"
    },
    {
      "label": "Mechanism #2",
      "value": "Shrinkage / Depth Cap",
      "sub": "Regularization ignores rare traits"
    },
    {
      "label": "Mechanism #3",
      "value": "Global Cutoff Tau",
      "sub": "Single threshold hurts shifts"
    },
    {
      "label": "Mitigation Trio",
      "value": "Pre / In / Post-Proc",
      "sub": "Reweight, Constrain, Calibrate"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Separates Model Bias From Upstream Dataset Bias?",
      "body": "Even with balanced data, algorithms inject distinct bias cleanly: **Loss Function Dominance** (`global accuracy rewards favoring the 90% group`), **Regularization Shrinkage** (`L2 / shallow max_depth drops small-group specific rules`), **Amplification** (`converting 60/40 historical preference into 100/0 confident stereotype`), and **Single Global Thresholds**.",
      "bulletPoints": [
        "Pre-Processing: sample weights, drop verified proxies, balanced sampling",
        "In-Processing: fairness-constrained optimization & group regularization balance",
        "Post-Processing: group-calibrated probability cutoffs matching Equal Opportunity"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Optimizers Amplify Subtle Skew (`60/40 -> 98/2 Stereotyping`)",
      "body": "Suppose women historically comprised 58% of kitchen-item photos and men 58% of sports photos. A greedy classifier maximizing likelihood discovers using scene background pushes confidence sharply (`outputting 92% stereotype`), exaggerating reality (`Bias Amplification`)!",
      "bulletPoints": [
        "Shallow trees (`max_depth=3`) only fit the dominant majority population curve",
        "Uncalibrated minority probability compression makes fixed `0.50` miss real positives",
        "L2 penalty shrinks rare group indicators vastly more than abundant ones"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Pre-, In-, and Post-Processing Mitigate Model Bias Safely",
      "body": "Compare candidate models cleanly on **Accuracy + Subgroup Disparity Pareto Curve**: adjust `sample_weight` / drop correlated proxies (`Pre`), tune decoupled or fairness-penalized objectives (`In`), or solve Equal Opportunity subgroup thresholds (`Post`)."
    },
    {
      "tag": "WHEN",
      "heading": "When Decoupled Models or Human Tiers Outperform Forced Global Fits",
      "body": "If different populations follow fundamentally distinct physiological/behavioral relationships (`e.g. pediatric vs geriatric dosing`), fitting separate domain-appropriate models avoids crushing minority signals under majority parameters."
    }
  ],
  "metaphors": [
    {
      "title": "Tailor Making One Average Size Suit for a 90% Giants + 10% Children Team",
      "text": "Minimizing total fabric mismatch fits giants beautifully while tailoring hopelessly baggy outfits for every child (`Majority Loss Dominance`)—even though both groups were cleanly labeled!"
    },
    {
      "title": "Amplifying 55/45 Whisper Into 100/0 Megaphone",
      "text": "Greedy classification turns slight dataset preferences into rigid deterministic stereotypes unless checked."
    }
  ],
  "comparisonTable": {
    "title": "Three Intervention Stages for Mitigating Model Bias",
    "headers": [
      "Stage",
      "Techniques",
      "Trade-Offs"
    ],
    "rows": [
      [
        "Pre-Processing",
        "Reweighting (`w_g`), Drop Verified Proxy Columns, Balanced Mini-batches",
        "Model-agnostic; keeps standard sklearn/XGBoost pipelines intact"
      ],
      [
        "In-Processing",
        "Fairness Regularization Penalty (`+ λ * |ΔTPR|`), Exponentiated Gradient",
        "Directly optimizes Fairness-Accuracy Pareto frontier cleanly"
      ],
      [
        "Post-Processing",
        "Subgroup Threshold Tuning (`tau_A, tau_B`), Subgroup Platt Calibration",
        "Fast repair on existing scores; verify policy permits group-aware cutoffs"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bias Amplification",
      "definition": "Model predicting subgroup correlations significantly more strongly than their genuine empirical base frequency.",
      "relevance": "Detects stereotype hardening."
    },
    {
      "term": "Majority Loss Dominance",
      "definition": "Standard unweighted loss `sum(L_i)/N` sacrificing error on 5% minorities cleanly to shave 1% off 95% majority.",
      "relevance": "Calls for subgroup loss tracking."
    },
    {
      "term": "Algorithmic Inductive Bias",
      "definition": "Structural assumptions of a model family (`linear hyperplanes, shallow orthogonal splits`) shaping generalization.",
      "relevance": "Must match minority non-linearities too."
    },
    {
      "term": "Fairness-Accuracy Pareto Curve",
      "definition": "Frontier showing minimum possible utility trade-off needed to satisfy given Equal Opportunity/DI limits.",
      "relevance": "Often costs `<0.5%` global AUC!"
    }
  ],
  "studioMode": "bias",
  "formulas": [
    {
      "name": "Fairness-Constrained Objective (In-Processing)",
      "equation": "min_w  Empirical_Loss(y, f_w(X))  +  lambda * Disparity(Group A, Group B)",
      "note": "Directly trades tiny accuracy margins for large subgroup TPR/FPR parity gains."
    },
    {
      "name": "Subgroup Reweighted Empirical Risk",
      "equation": "Loss_fair = sum_i  (N / (2 * N_{group(i)})) * L(y_i, yhat_i)",
      "note": "Gives minority cohort gradients equal mathematical voice during training updates!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Multi-Region Fraud Gateway",
      "title": "Unweighted Gradient Boosting Over-Declined Small Rural Bank Cards",
      "detail": "Metro transactions composed 91% of training rows, so shared velocity rules treated legitimate rural travel bursts as fraud anomalies.",
      "outcome": "Subgroup sample weighting + region calibration cut rural false declines 48% at `< 0.2%` overall recall shift."
    },
    {
      "domain": "Medical Vision Triage",
      "title": "Shallow Depth Constraint Hurt Rare Atypical Presentation",
      "detail": "Increasing capacity slightly + minority-weighted cross-entropy recovered atypical subtype sensitivity (`0.58 -> 0.81`).",
      "outcome": "Balanced Equal Opportunity TPR cleanly across clinical subtypes."
    }
  ],
  "pitfalls": [
    "Assuming 'Balanced dataset + Standard Logistic Regression' automatically yields equal FPR/TPR.",
    "Applying extreme regularization / shallow max_depth without checking minority slice drops.",
    "Focusing strictly on Statistical Variance vs Bias (`classic bias-variance error`) while forgetting Social/Subgroup Model Bias!"
  ],
  "bestPractices": [
    "Inspect BOTH **Statistical Estimation Bias (`Underfitting`)** AND **Subgroup Fairness Disparity (`ΔTPR, ΔFPR`)**.",
    "Plot the **Fairness vs Accuracy Pareto Frontier**—frequently parity improves dramatically for < 1% AUC change (`Rashomon multiplicity set!`).",
    "Validate mitigated pipelines on sealed external test cohorts cleanly."
  ],
  "hintPrompt": "Notice in Topic 15's Fairness Studio below (`3. Fair Group Thresholds`) how threshold & weight balancing resolves Disparate Impact cleanly while retaining global predictive power!",
  "diagnosticQuestions": [
    {
      "id": "t15_d1",
      "scenario": "With Group A (90% of rows) and Group B (10% of rows) following slightly different optimal slopes, why does an unweighted linear/shallow-tree model fit Group A beautifully while failing Group B?",
      "options": [
        {
          "label": "A",
          "text": "Unweighted gradient descent & split criteria optimize 90% over Group A rows (`Majority Loss Dominance`)"
        },
        {
          "label": "B",
          "text": "Trees delete minority groups automatically"
        },
        {
          "label": "C",
          "text": "StandardScaler converts Group B to zeros"
        },
        {
          "label": "D",
          "text": "Cross-validation drops rows under 10%"
        }
      ],
      "correct": "A",
      "explanation": "Minimizing average empirical error across 10x unbalanced cohorts tailors boundaries strictly for the majority distribution."
    },
    {
      "id": "t15_d2",
      "scenario": "When a balanced model outputs 95% `'Group A'` on ambiguous cases that occurred 58/42 in raw clean training data, what phenomenon occurred?",
      "options": [
        {
          "label": "A",
          "text": "Model Bias Amplification (`hardening slight empirical asymmetry into near-deterministic stereotyping`)"
        },
        {
          "label": "B",
          "text": "K-Fold leakage"
        },
        {
          "label": "C",
          "text": "Missing value inflation"
        },
        {
          "label": "D",
          "text": "Negative Variance overflow"
        }
      ],
      "correct": "A",
      "explanation": "Greedy discriminative margins amplify noisy majority correlation ratios into extreme binary confidence."
    }
  ],
  "labFileName": "model_bias_lab.py",
  "teacherNote": "Distinguish cleanly between Dataset Bias (`skewed collection/labels`) and Model Bias (`optimizers favoring majority loss curves & amplifying proxies`), then evaluate Pre/In/Post-processing Pareto remedies cleanly!"
};

export default function Topic15() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
