import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic15_files/worked_example_3_product_grouping_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import questions from "./topic15_files/topic15_questions.js";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Worked Example 3: Product grouping",
  "badgeCategory": "Worked Case Study 3 • E-Commerce Inventory SKU Tiers",
  "heroSummary": "Grouping retail electronics & bookstore SKUs across Unit Price (₹), Monthly Units Sold, and Gross Margin (%) to discover Fast-Moving Cash Cows, Low-Price Volume Accessories, and High-Margin Flagships.",
  "kpis": [
    {
      "label": "3D SKU Axes",
      "value": "Price(₹), Units, Margin%",
      "sub": "Multi-scale numeric features"
    },
    {
      "label": "Warehouse Tiers",
      "value": "K = 3 SKU Families",
      "sub": "Restock & pricing rules"
    },
    {
      "label": "Scale Spread",
      "value": "₹50k vs 500 vs 45%",
      "sub": "Scaling critical in 3D!"
    },
    {
      "label": "Business ROI",
      "value": "Tailored Reorder Policy",
      "sub": "Prevent stockouts & dead cash"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is SKU / Product Clustering?",
      "body": "Clustering partitions hundreds of catalog SKUs into inventory behavior tiers purely by price, velocity (units/mo), and margin—replacing flat ABC revenue heuristics."
    },
    {
      "heading": "Why Cluster 3D SKU Metrics Instead of Revenue Alone?",
      "body": "A ₹200 USB cable selling 400 units/mo at 45% margin needs completely different warehouse shelf space & reorder rules than a ₹40,000 laptop selling 2 units/mo at 10% margin—even if monthly revenue looks identical (`₹80,000`)!"
    },
    {
      "heading": "How Do We Cluster 3D Product Catalogs?",
      "body": "Apply `StandardScaler` across `[UnitPrice_INR, MonthlyUnits, MarginPct]`, verify K=3 via Elbow + Silhouette, inspect unscaled SKU centroids, and set warehouse SLA rules per tier."
    },
    {
      "heading": "When Should Retail Stores Run Product Clustering?",
      "body": "During quarterly merchandising reviews, warehouse bin optimization (put fast movers near packing counters!), and dynamic bundle pricing."
    }
  ],
  "metaphors": [
    {
      "icon": "📦",
      "title": "Warehouse Packing Zone Layout",
      "text": "Fast-moving low-price cables sit right beside billing counters; slow heavy TVs sit in deep rear racks!"
    },
    {
      "icon": "⚖️",
      "title": "Equal Rupee Revenue, Opposite DNA",
      "text": "Selling 400×₹200 vs 2×₹40k equals ₹80,000 gross—only 3D clustering separates their operational DNA cleanly."
    },
    {
      "icon": "💎",
      "title": "Margin vs Volume Balancing",
      "text": "Shows which SKUs pay rent quickly (Cash Cows) vs high-margin upsells."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Product Tier",
      "Price (₹)",
      "Monthly Velocity",
      "Gross Margin (%)",
      "Warehouse Strategy"
    ],
    "rows": [
      [
        "Fast-Moving Accessories",
        "₹150–₹450",
        "300–500 units/mo",
        "40–50%",
        "Auto-reorder weekly; pack near dispatch desk"
      ],
      [
        "Steady Mid-Range Core",
        "₹2,500–₹6,000",
        "45–90 units/mo",
        "22–30%",
        "Standard bi-weekly safety stock"
      ],
      [
        "High-Ticket Flagships",
        "₹35,000–₹70,000",
        "2–6 units/mo",
        "8–14%",
        "Just-in-time supplier order; minimize idle capital"
      ],
      [
        "Slow-Dead Clearance (if K=4)",
        "Any",
        "< 2 units/mo",
        "Low/Negative",
        "Flash bundle liquidation"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "SKU (Stock Keeping Unit)",
      "definition": "Distinct catalog product item tracked independently in inventory.",
      "relevance": "Unit of clustering in retail ops."
    },
    {
      "term": "Velocity vs Ticket Size",
      "definition": "Units sold per month vs Unit Price (₹).",
      "relevance": "Separates fast consumables from capital-heavy goods."
    },
    {
      "term": "3D Euclidean Norm",
      "definition": "Square root of sum of squared differences across 3 standardized SKU axes.",
      "relevance": "Naturally scales to arbitrary feature dimension d."
    },
    {
      "term": "ABC-XYZ Matrix Upgrade",
      "definition": "Replacing static spreadsheet brackets with ML K-Means groupings.",
      "relevance": "Adapts automatically to new product launches."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "3D Standardized Product Distance",
      "equation": "d(p, μ_k)² = (z_P − μ_P)² + (z_U − μ_U)² + (z_M − μ_M)²",
      "notes": "Price, Units, and Margin share identical SD=1.0 variance."
    },
    {
      "name": "Equal-Revenue Contrast",
      "equation": "Rev = Price × Units  (₹200×400 = ₹80k = ₹40k×2)",
      "notes": "Product of columns hides differences—multi-axis clustering preserves them!"
    },
    {
      "name": "Working Capital Proxy",
      "equation": "Capital_Tied ≈ Safety_Units × Unit_Price_Cost",
      "notes": "High-ticket cluster demands low idle inventory units."
    },
    {
      "name": "Cluster Centroid Back-Map",
      "equation": "μ_SKU,k = scaler.inverse_transform(km.cluster_centers_)[k]",
      "notes": "Prints clean `[₹ Price, Units/mo, Margin%]` per tier."
    }
  ],
  "caseStudies": [
    {
      "location": "Chandni Chowk Electronics Hub",
      "title": "Freeing ₹12 Lakh Idle Cash via Flagship Tiering",
      "detail": "K-Means isolated 18 low-velocity expensive monitors moved to supplier drop-ship!"
    },
    {
      "location": "Barrackpore Stationery Store",
      "title": "Checkout Add-On Shelf Placement",
      "detail": "Clustered high-margin high-velocity pens/notebooks onto impulse counter racks."
    },
    {
      "location": "Kolkata Book Distributors",
      "title": "Textbook vs Reference Compendium Tiers",
      "detail": "Separated seasonal exam guides from year-round reference books."
    },
    {
      "location": "Online D2C Skincare Brand",
      "title": "Subscription Eligibility Grouping",
      "detail": "High-velocity consumables pushed into automated monthly refill plans."
    }
  ],
  "pitfalls": [
    "Including calculated collinear column `TotalRevenue = Price × Units` alongside Price & Units without noticing feature weighting bias.",
    "Omitting `StandardScaler` when Price hits `₹65,000` and Margin stays `0..50%`!",
    "Grouping seasonal holiday items using full-year averages without seasonality context.",
    "Applying uniform 30-day safety buffer across all discovered SKU tiers."
  ],
  "bestPractices": [
    "Standardize `[UnitPrice, UnitsSold, MarginPct]` via `StandardScaler` cleanly.",
    "Check 3D Silhouette and Elbow curves (`K=2..5`).",
    "Attach cluster labels back to catalog SKUs and audit top 5 items inside each tier.",
    "Convert discovered SKU tiers directly into differentiated reorder lead times."
  ],
  "hintPrompt": "Watch why scaling `₹45,000` laptops beside `12%` profit margin prevents Margin% from disappearing completely!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why might SKU A (`₹200 × 400 units/mo`) and SKU B (`₹40,000 × 2 units/mo`) score identical monthly revenue (`₹80,000`) yet sit miles apart in 3D K-Means?",
      "options": [
        {
          "label": "A",
          "text": "Because keeping `Price` and `Units` as separate standardized dimensions preserves their huge operational opposite!"
        },
        {
          "label": "B",
          "text": "KMeans computes revenue internally"
        },
        {
          "label": "C",
          "text": "StandardScaler multiplies both columns"
        },
        {
          "label": "D",
          "text": "They always merge into the same cluster"
        }
      ],
      "correct": "A",
      "explanation": "Separate axes keep velocity and unit ticket distinct."
    },
    {
      "id": 2,
      "scenario": "Without `StandardScaler`, which SKU axis dominates Euclidean distance when `Price ~ ₹45,000` and `MarginPct ~ 25%`?",
      "options": [
        {
          "label": "A",
          "text": "`Price (₹)` completely dwarfs `MarginPct` by roughly `3,200,000 : 1` in squared differences!"
        },
        {
          "label": "B",
          "text": "`MarginPct`"
        },
        {
          "label": "C",
          "text": "Both balance cleanly"
        },
        {
          "label": "D",
          "text": "Zero difference"
        }
      ],
      "correct": "A",
      "explanation": "`45000²` eclipses `25²` catastrophically without feature scaling."
    }
  ],
  "labFileName": "worked_example_3_product_grouping_lab.py",
  "teacherNote": "Focus carefully on the core intuition of Worked Example 3: Product grouping (Worked Case Study 3 • E-Commerce Inventory SKU Tiers). Whenever applying Euclidean distance in real Barrackpore/Kolkata tabular work, inspect feature scales first, verify monotonic WCSS drops across iterations, and run the attached Python lab line by line before moving on."
};

const Topic15 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic15;
