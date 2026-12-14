import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic12_files/cluster_interpretation_lab.py?raw";
import noteText from "./topic12_files/topic12_note.txt?raw";
import questions from "./topic12_files/topic12_questions.js";

const TOPIC_DATA = {
  "topicIndex": 12,
  "title": "Cluster interpretation",
  "badgeCategory": "Human Insights • Reverse-Scaling Centroids, Naming Personas & Profiling",
  "heroSummary": "Clustering only delivers real business or educational value once raw integer labels (`Cluster 0, 1, 2`) are translated back into original human scales via `inverse_transform`, audited across feature averages & spreads, named cleanly as actionable personas, and verified via held-out validation.",
  "kpis": [
    {
      "label": "Key Code Step",
      "value": "scaler.inverse_transform()",
      "sub": "Z-scores -> Rupees/Marks"
    },
    {
      "label": "Profile Audit",
      "value": "Mean, Median, Size %",
      "sub": "Detect outliers/empty skew"
    },
    {
      "label": "Persona Output",
      "value": "Actionable Naming",
      "sub": "'VIP Frequent', 'At-Risk'..."
    },
    {
      "label": "Feature Lift",
      "value": "Relative Index vs Global",
      "sub": "Cluster Mean / Global Mean"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Cluster Interpretation?",
      "body": "Cluster Interpretation translates abstract mathematical prototypes (`Cluster 0: [-0.85, +1.42]`) into domain-clear behavioral narratives—unscaling centroids back into original units (`[Spend ₹1,800, Visits 12/mo]`), checking cluster sizes, and auditing non-clustering attributes (`Age, City, Churn`)."
    },
    {
      "heading": "Why Do Clustering Projects Fail Without Thoughtful Interpretation?",
      "body": "Showing a Kolkata CEO `'Cluster 0 = [-0.9, +1.2]'` creates zero revenue! Even worse, mistaking standardized Z-scores or unshuffled cluster IDs (`0` vs `1`) leads marketing teams to mail luxury ₹50k coupons straight to Budget students!"
    },
    {
      "heading": "How Do Analysts Profile Discovered Clusters Systematically?",
      "body": "1) Unscale centroids via `scaler.inverse_transform()` AND check `groupby('Cluster').median()` (guarding skew). 2) Compute **Relative Feature Lift (`Cluster Mean / Overall Mean`)** highlighting what differentiates each group cleanly (`e.g. Visits 2.6× avg!`). 3) Cross-tabulate external domain attributes (`Churned %, Preferred Category`). 4) Assign memorable descriptive persona names!"
    },
    {
      "heading": "When Do Cluster Profiles Reveal Missing Feature Cleaning or Wrong K?",
      "body": "If Cluster 2 prints `n = 2 customers (0.1%)` with average bill `₹8,40,000` (`outlier island`) OR two clusters show nearly identical unscaled feature averages (`diff < 5%`), reduce K or clean extreme anomalies immediately!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏷️",
      "title": "Naming Unlabeled Crates After Opening Them",
      "text": "K-Means seals items neatly into Box #0, Box #1, Box #2. Interpretation opens each crate, averages the tags inside (`Spend, Visits, Churn`), and writes crisp labels: `'Loyal VIPs'`, `'Window Shoppers'`, `'Dormant Rare'`!"
    },
    {
      "icon": "📊",
      "title": "Relative Lift Bar Chart (`1.0×` = Average Baseline)",
      "text": "Saying Cluster 1 visits `11/mo` gets way sharper when you compute **Relative Lift `11 / 4.2 = 2.62×` above store average!**"
    },
    {
      "icon": "🌳",
      "title": "Fit a Shallow Decision Tree (`max_depth=3`) to Explain Clusters!",
      "text": "Bonus pro trick: fit a tiny Decision Tree predicting `km.labels_` from unscaled features—giving instant plain-English IF-ELSE rules explaining every cluster boundary!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Cluster ID",
      "Share %",
      "Avg Spend (₹)",
      "Avg Visits/Mo",
      "Churn Rate (External Check)",
      "Named Persona & Action"
    ],
    "rows": [
      [
        "Cluster 0",
        "45% (450)",
        "₹1,800 (0.3×)",
        "2.0 (0.4×)",
        "38% High Churn",
        "`Budget Occasional`: Entry-tier discount SMS"
      ],
      [
        "Cluster 1",
        "30% (300)",
        "₹14,500 (2.1×)",
        "11.0 (2.4×)",
        "4% Ultra Loyal",
        "`Core VIP Champions`: Early festive access + loyalty"
      ],
      [
        "Cluster 2",
        "25% (250)",
        "₹21,000 (3.0×)",
        "1.5 (0.3×)",
        "22% Moderate",
        "`Big-Ticket Rare Buyers`: Festive big-appliance alerts"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Cluster Persona",
      "definition": "Human-friendly behavioral name summarizing a cluster's distinctive centroid signature.",
      "relevance": "Enables marketing, faculty, and ops teams to act on findings."
    },
    {
      "term": "Feature Lift Index",
      "definition": "`Cluster Mean_j / Global Mean_j` showing proportional strength above (`>1.2×`) or below (`<0.8×`) overall average.",
      "relevance": "Spotlights key distinguishing traits across differing feature scales."
    },
    {
      "term": "Post-Hoc Surrogate Decision Tree",
      "definition": "Fitting a shallow (`max_depth=3`) Decision Tree `X -> km.labels_` to extract explicit human-readable boundary thresholds.",
      "relevance": "Turns geometric Voronoi planes into plain `IF Spend > 9500 AND Visits > 6` rules!"
    },
    {
      "term": "External Profiling Variables",
      "definition": "Held-out descriptive columns NOT used in distance clustering (`e.g. City, Churn, Device`), cross-tabulated per cluster afterward.",
      "relevance": "Validates real behavioral coherence independently!"
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Unscaled Centroid Recovery",
      "equation": "Center_orig[k, j] = ( Center_Z[k, j] · σ_j ) + μ_j",
      "notes": "Performed automatically by `scaler.inverse_transform(km.cluster_centers_)`."
    },
    {
      "name": "Relative Lift Index",
      "equation": "Lift(k, j) = Mean_cluster(k, j) / Mean_global(j)",
      "notes": "Example: `Lift > 1.50` highlights standout strengths of Cluster `k` cleanly."
    },
    {
      "name": "Snake Plot (Standardized Comparison)",
      "equation": "Plot Z-score centroid profiles `(Center_Z[k, 1..d])` across features cleanly on one line chart!",
      "notes": "Shows visually where clusters cross and separate across all d attributes at once."
    },
    {
      "name": "Minimum Viable Cluster Count Guard",
      "equation": "Check  |C_k| / N  ≥  0.05  (avoid tiny <2–5% noise islands unless anomaly triage!)",
      "notes": "Ensures every cluster justifies dedicated operational campaigns."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Strategy",
      "title": "Distinguishing Cluster 1 vs Cluster 2 Via Visits Lift",
      "detail": "Both Cluster 1 (`₹14.5k`) and Cluster 2 (`₹21.0k`) spent heavily—checking Visits (`11.0/mo` vs `1.5/mo`) separated `'Daily Loyalists'` from `'One-Time Appliance Shoppers'` cleanly!"
    },
    {
      "location": "Barrackpore Tuition Mentorship",
      "title": "Surrogate Decision Tree Explains Student Clusters to Parents",
      "detail": "Training `DecisionTreeClassifier(max_depth=2)` on K-Means student labels gave clear rules (`Attendance < 65%` & `Mock < 55%` -> Foundation Group) parents immediately understood."
    },
    {
      "location": "Shyamnagar Retail Promotion Test",
      "title": "External Churn Validation Across Segments",
      "detail": "Even though `Churn_Flag` was withheld from clustering, Cluster 0 showed `38%` churn vs Cluster 1 `4%`—confirming clusters captured real retention drivers!"
    },
    {
      "location": "Ichapur Supermarket Audit",
      "title": "Spotting Fake 2-Member Cluster via Cluster Size Table",
      "detail": "Cluster 3 contained just 2 extreme wholesale bulk accounts (`0.2%` share); cleaning wholesale accounts restored clean 3-tier retail groups."
    }
  ],
  "pitfalls": [
    "Naming clusters using raw Z-scores (`'-0.85'`) directly instead of inverse-transformed original Rupees/Scores!",
    "Checking ONLY Mean per cluster on right-skewed income data (`check Median alongside Mean so 1 outlier doesn't skew persona naming!`).",
    "Forgetting that Cluster `'0'` changes ID arbitrarily (`could become '2'`) whenever training data updates—identify clusters dynamically by centroid rule (`argmax Spend`), NEVER hardcode `'if label == 0 -> VIP'` blindly across re-fits!",
    "Ignoring tiny 1–2 point clusters when reporting segment shares."
  ],
  "bestPractices": [
    "Always build a neat **Cluster Summary Card** showing: `Size (%)`, `Mean & Median (original units)`, `Lift vs Global Avg`, and `Persona Name + Recommended Action`.",
    "Render a **Snake Plot** (`standardized Z-score line profiles`) alongside **Original-Unit Tables**.",
    "Fit a shallow **Surrogate Decision Tree (`max_depth=3`)** to translate K-Means clusters into transparent `IF-THEN` business rules.",
    "Assign persona tags programmatically by centroid sorting (`e.g. rank clusters by inverse_transform Spend`) before automating production pipelines!"
  ],
  "hintPrompt": "Watch out for production automation bugs: if tonight's nightly retrain of `KMeans(3)` swaps `'Cluster 0'` (`VIP`) with `'Cluster 2'` (`Budget`), how do you prevent your marketing server from accidentally sending VIP coupons to Budget users?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Cluster 2 has `Mean Spend = ₹18,000` (Global avg `₹6,000`) and `Mean Visits = 1.2/mo` (Global avg `4.0/mo`). State the Relative Lift Indices cleanly and pick the best persona!",
      "options": [
        {
          "label": "A",
          "text": "Spend Lift = `3.0×`, Visits Lift = `0.3×` -> `'Big-Ticket Infrequent Buyers'`!"
        },
        {
          "label": "B",
          "text": "Spend Lift = `0.33×` -> `'Budget Shoppers'`"
        },
        {
          "label": "C",
          "text": "Visits Lift = `3.3×` -> `'Frequent Impulse Buyers'`"
        },
        {
          "label": "D",
          "text": "Random label"
        }
      ],
      "correct": "A",
      "explanation": "Lift = Cluster / Global -> `18000/6000 = 3.0×` Spend, `1.2/4.0 = 0.30×` Visits -> Big-Ticket Rare Buyers!"
    },
    {
      "id": 2,
      "scenario": "Which clever interpretability technique converts opaque Voronoi distance clusters into crisp plain-English rules like `'IF Practice_Hrs < 3.0 AND Score < 55 -> Needs Foundation Support'`?",
      "options": [
        {
          "label": "A",
          "text": "Train a shallow **Surrogate Decision Tree** (`max_depth=2..3`) predicting `km.labels_` from unscaled features!"
        },
        {
          "label": "B",
          "text": "Compute WCSS / N"
        },
        {
          "label": "C",
          "text": "Double `max_iter` to 600"
        },
        {
          "label": "D",
          "text": "Inspect raw Euclidean distances"
        }
      ],
      "correct": "A",
      "explanation": "Decision trees extract human-readable axis-aligned rules mimicking cluster partitions cleanly."
    }
  ],
  "labFileName": "cluster_interpretation_lab.py",
  "teacherNote": "Share that clever **Nearest Real Customer (`Medoid Prototype`)** presentation trick with Tuhina: instead of showing virtual decimals `'2.3 visits'`, pull the closest real customer to `μ_k` so clients immediately picture a real person!"
};

const Topic12 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic12;
