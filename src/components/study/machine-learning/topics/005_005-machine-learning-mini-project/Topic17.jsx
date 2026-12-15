import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic17_files/example_project_3_customer_segmentation_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import { questions } from "./topic17_files/topic17_questions.js";

const TOPIC_DATA = {
  "topicIndex": 17,
  "title": "Example Project 3: Customer Segmentation",
  "badgeCategory": "Complete Capstone 3 • Clean Net RFM, Scaling Ablation, K-Sweep, ARI & Reverse Personas",
  "heroSummary": "Execute Complete Capstone Project 3 (**Customer Segmentation**) end-to-end cleanly: scrubbing returns & guest IDs -> proving why raw unscaled K-Means breaks -> compressing skewed spend via **`log1p + StandardScaler`** -> selecting **`K=4` via WCSS, Silhouette, & Multi-Seed Stability (`ARI`)** -> emitting actionable **Rupee/Day Persona Playbooks**!",
  "kpis": [
    {
      "label": "Data Scrub",
      "value": "Net Spend >= 0",
      "sub": "Deduct refunds + drop GUEST"
    },
    {
      "label": "Ablation Proof",
      "value": "Raw vs log1p+Z",
      "sub": "Proves why scaling wins!"
    },
    {
      "label": "K Choice",
      "value": "Elbow + Sil + Seed",
      "sub": "Stable K=4 CRM tiers"
    },
    {
      "label": "Deliverable",
      "value": "Median INR / Days",
      "sub": "Tailored playbook per tier"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Full Pipeline Runs From Raw Orders to Executive CRM Personas?",
      "body": "Start from transaction receipts -> exclude anonymous null Guest IDs -> subtract returns clamping net `Monetary >= 0` -> construct `[Recency_Days, log1p(Freq), log1p(Monetary)]` -> standardize to zero mean/unit variance -> compare **Raw vs Scaled Ablation**, sweep `K=2..5`, verify multi-seed stability (`ARI`), and translate centroids back into **Raw Medians (`INR & Days`)**!",
      "bulletPoints": [
        "Explicitly proves unscaled Spend drowns Recency & Order Frequency",
        "Picks K=4 matching marketing operational playbooks (`Champions, At-Risk VIP, Steady, Dormant`)",
        "Freezes scaler & centroids for honest quarterly migration tracking"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Naive K-Means Clustering Fails Real Retail Portfolios",
      "body": "Two failures hit students routinely: 1) Unscaled Spend spans `₹400 .. ₹1,20,000` (`1,000,000x` variance dominance over Orders `1..25`), collapsing segmentation into crude spend thresholds; 2) Showing normalized `Z = +1.15` baffles marketing teams unable to interpret Z-scores!"
    },
    {
      "tag": "HOW",
      "heading": "How Quantitative Validation Replaces Guesswork Without `y` Labels",
      "body": "Check three independent unsupervised validators together: **Geometry (`Silhouette > 0.40` & Elbow WCSS)** + **Repeatability (`Seed Agreement ARI > 0.85`)** + **Business Utility (`distinct Recency/Freq/INR medians ready for A/B email tests`)**!"
    },
    {
      "tag": "WHEN",
      "heading": "When Simple Business Tier Rules Replace Unsupervised Clustering",
      "body": "If an organization mandates strict legal loyalty rules (`Gold strictly requires ₹50,000 annual spend`), deterministic threshold tiers are simpler and clearer than soft Euclidean boundaries."
    }
  ],
  "metaphors": [
    {
      "title": "Separating Elephant Weights From Mouse Steps on One Fair Balance",
      "text": "`log1p + StandardScaler` puts Recency (`days`), Frequency (`orders`), and Monetary (`rupees`) on identical geometric footing before K-Means draws Voronoi partitions!"
    },
    {
      "title": "Translating Standardized Coordinates Back to Street Prices",
      "text": "After fitting in unitless space, Reverse Profiling reads authentic median prices and days (`'₹38,500, 128 days silent -> Urgent VIP Winback!'`)."
    }
  ],
  "comparisonTable": {
    "title": "Example Project 3 Pipeline Ablation & K=4 Playbook Output",
    "headers": [
      "Segment Persona",
      "Median Recency",
      "Median Orders & INR",
      "Recommended Marketing Playbook"
    ],
    "rows": [
      [
        "Champions",
        "10 Days",
        "16 Orders · ₹55,000+",
        "VIP early access & referral exclusives (`zero blanket discounts!`)"
      ],
      [
        "Steady Loyals",
        "32 Days",
        "7 Orders · ₹13,000",
        "Cross-sell bundles & membership loyalty points"
      ],
      [
        "At-Risk VIPs",
        "135 Days (`Alert!`)",
        "8 Orders · ₹35,000",
        "High-touch personal winback + service feedback outreach"
      ],
      [
        "Dormant Low-Tier",
        "220 Days",
        "1–2 Orders · ₹1,200",
        "Low-cost automated clearance email (`cap spend!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Return-Adjusted Net Spend",
      "definition": "Subtracting canceled/refunded orders before computing `Monetary` (`clamped >= 0` prior to `log1p`).",
      "relevance": "Prevents chronic returners appearing as Champions."
    },
    {
      "term": "Seed Stability (`ARI`)",
      "definition": "Adjusted Rand Index measuring partition consistency across distinct K-Means random centroid starts (`1.0 = exact match`).",
      "relevance": "Confirms segments aren't random initialization luck."
    },
    {
      "term": "At-Risk VIP Persona",
      "definition": "High historical frequency & spend combined with dangerously stale Recency (`90–180 days idle`).",
      "relevance": "Highest-ROI retention campaign cohort."
    },
    {
      "term": "Frozen Centroid Migration",
      "definition": "Keeping Q1 Scaler & K-Means Centers fixed across Q2 so monthly reports count true persona upgrades.",
      "relevance": "Tracks real lifecycle progression."
    }
  ],
  "studioMode": "showcase",
  "formulas": [
    {
      "name": "Safe Net-RFM Pipeline Transform",
      "equation": "Z = Standardize( [ Recency, log1p(Freq), log1p(max(0, Net_Spend)) ] )",
      "note": "Handles refunds (`>=0`) and wholesale tails evenly ahead of Euclidean distance."
    },
    {
      "name": "Seed Consistency Verification (`ARI Proxy / Match`)",
      "equation": "Check Pairwise Partition Agreement( Seed_A, Seed_B ) >= 0.85 across multiple starts",
      "note": "Proves clean geometric clustering stability."
    }
  ],
  "caseStudies": [
    {
      "domain": "Project 3 Showcase Walkthrough",
      "title": "Scaling Ablation Doubled Silhouette & Isolated At-Risk VIP Cohort",
      "detail": "Raw unscaled `[R, F, M]` scrambled Recency cohorts (`Sil ~0.24`), whereas `log1p + Z` converged cleanly at `K=4` (`Sil > 0.45`, multi-seed match `> 98%`).",
      "outcome": "Produced crystal-clear Median INR/Days Playbook cards ready for CRM launch."
    },
    {
      "domain": "A/B Validation Design",
      "title": "Proving Differential Cluster Response via Holdout Campaigns",
      "detail": "Designed 10% control A/B test checking whether At-Risk VIPs convert 3x stronger than Dormant Low-Tier on winback calls.",
      "outcome": "Closed the unsupervised validation loop with empirical business ROI."
    }
  ],
  "pitfalls": [
    "Running K-Means on raw unscaled `Monetary` alongside `Recency` & `Frequency`.",
    "Grouping anonymous null `Customer_ID` guest receipts together cleanly into one monster fake buyer.",
    "Displaying abstract standardized centroids (`-0.8, +1.4`) to executives without raw Median INR & Days."
  ],
  "bestPractices": [
    "Deduct returns (`clip >= 0`), exclude guest nulls, apply `log1p(F, M) + StandardScaler`.",
    "Select `K` balancing Elbow WCSS, Silhouette, **Multi-Seed Stability**, and CRM team capacity.",
    "Present **Median + IQR** in real rupees & days mapped cleanly to distinct offers (`plus freeze centroids for migration tracking`)."
  ],
  "hintPrompt": "Select `Project 3: Customer Segmentation` inside Showcase Studio and run `example_project_3_customer_segmentation_lab.py` showing Raw vs Scaled Ablation, Seed Stability, & Reverse Median Personas!",
  "diagnosticQuestions": [
    {
      "id": "mp17_d1",
      "scenario": "Why check **Adjusted Rand Index / Partition Match across different random seeds** in Example Project 3?",
      "options": [
        {
          "label": "A",
          "text": "Verifies K-Means converges reliably to durable data clusters rather than arbitrary lucky initial centroid draws!"
        },
        {
          "label": "B",
          "text": "Computes exact Rupee spend accuracy"
        },
        {
          "label": "C",
          "text": "Eliminates missing Customer_IDs automatically"
        },
        {
          "label": "D",
          "text": "Forces K=2 strictly"
        }
      ],
      "correct": "A",
      "explanation": "Seed repeatability confirms true multimodal cluster structure."
    },
    {
      "id": "mp17_d2",
      "scenario": "Why subtract `Refund_INR` AND clamp `np.maximum(0, Net_Spend)` prior to `np.log1p`?",
      "options": [
        {
          "label": "A",
          "text": "Serial returners aren't mislabeled as VIPs, and clamping `>= 0` avoids `NaN` math errors inside `log1p(negative)`!"
        },
        {
          "label": "B",
          "text": "Converts Clustering into Supervised Logistic Regression"
        },
        {
          "label": "C",
          "text": "Makes WCSS drop cleanly to zero"
        },
        {
          "label": "D",
          "text": "Replaces StandardScaler completely"
        }
      ],
      "correct": "A",
      "explanation": "Net margin prevents misleading return-abuse rankings while clamping protects logarithm domains."
    }
  ],
  "labFileName": "example_project_3_customer_segmentation_lab.py",
  "teacherNote": "Example Project 3 sets the gold standard for Unsupervised ML capstones: scrub returns & guest nulls, prove scaling mathematically via ablation, verify seed stability, and reverse-profile real INR/Days personas!"
};

export default function Topic17() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
