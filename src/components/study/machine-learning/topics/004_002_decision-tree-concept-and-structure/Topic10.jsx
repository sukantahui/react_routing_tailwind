import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic10_files/tree_depth_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Tree depth",
  "badgeCategory": "Complexity Dial • Path Edges, Exponential Leaves & Bias-Variance",
  "heroSummary": "Tree Depth (`Height`) counts the maximum edges traversed from Root (`Depth 0`) down to the deepest Leaf—acting as the primary complexity dial sliding smoothly from Underfitting (`max_depth=1`) through the Generalization Sweet Spot (`3–5`) into Overfitting (`15+`).",
  "kpis": [
    {
      "label": "Definition",
      "value": "Max Root→Leaf Edges",
      "sub": "Root alone = Depth 0"
    },
    {
      "label": "Max Leaves Capacity",
      "value": "Up to 2^D Leaves",
      "sub": "Exponential rule growth!"
    },
    {
      "label": "Inference Speed",
      "value": "O(D) Comparisons",
      "sub": "Microseconds per row"
    },
    {
      "label": "Sweet Spot Heuristic",
      "value": "Often D = 3 .. 6",
      "sub": "Verify via validation curve!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Exact Tree Depth (`dt.get_depth()`)?",
      "body": "The longest path length measured in **branch edges** starting from Root (`Depth 0`) down to the farthest Leaf Node. Note: Root + 2 direct leaves has **Depth = 1** (`1 edge long`), NOT 2!"
    },
    {
      "heading": "Why Does Increasing Depth Increase Interaction Order AND Exponential Leaf Capacity?",
      "body": "Depth `D` allows up to `D`-way feature interactions (`AND` of `D` columns) AND creates up to `2^D` disjoint hyper-rectangles (`D=10 -> 1,024` boxes, `D=20 -> >1,000,000` boxes!)."
    },
    {
      "heading": "How Does Depth Govern Bias vs Variance Cleanly?",
      "body": "Shallow depth (`D=1..2`) carries **High Bias / Low Variance** (`misses curved pockets`); Deep depth (`D=12+`) flips to **Low Bias / High Variance** (`carves tiny noisy boxes around train outliers`)."
    },
    {
      "heading": "When Can a Tree Have `max_depth=10` Yet Shallow Actual `get_depth()=4`?",
      "body": "Whenever natural purity (`0` impurity) or `min_samples_leaf` stops every branch by Depth 4—`max_depth` is an **upper ceiling**, never a forced minimum!"
    }
  ],
  "metaphors": [
    {
      "icon": "🔍",
      "title": "Microscope Zoom Dial (`1x` vs `1000x`)",
      "text": "`depth=1` blurs wide landscapes (Underfit); `depth=3–4` snaps clean crisp buildings in focus (Sweet Spot); `depth=15` zooms onto single dusty pixels (`Overfit`!)."
    },
    {
      "icon": "🪆",
      "title": "Powers of Two Doubling (`2^D`)",
      "text": "Just 10 sequential yes/no splits shatter space into `1,024` rooms—far exceeding many small business cohorts!"
    },
    {
      "icon": "🧭",
      "title": "Highest Interaction Depth",
      "text": "Depth `3` can reason `'Age AND Income AND Debt'`, whereas Depth `1` sees only ONE isolated feature ever."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Tree Depth `D`",
      "Max Binary Leaves (`2^D`)",
      "Rule Complexity",
      "Bias / Variance Behavior"
    ],
    "rows": [
      [
        "`D = 0` (Sole Root)",
        "`1` Leaf",
        "0 conditions (`trivial majority`)",
        "Extreme Bias (ignores X completely!)"
      ],
      [
        "`D = 1` (Decision Stump)",
        "`2` Leaves",
        "1 condition only (`1D cut`)",
        "High Bias, ultra-low Variance (`Boosting weak learner`)"
      ],
      [
        "`D = 3..5` (Sweet Spot)",
        "`8 .. 32` Leaves",
        "3–5 `AND` human-readable clauses",
        "Optimal balance on most clean tabular cohorts"
      ],
      [
        "`D = 15..20+` (Unpruned)",
        "`32,768 .. 1M+`",
        "Unreadable `15-clause` fragments",
        "Zero Train Bias, catastrophic Test Variance!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Stump (`Depth = 1`)",
      "definition": "Simplest 1-split tree (`1` Root -> `2` Leaves) testing just 1 single feature cutoff.",
      "relevance": "Workhorse base estimator inside AdaBoost & Gradient Boosting!"
    },
    {
      "term": "Exponential Leaf Explosion (`2^D`)",
      "definition": "Every extra depth layer doubles worst-case leaf capacity.",
      "relevance": "Explains sudden overfitting transitions between Depth 4 and Depth 8."
    },
    {
      "term": "Interaction Order",
      "definition": "Maximum distinct attributes combined inside a single rule (`= Depth`).",
      "relevance": "Depth 1 = additive univariate; Depth 2+ = feature interactions."
    },
    {
      "term": "Depth Ceiling (`max_depth`) vs Effective Depth",
      "definition": "`max_depth` limits maximum permitted edges; actual `get_depth()` may stop shallower if purity arrives earlier.",
      "relevance": "Ceiling vs realized tree depth."
    }
  ],
  "studioMode": "overfit",
  "formulas": [
    {
      "name": "Maximum Leaves at Exact Depth D",
      "equation": "L_max(D) = 2^D   |   Max Total Nodes = 2^(D+1) − 1",
      "notes": "Example: Depth 3 -> at most `8` Leaves and `15` total nodes."
    },
    {
      "name": "Minimum Possible Balanced Depth for L Leaves",
      "equation": "D_min(L) = ceil( log₂(L) )",
      "notes": "Skewed chains need up to `L - 1` depth while balanced need only `log₂(L)`!"
    },
    {
      "name": "Inference Step Complexity",
      "equation": "Comparisons per test prediction ≤ D",
      "notes": "Even a 1-million-row training set predicts in `<= 20` integer comparisons if Depth <= 20!"
    },
    {
      "name": "Depth Validation Curve Gap",
      "equation": "Overfit_Gap(D) = Train_Acc(D) − Val_Acc(D)",
      "notes": "Expanding gap past Sweet Spot D* warns Complexity exceeded real signal."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Academy",
      "title": "Sweeping `max_depth = 1..6` on Student Mock Scores",
      "detail": "At `d=1` (`72% val`), `Labs` stayed invisible; at `d=3` (`89% val`), all 3 actionable segments crystallized cleanly; at `d=6`, Train hit `100%` while Val crashed to `68%`!"
    },
    {
      "location": "Kolkata FinTech Credit Team",
      "title": "Capping `max_depth=4` For Credit Card Policy Speed",
      "detail": "Strict maximum `4` customer checks gave sub-millisecond approvals AND kept printed compliance handbooks under 16 clear rules."
    },
    {
      "location": "AdaBoost Face/Spam Classifier",
      "title": "Why Boosting Prefers Stumps (`max_depth=1`) or Shallow (`2..3`)",
      "detail": "Chaining 200 Depth-1/2 shallow corrections iteratively builds curved smooth boundaries without single-tree overfitting!"
    },
    {
      "location": "Salt Lake Kaggle Benchmark",
      "title": "Skewed Depth-12 Holding Only 19 Leaves",
      "detail": "Inspecting `get_n_leaves()` revealed chained tie-breaks skewed down 1 edge—switching to `max_leaf_nodes` stabilized CV immediately."
    }
  ],
  "pitfalls": [
    "Counting Root Level as `'Depth 1'` instead of standard ML convention **`Depth 0`** (`1` split = `Depth 1` -> `dt.get_depth() == 1`!).",
    "Assuming `max_depth=10` guarantees the tree has 1,024 leaves (`skewed pure leaves end early, leaving far fewer leaves!`).",
    "Picking `max_depth` solely by maximizing `Training Accuracy` (`always picks max depth -> worst overfit!`).",
    "Thinking increasing `max_depth` linearly increases capacity (`wrong—leaf boxes grow EXPONENTIALLY 2^D!`)."
  ],
  "bestPractices": [
    "Plot Train vs Validation accuracy across `max_depth = 1..10` using our Interactive Studio curve before choosing depth!",
    "Always inspect BOTH `dt.get_depth()` AND `dt.get_n_leaves()` cleanly.",
    "Prefer `depth 2–5` when human clarity is required, or small `1–3` depths when building Gradient Boosted ensembles.",
    "Check Random Forest depth limits gently (`Random Forests work well much deeper than single trees thanks to bagging variance reduction!`)."
  ],
  "hintPrompt": "Test `d = 1 -> d = 3 -> d = 6` in the `Depth & Pruning Studio` above! Watch how the yellow dashed line leaves the Train & Val curves together at `d=3`, then splits sharply apart by `d=6`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "What is the exact maximum number of terminal Leaf nodes a binary Decision Tree can contain if `max_depth = 5`?",
      "options": [
        {
          "label": "A",
          "text": "`32` Leaves (`2^5 = 32`), and up to `63` total nodes!"
        },
        {
          "label": "B",
          "text": "`10` Leaves (`2 * 5`)"
        },
        {
          "label": "C",
          "text": "`25` Leaves (`5^2`)"
        },
        {
          "label": "D",
          "text": "`5` Leaves"
        }
      ],
      "correct": "A",
      "explanation": "Every binary level multiplies maximum leaf capacity by `2` (`2^5 = 32`)."
    },
    {
      "id": 2,
      "scenario": "You fit a tree with `max_depth = 1` (`1` Root + `2` Leaves). What does `dt.get_depth()` return AND what is this tiny structure called?",
      "options": [
        {
          "label": "A",
          "text": "`1`, famously called a **Decision Stump** (core weak learner inside AdaBoost!)"
        },
        {
          "label": "B",
          "text": "`2`, called a Leaflet"
        },
        {
          "label": "C",
          "text": "`0`, called Null Tree"
        },
        {
          "label": "D",
          "text": "`3`, called Balanced Triad"
        }
      ],
      "correct": "A",
      "explanation": "One edge from Depth-0 Root to Leaves gives exact edge-length Depth `1`."
    }
  ],
  "labFileName": "tree_depth_lab.py",
  "teacherNote": "Focus carefully on Tree depth (Complexity Dial • Path Edges, Exponential Leaves & Bias-Variance). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic10 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic10;
