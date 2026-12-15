import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic7_files/model_selection_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import { questions } from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Model selection",
  "badgeCategory": "Stage 8 • Inductive Bias Match, Baseline-First Ladder, 1-SE Rule & SLA Constraints",
  "heroSummary": "Model Selection in a real Mini Project follows a **disciplined Complexity Ladder (`Dummy Baseline -> Scaled Regularized Linear/Logistic -> Tuned Tree / Ensemble`)** over **identical CV folds**, enforcing the **`1-SE` Parsimony Rule** and **Latency/Explainability SLAs** rather than jumping straight to blind ensembles!",
  "kpis": [
    {
      "label": "Step 1",
      "value": "Dummy + Rule",
      "sub": "Establish non-zero lift floor"
    },
    {
      "label": "Step 2",
      "value": "Linear / Logistic",
      "sub": "Fast smooth calibrated baseline"
    },
    {
      "label": "Step 3",
      "value": "Tree / GBDT",
      "sub": "Earn non-linear complexity"
    },
    {
      "label": "Tie-Breaker",
      "value": "1-SE Rule + SLA",
      "sub": "Simplest inside [Best - SE]"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Diverse Algorithm Families Should Every Tabular Mini Project Benchmark?",
      "body": "Pick 3–4 cleanly contrasting inductive biases wrapped inside tailored Pipelines: 1) **Dummy/Rule Baseline** (`majority or heuristic threshold`); 2) **Linear/Logistic (`Ridge/LogReg` inside `StandardScaler`)** (`fast, interpretable, calibrated`); 3) **Distance/Margin (`Scaled KNN`)** (`local non-linear pockets`); 4) **Tree/Ensemble (`Pruned DT / GBDT`)** (`axis-aligned feature interactions`).",
      "bulletPoints": [
        "Same CV fold indices & same target transform (`log1p/expm1`) for ALL candidates!",
        "Compare Mean CV Score ± Fold Std (`never compare single noisy run`)!",
        "Include single-row inference latency (ms) and audit explainability in the table!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Jumping Straight to Deep Neural Nets or Default XGBoost Hurts Mini Projects",
      "body": "On clean `300–5,000` row tabular student/credit datasets, well-regularized **Logistic/Ridge Pipelines** frequently match or tie heavyweight GBDTs within `1 SE` while running **200x faster** and emitting exact additive explanations (`Adverse-Action Codes`)!",
      "bulletPoints": [
        "Avoid overfitting small N with massive hyperparameter search spaces (`curse of grid tuning`)",
        "Never runKNN unscaled against mixed units (`Rupees vs Years`)",
        "Show clear empirical proof WHY your chosen champion earned deployment over simpler options"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the One-Standard-Error (`1-SE`) Selection Protocol Works Quantitatively",
      "body": "Compute `Best_CV` and its `SE = Fold_Std / sqrt(K)`. Any simpler, faster, more transparent model achieving `Score >= Best_CV - SE` (for higher-is-better metrics like F1/AUC, OR `Err <= Best_Err + SE` for RMSE/MAE!) wins cleanly!"
    },
    {
      "tag": "WHEN",
      "heading": "When Ensembles Clearly Beat Linear Baselines (`Stepping Up Justifiably`)",
      "body": "When strong feature interactions (`Month-to-Month * Support_Tickets`) or non-monotonic sweet spots push Tree/GBDT CV strictly **> 2 SE cleanly ahead** of Logistic AND inference budget fits comfortably within SLA!"
    }
  ],
  "metaphors": [
    {
      "title": "Vehicle Selection: Bicycle vs Sedan vs Freight Truck",
      "text": "Don't rent an 18-wheeler freight rig (`heavy stacked ensemble`) to carry groceries 2 blocks when a calibrated bicycle/sedan (`Logistic/Ridge`) ties arrival time cleanly inside `1 SE`!"
    },
    {
      "title": "Statistical Coin-Flip Tolerance (`± 1 SE` Band)",
      "text": "If `0.854` vs `0.848` lies inside natural fold sampling noise (`SE = 0.015`), paying 100x latency & zero interpretability for noisy `+0.006` fails senior engineering judgment."
    }
  ],
  "comparisonTable": {
    "title": "Tabular Mini Project Candidate Ladder",
    "headers": [
      "Family",
      "Needs Scaling?",
      "Interpretability",
      "Typical Sweet Spot"
    ],
    "rows": [
      [
        "Dummy / Rule Baseline",
        "No",
        "100% Trivial",
        "Mandatory non-zero sanity & fallback floor"
      ],
      [
        "Ridge / L2 Logistic",
        "YES (`Mandatory`)",
        "High (`exact w*z weights`)",
        "Additive linear/log-odds trends, <1ms SLA, credit compliance"
      ],
      [
        "Scaled KNN (`k=5..15`)",
        "YES (`Mandatory`)",
        "Low (`neighbor lookup`)",
        "Smooth spatial/low-dim non-linear clusters (`small N`)"
      ],
      [
        "Pruned CART / Ensemble",
        "No (`monotone safe`)",
        "Low–Medium (`SHAP/Depth3`)",
        "Rich interactions & skewed tabular non-linearities (`N > 1,000`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Inductive Bias",
      "definition": "Structural hypothesis preference (`hyperplanes vs axis boxes vs local neighborhoods`) baked into an algorithm family.",
      "relevance": "Explains why no single winner dominates everywhere (`No Free Lunch`)."
    },
    {
      "term": "One-Standard-Error (`1-SE`) Rule",
      "definition": "Selecting the simplest/fastest candidate sitting statistically within 1 fold standard error of the top score.",
      "relevance": "Guards systematically against bloated complexity."
    },
    {
      "term": "Paired CV Harness",
      "definition": "Evaluating every candidate model strictly across identical fold indices and transformed targets.",
      "relevance": "Eliminates split-lottery bias."
    },
    {
      "term": "Pareto Frontier",
      "definition": "Non-dominated set trading off tiny accuracy decimals against large latency/interpretability gains.",
      "relevance": "Guides pragmatic business sign-off."
    }
  ],
  "studioMode": "modeling",
  "formulas": [
    {
      "name": "1-SE Selection Zone (Score vs Error Polarity)",
      "equation": "Higher-Better: Score >= Best - SE   |   Lower-Better (RMSE/MAE): Err <= Best + SE",
      "note": "Always double-check sign polarity (`subtract SE for AUC/F1; ADD SE for RMSE/MAE`)!"
    },
    {
      "name": "Fair Pipeline Per-Candidate Rule",
      "equation": "Contenders = [ Pipe(Dummy), Pipe(Scale+LogReg), Pipe(Scale+KNN), Pipe(Tree/GBDT) ]",
      "note": "Every family receives cleanly appropriate preprocessing inside isolated CV folds."
    }
  ],
  "caseStudies": [
    {
      "domain": "University Early-Warning Capstone",
      "title": "1-SE Rule Crowned Transparent Scaled Logistic Over Random Forest",
      "detail": "Random Forest scored `F2 = 0.806 ± 0.025 (SE = 0.011)` while Scaled Logistic scored `F2 = 0.799 ± 0.020`.",
      "outcome": "Difference `0.007 < 0.011 SE` crowned Logistic cleanly for faculty transparency + speed."
    },
    {
      "domain": "Telco Billing Interaction Churn",
      "title": "Pruned Depth-4 Tree / GBDT Beat Linear Cleanly (`+3.8 SE` Real Gain)",
      "detail": "Billing hikes affected exclusively short-tenure users (`non-additive threshold`), pushing Tree CV `+0.06` (`~3.8 SE`) above linear Logistic.",
      "outcome": "Justified Tree/Ensemble complexity empirically on paired CV folds."
    }
  ],
  "pitfalls": [
    "Comparing `Logistic` on Train/Test split #1 vs `RandomForest` on split #2 (`split lottery`).",
    "Forgetting `StandardScaler` inside KNN/Logistic Pipelines when benchmarking beside unscaled Decision Trees.",
    "Picking default unpruned trees (`max_depth=None`) showing 100% Training Accuracy as champion."
  ],
  "bestPractices": [
    "Benchmark 3+ genuinely different algorithm families cleanly over **identical 5-Fold CV splits**.",
    "Always log BOTH `Mean CV ± SE` AND `Single-Row Inference ms / Interpretability`.",
    "Apply the `1-SE` parsimony rule before locking the champion for Test certification."
  ],
  "hintPrompt": "Inspect the Modeling Studio comparing Leaky vs Clean selection, and run Topic 7's pure-NumPy 3-Candidate Paired CV + `1-SE` Tie-Break lab!",
  "diagnosticQuestions": [
    {
      "id": "mp7_d1",
      "scenario": "Across 5-Fold CV, GBDT scores `RMSE = 6.20 ± 0.35 (SE ≈ 0.16)` at `8ms` latency, while Scaled Ridge scores `RMSE = 6.32` at `0.02ms` (`zero non-linear tuning bloat`). Under `1-SE` parsimony (`6.20 + 0.16 = 6.36`), which wins?",
      "options": [
        {
          "label": "A",
          "text": "**Scaled Ridge** (`6.32 <= 6.36` sits cleanly inside 1-SE noise floor while running 400x faster with exact transparent coefficients!)"
        },
        {
          "label": "B",
          "text": "GBDT blindly because 6.20 < 6.32 numerically"
        },
        {
          "label": "C",
          "text": "Drop 6.20 - 0.16 = 6.04 and reject both (`inverted error sign!`)"
        },
        {
          "label": "D",
          "text": "Dummy Mean baseline"
        }
      ],
      "correct": "A",
      "explanation": "On error losses (RMSE/MAE), add SE upward (`Best + SE`): any simpler model <= 6.36 ties statistically cleanly!"
    },
    {
      "id": "mp7_d2",
      "scenario": "Why benchmark Logistic, KNN, AND Decision Tree in a balanced leaderboard instead of trying 6 tiny tweaks of KNN alone?",
      "options": [
        {
          "label": "A",
          "text": "Covers distinct inductive biases (`hyperplanes, local neighborhoods, axis boxes`) to discover which mathematical shape fits underlying data geometry!"
        },
        {
          "label": "B",
          "text": "Because KNN fails beyond k=10 everywhere"
        },
        {
          "label": "C",
          "text": "Because Python runs 3 estimators parallel inside 1 CPU"
        },
        {
          "label": "D",
          "text": "To double test set size"
        }
      ],
      "correct": "A",
      "explanation": "Algorithm diversity tests competing structural hypotheses fairly against dataset geometry."
    }
  ],
  "labFileName": "model_selection_lab.py",
  "teacherNote": "Always build a fair Complexity Ladder (`Dummy -> Linear/Logistic -> KNN/Tree`), score all contenders identically over the exact same CV folds, and let `1-SE` + Latency/Audit SLAs break statistical ties cleanly."
};

export default function Topic7() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
