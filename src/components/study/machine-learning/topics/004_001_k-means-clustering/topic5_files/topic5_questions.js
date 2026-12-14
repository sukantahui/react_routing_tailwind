const questions = [
  {
    "id": "km-t5-q1",
    "question": "Why does choosing `K` strictly by minimizing raw `WCSS (inertia_)` fail fatally?",
    "shortAnswer": "`WCSS` decreases monotonically all the way down to `0.0` at `K = N` (each point its own solo cluster).",
    "explanation": "Need diminishing-returns penalty or separation metric.",
    "hint": "K=N always hits zero WCSS!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q2",
    "question": "Define Silhouette Coefficient `s(i)` clearly.",
    "shortAnswer": "`(b(i) − a(i)) / max(a(i), b(i))`, comparing intra-cluster cohesion `a(i)` to nearest-cluster separation `b(i)`.",
    "explanation": "Bounded strictly within `[-1, +1]`.",
    "hint": "(b - a) / max(a, b).",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q3",
    "question": "Interpret Silhouette values near `+1`, `0`, and `< 0`.",
    "shortAnswer": "`+1`: tight well-separated cluster; `0`: sitting right on borderline between two clusters; `< 0`: likely assigned to the wrong cluster!",
    "explanation": "Clear diagnostic indicator.",
    "hint": ">0.5 good; <0 misassigned!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q4",
    "question": "Why can't `silhouette_score` evaluate `K = 1`?",
    "shortAnswer": "Separation `b(i)` requires at least `2` clusters (`K >= 2`).",
    "explanation": "Use **Gap Statistic** if checking whether data lacks clusters altogether (`K=1`).",
    "hint": "Needs a nearest neighbor cluster `b(i)`!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q5",
    "question": "How does `Gap Statistic` outperform plain Elbow & Silhouette on uniform white noise?",
    "shortAnswer": "Compares dataset `log WCSS` drops against uniform null random reference clouds—detecting cleanly when `K = 1` (zero real structure).",
    "explanation": "Avoids hallucinating clusters in noise.",
    "hint": "Null uniform comparison!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q6",
    "question": "What is **Calinski-Harabasz Index** and when does it beat Silhouette?",
    "shortAnswer": "`(BCSS/(K-1)) / (WCSS/(N-K))` variance ratio—computes in linear `O(N·d)` instead of `O(N²)` Silhouette on massive `N`!",
    "explanation": "Fast big-data alternative.",
    "hint": "Variance ratio BCSS/WCSS!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q7",
    "question": "Explain `Davies-Bouldin Index (DBI)` briefly: is higher or lower better?",
    "shortAnswer": "Average cluster similarity ratio `(scatter_i + scatter_j) / distance(μ_i, μ_j)`—**LOWER is better** (near `0.0`)!",
    "explanation": "Contrast carefully with Silhouette/CH where higher is better!",
    "hint": "DBI: smaller scatter / larger dist -> LOWER is better!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q8",
    "question": "In Topic 5 lab, why did `Mean Silhouette` plunge from `K = 3` down at `K = 4` (`[0,0,3]` split)?",
    "shortAnswer": "Splitting a tight cluster shrinks separation `b(i)` sharply near 0.2 while keeping `a(i)` similar—lowering `(b - a)/max` steeply!",
    "explanation": "Over-splitting punishment!",
    "hint": "b(i) crashes when splitting tight blobs!",
    "level": "Basic",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q9",
    "question": "When should business judgment beat a minor `+0.03` Silhouette difference between `K=4` and `K=7`?",
    "shortAnswer": "When operational budgets support only 3–4 marketing playbooks or staffing tracks (`K=4`), avoiding brittle 7-segment overhead.",
    "explanation": "Practical deployment usability.",
    "hint": "Actionable K counts!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q10",
    "question": "What triggers warnings when passing `sample_size=None` to `silhouette_score` on `100,000` rows?",
    "shortAnswer": "`O(10^10)` distance matrix hangs RAM; pass `sample_size=5000, random_state=42`!",
    "explanation": "Fast clean estimation.",
    "hint": "Use `sample_size`!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q11",
    "question": "Check: What is `Rule-of-Thumb √(N / 2)` useful for?",
    "shortAnswer": "Rough upper search ceiling only (e.g. `N=200` -> test `K=2..10`), NEVER as a blind final answer!",
    "explanation": "Real cluster count depends on structure, not sample count!",
    "hint": "Search range bound only!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q12",
    "question": "How does **Silhouette Diagram per Cluster** expose unequal quality hidden inside one high average score?",
    "shortAnswer": "Plots sorted bars per cluster against mean dashed line—revealing if 1 messy sparse cluster drops far below avg while 2 tight ones boost mean!",
    "explanation": "Visual inspection beats single mean.",
    "hint": "Check every cluster bar hits past dashed mean!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q13",
    "question": "If `WCSS` drops `[500, 180, 90, 82, 78]` for `K=1..5`, where sits the Elbow?",
    "shortAnswer": "`K = 3` (`drops: -320, -90, then flattens to tiny -8, -4`).",
    "explanation": "Sharp flattening past K=3.",
    "hint": "Diminishing returns knee at 3!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q14",
    "question": "Can cross-validation **Cluster Stability** help select `K`?",
    "shortAnswer": "Yes! Re-fit `KMeans` on multiple 80% bootstrap subsamples; true natural `K` reproduces consistent centroids across splits while bad `K` jumps randomly!",
    "explanation": "Stability confirms real structure.",
    "hint": "True clusters repeat reliably!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q15",
    "question": "Wait — how does `GMM` (`GaussianMixture`) pick `K` cleanly using likelihood criteria?",
    "shortAnswer": "Minimizes **BIC** or **AIC** (`-2·ln(L) + penalty(K)`), automatically adding complexity penalties against extra components!",
    "explanation": "Information-theoretic K selector.",
    "hint": "BIC penalizes excess K cleanly!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q16",
    "question": "Compare what happens when `K` is chosen TOO SMALL vs TOO LARGE.",
    "shortAnswer": "Too small (`under-segment`): merges distinct groups clumsily; Too large (`over-segment`): chops real groups into noisy unstable shards.",
    "explanation": "Underfitting vs Overfitting balance.",
    "hint": "Merged personas vs fragmented shards!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q17",
    "question": "Why does `K` inside `Elbow curves` vary smoothly without sharp corners on real messy business data?",
    "shortAnswer": "Real customer distributions overlap gradually rather than forming isolated toy balls—requiring Silhouette + Domain input cleanly.",
    "explanation": "Toy balls show crisp corners; real life bends gently.",
    "hint": "Overlap softens the knee!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q18",
    "question": "Does adding extra noisy irrelevant features alter optimal Silhouette `K`?",
    "shortAnswer": "Yes! Noisy dimensions obscure real cluster gaps, dropping Silhouette across all K—run EDA/PCA variance check first.",
    "explanation": "Garbage dimensions flatten peaks.",
    "hint": "Clean features sharpen Silhouette peaks!",
    "level": "Intermediate",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q19",
    "question": "Verify range of `a(i)` and `b(i)` when a cluster holds strictly `1` singleton outlier point.",
    "shortAnswer": "By convention in sklearn `silhouette_samples`, singleton cluster points get `s(i) = 0.0` cleanly!",
    "explanation": "Prevents `0/0` errors on singletons.",
    "hint": "Singleton gets 0!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q20",
    "question": "Notice: If `K = 2` has `BCSS = 180, WCSS = 60` (`N = 100`), compute `Calinski-Harabasz`!",
    "shortAnswer": "`(180 / (2-1)) / (60 / (100-2)) = 180 / (60/98) = 180 × 98 / 60 = 294.0`!",
    "explanation": "Direct formula substitution.",
    "hint": "BCSS/(K-1) over WCSS/(N-K).",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q21",
    "question": "Can you select `K` inside `GridSearchCV` using `accuracy_score`?",
    "shortAnswer": "No target `y` exists! Loop `for k in range(2, 11)` logging `km.inertia_` and `silhouette_score(X_scaled, km.labels_)`.",
    "explanation": "Custom unsupervised validation loop.",
    "hint": "Loop K evaluating Inertia & Silhouette!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q22",
    "question": "What happens if `KMeans(n_clusters=3)` runs on a dataset containing 2 natural clusters?",
    "shortAnswer": "Splits the larger or noisier cluster artificially across the middle into two sub-pieces.",
    "explanation": "Forced 3rd centroid bisects largest group.",
    "hint": "Splits largest blob cleanly!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q23",
    "question": "What happens if `KMeans(n_clusters=2)` runs on 3 well-separated clusters?",
    "shortAnswer": "Merges the two closest clusters into one giant bloated centroid (`sky-high WCSS jump!`).",
    "explanation": "Drops WCSS sharply when moving `K=2 -> 3`.",
    "hint": "Creates giant Elbow drop at K=3!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q24",
    "question": "How does checking cluster **Minimum Size** (`min(count_k)`) avoid silly `K` picks?",
    "shortAnswer": "Rejects `K` values producing 1- or 2-row micro-clusters consisting strictly of extreme outliers.",
    "explanation": "Keep clusters large enough to act on.",
    "hint": "Audit counts per cluster!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  },
  {
    "id": "km-t5-q25",
    "question": "Link Topic 5 cleanly to Topic 6 (`Centroid initialization`).",
    "shortAnswer": "Even once you pick optimal `K = 3` cleanly, naive random seed placement inside Topic 6 can trap K-Means in bad splits—solved cleanly by **K-Means++**!",
    "explanation": "Right K + Wrong Seeds still mis-clusters unless initialized properly.",
    "hint": "Optimal K needs smart seeds!",
    "level": "Advanced",
    "codeExample": "# Topic 5"
  }
];

export default questions;
