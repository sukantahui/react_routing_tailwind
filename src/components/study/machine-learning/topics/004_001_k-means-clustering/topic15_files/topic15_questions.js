const questions = [
  {
    "id": "km-t15-q1",
    "question": "Why prefer 3D SKU clustering over single-column ABC revenue sorting?",
    "shortAnswer": "Captures shelf-turnover velocity and profit margin alongside price.",
    "explanation": "Prevents identical-revenue opposites from sharing broken restock rules.",
    "hint": "Same ₹ total, different velocity.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q2",
    "question": "What happens to `MarginPct` (10%–52%) if `UnitPrice` (₹150–₹62,000) isn't scaled?",
    "shortAnswer": "MarginPct vanishes completely inside Euclidean squared distances.",
    "explanation": "Only Price separates SKUs without scaling.",
    "hint": "Scale gap ~1000x.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q3",
    "question": "How should inventory policy differ for 'High-Ticket Flagships'?",
    "shortAnswer": "Keep thin buffer / just-in-time supplier ordering to protect working capital.",
    "explanation": "Avoids locking ₹ lakhs in slow units.",
    "hint": "Low velocity + huge unit cash.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q4",
    "question": "How should warehouse placement serve 'Fast Budget Accessories'?",
    "shortAnswer": "Store right near packing stations with frequent auto-reorder triggers.",
    "explanation": "Minimizes picker walking time on 400+ orders/mo.",
    "hint": "High pick frequency.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q5",
    "question": "Why beware putting `Revenue = Price * Units` alongside Price & Units?",
    "shortAnswer": "Duplicates signal non-linearly and distorts Euclidean feature weights.",
    "explanation": "Pick independent dimensions or intentionally test weights.",
    "hint": "Avoid unintended collinear doubling.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q6",
    "question": "Can SKU clustering work with 4,000 warehouse products seamlessly?",
    "shortAnswer": "Yes—K-Means runs in milliseconds on 4,000 × 5 matrices!",
    "explanation": "Linear O(N*K*d*I) scales effortlessly.",
    "hint": "Fast tabular scaling.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q7",
    "question": "What if extreme ₹2,00,000 server racks skew `StandardScaler`?",
    "shortAnswer": "Apply `np.log1p(Price)` and `np.log1p(Units)` first before standardizing.",
    "explanation": "Tames multi-order magnitude spreads smoothly.",
    "hint": "Log-scale skewed retail totals.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q8",
    "question": "What should happen if Silhouette indicates `K=4` splits Flagships cleanly?",
    "shortAnswer": "Inspect if mid-enterprise vs flagship tiers merit separate warranty agreements.",
    "explanation": "Higher K is good whenever operational rules diverge genuinely.",
    "hint": "Follow actionable separation.",
    "level": "Basic",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q9",
    "question": "Should seasonal Puja crackers or winter jackets cluster with year-round pens?",
    "shortAnswer": "Run seasonal window clustering or add seasonality variance index.",
    "explanation": "Annual means blur bursty demand.",
    "hint": "Time-window awareness.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q10",
    "question": "How do we name clusters automatically in BI dashboards?",
    "shortAnswer": "Rank centroids along `Price` or `UnitsSold` (`np.argsort`) before mapping tier strings.",
    "explanation": "Maintains stable dashboard color/title bindings.",
    "hint": "Deterministic sorting.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q11",
    "question": "What if return-rate (%) is added as a 4th feature?",
    "shortAnswer": "Reveals 'High-Price + High-Return Trouble' SKUs right away!",
    "explanation": "Great quality-control cluster alert.",
    "hint": "Defect discovery axis.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q12",
    "question": "Is PCA required for a clean 3-column SKU table?",
    "shortAnswer": "No—3 standardized numerical features run cleanly directly in Euclidean space.",
    "explanation": "Keep direct interpretability.",
    "hint": "Low d needs no PCA.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q13",
    "question": "Why inspect `cluster_centers_` back-transformed via `inverse_transform`?",
    "shortAnswer": "Warehouse buyers understand `₹40,667 | 4.7/mo | 12.7%` instead of `z = +1.4`.",
    "explanation": "Makes thresholds reviewable by non-coders.",
    "hint": "Human-readable centroids.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q14",
    "question": "Can new product launches with zero sales history be clustered immediately?",
    "shortAnswer": "Not accurately until initial velocity settles (use category prior until 30 days data accrues).",
    "explanation": "Cold-start limitation.",
    "hint": "Zero-history blind spot.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q15",
    "question": "What does negative Margin% inside an observed SKU point suggest?",
    "shortAnswer": "Loss-leader / distressed clearance stock—worth flagging explicitly.",
    "explanation": "Can form or merge into clearance tier.",
    "hint": "Pricing anomaly.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q16",
    "question": "How do K-Means and Hierarchical dendrograms compare on 15 SKU categories?",
    "shortAnswer": "On tiny catalogs (`N=15`), both work well; K-Means scales vastly better as SKU count hits 50,000+.",
    "explanation": "Dendrograms blow up O(N²).",
    "hint": "Catalog growth factor.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q17",
    "question": "Why re-check Silhouette after adding a noisy random SKU attribute?",
    "shortAnswer": "Irrelevant columns lower Silhouette sharply, telling you to drop noisy attributes!",
    "explanation": "Feature-selection feedback signal.",
    "hint": "Noise degrades separation.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q18",
    "question": "If two SKUs belong to the same cluster, do they share identical supplier?",
    "shortAnswer": "Not necessarily—they share *demand & pricing dynamics*, regardless of supplier!",
    "explanation": "Behavioral similarity vs vendor tag.",
    "hint": "Behavioral grouping.",
    "level": "Intermediate",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q19",
    "question": "Can K-Means determine optimal price directly?",
    "shortAnswer": "No—clustering groups current catalog behavior; demand elasticity regression prices SKUs.",
    "explanation": "Discovery vs pricing optimization.",
    "hint": "Right tool per problem.",
    "level": "Advanced",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q20",
    "question": "Why run `n_init=20` in nightly inventory jobs?",
    "shortAnswer": "Ensures consistent global inertia clustering without erratic seed flips.",
    "explanation": "Stable nightly inventory tiers.",
    "hint": "Prevent nightly jitter.",
    "level": "Advanced",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q21",
    "question": "What happens if all features correlate perfectly along one line?",
    "shortAnswer": "Clusters slice that line cleanly into segments (`low, mid, high`).",
    "explanation": "Collinear features reduce effective rank.",
    "hint": "1D strip.",
    "level": "Advanced",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q22",
    "question": "Can you weight Margin% higher than Price in SKU clustering?",
    "shortAnswer": "Yes—multiply scaled Margin% by `1.5` or `2.0` if profit drives priority.",
    "explanation": "Custom weighted Euclidean distance.",
    "hint": "Metric scaling.",
    "level": "Advanced",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q23",
    "question": "What Python error occurs if one SKU price is stored as text `'Rs 1800'`?",
    "shortAnswer": "`ValueError: could not convert string to float`—strip currency symbols cleanly first!",
    "explanation": "Numeric float coercion required.",
    "hint": "Clean dirty currency strings.",
    "level": "Advanced",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q24",
    "question": "How does product clustering assist discount campaigns?",
    "shortAnswer": "Avoid needlessly discounting Fast Accessories that already fly off shelves at high margin!",
    "explanation": "Direct profit protection.",
    "hint": "Smart markdown targeting.",
    "level": "Advanced",
    "codeExample": "# Product Grouping"
  },
  {
    "id": "km-t15-q25",
    "question": "One-line takeaway of Worked Example 3?",
    "shortAnswer": "Standardize Price, Velocity, and Margin to group inventory by true operational behavior rather than raw revenue!",
    "explanation": "Smart multi-axis catalog management.",
    "hint": "Scale 3 axes cleanly.",
    "level": "Advanced",
    "codeExample": "# Product Grouping"
  }
];

export default questions;
