import React from "react";
import OverfitTopicShell from "../../overfit-underfit/OverfitTopicShell";
import labCode from "./topic11_files/tree_depth_and_overfitting_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import { questions } from "./topic11_files/topic11_questions.js";

const TOPIC_DATA = {
  "topicIndex": 11,
  "title": "Tree depth and overfitting",
  "badgeCategory": "CART Architecture • How Depth 1..15 Transforms Leaves & Variance",
  "heroSummary": "In Decision Trees, `max_depth` governs branching hierarchy exponentially (`<= 2^D` leaves): tiny `depth = 1..2` underfits multi-factor logic cleanly, sweet-spot `depth = 3..5` captures crisp generalizable policies, and deep/unconstrained `max_depth=None` explodes into tiny singleton leaves memorizing noise!",
  "kpis": [
    {
      "label": "Max Leaves",
      "value": "2^Depth",
      "sub": "Doubles every tree layer"
    },
    {
      "label": "Depth 1–2",
      "value": "Underfit Risk",
      "sub": "Max 2–4 rigid zones"
    },
    {
      "label": "Depth 3–5",
      "value": "Tabular Sweet Spot",
      "sub": "Crisp rules + high support"
    },
    {
      "label": "Depth = None",
      "value": "Memorized Leaves",
      "sub": "N_train/leaves -> ~1–3!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "Why Does Decision Tree Overfitting Explode So Rapidly With Depth?",
      "body": "At depth `D`, a binary tree splits data up to `2^D` mutually exclusive hyper-rectangles! At `depth=3`, `<= 8` broad boxes summarize ~20–100 rows each reliably. Push to `depth=10` on `N=300` rows, and capacity hits `1,024` potential compartments—creating fragile `1–3` row pockets wrapping every noisy label!"
    },
    {
      "heading": "Why Can `max_depth = None` (Scikit-Learn Default!) Silently Wreck Real Tabular Pipelines?",
      "body": "Beginners write `dt = DecisionTreeClassifier()` trusting library defaults (`max_depth=None, min_samples_leaf=1`). On any real tabular data containing slight label jitter, CART splits down until leaves are completely pure (`100.0% Train Acc`), hiding awful `68%` generalization!"
    },
    {
      "heading": "How Do Depth and `min_samples_leaf` Cooperate Better Together Than Depth Alone?",
      "body": "Suppose 80% of traffic sits in one rich healthy cohort (`800` rows) while 20% sits in subtle subgroups (`40` rows). `max_depth=5` + `min_samples_leaf=15` stops the sparse 40-row subgroup from splitting into tiny 1-row leaves while letting dense segments refine to depth 5 safely!"
    },
    {
      "heading": "When Can Deeper Trees (`depth=7..10`) Be Safe in Practice?",
      "body": "1) Huge clean sample volume (`N > 50,000` with `min_samples_leaf=50`); 2) Complex pure deterministic physics/game rules with zero label noise; 3) Inside a **Random Forest** ensemble (`where bagging averages out depth variance!`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🏡",
      "title": "Subdividing a Plot Into Tiny Shoeboxes",
      "text": "Dividing an orchard into `4–8` fields (`depth 2–3`) gives clean fertile zones; slicing `12` cuts deep turns land into tiny individual-blade-of-grass compartments (`1 row/leaf`)!"
    },
    {
      "icon": "❓",
      "title": "20 Questions Game Turned Obsessive",
      "text": "3–4 smart YES/NO questions identify the core concept cleanly; 15 hyper-specific follow-up questions (`'AND weight == 61.34 AND Tuesday == True'`) memorize one specific person!"
    },
    {
      "icon": "🛡️",
      "title": "Density Gate (`N_train / Leaves >= 15`)",
      "text": "Think of average rows per leaf as each rule's supporting sample size—rules backed by `30` people generalize cleanly; rules backed by `1.4` people crumble!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Depth Setting",
      "Max Possible Leaves",
      "Typical Avg Rows/Leaf (`N=300`)",
      "Behavior Diagnosis"
    ],
    "rows": [
      [
        "`max_depth = 1` (Stump)",
        "2",
        "`~150` rows/leaf",
        "Underfitting (`cannot capture AND rules`)"
      ],
      [
        "`max_depth = 3`",
        "8",
        "`~37–45` rows/leaf",
        "Sweet Spot (`strong bias-variance balance + legible!`)"
      ],
      [
        "`max_depth = 5`",
        "32",
        "`~9–15` rows/leaf",
        "Safe ONLY if `min_samples_leaf` guards thin tails"
      ],
      [
        "`max_depth = None` (Unbounded)",
        "Up to `300`",
        "`1–3` rows/leaf",
        "Severe Overfitting (`memorizes noisy points cleanly!`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Decision Stump (`depth = 1`)",
      "definition": "1-split root tree classifying strictly off one single feature inequality.",
      "relevance": "Popular weak base learner inside AdaBoost/Boosting, too simple alone."
    },
    {
      "term": "Average Leaf Support (`N_train / get_n_leaves()`)",
      "definition": "Mean number of training examples validating each terminal rule box.",
      "relevance": "Falls dangerously below `5` during deep CART overfitting."
    },
    {
      "term": "Pre-Pruning vs Post-Pruning (`ccp_alpha`)",
      "definition": "Stopping branch depth upfront (`max_depth`) vs growing deep and collapsing weak twigs backward (`ccp_alpha`).",
      "relevance": "Post-pruning preserves deep useful sub-branches while deleting noisy ones cleanly."
    },
    {
      "term": "Depth Variance Sensitivity",
      "definition": "Deep branches rely on tiny local counts (`say 6 rows`), flipping unpredictably across minor sample changes.",
      "relevance": "Directly boosts fold-to-fold CV `± Std`."
    }
  ],
  "studioMode": "treeDepth",
  "formulas": [
    {
      "name": "Binary Partition Exponential Growth",
      "equation": "|Leaves_max| <= 2^D   (e.g., D=3 -> 8; D=6 -> 64; D=12 -> 4,096!)",
      "notes": "Notice why just adding +3 depth levels multiplies potential partitions by `8x`!"
    },
    {
      "name": "Leaf Support Upper Bound",
      "equation": "Actual_Leaves <= min( 2^D,  floor(N_train / min_samples_leaf) )",
      "notes": "Shows cleanly how `min_samples_leaf` prevents exponential leaf explosion automatically!"
    },
    {
      "name": "Leaf Probability Binomial Variance",
      "equation": "Std(p_leaf) = sqrt( p(1-p) / N_leaf )   (At N_leaf=2, Std=35%! At N_leaf=30, Std=9%!)",
      "notes": "Tiny deep leaves give hopelessly erratic predicted probabilities!"
    },
    {
      "name": "Overfit Gap Diagnostic",
      "equation": "Check per depth d:   Gap(d) = Train_Acc(d) - CV_Acc(d)",
      "notes": "Pick optimal `d` maximizing `CV_Acc(d)` cleanly before `Gap(d)` widens abruptly!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Cohort (`N=200`)",
      "title": "Sweeping Depth `1 -> 12` Pinpointed `depth=3` Peak",
      "detail": "`depth=1` gave `66% / 64%` (`Underfit`), `depth=3` gave `88.5% / 87.0%` (`Sweet Spot`), `depth=None (62 leaves)` hit `100.0% Train / 71.5% Test` (`28.5% Overfit Gap!`)."
    },
    {
      "location": "Kolkata Loan Screening Engine",
      "title": "Combining `max_depth=6` + `min_samples_leaf=20` Solved Uneven Density",
      "detail": "Fixed `depth=3` capped clean rich segments slightly early, while unconstrained `depth=6` overfit rare edge bins—combining `min_samples_leaf=20` got best of both worlds cleanly!"
    },
    {
      "location": "Random Forest vs Single Tree Depth Contrast",
      "title": "Why `RandomForest(max_depth=12)` Thrived While Single Tree `(max_depth=12)` Crashed",
      "detail": "Bagged bootstrap averaging across 100 deep trees washed out leaf-level noise variance seamlessly while capturing crisp deep curves!"
    },
    {
      "location": "Production Audit Rule",
      "title": "Banning `DecisionTreeClassifier()` Defaults via Code Linter",
      "detail": "Engineering template enforced explicit `(max_depth, min_samples_leaf)` arguments on all single-tree instantiations."
    }
  ],
  "pitfalls": [
    "Trusting `DecisionTreeClassifier()` defaults (`max_depth=None, min_samples_leaf=1`) on real noisy datasets.",
    "Picking `max_depth` solely on `Train Accuracy` (`always awards 100% prize to max_depth=None!`).",
    "Assuming `get_depth() == 8` guarantees equal complexity everywhere (`could be an unbalanced narrow chain with 9 leaves OR full dense 200 leaves—always check get_n_leaves() too!`).",
    "Forgetting `Random Forest` tolerates (`even benefits from!`) deeper individual trees (`depth=8..None`) far better than a standalone single CART tree!"
  ],
  "bestPractices": [
    "Always sweep `max_depth` across `[1, 2, 3, 4, 5, 6, 8, 10]` via Stratified 5-Fold CV plotting Train vs Val accuracy.",
    "Pair `max_depth` cleanly with `min_samples_leaf >= 5..20` (`or fraction 0.02`) and optionally fine-tune `ccp_alpha`.",
    "Inspect BOTH `dt.get_depth()` AND `dt.get_n_leaves()` alongside `N_train / dt.get_n_leaves()`.",
    "Use `1-SE Occam rule` whenever `depth=3` (`8 leaves`) ties `depth=5` (`22 leaves`) within fold CV error."
  ],
  "hintPrompt": "Click across `max_depth = 1 -> 3 -> 5 -> None` in the Tree Depth Inspector below—watch `Leaves` jump `2 -> 7 -> 18 -> 62` while `Avg Rows / Leaf` collapses `100 -> 28.6 -> 11.1 -> 3.2` and Test drops from `87.0% -> 71.5%`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "With `N_train = 400` training samples, you fit `DecisionTreeClassifier(max_depth=10, min_samples_leaf=25)`. What is the **hard mathematical maximum** number of terminal leaves this tree can EVER create?",
      "options": [
        {
          "label": "A",
          "text": "**`16` leaves** (`since floor(400 / 25) = 16`, strictly constraining depth 10's `2^10 = 1024` potential leaves!)"
        },
        {
          "label": "B",
          "text": "`1,024` leaves (`from 2^10`)"
        },
        {
          "label": "C",
          "text": "`400` leaves (`1` per student)"
        },
        {
          "label": "D",
          "text": "`10` leaves"
        }
      ],
      "correct": "A",
      "explanation": "Every terminal leaf must contain at least `min_samples_leaf=25` rows, hard-capping leaves at `floor(N_train / min_samples_leaf)`!"
    },
    {
      "id": 2,
      "scenario": "Why does `RandomForestClassifier(max_depth=None, n_estimators=200)` usually NOT collapse into catastrophic overfitting like a single `DecisionTreeClassifier(max_depth=None)`?",
      "options": [
        {
          "label": "A",
          "text": "Each individual tree fits noisy quirks on a different bootstrap & feature subset (`low bias`), and averaging 200 diverse trees cancels random variance spikes cleanly!"
        },
        {
          "label": "B",
          "text": "Because Random Forest ignores `max_depth=None` and clamps to `depth=3` automatically."
        },
        {
          "label": "C",
          "text": "Because Random Forest skips Gini impurity."
        },
        {
          "label": "D",
          "text": "Because 200 trees eliminate Irreducible Bayes Noise `sigma^2`."
        }
      ],
      "correct": "A",
      "explanation": "Bagged decorrelated averaging suppresses deep-tree variance without losing complex nonlinear boundary shape."
    }
  ],
  "labFileName": "tree_depth_and_overfitting_lab.py",
  "teacherNote": "`max_depth=None` in scikit-learn is the #1 beginner trap! Never ship a single Decision Tree without checking `get_depth()`, `get_n_leaves()`, average leaf density (`>= 10 rows/leaf`), and the depth-vs-CV curve."
};

export default function Topic11() {
  return (
    <OverfitTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
