import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic3_files/relevance_vectors_vs_sv_location_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const topicData = {
  "topicIndex": 3,
  "title": "Relevance vectors",
  "badgeCategory": "Prototypes • Surviving Basis Exemplars (w_i != 0)",
  "heroSummary": "**Relevance Vectors (`RVs`)** are the tiny handful of training inputs whose basis functions survive Bayesian ARD pruning (`finite alpha_i, w_i != 0`)—functioning geometrically as **prototypical cluster exemplars** deep inside data clouds rather than fragile boundary fence points!",
  "kpis": [
    {
      "label": "Retention Criterion",
      "value": "alpha_i < infinity",
      "sub": "q_i^2 > s_i in Marginal Evidence"
    },
    {
      "label": "Typical Sparsity",
      "value": "2% – 10% of N",
      "sub": "Often 5x–15x fewer than SVM SVs"
    },
    {
      "label": "Geometric Location",
      "value": "Cluster Prototypes",
      "sub": "Core exemplars, NOT border dots!"
    },
    {
      "label": "Runtime Benefit",
      "value": "Ultra-Fast Predict",
      "sub": "O(#RV * P) scales cleanly on edge"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Which Samples Survive as Relevance Vectors — and Why So Few?",
      "body": "Start with one kernel basis centered on each of `N` training dots (`K(., x_1), ..., K(., x_N)`). As Bayesian Evidence prunes duplicate and borderline noise bases cleanly (`alpha_i -> infinity`), strictly a minimal core of **Relevance Vectors** remains active—encoding maximum descriptive coverage across the space!",
      "bulletPoints": [
        "Mathematically, sample `i` is a **Relevance Vector** iff its converged `alpha_i` stays finite (`and weight mu_i != 0`).",
        "Unlike SVM's `0 < alpha_i <= C` boundary slackers, overlapping noisy points on opposing class edges carry near-redundant kernels -> **pruned out first!**",
        "Each surviving RV acts like a high-information **representative prototype** anchoring surrounding predictions."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Prototypical RVs Stay Sparse Even on Messy Overlapping Datasets",
      "body": "Look at what destroys **SVM sparsity** on overlapping classes: EVERY single point falling inside the margin (`y_i f_i < 1`) becomes a boxed Support Vector (`alpha_i = C`)! If 30% of data overlaps noisily, SVM balloons linearly to **`0.30 * N` SVs**. **RVM** needs zero margin-fence guards—merely **one clean smooth Gaussian prototype** suffices for each local pocket!",
      "bulletPoints": [
        "Adding 1,000 extra duplicate or slightly noisy cluster observations leaves **# RVs nearly flat (`~constant`)**!",
        "Slashes runtime dot products `Σ w_i K(x_i, x*)` by `5x–15x` cleanly over RBF SVM.",
        "Gives clean clinical/business **case-based interpretability** (`Here are the 5 prototypical patients governing this model!`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Inspecting, Interpreting & Comparing Active RVs Against SVs",
      "body": "Always inspect both **count (`#RVs / N`)** AND **spatial distribution** when validating RVM models: plot training scatters highlighting **SVM Support Vectors (`clustering tightly along boundary trench`)** directly beside **RVM Relevance Vectors (`anchored symmetrically at cluster hearts!`)**.",
      "bulletPoints": [
        "Weight magnitude `|mu_i|` scales importance of prototype `i` (`sign shows class tilt +1 / -1 in classification`).",
        "Watch out: if `gamma` (`kernel width`) is tuned way too narrow (`tiny width`), even RVM must retain many local needles to cover smooth space!",
        "Check sensitivity across 2–3 random seeds (`non-convexity can swap nearly equivalent neighbor prototypes`)."
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Leveraging Extreme RV Compression in Production Systems",
      "body": "Deploy RV compression whenever **inference memory, latency, or energy (`mobile sensors, IoT wearables, real-time FPGA scoring`)** restricts storing hundreds of kernel prototypes (`or when human domain experts want prototypical anchors rather than confusing ambiguous edge errors!`).",
      "bulletPoints": [
        "Edge microcontrollers (`< 64 KB RAM`): storing 8 RVs instead of 150 SVs makes deployment possible!",
        "Medical / financial explanations: clinicians relate easily to clear representative prototypes rather than mislabeled border cases.",
        "Notice: non-RVs (`w_i = 0`) can still affect posterior covariance subtly if left inside `Phi` unless pruned completely before saving weights!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Encyclopedia Exemplars (`RVs`) vs. Border Disputes (`SVs`)",
      "text": "Ask a botanist (`RVM`) to explain 500 roses & daisies—they pick **4 textbook specimen photos** (`Relevance Vectors`) right from the center of each flower cluster! Ask a border lawyer (`SVM`)—they compile **80 ambiguous hybrids (`Support Vectors`)** hovering squarely over the fence!"
    },
    {
      "title": "Wi-Fi Router Placement (`Minimum Towers Covering Whole Floor`)",
      "text": "Instead of crowding routers along dividing walls (`SVM`), **Evidence Optimization** places strictly **3 high-power antennas (`RVs`)** centered cleanly across open rooms to illuminate the whole floorplan seamlessly!"
    }
  ],
  "comparisonTable": {
    "title": "Structural Contrast: Relevance Vectors (`RVM`) vs. Support Vectors (`SVM`)",
    "headers": [
      "Attribute",
      "Relevance Vectors (RVM)",
      "Support Vectors (SVM)"
    ],
    "rows": [
      [
        "Typical Geometry",
        "**Cluster Cores / Prototypes** (`away from boundary`)",
        "**Borderline Gutter Anchors & Slack Violators**"
      ],
      [
        "Count Scaling vs `N`",
        "**Near Constant (`O(intrinsic curves)`)**",
        "**Grows Linearly (`O(overlap_frac * N)`)**"
      ],
      [
        "Noisy Margin Outliers?",
        "**Mostly Pruned (`alpha -> inf`)!**",
        "**Promoted to Active SVs (`alpha = C`)!**"
      ],
      [
        "Typical Percentage Kept",
        "**~2% – 10%**",
        "~15% – 45%+ (worse with class overlap)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Relevance Vectors (RVs)",
      "definition": "Non-pruned training inputs (`alpha_i < infinity, w_i != 0`) surviving Bayesian ARD selection.",
      "relevance": "Minimal basis spanning learned target surface."
    },
    {
      "term": "Prototypical Exemplars",
      "definition": "Representative interior data centroids whose kernel bells smoothly paint an entire neighborhood.",
      "relevance": "Intuitive physical meaning of RVs."
    },
    {
      "term": "Support Vector Linear Growth",
      "definition": "Empirical scaling (`#SV proportional to N * Bayes_Error`) bloating SVM test time on large noisy datasets.",
      "relevance": "Key scaling weakness solved by RVM!"
    },
    {
      "term": "Compression Ratio (`#SV / #RV`)",
      "definition": "Ratio comparing stored SVM vs RVM runtime bases on matching accuracy (`often 5x–15x`).",
      "relevance": "Measures inference speedup cleanly."
    },
    {
      "term": "Pruned Vector (`alpha -> inf`)",
      "definition": "Discarded candidate sample whose kernel contributes zero weight (`removed permanently at test time`).",
      "relevance": "Saves storage & flops."
    },
    {
      "term": "Prototype Swapping",
      "definition": "Multiple nearly indistinguishable center neighbors exchanging RV selection across EM restarts due to non-convexity.",
      "relevance": "Predictions stay consistent despite non-unique IDs."
    }
  ],
  "studioMode": "ard",
  "formulas": [
    {
      "name": "Sparse Inference Using Retained Relevance Vectors Only (`M << N`)",
      "equation": "f_RVM(x*) = sum_{i in RV} mu_i * K(x*, x_i) + mu_0   (where RV = { i : alpha_i < inf })",
      "note": "Test prediction touches ONLY `|RV|` centers (`ignoring 90–98% of training set cleanly!`)."
    },
    {
      "name": "Asymptotic Scaling Difference (`Noisy 20% Bayes Overlap`)",
      "equation": "SVM: #SV >= 2 * Bayes_Error * N   (linear blowup!)     vs.     RVM: #RV ≈ Constant(complexity)",
      "note": "Steinwart (2003) proved SVM SV fraction is lower-bounded by **twice Bayes Risk**, forcing linear SV explosion on overlapping noise!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Steinwart Lower-Bound Confirmation (`20% Overlapping Clusters`)",
      "title": "Watching `#SV` Climb `40 -> 400` While `#RV` Stays Flat at `~5`!",
      "detail": "Doubling & 10x-ing sample size (`N = 100 -> 1,000`) on overlapping 2D Gaussians forced RBF SVM to climb steadily from **`42 -> 418` Support Vectors** (`~41%`!). Identical RBF **RVM** held cleanly at **`4 -> 6` Relevance Vectors** (`0.6%`) across every scale!",
      "outcome": "`70x` runtime model compression at `N = 1,000` with calibrated probabilities!"
    },
    {
      "domain": "Checking Prototype Meaning in Handwritten Digit `3` vs `8`",
      "title": "Inspecting the Selected RV Bitmaps Visually",
      "detail": "SVM's top Support Vectors revealed messy smudged ambigous ink (`half-3, half-8` errors!). Meanwhile RVM's `7` Relevance Vectors displayed crisp, textbook canonical `3` loops and `8` loops (`weighted + and -`).",
      "outcome": "Prototypical prototypes gave engineers clear visual trust in model anchors."
    }
  ],
  "pitfalls": [
    "Expecting **Relevance Vectors** to sit right next to the decision line (`if you spot RVs deep inside class centers, THAT IS COMPLETELY NORMAL AND EXPECTED!`).",
    "Thinking RVM **removes noisy mislabeled samples strictly by geometry** (`actually RVM prunes them via redundancy inside Occam's log|C|, though extreme isolated mislabeled bumps with narrow gamma can sneak in cleanly unless gamma stays smooth!`).",
    "Assuming **identical Relevance Vector IDs** will always appear identically across different EM initializations (`non-convex local minima may swap two neighboring twins cleanly`)."
  ],
  "bestPractices": [
    "Report **both Validation Metric AND `# Active Vectors`** when comparing RVM vs SVM!",
    "Pair moderate **smooth `gamma`** cleanly so prototypical bells blanket wide cluster zones efficiently (`cutting #RVs cleanly!`).",
    "Visualize RVs vs SVs on 2D PCA scatters (`proves visually why border guards vs core prototypes diverge!`)."
  ],
  "hintPrompt": "Suppose true Bayes class overlap equals **`20%`** (`20%` of points sit unavoidably across the optimal boundary). According to **Steinwart's Theorem**, if `N = 2,000`, at least roughly how many **Support Vectors** MUST soft RBF SVM retain (`at minimum`) vs roughly how many **Relevance Vectors** RVM needs?",
  "diagnosticQuestions": [
    {
      "id": "rvm3_q1",
      "scenario": "Where do RVM Relevance Vectors typically sit geometrically compared to SVM Support Vectors?",
      "options": [
        {
          "label": "A",
          "text": "Relevance Vectors sit as prototypical core exemplars inside clusters (away from borders), whereas Support Vectors hug the decision margin & violations"
        },
        {
          "label": "B",
          "text": "Both sit identically along the +-1 decision gutter strictly"
        },
        {
          "label": "C",
          "text": "Relevance Vectors sit strictly outside the bounding box of training data"
        },
        {
          "label": "D",
          "text": "Support Vectors stay inside centers while Relevance Vectors sit on edges"
        }
      ],
      "correct": "A",
      "explanation": "ARD prunes redundant edge clutter and preserves representative prototypical anchors deep inside cluster distributions."
    },
    {
      "id": "rvm3_q2",
      "scenario": "Why does SVM Support Vector count grow linearly (`#SV proportional to N`) on noisy overlapping datasets while `#RV` stays nearly flat?",
      "options": [
        {
          "label": "A",
          "text": "SVM assigns alpha = C to every margin violator/error (lower-bounded by Bayes Error * N), whereas RVM represents noisy clouds smoothly using just a few prototypes"
        },
        {
          "label": "B",
          "text": "SVM skips standard scaling"
        },
        {
          "label": "C",
          "text": "RVM deletes 90% of data before training randomly"
        },
        {
          "label": "D",
          "text": "RVM stops after 1 training iteration"
        }
      ],
      "correct": "A",
      "explanation": "Every noisy overlapping sample incurs Hinge slack in SVM (creating an SV), whereas RVM models overlap probabilistically via posterior variance without storing every error row."
    }
  ],
  "labFileName": "relevance_vectors_vs_sv_location_lab.py",
  "teacherNote": "Spotlight **Steinwart's Theorem**! On a `20%` overlapping noisy problem with `N = 1,000`, soft SVM gets forced cleanly into **`~400` Support Vectors (`2 * Bayes_Error * N`)** whereas RVM sails effortlessly along with **`~5` Relevance Vectors** (`prototypical cores!`)."
};

export default function Topic3() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
