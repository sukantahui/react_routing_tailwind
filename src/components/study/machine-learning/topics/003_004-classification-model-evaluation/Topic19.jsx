import React from "react";
import ClsEvalTopicShell from "../../cls-eval/ClsEvalTopicShell";
import labCode from "./topic19_files/worked_example_6_comparing_logistic_regression_and_knn_lab.py?raw";
import noteText from "./topic19_files/topic19_note.txt?raw";
import questions from "./topic19_files/topic19_questions.js";

const TOPIC_DATA = {
  "topicIndex": 19,
  "title": "Worked Example 6: Comparing Logistic Regression and KNN",
  "badgeCategory": "Worked Comparison • Accuracy Tie Broken by F1, Rupee Cost & Latency",
  "heroSummary": "Analyze a side-by-side head-to-head benchmark between Logistic Regression (`StandardScaler + LogisticRegression`) and K-Nearest Neighbours (`StandardScaler + KNN(K=5)` plus unscaled `KNN K=1` warning!) on 100 Barrackpore campus-placement students—demonstrating how identical `86.0%` Accuracy diverges cleanly on Precision, Recall, F1, Latency, and Rupee Cost!",
  "kpis": [
    {
      "label": "LogReg (N=100)",
      "value": "TP=42, FP=6, FN=8, TN=44",
      "sub": "Acc=86.0% | F1=85.7% | 0.05ms"
    },
    {
      "label": "Scaled KNN (K=5)",
      "value": "TP=45, FP=9, FN=5, TN=41",
      "sub": "Acc=86.0% | F1=86.5% | 8.40ms"
    },
    {
      "label": "Unscaled KNN (K=1)",
      "value": "TP=31, FP=18, FN=19, TN=32",
      "sub": "Acc=63.0% | Crashed badly!"
    },
    {
      "label": "Tie-Breaker Lens",
      "value": "Prec vs Rec vs ₹ Cost",
      "sub": "Domain governs final winner"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Worked Example 6 a Realistic Engineering Case Study?",
      "body": "On the exact same 100-student held-out placement batch (`50 Placed, 50 Not Placed`), Logistic Regression gets `(TP=42, FP=6, FN=8, TN=44)` and Scaled `KNN(K=5)` gets `(TP=45, FP=9, FN=5, TN=41)`. BOTH achieve identical **`86.0% Accuracy`** (`86/100`), forcing metrics beyond Accuracy to break the tie!"
    },
    {
      "heading": "Why Did Unscaled KNN Collapse From 86% Down to 63%?",
      "body": "Without `StandardScaler`, large-range numeric attributes (`FamilyIncome ₹` or `AptitudeScore 0–1000`) crushed `StudyHours (0–10)` inside Euclidean distances—dropping KNN Accuracy to `63.0%` (`F1=62.6%`) while scaled `K=5` surged back to `86.5%` F1!"
    },
    {
      "heading": "How Do Precision, Recall, F1 & Business Cost Break the 86% Accuracy Tie?",
      "body": "1) **Precision**: LogReg wins (`42/48 = 87.5%` vs KNN `45/54 = 83.3%`, fewer FPs). 2) **Recall & F1**: Scaled KNN wins (`45/50 = 90.0%` Recall & `86.5%` F1 vs LogReg `84.0%` Recall & `85.7%` F1). 3) **Cost Test**: If 1 missed placement opportunity (`FN`) costs ₹2,500 vs 1 extra mock call (`FP`) ₹500 -> KNN costs `₹17,000` vs LogReg `₹23,000` (KNN wins ₹6k!). Switch to Spam (`FP ₹3,000 vs FN ₹200`) -> LogReg wins cleanly! 4) **Latency**: LogReg wins 160× (`0.05ms` vs `8.40ms`)!"
    },
    {
      "heading": "When Does Each Classifier Win Production Deployment?",
      "body": "Choose **Scaled KNN (K=5)** when local non-linear curved clusters yield higher Recall/F1 and dataset N stays modest (`<50k`) without sub-ms SLAs. Choose **Logistic Regression** when high-speed `O(d)` latency, calibrated probabilities, explicit log-odds weights, or ultra-low False Positives dominate!"
    }
  ],
  "metaphors": [
    {
      "icon": "⚖️",
      "title": "Same Marathon Time (86%), Different Error Splits!",
      "text": "Both scored 86/100 yet made opposite mistakes: LogReg kept false alarms down (`FP=6`), whereas KNN caught more deserving students (`TP=45, FN=5`)!"
    },
    {
      "icon": "🏎️",
      "title": "Formula-1 Parametric Weight vs Memorized Atlas",
      "text": "Even if KNN wins +0.8% F1 on 100 samples, scanning 1,000,000 rows per API call slows KNN down 160× compared to Logistic Regression's instant `w·x + b` dot product!"
    },
    {
      "icon": "📏",
      "title": "Unscaled KNN = Playing Without Shoes",
      "text": "Comparing `LogReg` against unscaled `KNN (63%)` is an unfair strawman—ALWAYS scale KNN via Pipeline before benchmarking!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Evaluation Metric",
      "Logistic Regression",
      "Scaled KNN (K=5)",
      "Unscaled KNN (K=1)",
      "Winner"
    ],
    "rows": [
      [
        "Accuracy",
        "86.0%",
        "86.0%",
        "63.0%",
        "Exact 86.0% Tie!"
      ],
      [
        "Precision (TP/(TP+FP))",
        "42/48 = 87.5%",
        "45/54 = 83.3%",
        "63.3%",
        "Logistic Regression"
      ],
      [
        "Recall / Sensitivity",
        "42/50 = 84.0%",
        "45/50 = 90.0%",
        "62.0%",
        "Scaled KNN (K=5)"
      ],
      [
        "Specificity (TNR)",
        "44/50 = 88.0%",
        "41/50 = 82.0%",
        "64.0%",
        "Logistic Regression"
      ],
      [
        "F1-Score",
        "85.71%",
        "86.54%",
        "62.63%",
        "Scaled KNN (K=5)"
      ],
      [
        "Placement Cost (₹500 FP, ₹2500 FN)",
        "₹23,000",
        "₹17,000",
        "₹56,500",
        "Scaled KNN (K=5)"
      ],
      [
        "Query Speed / Interpretability",
        "0.05ms (Weights w)",
        "8.40ms (Lazy Scan)",
        "8.20ms (Overfit)",
        "Logistic Regression"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Accuracy Tie-Break Protocol",
      "definition": "Resolving identical raw Accuracy (`86%`) using Precision/Recall/F1, Rupee Cost Matrix, Latency, and Interpretability.",
      "relevance": "Core real-world model selection practice."
    },
    {
      "term": "Cost Flip Point",
      "definition": "Ratio `Cost_FP / Cost_FN` above which LogReg (`low FP`) outperforms KNN (`low FN`) cleanly.",
      "relevance": "Proves neither model is universally best—cost determines winner!"
    },
    {
      "term": "Eager (`O(d)`) vs Lazy (`O(N·d)`) Query Scaling",
      "definition": "Parametric weight dot product vs scanning stored dataset points per prediction.",
      "relevance": "Critical production engineering tie-breaker."
    },
    {
      "term": "Pipeline Parity Fairness",
      "definition": "Ensuring both models receive identical stratified splits and `StandardScaler` inside CV.",
      "relevance": "Prevents biased comparisons."
    }
  ],
  "studioMode": "compare",
  "formulas": [
    {
      "name": "Logistic Regression Metrics (`42, 6, 8, 44`)",
      "equation": "Acc = 86/100 = 86.0% | Prec = 42/48 = 87.5% | Rec = 42/50 = 84.0% | F1 = 84/98 = 85.71%",
      "notes": "Lower FP=6 drives higher Precision & Specificity (`88.0%`)."
    },
    {
      "name": "Scaled KNN Metrics (`45, 9, 5, 41`)",
      "equation": "Acc = 86/100 = 86.0% | Prec = 45/54 = 83.3% | Rec = 45/50 = 90.0% | F1 = 90/104 = 86.54%",
      "notes": "Lower FN=5 drives higher Recall & F1 (`86.54%`)."
    },
    {
      "name": "Scenario A Cost (Recall Matters: ₹500 FP, ₹2500 FN)",
      "equation": "Cost_LR = 6×500 + 8×2500 = ₹23,000   |   Cost_KNN = 9×500 + 5×2500 = ₹17,000",
      "notes": "KNN saves ₹6,000 per 100 queries!"
    },
    {
      "name": "Scenario B Cost Flip (Precision Matters: ₹3000 FP, ₹200 FN)",
      "equation": "Cost_LR = 6×3000 + 8×200 = ₹19,600   |   Cost_KNN = 9×3000 + 5×200 = ₹28,000",
      "notes": "Under Spam/High-FP penalty, LogReg wins by ₹8,400!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Placement Cell",
      "title": "Placement Shortlist Selection (Scenario A)",
      "detail": "Because missing strong students (`FN`) costs ₹2,500 lost career value while inviting 1 borderline student costs ₹500 mock review, Scaled KNN (`₹17,000` cost, `90%` Recall) won Scenario A!"
    },
    {
      "location": "Kolkata FinTech Card Auto-Block",
      "title": "Customer Friction Reverses Winner (Scenario B)",
      "detail": "When blocking an honest shopper (`FP`) costs ₹3,000 revenue loss vs ₹200 SMS alert, Logistic Regression (`FP=6`, `0.05ms` latency, `₹19,600`) beat KNN cleanly!"
    },
    {
      "location": "Jadavpur EdTech Live API Scaling",
      "title": "Why 100k Concurrent Users Break KNN",
      "detail": "At `N = 200,000` archived rows, KNN slowed down 300× (`8.4ms -> 150ms`) while Logistic Regression stayed rock-steady at `0.05ms`."
    },
    {
      "location": "Ichapur Lab Preprocessing Check",
      "title": "Spotting Missing Scaler Inside KNN Benchmark",
      "detail": "Seeing KNN plunge to `63.0%` (`TP=31, FP=18`) immediately taught students why `StandardScaler` belongs inside every KNN pipeline."
    }
  ],
  "pitfalls": [
    "Declaring both models 'identical' purely because both printed `86.0% Accuracy`!",
    "Forgetting `StandardScaler` on KNN before running benchmarks against Logistic Regression.",
    "Ignoring query latency and memory footprint when KNN beats LogReg by less than `+1%` F1.",
    "Assuming one winner wins across ALL business cost ratios without testing `(Cost_FP, Cost_FN)` sensitivity."
  ],
  "bestPractices": [
    "Break Accuracy ties systematically via: **1) Precision vs Recall (`F1`), 2) Business Rupee Cost Matrix, 3) CV Variance (`± std`), 4) Query Latency & Interpretability**.",
    "Check both high-Recall (`FN-heavy`) and high-Precision (`FP-heavy`) cost profiles.",
    "Tune threshold `τ` on Logistic Regression as well—lowering LogReg `τ` from `0.50 -> 0.42` might catch those extra 3 TPs without losing `0.05ms` speed!",
    "Move cleanly into Topic 20 numerical practice across all evaluation laws."
  ],
  "hintPrompt": "Wait: LogReg kept `0.05ms` fast linear speed AND lost Recall only slightly (`84% vs 90%`) at fixed `τ = 0.50`—what cheap post-training tweak could let LogReg catch `90%` Recall too?!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Both `LogReg` (`TP=42, FP=6, FN=8, TN=44`) and `KNN` (`TP=45, FP=9, FN=5, TN=41`) score `86.0%` Accuracy. If missing 1 positive (`FN`) costs `₹2,500` and 1 false alarm (`FP`) costs `₹500`, which model minimizes cost?",
      "options": [
        {
          "label": "A",
          "text": "KNN (`9×₹500 + 5×₹2,500 = ₹17,000`) beats LogReg (`₹23,000`) by ₹6,000"
        },
        {
          "label": "B",
          "text": "LogReg wins at ₹17,000"
        },
        {
          "label": "C",
          "text": "Exact cost tie because Accuracy ties"
        },
        {
          "label": "D",
          "text": "KNN costs ₹28,000"
        }
      ],
      "correct": "A",
      "explanation": "Because `Cost(FN) >> Cost(FP)`, KNN's lower FN count (`5` vs `8`) outweighs its `3` extra FPs (`9` vs `6`)."
    },
    {
      "id": 2,
      "scenario": "Now flip business costs cleanly: blocking an honest buyer (`FP`) costs `₹3,000` while missing a small fee (`FN`) costs `₹200`. Which model wins now?",
      "options": [
        {
          "label": "A",
          "text": "LogReg (`6×₹3,000 + 8×₹200 = ₹19,600`) beats KNN (`9×₹3,000 + 5×₹200 = ₹28,000`) AND runs 160× faster!"
        },
        {
          "label": "B",
          "text": "KNN still wins"
        },
        {
          "label": "C",
          "text": "Both equal ₹20,000"
        },
        {
          "label": "D",
          "text": "Must pick unscaled KNN K=1"
        }
      ],
      "correct": "A",
      "explanation": "Under heavy FP cost, LogReg's higher Precision (`87.5%`, `FP=6`) wins decisively!"
    }
  ],
  "labFileName": "worked_example_6_comparing_logistic_regression_and_knn_lab.py",
  "teacherNote": "Have Sachin solve the `6·Cost_FP + 8·Cost_FN = 9·Cost_FP + 5·Cost_FN` breakeven check right in class—seeing BOTH models tie at `1:1` (`14 errors each`) while diverging sharply at `5:1` or `1:5` captures the ENTIRE heart of Classification Evaluation!"
};

export default function Topic19() {
  return (
    <ClsEvalTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
