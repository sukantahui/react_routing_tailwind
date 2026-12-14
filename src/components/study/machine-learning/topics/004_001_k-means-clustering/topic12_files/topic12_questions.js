const questions = [
  {
    "id": "km-t12-q1",
    "question": "State the 4 critical components inside every professional Cluster Interpretation summary.",
    "shortAnswer": "Unscaled Mean/Median feature profiles, Cluster Size (%), Relative Feature Lift (`Cluster / Global Mean`), and descriptive Persona Name + Business Action.",
    "explanation": "Turns math indices into decisions.",
    "hint": "Unscale, Size, Lift, Name!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q2",
    "question": "Why MUST you call `scaler.inverse_transform(km.cluster_centers_)` before presenting K-Means results?",
    "shortAnswer": "Z-score centers like `[-0.82, +1.45]` mean nothing to store/bank teams until translated back into Rupees and Visits.",
    "explanation": "Human readability.",
    "hint": "Convert Z-scores back to Rupees!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q3",
    "question": "Compute Spend Lift when Cluster Spend Mean is `₹12,000` and Global Mean is `₹4,000`.",
    "shortAnswer": "`12,000 / 4,000 = 3.0×` (3× above average shopper spend!).",
    "explanation": "Unit-free comparison across columns.",
    "hint": "Cluster Mean / Global Mean.",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q4",
    "question": "Why check **Median** inside every cluster alongside **Mean**?",
    "shortAnswer": "If 1 millionaire inside Cluster 0 skews Mean Spend (`₹15,000`) far above Median (`₹2,200`), Median warns you not to mislabel Budget users as Rich!",
    "explanation": "Guards skewed distributions.",
    "hint": "Mean vs Median skew check!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q5",
    "question": "How do you stop nightly K-Means retrains from swapping `'Cluster 0'` (`VIP`) with `'Cluster 2'` (`Budget`)?",
    "shortAnswer": "Assign persona labels dynamically post-fit by sorting unscaled centroids (`e.g. rank by Spend & Visits`) instead of trusting raw integers `0, 1, 2`!",
    "explanation": "Deterministic persona mapping.",
    "hint": "Map personas by centroid properties, never raw ID!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q6",
    "question": "Explain the **Snake Plot** visualization in customer clustering.",
    "shortAnswer": "Plots standardized Z-score profiles (`Y = Z_mean`) across all features (`X`) cleanly on one multi-line chart—spotlighting exact divergences!",
    "explanation": "Classic marketing analytics visual.",
    "hint": "Z-score line profiles across columns!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q7",
    "question": "How does a **Surrogate Decision Tree (`max_depth=3`)** make K-Means interpretable?",
    "shortAnswer": "Fits crisp `IF-THEN` splits on unscaled features predicting `km.labels_`, explaining Voronoi planes clearly to non-technical stakeholders.",
    "explanation": "Model-agnostic local/global explainer.",
    "hint": "Shallow tree predicts cluster IDs!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q8",
    "question": "What signals that `K` is too high when inspecting discovered Cluster Sizes?",
    "shortAnswer": "Tiny micro-clusters holding `< 1–3%` of data (`2–5` outliers each) unable to justify dedicated business workflows.",
    "explanation": "Redundant fragmentation.",
    "hint": "Watch <3% sliver clusters!",
    "level": "Basic",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q9",
    "question": "What signals that two clusters (`C1` and `C2`) should probably be merged (`lower K`)?",
    "shortAnswer": "Their unscaled averages, medians, and external metrics look nearly indistinguishable (`all feature lifts within 5–10%`).",
    "explanation": "Artificially split cohesive group.",
    "hint": "Identical persona behavior -> merge!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q10",
    "question": "Why cross-tabulate **External Non-Clustering Attributes** (`Churn %, City, App Rating`) after K-Means finishes?",
    "shortAnswer": "Validates whether geometric clusters align with real-world outcomes unseen during `.fit(X)`!",
    "explanation": "Independent external reality check.",
    "hint": "Holdout behavioral validation!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q11",
    "question": "Suppose binary column `Has_Membership ∈ {0, 1}` averages `0.88` inside Cluster 1 and `0.12` inside Cluster 0. Interpret cleanly!",
    "shortAnswer": "`88%` of Cluster 1 holds memberships vs only `12%` of Cluster 0 (`Strong separator!`).",
    "explanation": "0/1 means give exact membership percentages.",
    "hint": "Multiply mean by 100%!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q12",
    "question": "When clustering students, `Cluster 2` sits at `(Mock=42%, Hours=1.5/wk)`. What practical intervention matches?",
    "shortAnswer": "Persona `'At-Risk Starters'` -> assign foundational concept revision + weekly mentor pairing cleanly.",
    "explanation": "Connects insight directly to educational action.",
    "hint": "Actionable tutoring intervention!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q13",
    "question": "Wait — how do you assign a brand-new walk-in customer tomorrow into the right named persona?",
    "shortAnswer": "`scaled = scaler.transform([new_cust]); cid = km.predict(scaled)[0]; persona = cluster_to_persona[cid]`!",
    "explanation": "Fast real-time `O(K·d)` scoring pipeline.",
    "hint": "Transform -> Predict -> Lookup dynamic persona map!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q14",
    "question": "Does high `WCSS` inside Cluster 2 relative to Cluster 0 indicate anything interpretive?",
    "shortAnswer": "Indicates Cluster 2 (``'Mixed Transition Group'`) spans broader behavior/variance than tight Cluster 0.",
    "explanation": "Tight vs diffuse cohort.",
    "hint": "Higher SSE_k = wider behavioral spread!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q15",
    "question": "Why shouldn't sensitive protected attributes (`Religion, Caste, Gender`) blindly drive lending clusters unless audited?",
    "shortAnswer": "Clusters can implicitly replicate discriminatory exclusions or fail fairness/compliance regulations.",
    "explanation": "Fairness & ethical ML auditing.",
    "hint": "Audit demographic impacts carefully!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q16",
    "question": "In PCA-reduced 2D scatter visualization of 10D clusters, what caveat applies?",
    "shortAnswer": "Visual overlap on 2 PC axes doesn't prove clusters fail—remember remaining PC3..PC10 axes may separate them cleanly in 10D!",
    "explanation": "Check explained variance `PC1+PC2` ratio first.",
    "hint": "2D projection hides higher dimensions!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q17",
    "question": "Notice: What is the **Medoid Example** trick when pitching personas to stakeholders?",
    "shortAnswer": "Pull out the single real customer closest to `μ_k` (`argmin ||x_i - μ_k||`) as `'Meet Priya—typical example of Cluster 1'`!",
    "explanation": "Concrete real profiles resonate deeply.",
    "hint": "Real nearest-to-centroid customer!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q18",
    "question": "Verify how `Cluster 1` (`₹14.5k, 11 visits`) vs `Cluster 2` (`₹21k, 1.5 visits`) proves why multiple features matter.",
    "shortAnswer": "Sorting Spend alone lumps both together—2D clustering splits daily loyalists from rare appliance buyers cleanly!",
    "explanation": "Multi-dimensional persona insight.",
    "hint": "Opposite visit habits at high spend!",
    "level": "Intermediate",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q19",
    "question": "Can **Radar Charts** (Spider Plots) display multi-feature cluster centroids effectively?",
    "shortAnswer": "Yes for `4 to 8` features scaled to `[0, 1]` MinMax! Beyond 10 features, prefer horizontal bar lifts or Snake plots.",
    "explanation": "Clean multi-attribute comparison.",
    "hint": "MinMax [0,1] radar for 4-8 features!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q20",
    "question": "What happens if someone runs `MinMaxScaler()` inside cluster profiling AFTER already fitting `StandardScaler()` KMeans?",
    "shortAnswer": "Okay strictly for visualization plotting (`radar [0,1]`), as long as `km.predict` uses the original training scaler cleanly!",
    "explanation": "Never swap training scaler at prediction time.",
    "hint": "Keep training scaler locked for inference!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q21",
    "question": "If a marketing campaign targets `'Cluster 1'` and lifts conversions +25% vs control, what does that prove?",
    "shortAnswer": "Confirms real-world **predictive & commercial validity**—the gold-standard proof beyond mathematical WCSS!",
    "explanation": "A/B lift closes the unsupervised feedback loop.",
    "hint": "Commercial A/B validation!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q22",
    "question": "How often should retail/EdTech K-Means clusters be re-evaluated for drift?",
    "shortAnswer": "Quarterly or seasonally (e.g. Puja vs Off-Season) by tracking `km.score(new_data)` inertia jumps and centroid shifts.",
    "explanation": "Detects customer habit shifts early.",
    "hint": "Monitor monthly centroid drift!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q23",
    "question": "Check Topic 12 lab output: when `Spend Lift = 2.18x` and `Visits Lift = 2.41x`, which persona triggered?",
    "shortAnswer": "`Core VIP Champions` (both >= 1.5× global average).",
    "explanation": "Consistent multi-metric persona rule.",
    "hint": "High spend AND high frequency!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q24",
    "question": "Contrast Unsupervised Persona Discovery against Supervised Segmentation.",
    "shortAnswer": "Supervised segmentation requires fixed known ROI labels (`Churn=0/1`); Unsupervised discovers brand-new unknown buying patterns organically!",
    "explanation": "Open-ended discovery power.",
    "hint": "Finds unknown personas cleanly!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  },
  {
    "id": "km-t12-q25",
    "question": "How do Topics 13–18 turn all K-Means theory from Topics 0–12 into concrete step-by-step practice?",
    "shortAnswer": "Topics 13–15 walk through Customer, Student, and Product clustering cases; Topics 16–17 solve exact `K=2` and `K=3` hand traces; Topic 18 checks 5 exam numerical blueprints!",
    "explanation": "Concrete worked mastery before Topic 19 Master Quiz.",
    "hint": "Next: Worked Examples 1–5 & Numerical Drills!",
    "level": "Advanced",
    "codeExample": "# Topic 12"
  }
];

export default questions;
