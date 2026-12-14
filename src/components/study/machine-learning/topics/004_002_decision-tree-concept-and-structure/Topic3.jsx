import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic3_files/internal_node_lab.py?raw";
import noteText from "./topic3_files/topic3_note.txt?raw";
import questions from "./topic3_files/topic3_questions.js";

const TOPIC_DATA = {
  "topicIndex": 3,
  "title": "Internal node",
  "badgeCategory": "Tree Anatomy 2 • Conditional Subgroup Splitters",
  "heroSummary": "Internal Nodes (`Decision Nodes`) sit cleanly between the Root and terminal Leaves—evaluating localized feature tests ONLY on the filtered subgroup of records routed down their parent branch.",
  "kpis": [
    {
      "label": "Location",
      "value": "Depth >= 1 (Middle)",
      "sub": "Both parent & children exist"
    },
    {
      "label": "Data Scope",
      "value": "Filtered Subgroup",
      "sub": "Inherits ancestor constraints"
    },
    {
      "label": "Role",
      "value": "Refine Impure Buckets",
      "sub": "Splits remaining mixed records"
    },
    {
      "label": "Edge Count",
      "value": "1 In, >= 2 Out",
      "sub": "Non-terminal decision gate"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is an Internal Node?",
      "body": "Any non-Root node that STILL applies a feature test (`MockScore >= 50%?`, `Labs >= 6?`) and branches further downward rather than outputting a final Leaf prediction."
    },
    {
      "heading": "Why Can an Internal Node Reuse the SAME Feature Tested Earlier?",
      "body": "With continuous numeric columns (`e.g. Price <= ₹1000` at Root, then `Price <= ₹300` at Internal Node 1), trees slice intervals repeatedly into crisp low/mid/high bands!"
    },
    {
      "heading": "How Does Subset Filtering Change What Wins an Internal Node?",
      "body": "Because Internal Nodes only inspect records reaching THAT branch (`e.g. Attendance >= 75%`), Attendance already passed—so a completely different feature (`MockScore`!) suddenly has highest local Gini Gain inside that subgroup!"
    },
    {
      "heading": "When Does an Internal Node Turn Into a Leaf Instead?",
      "body": "Whenever a subgroup becomes `100%` pure, shrinks below `min_samples_split`, hits `max_depth`, or yields insufficient gain (`min_impurity_decrease`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🔀",
      "title": "Secondary Hospital Specialist Check",
      "text": "Root ER filters 'High Fever -> Ward B'; Internal Node inside Ward B tests ONLY Ward B patients for 'Persistent Cough'!"
    },
    {
      "icon": "🍰",
      "title": "Slicing Leftover Unmixed Slices",
      "text": "Whenever a cake slice still mixes chocolate & vanilla, another internal knife cut separates them further."
    },
    {
      "icon": "📶",
      "title": "Sub-Menu Phone IVR Prompts",
      "text": "'Press 1 for Billing' (Root) opens Billing's internal prompt: 'Press 1 for GST Invoice, Press 2 for Refunds'."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Node Feature",
      "Root Node",
      "Internal Decision Node",
      "Leaf Node"
    ],
    "rows": [
      [
        "Has Parent?",
        "No",
        "Yes (`Depth >= 1`)",
        "Yes (`Depth >= 1`, unless Depth-0 pure tree)"
      ],
      [
        "Has Children?",
        "Yes (unless Depth-0 Leaf)",
        "Yes (`>= 2` branches)",
        "NONE (`0` children)"
      ],
      [
        "Tests Feature?",
        "Yes (globally across `N`)",
        "Yes (locally across `N_sub`)",
        "No—outputs final class/value"
      ],
      [
        "Can Repeat Earlier Column?",
        "N/A (first test)",
        "YES (`continuous ranges split repeatedly!`)",
        "N/A"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Local Conditional Purity",
      "definition": "Impurity calculated strictly over subset `D_node` rather than global `N`.",
      "relevance": "Context-specific interaction discovery!"
    },
    {
      "term": "Continuous Range Refinement",
      "definition": "Testing the same feature twice down a branch (`x >= 50` at Root, `x < 80` inside child) to bracket `[50, 80)`.",
      "relevance": "Builds multi-tier brackets automatically."
    },
    {
      "term": "Parent-Child Hierarchy",
      "definition": "Directional ancestor relationship defining cumulative AND conditions.",
      "relevance": "Internal rules depend on parent context."
    },
    {
      "term": "Total Tree Node Count",
      "definition": "Sum of Root (`1`) + Internal Nodes (`I`) + Leaf Nodes (`L`); in binary trees, `L = I + root + ... = total_splits + 1`!",
      "relevance": "Exact binary graph identity: Leaves = InternalDecisionNodes + 1!"
    }
  ],
  "studioMode": "anatomy",
  "formulas": [
    {
      "name": "Exact Binary Tree Node Identity",
      "equation": "Num_Leaves = Num_Split_Nodes + 1   (where Split_Nodes = Root + Internal Nodes)",
      "notes": "Example: 1 Root + 2 Internal Nodes (= 3 splits) ALWAYS yields exactly 4 Leaves!"
    },
    {
      "name": "Conditional Internal Search",
      "equation": "(j*, t*)_sub = argmax_{(j,t)} Gain(Split | D_node)",
      "notes": "Computed ONLY over filtered subset D_node!"
    },
    {
      "name": "Interval Bracketing Example",
      "equation": "Root: Salary >= 25k  AND  Internal: Salary < 60k   ⇒   Salary ∈ [25k, 60k)",
      "notes": "Successive thresholds carve exact numeric middle intervals."
    },
    {
      "name": "Subgroup Proportion Drop",
      "equation": "N_internal ≤ N_parent − N_sibling_leaf",
      "notes": "Data volume strictly shrinks moving downward toward leaves."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Center",
      "title": "Conditional Discovery of `Labs >= 6` Inside Depth 2",
      "detail": "`Labs` scored poorly across the whole school at Root, yet among regular students (`Att >= 75%`) with weak Mock scores (`< 50%`), `Labs >= 6` cleanly split passes from fails!"
    },
    {
      "location": "Kolkata E-Commerce Cart Pricing",
      "title": "Bracketing Order Values Into Mid-Tier Segments",
      "detail": "Root tested `Order >= ₹500`, Internal Node tested `Order < ₹3000`—creating `[₹500, ₹3000)` cleanly without manual coding!"
    },
    {
      "location": "Chandan Pukur Credit Desk",
      "title": "Sub-Rule Differing Completely by Employment Type",
      "detail": "Salaried applicants hit Internal Node `Tenure >= 2 yrs`, while Self-Employed hit Internal Node `ITR_Filed == True`—conditional asymmetry!"
    },
    {
      "location": "Jadavpur Sensor Anomaly",
      "title": "Verifying Binary Split Accounting",
      "detail": "Automated model monitoring verified `Leaves == SplitNodes + 1` across serialized JSON tree artifacts before production deploy."
    }
  ],
  "pitfalls": [
    "Assuming a feature tested at Root (`Salary >= 30k`) CANNOT be tested again deeper (`Salary >= 90k`)—continuous numeric features CAN repeat cleanly!",
    "Thinking Internal Nodes inspect the full `100%` original dataset—they ONLY see the filtered subset routed from above!",
    "Forgetting `Count(Leaves) == Count(Split Nodes) + 1` in binary CART trees (`check Topic 0 SVG: 3 decision boxes -> 4 green/red leaves!`).",
    "Adding excessive tiny Internal Nodes for `3-sample` pockets (`causes jagged memorization`)."
  ],
  "bestPractices": [
    "Audit sample counts `n` inside deep Internal Nodes—if `n <= 5`, question whether that split captures genuine physics or noise.",
    "Notice asymmetric sub-trees: left branch and right branch don't need matching depth or identical Internal features!",
    "Use `min_samples_split` to stop weak Internal Nodes from splitting noisy micro-groups.",
    "Double-check interval combinations (`>= 50` and `< 80`) when translating numeric re-splits to stakeholders."
  ],
  "hintPrompt": "Count ALL split boxes (Root + Internal) vs Leaf boxes in our Topic 0 Interactive SVG: `1 Root + 2 Internal = 3 splits`, giving `3 + 1 = 4 Leaves`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A binary CART Decision Tree has `1` Root node and `6` Internal decision nodes. How many terminal Leaf nodes MUST it have?",
      "options": [
        {
          "label": "A",
          "text": "`8` Leaves (`Total Splits = 1 + 6 = 7`, so `Leaves = 7 + 1 = 8` cleanly!)"
        },
        {
          "label": "B",
          "text": "`7` Leaves"
        },
        {
          "label": "C",
          "text": "`14` Leaves"
        },
        {
          "label": "D",
          "text": "`6` Leaves"
        }
      ],
      "correct": "A",
      "explanation": "Every binary split replaces 1 leaf with 2 leaves (`net +1 leaf`), starting from `1` root -> `Splits + 1`."
    },
    {
      "id": 2,
      "scenario": "Can a continuous feature like `MonthlyIncome_INR` appear BOTH at the Root Node (`<= 40,000`) AND again at an Internal Node (`<= 85,000`)?",
      "options": [
        {
          "label": "A",
          "text": "Yes! Continuous features can be split repeatedly at deeper thresholds to carve exact intervals like `(40k, 85k]`!"
        },
        {
          "label": "B",
          "text": "No—CART bans using any feature more than once per tree"
        },
        {
          "label": "C",
          "text": "Only inside DecisionTreeRegressor"
        },
        {
          "label": "D",
          "text": "Causes infinite loop immediately"
        }
      ],
      "correct": "A",
      "explanation": "Continuous threshold splits never exhaust a numeric feature after 1 cutoff."
    }
  ],
  "labFileName": "internal_node_lab.py",
  "teacherNote": "Focus carefully on Internal node (Tree Anatomy 2 • Conditional Subgroup Splitters). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic3 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic3;
