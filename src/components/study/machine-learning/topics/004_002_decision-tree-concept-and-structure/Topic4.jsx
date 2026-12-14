import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic4_files/branch_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Branch",
  "badgeCategory": "Tree Anatomy 3 • Directional Decision Edges",
  "heroSummary": "A Branch (`Edge`) connects a parent decision node downward to a child node—carrying an exact, mutually exclusive condition outcome (`True / False` in binary CART or discrete categories in ID3) that filters data flow cleanly.",
  "kpis": [
    {
      "label": "Graph Role",
      "value": "Directed Edge (→)",
      "sub": "Parent down to child only"
    },
    {
      "label": "Edge Semantics",
      "value": "Boolean / Category Tag",
      "sub": "e.g. `<= 74.5` vs `> 74.5`"
    },
    {
      "label": "Partition Law",
      "value": "Mutually Exhaustive",
      "sub": "No dropped or cloned samples"
    },
    {
      "label": "Cartesian Count",
      "value": "2 Edges / Split",
      "sub": "True (Left) vs False (Right)"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Branch in a Decision Tree?",
      "body": "Think of a labeled directional arrow joining parent node `u` down to child `v`. It represents ONE specific outcome of `u`'s test predicate (`Attendance >= 75% -> True` vs `False`)."
    },
    {
      "heading": "Why Must Outgoing Branches From Any Node Partition Data Completely?",
      "body": "If a threshold left a hole (`< 74%` left and `> 76%` right), an incoming record at `75%` would get stranded with ZERO prediction! Complement rules (`<= t` and `> t`) cover every real number seamlessly."
    },
    {
      "heading": "How Do Binary Branches (CART) Differ From Multi-Way Branches (ID3/C4.5)?",
      "body": "CART (`sklearn`) splits EVERY feature cleanly into strictly 2 branches (`<= t` vs `> t`), whereas ID3 splits categorical `City` into `K` parallel branches (`Kolkata`, `Howrah`, `Barrackpore`, ...)."
    },
    {
      "heading": "When Is a Branch Removed ('Pruned')?",
      "body": "Post-pruning collapses an entire downstream sub-branch whenever extra edges add variance (`overfitting`) without genuine validation error improvement."
    }
  ],
  "metaphors": [
    {
      "icon": "🚂",
      "title": "Railway Track Switch at Naihati Junction",
      "text": "Each switch throws incoming train strictly onto Left Track OR Right Track—one train never splits across two tracks simultaneously!"
    },
    {
      "icon": "🔀",
      "title": "IF / ELSE Code Block",
      "text": "Binary branches literally correspond to `if cond: ... else: ...` in Python source code."
    },
    {
      "icon": "🚿",
      "title": "Conservation of Flow",
      "text": "Water entering a Y-pipe splits cleanly: `Flow(Left) + Flow(Right) == Flow(Parent)` unconditionally!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Branch Aspect",
      "Binary Branching (CART / sklearn)",
      "Multi-Way Branching (ID3 / C4.5)"
    ],
    "rows": [
      [
        "Branches per Split",
        "Strictly `2` (`True` vs `False`)",
        "`m` branches matching `m` unique values"
      ],
      [
        "Continuous Features",
        "Threshold cut `x <= t` vs `x > t`",
        "Needs discretization / binary thresholds first"
      ],
      [
        "Risk on High-Cardinality IDs",
        "Moderate (binary subset cuts)",
        "SEVERE (`100-way explosion` & tiny empty branches!)"
      ],
      [
        "Code Rule Mapping",
        "Clean nested `if / else` binary tree",
        "`switch / case` multi-way jump"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Mutual Exclusivity & Exhaustiveness",
      "definition": "Guarantee that every input triggers EXACTLY one outgoing branch (`zero gaps, zero duplicates`).",
      "relevance": "Mathematical law behind clean disjoint leaves."
    },
    {
      "term": "Sub-Tree / Branch Pruning",
      "definition": "Snipping off an entire downward branch back up into its parent node as one Leaf.",
      "relevance": "Reduces variance and tree depth cleanly."
    },
    {
      "term": "Path Length (`Depth`)",
      "definition": "Number of branches traversed walking top-down from Root to a given Leaf.",
      "relevance": "Directly equals number of `AND` clauses in that path's rule!"
    },
    {
      "term": "Edge Conservation Law",
      "definition": "`n_parent == n_left + n_right` (`total samples strictly conserved along every split`).",
      "relevance": "Fast bug check on tree algorithms."
    }
  ],
  "studioMode": "anatomy",
  "formulas": [
    {
      "name": "Flow Conservation Across Edges",
      "equation": "n(Parent) = Σ_{b ∈ Branches(Parent)} n(Child_b)",
      "notes": "Sum of sample counts across outgoing sibling branches equals parent count."
    },
    {
      "name": "Exact Complement Threshold",
      "equation": "Left Branch: x_j ≤ t    |    Right Branch: x_j > t",
      "notes": "Covers entire (-∞, +∞) real axis without edge ambiguity."
    },
    {
      "name": "Total Edge Count Identity",
      "equation": "Total Branches (Edges) in ANY Tree = Total Nodes − 1",
      "notes": "Classic graph theory tree theorem (`V - 1 = E`)!"
    },
    {
      "name": "Binary Depth vs Max Branches",
      "equation": "Edges along root-to-leaf path = Depth(Leaf)",
      "notes": "Each branch adds 1 feature-threshold filter."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Insurance Underwriting",
      "title": "Zero-Gap Age Bracketing Bug Caught",
      "detail": "Manual business logic wrote `Age < 25` vs `Age > 25` (`skipping Age == 25!`); automated CART branches (`<= 25.0` vs `> 25.0`) closed the edge gap."
    },
    {
      "location": "Barrackpore Delivery Routing",
      "title": "Avoiding 40-Way Pincode Explosion With Binary CART",
      "detail": "Multi-way branching over 40 pincodes created starved `1-order` branches; binary splitting kept leaf sample counts reliable."
    },
    {
      "location": "Naihati Telecom Churn",
      "title": "Pruning Dead Tiny Branch (`n = 3`)",
      "detail": "A noisy branch off `Balance > ₹999` holding only 3 training users got pruned away cleanly, lifting validation AUC."
    },
    {
      "location": "Software Engineering Graph Test",
      "title": "Using `E = V - 1` Assertion in Tree Serializer",
      "detail": "Verified exported JSON decision tree integrity automatically (`Total Nodes - 1 == Edge Count`)."
    }
  ],
  "pitfalls": [
    "Writing overlapping or gapped thresholds manually (`x < 50` and `x > 50` misses `x == 50`!).",
    "Confusing a **Branch** (the edge/arrow condition) with a **Leaf** (the terminal node at the end of a branch!).",
    "Using multi-way ID3 splitting blindly on dense float columns (`creates 1 branch per unique decimal = instant crash/memorization!`).",
    "Forgetting that `n_left + n_right` MUST ALWAYS equal `n_parent` (`zero dropped points`)."
  ],
  "bestPractices": [
    "Inspect edge counts `n_left` vs `n_right` carefully—highly skewed `999 vs 1` branches indicate outlier splitting!",
    "Use clean complementary operators (`<=` paired strictly with `>`) everywhere.",
    "Prefer binary CART splits over unconstrained multi-way branching for continuous & mixed attributes.",
    "Verify `Total Edges == Total Nodes - 1` when auditing custom tree builders."
  ],
  "hintPrompt": "Click `Inspect: Branches (Edges)` in the simulator above. Watch how `n_root (40) = n_left (29) + n_right (11)` holds cleanly at every split!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A Decision Tree has `15` total nodes (`1` Root + `6` Internal + `8` Leaves). How many Branches (`directed edges`) connect them?",
      "options": [
        {
          "label": "A",
          "text": "`14` Branches (`Total Nodes - 1 = 15 - 1 = 14`, since every non-root node has exact 1 parent edge!)"
        },
        {
          "label": "B",
          "text": "`15` Branches"
        },
        {
          "label": "C",
          "text": "`16` Branches"
        },
        {
          "label": "D",
          "text": "`8` Branches"
        }
      ],
      "correct": "A",
      "explanation": "Every tree with V vertices has identically V - 1 edges."
    },
    {
      "id": 2,
      "scenario": "If a manual rule writes Left Branch `Score < 50` and Right Branch `Score > 50`, what happens to a student scoring exactly `50`?",
      "options": [
        {
          "label": "A",
          "text": "Gap bug! `50` matches neither branch cleanly—always pair `<` with `>=` (or `<=` with `>`)!"
        },
        {
          "label": "B",
          "text": "Cloned into both Left and Right leaves"
        },
        {
          "label": "C",
          "text": "Always routed Left automatically"
        },
        {
          "label": "D",
          "text": "Sets depth to zero"
        }
      ],
      "correct": "A",
      "explanation": "Complementary partitioning eliminates boundary blind spots."
    }
  ],
  "labFileName": "branch_lab.py",
  "teacherNote": "Focus carefully on Branch (Tree Anatomy 3 • Directional Decision Edges). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic4 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic4;
