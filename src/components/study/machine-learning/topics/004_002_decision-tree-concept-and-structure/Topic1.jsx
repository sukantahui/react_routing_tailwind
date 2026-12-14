import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic1_files/supervised_learning_using_decision_trees_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Supervised learning using decision trees",
  "badgeCategory": "Supervised Paradigm • Labeled (X, y) Learning",
  "heroSummary": "Decision Trees belong strictly to Supervised Learning (`fit(X, y)`): they require historical ground-truth labels `y` at every step to score node impurity and find splits that separate real outcomes maximally.",
  "kpis": [
    {
      "label": "Training Input",
      "value": "Paired (X, y_true)",
      "sub": "Zero y -> cannot measure purity!"
    },
    {
      "label": "Task Types",
      "value": "Class & Regression",
      "sub": "Classifier vs Regressor"
    },
    {
      "label": "Split Driver",
      "value": "Impurity Drop in y",
      "sub": "Gini / Entropy / MSE reduction"
    },
    {
      "label": "Eval Metrics",
      "value": "Acc, F1, AUC, RMSE",
      "sub": "Compare y_pred vs y_test"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Is a Decision Tree Strictly Supervised?",
      "body": "Without target labels `y` (`Pass/Fail`, `Approved/Rejected`, `Price ₹`), a node cannot compute class proportions `p_k` or MSE variance—so it would have ZERO clue which feature split helps!"
    },
    {
      "heading": "How Does Target Type Split CART Into Classifier vs Regressor?",
      "body": "Categorical `y` (`0/1` classes) uses **Gini / Entropy** and predicts majority class inside each leaf; Continuous numeric `y` (`HousePrice ₹`) uses **Variance / MSE** reduction and predicts numeric mean!"
    },
    {
      "heading": "How Do Train-Test Splits Apply to Trees?",
      "body": "Trees memorize easily! Always hold back `20%–30%` `X_test, y_test` unseen records so depth/pruning hyper-parameters get tuned against honest generalization, NOT memorized train scores."
    },
    {
      "heading": "When Are Supervised Trees Better Than K-Means?",
      "body": "Whenever historical outcomes `y` already exist and your objective is accurate prediction/risk scoring rather than unlabeled clustering."
    }
  ],
  "metaphors": [
    {
      "icon": "👩‍🏫",
      "title": "Teacher Grading Answer Keys",
      "text": "In clustering (`K-Means`), students sort books with zero tags; in Decision Trees, every training flashcard carries its ground-truth answer on back!"
    },
    {
      "icon": "🎯",
      "title": "Sorting Fruit With Labels Attached",
      "text": "Only because training baskets show `'Ripe'` vs `'Unripe'` tags can the tree discover that `Sweetness >= 7` beats `Weight`!"
    },
    {
      "icon": "🧪",
      "title": "Closed-Book Mock Test",
      "text": "Checking Tree accuracy on `X_train` equals peeking at solved keys; checking `X_test` measures real exam mastery!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Supervised Aspect",
      "`DecisionTreeClassifier`",
      "`DecisionTreeRegressor`",
      "Contrast vs `KMeans`"
    ],
    "rows": [
      [
        "Input Signature",
        "`fit(X_train, y_class)`",
        "`fit(X_train, y_float)`",
        "`fit(X)` (no y!)"
      ],
      [
        "Splitting Criterion",
        "`Gini Impurity` or `Entropy`",
        "`Squared Error (MSE)` / Poisson",
        "Euclidean Distance Inertia"
      ],
      [
        "Leaf Prediction Rule",
        "Majority class vote + `predict_proba`",
        "Arithmetic mean `mean(y_leaf)`",
        "Arbitrary numeric cluster ID"
      ],
      [
        "Verification Metrics",
        "Accuracy, Precision, Recall, F1",
        "RMSE, MAE, R²",
        "WCSS Elbow & Silhouette"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Ground-Truth Target (`y`)",
      "definition": "Known historical outcome guiding node purity calculation during training.",
      "relevance": "Non-negotiable requirement for supervised splits."
    },
    {
      "term": "`predict_proba()`",
      "definition": "Outputs class probability shares matching empirical class frequencies inside the matching leaf.",
      "relevance": "Supports ROC curves and cost-sensitive decision cutoffs!"
    },
    {
      "term": "Classification vs Regression Tree",
      "definition": "Predicts discrete category (`Pass/Fail`) vs continuous number (`₹ Salary`).",
      "relevance": "Choose class matching target data type!"
    },
    {
      "term": "Class Imbalance (`class_weight='balanced'`)",
      "definition": "Up-weights rare positive targets (`2% Fraud`) so Gini splits avoid ignoring minority classes.",
      "relevance": "Essential on skewed real-world supervised datasets!"
    }
  ],
  "studioMode": "anatomy",
  "formulas": [
    {
      "name": "Classifier Leaf Prediction",
      "equation": "ŷ(L) = argmax_c Count(y_i = c : x_i ∈ L)",
      "notes": "Majority vote among training labels reaching leaf L."
    },
    {
      "name": "Regressor Leaf Prediction",
      "equation": "ŷ(L) = (1 / n_L) Σ_{x_i ∈ L} y_i",
      "notes": "Mean target value minimizes leaf squared error."
    },
    {
      "name": "Supervised Impurity Criterion Link",
      "equation": "Score(split) = I(Parent) − [ (N_L/N)·I(Left) + (N_R/N)·I(Right) ]",
      "notes": "Requires knowing `y` counts inside Parent, Left, and Right!"
    },
    {
      "name": "Balanced Weight Adjustment",
      "equation": "w_c = N / (K · N_c)",
      "notes": "Gives minority `FAIL` or `FRAUD` labels proportionate voice during splits."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Academy",
      "title": "Separating Supervised Pass Prediction from Clustering",
      "detail": "Once March Board results `y` arrived, Decision Trees replaced unsupervised clusters to explicitly predict Pass/Fail risks."
    },
    {
      "location": "Kolkata FinTech Credit Team",
      "title": "Fixing Rare Default Blindness With `class_weight`",
      "detail": "With only 4% defaults, default trees predicted ALL Safe (`96% accuracy, 0% recall!`); setting `class_weight='balanced'` uncovered crisp fraud splits."
    },
    {
      "location": "Howrah Warehouse Pricing",
      "title": "Regression Tree Piecewise Averages",
      "detail": "Predicted parcel delivery surcharges neatly across weight/zone brackets with RMSE far lower than flat average."
    },
    {
      "location": "Naihati Hospital Triage",
      "title": "Calibrating Decision Cutoffs Beyond 0.50",
      "detail": "Used leaf probability (`0.30` risk cutoff) cleanly to flag early pneumonia screening rather than defaulting `>= 0.50`."
    }
  ],
  "pitfalls": [
    "Trying to call `DecisionTreeClassifier().fit(X)` without supplying `y` (`TypeError: missing 1 required positional argument: 'y'`).",
    "Using `DecisionTreeRegressor` accidentally on categorical integers `{0: Cat, 1: Dog, 2: Car}`—outputting meaningless fractional `1.33` average classes!",
    "Reporting `100%` `X_train` accuracy as proof a deep Decision Tree works brilliantly!",
    "Ignoring `95% vs 5%` class imbalance where majority-class leaves swallow rare fraud cases completely."
  ],
  "bestPractices": [
    "Always verify `y` dtype cleanly before choosing `Classifier` vs `Regressor`.",
    "Evaluate strictly on held-out `X_test, y_test` using Precision/Recall/F1 or RMSE—never trust training accuracy alone!",
    "Use `stratify=y` during `train_test_split` on imbalanced classification data.",
    "Inspect `predict_proba` alongside hard `.predict()` so threshold cutoffs align with domain costs."
  ],
  "hintPrompt": "Ask yourself: if someone deleted the `y` (`Pass/Fail`) column from our table, could CART still tell whether `Attendance >= 75%` or `Age >= 18` makes a cleaner root split? NO!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You are predicting whether a student will score >= 60 marks vs exact numeric marks (`0..100`). Which scikit-learn estimators fit each task?",
      "options": [
        {
          "label": "A",
          "text": "`DecisionTreeClassifier` for binary Pass/Fail; `DecisionTreeRegressor` for exact numeric marks"
        },
        {
          "label": "B",
          "text": "KMeans for binary; Classifier for continuous marks"
        },
        {
          "label": "C",
          "text": "DecisionTreeRegressor for binary labels strictly"
        },
        {
          "label": "D",
          "text": "Either works identically cleanly"
        }
      ],
      "correct": "A",
      "explanation": "Discrete categories use Classifiers (Gini/Entropy); continuous numeric outcomes use Regressors (MSE/MAE)."
    },
    {
      "id": 2,
      "scenario": "Why can't a Decision Tree run `.fit(X)` without `y`?",
      "options": [
        {
          "label": "A",
          "text": "Split criteria (`Gini`, `Entropy`, `MSE`) directly measure target-label `y` purity inside candidate child partitions!"
        },
        {
          "label": "B",
          "text": "NumPy disables arrays without 2 arguments"
        },
        {
          "label": "C",
          "text": "Because trees perform K-Means first"
        },
        {
          "label": "D",
          "text": "StandardScaler needs `y`"
        }
      ],
      "correct": "A",
      "explanation": "Supervised target labels `y` drive every greedy threshold selection."
    }
  ],
  "labFileName": "supervised_learning_using_decision_trees_lab.py",
  "teacherNote": "Focus carefully on Supervised learning using decision trees (Supervised Paradigm • Labeled (X, y) Learning). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic1 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic1;
