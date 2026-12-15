import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic12_files/interpreting_model_results_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import { questions } from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Interpreting model results",
  "badgeCategory": "Explainability & Error Analysis • Global Permutation vs Local SHAP, Calibration & Slices",
  "heroSummary": "Interpreting Model Results unlocks **why** predictions fire (`Global Permutation vs Local SHAP/Log-Odds`), **how trustworthy probabilities are (`Calibration & Worst-Error Inspection`)**, and **whether subgroup slices hide silent crashes** before shipping!",
  "kpis": [
    {
      "label": "Global Check",
      "value": "Permutation Drop",
      "sub": "Measured on Val/OOF CV!"
    },
    {
      "label": "Local Check",
      "value": "SHAP / Log-Odds",
      "sub": "Per-customer driver breakdown"
    },
    {
      "label": "Caution #1",
      "value": "Correlation != Cause",
      "sub": "Collinear splits split credit!"
    },
    {
      "label": "Error Audit",
      "value": "Worst-20 OOF + Slices",
      "sub": "Catches dirty labels & leaks!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Multi-Level Lens Explains Any Predictive Pipeline Thoroughly?",
      "body": "Complete interpretation pairs **Global Drivers** (`Permutation Importance & Partial Dependence`), **Local Case Attribution** (`SHAP values / Linear w_j * z_j`), **Calibration Curves**, and **Worst-Error / Subgroup Slice Audits**.",
      "bulletPoints": [
        "Global: which features matter overall across held-out CV?",
        "Local: why did Customer #402 receive `PD = 0.68`?",
        "Diagnostic: on which slice or single dirty row does loss spike?"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Tree Impurity (`MDI`) & Correlation Misinterpret Real-World Data",
      "body": "Default Gini feature importance (`MDI`) biases sharply toward **high-cardinality continuous/random ID columns** on Training sets! Meanwhile, two correlated inputs (`Age` & `Years_Since_Grad`) share importance 50/50—fooling naive permutation sweeps unless inspected together.",
      "bulletPoints": [
        "Train MDI flatters noisy ID columns; always run **Validation Permutation Importance**!",
        "Feature attribution (`SHAP`) NEVER automatically proves causal policy lever (`ice cream doesn't cause drowning!`)",
        "Auditing Top-20 worst OOF predictions catches label flips and unit bugs fast!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Permutation, Shapley Additive Credits & Slice Matrices Operate",
      "body": "Shuffle column `j` on Validation rows (`measuring real metric drop ΔAUC / ΔRMSE`), decompose individual predictions cleanly as `Baseline + sum(phi_j)`, and slice OOF accuracy across region, age, & device!"
    },
    {
      "tag": "WHEN",
      "heading": "When Built-In Interpretable Models (`Glassbox`) Beat Post-Hoc Approximations",
      "body": "If regularized Logistic Regression or Depth-3 Decision Trees score within `1 SE` of 400-tree GBDTs, direct exact weights (`beta_j`) beat post-hoc approximate explanations completely—zero explanation infidelity!"
    }
  ],
  "metaphors": [
    {
      "title": "Basketball Team Chemistry vs Solo Box-Score",
      "text": "If two identical twin forwards always play together (`collinear features`), removing just one looks small (`permutation split`!) even though the role itself is crucial!"
    },
    {
      "title": "Glass-Box Engine vs Thermometer Probe",
      "text": "Linear Log-Odds / Depth-3 Trees let you read exact internal gears cleanly; post-hoc SHAP acts like an external diagnostic probe over black-box ensembles."
    }
  ],
  "comparisonTable": {
    "title": "Model Interpretation Toolset: Strengths vs Hazards",
    "headers": [
      "Technique",
      "Scope",
      "Where Evaluated",
      "Critical Warning"
    ],
    "rows": [
      [
        "Tree Impurity (`MDI`)",
        "Global",
        "Training Split Only",
        "Inflates high-cardinality noise & misses test overfit!"
      ],
      [
        "Permutation Importance",
        "Global",
        "Held-out Val / OOF",
        "Underestimates tightly correlated feature pairs (`split credit`)"
      ],
      [
        "SHAP / Linear `w*z`",
        "Local + Global",
        "Per-Row Attribution",
        "Descriptive correlation only — NOT automatic causal truth!"
      ],
      [
        "Partial Dependence (`PDP`)",
        "Global Curve",
        "Val Marginal Avg",
        "Averages unreal combinations (`100sqft + 6 bedrooms`) if correlated!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Permutation Importance",
      "definition": "Drop in held-out validation score observed after randomly shuffling column j across validation rows.",
      "relevance": "Algorithm-agnostic test of true predictive reliance."
    },
    {
      "term": "SHAP (Shapley Attribution)",
      "definition": "Game-theoretic fair decomposition breaking `f(x) - E[f(X)]` additively across individual features.",
      "relevance": "Explains individual decisions consistently."
    },
    {
      "term": "Partial Dependence (PDP) vs ICE",
      "definition": "PDP plots population average response curve for feature j; ICE overlays per-individual lines exposing heterogeneity.",
      "relevance": "ICE uncovers hidden subgroup reversals!"
    },
    {
      "term": "Collinear Attribution Split",
      "definition": "Two redundant predictors (`Income_Monthly` & `Income_Annual`) splitting importance 50/50.",
      "relevance": "Must group collinear sets or drop redundancy."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Validation Permutation Score Drop",
      "equation": "Imp_j = Metric(y_val, X_val) - Metric(y_val, X_val_perm_j)",
      "note": "Always compute on held-out CV/Validation folds, never noisy Training splits!"
    },
    {
      "name": "Exact Linear / Additive Decomposition",
      "equation": "LogOdds(x_i) = b0 + sum_j (w_j * z_{i,j}) = Baseline + sum_j Contribution_{i,j}",
      "note": "Row contributions sum identically to prediction—zero post-hoc approximation error!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Hospital Emergency Readmission",
      "title": "Permutation Audit Uncovered Random Medical-Record-Number Overfit",
      "detail": "Default Tree MDI gave moderate importance cleanly while Validation Permutation immediately exposed `+0.00` or negative signal on `MRN_Hash`.",
      "outcome": "Stripping spurious ID features stabilized external hospital validation cleanly."
    },
    {
      "domain": "E-Commerce Search Conversion",
      "title": "ICE Curves Revealed Opposite Effects Between Mobile vs Desktop Users",
      "detail": "Flat average PDP curve misled team into dropping Page-Image-Count until ICE lines exposed positive gain on Desktop vs slow lag penalty on Mobile.",
      "outcome": "Served tailored image budgets per device (+7% mobile checkouts)."
    }
  ],
  "pitfalls": [
    "Trusting Training Gini `feature_importances_` without checking Validation Permutation drops.",
    "Making product causal claims (`e.g. 'Tell customers to raise app crashes'`) directly from observational correlation.",
    "Averaging heterogeneous cohorts inside PDP without plotting individual ICE lines."
  ],
  "bestPractices": [
    "Run Permutation Importance strictly on held-out OOF/Validation folds.",
    "Audit Top-20 largest OOF errors manually alongside subgroup slices.",
    "Prefer exact glassbox models whenever CV sits inside `1 SE` of black boxes."
  ],
  "hintPrompt": "Check the SHAP-Style Feature Attribution bars inside Case Studio below (`High` vs `Safe`) and verify how individual drivers sum to risk!",
  "diagnosticQuestions": [
    {
      "id": "t12_d1",
      "scenario": "Random Forest `feature_importances_` (Gini MDI) ranks a random `16-digit Customer_Hash` #3 on Train, yet Permutation Importance on Validation scores `0.00` (or negative). Why?",
      "options": [
        {
          "label": "A",
          "text": "Gini MDI reflects training splits where high-cardinality noise gives fake purity gains; Validation Permutation reveals zero real generalization!"
        },
        {
          "label": "B",
          "text": "Permutation Importance ignores numeric hashes"
        },
        {
          "label": "C",
          "text": "Validation sets need more noise"
        },
        {
          "label": "D",
          "text": "Trees don't use Gini on validation"
        }
      ],
      "correct": "A",
      "explanation": "Never trust training split MDI on high-cardinality features; always check held-out Permutation Importance."
    },
    {
      "id": "t12_d2",
      "scenario": "If `Annual_Income` and `Monthly_Salary` (`12 * Monthly`) sit together inside a Random Forest, what happens to single-column Permutation Importance?",
      "options": [
        {
          "label": "A",
          "text": "Shuffling just ONE lets trees/linear models lean partly on the unshuffled twin—understating true income impact cleanly!"
        },
        {
          "label": "B",
          "text": "Both shoot to infinite importance"
        },
        {
          "label": "C",
          "text": "Permutation crashes with ZeroDivisionError"
        },
        {
          "label": "D",
          "text": "It proves causal independence"
        }
      ],
      "correct": "A",
      "explanation": "Collinear pairs mask each other's single-column permutation drop (`cluster or drop redundant twins first!`)."
    }
  ],
  "labFileName": "interpreting_model_results_lab.py",
  "teacherNote": "Never stop at a single validation score—audit Validation Permutation drops, exact local contributions, worst individual OOF errors, and subgroup performance slices before trusting any model!"
};

export default function Topic12() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
