import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic6_files/naive_bayes_classification_workflow_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Naive Bayes classification workflow",
  "badgeCategory": "End-to-End Lifecycle • Training, Inference & Pipeline Integration",
  "heroSummary": "The complete Naive Bayes workflow splits cleanly into two non-iterative stages: (1) Single-pass training to tabulate priors and smoothed likelihood tables on X_train without leakage, and (2) Fast O(d·K) log-space scoring + Log-Sum-Exp normalization on unseen test queries.",
  "kpis": [
    {
      "label": "Training Pass",
      "value": "O(N · d) Single Scan",
      "sub": "Zero gradient descent epochs"
    },
    {
      "label": "Query Latency",
      "value": "O(K · d) Lookups",
      "sub": "Sub-millisecond real-time scoring"
    },
    {
      "label": "Leakage Shield",
      "value": "Fit Scaler/Vocab on Train",
      "sub": "Pipeline inside CV split"
    },
    {
      "label": "Streaming Support",
      "value": ".partial_fit(batch)",
      "sub": "Native online updates"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are the Exact End-to-End Stages of Naive Bayes?",
      "body": "Stage 1: Split data (`train_test_split`, stratified). Stage 2: Fit vectorizer/encoder & choose NB variant strictly on `X_train`. Stage 3: Compute priors `P(C_k)` and smoothed likelihoods `P(x_i | C_k)`. Stage 4: Score queries in log space (`log P(C_k) + Σ log P(x_i|C_k)`), normalize via Log-Sum-Exp, and evaluate via Confusion Matrix / F1 / ROC-AUC."
    },
    {
      "heading": "Why Is Naive Bayes Considered a Fast Production Baseline?",
      "body": "Before tuning deep networks or gradient-boosted ensembles for hours, a Naive Bayes `Pipeline` trains in milliseconds on 100k documents, handles sparse matrices gracefully, resists overfitting with α, and establishes an honest benchmark immediately."
    },
    {
      "heading": "How Do We Guard Against Preprocessing Leakage?",
      "body": "Always bundle `CountVectorizer`/`TfidfVectorizer` or feature binners inside `sklearn.pipeline.make_pipeline(...)` BEFORE cross-validation (`cross_val_score`), ensuring test tokens never peek into training vocabularies or IDF weights."
    },
    {
      "heading": "When Is Naive Bayes Ready for Deployment or Replacement?",
      "body": "Ship Naive Bayes directly when latency, interpretability (inspecting top positive/negative word log-odds!), or online incremental updates dominate; upgrade or stack when complex feature interactions significantly lift held-out F1."
    }
  ],
  "metaphors": [
    {
      "icon": "📋",
      "title": "Two-Phase Library Index vs Fast Lookup",
      "text": "Phase 1 reads every training book once to build neat index cards (Priors + Likelihoods). Phase 2 throws away the bookshelf and classifies new arrivals strictly using those lightweight cards!"
    },
    {
      "icon": "⚡",
      "title": "No Gradient Steering Needed",
      "text": "Logistic Regression hikes downhill step-by-step for 200 iterations; Naive Bayes arrives straight at the analytical answer in ONE counting scan."
    },
    {
      "icon": "🔒",
      "title": "Sealed Pipeline Conveyor Belt",
      "text": "Putting Tokenizer + Alpha-Smoothing + MultinomialNB inside one sealed `Pipeline` prevents test vocabulary leakage automatically."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Workflow Phase",
      "Operations Performed",
      "Complexity",
      "Common Mistake"
    ],
    "rows": [
      [
        "1. Split & Stratify",
        "Separate train/val/test preserving class priors",
        "O(N)",
        "Fitting CountVectorizer BEFORE splitting!"
      ],
      [
        "2. Training (.fit)",
        "Count classes P(C_k) + per-class feature stats / μ,σ²",
        "O(N · d)",
        "Applying StandardScaler to MultinomialNB"
      ],
      [
        "3. Inference (.predict)",
        "Compute log_prior + Σ log_likelihood + Log-Sum-Exp",
        "O(K · d)",
        "Multiplying raw probs without log space"
      ],
      [
        "4. Audit & Tuning",
        "Tune α / var_smoothing via Stratified CV, check F1",
        "O(CV · N · d)",
        "Judging imbalanced spam purely via accuracy"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Single-Pass Counting",
      "definition": "Computing sufficient statistics (counts, sums, squared sums) in one linear pass over training data.",
      "relevance": "Eliminates iterative solver convergence bugs entirely."
    },
    {
      "term": "Sklearn `Pipeline`",
      "definition": "Chained object bundling feature extraction + estimator so `.fit()` respects train/val boundaries.",
      "relevance": "Mandatory safeguard against IDF/vocab leakage."
    },
    {
      "term": "Out-of-Vocabulary (OOV) Masking",
      "definition": "Ignoring unseen test words absent from training vocabulary V during inference.",
      "relevance": "Keeps unknown typos from triggering unhandled errors."
    },
    {
      "term": "Online Learning (`partial_fit`)",
      "definition": "Updating sufficient class & token counts smoothly as live labeled batches arrive.",
      "relevance": "Ideal for dynamic spam streams."
    },
    {
      "term": "Feature Log-Odds Interpretability",
      "definition": "`log P(w|C1) − log P(w|C0)` ranking top positive and negative explanatory features.",
      "relevance": "Easy human auditing of why an email or lead was flagged."
    }
  ],
  "studioMode": "workflow",
  "formulas": [
    {
      "name": "Training Count Accumulation",
      "equation": "N_k = Σ_{y=k} 1 ,   count(x_i, C_k) = Σ_{y=k} x_i",
      "notes": "Simple additive sufficient statistics—supports distributed map-reduce and online streaming."
    },
    {
      "name": "Matrix Inference Form (Vectorized Dot Product!)",
      "equation": "LogScores(X_test) = X_test · W^T + b ,  where W_{k,j} = ln P(w_j|C_k)",
      "notes": "In production, MultinomialNB prediction runs as one fast sparse matrix multiplication!"
    },
    {
      "name": "Online Variance Update (Welford / Running Moments)",
      "equation": "Update mean & variance using running sum Σx and Σx² per class",
      "notes": "Powers `GaussianNB.partial_fit()` smoothly across mini-batches."
    },
    {
      "name": "Complexity Profile",
      "equation": "Train: O(N · d_avg)   |   Test per sample: O(K · d_active)",
      "notes": "Ultra-fast inference even over 50,000 vocabulary columns because zero entries skip multiplication!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore IT Institute Helpdesk",
      "title": "Routing Student Support Tickets in Real Time",
      "detail": "Classifies live WhatsApp/email queries ('Fee Receipt', 'Batch Timing', 'Python Doubt', 'Certificate') in 0.2ms per message using a single pipeline."
    },
    {
      "location": "Kolkata E-Commerce Catalog Ops",
      "title": "Streaming `partial_fit` as Seasonal Products Launch",
      "detail": "Every week Abhronila feeds new festive apparel reviews into an existing MultinomialNB model via `partial_fit`, updating counts without full retraining."
    },
    {
      "location": "Jadavpur Smart Campus IoT",
      "title": "Deploying Tiny Edge Classifier on Raspberry Pi",
      "detail": "Because only `theta_`, `var_`, and `priors` arrays exist post-training, memory footprint stays under 4 KB!"
    },
    {
      "location": "Ichapur Clinic Feedback Audit",
      "title": "Explaining Top Complaint Keywords via Log-Odds",
      "detail": "Inspecting `feature_log_prob_` exposes exact terms ('waiting', 'billing') driving negative feedback alerts."
    }
  ],
  "pitfalls": [
    "Fitting `TfidfVectorizer` on the whole dataset BEFORE `train_test_split`, leaking test IDF statistics into training.",
    "Passing test queries with NaNs or unseen text categories without matching column preprocessing.",
    "Forgetting `classes=[...]` on the very first call to `.partial_fit()`.",
    "Evaluating skewed fraud/spam classifiers using only Accuracy instead of Precision, Recall, and F1."
  ],
  "bestPractices": [
    "Wrap vectorizer/encoder + Naive Bayes inside `Pipeline` and tune `alpha` via `StratifiedKFold` `GridSearchCV`.",
    "Always benchmark Naive Bayes first as your fast Baseline Model before trying heavy Random Forests or BERT.",
    "Inspect top positive/negative `log_odds` weights to catch spurious data leaks (like folder IDs or signatures).",
    "Save trained lightweight sufficient statistics cleanly with `joblib` or JSON."
  ],
  "hintPrompt": "Why can Multinomial Naive Bayes predict over a 50,000-word dictionary as fast as a Linear Model (`X_test @ W^T + b`) using sparse dot products?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "While building a Spam detector, a student runs `TfidfVectorizer().fit_transform(X_all)` BEFORE `train_test_split()`. What bug occurred?",
      "options": [
        {
          "label": "A",
          "text": "Data leakage: test vocabulary & IDF weights leaked into training evaluation"
        },
        {
          "label": "B",
          "text": "Zero-frequency crash guarantees α=0"
        },
        {
          "label": "C",
          "text": "Underflow inside Log-Sum-Exp"
        },
        {
          "label": "D",
          "text": "Gaussian variance dropped to negative"
        }
      ],
      "correct": "A",
      "explanation": "Always wrap vectorizer + NB inside an `sklearn.pipeline.Pipeline` fit strictly on `X_train`."
    },
    {
      "id": 2,
      "scenario": "What happens when deploying an already-trained Naive Bayes model vs KNN to score 1,000 live queries per second?",
      "options": [
        {
          "label": "A",
          "text": "Naive Bayes executes fast O(K·d) table/dot lookups without scanning N training points; KNN scales poorly at O(N·d)"
        },
        {
          "label": "B",
          "text": "KNN is faster because it has no math"
        },
        {
          "label": "C",
          "text": "Both must scan every training record per query"
        },
        {
          "label": "D",
          "text": "Naive Bayes needs GPU gradient descent at test time"
        }
      ],
      "correct": "A",
      "explanation": "Naive Bayes compresses training data into tiny parametric tables, yielding sub-millisecond query latency."
    }
  ],
  "labFileName": "naive_bayes_classification_workflow_lab.py",
  "teacherNote": "Have Sachin run `PurePythonNaiveBayes` first before ever touching scikit-learn—writing `.fit()` in 20 lines removes all mystery about what `MultinomialNB` computes inside!"
};

export default function Topic6() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
