import React from "react";
import ValidationTopicShell from "../../validation/ValidationTopicShell";
import labCode from "./topic6_files/advantages_of_cross_validation_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import { questions } from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Advantages of cross-validation",
  "badgeCategory": "Strengths & Payoffs • Sample Efficiency, Stability & Fair Model Selection",
  "heroSummary": "Cross-Validation delivers four game-changing scientific benefits over single holdout splits: 100% Out-Of-Fold data efficiency on limited samples, dramatically lower hyperparameter selection variance, transparent Mean ± Std uncertainty bounds, and clean OOF diagnostics for error analysis and ensembling.",
  "kpis": [
    {
      "label": "Data Efficiency",
      "value": "100% Utilized",
      "sub": "No lost training/val rows"
    },
    {
      "label": "Estimate Variance",
      "value": "Cut ~Sqrt(K)x",
      "sub": "Eliminates split seed luck"
    },
    {
      "label": "Reliability Check",
      "value": "Fold Mean ± Std",
      "sub": "Exposes erratic behavior"
    },
    {
      "label": "Error Analysis",
      "value": "Full OOF Table",
      "sub": "Inspect every row cleanly"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Cross-Validation Scientifically Superior to One Split?",
      "body": "When labeled samples are scarce (`100–5,000` rows), losing 20%–30% forever inside a fixed validation corner both starves training weights AND leaves tuning dependent on one arbitrary random slice. CV uses EVERY non-test example for BOTH training (`K-1` rounds) and clean unseen testing (`1` round)."
    },
    {
      "heading": "Why Does CV Cut Hyperparameter Selection Volatility So Sharp?",
      "body": "Single holdouts frequently exhibit `±4%–7%` score swings across seeds—making shallow vs deep trees swap rankings randomly! Averaging across K disjoint validation rounds cancels boundary noise cleanly and gives crisp `Std` uncertainty intervals."
    },
    {
      "heading": "How Do Out-Of-Fold Predictions Unlock Error Analysis & Calibration?",
      "body": "`cross_val_predict` emits a genuine unseen prediction for **100% of rows**. Data scientists immediately inspect the hardest globally misclassified examples, calibrate thresholds across maximum sample coverage, and build zero-leak stacking ensembles!"
    },
    {
      "heading": "When Do CV's Advantages Shine Brightest?",
      "body": "Small-to-medium clinical, credit, fraud, and educational datasets (`N < 50,000`), high-stakes model selection comparisons (`Logistic vs RF vs XGBoost`), imbalanced targets (`StratifiedKFold`), and automated `GridSearchCV` pipelines."
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Five-Lab Replication vs One Anecdote",
      "text": "Publishing 1 small clinical trial on 40 patients can swing wildly; averaging across 5 rotating cohorts immediately proves whether a cure genuinely holds!"
    },
    {
      "icon": "🔋",
      "title": "Zero Wasted Labeled Fuel",
      "text": "Expensive medical labels (`Rs 500/scan`) shouldn't sit idle in a permanent validation drawer—CV puts 100% of them to work!"
    },
    {
      "icon": "🔎",
      "title": "Full-Dataset X-Ray via OOF",
      "text": "Normally you can inspect error patterns only on 20% val; OOF predictions let you audit unseen errors on 100% of your pool!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Capability",
      "Single 80/20 Holdout",
      "5-Fold Cross-Validation"
    ],
    "rows": [
      [
        "Percentage of non-test pool audited out-of-sample",
        "Only 20%",
        "100% (every sample tested once!)"
      ],
      [
        "Sensitivity to random split seed luck",
        "High (swings +/-5%+ on N<300)",
        "Low (`averaged over 5 disjoint folds`)"
      ],
      [
        "Quantifies fold stability / outlier sensitivity?",
        "Zero spread metric (`single scalar`)",
        "Yes (`Mean ± Std` reveals erratic folds)"
      ],
      [
        "Produces full OOF probability table for stacking?",
        "Only 20% rows covered",
        "Full 100% OOF meta-features safely!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Variance Reduction via Fold Averaging",
      "definition": "Aggregating K out-of-fold validation scores reduces random boundary sampling fluctuation cleanly.",
      "relevance": "Prevents random seed luck from deciding winning architectures."
    },
    {
      "term": "Sample Efficiency",
      "definition": "Using nearly 80%–90% (`(K-1)/K`) of non-test rows inside every training step while auditing 100% across rounds.",
      "relevance": "Crucial whenever collecting labels is slow or costly."
    },
    {
      "term": "Out-Of-Fold Stacking Matrix",
      "definition": "Column-concatenated OOF probabilities from diverse Level-1 models forming leak-free inputs for Level-2 combiners.",
      "relevance": "Standard architecture behind competitive ML ensembles."
    },
    {
      "term": "Generalization Stability Profile",
      "definition": "Inspecting min, max, mean, and std across K folds rather than trusting a single point score.",
      "relevance": "Detects localized sub-population weakness cleanly."
    }
  ],
  "studioMode": "kfold",
  "formulas": [
    {
      "name": "Reduced Error-Bar Intuition",
      "equation": "Std(CV_Mean) < Std(Single_Holdout)   (empirical stability across splits)",
      "notes": "Averaging rotating splits narrows evaluation jitter vs single fixed draws."
    },
    {
      "name": "Effective Training Utilization",
      "equation": "Train_Fraction_Per_Fold = (K - 1) / K   ->   80% (K=5) or 90% (K=10)",
      "notes": "Vs fixed 60%–70% holdout leaving 30%–40% unused during training fits."
    },
    {
      "name": "Paired Fold Statistical Significance (`t-stat`)",
      "equation": "t = mean(Diff_k) / ( std(Diff_k) / sqrt(K) )   where Diff_k = Score_A(k) - Score_B(k)",
      "notes": "Shared K-Fold partitions permit paired comparison tests between Model A and Model B!"
    },
    {
      "name": "Full-Pool Error Audit Count",
      "equation": "Audited_Rows = N_pool   (Sum_{k=1..K} |Fold_k| = N_pool)",
      "notes": "100% of samples gain unbiased out-of-sample error residuals!"
    }
  ],
  "caseStudies": [
    {
      "location": "Siliguri Hospital Oncology Lab (`N=180`)",
      "title": "Maximized Rare Biopsy Labels via 10-Fold Stratified CV",
      "detail": "Each biopsy cost lab assays; 10-Fold trained on 90% (162 cases) per pass while verifying unseen recall across ALL 180 patients rather than just 36!"
    },
    {
      "location": "Bengaluru Fintech Competition Model",
      "title": "Paired Fold Comparison Separated Real Gain From Noise",
      "detail": "Random Forest beat Logistic Regression on ALL 5 identical folds cleanly (`+3.1% ± 0.4%`), proving statistically real improvement."
    },
    {
      "location": "Pune Automated Grading System",
      "title": "100% OOF Confusion Matrix Caught Handwriting Bias",
      "detail": "Auditing all 1,200 OOF wrong answers revealed blurry cursive scans clustered cleanly inside one scanner batch—impossible to spot on a 150-row test corner."
    },
    {
      "location": "Logistics Fleet Stacking",
      "title": "Zero-Leak Ensemble Blending via Out-Of-Fold Outputs",
      "detail": "Combining Tree + Linear OOF probabilities lifted ETA accuracy by +2.4% while keeping `X_test` untouched."
    }
  ],
  "pitfalls": [
    "Thinking K-Fold averaging cancels compute costs—remember advantages trade `K`-times compute!",
    "Reporting only mean CV without inspecting standard deviation (`Std = ±11%` hides critical instability).",
    "Forgetting that `Repeated` CV paired t-tests must apply variance correction (`Nadeau-Bengio`) because folds overlap.",
    "Assuming CV automatically eliminates column leakage (`future targets still corrupt every fold`)."
  ],
  "bestPractices": [
    "Reuse identical deterministic fold splits (`StratifiedKFold(5, shuffle=True, random_state=42)`) across candidate models for crisp paired comparison.",
    "Collect `cross_val_predict(..., method='predict_proba')` on the training pool to inspect error cases & calibrate probability cutoffs safely.",
    "Print `Mean ± Std` alongside `Min/Max` fold score on every benchmark table.",
    "Confirm final chosen configuration strictly once on locked `X_test`."
  ],
  "hintPrompt": "Inside the simulator below, switch `3-Fold` -> `5-Fold` -> `10-Fold` and notice how Fold Train Share increases from 67% -> 80% -> 90% while Mean ± Std locks cleanly across ALL folds!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "With only `N = 250` expensive medical diagnostic scans, why does `10-Fold Stratified CV` heavily outperform a single `60 / 20 / 20` split?",
      "options": [
        {
          "label": "A",
          "text": "Each fold trains on 90% (`225 scans`) instead of 60% (`150 scans`), AND all 250 scans get tested cleanly out-of-sample with Std error bounds!"
        },
        {
          "label": "B",
          "text": "Because 10-Fold CV invents 2,500 synthetic scans automatically."
        },
        {
          "label": "C",
          "text": "Because 60/20/20 only works for deep neural networks with GPU support."
        },
        {
          "label": "D",
          "text": "Because 10-Fold CV eliminates the need to drop patient ID leaks."
        }
      ],
      "correct": "A",
      "explanation": "CV extracts dramatically higher training density (`90% vs 60%`) and eliminates single-50-row split noise."
    },
    {
      "id": 2,
      "scenario": "How do K-Fold Out-Of-Fold (`OOF`) outputs prevent leakage when building a Level-2 Stacking Meta-Learner?",
      "options": [
        {
          "label": "A",
          "text": "Every row's Level-1 feature prediction came from a model trained strictly WITHOUT that row—so the Meta-Learner cannot reward base-model memorization!"
        },
        {
          "label": "B",
          "text": "Because OOF strips labels `y` permanently during stacking."
        },
        {
          "label": "C",
          "text": "Because OOF fits weights strictly on `X_test`."
        },
        {
          "label": "D",
          "text": "Because OOF drops missing values automatically."
        }
      ],
      "correct": "A",
      "explanation": "Out-of-fold predictions measure real out-of-sample skill of each base estimator rather than overfitting confidence."
    }
  ],
  "labFileName": "advantages_of_cross_validation_lab.py",
  "teacherNote": "Cross-Validation turns scarce data from a frustrating gamble into repeatable science—you train stronger folds, test 100% of rows cleanly, AND spot fold-to-fold wobble before users ever see it!"
};

export default function Topic6() {
  return (
    <ValidationTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
