import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic10_files/customer_segmentation_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import { questions } from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Customer segmentation",
  "badgeCategory": "Unsupervised ML • RFM Features, Log+Scale, Elbow/Silhouette & Actionable Personas",
  "heroSummary": "Customer Segmentation groups unlabeled buyers into clear commercial cohorts (`Champions, At-Risk VIPs, Discount Seekers`) via **Recency-Frequency-Monetary (`RFM`)**, **Skew-taming `log1p + StandardScaler`**, and **Actionability Auditing** rather than blind Silhouette chasing.",
  "kpis": [
    {
      "label": "Core Input",
      "value": "RFM + Tenure",
      "sub": "Recency, Freq, Spend"
    },
    {
      "label": "Mandatory Step",
      "value": "log1p + StandardScaler",
      "sub": "Else Monetary crushes Recency!"
    },
    {
      "label": "Cluster Count K",
      "value": "Elbow + Silhouette + CRM",
      "sub": "3–6 actionable cohorts"
    },
    {
      "label": "True Validation",
      "value": "Cluster Lift Test",
      "sub": "Do personas respond differently?"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Makes Unsupervised Segmentation Actionable for CRM & Product Teams?",
      "body": "Unlike pure classification, segmentation starts without ground-truth labels (`y`). Engineers build **RFM** (`Days Since Last Order`, `Order Count`, `Net Spend`) + product category preferences, outputting concise 3–6 personas mapped cleanly to distinct retention playbooks.",
      "bulletPoints": [
        "Recency: days since last transaction (`lower = warmer`)",
        "Frequency: lifetime non-returned purchase count",
        "Monetary: net revenue contribution (`handles heavy right tail`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Raw Unscaled K-Means Fails Miserably on Customer Spend",
      "body": "If `Monetary` ranges `₹500 .. ₹5,00,000` while `Frequency` sits `1 .. 25`, Euclidean distances inside K-Means ignore Frequency completely and partition strictly by raw rupees! Heavy whales also drag centroids far off-center unless `log1p` dampens extreme skew.",
      "bulletPoints": [
        "Raw Spend (`std = ₹85,000`) dominates Frequency (`std = 4`) `20,000 : 1`",
        "18 fragile micro-clusters score nicely mathematically yet paralyze marketing budgets",
        "Outlier whales should be isolated (`top 1% VIP rule`) or log-transformed prior to K-Means"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Production RFM + K-Means Pipeline Executes Cleanly",
      "body": "Aggregate transactions per `Customer_ID` -> Winsorize/Log1p skewed Monetary & Frequency -> Apply `StandardScaler` -> Sweep `K=2..8` checking WCSS Elbow, Silhouette, & Stability -> Profile raw original medians per cluster -> Route distinct playbooks!"
    },
    {
      "tag": "WHEN",
      "heading": "When Simple Business Quartiles Beat K-Means Distance Clustering",
      "body": "When teams strictly need crisp deterministic tiers (`Spent > ₹25,000 AND Active < 30 days = Gold Tier`) without dynamic boundary drift during monthly batch refreshes."
    }
  ],
  "metaphors": [
    {
      "title": "Separating Wholesale Whales From Everyday Shoppers Before Scaling",
      "text": "Putting an elephant (`₹5,00,000 wholesale buyer`) and cats on one unscaled yardstick breaks distance math cleanly—log-scaling restores balanced proportions across Recency, Frequency, and Monetary!"
    },
    {
      "title": "Clusters Are Maps, Not Destination Signs",
      "text": "K-Means doesn't print `'VIP'` on Cluster 2—analysts inspect raw cluster medians (`Recency=8d, Freq=14, Spend=₹32k`) to name personas and verify distinct campaign ROI!"
    }
  ],
  "comparisonTable": {
    "title": "Customer Segmentation Pipeline Choices",
    "headers": [
      "Step",
      "Broken Shortcut",
      "Production Standard"
    ],
    "rows": [
      [
        "Skew Handling",
        "Cluster raw `Spend` (`₹100 .. ₹5L` whales)",
        "`np.log1p(Monetary)` + `np.log1p(Frequency)`"
      ],
      [
        "Feature Scaling",
        "Skip scaling (`Money crushes Days`)",
        "`StandardScaler` across transformed RFM matrix"
      ],
      [
        "Choosing K",
        "Pick highest mathematical `K=2` or `K=19`",
        "Blend Silhouette (`0.40+`) + WCSS Elbow + Business capacity (`K=4..5`)"
      ],
      [
        "Naming & Check",
        "Inspect standardized `Z=-1.2` blind means",
        "Reverse-profile **Original Units (`Days, Orders, INR`)** + Bootstrap stability"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "RFM Modeling",
      "definition": "Customer behavioral compression using Recency (`days ago`), Frequency (`orders`), and Monetary (`spend`).",
      "relevance": "Universal CRM segmentation backbone."
    },
    {
      "term": "Silhouette Score",
      "definition": "Cohesion vs separation ratio `(b - a) / max(a, b)` ranging `[-1, +1]` measuring geometric cluster clarity.",
      "relevance": "Guides selecting clean K alongside business sense."
    },
    {
      "term": "Centroid Drift / Stability",
      "definition": "Degree to which cluster memberships hold steady under bootstrap resampling (`Adjusted Rand Index`).",
      "relevance": "Ensures personas aren't random initialization noise."
    },
    {
      "term": "Reverse Profiling",
      "definition": "Summarizing clusters in raw interpretable rupees/days AFTER fitting on log-scaled values.",
      "relevance": "Makes clusters understandable to executives."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Balanced RFM Distance Transform",
      "equation": "Z_i = Standardize( [ Recency_i , log1p(Freq_i) , log1p(Monetary_i) ] )",
      "note": "Prevents rare bulk buyers from warping every cluster center unevenly."
    },
    {
      "name": "Cluster Within-Sum-of-Squares (WCSS Inertia)",
      "equation": "WCSS(K) = sum_{k=1..K} sum_{x in C_k} || x - mu_k ||^2",
      "note": "Always falls as K grows—seek the diminishing-returns 'Elbow' plus positive Silhouette."
    }
  ],
  "caseStudies": [
    {
      "domain": "Omni-Channel Grocery Chain (Eastern India)",
      "title": "Log1p + StandardScaler Uncovered 'Sleeping High-Spend Bulk Buyers'",
      "detail": "Raw unscaled K-Means lumped 96% of customers into one bucket while chasing 4% wholesale whales.",
      "outcome": "Proper log-scaled K=4 segmentation isolated `'Lapsed High-Ticket Families'` whose reactivation campaign lifted margin +22%."
    },
    {
      "domain": "B2B SaaS Usage Analytics",
      "title": "Cohort Stability Check Exposed Fragile K=9 Split",
      "detail": "Bootstrap Rand Index fell to `0.41` at `K=9`, whereas `K=4` (`Power / Steady / Dormant / Trial`) stayed crisp (`ARI = 0.89`).",
      "outcome": "Product onboarding flows standardized on 4 stable personas."
    }
  ],
  "pitfalls": [
    "Running K-Means on unscaled `Spend (₹)` alongside `Orders (1..20)`.",
    "Blindly choosing `K=2` simply because Silhouette peaks at splitting whales vs all others.",
    "Assuming cluster labels represent permanent user identity (`forgetting monthly cluster migration`)."
  ],
  "bestPractices": [
    "Apply `log1p` to skewed Monetary/Frequency, then `StandardScaler` (`plus n_init=20 k-means++`).",
    "Verify cluster stability across random seeds & bootstrap samples (`ARI > 0.80`).",
    "Validate real utility by testing whether campaigns perform differently across personas."
  ],
  "hintPrompt": "Inspect Topic 10's pure-NumPy RFM lab below—observe how raw Spend completely crushes Frequency before `log1p + Z-scale`, and how clean 4-persona segmentation pops out cleanly!",
  "diagnosticQuestions": [
    {
      "id": "t10_d1",
      "scenario": "Running K-Means directly on raw `[Recency_days (1..365), Freq (1..20), Spend_INR (200..250000)]` creates clusters splitting strictly by Spend bands. Why?",
      "options": [
        {
          "label": "A",
          "text": "Spend's numeric variance swamps Recency & Frequency inside Euclidean distance unless scaled"
        },
        {
          "label": "B",
          "text": "K-Means rejects columns with fewer than 100 unique integers"
        },
        {
          "label": "C",
          "text": "Recency behaves logarithmically in memory"
        },
        {
          "label": "D",
          "text": "Euclidean distance divides by Frequency"
        }
      ],
      "correct": "A",
      "explanation": "Unscaled Euclidean squared distance weights features by squared spread—giving Spend >100,000x dominance."
    },
    {
      "id": "t10_d2",
      "scenario": "How do you validate that a K=4 segmentation works cleanly in business without ground-truth `y` labels?",
      "options": [
        {
          "label": "A",
          "text": "Check Silhouette + bootstrap seed stability (`ARI`), reverse-profile raw RFM medians, & verify distinct A/B campaign response"
        },
        {
          "label": "B",
          "text": "Measure Training Accuracy against cluster IDs"
        },
        {
          "label": "C",
          "text": "Push K=150 until WCSS approaches 0"
        },
        {
          "label": "D",
          "text": "Run OLS linear regression on cluster integers"
        }
      ],
      "correct": "A",
      "explanation": "Good unsupervised segments combine geometric clarity, bootstrap repeatability, interpretable profiles, and differential response."
    }
  ],
  "labFileName": "customer_segmentation_lab.py",
  "teacherNote": "Always tame skewed Spend/Frequency with `log1p`, equalize axes with `StandardScaler`, reverse-profile medians back into rupees and days, and prove real marketing differentiation!"
};

export default function Topic10() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
