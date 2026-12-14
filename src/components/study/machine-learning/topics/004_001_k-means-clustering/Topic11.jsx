import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic11_files/elbow_method_basic_idea_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Elbow method (basic idea)",
  "badgeCategory": "Diagnostic Heuristic • Diminishing Returns Knee Detection",
  "heroSummary": "The Elbow Method sweeps `K = 1, 2, ..., K_max` and plots **WCSS (Inertia)** on the Y-axis against cluster count `K` on the X-axis—looking for the sharp `'elbow'` bend where rapid WCSS drops suddenly flatten into tiny diminishing returns.",
  "kpis": [
    {
      "label": "Plot Axes",
      "value": "Y = WCSS vs X = K",
      "sub": "Sweeping K = 1..10"
    },
    {
      "label": "Selection Rule",
      "value": "Sharp Bend ('Knee')",
      "sub": "Before drop flattens"
    },
    {
      "label": "Before Elbow",
      "value": "Massive WCSS Drops",
      "sub": "Merging distinct groups"
    },
    {
      "label": "After Elbow",
      "value": "Tiny Flat Marginal Gain",
      "sub": "Over-splitting real groups"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Elbow Method?",
      "body": "The Elbow Method fits K-Means across successive integer values `K = 1, 2, ..., 10` (with consistent `StandardScaler` + `k-means++`), plots `inertia_` against `K`, and identifies the inflection point resembling a bent human arm—selecting that `K*` at the elbow bend!"
    },
    {
      "heading": "Why Does an Elbow Bend Form Naturally Around True Cluster Count?",
      "body": "While `K < K_true`, each extra centroid rescues a whole distinct cluster, collapsing inertia steeply (`e.g. -155, -94`). Once `K` matches `K_true`, all real clusters already possess their own centers—so `K_true + 1` merely chops an intact cohesive blob in half for tiny savings (`-4`, `-3`)!"
    },
    {
      "heading": "How Do We Strengthen Ambiguous or Blurry Elbow Curves?",
      "body": "1) Normalize/compute **Marginal Drop Rate** `Δ(K) = WCSS(K-1) - WCSS(K)` and **Drop Ratio** numerically. 2) Plot **Mean Silhouette Score** right beside the Elbow curve (`Elbow spots knee; Silhouette shows clear max peak!`). 3) Check Gap Statistic / Domain feasibility."
    },
    {
      "heading": "When Is the Elbow Method Unclear Alone?",
      "body": "On real-world overlapping customer datasets without isolated toy blobs, Elbow plots resemble smooth bowling curves rather than crisp 90-degree corners—always cross-check Silhouette (`K>=2`), Davies-Bouldin (`lower better`), and business segment actionability!"
    }
  ],
  "metaphors": [
    {
      "icon": "💪",
      "title": "Shoulder -> Sharp Elbow -> Flat Forearm",
      "text": "Plunge sharply down the upper arm (`K=1 -> 2 -> 3`), hit the **Elbow joint at `K=3`**, then glide gently along the flat forearm (`K=4 -> 5 -> 6`)!"
    },
    {
      "icon": "💡",
      "title": "Adding Streetlamps Until Dark Corners Vanish",
      "text": "Light #1 and #2 eliminate whole dark intersections cleanly; Lamp #4 sits right beside Lamp #3 barely cutting shadow anymore!"
    },
    {
      "icon": "🔎",
      "title": "Pair Your Elbow Plot With a Silhouette Twin!",
      "text": "When the elbow angle feels slightly fuzzy (`K=3` vs `K=4`), Silhouette peaks sharply like a lighthouse pointing to the tighter separation!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "K Tested",
      "WCSS (Inertia)",
      "Marginal Drop Δ = WCSS(K-1) − WCSS(K)",
      "Interpretation"
    ],
    "rows": [
      [
        "K = 1",
        "268.4",
        "—",
        "Unsegmented single global cloud"
      ],
      [
        "K = 2",
        "112.6",
        "−155.8 (Huge!)",
        "Splits coarse halves cleanly"
      ],
      [
        "K = 3 ★",
        "18.4",
        "−94.2 (Massive! Still true gain)",
        "SHARP ELBOW: Captures 93.1% variance cleanly!"
      ],
      [
        "K = 4",
        "14.1",
        "−4.3 (Tiny drop! 22× smaller)",
        "Over-splits intact Cluster -> stop at K=3!"
      ],
      [
        "K = 5",
        "10.8",
        "−3.3 (Tiny noise gain)",
        "Unnecessary fragmentation"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Elbow / Knee Point",
      "definition": "Optimal `K*` at maximum curvature where steep WCSS gains flatten abruptly into slow linear decline.",
      "relevance": "Primary visual balance between underfitting and overfitting K."
    },
    {
      "term": "Second-Difference Curvature (`Δ²WCSS`)",
      "definition": "`[WCSS(K-1) - WCSS(K)] - [WCSS(K) - WCSS(K+1)]` quantifying mathematical bend strength at `K`.",
      "relevance": "Algorithmic peak check (`Kneedle` heuristic) automating visual Elbow detection!"
    },
    {
      "term": "Over-Segmentation",
      "definition": "Selecting `K > K_elbow` past the knee—buying minuscule variance drop at heavy interpretability & maintenance cost.",
      "relevance": "Marketing equivalent of overfitting."
    },
    {
      "term": "Complementary Dual-Audit",
      "definition": "Inspecting Elbow (`inertia_`) + Peak `silhouette_score` side-by-side.",
      "relevance": "Eliminates subjective eye-ball uncertainty cleanly."
    }
  ],
  "studioMode": "elbow",
  "formulas": [
    {
      "name": "First-Difference Marginal Drop",
      "equation": "Δ_1(K) = WCSS(K − 1) − WCSS(K) > 0",
      "notes": "Look for dramatic collapse between `Δ_1(K*)` (`94.2`) and `Δ_1(K* + 1)` (`4.3`)."
    },
    {
      "name": "Discrete Curvature / Bend Strength",
      "equation": "Bend(K) = Δ_1(K) − Δ_1(K + 1) = WCSS(K − 1) − 2·WCSS(K) + WCSS(K + 1)",
      "notes": "Evaluated in our table at K=3: `94.2 − 4.3 = +89.9` (`largest positive corner!`). Wait check K=2: `155.8 - 94.2 = 61.6 < 89.9`!"
    },
    {
      "name": "Normalized Elbow Scale Invariant",
      "equation": "Plot  WCSS(K) / WCSS(1)  =  1 − % Variance Explained",
      "notes": "Starting Y-axis at normalized `1.00` makes `K=3` drop (`0.42 -> 0.068 -> 0.052`) crystal clear visually!"
    },
    {
      "name": "Elbow Loop Pattern (Python)",
      "equation": "inertias = [KMeans(k, n_init=10, random_state=42).fit(X_s).inertia_ for k in range(1, 11)]",
      "notes": "Always start loop cleanly at `k=1` (even though Silhouette starts at `k=2`)."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Segmentation",
      "title": "Second-Difference Curvature Confirmed `K = 3` Over `K = 2`!",
      "detail": "Wait—notice in our table `K=2` dropped `-155.8` and `K=3` dropped `-94.2`: comparing `Bend(2)=61.6` vs **`Bend(3)=89.9` + Peak Silhouette `0.78`** confirmed `K = 3` unequivocally!"
    },
    {
      "location": "Barrackpore Coaching Cohort",
      "title": "Truncated Y-Axis Axis Trick Avoided",
      "detail": "Cropping Y-axis strictly between `10` and `25` exaggerated small drops at `K=5`; starting Y-axis cleanly from `0` revealed true flatness past `K=3`!"
    },
    {
      "location": "Jadavpur Overlapping Sensor Streams",
      "title": "Blurry Curve Resolved by Silhouette + Business Tiers",
      "detail": "When WCSS bent softly without sharp edge, Silhouette peaked crisply at `K = 4` (`0.61`) matching 4 factory wear modes cleanly."
    },
    {
      "location": "Ichapur Retail Uniform Trap",
      "title": "Testing `K=1..6` on Pure Uniform Box Data",
      "detail": "Smooth convex bend looked slightly elbow-like at `K=2`, reminding analysts to verify Silhouette (`<0.30` poor!) before claiming real segments."
    }
  ],
  "pitfalls": [
    "Plotting Y-axis cropped without `0` baseline—visually distorting minor `K=5 -> 6` fluctuations into fake elbows!",
    "Starting Elbow plots at `K = 2` and missing the critical `K = 1 -> 2` jump context.",
    "Picking `K` purely by eyeing an ambiguous bend without backing it up with Silhouette Score or cluster counts.",
    "Running `KMeans` with `n_init=1` inside the Elbow loop—random bad seeds make the WCSS curve wiggle upward jaggedly (`non-monotonic glitch!`)!"
  ],
  "bestPractices": [
    "Keep **`init='k-means++', n_init=10, random_state=42`** constant across every `K` inside your Elbow sweep so the curve decreases smoothly!",
    "Start Y-axis cleanly from `0` (or plot normalized `WCSS(K)/WCSS(1)` from `0%` to `100%`).",
    "Pair **Elbow Plot** side-by-side with **Mean Silhouette Plot** (`K=2..10`).",
    "Check discrete curvature `Bend(K) = Δ(K) − Δ(K+1)` alongside domain actionability."
  ],
  "hintPrompt": "Why can an Elbow curve plotted in Python accidentally show a weird jagged **UPWARD** bump (`WCSS(4) > WCSS(3)`) if someone sets `n_init=1` and `init='random'`?!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Across `K = 1..5`, standardized inertia values read `[268.4, 112.6, 18.4, 14.1, 10.8]`. Where is the clearest Elbow point `K*`?",
      "options": [
        {
          "label": "A",
          "text": "`K = 3` (marginal drop shrinks dramatically from `-94.2` to just `-4.3` immediately after `K=3`!)"
        },
        {
          "label": "B",
          "text": "`K = 5` (smallest inertia)"
        },
        {
          "label": "C",
          "text": "`K = 1` (highest inertia)"
        },
        {
          "label": "D",
          "text": "`K = 4`"
        }
      ],
      "correct": "A",
      "explanation": "Maximum curvature `Bend(3) = 94.2 - 4.3 = 89.9` occurs cleanly at `K = 3`!"
    },
    {
      "id": 2,
      "scenario": "A student sees `WCSS(4) = 52.0 > WCSS(3) = 49.0` while sweeping K! What bug explains an upward WCSS jump as `K` increased?",
      "options": [
        {
          "label": "A",
          "text": "`n_init=1` allowed `K=4` to fall into an unlucky random local minimum trap worse than `K=3`'s run!"
        },
        {
          "label": "B",
          "text": "Mathematically global minimum WCSS(4) can exceed WCSS(3)"
        },
        {
          "label": "C",
          "text": "StandardScaler flipped signs"
        },
        {
          "label": "D",
          "text": "Silhouette score interfered"
        }
      ],
      "correct": "A",
      "explanation": "True optimal WCSS NEVER rises as K grows; using `n_init >= 10` with `k-means++` eliminates jagged local-trap spikes!"
    }
  ],
  "labFileName": "elbow_method_basic_idea_lab.py",
  "teacherNote": "Alert Mahima and Debangshu to the sneaky **Outlier Elbow Trap**: ONE billionaire typo in `Salary` forces `K=2` to isolate that single typo -> making `K=2` look like an artificial giant Elbow while hiding the 3 real segments inside regular customers!"
};

const Topic11 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic11;
