import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic1_files/instance_based_learning_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Instance-based learning",
  "badgeCategory": "Learning Paradigm • Lazy vs Eager Computation",
  "heroSummary": "Unlike 'Eager' algorithms (Linear/Logistic Regression, Decision Trees) that condense training examples into formulas and discard raw rows, KNN is an 'Instance-Based (Lazy) Learner' that skips optimization at training time and delays all computation until inference queries arrive.",
  "kpis": [
    {
      "label": "Training Cost",
      "value": "O(1) / Memorize",
      "sub": "Zero parameter fitting"
    },
    {
      "label": "Query Latency",
      "value": "O(N·d) Brute Scan",
      "sub": "Scales with dataset size N"
    },
    {
      "label": "Memory Storage",
      "value": "Full N × d Matrix",
      "sub": "Keeps instances permanently"
    },
    {
      "label": "Online Updates",
      "value": "Instant Append",
      "sub": "No full model retrain needed"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Instance-Based (Lazy) Learning?",
      "body": "Instance-based learning memorizes raw training instances verbatim during `.fit()` instead of compressing data into abstract weights or split rules, performing distance comparisons lazily only when `.predict(query)` is requested."
    },
    {
      "heading": "Why Contrast Lazy Learners With Eager Learners?",
      "body": "Eager learners spend compute upfront minimizing loss functions so live user requests return in microseconds without retaining training rows. Lazy learners do the opposite: zero training work, heavy query-time scan!"
    },
    {
      "heading": "How Do Spatial Data Structures Speed Up Lazy Lookup?",
      "body": "For small dimensions (`d <= 20`), organizing instances into **KD-Trees** or **Ball-Trees** prunes distant branches during search, cutting query lookup closer toward `O(log N)` instead of brute `O(N)`."
    },
    {
      "heading": "When Does Instance-Based Learning Shine vs Struggle?",
      "body": "Shines when labeled data evolves every hour (instant append without retraining!) and dataset N is moderate; struggles in real-time high-throughput backends serving 5 million historical rows per query."
    }
  ],
  "metaphors": [
    {
      "icon": "📖",
      "title": "Open-Book Memorizer vs Closed-Book Formula Thinker",
      "text": "An Eager learner studies all semester to derive compact formulas and leaves textbooks at home. A Lazy learner does zero study beforehand and flips through the entire heavy textbook every single exam question!"
    },
    {
      "icon": "🗂️",
      "title": "Filing Cabinet of Past Medical Charts",
      "text": "Wait zero seconds to build rules; when a new Barrackpore patient walks in, walk down the cabinet pulling the 5 closest charts."
    },
    {
      "icon": "➕",
      "title": "Zero-Cost Streaming Updates",
      "text": "Adding 50 new student rows to a lazy store happens in milliseconds — no gradient epochs needed!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "Lazy / Instance-Based (KNN)",
      "Eager / Model-Based (Logistic, Trees)"
    ],
    "rows": [
      [
        "Training `.fit()` Work",
        "Minimal — store / index array X, y",
        "High — optimize global weights / tree splits"
      ],
      [
        "Inference `.predict()` Cost",
        "High — compares against N stored instances",
        "Ultra-Fast — evaluates fixed formula O(d) / O(depth)"
      ],
      [
        "RAM / Disk Deployment",
        "Large (ships entire training dataset)",
        "Tiny (ships compact weights / tree nodes)"
      ],
      [
        "Privacy / Compliance",
        "Must retain actual training rows (GDPR risk!)",
        "Discards raw rows cleanly after `.fit()`"
      ],
      [
        "Adding New Labeled Data",
        "Append directly to memory in O(1)",
        "Requires partial or full re-training"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Lazy Learner",
      "definition": "Algorithm postponing generalization computations until query evaluation time (e.g., KNN, Locally Weighted Regression).",
      "relevance": "Zero training cost traded for query-time CPU work."
    },
    {
      "term": "Eager Learner",
      "definition": "Algorithm synthesizing a compact global function from training data before seeing any test query (Logistic Regression, SVM, Trees).",
      "relevance": "Ideal for ultra-low-latency production APIs."
    },
    {
      "term": "KD-Tree (K-Dimensional Tree)",
      "definition": "Binary spatial partitioning tree splitting coordinate axes iteratively to accelerate nearest-neighbor search in low dimensions.",
      "relevance": "Default scikit-learn acceleration structure (`algorithm='auto'`)."
    },
    {
      "term": "Ball-Tree",
      "definition": "Hierarchical tree enclosing point subsets inside hyperspheres rather than axis boxes, outperforming KD-Trees when `d` exceeds ~15–20.",
      "relevance": "Handles curved metrics and moderate dimensions cleaner than KD-Trees."
    }
  ],
  "studioMode": "knn_overview",
  "formulas": [
    {
      "name": "Brute-Force Inference Complexity (M Queries)",
      "equation": "Fit Cost: O(1)   |   Query Cost: O(M · N · d)",
      "notes": "Notice every test sample scans all N training rows across d coordinates!"
    },
    {
      "name": "Space Complexity Comparison",
      "equation": "RAM_KNN = O(N · d) floats   vs   RAM_LogReg = O(d) floats",
      "notes": "Notice KNN memory footprint scales with every historical training row kept alive."
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake Support Ticket Matcher",
      "title": "Instant New-Incident Matching Without Nightly Retrains",
      "detail": "Debangshu embedded ticket metrics into an instance store so freshly resolved outage incidents immediately helped classify incoming alerts 10 seconds later without retraining pipelines."
    },
    {
      "location": "Kolkata Mobile App Backend Crisis",
      "title": "Replacing 2M-Row Brute KNN After Timeout Outage",
      "detail": "An unoptimized `N=2,000,000` KNN API took 4.2 seconds per user tap (`O(N·d)`) — switching to parametric Logistic Regression cut latency to 0.08 milliseconds!"
    }
  ],
  "pitfalls": [
    "Shipping raw training customer records inside `.pkl` model files to untrusted edge devices — leaks sensitive user training data!",
    "Benchmarking ONLY `.fit()` time and claiming KNN is '100x faster' while ignoring `.predict()` wall-clock latency!",
    "Enabling KD-Tree on high dimensions (`d > 30`) expecting speedup — high-D trees degenerate cleanly back into O(N) brute scans!"
  ],
  "bestPractices": [
    "Time BOTH `.fit()` AND `.predict(X_test)` when benchmarking KNN against eager baselines.",
    "Keep `algorithm='auto'` in scikit-learn or test Approximate Nearest Neighbors (FAISS / HNSW) if N exceeds 100k rows.",
    "Strip unnecessary features and deduplicate redundant training rows (Condensed NN) to shrink memory."
  ],
  "hintPrompt": "Think about GDPR and healthcare privacy in Jadavpur Hospital: Why does deploying a trained KNN model `.pkl` file pose a much greater patient privacy risk than deploying a trained Logistic Regression `.pkl` file?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "An ML engineer says: 'Fitting KNN took 0.002 seconds, whereas Logistic Regression took 0.8 seconds — therefore KNN serves mobile users faster!' Spot the mistake.",
      "options": [
        {
          "label": "A",
          "text": "Confusion of `.fit()` lazy storage vs `.predict()` latency — KNN shifts heavy O(N·d) cost onto inference time"
        },
        {
          "label": "B",
          "text": "Logistic Regression takes O(N) at inference too"
        },
        {
          "label": "C",
          "text": "KNN uses gradient descent during inference"
        },
        {
          "label": "D",
          "text": "Fitting time determines inference memory forever"
        }
      ],
      "correct": "A",
      "explanation": "Eager learners work hard during fit so serving runs in O(d); Lazy KNN skips fit and scans N rows per prediction."
    },
    {
      "id": 2,
      "scenario": "When does `KD-Tree` stop beating brute-force scan in KNN?",
      "options": [
        {
          "label": "A",
          "text": "When feature dimension d grows large (roughly d > 20–30) due to branch pruning breakdown"
        },
        {
          "label": "B",
          "text": "When K = 3"
        },
        {
          "label": "C",
          "text": "When labels are binary"
        },
        {
          "label": "D",
          "text": "When data is StandardScaled"
        }
      ],
      "correct": "A",
      "explanation": "In high dimensions, hypersphere overlap forces tree search to visit nearly all leaf cells anyway."
    }
  ],
  "labFileName": "instance_based_learning_lab.py",
  "teacherNote": "In interviews, never say 'KNN is fast because `.fit()` takes zero milliseconds' — interviewers will immediately ask about `.predict()` latency when N hits 1 million rows!"
};

export default function Topic1() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
