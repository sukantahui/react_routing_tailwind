import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic2_files/root_node_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Root node",
  "badgeCategory": "Tree Anatomy 1 • Depth 0 Global Decision Maker",
  "heroSummary": "The Root Node sits alone at the very top of a Decision Tree (`Depth 0`): it holds 100% of the training dataset and applies the single highest-gain question that separates targets most effectively right at entry.",
  "kpis": [
    {
      "label": "Location",
      "value": "Top Apex (Depth 0)",
      "sub": "Zero incoming parent edges"
    },
    {
      "label": "Sample Count",
      "value": "100% of N Train",
      "sub": "All rows enter here first"
    },
    {
      "label": "Selection Rule",
      "value": "Max Impurity Drop",
      "sub": "Strongest global separator"
    },
    {
      "label": "Impact Scope",
      "value": "Affects ALL Paths",
      "sub": "Shapes every sub-tree below"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Root Node?",
      "body": "Every Decision Tree begins at exactly ONE apex **Root Node** (`depth = 0`) containing the full training set. It asks the single most discriminative question first (`Attendance >= 75%` or `CIBIL >= 700`)."
    },
    {
      "heading": "Why Does Choice of Root Split Matter So Disproportionately?",
      "body": "Because 100% of data flows through the Root! Choosing a weak feature at Root fragments homogeneous groups unnecessarily and inflates depth & variance below."
    },
    {
      "heading": "How Does CART Pick the Exact Root Feature & Threshold?",
      "body": "Evaluates EVERY feature `j` and EVERY midpoint threshold `t` across all `N` rows, computes `Information Gain` / `Gini Reduction`, and promotes the single highest scorer to Root."
    },
    {
      "heading": "When Can a Root Node ALSO Be a Leaf Node?",
      "body": "If 100% of training rows already share the exact same class (`Pure Root`, e.g., all 40 PASS) OR `max_depth=0`, zero splits occur and Root terminates immediately!"
    }
  ],
  "metaphors": [
    {
      "icon": "🚪",
      "title": "Main Entrance Security Gate",
      "text": "Every visitor enters through the main gate first (`Root`), immediately routing students vs visitors cleanly before finer inner rooms!"
    },
    {
      "icon": "🔎",
      "title": "Best Opening Move in 'Guess Who?'",
      "text": "Asking 'Does the person wear glasses?' (splits 50/50 cleanly) beats 'Is their name Debangshu?' (eliminates only 1 person)!"
    },
    {
      "icon": "🌊",
      "title": "Headwaters Dividing a River",
      "text": "One rock ridge at the mountain peak directs left vs right valleys permanently—every downstream stream inherits that first choice."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Property",
      "Root Node",
      "Internal Node",
      "Leaf Node"
    ],
    "rows": [
      [
        "Depth Level",
        "`Depth = 0`",
        "`1 <= Depth < max_depth`",
        "`Depth >= 0` (Terminal endpoint)"
      ],
      [
        "Parent Connection",
        "NONE (`Apex`)",
        "Exactly 1 incoming branch",
        "Exactly 1 incoming branch"
      ],
      [
        "Outgoing Branches",
        "`2` (binary CART) or `m`-way (if not Leaf)",
        "`2` (binary CART) or `m`-way",
        "ZERO (`terminal`)"
      ],
      [
        "Data Proportion Covered",
        "`100%` of training set `N`",
        "Filtered subset `N_sub < N`",
        "Disjoint final bucket"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Root Impurity (`I_root`)",
      "definition": "Baseline Gini/Entropy before ANY split occurs.",
      "relevance": "Maximum target mixture baseline (`e.g., 0.50` on balanced 50/50 classes)."
    },
    {
      "term": "Best First Split (`j*, t*`)",
      "definition": "Feature index and cutoff threshold maximizing global purity gain at depth 0.",
      "relevance": "Top priority predictor for stakeholders inspecting trees."
    },
    {
      "term": "Stump (`max_depth=1`)",
      "definition": "Minimal non-trivial tree consisting strictly of 1 Root Node + 2 direct Leaf Nodes.",
      "relevance": "Core weak learner used in Boosting!"
    },
    {
      "term": "Root Sensitivity",
      "definition": "Phenomenon where closely tied top two features swap Root place when few training rows change.",
      "relevance": "Resolved cleanly by Random Forests sampling subsets!"
    }
  ],
  "studioMode": "anatomy",
  "formulas": [
    {
      "name": "Root Optimization Search",
      "equation": "(j*, t*) = argmax_{(j, t)} [ I(D) − (|D_L|/N)·I(D_L) − (|D_R|/N)·I(D_R) ]",
      "notes": "Exhaustive scan over full dataset D of N rows and d columns."
    },
    {
      "name": "Balanced 50-50 Root Gini",
      "equation": "Gini(50%+, 50%-) = 1 − (0.5² + 0.5²) = 0.50",
      "notes": "Maximum binary Gini impurity (`0.50` worst mixture)."
    },
    {
      "name": "Balanced 50-50 Root Entropy",
      "equation": "Entropy(0.5, 0.5) = −0.5·log₂(0.5) − 0.5·log₂(0.5) = 1.00 bit",
      "notes": "Exact 1 full bit of binary uncertainty at root."
    },
    {
      "name": "Root Split Complexity",
      "equation": "O(d · N log N)  via sorting each feature once",
      "notes": "Fast scan identifies exact winner across all columns."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coding Academy",
      "title": "Why `Attendance >= 75%` Beat `StudyHours` at Root",
      "detail": "Zero students below 75% passed (`0 PASS, 11 FAIL` pure leaf immediately!), dropping Gini far steeper than `StudyHours`."
    },
    {
      "location": "Kolkata Bank Underwriting",
      "title": "Executive Root Feature Reporting",
      "detail": "When `CreditScore >= 700` won the Root node across 20,000 applications, underwriters adopted it as instant initial screening policy."
    },
    {
      "location": "Chandni Chowk Fraud Desk",
      "title": "Tie-Breaker Fluctuations Between Correlated Columns",
      "detail": "When `TxAmount` and `CartValue` correlated at 0.98, Random Forest let both share turns as Root across 100 trees!"
    },
    {
      "location": "Hospital Triage Desk",
      "title": "Immediate Pure Leaf Off Root",
      "detail": "Root test `Pulse == 0` routed directly to emergency leaf off Depth 1 without extra branch delays."
    }
  ],
  "pitfalls": [
    "Thinking the Root Node is chosen randomly in standard CART (`it isn't! Standard CART checks all features deterministically; Random Forests inject feature sub-sampling`).",
    "Assuming a feature NOT chosen at Root is useless (`it often dominates Level 1 inside a subgroup!`).",
    "Allowing unique ID columns (`StudentRollNo = 101, 102...`) into Root search—high-cardinality IDs can cheat Multi-Way Entropy (`ID3`) completely!",
    "Thinking Root splits only test continuous numbers—ordered encodings or one-hot flags (`<= 0.5`) win Root regularly too."
  ],
  "bestPractices": [
    "Always inspect the Root Node first—it immediately reveals the single strongest predictor across your entire cohort!",
    "Drop ID columns cleanly so multi-way splits or memorized high-cardinality features cannot hijack the Root.",
    "Compare top-2 runner-up splits at Root (`Gain(Feat 1)` vs `Gain(Feat 2)`)—close margins predict instability without ensembles.",
    "Check pure-data short-circuits: if `I(D) == 0`, stop immediately at Depth 0!"
  ],
  "hintPrompt": "Click `Inspect: Root Node` in the simulator above. Notice how ALL 40 training students start inside that top indigo box (`Depth 0`)!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "How many incoming parent branches enter the Root Node, and what percentage of training rows sit inside it before its first split?",
      "options": [
        {
          "label": "A",
          "text": "`0` incoming edges, holding `100%` (`N`) of training records!"
        },
        {
          "label": "B",
          "text": "`1` incoming edge, holding `50%`"
        },
        {
          "label": "C",
          "text": "`2` incoming edges, holding `100%`"
        },
        {
          "label": "D",
          "text": "`0` incoming edges, holding only test rows"
        }
      ],
      "correct": "A",
      "explanation": "The Root sits uniquely at apex Depth 0 receiving the entire training set."
    },
    {
      "id": 2,
      "scenario": "Why might an ID3 Information Gain tree dangerously pick `StudentRollNo` (`101, 102, ..., 500`) directly as the Root Node?",
      "options": [
        {
          "label": "A",
          "text": "Multi-way branching creates `500` single-student `100% pure` child leaves (`0` entropy!), tricking Gain greedily!"
        },
        {
          "label": "B",
          "text": "Because IDs correlate deeply with intelligence"
        },
        {
          "label": "C",
          "text": "Entropy requires strings at Root"
        },
        {
          "label": "D",
          "text": "Because RollNo has lowest variance"
        }
      ],
      "correct": "A",
      "explanation": "Classic ID3 bias toward many-valued unique keys—solved by dropping IDs and using Gain Ratio or binary CART!"
    }
  ],
  "labFileName": "root_node_lab.py",
  "teacherNote": "Focus carefully on Root node (Tree Anatomy 1 • Depth 0 Global Decision Maker). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic2 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic2;
