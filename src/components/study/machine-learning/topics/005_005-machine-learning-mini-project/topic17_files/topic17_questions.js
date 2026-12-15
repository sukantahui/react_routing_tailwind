/**
 * Topic 17: Example Project 3: Customer Segmentation
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why did Project 3 run `Raw vs Log1p+Scaled` as an explicit ablation experiment?",
    "shortAnswer": "Proves quantitatively how unscaled Rupee variance destroys Recency/Frequency structure before `log1p+Z` restores `Silhouette`.",
    "explanation": "Proves quantitatively how unscaled Rupee variance destroys Recency/Frequency structure before `log1p+Z` restores `Silhouette`.",
    "hint": "Quantitative justification in slides.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"raw_vs_scaled_ablation\""
  },
  {
    "id": 2,
    "question": "What does Project 3's **Seed Pair-Agreement (`> 85%`)** validate cleanly?",
    "shortAnswer": "Different random K-Means starting initializations converge to near-identical customer partitions (`proving real structure`).",
    "explanation": "Different random K-Means starting initializations converge to near-identical customer partitions (`proving real structure`).",
    "hint": "Reproducible geometric stability.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"seed_agreement_check\""
  },
  {
    "id": 3,
    "question": "Why compute **`max(0, Net_Spend)`** cleanly before `log1p`?",
    "shortAnswer": "Prevents returned/refunded negative totals from producing `NaN` undefined log math.",
    "explanation": "Prevents returned/refunded negative totals from producing `NaN` undefined log math.",
    "hint": "Guard logarithm domain.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"clamp_zero_returns\""
  },
  {
    "id": 4,
    "question": "Why MUST CRM reports show **Medians in Rupees & Days** rather than cluster Z-centers (`+1.2, -0.7`)?",
    "shortAnswer": "Business teams execute offers based on ₹35k historical spend and 135-day lapse—never standardized numbers!",
    "explanation": "Business teams execute offers based on ₹35k historical spend and 135-day lapse—never standardized numbers!",
    "hint": "Human-readable persona cards.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"reverse_median_cards\""
  },
  {
    "id": 5,
    "question": "Which segment in Project 3 typically yields highest instant CRM campaign return?",
    "shortAnswer": "**At-Risk VIPs** (`high past spend + 100+ days quiet`)—proven buyers slipping away unless engaged.",
    "explanation": "**At-Risk VIPs** (`high past spend + 100+ days quiet`)—proven buyers slipping away unless engaged.",
    "hint": "Target winback outreach first.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"at_risk_vip_roi\""
  },
  {
    "id": 6,
    "question": "Why avoid sending 25%-off coupons blindly to `'Champions'` (`Rec=10d, Orders=16`)?",
    "shortAnswer": "Champions already buy frequently at full price (`Sure Things`)—reward them with VIP early access, saving discount margin!",
    "explanation": "Champions already buy frequently at full price (`Sure Things`)—reward them with VIP early access, saving discount margin!",
    "hint": "Preserve margin on Champions.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"vip_perks_no_discount\""
  },
  {
    "id": 7,
    "question": "What happens if guest checkouts (`Customer_ID IS NULL`) leak into `groupby('Customer_ID')`?",
    "shortAnswer": "All unauthenticated sales merge cleanly into one phantom `super-whale` distorting scaling and K-Means centroids!",
    "explanation": "All unauthenticated sales merge cleanly into one phantom `super-whale` distorting scaling and K-Means centroids!",
    "hint": "Drop or separate null IDs.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"exclude_null_guests\""
  },
  {
    "id": 8,
    "question": "Why freeze `mu, sd` and `K=4 centroids` for 3–6 months post-launch?",
    "shortAnswer": "Tracks authentic customer lifecycle upgrades (`Dormant -> Steady -> Champion Migration Matrix`) steadily.",
    "explanation": "Tracks authentic customer lifecycle upgrades (`Dormant -> Steady -> Champion Migration Matrix`) steadily.",
    "hint": "Constant yardsticks across quarters.",
    "level": "Basic",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"migration_tracking\""
  },
  {
    "id": 9,
    "question": "How should K be finalized if Elbow looks gentle (`K=3` vs `K=4` vs `K=5`)?",
    "shortAnswer": "Pick `K` preserving crisp Silhouette + Seed Stability AND mapping cleanly onto finite distinct marketing playbooks!",
    "explanation": "Pick `K` preserving crisp Silhouette + Seed Stability AND mapping cleanly onto finite distinct marketing playbooks!",
    "hint": "Geometry + CRM actionability.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"match_crm_playbooks\""
  },
  {
    "id": 10,
    "question": "When should `K-Means` be swapped cleanly for `Gaussian Mixture (GMM)` in segmentation?",
    "shortAnswer": "When clusters stretch obliquely across correlated axes (`soft cluster probabilities` wanted near borders).",
    "explanation": "When clusters stretch obliquely across correlated axes (`soft cluster probabilities` wanted near borders).",
    "hint": "Soft overlapping boundaries.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"gmm_soft_clusters\""
  },
  {
    "id": 11,
    "question": "How do you handle top `0.5% B2B Corporate Wholesale Buyers` mixed into a retail store table?",
    "shortAnswer": "Route corporate resellers cleanly via threshold/business-GST flag BEFORE clustering everyday households.",
    "explanation": "Route corporate resellers cleanly via threshold/business-GST flag BEFORE clustering everyday households.",
    "hint": "Isolate structural whale tier.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"split_b2b_whales\""
  },
  {
    "id": 12,
    "question": "Why prefer Medians + Interquartile Ranges (`25%..75%`) inside persona profiles?",
    "shortAnswer": "One extreme bulk transaction inside Cluster 1 shifts arithmetic Mean wildly upward.",
    "explanation": "One extreme bulk transaction inside Cluster 1 shifts arithmetic Mean wildly upward.",
    "hint": "Robust percentile spread summaries.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"median_and_iqr\""
  },
  {
    "id": 13,
    "question": "Can product category percentages (`% Electronics, % Grocery`) enrich RFM safely?",
    "shortAnswer": "Yes—dense bounded 0..1 share ratios add orthogonal purchase-taste flavor cleanly without 500 sparse OHE columns.",
    "explanation": "Yes—dense bounded 0..1 share ratios add orthogonal purchase-taste flavor cleanly without 500 sparse OHE columns.",
    "hint": "Low-dim category spend ratios.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"category_share_pct\""
  },
  {
    "id": 14,
    "question": "What confirms unsupervised segments actually differ commercially (`ultimate proof`)?",
    "shortAnswer": "A/B testing tailored emails (`VIP vs Winback`) confirming statistically distinct open, click, and conversion ROI across segments!",
    "explanation": "A/B testing tailored emails (`VIP vs Winback`) confirming statistically distinct open, click, and conversion ROI across segments!",
    "hint": "Empirical downstream lift check.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"ab_cluster_lift\""
  },
  {
    "id": 15,
    "question": "Why avoid feeding sensitive attributes (`Gender, PIN Code`) directly into K-Means segmentation?",
    "shortAnswer": "Pure behavioral RFM guides relevant outreach cleanly without automating demographic stereotyping.",
    "explanation": "Pure behavioral RFM guides relevant outreach cleanly without automating demographic stereotyping.",
    "hint": "Behavioral signals only.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"pure_behavioral_rfm\""
  },
  {
    "id": 16,
    "question": "How do you onboard a brand-new customer who signed up **yesterday** (`1 order, tenure=1d`)?",
    "shortAnswer": "Place into an explicit `'New Onboarding (Day 0–30)'` track rather than dumping them into Dormant One-Timers.",
    "explanation": "Place into an explicit `'New Onboarding (Day 0–30)'` track rather than dumping them into Dormant One-Timers.",
    "hint": "Tenure-aware newcomer tier.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"new_user_track\""
  },
  {
    "id": 17,
    "question": "What warning signals `'Data isn't clustered cleanly into natural pockets'` (`Silhouette < 0.18`)?",
    "shortAnswer": "If continuous data forms one uniform cloud (`all K=2..8 scores <= 0.18`), use clean percentile scorecards instead of forced arbitrary centroids!",
    "explanation": "If continuous data forms one uniform cloud (`all K=2..8 scores <= 0.18`), use clean percentile scorecards instead of forced arbitrary centroids!",
    "hint": "Honest null-structure finding.",
    "level": "Intermediate",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"uniform_cloud_rules\""
  },
  {
    "id": 18,
    "question": "Why never merge `Gross_Order_Count` + `Net_Spent` + `Total_Items_Bought` blindly without checking correlation?",
    "shortAnswer": "Redundant quantity metrics count volume 3x heavier than Recency inside Euclidean distances.",
    "explanation": "Redundant quantity metrics count volume 3x heavier than Recency inside Euclidean distances.",
    "hint": "Keep orthogonal metrics (`R, Freq, Spend/AOV`).",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"orthogonal_rfm_axes\""
  },
  {
    "id": 19,
    "question": "How should Project 3 monitor segment health 6 months after launch (`PSI Drift`)?",
    "shortAnswer": "Track cluster membership share changes (`% Dormants doubling cleanly alerts product retention slide`) + RFM PSI!",
    "explanation": "Track cluster membership share changes (`% Dormants doubling cleanly alerts product retention slide`) + RFM PSI!",
    "hint": "Track persona share & PSI.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"segment_share_psi\""
  },
  {
    "id": 20,
    "question": "Why use `n_init=20+` (`k-means++` smart seeding) in scikit-learn implementations?",
    "shortAnswer": "Avoids poor local inertia traps caused by unlucky single random centroid picks.",
    "explanation": "Avoids poor local inertia traps caused by unlucky single random centroid picks.",
    "hint": "Multi-start best inertia.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"n_init=20\""
  },
  {
    "id": 21,
    "question": "What visual best displays Project 3 personas cleanly on Slide 5?",
    "shortAnswer": "4 crisp horizontal Persona Cards displaying `[Title, Count %, Median Days, Median Orders, Median INR, Suggested Offer]`!",
    "explanation": "4 crisp horizontal Persona Cards displaying `[Title, Count %, Median Days, Median Orders, Median INR, Suggested Offer]`!",
    "hint": "Visual persona card grid.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"persona_card_grid\""
  },
  {
    "id": 22,
    "question": "How does `Customer Segmentation` boost ROI cleanly inside supervised `Churn` models?",
    "shortAnswer": "Assigning Train-fitted persona labels as context features—strictly wrapped inside Pipeline so Test folds never leak centroids!",
    "explanation": "Assigning Train-fitted persona labels as context features—strictly wrapped inside Pipeline so Test folds never leak centroids!",
    "hint": "Cluster strictly inside Pipelines.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"pipe_kmeans_feature\""
  },
  {
    "id": 23,
    "question": "What ethical check belongs in Project 3's closing Model Card?",
    "shortAnswer": "Confirm `Dormant Low-Tier` suppression reduces spam annoyance respectfully rather than blocking customer service access.",
    "explanation": "Confirm `Dormant Low-Tier` suppression reduces spam annoyance respectfully rather than blocking customer service access.",
    "hint": "Equitable customer service.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"fair_support_access\""
  },
  {
    "id": 24,
    "question": "Why verify `Silhouette` per individual cluster (`not just global mean`)?",
    "shortAnswer": "Global mean `0.45` can hide 3 razor-sharp segments (`0.60`) paired with 1 messy catch-all blob (`0.12`)!",
    "explanation": "Global mean `0.45` can hide 3 razor-sharp segments (`0.60`) paired with 1 messy catch-all blob (`0.12`)!",
    "hint": "Inspect per-cluster cohesion.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"per_cluster_sil\""
  },
  {
    "id": 25,
    "question": "Summarize Example Project 3 cleanly:",
    "shortAnswer": "Net Spend >=0 & Drop Null IDs -> Ablate Raw vs Log1p+Z -> K=4 Sil + Seed ARI -> Reverse INR/Days Playbooks.",
    "explanation": "Net Spend >=0 & Drop Null IDs -> Ablate Raw vs Log1p+Z -> K=4 Sil + Seed ARI -> Reverse INR/Days Playbooks.",
    "hint": "Clean actionable segmentation.",
    "level": "Advanced",
    "codeExample": "# Topic 17: Example Project 3: Customer Segmentation\n# Key Takeaway Check\nrule_check = \"net_log1p_z_km_playbooks\""
  }
];

export default questions;
