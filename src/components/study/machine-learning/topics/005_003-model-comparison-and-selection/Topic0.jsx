import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic0_files/need_for_model_comparison_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import { questions } from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Need for model comparison",
  "badgeCategory": "No Free Lunch Principle • Empirical Selection Over Guesswork",
  "heroSummary": "Wolpert's 'No Free Lunch' theorem proves no single algorithm dominates across every dataset geometry—requiring systematic side-by-side Model Comparison over shared Cross-Validation splits comparing Accuracy, Stability (± Std), Calibration, Latency, and Interpretability!",
  "kpis": [
    {
      "label": "Core Theorem",
      "value": "No Free Lunch",
      "sub": "Zero universal best algo"
    },
    {
      "label": "Geometry Match",
      "value": "Linear vs Tree vs KNN",
      "sub": "Inductive bias shapes wins"
    },
    {
      "label": "Fairness Rule",
      "value": "Shared CV Folds",
      "sub": "Same data, seed & scaling"
    },
    {
      "label": "Selection Scope",
      "value": "Score + SLA + Audit",
      "sub": "Beyond raw accuracy alone"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Must Engineers Compare Multiple Model Families on Every Problem?",
      "body": "Linear/Logistic models trace slanted planes smoothly (`strong on additive slopes, blind to diagonal rings`); Decision Trees cut axis-aligned policy steps cleanly; KNN mirrors irregular curved clusters (`if scaled`). Only empirical comparison discovers which inductive bias matches your hidden structure best!"
    },
    {
      "heading": "What Is the Practical Meaning of the 'No Free Lunch' Theorem?",
      "body": "Averaged uniformly over ALL mathematically possible data distributions, every algorithm ties identically! Real tabular data holds specific physical/economic geometry—meaning you win ONLY by benchmarking diverse candidates cleanly against actual problem data."
    },
    {
      "heading": "How Do You Structure a Fair Apples-to-Apples Model Comparison?",
      "body": "1) Lock one sealed outer `X_test` cleanly; 2) Evaluate every candidate `Pipeline` (each wrapping its OWN needed preprocessing like scaling for Logistic/KNN vs raw numeric for Trees) across exact **identical Stratified K-Fold partitions**; 3) Rank by business metric (`F1, PR-AUC, RMSE`) alongside `± Std`, latency, and rule clarity!"
    },
    {
      "heading": "When Can Accuracy Ties Still Yield a Clear Production Winner?",
      "body": "When Random Forest scores `89.2% (4.2 ms, black-box)` vs Tuned Logistic Regression `88.9% (0.03 ms, crystal coefficients, half the variance)`—real-time edge apps and regulated credit desks pick Logistic decisively!"
    }
  ],
  "metaphors": [
    {
      "icon": "🧰",
      "title": "Hammer vs Screwdriver vs Saw (`Inductive Bias`)",
      "text": "A single tool fails half the workshop: comparing algorithms lets curved geometry meet RBF/Trees while crisp linear trends select fast regularized Regression!"
    },
    {
      "icon": "🏎️",
      "title": "Timed Trials on Identical Race Circuits",
      "text": "Comparing F1 cars vs Rally trucks only tells the truth when both drive the SAME identical wet gravel course (`same CV splits & metric`)!"
    },
    {
      "icon": "⚖️",
      "title": "Pareto Frontier (`Accuracy vs Speed vs Clarity`)",
      "text": "Model Comparison rarely crowns one absolute champion—it maps the Pareto frontier trading slight accuracy edges against inference milliseconds and audit explainability."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Algorithm Family",
      "Geometry / Inductive Bias",
      "Where It Shines",
      "Key Weaknesses"
    ],
    "rows": [
      [
        "Linear / Logistic Regression",
        "Smooth additive hyperplanes",
        "Fast (`<0.05ms`), extrapolated linear trends, weighted risk audits",
        "Misses curved / XOR interactions unless features engineered"
      ],
      [
        "K-Nearest Neighbors (`KNN`)",
        "Local neighborhood Voronoi cells",
        "Irregular curved shapes, zero training step (`O(1) fit`)",
        "Curse of dimensionality (`p > 20`), slow `O(N)` query latency, needs scaling"
      ],
      [
        "Decision Tree (`CART`)",
        "Axis-aligned rectangular boxes",
        "Printable IF-THEN business rules, handles mixed units/nonlinearity",
        "High structural variance, staircase cuts on smooth diagonals"
      ],
      [
        "Ensembles (`RF / GBDT`)",
        "Averaged / additive tree committees",
        "Top tabular accuracy across complex mixed structures",
        "Higher memory/latency, requires SHAP/Permutation for insight"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "No Free Lunch Theorem (`Wolpert`)",
      "definition": "Mathematical theorem proving no single supervised optimizer universally outperforms all others across every distribution.",
      "relevance": "Justifies empirical multi-model experimentation on every real task."
    },
    {
      "term": "Pareto-Optimal Candidate",
      "definition": "A model that cannot improve along one objective (`accuracy`) without worsening another (`latency` or `interpretability`).",
      "relevance": "Helps product teams pick right trade-off points objectively."
    },
    {
      "term": "Algorithm-Specific Preprocessing",
      "definition": "Wrapping `StandardScaler` selectively inside Logistic/KNN/SVM pipelines while passing unscaled human Rupees to Trees.",
      "relevance": "Comparison fairness preserves natural strengths cleanly per family."
    },
    {
      "term": "Paired Benchmark Harness",
      "definition": "Running `Dummy`, `Linear`, `KNN`, `CART`, and `Ensemble` sequentially across exact identical fold slices.",
      "relevance": "Eliminates split lottery distortion completely."
    }
  ],
  "studioMode": "leaderboard",
  "formulas": [
    {
      "name": "Multi-Model Fair Pipeline Pattern",
      "equation": "Compare([ Dummy(), Pipe(Scaler, LogReg), Pipe(Scaler, KNN), CART(), RF() ])  on shared CV",
      "notes": "Give linear/distance learners proper feature scaling so comparison isn't rigged unfairly!"
    },
    {
      "name": "Multi-Criteria Utility Framing",
      "equation": "Pick argmax_{m in CV} Metric(m)   subject to:  Latency(m) <= SLA_ms  &  Auditability >= Req",
      "notes": "Practical deployment optimizes predictive power inside hard operational bounds."
    },
    {
      "name": "Paired Fold Advantage",
      "equation": "Mean_Gain(A vs B) = (1/K) * Sum_{k=1..K} (Score_A(k) - Score_B(k))",
      "notes": "Testing `Mean_Gain` across folds beats comparing unaligned single holdouts."
    },
    {
      "name": "Complexity-Adjusted Tie Break",
      "equation": "If |CV(A) - CV(B)| <= 1 * SE  =>  Choose simpler, faster, more stable model!",
      "notes": "Protects operations from chasing statistically noise-level differences."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech Approval Desk",
      "title": "Benchmarked 4 Models Before Defaulting to Blind XGBoost",
      "detail": "Comparing Logistic (`87.2% AUC, 0.03ms`), Pruned CART (`86.5% AUC`), and XGBoost (`88.1% AUC, 4.1ms`) let Compliance deploy transparent Logistic with custom threshold rules (`only 0.9% AUC gap`)."
    },
    {
      "location": "Chennai Vibration Fault Sensors",
      "title": "Unfair Comparison Bug Exposed Missing `StandardScaler` on SVM & KNN",
      "detail": "An unscaled comparison crowned Trees winner simply because `Vibration_Hz` drowned `Temperature_C`; adding `StandardScaler` cleanly lifted RBF SVM to #1 (`+11% F1`)."
    },
    {
      "location": "Siliguri Retail Store Forecasting",
      "title": "Slanted Linear Trend Beat Complex Random Forest Beyond Training Window",
      "detail": "Annual inflation pushed Q4 sales slightly above training historical peaks—Ridge extrapolated smoothly while Random Forest plateaued flat at tree ceiling!"
    },
    {
      "location": "Bengaluru Ad-Tech Filtering",
      "title": "Pareto Curve Ranked Latency vs Click-Through PR-AUC",
      "detail": "Enforced `< 0.5ms` server ceiling directly eliminated heavy deep ensembles upfront from comparison contenders."
    }
  ],
  "pitfalls": [
    "Using ONLY your favorite familiar algorithm (`e.g. always running Random Forest blindly without trying Linear/Dummy first`).",
    "Comparing UNSCALED KNN/SVM/Logistic directly against scale-invariant Trees (`rigged unfair contest!`).",
    "Comparing Model A's Accuracy on dataset split #1 against Model B's F1 on split #7.",
    "Ignoring inference runtime, RAM memory, and explanation needs while chasing `+0.1%` noisy CV edges."
  ],
  "bestPractices": [
    "Always benchmark a curated diverse ladder cleanly: **`Dummy` -> `Linear/Ridge` -> `KNN/SVM` -> `Pruned CART` -> `RF/GBDT`**.",
    "Wrap algorithm-appropriate `Pipelines` (`StandardScaler` for linear/distance/kernel learners; native units for trees).",
    "Compare strictly across identical fixed `StratifiedKFold(5)` splits + track `Mean ± Std`, training gap, AND query latency!",
    "Let domain constraints (`explainability, extrapolation, latency SLAs`) prune candidates upfront along accuracy."
  ],
  "hintPrompt": "Inside the Live Model Leaderboard Studio below, toggle `Rank by Imbalanced CV F1` -> `Rank by Lowest Latency (ms)` and observe how #1 Champion shifts dramatically depending on your deployment priority!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why is benchmarking **unscaled** `KNeighborsClassifier` directly beside `DecisionTreeClassifier` on `[Salary_INR (10,000..900,000), Age (18..70)]` considered an unfair comparison?",
      "options": [
        {
          "label": "A",
          "text": "Because KNN Euclidean distance collapses Age differences under 10,000x larger INR spreads unless wrapped cleanly inside `Pipeline([('scaler', StandardScaler()), ...])`—whereas Trees are naturally scale-invariant!"
        },
        {
          "label": "B",
          "text": "Because KNN runs faster than Trees on unscaled tables."
        },
        {
          "label": "C",
          "text": "Because Decision Trees crash unless inputs use `StandardScaler` too."
        },
        {
          "label": "D",
          "text": "Because No Free Lunch prevents comparing Trees and KNN simultaneously."
        }
      ],
      "correct": "A",
      "explanation": "Every model deserves clean algorithm-appropriate preprocessing inside its own isolated Pipeline during comparison."
    },
    {
      "id": 2,
      "scenario": "According to **No Free Lunch (`Wolpert`)**, which statement is strictly true when evaluating ML estimators across real industry projects?",
      "options": [
        {
          "label": "A",
          "text": "No single algorithm wins universally on all datasets—comparing linear, distance, tree, and ensemble candidates on validation matches model inductive bias cleanly to data geometry!"
        },
        {
          "label": "B",
          "text": "Random Forest guarantees highest test accuracy on every dataset ever generated."
        },
        {
          "label": "C",
          "text": "Linear Regression always loses to Neural Networks even on pure linear noise."
        },
        {
          "label": "D",
          "text": "Always compare candidates directly on `X_test` training accuracy."
        }
      ],
      "correct": "A",
      "explanation": "Matching inductive bias to real data geometry demands systematic empirical testing."
    }
  ],
  "labFileName": "need_for_model_comparison_lab.py",
  "teacherNote": "Never marry one algorithm! Think like a sharp engineering architect: test a lean Baseline + clean Linear + Distance/Kernel + Tree/Boosting suite across shared CV folds, verify fairness with proper Pipelines, and let real data crown the Pareto winner!"
};

export default function Topic0() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
