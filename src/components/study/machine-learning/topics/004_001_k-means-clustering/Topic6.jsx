import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic6_files/centroid_initialization_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Centroid initialization",
  "badgeCategory": "Seed Placement • Random Initialization Trap vs K-Means++ (`D²`) Sampling",
  "heroSummary": "Initial centroid positions strongly dictate both convergence speed AND which local minimum Lloyd's algorithm lands in! Naive random restarts can spawn two competing seeds inside one dense cluster while merging distant groups—solved cleanly by **K-Means++ (`D²` probability weighting)** + `n_init` restarts.",
  "kpis": [
    {
      "label": "Naive Hazard",
      "value": "Local Minima & Empty",
      "sub": "2 seeds trap inside 1 blob"
    },
    {
      "label": "Gold Standard",
      "value": "K-Means++ (`D²` Weight)",
      "sub": "Proportional to distance²"
    },
    {
      "label": "Safety Net",
      "value": "n_init = 10 Restarts",
      "sub": "Picks lowest final inertia"
    },
    {
      "label": "Sklearn Default",
      "value": "init='k-means++'",
      "sub": "Arthur & Vassilvitskii 2007"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Centroid Initialization Problem?",
      "body": "Because Lloyd's algorithm guarantees ONLY monotonic convergence to a local minimum, starting two random seeds right next to each other inside one dense cluster while ignoring a faraway cluster permanently locks K-Means into a terrible asymmetric split (`huge WCSS`)."
    },
    {
      "heading": "Why Not Pick Farthest Deterministic Corners Every Time (`Maximin`)?",
      "body": "Picking strictly deterministic farthest points sounds clever until ONE extreme noisy outlier at `(999, 999)` hijacks Seed #2 immediately! **K-Means++ (`D²` probabilistic weighting)** balances spreading seeds far apart while resisting rare lone outliers statistically."
    },
    {
      "heading": "How Does K-Means++ Execute Seed Selection Step-by-Step?",
      "body": "1) Pick first centroid `μ_1` uniformly at random from data points. 2) For every remaining point `x_i`, compute squared distance `D(x_i)²` to its *nearest* already-chosen centroid. 3) Sample next centroid randomly with probability **`P(x_i) = D(x_i)² / Σ D(x_j)²`**—strongly favoring uncovered distant dense clusters! 4) Repeat until K seeds are picked."
    },
    {
      "heading": "When Should `n_init` and `random_state` Always Be Checked?",
      "body": "Keep `n_init` >= 10 (or `'auto'` matching sklearn 1.4+) alongside fixed `random_state=42` so production deployments remain deterministic and avoid unlucky random #1 seeds."
    }
  ],
  "metaphors": [
    {
      "icon": "🚒",
      "title": "Don't Park Two Fire Trucks on the Same Street!",
      "text": "If North Kolkata already has Truck #1, K-Means++ heavily weighs probability `D²` toward unserved South Kolkata (`Behala / Jadavpur`) when picking Truck #2—spreading coverage naturally!"
    },
    {
      "icon": "🎲",
      "title": "Random Dart (`Forgy`) vs Weighted Dart (`K-Means++`)",
      "text": "Random darts occasionally cluster two pins in one balloon leaving another balloon untouched. `D²`-weighting makes landing inside an uncovered big balloon overwhelmingly probable!"
    },
    {
      "icon": "🔁",
      "title": "Best of 10 Races (`n_init = 10`)",
      "text": "Running 10 fast K-Means++ starts and keeping strictly the winner with lowest final `inertia_` eliminates bad local valleys completely!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Initialization Strategy",
      "How Seeds Are Chosen",
      "Pros",
      "Cons / Risks"
    ],
    "rows": [
      [
        "Forgy (Random Sample)",
        "Pick K random points uniformly from X",
        "Zero setup compute `O(K)`",
        "Frequent local traps (`2 seeds in 1 blob`)"
      ],
      [
        "Random Partition",
        "Assign random IDs `0..K-1`, take means",
        "Initializes near global center",
        "All K means clump tightly in center overlap!"
      ],
      [
        "Deterministic Farthest (`Maximin`)",
        "Always pick exact max `D(x_i)`",
        "Zero randomness",
        "Extreme lone outlier becomes Centroid #2!"
      ],
      [
        "K-Means++ (Sklearn Default)",
        "Sample next seed proportional to `D(x_i)²`",
        "Spreads seeds cleanly; `O(log K)` provable approx bound!",
        "Slight `O(K·N·d)` extra init pass"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Forgy Initialization",
      "definition": "Uniformly choosing K existing dataset rows as starting centroids.",
      "relevance": "Fast baseline equivalent to `init='random'`."
    },
    {
      "term": "Random Partition",
      "definition": "Assigning random cluster labels first, causing all K means to collapse near overall center.",
      "relevance": "Often converges slower than Forgy."
    },
    {
      "term": "`D²` Sampling (`K-Means++`)",
      "definition": "Sampling next centroid with probability `D_nearest(x)² / Σ D_nearest²`.",
      "relevance": "Proven expected `O(log K)` optimality approximation guarantee!"
    },
    {
      "term": "`n_init` Restarts",
      "definition": "Number of independent seed initializations run before returning minimum `inertia_` model.",
      "relevance": "Safeguards deterministic reproducibility alongside `random_state`."
    }
  ],
  "studioMode": "stepper",
  "formulas": [
    {
      "name": "K-Means++ Sampling Probability",
      "equation": "P(select x_i as next seed) = D(x_i)² / Σ_{j=1..N} D(x_j)²",
      "notes": "Where `D(x_i) = min_{c ∈ chosen} || x_i − c ||` is distance to closest existing seed."
    },
    {
      "name": "Provable Approximation Guarantee",
      "equation": "E[ WCSS(K-Means++) ]  ≤  8 · (ln K + 2) · WCSS_optimal",
      "notes": "Unlike completely unbounded arbitrary random initialization errors!"
    },
    {
      "name": "Relative Selection Odds Contrast",
      "equation": "Dense Far Blob (50 pts at d=10): Weight = 50 × 100 = 5,000  vs  1 Outlier at d=20: Weight = 1 × 400 = 400",
      "notes": "Explains beautifully why 50 dense cluster points beat 1 lone outlier `5000 : 400` in probability!"
    },
    {
      "name": "Init Complexity",
      "equation": "K-Means++ Setup = O(K · N · d)   (≈ 1 extra iteration cost!)",
      "notes": "Pays for itself immediately by needing far fewer Lloyd iterations."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore 3-Blob Benchmark",
      "title": "Random `Bad Init` Trapping `WCSS = 78` vs Optimal `18`",
      "detail": "Putting two seeds at `(1.5, 2.0)` & `(2.0, 2.6)` split Cluster 1 artificially while forcing Upper-Right & Lower-Right clusters into one merged mess (`4× worse inertia`!)."
    },
    {
      "location": "Kolkata Student Outliers Lab",
      "title": "Why Probabilistic `D²` Beats Deterministic Farthest",
      "detail": "With `50` unserved students at `d=10` and `1` typo outlier at `d=25`, total weight `50×100 = 5000` still picked inside the true cluster 89% of runs!"
    },
    {
      "location": "Jadavpur Reproducibility Bug",
      "title": "Missing `random_state` Flipped Cluster IDs Daily",
      "detail": "Without fixing `random_state=42`, nightly dashboard batches swapped `'VIP'` from Cluster `0` to `2` every midnight!"
    },
    {
      "location": "Shyamnagar Warm-Start Upgrade",
      "title": "Passing Monthly Prior Centroids via `init=prev_centers`",
      "detail": "Passing exact `(K, d)` NumPy array cleanly initialized next month's segments in just 2 fast update steps (`n_init=1`)."
    }
  ],
  "pitfalls": [
    "Using `init='random', n_init=1` in experiments—nearly 30–40% of runs trap into sub-optimal splits when K >= 4!",
    "Thinking K-Means++ guarantees ZERO bad runs with `n_init=1` (it is STILL randomized if seed #1 lands poorly -> keep `n_init=10` or `'auto'`!).",
    "Forgetting `random_state=42`, making lab results irreproducible across notebook runs.",
    "Passing unscaled columns into K-Means++ (giant-scale feature distance² still dominates `D²` sampling!)."
  ],
  "bestPractices": [
    "Keep default **`init='k-means++'`** paired with `n_init=10` (or `'auto'`) and `random_state=42`.",
    "Pass explicit `(K, d)` NumPy matrix directly to `init=` when warming up streaming monthly cohorts or verifying exact textbook assignments.",
    "Inspect `km.inertia_` across multiple seeds to confirm true stability.",
    "Understand why `50 dense points × d²` outvotes lone noise spikes inside K-Means++!"
  ],
  "hintPrompt": "Wait: if `1 lone noisy outlier` sits at distance `20` (`D² = 400`) while `100 genuine points` sit in an unvisited cluster at distance `8` (`D² = 64`), why does `K-Means++` STILL strongly pick from the genuine cluster rather than the outlier?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You already picked Seed #1 `μ_1 = (0, 0)`. Remaining candidates are Point A at distance `2` and Point B at distance `6`. Under `K-Means++`, what ratio compares B's chance of selection to A's?",
      "options": [
        {
          "label": "A",
          "text": "9 : 1 (`6² / 2² = 36 / 4 = 9×` more likely than A!)"
        },
        {
          "label": "B",
          "text": "3 : 1 (`6 / 2`)"
        },
        {
          "label": "C",
          "text": "Equal 1 : 1 probability"
        },
        {
          "label": "D",
          "text": "Point B has 100% deterministic certainty"
        }
      ],
      "correct": "A",
      "explanation": "K-Means++ samples proportionally to **squared** distance `D(x)²`: `36 / 4 = 9×`!"
    },
    {
      "id": 2,
      "scenario": "How does `Random Partition` initialization behave compared to `K-Means++`?",
      "options": [
        {
          "label": "A",
          "text": "Randomly assigns labels `0..K-1` and averages, clumping ALL K starting centroids near the dataset center overlap!"
        },
        {
          "label": "B",
          "text": "Spreads seeds probabilistically via `D²`"
        },
        {
          "label": "C",
          "text": "Eliminates need for Assign step"
        },
        {
          "label": "D",
          "text": "Sorts points alphabetically"
        }
      ],
      "correct": "A",
      "explanation": "Averaging random subsamples converges toward global mean `(μ_all)` by Law of Large Numbers!"
    }
  ],
  "labFileName": "centroid_initialization_lab.py",
  "teacherNote": "Write the `100 : 1` vs `10,000 : 1` `D²` ratio cleanly on the board for Sachin and Mahima—that single calculation shows immediately why **K-Means++** finds uncovered clusters cleanly in step 1!"
};

const Topic6 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic6;
