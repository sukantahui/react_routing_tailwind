import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic4_files/choosing_the_value_of_k_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Choosing the value of K",
  "badgeCategory": "Hyperparameter Tuning • Bias–Variance Tradeoff",
  "heroSummary": "Hyperparameter K governs how smooth or jagged KNN's decision surface becomes. Explore why K=1 overfits individual noisy training outliers (High Variance), why huge K=N washes away local islands (High Bias), and how cross-validation & odd integers identify the optimal sweet-spot K*.",
  "kpis": [
    {
      "label": "Small K (e.g. K=1)",
      "value": "High Variance",
      "sub": "Jagged boundaries; hugs noise"
    },
    {
      "label": "Large K (e.g. K→N)",
      "value": "High Bias",
      "sub": "Over-smoothed; swallows minorities"
    },
    {
      "label": "Heuristic Start",
      "value": "Odd K ≈ √N",
      "sub": "Avoid ties + quick baseline"
    },
    {
      "label": "Optimal Method",
      "value": "K-Fold CV Sweep",
      "sub": "Plot Val Error vs K U-curve"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does Choosing K Control Inside KNN?",
      "body": "K controls neighborhood voting size (regularization smoothness!). Smaller K makes boundaries intricate and sensitive to individual examples; larger K expands neighborhood radius, smoothing irregular islands away."
    },
    {
      "heading": "Why Do Both Tiny K=1 and Huge K=N Fail on Unseen Data?",
      "body": "At K=1, one noisy outlier point captures a tiny enemy island around itself (Overfitting / High Variance, 0% training error yet unstable test accuracy). As K approaches N, every query simply votes with the dominant global majority (Underfitting / High Bias)."
    },
    {
      "heading": "How Should You Select K Rigorously?",
      "body": "Pick an odd starting heuristic around `√N` for intuition, then run Stratified K-Fold Cross-Validation sweeping odd values `K = [1, 3, 5, ..., 21]`, choosing the K minimizing Validation Error (or maximizing F1/AUC)."
    },
    {
      "heading": "When Should You Prefer Slightly Larger Odd K Despite Ties on Validation?",
      "body": "Whenever K=5 and K=7 achieve nearly identical cross-validation accuracy, prefer smoother K=7 cleanly for stronger noise resilience and finer probability steps."
    }
  ],
  "metaphors": [
    {
      "icon": "🗣️",
      "title": "Asking 1 Stranger vs 5 Locals vs Entire City",
      "text": "Asking 1 bystander in Kolkata might hit a tourist (noisy 1-NN). Asking 5 nearby shopkeepers gives accurate local directions. Polling the entire city averages out neighborhood nuance cleanly."
    },
    {
      "icon": "🌫️",
      "title": "Camera Blur Slider",
      "text": "K=1 renders razor-sharp grainy pixels including dust specks; optimal K=5 removes dust cleanly while keeping object shapes crisp; K=99 blurs the whole photo into gray fog."
    },
    {
      "icon": "📈",
      "title": "Validation U-Curve Sweet Spot",
      "text": "Training error creeps steadily UP from 0% as K rises — never judge K on Training Error! Judge solely on the U-shaped Validation Error valley!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "K Regime",
      "Train Error",
      "Decision Boundary",
      "Failure / Risk Mode",
      "Diagnostic Label"
    ],
    "rows": [
      [
        "K = 1",
        "0.0% (Fake Perfect!)",
        "Wild, spiky Voronoi islands",
        "Surrenders to single noisy labels",
        "Overfitting / High Variance"
      ],
      [
        "Sweet Spot (e.g., K=5–9)",
        "Low & Honest",
        "Smoothly curves around true clusters",
        "Balanced error & generalization",
        "Optimal Bias–Variance Fit"
      ],
      [
        "Huge K -> N",
        "High (~Majority %)",
        "Disappears -> global constant label",
        "Ignores valid local pockets & minorities",
        "Underfitting / High Bias"
      ],
      [
        "Even Binary K (e.g., K=4)",
        "Moderate",
        "Ambiguous ties on 2-vs-2 split",
        "Unpredictable random/order tie breaks",
        "Tie Hazard (Use Odd K!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Bias–Variance Tradeoff in KNN",
      "definition": "Inverse relationship between model flexibility (small K -> low bias, high variance) and smoothing (large K -> low variance, high bias).",
      "relevance": "Classic visual U-shaped validation error curve."
    },
    {
      "term": "Effective Degrees of Freedom (N / K)",
      "definition": "Rough measure of KNN flexibility showing smaller K retains ~N/K local parameters.",
      "relevance": "Explains mathematically why raising K acts as regularization!"
    },
    {
      "term": "Elbow / U-Curve Validation Plot",
      "definition": "Graph plotting Validation Error (y-axis) against odd candidate K values (x-axis) to spot the lowest error trough.",
      "relevance": "Standard experimental workflow for choosing K*."
    },
    {
      "term": "Odd-K Convention",
      "definition": "Choosing odd K (1, 3, 5, 7, ...) in binary classification so strict majority always emerges without ties.",
      "relevance": "Eliminates arbitrary order-dependent tie resolution cleanly."
    }
  ],
  "studioMode": "k_selection_bias_variance",
  "formulas": [
    {
      "name": "Rule-of-Thumb Starting Anchor",
      "equation": "K_init ≈ odd( √N )",
      "notes": "Remember: √N is ONLY a fast starting baseline for manual exercises (e.g., N=100 -> K=9 or 11); real production always picks K* via Cross-Validation!"
    },
    {
      "name": "Probability Resolution Quantization",
      "equation": "Min Step Δp = 1 / K   (for Uniform Voting)",
      "notes": "K=1 emits only {0.0, 1.0}; K=5 emits {0.0, 0.2, 0.4, 0.6, 0.8, 1.0}."
    }
  ],
  "caseStudies": [
    {
      "location": "Jadavpur Clinical Screening Cohort",
      "title": "Fixing Noisy 1-NN Overfitting via 5-Fold CV",
      "detail": "Abhronila saw K=1 achieve 100% Training Accuracy yet only 71% Test Accuracy due to 3 mislabeled clinic rows. Sweeping odd K via CV settled on K=7, jumping Test Accuracy to 89%!"
    },
    {
      "location": "Barrackpore Tuition Batch Classification",
      "title": "Why Even K=4 Created Arbitrary Tie Flips",
      "detail": "On a 2-Fail vs 2-Pass tie, uniform K=4 simply picked whichever row happened to appear earlier in the CSV! Switching to odd K=5 eliminated dataset-order randomness completely."
    }
  ],
  "pitfalls": [
    "Picking `K = 1` because Training Accuracy printed `100.0%`!",
    "Using even `K = 2, 4, 6` on binary tasks with uniform voting — causes arbitrary tie breaks!",
    "Selecting `K*` directly against final Test accuracy instead of Cross-Validation / Validation folds."
  ],
  "bestPractices": [
    "Always evaluate odd values `K = range(1, 25, 2)` inside `cross_val_score` or `GridSearchCV` (inside the Scaling Pipeline!).",
    "Plot BOTH Training Error and Validation Error vs `K` to verify underfitting vs overfitting visually.",
    "Consider `K` bounded cleanly well below minority class total count so rare classes don't get mathematically outvoted!"
  ],
  "hintPrompt": "Think carefully: Suppose a binary dataset of N = 100 rows has ONLY 4 examples of Class 1 (96 Class 0). If you blindly follow the rule `K ≈ √N = 11`, can Class 1 EVER win a uniform majority vote anywhere in space?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You sweep K across [1, 3, 5, 9, 25, 80] on N=100 training rows. Training error prints [0%, 4%, 6%, 9%, 15%, 38%], and Validation error prints [22%, 14%, 11%, 10%, 16%, 39%]. Which K represents optimal selection and why?",
      "options": [
        {
          "label": "A",
          "text": "K = 9 (lowest Validation Error 10% in the bias-variance U-trough)"
        },
        {
          "label": "B",
          "text": "K = 1 (0% Training Error)"
        },
        {
          "label": "C",
          "text": "K = 80 (smoothest largest K)"
        },
        {
          "label": "D",
          "text": "K = 25"
        }
      ],
      "correct": "A",
      "explanation": "K=1 overfits (22% val error), K=80 underfits (39% val error), and K=9 sits cleanly at the minimum validation error trough."
    },
    {
      "id": 2,
      "scenario": "Why is K = √100 ≈ 11 harmful if Minority Class 1 has only 4 training instances total?",
      "options": [
        {
          "label": "A",
          "text": "Even if all 4 rare positives gather right next to query, 7 Class-0 points still join and outvote them 7 to 4!"
        },
        {
          "label": "B",
          "text": "Python refuses K larger than minority count"
        },
        {
          "label": "C",
          "text": "Distance turns negative"
        },
        {
          "label": "D",
          "text": "All 4 positives become 100%"
        }
      ],
      "correct": "A",
      "explanation": "When K exceeds twice the minority class size cleanly under uniform votes, minority class loses every possible majority vote!"
    }
  ],
  "labFileName": "choosing_the_value_of_k_lab.py",
  "teacherNote": "Never trust Training Accuracy to choose K! At K = 1 every point votes for itself at distance zero, guaranteeing a deceptive 100% training score even on pure coin-flip random noise!"
};

export default function Topic4() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
