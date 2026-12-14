import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic9_files/stopping_criteria_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Stopping criteria",
  "badgeCategory": "Pre-Pruning Controls • Halting Growth Before Noise Splits",
  "heroSummary": "Stopping Criteria (`Pre-Pruning`) halt recursive splitting BEFORE the tree memorizes noise—using structural purity, depth ceilings (`max_depth`), sample thresholds (`min_samples_split`, `min_samples_leaf`), leaf caps, and `min_impurity_decrease`.",
  "kpis": [
    {
      "label": "Natural Stops",
      "value": "Pure / Zero Gain",
      "sub": "Impurity = 0 or no cuts"
    },
    {
      "label": "Depth Guard",
      "value": "max_depth",
      "sub": "Caps root-to-leaf steps"
    },
    {
      "label": "Density Guards",
      "value": "min_samples_split/leaf",
      "sub": "Protects sample denominator"
    },
    {
      "label": "Gain Floor",
      "value": "min_impurity_decrease",
      "sub": "Rejects trivial noise cuts"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Stopping Criteria (`Early Stopping / Pre-Pruning`)?",
      "body": "Rules checked BEFORE executing any new split inside `build_tree()`: if ANY condition fails (`too deep`, `too few records`, `already pure`, `tiny gain`), splitting stops and the node immediately turns into a Leaf!"
    },
    {
      "heading": "Why Can't We Simply Wait Until Every Leaf Is Pure (`Gini = 0`)?",
      "body": "Real tabular data always carries contradictory human noise! Splitting endlessly until zero training error isolates single noisy exceptions (`n = 1` leaves), spiking unseen test error!"
    },
    {
      "heading": "How Do `min_samples_split` and `min_samples_leaf` Work Together?",
      "body": "`min_samples_split` guards the PARENT (`parent needs >= 10 to even try splitting`); `min_samples_leaf` guards BOTH CHILDREN (`neither child can shrink below 5 after split!`)."
    },
    {
      "heading": "When Is Post-Pruning Better Than Aggressive Pre-Pruning?",
      "body": "Whenever early horizon interactions (`XOR`-style depth-2 combos) fail weak Depth-1 gain thresholds! Growing deep then calling Cost-Complexity Pruning (`ccp_alpha`) handles horizons cleanly."
    }
  ],
  "metaphors": [
    {
      "icon": "🚦",
      "title": "Speed Limits & Minimum Lane Rules",
      "text": "`max_depth` acts like height clearance under a bridge; `min_samples_leaf` prevents tiny 1-scooter dirt shortcuts from cracking main highways!"
    },
    {
      "icon": "✂️",
      "title": "Trimming As You Grow vs Trimming Later",
      "text": "Pre-pruning stops a sapling from growing useless twigs mid-season (`fast training!`); post-pruning (`ccp_alpha`) prunes excess branches after seeing full canopy."
    },
    {
      "icon": "🔬",
      "title": "Statistical Power Floor",
      "text": "You wouldn't publish a city survey based on `1` person! Setting `min_samples_leaf = 10` stops tiny anecdotal leaves from posing as rules."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Parameter (`sklearn`)",
      "Default",
      "What It Prevents",
      "Side-Effect If Set Too Strict"
    ],
    "rows": [
      [
        "`max_depth`",
        "`None` (unbounded!)",
        "Deep narrow memorizing chains",
        "`max_depth=1` underfits complex boundaries badly"
      ],
      [
        "`min_samples_split`",
        "`2` (splits down to pairs!)",
        "Splitting tiny noisy parent subgroups",
        "Prevents legitimate fine sub-clusters near tails"
      ],
      [
        "`min_samples_leaf`",
        "`1` (singletons allowed!)",
        "`n=1` extreme outlier fragments & jagged probabilities",
        "Blocks small rare positive minority leaves"
      ],
      [
        "`min_impurity_decrease`",
        "`0.0` (accepts tiny splits)",
        "Marginal splits adding complexity without clear gain",
        "Horizon effect misses weak Level-1 stepping stones!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pre-Pruning (Early Stopping)",
      "definition": "Halt conditions checked **during** tree construction before creating new child branches.",
      "relevance": "Fast training + direct memory cap."
    },
    {
      "term": "Unconstrained `max_depth=None` Default Trap",
      "definition": "Scikit-learn defaults (`max_depth=None, min_samples_split=2, min_samples_leaf=1`) grow trees until ALL leaves are pure!",
      "relevance": "Almost ALWAYS overfits out-of-the-box without tuning!"
    },
    {
      "term": "`max_leaf_nodes`",
      "definition": "Caps total terminal Leaves globally via best-first expansion regardless of asymmetric branch depths.",
      "relevance": "Smooth alternative knob to fixed depth!"
    },
    {
      "term": "Horizon Effect Trap",
      "definition": "Stopping cleanly at `min_impurity_decrease` on Depth 1 misses a high-gain combo sitting right underneath at Depth 2.",
      "relevance": "Justifies testing post-pruning (`ccp_alpha`)!"
    }
  ],
  "studioMode": "overfit",
  "formulas": [
    {
      "name": "Parent Split Guard",
      "equation": "Allow split  iff  N_node ≥ min_samples_split   AND   I(node) > 0",
      "notes": "Stops small subsets early."
    },
    {
      "name": "Child Balance Guard",
      "equation": "Valid cutoff t  iff  N_Left(t) ≥ min_samples_leaf   AND   N_Right(t) ≥ min_samples_leaf",
      "notes": "Prevents `[999, 1]` outlier peeling cleanly!"
    },
    {
      "name": "Sklearn Scaled Impurity Threshold",
      "equation": "(N_t / N_total) · [ I_t − (N_L/N_t)·I_L − (N_R/N_t)·I_R ] ≥ min_impurity_decrease",
      "notes": "Notice global `N_t / N_total` weight penalizes deep tiny nodes automatically!"
    },
    {
      "name": "Leaf-vs-Split Asymmetric Rule",
      "equation": "N_parent ≥ 2 · min_samples_leaf   (necessary to split at all!)",
      "notes": "If `min_samples_leaf=10`, any node with `< 20` samples CANNOT possibly split cleanly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Center",
      "title": "Default Sklearn Hit 100% Train, Collapsed to 66% Val",
      "detail": "Without setting stopping caps on 120 noisy student logs, `max_depth=None` grew 29 leaves! Capping `min_samples_leaf=8` lifted Val accuracy to 87%!"
    },
    {
      "location": "Kolkata FinTech Loan Desk",
      "title": "Stopping `[999 Approved, 1 Defaulter]` Peeling",
      "detail": "`min_samples_split=5` failed to stop peeling 1 outlier off 1,000 rows (`1000 >= 5` passed!); setting `min_samples_leaf=25` blocked single-outlier splits completely!"
    },
    {
      "location": "Shyamnagar E-Commerce Churn",
      "title": "`max_leaf_nodes=12` Clean Asymmetric Fit",
      "detail": "Let one complex VIP sub-branch go Depth 5 while terminating simple low-visit leaves cleanly at Depth 1 within a 12-rule SLA!"
    },
    {
      "location": "Horizon Effect Test",
      "title": "Why `min_impurity_decrease=0.05` Killed XOR Prematurely",
      "detail": "Blocked Root split cleanly because `Gain(XOR_root) == 0.00`—while `ccp_alpha` post-pruning preserved the full 2-step solution!"
    }
  ],
  "pitfalls": [
    "Leaving `DecisionTreeClassifier()` at sklearn's unregularized defaults (`max_depth=None, min_samples_leaf=1`) on noisy datasets!",
    "Thinking `min_samples_split = 20` blocks forming a `1-sample` child (`NO! A parent of 100 rows can still peel [99, 1] -> use min_samples_leaf to protect children!`).",
    "Forgetting `min_impurity_decrease` multiplies by `(N_node / N_total)` inside sklearn, causing unexpected early halts if set too high like `0.1`!",
    "Tuning stopping criteria directly on `X_test` repeatedly (`leaks validation into model selection`—use `GridSearchCV` on train folds!)."
  ],
  "bestPractices": [
    "Always constrain default trees (`start with max_depth=3..6` AND `min_samples_leaf=5..20`) before inspecting baselines.",
    "Prefer `min_samples_leaf` over `min_samples_split` whenever peeling outlier points (`[99, 1]`) is the main risk.",
    "Compare Pre-Pruning (`max_depth, min_samples_leaf`) against Cost-Complexity Post-Pruning (`ccp_alpha`) via cross-validation.",
    "Inspect actual `dt.get_depth()` and `dt.get_n_leaves()` after fitting to verify stopping gates triggered meaningfully."
  ],
  "hintPrompt": "Watch carefully: if `min_samples_leaf = 10` and a node has `18` students (`12 PASS, 6 FAIL`), can ANY split possibly succeed? No (`10 + 10 = 20 > 18`), so it stops instantly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A parent node holds `100` applicants. You set `min_samples_split = 20` and `min_samples_leaf = 1`. Can the tree split off `1` extreme outlier (`[99, 1]`)?",
      "options": [
        {
          "label": "A",
          "text": "YES (`100 >= 20` passes split gate AND `1 >= 1` passes leaf gate!)—you needed `min_samples_leaf >= 10` to block that `[99, 1]` peel!"
        },
        {
          "label": "B",
          "text": "No—`min_samples_split=20` forces leaves >= 20"
        },
        {
          "label": "C",
          "text": "Scikit-learn crashes on skewed splits"
        },
        {
          "label": "D",
          "text": "Only at Root Depth 0"
        }
      ],
      "correct": "A",
      "explanation": "`min_samples_split` checks parent count; `min_samples_leaf` checks EACH resulting child count!"
    },
    {
      "id": 2,
      "scenario": "Why are sklearn defaults (`max_depth=None, min_samples_split=2, min_samples_leaf=1`) prone to overfitting on noisy datasets?",
      "options": [
        {
          "label": "A",
          "text": "They let recursive splitting continue down to `1-sample` completely pure memorized leaves!"
        },
        {
          "label": "B",
          "text": "They freeze trees cleanly at Depth 1"
        },
        {
          "label": "C",
          "text": "They ignore `y_train` completely"
        },
        {
          "label": "D",
          "text": "They turn Gini into Cosine distance"
        }
      ],
      "correct": "A",
      "explanation": "Unbounded depth captures every noisy exception in tiny leaves."
    }
  ],
  "labFileName": "stopping_criteria_lab.py",
  "teacherNote": "Focus carefully on Stopping criteria (Pre-Pruning Controls • Halting Growth Before Noise Splits). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic9 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic9;
