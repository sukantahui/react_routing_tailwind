import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic6_files/knn_classification_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "KNN classification",
  "badgeCategory": "Complete Pipeline • Fit, Scale, Tune & Evaluate",
  "heroSummary": "Synthesize the end-to-end KNN Classification lifecycle in practice: stratified splitting, StandardScaler pipeline encapsulation, cross-validated K & metric selection, non-linear decision contours, `.predict_proba()`, and Confusion Matrix evaluation.",
  "kpis": [
    {
      "label": "Pipeline Pattern",
      "value": "Scaler → KNN",
      "sub": "Prevents test scaling leakage"
    },
    {
      "label": "Multiclass Support",
      "value": "Native K >= 3",
      "sub": "Zero OvR wrapper needed"
    },
    {
      "label": "Boundary Power",
      "value": "Non-Linear Contour",
      "sub": "Solves XOR & nested rings natively"
    },
    {
      "label": "Key Eval Check",
      "value": "Confusion + F1",
      "sub": "Never rely on K=1 train acc"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Complete KNN Classification Workflow?",
      "body": "Clean labeled dataset -> Stratified Train/Test split -> Encapsulate Imputer + OneHot/StandardScaler inside Pipeline -> Cross-validate `(n_neighbors, p, weights)` on Training folds -> Evaluate locked Pipeline once on held-out Test split with Confusion Matrix & Classification Report."
    },
    {
      "heading": "Why Does Pipeline Encapsulation Matter More in KNN Than Nearly Any Algorithm?",
      "body": "Because KNN relies strictly on scaled distances AND lazy memory! Fitting a scaler before splitting leaks test spread, while forgetting `.transform()` at serving puts query points in raw ₹ rupees against standardized Z-scores!"
    },
    {
      "heading": "How Does KNN Classify Multi-Class vs Imbalanced Targets?",
      "body": "KNN handles 3+ categories natively without OvR tricks. For imbalanced targets, tune threshold `τ` cleanly on `.predict_proba()[:, 1]` or inspect `Precision/Recall/F1` per class alongside distance weights."
    },
    {
      "heading": "When Is KNN Classification Ready for Deployment?",
      "body": "Once Validation curves verify no K=1 overfitting, test metrics outperform Dummy Most-Frequent baseline decisively, inference latency meets production SLA, and input column order/types are schema-validated."
    }
  ],
  "metaphors": [
    {
      "icon": "🏗️",
      "title": "Sealed Assembly Pipe (No Test Leakage)",
      "text": "Putting StandardScaler + KNN inside one locked Pipeline ensures every test and live customer travels down identical preprocessing tracks automatically."
    },
    {
      "icon": "🎨",
      "title": "Painting Organic Non-Linear Islands",
      "text": "Notice how KNN paints smooth islands around concentric clusters or diagonal rivers effortlessly — zero polynomial guesswork needed!"
    },
    {
      "icon": "📊",
      "title": "Jury Scorecard (.predict_proba)",
      "text": "Rather than shouting just 'Approve!', `.predict_proba()` reports '4 of 5 nearby peers approved (80%)' — supporting smart threshold policies."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Stage",
      "Wrong / Leaky Habit",
      "Correct Production Engineering"
    ],
    "rows": [
      [
        "1. Data Split",
        "Scale full X then `train_test_split`",
        "Split FIRST (`stratify=y`), scale ONLY on `X_train`"
      ],
      [
        "2. Pipeline",
        "Manual scaler separate from `knn` (easy mismatch)",
        "`Pipeline([('scaler', StandardScaler()), ('knn', KNeighborsClassifier())])`"
      ],
      [
        "3. Model Selection",
        "Pick K=1 with 100% Training Acc",
        "5-Fold CV Grid Search across odd K, `weights`, and `p`"
      ],
      [
        "4. Evaluation",
        "Raw Accuracy only on 95/5 skewed data",
        "Confusion Matrix, Precision, Recall, F1, Baseline comparison"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sklearn Pipeline (`make_pipeline`)",
      "definition": "Sequential estimator bundling transformers (Imputer, Scaler) and classifier (`KNeighborsClassifier`) as one atomic artifact.",
      "relevance": "Prevents test leakage and train–serve skew permanently."
    },
    {
      "term": "GridSearchCV",
      "definition": "Systematic K-Fold validation sweep searching combinations like `knn__n_neighbors` and `knn__p` across training data.",
      "relevance": "Finds optimal K*, metric p*, and weighting reproducibly."
    },
    {
      "term": "Stratified Split",
      "definition": "Train/test partitioning conserving identical percentage of every class across both splits.",
      "relevance": "Guarantees minority neighborhoods exist proportionally in train & test."
    },
    {
      "term": "Non-Parametric Boundary",
      "definition": "Adaptive piecewise surface formed organically by stored clusters rather than preset formula weights.",
      "relevance": "Excels on irregular moons, spirals, and multi-island classes."
    }
  ],
  "studioMode": "voting_tiebreak",
  "formulas": [
    {
      "name": "Standardized Query Pipeline Transform",
      "equation": "x_s = (x - μ_train) / σ_train   ->   d_j = √Σ(x_s - x_train_s,j)²",
      "notes": "Both stored references and unseen queries sit strictly in identical Z-score coordinates!"
    },
    {
      "name": "Probabilistic Prediction With Threshold Tuning",
      "equation": "ŷ = 1  if  ( Σ_{i∈N_K, y_i=1} w_i ) / ( Σ_{i∈N_K} w_i ) ≥ τ",
      "notes": "Custom threshold τ works cleanly over KNN probability scores just like Logistic Regression!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Fintech KYC Verification",
      "title": "Clean End-to-End Stratified KNN Pipeline",
      "detail": "Debangshu fixed an early leaky script where `StandardScaler` ran before `train_test_split`, switching to a single atomic Pipeline with 5-Fold GridSearchCV (`K=7, p=1, distance`) hitting 91.4% F1 cleanly."
    },
    {
      "location": "Ichapur Medical Lab Triage",
      "title": "Custom τ=0.40 Alert on K=5 Risk Votes",
      "detail": "Even when only 2 out of 5 nearest clinical records were Positive (`p = 0.40`), tuning cutoff τ = 0.35 caught critical edge cases early without hurting overall clarity."
    }
  ],
  "pitfalls": [
    "Applying `StandardScaler` to the entire dataset BEFORE splitting Train/Test (Data Leakage!).",
    "Evaluating `KNeighborsClassifier` without checking whether a simple Dummy Classifier beats or ties it on skewed labels.",
    "Saving ONLY `knn.pkl` without saving `scaler.pkl` — new incoming inputs break completely!"
  ],
  "bestPractices": [
    "Bundle `SimpleImputer`, `OneHotEncoder`/`StandardScaler`, and `KNeighborsClassifier` inside ONE `Pipeline`.",
    "Compare fitted KNN side-by-side against `DummyClassifier` AND `LogisticRegression` on exact same CV folds.",
    "Verify `.predict()` speed against latency requirements before shipping large training sets."
  ],
  "hintPrompt": "Think quickly: A student runs `GridSearchCV` on `KNeighborsClassifier` over `X_scaled` where `X_scaled` was created BEFORE cross-validation began. Why is that validation score subtly optimistic?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In a `Pipeline([('scaler', StandardScaler()), ('knn', KNeighborsClassifier())])`, what parameter syntax passes candidate `K = [3, 5, 7]` into `GridSearchCV`?",
      "options": [
        {
          "label": "A",
          "text": "{'knn__n_neighbors': [3, 5, 7]}"
        },
        {
          "label": "B",
          "text": "{'n_neighbors': [3, 5, 7]}"
        },
        {
          "label": "C",
          "text": "{'scaler__k': [3, 5, 7]}"
        },
        {
          "label": "D",
          "text": "{'knn.k': [3, 5, 7]}"
        }
      ],
      "correct": "A",
      "explanation": "Sklearn Pipeline uses double underscore `<step_name>__<param_name>` syntax."
    },
    {
      "id": 2,
      "scenario": "Why do we compare `KNeighborsClassifier` on equal CV folds against `LogisticRegression` cleanly?",
      "options": [
        {
          "label": "A",
          "text": "If linear Logistic Regression ties non-parametric KNN at 92%, simpler faster O(d) Logistic Regression wins deployment cleanly!"
        },
        {
          "label": "B",
          "text": "KNN cannot classify binary problems"
        },
        {
          "label": "C",
          "text": "Logistic Regression uses distance internally"
        },
        {
          "label": "D",
          "text": "KNN requires MSE loss"
        }
      ],
      "correct": "A",
      "explanation": "Benchmarking confirms whether local non-linear flexibility justifies lazy memory and O(N·d) serving overhead."
    }
  ],
  "labFileName": "knn_classification_lab.py",
  "teacherNote": "Always check two habits in student notebooks: did you drop arbitrary ID numbers first, and is your StandardScaler safely tucked INSIDE your CV Pipeline rather than fitted before splitting?"
};

export default function Topic6() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
