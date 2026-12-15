import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic6_files/cross_validation_for_model_comparison_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import { questions } from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Cross-validation for model comparison",
  "badgeCategory": "Statistical Rigor • Shared Folds, Paired T-Tests & Nested Tuning vs Comparison",
  "heroSummary": "Using Cross-Validation rigorously for Model Comparison eliminates split-draw bias (`testing Model A vs Model B across exact identical K folds`), quantifies stability (`Mean ± Std`), avoids **Selection Bias** via outer **Nested CV** when comparing independently tuned algorithms, and tests statistical significance via **Paired Fold Differences** cleanly!",
  "kpis": [
    {
      "label": "Rule 1",
      "value": "Identical Folds",
      "sub": "Paired comparison power"
    },
    {
      "label": "Rule 2",
      "value": "Nested CV",
      "sub": "When tuning & comparing"
    },
    {
      "label": "Significance",
      "value": "Fold Diff Δ_k ± SE",
      "sub": "Real signal vs lucky noise"
    },
    {
      "label": "Tie Breaker",
      "value": "1-SE Occam Rule",
      "sub": "Pick simpler if diff < 1 SE"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Does Comparing Multiple Algorithms Across *Different* Random Holdouts Fail?",
      "body": "Even a single unlucky random split shifts accuracy by `±3%–5%`! Running **shared fixed CV partitions (`StratifiedKFold(5, shuffle=True, random_state=42)`)** across EVERY candidate puts all contenders through the exact same easy & hard validation folds simultaneously—canceling dataset noise cleanly (`paired difference d_k = Score_A(k) - Score_B(k)`!)."
    },
    {
      "heading": "Why Is **Nested Cross-Validation** Crucial When Comparing Different *Tuned* Families (`e.g. Tuned RF vs Tuned SVM`)?",
      "body": "Suppose RBF SVM sweeps `50` hyperparameter tuples inside plain 5-Fold CV while Logistic sweeps `3`. Sweeping `50` choices has higher 'Winner's Curse' optimism on flat CV than sweeping `3`! **Nested CV (`Outer 5 Folds -> Inner GridSearchCV`)** measures unbiased tuned performance fairly without optimization-budget bias!"
    },
    {
      "heading": "How Do We Test If Model B (`88.2%`) Is Truly Better Than Model A (`87.4%`) Statistically?",
      "body": "Look at the **paired fold differences `d_k = B_k - A_k` across K folds**: if Model B beats Model A consistently (`5/5` folds cleanly: `[+0.9, +0.7, +0.8, +0.9, +0.7]` -> tight positive mean & tiny diff variance!), the gain is real! If folds bounce wildly (`[+4.2, -3.1, +5.0, -2.8, +0.7]`), `0.8%` is indistinguishable from random split noise!"
    },
    {
      "heading": "When Can Simple Shared 5-Fold CV + Sealed Outer Test Replace Full Nested CV?",
      "body": "Whenever `N >= 1,000`: locking away a crisp `20%` outer `X_test`, tuning candidates cleanly on the `80%` pool via identical `StratifiedKFold(5)` (`keeping grid sizes modest`), and auditing finalized winners cleanly runs **5x faster** than Nested CV with razor-clear interpretation!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏊",
      "title": "Identical Pool Lanes (`Paired Folds`)",
      "text": "Swimmer A and Swimmer B must race identically in the same pool temperature and wind (`identical fold splits`)—not A in calm indoor water and B in choppy ocean currents!"
    },
    {
      "icon": "🎰",
      "title": "Multiple-Tickets Illusion (`Why Nested CV Stops Grid Favoritism`)",
      "text": "Giving Candidate B 50 lottery tries on the SAME CV exam lets B memorize noisy validation quirks better than Candidate A with 2 tries—Nested CV seals clean unseen Outer folds for unbiased grading!"
    },
    {
      "icon": "⚖️",
      "title": "Consistency Over Noise (`5/5 Wins vs 3/5 Wild Swings`)",
      "text": "Consistent `+0.8%` edge across EVERY fold proves durable superiority far stronger than a `+1.5%` average driven by one lucky `Fold 3` outlier!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Comparison Design",
      "Pros",
      "Bias Vulnerability",
      "Recommended Scenario"
    ],
    "rows": [
      [
        "Separate Unseeded Splits",
        "Quick messy script",
        "**Broken!** Confounds estimator quality with random draw luck",
        "**NEVER use!**"
      ],
      [
        "Flat Shared 5-Fold CV (`Fixed Params`)",
        "Clean paired comparison, exact `Δ_k` analysis, `K` fits",
        "Slight optimism if heavy grid search runs inside same folds",
        "Comparing fixed architectures / lightweight tuning + sealed outer `X_test`"
      ],
      [
        "Nested CV (`Outer 5 × Inner 4`)",
        "**Zero hyperparameter search bias**; fair across disparate tuning budgets",
        "Heavy compute (`K_out * |G| * K_in` fits!)",
        "Small/medium cohorts (`N < 1,500`) comparing independently tuned RF vs SVM vs MLP"
      ],
      [
        "5x2 CV F-Test (`Dietterich`)",
        "Specifically avoids heavy overlapping training-fold correlation",
        "Trains each fold strictly on `50%` rows (`higher bias`)",
        "Formal statistical paper hypothesis testing"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Paired Difference (`d_k = S_B(k) - S_A(k)`)",
      "definition": "Score difference computed within identical fold `k` before averaging (`cancels fold difficulty variance!`).",
      "relevance": "Core mechanism powering statistical comparison of ML algorithms."
    },
    {
      "term": "Nested Cross-Validation",
      "definition": "Two nested resampling loops: Outer loop creates unbiased final score estimates while Inner loop selects hyperparameters per outer fold cleanly.",
      "relevance": "Fairly benchmarks models with asymmetric grid sizes (`e.g. RF vs SVM`)."
    },
    {
      "term": "Selection-Budget Bias",
      "definition": "Algorithm tuned across 200 grid points looks artificially slightly higher in flat CV than a 2-parameter baseline simply from fitting CV luck.",
      "relevance": "Eliminated cleanly by Nested CV or outer locked `X_test`."
    },
    {
      "term": "Nadeau–Bengio Variance Correction",
      "definition": "Adjusts paired CV t-test variance by `(1/K + n_val/n_train)` accounting for ~80% overlapping training data across folds.",
      "relevance": "Prevents overly optimistic false `p < 0.05` claims on flat K-Fold scores!"
    }
  ],
  "studioMode": "tuning",
  "formulas": [
    {
      "name": "Paired Cross-Validation Difference",
      "equation": "d_bar = (1/K) * Sum_{k=1..K} (Score_B(k) - Score_A(k))",
      "notes": "Inspect both `d_bar` AND how many folds out of `K` Model B actually led Model A!"
    },
    {
      "name": "Nadeau–Bengio Corrected Paired `t`-Statistic",
      "equation": "t_corr = d_bar / sqrt( (1/K + n_val/n_train) * s_d^2 )   (s_d^2 = sample var of d_1..d_K)",
      "notes": "Notice `n_val / n_train = 1 / (K - 1)` in standard K-Fold (`so 1/5 + 1/4 = 0.45 vs naive 1/5 = 0.20`!)."
    },
    {
      "name": "Nested CV Estimator Signature (`sklearn`)",
      "equation": "inner = GridSearchCV(pipe, grid, cv=4);   nested_scores = cross_val_score(inner, X, y, cv=5)",
      "notes": "Clean 2-line Python implementation of leak-free Nested Cross-Validation!"
    },
    {
      "name": "McNemar's Test (Single Holdout Paired Classifier Check)",
      "equation": "chi2 = ( |n_01 - n_10| - 1 )^2 / (n_01 + n_10)   (checks rows where A & B DISAGREE on X_test!)",
      "notes": "Fast exact statistical significance check on large single `X_test` holdouts!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Diagnostics (`N=220`)",
      "title": "Why Flat CV Falsely Crowned Over-Tuned SVM Over Clean Logistic",
      "detail": "Testing `400` `(C, gamma)` tuples inside flat 5-Fold inflated SVM CV from `83.5% -> 86.8%` via fold noise; running proper Nested CV revealed true `83.4%` vs Logistic `84.6%`!"
    },
    {
      "location": "Bengaluru Credit Benchmarking",
      "title": "Paired Diff Exposed `+1.2%` Mean Was Really Wild Noise (`[-4%, +6%]`)",
      "detail": "Comparing raw averages looked enticing; inspecting `d_k` showed Model B only beat A on 3/5 folds erratically (`p = 0.48`), keeping simpler Model A cleanly!"
    },
    {
      "location": "Siliguri Automated Pipeline Selection",
      "title": "Clean 2-Line `cross_val_score(GridSearchCV(...), cv=5)` Audit",
      "detail": "Automated CI benchmark compared Ridge, Random Forest, and GBDT cleanly with zero leakage inside 45 seconds."
    },
    {
      "location": "Medical Triage Large-N Comparison (`N=8,000 Test`)",
      "title": "McNemar's Chi-Square Test Resolved Close Disagreement Pairs",
      "detail": "On rows where Logistic & GBDT disagreed (`n_01=142` vs `n_10=78`), McNemar proved GBDT gain was highly significant (`p < 1e-4`)."
    }
  ],
  "pitfalls": [
    "Using **different `random_state`** (`or non-deterministic unseeded CV`) when comparing Model A vs Model B.",
    "Applying a naive textbook paired t-test (`dividing by sqrt(K)`) across overlapping K-Fold sets (`severely over-claims statistical significance!`).",
    "Sweeping 500 parameters for Model B vs 2 parameters for Model A on flat CV without Nested CV or sealed `X_test` (`selection bias favoritism`).",
    "Forgetting `Nested CV` evaluates **algorithm selection quality**, after which you run ONE clean `GridSearchCV(winner_algo).fit(X_train_full)` to build final artifact!"
  ],
  "bestPractices": [
    "Pass ONE shared deterministic splitter object (`cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)`) identically to EVERY model candidate.",
    "Compare `Mean ± Std` AND count paired fold wins (`B > A on k/5 folds`) + apply **Nadeau–Bengio corrected `t`** when publishing significance!",
    "Use **Nested CV (`cross_val_score(GridSearchCV(...))`)** whenever comparing distinct *self-tuned* families on small/moderate cohorts (`N < 1,500`).",
    "At large `N >= 10,000`, pair single clean `X_test` evaluation with **McNemar's test** on classifier disagreements cleanly."
  ],
  "hintPrompt": "Inside Topic 6's Search & Validation Efficiency Studio below, observe why grid compute scales linearly with candidate points `× K folds`—making smart search budgets + shared folds critical!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Look at the crisp 2-line Python snippet: `inner = GridSearchCV(pipe_svm, grid_svm, cv=4)` -> `scores = cross_val_score(inner, X_pool, y_pool, cv=5)`. What exact validation architecture does this execute cleanly?",
      "options": [
        {
          "label": "A",
          "text": "**Nested Cross-Validation** (`5 outer folds × 4 inner folds`)—giving an unbiased comparison score completely free of hyperparameter tuning overfitting!"
        },
        {
          "label": "B",
          "text": "Flat leaky 20-fold CV that tunes directly on `X_test`."
        },
        {
          "label": "C",
          "text": "A 1-shot single train/test split (`with refit disabled`)."
        },
        {
          "label": "D",
          "text": "Throws `RecursionError` in scikit-learn."
        }
      ],
      "correct": "A",
      "explanation": "Because `GridSearchCV` implements standard `.fit()`, wrapping it inside outer `cross_val_score` executes full Nested CV cleanly!"
    },
    {
      "id": 2,
      "scenario": "Why does **Nadeau–Bengio** inflate standard error (`1/K + n_val/n_train` vs plain `1/K`) when testing if Model B statistically beats Model A over 5-Fold CV?",
      "options": [
        {
          "label": "A",
          "text": "Because training folds across 5-Fold CV overlap by **75%** (`sharing 3 of 4 training folds`), making fold accuracy pairs positively correlated rather than fully independent!"
        },
        {
          "label": "B",
          "text": "Because `n_val` exceeds `n_train` in 5-Fold CV."
        },
        {
          "label": "C",
          "text": "Because scikit-learn halves accuracy scores inside CV loops."
        },
        {
          "label": "D",
          "text": "Purely to punish Decision Trees."
        }
      ],
      "correct": "A",
      "explanation": "Ignoring training-fold correlation produces far too many false `p < 0.05` significance claims."
    }
  ],
  "labFileName": "cross_validation_for_model_comparison_lab.py",
  "teacherNote": "Comparing models reliably requires **two disciplined habits**: 1) Always lock **identical fold splits** across every contender (`paired differences expose truth cleanly!`); 2) When comparing heavily self-tuned families, guard against tuning favoritism with **Nested CV** or **Locked Outer `X_test`**!"
};

export default function Topic6() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
