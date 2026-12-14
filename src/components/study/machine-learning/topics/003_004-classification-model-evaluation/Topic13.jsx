import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic13_files/comparing_classification_models_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Comparing classification models",
  "badgeCategory": "Model Selection • Paired CV, Cost Matrices, Latency & Calibration",
  "heroSummary": "Comparing Logistic Regression, KNN, and Naive Bayes objectively requires more than checking which single test split printed 1% higher accuracy: evaluate Paired Stratified CV (`mean ± std`), Confusion Matrices, Precision/Recall/F1, Rupee error cost, training/inference latency, and interpretability side by side.",
  "kpis": [
    {
      "label": "CV Protocol",
      "value": "Identical Stratified Folds",
      "sub": "Fair paired benchmark"
    },
    {
      "label": "Variance Audit",
      "value": "Mean ± Std Dev",
      "sub": "Don't trust noisy +0.5%!"
    },
    {
      "label": "Business Lens",
      "value": "Total Rupee Error Cost",
      "sub": "FP×Cost_FP + FN×Cost_FN"
    },
    {
      "label": "Production Lens",
      "value": "Inference Latency & RAM",
      "sub": "Parametric O(d) vs Lazy O(N)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes a Model Comparison Fair & Rigorous?",
      "body": "Compare models using the EXACT same Stratified Cross-Validation folds (`random_state` fixed), identical train/test leakage shields (`Pipeline`), and tuned hyperparameters (`C` for LogReg, scaled `K` for KNN, `alpha` for NB) rather than tuning one model carefully and leaving baselines untuned!"
    },
    {
      "heading": "Why Does a +1% Accuracy Difference Often Mean Zero Real Advantage?",
      "body": "On a 100-row validation fold, 1 single lucky sample shifts Accuracy by `1.0%`! If Model A scores `86.0% ± 4.2%` across 5 folds and Model B scores `87.0% ± 4.0%`, variance overlaps heavily—choose the simpler, faster, more interpretable model unless statistical significance holds!"
    },
    {
      "heading": "How Do We Rank Trade-Offs Across Segment 3 Models?",
      "body": "Compare Parametric linear **Logistic Regression** (fast inference `O(d)`, calibrated log-odds, smooth probabilities, linear boundary), Non-Parametric **KNN** (`O(1)` fit, slow `O(N·d)` inference, high RAM, captures curved non-linear islands cleanly when scaled), and Generative **Naive Bayes** (`O(N·d)` 1-pass fit, tiny RAM, excels in sparse high-dim text)."
    },
    {
      "heading": "When Do Business Constraints Overrule Small Metric Gains?",
      "body": "If mobile latency budgets require `< 1ms` scoring or medical compliance demands explicit feature weights (`w_i` odds ratios), fast transparent Logistic Regression or Naive Bayes beats a heavy `15ms` unscaled KNN even if KNN nudges F1 by `+0.4%`."
    }
  ],
  "metaphors": [
    {
      "icon": "🏎️",
      "title": "Track Lap Time PLUS Fuel, Maintenance & Safety",
      "text": "You don't pick a family car solely by 0-100 sprint speed! Evaluate Accuracy/F1 alongside Latency, Memory, Calibration, and Rupee error cost."
    },
    {
      "icon": "📏",
      "title": "Comparing Runners on the EXACT Same Track",
      "text": "Running Model A on sunny Tuesday split #1 and Model B on rainy Wednesday split #2 proves nothing—always evaluate both on identical `StratifiedKFold` tracks!"
    },
    {
      "icon": "🔎",
      "title": "Same Accuracy, Different Souls (LogReg vs KNN)",
      "text": "LogReg slices smoothly with straight probability planes; KNN wraps organic pockets around curved clusters. Topic 19 works through a complete LogReg vs KNN battle!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dimension",
      "Logistic Regression",
      "K-Nearest Neighbours (KNN)",
      "Naive Bayes (Gaussian/Multinomial)"
    ],
    "rows": [
      [
        "Decision Surface",
        "Smooth Linear Hyperplane",
        "Curved Non-Linear Voronoi Pockets",
        "Linear (Multinomial / Equal-σ²) or Quadratic"
      ],
      [
        "Training Complexity",
        "Iterative Convex Optimization",
        "O(1) Lazy Memorization",
        "O(N · d) Single Counting Pass"
      ],
      [
        "Query Inference Cost",
        "O(d) Microseconds",
        "O(N · d) Scans Stored Points",
        "O(K · d) Microseconds"
      ],
      [
        "Feature Scaling Need",
        "Recommended (L1/L2 + convergence)",
        "CRITICAL (mandatory Euclidean unit guard)",
        "Gaussian invariant; Multinomial >= 0"
      ],
      [
        "High-Dim Text (20k cols)",
        "Very Strong (with L2)",
        "Fails (Curse of Dimensionality + slow)",
        "Iconic Fast Baseline"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Paired Stratified CV",
      "definition": "Evaluating multiple candidate pipelines on identical Stratified cross-validation folds.",
      "relevance": "Eliminates random split luck differences."
    },
    {
      "term": "McNemar's Test",
      "definition": "Statistical test checking whether two classifiers disagree significantly on the EXACT same test set (`b` vs `c` off-diagonal swaps).",
      "relevance": "Tests whether +2% gain is real or noise."
    },
    {
      "term": "Pareto / Occam Selection",
      "definition": "Preferring simpler, faster, explainable models whenever complex models tie within ~1 standard error.",
      "relevance": "Prevents brittle over-engineered deployments."
    },
    {
      "term": "Expected Cost Matrix Evaluation",
      "definition": "Summing `FP×Cost_FP + FN×Cost_FN` at each model's optimal threshold rather than comparing default 0.50 arbitrarily.",
      "relevance": "True ROI comparison."
    }
  ],
  "studioMode": "compare",
  "formulas": [
    {
      "name": "CV Mean & Standard Error",
      "equation": "μ_CV = (1/k) Σ Score_i   |   σ_CV = √[ Σ(Score_i − μ_CV)² / (k − 1) ]",
      "notes": "Never compare models cleanly without error bars `μ ± σ`!"
    },
    {
      "name": "McNemar's Chi-Square Statistic",
      "equation": "χ² = ( |n_{01} − n_{10}| − 1 )² / (n_{01} + n_{10})",
      "notes": "`n_{01}` = A wrong & B right; `n_{10}` = A right & B wrong. `χ² > 3.84` signals p < 0.05 significant gap!"
    },
    {
      "name": "Composite Business Savings (₹)",
      "equation": "Net Benefit = TP·Reward − (FP·Cost_FP + FN·Cost_FN) − Infra_Cost",
      "notes": "Incorporates false-alarm handling, missed fraud, and server latency costs."
    },
    {
      "name": "Nested CV Anti-Optimism Rule",
      "equation": "Outer CV evaluates model family; Inner CV tunes K / C / α per candidate cleanly",
      "notes": "Prevents cherry-picking lucky test hyperparameters!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech Credit Gateway",
      "title": "Why LogReg Beat Heavily Tuned KNN in Production",
      "detail": "KNN K=7 scored `88.4%` F1 vs LogReg `87.9%` F1 (`± 1.5%` overlap), yet LogReg ran in `0.04ms` (`O(d)`) vs KNN `18ms` (`O(N·d)`) and exported transparent feature odds for bank regulators!"
    },
    {
      "location": "Barrackpore Tuition Batch Screening",
      "title": "Curved Attendance Clusters Favoring Scaled KNN",
      "detail": "High-burnout students formed a non-linear central U-shaped pocket where linear LogReg hit 78% F1 while `StandardScaler + KNN(K=5)` jumped cleanly to 91% F1."
    },
    {
      "location": "Jadavpur Helpdesk Router",
      "title": "Benchmarking NB vs LogReg on 15,000 Vocab Tokens",
      "detail": "MultinomialNB fit in `8ms` (`91.2%` F1); L2 LogisticRegression fit in `240ms` (`92.4%` F1)—confirming classic Ng & Jordan small-to-large N crossover!"
    },
    {
      "location": "Shyamnagar Paired McNemar Check",
      "title": "Catching Statistically Insignificant +1% Noise",
      "detail": "With `n_{01}=7` and `n_{10}=5`, McNemar `χ² = (2-1)²/12 = 0.083 (< 3.84)` proved both classifiers tied statistically!"
    }
  ],
  "pitfalls": [
    "Comparing UNSCALED KNN against Logistic Regression (`StandardScaler` missing destroys KNN artificially—unfair strawman!).",
    "Tuning Model A extensively via 50 grid points on test data while leaving Model B at default hyperparameters.",
    "Evaluating models on DIFFERENT random train/test seeds (`random_state=1` vs `random_state=42`).",
    "Ignoring query latency (`O(N·d)` KNN bottleneck) and RAM size during mobile/API deployment comparisons."
  ],
  "bestPractices": [
    "Put every candidate inside clean independent `Pipeline` (e.g. `StandardScaler()` for LogReg & KNN) and run **identical `StratifiedKFold` splits**.",
    "Compare at EACH model's best threshold/hyperparameters (`GridSearchCV` per candidate) before crowning a winner.",
    "Evaluate along a unified scorecard: **F1 / PR-AUC, Confusion Matrix Cost (₹), CV Std Dev, Latency, Interpretability**.",
    "Prefer the simpler, faster, more explainable model whenever CV scores sit inside overlapping error bars."
  ],
  "hintPrompt": "Why is running unscaled `KNeighborsClassifier()` alongside `StandardScaler + LogisticRegression()` a biased unfair benchmark?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Across 5-fold Stratified CV on N=200 samples, `Model A` scores `84.0% ± 3.5%` F1 (`0.05ms` latency, tiny weights) while `Model B (KNN)` scores `84.8% ± 4.0%` (`14ms` latency, stores full dataset). Which makes more engineering sense to deploy?",
      "options": [
        {
          "label": "A",
          "text": "Model A — the +0.8% difference sits far inside overlapping 3.5% CV variance, while Model A runs 280× faster with clean weights!"
        },
        {
          "label": "B",
          "text": "Always pick Model B strictly because 84.8 > 84.0"
        },
        {
          "label": "C",
          "text": "Retrain on test set to break tie"
        },
        {
          "label": "D",
          "text": "Drop CV and test single random 10-row split"
        }
      ],
      "correct": "A",
      "explanation": "Occam's principle & CV error bars favor the fast, lightweight, interpretable model when differences lie deep inside noise margins."
    },
    {
      "id": 2,
      "scenario": "Two models disagree on `12` test samples (`A wrong / B right = 11`, `A right / B wrong = 1`). Using McNemar's test `( |11-1| - 1 )² / 12`, is Model B significantly better at α=0.05 (`χ² > 3.84`)?",
      "options": [
        {
          "label": "A",
          "text": "Yes! `9² / 12 = 81 / 12 = 6.75 > 3.84` confirms genuine statistical superiority on paired instances!"
        },
        {
          "label": "B",
          "text": "No, 6.75 < 3.84"
        },
        {
          "label": "C",
          "text": "Cannot run McNemar on binary classifications"
        },
        {
          "label": "D",
          "text": "Both are identical"
        }
      ],
      "correct": "A",
      "explanation": "`6.75 > 3.84` (`p < 0.01`) proves Model B's wins across disagreed cases aren't a coin-flip accident!"
    }
  ],
  "labFileName": "comparing_classification_models_lab.py",
  "teacherNote": "Have Sachin run `cross_validate` printing BOTH `fit_time`, `score_time`, `f1`, and `roc_auc` across LogReg, Scaled KNN, and GaussianNB—seeing `score_time` jump on KNN makes eager vs lazy real!"
};

export default function Topic13() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
