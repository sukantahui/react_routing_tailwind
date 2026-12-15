/**
 * Topic 2: Epsilon (ε)
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "What happens mathematically when `ε` sits far smaller than typical inter-point spacing?",
    "shortAnswer": "Neighborhood balls hold fewer than `MinPts` points, classifying almost everything cleanly as `Noise (-1)`.",
    "explanation": "Neighborhood balls hold fewer than `MinPts` points, classifying almost everything cleanly as `Noise (-1)`.",
    "hint": "Too tiny -> all Noise.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"small_eps_noise\""
  },
  {
    "id": 2,
    "question": "What happens when `ε` exceeds inter-cluster gap distances?",
    "shortAnswer": "Bridges jump empty valleys and absorb outliers, collapsing separate groups into one giant Cluster `0`.",
    "explanation": "Bridges jump empty valleys and absorb outliers, collapsing separate groups into one giant Cluster `0`.",
    "hint": "Too wide -> 1 merged blob.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"large_eps_merge\""
  },
  {
    "id": 3,
    "question": "Why sort `(MinPts - 1)`-nearest neighbor distances to choose `ε*`?",
    "shortAnswer": "A point has `MinPts` neighbors (`including itself`) inside `ε` iff its `(MinPts - 1)`-th nearest *other* neighbor sits `<= ε`!",
    "explanation": "A point has `MinPts` neighbors (`including itself`) inside `ε` iff its `(MinPts - 1)`-th nearest *other* neighbor sits `<= ε`!",
    "hint": "Exact count alignment with self included.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"minpts_minus_1_rule\""
  },
  {
    "id": 4,
    "question": "Why MUST `StandardScaler` precede any `ε` search on tabular features?",
    "shortAnswer": "Without equal variance scales, large-unit columns stretch Euclidean metrics asymmetrically, making single `ε` impossible.",
    "explanation": "Without equal variance scales, large-unit columns stretch Euclidean metrics asymmetrically, making single `ε` impossible.",
    "hint": "Scale features cleanly first.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"scale_before_kdist\""
  },
  {
    "id": 5,
    "question": "Why does `ε` grow vastly more sensitive in higher dimensions (`d = 25` vs `d = 2`)?",
    "shortAnswer": "Because hyperball volume grows proportional to `ε^d`—even `1.2x` radius bump swells volume `1.2^25 = 95x`!",
    "explanation": "Because hyperball volume grows proportional to `ε^d`—even `1.2x` radius bump swells volume `1.2^25 = 95x`!",
    "hint": "Volume blows up exponentially in d.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"vol_eps_pow_d\""
  },
  {
    "id": 6,
    "question": "What does the **Knee (`Elbow`)** visually signify on a sorted `k`-distance plot?",
    "shortAnswer": "Sharp vertical jump separating dense cluster interior spacing (`flat low slope`) from sparse background outlier distances.",
    "explanation": "Sharp vertical jump separating dense cluster interior spacing (`flat low slope`) from sparse background outlier distances.",
    "hint": "Separates dense interior vs sparse tail.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"knee_transition\""
  },
  {
    "id": 7,
    "question": "If a sorted `k`-distance curve rises smoothly with NO distinct sharp knee, what warns you?",
    "shortAnswer": "Dataset likely lacks crisp uniform density separation (`continuous unimodal fade` or strongly varying densities).",
    "explanation": "Dataset likely lacks crisp uniform density separation (`continuous unimodal fade` or strongly varying densities).",
    "hint": "Check OPTICS / HDBSCAN or GMM.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"no_clear_knee\""
  },
  {
    "id": 8,
    "question": "How can TWO consecutive knees on one `k`-distance chart guide tuning?",
    "shortAnswer": "Lower knee splits dense sub-peaks (`higher precision cores`); upper knee merges looser outer halos.",
    "explanation": "Lower knee splits dense sub-peaks (`higher precision cores`); upper knee merges looser outer halos.",
    "hint": "Reveals nested multi-density bands.",
    "level": "Basic",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"two_knees_hierarchy\""
  },
  {
    "id": 9,
    "question": "Is the `ε`-neighborhood definition strictly `< ε` or `<= ε`?",
    "shortAnswer": "Standard Ester 1996 & scikit-learn enforce inclusive **`<= ε` (`closed disk/sphere`)**.",
    "explanation": "Standard Ester 1996 & scikit-learn enforce inclusive **`<= ε` (`closed disk/sphere`)**.",
    "hint": "Inclusive boundary `<=`.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"closed_ball_le\""
  },
  {
    "id": 10,
    "question": "How should you validate whether your chosen knee `ε*` isn't overly brittle?",
    "shortAnswer": "Check `0.9*ε*`, `ε*`, & `1.1*ε*`: robust `ε*` preserves identical cluster count `K` cleanly across a stable plateau!",
    "explanation": "Check `0.9*ε*`, `ε*`, & `1.1*ε*`: robust `ε*` preserves identical cluster count `K` cleanly across a stable plateau!",
    "hint": "Test ±10% ε perturbation stability.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"eps_plateau_stability\""
  },
  {
    "id": 11,
    "question": "In geospatial latitude/longitude clustering (`Haversine metric`), what unit does `ε` take in scikit-learn?",
    "shortAnswer": "**Radians** (`radius_km / 6371.0`), NOT raw decimal degrees or kilometers directly!",
    "explanation": "**Radians** (`radius_km / 6371.0`), NOT raw decimal degrees or kilometers directly!",
    "hint": "Always divide km by 6371 km Earth radius!",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"haversine_radians\""
  },
  {
    "id": 12,
    "question": "Why shouldn't you optimize `ε` strictly to minimize Euclidean WCSS (`Elbow` inside K-Means style)?",
    "shortAnswer": "DBSCAN isn't minimizing variance—evaluating non-convex shapes via centroids favors breaking long rings awkwardly.",
    "explanation": "DBSCAN isn't minimizing variance—evaluating non-convex shapes via centroids favors breaking long rings awkwardly.",
    "hint": "Evaluate via k-distance knee & DBCV / Noise %.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"dont_use_wcss_for_eps\""
  },
  {
    "id": 13,
    "question": "When comparing `ε` across different feature subsets (`p=3` vs `p=10`), can you keep `ε = 0.5` fixed?",
    "shortAnswer": "NO—Euclidean norm grows roughly with **`sqrt(p)`**, demanding recalibrating `k`-distance knees after changing feature count!",
    "explanation": "NO—Euclidean norm grows roughly with **`sqrt(p)`**, demanding recalibrating `k`-distance knees after changing feature count!",
    "hint": "Distances grow like `sqrt(p)`.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"recalibrate_eps_for_p\""
  },
  {
    "id": 14,
    "question": "What if 5% duplicate rows exist (`dist = 0.0`), flattening the left tail cleanly along `y = 0` on k-distance charts?",
    "shortAnswer": "Ignore exact zero-distance plateau duplicates cleanly (`or dedup first`) before hunting the true cluster density knee!",
    "explanation": "Ignore exact zero-distance plateau duplicates cleanly (`or dedup first`) before hunting the true cluster density knee!",
    "hint": "Zero-plateau equals duplicates.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"ignore_zero_dup_step\""
  },
  {
    "id": 15,
    "question": "How does changing `MinPts` upward from `4` to `12` shift optimal `ε*`?",
    "shortAnswer": "Requiring 3x more packed points inside one ball naturally forces optimal **`ε*` wider upward** cleanly!",
    "explanation": "Requiring 3x more packed points inside one ball naturally forces optimal **`ε*` wider upward** cleanly!",
    "hint": "Higher MinPts -> slightly wider eps*.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"minpts_shifts_eps_up\""
  },
  {
    "id": 16,
    "question": "Can Manhattan (`L1`) or Cosine metrics change valid `ε` scales dramatically vs Euclidean?",
    "shortAnswer": "Yes! Cosine distance sits strictly `[0, 2]` while L1 accumulates across dimensions (`always inspect k-dist per exact metric!`).",
    "explanation": "Yes! Cosine distance sits strictly `[0, 2]` while L1 accumulates across dimensions (`always inspect k-dist per exact metric!`).",
    "hint": "Re-plot k-dist when swapping metric.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"metric_changes_eps\""
  },
  {
    "id": 17,
    "question": "If `ε` splits one crescent into 2 clusters because of 1 minor gap, what two fixes cure it?",
    "shortAnswer": "Raise `ε` gently past that small local gap OR verify whether noisy outliers warped PCA/StandardScaler earlier (`RobustScaler`!).",
    "explanation": "Raise `ε` gently past that small local gap OR verify whether noisy outliers warped PCA/StandardScaler earlier (`RobustScaler`!).",
    "hint": "RobustScaler + gentle ε check.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"robust_scaler_gap\""
  },
  {
    "id": 18,
    "question": "Why avoid picking `ε` specifically to force `0% Noise`?",
    "shortAnswer": "Forcing every noisy outlier into a cluster defeats DBSCAN's primary anti-outlier benefit!",
    "explanation": "Forcing every noisy outlier into a cluster defeats DBSCAN's primary anti-outlier benefit!",
    "hint": "Allow authentic noise fraction.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"never_force_zero_noise\""
  },
  {
    "id": 19,
    "question": "How does `eps` relate conceptually to **Single-Linkage Dendrogram cut height `h`**?",
    "shortAnswer": "When `min_samples = 2`, DBSCAN clusters match single-linkage hierarchical dendrogram cuts at height `h = eps` (minus isolated singletons = -1)!",
    "explanation": "When `min_samples = 2`, DBSCAN clusters match single-linkage hierarchical dendrogram cuts at height `h = eps` (minus isolated singletons = -1)!",
    "hint": "Exact link at min_samples=2.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"single_link_equivalence\""
  },
  {
    "id": 20,
    "question": "What breaks DBSCAN `ε` if `1%` extreme outlier coordinates ruin `StandardScaler` (`blowing up SD 5x`)?",
    "shortAnswer": "`StandardScaler` compresses all normal clusters artificially tight near 0! Use **`RobustScaler`** (`Median / IQR`) beforehand so `ε` stays steady!",
    "explanation": "`StandardScaler` compresses all normal clusters artificially tight near 0! Use **`RobustScaler`** (`Median / IQR`) beforehand so `ε` stays steady!",
    "hint": "RobustScaler shields `ε` from outliers!",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"robust_scaler_before_eps\""
  },
  {
    "id": 21,
    "question": "How quickly can binary search / sliding sweeps narrow down optimal `ε` from k-dist curve?",
    "shortAnswer": "Read `[Q_0.80, Q_0.95]` of k-distances (`or elbow derivative`), testing 5–8 values cleanly in seconds.",
    "explanation": "Read `[Q_0.80, Q_0.95]` of k-distances (`or elbow derivative`), testing 5–8 values cleanly in seconds.",
    "hint": "Narrow bracket via quantiles.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"quantile_bracket_eps\""
  },
  {
    "id": 22,
    "question": "In image pixel color-spatial clustering (`R,G,B, X, Y`), why weight spatial `(X,Y)` vs `(R,G,B)` before `ε`?",
    "shortAnswer": "Prevents tiny color noise gradients from tearing spatial objects or forcing distant blue cars together.",
    "explanation": "Prevents tiny color noise gradients from tearing spatial objects or forcing distant blue cars together.",
    "hint": "Domain-weighted scaling before `ε`.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"weighted_feature_eps\""
  },
  {
    "id": 23,
    "question": "Does `DBSCAN` tune `ε` automatically like K-Means finds `K`? Wait — clarify both sides:",
    "shortAnswer": "K-Means picks `K` manually and adjusts radii; DBSCAN finds `K` automatically yet needs **`ε` (`and MinPts`) tuned manually**!",
    "explanation": "K-Means picks `K` manually and adjusts radii; DBSCAN finds `K` automatically yet needs **`ε` (`and MinPts`) tuned manually**!",
    "hint": "Trades guessing `K` for tuning `ε`.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"trades_K_for_eps\""
  },
  {
    "id": 24,
    "question": "What does `Noise > 60%` signal immediately on first trial?",
    "shortAnswer": "`ε` lies cleanly below true cluster density knee (`or dimensions weren't standardized!`).",
    "explanation": "`ε` lies cleanly below true cluster density knee (`or dimensions weren't standardized!`).",
    "hint": "Check scaling & bump `ε` up.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"high_noise_check_scale\""
  },
  {
    "id": 25,
    "question": "Summarize Epsilon (`ε`) mastery:",
    "shortAnswer": "Closed radius `<= eps` -> Standardize (`RobustScaler`) first -> Plot sorted `(MinPts-1)`-NN distances -> Pick sharp Knee plateau!",
    "explanation": "Closed radius `<= eps` -> Standardize (`RobustScaler`) first -> Plot sorted `(MinPts-1)`-NN distances -> Pick sharp Knee plateau!",
    "hint": "Right scale makes `ε` intuitive.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Epsilon (ε)\n# Key Concept Check\nrule_check = \"scale_kdist_knee\""
  }
];

export default questions;
