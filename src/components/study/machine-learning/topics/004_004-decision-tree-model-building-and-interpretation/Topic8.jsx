import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic8_files/overfitting_control_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import { questions } from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Overfitting control",
  "badgeCategory": "Regularization Arsenal • Pre-Pruning Caps, ccp_alpha & Bagging",
  "heroSummary": "Controlling overfitting in Decision Trees combines three principled defenses: **Pre-Pruning Structural Caps** (`max_depth, min_samples_leaf, max_leaf_nodes`), **Cost-Complexity Post-Pruning** (`ccp_alpha` via `cost_complexity_pruning_path`), and **Bagging Ensembles (`Random Forest`)** when variance stability beats single-tree simplicity.",
  "kpis": [
    {
      "label": "Defense 1: Pre",
      "value": "min_samples_leaf",
      "sub": "Kills n=1 noise islands!"
    },
    {
      "label": "Defense 2: Post",
      "value": "ccp_alpha Pruning",
      "sub": "Trims weakest bottom twigs"
    },
    {
      "label": "Defense 3: Depth",
      "value": "max_depth / leaves",
      "sub": "Caps global rule count"
    },
    {
      "label": "Defense 4: Ensemble",
      "value": "Random Forest",
      "sub": "Averages deep variance!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Most Impactful Single Knob for Immediate Overfitting Control?",
      "body": "**`min_samples_leaf`** (`e.g. 5–25` or `0.02` float)! Unlike `max_depth` alone (which still permits `[999, 1]` outlier peels right at Depth 1!), `min_samples_leaf` bans micro-leaves EVERYWHERE in the tree and immediately smooths jagged `predict_proba` calibration!"
    },
    {
      "heading": "Why Combine Coarse `max_depth` + Fine `ccp_alpha` Post-Pruning?",
      "body": "Setting modest `max_depth=6..8` keeps build speed super fast on big tables while sweeping `dt.cost_complexity_pruning_path(X_train, y_train)` via 5-Fold CV trims remaining redundant low-yield subtrees with surgical precision!"
    },
    {
      "heading": "How Do Different Regularization Knobs Work Together (`Pre vs Post vs Feature`)?",
      "body": "`max_depth` bounds rule interaction depth; `max_leaf_nodes` caps total final rule count cleanly in best-first order; `min_impurity_decrease` blocks low-ROI splits; `ccp_alpha` removes post-fit weakest links!"
    },
    {
      "heading": "When Do Even the Best-Tuned Single Trees Hit a Variance Ceiling (`Switch to Forests`)?",
      "body": "Whenever 5-Fold CV scores fluctuate wildly (`e.g. ±6%`) across folds or tilted smooth decision surfaces need averaging across **100+ bootstrapped trees** (`RandomForestClassifier` / `HistGradientBoostingClassifier`)."
    }
  ],
  "metaphors": [
    {
      "icon": "🛡️",
      "title": "Four Concentric Safety Barriers",
      "text": "1) Drop noisy ID columns upfront -> 2) Guard minimum leaf density (`min_samples_leaf`) -> 3) Prune weakest links (`ccp_alpha`) -> 4) Verify CV Stability (`or Bag into Random Forest`)."
    },
    {
      "icon": "✂️",
      "title": "Density Gatekeeper (`min_samples_leaf`) vs Height Ceiling (`max_depth`)",
      "text": "Height limits stop building 20-story skyscrapers; leaf size limits stop constructing lonely 1-person closets even on Ground Floor!"
    },
    {
      "icon": "🌲",
      "title": "Crowd Wisdom Over One Vocal Tree",
      "text": "One over-excited analyst memorizes yesterday's quirks; 200 independent analysts on random sub-samples cancel quirks cleanly while preserving genuine trends!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Control Lever (`sklearn`)",
      "How It Controls Variance",
      "Ideal Value Range Heuristic",
      "Primary Benefit"
    ],
    "rows": [
      [
        "`min_samples_leaf`",
        "Forbids child buckets `< M` records",
        "`5 .. 30` (or `0.01 .. 0.05`)",
        "Kills singleton outlier islands & calibrates `predict_proba`"
      ],
      [
        "`max_depth`",
        "Caps max vertical edge steps",
        "`2 .. 6` (standalone)",
        "Keeps interaction depth bounded & rules readable"
      ],
      [
        "`max_leaf_nodes`",
        "Global budget of leaves via Best-First",
        "`4 .. 20` (standalone)",
        "Cleanest flexible rulebook size limit!"
      ],
      [
        "`ccp_alpha`",
        "Post-fit penalty `+ α·|Leaves|`",
        "Sweep `cost_complexity_pruning_path`",
        "Eliminates greedy Horizon Effect blindness cleanly!"
      ],
      [
        "`RandomForestClassifier`",
        "Bag `B >= 100` de-correlated trees",
        "`n_estimators=200, max_features='sqrt'`",
        "Crushes variance dramatically for top tabular accuracy!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Cost-Complexity Path (`cost_complexity_pruning_path`)",
      "definition": "Generates exact critical `ccp_alphas` array from unpruned tree so CV tests ONLY distinct meaningful subtrees.",
      "relevance": "Fastest zero-guesswork post-pruning workflow!"
    },
    {
      "term": "Best-First Leaf Cap (`max_leaf_nodes`)",
      "definition": "Allocates leaves dynamically to highest-gain regions rather than enforcing symmetric equal depth across easy & hard branches.",
      "relevance": "Higher accuracy per rule than rigid `max_depth` alone."
    },
    {
      "term": "Out-of-Bag (`OOB`) / CV Variance Check",
      "definition": "Checking fold-to-fold standard deviation of CV accuracy (`std < 2–3%`) to prove structural stability.",
      "relevance": "Verifies overfitting truly came under control!"
    },
    {
      "term": "Variance Averaging (`Bagging`)",
      "definition": "Training `B` parallel trees on bootstrap samples + averaging probabilities cleanly (`var drops ~ 1/B for uncorrelated noise`).",
      "relevance": "Industry workhorse beyond single trees."
    }
  ],
  "studioMode": "depthCompare",
  "formulas": [
    {
      "name": "Min Leaf Count Blocking Singleton Peels",
      "equation": "Split valid  iff  N_Left ≥ min_samples_leaf  ∧  N_Right ≥ min_samples_leaf",
      "notes": "Even parent N=1,000 cannot peel 1 outlier when min_samples_leaf >= 5!"
    },
    {
      "name": "Post-Pruning Weakest-Link Equation",
      "equation": "Prune sub-tree T_t cleanly  iff   [ R(t) − R(T_t) ] / (|T_t| − 1)  ≤  ccp_alpha",
      "notes": "Sweep `ccp_alphas[:-1]` generated directly from training data!"
    },
    {
      "name": "Proportional Float Density Scaling",
      "equation": "min_samples_leaf = 0.02   ⇒   adapts automatically to ceil(0.02 · N_train)",
      "notes": "Maintains uniform 2% rule density across any dataset scale!"
    },
    {
      "name": "Random Forest Generalization Bound",
      "equation": "Err_Forest ≤  ρ̄ · (1 − s²) / s²   (drops cleanly as inter-tree correlation ρ̄ shrinks!)",
      "notes": "Explains Breiman's variance-reduction breakthrough mathematically."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Center",
      "title": "`min_samples_leaf=8` + `ccp_alpha` Beat Unconstrained by `+17%` Test!",
      "detail": "Unconstrained hit `100%` train (`38` leaves, `70%` test); adding `min_samples_leaf=8` + optimal `ccp_alpha` gave `6` clean leaves & **`87.2%` test**!"
    },
    {
      "location": "Kolkata FinTech Risk Engine",
      "title": "Why `max_leaf_nodes=12` Outperformed Symmetric `max_depth=3` (`8 leaves`)",
      "detail": "Allowing Depth 4 strictly along complex mid-CIBIL branches while capping total leaves at `12` captured `+1.8%` extra AUC cleanly."
    },
    {
      "location": "Shyamnagar Retail Inventory",
      "title": "Random Forest Benchmark Diagnosed Single-Tree Variance Ceiling",
      "detail": "When single pruned tree capped at `86.4% ± 4.1%` CV (`unstable!`), 200-tree `RandomForestClassifier(min_samples_leaf=5)` jumped straight to **`91.3% ± 1.6%`**!"
    },
    {
      "location": "Post-Pruning Pipeline Check",
      "title": "Skipping Terminal `ccp_alphas[-1]` Avoided Trivial Root Collapse",
      "detail": "Slicing `alphas = path.ccp_alphas[:-1]` kept real decision trees cleanly in CV grid."
    }
  ],
  "pitfalls": [
    "Thinking `StandardScaler` controls Decision Tree overfitting (`ZERO effect — adjust tree structure or ensemble!`).",
    "Relying solely on `max_depth=3` without setting `min_samples_leaf` (`still lets [499, 1] outlier peel happen right at Depth 1!`).",
    "Leaving `ccp_alphas[-1]` inside automated loops without noticing it produces a 1-node `0% split` majority predictor!",
    "Tuning `ccp_alpha` on `X_test` instead of `X_train` Cross-Validation."
  ],
  "bestPractices": [
    "Always enforce `min_samples_leaf >= 5..15` (`or 0.01..0.03` float fraction) as primary single-tree guardrail.",
    "Generate candidate `ccp_alphas[:-1]` using `cost_complexity_pruning_path(X_train, y_train)` and pick best via `5-Fold CV`.",
    "Compare single regularized Decision Tree CV score against `RandomForestClassifier`—decide explicitly whether extra ensemble accuracy justifies losing 1-tree simplicity!",
    "Monitor `Train - CV Gap` & `CV StdDev` side-by-side cleanly."
  ],
  "hintPrompt": "Check `overfitting_control_lab.py`! Watch it compare Unpruned Default (`100% Train` vs poor Val), Pre-Pruned (`min_samples_leaf=8`), Post-Pruned (`ccp_alpha` weakest-link), AND a 15-tree Bagged Forest (`averaging variance cleanly`) on the exact same noisy dataset!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Even with `max_depth = 3` set, an overfit `[998 Approved, 2 Frauds]` branch peels `[2 Frauds]` right off Depth 1 (`making an ultra-brittle 2-row leaf!`). Which single parameter fixes that immediately?",
      "options": [
        {
          "label": "A",
          "text": "**`min_samples_leaf = 10`** (blocks ANY split creating a child smaller than 10 rows—killing 2-row outlier peels anywhere cleanly!)"
        },
        {
          "label": "B",
          "text": "`StandardScaler()`"
        },
        {
          "label": "C",
          "text": "`random_state = 99`"
        },
        {
          "label": "D",
          "text": "`criterion = 'entropy'`"
        }
      ],
      "correct": "A",
      "explanation": "`min_samples_leaf` enforces minimum statistical sample density inside every leaf regardless of depth."
    },
    {
      "id": 2,
      "scenario": "When running `alphas = dt.cost_complexity_pruning_path(X_train, y_train).ccp_alphas`, why omit the final value `alphas[-1]` when sweeping candidates?",
      "options": [
        {
          "label": "A",
          "text": "`alphas[-1]` is the terminal maximum penalty that collapses the ENTIRE tree down into a **1-node Root (`0` splits)** predicting trivial constant majority!"
        },
        {
          "label": "B",
          "text": "`alphas[-1]` contains `NaN`"
        },
        {
          "label": "C",
          "text": "`alphas[-1]` equals `0.0` unpruned"
        },
        {
          "label": "D",
          "text": "`alphas[-1]` maximizes depth to `None`"
        }
      ],
      "correct": "A",
      "explanation": "Slicing `[:-1]` evaluates genuine multi-leaf pruned subtrees cleanly."
    }
  ],
  "labFileName": "overfitting_control_lab.py"
};

export default function Topic8() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
