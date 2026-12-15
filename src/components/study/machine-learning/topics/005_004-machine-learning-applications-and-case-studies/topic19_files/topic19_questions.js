/**
 * Topic 19: Worked Example 3: Customer segmentation case study
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why does Worked Example 3 run Raw vs Scaled ablation side-by-side?",
    "shortAnswer": "Demonstrates concretely how unscaled ₹100,000 variance blinds K-Means to Frequency & Recency.",
    "explanation": "Demonstrates concretely how unscaled ₹100,000 variance blinds K-Means to Frequency & Recency.",
    "hint": "Never skip numeric scaling.",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"ablate_raw_vs_scaled\""
  },
  {
    "id": 2,
    "question": "Why summarize fitted clusters with MEDIANS rather than MEANS?",
    "shortAnswer": "Residual big wholesale outliers skew segment averages upward falsely.",
    "explanation": "Residual big wholesale outliers skew segment averages upward falsely.",
    "hint": "Present Median + IQR.",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"median_iqr\""
  },
  {
    "id": 3,
    "question": "How should K be finalized if `K=2` scores higher Silhouette (`0.54`) than `K=4` (`0.46`)?",
    "shortAnswer": "Two clusters only separate whales from everyone else; `K=4` captures actionable Champions, Loyals, At-Risk VIPs, & Dormants cleanly!",
    "explanation": "Two clusters only separate whales from everyone else; `K=4` captures actionable Champions, Loyals, At-Risk VIPs, & Dormants cleanly!",
    "hint": "Combine math + CRM actionability.",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"silhouette_plus_action\""
  },
  {
    "id": 4,
    "question": "What is Seed Stability (`n_init`) checking in K-Means?",
    "shortAnswer": "Verifies different random centroid starts converge consistently to nearly identical partitions.",
    "explanation": "Verifies different random centroid starts converge consistently to nearly identical partitions.",
    "hint": "Set high restarts (`n_init=20`).",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"kmeans_plusplus\""
  },
  {
    "id": 5,
    "question": "Why freeze RFM centroids for 1–2 quarters after launch?",
    "shortAnswer": "Keeps `'Champion'` thresholds steady so monthly CRM reports track genuine user upgrades accurately.",
    "explanation": "Keeps `'Champion'` thresholds steady so monthly CRM reports track genuine user upgrades accurately.",
    "hint": "Freeze scaler + centers.",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"migration_matrix\""
  },
  {
    "id": 6,
    "question": "Why keep `log1p` alongside `StandardScaler` instead of Z-score alone?",
    "shortAnswer": "Log1p pulls 50x heavy spenders closer cleanly before computing Z-scores.",
    "explanation": "Log1p pulls 50x heavy spenders closer cleanly before computing Z-scores.",
    "hint": "Tame heavy tail first.",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"log1p_then_z\""
  },
  {
    "id": 7,
    "question": "What error occurs if negative refund orders leave net `Monetary < 0` before `log1p`?",
    "shortAnswer": "`np.log1p(negative < -1)` outputs NaN/complex errors! Clamp net returns `np.maximum(0, net_spend)` first.",
    "explanation": "`np.log1p(negative < -1)` outputs NaN/complex errors! Clamp net returns `np.maximum(0, net_spend)` first.",
    "hint": "Sanitize negative spend before log1p.",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"clip_min_zero\""
  },
  {
    "id": 8,
    "question": "How can `'At-Risk VIP'` (`Cluster 2`) earn highest marketing ROI?",
    "shortAnswer": "High historical spend (`₹38k+`) proves willingness to pay, while high recency (`>120d`) warns imminent churn.",
    "explanation": "High historical spend (`₹38k+`) proves willingness to pay, while high recency (`>120d`) warns imminent churn.",
    "hint": "Prioritize high-touch winback.",
    "level": "Basic",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"vip_winback\""
  },
  {
    "id": 9,
    "question": "How do product categories fit into RFM clustering cleanly?",
    "shortAnswer": "Add dense category spend percentage shares (`pct_electronics, pct_apparel`) rather than 500 sparse SKU one-hots.",
    "explanation": "Add dense category spend percentage shares (`pct_electronics, pct_apparel`) rather than 500 sparse SKU one-hots.",
    "hint": "Compact category mix ratios.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"category_share_pct\""
  },
  {
    "id": 10,
    "question": "What distinguishes Dormant Low-Spend from New 1-Order Users?",
    "shortAnswer": "Both have `Frequency=1`, yet Dormant ordered 200 days ago while New Users ordered 5 days ago (`Recency` separates them!).",
    "explanation": "Both have `Frequency=1`, yet Dormant ordered 200 days ago while New Users ordered 5 days ago (`Recency` separates them!).",
    "hint": "Recency isolates cold-start newcomers.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"recency_separates\""
  },
  {
    "id": 11,
    "question": "Why check `Cluster Sizes` (`e.g. avoid one n=2 singleton cluster`)?",
    "shortAnswer": "A tiny 2-customer cluster signals isolated data-entry error whales stealing a centroid (`filter/inspect outliers!`).",
    "explanation": "A tiny 2-customer cluster signals isolated data-entry error whales stealing a centroid (`filter/inspect outliers!`).",
    "hint": "Audit cluster min-size.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"min_cluster_pct\""
  },
  {
    "id": 12,
    "question": "When should `K-Medoids (PAM)` replace K-Means?",
    "shortAnswer": "When datasets have extreme non-Gaussian outliers or custom L1/Gower mixed data distances.",
    "explanation": "When datasets have extreme non-Gaussian outliers or custom L1/Gower mixed data distances.",
    "hint": "Robust median centers.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"kmedoids_pam\""
  },
  {
    "id": 13,
    "question": "Why validate clusters with an independent marketing test (`email open / conversion lift`)?",
    "shortAnswer": "True commercial proof shows distinct segments react differently to tailored offers.",
    "explanation": "True commercial proof shows distinct segments react differently to tailored offers.",
    "hint": "A/B lift verification.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"ab_differential_lift\""
  },
  {
    "id": 14,
    "question": "How does `Adjusted Rand Index (ARI)` quantify seed stability?",
    "shortAnswer": "Measures cluster agreement between two runs adjusted for random chance (`1.0 = exact same partition`).",
    "explanation": "Measures cluster agreement between two runs adjusted for random chance (`1.0 = exact same partition`).",
    "hint": "Run 5 seeds check `ARI > 0.85`.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"adjusted_rand_score\""
  },
  {
    "id": 15,
    "question": "What breaks Euclidean clustering if correlated columns (`Spend` + `Items` + `Orders`) all enter together?",
    "shortAnswer": "Correlated dimensions count twice inside squared distances (`over-weighting volume silently`).",
    "explanation": "Correlated dimensions count twice inside squared distances (`over-weighting volume silently`).",
    "hint": "Use orthogonal AOV (`Spend/Orders`) + Orders.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"orthogonal_rfm\""
  },
  {
    "id": 16,
    "question": "Why avoid passing `Customer_ID` or `ZipCode_Integer` into K-Means?",
    "shortAnswer": "Arbitrary numeric IDs create meaningless numeric distances partitioning customer join dates accidentally.",
    "explanation": "Arbitrary numeric IDs create meaningless numeric distances partitioning customer join dates accidentally.",
    "hint": "Strip identifier integers strictly!",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"drop_id_cols\""
  },
  {
    "id": 17,
    "question": "What visualization best communicates 3D RFM segments clearly to executives?",
    "shortAnswer": "Radar/Snake plots of scaled Z-means paired side-by-side with exact Raw Median KPI cards (`INR + Days`).",
    "explanation": "Radar/Snake plots of scaled Z-means paired side-by-side with exact Raw Median KPI cards (`INR + Days`).",
    "hint": "Visual intuition + concrete units.",
    "level": "Intermediate",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"snake_plot + raw_table\""
  },
  {
    "id": 18,
    "question": "How do seasonal businesses (`e.g. Diwali jewelers`) adapt Recency?",
    "shortAnswer": "Longer multi-year purchase cycles mean 180-day Recency is normal (`tune lookback window to 24–36 months`).",
    "explanation": "Longer multi-year purchase cycles mean 180-day Recency is normal (`tune lookback window to 24–36 months`).",
    "hint": "Match window to purchase cadence.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"domain_lookback\""
  },
  {
    "id": 19,
    "question": "Why handle guest checkout rows carefully prior to aggregation?",
    "shortAnswer": "Pooling all null-ID guest checkouts creates one fake million-order super-customer (`exclude null IDs`).",
    "explanation": "Pooling all null-ID guest checkouts creates one fake million-order super-customer (`exclude null IDs`).",
    "hint": "Filter verified registered IDs.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"filter_valid_id\""
  },
  {
    "id": 20,
    "question": "How does PCA help when expanding RFM from 3 to 12 behavioral signals?",
    "shortAnswer": "Removes collinear correlations (`orthogonal principal axes`) before K-Means clustering cleanly.",
    "explanation": "Removes collinear correlations (`orthogonal principal axes`) before K-Means clustering cleanly.",
    "hint": "PCA(n_components=0.90) + Scale.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"scale_pca_kmeans\""
  },
  {
    "id": 21,
    "question": "What should happen to wholesale B2B accounts sneaking inside retail customer tables?",
    "shortAnswer": "Route massive B2B bulk buyers (`top 0.5% > ₹5L/mo`) to dedicated B2B Key Account tracks prior to clustering.",
    "explanation": "Route massive B2B bulk buyers (`top 0.5% > ₹5L/mo`) to dedicated B2B Key Account tracks prior to clustering.",
    "hint": "Separate structural business tiers.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"split_b2b_retail\""
  },
  {
    "id": 22,
    "question": "Why avoid forcing every shopper cleanly if density differs sharply?",
    "shortAnswer": "Fuzzy C-Means or GMM outputs soft mixture probabilities (`70% Loyal / 30% At-Risk`) useful for borderline outreach.",
    "explanation": "Fuzzy C-Means or GMM outputs soft mixture probabilities (`70% Loyal / 30% At-Risk`) useful for borderline outreach.",
    "hint": "Soft probability assignments.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"gmm_probs\""
  },
  {
    "id": 23,
    "question": "How can segments personalize app homepages automatically?",
    "shortAnswer": "Dormant bargain hunters see clearance banners; Champions see early VIP product drops.",
    "explanation": "Dormant bargain hunters see clearance banners; Champions see early VIP product drops.",
    "hint": "Real-time segment badge lookup.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"feature_store_persona\""
  },
  {
    "id": 24,
    "question": "Why include Tenure alongside RFM?",
    "shortAnswer": "Distinguishes brand-new month-1 regulars from loyal 5-year advocates.",
    "explanation": "Distinguishes brand-new month-1 regulars from loyal 5-year advocates.",
    "hint": "Adds lifecycle maturity axis.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"tenure_months\""
  },
  {
    "id": 25,
    "question": "Summarize Worked Example 3 cleanly:",
    "shortAnswer": "Net RFM -> Clip>=0 + Log1p + Z-Scale -> K-Sweep (WCSS + Sil + ARI) -> Reverse Median Playbooks + Frozen Tracking.",
    "explanation": "Net RFM -> Clip>=0 + Log1p + Z-Scale -> K-Sweep (WCSS + Sil + ARI) -> Reverse Median Playbooks + Frozen Tracking.",
    "hint": "Principled CRM segmentation.",
    "level": "Advanced",
    "codeExample": "# Topic 19: Worked Example 3: Customer segmentation case study\n# Key Takeaway Check\nrule_check = \"log1p_z_km_reverse\""
  }
];

export default questions;
