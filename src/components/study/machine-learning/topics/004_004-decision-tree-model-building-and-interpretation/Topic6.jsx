import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic6_files/feature_importance_basic_idea_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import { questions } from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Feature importance (basic idea)",
  "badgeCategory": "Attribution • Gini Impurity Importance vs Permutation Importance",
  "heroSummary": "**Feature Importance** ranks which predictors drove decisions most strongly. Built-in `dt.feature_importances_` totals weighted impurity drops across training splits (`fast yet biased toward high-cardinality noisy floats!`), whereas **Permutation Importance** on `X_test` checks true drop in unseen test accuracy!",
  "kpis": [
    {
      "label": "Gini Importance",
      "value": "dt.feature_importances_",
      "sub": "Sums cleanly to 1.000"
    },
    {
      "label": "Node Weighting",
      "value": "(N_t / N) · Gain",
      "sub": "Upper traffic splits dominate"
    },
    {
      "label": "Gini Bias Trap",
      "value": "High-Cardinality Floats",
      "sub": "Prefers random continuous!"
    },
    {
      "label": "Gold Standard",
      "value": "Permutation on X_test",
      "sub": "Shuffles col & drops score"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does `dt.feature_importances_` Compute Inside Scikit-Learn?",
      "body": "Also called **MDI (Mean Decrease in Impurity)**, it sums `(N_node / N_total) * (I_parent - (N_L/N)*I_L - (N_R/N)*I_R)` across EVERY node where feature `j` split, then divides by total sum across all features so importances cleanly sum to `1.000`!"
    },
    {
      "heading": "Why Can Training Gini Importance Lie (`High-Cardinality Bias & Noise Overfit`)?",
      "body": "Two huge flaws: (1) Evaluated strictly on **`X_train`** (deep overfit noise leaves inflate irrelevant junk columns!), and (2) Continuous float IDs offer `N - 1` random cutoff tries vs 1 try on binary `0/1` flags—stealing undeserved Gini importance!"
    },
    {
      "heading": "How Does **Permutation Importance (`permutation_importance`)** Fix Both Flaws?",
      "body": "Take held-out `X_test, y_test`, record baseline Test Accuracy (`say 88%`), randomly shuffle ONE column (`e.g. NoisyPinCode`) breaking its alignment with `y_test`, and measure Test Accuracy drop (`still 88% -> Importance = 0.000!!` vs shuffling `CIBIL` dropping accuracy `88% -> 60% -> Importance = +0.28`!)."
    },
    {
      "heading": "When Should You Watch Collinearity (`Correlated Twin Features`) in Both Methods?",
      "body": "In MDI Gini Importance, twins `Temp_C & Temp_F` split credit 50/50 cleanly; in Permutation Importance, shuffling `Temp_C` alone barely hurts Test Accuracy because `Temp_F` covers for it silently! Group/drop exact twins cleanly first!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏗️",
      "title": "Weighted Construction Traffic (`MDI Gini`)",
      "text": "Root splits carry `100%` of training foot traffic (`N_t/N = 1.0`)—giving Root features huge MDI credit compared to tiny Depth-3 niche nodes (`0.05`)!"
    },
    {
      "icon": "🃏",
      "title": "Shuffling One Deck Column (`Permutation Test`)",
      "text": "Want to know if `Attendance` genuinely drives test accuracy? Scramble ONLY the Attendance column inside the test sheet—if accuracy crashes, Attendance mattered hugely; if untouched, it was useless fluff!"
    },
    {
      "icon": "👯",
      "title": "Identical Twin Backup Illusion",
      "text": "Firing Twin Guard #1 (`Temp_C`) causes zero security gap while Twin Guard #2 (`Temp_F`) stands right beside them—check correlations before dropping 'zero-importance' twins!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "Built-in MDI (`feature_importances_`)",
      "Permutation Importance (`X_test`)"
    ],
    "rows": [
      [
        "Computed On Dataset",
        "Training Set (`X_train`) inside `.fit()`",
        "Held-out **Test Set (`X_test, y_test`)** post-fit"
      ],
      [
        "Noise Overfit Vulnerability",
        "HIGH (`deep noise leaves inflate junk scores!`)",
        "EXPOSES JUNK (`noise drops ~0 or slightly negative!`)"
      ],
      [
        "High-Cardinality Float Bias",
        "Strong upward bias (`more thresholds to try`)",
        "Zero cardinality bias! (`tests actual unseen predictions`)"
      ],
      [
        "Computation Speed",
        "Instant (`cached in Cython inside fit()`)",
        "Runs `R * d` `.predict()` loops cleanly (`seconds`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "MDI (Mean Decrease in Impurity)",
      "definition": "Normalized sum of population-weighted impurity reductions `(N_t / N) * Gain` attributable to each feature.",
      "relevance": "Exact formula inside `dt.feature_importances_`."
    },
    {
      "term": "Permutation Importance",
      "definition": "Average drop in held-out test score (`Acc, F1, R²`) when a single column's values are randomly shuffled across rows.",
      "relevance": "Model-agnostic gold standard for real generalization importance!"
    },
    {
      "term": "Twin Feature Dilution",
      "definition": "Two identical/collinear features splitting credit in MDI OR masking each other near zero under single-column shuffling.",
      "relevance": "Always check feature correlation matrix before interpreting zero drops!"
    },
    {
      "term": "Cardinality Lottery Bias",
      "definition": "Continuous noise columns enjoying `N-1` candidate thresholds steal more spurious impurity gains than binary `0/1` features.",
      "relevance": "Explains false PinCode/ID ranks in `feature_importances_`."
    }
  ],
  "studioMode": "importance",
  "formulas": [
    {
      "name": "Node Importance Contribution (`weighted`)",
      "equation": "NI(t) = (N_t / N_total)·I(t) − (N_L / N_total)·I(L) − (N_R / N_total)·I(R)",
      "notes": "Sum NI(t) over all split nodes using feature j -> normalize across all features!"
    },
    {
      "name": "Normalized Gini Importance (`Sum == 1`)",
      "equation": "Importance(j) = Σ_{t splits j} NI(t) / Σ_{all split nodes m} NI(m)",
      "notes": "Guarantees non-negative scores summing strictly to 1.000."
    },
    {
      "name": "Permutation Importance Score (`X_test`)",
      "equation": "PermImp(j) = Score(X_test, y_test) − (1/R) Σ_{r=1..R} Score(X_test^{perm j, r}, y_test)",
      "notes": "Positive = vital unseen signal; <= 0 = useless noise or hurtful!"
    },
    {
      "name": "Negative Permutation Score Insight",
      "equation": "PermImp(j) < 0   ⇒   Shuffling feature j slightly IMPROVED test score (pure harmful overfit column!)",
      "notes": "Signals column can safely be dropped cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Enrollment Analytics",
      "title": "Noisy Random `PinCode` Stole `#3` Spot in `feature_importances_`!",
      "detail": "Unpruned training gave `RandomPinCode` `+0.19` Gini importance (`ahead of Collateral 0.12!`); Permutation Importance on `X_test` immediately returned `0.000` exposing the lie!"
    },
    {
      "location": "Kolkata Telecom Churn",
      "title": "Twin `MonthlyCharge_INR` vs `AnnualCharge_INR` Zero-Out Trap",
      "detail": "Permutation test shuffled `Monthly` alone (`Annual` filled in seamlessly -> both scored `~0.01`!). Dropping redundant `AnnualCharge` made true `Monthly` impact jump cleanly!"
    },
    {
      "location": "Shyamnagar Credit Risk Audit",
      "title": "Using Negative Permutation Importance to Prune Dead Columns",
      "detail": "Three demographic noise flags scored `-0.008` when shuffled; removing them lifted overall pruned tree Test Accuracy `+2.4%`!"
    },
    {
      "location": "Interpreting Direction Alongside Magnitude",
      "title": "Important != Positive Effect!",
      "detail": "Remember `feature_importances_ = 0.44` tells you `CIBIL` matters **most**, NOT whether high CIBIL pushes Approval **up** or **down**—inspect split rules or SHAP values for sign direction!"
    }
  ],
  "pitfalls": [
    "Trusting `dt.feature_importances_` blindly on unpruned trees containing noisy ID/continuous columns!",
    "Thinking `feature_importances_ == 0.45` tells you the **SIGN** (`+ vs -`) of how that feature affects `y` (`it is strictly >= 0 magnitude only; inspect rules or SHAP for direction!`).",
    "Running Permutation Importance on **`X_train`** (`overfit features still drop X_train score even if pure memorized garbage—MUST run on X_test!`).",
    "Forgetting correlated twins mask each other down near zero in single-column Permutation shuffling!"
  ],
  "bestPractices": [
    "Always compute **Permutation Importance on held-out `X_test, y_test`** (`n_repeats=10, random_state=42`) alongside `dt.feature_importances_`!",
    "Cluster or drop collinear duplicate features (`corr > 0.95`) before interpreting attribution ranks.",
    "Treat negative or `~0` Permutation Importance columns as prime candidates to strip from pipelines cleanly.",
    "Pair Importance scores (`magnitude`) cleanly with `export_text()` split thresholds (`sign direction`)."
  ],
  "hintPrompt": "Toggle between **`Train Gini Importance`** and **`Test Permutation Importance`** in the simulator above! Watch `Noisy_SignupPinCode` shrink immediately from fake `0.19` pink bar down cleanly to `0.00`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why did noisy high-cardinality `RandomPinCode` claim `0.19` in `dt.feature_importances_` (`beating genuine Collateral 0.12`) while scoring `0.00` under **Test Permutation Importance**?",
      "options": [
        {
          "label": "A",
          "text": "`feature_importances_` aggregates training splits (`where unique PinCode floats accidentally fit noise`), whereas Test Permutation exposes zero unseen predictive power!"
        },
        {
          "label": "B",
          "text": "Permutation Importance drops categoricals alphabetically"
        },
        {
          "label": "C",
          "text": "`feature_importances_` only measures test accuracy"
        },
        {
          "label": "D",
          "text": "PinCode correlated `-1.0` with `y_test`"
        }
      ],
      "correct": "A",
      "explanation": "Training impurity metrics reward memorized noise splits; held-out shuffling exposes real generalization value cleanly."
    },
    {
      "id": 2,
      "scenario": "Your pipeline tracks `MonthlySpend_INR` AND identical duplicate `MonthlySpend_Paise = 100 * Spend`. When shuffling ONLY `MonthlySpend_INR` inside Permutation Importance, score barely changes (`~0.00`). Why?!",
      "options": [
        {
          "label": "A",
          "text": "**Twin Collinearity Masking**! The model relies on the unshuffled duplicate `MonthlySpend_Paise` (`or splits them cleanly`)—check correlations before concluding Spend doesn't matter!"
        },
        {
          "label": "B",
          "text": "Scaling by `100` erased Spend's Gini"
        },
        {
          "label": "C",
          "text": "Permutation crashes on correlated inputs"
        },
        {
          "label": "D",
          "text": "Spend genuinely carries zero signal"
        }
      ],
      "correct": "A",
      "explanation": "Classic correlated-twin blind spot across Permutation & tree splits (`drop collinear duplicates first!`)."
    }
  ],
  "labFileName": "feature_importance_basic_idea_lab.py"
};

export default function Topic6() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
