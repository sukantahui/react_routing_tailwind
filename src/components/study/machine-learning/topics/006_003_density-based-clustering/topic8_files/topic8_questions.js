/**
 * Topic 8: Density-based neighborhood
 * 25 Density-Based Clustering Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "How does changing from **Euclidean (`L2`)** to **Manhattan (`L1`)** alter neighborhood geometry in 2D?",
    "shortAnswer": "Changes the `ε`-ball cleanly from a round circle (`x^2+y^2 <= ε^2`) into a 45°-rotated diamond (`|x|+|y| <= ε`, shrinking corners).",
    "explanation": "Changes the `ε`-ball cleanly from a round circle (`x^2+y^2 <= ε^2`) into a 45°-rotated diamond (`|x|+|y| <= ε`, shrinking corners).",
    "hint": "Diamond shape; always `L1 >= L2`.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"l2_circle_vs_l1_diamond\""
  },
  {
    "id": 2,
    "question": "Why MUST GPS coordinates pass through `np.radians()` before `metric='haversine'`?",
    "shortAnswer": "Spherical Earth distance math computes trigonometric radians (`passing raw degrees multiplies cluster spans falsely by ~57x!`).",
    "explanation": "Spherical Earth distance math computes trigonometric radians (`passing raw degrees multiplies cluster spans falsely by ~57x!`).",
    "hint": "Use radians + `eps_km / 6371`.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"gps_must_be_radians\""
  },
  {
    "id": 3,
    "question": "When should **Cosine Distance (`1 - cos θ`)** replace Euclidean `L2`?",
    "shortAnswer": "High-dimensional normalized TF-IDF text vectors or neural sentence embeddings (`focusing on topic angle over word-count magnitude`).",
    "explanation": "High-dimensional normalized TF-IDF text vectors or neural sentence embeddings (`focusing on topic angle over word-count magnitude`).",
    "hint": "Angular topic proximity.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"cosine_for_text\""
  },
  {
    "id": 4,
    "question": "How does **KD-Tree** answer range queries faster than `O(N^2)`?",
    "shortAnswer": "Recursively partitions space along coordinate hyperplanes and skips entire distant bounding subtrees whose nearest corner sits `> ε`.",
    "explanation": "Recursively partitions space along coordinate hyperplanes and skips entire distant bounding subtrees whose nearest corner sits `> ε`.",
    "hint": "Spatial tree pruning in low-D.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"kd_tree_pruning\""
  },
  {
    "id": 5,
    "question": "When does **Ball-Tree** beat **KD-Tree** cleanly?",
    "shortAnswer": "Medium-to-higher dimensions (`d ~ 15..25`) and curved metrics (`Haversine, Chebyshev`) where nested hyperspheres bound distances cleaner than hyperboxes.",
    "explanation": "Medium-to-higher dimensions (`d ~ 15..25`) and curved metrics (`Haversine, Chebyshev`) where nested hyperspheres bound distances cleaner than hyperboxes.",
    "hint": "Works for Haversine & mid-D.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"ball_tree_for_haversine\""
  },
  {
    "id": 6,
    "question": "What breaks Euclidean `N_ε(p)` in `d = 100` random noise coordinates?",
    "shortAnswer": "`Curse of Dimensionality` causes pairwise distances to concentrate tightly (`no crisp near-vs-far knee exists`), ruining `ε`-ball separation!",
    "explanation": "`Curse of Dimensionality` causes pairwise distances to concentrate tightly (`no crisp near-vs-far knee exists`), ruining `ε`-ball separation!",
    "hint": "Compress high-D via PCA/Selection.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"curse_of_dim_n_eps\""
  },
  {
    "id": 7,
    "question": "If you scale features with **`RobustScaler`** instead of `StandardScaler`, how do `ε`-neighborhoods benefit?",
    "shortAnswer": "Prevents `2%` extreme outliers from inflating SD and shrinking normal cluster neighborhoods artificially tiny.",
    "explanation": "Prevents `2%` extreme outliers from inflating SD and shrinking normal cluster neighborhoods artificially tiny.",
    "hint": "Outlier-resistant Z-scaling.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"robust_scaler_protects_eps\""
  },
  {
    "id": 8,
    "question": "Can categorical + numerical mixed rows (`City, Income, Age`) use `metric='precomputed'` with **Gower Distance**?",
    "shortAnswer": "Yes—precompute bounded `[0..1]` Gower distances cleanly (`matching categories 0/1 + scaled numeric diffs`) on moderate `N <= 8,000`.",
    "explanation": "Yes—precompute bounded `[0..1]` Gower distances cleanly (`matching categories 0/1 + scaled numeric diffs`) on moderate `N <= 8,000`.",
    "hint": "Gower supports mixed columns.",
    "level": "Basic",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"gower_precomputed\""
  },
  {
    "id": 9,
    "question": "How big can a dense `N × N` float64 distance matrix grow at `N = 50,000`?",
    "shortAnswer": "`50,000^2 * 8 bytes = 20 GB RAM` (`easily OOM-crashes laptops!`)—always use `KDTree` or sparse radius graphs instead.",
    "explanation": "`50,000^2 * 8 bytes = 20 GB RAM` (`easily OOM-crashes laptops!`)—always use `KDTree` or sparse radius graphs instead.",
    "hint": "Avoid dense N^2 matrices cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"ram_oom_warning\""
  },
  {
    "id": 10,
    "question": "Wait: what is **`eps`** for normalized identical vectors under Cosine distance (`0 <= d <= 2`)?",
    "shortAnswer": "`d = 0` means identical direction (`θ = 0°`), `d = 1` orthogonal (`90°`), `d = 2` opposite (`180°`). Typical topic clusters sit `ε ~ 0.15–0.40`.",
    "explanation": "`d = 0` means identical direction (`θ = 0°`), `d = 1` orthogonal (`90°`), `d = 2` opposite (`180°`). Typical topic clusters sit `ε ~ 0.15–0.40`.",
    "hint": "Cosine ranges strictly `[0, 2]`.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"cosine_range_0_2\""
  },
  {
    "id": 11,
    "question": "Why is `p` ALWAYS inside its own `N_ε(p)`?",
    "shortAnswer": "Identity property of metrics guarantees `dist(p, p) = 0 <= ε` (`for any ε >= 0`).",
    "explanation": "Identity property of metrics guarantees `dist(p, p) = 0 <= ε` (`for any ε >= 0`).",
    "hint": "Metric self-distance is always zero.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"dist_pp_zero\""
  },
  {
    "id": 12,
    "question": "Does standard **`N_ε(p)`** ever depend on point order or cluster assignments?",
    "shortAnswer": "**No!** Neighborhood sets `N_ε(p)` depend strictly on frozen feature coordinates and `ε` (`computed purely statically ahead of BFS`).",
    "explanation": "**No!** Neighborhood sets `N_ε(p)` depend strictly on frozen feature coordinates and `ε` (`computed purely statically ahead of BFS`).",
    "hint": "Neighborhoods are static geometry.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"static_neighborhoods\""
  },
  {
    "id": 13,
    "question": "What does **Chebyshev (`L_∞`)** neighborhood look like in 2D?",
    "shortAnswer": "An axis-aligned **Square** (`max(|x1-y1|, |x2-y2|) <= ε`), useful for raster pixels or bounding-box grids.",
    "explanation": "An axis-aligned **Square** (`max(|x1-y1|, |x2-y2|) <= ε`), useful for raster pixels or bounding-box grids.",
    "hint": "Axis-aligned square ball.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"chebyshev_square\""
  },
  {
    "id": 14,
    "question": "Why normalize **Latitude vs Longitude** differently if someone mistakenly insists on 2D flat Euclidean approximations (`small city` only)?",
    "shortAnswer": "Multiply Longitude delta by `cos(mean_latitude)` (`equirectangular km scaling`)—otherwise East-West stretches falsely (`at 23°N or 60°N`)!",
    "explanation": "Multiply Longitude delta by `cos(mean_latitude)` (`equirectangular km scaling`)—otherwise East-West stretches falsely (`at 23°N or 60°N`)!",
    "hint": "Or just use exact Haversine!",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"haversine_preferred\""
  },
  {
    "id": 15,
    "question": "When `eps = 0.0`, what does `N_0(p)` contain?",
    "shortAnswer": "Strictly `p` itself PLUS exact identical duplicate coordinate rows (`catching accidental duplicate piles cleanly!`).",
    "explanation": "Strictly `p` itself PLUS exact identical duplicate coordinate rows (`catching accidental duplicate piles cleanly!`).",
    "hint": "Exact duplicate detector (`eps=0`).",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"eps_0_duplicates\""
  },
  {
    "id": 16,
    "question": "How does `sklearn`'s `radius_neighbors_graph(X, radius=eps)` help custom cluster pipelines?",
    "shortAnswer": "Outputs a tiny CSR sparse matrix marking strictly edges `<= eps` (`mega memory savings` over full `N × N`).",
    "explanation": "Outputs a tiny CSR sparse matrix marking strictly edges `<= eps` (`mega memory savings` over full `N × N`).",
    "hint": "Sparse adjacency matrix tool.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"sparse_radius_graph\""
  },
  {
    "id": 17,
    "question": "Can neighborhood density weights decay smoothly with distance (`Kernel Density`) instead of hard binary step `<= ε`?",
    "shortAnswer": "Yes—methods like **DENCLUE / Mean-Shift** replace sharp step counts with smooth Gaussian kernels (`though harder computationally than DBSCAN`).",
    "explanation": "Yes—methods like **DENCLUE / Mean-Shift** replace sharp step counts with smooth Gaussian kernels (`though harder computationally than DBSCAN`).",
    "hint": "Step indicator vs smooth kernel.",
    "level": "Intermediate",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"hard_ball_vs_kde\""
  },
  {
    "id": 18,
    "question": "How fast is `N_ε(p)` lookup with `KD-Tree` in 2D (`N = 100,000`)?",
    "shortAnswer": "Typically finishes complete `DBSCAN` clustering in **under 1–2 seconds** (`vs minutes for brute O(N^2)`).",
    "explanation": "Typically finishes complete `DBSCAN` clustering in **under 1–2 seconds** (`vs minutes for brute O(N^2)`).",
    "hint": "Fast spatial indexing speed.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"seconds_on_100k_2d\""
  },
  {
    "id": 19,
    "question": "What happens if `X` contains **even a single `NaN`** inside distance queries?",
    "shortAnswer": "Euclidean/KD-Tree crashes cleanly with `ValueError`—always impute inside Pipeline BEFORE clustering!",
    "explanation": "Euclidean/KD-Tree crashes cleanly with `ValueError`—always impute inside Pipeline BEFORE clustering!",
    "hint": "Impute nulls strictly beforehand.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"no_nan_in_distances\""
  },
  {
    "id": 20,
    "question": "Why use `DBSCAN(n_jobs=-1)` when running brute-force or tree radius queries across multi-core CPUs?",
    "shortAnswer": "Parallelizes nearest-neighbor neighborhood scans cleanly across all CPU threads without changing outputs!",
    "explanation": "Parallelizes nearest-neighbor neighborhood scans cleanly across all CPU threads without changing outputs!",
    "hint": "Thread-safe parallel radius scans.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"n_jobs_minus_one\""
  },
  {
    "id": 21,
    "question": "Does scaling all coordinates equally by `2.0x` change cluster labels if `ε` also doubles (`2 * ε`)?",
    "shortAnswer": "**Zero change!** Uniform scaling scales distances & `ε` identically (`homogeneity of metric spaces`).",
    "explanation": "**Zero change!** Uniform scaling scales distances & `ε` identically (`homogeneity of metric spaces`).",
    "hint": "Scale invariance when both double.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"scale_x_and_eps_invariant\""
  },
  {
    "id": 22,
    "question": "What breaks neighborhood symmetry if someone invents a non-symmetric cost matrix (`dist(A->B) != dist(B->A)`, e.g. one-way streets)?",
    "shortAnswer": "Directed asymmetric edges break undirected Core connectedness guarantees (`symmetrize `(D + D.T)/2` or use graph clustering`).",
    "explanation": "Directed asymmetric edges break undirected Core connectedness guarantees (`symmetrize `(D + D.T)/2` or use graph clustering`).",
    "hint": "Metrics must satisfy symmetry.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"symmetry_requirement\""
  },
  {
    "id": 23,
    "question": "Why inspect **Histogram of `|N_ε(p)|` Counts** across dataset points?",
    "shortAnswer": "Immediately shows distribution of sparse outliers (`1–2`), Borders, and dense Cores (`>= MinPts`)!",
    "explanation": "Immediately shows distribution of sparse outliers (`1–2`), Borders, and dense Cores (`>= MinPts`)!",
    "hint": "Quick density profile histogram.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"neigh_count_hist\""
  },
  {
    "id": 24,
    "question": "How does `metric='euclidean'` interact with `OHE` sparse binary categories cleanly?",
    "shortAnswer": "High-cardinality binary dummy vectors dilute `L2` distances unevenly (`prefer dense continuous behavioral/PCA features or cosine`).",
    "explanation": "High-cardinality binary dummy vectors dilute `L2` distances unevenly (`prefer dense continuous behavioral/PCA features or cosine`).",
    "hint": "Avoid giant sparse OHE inside L2.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"avoid_sparse_ohe_l2\""
  },
  {
    "id": 25,
    "question": "Summarize Density-Based Neighborhood geometry:",
    "shortAnswer": "Match metric (`L2 / L1 / Cosine / Haversine Radians`) + Scale axes + Use KD/Ball-Tree (`O(N log N)`)!",
    "explanation": "Match metric (`L2 / L1 / Cosine / Haversine Radians`) + Scale axes + Use KD/Ball-Tree (`O(N log N)`)!",
    "hint": "Right metric makes clusters pop.",
    "level": "Advanced",
    "codeExample": "# Topic 8: Density-based neighborhood\n# Key Concept Check\nrule_check = \"metric_scale_tree\""
  }
];

export default questions;
