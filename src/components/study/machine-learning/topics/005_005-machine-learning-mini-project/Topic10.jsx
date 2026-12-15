import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic10_files/model_evaluation_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import { questions } from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Model evaluation",
  "badgeCategory": "Stage 11 • Single-Shot Sealed X_test Certification, Multi-Metric Slices & Residual Tails",
  "heroSummary": "Model Evaluation executes **strictly ONCE** on **Sealed `X_test`** post-refit, reporting a **Holistic Scorecard (`Primary Domain Metric, Cost Utility, Calibration Brier/Log-Loss, Subgroup Parity DI/TPR, & Latency`)** alongside a baseline comparison—never bare Accuracy!",
  "kpis": [
    {
      "label": "Cardinal Rule",
      "value": "Score Test ONCE",
      "sub": "Zero post-test re-tuning"
    },
    {
      "label": "Classification",
      "value": "PR-AUC + F_beta + Brier",
      "sub": "Plus Expected Profit!"
    },
    {
      "label": "Regression",
      "value": "MAE + RMSE + MdAPE",
      "sub": "Strictly in raw domain units"
    },
    {
      "label": "Equity Slice",
      "value": "Subgroup Matrix",
      "sub": "Spot hidden local crashes!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Comprises a Complete Production-Grade Final Evaluation Report?",
      "body": "Replace single-line `print('Acc:', score)` with a **5-Part Evaluation Audit**: 1) Sealed Test vs Baseline vs CV Parity (`within 1–2 SE?`); 2) Primary Business Metric (`Net Rupee Profit, F2, WAPE, MdAPE`); 3) Probability Calibration (`Brier / Reliability bins`); 4) Subgroup Slice Parity (`DI >= 0.80, ΔTPR`); 5) Top-10 Worst Residual Audit!",
      "bulletPoints": [
        "Verify Test score lands closely inside expected `CV ± 2 SE` confidence interval",
        "Expose Confusion Matrix FP/FN rupee costs directly at selected cutoff `tau*`",
        "Measure inference latency (ms/row) over single-row & batch loads"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Single Global Scores (`Accuracy = 91%` or `R² = 0.88`) Hide Broken Systems",
      "body": "Global accuracy ignores minority collapse cleanly (`99% negative dummy trap`); global AUC hides wild miscalibration (`Log-Loss explosion`); global R² can look shiny solely from one massive mansion tail while typical mid-tier flats suffer `±25%` error!",
      "bulletPoints": [
        "Check `Calibration` whenever continuous risk probabilities guide threshold budgets",
        "Always inspect subgroup accuracy across rural/metro, age, & device segments",
        "Comparing Test against CV confirms zero subtle data leakage slipped past audits"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Final Single-Shot Test Audit Executes Deterministically",
      "body": "Run frozen champion `predict_proba` (or `expm1`) cleanly ONCE across sealed `X_test` -> Compute `Net Profit / MAE / MdAPE / Brier` alongside Dummy/Rule baselines -> Print Subgroup Breakdown & Worst-5 Errors -> Freeze findings into Final Report!"
    },
    {
      "tag": "WHEN",
      "heading": "When Test Evaluation Diverges Sharply From CV (`Red Flag Investigation`)",
      "body": "If CV scored `0.88` cleanly yet Sealed Future `X_test` crashes to `0.66`, DO NOT re-tune directly on `X_test`! Diagnose why: **Covariate/Concept Shift**, **Temporal Drift**, or **hidden leak inside CV Pool**—fix systematically via new features/splits!"
    }
  ],
  "metaphors": [
    {
      "title": "Hospital Multi-Vital Checkup vs Checking Strictly Temperature",
      "text": "Evaluating purely Accuracy/R² is taking temperature only—a complete scorecard checks blood pressure (`Calibration`), liver/kidney (`Subgroup Slices`), and stress test (`Future Holdout Latency`)!"
    },
    {
      "title": "Comparing Exam Grade Against Mock Practice Tolerance",
      "text": "Final exam score landing inside `Mock CV Mean ± 2 SE` proves honest preparation; giant drops diagnose unexpected drift or mock-paper leaks!"
    }
  ],
  "comparisonTable": {
    "title": "Evaluation Checklist by Problem Archetype",
    "headers": [
      "Task Archetype",
      "Core Sealed-Test Metrics",
      "Mandatory Sanity / Companion Check"
    ],
    "rows": [
      [
        "Balanced / Imbalanced Cls",
        "`PR-AUC`, `ROC-AUC`, `F1/F2/F_0.5` at `tau*`",
        "Brier Score calibration + `Net Rupee Cost` + `Dummy` comparison"
      ],
      [
        "Continuous Regression",
        "Raw Unit **`MAE`**, **`RMSE`**, **`MdAPE (%)`**",
        "Hit-Rate `±10%`, Signed Residual Bias, & `Naive Median` baseline"
      ],
      [
        "Unsupervised Segmentation",
        "`Silhouette`, `Seed/Bootstrap ARI`",
        "Reverse Median Personas (`INR/Days`) + `A/B Differential Lift`"
      ],
      [
        "All Deployment Candidates",
        "Single-row `p99 ms` SLA & `Test vs CV` gap",
        "**Subgroup Parity (`DI >= 0.80, ΔTPR`)** + Top-10 Worst Errors"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "CV-to-Test Parity",
      "definition": "Checking that final Sealed Test metrics align within statistical noise (`± 2 SE`) of offline Cross-Validation estimates.",
      "relevance": "Confirms honest generalization without leaks."
    },
    {
      "term": "Brier Score Calibration",
      "definition": "Mean squared error `mean((p_hat - y)^2)` evaluating probability reliability cleanly (`0.00 = perfect`).",
      "relevance": "Validates expected-value multiplication."
    },
    {
      "term": "Residual Signed Bias",
      "definition": "Average error `mean(yhat - y)` verifying predictions don't systematically skew high/low.",
      "relevance": "Detects missing macro trends / inflation."
    },
    {
      "term": "Subgroup Slice Audit",
      "definition": "Disaggregating primary test KPIs individually per demographic, regional, or tier cohort.",
      "relevance": "Exposes hidden uneven performance before shipping."
    }
  ],
  "studioMode": "modeling",
  "formulas": [
    {
      "name": "Brier Calibration + Binomial Test Confidence Interval",
      "equation": "Brier = mean((p - y)^2)   |   Test_Acc ± 1.96 * sqrt( Acc*(1-Acc) / N_test )",
      "note": "Reports honest uncertainty width cleanly so tiny +0.5% gaps aren't hyped as breakthroughs!"
    },
    {
      "name": "Calibration Bin Sanity Check",
      "equation": "Mean(p_hat inside Decile k) ≈ Empirical_Pos_Rate(Decile k)",
      "note": "Predictions averaging 0.70 should genuinely convert roughly 70% of the time!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Evaluation Slice Discovery",
      "title": "88% Global F1 Concealed 51% Failure on Rural Regional Forms",
      "detail": "Metro rows formed 85% of Test holdout cleanly hiding poor rural calibration until Slice Evaluation split Metro vs Rural explicitly.",
      "outcome": "Caught missing normalization rules prior to national rollout."
    },
    {
      "domain": "Confidence Interval Realism",
      "title": "Reporting `±3.8%` 95% Test Uncertainty Prevented Unjustified Swap",
      "detail": "With `N_test = 240`, Challenger scored `86.2%` vs Incumbent `84.6%` (`inside ±3.8% overlap`).",
      "outcome": "Maintained steady low-latency incumbent instead of risky unverified churn."
    }
  ],
  "pitfalls": [
    "Re-running `X_test` evaluation 15 times while tweaking thresholds/depths until it looks good.",
    "Passing binary `0/1` `.predict()` instead of continuous probabilities into `roc_auc_score` or `average_precision_score`.",
    "Reporting zero confidence error bars (`1.96 * SE`) on small (`N < 200`) test slices."
  ],
  "bestPractices": [
    "Score Sealed `X_test` cleanly ONCE across multi-metric scorecards (`Primary + Cost + Calibration + Slices`).",
    "Report explicit confidence bounds (`± 1.96 * SE`) on final test metrics.",
    "Inspect Top-10 highest-error test observations manually before signing off."
  ],
  "hintPrompt": "Inspect the Modeling Studio's clean `0.846 CV -> 0.839 Sealed Test (-0.007)` parity check and run Topic 10's pure-NumPy Multi-Metric Scorecard (`PR-AUC, Brier, Subgroup Parity, 95% CI`) lab!",
  "diagnosticQuestions": [
    {
      "id": "mp10_d1",
      "scenario": "With `N_test = 160` untouched samples, Model A hits `84.4%` and Model B hits `86.3%` (`95% CI half-width ≈ ±5.5%`). Correct conclusion?",
      "options": [
        {
          "label": "A",
          "text": "Difference (`+1.9%`) sits well inside sampling noise (`±5.5%`)—not decisive standalone proof that B dominates permanently!"
        },
        {
          "label": "B",
          "text": "Proof beyond doubt that Model B outperforms everywhere"
        },
        {
          "label": "C",
          "text": "Test set contains data leakage"
        },
        {
          "label": "D",
          "text": "Must optimize threshold directly on those 160 rows"
        }
      ],
      "correct": "A",
      "explanation": "Always contextualize test gaps with sample uncertainty (`1.96 * SE`) on modest holdouts."
    },
    {
      "id": "mp10_d2",
      "scenario": "Why score **Brier Score / Calibration** alongside **ROC-AUC** during final binary Model Evaluation?",
      "options": [
        {
          "label": "A",
          "text": "High ROC-AUC only checks pairwise rank order—probabilities can still be wildly shifted/overconfident, breaking Expected Cost `tau*`!"
        },
        {
          "label": "B",
          "text": "Brier replaces `train_test_split` safely"
        },
        {
          "label": "C",
          "text": "ROC-AUC only supports Decision Trees"
        },
        {
          "label": "D",
          "text": "Brier removes negative classes"
        }
      ],
      "correct": "A",
      "explanation": "Rank-invariant metrics (`ROC-AUC`) don't verify whether `0.20` truly represents 20% empirical probability."
    }
  ],
  "labFileName": "model_evaluation_lab.py",
  "teacherNote": "Never grade a Mini Project with one lonely `Accuracy` print statement! Deliver a complete Sealed-Test Scorecard: Cost Profit / MAE+MdAPE, Brier Calibration, 95% Error Bars, Subgroup Parity, and Top-Error Diagnostics."
};

export default function Topic10() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
