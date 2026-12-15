import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic8_files/density_based_neighborhood_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import { questions } from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Density-based neighborhood",
  "badgeCategory": "Distance Geometry • Closed `ε`-Balls, Metric Choice (Euclidean/Manhattan/Cosine/Haversine) & Indexing",
  "heroSummary": "Every density calculation hinges on the **Density-Based Neighborhood `N_ε(p)`**—whose shape shifts dramatically with **Distance Metric (`Circle L2`, `Diamond L1`, `Angular Cosine`, `Earth Haversine`)**, **Feature Scaling**, and **KD-Tree / Ball-Tree Spatial Indexing**!",
  "kpis": [
    {
      "label": "Euclidean L2",
      "value": "Circular Ball",
      "sub": "Standard isotropic clusters"
    },
    {
      "label": "Manhattan L1",
      "value": "Diamond L1 Ball",
      "sub": "Grid streets / outlier-calm"
    },
    {
      "label": "Cosine Metric",
      "value": "Angular Cone",
      "sub": "TF-IDF & unit vectors"
    },
    {
      "label": "Haversine",
      "value": "Great-Circle km",
      "sub": "Lat/Lon Earth radians!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Geometries Do Different Distance Metrics Carve for `N_ε(p)`?",
      "body": "Neighborhood `N_ε(p) = { q : dist(p, q) <= ε }` changes shape directly with your metric: **Euclidean (`L2`)** draws smooth hyper-spheres (`rotation invariant`); **Manhattan (`L1`)** draws rotated diamonds (`matching axis-aligned grids & slightly calmer in 10D+`); **Cosine (`1 - cos θ`)** groups vectors by direction regardless of magnitude; **Haversine** curves cleanly over spherical Earth latitude/longitude!",
      "bulletPoints": [
        "Always verify units & scaling match your selected metric geometry cleanly",
        "Euclidean L2 dominates low-D isotropic physical coordinates",
        "Cosine (`metric='cosine'`) dominates sparse text TF-IDF or embedding vectors"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Using Naive Euclidean Directly on Lat/Lon GPS or High-D Text Breaks Neighborhoods",
      "body": "1 degree of Latitude spans ~111 km everywhere, whereas 1 degree of Longitude shrinks near Arctic poles (`cos(lat)` distortion!)—so Euclidean degrees warp neighborhoods into ovals! Meanwhile, Euclidean distance across raw unnormalized document lengths pulls long essays away from identical-topic short tweets!",
      "bulletPoints": [
        "Convert Lat/Lon degrees -> **Radians** cleanly (`ε = km / 6371.0`) for `metric='haversine'`!",
        "Normalize TF-IDF text vectors or pass `metric='cosine'` cleanly (`ε in [0..1]`)",
        "Use KD-Tree/Ball-Tree (`O(N log N)`) on `N > 5,000` cleanly avoiding `O(N^2)` RAM crashes"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Spatial Trees (`KD-Tree`, `Ball-Tree`) Accelerate Range Queries",
      "body": "Instead of computing all `N * N` pairwise distances (`80 GB` at `N = 100k`), `KD-Tree` recursively bisects coordinate planes pruning boxes further than `ε` away cleanly (`ideal d <= 15`); `Ball-Tree` bounds points in nested hyperspheres working natively for **Haversine** and mid-D metrics!"
    },
    {
      "tag": "WHEN",
      "heading": "When Sparse Precomputed Distance Matrices (`scipy.sparse`) Fit Custom Metrics",
      "body": "For custom string Edit Distances or domain-specific weighted metrics on `N <= 10,000`, compute a radius-clipped **sparse CSR neighborhood graph** (`radius_neighbors_graph`) and pass `DBSCAN(metric='precomputed')` cleanly saving RAM!"
    }
  ],
  "metaphors": [
    {
      "title": "Crow-Flies Drone Circle (`L2`) vs City Taxi Grid Blocks (`L1`)",
      "text": "A delivery drone flies straight Euclidean radius `ε` (`round disk`); a city auto-rickshaw rides Manhattan city blocks (`|Δx| + |Δy| <= ε`, diamond zone)!"
    },
    {
      "title": "Library Shelving Pruning Whole Empty Aisles (`KD-Tree`)",
      "text": "To find neighbors within 2 meters (`ε`), you skip every library aisle starting 20 meters away immediately (`O(log N)`) rather than measuring every single book on every floor (`O(N^2)`)."
    }
  ],
  "comparisonTable": {
    "title": "Neighborhood Metric Selection Matrix",
    "headers": [
      "Data Domain",
      "Best Neighborhood Metric",
      "`ε` Unit & Critical Prep Step"
    ],
    "rows": [
      [
        "Scaled Low-D Numeric (`2..12D`)",
        "**Euclidean (`L2`)** (`KD-Tree`)",
        "Standardized Z units (`Robust/StandardScaler` first!)"
      ],
      [
        "Grid Streets / Noisy `12..25D`",
        "**Manhattan (`L1`)** (`Ball-Tree`)",
        "Grid sum units (`Z-scale first`; slightly less high-D skew)"
      ],
      [
        "Real GPS Latitude/Longitude",
        "**Haversine** (`Ball-Tree ONLY`)",
        "**Radians** (`np.radians(lat_lon)`, `eps = km / 6371.0`)!"
      ],
      [
        "Text TF-IDF / Embeddings",
        "**Cosine** (`brute / L2-norm`)",
        "`1 - cos(theta)` in `[0..2]` (ignore doc word count!)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Closed `ε`-Neighborhood `N_ε(p)`",
      "definition": "Set `{ q in D : dist(p, q) <= ε }` containing every sample within radius `ε` inclusive of `p`.",
      "relevance": "Fundamental local density unit."
    },
    {
      "term": "Haversine Earth Distance",
      "definition": "Great-circle distance across curved spherical planet coordinates requiring inputs in **radians** (`eps = km / 6371`).",
      "relevance": "Mandatory for accurate global GPS clustering."
    },
    {
      "term": "KD-Tree vs Ball-Tree",
      "definition": "Axis-aligned rectangular binary space partitions (`KD`, fast `d < 15`) vs nested spherical partitions (`Ball`, supports Haversine & custom metrics).",
      "relevance": "Powers sub-quadratic DBSCAN scalability."
    },
    {
      "term": "Radius Neighbor Graph (`Sparse`)",
      "definition": "Sparse adjacency matrix storing strictly edges `<= ε`, slashing memory `100x` over dense `N × N` float tables.",
      "relevance": "Enables large custom-metric DBSCAN runs."
    }
  ],
  "studioMode": "geometry",
  "formulas": [
    {
      "name": "Minkowski `L_p` Neighborhood Geometry",
      "equation": "dist_p(x, y) = ( sum_j |x_j - y_j|^p )^(1/p)   (p=1: Diamond L1 | p=2: Circle L2)",
      "note": "Notice L1 >= L2 identically (`meaning identical numerical eps holds fewer points under L1 diamond!`)."
    },
    {
      "name": "GPS Kilometers to Haversine Radians",
      "equation": "eps_radians = desired_km / 6371.0088   (with inputs converted via np.radians([lat, lon]))",
      "note": "Forgetting radians vs degrees triggers silent total collapse (`cluster everything at eps=0.5 rad = 3,185 km!`)"
    }
  ],
  "caseStudies": [
    {
      "domain": "Multi-City Delivery Fleet GPS",
      "title": "Switching Degree-Euclidean -> `Haversine Radians (eps = 0.8 / 6371)`",
      "detail": "Naive `eps=0.5` Euclidean degrees spanned `~55 km`, merging whole states together!",
      "outcome": "Proper radian Haversine Ball-Tree cleanly isolated localized 800-meter depot drop pockets."
    },
    {
      "domain": "Metric Shape Boundary Verification",
      "title": "Manhattan `L1` Diamond vs Euclidean `L2` Disk Changed Edge Core Membership",
      "detail": "Diagonal corner `(0.8, 0.8)` has `L2 = 1.13` vs `L1 = 1.60`—always recalibrate `ε` on k-distance curve per metric!",
      "outcome": "Prevented silent fragmentation when swapping distance metrics."
    }
  ],
  "pitfalls": [
    "Passing raw GPS degrees straight into `DBSCAN(metric='haversine')` without `np.radians()` (`clusters whole continents together!`).",
    "Keeping the exact same numerical `ε` value after switching from Euclidean (`L2`) to Manhattan (`L1`).",
    "Forcing a dense `N × N` pairwise distance matrix cleanly into RAM at `N = 80,000` (`51 GB RAM crash!`)."
  ],
  "bestPractices": [
    "Convert GPS coordinates strictly via `np.radians(coords)` and scale `eps = km / 6371.0` with `metric='haversine', algorithm='ball_tree'`.",
    "Always scale numeric features cleanly (`StandardScaler / RobustScaler`) ahead of L1/L2 neighborhoods.",
    "Re-compute the `(MinPts - 1)`-NN distance curve whenever swapping distance metric!"
  ],
  "hintPrompt": "Inspect live `N_ε(p)` circles in Geometry Studio below and run Topic 8's pure-NumPy **L2 Circle vs L1 Diamond vs Cosine vs Haversine (`km`)** neighborhood comparison script!",
  "diagnosticQuestions": [
    {
      "id": "db8_d1",
      "scenario": "An engineer wants **1.5 km radius** GPS hotspots in `DBSCAN(metric='haversine', algorithm='ball_tree')`. How must Latitude/Longitude data AND `eps` be supplied?",
      "options": [
        {
          "label": "A",
          "text": "Convert coordinates via **`np.radians(lat_lon)`** AND set **`eps = 1.5 / 6371.0`** radians (`approx 0.000235 rad`)"
        },
        {
          "label": "B",
          "text": "Pass raw degrees `[22.7, 88.3]` and set `eps = 1.5`"
        },
        {
          "label": "C",
          "text": "Run `StandardScaler` on Lat/Lon and set `eps = 1500` meters"
        },
        {
          "label": "D",
          "text": "Pass degrees and divide `min_samples` by `6371`"
        }
      ],
      "correct": "A",
      "explanation": "Haversine expects radians; `1.5 rad` spans ~9,556 km (`halfway across Earth!`), so divide km by Earth radius `6371 km`."
    },
    {
      "id": "db8_d2",
      "scenario": "Diagonal point `(0.8, 0.8)` relative to origin `(0, 0)` has `L2 Euclidean = 1.13` vs `L1 Manhattan = 1.60`. At fixed `eps = 1.25`, which geometry captures `(0.8, 0.8)`?",
      "options": [
        {
          "label": "A",
          "text": "**Euclidean L2 Circle ONLY** (`1.13 <= 1.25`, whereas `L1 = 1.60 > 1.25` lies outside the L1 diamond!)"
        },
        {
          "label": "B",
          "text": "Manhattan L1 Diamond ONLY"
        },
        {
          "label": "C",
          "text": "Both capture identically"
        },
        {
          "label": "D",
          "text": "Neither captures diagonal coordinates"
        }
      ],
      "correct": "A",
      "explanation": "`L1 >= L2` always (`|Δx|+|Δy| >= sqrt(Δx^2+Δy^2)`), shrinking diamond neighborhoods along diagonals relative to circles of identical radius."
    }
  ],
  "labFileName": "density_based_neighborhood_lab.py",
  "teacherNote": "Never assume `N_ε(p)` always means raw unscaled Euclidean circles: match metric to space (`L2` circular scaled -> `L1` grid blocks -> `Cosine` text/embeddings -> `Haversine Radians` Earth GPS!), and always scale before indexing."
};

export default function Topic8() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
