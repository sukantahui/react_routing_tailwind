/**
 * Topic 10: Customer segmentation
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why must Spend and Frequency be scaled before K-Means?",
    "shortAnswer": "Unscaled ₹50,000 variance dwarfs 1..20 order counts completely inside squared Euclidean distance.",
    "explanation": "Unscaled ₹50,000 variance dwarfs 1..20 order counts completely inside squared Euclidean distance.",
    "hint": "Log1p + StandardScaler equalizes axes.",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"Z = (X - mu)/sd\""
  },
  {
    "id": 2,
    "question": "Why transform Spend with `log1p` prior to StandardScaler?",
    "shortAnswer": "A few wholesale outliers distort sample mean and compress regular shoppers into one corner.",
    "explanation": "A few wholesale outliers distort sample mean and compress regular shoppers into one corner.",
    "hint": "Dampens right-skewed whales.",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"np.log1p(spend)\""
  },
  {
    "id": 3,
    "question": "What do R, F, M measure in CRM analytics?",
    "shortAnswer": "Recency (`days since last order`), Frequency (`count`), Monetary (`total net spend`).",
    "explanation": "Recency (`days since last order`), Frequency (`count`), Monetary (`total net spend`).",
    "hint": "Captures customer warmth + loyalty + scale.",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"RFM tuple\""
  },
  {
    "id": 4,
    "question": "What is Reverse Profiling of clusters?",
    "shortAnswer": "Computing median Days, Orders, & INR on original unscaled units per fitted cluster.",
    "explanation": "Computing median Days, Orders, & INR on original unscaled units per fitted cluster.",
    "hint": "Turns abstract Cluster 0/1/2 into human personas.",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"median_raw_per_cluster\""
  },
  {
    "id": 5,
    "question": "Why shouldn't K be picked by minimizing WCSS blindly?",
    "shortAnswer": "WCSS drops monotonically to 0 when `K = N` (each buyer becomes a useless singleton cluster).",
    "explanation": "WCSS drops monotonically to 0 when `K = N` (each buyer becomes a useless singleton cluster).",
    "hint": "Look for diminishing Elbow + Silhouette.",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"elbow + silhouette\""
  },
  {
    "id": 6,
    "question": "Why validate cluster stability (`seed / bootstrap ARI`)?",
    "shortAnswer": "Unstable noisy boundaries flip customers randomly between segments on tiny refreshes.",
    "explanation": "Unstable noisy boundaries flip customers randomly between segments on tiny refreshes.",
    "hint": "Test 20 random inits (`n_init=20`) + bootstrap.",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"ARI > 0.80\""
  },
  {
    "id": 7,
    "question": "What defines `'At-Risk VIPs'` inside RFM segmentation?",
    "shortAnswer": "High historical Monetary & Frequency combined with worryingly high Recency (`days idle > 90`).",
    "explanation": "High historical Monetary & Frequency combined with worryingly high Recency (`days idle > 90`).",
    "hint": "Top reactivation campaign target!",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"high_FM + high_R\""
  },
  {
    "id": 8,
    "question": "How do Returns/Cancellations affect RFM?",
    "shortAnswer": "Deduct refunded orders; gross spend misclassifies serial returners as `'Champions'`!",
    "explanation": "Deduct refunded orders; gross spend misclassifies serial returners as `'Champions'`!",
    "hint": "Compute net non-returned spend.",
    "level": "Basic",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"net_spend\""
  },
  {
    "id": 9,
    "question": "When does Gaussian Mixture (`GMM`) beat K-Means?",
    "shortAnswer": "When customer clusters stretch elliptically diagonally and soft probability cluster weights help.",
    "explanation": "When customer clusters stretch elliptically diagonally and soft probability cluster weights help.",
    "hint": "Allows soft membership scores.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"GaussianMixture\""
  },
  {
    "id": 10,
    "question": "When does Hierarchical Clustering help executives?",
    "shortAnswer": "Small B2B account portfolios (`50–500 clients`) where dendrogram trees visualize merge hierarchy clearly.",
    "explanation": "Small B2B account portfolios (`50–500 clients`) where dendrogram trees visualize merge hierarchy clearly.",
    "hint": "Clean taxonomy tree.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"AgglomerativeClustering\""
  },
  {
    "id": 11,
    "question": "Why beware Silhouette blindly favoring `K=2`?",
    "shortAnswer": "Extreme whale separation gives high mathematical gap at `K=2` even when business needs 4 lifecycle tiers.",
    "explanation": "Extreme whale separation gives high mathematical gap at `K=2` even when business needs 4 lifecycle tiers.",
    "hint": "Balance Silhouette with CRM utility.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"actionable_k\""
  },
  {
    "id": 12,
    "question": "How do RFM clusters stay updated in production (`Migration Tracking`)?",
    "shortAnswer": "Re-score monthly and monitor Transition Matrices (`e.g. % Champions sliding into At-Risk`).",
    "explanation": "Re-score monthly and monitor Transition Matrices (`e.g. % Champions sliding into At-Risk`).",
    "hint": "Tracks cohort health longitudinally.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"cluster_transition_matrix\""
  },
  {
    "id": 13,
    "question": "Can categorical product affinities enter K-Means cleanly?",
    "shortAnswer": "Directly one-hot encoding 200 categories creates sparse Euclidean distortion; compress via category share % (`% Grocery, % Electronics`) or SVD first.",
    "explanation": "Directly one-hot encoding 200 categories creates sparse Euclidean distortion; compress via category share % (`% Grocery, % Electronics`) or SVD first.",
    "hint": "Use dense category spend ratios.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"pct_category_mix\""
  },
  {
    "id": 14,
    "question": "What happens if `Customer_ID` missing/guest checkout rows collapse into one `'GUEST'` ID?",
    "shortAnswer": "Creates one monstrous phantom `'super-whale'` buying 50,000 times (`clean out nulls first!`).",
    "explanation": "Creates one monstrous phantom `'super-whale'` buying 50,000 times (`clean out nulls first!`).",
    "hint": "Drop/isolate anonymous guest orders.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"filter(customer_id.notna())\""
  },
  {
    "id": 15,
    "question": "Why standardize features using Training period constants before tracking migration next month?",
    "shortAnswer": "Prevents shifting global averages from silently redefining what `'VIP'` means month-to-month.",
    "explanation": "Prevents shifting global averages from silently redefining what `'VIP'` means month-to-month.",
    "hint": "Freeze scaler & centroids carefully.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"frozen_rfm_centroids\""
  },
  {
    "id": 16,
    "question": "Why separate `'Tenure'` from `'Recency'`?",
    "shortAnswer": "A 2-week-old newcomer (`Recency=5d, Tenure=14d`) differs radically from a 4-year loyalist (`Recency=5d, Tenure=1400d`)!",
    "explanation": "A 2-week-old newcomer (`Recency=5d, Tenure=14d`) differs radically from a 4-year loyalist (`Recency=5d, Tenure=1400d`)!",
    "hint": "Add Tenure & Inter-purchase interval.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"tenure_days\""
  },
  {
    "id": 17,
    "question": "How does DBSCAN differ from K-Means on retail data?",
    "shortAnswer": "Isolates density pockets and explicitly flags isolated anomaly whales as `-1 Noise` rather than pulling centroids.",
    "explanation": "Isolates density pockets and explicitly flags isolated anomaly whales as `-1 Noise` rather than pulling centroids.",
    "hint": "Useful when noise outliers dominate.",
    "level": "Intermediate",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"eps, min_samples\""
  },
  {
    "id": 18,
    "question": "How should marketing validate cluster value financially?",
    "shortAnswer": "A/B test tailored messages (`VIP early access` vs `winback coupon`) and verify higher response than unsegmented blasts.",
    "explanation": "A/B test tailored messages (`VIP early access` vs `winback coupon`) and verify higher response than unsegmented blasts.",
    "hint": "Empirical differential lift check.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"segment_ab_lift\""
  },
  {
    "id": 19,
    "question": "Why inspect Medians instead of Means per persona?",
    "shortAnswer": "A couple remaining extreme whales inflate cluster mean spend falsely.",
    "explanation": "A couple remaining extreme whales inflate cluster mean spend falsely.",
    "hint": "Present Median + IQR (`25%..75%`).",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"median_and_iqr\""
  },
  {
    "id": 20,
    "question": "Should sensitive demographic traits (`religion, gender`) define segments?",
    "shortAnswer": "Avoid unless strictly legal & necessary; behavioral RFM predicts buying cleanly without discriminatory leakage.",
    "explanation": "Avoid unless strictly legal & necessary; behavioral RFM predicts buying cleanly without discriminatory leakage.",
    "hint": "Pure behavioral clustering.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"behavior_only_rfm\""
  },
  {
    "id": 21,
    "question": "What is the curse of dimensionality in 50-feature clustering?",
    "shortAnswer": "Pairwise Euclidean distances flatten (`max_dist ≈ min_dist`) across 50 noisy dimensions, ruining K-Means!",
    "explanation": "Pairwise Euclidean distances flatten (`max_dist ≈ min_dist`) across 50 noisy dimensions, ruining K-Means!",
    "hint": "Keep compact 4–10 orthogonal features / PCA.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"compact_orthogonal_dims\""
  },
  {
    "id": 22,
    "question": "Why check feature correlation (`Total_Spend` vs `Total_Items`)?",
    "shortAnswer": "Double-counting redundant correlated features gives that axis 2x hidden weight inside distance.",
    "explanation": "Double-counting redundant correlated features gives that axis 2x hidden weight inside distance.",
    "hint": "Include Avg Order Value (`AOV`) + Frequency cleanly.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"frequency + aov\""
  },
  {
    "id": 23,
    "question": "How do you assign a brand-new shopper cleanly (`cold start`)?",
    "shortAnswer": "Place into explicit `'New Onboarding Cohort'` for first 30 days instead of forcing immature 1-order metrics.",
    "explanation": "Place into explicit `'New Onboarding Cohort'` for first 30 days instead of forcing immature 1-order metrics.",
    "hint": "Dedicate explicit Day-0 tier.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"if orders == 1 and tenure < 30\""
  },
  {
    "id": 24,
    "question": "What warns that clusters aren't truly distinct?",
    "shortAnswer": "All K segments convert identically (`~8%`) across past campaigns and Silhouette sits `< 0.18`.",
    "explanation": "All K segments convert identically (`~8%`) across past campaigns and Silhouette sits `< 0.18`.",
    "hint": "Data lacks multimodal natural pockets.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"rule_tiers_instead\""
  },
  {
    "id": 25,
    "question": "Summarize Customer Segmentation cleanly:",
    "shortAnswer": "Net RFM -> Log1p + StandardScaler -> Stable K-Means (`n_init=20`) -> Reverse-profile INR/Days -> Differential A/B ROI.",
    "explanation": "Net RFM -> Log1p + StandardScaler -> Stable K-Means (`n_init=20`) -> Reverse-profile INR/Days -> Differential A/B ROI.",
    "hint": "Actionable CRM personas.",
    "level": "Advanced",
    "codeExample": "# Topic 10: Customer segmentation\n# Key Takeaway Check\nrule_check = \"RFM + log1p + scale\""
  }
];

export default questions;
