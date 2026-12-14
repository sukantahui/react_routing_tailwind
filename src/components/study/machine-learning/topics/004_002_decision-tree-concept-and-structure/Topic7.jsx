import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic7_files/tree_construction_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Tree construction",
  "badgeCategory": "Building Algorithm • Top-Down Greedy Recursive CART",
  "heroSummary": "Decision Tree construction runs Top-Down Greedy Recursive Partitioning (`Hunt's / CART framework`): starting at Root with full `N` records, picking the single cleanest split via Gini/Entropy, spawning two child branches, and recursing on each until stopping gates trigger.",
  "kpis": [
    {
      "label": "Algorithm Pattern",
      "value": "Top-Down Recursion",
      "sub": "Divide & Conquer growth"
    },
    {
      "label": "Search Style",
      "value": "Greedy Stepwise Best",
      "sub": "Zero global lookahead"
    },
    {
      "label": "Training Speed",
      "value": "O(d · N log N)",
      "sub": "Fast sort-based split search"
    },
    {
      "label": "Global Optimal?",
      "value": "NP-Complete (Heuristic)",
      "sub": "Locally optimal splits only"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Top-Down Greedy Recursive Partitioning?",
      "body": "Starting at Root with dataset `D`: (1) Check stopping gates (`pure? max_depth? min_samples?`), (2) Scan every feature `j` and split threshold `t` maximizing purity gain, (3) Split `D` into `D_left, D_right`, (4) Recursively call `build_tree(D_left)` & `build_tree(D_right)`!"
    },
    {
      "heading": "Why Use a Greedy Heuristic Instead of Finding the Mathematically Shortest Global Optimal Tree?",
      "body": "Finding the globally minimum-depth/error binary Decision Tree across arbitrary thresholds is **NP-Complete** (`exponentially explosive!`). Greedy one-step purity maximization produces excellent trees in milliseconds."
    },
    {
      "heading": "How Does Greedy Short-Sightedness Occasionally Miss Clever Combos (`e.g. Pure XOR`)?",
      "body": "On pure symmetric `XOR` data (`(0,0)->0, (1,1)->0, (0,1)->1, (1,0)->1`), EVERY single Level-0 cut looks `50/50` (`0.000 Gain!`) until lookahead depth 2—though noisy real data usually breaks exact parity ties naturally."
    },
    {
      "heading": "When Does Tree Construction Terminate?",
      "body": "Every recursive call stops cleanly when reaching `100% pure targets`, `identical remaining features (zero valid cuts)`, `max_depth`, `min_samples_split`, `min_samples_leaf`, or `min_impurity_decrease`."
    }
  ],
  "metaphors": [
    {
      "icon": "🪜",
      "title": "Greedy Mountain Climber Picking Steepest Immediate Step",
      "text": "At each crossroad, step straight onto whichever path drops uncertainty fastest right now (`top-down greed`), trusting recursion below!"
    },
    {
      "icon": "📂",
      "title": "Divide & Conquer File Folder Organizer",
      "text": "Split 1,000 invoices first by `'Paid vs Unpaid'` -> hand Left pile to Assistant A and Right pile to Assistant B to organize independently (`exact recursion!`)."
    },
    {
      "icon": "⚡",
      "title": "Sorted Sliding-Window Speedup",
      "text": "Sorting feature values once per node updates Left & Right counts incrementally in `O(N)` instead of re-looping `N^2`!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Tree Builder Family",
      "Split Criterion",
      "Branch Arity",
      "Missing / Categorical / Year"
    ],
    "rows": [
      [
        "ID3 (Quinlan, 1986)",
        "Entropy / Information Gain",
        "Multi-way (`categorical`)",
        "Weak on continuous & biased toward unique IDs"
      ],
      [
        "C4.5 (Quinlan, 1993)",
        "Normalized **Gain Ratio**",
        "Multi-way + Thresholds",
        "Added pruning + penalty against fragmentation"
      ],
      [
        "CART (`sklearn` Default)",
        "**Gini Impurity** / Entropy / MSE",
        "Strictly **Binary (`2`)**",
        "Numeric + Cost-Complexity Pruning (`ccp_alpha`)"
      ],
      [
        "HistGradient / LightGBM",
        "Histogram-Binned Gain",
        "Binary / Leaf-wise",
        "Blazing `O(bins)` speed on millions of rows!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Recursive Divide & Conquer",
      "definition": "Function `build_tree(subset)` invoking itself independently on `D_left` and `D_right`.",
      "relevance": "Core software blueprint behind every tree library."
    },
    {
      "term": "Lookahead Blindness (`XOR Trap`)",
      "definition": "Greedy Level-0 split achieves 0 gain on symmetric parity even though Level-1 solves it 100%.",
      "relevance": "Classic theoretical limitation of greedy single-step search."
    },
    {
      "term": "Base Case (Recursion Stopper)",
      "definition": "Purity/depth check immediately returning a Leaf dictionary instead of recursing deeper.",
      "relevance": "Prevents infinite recursion stack overflow!"
    },
    {
      "term": "Post-Construction Pruning",
      "definition": "Building a deep full tree top-down FIRST, then trimming bottom-up via `ccp_alpha`.",
      "relevance": "Often catches strong depth-2 patterns greedy pre-pruning missed!"
    }
  ],
  "studioMode": "impurity",
  "formulas": [
    {
      "name": "CART Greedy Objective Function",
      "equation": "Pick (j*, t*)  maximizing   ΔI = I(Parent) − (N_L/N)·I(Left) − (N_R/N)·I(Right)",
      "notes": "Equivalent to minimizing weighted child impurity `(N_L/N) I_L + (N_R/N) I_R` directly!"
    },
    {
      "name": "Build Time Complexity (Balanced)",
      "equation": "T(N, d) = O(d · N log² N)   or   O(d · N · depth) with pre-sorted features",
      "notes": "Fast enough for tabular analytics up to ~100k rows cleanly."
    },
    {
      "name": "Gain Ratio (C4.5 Penalty Fix)",
      "equation": "GainRatio = InformationGain / SplitInfo,   SplitInfo = −Σ (N_k/N) log₂(N_k/N)",
      "notes": "Penalizes splitting into too many tiny `RollNo` shards!"
    },
    {
      "name": "Greedy Depth-First vs Best-First",
      "equation": "Standard CART grows depth-first (bounded by max_depth); LightGBM expands highest ΔI leaf globally (`max_leaf_nodes`)",
      "notes": "Using `max_leaf_nodes` activates best-first leaf growth cleanly even inside sklearn!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Demo",
      "title": "Tracing Exact Recursion Depth 0 -> 1 -> 2 Live in Python",
      "detail": "25 lines of clean Python built a working recursive CART classifier hitting `100%` match with reference thresholds!"
    },
    {
      "location": "Kolkata FinTech Risk Engine",
      "title": "Why Building Full Tree Then Pruning Beat Early Stopping",
      "detail": "Feature `Income` looked moderate alone until paired with `DebtRatio` at Level 2 (`horizon effect!`); growing deeper first then pruning caught it!"
    },
    {
      "location": "Shyamnagar Retail Fraud",
      "title": "Eliminating O(N^2) Slowness via Incremental Histograms",
      "detail": "Pre-sorting / binning reduced training from 42s down to 0.8s on 120,000 card transactions."
    },
    {
      "location": "Telemetry Engineering",
      "title": "Handling Identical Features With Different Labels",
      "detail": "When 2 identical rows held opposite targets `[80 Att, 60 Mock -> PASS]` vs `FAIL`, builder detected `0` valid threshold gap and cleanly exited as mixed leaf!"
    }
  ],
  "pitfalls": [
    "Thinking tree construction solves ALL levels simultaneously globally (`impossible in polynomial time — strictly greedy local splits!`).",
    "Forgetting the `'all features identical'` base-case guard in custom recursive Python trees (`loops infinitely if two rows hold identical X yet opposite y!`).",
    "Assuming `DecisionTreeClassifier` handles categorical strings out of the box without encoding.",
    "Evaluating `I(Parent)` inside inner split loops redundantly—minimizing weighted child impurity alone already picks the identical argmax!"
  ],
  "bestPractices": [
    "Always guard custom recursive builders against pure targets, zero valid splits (`len(unique) == 1`), AND `depth >= max_depth`.",
    "Remember minimizing `(N_L · I_L + N_R · I_R)` equals maximizing Gain identically cleanly (`saves floating subtraction`).",
    "Inspect post-pruning (`ccp_alpha > 0`) alongside `max_depth` to overcome greedy 'horizon effect'.",
    "Set `random_state` cleanly in `sklearn` so rare exact Gain ties break deterministically across CI tests!"
  ],
  "hintPrompt": "Check the `Tree Construction` Python lab: watch recursion start at `Depth 0 (N=12)` -> split into `Left (n=4)` & `Right (n=8)` -> and stop automatically at base cases!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Why do `ID3`, `C4.5`, and `CART` rely on **greedy top-down** split selection instead of testing every possible tree combination globally?",
      "options": [
        {
          "label": "A",
          "text": "Finding the globally optimal binary Decision Tree is **NP-Complete**, making exhaustive global search computationally intractable!"
        },
        {
          "label": "B",
          "text": "Global search always has lower accuracy"
        },
        {
          "label": "C",
          "text": "Greedy picks random columns blindly"
        },
        {
          "label": "D",
          "text": "Recursion forbids checking >1 column"
        }
      ],
      "correct": "A",
      "explanation": "Exponential search space forces practical algorithms to use fast greedy stepwise purity maximization."
    },
    {
      "id": 2,
      "scenario": "Inside a custom recursive tree builder, two remaining training samples hold **identical features** `[80, 65]` yet opposite targets (`y=1` vs `y=0`). Without a zero-split guard, what happens?",
      "options": [
        {
          "label": "A",
          "text": "Zero split threshold exists—must return a mixed majority Leaf (`50/50`), otherwise recursion hangs/crashes!"
        },
        {
          "label": "B",
          "text": "CART invents synthetic noise features automatically"
        },
        {
          "label": "C",
          "text": "Purity automatically resets to 0.0"
        },
        {
          "label": "D",
          "text": "Samples delete themselves"
        }
      ],
      "correct": "A",
      "explanation": "No feature split can separate identical inputs—clean base-case exits return majority class."
    }
  ],
  "labFileName": "tree_construction_lab.py",
  "teacherNote": "Focus carefully on Tree construction (Building Algorithm • Top-Down Greedy Recursive CART). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic7 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic7;
