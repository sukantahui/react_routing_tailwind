import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic5_files/feature_selection_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import { questions } from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Feature selection",
  "badgeCategory": "Stage 6 • Filter/Wrapper/Embedded Selection, CV Isolation & Collinearity Pruning",
  "heroSummary": "Disciplined Feature Selection prunes noisy IDs and redundant collinear clones **strictly INSIDE CV training folds**—using **Domain Causal Audits**, **L1/Lasso & Ridge Regularization**, and **Validation Permutation Tests** rather than globally running `SelectKBest` on full CSVs!",
  "kpis": [
    {
      "label": "Cardinal Rule",
      "value": "Inside CV Pipeline!",
      "sub": "Else severe feature leak!"
    },
    {
      "label": "Filter",
      "value": "Const / Variance / MI",
      "sub": "Drop junk & exact twins"
    },
    {
      "label": "Embedded",
      "value": "Lasso L1 / Tree Depth",
      "sub": "Automatic shrinkage zeroing"
    },
    {
      "label": "Wrapper",
      "value": "Val Permutation / RFE",
      "sub": "Test true out-of-fold lift"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Are the Three Classical Families of Feature Selection (`plus Domain Pruning`)?",
      "body": "Start with **Domain Sanity Pruning** (`strip IDs, future dates, proxy biases`), then apply **Filter Methods** (`VarianceThreshold, Correlation Twin Pruning, Mutual Info`), **Embedded Methods** (`Lasso L1 zeroing, ElasticNet, Regularized Tree Splits`), or **Wrapper/Permutation Methods** (`RFE / Val Permutation Drop`).",
      "bulletPoints": [
        "Filter: ultra-fast univariate screen inside `Pipeline`",
        "Embedded: model zeros weak weights cleanly during optimization (`L1`)",
        "Wrapper/Perm: tests actual CV score change when adding/shuffling features"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Running `SelectKBest` Outside Cross-Validation Invalidates Your Benchmark",
      "body": "If `1,000` random noise columns exist and you pick the top `20` correlating with `y` across ALL rows BEFORE splitting CV, those `20` random coins happen to fit Validation rows artificially well—creating **massive fake CV optimism** (`Ambroise & McLachlan` bias)!",
      "bulletPoints": [
        "Selection MUST re-run inside every training fold cleanly (`Pipeline(SelectKBest, Model)`)",
        "Linear models break collinear twins (`Monthly_Pay & Annual_Pay`); pruning one stabilizes weights",
        "Simpler 6-feature pipelines execute faster, break less in APIs, & explain clearer"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How to Prune Safely Without Losing Synergistic Interactions",
      "body": "Filter near-constants and exact collinear twins -> Put `SelectFromModel(L1)` or `SelectKBest` INSIDE `Pipeline` -> Confirm final selected set via **Held-Out Permutation Importance (`drop <= 0 -> candidate to prune!`)** within `1 SE` CV parity!"
    },
    {
      "tag": "WHEN",
      "heading": "When Univariate Filters (`f_regression / chi2`) Wrongly Drop Strong Predictors",
      "body": "Univariate linear tests rank features one-by-one, completely missing **XOR / synergistic pairs (`x1 * x2`)** or U-shaped non-linear effects (`Age young + very old high risk`)—check Tree/Mutual-Info or Polynomial pairs when physics suggests interactions!"
    }
  ],
  "metaphors": [
    {
      "title": "Packing an Ultralight Backpack That Carries Everything Needed",
      "text": "Dragging 150 noisy junk columns breaks API latency contracts and injects test overfitting (`high variance`); pruning down to 8 sharp domain signals within `1 SE` runs cleaner everywhere."
    },
    {
      "title": "Never Picking Lottery Numbers After Seeing Tonight's Draw",
      "text": "Selecting features on the whole CSV before CV splits peeks directly at validation labels—Pipeline selection keeps every fold blind!"
    }
  ],
  "comparisonTable": {
    "title": "Feature Selection Method Comparison",
    "headers": [
      "Method",
      "Pipeline Position",
      "Handles Interactions?",
      "Best Used When"
    ],
    "rows": [
      [
        "Constant / Collinear Twin Filter",
        "Step 1 inside Pipeline",
        "Prunes redundant twins cleanly",
        "Cleaning `Annual vs Monthly` & zero-variance noise"
      ],
      [
        "Univariate (`SelectKBest / MI`)",
        "Must sit inside `Pipeline`",
        "Single column only (misses `X1*X2`!)",
        "Fast screening across wide noisy tables (`p > 500`)"
      ],
      [
        "Embedded (`Lasso L1 / GBDT`)",
        "Model Training Step",
        "Yes (jointly fits combinations)",
        "Simultaneous shrinkage & sparsity cleanly"
      ],
      [
        "Val Permutation / RFECV",
        "Inside CV Validation",
        "Yes (`tests true joint OOF drop`)",
        "Certifying concise final production feature set (`1 SE`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Selection Leakage Bias",
      "definition": "Fake inflated CV score caused by filtering best features across full dataset before Cross-Validation splitting.",
      "relevance": "One of ML's most common silent errors!"
    },
    {
      "term": "L1 / Lasso Sparsity",
      "definition": "Adding `lambda * sum(|w_j|)` drives weak/redundant standardized feature coefficients identically to zero (`automatic pruning`).",
      "relevance": "Produces compact interpretable linear pipelines."
    },
    {
      "term": "Interaction Synergy",
      "definition": "Two features carrying zero individual linear correlation yet sharp joint power together (`XOR / ratio`).",
      "relevance": "Captured cleanly by Trees or explicit ratio engineering."
    },
    {
      "term": "Negative Permutation Candidate",
      "definition": "Column whose validation permutation drop scores `<= 0`, proving it adds noise rather than generalization.",
      "relevance": "Safe target for pruning."
    }
  ],
  "studioMode": "scoping",
  "formulas": [
    {
      "name": "Lasso L1 Embedded Sparse Objective",
      "equation": "min_w  Empirical_Loss(y, Xw)  +  lambda * sum_j |w_j|   (drives redundant w_j -> 0.0)",
      "note": "Always standardize features (`Z-score`) BEFORE L1/L2 so penalties apply fairly across units!"
    },
    {
      "name": "1-SE Compact Subset Criterion",
      "equation": "Accept pruned k-feature model iff CV_Score(k) >= CV_Score(All) - 1 * SE",
      "note": "Prefers fewer cleaner production inputs whenever test metric ties inside fold noise."
    }
  ],
  "caseStudies": [
    {
      "domain": "Medical Claims Leakage Audit",
      "title": "Fixing Pre-Split `SelectKBest` Dropped Fake AUC From 0.89 Back to Honest 0.71",
      "detail": "1,200 purely random variables passed `SelectKBest(k=15)` outside CV; placing `SelectKBest` INSIDE 5-Fold Pipeline revealed true noise (`0.51` chance on pure noise!).",
      "outcome": "Caught silent selection bias completely before presentation."
    },
    {
      "domain": "Telecom Feature Diet",
      "title": "Pruning 68 Columns -> 11 Core Signals Cut API Payload 80% With Zero AUC Loss",
      "detail": "Applied Validation Permutation Importance + `1-SE` check across billing/usage columns.",
      "outcome": "Same `0.86` test PR-AUC with 5x simpler data contract monitoring."
    }
  ],
  "pitfalls": [
    "Calling `SelectKBest(k=10).fit_transform(X_all, y_all)` prior to `cross_val_score`.",
    "Applying Lasso L1 on unscaled features (`penalizes small-slope Rupee columns wildly disproportionately!`).",
    "Dropping useful non-linear features purely because univariate Pearson `r = 0.02`."
  ],
  "bestPractices": [
    "Wrap ALL statistical selectors (`SelectKBest`, `SelectFromModel`, `RFECV`) strictly INSIDE CV `Pipeline`.",
    "Standardize inputs prior to L1/L2 shrinkage.",
    "Confirm final compact feature subset holds equal performance within `1 SE` cleanly."
  ],
  "hintPrompt": "Select `5. Pipeline Selection` in the Scoping Studio and run Topic 5's pure-NumPy experiment proving how Pre-Split selection fabricates fake accuracy on pure random noise vs Inside-Fold clean CV!",
  "diagnosticQuestions": [
    {
      "id": "mp5_d1",
      "scenario": "An engineer creates 500 pure random Gaussian columns with random binary `y`, keeps top 10 correlating with `y` across full dataset, and runs 5-Fold CV getting 74% accuracy! Why?",
      "options": [
        {
          "label": "A",
          "text": "**Feature Selection Leakage (`Pre-Split Peek`)**: top 10 noise columns cherry-picked using Validation labels look good artificially inside CV folds!"
        },
        {
          "label": "B",
          "text": "Random numbers contain true hidden patterns"
        },
        {
          "label": "C",
          "text": "Logistic Regression over-regularized L1"
        },
        {
          "label": "D",
          "text": "Stratified CV failed"
        }
      ],
      "correct": "A",
      "explanation": "Pre-CV feature filtering leaks held-out fold targets into column selection—always keep selectors strictly inside Pipeline!"
    },
    {
      "id": "mp5_d2",
      "scenario": "Why MUST `StandardScaler` precede `Lasso(alpha=0.1)` feature selection?",
      "options": [
        {
          "label": "A",
          "text": "Unscaled column units vary 10,000x (`Age vs Income`), causing fixed `|w_j|` penalties to crush small-unit features unfairly!"
        },
        {
          "label": "B",
          "text": "Lasso rejects decimal numbers without scaling"
        },
        {
          "label": "C",
          "text": "L1 regularization causes integer overflow on zeros"
        },
        {
          "label": "D",
          "text": "Scaling guarantees zero correlations"
        }
      ],
      "correct": "A",
      "explanation": "Uniform L1/L2 shrinkage requires unit-variance standardized columns."
    }
  ],
  "labFileName": "feature_selection_lab.py",
  "teacherNote": "Never ever select features before splitting Train & Validation! Put selectors strictly inside CV Pipelines, scale before L1/L2 shrinkage, and prune dead noise until CV ties inside `1 SE`."
};

export default function Topic5() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
