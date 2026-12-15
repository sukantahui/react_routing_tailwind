import React from "react";
import ComparisonTopicShell from "../../comparison/ComparisonTopicShell";
import labCode from "./topic2_files/model_parameters_and_hyperparameters_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import { questions } from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Model parameters and hyperparameters",
  "badgeCategory": "Two Optimization Loops • Learned Weights vs External Control Knobs",
  "heroSummary": "Every supervised ML pipeline runs TWO completely separate learning loops: **Model Parameters** (`slope weights w, intercept b, CART split thresholds t`) learned automatically INSIDE `.fit(X_train, y_train)` from data, and **Hyperparameters** (`Ridge alpha, max_depth, KNN k, learning_rate`) configured EXTERNALLY before `.fit()` and tuned strictly via Validation / Cross-Validation!",
  "kpis": [
    {
      "label": "Parameters",
      "value": "Learned in .fit()",
      "sub": "Weights w, bias b, split t"
    },
    {
      "label": "Hyperparameters",
      "value": "Set Before .fit()",
      "sub": "alpha, max_depth, k, C, lr"
    },
    {
      "label": "Optimizers",
      "value": "GD / OLS / Gini",
      "sub": "Automatic data fitting"
    },
    {
      "label": "Selection Tool",
      "value": "CV / Grid / Random",
      "sub": "Never fit on X_train alone!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Separates a Model Parameter From a Hyperparameter?",
      "body": "**Parameters** are internal numerical values learned automatically during `.fit(X_train, y_train)` (`e.g. regression slopes w_1..w_d`, `Logistic weights`, `CART split feature & threshold Income <= 42500`, `KMeans cluster centroids`). **Hyperparameters** are structural dials fixed *before* `.fit()` begins (`alpha`, `max_depth`, `min_samples_leaf`, `n_neighbors`, `learning_rate`, `n_estimators`)!"
    },
    {
      "heading": "Why Can't Hyperparameters Simply Optimize Directly on `X_train` Alongside Weights?",
      "body": "If `max_depth`, `degree`, or `lambda` optimized directly to minimize Training Loss on `X_train`, greedy optimization would ALWAYS set `lambda = 0`, `degree = infinity`, `max_depth = None`, memorizing `X_train` with 0% generalization (`requires outer Validation / CV loop!`)."
    },
    {
      "heading": "How Do Sklearn Naming Conventions Visually Separate Learned Attributes vs Config Knobs?",
      "body": "Clean scikit-learn convention: **Hyperparameters** sit directly as constructor arguments WITHOUT underscores (`Ridge(alpha=1.0)`, `max_depth=4`), whereas **Learned Model Parameters** appear AFTER `.fit()` cleanly with **trailing underscores** (`model.coef_`, `model.intercept_`, `dt.tree_.threshold`, `scaler.mean_`)!"
    },
    {
      "heading": "When Do Preprocessing Choices (`e.g. Imputer strategy, Poly degree`) Also Act as Hyperparameters?",
      "body": "ALWAYS treat upstream `Pipeline` choices (`SimpleImputer(strategy='mean' vs 'median')`, `PolynomialFeatures(degree=2 vs 3)`, probability decision cutoff `tau=0.35`) as hyperparameters tuned strictly inside CV!"
    }
  ],
  "metaphors": [
    {
      "icon": "🎸",
      "title": "Tuning Pegs (`Hyperparameters`) vs Playing Notes (`Parameters`)",
      "text": "Setting guitar string tension & distortion pedals BEFORE the concert equals configuring Hyperparameters; playing chords smoothly during the song matches `.fit()` adapting internal weights!"
    },
    {
      "icon": "🍳",
      "title": "Oven Temperature (`Hyperparameter`) vs Cake Texture (`Parameters`)",
      "text": "You pre-set `180°C` for `35 min` (`Hyperparameters`) before batter enters the oven; heat chemistry forms internal crumb structure (`Learned Parameters`) automatically during baking."
    },
    {
      "icon": "📌",
      "title": "Trailing Underscore Visual Badge (`coef_` vs `alpha`)",
      "text": "Notice `alpha` passed into `Ridge(alpha=...)` has zero trailing underscore; `ridge.coef_` populated strictly post-`.fit()` ends in `_`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "Model Parameters (Learned)",
      "Hyperparameters (Configured Externally)"
    ],
    "rows": [
      [
        "Set When?",
        "Computed automatically inside `.fit(X_train, y_train)`",
        "Specified in constructor **before** `.fit()` starts"
      ],
      [
        "Learned From Which Data?",
        "Directly from `(X_train, y_train)`",
        "Tuned indirectly via **Validation / CV (`GridSearchCV / Optuna`)**"
      ],
      [
        "Examples: Linear / Logistic",
        "`coef_` (`w`), `intercept_` (`b`)",
        "`alpha` / `C`, `penalty` (`l1/l2`), `max_iter`, `fit_intercept`"
      ],
      [
        "Examples: Decision Tree",
        "Learned node `feature[i]`, exact numeric `threshold[i]`, leaf values",
        "`criterion` (`gini/entropy`), `max_depth`, `min_samples_leaf`, `ccp_alpha`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Internal Learned Parameters",
      "definition": "Numerical weights, split thresholds, and cluster centers optimized directly on training observations to minimize objective loss.",
      "relevance": "Stored in fitted attributes (`coef_`, `intercept_`, `tree_`) for production inference."
    },
    {
      "term": "Trailing-Underscore Convention (`sklearn`)",
      "definition": "Every attribute strictly learned during `.fit()` (`coef_`, `mean_`, `classes_`, `n_features_in_`) ends with `_`.",
      "relevance": "Instant visual safeguard exposing whether data has leaked or stayed post-fit."
    },
    {
      "term": "Bi-Level Optimization",
      "definition": "Inner loop fits Parameters (`theta*(lam)`) minimizing Training Loss; outer loop selects Hyperparameters (`lam*`) minimizing Validation Loss.",
      "relevance": "Exact formal architecture separating parameter training from validation selection."
    },
    {
      "term": "Operational Cutoff (`Threshold`) as Hyperparameter",
      "definition": "Choosing classification boundary `0.32` instead of `0.50` to maximize F1 / Recall.",
      "relevance": "Must be calibrated strictly on Val / OOF, never `X_test`!"
    }
  ],
  "studioMode": "metrics",
  "formulas": [
    {
      "name": "Bi-Level Optimization Formulation",
      "equation": "lam* = argmin_lam  Loss_val( theta*(lam) )    s.t.    theta*(lam) = argmin_theta  Loss_train(theta; lam)",
      "notes": "Notice `theta` minimizes Train while `lam` strictly minimizes Validation!"
    },
    {
      "name": "CART Split Threshold Clarification",
      "equation": "Learned Parameter: exact threshold t = 694.5   |   Hyperparameter: ceiling max_depth = 4",
      "notes": "Classic interview gotcha—students often mistakenly think tree split points are hyperparameters!"
    },
    {
      "name": "KNN Special Zero-Weight Case",
      "equation": "KNN Hyperparameters: k, metric, weights   |   Learned Params: Stores X_train directly (Non-parametric!)",
      "notes": "Lazy learner stores data instead of parametric `w`, yet `k` remains a classic tunable hyperparameter!"
    },
    {
      "name": "Preprocessor Hyperparameters Inside `Pipeline`",
      "equation": "Grid Keys:  {'prep__imputer__strategy': ['mean', 'median'], 'clf__C': [0.1, 1, 10]}",
      "notes": "Treating preprocessing knobs as CV-tunable hyperparameters cleanly optimizes full workflow."
    }
  ],
  "caseStudies": [
    {
      "location": "Student Viva Exam Classic",
      "title": "Mislabeling Split Thresholds (`CIBIL <= 695`) vs `max_depth`",
      "detail": "Exam asked 'Which two values are learned parameters vs hyperparameters in `DecisionTreeClassifier(max_depth=3)`?'—answering exact split threshold `695` (`parameter`) vs `max_depth=3` (`hyperparameter`) scored full distinction!"
    },
    {
      "location": "Kolkata FinTech Threshold Calibration",
      "title": "Treating Decision Cutoff (`0.5 -> 0.28`) Properly as Tuned Hyperparameter",
      "detail": "Previously picked cutoff on `X_test` directly (`inflating recall!`); moving cutoff optimization onto 5-Fold OOF stabilized production alerts cleanly."
    },
    {
      "location": "Siliguri Pipeline Tuning (`Imputer + Scaler + Ridge`)",
      "title": "Jointly Optimizing `SimpleImputer(strategy)` Alongside `Ridge(alpha)`",
      "detail": "Joint GridSearchCV over `{'imp__strategy': ['mean', 'median'], 'reg__alpha': [0.1, 1, 10]}` squeezed extra `+1.4%` R² cleanly with zero leakage."
    },
    {
      "location": "Deep Net Architecture Search",
      "title": "Weight Matrix `W` (1.2M Parameters) vs Layer Width / LR (`6 Hyperparameters`)",
      "detail": "SGD automatically optimized 1.2M internal weights inside `.fit()`, while Dev Validation sweep picked `lr=3e-4, dropout=0.2`."
    }
  ],
  "pitfalls": [
    "Thinking CART split thresholds (`Income <= 45000`) or KMeans cluster centers (`mu_k`) are hyperparameters (`they are LEARNED parameters!`).",
    "Thinking `Ridge(alpha=...)` is learned by OLS inside `.fit()` (`alpha` stays frozen externally unless using `RidgeCV` outer validation!).",
    "Calling `.coef_` BEFORE calling `.fit()` (`triggers NotFittedError` because parameters don't exist yet!).",
    "Optimizing hyperparameters (`degree, max_depth`) directly against `X_train` or `X_test` loss."
  ],
  "bestPractices": [
    "Check scikit-learn constructor arguments vs trailing-underscore `_` attributes to stay crystal clear.",
    "Always tune hyperparameters via inner Validation / K-Fold CV (`GridSearchCV / RandomizedSearchCV`), reserving outer `X_test` strictly for final evaluation.",
    "Include **Pipeline preprocessing choices** (`imputer strategy`, `OHE min_frequency`, `poly degree`) right inside hyperparameter search dicts (`step__param`).",
    "Log both winning hyperparameters (`for reproducibility`) AND serialized learned parameters (`joblib`) together cleanly."
  ],
  "hintPrompt": "Inside Topic 2's Metrics & Selection Studio below, notice how operational thresholds & metric penalties (`Hyperparameters`) shift strictly according to domain failure costs while `.fit()` learns exact slopes/splits automatically!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In `DecisionTreeClassifier(criterion='gini', max_depth=4)`, once `.fit(X_train, y_train)` ends, a node splits at `Income <= 52,400`. Correctly classify `criterion`, `max_depth`, and `52,400`:",
      "options": [
        {
          "label": "A",
          "text": "`criterion` and `max_depth` = **Hyperparameters** (configured externally); `52,400` split threshold (plus chosen feature index) = **Learned Model Parameters** computed during `.fit()`!"
        },
        {
          "label": "B",
          "text": "All three are Hyperparameters because trees lack linear slopes."
        },
        {
          "label": "C",
          "text": "`max_depth` is a Learned Parameter; `52,400` is a Hyperparameter."
        },
        {
          "label": "D",
          "text": "Trees contain zero learned parameters (`unlike Neural Nets`)."
        }
      ],
      "correct": "A",
      "explanation": "Every internal split variable and numeric cutoff point `t` is learned purely from training data inside `.fit()`."
    },
    {
      "id": 2,
      "scenario": "Why can `RidgeCV` (`built-in validation wrapper`) output **`alpha_`** (`with trailing underscore!`), whereas plain `Ridge(alpha=1.0)` exposes **`alpha`** (`no trailing underscore!`)?",
      "options": [
        {
          "label": "A",
          "text": "Because in `RidgeCV`, the optimal regularization constant is *learned* from CV data during `.fit()` (`becoming a post-fit attribute alpha_`!), whereas plain `Ridge` treats `alpha` strictly as a fixed constructor hyperparameter!"
        },
        {
          "label": "B",
          "text": "Purely a random typo across scikit-learn versions."
        },
        {
          "label": "C",
          "text": "Because `alpha_` stores `1 / intercept`."
        },
        {
          "label": "D",
          "text": "Because `RidgeCV` disables `.coef_`."
        }
      ],
      "correct": "A",
      "explanation": "Exact scikit-learn trailing-underscore consistency: anything chosen during `.fit()` earns a trailing `_`."
    }
  ],
  "labFileName": "model_parameters_and_hyperparameters_lab.py",
  "teacherNote": "Distinguishing Parameters vs Hyperparameters cleanly separates the two optimization loops in your head cleanly: inner `.fit()` minimizes training loss over `(X_train, y_train)`; outer CV/Val minimizes out-of-sample risk over `(X_val, y_val)`!"
};

export default function Topic2() {
  return (
    <ComparisonTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
