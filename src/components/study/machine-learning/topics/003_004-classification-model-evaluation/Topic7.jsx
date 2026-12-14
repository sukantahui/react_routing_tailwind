import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic7_files/accuracy_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Accuracy",
  "badgeCategory": "Core Metric • Overall Correctness & Balanced Accuracy",
  "heroSummary": "Accuracy measures the overall fraction of predictions that matched ground truth across ALL classes (`(TP + TN) / N`). Simple and intuitive on balanced datasets with symmetric costs, yet dangerously misleading whenever class imbalance skews priors.",
  "kpis": [
    {
      "label": "Binary Formula",
      "value": "(TP + TN) / N",
      "sub": "Diagonal / Total records"
    },
    {
      "label": "Error Complement",
      "value": "1 − Accuracy",
      "sub": "Zero-One Error Rate"
    },
    {
      "label": "Ideal Condition",
      "value": "~50/50 + Equal Cost",
      "sub": "Symmetric error penalty"
    },
    {
      "label": "Imbalance Cure",
      "value": "Balanced Accuracy",
      "sub": "0.5 × (TPR + TNR)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Classification Accuracy?",
      "body": "Accuracy computes the fraction of all test observations predicted cleanly right (`y_pred == y_true`), summing diagonal cells `(TP + TN)` and dividing by sample size N (`TP + TN + FP + FN`)."
    },
    {
      "heading": "Why Can Accuracy Never Be Trusted Alone on Skewed Data?",
      "body": "Accuracy weights every instance identically regardless of class rarity. In a 98%-Negative dataset, ignoring minority Positives completely STILL nets `98%` Accuracy—masking total model failure!"
    },
    {
      "heading": "How Does Balanced Accuracy Solve Imbalanced Bias Without Changing Formulas Much?",
      "body": "Balanced Accuracy takes the unweighted mean of Per-Class Recall: `0.5 * (Sensitivity + Specificity)`. A useless majority dummy model predicting always `0` scores `0.5 * (0% + 100%) = 50.0%` cleanly instead of fake `98%`!"
    },
    {
      "heading": "When Is Standard Accuracy the Best Headline Metric?",
      "body": "Use Accuracy when classes share roughly equal counts (e.g. balanced coin-toss diagnostics, MNIST 10 balanced digits, symmetric pass/fail batches) AND FP vs FN penalties are comparable."
    }
  ],
  "metaphors": [
    {
      "icon": "📊",
      "title": "Overall Exam Marks %",
      "text": "Getting 85/100 overall answers right tells total hit rate—yet hides whether you bombed ALL 15 trigonometry questions!"
    },
    {
      "icon": "⚖️",
      "title": "Weighted vs Unweighted Class Voting (Balanced Acc)",
      "text": "Plain Accuracy gives 99 votes to the crowd and 1 vote to the minority; Balanced Accuracy gives each class equal 50/50 voice."
    },
    {
      "icon": "🪤",
      "title": "The 99% Always-Safe Mirage",
      "text": "Any dummy rule printing `'No Cancer'` for every patient hits 99.5% Accuracy in healthy populations while failing medicine completely."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Dataset Split",
      "Dummy Majority Acc",
      "Real Useful Model Acc",
      "Balanced Accuracy (Dummy vs Good)"
    ],
    "rows": [
      [
        "50 Pos / 50 Neg (Balanced)",
        "50.0%",
        "88.0%",
        "Dummy: 50.0% | Good: 88.0%"
      ],
      [
        "10 Pos / 90 Neg (Skewed)",
        "90.0%",
        "93.0%",
        "Dummy: 50.0% | Good: 86.0%"
      ],
      [
        "2 Pos / 98 Neg (Extreme)",
        "98.0%",
        "97.5% (Caught 2/2, 2 FP!)",
        "Dummy: 50.0% | Good: 99.0%!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Overall Accuracy",
      "definition": "`(TP + TN) / (TP + TN + FP + FN)` — fraction of all predictions correct.",
      "relevance": "Most widely quoted—and misused—ML statistic."
    },
    {
      "term": "Error Rate",
      "definition": "`(FP + FN) / N = 1 − Accuracy` — total misclassification rate.",
      "relevance": "Symmetric 0-1 loss rate."
    },
    {
      "term": "Balanced Accuracy",
      "definition": "`(TPR + TNR) / 2` in binary; average per-class recall across K classes.",
      "relevance": "Drops dummy constant models straight down to `1/K` (50% binary)."
    },
    {
      "term": "Support Ratio",
      "definition": "Fraction `N_k / N` setting Majority Dummy floor.",
      "relevance": "Always check Accuracy relative to Baseline Support!"
    }
  ],
  "studioMode": "metrics",
  "formulas": [
    {
      "name": "Standard Binary Accuracy",
      "equation": "Accuracy = (TP + TN) / (TP + TN + FP + FN)",
      "notes": "Valid across binary and multi-class (`trace(CM) / N`)."
    },
    {
      "name": "Multi-Class Trace Formula",
      "equation": "Accuracy = ( Σ_{i=1..K} CM[i, i] ) / N",
      "notes": "Equivalently equals Micro-Precision, Micro-Recall, and Micro-F1 in single-label tasks!"
    },
    {
      "name": "Balanced Accuracy Formula",
      "equation": "Balanced Accuracy = (1/K) Σ_{k=1..K} Recall_k = [ TP/(TP+FN) + TN/(TN+FP) ] / 2",
      "notes": "Expose minority failure immediately (`balanced_accuracy_score` in sklearn)."
    },
    {
      "name": "Weighted Imbalance Decomposition",
      "equation": "Accuracy = Prevalence · Sensitivity  +  (1 − Prevalence) · Specificity",
      "notes": "Shows algebraically why rare Prevalence lets Specificity dictate almost 100% of Accuracy!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Test Tracker",
      "title": "Comparing Equal 50/50 Mock Evaluations",
      "detail": "On an evenly balanced 50-Distinction / 50-Merit test batch, Accuracy (`89%`) matched Balanced Accuracy (`89%`) smoothly."
    },
    {
      "location": "Kolkata UPI Anti-Fraud Desk",
      "title": "Look at Row 3 of Table: Lower Accuracy Won!",
      "detail": "Model A (Dummy) got `98.0%` Accuracy; Model B caught 2/2 frauds with 2 minor SMS FPs -> `97.5%` Accuracy yet `99.0%` Balanced Accuracy!"
    },
    {
      "location": "Naihati Crop Leaf Classification",
      "title": "10-Class Balanced Accuracy Audit",
      "detail": "Macro-averaged per-crop recall dropped from `91%` raw Accuracy down to `73%` Balanced Accuracy, spotlighting 2 neglected rare fungal spots."
    },
    {
      "location": "Jadavpur Multi-Class Equivalence",
      "title": "Verifying Micro-F1 == Accuracy",
      "detail": "Student Python check verified `f1_score(y, p, average='micro') == accuracy_score(y, p)` strictly across 4 news classes."
    }
  ],
  "pitfalls": [
    "Celebrating `Accuracy = 94%` on a `93%` Negative dataset (barely +1% gain over predicting constant zero!).",
    "Comparing Accuracy across two test sets that have different positive prevalence ratios.",
    "Thinking `Balanced Accuracy` equals `Precision + Recall / 2` — wrong! Balanced Accuracy averages `Sensitivity (TPR)` and `Specificity (TNR)`!",
    "Reporting `100%` accuracy on `X_train` without holding out unseen `X_test`."
  ],
  "bestPractices": [
    "Always benchmark against `DummyClassifier(strategy='most_frequent')` baseline accuracy.",
    "Pair `accuracy_score` with `balanced_accuracy_score` and `f1_score` on every skewed dataset.",
    "Confirm `(TP+TN)/N` matches `1 - ErrorRate`.",
    "Report accuracy alongside confidence intervals or CV standard deviation (`88.2% ± 2.4%`) on small test sets."
  ],
  "hintPrompt": "Why can `Model B` actually BE far superior to `Model A` on rare fraud detection even though `Model B` has slightly LOWER Accuracy (`97.5% vs 98.0%`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Confusion matrix: `TP = 38, TN = 52, FP = 4, FN = 6`. Compute Accuracy and Error Rate.",
      "options": [
        {
          "label": "A",
          "text": "Accuracy = (38 + 52) / 100 = 90.0%; Error Rate = 10.0%"
        },
        {
          "label": "B",
          "text": "Accuracy = 38 / 42 = 90.5%"
        },
        {
          "label": "C",
          "text": "Accuracy = (38 + 4) / 100 = 42.0%"
        },
        {
          "label": "D",
          "text": "Accuracy = 80.0%"
        }
      ],
      "correct": "A",
      "explanation": "Diagonal hits = 38 + 52 = 90 out of 100 total samples -> 90.0% Accuracy."
    },
    {
      "id": 2,
      "scenario": "How does `balanced_accuracy_score` expose a broken all-negative classifier that gets `99%` raw Accuracy on `1%`-fraud data?",
      "options": [
        {
          "label": "A",
          "text": "Scores `0.5 × (0% Sensitivity + 100% Specificity) = 50.0%`, instantly exposing random-guess failure!"
        },
        {
          "label": "B",
          "text": "Also outputs 99%"
        },
        {
          "label": "C",
          "text": "Outputs 0%"
        },
        {
          "label": "D",
          "text": "Divides by FP"
        }
      ],
      "correct": "A",
      "explanation": "Equal class weighting collapses constant majority dummies cleanly to `50%` (or `1/K`)."
    }
  ],
  "labFileName": "accuracy_lab.py",
  "teacherNote": "Remind Sachin: `classifier.score(X_test, y_test)` in scikit-learn returns **Accuracy** (unlike regressors where `.score()` returns `R²`)—and on imbalanced data, always print `balanced_accuracy_score` right next to it!"
};

export default function Topic7() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
