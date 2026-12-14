import React from "react";
import KmeansTopicShell from "../../kmeans/KmeansTopicShell";
import labCode from "./topic5_files/choosing_the_number_of_clusters_k_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Choosing the number of clusters K",
  "badgeCategory": "Hyperparameter Selection • Business K, Silhouette & Gap Principles",
  "heroSummary": "Unlike supervised classification where target classes fix label counts automatically, K-Means requires the analyst to supply `K` upfront—balancing Domain Needs, the **Elbow Method (WCSS)**, **Silhouette Score maximization**, and stability across subsamples.",
  "kpis": [
    {
      "label": "Why Tricky?",
      "value": "K = N Gives Zero WCSS",
      "sub": "Pure WCSS always wants bigger K"
    },
    {
      "label": "Metric 1",
      "value": "Elbow Curve (WCSS)",
      "sub": "Diminishing returns knee"
    },
    {
      "label": "Metric 2",
      "value": "Peak Silhouette Score",
      "sub": "Balances cohesion & separation"
    },
    {
      "label": "Practical Guard",
      "value": "Domain Actionability",
      "sub": "Can teams execute K tiers?"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Choosing K Challenging in Unsupervised Learning?",
      "body": "Because no ground-truth `y` exists and Within-Cluster Sum of Squares (`WCSS`) decreases monotonically for every single increment `K = 1 -> 2 -> ... -> N` down to `0` at `K=N`, you CANNOT pick K purely by finding the lowest WCSS!"
    },
    {
      "heading": "Why Combine Multiple Heuristics Instead of Trusting One Chart?",
      "body": "Sometimes Elbow curves show smooth gentle bends rather than sharp corners! Combining **Elbow WCSS drop** + **Max Mean Silhouette (`> 0.5`)** + **Cluster Size Balance (no 2-point noisy shards)** + **Marketing/Operational Feasibility** yields rock-solid choices."
    },
    {
      "heading": "How Do Silhouette & Calinski-Harabasz Compare Against Pure Elbow WCSS?",
      "body": "While WCSS strictly shrinks forever, **Silhouette Score** explicitly rewards tight clusters AND wide separation—peaking cleanly at natural K (`then dropping sharply when K over-splits good clusters!`). **Gap Statistic** compares WCSS drop against uniform random noise."
    },
    {
      "heading": "When Should Business Operational Constraints Override Mathematical Metrics?",
      "body": "Even if mathematical Silhouette peaks slightly at `K = 7`, if a Kolkata coaching team only runs `3` track levels (`Foundation, Intermediate, Advanced`) or a bank mails `4` credit card tiers, setting `K = 3` or `4` matches executable business reality!"
    }
  ],
  "metaphors": [
    {
      "icon": "👕",
      "title": "Small / Medium / Large T-Shirt Sizes (`K = 3` vs `K = 500`)",
      "text": "Giving every person a custom tailored pattern (`K = N`) creates `0` fit error (`WCSS = 0`), yet ruins manufacturing scale! Manufacturing picks `S, M, L, XL` (`Elbow balance`)!"
    },
    {
      "icon": "📉",
      "title": "Diminishing Returns on Additional Pizza Slices",
      "text": "Going from 1 cluster to 2 drops error hugely (-155); going to 3 captures another natural continent (-94); adding 4th barely splits a neighborhood (-4)!"
    },
    {
      "icon": "🏆",
      "title": "Silhouette Peak Acts Like Peak Validation Score",
      "text": "Because over-splitting lowers neighbor separation `b(i)`, Silhouette acts like a true cross-validation bell peaking at true structure!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "K-Selection Method",
      "Behavior as K Grows",
      "How Optimal K Is Picked",
      "Strength / Caveat"
    ],
    "rows": [
      [
        "Elbow Method (WCSS)",
        "Strictly monotonic decreasing -> 0",
        "Visual `'knee'` where marginal drop flattens",
        "Simple classic; ambiguous if curve bends smoothly"
      ],
      [
        "Silhouette Score (`[-1, 1]`)",
        "Rises then drops when over-split",
        "Select `argmax_K Mean(Silhouette)` (`>= 0.5`)",
        "Clear peak! Note: `O(N²)` cost on huge datasets"
      ],
      [
        "Gap Statistic",
        "Compares `log(WCSS)` vs random null",
        "Largest gap above uniform random",
        "Statistically principled; heavier compute"
      ],
      [
        "Domain / Business Cap",
        "Fixed operational tier budget",
        "Max actionable segments (`e.g. 3–6`)",
        "Prevents un-executable 14-segment marketing decks"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Monotonic WCSS Trap",
      "definition": "Fact that `WCSS(K+1) <= WCSS(K)` always, making naive `argmin WCSS` useless (`chooses K=N`).",
      "relevance": "Core reason Elbow / Silhouette / Penalty criteria exist."
    },
    {
      "term": "Mean Silhouette Score",
      "definition": "Dataset average of `(b(i) - a(i)) / max(a(i), b(i))` evaluating both tightness & neighbor separation.",
      "relevance": "`silhouette_score(X_scaled, labels)` in sklearn."
    },
    {
      "term": "Calinski-Harabasz Index (VRC)",
      "definition": "Variance Ratio `(BCSS / (K-1)) / (WCSS / (N-K))` — fast `O(N·d)` alternative peaking cleanly at optimal K!",
      "relevance": "Far faster than `O(N²)` Silhouette on big N!"
    },
    {
      "term": "Gap Statistic (Tibshirani)",
      "definition": "Measures `E[log WCSS_random] - log WCSS_data` against simulated uniform box.",
      "relevance": "Can even detect `K = 1` (zero real clusters in pure noise!)—unlike plain Silhouette (`undefined at K=1`)."
    }
  ],
  "studioMode": "elbow",
  "formulas": [
    {
      "name": "Marginal WCSS Reduction ΔWCSS",
      "equation": "Δ(K) = WCSS(K − 1) − WCSS(K)",
      "notes": "At the Elbow `K*`, `Δ(K*)` stays large while `Δ(K* + 1)` plunges steeply!"
    },
    {
      "name": "Silhouette Coefficient",
      "equation": "s(i) = ( b(i) − a(i) ) / max( a(i), b(i) )",
      "notes": "Undefined for `K = 1` and `K = N` (`needs >= 2 clusters`)."
    },
    {
      "name": "Calinski-Harabasz Index",
      "equation": "CH(K) = [ BCSS / (K − 1) ] / [ WCSS / (N − K) ]",
      "notes": "Higher score indicates dense, well-separated clusters cleanly."
    },
    {
      "name": "Rule-of-Thumb Starting Bound (`Only Sanity Heuristic!`)",
      "equation": "K_max ≈ √(N / 2)   (e.g. N=200 ⇒ check K=2..10)",
      "notes": "Never blindly trust `√(N/2)` alone—merely sets search bounds cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce CRM",
      "title": "Resolving Smooth Elbow Using Silhouette + Size Check",
      "detail": "When WCSS bent mildly across `K=3..5`, plotting Silhouette (`K=3: 0.78`, `K=4: 0.59`, `K=5: 0.44`) plus checking minimum cluster size locked `K=3` unequivocally."
    },
    {
      "location": "Barrackpore Coaching Batches",
      "title": "Business Constraints Setting `K = 3` Tiers",
      "detail": "Even when `K=6` micro-clusters appeared, classroom staffing cleanly ran `K=3` batches (`Fast-Track, Core, Foundation`)."
    },
    {
      "location": "Jadavpur Uniform Random Test",
      "title": "Why Silhouette & Elbow Can't Spot `'No Clusters (`K=1`)'` Easily",
      "detail": "Feeding uniform random points STILL produced a gentle bent curve for `K=2..4` unless Gap Statistic (`Gap(1) > Gap(2)`) warned zero clusters existed!"
    },
    {
      "location": "Shyamnagar Fast Big-N Sweep",
      "title": "Using Calinski-Harabasz on `N = 80,000` Transactions",
      "detail": "Running full pairwise `O(N²)` Silhouette stalled laptop RAM; `calinski_harabasz_score` finished `K=2..10` in 0.4s cleanly."
    }
  ],
  "pitfalls": [
    "Choosing K simply by minimizing raw `kmeans.inertia_` (`always selects largest K tested!`).",
    "Picking a huge `K=9` solely because Silhouette nudged `+0.02`, creating tiny noisy 3-customer clusters nobody can market to.",
    "Skipping `K=1` uniform-noise possibility—K-Means ALWAYS cuts data into K groups even on uniform white noise!",
    "Running `silhouette_score` on `N = 200,000` rows without `sample_size=5000` (blowing up `O(N²)` RAM!)."
  ],
  "bestPractices": [
    "Sweep `K = 2 .. 10` evaluating **WCSS Elbow + Silhouette (`sample_size=5000` if huge N) + Calinski-Harabasz** together.",
    "Inspect **Silhouette Diagrams** per cluster: verify every cluster rises clearly above average dashed threshold without giant negative spikes!",
    "Check stability: confirm discovered centroids barely shift across subsampled bootstrap runs.",
    "Balance mathematical cluster tightness with clear business actionability."
  ],
  "hintPrompt": "Wait: why is `silhouette_score` impossible to compute at `K = 1`—and what trap happens if you run K-Means `K = 3` on pure uniform noise with zero natural clusters?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Sweeping `K=1..5` yields `WCSS = [260, 110, 20, 16, 13]` and Silhouette `(K=2..5) = [0.56, 0.78, 0.59, 0.44]`. Which `K` fits best?",
      "options": [
        {
          "label": "A",
          "text": "`K = 3` (massive `-90` WCSS drop ending at sharp elbow + peak Silhouette `0.78`!)"
        },
        {
          "label": "B",
          "text": "`K = 5` because WCSS `13` is lowest"
        },
        {
          "label": "C",
          "text": "`K = 1` because Silhouette is 0"
        },
        {
          "label": "D",
          "text": "`K = 2` arbitrarily"
        }
      ],
      "correct": "A",
      "explanation": "Beyond `K=3`, marginal WCSS drops collapse (`-4` then `-3`) while Silhouette drops steeply from `0.78` down to `0.59`!"
    },
    {
      "id": 2,
      "scenario": "Why does `silhouette_score(X, labels)` sometimes crash laptops on `N = 150,000` records while `calinski_harabasz_score` finishes instantly?",
      "options": [
        {
          "label": "A",
          "text": "`silhouette_score` evaluates `O(N²)` all-pairs distances unless `sample_size` is capped, whereas Calinski-Harabasz runs `O(N·d)` linearly!"
        },
        {
          "label": "B",
          "text": "Silhouette ignores centroids"
        },
        {
          "label": "C",
          "text": "Calinski uses K=1"
        },
        {
          "label": "D",
          "text": "Silhouette needs labels y"
        }
      ],
      "correct": "A",
      "explanation": "Pairwise `150k × 150k` matrices overflow RAM—pass `sample_size=5000` to `silhouette_score` on big N!"
    }
  ],
  "labFileName": "choosing_the_number_of_clusters_k_lab.py",
  "teacherNote": "Remind Swadeep: `WCSS` ALWAYS decreases when `K` increases, so NEVER pick lowest inertia blindly—watch where drops **flatten (Elbow)** AND where **Silhouette peaks**!"
};

const Topic5 = () => (
  <KmeansTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic5;
