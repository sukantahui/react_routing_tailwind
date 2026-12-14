import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic13_files/worked_example_1_customer_segmentation_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Worked Example 1: Customer segmentation",
  "badgeCategory": "Worked Case Study 1 • RFM & Spend Segmentation (₹)",
  "heroSummary": "End-to-end production segmentation of Barrackpore & Kolkata retail shoppers across Monthly Spend (₹) and Visit Frequency—cleaning skew, scaling axes fairly, picking K=3 via Elbow + Silhouette, and decoding Rupee business personas.",
  "kpis": [
    {
      "label": "Features Used",
      "value": "AnnualSpend (₹), Visits",
      "sub": "Classic 2D RFM slice"
    },
    {
      "label": "Scaling Mandate",
      "value": "StandardScaler()",
      "sub": "Mandatory before Euclidean"
    },
    {
      "label": "Optimal K Found",
      "value": "K = 3 Personas",
      "sub": "Budget, VIP, Big-Ticket"
    },
    {
      "label": "Post-Step",
      "value": "inverse_transform()",
      "sub": "Convert z-scores back to ₹"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Problem Does Customer Segmentation Solve?",
      "body": "Instead of blasting identical ₹200 festival SMS coupons to every buyer across Barrackpore, K-Means reveals distinct purchasing personas purely from behavioral transaction data."
    },
    {
      "heading": "Why Must Annual Spend (₹) and Store Visits Be Scaled First?",
      "body": "Annual Spend spans `₹1,500–₹25,000` (range `23,500`) whereas Store Visits span `1–12` (range `11`). Unscaled Euclidean distance would turn K-Means into a blind 1D Spend slicer!"
    },
    {
      "heading": "How Do We Execute Full Production Customer Clustering?",
      "body": "Check log-skew if heavy-tailed -> `StandardScaler().fit_transform(X)` -> sweep `K=2..6` checking Elbow + Silhouette -> refit `KMeans(n_clusters=3, n_init=20)` -> `scaler.inverse_transform(km.cluster_centers_)` to read authentic ₹ centers."
    },
    {
      "heading": "When Should Personas Be Re-Clustered?",
      "body": "Re-fit periodically (quarterly or post-Puja festival sale) because dormant customers migrate segments when habits shift."
    }
  ],
  "metaphors": [
    {
      "icon": "🛍️",
      "title": "Three Aisles at Shyamnagar Bazaar",
      "text": "Cluster 0 buys daily ₹1.8k essentials; Cluster 1 loyal VIPs spend ₹14.5k across 11 visits/mo; Cluster 2 drops ₹22k once or twice a month on appliances!"
    },
    {
      "icon": "📏",
      "title": "Unifying Measuring Tapes",
      "text": "Z-scoring brings Rupee currency and Visit count onto equal `SD = 1.0` rulers before measuring distance."
    },
    {
      "icon": "🏷️",
      "title": "Unboxing Raw Numeric Labels",
      "text": "Renaming anonymous `'Cluster 1'` -> `'High-Frequency Loyal VIP'` turns math centroids into marketing playbooks."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Segment ID (Post-Profiling)",
      "Avg Monthly Spend (₹)",
      "Monthly Visits",
      "Marketing Action"
    ],
    "rows": [
      [
        "Budget Occasional",
        "~₹1,800",
        "~2.0 visits/mo",
        "Combo bundle discounts to lift basket value"
      ],
      [
        "VIP Frequent",
        "~₹14,500",
        "~11.0 visits/mo",
        "Zero-fee loyalty perks & early festive preview"
      ],
      [
        "Big-Ticket Rare",
        "~₹22,000",
        "~1.5 visits/mo",
        "Extended warranty offers & seasonal retention ping"
      ],
      [
        "Noise / Outlier Check",
        "Extreme > 3 SD",
        "Single bulk corp buy",
        "Assign dedicated B2B key account manager"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "RFM Matrix",
      "definition": "Recency (days since order), Frequency (visit count), Monetary (₹ spend) feature table.",
      "relevance": "Gold-standard retail clustering input."
    },
    {
      "term": "Z-Score Centroid Back-Transform",
      "definition": "Running `scaler.inverse_transform(km.cluster_centers_)` to recover interpretable ₹ and count averages.",
      "relevance": "Never report standardized `z = +1.34` to store managers!"
    },
    {
      "term": "Skewness Compression (`log1p`)",
      "definition": "Taking `np.log1p(spend)` before `StandardScaler` when few whale spenders compress normal shoppers.",
      "relevance": "Prevents 2 billionaire buyers consuming an entire cluster!"
    },
    {
      "term": "Segment Drift",
      "definition": "Shift in cluster populations over quarters.",
      "relevance": "Triggers scheduled model refits."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Pipeline Transform Order",
      "equation": "X_scaled = (X − μ_train) / σ_train   ⇒   labels = KMeans(3).fit_predict(X_scaled)",
      "notes": "Save fitted scaler & KMeans together in a scikit-learn `Pipeline`."
    },
    {
      "name": "Centroid Recovery in Rupees",
      "equation": "μ_orig,k = μ_scaled,k · σ_train + μ_train",
      "notes": "Matches `scaler.inverse_transform(km.cluster_centers_)` identically."
    },
    {
      "name": "Per-Cluster Population Share",
      "equation": "Share_k = Count(C_k) / N × 100%",
      "notes": "Check no degenerate 1-customer singleton cluster exists."
    },
    {
      "name": "RFM Distance Intuition",
      "equation": "d(i, μ_k)² = (z_Spend,i − z_μS)² + (z_Visits,i − z_μV)²",
      "notes": "Equal weighting unless business weights are intentionally supplied."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Electronics Outlet",
      "title": "Separating VIP Frequent Buyers From Rare Big-Ticket Buyers",
      "detail": "SortedSpend missed why ₹22k one-off AC buyers needed warranty reminders while ₹14.5k/11-visit regulars wanted points cards."
    },
    {
      "location": "Chandan Pukur Grocery Chain",
      "title": "Log-Transforming Skewed Wholesale Receipts",
      "detail": "`np.log1p` kept ₹2,50,000 wedding caterer orders from collapsing 300 household shoppers into one crowded group."
    },
    {
      "location": "Salt Lake SaaS App",
      "title": "Feature-Weighted Usage vs Subscription Tier",
      "detail": "Discovered dormant heavy-seat accounts at high churn risk."
    },
    {
      "location": "Kolkata Apparel Boutique",
      "title": "Puja Pre-Launch Campaign Targeting",
      "detail": "Cut SMS campaign spend by 42% by messaging only high-propensity VIP Frequent shoppers."
    }
  ],
  "pitfalls": [
    "Clustering unscaled `[MonthlySpend_INR, Visits]` directly so Visits completely vanish.",
    "Passing `CustomerID` (`1001, 1002, ...`) into `KMeans.fit()` as a numeric feature!",
    "Reporting `z = +1.42` centroid coordinates instead of inverse-transforming back to `₹14,500`.",
    "Blindly choosing `K=3` without verifying WCSS Elbow & Silhouette scores."
  ],
  "bestPractices": [
    "Drop non-behavioral IDs (`CustomerID`, `Phone`) before matrix assembly.",
    "Check histograms for heavy right-tail skew (`log1p` + `StandardScaler`).",
    "Wrap preprocessing + `KMeans` inside `sklearn.pipeline.Pipeline` for unseen new shoppers.",
    "Always build a `groupby('Segment').agg(['mean','median','count'])` persona summary table."
  ],
  "hintPrompt": "Notice in `Worked Ex 1` why VIP Frequent (`₹14.5k, 11/mo`) and Big-Ticket Rare (`₹22k, 1.5/mo`) only separate properly once `Visits` gets standardized alongside `Spend`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why MUST you strip `Customer_ID` (`5001..5500`) out of `X` before clustering shopper data?",
      "options": [
        {
          "label": "A",
          "text": "Because Euclidean distance would falsely group consecutive signup IDs together as 'similar buyers'!"
        },
        {
          "label": "B",
          "text": "KMeans rejects integer columns"
        },
        {
          "label": "C",
          "text": "StandardScaler fails on numbers above 100"
        },
        {
          "label": "D",
          "text": "Silhouette score becomes undefined"
        }
      ],
      "correct": "A",
      "explanation": "Identifiers are arbitrary keys, not behavioral features."
    },
    {
      "id": 2,
      "scenario": "How do you translate standardized K-Means cluster centers back into genuine Indian Rupees (₹) and visit counts?",
      "options": [
        {
          "label": "A",
          "text": "Call `scaler.inverse_transform(km.cluster_centers_)` (or compute `.groupby('cluster').mean()` on the raw DataFrame)"
        },
        {
          "label": "B",
          "text": "Multiply `inertia_` by `K`"
        },
        {
          "label": "C",
          "text": "Set `random_state=0`"
        },
        {
          "label": "D",
          "text": "Apply PCA inverse twice"
        }
      ],
      "correct": "A",
      "explanation": "Both `inverse_transform` and original-scale groupby restore exact domain units cleanly!"
    }
  ],
  "labFileName": "worked_example_1_customer_segmentation_lab.py",
  "teacherNote": "Focus carefully on the core intuition of Worked Example 1: Customer segmentation (Worked Case Study 1 • RFM & Spend Segmentation (₹)). Whenever applying Euclidean distance in real Barrackpore/Kolkata tabular work, inspect feature scales first, verify monotonic WCSS drops across iterations, and run the attached Python lab line by line before moving on."
};

const Topic13 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic13;
