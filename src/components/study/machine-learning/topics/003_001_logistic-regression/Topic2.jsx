import React from "react";
import LogRegTopicShell from "../../logreg/LogRegTopicShell";
import labCode from "./topic2_files/multiclass_classification_basic_idea_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Multiclass classification (basic idea)",
  "badgeCategory": "Extended Classification • K >= 3 Classes",
  "heroSummary": "Real-world categorization frequently exceeds Yes/No: predicting Fail/Pass/Distinction, Blood Groups, or Product Tiers requires K >= 3 mutually exclusive classes. Explore One-vs-Rest (OvR) binary decomposition versus Softmax Multinomial normalization summing to 100%.",
  "kpis": [
    {
      "label": "Class Count",
      "value": "K ≥ 3 Labels",
      "sub": "One strictly active category"
    },
    {
      "label": "OvR Strategy",
      "value": "K Binary Models",
      "sub": "Each class vs combined rest"
    },
    {
      "label": "Softmax Output",
      "value": "Σ P_k = 1.000",
      "sub": "Normalized joint distribution"
    },
    {
      "label": "Hard Decision",
      "value": "argmax_k P_k",
      "sub": "Pick highest probability class"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Multiclass Classification?",
      "body": "Multiclass classification assigns each observation into exactly one category among K >= 3 mutually exclusive classes (e.g., Grade: Fail, Pass, Distinction). Unlike Multi-Label tagging, only one class wins per item."
    },
    {
      "heading": "Why Can't One Sigmoid Score Separate 3+ Classes?",
      "body": "A single scalar p ∈ (0, 1) has only one cutoff direction (above/below). Separating 3, 5, or 10 distinct clusters demands either K separate class scores or K binary sub-classifiers."
    },
    {
      "heading": "How Do One-vs-Rest (OvR) and Softmax Work?",
      "body": "OvR trains K independent binary classifiers ('Class k vs Not-Class-k') and picks the highest confidence. Softmax (Multinomial Logistic Regression) computes K logits z_k and normalizes e^(z_k) / Σ e^(z_j) simultaneously so all class probabilities strictly sum to 1.0."
    },
    {
      "heading": "When to Prefer Softmax Over OvR",
      "body": "Modern Logistic Regression defaults to Multinomial Softmax because it outputs coherent calibrated probabilities summing to 1.0 and trains all class boundaries jointly with Cross-Entropy loss."
    }
  ],
  "metaphors": [
    {
      "icon": "🏆",
      "title": "Podium Winner (Mutually Exclusive)",
      "text": "Only one athlete wins Gold in the 100m final — classes compete so their Softmax shares sum cleanly to 100%."
    },
    {
      "icon": "🎯",
      "title": "One-vs-Rest Tournament",
      "text": "Imagine 3 judges each answering just one Yes/No question: 'Is it Fail?', 'Is it Pass?', 'Is it Distinction?' — highest 'Yes' score takes the trophy."
    },
    {
      "icon": "🍕",
      "title": "Whole Pizza Slicing (Softmax)",
      "text": "No matter how large raw scores look, Softmax cuts one fixed 100% pizza across all K competing classes."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "One-vs-Rest (OvR)",
      "Multinomial / Softmax"
    ],
    "rows": [
      [
        "Binary Sub-models",
        "K separate classifiers (Class k vs Rest)",
        "Single unified K-logit model"
      ],
      [
        "Probability Sum",
        "Individual sigmoids do NOT sum to 1 (normalized afterwards)",
        "Strictly Σ_{k=1}^K P_k = 1.0 automatically"
      ],
      [
        "Training Objective",
        "K independent Binary Log-Loss fits",
        "Joint Categorical Cross-Entropy Loss"
      ],
      [
        "Best Fit Case",
        "Easy wrapper for pure binary algorithms (like SVM)",
        "Default standard for Logistic Regression & Neural Nets"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "One-vs-Rest (OvR)",
      "definition": "Heuristic decomposing K-class classification into K binary classifiers, each pitting one class against all others combined.",
      "relevance": "Bridges binary classifiers cleanly to K >= 3 classes."
    },
    {
      "term": "One-vs-One (OvO)",
      "definition": "Trains K(K-1)/2 pairwise classifiers separating every pair of classes and takes majority vote.",
      "relevance": "Fast per pair for small datasets, scales quadratically for large K."
    },
    {
      "term": "Softmax Function",
      "definition": "Exponential normalizer exp(z_k) / sum_j exp(z_j) mapping K real logits into a valid K-class probability simplex.",
      "relevance": "Direct multiclass generalization of binary Sigmoid!"
    },
    {
      "term": "Multi-Label vs Multiclass",
      "definition": "Multiclass allows ONE active label out of K; Multi-Label allows MULTIPLE simultaneous tags per item.",
      "relevance": "Frequent exam & interview trap."
    }
  ],
  "studioMode": "multiclass_ovr",
  "formulas": [
    {
      "name": "Softmax Normalization (K Classes)",
      "equation": "P(Y = k | x) = e^(z_k) / Σ_{j=1}^K e^(z_j),   Σ P_k = 1",
      "notes": "Notice for K=2 with one reference logit z_0=0, Softmax reduces algebraically to the binary Sigmoid σ(z_1)!"
    },
    {
      "name": "Categorical Cross-Entropy Loss",
      "equation": "L = - Σ_{k=1}^K y_k · ln(P_k)",
      "notes": "One-hot indicator y_k zeroes out everything except -ln(P_true_class)."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata University Result Portal",
      "title": "3-Tier Academic Prediction (Fail / Second Class / First Class)",
      "detail": "Susmita modeled attendance and internal labs with Multinomial Softmax, noticing OvR scores sometimes summed to 1.42 before Softmax properly balanced probabilities to 1.00."
    },
    {
      "location": "Chandan Pukur Agri-Tech Coop",
      "title": "4-Grade Jute Quality Sorting",
      "detail": "Swadeep built 4 OvR classifiers sorting fiber samples into Grade A/B/C/D and compared runtime against K*(K-1)/2 = 6 OvO classifiers."
    }
  ],
  "pitfalls": [
    "Confusing Multiclass (1 winner among 3+ choices) with Multi-Label (e.g., movie tagged Action + Thriller simultaneously).",
    "Forgetting numerical stability in Softmax: computing `exp(z_k)` directly overflows when `z = 1000` unless subtracting `max(z)` first.",
    "Training K OvR binary models on imbalanced sets and comparing raw probabilities without calibration."
  ],
  "bestPractices": [
    "Always apply the Log-Sum-Exp shift `exp(z_k - max(z))` inside custom Softmax code to prevent OverflowError.",
    "Check the K×K Confusion Matrix per class rather than overall accuracy so rare categories are not ignored.",
    "Use Stratified splits across all K classes during validation."
  ],
  "hintPrompt": "Suppose Softmax produces logits [z_A = 2.0, z_B = 1.0, z_C = -1.0]. Subtracting max(z) = 2.0 gives [0, -1, -3] before taking exp(). Does subtracting a constant change the final Softmax probabilities at all?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "For K = 5 distinct classes, how many binary classifiers are required under One-vs-Rest (OvR) vs One-vs-One (OvO)?",
      "options": [
        {
          "label": "A",
          "text": "OvR needs 5 models; OvO needs 5×4/2 = 10 models"
        },
        {
          "label": "B",
          "text": "OvR needs 10; OvO needs 5"
        },
        {
          "label": "C",
          "text": "Both need 5"
        },
        {
          "label": "D",
          "text": "Both need 25"
        }
      ],
      "correct": "A",
      "explanation": "OvR builds 1 classifier per class (K); OvO builds 1 per unordered pair K(K-1)/2."
    },
    {
      "id": 2,
      "scenario": "What happens if an OvR setup gets confidence probabilities [0.72, 0.65, 0.40] for 3 classes?",
      "options": [
        {
          "label": "A",
          "text": "Their sum (1.77) exceeds 1, so argmax picks Class 0 or renormalizes"
        },
        {
          "label": "B",
          "text": "Python throws ZeroDivisionError"
        },
        {
          "label": "C",
          "text": "Every class gets predicted as positive simultaneously"
        },
        {
          "label": "D",
          "text": "Only Class 2 is valid"
        }
      ],
      "correct": "A",
      "explanation": "Independent OvR sigmoids are unnormalized across classes; Softmax fixes this directly."
    }
  ],
  "labFileName": "multiclass_classification_basic_idea_lab.py",
  "teacherNote": "Remember the golden rule: Multiclass uses Softmax because classes compete over one 100% pie; Multi-label uses independent Sigmoids because multiple tags can be active together!"
};

export default function Topic2() {
  return (
    <LogRegTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
