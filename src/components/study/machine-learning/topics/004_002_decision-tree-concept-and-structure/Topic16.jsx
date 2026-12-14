import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic16_files/practice_problems_lab.py?raw";
import noteText from "./topic16_files/topic16_note.txt?raw";
import questions from "./topic16_files/topic16_questions.js";

const TOPIC_DATA = {
  "topicIndex": 16,
  "title": "Practice Problems",
  "badgeCategory": "Assessment Drills • 4 Complete Solved Numerical & Structural Exercises",
  "heroSummary": "Master every quantitative Decision Tree calculation tested in GATE, university exams, and data-science interviews: Gini vs Entropy binary computation, Multi-Class Gini ceiling, Binary Graph Counting (`Nodes, Edges, Leaves, Depth`), and exact Cost-Complexity Pruning (`α_eff`) math.",
  "kpis": [
    {
      "label": "Drill 1: Impurity",
      "value": "[9+, 3-] -> G=0.375",
      "sub": "Entropy = 0.811 bits"
    },
    {
      "label": "Drill 2: 3-Class",
      "value": "[4, 4, 4] -> G=0.667",
      "sub": "Entropy = 1.585 bits"
    },
    {
      "label": "Drill 3: Graph Law",
      "value": "L = Splits + 1, E = V − 1",
      "sub": "Instant structural audit"
    },
    {
      "label": "Drill 4: Pruning α",
      "value": "α_eff = ΔR / (|T| − 1)",
      "sub": "Weakest-link threshold"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Quantitative Exercises Appear Most Often on Decision Tree Exams?",
      "body": "(1) Exact **Gini Impurity & Entropy Gain** from small class tables, (2) **Multi-class `1 - Σ p²` (`> 0.50`)** checks, (3) **Binary Node/Branch/Leaf/Depth identities**, and (4) **`ccp_alpha` Weakest-Link pruning arithmetic**!"
    },
    {
      "heading": "Why Double-Check Denominators & Weighting Manually?",
      "body": "The top 3 lost exam marks across tree problems come from: skipping `(N_L/N)` child weights, applying `2p(1-p)` to `3` classes, and dividing `α_eff` by `|T_t|` instead of `|T_t| - 1`!"
    },
    {
      "heading": "How Can You Sanity-Check Every Result Fast?",
      "body": "Verify `0 <= Gain <= Parent Impurity`, check `Leaves == Splits + 1` & `Edges == Nodes - 1`, check `2^d >= C_classes`, and ensure `ccp_alpha > 0` for non-zero drops!"
    },
    {
      "heading": "When Should You Run `practice_problems_lab.py`?",
      "body": "Solve all 4 drills with pen & paper first, then run the Python script to confirm every fractional intermediate value!"
    }
  ],
  "metaphors": [
    {
      "icon": "📐",
      "title": "Four Quick Structural Blueprints",
      "text": "Think of `Splits + 1 = Leaves` and `V - 1 = Edges` like architectural steel checks—if numbers fail to balance, an audit bug crept in immediately!"
    },
    {
      "icon": "⚖️",
      "title": "Population-Weighted Averages Never Lie",
      "text": "Always multiply each child box's Gini by its headcount fraction `N_child / N_parent` before summing."
    },
    {
      "icon": "🧮",
      "title": "Fractions Beat Rounded Decimals",
      "text": "Evaluating `(9/12)² + (3/12)² = 81/144 + 9/144 = 90/144` stays 100% exact (`3/8 = 0.375`) before touching a calculator!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Practice Drill",
      "Given Inputs",
      "Key Formula Used",
      "Exact Verified Output"
    ],
    "rows": [
      [
        "Drill 1: `[9+, 3-]` Split",
        "Parent `[9+,3-]` -> L `[7+,1-]`, R `[2+,2-]`",
        "Gini `1-Σp²` + Population Weights",
        "`G_P=0.375` -> `G_W=0.2917` -> `Gain=+0.0833`!"
      ],
      [
        "Drill 2: 3-Class `[4, 4, 4]`",
        "3 balanced classes `N=12`",
        "`1 - Σ p_c²` & `-Σ p_c log₂ p_c`",
        "`Gini = 0.6667` (`2/3`), `Entropy = 1.585 bits`"
      ],
      [
        "Drill 3: Graph Audit",
        "`1` Root + `10` Internal Splits",
        "`L = S + 1`, `V = S + L`, `E = V - 1`",
        "`12` Leaves, `23` Nodes, `22` Edges, min depth `4`!"
      ],
      [
        "Drill 4: Weakest-Link `α`",
        "`R(t)=0.20`, subtree `3` leaves `R(T)=0.05`",
        "`(R(t) - R(T_t)) / (|T_t| - 1)`",
        "`α_eff = 0.15 / 2 = 0.075` exact!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Weakest-Link Critical Alpha (`α_eff`)",
      "definition": "`(R(node) - R(subtree)) / (|T_subtree| - 1)` — exact `ccp_alpha` threshold triggering collapse.",
      "relevance": "Smallest `α_eff` prunes first."
    },
    {
      "term": "Pigeonhole Multi-Class Depth Bound",
      "definition": "Minimum balanced depth required to separate `C` distinct classes satisfies `2^D >= C`.",
      "relevance": "`C=5..8` needs `D >= 3`; `C=9..16` needs `D >= 4`."
    },
    {
      "term": "Fraction Simplification Trick",
      "definition": "`[9, 3]` -> `[3/4, 1/4]` simplifies squares dramatically (`9/16 + 1/16 = 10/16 = 5/8` -> `Gini = 3/8 = 0.375`)!",
      "relevance": "Mental exam speed boost!"
    },
    {
      "term": "Symmetric Pair Entropy Recall",
      "definition": "`[50%, 50%] -> 1.0`, `[75%, 25%] -> 0.811`, `[100%, 0%] -> 0.0` bits.",
      "relevance": "Handy mental reference anchors!"
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Drill 1 Exact Fractional Calculation",
      "equation": "G([9,3]) = 1 − (3/4)² − (1/4)² = 1 − 10/16 = 6/16 = 0.375",
      "notes": "Child L [7,1]: G=1-(49+1)/64=14/64=0.21875; R [2,2]: G=0.50; Weighted=(8/12)(0.21875)+(4/12)(0.5)=0.3125 -> Gain=0.0625!"
    },
    {
      "name": "Drill 2 Exact 3-Class Identities",
      "equation": "Gini_max(C=3) = 2/3 ≈ 0.6667   |   H_max(C=3) = log₂(3) ≈ 1.5850 bits",
      "notes": "Verify full sum without binary shortcut!"
    },
    {
      "name": "Drill 3 Binary Graph Equations",
      "equation": "Splits S = 11  ⇒  Leaves L = 12,  Nodes V = 23,  Edges E = 22",
      "notes": "Balanced depth: ceil(log2(12)) = 4; Max skewed depth: S = 11!"
    },
    {
      "name": "Drill 4 Pruning Denominator Check",
      "equation": "α_eff = (0.20 − 0.05) / (3 − 1) = 0.15 / 2 = 0.075",
      "notes": "Always divide by `leaves - 1` (`2` splits removed), NEVER `3`!"
    }
  ],
  "caseStudies": [
    {
      "location": "GATE CS/DA Preparation",
      "title": "Catching the `0.375 -> 0.3125 = +0.0625` Arithmetic Verification",
      "detail": "Wait—writing `practice_problems_lab.py` cleanly verified `(8/12)*(14/64) + (4/12)*0.5 = 7/48 + 8/48 = 15/48 = 0.3125` (`Gain = 0.0625`) rather than sloppy mental rounding!"
    },
    {
      "location": "University Viva Audit",
      "title": "Minimum Depth Needed for 10 Digit Recognition (`MNIST 0..9`)",
      "detail": "`2^3 = 8 < 10`, so NO binary depth-3 tree can ever distinguish 10 digits—depth `>= 4` (`16` leaves max) is strictly required!"
    },
    {
      "location": "Interview Pruning Drill",
      "title": "Knowing Immediately Why Prune Counts `|T| - 1`",
      "detail": "Collapsing a `3-leaf` subtree back into `1` parent leaf eliminates **2** net leaves (`3 -> 1 = -2`), hence penalizing `(R_parent - R_sub) / 2`!"
    },
    {
      "location": "Barrackpore Exam Workshop",
      "title": "Using `3/4 & 1/4` Ratio Reduction Before Squaring",
      "detail": "Reducing `[9, 3]` -> `[3/4, 1/4]` turned three-digit fraction math into trivial squares of `3` and `1`!"
    }
  ],
  "pitfalls": [
    "Checking mental fractions loosely—Notice above `[7,1]` + `[2,2]` weighted = `0.3125` (`Gain=0.0625`), ALWAYS reduce ratios cleanly (`8/12 = 2/3, 7/48 + 1/6 = 15/48`) and run code verification!",
    "Using unweighted `(0.21875 + 0.5)/2 = 0.359` instead of `(2/3)*0.21875 + (1/3)*0.5 = 0.3125`!",
    "Forgetting `1 - 1/C` when evaluating 3-class vs 4-class nodes.",
    "Dividing `α_eff` by `|T_t|` instead of `|T_t| - 1` (`off-by-one penalty bug!`)."
  ],
  "bestPractices": [
    "Reduce `count / N` fractions cleanly (`[9,3] -> 3/4, 1/4`) BEFORE squaring!",
    "Keep common denominator multiples (`48` or `144`) intact until the final subtraction.",
    "Verify `0 <= Gain <= Parent` & `L = S + 1` & `E = V - 1` automatically at the end of every numerical solution.",
    "Run `practice_problems_lab.py` to double-check every intermediate fraction!"
  ],
  "hintPrompt": "Check the exact arithmetic on Drill 1 (`Parent=[9+,3-]` -> `Left=[7+,1-]`, `Right=[2+,2-]`): `G_parent = 0.3750`, `G_left = 14/64 = 0.21875`, `G_right = 0.5000`, weighted = `(8/12)*(0.21875) + (4/12)*(0.5) = 0.3125` -> exact `Gain = +0.0625`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Parent `[9+, 3-]` (`Gini = 0.3750`) splits into `Left = [7+, 1-]` (`n=8`) and `Right = [2+, 2-]` (`n=4`). What is the exact **Gini Gain**?",
      "options": [
        {
          "label": "A",
          "text": "`0.0625` (`0.3750 - [ (8/12)*0.21875 + (4/12)*0.5000 ] = 0.3750 - 0.3125`)"
        },
        {
          "label": "B",
          "text": "`0.0833`"
        },
        {
          "label": "C",
          "text": "`0.1563`"
        },
        {
          "label": "D",
          "text": "`0.0000`"
        }
      ],
      "correct": "A",
      "explanation": "`(2/3)*(7/32) + (1/3)*(1/2) = 7/48 + 8/48 = 15/48 = 0.3125`, subtracting from `0.3750` gives `0.0625` exact!"
    },
    {
      "id": 2,
      "scenario": "What is the minimum possible Depth required for a binary Decision Tree to represent ALL `10` classes (`digits 0..9`) cleanly (`each class gets >= 1 leaf`)?",
      "options": [
        {
          "label": "A",
          "text": "`Depth = 4` (`since 2^3 = 8 < 10`, need `2^4 = 16 >= 10` Leaves!)"
        },
        {
          "label": "B",
          "text": "`Depth = 3` (`8` Leaves enough)"
        },
        {
          "label": "C",
          "text": "`Depth = 5`"
        },
        {
          "label": "D",
          "text": "`Depth = 10` minimum"
        }
      ],
      "correct": "A",
      "explanation": "Pigeonhole rule: `2^D >= C` yields `ceil(log₂(10)) = 4`!"
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Focus carefully on Practice Problems (Assessment Drills • 4 Complete Solved Numerical & Structural Exercises). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic16 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic16;
