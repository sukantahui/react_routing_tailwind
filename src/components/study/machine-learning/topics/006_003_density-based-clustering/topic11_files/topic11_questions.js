/**
 * Topic 11: Advantages and limitations
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "List 4 major strengths of canonical DBSCAN.",
    "shortAnswer": "1) Discovers arbitrary non-convex curves/rings; 2) Automatic K discovery; 3) Quarantines outliers as `-1`; 4) Order-invariant Core components.",
    "explanation": "1) Discovers arbitrary non-convex curves/rings; 2) Automatic K discovery; 3) Quarantines outliers as `-1`; 4) Order-invariant Core components.",
    "hint": "Strength pillars.",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"arbitrary_autoK_noise_cores\""
  },
  {
    "id": 2,
    "question": "List 4 structural limitations of canonical DBSCAN.",
    "shortAnswer": "1) Struggles on varying cluster densities; 2) Curse of high dimensionality; 3) Sensitive to `(ε, MinPts)` & feature scale; 4) Shared Border tie order & no built-in `.predict()`.",
    "explanation": "1) Struggles on varying cluster densities; 2) Curse of high dimensionality; 3) Sensitive to `(ε, MinPts)` & feature scale; 4) Shared Border tie order & no built-in `.predict()`.",
    "hint": "Structural weaknesses.",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"varying_highd_scale_predict\""
  },
  {
    "id": 3,
    "question": "Why cannot a single fixed `(ε, MinPts)` solve one tight cluster (`spacing 0.2`) AND one loose cluster (`spacing 1.2`) together?",
    "shortAnswer": "Small `ε` shreds the loose cluster to `-1`; wide `ε` merges adjacent tight structures across gaps.",
    "explanation": "Small `ε` shreds the loose cluster to `-1`; wide `ε` merges adjacent tight structures across gaps.",
    "hint": "Multi-density dilemma.",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"fixed_eps_vs_multi_density\""
  },
  {
    "id": 4,
    "question": "Which direct extensions resolve DBSCAN's varying-density limitation cleanly?",
    "shortAnswer": "**`OPTICS`** (`continuous reachability ordering`) and **`HDBSCAN`** (`hierarchical stability pruning without manual ε`).",
    "explanation": "**`OPTICS`** (`continuous reachability ordering`) and **`HDBSCAN`** (`hierarchical stability pruning without manual ε`).",
    "hint": "Upgrade path from fixed-ε.",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"hdbscan_optics_fix\""
  },
  {
    "id": 5,
    "question": "How does the **Curse of Dimensionality** weaken Euclidean DBSCAN past `d ~ 25`?",
    "shortAnswer": "Relative distance gap `(d_max - d_min) / d_min -> 0`, erasing crisp `k`-distance knees while breaking KD-Tree pruning.",
    "explanation": "Relative distance gap `(d_max - d_min) / d_min -> 0`, erasing crisp `k`-distance knees while breaking KD-Tree pruning.",
    "hint": "Reduce dimensions (`PCA/UMAP`) first!",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"reduce_d_curse\""
  },
  {
    "id": 6,
    "question": "How does **`RobustScaler`** beat `StandardScaler` ahead of DBSCAN when datasets contain severe anomalies?",
    "shortAnswer": "Uses Median & IQR so `3%` wild anomalies don't blow up variance and crush normal clusters artificially close.",
    "explanation": "Uses Median & IQR so `3%` wild anomalies don't blow up variance and crush normal clusters artificially close.",
    "hint": "Scale-protected preprocessing.",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"robust_scaler_out_armor\""
  },
  {
    "id": 7,
    "question": "Why does DBSCAN lack a simple `.predict(X_new)` method unlike K-Means?",
    "shortAnswer": "Stores no parametric centroids (`clusters are connected batch graphs`). Map unseen points manually by distance `<= ε` to stored Core points (`else -1`).",
    "explanation": "Stores no parametric centroids (`clusters are connected batch graphs`). Map unseen points manually by distance `<= ε` to stored Core points (`else -1`).",
    "hint": "Core-radius assignment workaround.",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"assign_via_saved_cores\""
  },
  {
    "id": 8,
    "question": "When does DBSCAN's memory consumption spike cleanly to crisis levels?",
    "shortAnswer": "When manually computing/passing a dense `N × N` `metric='precomputed'` matrix on `N = 50k+` (`uses 20 GB+ RAM` -> let BallTree/KDTree run streaming instead!).",
    "explanation": "When manually computing/passing a dense `N × N` `metric='precomputed'` matrix on `N = 50k+` (`uses 20 GB+ RAM` -> let BallTree/KDTree run streaming instead!).",
    "hint": "Avoid dense N^2 matrices.",
    "level": "Basic",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"tree_saves_ram\""
  },
  {
    "id": 9,
    "question": "Why can **Duplicate Stacked Rows (`same coordinates`)** mislead naive DBSCAN?",
    "shortAnswer": "Create artificial `0.0` distances fulfilling `MinPts` even for stray faulty points (`deduplicate or account via sample weights`).",
    "explanation": "Create artificial `0.0` distances fulfilling `MinPts` even for stray faulty points (`deduplicate or account via sample weights`).",
    "hint": "Check exact coordinate duplicates.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"check_dup_coordinates\""
  },
  {
    "id": 10,
    "question": "Does DBSCAN scale nicely to **10 million high-dimensional records** directly?",
    "shortAnswer": "No—high-D spatial trees degrade toward `O(N^2)` (`use MiniBatchKMeans, approximate ANN indices like FAISS/HNSW, or UMAP+HDBSCAN sub-sampling`).",
    "explanation": "No—high-D spatial trees degrade toward `O(N^2)` (`use MiniBatchKMeans, approximate ANN indices like FAISS/HNSW, or UMAP+HDBSCAN sub-sampling`).",
    "hint": "Approximate ANN / MiniBatch needed.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"big_high_d_scaling\""
  },
  {
    "id": 11,
    "question": "What happens if a narrow dense 1-dimensional filament (`>= MinPts` dense!) accidentally connects two real clusters?",
    "shortAnswer": "DBSCAN merges BOTH completely into one component (`maximality condition` cannot refuse dense core paths).",
    "explanation": "DBSCAN merges BOTH completely into one component (`maximality condition` cannot refuse dense core paths).",
    "hint": "Tighten `MinPts` / shrink `ε` slightly.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"dense_filament_fusion\""
  },
  {
    "id": 12,
    "question": "Can DBSCAN separate overlapping Gaussian clouds cleanly (`high continuous bridge between centers`)?",
    "shortAnswer": "If overlap zone density itself sits `>= MinPts` at chosen `ε`, DBSCAN merges both into ONE connected cloud (`Gaussian Mixture GMM separates overlapping bells softer!`).",
    "explanation": "If overlap zone density itself sits `>= MinPts` at chosen `ε`, DBSCAN merges both into ONE connected cloud (`Gaussian Mixture GMM separates overlapping bells softer!`).",
    "hint": "Use GMM for overlapping densities.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"gmm_for_overlaps\""
  },
  {
    "id": 13,
    "question": "Explain **Shared Border Sensitivity** cleanly (`one minor limitation`).",
    "shortAnswer": "Points `< MinPts` touching two separate cluster Cores adopt whichever cluster's BFS arrives first (`fix via nearest-Core post-pass or DBSCAN*`).",
    "explanation": "Points `< MinPts` touching two separate cluster Cores adopt whichever cluster's BFS arrives first (`fix via nearest-Core post-pass or DBSCAN*`).",
    "hint": "Tiny order edge ambiguity.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"border_tie_fix\""
  },
  {
    "id": 14,
    "question": "Why is judging arbitrary DBSCAN clusters strictly by **Euclidean Silhouette** misleading?",
    "shortAnswer": "Silhouette favors round radial balls (`punishing curved ribbons and crescents`); prefer **DBCV (`Density-Based Clustering Validation`)**!",
    "explanation": "Silhouette favors round radial balls (`punishing curved ribbons and crescents`); prefer **DBCV (`Density-Based Clustering Validation`)**!",
    "hint": "Avoid convex bias metric.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"dbcv_validation\""
  },
  {
    "id": 15,
    "question": "Wait: can `HDBSCAN` still flag Noise (`-1`) like DBSCAN cleanly?",
    "shortAnswer": "**YES!** HDBSCAN preserves `-1` noise labeling AND adds continuous `outlier_scores_` + cluster membership probabilities!",
    "explanation": "**YES!** HDBSCAN preserves `-1` noise labeling AND adds continuous `outlier_scores_` + cluster membership probabilities!",
    "hint": "Retains `-1` + soft probabilities.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"hdbscan_noise_and_probs\""
  },
  {
    "id": 16,
    "question": "Why can **`metric='cosine'`** rescue text / document clustering over raw Euclidean `DBSCAN`?",
    "shortAnswer": "Normalizes vector lengths so angular topic similarity avoids magnitude dilution across sparse word dimensions.",
    "explanation": "Normalizes vector lengths so angular topic similarity avoids magnitude dilution across sparse word dimensions.",
    "hint": "Direction beats length in text.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"cosine_text_rescue\""
  },
  {
    "id": 17,
    "question": "How do `Grid-DBSCAN` approximations accelerate very large 2D/3D GPS logs (`N > 1,000,000`)?",
    "shortAnswer": "Quantizing into `ε/sqrt(d)` hypercubes collapses dense interior point pairs into cell blocks (`near O(N)`).",
    "explanation": "Quantizing into `ε/sqrt(d)` hypercubes collapses dense interior point pairs into cell blocks (`near O(N)`).",
    "hint": "Grid cell quantization speedup.",
    "level": "Intermediate",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"grid_acceleration\""
  },
  {
    "id": 18,
    "question": "Why does DBSCAN outperform K-Means strictly on **Unknown `K` Anomaly-Rich Streams** (`10% wild trash`)?",
    "shortAnswer": "Never hallucinates fake clusters on noise or lets junk yank centroids (`quarantines anomalies directly under -1`).",
    "explanation": "Never hallucinates fake clusters on noise or lets junk yank centroids (`quarantines anomalies directly under -1`).",
    "hint": "Safe clean anomaly shield.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"noise_shield\""
  },
  {
    "id": 19,
    "question": "When `Noise = 0%` occurs cleanly yet outliers visually exist outside shapes, which limitation surfaced?",
    "shortAnswer": "Mis-calibrated `ε` (`too huge`) swallowed outliers—inspect sorted k-distance curve downward cleanly!",
    "explanation": "Mis-calibrated `ε` (`too huge`) swallowed outliers—inspect sorted k-distance curve downward cleanly!",
    "hint": "Tighten `ε` to knee inflection.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"shrink_eps_from_zero_noise\""
  },
  {
    "id": 20,
    "question": "What if a cluster has `0` clusters found (`all -1`), forcing an engineer to think: did DBSCAN fail?",
    "shortAnswer": "Not necessarily! If the dataset truly lacks high-density pockets (`uniform random noise`), refusing to invent clusters is an HONEST strength over K-Means!",
    "explanation": "Not necessarily! If the dataset truly lacks high-density pockets (`uniform random noise`), refusing to invent clusters is an HONEST strength over K-Means!",
    "hint": "Honest null detection.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"honest_zero_clusters\""
  },
  {
    "id": 21,
    "question": "Why document exact `(scaler_type, metric, eps, min_samples)` parameters explicitly inside Model Reports?",
    "shortAnswer": "Without exact scaling/metric context, reporting `'eps = 0.4'` is completely un-reproducible.",
    "explanation": "Without exact scaling/metric context, reporting `'eps = 0.4'` is completely un-reproducible.",
    "hint": "Pin preprocessing + params together.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"pin_scaler_metric_params\""
  },
  {
    "id": 22,
    "question": "Does `min_samples` work cleanly with weighted observations (`sample_weight`) inside scikit-learn?",
    "shortAnswer": "Yes! `DBSCAN.fit(X, sample_weight=w)` sums weights within `ε` against `min_samples` cleanly (`useful for aggregated pre-grouped points!`).",
    "explanation": "Yes! `DBSCAN.fit(X, sample_weight=w)` sums weights within `ε` against `min_samples` cleanly (`useful for aggregated pre-grouped points!`).",
    "hint": "Supports `sample_weight` directly.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"dbscan_sample_weight\""
  },
  {
    "id": 23,
    "question": "How can **Stability Check Across `90%..110%` `ε` Sweep** guard against brittle cliff thresholds?",
    "shortAnswer": "Verify chosen `(ε*, MinPts)` yields constant cluster counts across minor perturbations rather than sitting right on an explosive merge cliff!",
    "explanation": "Verify chosen `(ε*, MinPts)` yields constant cluster counts across minor perturbations rather than sitting right on an explosive merge cliff!",
    "hint": "Verify stable plateau around `ε*`.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"eps_sensitivity_check\""
  },
  {
    "id": 24,
    "question": "What single architectural rule keeps DBSCAN useful across real enterprise tasks?",
    "shortAnswer": "Standardize/Compress low-D cleanly -> Validate uniform density -> Inspect `-1` & Cores -> Upgrade cleanly to HDBSCAN if multi-density!",
    "explanation": "Standardize/Compress low-D cleanly -> Validate uniform density -> Inspect `-1` & Cores -> Upgrade cleanly to HDBSCAN if multi-density!",
    "hint": "Disciplined pipeline checklist.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"enterprise_dbscan_rule\""
  },
  {
    "id": 25,
    "question": "Summarize DBSCAN Pros vs Cons in 1 line:",
    "shortAnswer": "Rules low-D curved shapes + auto-K + `-1` noise; weakens on mixed densities (`HDBSCAN`), high-D (`PCA/Cosine`), & raw mixed scales (`RobustScaler`).",
    "explanation": "Rules low-D curved shapes + auto-K + `-1` noise; weakens on mixed densities (`HDBSCAN`), high-D (`PCA/Cosine`), & raw mixed scales (`RobustScaler`).",
    "hint": "Know boundaries & upgrades.",
    "level": "Advanced",
    "codeExample": "# Topic 11: Advantages and limitations\n# Key Concept Check\nrule_check = \"pros_cons_fixes\""
  }
];

export default questions;
