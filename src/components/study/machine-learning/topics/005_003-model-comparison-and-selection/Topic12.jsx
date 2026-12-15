import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic12_files/practice_problems_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import { questions } from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Practice Problems",
  "badgeCategory": "Applied Problem Set • Metrics, Math, Bayes Thresholds & Pipeline Audits",
  "heroSummary": "Test your end-to-end Model Comparison & Selection fluency across five quantitative and debugging problems: computing **Bayes Cost Cutoffs (`tau*`)**, resolving **PR-AUC vs ROC-AUC skew traps**, counting **Random vs Grid Search budgets**, catching **Log-Target comparison & Scaler bugs**, and executing full verified NumPy assertions!",
  "kpis": [
    {
      "label": "Problem 1",
      "value": "Bayes Cutoff tau*",
      "sub": "FP vs FN cost ratio"
    },
    {
      "label": "Problem 2",
      "value": "Random Search Math",
      "sub": "95% hit probability n>=60"
    },
    {
      "label": "Problem 3",
      "value": "Metric / Scale Trap",
      "sub": "Log(y) vs Rupee RMSE"
    },
    {
      "label": "Problem 4",
      "value": "1-SE & Paired Check",
      "sub": "Objective winner triage"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Core Skills Do Segment 5 Final Practice Problems Cement?",
      "body": "Bringing together Validation, Bias-Variance, Metrics, Parameter/Hyperparameter differentiation, Grid vs Random budgets, Calibration, and Final Selection into fast accurate mental math & Python assertions!"
    },
    {
      "heading": "Why Practice Translating Confusion Costs Directly Into Cutoff Math?",
      "body": "Interviewers love asking: *'Missing a disease costs ₹50,000, a re-test costs ₹2,000, your model outputs calibrated probability 0.08—flag or clear?'* Knowing exact `tau* = 2000 / (2000 + 50000) = 0.0385` immediately yields **Flag cleanly (`0.08 > 0.0385`)** in 3 seconds!"
    },
    {
      "heading": "How Do You Audit Broken Multi-Model Comparison Scripts Within 10 Seconds?",
      "body": "Scan strictly top-to-bottom for 5 fatal bugs: 1) `fit_transform(X_all)` pre-split leak; 2) Unscaled KNN/Logistic vs scaled; 3) `roc_auc_score(y, pred)` (`hard labels` instead of `predict_proba[:, 1]`); 4) Comparing `log_RMSE` vs `raw_RMSE`; 5) Picking winners off `X_test` or `X_train` instead of shared CV!"
    },
    {
      "heading": "When Have You Fully Mastered Module `005_003`?",
      "body": "When every problem inside `practice_problems_lab.py` makes total intuitive sense AND you smoothly choose the right metric, fair Pipeline, tuning strategy, and Pareto winner on unseen datasets!"
    }
  ],
  "metaphors": [
    {
      "icon": "💵",
      "title": "Bayes Cutoff Is Just Expected Break-Even Odds",
      "text": "When `Flag Cost = FP` and `Miss Cost = FN`, expected loss flips right where `p * FN = (1 - p) * FP` -> solving cleanly gives `p* = FP / (FP + FN)`!"
    },
    {
      "icon": "🐛",
      "title": "Five-Bug Code Review Radar",
      "text": "Pre-split scaling, unscaled KNN, hard-label AUC, `log(y)` vs raw RMSE comparison, and Test-set peeking account for 90% of broken ML benchmarks!"
    },
    {
      "icon": "🧮",
      "title": "Fast Budget Arithmetic (`n=60` Rule)",
      "text": "Remember `1 - 0.95^60 = 95.4%` (`Random Search top-5% guarantee`) and `N_fits = Grid * K + 1`."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Problem Archetype",
      "Key Formula / Rule",
      "Verified Example Calculation"
    ],
    "rows": [
      [
        "Asymmetric Bayes Threshold",
        "`tau* = Cost_FP / (Cost_FP + Cost_FN)`",
        "`FP=₹500, FN=₹4,500 -> tau* = 500/5000 = 0.10`!"
      ],
      [
        "Random Search Hit Rate (`top 5%`)",
        "`P = 1 - (0.95)^n`",
        "`n = 60 -> 95.4%` (`independent of dimensions!`)"
      ],
      [
        "F-Beta Weighted Harmonic",
        "`(1+beta^2)*P*R / (beta^2*P + R)`",
        "`Prec=0.40, Rec=0.80, beta=2 -> F2 = 0.667`!"
      ],
      [
        "RMSE/MAE Tail Outlier Check",
        "`Ratio = Test_RMSE / Test_MAE`",
        "Normal noise `≈ 1.25`; spike `2.4` exposes extreme outlier blunders!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bayes Break-Even Cutoff (`tau*`)",
      "definition": "`Cost_FP / (Cost_FP + Cost_FN)` separating optimal positive vs negative decisions for calibrated models.",
      "relevance": "Turns probabilities directly into net profit-maximizing decisions."
    },
    {
      "term": "Zero-Leak Hard-Label AUC Bug",
      "definition": "Passing binary `.predict()` (`0/1`) into `roc_auc_score` instead of `.predict_proba()[:, 1]`.",
      "relevance": "Destroys probability curve resolution quietly without error warnings."
    },
    {
      "term": "Pareto Tie-Breaking Protocol",
      "definition": "Choosing simpler/faster candidate whenever `CV_best - CV_candidate <= SE_best`.",
      "relevance": "Consistent mathematical defense against noisy over-complex models."
    },
    {
      "term": "Uniform Physical Scale Check",
      "definition": "Back-transforming log/normalized targets strictly before comparing candidate `RMSE / MAE`.",
      "relevance": "Prevents fake victory from compressed log error units."
    }
  ],
  "studioMode": "decision",
  "formulas": [
    {
      "name": "Bayes Optimal Cutoff Derivation",
      "equation": "Flag Positive iff:  E[Loss|Neg] > E[Loss|Pos]  =>  p*FN > (1-p)*FP  =>  p > FP / (FP + FN)",
      "notes": "Applies directly whenever `predict_proba` is well-calibrated!"
    },
    {
      "name": "1-SE Decision Threshold Math",
      "equation": "Pick simplest model m with:  Mean_CV(m) >= Mean_CV(best) - Std_CV(best) / sqrt(K)",
      "notes": "For errors (`RMSE`), flip inequality: `Mean_RMSE(m) <= Mean_RMSE(best) + Std(best)/sqrt(K)`!"
    },
    {
      "name": "Weighted F2 Computation",
      "equation": "F2 = 5 * Prec * Rec / (4 * Prec + Rec)   (weights Recall 4x relative to Precision weight 1!)",
      "notes": "Weights `beta^2 = 4` vs `1`."
    },
    {
      "name": "RandomizedSearch Dimension-Free Rule",
      "equation": "n_trials >= ceil( ln(1 - target_conf) / ln(1 - region_frac) )   (95% on 5% -> 59 trials!)",
      "notes": "`59–60` draws universally suffices regardless of feature count."
    }
  ],
  "caseStudies": [
    {
      "location": "Practice Drill 1 (`Hospital Alert Triage Cost`)",
      "title": "Using `tau* = 2,000 / 52,000 = 0.0385` Saved Critical Cases",
      "detail": "Calibrated patient risk `0.09` looked safe under `0.50` default (`missed crisis!`), yet triggered instant secondary screening under exact `tau*`!"
    },
    {
      "location": "Practice Drill 2 (`Hard vs Prob ROC-AUC Bug`)",
      "title": "Switching `.predict()` -> `.predict_proba()[:, 1]` Revealed True Model Edge (`0.72 -> 0.91`)",
      "detail": "Fixed broken comparison script immediately cleanly verified in Python lab below."
    },
    {
      "location": "Practice Drill 3 (`1-SE Direction on RMSE!`)",
      "title": "Flipped Sign Trap: Minimizing RMSE Adds `+ SE` (`Not Subtracting -SE!`)",
      "detail": "Checking upper bound `Best_RMSE + SE` cleanly selected lean Linear Ridge (`RMSE 3.92`) within `SE=0.25` of complex Ensemble (`3.75`)."
    },
    {
      "location": "Practice Drill 4 (`Search Budget Sizing`)",
      "title": "Proved Why `RandomizedSearch(60)` Beat `GridSearch(4^5 = 1024)` by `17x` Speed",
      "detail": "Verified `95.4%` top-5% capture probability inside `practice_problems_lab.py`."
    }
  ],
  "pitfalls": [
    "Subtracting `SE` from lowest **RMSE** (`error metric!`) instead of **adding `+ SE`** (`since lower RMSE is better, tie corridor goes UP to Best_RMSE + SE!`).",
    "Forgetting `Calibrated Probabilities` assumption inside Bayes cutoff `tau* = FP / (FP + FN)` (`naive Naive Bayes needs Platt/Isotonic calibration beforehand!`).",
    "Passing `.predict()` binary outputs into `roc_auc_score` or `average_precision_score` (`PR-AUC`).",
    "Evaluating `Scaled Logistic`, `Scaled KNN`, and `CART` on different random split seeds."
  ],
  "bestPractices": [
    "Always verify **polarity (`+ SE` for lower-is-better errors; `- SE` for higher-is-better scores)**!",
    "Double-check probability calibration (`Log-Loss / Reliability diagram`) prior to applying `tau* = FP / (FP + FN)`.",
    "Always audit `scoring`, `predict_proba[:, 1]`, shared CV `folds`, and original target units cleanly before accepting leaderboard outputs.",
    "Execute `practice_problems_lab.py` and confirm all 5 programmatic verification checks pass cleanly."
  ],
  "hintPrompt": "Inside `practice_problems_lab.py` below, examine ALL 5 verified drills covering Bayes Cutoff math, F2 calculation, `1-SE` direction for RMSE vs Accuracy, RandomizedSearch `n>=60` hit proof, and `predict` vs `predict_proba` AUC bug!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A bank finds approving a bad loan (**`False Negative`** if positive class = `'Default'`) loses `₹45,000`, while rejecting/verifying a good customer (**`False Positive`**) loses `₹5,000` net fee. Given a **calibrated** Logistic probability `P(Default)`, what optimal threshold **`tau*`** flags Default?",
      "options": [
        {
          "label": "A",
          "text": "**`0.10`** (`5,000 / (5,000 + 45,000) = 0.10` — flag whenever `P(Default) >= 10%`!)"
        },
        {
          "label": "B",
          "text": "`0.50` (`always equal split`)"
        },
        {
          "label": "C",
          "text": "`0.90` (`45,000 / 50,000`)"
        },
        {
          "label": "D",
          "text": "`0.111` (`5,000 / 45,000`)"
        }
      ],
      "correct": "A",
      "explanation": "Bayes break-even equates expected loss `p * 45,000 = (1 - p) * 5,000`, yielding `p* = 5,000 / 50,000 = 0.10`!"
    },
    {
      "id": 2,
      "scenario": "On **5-Fold CV Regression RMSE**, Champion Ensemble scores **`4.10 ± 0.45`** (`SE = 0.45 / sqrt(5) ≈ 0.20`), while simple Ridge scores **`4.24 ± 0.22`**. How does the **1-SE Occam Rule** evaluate Ridge cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Because lower RMSE is better, the 1-SE tie band extends UP to `4.10 + 0.20 = 4.30`! Since `4.24 <= 4.30`, **simple Ridge sits cleanly inside `1 SE` and wins selection!**"
        },
        {
          "label": "B",
          "text": "Subtract `0.20` (`4.10 - 0.20 = 3.90`)—so `4.24` loses!"
        },
        {
          "label": "C",
          "text": "Add `0.45` strictly to Ridge."
        },
        {
          "label": "D",
          "text": "1-SE Rule only works on Classification Accuracy, never Regression."
        }
      ],
      "correct": "A",
      "explanation": "Watch polarity: for error metrics (`RMSE / MAE / LogLoss`), the parsimony tolerance window goes upward (`best + SE`)."
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Mastering these 5 quantitative drills turns Model Comparison from hand-wavy guesswork into crisp, mathematically defensible engineering—every cutoff, metric, tie-break, and search budget works out cleanly to exact numbers!"
};

export default function Topic12() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
