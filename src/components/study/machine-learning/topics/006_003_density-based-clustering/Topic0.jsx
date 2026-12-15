import React from "react";
import DensityTopicShell from "../../density/DensityTopicShell";
import labCode from "./topic0_files/density_based_clustering_concept_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import { questions } from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Density-based clustering concept",
  "badgeCategory": "Foundations • High-Density Regions, Low-Density Valleys & Arbitrary Shapes",
  "heroSummary": "Density-based clustering redefines clusters geometrically as **continuous high-density regions separated cleanly by sparse low-density valleys**—discovering nested rings, curved crescents, and irregular shapes automatically without specifying K upfront or absorbing extreme outliers!",
  "kpis": [
    {
      "label": "Cluster Definition",
      "value": "Dense Island",
      "sub": "Separated by sparse sea"
    },
    {
      "label": "Shape Freedom",
      "value": "Arbitrary Shapes",
      "sub": "Rings, moons, ribbons"
    },
    {
      "label": "K Selection",
      "value": "Automatic K",
      "sub": "Emerges from (eps, MinPts)"
    },
    {
      "label": "Outlier Policy",
      "value": "Explicit Noise (-1)",
      "sub": "Never forced into clusters"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Does 'Density-Based' Mean Geometrically?",
      "body": "Instead of measuring proximity to fixed spherical averages (`K-Means centroids`), density-based clustering counts how densely packed neighbors sit within local neighborhoods (`balls of radius ε`), uniting overlapping crowded zones into unified clusters.",
      "bulletPoints": [
        "Contiguous dense regions merge regardless of global curve or concavity",
        "Sparse empty gaps naturally sever separate dense islands",
        "Lonely scattered points stay flagged safely as Noise (`label = -1`)"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Distance-to-Centroid (`K-Means`) Breaks on Irregular Real Geometry",
      "body": "K-Means partitions space strictly using **convex Voronoi bisectors**, slicing hollow rings, meandering rivers, or intertwined two-moons right down the middle—and letting one distant extreme anomaly drag centroids badly off-center!",
      "bulletPoints": [
        "Real GPS taxi routes, earthquake fault chains, & star filaments aren't round balls",
        "Unbounded anomaly points corrupt convex centroid means violently",
        "Users often cannot guess true cluster count `K` before visualizing complex shapes"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Local Crowding Connects Into Global Clusters",
      "body": "Scale dimensions cleanly via `StandardScaler` -> Count points inside every point's local ε-sphere (`|N_ε(p)|`) -> Identify densely crowded seeds (`>= MinPts`) -> Chain overlapping dense neighborhoods together (`Density-Reachability`), leaving thin outskirts as Noise!"
    },
    {
      "tag": "WHEN",
      "heading": "When Density-Based Clustering Shines vs Struggles",
      "body": "Excel whenever clusters carry **similar uniform density** along winding arbitrary manifolds (`GPS hotspots, image super-blobs, geospatial fraud rings`); struggles without adaptation when clusters possess vastly different densities (`tight inner core + diffuse outer halo -> use HDBSCAN/OPTICS`)."
    }
  ],
  "metaphors": [
    {
      "title": "Dense Mountain Islands Rising Above an Empty Ocean",
      "text": "Instead of drawing K giant circles across the globe, density clustering outlines every elevated land mass above sea-level `MinPts / ε`—naturally separating winding peninsulas (`clusters`) from lone rocks (`noise -1`)!"
    },
    {
      "title": "Crowd Chaining Through Busy Festival Streets",
      "text": "You can walk elbow-to-elbow (`step <= ε`) continuously along a winding mile-long parade route (`arbitrarily curved cluster`) while staying totally detached from isolated bystanders across the empty park."
    }
  ],
  "comparisonTable": {
    "title": "Centroid-Based vs Density-Based Clustering Paradigm",
    "headers": [
      "Dimension",
      "Centroid-Based (K-Means)",
      "Density-Based (DBSCAN)"
    ],
    "rows": [
      [
        "Geometric Assumption",
        "Convex spherical Voronoi blobs",
        "Arbitrary winding continuous shapes"
      ],
      [
        "Need `K` Upfront?",
        "Yes (`must pass K manually`)",
        "No (`emerges dynamically from data density!`)"
      ],
      [
        "Outlier Handling",
        "Forces EVERY outlier into nearest cluster",
        "Explicitly isolates outliers as **`Noise = -1`**"
      ],
      [
        "Main Tuning Inputs",
        "`K` + Initialization (`k-means++`)",
        "Radius **`ε` (eps)** & threshold **`MinPts`**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Density Threshold (`MinPts / V_ε`)",
      "definition": "Minimum concentration of points inside an `ε`-radius hyperball distinguishing genuine signal clusters from sparse background noise.",
      "relevance": "Defines sea-level cutoff separating islands."
    },
    {
      "term": "Non-Convex Cluster",
      "definition": "Shape (`C-shape, crescent, donut ring`) whose midpoint between two members falls outside the cluster itself.",
      "relevance": "Captured effortlessly by density chaining, impossible for K-Means."
    },
    {
      "term": "Voronoi Partition",
      "definition": "Straight hyperplane division created by nearest-centroid Euclidean clustering (`forces convex shapes strictly`).",
      "relevance": "Explains why K-Means breaks crescents."
    },
    {
      "term": "Scale Sensitivity",
      "definition": "Metric dependence on feature ranges before computing spherical radius `ε` (`unscaled ₹ vs Age distorts ε balls!`).",
      "relevance": "Always standardize features before `ε` checks."
    }
  ],
  "studioMode": "geometry",
  "formulas": [
    {
      "name": "Local Neighborhood Density Condition",
      "equation": "Density(p) >= threshold   <==>   | { q in D : dist(p, q) <= eps } | >= MinPts",
      "note": "Self-inclusive count of points sitting within Euclidean/metric distance ε of p."
    },
    {
      "name": "Implicit Spherical Density Estimate",
      "equation": "rho_hat(p) = |N_eps(p)| / Volume(Ball_d(eps))",
      "note": "Fixed ε holds Volume constant in d dimensions, making raw neighbor count proportional to local density!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Urban Geospatial Pickup Hotspots",
      "title": "Tracing Winding Riverfront & Highway Taxi Demand Chains",
      "detail": "GPS coordinates traced elongated non-convex avenues rather than circular zones; density clustering followed street curvature accurately.",
      "outcome": "Filtered isolated rural ping glitches cleanly as `-1 Noise`."
    },
    {
      "domain": "Concentric Two-Moons Sensor Calibration",
      "title": "Rescuing Interlocked Semi-Circular Signal Bands From Centroid Slicing",
      "detail": "Standard K=2 sliced both moons diagonally across midpoint gap (`50% error`), whereas local density chaining recovered both crescents 100% cleanly.",
      "outcome": "Automated ring discovery with zero manual `K` tuning."
    }
  ],
  "pitfalls": [
    "Feeding unscaled mixed columns (`Income ₹1,00,000` vs `Orders 5`) straight into spherical `ε` balls.",
    "Assuming density-based algorithms automatically handle two clusters with `10x` different densities (`fixed ε fails`).",
    "Forgetting that high dimensions (`d > 30`) dilute Euclidean volume exponentially (`curse of dimensionality`)."
  ],
  "bestPractices": [
    "Always wrap **`StandardScaler`** ahead of distance-based density clustering.",
    "Inspect sorted k-distance curves before picking `ε`.",
    "Verify Noise `-1` points meaningfully represent rare anomalies rather than losing an entire sparse cluster!"
  ],
  "hintPrompt": "Drag the **`ε` Radius Slider** (`0.9 .. 3.0`) and click **`MinPts = 2..5`** inside the Live Density Geometry Studio below—watch Core (green), Border (amber), and Noise (red) flip in real time!",
  "diagnosticQuestions": [
    {
      "id": "db0_d1",
      "scenario": "Why can density-based clustering cleanly separate concentric `ring + center dot` shapes (`K-Means splits the outer ring into pieces!`)?",
      "options": [
        {
          "label": "A",
          "text": "It chains overlapping local dense neighborhoods around curves instead of drawing straight Voronoi bisectors to mean centroids"
        },
        {
          "label": "B",
          "text": "Because it runs OLS regression inside rings"
        },
        {
          "label": "C",
          "text": "Because K-Means only supports integer coordinates"
        },
        {
          "label": "D",
          "text": "Because rings have identical centroids (`so density chaining follows circumference gaps cleanly!`)"
        }
      ],
      "correct": "A",
      "explanation": "Chaining adjacent crowded neighborhoods follows arbitrary curved manifolds across sparse separation valleys."
    },
    {
      "id": "db0_d2",
      "scenario": "What happens immediately to a `10x` far-away corrupted GPS point inside **K-Means** vs **Density-Based Clustering**?",
      "options": [
        {
          "label": "A",
          "text": "K-Means assigns it to a cluster and drags that cluster's mean centroid outward; Density clustering isolates it cleanly as `-1 Noise`"
        },
        {
          "label": "B",
          "text": "K-Means flags outliers `-1` automatically; Density crashes"
        },
        {
          "label": "C",
          "text": "Both force outliers inside Cluster 0"
        },
        {
          "label": "D",
          "text": "Density deletes the row from disk"
        }
      ],
      "correct": "A",
      "explanation": "Density clustering refuses assigning points outside dense neighborhoods, isolating extreme noise explicitly."
    }
  ],
  "labFileName": "density_based_clustering_concept_lab.py",
  "teacherNote": "Think geometrically: K-Means builds fences around centers (`convex`), whereas Density Clustering connects crowded stepping stones (`arbitrary shapes + natural outlier rejection`)."
};

export default function Topic0() {
  return (
    <DensityTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
