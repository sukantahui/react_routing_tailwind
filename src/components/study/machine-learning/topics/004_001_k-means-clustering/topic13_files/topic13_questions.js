const questions = [
  {
    "id": "km-t13-q1",
    "question": "Why is RFM a classic input for K-Means customer segmentation?",
    "shortAnswer": "Recency, Frequency, and Monetary capture when, how often, and how much (₹) a buyer spends.",
    "explanation": "Three clean numeric signals reveal clear shopper cohorts.",
    "hint": "Timing + count + cash.",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q2",
    "question": "What happens if MonthlySpend (₹20,000) is unscaled beside Visits (10)?",
    "shortAnswer": "Spend squared dominates Euclidean distance by ~4,000,000:1, hiding Visits.",
    "explanation": "VIP Frequent and Big-Ticket Rare blur into spend bands only.",
    "hint": "Scale rules distance.",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q3",
    "question": "Why drop CustomerID before calling KMeans.fit()?",
    "shortAnswer": "IDs carry zero behavioral similarity and distort distances.",
    "explanation": "Sequential IDs falsely cluster consecutive signups.",
    "hint": "Strip primary keys.",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q4",
    "question": "How do we convert z-scored centroids back into ₹ figures?",
    "shortAnswer": "`scaler.inverse_transform(km.cluster_centers_)`.",
    "explanation": "Restores original ₹ spend and visit averages cleanly.",
    "hint": "Undo normalization for humans.",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q5",
    "question": "Alternative way to get original cluster averages in Pandas?",
    "shortAnswer": "Assign `df['cluster'] = km.labels_` then run `df.groupby('cluster').mean()`.",
    "explanation": "Direct raw average without inverse math errors.",
    "hint": "Attach labels back to raw df.",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q6",
    "question": "Why take `np.log1p(Spend)` before `StandardScaler` on real retail data?",
    "shortAnswer": "Retail spending is heavily right-skewed; logs compress whale outliers smoothly.",
    "explanation": "Prevents 2 bulk spenders monopolizing a cluster.",
    "hint": "Compress skew.",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q7",
    "question": "How do VIP Frequent buyers differ from Big-Ticket Rare buyers?",
    "shortAnswer": "VIP visits often (~11/mo) vs Rare drops high ₹ on few trips (~1.5/mo).",
    "explanation": "Both spend well, requiring distinct loyalty vs warranty outreach.",
    "hint": "High frequency vs high ticket.",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q8",
    "question": "What if you want new incoming signups assigned immediately?",
    "shortAnswer": "Wrap `[StandardScaler(), KMeans()]` in a `Pipeline` and call `.predict(new_scaled)`.",
    "explanation": "Reuses stored training mean and SD consistently.",
    "hint": "Never refit scaler on single new test point!",
    "level": "Basic",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q9",
    "question": "Why sort `order = np.argsort(centers[:, 0])` before naming clusters?",
    "shortAnswer": "Raw cluster IDs `0,1,2` swap randomly across seeds.",
    "explanation": "Sorting by Spend keeps labels deterministic for automated reports.",
    "hint": "Deterministic rank mapping.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q10",
    "question": "Can categorical gender or city go directly into Euclidean K-Means?",
    "shortAnswer": "Not cleanly; use K-Prototypes or Gower/MCA first if many categories dominate.",
    "explanation": "One-hot binaries introduce asymmetric scaling.",
    "hint": "Watch discrete encodings.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q11",
    "question": "What indicates an anomalous B2B wholesale buyer in customer clustering?",
    "shortAnswer": "A tiny singleton cluster or point > 3 SDs from every centroid.",
    "explanation": "Needs manual review outside automated SMS promos.",
    "hint": "Extreme distance flag.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q12",
    "question": "Which metric confirms K=3 beats K=2 & K=4 in our Customer Segmentation lab?",
    "shortAnswer": "Jointly sharp Elbow drop at K=3 AND peak Silhouette score near ~0.78+.",
    "explanation": "Strong internal agreement validates persona separation.",
    "hint": "Elbow + Silhouette lock.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q13",
    "question": "Why use `n_init=20` in retail batch clustering?",
    "shortAnswer": "Increases probability of escaping local-minimum centroid traps.",
    "explanation": "Minimal extra cost on thousands of shopper records.",
    "hint": "Guard against bad seeds.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q14",
    "question": "Does high Monetary Spend ALWAYS imply loyal retention?",
    "shortAnswer": "No—Big-Ticket Rare (`1.5 visits/mo`) could churn right after one appliance purchase!",
    "explanation": "Combining Frequency with Monetary catches the nuance.",
    "hint": "Look at multi-feature signature.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q15",
    "question": "Why save `scaler` and `kmeans` artifacts via `joblib` together?",
    "shortAnswer": "Mismatched scaler params corrupt future inference distances.",
    "explanation": "Pipeline keeps transforms coupled cleanly.",
    "hint": "One serialized object.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q16",
    "question": "How do business teams decide K if metrics tie between K=3 and K=4?",
    "shortAnswer": "Pick the K matching actionable campaign budget tiers.",
    "explanation": "3 campaigns vs 4 campaigns = operational constraint.",
    "hint": "Domain utility breaks ties.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q17",
    "question": "What if cluster sizes turn out 96%, 2%, 2%?",
    "shortAnswer": "Likely outlier compression; inspect log transform or outlier removal.",
    "explanation": "Balanced multi-percent clusters usually reflect genuine segments.",
    "hint": "Watch extreme skew.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q18",
    "question": "Should zero-spend dormant accounts stay inside active K-Means?",
    "shortAnswer": "Usually filter rule-based dead accounts (`0 visits in 365 days`) beforehand.",
    "explanation": "No need for ML to rediscover literal zeroes.",
    "hint": "Rule-filter obvious tiers.",
    "level": "Intermediate",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q19",
    "question": "Why re-score customers monthly instead of running once forever?",
    "shortAnswer": "Buyer behavior shifts seasonally (Puja/festive vs off-season).",
    "explanation": "Tracks cluster migration cleanly.",
    "hint": "Cohort evolution.",
    "level": "Advanced",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q20",
    "question": "What is cluster migration analysis?",
    "shortAnswer": "Tracking percentage of 'Budget' buyers promoted into 'VIP Frequent' after promo.",
    "explanation": "Measures marketing ROI directly via transition matrices.",
    "hint": "Track cluster moves over time.",
    "level": "Advanced",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q21",
    "question": "How can weighted features encode business priority in customer clustering?",
    "shortAnswer": "Multiply standardized Spend by `sqrt(weight)` if Spend matters twice as much as Visits.",
    "explanation": "Distance squared scales directly by weight.",
    "hint": "Explicit feature weighting.",
    "level": "Advanced",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q22",
    "question": "If a single customer has missing Visit count, what happens to `KMeans.fit`?",
    "shortAnswer": "`ValueError` on `NaN`—impute median/mode or drop missing rows first.",
    "explanation": "Euclidean arithmetic cannot sum `NaN`.",
    "hint": "Clean NaNs pre-scaler.",
    "level": "Advanced",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q23",
    "question": "Why visualize segmented clusters in 2D scatter plots with star centroids?",
    "shortAnswer": "Confirms convex cluster boundaries and reveals any borderline customers.",
    "explanation": "Makes personas intuitive to stakeholders.",
    "hint": "Plot points + cluster stars.",
    "level": "Advanced",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q24",
    "question": "Can customer clustering run over 50 behavioral features?",
    "shortAnswer": "Yes, though apply PCA (`95% variance`) first if high-dimensional sparsity hurts Euclidean norms.",
    "explanation": "Counters curse of dimensionality.",
    "hint": "Reduce sparse dimensions first.",
    "level": "Advanced",
    "codeExample": "# Customer Segmentation"
  },
  {
    "id": "km-t13-q25",
    "question": "Core summary of Worked Example 1?",
    "shortAnswer": "Clean -> Log/Scale -> Sweep K -> Fit Best Seed -> Inverse-Transform -> Name Actionable Personas.",
    "explanation": "Complete industrial clustering workflow.",
    "hint": "Full pipeline loop.",
    "level": "Advanced",
    "codeExample": "# Customer Segmentation"
  }
];

export default questions;
