/**
 * Topic 6: Noise point
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What two mathematical conditions make `p` a permanent Noise Point (`-1`)?",
    "shortAnswer": "1) Fails Core quorum (`|N_ε(p)| < MinPts`); AND 2) Lies further than `ε` from **every** Core Point (`zero touching Cores`).",
    "explanation": "1) Fails Core quorum (`|N_ε(p)| < MinPts`); AND 2) Lies further than `ε` from **every** Core Point (`zero touching Cores`).",
    "hint": "Both <MinPts AND no Core neighbor.",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"noncore_no_core\""
  },
  {
    "id": 2,
    "question": "Why is counting cluster total via `len(set(db.labels_))` a common Python bug?",
    "shortAnswer": "Counts Noise sentinel `-1` falsely as an extra valid cluster whenever any anomaly exists (`subtract 1 if -1 in labels!`).",
    "explanation": "Counts Noise sentinel `-1` falsely as an extra valid cluster whenever any anomaly exists (`subtract 1 if -1 in labels!`).",
    "hint": "Fix: `len(set(labels) - {-1})`.",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"subtract_minus_one\""
  },
  {
    "id": 3,
    "question": "Can an isolated pair of 2 points `0.1` apart become Noise (`-1`) cleanly under `MinPts = 4`?",
    "shortAnswer": "**YES!** Pair size `2 < 4` lacks Core quorum (`zero Cores exist nearby`), so both stay labeled `-1 Noise`.",
    "explanation": "**YES!** Pair size `2 < 4` lacks Core quorum (`zero Cores exist nearby`), so both stay labeled `-1 Noise`.",
    "hint": "Small non-quorum pairs stay Noise.",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"isolated_pair_is_noise\""
  },
  {
    "id": 4,
    "question": "Can a point labeled `-1` early in the scan finish as Cluster `0` at the end?",
    "shortAnswer": "**Yes!** Non-Cores visited before any nearby Core initially get provisional `-1`, then flip cleanly into **Border Points** during later BFS!",
    "explanation": "**Yes!** Non-Cores visited before any nearby Core initially get provisional `-1`, then flip cleanly into **Border Points** during later BFS!",
    "hint": "Temp `-1` rescues into Border.",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"temp_noise_rescue\""
  },
  {
    "id": 5,
    "question": "Why NEVER pass `-1` points into `silhouette_score` alongside valid clusters?",
    "shortAnswer": "`-1` points sit scattered everywhere on opposite corners—treating them as one cluster artificially ruins intra-cluster cohesion scores!",
    "explanation": "`-1` points sit scattered everywhere on opposite corners—treating them as one cluster artificially ruins intra-cluster cohesion scores!",
    "hint": "Filter `labels >= 0` for Sil (`check noise % separately`).",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"exclude_minus1_from_sil\""
  },
  {
    "id": 6,
    "question": "Why does DBSCAN outperform K-Means dramatically on datasets containing `10%` wild sensor spikes?",
    "shortAnswer": "K-Means forces outliers into clusters dragging centroids badly off-center; DBSCAN isolates them neatly in `-1`!",
    "explanation": "K-Means forces outliers into clusters dragging centroids badly off-center; DBSCAN isolates them neatly in `-1`!",
    "hint": "Protects shape & centroid integrity.",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"outlier_armor\""
  },
  {
    "id": 7,
    "question": "What does **`0%` Noise (`-1` missing completely)** suggest when you know anomalies exist?",
    "shortAnswer": "`ε` was set too generous (`or MinPts too low`), letting valid clusters swallow edge anomalies cleanly.",
    "explanation": "`ε` was set too generous (`or MinPts too low`), letting valid clusters swallow edge anomalies cleanly.",
    "hint": "Check decreasing `ε` / raising `MinPts`.",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"zero_noise_too_loose\""
  },
  {
    "id": 8,
    "question": "What does **`> 70%` Noise (`almost all points -1`)** signal instantly?",
    "shortAnswer": "`ε` sits far smaller than cluster neighbor distances, `MinPts` sits too high, or **unscaled large-unit columns broke Euclidean `ε`**!",
    "explanation": "`ε` sits far smaller than cluster neighbor distances, `MinPts` sits too high, or **unscaled large-unit columns broke Euclidean `ε`**!",
    "hint": "Verify scaling + check `k`-dist knee.",
    "level": "Basic",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"massive_noise_check_scale\""
  },
  {
    "id": 9,
    "question": "In cybersecurity or banking fraud clustering, how are `-1 Noise` points used proactively?",
    "shortAnswer": "Triaged immediately into analyst anomaly investigation queues (`finding novel bizarre transactions outside every normal crowd`).",
    "explanation": "Triaged immediately into analyst anomaly investigation queues (`finding novel bizarre transactions outside every normal crowd`).",
    "hint": "Direct unsupervised anomaly candidates.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"noise_for_anomaly_triage\""
  },
  {
    "id": 10,
    "question": "Wait: when can `-1 Noise` actually contain a **legitimate sparse sub-cluster** (`false anomaly alert!`)?",
    "shortAnswer": "When clusters exhibit **varying density**: tight urban cluster drives small `ε*`, forcing a genuine loose suburban cluster completely into `-1`!",
    "explanation": "When clusters exhibit **varying density**: tight urban cluster drives small `ε*`, forcing a genuine loose suburban cluster completely into `-1`!",
    "hint": "Inspect `-1` visually (`switch HDBSCAN`).",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"diffuse_cluster_trapped_in_noise\""
  },
  {
    "id": 11,
    "question": "If you re-run `DBSCAN` strictly onto extracted `-1` points with wider `(ε_2, MinPts)`, what algorithm pattern is that?",
    "shortAnswer": "A crude 2-stage manual multi-density pass (`though OPTICS or HDBSCAN automates multi-density hierarchies cleanly in 1 shot!`).",
    "explanation": "A crude 2-stage manual multi-density pass (`though OPTICS or HDBSCAN automates multi-density hierarchies cleanly in 1 shot!`).",
    "hint": "Multi-density peeling / HDBSCAN.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"multi_density_peel\""
  },
  {
    "id": 12,
    "question": "How many dimensions cleanly classify Noise under `Curse of Dimensionality` before turning 99% of points `-1`?",
    "shortAnswer": "Beyond `d ~ 25–40` unreduced coordinates, distances equalize—compress via PCA/Feature Selection before tuning `(ε, MinPts)`.",
    "explanation": "Beyond `d ~ 25–40` unreduced coordinates, distances equalize—compress via PCA/Feature Selection before tuning `(ε, MinPts)`.",
    "hint": "Reduce high-D before DBSCAN.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"reduce_dims_first\""
  },
  {
    "id": 13,
    "question": "Does changing row order EVER convert a **permanent Noise** point into a Cluster point (`or vice versa`)?",
    "shortAnswer": "**NEVER!** Core connectivity & `dist(p, Core) <= ε` depend solely on distances—final Noise vertices stay 100% row-order invariant!",
    "explanation": "**NEVER!** Core connectivity & `dist(p, Core) <= ε` depend solely on distances—final Noise vertices stay 100% row-order invariant!",
    "hint": "Final Noise set is strictly invariant.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"noise_order_invariant\""
  },
  {
    "id": 14,
    "question": "Compare `DBSCAN Noise (-1)` vs **`Isolation Forest` anomalies** cleanly:",
    "shortAnswer": "DBSCAN defines outliers strictly as failing local `ε`-crowding (`local geometric gaps`); Isolation Forest splits globally via random tree path length (`scales vastly better to higher d!`).",
    "explanation": "DBSCAN defines outliers strictly as failing local `ε`-crowding (`local geometric gaps`); Isolation Forest splits globally via random tree path length (`scales vastly better to higher d!`).",
    "hint": "Local spatial vs tree isolation.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"dbscan_vs_iforest\""
  },
  {
    "id": 15,
    "question": "Why can exact duplicate noisy outliers (`5 identical faulty zero-ping GPS sensors`) defeat DBSCAN Noise flagging?",
    "shortAnswer": "5 stacked copies at `(0,0)` create `|N_ε| = 5 >= MinPts` cleanly—turning faulty clones into a fake Cluster `0` unless deduplicated!",
    "explanation": "5 stacked copies at `(0,0)` create `|N_ε| = 5 >= MinPts` cleanly—turning faulty clones into a fake Cluster `0` unless deduplicated!",
    "hint": "Dedup identical telemetry glitches.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"dup_glitch_spoofs_cluster\""
  },
  {
    "id": 16,
    "question": "What ratio of Noise `-1` counts toward `core_sample_indices_`?",
    "shortAnswer": "**0%**—by definition, no Noise vertex can ever exist inside Core indices.",
    "explanation": "**0%**—by definition, no Noise vertex can ever exist inside Core indices.",
    "hint": "Strictly disjoint (`Cores ∩ Noise = ∅`).",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"cores_disjoint_noise\""
  },
  {
    "id": 17,
    "question": "In geographic city hotspot maps, why is trimming `-1` clean noise crucial before drawing polygon heat zones?",
    "shortAnswer": "Without pruning `-1`, convex/concave hulls stretch wildly out to stray rural outliers.",
    "explanation": "Without pruning `-1`, convex/concave hulls stretch wildly out to stray rural outliers.",
    "hint": "Clean boundaries omit `-1` points.",
    "level": "Intermediate",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"clean_spatial_hulls\""
  },
  {
    "id": 18,
    "question": "Can a **Noise Point** become a Border Point simply by deleting ANOTHER point?",
    "shortAnswer": "**No**—deleting points can only shrink neighbor counts cleanly (`making Borders drop into Noise, never turning Noise into Border`).",
    "explanation": "**No**—deleting points can only shrink neighbor counts cleanly (`making Borders drop into Noise, never turning Noise into Border`).",
    "hint": "Pruning reduces density only.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"deletion_only_drops_to_noise\""
  },
  {
    "id": 19,
    "question": "When evaluating `DBSCAN` against ground-truth benchmark labels (`e.g. Adjusted Rand Index ARI`), how treat `-1` cleanly?",
    "shortAnswer": "Either evaluate ARI/NMI explicitly across ALL points (`if true anomalies labeled -1`) OR report both **`Clustered-Only ARI`** and **`Noise %`** cleanly!",
    "explanation": "Either evaluate ARI/NMI explicitly across ALL points (`if true anomalies labeled -1`) OR report both **`Clustered-Only ARI`** and **`Noise %`** cleanly!",
    "hint": "Disclose how `-1` enters ARI.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"transparent_noise_ari\""
  },
  {
    "id": 20,
    "question": "Why does HDBSCAN tag weak peripheral points (`Borders`) along with distant isolations into soft `outlier_scores_` + `-1`?",
    "shortAnswer": "HDBSCAN treats Border uncertainty probabilistically (`GLOSH outlier score`) cleanly ranking most extreme anomalies first!",
    "explanation": "HDBSCAN treats Border uncertainty probabilistically (`GLOSH outlier score`) cleanly ranking most extreme anomalies first!",
    "hint": "Soft continuous GLOSH outlier ranking.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"hdbscan_glosh\""
  },
  {
    "id": 21,
    "question": "If predicting unseen new samples (`x_new`) against a fitted DBSCAN model, when does `x_new` become `-1 Noise`?",
    "shortAnswer": "Whenever `min_{c in Cores} dist(x_new, c) > ε` (`fails ε reachability to ALL saved cluster Cores`).",
    "explanation": "Whenever `min_{c in Cores} dist(x_new, c) > ε` (`fails ε reachability to ALL saved cluster Cores`).",
    "hint": "Outside every Core `ε`-ball.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"dist_to_all_cores_gt_eps\""
  },
  {
    "id": 22,
    "question": "Does Euclidean `DBSCAN` handle `'Sparse Zero-Heavy Text TF-IDF'` nicely for separating Noise?",
    "shortAnswer": "Raw unnormalized Euclidean fails high-D sparse text (`use L2-normalized vectors + metric='cosine'` cleanly, or `HDBSCAN`/Topic models).",
    "explanation": "Raw unnormalized Euclidean fails high-D sparse text (`use L2-normalized vectors + metric='cosine'` cleanly, or `HDBSCAN`/Topic models).",
    "hint": "Cosine metric on normalized NLP.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"cosine_noise_nlp\""
  },
  {
    "id": 23,
    "question": "What simple visual sanity plot checks whether `-1` captured real outliers vs shattered real clusters?",
    "shortAnswer": "2D scatter/PCA overlay plotting `labels >= 0` colored by Cluster ID and `labels == -1` as bold black/red `'X'` markers!",
    "explanation": "2D scatter/PCA overlay plotting `labels >= 0` colored by Cluster ID and `labels == -1` as bold black/red `'X'` markers!",
    "hint": "Always plot `-1` as distinct X markers.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"scatter_noise_x\""
  },
  {
    "id": 24,
    "question": "Why NEVER ignore high `-1 Noise` in downstream reporting (`saying 'Accuracy 98% on clustered 20%'`)?",
    "shortAnswer": "Filtering out 80% hard rows into `-1` to score neat metrics on the easiest 20% violates evaluation honesty completely!",
    "explanation": "Filtering out 80% hard rows into `-1` to score neat metrics on the easiest 20% violates evaluation honesty completely!",
    "hint": "Report **Coverage % (`1 - Noise%`)** honestly!",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"report_coverage_honestly\""
  },
  {
    "id": 25,
    "question": "Summarize Noise Point rules cleanly:",
    "shortAnswer": "`< MinPts` & zero Core neighbors -> Label `-1` (`order-invariant!`), excluded from cluster count `K` & Silhouette!",
    "explanation": "`< MinPts` & zero Core neighbors -> Label `-1` (`order-invariant!`), excluded from cluster count `K` & Silhouette!",
    "hint": "Outlier sentinel `-1`.",
    "level": "Advanced",
    "codeExample": "# Topic 6: Noise point\n# Key Concept Check\nrule_check = \"exclude_k_and_sil\""
  }
];

export default questions;
