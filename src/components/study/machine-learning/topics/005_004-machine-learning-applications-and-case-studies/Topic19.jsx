import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic19_files/worked_example_3_customer_segmentation_case_study_lab.py?raw";
import noteText from "./topic19_files/topic19_note.txt?raw";
import { questions } from "./topic19_files/topic19_questions.js";

const TOPIC_DATA = {
  "topicIndex": 19,
  "title": "Worked Example 3: Customer segmentation case study",
  "badgeCategory": "Worked Case Study 3 • Raw Scaling Disaster vs Log1p+Z K-Means, ARI Stability & Personas",
  "heroSummary": "Execute Worked Example 3 cleanly end-to-end: diagnosing how **unscaled raw Rupees** wreck K-Means distance math completely, comparing `K=2..6` via **Elbow WCSS + Silhouette**, certifying persona stability via **Bootstrap Rand Index**, and translating centroids back into **actionable INR/Day playbooks**!",
  "kpis": [
    {
      "label": "Bug Exposed",
      "value": "Unscaled Whales",
      "sub": "1 axis crushes Recency/Freq"
    },
    {
      "label": "Fix Applied",
      "value": "log1p + Z-Scale",
      "sub": "Equal geometric axes"
    },
    {
      "label": "Model Check",
      "value": "Elbow + Sil + Seed ARI",
      "sub": "Stable K=4 personas"
    },
    {
      "label": "Executive Step",
      "value": "Reverse Medians",
      "sub": "Days + INR, not Z-scores!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Complete Pipeline Executes in Worked Example 3?",
      "body": "Starting from raw multi-order transaction logs (`Recency 1..365d, Orders 1..40, Net Spend ₹300..₹2,50,000`), we prove unscaled K-Means fails (`zero separation on Recency`), fix via `log1p + StandardScaler`, select stable `K=4` via WCSS + Silhouette + Seed Stability, and reverse-profile original raw medians cleanly!",
      "bulletPoints": [
        "Deduplicate & aggregate strictly net non-refunded spend per Customer_ID",
        "Prove frequency/recency restoration quantitatively after transform",
        "Deliver distinct campaign mapping (`VIP Early Access`, `Winback`, `Nurture`, `Dormant`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Executives Reject Unscaled Clusters & Abstract `Z = -1.4` Tables",
      "body": "First, unscaled `Monetary` dominates distance squared by **1,000,000 : 1** over Orders! Second, presenting standardized centroids (`Rec = -0.84, Spend = +1.42`) confuses stakeholders—analysts must translate cluster centers back into intuitive **Median Days, Orders, & Rupees**."
    },
    {
      "tag": "HOW",
      "heading": "How Elbow, Silhouette, Bootstrap Stability & Reverse Profiling Align",
      "body": "Sweep `K=2..6` storing `(WCSS, Silhouette)` across multi-seed restarts -> pick balanced K where Silhouette stays strong (`>0.40`) and business campaigns remain distinct (`K=4`) -> check Agreement (`Adjusted Rand / Match Consistency`) across 2 seeds -> emit raw median persona card!"
    },
    {
      "tag": "WHEN",
      "heading": "When Worked Example 3 Needs Quarterly Centroid Freezing vs Refitting",
      "body": "Freeze initial fitted scaler & centroids (`months 1–6`) to measure authentic **Customer Migration Flows** (`e.g. +14% Dormants promoted to Regulars!`), refitting only when new macro catalog pricing shifts medians structurally (`PSI > 0.25`)."
    }
  ],
  "metaphors": [
    {
      "title": "Equalizing Currency & Days Before Measuring Crow-Flies Distance",
      "text": "Adding `50,000 INR` and `3 Orders` in raw Euclidean distance is nonsense unless transformed to unitless log-Z coordinates first!"
    },
    {
      "title": "Translating GPS Coordinates Into Street Addresses for Drivers",
      "text": "K-Means computes inside standardized coordinates (`Lat/Lon`), then Reverse Profiling reads real business street signs (`Median ₹34,000, 12 Orders, 9 Days ago`)."
    }
  ],
  "comparisonTable": {
    "title": "Worked Example 3 Scaling Ablation (`Before vs After Fix`)",
    "headers": [
      "Pipeline Version",
      "Cluster Separation",
      "Recency/Freq Signal Retained?",
      "Actionability"
    ],
    "rows": [
      [
        "Raw Unscaled `[R, F, M]`",
        "Splits strictly on raw Spend whales",
        "No — Recency & Freq flattened together!",
        "Useless beyond naive spend buckets"
      ],
      [
        "Z-Scale Only (No `log1p`)",
        "Better balance yet 1% extreme whales dominate centroid",
        "Partially distorted by right tail",
        "Fragile centroids jump with 2 whales"
      ],
      [
        "`log1p(F, M)` + `StandardScaler` (`Winner!`)",
        "Clean orthogonal balanced clusters (`Sil > 0.45`)",
        "Yes — separates Loyal vs At-Risk VIPs cleanly!",
        "Crisp 4 actionable CRM playbooks"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Scale Dominance Distortion",
      "definition": "Large-unit numeric column dominating Euclidean squared distances and blinding clustering to smaller-range axes.",
      "relevance": "Fixed by Z-standardization."
    },
    {
      "term": "Reverse Persona Profiling",
      "definition": "Aggregating median unscaled domain units per fitted cluster ID for human readability.",
      "relevance": "Required for non-technical buy-in."
    },
    {
      "term": "Seed Stability Check",
      "definition": "Measuring overlap consistency across independent K-Means initializations (`n_init=20` / bootstrap).",
      "relevance": "Confirms real geometric clusters vs random seeds."
    },
    {
      "term": "Segment Migration Matrix",
      "definition": "Month-to-month transition count table tracking customers moving between personas (`e.g. At-Risk -> Champion`).",
      "relevance": "Measures CRM funnel success."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "RFM Pipeline Transform",
      "equation": "x_tilde = [ Recency, log1p(Frequency), log1p(Monetary) ]  ->  Z = (x_tilde - mu) / sd",
      "note": "Tames extreme Pareto spend whales before standardizing variance = 1 across axes."
    },
    {
      "name": "Cluster-to-Playbook Action Rule",
      "equation": "Persona_k = Summary( Median_Recency, Median_Freq, Median_INR ) -> Mapped Campaign_k",
      "note": "Every segment must earn a distinct operational treatment!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Worked Case Outcome",
      "title": "Separating 'At-Risk High-Ticket Families' From 'Dormant Bargain Hunters'",
      "detail": "Raw clustering missed that both cohorts had `Recency ~ 130 days` while differing `20x` in historical Frequency & Spend.",
      "outcome": "Log-scaled K=4 cleanly split them (`Silhouette = 0.48+`), rescuing high-margin VIP renewals."
    },
    {
      "domain": "Quarterly Retail Funnel Audit",
      "title": "Frozen Centroids Tracked +18% Dormant-to-Regular Conversion",
      "detail": "Kept baseline scaler/centroids locked over Q1–Q2 rather than drifting baselines every week.",
      "outcome": "Cleanly quantified true lifecycle improvement across marketing tests."
    }
  ],
  "pitfalls": [
    "Plotting Z-scores directly on executive slides (`Wait, what is -1.2 Monetary?!`).",
    "Forgetting to subtract returned/refunded orders before totaling `Monetary`.",
    "Re-fitting new unaligned centroids weekly so Segment 1 becomes Segment 3 next Monday!"
  ],
  "bestPractices": [
    "Run ablation comparing Raw vs `log1p + StandardScaler` explicitly.",
    "Sweep `K=2..6` tracking WCSS Elbow, Silhouette, & Multi-Seed Consistency.",
    "Present **Median + IQR** in raw Days, Orders, and Rupees (`with clear Persona Names & Playbooks`)."
  ],
  "hintPrompt": "Run Topic 19's Worked Example 3 lab script below and inspect exact Silhouette & K=2..5 sweep alongside the Reverse-Profiled INR/Day Personas!",
  "diagnosticQuestions": [
    {
      "id": "t19_d1",
      "scenario": "Why did `log1p(Monetary)` + `StandardScaler` outperform raw `StandardScaler` alone in Worked Example 3?",
      "options": [
        {
          "label": "A",
          "text": "Compresses extreme 50x wholesale outliers first so remaining everyday spend tiers spread evenly rather than squishing into one tight Z-band"
        },
        {
          "label": "B",
          "text": "Because K-Means only accepts natural logarithms"
        },
        {
          "label": "C",
          "text": "Because log1p fills NaN nulls automatically"
        },
        {
          "label": "D",
          "text": "To convert clustering into supervised classification"
        }
      ],
      "correct": "A",
      "explanation": "Extreme right-skew pulls raw mean & SD upward, squashing typical buyers tightly near zero until log1p tames the tail."
    },
    {
      "id": "t19_d2",
      "scenario": "Why should teams freeze initial `RFM Scaler + K-Means Centroids` across Q1–Q2 rather than refitting from scratch every week?",
      "options": [
        {
          "label": "A",
          "text": "Fixed definitions allow accurate tracking of genuine customer lifecycle upgrades/downgrades (`Migration Matrix`)"
        },
        {
          "label": "B",
          "text": "Python crashes if K-Means runs twice in one month"
        },
        {
          "label": "C",
          "text": "Freezing reduces Euclidean distance complexity"
        },
        {
          "label": "D",
          "text": "Refitting deletes Customer_IDs"
        }
      ],
      "correct": "A",
      "explanation": "Consistent segment definitions let marketing measure cohort migration honestly across quarters."
    }
  ],
  "labFileName": "worked_example_3_customer_segmentation_case_study_lab.py",
  "teacherNote": "Worked Example 3 demonstrates the true craft of Unsupervised ML: never trust unscaled distances, pick K balancing geometry + CRM capacity, check seed stability, and ALWAYS reverse-profile centroids into rupees and days!"
};

export default function Topic19() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
