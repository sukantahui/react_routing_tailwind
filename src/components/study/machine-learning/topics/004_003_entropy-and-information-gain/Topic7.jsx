import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic7_files/selecting_the_best_split_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Selecting the best split",
  "badgeCategory": "Greedy Optimization • Mixed Categorical & Continuous Feature Search",
  "heroSummary": "Selecting the Best Split searches EVERY candidate attribute and threshold cutoff across the current node—turning categorical attributes into discrete partition groups and numeric attributes into sorted midpoint threshold sweeps (`x <= t`)—electing whichever single `(feature, t*)` yields highest Information Gain (`or Gain Ratio`).",
  "kpis": [
    {
      "label": "Search Scope",
      "value": "All Cols × Thresholds",
      "sub": "Joint feature + cutoff sweep"
    },
    {
      "label": "Numeric Strategy",
      "value": "Sort + Try Midpoints",
      "sub": "Adjacent boundary transitions"
    },
    {
      "label": "Win Rule (ID3/CART)",
      "value": "argmax IG(S, split)",
      "sub": "Equiv. min Weighted Entropy"
    },
    {
      "label": "Win Rule (C4.5)",
      "value": "argmax Gain Ratio",
      "sub": "Where IG >= avg(IG)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "How Does a Tree Evaluate Continuous Numerical Features vs Categorical Features?",
      "body": "Categorical values test equality/subsets (`Outlook ∈ {Sunny, Overcast, Rain}`); continuous floats sort unique values (`60, 68, 74, 80`), generate midpoints (`64, 71, 77`), evaluate `IG` for each binary split `<= t` vs `> t`, and retain that feature's highest `IG` before comparing against other columns!"
    },
    {
      "heading": "Why Must Categorical Columns With High Cardinality Watch Out?",
      "body": "If `ID3` lets a 30-city column split 30 ways vs a clean binary `Attendance`, multi-way Gain cheats unless normalized via **Gain Ratio** (`C4.5`) OR binary encoded cleanly via **CART**!"
    },
    {
      "heading": "How Do Speed Optimizations (`Fayyad-Irani & Pre-Sorting`) Accelerate Split Selection?",
      "body": "Instead of testing every integer gap `[51, 52, ..., 99]`, continuous trees sort `O(N log N)`, skip adjacent identical values, and even skip consecutive **same-class** points (`optimal threshold ALWAYS falls strictly on a boundary where y changes class!`)."
    },
    {
      "heading": "When Are Candidate Splits Rejected Even If One Wins Argmax?",
      "body": "Whenever maximum Gain `<= min_impurity_decrease`, child sizes drop below `min_samples_leaf`, or ties break zero-improvement splits (`Gain == 0.0` -> convert straight to Leaf!)."
    }
  ],
  "metaphors": [
    {
      "icon": "🏆",
      "title": "Two-Stage Tournament Bracket",
      "text": "Stage 1: Every continuous feature runs internal playoffs across its cutoffs `t` (`Mock <= 50` vs `<= 65`...) to crown ONE champion cutoff per column. Stage 2: Column champions duel at the Parent Node on Information Gain!"
    },
    {
      "icon": "🔎",
      "title": "Sliding Curtain Sweep",
      "text": "Arrange 100 applicants left-to-right by Income `₹`; slide a vertical curtain one person at a time across the line updating `[Left_counts, Right_counts]` smoothly without re-counting from zero!"
    },
    {
      "icon": "🚦",
      "title": "Quinlan's Two-Step Gain Ratio Guard",
      "text": "First drop tiny weak-IG splits (`below average IG`); THEN pick max Gain Ratio—never divide microscopic noise by microscopic SplitInfo!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Attribute Type",
      "Candidate Splits Evaluated",
      "Best-Split Optimization",
      "Watch-Out"
    ],
    "rows": [
      [
        "Binary Flag (`0/1`)",
        "Exactly `1` split (`<= 0.5`)",
        "Instant `O(N)` class contingency count",
        "Exhausted permanently in 1 cut!"
      ],
      [
        "Continuous Numeric (`₹`, `%`)",
        "Midpoints between distinct values (`<= t` vs `> t`)",
        "Pre-sort once + incremental sweep (`boundary-change gaps only`)",
        "Bias vs binary splits (`multiple testing over N-1 cuts`)"
      ],
      [
        "Low-Card Categorical (`Outlook`)",
        "3-way multi-split (ID3) OR binary `subset` cuts (CART)",
        "Evaluate multi-way weighted H / Gain Ratio",
        "Encode safely (`One-Hot`) in sklearn"
      ],
      [
        "Unique Identifier (`RollNo`)",
        "N singletons (`N` leaves -> `Gain = H(S)`!!)",
        "**DROP** before modeling! Or use binary CART + `min_samples_leaf`",
        "Destroys raw ID3 Information Gain!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Playoff Cutoff (`t*`)",
      "definition": "Best binary split threshold found within continuous feature `j` (`x_j <= t*`) before comparing across columns `1..d`.",
      "relevance": "Continuous feature only enters cross-feature duel with its strongest `t*`."
    },
    {
      "term": "Fayyad-Irani Boundary Lemma",
      "definition": "Optimal Info Gain threshold for continuous numerical data ALWAYS occurs cleanly between points of **differing** class labels!",
      "relevance": "Proven theorem accelerating fast CART splitters."
    },
    {
      "term": "Quinlan Mean-IG Filter",
      "definition": "Before maximizing `GainRatio`, restrict pool strictly to features scoring `IG >= mean(all IG)`.",
      "relevance": "Stops extreme `[999, 1]` outliers winning Gain Ratio via near-zero SplitInfo."
    },
    {
      "term": "Continuous Split Selection Bias",
      "definition": "A pure random continuous column offers `N-1` lottery cutoffs (`e.g. 999 tries`) vs a clean binary column's `1` cutoff, slightly inflating random noise wins!",
      "relevance": "Known reason `Permutation Importance` outperforms Gini Importance."
    }
  ],
  "studioMode": "weighted",
  "formulas": [
    {
      "name": "Joint Cross-Feature Maximization",
      "equation": "(j*, t*) = argmax_{j ∈ {1..d}, t ∈ Midpoints(j)}  [ H(S) − H(S | X_j ≤ t) ]",
      "notes": "Unified search across columns and thresholds."
    },
    {
      "name": "Adjacent Midpoint Formula",
      "equation": "t_i = 0.5 · ( v_{(i)} + v_{(i+1)} )   where v_{(i)} < v_{(i+1)}",
      "notes": "Testing midpoints centers boundary nicely cleanly between adjacent points."
    },
    {
      "name": "Optimal Gain Cutoff Complexity",
      "equation": "Per continuous column = O(N log N) sort + O(N) sliding counter",
      "notes": "Total node split complexity across d columns: `O(d · N log N)`."
    },
    {
      "name": "Quinlan C4.5 Gain Ratio Filter",
      "equation": "j* = argmax_{j: IG(j) ≥ avg(IG)}  [ IG(j) / SplitInfo(j) ]",
      "notes": "Protects against tiny denominator explosions."
    }
  ],
  "caseStudies": [
    {
      "location": "Play Tennis Benchmark",
      "title": "4-Way Feature Election Crowned `Outlook` Cleanly",
      "detail": "Playoffs across `Outlook (+0.2467)`, `Humidity (+0.1518)`, `Windy (+0.0481)`, and `Temp (+0.0292)` elected `Outlook` deterministically!"
    },
    {
      "location": "Barrackpore Mock Exam Threshold Sweep",
      "title": "Scanning `[42, 48, 55, 68, 75]` Found Exact Best `t = 51.5`",
      "detail": "Sweeping midpoints `[45.0, 51.5, 61.5, 71.5]` automatically locked `MockScore <= 51.5` cleanly with zero manual cutoff guessing!"
    },
    {
      "location": "Shyamnagar Loan Approval Engine",
      "title": "Catching Categorical vs Numeric `GainRatio` Edge Case",
      "detail": "`Has_Phone` (`1000 Yes, 1 Missing -> SplitInfo=0.011`) nearly cheated raw `IG / SplitInfo` until applying Quinlan's `IG >= avg(IG)` pre-filter!"
    },
    {
      "location": "Fast Numeric Boundary Skipping",
      "title": "Skipping 90 Same-Class Gaps Inside `Income ₹`",
      "detail": "Among 100 sorted salaries, `[₹18k..₹28k]` were all `0 Default`, `[₹45k..₹95k]` were all `1 Repaid`—checking only transition `28k vs 45k` took 1 step instead of 99!"
    }
  ],
  "pitfalls": [
    "Checking ONLY the single feature's global median (`t = median(X_j)`) instead of testing ALL candidate threshold midpoints along continuous attributes!",
    "Letting a `999 vs 1` outlier peel win `Gain Ratio` without checking Quinlan's `IG >= avg(IG)` safeguard!",
    "Testing unsorted arrays (`must sort unique feature values first before generating midpoints!`).",
    "Forgetting that continuous features CAN still compete cleanly again inside deeper sub-trees even after losing OR winning above!"
  ],
  "bestPractices": [
    "Always sweep ALL boundary-transition midpoints cleanly for numeric columns (`or use quantile histogram binning on >100k rows`).",
    "Apply Quinlan's `IG >= mean(IG)` guardrail whenever selecting splits via C4.5 **Gain Ratio**.",
    "Compare `argmin Weighted_Entropy` cleanly—equivalent to `argmax IG` with fewer subtractions.",
    "Drop raw unique identifiers (`ID, Timestamp`) before running any split election!"
  ],
  "hintPrompt": "Check the Interactive Split Studio (`Outlook` vs `Humidity` vs `Windy` vs `Temperature`): notice how **both** `argMax(Information Gain)` (`+0.2467`) and `argMin(Weighted Child Entropy)` (`0.6935`) elect **`Outlook`** cleanly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "How does CART determine the candidate threshold cutoff `t*` for a **continuous** column (`MonthlySpend ₹` across 50 values) during best-split selection?",
      "options": [
        {
          "label": "A",
          "text": "Sorts unique values ascending and evaluates Information/Gini Gain across adjacent **midpoints** (`picking the t maximizing Gain`!)"
        },
        {
          "label": "B",
          "text": "Always hardcodes `t = mean(MonthlySpend)` only"
        },
        {
          "label": "C",
          "text": "Rounds ₹ spend into 2 alphabetical bins"
        },
        {
          "label": "D",
          "text": "Runs K-Means K=2 inside every node"
        }
      ],
      "correct": "A",
      "explanation": "Exhaustive ordered midpoint scan guarantees optimal binary cutoff along numeric coordinates."
    },
    {
      "id": 2,
      "scenario": "Under **C4.5 Gain Ratio**, why might a near-degenerate split `[998, 2]` with tiny `IG = 0.015` accidentally score massive `IG / SplitInfo` if unguarded?",
      "options": [
        {
          "label": "A",
          "text": "Because `[998, 2]` produces tiny `SplitInfo ≈ 0.020`, blowing ratio up cleanly (`0.015 / 0.020 = 0.75`!)—cured by keeping `IG >= mean(IG)` first!"
        },
        {
          "label": "B",
          "text": "Because `SplitInfo` drops negative"
        },
        {
          "label": "C",
          "text": "Because `IG` doubles automatically"
        },
        {
          "label": "D",
          "text": "Never happens in C4.5"
        }
      ],
      "correct": "A",
      "explanation": "Quinlan's two-step filter eliminates denominator-explosion artifacts cleanly."
    }
  ],
  "labFileName": "selecting_the_best_split_lab.py",
  "teacherNote": "Master Selecting the best split (Greedy Optimization • Mixed Categorical & Continuous Feature Search) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic7 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic7;
